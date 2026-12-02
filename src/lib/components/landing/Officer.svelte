<script lang="ts">
	import type { Role } from './roles';

	/** Satu tokoh 2.5D (pandangan 3/4), titik (0,0) di telapak kaki. */
	let { r, pose = 'stand' }: { r: Role; pose?: 'stand' | 'wave' | 'point' } = $props();
	const SHOE = '#1f2937';
	const holds = $derived(pose === 'stand' && (r.gear === 'book' || r.gear === 'folder' || r.gear === 'tablet' || r.gear === 'hat'));
	const sleeve = $derived(r.gear === 'coat' ? '#f4f6f8' : r.top);
	const sleeveShade = $derived(r.gear === 'coat' ? '#d6dbe1' : r.topShade);
	const TORSO = 'M -19 -120 Q 1 -127 21 -120 L 18 -60 Q 0 -55 -17 -60 Z';
</script>

<!-- Bayangan -->
<ellipse cx="2" cy="-2" rx="24" ry="7" class="shadow" />

<!-- Kaki -->
<path d="M -6 -62 L -7 -10" stroke={r.pantsShade} stroke-width="13" stroke-linecap="round" fill="none" />
<path d="M 8 -62 L 10 -9" stroke={r.pants} stroke-width="13" stroke-linecap="round" fill="none" />
<ellipse cx="-5" cy="-5" rx="8.5" ry="4.5" fill={SHOE} />
<ellipse cx="14" cy="-4" rx="9" ry="4.5" fill={SHOE} />

<!-- Lengan belakang -->
<path d="M -17 -116 Q -25 -96 -22 -76" stroke={sleeveShade} stroke-width="10" stroke-linecap="round" fill="none" />
<circle cx="-22" cy="-72" r="5" fill={r.skinShade} />

