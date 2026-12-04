<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { fmtDay } from '#lib/format.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const description = 'Panduan seleksi CPNS: cara menghitung nilai SKD, ambang batas, beda SKD dan SKB, serta tips mengerjakan tes CAT.';
</script>

<Seo
	title="Panduan CPNS: SKD, SKB, Nilai, dan Tips Tes CAT | TryoutCPNS"
	{description}
	url={`${data.origin}/panduan`}
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: 'Panduan CPNS',
			itemListElement: data.articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `${data.origin}/panduan/${a.slug}`, name: a.title }))
		}
	]}
/>

<header class="hero">
	<span class="eyebrow">Panduan CPNS</span>
	<h1>Panduan seleksi CPNS</h1>
	<p>{description}</p>
</header>

<div class="list">
	{#each data.articles as a (a.id)}
		<a class="item hover-lift" href="/panduan/{a.slug}">
			<h2>{a.title}</h2>
			<p>{a.summary}</p>
			<span class="small muted">{fmtDay(a.published_at ?? a.updated_at)}</span>
		</a>
	{:else}
		<p class="muted">Belum ada artikel. Sementara itu, baca <a href="/materi">materi SKD</a> atau coba <a href="/soal">contoh soal</a>.</p>
	{/each}
</div>

<section class="more panel">
	<div>
		<strong>Siap berlatih?</strong>
		<p class="small muted">Baca <a href="/materi">materi SKD</a>, coba <a href="/soal">contoh soal per topik</a>, atau daftar gratis untuk simulasi 110 soal.</p>
	</div>
	<a class="btn" href="/register">Daftar gratis</a>
</section>

<style>
	.hero { max-width: 760px; margin: 8px 0 24px; }
	.eyebrow { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--primary); }
	.hero h1 { font-size: clamp(1.8rem, 4vw, 2.4rem); margin: 8px 0 10px; letter-spacing: -0.02em; }
	.hero p { color: var(--muted); line-height: 1.65; margin: 0; }
	.list { display: grid; gap: 12px; max-width: 820px; }
	.item { display: block; padding: 18px 20px; border-radius: 14px; border: 1px solid var(--border); background: var(--surface); color: var(--text); text-decoration: none !important; }
	.item h2 { font-size: 1.15rem; margin: 0 0 6px; }
	.item p { margin: 0 0 8px; color: var(--muted); line-height: 1.55; }
	.more { display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap; margin-top: 28px; max-width: 820px; }
	.more p { margin: 4px 0 0; }
</style>
