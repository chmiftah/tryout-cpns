<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { fmtDay } from '#lib/format.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const a = $derived(data.article);
	const url = $derived(`${data.origin}/panduan/${a.slug}`);
	const iso = (ms: number) => new Date(ms).toISOString();
	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'Article',
			headline: a.title,
			description: a.summary,
			inLanguage: 'id',
			url,
			datePublished: iso(a.published_at ?? a.created_at),
			dateModified: iso(a.updated_at),
			author: { '@type': 'Organization', name: 'TryoutCPNS' },
			publisher: { '@type': 'Organization', name: 'TryoutCPNS' }
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Panduan CPNS', item: `${data.origin}/panduan` },
				{ '@type': 'ListItem', position: 2, name: a.title, item: url }
			]
		}
	]);
</script>

<Seo title={`${a.title} | TryoutCPNS`} description={a.summary} {url} type="article" {jsonLd} />

{#if !a.published}<div class="alert info draft">Ini <b>draf</b> dan hanya terlihat oleh admin. <a href="/admin/artikel/{a.id}">Edit dan terbitkan</a></div>{/if}

<nav class="crumbs small" aria-label="Breadcrumb"><a href="/panduan">Panduan CPNS</a></nav>

<div class="layout">
	<article>
		<header class="head">
			<h1>{a.title}</h1>
			<p class="lead">{a.summary}</p>
			<span class="small muted">Diperbarui {fmtDay(a.updated_at)}</span>
		</header>
		<div class="prose">{@html a.html}</div>

		<aside class="cta panel">
			<div>
				<strong>Ukur kesiapanmu sekarang</strong>
				<p class="small muted">Simulasi SKD 110 soal dengan timer dan penilaian sesuai ambang batas, lengkap dengan pembahasan.</p>
			</div>
			<a class="btn" href={data.loggedIn ? '/tryout' : '/register'}>{data.loggedIn ? 'Mulai latihan' : 'Daftar gratis'}</a>
		</aside>
	</article>

	<aside class="side">
		{#if data.others.length}
			<div class="panel box">
				<strong>Panduan lainnya</strong>
				<ul>{#each data.others as o (o.slug)}<li><a href="/panduan/{o.slug}">{o.title}</a></li>{/each}</ul>
			</div>
		{/if}
		<div class="panel box">
			<strong>Belajar SKD</strong>
			<ul>
				<li><a href="/materi">Materi TWK, TIU, TKP</a></li>
				<li><a href="/soal">Contoh soal dan pembahasan</a></li>
			</ul>
		</div>
	</aside>
</div>

<style>
	.draft { margin-bottom: 12px; }
	.crumbs { margin: 4px 0 14px; }
	.layout { display: grid; grid-template-columns: minmax(0, 1fr) 280px; gap: 28px; align-items: start; }
	.head { margin-bottom: 18px; }
	.head h1 { font-size: clamp(1.6rem, 3.4vw, 2.2rem); margin: 0 0 10px; letter-spacing: -0.02em; line-height: 1.2; }
	.lead { color: var(--muted); font-size: 1.05rem; margin: 0 0 8px; line-height: 1.6; }
	.prose { max-width: none; font-size: 1.04rem; line-height: 1.75; }
	.prose :global(h2), .prose :global(h3) { font-size: 1.25rem; margin: 1.6em 0 0.5em; }
	.prose :global(ul), .prose :global(ol) { padding-left: 1.3em; }
	.cta { display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap; margin-top: 28px; border-color: color-mix(in srgb, var(--primary) 35%, var(--border)); }
	.cta p { margin: 4px 0 0; max-width: 56ch; }
	.side { display: grid; gap: 12px; position: sticky; top: 80px; }
	.box { padding: 16px; box-shadow: none; }
	.box ul { list-style: none; padding: 0; margin: 8px 0 0; display: grid; gap: 8px; font-size: 0.92rem; }
	.box a { font-weight: 600; }
	@media (max-width: 900px) {
		.layout { grid-template-columns: 1fr; }
		.side { position: static; }
	}
</style>
