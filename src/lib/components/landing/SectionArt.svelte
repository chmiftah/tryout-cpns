<script lang="ts">
	import IsoBox from './IsoBox.svelte';
	import Officer from './Officer.svelte';
	import { PESERTA, ROLES } from './roles';
	import { plane, pt } from './iso';

	/** Ilustrasi 2.5D untuk bagian materi, FAQ, dan ajakan daftar. */
	let { kind }: { kind: 'materi' | 'faq' | 'cta' } = $props();
	const role = (id: string) => ROLES.find((r) => r.id === id)!;
	const shade = (c: string, k: number) => `color-mix(in srgb, ${c} ${k}%, #000)`;
	const tint = (c: string, k: number) => `color-mix(in srgb, ${c} ${k}%, #fff)`;
	const poly = (ps: [number, number][]) => 'M ' + ps.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' L ') + ' Z';

	// Gedung untuk panel ajakan
	const G = { cx: 205, cy: 205, w: 120, d: 70, h: 52 };
	const roofH = 26;
	const a = G.w / 2, b = G.d / 2;
	const roofLeft = poly([pt(G.cx, G.cy, -a - 6, b + 6, G.h + 8), pt(G.cx, G.cy, a + 6, b + 6, G.h + 8), pt(G.cx, G.cy, a + 6, 0, G.h + 8 + roofH), pt(G.cx, G.cy, -a - 6, 0, G.h + 8 + roofH)]);
	const roofGable = poly([pt(G.cx, G.cy, a + 6, -b - 6, G.h + 8), pt(G.cx, G.cy, a + 6, b + 6, G.h + 8), pt(G.cx, G.cy, a + 6, 0, G.h + 8 + roofH)]);
	const PILLARS = [-45, -15, 15, 45];
</script>

