<script lang="ts">
	import Officer from './Officer.svelte';
	import { ROLES } from './roles';

	/** Pemandangan isometrik: tujuh tokoh ASN berdiri di atas petak. Klik untuk memilih. */
	let { selected = $bindable(0), onpick }: { selected?: number; onpick?: (i: number) => void } = $props();

	// Posisi telapak kaki tiap tokoh (baris belakang lebih dulu agar tumpang-tindihnya benar).
	const SPOTS = [
		{ x: 105, y: 212 }, { x: 245, y: 212 }, { x: 385, y: 212 }, { x: 525, y: 212 },
		{ x: 175, y: 300 }, { x: 315, y: 300 }, { x: 455, y: 300 }
	];
	let hover = $state<number | null>(null);
	const pick = (i: number) => {
		selected = i;
		onpick?.(i);
	};
	const key = (e: KeyboardEvent, i: number) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			pick(i);
		}
	};
</script>

<svg viewBox="0 0 630 360" role="group" aria-label="Contoh jabatan ASN. Pilih salah satu tokoh.">
	<defs>
		<!-- Motif batik sederhana (kawung) -->
		<pattern id="batik" width="8" height="8" patternUnits="userSpaceOnUse">
			<path d="M4 0.8 L5.4 4 L4 7.2 L2.6 4 Z" fill="#c9b27c" opacity="0.85" />
			<circle cx="0" cy="0" r="1.2" fill="#f4e7c3" opacity="0.7" />
			<circle cx="8" cy="8" r="1.2" fill="#f4e7c3" opacity="0.7" />
		</pattern>
	</defs>

	<!-- Lantai isometrik -->
	<path class="floor" d="M 315 120 L 610 268 L 315 416 L 20 268 Z" transform="translate(0 -14)" />

	{#each ROLES as r, i (r.id)}
		{@const s = SPOTS[i]}
		{@const on = selected === i}
		{@const lift = on ? -12 : hover === i ? -5 : 0}
		<g
			class="spot"
			class:on
			transform="translate({s.x} {s.y})"
			role="button"
			tabindex="0"
			aria-label="{r.title}, {r.agency}"
			aria-pressed={on}
			onclick={() => pick(i)}
			onkeydown={(e) => key(e, i)}
			onpointerenter={() => (hover = i)}
			onpointerleave={() => (hover = null)}
		>
			<!-- Petak -->
			<path class="tile-l" d="M -50 0 L 0 25 L 0 41 L -50 16 Z" />
			<path class="tile-r" d="M 0 25 L 50 0 L 50 16 L 0 41 Z" />
			<path class="tile-top" d="M -50 0 L 0 -25 L 50 0 L 0 25 Z" />
			<g class="who" style="transform: translateY({lift}px)">
				<Officer {r} />
			</g>
			{#if on}
				<g class="tag" style="transform: translateY({lift}px)">
					<rect x={-r.title.length * 3.6 - 14} y="-200" width={r.title.length * 7.2 + 28} height="26" rx="13" />
					<path d="M -6 -175 L 0 -168 L 6 -175 Z" />
					<text x="0" y="-182.5" text-anchor="middle">{r.title}</text>
				</g>
			{/if}
		</g>
	{/each}
</svg>

<style>
	svg { width: 100%; height: auto; display: block; overflow: visible; }
	.floor { fill: var(--surface-2); stroke: var(--border); stroke-width: 1; }
	.spot { cursor: pointer; outline: none; }
	.tile-top { fill: var(--surface); stroke: var(--border); stroke-width: 1; transition: fill 0.2s; }
	.tile-l { fill: color-mix(in srgb, var(--border) 70%, var(--surface)); }
	.tile-r { fill: var(--border); }
	.spot:hover .tile-top { fill: var(--primary-soft); }
	.spot.on .tile-top { fill: var(--primary); stroke: var(--primary); }
	.spot.on .tile-l { fill: color-mix(in srgb, var(--primary) 75%, #000); }
	.spot.on .tile-r { fill: color-mix(in srgb, var(--primary) 60%, #000); }
	.spot:focus-visible .tile-top { stroke: var(--primary); stroke-width: 3; }
	.who, .tag { transition: transform 0.25s cubic-bezier(0.3, 1.4, 0.5, 1); }
	.spot.on .who { animation: bob 2.6s ease-in-out infinite; }
	@keyframes bob { 50% { translate: 0 -3px; } }
	.tag rect { fill: var(--text); }
	.tag path { fill: var(--text); }
	.tag text { fill: var(--bg); font-size: 12px; font-weight: 700; font-family: inherit; }
	@media (prefers-reduced-motion: reduce) {
		.who, .tag { transition: none; }
		.spot.on .who { animation: none; }
	}
</style>
