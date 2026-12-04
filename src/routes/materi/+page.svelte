<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import CategoryIcon from '#lib/components/CategoryIcon.svelte';
	import { CATEGORY_INFO } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const CATS = ['TWK', 'TIU', 'TKP'] as const;
	const groups = $derived(CATS.map((c) => ({ c, list: data.materials.filter((m) => m.category === c) })));
	const url = $derived(`${data.origin}/materi`);
	const description = $derived(
		`${data.materials.length} materi SKD CPNS gratis: TWK, TIU, dan TKP. Ringkasan per topik, tabel hafalan, dan contoh soal beserta pembahasan.`
	);
</script>

<Seo
	title="Materi SKD CPNS Lengkap: TWK, TIU, TKP | TryoutCPNS"
	{description}
	{url}
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: 'Materi SKD CPNS',
			itemListElement: data.materials.map((m, i) => ({ '@type': 'ListItem', position: i + 1, url: `${data.origin}/materi/${m.slug}`, name: m.title }))
		}
	]}
/>

<header class="hero">
	<span class="eyebrow">Materi SKD CPNS · gratis</span>
	<h1>Materi SKD CPNS lengkap</h1>
	<p>{description} Bisa dibaca tanpa daftar. Daftar gratis untuk mengerjakan kuis tiap materi dan menyimpan progres belajarmu.</p>
	<div class="cta">
		<a class="btn" href="/register">Daftar gratis</a>
		<a class="btn secondary" href="/#coba">Coba 1 soal SKD</a>
	</div>
</header>

{#each groups as g (g.c)}
	{#if g.list.length}
		<section class="group" id={g.c.toLowerCase()}>
			<div class="ghead">
				<CategoryIcon cat={g.c} />
				<div>
					<h2>{CATEGORY_INFO[g.c].name} ({g.c})</h2>
					<p class="muted">{CATEGORY_INFO[g.c].desc} · {g.list.length} materi</p>
				</div>
			</div>
			<ol class="cards">
				{#each g.list as m, i (m.slug)}
					<li>
						<a class="card-link {g.c}" href="/materi/{m.slug}">
							<span class="no">{i + 1}</span>
							<span class="body">
								<strong>{m.title}</strong>
								<span class="sum">{m.summary}</span>
								<span class="meta">{m.readMin} menit baca{m.qcount ? ` · ${m.qcount} soal latihan` : ''}</span>
							</span>
						</a>
					</li>
				{/each}
			</ol>
		</section>
	{/if}
{/each}

<section class="final panel">
	<div>
		<h2>Sudah baca materinya? Uji pemahamanmu.</h2>
		<p class="muted">Setiap materi punya kuis dengan pembahasan, ada simulasi SKD 110 soal dengan penilaian sesuai ambang batas BKN, dan flashcard untuk hafalan.</p>
	</div>
	<a class="btn" href="/register">Mulai latihan gratis</a>
</section>

<style>
	.hero { max-width: 760px; margin: 8px 0 28px; }
	.eyebrow { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--primary); }
	.hero h1 { font-size: clamp(1.8rem, 4vw, 2.4rem); margin: 8px 0 10px; letter-spacing: -0.02em; }
	.hero p { color: var(--muted); line-height: 1.65; margin: 0 0 18px; }
	.cta { display: flex; gap: 10px; flex-wrap: wrap; }
	.group { margin-bottom: 30px; }
	.ghead { display: flex; gap: 12px; align-items: center; margin-bottom: 12px; }
	.ghead h2 { margin: 0; font-size: 1.2rem; }
	.ghead p { margin: 2px 0 0; font-size: 0.9rem; }
	.cards { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 10px; }
	.card-link {
		--c: var(--primary); display: flex; gap: 12px; height: 100%; padding: 14px 16px; border-radius: 12px;
		border: 1px solid var(--border); border-left: 4px solid var(--c); background: var(--surface); color: var(--text); text-decoration: none !important;
	}
	.card-link.TWK { --c: var(--twk); }
	.card-link.TIU { --c: var(--tiu); }
	.card-link.TKP { --c: var(--tkp); }
	.card-link:hover { border-color: var(--c); }
	.no { flex: none; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-size: 0.8rem; font-weight: 700; color: var(--c); background: color-mix(in srgb, var(--c) 12%, var(--surface)); }
	.body { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
	.body strong { font-size: 0.98rem; }
	.sum { font-size: 0.88rem; color: var(--muted); line-height: 1.45; }
	.meta { font-size: 0.78rem; color: var(--muted); margin-top: 2px; }
	.final { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; margin-top: 10px; }
	.final h2 { margin: 0 0 4px; font-size: 1.15rem; }
	.final p { margin: 0; max-width: 60ch; }
</style>
