<script lang="ts">
	import CategoryIcon from '#lib/components/CategoryIcon.svelte';
	import MaterialCard from '#lib/components/MaterialCard.svelte';
	import { CATEGORY_INFO, type CategoryKey } from '#lib/categories.ts';
	import { page } from '$app/state';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const CATS: CategoryKey[] = ['TWK', 'TIU', 'TKP'];
	const PASS = 70; // dianggap dikuasai jika nilai kuis terbaik ≥ 70%

	// svelte-ignore state_referenced_locally
	let query = $state(page.url.searchParams.get('q') ?? '');
	// Ikuti perubahan ?q= saat mencari lagi dari navbar.
	$effect(() => {
		query = page.url.searchParams.get('q') ?? '';
	});
	const q = $derived(query.trim().toLowerCase());
	const results = $derived(q ? data.materials.filter((m) => (m.title + ' ' + m.summary).toLowerCase().includes(q)) : []);

	const mastered = $derived(data.materials.filter((m) => (m.best_pct ?? 0) >= PASS).length);
	const started = $derived(data.materials.filter((m) => m.quizzes > 0).length);
	const pct = $derived(data.materials.length ? Math.round((mastered / data.materials.length) * 100) : 0);
	const next = $derived(
		[...data.materials].filter((m) => (m.best_pct ?? 0) < PASS).sort((a, b) => (a.quizzes ? 1 : 0) - (b.quizzes ? 1 : 0))[0]
	);

	// ---------- Slider ----------
	const tracks: Record<string, HTMLElement> = {};
	const edges = $state<Record<string, { start: boolean; end: boolean }>>({});
	function updateEdges(c: string) {
		const el = tracks[c];
		if (!el) return;
		edges[c] = { start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 };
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

<svelte:head><title>Belajar · TryoutCPNS</title></svelte:head>

<!-- ======= Header + progres ======= -->
<header class="hero">
	<div class="hero-text">
		<h1>Belajar SKD</h1>
		<p>Ringkasan materi SKD per bagian. Setelah membaca, uji pemahamanmu dengan kuis 5 soal.</p>
		<div class="hero-actions">
			<a class="btn" href="/belajar/semua">Lihat semua materi</a>
			{#if next}<a class="btn secondary" href="/belajar/{next.slug}">Lanjut: {next.title} →</a>{/if}
		</div>
	</div>
	<div class="progress-card">
		<div class="ring" style="--p:{pct}"><span>{pct}%</span></div>
		<div>
			<strong>{mastered} dari {data.materials.length} materi dikuasai</strong>
			<span class="small muted">{started} sudah pernah dikuis · target kuis ≥ {PASS}%</span>
		</div>
	</div>
</header>

<label class="search">
	<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
	<input type="search" placeholder="Cari materi, mis. Pancasila…" bind:value={query} aria-label="Cari materi" />
</label>

{#if q}
	<!-- ======= Hasil pencarian ======= -->
	<p class="small muted results">{results.length} materi ditemukan untuk “{query.trim()}”</p>
	{#if results.length}
		<div class="grid-results">
			{#each results as m (m.id)}<MaterialCard {m} pass={PASS} />{/each}
		</div>
	{:else}
		<div class="empty">
			<p><strong>Materi tidak ditemukan.</strong> Coba kata kunci lain.</p>
			<button class="btn secondary sm" onclick={() => (query = '')}>Hapus pencarian</button>
		</div>
	{/if}
{:else}
	<!-- ======= Slider per kategori ======= -->
	{#each CATS as c (c)}
		{@const list = data.materials.filter((m) => m.category === c)}
		{@const done = list.filter((m) => (m.best_pct ?? 0) >= PASS).length}
		{#if list.length}
			<section class="row-sec" aria-label={CATEGORY_INFO[c].name}>
				<div class="row-head">
					<div class="row-title">
						<CategoryIcon cat={c} size={44} />
						<div>
							<h2>{CATEGORY_INFO[c].name}</h2>
							<p class="small muted">{list.length} materi · {done} dikuasai · {CATEGORY_INFO[c].desc}</p>
						</div>
					</div>
					<div class="row-actions">
						<a class="see-all" href="/belajar/semua?seri={c}">Lihat semua →</a>
						{#if !(edges[c]?.start && edges[c]?.end)}
							<button class="arrow" onclick={() => slide(c, -1)} disabled={edges[c]?.start ?? true} aria-label="Geser ke kiri">‹</button>
							<button class="arrow" onclick={() => slide(c, 1)} disabled={edges[c]?.end ?? false} aria-label="Geser ke kanan">›</button>
						{/if}
					</div>
				</div>
				<div class="slider" use:track={c}>
					{#each list as m (m.id)}
						<div class="slide"><MaterialCard {m} pass={PASS} /></div>
					{/each}
					<a class="more" href="/belajar/semua?seri={c}">
						<strong>Lihat semua materi</strong>
						<small>{list.length} materi {CATEGORY_INFO[c].name}</small>
					</a>
				</div>
			</section>
		{/if}
	{/each}
{/if}

<style>
	/* Header */
	.hero { display: grid; grid-template-columns: 1fr auto; gap: 24px; align-items: end; margin-bottom: 18px; }
	.hero h1 { font-size: clamp(1.6rem, 3vw, 2rem); margin: 4px 0 6px; letter-spacing: -0.01em; }
	.hero-text p { margin: 0 0 14px; color: var(--muted); max-width: 60ch; }
	.hero-actions { display: flex; gap: 8px; flex-wrap: wrap; }
	.progress-card {
		display: flex; align-items: center; gap: 16px; padding: 14px 18px;
		border: 1px solid var(--border); border-radius: 12px; background: var(--surface); box-shadow: var(--shadow);
	}
	.progress-card > div:last-child { display: flex; flex-direction: column; gap: 2px; }
	.ring {
		--p: 0; flex: none; width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center;
		background: conic-gradient(var(--success) calc(var(--p) * 1%), var(--surface-2) 0);
	}
	.ring span { width: 52px; height: 52px; border-radius: 50%; display: grid; place-items: center; background: var(--surface); font-weight: 700; font-size: 0.88rem; }

	.search {
		display: flex; align-items: center; gap: 8px; padding: 0 12px; max-width: 420px;
		border: 1px solid var(--border); border-radius: 12px; background: var(--surface); color: var(--muted);
		margin: 0 0 8px; font-weight: 400;
	}
	.search input { border: 0; padding: 10px 0; background: none; outline: none; }
	.search:focus-within { outline: 2px solid var(--primary); outline-offset: -1px; }
	.results { margin: 12px 0; }
	.grid-results { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 18px; }
	.empty { text-align: center; padding: 48px 16px; border: 1px dashed var(--border); border-radius: 12px; margin-top: 16px; }

	/* Baris slider */
	.row-sec { margin-top: 28px; }
	.row-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; flex-wrap: wrap; }
	.row-title { display: flex; align-items: center; gap: 12px; min-width: 0; }
	.row-title h2 { margin: 0; font-size: 1.2rem; }
	.row-title p { margin: 0; }
	.row-actions { display: flex; align-items: center; gap: 6px; }
	.see-all { font-weight: 700; font-size: 0.92rem; margin-right: 6px; white-space: nowrap; }
	.arrow {
		width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--border); background: var(--surface);
		color: var(--text); font-size: 1.4rem; line-height: 1; cursor: pointer; display: grid; place-items: center; padding-bottom: 3px;
	}
	.arrow:hover:not(:disabled) { border-color: var(--primary); color: var(--primary); }
	.arrow:disabled { opacity: 0.35; cursor: default; }

	/* Jumlah kartu per layar mengikuti lebar area (bukan lebar jendela), jadi tidak ada kartu terpotong. */
	.row-sec { container-type: inline-size; }
	.slider {
		--cols: 4; --gap: 18px;
		display: grid; grid-auto-flow: column; gap: var(--gap);
		grid-auto-columns: calc((100% - (var(--cols) - 1) * var(--gap)) / var(--cols));
		overflow-x: auto; scroll-snap-type: x mandatory;
		padding: 4px 0 16px; scrollbar-width: none;
	}
	@container (max-width: 1080px) { .slider { --cols: 3; } }
	@container (max-width: 780px) { .slider { --cols: 2; } }
	/* HP: 1 kartu + sedikit kartu berikutnya sebagai petunjuk bisa digeser */
	@container (max-width: 520px) { .slider { --cols: 1.18; --gap: 12px; } }
	.slider::-webkit-scrollbar { display: none; }
	.slide { scroll-snap-align: start; min-width: 0; }
	.more {
		scroll-snap-align: start;
		display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; text-align: center;
		border-radius: 10px; min-height: 100%; padding: 20px; text-decoration: none !important; color: var(--text);
		background: var(--surface-2); border: 1px solid var(--border); transition: border-color 0.15s, background 0.15s;
	}
	.more small { color: var(--muted); }
	.more:hover { border-color: var(--primary); background: var(--primary-soft); }

	@media (max-width: 860px) {
		.hero { grid-template-columns: 1fr; }
		.search { max-width: none; }
		.arrow { display: none; }
	}
</style>
