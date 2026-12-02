<script lang="ts">
	import PackageCard from '#lib/components/PackageCard.svelte';
	import { CATEGORY_INFO, PACKAGE_CATEGORY, type PackageCategory } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const CATS: PackageCategory[] = ['tryout', 'latihan'];

	let query = $state('');
	const q = $derived(query.trim().toLowerCase());
	const results = $derived(q ? data.packages.filter((p) => (p.name + ' ' + p.description).toLowerCase().includes(q)) : []);
	const ongoing = $derived(data.packages.filter((p) => p.ongoing));
	const totalDone = $derived(data.packages.reduce((s, p) => s + p.done, 0));
	const best = $derived(Math.max(0, ...data.packages.map((p) => p.best ?? 0)));
	let rulesOpen = $state(false);

	// ---------- Slider (sama seperti halaman Belajar) ----------
	const tracks: Record<string, HTMLElement> = {};
	const edges = $state<Record<string, { start: boolean; end: boolean }>>({});
	function updateEdges(c: string) {
		const el = tracks[c];
		if (el) edges[c] = { start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 };
	}
	function slide(c: string, dir: 1 | -1) {
		const el = tracks[c];
		el?.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
	}
	function track(node: HTMLElement, c: string) {
		tracks[c] = node;
		const fn = () => updateEdges(c);
		node.addEventListener('scroll', fn, { passive: true });
		window.addEventListener('resize', fn);
		queueMicrotask(fn);
		return {
			destroy() {
				node.removeEventListener('scroll', fn);
				window.removeEventListener('resize', fn);
			}
		};
	}
</script>

<svelte:head><title>Latihan Ujian · TryoutCPNS</title></svelte:head>

<header class="hero">
	<div>
		<h1>Latihan Ujian</h1>
		<p>Pilih paket latihan. Waktu baru berjalan setelah kamu menekan Mulai di halaman persiapan.</p>
		<a class="btn secondary all" href="/tryout/semua">Lihat semua paket</a>
	</div>
	<div class="hero-stats">
		<div><strong>{data.packages.length}</strong><span>paket tersedia</span></div>
		<div><strong>{totalDone}</strong><span>kali kamu berlatih</span></div>
		<div><strong>{best || '—'}</strong><span>nilai terbaikmu</span></div>
	</div>
</header>

