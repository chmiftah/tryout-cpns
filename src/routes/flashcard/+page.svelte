<script lang="ts">
	import CategoryIcon from '#lib/components/CategoryIcon.svelte';
	import { CATEGORY_INFO } from '#lib/categories.ts';
	import { fmtDate } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const s = $derived(data.summary);
	const CATS = ['TWK', 'TIU', 'TKP'] as const;
	let tab = $state<'' | 'TWK' | 'TIU' | 'TKP'>('');
	const decks = $derived(tab ? data.decks.filter((d) => d.category === tab) : data.decks);
	const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
</script>

<svelte:head><title>Flashcard · TryoutCPNS</title></svelte:head>

<header class="hero">
	<h1>Flashcard</h1>
	<p>Hafalkan pasal, tanggal, tokoh, dan kosakata. Kartu yang belum hafal muncul lebih sering, yang sudah hafal muncul makin jarang. Kartu dihitung <b>dikuasai</b> setelah kamu hafal 3 kali berturut-turut.</p>
</header>

<!-- ======= Hari ini ======= -->
<section class="today">
	<div class="today-main">
		<span class="eyebrow">Hari ini</span>
		{#if s.due > 0}
			<div class="big"><b>{s.due}</b><span>kartu perlu diulang</span></div>
			<p>Ulang sekarang selagi hafalanmu masih segar.</p>
			<a class="btn-on" href="/flashcard/hari-ini">Mulai ulangan</a>
		{:else if s.seen > 0}
			<div class="big"><span class="done">Semua kartu sudah diulang</span></div>
			<p>{s.nextDue ? `Kartu berikutnya jatuh tempo ${fmtDate(s.nextDue)}. Sambil menunggu, tambah kartu baru dari dek di bawah.` : 'Tambah kartu baru dari dek di bawah.'}</p>
		{:else}
			<div class="big"><span class="done">Mulai dari satu dek</span></div>
			<p>Pilih dek di bawah. Satu sesi berisi paling banyak 20 kartu baru, cukup 5–10 menit.</p>
		{/if}
	</div>
	<dl class="today-stats">
		<div><dt>Dikuasai</dt><dd>{s.known}</dd></div>
		<div><dt>Sedang dipelajari</dt><dd>{s.seen - s.known}</dd></div>
		<div><dt>Belum dibuka</dt><dd>{s.total - s.seen}</dd></div>
	</dl>
</section>

<!-- ======= Dek ======= -->
<div class="bar-row">
	<h2>Dek kartu</h2>
	<nav class="chips" aria-label="Saring bagian">
		<button class="chip" class:on={tab === ''} onclick={() => (tab = '')}>Semua <span class="count">{data.decks.length}</span></button>
		{#each CATS as c (c)}
			{@const n = data.decks.filter((d) => d.category === c).length}
			{#if n}<button class="chip" class:on={tab === c} onclick={() => (tab = c)}>{CATEGORY_INFO[c].name} <span class="count">{n}</span></button>{/if}
		{/each}
	</nav>
</div>

{#if decks.length}
	<div class="decks">
		{#each decks as d (d.id)}
			{@const learning = d.seen - d.known}
			{@const fresh = d.cards - d.seen}
			<article class="deck {d.category}" class:locked={d.locked}>
				<div class="stack" aria-hidden="true"><i></i><i></i></div>
				<div class="face">
					<header>
						<CategoryIcon cat={d.category} size={38} />
						<div class="head-txt">
							<span class="cat">{CATEGORY_INFO[d.category].name}</span>
							<span class="small muted">{d.cards} kartu</span>
						</div>
						{#if d.premium}
							<span class="tag prem" class:solid={d.locked}>
								{#if d.locked}<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>{/if}
								Premium
							</span>
						{:else}
							<span class="tag free">Gratis</span>
						{/if}
					</header>

					<h3>{d.title}</h3>
					{#if d.description}<p class="desc">{d.description}</p>{/if}

					{#if d.sample}
						<div class="sample">
							<span>Contoh kartu</span>
							<p>{d.sample}</p>
						</div>
					{/if}

					<div class="prog">
						<div class="prog-top">
							<span><b>{pct(d.known, d.cards)}%</b> dikuasai</span>
							{#if d.due && !d.locked}<span class="due">{d.due} jatuh tempo</span>{/if}
						</div>
						<div class="meter" role="img" aria-label="{d.known} dikuasai, {learning} sedang dipelajari, {fresh} belum dibuka">
							<i class="k" style="width:{pct(d.known, d.cards)}%"></i>
							<i class="l" style="width:{pct(learning, d.cards)}%"></i>
						</div>
						<ul class="legend">
							<li><i class="k"></i>{d.known} dikuasai</li>
							<li><i class="l"></i>{learning} dipelajari</li>
							<li><i class="f"></i>{fresh} belum dibuka</li>
						</ul>
					</div>

					<footer>
						{#if d.locked}
							<a class="btn wide" href="/langganan?fitur=flashcard">Buka dengan Premium</a>
						{:else}
							<a class="btn wide" href="/flashcard/{d.id}">
								{d.due ? `Ulang ${d.due} kartu` : fresh ? (d.seen ? `Lanjut · ${Math.min(fresh, 20)} kartu baru` : 'Mulai belajar') : 'Ulang semua kartu'}
							</a>
						{/if}
						{#if d.material}<a class="mat" href="/belajar/{d.material.slug}" title="Baca materi {d.material.title}">Materi</a>{/if}
					</footer>
				</div>
			</article>
		{/each}
	</div>
{:else}
	<div class="empty">
		<p><strong>Belum ada dek flashcard.</strong></p>
		<p class="small muted">Admin belum menambahkan kartu.</p>
	</div>
{/if}

<style>
	.hero h1 { font-size: clamp(1.6rem, 3vw, 2rem); margin: 4px 0 6px; }
	.hero p { margin: 0 0 18px; color: var(--muted); max-width: 66ch; }

	/* ---------- Hari ini ---------- */
	.today {
		display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 24px; align-items: center;
		padding: 22px 26px; border-radius: 16px; background: var(--t-bg); color: var(--t-fg); border: 1px solid var(--t-bg);
		--t-bg: var(--primary); --t-fg: var(--primary-ink); --t-div: color-mix(in srgb, var(--primary-ink) 25%, transparent);
		--t-btn-bg: var(--primary-ink); --t-btn-fg: var(--primary);
	}
	/* Mode gelap: panel lebih tenang, tidak menyilaukan. */
	:global(:root[data-theme='dark']) .today {
		--t-bg: var(--primary-soft); --t-fg: var(--text); --t-div: var(--border); --t-btn-bg: var(--primary); --t-btn-fg: var(--primary-ink);
		border-color: color-mix(in srgb, var(--primary) 35%, var(--border));
	}
	.eyebrow { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.75; }
	.big { display: flex; align-items: baseline; gap: 10px; margin: 4px 0 2px; flex-wrap: wrap; }
	.big b { font-size: 2.6rem; line-height: 1; font-variant-numeric: tabular-nums; }
	.big span { font-size: 1.1rem; font-weight: 600; }
	.big .done { font-size: 1.35rem; font-weight: 700; }
	.today-main p { margin: 4px 0 0; opacity: 0.85; font-size: 0.93rem; max-width: 56ch; }
	.btn-on {
		display: inline-flex; margin-top: 14px; padding: 10px 20px; border-radius: 10px; font-weight: 700;
		background: var(--t-btn-bg); color: var(--t-btn-fg); text-decoration: none !important;
	}
	.btn-on:hover { opacity: 0.92; }
	.today-stats { display: flex; margin: 0; border-left: 1px solid var(--t-div); }
	.today-stats div { display: flex; flex-direction: column; justify-content: flex-start; padding: 0 22px; min-width: 104px; }
	.today-stats dd { order: -1; }
	.today-stats div + div { border-left: 1px solid var(--t-div); }
	.today-stats dt { font-size: 0.78rem; opacity: 0.75; }
	.today-stats dd { margin: 0; font-size: 1.7rem; font-weight: 700; font-variant-numeric: tabular-nums; line-height: 1.2; }

	/* ---------- Daftar dek ---------- */
	.bar-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin: 30px 0 14px; }
	.bar-row h2 { margin: 0; font-size: 1.2rem; }
	.chips button { font: inherit; cursor: pointer; }

	.decks { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 22px 20px; }
	.deck { position: relative; padding-bottom: 10px; --c: var(--primary); }
	.deck.TWK { --c: var(--twk); }
	.deck.TIU { --c: var(--tiu); }
	.deck.TKP { --c: var(--tkp); }
	/* Tumpukan kartu di belakang, menandakan ini sebuah dek. */
	.stack i { position: absolute; left: 0; right: 0; height: 100%; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); }
	.stack i:nth-child(1) { top: 10px; transform: scale(0.94); opacity: 0.55; }
	.stack i:nth-child(2) { top: 5px; transform: scale(0.97); opacity: 0.85; }
	.face {
		position: relative; display: flex; flex-direction: column; gap: 12px; height: 100%; padding: 18px 18px 16px;
		border: 1px solid var(--border); border-top: 4px solid var(--c); border-radius: 14px; background: var(--surface);
		transition: transform 0.15s, border-color 0.15s;
	}
	.deck:hover .face { transform: translateY(-3px); border-left-color: color-mix(in srgb, var(--c) 40%, var(--border)); border-right-color: color-mix(in srgb, var(--c) 40%, var(--border)); border-bottom-color: color-mix(in srgb, var(--c) 40%, var(--border)); }

	.face header { display: flex; align-items: center; gap: 10px; }
	.head-txt { display: flex; flex-direction: column; flex: 1; min-width: 0; line-height: 1.25; }
	.cat { font-size: 0.8rem; font-weight: 700; color: var(--c); }
	.tag { display: inline-flex; align-items: center; gap: 4px; font-size: 0.72rem; font-weight: 700; padding: 3px 8px; border-radius: 6px; flex: none; }
	.tag.prem { color: var(--primary); background: var(--primary-soft); }
	.tag.prem.solid { color: var(--primary-ink); background: var(--primary); }
	.tag.free { color: var(--tkp); background: color-mix(in srgb, var(--tkp) 12%, var(--surface)); }

	h3 { margin: 2px 0 0; font-size: 1.12rem; line-height: 1.3; }
	.desc { margin: -4px 0 0; color: var(--muted); font-size: 0.9rem; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

	.sample { padding: 10px 12px; border-radius: 10px; background: var(--surface-2); border: 1px dashed var(--border); }
	.sample span { font-size: 0.7rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
	.sample p { margin: 2px 0 0; font-weight: 600; font-size: 0.95rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.locked .sample p { filter: blur(3px); user-select: none; }

	.prog { display: flex; flex-direction: column; gap: 7px; margin-top: auto; }
	.prog-top { display: flex; justify-content: space-between; align-items: baseline; font-size: 0.88rem; color: var(--muted); }
	.prog-top b { font-size: 1.15rem; color: var(--text); font-variant-numeric: tabular-nums; }
	.due { font-size: 0.78rem; font-weight: 700; color: var(--warning); background: var(--warning-soft); padding: 2px 8px; border-radius: 6px; }
	.meter { display: flex; height: 8px; border-radius: 8px; background: var(--surface-2); overflow: hidden; }
	.meter i { display: block; height: 100%; }
	.k { background: var(--success); }
	.l { background: color-mix(in srgb, var(--c) 55%, var(--surface-2)); }
	.f { background: var(--surface-2); border: 1px solid var(--border); }
	.legend { display: flex; flex-wrap: wrap; gap: 4px 12px; list-style: none; margin: 0; padding: 0; font-size: 0.78rem; color: var(--muted); }
	.legend li { display: flex; align-items: center; gap: 5px; }
	.legend i { width: 8px; height: 8px; border-radius: 2px; display: inline-block; }

	.face footer { display: flex; align-items: center; gap: 10px; padding-top: 4px; }
	.btn.wide { flex: 1; justify-content: center; }
	.mat { flex: none; padding: 9px 14px; border-radius: 10px; border: 1px solid var(--border); font-weight: 600; font-size: 0.9rem; color: var(--text); }
	.mat:hover { border-color: var(--primary); color: var(--primary); }

	.empty { text-align: center; padding: 40px 16px; border: 1px dashed var(--border); border-radius: 14px; }
	.empty p { margin: 4px 0; }

	@media (max-width: 860px) {
		.today { grid-template-columns: 1fr; padding: 20px; }
		.today-stats { border-left: 0; border-top: 1px solid var(--t-div); padding-top: 14px; }
		.today-stats div { flex: 1; min-width: 0; padding: 0 12px; }
		.today-stats div:first-child { padding-left: 0; }
		.today-stats dd { font-size: 1.4rem; }
	}
	@media (max-width: 560px) {
		.decks { grid-template-columns: 1fr; }
		.btn-on { width: 100%; justify-content: center; }
	}
</style>
