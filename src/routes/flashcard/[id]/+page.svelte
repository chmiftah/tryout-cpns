<script lang="ts">
	import { onMount } from 'svelte';
	import type { PageProps } from './$types';

	type Rating = 'lupa' | 'ragu' | 'hafal';
	let { data }: PageProps = $props();

	// svelte-ignore state_referenced_locally
	let queue = $state(data.cards.map((c) => ({ ...c })));
	let pos = $state(0);
	let flipped = $state(false);
	/** Penilaian terakhir tiap kartu di sesi ini. */
	let results = $state<Record<number, Rating>>({});
	/** Penilaian per posisi antrean, untuk bilah progres bersegmen. */
	let log = $state<Rating[]>([]);
	let repeats: Record<number, number> = {};
	let startedAt = Date.now();
	let endedAt = $state(0);

	const card = $derived(queue[pos]);
	const done = $derived(pos >= queue.length);
	const uniqueTotal = $derived(new Set(queue.map((c) => c.id)).size);
	const counts = $derived.by(() => {
		const c = { lupa: 0, ragu: 0, hafal: 0 };
		for (const r of Object.values(results)) c[r]++;
		return c;
	});
	const title = $derived(data.mode === 'today' ? 'Kartu hari ini' : data.deck!.title);
	const CAT_NAME: Record<string, string> = { TWK: 'Wawasan Kebangsaan', TIU: 'Kemampuan Umum', TKP: 'Sikap Kerja' };
	const eyebrow = $derived(data.mode === 'today' ? 'Ulangan harian' : CAT_NAME[data.deck!.category] ?? 'Flashcard');
	const remaining = $derived(queue.length - pos);
	const minutes = $derived(endedAt ? Math.max(1, Math.round((endedAt - startedAt) / 60_000)) : 0);
	const pctOf = (n: number) => (uniqueTotal ? (n / uniqueTotal) * 100 : 0);

	// ---------- Simpan ke server (dengan percobaan ulang bila koneksi putus) ----------
	let saving = $state(0);
	let failed = $state(false);
	async function send(cardId: number, rating: Rating, attempt = 0): Promise<void> {
		saving++;
		try {
			const res = await fetch('/api/flashcard', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ cardId, rating }),
				keepalive: true
			});
			if (!res.ok && res.status >= 500) throw new Error(String(res.status));
			failed = false;
		} catch {
			if (attempt < 4) {
				setTimeout(() => send(cardId, rating, attempt + 1), 1500 * (attempt + 1));
			} else failed = true;
		} finally {
			saving--;
		}
	}

	function rate(r: Rating) {
		if (!card || !flipped) return;
		results[card.id] = r;
		log[pos] = r;
		send(card.id, r);
		// Kartu yang lupa diulang lagi di akhir sesi (paling banyak 3 kali).
		if (r === 'lupa' && (repeats[card.id] ?? 0) < 3) {
			repeats[card.id] = (repeats[card.id] ?? 0) + 1;
			queue.push({ ...card, box: 0, isNew: false, hints: { ...card.hints, hafal: '1 hari' } });
		}
		flipped = false;
		drag = 0;
		pos++;
		if (pos >= queue.length) endedAt = Date.now();
	}
	const flip = () => { if (card) flipped = !flipped; };

	function restartForgotten() {
		const ids = Object.entries(results).filter(([, r]) => r !== 'hafal').map(([id]) => Number(id));
		const seen = new Set<number>();
		queue = queue.filter((c) => ids.includes(c.id) && !seen.has(c.id) && seen.add(c.id)).map((c) => ({ ...c }));
		results = {};
		log = [];
		repeats = {};
		pos = 0;
		flipped = false;
		startedAt = Date.now();
	}

	// ---------- Keyboard ----------
	onMount(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.target instanceof HTMLElement && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
			if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
			else if (flipped && e.key === '1') rate('lupa');
			else if (flipped && e.key === '2') rate('ragu');
			else if (flipped && e.key === '3') rate('hafal');
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});

	// ---------- Geser di HP: kanan = hafal, kiri = lupa ----------
	let drag = $state(0);
	let startX: number | null = null;
	let moved = false;
	function down(e: PointerEvent) { startX = e.clientX; moved = false; }
	function move(e: PointerEvent) {
		if (startX === null || !flipped) return;
		drag = e.clientX - startX;
		if (Math.abs(drag) > 8) moved = true;
	}
	function up() {
		if (startX === null) return;
		startX = null;
		if (flipped && drag > 90) return rate('hafal');
		if (flipped && drag < -90) return rate('lupa');
		drag = 0;
		if (!moved) flip();
	}
