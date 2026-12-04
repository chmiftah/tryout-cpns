<script lang="ts">
	import RichText from '#lib/components/RichText.svelte';
	import { imageOnly } from '#lib/rich.ts';
	import { fmtDate, fmtDuration } from '#lib/format.ts';
	import { CATEGORY_INFO } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const a = $derived(data.attempt);
	const LETTERS = ['A', 'B', 'C', 'D', 'E'];

	const cats = $derived(
		([
			['TWK', a.score_twk, a.pg_twk],
			['TIU', a.score_tiu, a.pg_tiu],
			['TKP', a.score_tkp, a.pg_tkp]
		] as const)
			.filter(([c]) => data.max[c] > 0)
			.map(([c, score, pg]) => ({ c, score: score ?? 0, pg: pg ?? 0, max: data.max[c], ok: (score ?? 0) >= (pg ?? 0) }))
	);
	const counts = $derived({
		benar: data.items.filter((i) => i.status === 'benar').length,
		salah: data.items.filter((i) => i.status === 'salah').length,
		kosong: data.items.filter((i) => i.status === 'kosong').length
	});

	type Filter = 'semua' | 'benar' | 'salah' | 'kosong' | 'TWK' | 'TIU' | 'TKP';
	let filter = $state<Filter>('semua');
	const shown = $derived(
		data.items.filter((i) =>
			filter === 'semua' ? true : filter === 'TWK' || filter === 'TIU' || filter === 'TKP' ? i.category === filter : i.status === filter
		)
	);
	const sections = $derived(
		(['TWK', 'TIU', 'TKP'] as const)
			.map((cat) => ({ cat, list: shown.filter((i) => i.category === cat) }))
			.filter((s) => s.list.length)
	);

	// Posisi soal yang sedang dilihat di dalam daftar yang terfilter.
	let pos = $state(0);
	const it = $derived(shown[Math.min(pos, shown.length - 1)]);
	let navOpen = $state(false);
	let sectionEl: HTMLElement;

	function setFilter(f: Filter) {
		filter = f;
		pos = 0;
	}
	function go(i: number, fromNav = false) {
		pos = Math.max(0, Math.min(shown.length - 1, i));
		if (fromNav) navOpen = false;
		// Pastikan soal terlihat (terutama di layar kecil).
		if (sectionEl && sectionEl.getBoundingClientRect().top < 0) sectionEl.scrollIntoView({ behavior: 'smooth' });
	}
	function onKey(e: KeyboardEvent) {
		const tag = (e.target as HTMLElement)?.tagName;
		if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
		if (e.key === 'ArrowRight') go(pos + 1);
		else if (e.key === 'ArrowLeft') go(pos - 1);
	}
</script>

<svelte:head><title>Hasil · {a.title}</title></svelte:head>

