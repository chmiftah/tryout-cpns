<script lang="ts">
	import RichText from '#lib/components/RichText.svelte';
	import { imageOnly } from '#lib/rich.ts';
	import { onMount } from 'svelte';
	import { SvelteMap } from 'svelte/reactivity';
	import { fmtDuration } from '#lib/format.ts';
	import { CATEGORY_INFO } from '#lib/categories.ts';

	interface Item {
		idx: number;
		category: 'TWK' | 'TIU' | 'TKP';
		body: string;
		options: string[];
		answer: number | null;
		flagged: boolean;
	}
	let { attempt, items: initialItems, remainingMs }: { attempt: { id: number; title: string; kind: string }; items: Item[]; remainingMs: number } =
		$props();

	const LETTERS = ['A', 'B', 'C', 'D', 'E'];
	// svelte-ignore state_referenced_locally
	let items = $state(initialItems.map((it) => ({ ...it })));
	let current = $state(0);
	let now = $state(Date.now());
	// svelte-ignore state_referenced_locally
	const deadline = Date.now() + remainingMs;
	let confirmOpen = $state(false);
	let finishForm: HTMLFormElement;
	let navOpen = $state(false);

	const remaining = $derived(Math.max(0, deadline - now));
	const item = $derived(items[current]);
	const answeredCount = $derived(items.filter((i) => i.answer !== null).length);
	const flaggedCount = $derived(items.filter((i) => i.flagged).length);
	const sections = $derived(
		(['TWK', 'TIU', 'TKP'] as const)
			.map((cat) => ({ cat, list: items.filter((i) => i.category === cat) }))
			.filter((s) => s.list.length)
	);

	// ---------- Penyimpanan jawaban dengan antrean & kirim ulang otomatis ----------
	type Patch = { answer?: number | null; flagged?: boolean };
	const pending = new SvelteMap<number, Patch>(); // idx → perubahan yang belum tersimpan di server
	let sending = $state(false);
	let offline = $state(false);
	let reconnected = $state(false);
	let fatal = $state(''); // mis. waktu habis di server
	let retryTimer: ReturnType<typeof setTimeout> | undefined;

	// ---------- Lama melihat soal (untuk halaman analisis) ----------
	// Antrean terpisah dari jawaban: tidak memengaruhi status "Menyimpan…" maupun peringatan internet.
	const dwellQueue = new Map<number, number>(); // idx → ms yang belum terkirim
	let viewIdx = -1;
	let viewStart: number | null = null;
	function commitDwell() {
		const t = performance.now();
		if (viewStart !== null && viewIdx >= 0) {
			const ms = t - viewStart;
			if (ms >= 300) dwellQueue.set(viewIdx, (dwellQueue.get(viewIdx) ?? 0) + ms);
		}
		viewStart = document.visibilityState === 'visible' ? t : null;
	}
	function startView(idx: number) {
		commitDwell();
		viewIdx = idx;
		viewStart = document.visibilityState === 'visible' ? performance.now() : null;
	}
	async function sendDwell() {
		for (const [idx, ms] of [...dwellQueue]) {
			try {
				const res = await fetch(`/api/attempt/${attempt.id}`, {
					method: 'POST',
					headers: { 'content-type': 'application/json' },
					body: JSON.stringify({ idx, dwell: Math.round(ms) }),
					keepalive: true // tetap terkirim walau halaman ditinggalkan
				});
				if (res.ok || res.status === 409) {
					const left = (dwellQueue.get(idx) ?? 0) - ms;
					if (left > 1) dwellQueue.set(idx, left);
					else dwellQueue.delete(idx);
				} else return;
			} catch {
				return; // coba lagi pada kesempatan berikutnya
			}
		}
	}

	function persist(idx: number, patch: Patch) {
		pending.set(idx, { ...pending.get(idx), ...patch });
		flush();
	}

	async function flush() {
		if (sending || fatal) return;
		sending = true;
		clearTimeout(retryTimer);
		try {
			for (const [idx, patch] of [...pending]) {
				let res: Response | null = null;
				try {
					res = await fetch(`/api/attempt/${attempt.id}`, {
						method: 'POST',
						headers: { 'content-type': 'application/json' },
						body: JSON.stringify({ idx, ...patch })
					});
				} catch {
					res = null; // jaringan putus
				}
				if (res?.ok) {
					// Hapus hanya jika belum ada perubahan baru untuk soal ini selama pengiriman.
					if (pending.get(idx) === patch) pending.delete(idx);
				} else if (res && (res.status === 409 || res.status === 404)) {
					fatal = (await res.json().catch(() => null))?.message ?? 'Ujian sudah berakhir.';
					pending.clear();
					return;
				} else {
					// Jaringan putus / server sibuk → coba lagi nanti.
					offline = true;
					retryTimer = setTimeout(flush, 3000);
					return;
				}
			}
			if (offline) {
				offline = false;
				reconnected = true;
				setTimeout(() => (reconnected = false), 4000);
			}
		} catch {
			// Kesalahan tak terduga: coba lagi dengan jeda, jangan berulang tanpa henti.
			offline = true;
			retryTimer = setTimeout(flush, 3000);
		} finally {
			sending = false;
			if (pending.size && !offline && !fatal) setTimeout(flush, 50);
		}
	}

	function choose(opt: number) {
		const it = items[current];
		it.answer = it.answer === opt ? null : opt;
		persist(it.idx, { answer: it.answer });
	}
	function toggleFlag() {
		const it = items[current];
		it.flagged = !it.flagged;
		persist(it.idx, { flagged: it.flagged });
	}
	function go(i: number) {
		current = Math.max(0, Math.min(items.length - 1, i));
		startView(items[current].idx);
		sendDwell();
		navOpen = false;
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	// ---------- Ukuran huruf ----------
	const SCALES = [0.9, 1, 1.15, 1.3, 1.5];
	let scaleIdx = $state(1);
	function setScale(i: number) {
		scaleIdx = Math.max(0, Math.min(SCALES.length - 1, i));
		try {
			localStorage.setItem('exam-font', String(scaleIdx));
		} catch {}
	}

	function onKey(e: KeyboardEvent) {
		if (confirmOpen || (e.target as HTMLElement)?.tagName === 'INPUT') return;
		const n = LETTERS.indexOf(e.key.toUpperCase());
		if (n >= 0 && n < item.options.length) choose(n);
		else if (e.key === 'ArrowRight') go(current + 1);
		else if (e.key === 'ArrowLeft') go(current - 1);
	}

	let submitted = false;
	async function submitFinish() {
		if (submitted) return;
		submitted = true;
		// Coba kirim jawaban dan data waktu yang tertunda sebelum mengakhiri.
		commitDwell();
		if (pending.size) await flush();
		await sendDwell();
		finishForm.requestSubmit();
	}

	onMount(() => {
		try {
			const saved = Number(localStorage.getItem('exam-font'));
			if (Number.isInteger(saved) && saved >= 0 && saved < SCALES.length && localStorage.getItem('exam-font') !== null) scaleIdx = saved;
		} catch {}
		const t = setInterval(() => {
			now = Date.now();
			if (deadline - now <= 0) {
				clearInterval(t);
				submitFinish();
			}
		}, 500);
		const beforeUnload = (e: BeforeUnloadEvent) => {
			if (pending.size > 0) e.preventDefault();
		};
		const onOnline = () => {
			flush();
			sendDwell();
		};
		// Waktu hanya dihitung saat tab ujian terlihat.
		const onVisibility = () => {
			commitDwell();
			if (document.visibilityState === 'hidden') sendDwell();
		};
		startView(items[current].idx);
		const dwellTimer = setInterval(() => {
			commitDwell();
			sendDwell();
		}, 20_000);
		window.addEventListener('beforeunload', beforeUnload);
		window.addEventListener('online', onOnline);
		document.addEventListener('visibilitychange', onVisibility);
		return () => {
			commitDwell();
			sendDwell();
			clearInterval(t);
			clearInterval(dwellTimer);
			document.removeEventListener('visibilitychange', onVisibility);
			clearTimeout(retryTimer);
			window.removeEventListener('beforeunload', beforeUnload);
			window.removeEventListener('online', onOnline);
		};
	});
</script>

<svelte:window onkeydown={onKey} />

<div class="exam">
	<header class="top" style="--done:{(answeredCount / items.length) * 100}%">
		<div class="top-inner">
			<div class="title">
				<strong>{attempt.title}</strong>
				<span class="sub">{CATEGORY_INFO[item.category].name} &middot; soal {current + 1} dari {items.length}</span>
			</div>
			<div class="progress" title="{answeredCount} dari {items.length} soal dijawab">
				<span class="ptext"><b>{answeredCount}</b> / {items.length} dijawab</span>
				<span class="pbar"><i style="width:{(answeredCount / items.length) * 100}%"></i></span>
			</div>
			<div class="timer" class:low={remaining < 5 * 60_000} aria-live="polite" title="Sisa waktu">
				<span class="tlabel">Sisa waktu</span>
				<b>{fmtDuration(remaining)}</b>
			</div>
			<a class="exit" href="/dashboard" title="Jawaban sudah tersimpan. Kamu bisa melanjutkan nanti dari Beranda.">Keluar dulu</a>
		</div>
	</header>

	{#if fatal}
		<div class="banner bad" role="alert">{fatal} Jawaban yang sudah tersimpan tetap dinilai.</div>
	{:else if offline}
		<div class="banner warn" role="alert">
			<strong>Internet terputus.</strong> {pending.size} jawaban belum terkirim dan akan dikirim otomatis saat sinyal kembali.
			Tetap kerjakan soal seperti biasa.
		</div>
	{:else if reconnected}
		<div class="banner ok" role="status">Internet tersambung kembali. Semua jawaban sudah tersimpan.</div>
	{/if}

	<div class="body">
		<section class="question card" style="--fs:{SCALES[scaleIdx]}">
			<div class="row between qhead">
				<div class="row">
					<span class="badge {item.category}">{item.category}</span>
					<span class="small muted catname">{CATEGORY_INFO[item.category].name}</span>
				</div>
				<div class="fontctl" role="group" aria-label="Ukuran huruf">
					<button onclick={() => setScale(scaleIdx - 1)} disabled={scaleIdx === 0} aria-label="Perkecil huruf">A−</button>
					<button onclick={() => setScale(scaleIdx + 1)} disabled={scaleIdx === SCALES.length - 1} aria-label="Perbesar huruf">A+</button>
				</div>
			</div>

			<strong class="qno">Soal {current + 1} <span class="muted">dari {items.length}</span></strong>
			<div class="qbody"><RichText text={item.body} /></div>

			<div class="options" class:pics={imageOnly(item.options)} role="radiogroup" aria-label="Pilihan jawaban">
				{#each item.options as opt, i (i)}
					<button class="opt" class:selected={item.answer === i} role="radio" aria-checked={item.answer === i} onclick={() => choose(i)}>
						<span class="letter">{LETTERS[i]}</span>
						<span class="otext"><RichText text={opt} compact /></span>
					</button>
				{/each}
			</div>

			<p class="small savestate" aria-live="polite">
				{#if pending.has(item.idx) && offline}<span class="warn-t">Menunggu sinyal untuk menyimpan…</span>
				{:else if pending.has(item.idx)}<span class="muted">Menyimpan…</span>
				{:else if item.answer !== null}<span class="ok-t">Jawaban tersimpan</span>
				{:else}<span class="muted">Ketuk salah satu pilihan untuk menjawab.</span>{/if}
			</p>

			<div class="row between actions">
				<button class="btn secondary" onclick={() => go(current - 1)} disabled={current === 0}>← Sebelumnya</button>
				<button class="btn flag" class:on={item.flagged} onclick={toggleFlag}>
					{item.flagged ? 'Ditandai ragu' : 'Tandai ragu'}
				</button>
				{#if current < items.length - 1}
					<button class="btn" onclick={() => go(current + 1)}>Berikutnya →</button>
				{:else}
					<button class="btn danger" onclick={() => (confirmOpen = true)}>Selesai</button>
				{/if}
			</div>
			<p class="small muted hint">Pintasan keyboard: tombol A–E untuk memilih, ← → untuk berpindah soal.</p>
		</section>

		<button class="btn secondary nav-toggle" onclick={() => (navOpen = !navOpen)}>
			{navOpen ? 'Tutup daftar soal' : `Lihat daftar soal (${answeredCount}/${items.length} dijawab)`}
		</button>

		<aside class="nav card" class:open={navOpen}>
			<div class="nav-head">
				<strong>Daftar soal</strong>
				<span class="small muted">{answeredCount}/{items.length} dijawab</span>
			</div>
			<div class="nav-scroll">
				{#each sections as s (s.cat)}
					<div class="section">
						<div class="sec-title"><span class="badge {s.cat}">{s.cat}</span> {CATEGORY_INFO[s.cat].name}</div>
						<div class="nums">
							{#each s.list as it (it.idx)}
								<button
									class="num"
									class:answered={it.answer !== null}
									class:flagged={it.flagged}
									class:current={it.idx === item.idx}
									onclick={() => go(items.indexOf(it))}
									aria-label="Soal {it.idx + 1}">{it.idx + 1}</button
								>
							{/each}
						</div>
					</div>
				{/each}
			</div>
			<div class="nav-foot">
				<div class="legend small muted">
					<span><i class="sw answered"></i> Dijawab</span>
					<span><i class="sw flagged"></i> Ragu-ragu</span>
					<span><i class="sw"></i> Belum</span>
				</div>
				<button class="btn danger finish" onclick={() => (confirmOpen = true)}>Selesai & kumpulkan</button>
			</div>
		</aside>
	</div>
</div>

<form method="POST" action="?/finish" bind:this={finishForm} hidden></form>

{#if confirmOpen}
	<div class="backdrop" role="presentation" onclick={() => (confirmOpen = false)}>
		<div class="card modal" role="dialog" aria-modal="true" tabindex="-1" onclick={(e) => e.stopPropagation()} onkeydown={() => {}}>
			<h2>Akhiri ujian sekarang?</h2>
			<p>
				Kamu sudah menjawab <strong>{answeredCount}</strong> dari {items.length} soal.
				{#if items.length - answeredCount > 0}<br /><span class="err">{items.length - answeredCount} soal belum dijawab.</span>{/if}
				{#if flaggedCount > 0}<br />{flaggedCount} soal masih ditandai ragu-ragu.{/if}
			</p>
			{#if pending.size > 0}
				<div class="alert error small">{pending.size} jawaban belum terkirim karena internet. Sebaiknya tunggu sampai sinyal kembali.</div>
			{/if}
			<p class="small muted">Setelah diakhiri, jawaban tidak dapat diubah.</p>
			<div class="row" style="justify-content:flex-end">
				<button class="btn secondary" onclick={() => (confirmOpen = false)}>Kembali mengerjakan</button>
				<button class="btn danger" onclick={submitFinish}>Ya, akhiri</button>
			</div>
		</div>
	</div>
{/if}

<style>
	.exam { --top-h: 64px; min-height: 100vh; display: flex; flex-direction: column; }
	/* Header selebar konten, supaya judul, progres, dan waktu sejajar dengan soal */
	.top { position: sticky; top: 0; z-index: 5; background: var(--surface); border-bottom: 1px solid var(--border); }
	.top-inner {
		max-width: 1280px; margin: 0 auto; height: var(--top-h); padding: 0 24px;
		display: grid; grid-template-columns: minmax(0, 1fr) 260px auto auto; align-items: center; gap: 24px;
	}
	.title { display: flex; flex-direction: column; min-width: 0; line-height: 1.25; }
	.title strong { font-size: 1rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.sub { font-size: 0.82rem; color: var(--muted); }
	.progress { display: flex; flex-direction: column; gap: 6px; }
	.ptext { font-size: 0.8rem; color: var(--muted); }
	.ptext b { color: var(--text); font-variant-numeric: tabular-nums; }
	.pbar { height: 6px; border-radius: 6px; background: var(--surface-2); overflow: hidden; }
	.pbar i { display: block; height: 100%; background: var(--success); transition: width 0.2s; }
	.timer {
		display: flex; flex-direction: column; align-items: flex-end; line-height: 1.15;
		padding: 6px 14px; border-radius: 8px; background: var(--primary-soft); color: var(--primary);
	}
	.timer b { font-size: 1.35rem; font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: 0.01em; }
	.timer.low { background: var(--danger-soft); color: var(--danger); }
	.tlabel { font-size: 0.72rem; font-weight: 600; opacity: 0.85; }
	.exit {
		height: 38px; padding: 0 14px; display: inline-flex; align-items: center; border-radius: 8px;
		border: 1px solid var(--border); color: var(--text); font-size: 0.88rem; font-weight: 600; text-decoration: none !important; white-space: nowrap;
	}
	.exit:hover { background: var(--surface-2); }

	.banner { position: sticky; top: var(--top-h); z-index: 4; padding: 12px 16px; font-size: 0.98rem; text-align: center; }
	.banner.warn { background: var(--warning); color: #fff; }
	.banner.ok { background: var(--success); color: #fff; }
	.banner.bad { background: var(--danger); color: #fff; }

	.body {
		flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 20px; align-items: start;
		max-width: 1280px; width: 100%; margin: 0 auto; padding: 20px 24px 40px;
	}
	.question { padding: 24px 28px; }
	.qhead { margin-bottom: 10px; }
	.fontctl { display: flex; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
	.fontctl button {
		font: inherit; font-weight: 800; min-width: 44px; height: 36px; border: 0; cursor: pointer;
		background: var(--surface); color: var(--text);
	}
	.fontctl button + button { border-left: 1px solid var(--border); font-size: 1.1rem; }
	.fontctl button:disabled { opacity: 0.4; cursor: default; }
	.qno { display: block; font-size: calc(1rem * var(--fs)); margin-bottom: 6px; }
	.qbody { font-size: calc(1.08rem * var(--fs)); line-height: 1.6; white-space: pre-line; margin: 0 0 18px; }
	.options { display: grid; gap: 10px; }
	/* Pilihan berupa gambar saja (soal figural): berjajar, huruf di atas gambar. */
	.options.pics { grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); }
	.options.pics .opt { flex-direction: column; align-items: center; gap: 6px; padding: 10px 8px; }
	.opt {
		display: flex; gap: 12px; align-items: flex-start; text-align: left;
		font: inherit; font-size: calc(1rem * var(--fs)); line-height: 1.5; color: inherit; cursor: pointer;
		padding: 14px; border-radius: 12px; min-height: 52px;
		background: var(--surface); border: 1.5px solid var(--border);
	}
	.opt:hover { border-color: var(--primary); }
	.opt.selected { border-color: var(--primary); background: var(--primary-soft); }
	.letter {
		flex: none; width: 30px; height: 30px; border-radius: 50%;
		display: grid; place-items: center; font-weight: 700; font-size: 0.9rem;
		background: var(--surface-2);
	}
	.opt.selected .letter { background: var(--primary); color: var(--primary-ink); }
	.savestate { margin: 12px 0 0; min-height: 1.4em; }
	.ok-t { color: var(--success); font-weight: 600; }
	.warn-t { color: var(--warning); font-weight: 600; }
	.actions { margin-top: 16px; }
	.flag { background: var(--warning-soft); color: var(--warning); }
	.flag.on { background: var(--warning); color: #fff; }
	.hint { margin: 14px 0 0; }
	@media (hover: none) { .hint { display: none; } }
	.err { color: var(--danger); }

	/* Daftar soal: menempel, dengan area gulir sendiri dan tombol Selesai selalu terlihat */
	.nav {
		position: sticky; top: calc(var(--top-h) + 20px); padding: 0; overflow: hidden;
		display: flex; flex-direction: column; max-height: calc(100vh - var(--top-h) - 40px);
	}
	.nav-head { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border-bottom: 1px solid var(--border); }
	.nav-scroll { overflow-y: auto; padding: 4px 16px 12px; flex: 1; min-height: 0; }
	.section { margin-top: 12px; }
	.sec-title { display: flex; align-items: center; gap: 8px; font-size: 0.82rem; color: var(--muted); margin-bottom: 8px; }
	.nums { display: grid; grid-template-columns: repeat(auto-fill, minmax(34px, 1fr)); gap: 5px; }
	.num {
		font: inherit; font-size: 0.8rem; font-weight: 600; cursor: pointer; font-variant-numeric: tabular-nums;
		height: 34px; border-radius: 6px; border: 1px solid var(--border);
		background: var(--surface); color: var(--text);
	}
	.num:hover { border-color: var(--primary); }
	.num.answered { background: var(--success); color: #fff; border-color: var(--success); }
	.num.flagged { background: var(--warning); color: #fff; border-color: var(--warning); }
	.num.current { outline: 2px solid var(--primary); outline-offset: 1px; }
	.nav-foot { padding: 12px 16px 16px; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: 10px; }
	.legend { display: flex; gap: 14px; flex-wrap: wrap; }
	.sw { display: inline-block; width: 11px; height: 11px; border-radius: 3px; border: 1px solid var(--border); vertical-align: -1px; }
	.sw.answered { background: var(--success); border-color: var(--success); }
	.sw.flagged { background: var(--warning); border-color: var(--warning); }
	.finish { width: 100%; }
	.nav-toggle { display: none; }

	.backdrop { position: fixed; inset: 0; background: rgb(0 0 0 / 0.45); display: grid; place-items: center; padding: 16px; z-index: 20; }
	.modal { max-width: 460px; width: 100%; }

	@media (max-width: 1080px) {
		.top-inner { grid-template-columns: minmax(0, 1fr) 180px auto auto; gap: 16px; }
	}
	@media (max-width: 860px) {
		.exam { --top-h: 58px; }
		.top-inner { grid-template-columns: minmax(0, 1fr) auto auto; gap: 10px; padding: 0 12px; }
		.progress { display: none; }
		.title strong { font-size: 0.92rem; }
		.tlabel { display: none; }
		.timer { padding: 6px 10px; }
		.timer b { font-size: 1.15rem; }
		.exit { padding: 0 10px; font-size: 0.82rem; }
		.top::after { content: ''; display: block; height: 3px; background: linear-gradient(90deg, var(--success) var(--done, 0%), var(--surface-2) 0); }
		.body { grid-template-columns: minmax(0, 1fr); padding: 12px; gap: 12px; }
		.question { padding: 18px 16px; }
		.nav { display: none; position: static; max-height: none; }
		.nav.open { display: flex; }
		.nav-toggle { display: inline-flex; }
		.actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
		.actions .btn { padding: 12px; font-size: 0.95rem; }
		.actions .flag { grid-column: 1 / -1; order: 3; }
		.sub { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 0.75rem; }
	}
</style>
