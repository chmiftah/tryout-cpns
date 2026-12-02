<script lang="ts">
	import IsoBox from './IsoBox.svelte';
	import Officer from './Officer.svelte';
	import { ROLES } from './roles';
	import { box, plane, pt } from './iso';

	/** Tiga batang 2.5D yang tingginya mengikuti nilai di kalkulator, dengan pelat ambang batas. */
	let { parts }: { parts: { code: string; max: number; pg: number; value: number }[] } = $props();

	const H = 120; // tinggi maksimum batang
	const COLORS: Record<string, [string, string, string]> = {
		TWK: ['color-mix(in srgb, var(--twk) 65%, #fff)', 'var(--twk)', 'color-mix(in srgb, var(--twk) 70%, #000)'],
		TIU: ['color-mix(in srgb, var(--tiu) 60%, #fff)', 'var(--tiu)', 'color-mix(in srgb, var(--tiu) 70%, #000)'],
		TKP: ['color-mix(in srgb, var(--tkp) 60%, #fff)', 'var(--tkp)', 'color-mix(in srgb, var(--tkp) 70%, #000)']
	};
	const SPOTS = [-58, 0, 58]; // posisi batang di sepanjang sumbu u
	const analyst = ROLES.find((r) => r.id === 'pajak')!;
</script>

<svg class="iso-art" viewBox="0 0 360 300" aria-hidden="true">
	<IsoBox cx={185} cy={236} w={210} d={120} h={10} stroke="var(--iso-line)" />

	{#each parts as p, i (p.code)}
		{@const [x, y] = pt(198, 236, SPOTS[i], -6, 0)}
		{@const h = Math.max(4, (p.value / p.max) * H)}
		{@const pgH = (p.pg / p.max) * H}
		{@const ok = p.value >= p.pg}
		{@const c = COLORS[p.code]}
		<!-- Batang -->
		<g class="bar">
			<IsoBox cx={x} cy={y} w={30} d={30} h={h} z={10} top={c[0]} left={c[1]} right={c[2]} />
		</g>
		<!-- Pelat ambang batas -->
		{@const plate = box(x, y, 44, 44, 0.01, 10 + pgH)}
		<path d={plate.top} class="plate" class:ok />
		<!-- Label -->
		{@const [lx, ly] = pt(x, y, 0, 0, 10 + Math.max(h, pgH) + 22)}
		<g transform={plane('right', lx - 16, ly + 8)}>
			<rect x="0" y="-11" width="34" height="15" rx="7.5" fill={ok ? 'var(--success)' : 'var(--surface)'} stroke={ok ? 'var(--success)' : 'var(--border)'} />
			<text x="17" y="-1" text-anchor="middle" class="lbl" fill={ok ? '#fff' : 'var(--text)'}>{p.code}</text>
		</g>
	{/each}

	<!-- Analis menunjuk -->
	<g transform="translate(58 258)"><Officer r={analyst} pose="point" /></g>
</svg>

<style>
	svg { width: 100%; height: auto; display: block; overflow: visible; }
	.bar :global(path) { transition: d 0.25s ease-out; }
	.plate { fill: rgb(17 24 39 / 0.06); stroke: var(--text); stroke-width: 1.4; stroke-dasharray: 4 3; transition: d 0.25s ease-out; }
	.plate.ok { stroke: var(--success); }
	.lbl { font-size: 8px; font-weight: 800; font-family: inherit; }
</style>