{#if data.owner}
	<div class="alert viewing">Kamu melihat hasil milik <strong>{data.owner.name}</strong> sebagai admin. <a href="/admin/users/{data.owner.id}">Kembali ke laporan peserta</a></div>
{/if}

<div class="page-head row between">
	<div>
		<h1>Hasil: {a.title}</h1>
		<p class="muted small">Selesai {fmtDate(a.finished_at!)} · durasi {fmtDuration(a.finished_at! - a.started_at)}</p>
	</div>
	<div class="row">
		<a class="btn secondary" href="/riwayat">Riwayat</a>
		{#if a.kind === 'tryout'}<a class="btn secondary" href="/hasil/{a.id}/analisis">Analisis pengerjaan</a>{/if}
		{#if a.kind === 'tryout'}<a class="btn" href="/tryout">Latihan lagi</a>{:else if a.kind === 'review'}<a class="btn" href="/soal-salah">Latih lagi</a>{:else}<a class="btn" href="/belajar">Kembali belajar</a>{/if}
	</div>
</div>

{#if data.review && !data.owner}
	{@const correct = data.items.filter((i) => i.status === 'benar').length}
	<div class="review-note">
		<strong>Benar {correct} dari {data.items.length} soal.</strong>
		{#if data.review.mastered}<span>{data.review.mastered} soal sudah dikuasai dan keluar dari daftar.</span>{/if}
		{#if data.review.almost}<span>{data.review.almost} soal tinggal dijawab benar sekali lagi.</span>{/if}
		<span>{data.review.remaining ? `Masih ada ${data.review.remaining} soal menunggu dilatih.` : 'Semua soal salahmu sudah dikuasai.'}</span>
	</div>
{:else if a.kind === 'tryout' && data.wrongCount > 0 && !data.owner}
	<a class="review-note link" href="/soal-salah">
		<strong>{data.wrongCount} soal dijawab salah.</strong>
		<span>Soal-soal ini sudah masuk daftar Latih Soal Salah. Latih ulang sampai benar 2 kali berturut-turut →</span>
	</a>
{/if}

<div class="grid summary">
	<div class="card total" class:pass={a.kind === 'tryout' && a.passed} class:fail={a.kind === 'tryout' && !a.passed}>
		<div class="label">Nilai total</div>
		<div class="big">{a.total}</div>
		{#if a.kind === 'tryout'}
			<div class="verdict">{a.passed ? 'Lulus — semua bagian mencapai batas nilai' : 'Belum lulus — ada bagian yang belum mencapai batas nilai'}</div>
			{#if data.previous !== null}
				{@const diff = (a.total ?? 0) - data.previous}
				<div class="small delta">
					{diff > 0 ? `Naik ${diff} poin dari latihan sebelumnya.` : diff < 0 ? `Turun ${-diff} poin dari latihan sebelumnya.` : 'Sama dengan latihan sebelumnya.'}
				</div>
			{/if}
			{#if data.rank}<div class="small">Peringkat #{data.rank.position} dari {data.rank.of} peserta</div>{/if}
		{:else}
			<div class="verdict">{counts.benar} dari {data.items.length} jawaban terbaik</div>
		{/if}
	</div>
	{#each cats as c (c.c)}
		<div class="card cat">
			<div class="row between">
				<span class="badge {c.c}">{c.c}</span>
				{#if a.kind === 'tryout'}<span class="badge {c.ok ? 'ok' : 'no'}">{c.ok ? 'Lulus' : 'Belum lulus'}</span>{/if}
			</div>
			<div class="small muted">{CATEGORY_INFO[c.c].name}</div>
			<div class="big">{c.score}<span class="muted small"> / {c.max}</span></div>
			<div class="bar"><div style="width:{(c.score / c.max) * 100}%"></div>{#if a.kind === 'tryout'}<i style="left:{(c.pg / c.max) * 100}%" title="Batas lulus {c.pg}"></i>{/if}</div>
			{#if a.kind === 'tryout'}<div class="small">{c.ok ? `Batas lulus ${c.pg} — tercapai` : `Batas lulus ${c.pg} — kurang ${c.pg - c.score} lagi`}</div>{/if}
		</div>
	{/each}
</div>

{#if data.advice.length}
	<section class="card advice">
		<h2>Saran belajar berikutnya</h2>
		<p class="muted small">Bagian yang paling perlu kamu pelajari dari latihan ini:</p>
		<ul>
			{#each data.advice as t (t.topic)}
				<li>
					<div class="adv-info">
						<span class="badge {t.category}">{t.category}</span>
						<div>
							<strong>{t.material?.title ?? t.topic}</strong>
							<div class="small muted">Nilaimu {t.pct}% dari {t.n} soal</div>
						</div>
					</div>
					<div class="meter-sm"><i style="width:{t.pct}%"></i></div>
					{#if t.material}<a class="btn sm" href="/belajar/{t.material.slug}">Pelajari materi →</a>{/if}
				</li>
			{/each}
		</ul>
	</section>
{:else if data.items.length}
	<section class="card advice good">
		<h2>Semua bagian sudah dikuasai</h2>
		<p class="muted">Nilaimu di atas 70% untuk setiap topik pada latihan ini. Pertahankan dengan latihan rutin.</p>
	</section>
{/if}

<h2 class="mt" bind:this={sectionEl}>Pembahasan</h2>
<div class="row filters">
	{#each [['semua', `Semua (${data.items.length})`], ['benar', `Benar (${counts.benar})`], ['salah', `Salah (${counts.salah})`], ['kosong', `Kosong (${counts.kosong})`], ...cats.map((c) => [c.c, c.c])] as [f, label] (f)}
		<button class="btn sm {filter === f ? '' : 'secondary'}" onclick={() => setFilter(f as Filter)}>{label}</button>
	{/each}
</div>

{#if !it}
	<p class="muted">Tidak ada soal untuk filter ini.</p>
{:else}
	<div class="review">
		<article class="card q {it.status}">
			<div class="row between">
				<div class="row">
					<span class="badge {it.category}">{it.category}</span>
					<strong>Soal {it.idx + 1} <span class="muted">/ {data.items.length}</span></strong>
				</div>
				<span class="badge {it.status === 'benar' ? 'ok' : 'no'}">
					{it.status === 'kosong' ? 'Tidak dijawab' : it.category === 'TKP' ? `Skor ${it.earned}` : it.status === 'benar' ? 'Benar +5' : 'Salah'}
				</span>
			</div>
			<div class="qbody"><RichText text={it.body} /></div>
			<ol class="opts" class:pics={imageOnly(it.options.map((o) => o.text))}>
				{#each it.options as o, i (i)}
					<li class:key={o.score === it.best} class:wrong={it.answer === i && o.score !== it.best}>
						<span class="letter">{LETTERS[i]}</span>
						<span class="text"><RichText text={o.text} compact /></span>
						{#if it.category === 'TKP'}<span class="pts">{o.score}</span>{/if}
						{#if it.answer === i}<span class="small you">jawabanmu</span>{/if}
					</li>
				{/each}
			</ol>
			{#if it.explanation}
				<div class="explain"><strong>Pembahasan:</strong> <RichText text={it.explanation} /></div>
			{/if}
			<div class="row between actions">
				<button class="btn secondary" onclick={() => go(pos - 1)} disabled={pos === 0}>← Sebelumnya</button>
				<span class="small muted">{pos + 1} / {shown.length}{filter !== 'semua' ? ' (difilter)' : ''}</span>
				<button class="btn" onclick={() => go(pos + 1)} disabled={pos === shown.length - 1}>Berikutnya →</button>
			</div>
			<p class="small muted hint">Pintasan: ← → untuk berpindah soal.</p>
		</article>

		<button class="btn secondary nav-toggle" onclick={() => (navOpen = !navOpen)}>
			{navOpen ? 'Tutup navigasi' : 'Navigasi soal'}
		</button>

		<aside class="nav card" class:open={navOpen}>
			<div class="row between">
				<strong>Navigasi</strong>
				<span class="small muted">{shown.length} soal</span>
			</div>
			{#each sections as sec (sec.cat)}
				<div class="section">
					<span class="badge {sec.cat}">{sec.cat}</span>
					<div class="nums">
						{#each sec.list as n (n.idx)}
							<button
								class="num {n.status}"
								class:current={n.idx === it.idx}
								onclick={() => go(shown.indexOf(n), true)}
								aria-label="Soal {n.idx + 1}, {n.status}"
								><span class="mark" aria-hidden="true">{n.status === 'benar' ? '✓' : n.status === 'salah' ? '✗' : '–'}</span>{n.idx + 1}</button
							>
						{/each}
					</div>
				</div>
			{/each}
			<div class="legend small muted">
				<span><i class="sw benar"></i> ✓ Benar</span>
				<span><i class="sw salah"></i> ✗ Salah / belum maksimal</span>
				<span><i class="sw kosong"></i> – Tidak dijawab</span>
			</div>
		</aside>
	</div>
{/if}

<svelte:window onkeydown={onKey} />

<style>
	.review-note { display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: baseline; margin: 0 0 16px; padding: 12px 16px; border-radius: 12px; background: var(--primary-soft); border: 1px solid color-mix(in srgb, var(--primary) 30%, var(--border)); color: var(--text); font-size: 0.93rem; }
	.review-note span { color: var(--muted); }
	.review-note.link { text-decoration: none !important; }
	.review-note.link:hover { border-color: var(--primary); }
	.viewing { background: var(--primary-soft); color: var(--text); margin-bottom: 16px; }
	.summary { grid-template-columns: 1.3fr repeat(3, 1fr); }
	@media (max-width: 760px) { .summary { grid-template-columns: 1fr 1fr; } .total { grid-column: 1 / -1; } }
	.big { font-size: 2.2rem; font-weight: 800; line-height: 1.1; margin: 6px 0; }
	.total .label { color: var(--muted); font-weight: 600; }
	.total.pass { border-color: var(--success); background: var(--success-soft); }
	.total.fail { border-color: var(--danger); background: var(--danger-soft); }
	.verdict { font-weight: 700; }
	.bar { position: relative; height: 8px; border-radius: 99px; background: var(--surface-2); margin: 8px 0; }
	.bar div { height: 100%; border-radius: 99px; background: var(--primary); }
	.bar i { position: absolute; top: -4px; bottom: -4px; width: 2px; background: var(--text); }
	.mt { margin-top: 28px; }
	.delta { font-weight: 600; margin: 4px 0; }
	.advice { margin-top: 20px; border-left: 4px solid var(--primary); }
	.advice.good { border-left-color: var(--success); }
	.advice h2 { margin-bottom: 2px; }
	.advice p { margin: 0 0 10px; }
	.advice ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
	.advice li { display: grid; grid-template-columns: 1fr 160px auto; gap: 14px; align-items: center; padding: 10px 0; border-top: 1px solid var(--border); }
	.adv-info { display: flex; gap: 10px; align-items: flex-start; }
	.meter-sm { height: 8px; border-radius: 99px; background: var(--surface-2); overflow: hidden; }
	.meter-sm i { display: block; height: 100%; background: var(--warning); }
	@media (max-width: 640px) { .advice li { grid-template-columns: 1fr; gap: 8px; } }
	.filters { margin-bottom: 16px; }
	h2.mt { scroll-margin-top: 72px; }
	.review { display: grid; grid-template-columns: 1fr 300px; gap: 16px; align-items: start; }
	.actions { margin-top: 20px; }
	.hint { margin: 12px 0 0; }
	.nav { position: sticky; top: 76px; max-height: calc(100vh - 92px); overflow-y: auto; }
	.section { margin-top: 14px; }
	.nums { display: grid; grid-template-columns: repeat(auto-fill, minmax(38px, 1fr)); gap: 6px; margin-top: 8px; }
	.num {
		font: inherit; font-size: 0.82rem; font-weight: 600; cursor: pointer; color: #fff;
		height: 36px; border-radius: 8px; border: 1px solid transparent;
	}
	.num.benar, .sw.benar { background: var(--success); }
	.num.salah, .sw.salah { background: var(--danger); }
	.num.kosong, .sw.kosong { background: var(--warning); }
	.num.current { outline: 2px solid var(--primary); outline-offset: 2px; }
	.num { position: relative; }
	.mark { position: absolute; top: 1px; right: 4px; font-size: 0.62rem; line-height: 1; opacity: 0.9; }
	.legend { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; }
	.sw { display: inline-block; width: 12px; height: 12px; border-radius: 3px; vertical-align: -2px; }
	.nav-toggle { display: none; }
	@media (max-width: 860px) {
		.review { grid-template-columns: 1fr; }
		.nav { display: none; position: static; max-height: none; }
		.nav.open { display: block; }
		.nav-toggle { display: inline-flex; order: -2; justify-self: start; }
		.nav.open { order: -1; }
		.actions .btn { padding: 8px 10px; font-size: 0.88rem; }
	}
	.q { border-left: 4px solid var(--border); }
	.q.benar { border-left-color: var(--success); }
	.q.salah { border-left-color: var(--danger); }
	.q.kosong { border-left-color: var(--warning); }
	.qbody { white-space: pre-line; margin: 12px 0; }
	.opts { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
	.opts li { display: flex; gap: 10px; align-items: center; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--border); }
	.opts li.key { border-color: var(--success); background: var(--success-soft); }
	.opts li.wrong { border-color: var(--danger); background: var(--danger-soft); }
	.opts.pics { grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); }
	.opts.pics li { flex-direction: column; align-items: center; gap: 4px; text-align: center; }
	.letter { flex: none; width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; font-size: 0.78rem; font-weight: 700; background: var(--surface-2); }
	.text { flex: 1; }
	.pts { font-weight: 700; font-size: 0.85rem; padding: 0 8px; border-radius: 6px; background: var(--surface-2); }
	.you { font-weight: 700; }
	.explain { margin-top: 12px; padding: 10px 12px; border-radius: 8px; background: var(--surface-2); font-size: 0.93rem; }
</style>
