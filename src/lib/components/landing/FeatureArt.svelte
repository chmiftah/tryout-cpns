<script lang="ts">
	import IsoBox from './IsoBox.svelte';
	import { plane, pt } from './iso';

	/** Ilustrasi kecil 2.5D untuk kartu fitur. Semua bagian muat di dalam viewBox. */
	let { kind }: { kind: 'sim' | 'analisis' | 'ulang' | 'flash' | 'akbar' | 'materi' } = $props();
	const P = 'var(--primary)';
	const PS = 'var(--primary-soft)';
	const shade = (c: string, k: number) => `color-mix(in srgb, ${c} ${k}%, #000)`;
	const tint = (c: string, k: number) => `color-mix(in srgb, ${c} ${k}%, #fff)`;
	// Titik tengah alas
	const CX = 80, CY = 66;
	const bars = [[-20, 14, 'var(--twk)'], [0, 24, 'var(--tiu)'], [20, 36, 'var(--tkp)']] as const;
	const trend = bars.map(([u, h]) => pt(CX, CY, u, 0, 6 + h + 7));
</script>

<svg class="iso-art" viewBox="14 6 132 102" aria-hidden="true">
	<!-- Alas -->
	<IsoBox cx={CX} cy={CY} w={72} d={72} h={6} stroke="var(--iso-line)" />

	{#if kind === 'sim'}
		<!-- Monitor ujian CAT -->
		{@const [bx, by] = pt(CX, CY, 4, 8, 0)}
		<IsoBox cx={bx} cy={by} w={20} d={12} h={3} z={6} top="var(--iso-right)" />
		<g transform={plane('left', 52, 12)}>
			<rect x="0" y="0" width="62" height="40" rx="4" fill="#1f2937" />
			<rect x="3" y="3" width="56" height="34" rx="2" fill="var(--surface)" />
			{#each Array(10) as _, i (i)}
				<rect x={7 + (i % 5) * 10} y={8 + Math.floor(i / 5) * 9} width="7.5" height="6.5" rx="1.5" fill={i === 6 ? P : i < 4 ? PS : 'var(--surface-2)'} />
			{/each}
			<rect x="7" y="28" width="26" height="4" rx="2" fill="var(--border)" />
			<rect x="42" y="27" width="13" height="6" rx="3" fill="var(--success)" />
		</g>
	{:else if kind === 'analisis'}
		<!-- Grafik batang naik -->
		{#each bars as [u, h, c] (u)}
			{@const [x, y] = pt(CX, CY, u, 0, 0)}
			<IsoBox cx={x} cy={y} w={13} d={13} h={h} z={6} top={tint(c, 55)} left={c} right={shade(c, 70)} />
		{/each}
		<path d={'M ' + trend.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')} stroke={P} stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="3 3" />
		{#each trend as [x, y], i (i)}<circle cx={x} cy={y} r={i === 2 ? 3.2 : 2.2} fill={P} />{/each}
	{:else if kind === 'ulang'}
		<!-- Tumpukan lembar soal dan kartu "salah → benar" -->
		{#each [0, 1, 2] as i (i)}
			<IsoBox cx={CX} cy={CY} w={44} d={32} h={2} z={6 + i * 3} top="var(--surface)" left="var(--surface-2)" right="var(--border)" stroke="var(--iso-line)" />
		{/each}
		<g transform={plane('right', 58, 40)}>
			<rect x="0" y="0" width="58" height="24" rx="12" fill="var(--surface)" stroke="var(--border)" />
			<circle cx="12" cy="12" r="7" fill="var(--danger)" />
			<path d="M 9 9 l 6 6 m 0 -6 l -6 6" stroke="#fff" stroke-width="1.8" stroke-linecap="round" />
			<path d="M 23 12 h 10 m -3 -3 l 3 3 l -3 3" stroke="var(--muted)" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round" />
			<circle cx="45" cy="12" r="7" fill="var(--success)" />
			<path d="M 41.5 12 l 2.5 2.5 l 5 -5" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" />
		</g>
	{:else if kind === 'flash'}
		<!-- Kartu hafalan bertumpuk -->
		{#each [2, 1, 0] as i (i)}
			<g transform={plane('right', 62 - i * 8, 46 - i * 7)}>
				<rect x="0" y="0" width="50" height="34" rx="5" fill={i === 0 ? 'var(--surface)' : 'var(--surface-2)'} stroke="var(--border)" />
				{#if i === 0}
					<rect x="0" y="0" width="50" height="5" rx="2.5" fill="var(--twk)" />
					<text x="7" y="17" class="t b">Pasal 33</text>
					<text x="7" y="26" class="t">UUD 1945</text>
				{/if}
			</g>
		{/each}
	{:else if kind === 'akbar'}
		<!-- Kalender jadwal dan bendera -->
		<IsoBox cx={CX} cy={CY} w={40} d={40} h={20} z={6} top="var(--surface)" left={P} right={shade('var(--primary)', 70)} />
		{@const [tx, ty] = pt(CX, CY, -20, -20, 26)}
		<g transform={plane('floor', tx, ty)}>
			{#each Array(9) as _, i (i)}
				<rect x={3 + (i % 3) * 12} y={3 + Math.floor(i / 3) * 12} width="10" height="10" rx="2" fill={i === 4 ? 'var(--twk)' : 'var(--surface-2)'} />
			{/each}
		</g>
		{@const [fx, fy] = pt(CX, CY, 28, -14, 6)}
		<path d="M {fx} {fy} L {fx} {fy - 40}" stroke="var(--muted)" stroke-width="2" stroke-linecap="round" />
		<path d="M {fx} {fy - 40} l 15 4 l -15 4 z" fill="var(--danger)" />
	{:else}
		<!-- Tumpukan buku -->
		{@const books = [['var(--tkp)', 0, 0], ['var(--tiu)', 3, 9], ['var(--twk)', -2, 18]] as const}
		{#each books as [c, du, z] (z)}
			{@const [x, y] = pt(CX, CY, du, 0, 0)}
			<IsoBox cx={x} cy={y} w={46} d={30} h={8} z={6 + z} top={tint(c, 55)} left={c} right={shade(c, 70)} />
		{/each}
		{@const [rx, ry] = pt(CX, CY, 6, 15, 32)}
		<path d="M {rx} {ry} l 0 12 l 3 -3 l 3 3 l 0 -12 z" fill="#d4a72c" />
	{/if}
</svg>

<style>
	svg { width: 100%; height: 100%; display: block; }
	.t { font-size: 6px; fill: var(--muted); font-family: inherit; }
	.t.b { font-size: 8px; font-weight: 800; fill: var(--text); }
</style>
