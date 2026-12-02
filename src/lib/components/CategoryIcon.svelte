<script lang="ts">
	import { CATEGORY_INFO } from '#lib/categories.ts';

	let { cat, size = 40 }: { cat: 'TWK' | 'TIU' | 'TKP'; size?: number } = $props();
</script>

<span class="ci {cat}" style="--s:{size}px" title={CATEGORY_INFO[cat].name} aria-hidden="true">
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
		{#if cat === 'TWK'}
			<!-- Bendera: wawasan kebangsaan -->
			<path d="M5 21V4" /><path d="M5 4h12l-2.5 4.5L17 13H5" />
		{:else if cat === 'TIU'}
			<!-- Lampu: kemampuan berpikir -->
			<path d="M9 18h6" /><path d="M10 21h4" />
			<path d="M12 3a6 6 0 0 0-3.9 10.6c.6.5.9 1.3.9 2.1V16h6v-.3c0-.8.3-1.6.9-2.1A6 6 0 0 0 12 3z" />
		{:else}
			<!-- Orang: sikap dan karakter kerja -->
			<circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
			<path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" /><path d="M18 14.3c2.1.7 3.5 2.8 3.5 5.7" />
		{/if}
	</svg>
</span>

<style>
	.ci {
		flex: none; width: var(--s); height: var(--s); border-radius: calc(var(--s) * 0.28);
		display: inline-grid; place-items: center; color: var(--c);
		background: color-mix(in srgb, var(--c) 12%, var(--surface));
	}
	.ci svg { width: 55%; height: 55%; }
	.TWK { --c: var(--twk); }
	.TIU { --c: var(--tiu); }
	.TKP { --c: var(--tkp); }
</style>
