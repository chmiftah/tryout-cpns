<script lang="ts">
	import { fmtWib } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const PHASE = { akan: ['Akan datang', ''], berlangsung: ['Berlangsung', 'ok'], menunggu: ['Menunggu pengumuman', 'warn'], selesai: ['Selesai', ''] } as const;
</script>

<svelte:head><title>Tryout Akbar · Admin</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>Tryout Akbar</h1>
		<p>Ujian serentak terjadwal. Pilih paket soal, tentukan waktu buka, tutup, dan pengumuman. Nilai peserta disembunyikan sampai waktu pengumuman.</p>
	</div>
	<a class="btn" href="/admin/akbar/baru">Buat tryout akbar</a>
</header>

<div class="panel table-wrap tbl">
	<table>
		<thead><tr><th>Nama</th><th>Paket soal</th><th>Dibuka</th><th>Pengumuman</th><th class="num">Terdaftar</th><th class="num">Selesai</th><th>Status</th><th></th></tr></thead>
		<tbody>
			{#each data.rows as e (e.id)}
				<tr>
					<td>
						<strong>{e.title}</strong>
						<div class="small muted">{e.premium ? 'Premium' : 'Gratis'}{e.active ? '' : ' · disembunyikan'}</div>
					</td>
					<td class="small">{e.package_name}</td>
					<td class="small">{fmtWib(e.starts_at)}</td>
					<td class="small">{fmtWib(e.results_at)}</td>
					<td class="num">{e.registered}</td>
					<td class="num">{e.finished}</td>
					<td><span class="pill {PHASE[e.phase][1]}">{PHASE[e.phase][0]}</span></td>
					<td class="acts">
						<a class="btn sm secondary" href="/akbar/{e.id}">{e.phase === 'akan' ? 'Lihat' : 'Peringkat'}</a>
						<a class="btn sm ghost" href="/admin/akbar/{e.id}">Edit</a>
					</td>
				</tr>
			{:else}
				<tr><td colspan="8" class="empty muted">Belum ada tryout akbar. Buat yang pertama, misalnya setiap Sabtu malam.</td></tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.acts { white-space: nowrap; text-align: right; }
	.acts .btn + .btn { margin-left: 6px; }
	.empty { text-align: center; padding: 28px; }
</style>
