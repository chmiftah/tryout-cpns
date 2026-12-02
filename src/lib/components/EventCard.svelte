<script lang="ts">
	import Countdown from './Countdown.svelte';
	import { fmtWibDate, fmtWibTime } from '#lib/format.ts';
	import type { EventCard } from '#lib/server/events.ts';

	let { e, premium = false }: { e: EventCard; premium?: boolean } = $props();

	const PHASE = { akan: 'Akan datang', berlangsung: 'Sedang berlangsung', menunggu: 'Menunggu pengumuman', selesai: 'Selesai' } as const;
	const cta = $derived.by(() => {
		if (e.premium && !premium && e.phase !== 'selesai') return 'Buka Premium';
		if (e.phase === 'selesai') return 'Lihat peringkat';
		if (e.phase === 'menunggu') return e.me.finished ? 'Tunggu pengumuman' : 'Lihat detail';
		if (e.phase === 'berlangsung') return e.me.finished ? 'Sudah dikerjakan' : e.me.attempt && e.me.opened ? 'Lanjutkan' : 'Ikut sekarang';
		return e.me.registered ? 'Terdaftar' : 'Daftar';
	});
	const total = $derived(e.n_twk + e.n_tiu + e.n_tkp);
</script>

<a class="ev {e.phase}" href="/akbar/{e.id}">
	<div class="date" aria-hidden="true">
		<span>{new Date(e.starts_at).toLocaleDateString('id-ID', { month: 'short', timeZone: 'Asia/Jakarta' })}</span>
		<b>{new Date(e.starts_at).toLocaleDateString('id-ID', { day: 'numeric', timeZone: 'Asia/Jakarta' })}</b>
	</div>
	<div class="body">
		<div class="tags">
			<span class="phase">{#if e.phase === 'berlangsung'}<i class="live"></i>{/if}{PHASE[e.phase]}</span>
			{#if e.premium}<span class="prem">Premium</span>{:else}<span class="free">Gratis</span>{/if}
		</div>
		<h3>{e.title}</h3>
		<p class="when">{fmtWibDate(e.starts_at)} &middot; {fmtWibTime(e.starts_at).replace(' WIB', '')}–{fmtWibTime(e.ends_at)}</p>
		<p class="meta">
			{total} soal &middot; {e.duration_min} menit &middot;
			{#if e.phase === 'selesai' || e.phase === 'menunggu'}{e.participants} peserta{:else}{e.registered} terdaftar{/if}
		</p>
	</div>
	<div class="side">
		{#if e.phase === 'akan'}
			<span class="small muted">mulai dalam</span>
			<Countdown to={e.starts_at} compact />
		{:else if e.phase === 'berlangsung'}
			<span class="small muted">ditutup dalam</span>
			<Countdown to={e.ends_at} compact />
		{:else if e.phase === 'menunggu'}
			<span class="small muted">diumumkan</span>
			<span class="strong">{fmtWibTime(e.results_at)}</span>
		{/if}
		<span class="btn sm {e.phase === 'berlangsung' && !e.me.finished ? '' : 'secondary'}" class:done={cta === 'Terdaftar' || cta === 'Sudah dikerjakan'}>{cta}</span>
	</div>
</a>

<style>
	.ev {
		display: flex; align-items: center; gap: 18px; padding: 16px 18px; color: var(--text); text-decoration: none !important;
		background: var(--surface); border: 1px solid var(--border); border-radius: 12px; transition: border-color 0.12s;
	}
	.ev:hover { border-color: color-mix(in srgb, var(--primary) 40%, var(--border)); }
	.ev.berlangsung { border-color: var(--primary); }
	.ev.selesai { opacity: 0.92; }
	.date { flex: none; width: 60px; height: 64px; border-radius: 12px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: var(--primary-soft); color: var(--primary); line-height: 1.1; }
	.date span { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; }
	.date b { font-size: 1.5rem; }
	.body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
	.tags { display: flex; gap: 6px; flex-wrap: wrap; }
	.phase, .prem, .free { display: inline-flex; align-items: center; gap: 6px; font-size: 0.72rem; font-weight: 700; padding: 2px 8px; border-radius: 6px; background: var(--surface-2); color: var(--muted); }
	.berlangsung .phase { background: var(--primary); color: #fff; }
	.menunggu .phase { background: var(--warning-soft); color: var(--warning); }
	.prem { color: var(--primary); background: var(--primary-soft); }
	.free { color: var(--tkp); background: color-mix(in srgb, var(--tkp) 12%, var(--surface)); }
	.live { width: 7px; height: 7px; border-radius: 50%; background: #fff; animation: blink 1.2s infinite; }
	@keyframes blink { 50% { opacity: 0.3; } }
	h3 { margin: 2px 0 0; font-size: 1.08rem; }
	.when { margin: 0; font-size: 0.9rem; }
	.meta { margin: 0; font-size: 0.82rem; color: var(--muted); }
	.side { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: 4px; text-align: right; }
	.side .btn { margin-top: 6px; pointer-events: none; }
	.side .btn.done { color: var(--success); }
	.strong { font-weight: 700; }

	@media (max-width: 640px) {
		.ev { flex-wrap: wrap; gap: 12px; padding: 14px; }
		.body { flex-basis: calc(100% - 76px); }
		.side { width: 100%; flex-direction: row; align-items: center; justify-content: flex-start; gap: 6px; }
		.side .btn { margin: 0 0 0 auto; }
	}
</style>
