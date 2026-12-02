<script lang="ts">
	interface Point { label: string; total: number; twk: number; tiu: number; tkp: number }
	let { points }: { points: Point[] } = $props();

	const W = 640, H = 220, P = { l: 36, r: 12, t: 12, b: 26 };
	const max = $derived(Math.max(100, ...points.map((p) => p.total)));
	const x = (i: number) => P.l + (points.length < 2 ? (W - P.l - P.r) / 2 : (i * (W - P.l - P.r)) / (points.length - 1));
	const y = (v: number) => P.t + (1 - v / max) * (H - P.t - P.b);
	const path = $derived(points.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p.total)}`).join(' '));
	const ticks = $derived([0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(max * f)));
	let hover = $state<number | null>(null);
</script>

{#if points.length === 0}
	<p class="muted">Belum ada data. Selesaikan tryout pertama kamu.</p>
{:else}
	<div class="wrap">
		<svg viewBox="0 0 {W} {H}" role="img" aria-label="Grafik perkembangan nilai total">
			{#each ticks as t (t)}
				<line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} class="grid" />
				<text x={P.l - 6} y={y(t) + 4} text-anchor="end" class="tick">{t}</text>
			{/each}
			<path d={path} class="line" />
			{#each points as p, i (i)}
				<circle
					cx={x(i)} cy={y(p.total)} r={hover === i ? 6 : 4}
					class="dot"
					role="presentation"
					onmouseenter={() => (hover = i)}
					onmouseleave={() => (hover = null)}
				/>
			{/each}
		</svg>
		{#if hover !== null}
			{@const p = points[hover]}
			<div class="tip" style="left:{(x(hover) / W) * 100}%;top:{(y(p.total) / H) * 100}%">
				<strong>{p.total}</strong> · {p.label}<br />
				<span class="small">TWK {p.twk} · TIU {p.tiu} · TKP {p.tkp}</span>
			</div>
		{/if}
	</div>
{/if}

<style>
	.wrap { position: relative; }
	svg { width: 100%; height: auto; display: block; }
	.grid { stroke: var(--border); stroke-width: 1; }
	.tick { fill: var(--muted); font-size: 11px; }
	.line { fill: none; stroke: var(--primary); stroke-width: 2.5; stroke-linejoin: round; }
	.dot { fill: var(--surface); stroke: var(--primary); stroke-width: 2.5; cursor: pointer; }
	.tip {
		position: absolute; transform: translate(-50%, calc(-100% - 12px));
		background: var(--text); color: var(--bg);
		padding: 6px 10px; border-radius: 8px; font-size: 0.82rem; white-space: nowrap; pointer-events: none;
	}
</style>