<svg class="iso-art" viewBox={kind === 'cta' ? '0 0 380 270' : kind === 'materi' ? '20 40 330 236' : '0 0 360 280'} aria-hidden="true">
	{#if kind === 'materi'}
		<IsoBox cx={180} cy={210} w={200} d={130} h={10} stroke="var(--iso-line)" />
		<!-- Tumpukan buku besar -->
		{@const books = [['var(--tkp)', 0, 0], ['var(--tiu)', 6, 18], ['var(--twk)', -4, 36], ['#c9b27c', 4, 54]] as const}
		{#each books as [c, du, z] (z)}
			{@const [x, y] = pt(222, 196, du, 0, 0)}
			<IsoBox cx={x} cy={y} w={92} d={60} h={16} z={10 + z} top={tint(c, 55)} left={c} right={shade(c, 70)} />
			{@const [px, py] = pt(x, y, 46, -28, 10 + z + 3)}
			<path d="M {px} {py} l 0 10" stroke="#f8fafc" stroke-width="1.2" opacity="0.5" />
		{/each}
		{@const [rx, ry] = pt(222, 196, 22, 30, 84)}
		<path d="M {rx} {ry} l 0 26 l 5 -5 l 5 5 l 0 -26 z" fill="#d4a72c" />
		<!-- Kartu kuis melayang -->
		<g class="float">
			<g transform={plane('right', 250, 74)}>
				<rect x="0" y="0" width="78" height="30" rx="8" fill="var(--surface)" stroke="var(--border)" />
				<circle cx="15" cy="15" r="7" fill="var(--success)" />
				<path d="M 11.5 15 l 2.5 2.5 l 5 -5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" />
				<text x="27" y="13" class="t b">Kuis 5 soal</text>
				<text x="27" y="23" class="t">nilai 100%</text>
			</g>
		</g>
		<g transform="translate(104 238)"><Officer r={role('guru')} /></g>
	{:else if kind === 'faq'}
		<IsoBox cx={180} cy={214} w={210} d={120} h={10} stroke="var(--iso-line)" />
		<!-- Gelembung tanya -->
		<g class="float">
			<g transform={plane('right', 52, 46)}>
				<rect x="0" y="0" width="52" height="42" rx="12" fill="var(--primary)" />
				<path d="M 14 42 l 4 10 l 8 -10 z" fill="var(--primary)" />
				<text x="26" y="31" text-anchor="middle" class="q">?</text>
			</g>
		</g>
		<!-- Gelembung jawab -->
		<g class="float slow">
			<g transform={plane('left', 226, 30)}>
				<rect x="0" y="0" width="86" height="46" rx="12" fill="var(--surface)" stroke="var(--border)" />
				<path d="M 60 46 l 6 10 l 6 -10 z" fill="var(--surface)" stroke="var(--border)" />
				<rect x="12" y="12" width="62" height="5" rx="2.5" fill="var(--border)" />
				<rect x="12" y="21" width="48" height="5" rx="2.5" fill="var(--border)" />
				<rect x="12" y="30" width="56" height="5" rx="2.5" fill="var(--success)" opacity="0.7" />
			</g>
		</g>
		<g transform="translate(118 246)"><Officer r={PESERTA} pose="wave" /></g>
		<g transform="translate(258 224)"><Officer r={role('nakes')} /></g>
	{:else}
		<!-- Gedung pemerintahan, bendera, dan peserta melambai -->
		<IsoBox cx={G.cx} cy={G.cy + 6} w={G.w + 40} d={G.d + 40} h={8} top="#e8edf6" left="#c9d3e6" right="#aebbd6" />
		<IsoBox cx={G.cx} cy={G.cy} w={G.w + 20} d={G.d + 20} h={8} z={8} top="#f8fafc" left="#dde4f0" right="#c3cee3" />
		<IsoBox cx={G.cx} cy={G.cy} w={G.w} d={G.d - 20} h={G.h - 8} z={16} top="#f8fafc" left="#e8edf6" right="#cfd8ea" />
		{#each PILLARS as u (u)}
			{@const [x, y] = pt(G.cx, G.cy, u, b - 4, 0)}
			<IsoBox cx={x} cy={y} w={8} d={8} h={G.h - 8} z={16} top="#ffffff" left="#f1f4f9" right="#d4dcea" />
		{/each}
		<IsoBox cx={G.cx} cy={G.cy} w={G.w + 12} d={G.d + 12} h={8} z={G.h} top="#f8fafc" left="#e3e9f3" right="#c7d1e5" />
		<path d={roofLeft} fill="#b91c1c" />
		<path d={roofGable} fill="#8f1515" />
		{@const [fx, fy] = pt(G.cx, G.cy, -a - 18, b + 28, 8)}
		<path d="M {fx} {fy} L {fx} {fy - 96}" stroke="#e5e7eb" stroke-width="3" stroke-linecap="round" />
		<g class="flag">
			<rect x={fx + 1.5} y={fy - 96} width="30" height="9" fill="#dc2626" />
			<rect x={fx + 1.5} y={fy - 87} width="30" height="9" fill="#ffffff" />
		</g>
		<g transform="translate(316 244)"><Officer r={PESERTA} pose="wave" /></g>
	{/if}
</svg>

<style>
	svg { width: 100%; height: auto; display: block; overflow: visible; }
	.t { font-size: 7px; fill: var(--muted); font-family: inherit; }
	.t.b { font-weight: 800; fill: var(--text); }
	.q { font-size: 26px; font-weight: 800; fill: var(--primary-ink); font-family: inherit; }
	.float { animation: float 4.5s ease-in-out infinite; }
	.float.slow { animation-duration: 6s; animation-delay: -2s; }
	@keyframes float { 50% { transform: translateY(-6px); } }
	.flag { transform-box: fill-box; transform-origin: left center; animation: wave 3s ease-in-out infinite; }
	@keyframes wave { 50% { transform: skewY(-6deg) scaleX(0.94); } }
	@media (prefers-reduced-motion: reduce) { .float, .flag { animation: none; } }
</style>
