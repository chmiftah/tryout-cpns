<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import CategoryIcon from '#lib/components/CategoryIcon.svelte';
	import { CATEGORY_INFO } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const CATS = ['TWK', 'TIU', 'TKP'] as const;
	const groups = $derived(CATS.map((c) => ({ c, list: data.topics.filter((t) => t.category === c) })));
	const total = $derived(data.topics.reduce((s, t) => s + t.n, 0));
	const description = 'Kumpulan contoh soal SKD CPNS per topik (TWK, TIU, TKP) lengkap dengan kunci jawaban dan pembahasan. Gratis, bisa langsung dicoba.';
</script>

<Seo
	title="Contoh Soal SKD CPNS dan Pembahasannya per Topik | TryoutCPNS"
	{description}
	url={`${data.origin}/soal`}
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: 'Contoh soal SKD CPNS per topik',
			itemListElement: data.topics.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: `${data.origin}/soal/${t.category.toLowerCase()}/${t.topic}`, name: `Contoh soal ${t.title}` }))
		}
	]}
/>

<header class="hero">
	<span class="eyebrow">Contoh soal SKD · gratis</span>
	<h1>Contoh soal SKD CPNS dan pembahasannya</h1>
	<p>{description} Saat ini tersedia {total} soal di {data.topics.length} topik.</p>
	<div class="cta">
		<a class="btn" href="/register">Latihan dengan timer CAT</a>
		<a class="btn secondary" href="/materi">Baca materinya dulu</a>
	</div>
</header>

{#each groups as g (g.c)}
	{#if g.list.length}
		<section class="group">
			<div class="ghead">
				<CategoryIcon cat={g.c} />
				<div>
					<h2>Contoh soal {g.c}: {CATEGORY_INFO[g.c].name}</h2>
					<p class="muted">{CATEGORY_INFO[g.c].desc}</p>
				</div>
			</div>
			<ul class="topics">
				{#each g.list as t (t.topic)}
					<li><a class={g.c} href="/soal/{g.c.toLowerCase()}/{t.topic}"><span>{t.title}</span><span class="n">{t.n} soal</span></a></li>
				{/each}
			</ul>
		</section>
	{/if}
{/each}

<style>
	.hero { max-width: 760px; margin: 8px 0 28px; }
	.eyebrow { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--primary); }
	.hero h1 { font-size: clamp(1.8rem, 4vw, 2.4rem); margin: 8px 0 10px; letter-spacing: -0.02em; }
	.hero p { color: var(--muted); line-height: 1.65; margin: 0 0 18px; }
	.cta { display: flex; gap: 10px; flex-wrap: wrap; }
	.group { margin-bottom: 28px; }
	.ghead { display: flex; gap: 12px; align-items: center; margin-bottom: 12px; }
	.ghead h2 { margin: 0; font-size: 1.15rem; }
	.ghead p { margin: 2px 0 0; font-size: 0.9rem; }
	.topics { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 8px; }
	.topics a {
		--c: var(--primary); display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 14px;
		border-radius: 10px; border: 1px solid var(--border); border-left: 4px solid var(--c); background: var(--surface); color: var(--text); font-weight: 600; text-decoration: none !important;
	}
	.topics a.TWK { --c: var(--twk); }
	.topics a.TIU { --c: var(--tiu); }
	.topics a.TKP { --c: var(--tkp); }
	.topics a:hover { border-color: var(--c); }
	.n { flex: none; font-size: 0.8rem; font-weight: 600; color: var(--muted); }
</style>