</script>

<svelte:head><title>{title} · Flashcard</title></svelte:head>

<div class="study">
	<header class="top">
		<a class="close" href="/flashcard" aria-label="Keluar ke daftar dek" title="Keluar">
			<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
		</a>
		<div class="ttl">
			<span class="eyebrow">{eyebrow}{#if data.all} · ulang semua{/if}</span>
			<h1>{title}</h1>
		</div>
		{#if queue.length && !done}<span class="count"><b>{pos + 1}</b> / {queue.length}</span>{/if}
	</header>

	{#if queue.length && !done}
		<div class="track" class:dense={queue.length > 40} aria-hidden="true">
			{#if queue.length > 40}
				<i class="fill" style="width:{(pos / queue.length) * 100}%"></i>
			{:else}
				{#each queue as _, i (i)}<i class={log[i] ?? (i === pos ? 'cur' : '')}></i>{/each}
			{/if}
		</div>
		<div class="tally small">
			<span><i class="dot hafal"></i>{counts.hafal} hafal</span>
			<span><i class="dot ragu"></i>{counts.ragu} ragu</span>
			<span><i class="dot lupa"></i>{counts.lupa} lupa</span>
		</div>
	{/if}

	{#if queue.length === 0}
		<div class="panel empty">
			<span class="empty-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
			{#if data.mode === 'today'}
				<h2>Tidak ada kartu yang perlu diulang</h2>
				<p class="muted">Hafalanmu sudah terjadwal. Tambah kartu baru dari salah satu dek.</p>
				<div class="row center"><a class="btn" href="/flashcard">Pilih dek</a></div>
			{:else}
				<h2>Semua kartu di dek ini sudah diulang</h2>
				<p class="muted">Kartu akan muncul lagi sesuai jadwalnya. Kamu tetap bisa mengulang semuanya sekarang.</p>
				<div class="row center">
					<a class="btn" href="/flashcard/{data.deck!.id}?semua=1">Ulang semua kartu</a>
					<a class="btn secondary" href="/flashcard">Pilih dek lain</a>
				</div>
			{/if}
		</div>
	{:else if done}
		<div class="panel summary">
			<span class="eyebrow">Sesi selesai</span>
			<h2>{counts.hafal === uniqueTotal ? 'Semua kartu kamu hafal' : `${counts.hafal} dari ${uniqueTotal} kartu kamu hafal`}</h2>
			<p class="muted">{uniqueTotal} kartu dalam {minutes} menit</p>

			<div class="split-bar" role="img" aria-label="{counts.hafal} hafal, {counts.ragu} ragu, {counts.lupa} lupa">
				<i class="hafal" style="width:{pctOf(counts.hafal)}%"></i>
				<i class="ragu" style="width:{pctOf(counts.ragu)}%"></i>
				<i class="lupa" style="width:{pctOf(counts.lupa)}%"></i>
			</div>
			<div class="res">
				<div><span><i class="dot hafal"></i>Hafal</span><b>{counts.hafal}</b><small>muncul lagi beberapa hari lagi; dikuasai setelah 3 kali hafal</small></div>
				<div><span><i class="dot ragu"></i>Ragu</span><b>{counts.ragu}</b><small>diulang besok</small></div>
				<div><span><i class="dot lupa"></i>Lupa</span><b>{counts.lupa}</b><small>diulang hari ini</small></div>
			</div>

			{#if failed}<p class="alert error small">Sebagian penilaian belum tersimpan karena koneksi terputus. Coba sesi lagi saat internet stabil.</p>{/if}
			<div class="row center">
				{#if counts.lupa + counts.ragu > 0}<button class="btn" onclick={restartForgotten}>Ulang {counts.lupa + counts.ragu} kartu yang belum hafal</button>{/if}
				<a class="btn secondary" href="/flashcard">Kembali ke daftar dek</a>
			</div>
		</div>
	{:else if card}
		<div class="stage {card.category}">
			{#if remaining > 2}<i class="under u2" aria-hidden="true"></i>{/if}
			{#if remaining > 1}<i class="under u1" aria-hidden="true"></i>{/if}
			<button
				class="card" class:flipped
				style="--drag:{drag}px; --tilt:{drag / 28}deg"
				class:yes={drag > 90} class:no={drag < -90}
				onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={() => { startX = null; drag = 0; }}
				aria-label={flipped ? 'Jawaban. Ketuk untuk melihat pertanyaan.' : 'Pertanyaan. Ketuk untuk melihat jawaban.'}
			>
				<div class="inner">
					<div class="face front">
						<div class="meta">
							<span class="badge {card.category}">{card.category}</span>
							{#if data.mode === 'today'}<span class="deckname">{card.deck}</span>{/if}
							<span class="state">{card.isNew ? 'Kartu baru' : 'Ulangan'}</span>
						</div>
						<div class="body">
							<span class="side">Pertanyaan</span>
							<p class="text">{card.front}</p>
						</div>
						<span class="hint">Ketuk kartu untuk melihat jawaban</span>
					</div>
					<div class="face backside">
						<div class="meta">
							<span class="badge {card.category}">{card.category}</span>
							<span class="q">{card.front}</span>
						</div>
						<div class="body">
							<span class="side">Jawaban</span>
							<p class="text answer">{card.back}</p>
						</div>
						<span class="hint swipe">Geser kanan jika hafal, kiri jika lupa</span>
						<span class="stamp yes-stamp" aria-hidden="true">Hafal</span>
						<span class="stamp no-stamp" aria-hidden="true">Lupa</span>
					</div>
				</div>
			</button>
		</div>

		<div class="actions">
			{#if flipped}
				<button class="r lupa" onclick={() => rate('lupa')}><kbd>1</kbd><b>Lupa</b><span>lagi {card.hints.lupa}</span></button>
				<button class="r ragu" onclick={() => rate('ragu')}><kbd>2</kbd><b>Ragu</b><span>lagi {card.hints.ragu}</span></button>
				<button class="r hafal" onclick={() => rate('hafal')}><kbd>3</kbd><b>Hafal</b><span>lagi {card.hints.hafal}</span></button>
			{:else}
				<button class="reveal" onclick={flip}>Lihat jawaban <kbd>Spasi</kbd></button>
			{/if}
		</div>
		<p class="tip small muted">{flipped ? 'Jujur saja menilai diri sendiri. Kartu yang lupa akan muncul lagi di sesi ini.' : 'Coba jawab dalam hati dulu, baru balik kartunya.'}</p>
	{/if}
</div>

<style>
	.study { max-width: 680px; margin: 0 auto; }

	/* ---------- Kepala ---------- */
	.top { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; }
	.close {
		flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center;
		border: 1px solid var(--border); background: var(--surface); color: var(--muted);
	}
	.close:hover { color: var(--text); border-color: var(--text); }
	.ttl { flex: 1; min-width: 0; }
	.ttl .eyebrow { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.eyebrow { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
	.ttl h1 { margin: 1px 0 0; font-size: 1.25rem; line-height: 1.25; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.count { flex: none; font-size: 0.95rem; color: var(--muted); font-variant-numeric: tabular-nums; }
	.count b { color: var(--text); font-size: 1.15rem; }

	.track { display: flex; gap: 3px; height: 6px; }
	.track i { flex: 1; border-radius: 3px; background: var(--surface-2); border: 1px solid var(--border); }
	.track i.cur { background: var(--primary); border-color: var(--primary); }
	.track i.hafal { background: var(--success); border-color: var(--success); }
	.track i.ragu { background: var(--warning); border-color: var(--warning); }
	.track i.lupa { background: var(--danger); border-color: var(--danger); }
	.track.dense { border-radius: 6px; background: var(--surface-2); overflow: hidden; }
	.track.dense i.fill { flex: none; border: 0; border-radius: 0; background: var(--primary); }
	.tally { display: flex; gap: 14px; justify-content: flex-end; margin: 8px 0 18px; color: var(--muted); }
	.tally span { display: inline-flex; align-items: center; gap: 6px; }
	.dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
	.dot.hafal { background: var(--success); }
	.dot.ragu { background: var(--warning); }
	.dot.lupa { background: var(--danger); }

	/* ---------- Kartu ---------- */
	.stage { position: relative; perspective: 1600px; padding-bottom: 18px; --c: var(--primary); }
	.stage.TWK { --c: var(--twk); }
	.stage.TIU { --c: var(--tiu); }
	.stage.TKP { --c: var(--tkp); }
	.under { position: absolute; left: 0; right: 0; top: 0; bottom: 18px; border-radius: 20px; border: 1px solid var(--border); background: var(--surface); transform-origin: 50% 100%; }
	.u1 { transform: translateY(8px) scale(0.96); }
	.u2 { transform: translateY(16px) scale(0.92); opacity: 0.6; }

	.card {
		position: relative; display: block; width: 100%; padding: 0; border: 0; background: none; cursor: pointer; font: inherit; color: inherit; text-align: left;
		transform: translateX(var(--drag)) rotate(var(--tilt)); transition: transform 0.18s; touch-action: pan-y; user-select: none; -webkit-user-select: none;
	}
	.inner { position: relative; min-height: 340px; transition: transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1); transform-style: preserve-3d; }
	.card.flipped .inner { transform: rotateY(180deg); }
	.face {
		position: absolute; inset: 0; display: flex; flex-direction: column; padding: 20px 26px 18px;
		border: 1px solid var(--border); border-radius: 20px; background: var(--surface); backface-visibility: hidden; -webkit-backface-visibility: hidden;
		box-shadow: 0 1px 2px rgb(17 24 39 / 0.04), 0 8px 24px rgb(17 24 39 / 0.06);
		overflow: hidden;
	}
	.face::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 5px; background: var(--c); }
	.backside { transform: rotateY(180deg); }
	.card:focus-visible .face { outline: 2px solid var(--primary); outline-offset: 2px; }

	.meta { display: flex; align-items: center; gap: 8px; min-height: 24px; }
	.deckname { font-size: 0.82rem; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.state { margin-left: auto; font-size: 0.75rem; font-weight: 700; color: var(--muted); flex: none; }
	.q { font-size: 0.85rem; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

	.body { flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 10px; padding: 16px 0; text-align: center; }
	.side { font-size: 0.7rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--c); }
	.text { margin: 0; font-size: clamp(1.3rem, 3vw, 1.75rem); font-weight: 700; line-height: 1.35; white-space: pre-line; max-width: 30ch; }
	.text.answer { font-size: clamp(1.1rem, 2.5vw, 1.35rem); font-weight: 500; line-height: 1.55; max-width: 44ch; }
	.hint { text-align: center; font-size: 0.82rem; color: var(--muted); }
	.swipe { display: none; }
	@media (pointer: coarse) { .swipe { display: block; } }

	.stamp {
		position: absolute; top: 22px; padding: 4px 12px; border: 2px solid; border-radius: 8px; font-weight: 800; letter-spacing: 0.06em;
		text-transform: uppercase; font-size: 0.9rem; opacity: 0; transition: opacity 0.12s;
	}
	.yes-stamp { left: 22px; color: var(--success); transform: rotate(-8deg); }
	.no-stamp { right: 22px; color: var(--danger); transform: rotate(8deg); }
	.card.yes .yes-stamp, .card.no .no-stamp { opacity: 1; }
	.card.yes .backside { border-color: var(--success); }
	.card.no .backside { border-color: var(--danger); }

	/* ---------- Tombol ---------- */
	.actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 8px; }
	.reveal {
		grid-column: 1 / -1; display: flex; align-items: center; justify-content: center; gap: 10px; padding: 15px; border: 0; border-radius: 14px;
		background: var(--primary); color: var(--primary-ink); font: inherit; font-weight: 700; font-size: 1.02rem; cursor: pointer;
	}
	.reveal:hover { opacity: 0.94; }
	.reveal kbd { background: color-mix(in srgb, var(--primary-ink) 18%, transparent); color: inherit; border-color: transparent; }
	.r {
		position: relative; display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 13px 8px 11px; border-radius: 14px; cursor: pointer;
		border: 1px solid var(--border); background: var(--surface); color: var(--text); font: inherit;
	}
	.r b { font-size: 1.02rem; }
	.r span { font-size: 0.78rem; color: var(--muted); }
	.r kbd { position: absolute; top: 7px; left: 8px; }
	.r.lupa b { color: var(--danger); }
	.r.ragu b { color: var(--warning); }
	.r.hafal b { color: var(--success); }
	.r.lupa:hover { border-color: var(--danger); background: var(--danger-soft); }
	.r.ragu:hover { border-color: var(--warning); background: var(--warning-soft); }
	.r.hafal:hover { border-color: var(--success); background: var(--success-soft); }
	kbd {
		font: inherit; font-size: 0.68rem; font-weight: 700; line-height: 1; padding: 3px 6px; border-radius: 5px;
		border: 1px solid var(--border); background: var(--surface-2); color: var(--muted);
	}
	@media (pointer: coarse) { kbd { display: none; } }
	.tip { text-align: center; margin: 12px 0 0; }

	/* ---------- Kosong & ringkasan ---------- */
	.empty, .summary { padding: 34px 28px; text-align: center; }
	.empty h2, .summary h2 { margin: 6px 0 4px; font-size: 1.35rem; }
	.empty p, .summary > p { margin: 4px 0; }
	.empty-ic { width: 52px; height: 52px; border-radius: 50%; display: inline-grid; place-items: center; background: var(--success-soft); color: var(--success); margin-bottom: 6px; }
	.split-bar { display: flex; height: 12px; border-radius: 12px; overflow: hidden; background: var(--surface-2); margin: 22px 0 14px; }
	.split-bar i { display: block; height: 100%; }
	.split-bar .hafal { background: var(--success); }
	.split-bar .ragu { background: var(--warning); }
	.split-bar .lupa { background: var(--danger); }
	.res { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; text-align: left; }
	.res div { display: flex; flex-direction: column; gap: 2px; padding: 12px 14px; border-radius: 12px; border: 1px solid var(--border); }
	.res span { display: inline-flex; align-items: center; gap: 6px; font-size: 0.82rem; font-weight: 600; color: var(--muted); }
	.res b { font-size: 1.6rem; font-variant-numeric: tabular-nums; line-height: 1.2; }
	.res small { font-size: 0.75rem; color: var(--muted); }
	.row.center { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin-top: 20px; }
	.alert { margin-top: 14px; }

	@media (max-width: 640px) {
		.inner { min-height: 300px; }
		.face { padding: 18px 18px 16px; }
		.tally { justify-content: flex-start; }
		.res { grid-template-columns: 1fr; }
		.summary, .empty { padding: 26px 18px; }
		.row.center .btn { width: 100%; justify-content: center; }
	}
</style>
