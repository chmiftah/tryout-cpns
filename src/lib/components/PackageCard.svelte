<script lang="ts">
	import { CATEGORY_INFO, PACKAGE_CATEGORY } from '#lib/categories.ts';
	import type { PackageCard } from '#lib/server/packages.ts';

	let { p }: { p: PackageCard } = $props();
</script>

<article class="item">
	<div class="card-head">
		<div class="tags">
			<span class="kind {p.category}">{PACKAGE_CATEGORY[p.category].name}{p.mode === 'tetap' ? ' · soal sama untuk semua peserta' : ''}</span>
			{#if p.premium}
				<span class="prem" class:locked={p.locked}>
					{#if p.locked}<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>{/if}
					Premium
				</span>
			{:else}
				<span class="free">Gratis</span>
			{/if}
		</div>
		<div class="nums">
			<div><b>{p.total}</b><span>soal</span></div>
			<div><b>{p.duration_min}</b><span>menit</span></div>
		</div>
	</div>

	<div class="body">
		<h3>{p.name}</h3>
		<p class="desc">{p.description}</p>

		<div class="composition" aria-label="Komposisi soal">
			<div class="bar">
				{#each Object.entries(p.counts) as [cat, n] (cat)}
					{#if n > 0}<i class={cat} style="flex:{n}"></i>{/if}
				{/each}
			</div>
			<ul>
				{#each Object.entries(p.counts) as [cat, n] (cat)}
					{#if n > 0}
						<li><span class="dot {cat}"></span>{CATEGORY_INFO[cat as keyof typeof CATEGORY_INFO].name} <b>{n}</b></li>
					{/if}
				{/each}
			</ul>
		</div>

		<p class="meta">{p.participants} peserta{#if p.avg_total !== null}&nbsp;&middot; rata-rata {p.avg_total}{/if}</p>
	</div>

	<footer class="foot">
		<div class="mine">
			{#if p.best !== null}
				<span class="muted small">Nilai terbaikmu</span>
				<strong>{p.best}</strong>
				<span class="muted small">· {p.done}× berlatih</span>
			{:else}
				<span class="muted small">Belum pernah dicoba</span>
			{/if}
		</div>
		{#if p.locked}
			<a class="btn" href="/langganan?paket={p.id}">Buka Premium</a>
		{:else if p.ongoing}
			<a class="btn" href="/tryout/{p.ongoing}">{p.ongoing_opened ? 'Lanjutkan' : 'Buka'}</a>
		{:else}
			<form method="POST" action="/tryout?/start">
				<input type="hidden" name="package_id" value={p.id} />
				<button class="btn">{p.done ? 'Coba lagi' : 'Mulai'}</button>
			</form>
		{/if}
	</footer>
</article>

<style>
	.item {
		display: flex; flex-direction: column; height: 100%; overflow: hidden;
		background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
		transition: border-color 0.12s;
	}
	.item:hover { border-color: color-mix(in srgb, var(--primary) 40%, var(--border)); }

	.card-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding: 18px 18px 0; }
	.tags { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; min-width: 0; }
	.prem, .free { display: inline-flex; align-items: center; gap: 4px; font-size: 0.72rem; font-weight: 700; padding: 2px 8px; border-radius: 6px; }
	.prem { color: var(--primary); background: var(--primary-soft); }
	.prem.locked { color: #fff; background: var(--primary); }
	.free { color: var(--tkp); background: color-mix(in srgb, var(--tkp) 12%, var(--surface)); }
	.kind { font-size: 0.78rem; font-weight: 700; color: var(--primary); }
	.kind.latihan { color: var(--tkp); }
	.nums { display: flex; gap: 16px; flex: none; }
	.nums div { display: flex; flex-direction: column; align-items: flex-end; line-height: 1.1; }
	.nums b { font-size: 1.5rem; font-variant-numeric: tabular-nums; }
	.nums span { font-size: 0.75rem; color: var(--muted); }

	.body { padding: 16px 18px 6px; flex: 1; display: flex; flex-direction: column; gap: 12px; }
	h3 { font-size: 1.1rem; margin: 0; }
	.desc { margin: 0; color: var(--muted); font-size: 0.92rem; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

	.composition .bar { display: flex; gap: 3px; height: 6px; border-radius: 6px; overflow: hidden; }
	.composition .bar i { display: block; }
	.composition ul { list-style: none; padding: 0; margin: 8px 0 0; display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 0.82rem; color: var(--muted); }
	.composition li { display: flex; align-items: center; gap: 6px; }
	.composition b { color: var(--text); }
	.dot { width: 8px; height: 8px; border-radius: 50%; }
	.bar i.TWK, .dot.TWK { background: var(--twk); }
	.bar i.TIU, .dot.TIU { background: var(--tiu); }
	.bar i.TKP, .dot.TKP { background: var(--tkp); }
	.meta { margin: auto 0 0; font-size: 0.82rem; color: var(--muted); }

	.foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 18px; margin-top: 8px; border-top: 1px solid var(--border); }
	.mine { display: flex; align-items: baseline; gap: 6px; flex-wrap: wrap; }
	.mine strong { font-size: 1.2rem; }
	.foot .btn { padding: 9px 20px; }
</style>
