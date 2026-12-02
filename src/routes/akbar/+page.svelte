<script lang="ts">
	import EventCard from '#lib/components/EventCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const upcoming = $derived(data.events.filter((e) => e.phase !== 'selesai'));
	const past = $derived(data.events.filter((e) => e.phase === 'selesai'));
</script>

<svelte:head><title>Tryout Akbar · TryoutCPNS</title></svelte:head>

<header class="hero">
	<h1>Tryout Akbar</h1>
	<p>Ujian serentak dengan jadwal tetap. Semua peserta mengerjakan di waktu yang sama, lalu nilai dan peringkat diumumkan bersama. Latihan paling mirip hari ujian sebenarnya.</p>
</header>

<section class="how">
	<div><b>1</b><span><strong>Daftar</strong> sebelum hari H</span></div>
	<div><b>2</b><span><strong>Kerjakan</strong> saat jadwal dibuka, hanya satu kali</span></div>
	<div><b>3</b><span><strong>Lihat peringkat</strong> saat pengumuman</span></div>
</section>

<h2>Jadwal</h2>
{#if upcoming.length}
	<div class="list">
		{#each upcoming as e (e.id)}<EventCard {e} premium={data.premium} />{/each}
	</div>
{:else}
	<div class="empty">
		<p><strong>Belum ada jadwal tryout akbar.</strong></p>
		<p class="small muted">Jadwal berikutnya akan muncul di sini dan di Beranda.</p>
		<a class="btn secondary sm" href="/tryout">Latihan mandiri dulu</a>
	</div>
{/if}

{#if past.length}
	<h2>Sudah selesai</h2>
	<div class="list">
		{#each past as e (e.id)}<EventCard {e} premium={data.premium} />{/each}
	</div>
{/if}

<style>
	.hero h1 { font-size: clamp(1.6rem, 3vw, 2rem); margin: 4px 0 6px; }
	.hero p { margin: 0 0 18px; color: var(--muted); max-width: 66ch; }
	.how { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 8px; }
	.how div { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); font-size: 0.9rem; color: var(--muted); }
	.how b { flex: none; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: var(--primary-soft); color: var(--primary); font-size: 0.85rem; }
	.how strong { color: var(--text); }
	h2 { font-size: 1.15rem; margin: 26px 0 12px; }
	.list { display: grid; gap: 10px; }
	.empty { text-align: center; padding: 40px 16px; border: 1px dashed var(--border); border-radius: 12px; }
	.empty p { margin: 4px 0; }
	.empty .btn { margin-top: 10px; }
	@media (max-width: 700px) { .how { grid-template-columns: 1fr; } }
</style>
