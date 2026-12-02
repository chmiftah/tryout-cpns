<script lang="ts">
	import IsoBox from './IsoBox.svelte';
	import Officer from './Officer.svelte';
	import { PESERTA_HIJAB } from './roles';
	import { plane } from './iso';

	/** Ilustrasi "coba soal": peserta menunjuk kartu soal yang melayang. */
	let { cat = 'TWK', answered = false }: { cat?: string; answered?: boolean } = $props();
	const color = $derived(cat === 'TWK' ? 'var(--twk)' : cat === 'TIU' ? 'var(--tiu)' : 'var(--tkp)');
</script>

<svg class="iso-art" viewBox="0 0 360 300" aria-hidden="true">
	<!-- Lantai -->
	<IsoBox cx={186} cy={224} w={190} d={140} h={10} stroke="var(--iso-line)" />


	<!-- Kartu soal melayang -->
	<g class="float">
		<g transform={plane('left', 148, 40)} class="card">
			<rect x="0" y="0" width="132" height="126" rx="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" />
			<rect x="0" y="0" width="132" height="6" rx="3" fill={color} />
			<rect x="12" y="16" width="34" height="12" rx="6" fill={color} opacity="0.15" />
			<text x="29" y="25.5" text-anchor="middle" class="chip" fill={color}>{cat}</text>
			<rect x="88" y="16" width="32" height="12" rx="6" fill="var(--surface-2)" />
			<text x="104" y="25.5" text-anchor="middle" class="chip" fill="var(--muted)">87:42</text>
			<rect x="12" y="36" width="108" height="6" rx="3" fill="var(--border)" />
			<rect x="12" y="46" width="76" height="6" rx="3" fill="var(--border)" />
			{#each [0, 1, 2, 3, 4] as i (i)}
				{@const on = answered ? i === 1 : i === 2}
				<rect x="12" y={60 + i * 13.5} width="108" height="10.5" rx="5" fill={on ? 'var(--primary-soft)' : 'var(--surface-2)'} stroke={on ? 'var(--primary)' : 'none'} />
				<circle cx="19" cy={65.25 + i * 13.5} r="3.2" fill={on ? 'var(--primary)' : 'var(--border)'} />
				<rect x="27" y={63.75 + i * 13.5} width={[62, 48, 70, 40, 54][i]} height="3" rx="1.5" fill={on ? 'var(--primary)' : 'var(--border)'} opacity={on ? 0.6 : 1} />
			{/each}
		</g>
	</g>

	<!-- Label melayang -->
	<g class="float slow">
		<g transform={plane('right', 60, 92)}>
			<rect x="0" y="0" width="56" height="22" rx="11" fill="var(--surface)" stroke="var(--border)" />
			<circle cx="12" cy="11" r="4" fill="var(--success)" />
			<text x="20" y="15" class="chip" fill="var(--text)">+5 poin</text>
		</g>
	</g>

	<!-- Peserta -->
	<g transform="translate(118 246)"><Officer r={PESERTA_HIJAB} pose="point" /></g>
</svg>

<style>
	svg { width: 100%; height: auto; display: block; overflow: visible; }
	.card { filter: drop-shadow(0 10px 8px rgb(17 24 39 / 0.12)); }
	.chip { font-size: 7.5px; font-weight: 800; font-family: inherit; }
	.float { animation: float 4s ease-in-out infinite; }
	.float.slow { animation-duration: 5.5s; animation-delay: -1s; }
	@keyframes float { 50% { transform: translateY(-6px); } }
	@media (prefers-reduced-motion: reduce) { .float { animation: none; } }
</style>