<!-- Badan -->
{#if r.gear === 'coat'}
	<!-- Jas putih tenaga kesehatan, lebih panjang dari baju -->
	<path d="M -20 -120 Q 1 -127 22 -120 L 23 -38 L 5 -36 L 2 -60 L -1 -36 L -20 -38 Z" fill={r.top} />
	<path d="M -20 -120 Q -12 -123 -7 -124 L -6 -37 L -20 -38 Z" fill={r.topShade} />
	<path d="M -5 -121 L 1 -106 L 8 -121 Z" fill={r.pants} />
	<path d="M -5 -121 L 0 -98 L -2 -62 M 8 -121 L 3 -98 L 4 -62" stroke={r.topShade} stroke-width="1.4" fill="none" />
	<rect x="9" y="-82" width="8" height="7" rx="1" fill={r.topShade} />
	<!-- Stetoskop -->
	<path d="M -6 -120 Q -10 -100 1 -94 Q 11 -100 9 -120" stroke="#374151" stroke-width="2" fill="none" />
	<circle cx="1" cy="-93" r="3" fill="#6b7280" />
{:else}
	<path d={TORSO} fill={r.top} />
	{#if r.batik}<path d={TORSO} fill="url(#batik)" />{/if}
	<path d="M -19 -120 Q -12 -123 -7 -124 L -6 -57 Q -12 -58 -17 -60 Z" fill={r.topShade} opacity={r.batik ? 0.75 : 1} />
	<rect x="-17" y="-65" width="35" height="5" fill="#1f2937" opacity="0.85" />

	{#if r.gear === 'briefcase'}
		<!-- Jas, kemeja putih, dasi -->
		<path d="M -5 -121 L 2 -100 L 10 -121 Z" fill="#f8fafc" />
		<path d="M 1 -119 L -1 -106 L 2.5 -100 L 6 -106 L 4 -119 Z" fill={r.accent} />
		<path d="M -5 -121 L 2 -100 L -2 -64 M 10 -121 L 2 -100" stroke={r.topShade} stroke-width="1.6" fill="none" />
	{:else if r.gear === 'tablet'}
		<!-- Kemeja, dasi, tali tanda pengenal -->
		<path d="M -4 -121 L 2 -114 L 8 -121" stroke="#f8fafc" stroke-width="2" fill="none" />
		<path d="M 1 -118 L -1 -105 L 2.5 -99 L 6 -105 L 4 -118 Z" fill={r.accent} />
		<path d="M -6 -121 L -8 -100 M 11 -121 L 12 -100" stroke="#1e3a8a" stroke-width="1.4" fill="none" />
		<rect x="-11" y="-101" width="6" height="8" rx="1" fill="#f8fafc" />
	{:else}
		<!-- Kerah seragam, saku, kancing -->
		<path d="M -6 -121 L 1 -113 L 9 -121 L 4 -122 L 1 -118 L -2 -122 Z" fill={r.topShade} />
		<path d="M 1 -113 L 1 -66" stroke={r.topShade} stroke-width="1.2" />
		<circle cx="1" cy="-104" r="1.2" fill={r.topShade} /><circle cx="1" cy="-92" r="1.2" fill={r.topShade} /><circle cx="1" cy="-80" r="1.2" fill={r.topShade} />
		{#if !r.batik}
			<rect x="6" y="-106" width="9" height="7" rx="1" fill="none" stroke={r.topShade} stroke-width="1.2" />
			<rect x="-11" y="-106" width="8" height="7" rx="1" fill="none" stroke={r.topShade} stroke-width="1.2" />
		{/if}
		{#if r.gear === 'cap'}
			<!-- Tanda pangkat di bahu dan lencana -->
			<rect x="11" y="-123" width="9" height="4" rx="1" fill={r.accent} transform="rotate(8 15 -121)" />
			<rect x="-16" y="-123" width="7" height="3.5" rx="1" fill={r.accent} opacity="0.8" />
			<circle cx="11" cy="-110" r="2.6" fill={r.accent} />
			<rect x="-11" y="-110" width="8" height="2.5" fill="#f8fafc" />
		{:else if r.gear === 'hat'}
			<!-- Rompi lapangan -->
			<path d="M -17 -118 L -6 -121 L -4 -62 L -16 -62 Z M 8 -121 L 20 -118 L 17 -62 L 6 -62 Z" fill={r.topShade} opacity="0.6" />
			<rect x="9" y="-96" width="8" height="8" rx="1" fill={r.topShade} />
			<rect x="-14" y="-96" width="7" height="8" rx="1" fill={r.topShade} />
		{:else if r.gear === 'book'}
			<rect x="-11" y="-109" width="8" height="2.5" fill="#f8fafc" />
			<rect x="12" y="-123" width="8" height="3.5" rx="1" fill={r.topShade} transform="rotate(8 16 -121)" />
		{/if}
	{/if}
{/if}

<!-- Leher -->
<rect x="-3.5" y="-129" width="9" height="10" rx="2" fill={r.skinShade} />

<!-- Kepala -->
{#if r.hair === 'hijab'}
	<path d="M -16 -140 Q -18 -118 -6 -113 L 12 -113 Q 21 -119 19 -140 Z" fill={r.hairColor} />
	<circle cx="2" cy="-141" r="16.5" fill={r.hairColor} />
	<path d="M -14 -137 Q -15 -122 -6 -116" stroke="rgb(0 0 0 / .18)" stroke-width="2" fill="none" />
	<ellipse cx="6" cy="-138" rx="9.5" ry="11.5" fill={r.skin} />
{:else}
	{#if r.hair === 'bun'}<circle cx="-11" cy="-149" r="6.5" fill={r.hairColor} />{/if}
	<circle cx="2" cy="-140" r="14" fill={r.skin} />
	<path d="M -12 -140 A 14 14 0 0 0 -4 -127.5 L -2 -140 Z" fill={r.skinShade} opacity="0.55" />
	<ellipse cx="-7" cy="-139" rx="3" ry="4" fill={r.skinShade} />
	{#if r.hair === 'side'}
		<path d="M -12 -139 Q -14 -157 3 -157 Q 18 -156 17 -143 Q 12 -151 3 -150 Q 0 -146 -6 -145 L -10 -136 Z" fill={r.hairColor} />
	{:else}
		<path d="M -12 -139 Q -13 -157 3 -156 Q 17 -155 16 -143 Q 9 -150 -1 -148 Q -8 -146 -9 -139 Z" fill={r.hairColor} />
	{/if}
{/if}
<!-- Wajah -->
<circle cx="7" cy="-139" r="1.6" fill="#1f2937" />
<circle cx="13" cy="-139" r="1.6" fill="#1f2937" />
<path d="M 8 -133 Q 11 -131 14 -133.5" stroke="#7c2d12" stroke-width="1.4" stroke-linecap="round" fill="none" />

<!-- Topi -->
{#if r.gear === 'cap'}
	<path d="M -12 -147 Q 1 -163 18 -150 L 17 -144 L -12 -144 Z" fill={r.top} />
	<rect x="-12" y="-147" width="29" height="4" fill="#111827" />
	<ellipse cx="14" cy="-143" rx="10" ry="3" fill="#111827" />
	<circle cx="11" cy="-152" r="2.4" fill={r.accent} />
{:else if r.gear === 'hat'}
	<ellipse cx="2" cy="-149" rx="23" ry="6" fill={r.accent} />
	<path d="M -11 -150 Q 2 -168 15 -150 Z" fill="#b59d64" />
	<rect x="-10" y="-153" width="24" height="3" fill="#7a6a40" />
{/if}

<!-- Lengan depan dan barang bawaan -->
{#if pose === 'wave'}
	<path d="M 19 -116 Q 30 -128 29 -146" stroke={sleeve} stroke-width="10" stroke-linecap="round" fill="none" />
	<circle cx="29" cy="-151" r="5.5" fill={r.skin} />
{:else if pose === 'point'}
	<path d="M 19 -116 Q 30 -112 44 -116" stroke={sleeve} stroke-width="10" stroke-linecap="round" fill="none" />
	<circle cx="49" cy="-117" r="5" fill={r.skin} />
	<path d="M 52 -118 L 58 -120" stroke={r.skin} stroke-width="3" stroke-linecap="round" />
{:else if holds}
	<path d="M 19 -116 Q 27 -98 22 -86 L 11 -80" stroke={sleeve} stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
	{#if r.gear === 'tablet'}
		<rect x="-2" y="-98" width="15" height="20" rx="2" fill="#1f2937" transform="rotate(-8 5 -88)" />
		<rect x="0" y="-96" width="11" height="15" rx="1" fill="#9ec5ee" transform="rotate(-8 5 -88)" />
	{:else if r.gear === 'hat'}
		<rect x="-2" y="-100" width="15" height="20" rx="1.5" fill="#8b6b3e" transform="rotate(-6 5 -90)" />
		<rect x="0" y="-97" width="11" height="15" fill="#f8fafc" transform="rotate(-6 5 -90)" />
		<path d="M 2 -93 h7 M 2 -89 h7 M 2 -85 h5" stroke="#9ca3af" stroke-width="1" transform="rotate(-6 5 -90)" />
	{:else}
		<rect x="-3" y="-101" width="17" height="22" rx="1.5" fill={r.accent} transform="rotate(-10 5 -90)" />
		<rect x="12" y="-100" width="3" height="20" fill="#f8fafc" transform="rotate(-10 5 -90)" />
	{/if}
	<circle cx="10" cy="-80" r="5" fill={r.skin} />
{:else}
	<path d="M 19 -116 Q 27 -96 24 -74" stroke={sleeve} stroke-width="10" stroke-linecap="round" fill="none" />
	<circle cx="24" cy="-70" r="5" fill={r.skin} />
	{#if r.gear === 'briefcase'}
		<path d="M 20 -66 Q 25 -72 30 -66" stroke="#3f2d20" stroke-width="2" fill="none" />
		<rect x="15" y="-66" width="21" height="16" rx="2" fill="#5b4330" />
		<rect x="15" y="-66" width="21" height="4" fill="#4a3627" />
	{/if}
{/if}

<style>
	.shadow { fill: rgb(17 24 39 / 0.16); }
</style>
