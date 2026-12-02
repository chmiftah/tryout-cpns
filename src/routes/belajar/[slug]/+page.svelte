<script lang="ts">
	import { fmtDate } from '#lib/format.ts';
	import { CATEGORY_INFO } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const m = $derived(data.material);
	const PASS = 70;
	let starting = $state(false);
</script>

<svelte:head><title>{m.title} · Belajar</title></svelte:head>

<div class="layout">
	<div class="main">
		<header class="head {m.category}">
			<p class="kicker">
				<a href="/belajar/semua?seri={m.category}">{CATEGORY_INFO[m.category].name}</a>
				<span>Materi {data.episode} dari {data.series.length}</span>
			</p>
			<h1>{m.title}</h1>
			<p class="summary">{m.summary}</p>
			<p class="meta">
				{data.readMin} menit baca &middot; kuis 5 soal{#if data.bestPct !== null}&nbsp;&middot; nilai kuis terbaik {data.bestPct}%{/if}
			</p>
		</header>

		<article class="prose">{@html m.html}</article>

		<section class="cta">
			<div>
				<strong>Uji pemahamanmu</strong>
				<p>5 soal acak dari materi ini, 10 menit, dengan pembahasan. Waktu mulai berjalan saat kamu siap.</p>
			</div>
			<form method="POST" action="?/quiz" onsubmit={() => (starting = true)}>
				<button class="btn" disabled={starting}>{starting ? 'Menyiapkan…' : 'Mulai kuis'}</button>
			</form>
		</section>

		{#if data.deck}
			<a class="cta flash" href="/flashcard/{data.deck.id}">
				<div>
					<strong>Hafalkan dengan flashcard</strong>
					<p>{data.deck.cards} kartu "{data.deck.title}". Cocok untuk menghafal pasal, tanggal, dan istilah dari materi ini.</p>
				</div>
				<span class="btn secondary">Buka kartu</span>
			</a>
		{/if}

		<nav class="epnav" aria-label="Materi lain">
			{#if data.prev}
				<a href="/belajar/{data.prev.slug}">
					<span>Sebelumnya</span>
					<strong>{data.prev.title}</strong>
				</a>
			{:else}<span></span>{/if}
			{#if data.next}
				<a class="right" href="/belajar/{data.next.slug}">
					<span>Berikutnya</span>
					<strong>{data.next.title}</strong>
				</a>
			{:else}
				<a class="right" href="/belajar/semua">
					<span>Bagian ini selesai</span>
					<strong>Lihat materi lainnya</strong>
				</a>
			{/if}
		</nav>
	</div>

	<aside class="side">
		<div class="panel">
			<div class="panel-head"><h2>{CATEGORY_INFO[m.category].name}</h2></div>
			<ol class="eplist">
				{#each data.series as e (e.slug)}
					{@const st = e.quizzes === 0 ? 'baru' : (e.best_pct ?? 0) >= PASS ? 'kuasai' : 'ulang'}
					<li>
						<a href="/belajar/{e.slug}" class:now={e.episode === data.episode} aria-current={e.episode === data.episode ? 'page' : undefined}>
							<span class="num {st}">{e.episode}</span>
							<span class="t">{e.title}</span>
						</a>
					</li>
				{/each}
			</ol>
		</div>

		{#if data.history.length}
			<div class="panel">
				<div class="panel-head"><h2>Riwayat kuis</h2></div>
				<ul class="hist">
					{#each data.history as h (h.id)}
						<li><a href="/hasil/{h.id}"><span class="small muted">{fmtDate(h.finished_at)}</span><b>{h.total}</b></a></li>
					{/each}
				</ul>
			</div>
		{/if}
	</aside>
</div>

<style>
	.cta.flash { margin-top: 12px; color: var(--text); text-decoration: none !important; }
	.cta.flash:hover { border-color: var(--primary); }
	.layout { display: grid; grid-template-columns: minmax(0, 1fr) 290px; gap: 32px; align-items: start; }
	.main { min-width: 0; max-width: 760px; }

	.head { --c: var(--primary); padding-bottom: 22px; margin-bottom: 24px; border-bottom: 1px solid var(--border); }
	.head.TWK { --c: var(--twk); }
	.head.TIU { --c: var(--tiu); }
	.head.TKP { --c: var(--tkp); }
	.kicker { display: flex; gap: 12px; margin: 0 0 10px; font-size: 0.85rem; }
	.kicker a { color: var(--c); font-weight: 700; }
	.kicker span { color: var(--muted); }
	.head h1 { font-size: clamp(1.6rem, 3vw, 2.1rem); margin: 0 0 8px; }
	.summary { margin: 0 0 10px; font-size: 1.05rem; color: var(--muted); }
	.meta { margin: 0; font-size: 0.85rem; color: var(--muted); }

	.prose { max-width: none; font-size: 1.05rem; line-height: 1.75; }
	.prose :global(h2), .prose :global(h3) { font-size: 1.2rem; margin: 1.6em 0 0.5em; }
	.prose :global(h2:first-child), .prose :global(h3:first-child) { margin-top: 0; }
	.prose :global(ul), .prose :global(ol) { padding-left: 1.3em; }
	.prose :global(li) { margin: 6px 0; }

	.cta {
		display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;
		margin-top: 32px; padding: 18px 20px; border-radius: 10px; background: var(--primary-soft);
	}
	.cta p { margin: 4px 0 0; color: var(--muted); font-size: 0.9rem; }
	.cta .btn { padding: 11px 22px; }

	.epnav { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 16px; }
	.epnav a { display: flex; flex-direction: column; gap: 2px; padding: 14px 16px; border: 1px solid var(--border); border-radius: 10px; color: var(--text); text-decoration: none !important; }
	.epnav a:hover { border-color: color-mix(in srgb, var(--primary) 45%, var(--border)); }
	.epnav a span { font-size: 0.8rem; color: var(--muted); }
	.epnav a.right { text-align: right; align-items: flex-end; }

	.side { display: flex; flex-direction: column; gap: 16px; position: sticky; top: 84px; }
	.side h2 { font-size: 0.95rem; }
	.eplist { list-style: none; padding: 0; margin: 0; display: grid; gap: 2px; }
	.eplist a { display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 8px; color: var(--text); text-decoration: none !important; }
	.eplist a:hover { background: var(--surface-2); }
	.eplist a.now { background: var(--primary-soft); color: var(--primary); font-weight: 600; }
	.num { flex: none; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-size: 0.78rem; font-weight: 700; border: 1.5px solid var(--border); color: var(--muted); }
	.num.kuasai { background: var(--success); border-color: var(--success); color: #fff; }
	.num.ulang { border-color: var(--warning); color: var(--warning); }
	.t { font-size: 0.9rem; line-height: 1.3; }
	.hist { list-style: none; padding: 0; margin: 0; }
	.hist a { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border); color: var(--text); text-decoration: none !important; }
	.hist li:last-child a { border-bottom: 0; }

	@media (max-width: 960px) {
		.layout { grid-template-columns: 1fr; }
		.side { position: static; }
	}
	@media (max-width: 640px) {
		.cta form, .cta .btn { width: 100%; }
		.epnav { grid-template-columns: 1fr; }
		.epnav a.right { text-align: left; align-items: flex-start; }
	}
</style>
