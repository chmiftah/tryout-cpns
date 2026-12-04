<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import PracticeQuestions from '#lib/components/PracticeQuestions.svelte';
	import { CATEGORY_INFO } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const m = $derived(data.material);
	const cat = $derived(CATEGORY_INFO[m.category]);
	const url = $derived(`${data.origin}/materi/${m.slug}`);
	const title = $derived(`${m.title}: Materi ${m.category} SKD CPNS | TryoutCPNS`);

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'Article',
			headline: m.title,
			description: m.summary,
			inLanguage: 'id',
			url,
			isAccessibleForFree: true,
			about: `${cat.name} (${m.category}) SKD CPNS`,
			publisher: { '@type': 'Organization', name: 'TryoutCPNS' }
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Materi SKD', item: `${data.origin}/materi` },
				{ '@type': 'ListItem', position: 2, name: `${cat.name} (${m.category})`, item: `${data.origin}/materi#${m.category.toLowerCase()}` },
				{ '@type': 'ListItem', position: 3, name: m.title, item: url }
			]
		}
	]);
</script>

<Seo {title} description={`${m.summary} Ringkasan materi ${m.category} SKD CPNS dengan contoh soal dan pembahasan.`} {url} type="article" {jsonLd} />

<nav class="crumbs small" aria-label="Breadcrumb">
	<a href="/materi">Materi SKD</a><span>/</span><a href="/materi#{m.category.toLowerCase()}">{cat.name}</a>
</nav>

<div class="layout">
	<article>
		<header class="head">
			<span class="badge {m.category}">{m.category}</span>
			<span class="small muted">Materi {data.episode} dari {data.series.length} · {m.readMin} menit baca</span>
			<h1>{m.title}</h1>
			<p class="lead">{m.summary}</p>
		</header>

		<div class="prose">{@html m.html}</div>

		{#if data.samples.length}
			<section class="samples" aria-labelledby="contoh">
				<h2 id="contoh">Contoh soal {m.title}</h2>
				<p class="muted small">Pilih jawaban untuk melihat kunci dan pembahasannya.</p>
				<PracticeQuestions questions={data.samples} />
				{#if data.moreSamples}<a class="more" href={data.moreSamples}>Lihat lebih banyak contoh soal {m.title} →</a>{/if}
			</section>
		{/if}

		<aside class="cta panel">
			<div>
				<strong>Latih materi ini dengan kuis{m.qcount ? ` (${m.qcount} soal di bank soal)` : ''}</strong>
				<p class="small muted">Daftar gratis untuk mengerjakan kuis lengkap dengan pembahasan, menyimpan progres, dan mencoba simulasi SKD 110 soal.</p>
			</div>
			<a class="btn" href="/register">Daftar gratis</a>
		</aside>

		<nav class="pager">
			{#if data.prev}<a href="/materi/{data.prev.slug}">← {data.prev.title}</a>{:else}<span></span>{/if}
			{#if data.next}<a href="/materi/{data.next.slug}">{data.next.title} →</a>{/if}
		</nav>
	</article>

	<aside class="side">
		<div class="panel series">
			<strong>{cat.name}</strong>
			<ol>
				{#each data.series as s, i (s.slug)}
					<li><a href="/materi/{s.slug}" class:on={s.slug === m.slug} aria-current={s.slug === m.slug ? 'page' : undefined}><span>{i + 1}</span>{s.title}</a></li>
				{/each}
			</ol>
			<a class="small all" href="/materi">Semua {data.total} materi →</a>
		</div>
	</aside>
</div>

<style>
	.crumbs { display: flex; gap: 8px; margin: 4px 0 14px; color: var(--muted); }
	.layout { display: grid; grid-template-columns: minmax(0, 1fr) 280px; gap: 28px; align-items: start; }
	.head { margin-bottom: 18px; }
	.head .badge { margin-right: 8px; }
	.head h1 { font-size: clamp(1.6rem, 3.4vw, 2.1rem); margin: 10px 0 8px; letter-spacing: -0.02em; }
	.lead { color: var(--muted); font-size: 1.05rem; margin: 0; line-height: 1.6; }
	.prose { max-width: none; font-size: 1.04rem; line-height: 1.75; }
	.prose :global(h2), .prose :global(h3) { font-size: 1.2rem; margin: 1.6em 0 0.5em; }
	.prose :global(ul), .prose :global(ol) { padding-left: 1.3em; }

	.samples { margin-top: 32px; padding-top: 20px; border-top: 1px solid var(--border); }
	.samples h2 { font-size: 1.2rem; margin: 0 0 4px; }
	.more { display: inline-block; margin-top: 16px; font-weight: 600; }

	.cta { display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap; margin-top: 28px; border-color: color-mix(in srgb, var(--primary) 35%, var(--border)); }
	.cta p { margin: 4px 0 0; max-width: 56ch; }
	.pager { display: flex; justify-content: space-between; gap: 12px; margin-top: 20px; font-weight: 600; font-size: 0.92rem; }

	.side { position: sticky; top: 80px; }
	.series { padding: 16px; box-shadow: none; }
	.series ol { list-style: none; padding: 0; margin: 10px 0; display: grid; gap: 2px; }
	.series a { display: flex; gap: 8px; padding: 6px 8px; border-radius: 8px; color: var(--text); font-size: 0.88rem; text-decoration: none !important; }
	.series a span { color: var(--muted); min-width: 18px; }
	.series a:hover { background: var(--surface-2); }
	.series a.on { background: var(--primary-soft); color: var(--primary); font-weight: 600; }
	.all { font-weight: 600; }

	@media (max-width: 900px) {
		.layout { grid-template-columns: 1fr; }
		.side { position: static; }
	}
</style>