{#each ongoing as o (o.id)}
	<a class="resume" href="/tryout/{o.ongoing}">
		<div>
			<strong>{o.ongoing_opened ? 'Lanjutkan latihanmu' : 'Latihan siap dimulai'}</strong>
			<span>{o.name}{o.ongoing_opened ? ' · jawabanmu sudah tersimpan' : ' · waktu belum berjalan'}</span>
		</div>
		<span class="resume-cta">{o.ongoing_opened ? 'Lanjutkan' : 'Buka'} →</span>
	</a>
{/each}

<label class="search">
	<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
	<input type="search" placeholder="Cari paket latihan…" bind:value={query} aria-label="Cari paket latihan" />
</label>

{#if q}
	<p class="small muted results">{results.length} paket ditemukan untuk “{query.trim()}”</p>
	{#if results.length}
		<div class="grid-results">
			{#each results as p (p.id)}<PackageCard {p} />{/each}
		</div>
	{:else}
		<div class="empty">
			<p><strong>Tidak ada paket yang cocok.</strong></p>
			<button class="btn secondary sm" onclick={() => (query = '')}>Hapus pencarian</button>
		</div>
	{/if}
{:else if data.packages.length === 0}
	<div class="empty"><p><strong>Belum ada paket latihan.</strong> Admin belum menambahkan paket.</p></div>
{:else}
	{#each CATS as c (c)}
		{@const list = data.packages.filter((p) => p.category === c)}
		{#if list.length}
			<section class="row-sec" aria-label={PACKAGE_CATEGORY[c].name}>
				<div class="row-head">
					<div>
						<h2>{PACKAGE_CATEGORY[c].name}</h2>
						<p class="small muted">{list.length} paket &middot; {PACKAGE_CATEGORY[c].desc}</p>
					</div>
					<div class="row-actions">
						<a class="see-all" href="/tryout/semua?kategori={c}">Lihat semua →</a>
						{#if !(edges[c]?.start && edges[c]?.end)}
							<button class="arrow" onclick={() => slide(c, -1)} disabled={edges[c]?.start ?? true} aria-label="Geser ke kiri">‹</button>
							<button class="arrow" onclick={() => slide(c, 1)} disabled={edges[c]?.end ?? false} aria-label="Geser ke kanan">›</button>
						{/if}
					</div>
				</div>
				<div class="slider" use:track={c}>
					{#each list as p (p.id)}<div class="slide"><PackageCard {p} /></div>{/each}
				</div>
			</section>
		{/if}
	{/each}
{/if}

<section class="rules">
	<button class="rules-head" onclick={() => (rulesOpen = !rulesOpen)} aria-expanded={rulesOpen}>
		<span>
			<strong>Bagaimana nilai dihitung?</strong>
			<span class="muted small">Mengikuti aturan BKN</span>
		</span>
		<span class="chev" class:up={rulesOpen} aria-hidden="true">⌄</span>
	</button>
	{#if rulesOpen}
		<div class="rules-grid">
			{#each [['TWK', 'Benar 5 · salah/kosong 0', 65, 150], ['TIU', 'Benar 5 · salah/kosong 0', 80, 175], ['TKP', 'Setiap pilihan 1–5 · kosong 0', 166, 225]] as [cat, rule, pg, max] (cat)}
				<div class="rule">
					<span class="badge {cat}">{cat}</span>
					<strong>{CATEGORY_INFO[cat as keyof typeof CATEGORY_INFO].name}</strong>
					<span class="small muted">{rule}</span>
					<span class="small">Batas lulus <b>{pg}</b> dari {max}</span>
				</div>
			{/each}
		</div>
		<p class="small muted">Batas lulus di atas untuk simulasi lengkap 110 soal. Untuk latihan dengan soal lebih sedikit, batasnya disesuaikan. Dinyatakan lulus jika ketiga bagian mencapai batasnya.</p>
	{/if}
</section>

<style>
	.hero { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; margin-bottom: 20px; }
	.hero h1 { font-size: clamp(1.6rem, 3vw, 2rem); margin: 4px 0 6px; }
	.hero p { margin: 0 0 14px; color: var(--muted); max-width: 60ch; }
	.hero-stats { display: flex; gap: 8px; }
	.hero-stats div { display: flex; flex-direction: column; padding: 10px 16px; min-width: 104px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); }
	.hero-stats strong { font-size: 1.3rem; line-height: 1.2; font-variant-numeric: tabular-nums; }
	.hero-stats span { font-size: 0.78rem; color: var(--muted); }

	.resume {
		display: flex; align-items: center; gap: 14px; margin-bottom: 12px; padding: 14px 18px;
		border-radius: 12px; color: var(--text); text-decoration: none !important;
		background: var(--primary-soft); border: 1px solid color-mix(in srgb, var(--primary) 35%, var(--border));
	}
	.resume:hover { border-color: var(--primary); }
	.resume div { display: flex; flex-direction: column; min-width: 0; }
	.resume div span { color: var(--muted); font-size: 0.9rem; }
	.resume-cta { margin-left: auto; font-weight: 700; color: var(--primary); white-space: nowrap; }

	.search {
		display: flex; align-items: center; gap: 8px; padding: 0 12px; max-width: 420px;
		border: 1px solid var(--border); border-radius: 10px; background: var(--surface); color: var(--muted);
		margin: 4px 0 8px; font-weight: 400;
	}
	.search input { border: 0; padding: 10px 0; background: none; outline: none; }
	.search:focus-within { outline: 2px solid var(--primary); outline-offset: -1px; }
	.results { margin: 12px 0; }
	.grid-results { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 18px; }
	.empty { text-align: center; padding: 48px 16px; border: 1px dashed var(--border); border-radius: 12px; margin-top: 16px; }

	/* Baris slider per kategori */
	.row-sec { margin-top: 28px; container-type: inline-size; }
	.row-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; margin-bottom: 12px; flex-wrap: wrap; }
	.row-head h2 { margin: 0 0 2px; font-size: 1.2rem; }
	.row-head p { margin: 0; }
	.row-actions { display: flex; align-items: center; gap: 6px; }
	.see-all { font-weight: 700; font-size: 0.92rem; margin-right: 6px; white-space: nowrap; }
	.arrow {
		width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--border); background: var(--surface);
		color: var(--text); font-size: 1.4rem; line-height: 1; cursor: pointer; display: grid; place-items: center; padding-bottom: 3px;
	}
	.arrow:hover:not(:disabled) { border-color: var(--primary); color: var(--primary); }
	.arrow:disabled { opacity: 0.35; cursor: default; }
	.slider {
		--cols: 3; --gap: 18px;
		display: grid; grid-auto-flow: column; gap: var(--gap);
		grid-auto-columns: calc((100% - (var(--cols) - 1) * var(--gap)) / var(--cols));
		overflow-x: auto; scroll-snap-type: x mandatory; padding: 2px 0 12px; scrollbar-width: none;
	}
	.slider::-webkit-scrollbar { display: none; }
	@container (max-width: 900px) { .slider { --cols: 2; } }
	@container (max-width: 560px) { .slider { --cols: 1.12; --gap: 12px; } }
	.slide { scroll-snap-align: start; min-width: 0; }

	/* Aturan */
	.rules { margin-top: 28px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); padding: 4px 18px; }
	.rules-head { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; text-align: left; }
	.rules-head > span:first-child { display: flex; flex-direction: column; }
	.chev { font-size: 1.4rem; color: var(--muted); transition: transform 0.15s; line-height: 1; }
	.chev.up { transform: rotate(180deg); }
	.rules-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
	.rule { display: flex; flex-direction: column; gap: 4px; padding: 14px; border-radius: 10px; background: var(--surface-2); }
	.rules > p { margin: 12px 0 14px; }

	@media (max-width: 760px) {
		.hero-stats { width: 100%; }
		.hero-stats div { flex: 1; min-width: 0; }
		.search { max-width: none; }
		.arrow { display: none; }
		.rules-grid { grid-template-columns: 1fr; }
	}
</style>
