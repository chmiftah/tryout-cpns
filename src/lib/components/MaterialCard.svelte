<script lang="ts">
	import CategoryIcon from '#lib/components/CategoryIcon.svelte';
	import { CATEGORY_INFO } from '#lib/categories.ts';

	interface M {
		category: 'TWK' | 'TIU' | 'TKP';
		slug: string;
		title: string;
		summary: string;
		quizzes: number;
		best_pct: number | null;
		readMin: number;
		episode: number;
	}
	let { m, pass = 70 }: { m: M; pass?: number } = $props();
	const status = $derived(m.quizzes === 0 ? 'baru' : (m.best_pct ?? 0) >= pass ? 'kuasai' : 'ulang');
</script>

<a class="item hover-lift {m.category}" href="/belajar/{m.slug}">
	<div class="top">
		<span class="cat"><CategoryIcon cat={m.category} size={28} /><span>{CATEGORY_INFO[m.category].name}</span></span>
		<span class="no">Materi {m.episode}</span>
	</div>
	<h3>{m.title}</h3>
	<p class="desc">{m.summary}</p>
	<p class="meta">{m.readMin} menit baca &middot; kuis 5 soal</p>
	<div class="foot">
		{#if status === 'baru'}
			<span class="state">Belum dipelajari</span>
		{:else}
			<span class="state {status}">{status === 'kuasai' ? 'Dikuasai' : 'Perlu diulang'} &middot; kuis {m.best_pct}%</span>
			<span class="track"><i class={status} style="width:{m.best_pct}%"></i></span>
		{/if}
	</div>
</a>

<style>
	.item {
		--c: var(--primary);
		display: flex; flex-direction: column; height: 100%; padding: 18px 18px 16px;
		background: var(--surface); border: 1px solid var(--border); border-top: 3px solid var(--c); border-radius: 10px;
		color: var(--text); text-decoration: none !important;
	}
	.item.TWK { --c: var(--twk); }
	.item.TIU { --c: var(--tiu); }
	.item.TKP { --c: var(--tkp); }
	.item:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
	.top { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 0.78rem; margin-bottom: 10px; }
	.cat { color: var(--c); font-weight: 700; display: inline-flex; align-items: center; gap: 8px; }
	.cat { min-width: 0; }
	.cat > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.no { flex: none; white-space: nowrap; color: var(--muted); font-variant-numeric: tabular-nums; }
	h3 { margin: 0 0 6px; font-size: 1.02rem; line-height: 1.35; }
	.desc { margin: 0; color: var(--muted); font-size: 0.9rem; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
	.meta { margin: 10px 0 0; font-size: 0.8rem; color: var(--muted); }
	.foot { margin-top: auto; padding-top: 14px; display: flex; flex-direction: column; gap: 6px; }
	.state { font-size: 0.8rem; font-weight: 600; color: var(--muted); }
	.state.kuasai { color: var(--success); }
	.state.ulang { color: var(--warning); }
	.track { height: 4px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
	.track i { display: block; height: 100%; }
	.track i.kuasai { background: var(--success); }
	.track i.ulang { background: var(--warning); }
</style>
