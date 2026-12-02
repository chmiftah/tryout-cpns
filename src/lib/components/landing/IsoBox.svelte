<script lang="ts">
	import { box } from './iso';

	/** Balok isometrik dengan tiga sisi berwarna datar (atas terang, kiri sedang, kanan gelap). */
	let {
		cx, cy, w, d, h, z = 0,
		top = 'var(--iso-top)', left = 'var(--iso-left)', right = 'var(--iso-right)',
		stroke = 'none'
	}: {
		cx: number; cy: number; w: number; d: number; h: number; z?: number;
		top?: string; left?: string; right?: string; stroke?: string;
	} = $props();
	const b = $derived(box(cx, cy, w, d, h, z));
</script>

<path d={b.left} fill={left} {stroke} stroke-width="1" stroke-linejoin="round" />
<path d={b.right} fill={right} {stroke} stroke-width="1" stroke-linejoin="round" />
<path d={b.top} fill={top} {stroke} stroke-width="1" stroke-linejoin="round" />
