<script lang="ts">
	import CategoryIcon from '#lib/components/CategoryIcon.svelte';
	import { page } from '$app/state';
	import { CATEGORY_INFO, type CategoryKey } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const CATS: CategoryKey[] = ['TWK', 'TIU', 'TKP'];
	const PASS = 70;

	const seriParam = $derived(page.url.searchParams.get('seri')?.toUpperCase() ?? '');
	const active = $derived((CATS as string[]).includes(seriParam) ? (seriParam as CategoryKey) : null);
	const series = $derived(
		CATS.filter((c) => !active || c === active)
			.map((c) => ({ c, list: data.materials.filter((m) => m.category === c) }))
			.filter((s) => s.list.length)
	);
	const statusOf = (m: (typeof data.materials)[number]) =>
		m.quizzes === 0 ? 'baru' : (m.best_pct ?? 0) >= PASS ? 'kuasai' : 'ulang';
</script>

<svelte:head><title>{active ? CATEGORY_INFO[active].name : 'Semua materi'} · Belajar</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>{active ? CATEGORY_INFO[active].name : 'Semua materi'}</h1>
		<p>Pelajari materi secara berurutan. Setiap materi berisi ringkasan dan kuis 5 soal.</p>
	</div>
</header>

<nav class="chips tabs" aria-label="Pilih bagian">
	<a class="chip" class:on={!active} href="/belajar/semua">Semua <span class="count">{data.materials.length}</span></a>
	{#each CATS as c (c)}
		<a class="chip" class:on={active === c} href="/belajar/semua?seri={c}">
			{CATEGORY_INFO[c].name} <span class="count">{data.materials.filter((m) => m.category === c).length}</span>
		</a>
	{/each}
</nav>

{#each series as s (s.c)}
	{@const done = s.list.filter((m) => (m.best_pct ?? 0) >= PASS).length}
	{@const nextEp = s.list.find((m) => statusOf(m) !== 'kuasai') ?? s.list[0]}
	<section class="series {s.c}">
		<div class="series-head">
			<div>
				<h2><CategoryIcon cat={s.c} size={36} /> {CATEGORY_INFO[s.c].name}</h2>
				<p class="muted small">
					{CATEGORY_INFO[s.c].desc} &middot; {s.list.length} materi &middot; {s.list.reduce((t, m) => t + m.readMin, 0)} menit baca &middot;
					<b>{done} dari {s.list.length} dikuasai</b>
				</p>
			</div>
			<a class="btn" href="/belajar/{nextEp.slug}">
				{done === s.list.length ? 'Ulangi dari awal' : nextEp.quizzes === 0 && nextEp.episode === 1 ? 'Mulai dari materi 1' : `Lanjut ke materi ${nextEp.episode}`}
			</a>
		</div>

		<ol class="list">
			{#each s.list as m (m.id)}
				{@const st = statusOf(m)}
				{@const isNext = m.id === nextEp.id && done < s.list.length}
				<li>
					<a class="row-item" class:next={isNext} href="/belajar/{m.slug}">
						<span class="num {st}">{m.episode}</span>
						<span class="body">
							<strong>{m.title}{#if isNext}<span class="next-tag">Berikutnya</span>{/if}</strong>
							<span class="desc">{m.summary}</span>
						</span>
						<span class="meta">{m.readMin} menit</span>
						<span class="state {st}">
							{st === 'kuasai' ? `Dikuasai · ${m.best_pct}%` : st === 'ulang' ? `Perlu diulang · ${m.best_pct}%` : 'Belum dipelajari'}
						</span>
						<svg class="chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
					</a>
				</li>
			{/each}
		</ol>
	</section>
{/each}

<style>
	.tabs { margin-bottom: 8px; overflow-x: auto; flex-wrap: nowrap; padding-bottom: 4px; }
	.count { font-size: 0.75rem; color: var(--muted); font-variant-numeric: tabular-nums; }

	.series { margin-top: 28px; }
	.series-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; margin-bottom: 12px; }
	.series-head h2 { display: flex; align-items: center; gap: 10px; margin: 0 0 4px; font-size: 1.2rem; }
	.series-head p { margin: 0; }
	.series-head b { color: var(--text); font-weight: 600; }

	.list { list-style: none; padding: 0; margin: 0; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
	.list li + li { border-top: 1px solid var(--border); }
	.row-item {
		display: grid; grid-template-columns: 36px 1fr auto 170px 18px; align-items: center; gap: 16px;
		padding: 14px 16px; color: var(--text); text-decoration: none !important;
	}
	.row-item:hover { background: var(--surface-2); }
	.row-item.next { background: var(--primary-soft); }
	.num {
		width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; font-size: 0.85rem; font-weight: 700;
		border: 1.5px solid var(--border); color: var(--muted); font-variant-numeric: tabular-nums;
	}
	.num.kuasai { background: var(--success); border-color: var(--success); color: #fff; }
	.num.ulang { border-color: var(--warning); color: var(--warning); }
	.body { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
	.body strong { font-size: 0.97rem; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
	.next-tag { font-size: 0.72rem; font-weight: 600; color: var(--primary); }
	.desc { color: var(--muted); font-size: 0.88rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.meta { font-size: 0.82rem; color: var(--muted); white-space: nowrap; }
	.state { font-size: 0.82rem; font-weight: 600; color: var(--muted); text-align: right; }
	.state.kuasai { color: var(--success); }
	.state.ulang { color: var(--warning); }
	.chev { color: var(--muted); }

	@media (max-width: 760px) {
		.series-head .btn { width: 100%; }
		.row-item { grid-template-columns: 32px 1fr 18px; gap: 12px; padding: 12px; }
		.meta, .desc { display: none; }
		.state { grid-column: 2; text-align: left; margin-top: -6px; }
		.chev { grid-row: 1; grid-column: 3; }
	}
</style>
