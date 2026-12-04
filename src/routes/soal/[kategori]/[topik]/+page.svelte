<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import PracticeQuestions from '#lib/components/PracticeQuestions.svelte';
	import { CATEGORY_INFO } from '#lib/categories.ts';
	import { plainPreview } from '#lib/rich.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = $derived(data.topic);
	const cat = $derived(CATEGORY_INFO[t.category]);
	const url = $derived(`${data.origin}${t.path}`);
	const heading = $derived(`Contoh soal ${t.category} ${t.title} dan pembahasannya`);
	const LETTERS = ['A', 'B', 'C', 'D', 'E'];
	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'Quiz',
			name: heading,
			about: `${cat.name} (${t.category}) SKD CPNS`,
			inLanguage: 'id',
			url,
			isAccessibleForFree: true,
			hasPart: data.questions.map((q) => {
				const top = Math.max(...q.options.map((o) => o.score));
				const key = q.options.findIndex((o) => o.score === top);
				return {
					'@type': 'Question',
					name: plainPreview(q.body).slice(0, 200),
					acceptedAnswer: { '@type': 'Answer', text: `${LETTERS[key]}. ${plainPreview(q.options[key].text)}` }
				};
			})
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Contoh soal SKD', item: `${data.origin}/soal` },
				{ '@type': 'ListItem', position: 2, name: `${t.title} (${t.category})`, item: url }
			]
		}
	]);
</script>

<Seo
	title={`Contoh Soal ${t.category} ${t.title} dan Pembahasannya | TryoutCPNS`}
	description={`${data.questions.length} contoh soal ${t.category} ${t.title} untuk SKD CPNS, lengkap dengan kunci jawaban dan pembahasan. Coba jawab langsung, gratis.`}
	{url}
	jsonLd={jsonLd}
/>

<nav class="crumbs small" aria-label="Breadcrumb"><a href="/soal">Contoh soal SKD</a><span>/</span><span>{cat.name}</span></nav>

<div class="layout">
	<article>
		<header class="head">
			<span class="badge {t.category}">{t.category}</span>
			<h1>{heading}</h1>
			<p class="lead">
				{data.questions.length} soal latihan {t.title.toLowerCase()} untuk SKD CPNS. Pilih jawabanmu untuk melihat kunci dan pembahasannya.
				Belum paham konsepnya? <a href="/materi/{t.slug}">Baca ringkasan materi {t.title}</a>.
			</p>
		</header>

		<PracticeQuestions questions={data.questions} />

		<aside class="cta panel">
			<div>
				<strong>Mau latihan seperti di hari ujian?</strong>
				<p class="small muted">Daftar gratis untuk simulasi SKD 110 soal dengan timer CAT, nilai per bagian sesuai ambang batas, dan analisis topik terlemahmu.</p>
			</div>
			<a class="btn" href="/register">Daftar gratis</a>
		</aside>
	</article>

	<aside class="side">
		<div class="panel box">
			<strong>Materi terkait</strong>
			<a href="/materi/{t.slug}">{t.title} →</a>
		</div>
		{#if data.related.length}
			<div class="panel box">
				<strong>Contoh soal {t.category} lainnya</strong>
				<ul>{#each data.related as r (r.href)}<li><a href={r.href}>{r.title}</a> <span class="muted small">{r.n}</span></li>{/each}</ul>
			</div>
		{/if}
	</aside>
</div>

<style>
	.crumbs { display: flex; gap: 8px; margin: 4px 0 14px; color: var(--muted); }
	.layout { display: grid; grid-template-columns: minmax(0, 1fr) 280px; gap: 28px; align-items: start; }
	.head h1 { font-size: clamp(1.5rem, 3.2vw, 2rem); margin: 10px 0 8px; letter-spacing: -0.02em; }
	.lead { color: var(--muted); line-height: 1.6; margin: 0 0 6px; }
	.cta { display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap; margin-top: 28px; border-color: color-mix(in srgb, var(--primary) 35%, var(--border)); }
	.cta p { margin: 4px 0 0; max-width: 56ch; }
	.side { display: grid; gap: 12px; position: sticky; top: 80px; }
	.box { padding: 16px; box-shadow: none; display: flex; flex-direction: column; gap: 8px; }
	.box a { font-weight: 600; }
	.box ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; font-size: 0.9rem; }
	@media (max-width: 900px) {
		.layout { grid-template-columns: 1fr; }
		.side { position: static; }
	}
</style>
