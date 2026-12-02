<script lang="ts">
	import { onMount } from 'svelte';
	import { invalidateAll } from '$app/navigation';

	/** Hitung mundur ke `to` (ms). Saat waktunya tiba, data halaman dimuat ulang. */
	let { to, compact = false }: { to: number; compact?: boolean } = $props();
	let now = $state(Date.now());

	onMount(() => {
		let fired = false;
		const t = setInterval(() => {
			now = Date.now();
			if (!fired && now >= to) {
				fired = true;
				setTimeout(() => invalidateAll(), 800);
			}
		}, 1000);
		return () => clearInterval(t);
	});

	const left = $derived(Math.max(0, to - now));
	const parts = $derived({
		d: Math.floor(left / 86_400_000),
		h: Math.floor((left % 86_400_000) / 3_600_000),
		m: Math.floor((left % 3_600_000) / 60_000),
		s: Math.floor((left % 60_000) / 1000)
	});
	const pad = (n: number) => String(n).padStart(2, '0');
</script>

{#if compact}
	<span class="cd-inline">{parts.d ? `${parts.d} hari ` : ''}{pad(parts.h)}:{pad(parts.m)}:{pad(parts.s)}</span>
{:else}
	<div class="cd" role="timer" aria-live="off">
		{#if parts.d}<div><b>{parts.d}</b><span>hari</span></div>{/if}
		<div><b>{pad(parts.h)}</b><span>jam</span></div>
		<div><b>{pad(parts.m)}</b><span>menit</span></div>
		<div><b>{pad(parts.s)}</b><span>detik</span></div>
	</div>
{/if}

<style>
	.cd { display: flex; gap: 8px; }
	.cd div { display: flex; flex-direction: column; align-items: center; min-width: 58px; padding: 8px 6px; border-radius: 10px; background: var(--surface); border: 1px solid var(--border); }
	.cd b { font-size: 1.5rem; line-height: 1.1; font-variant-numeric: tabular-nums; }
	.cd span { font-size: 0.72rem; color: var(--muted); }
	.cd-inline { font-variant-numeric: tabular-nums; font-weight: 700; }
</style>
