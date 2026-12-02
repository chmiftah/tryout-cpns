<script lang="ts">
	import { fmtDate } from '#lib/format.ts';
	import type { PageProps } from './$types';
	import { enhance } from '$app/forms';
	let { data, form }: PageProps = $props();
</script>

<svelte:head><title>Admin · TryoutCPNS</title></svelte:head>

<h1>Panel admin</h1>
<div class="grid grid-4">
	<div class="card stat"><div class="value">{data.users}</div><div class="label">Pengguna</div></div>
	<div class="card stat"><div class="value">{data.questions}</div><div class="label">Soal</div></div>
	<div class="card stat"><div class="value">{data.materials}</div><div class="label">Materi</div></div>
	<div class="card stat"><div class="value">{data.attempts}</div><div class="label">Ujian selesai</div></div>
</div>

<div class="grid grid-2 mt">
	<div class="card">
		<h2>Komposisi bank soal</h2>
		<p class="small muted">Soal untuk latihan acak (tidak termasuk soal khusus paket).</p>
		{#each data.byCat as b (b.category)}
			<div class="row between line"><span class="badge {b.category}">{b.category}</span><strong>{b.c} soal</strong></div>
		{/each}
		<p class="small muted">Paket SKD lengkap membutuhkan minimal 30 TWK, 35 TIU, dan 45 TKP agar soal tidak berkurang.</p>
		<div class="row"><a class="btn sm" href="/admin/soal/baru">+ Tambah soal</a><a class="btn sm secondary" href="/admin/soal/import">Import CSV</a></div>
	</div>
	<div class="card table-wrap">
		<h2>Ujian terbaru</h2>
		<table>
			<tbody>
				{#each data.latest as l (l.id)}
					<tr><td>{l.name}</td><td class="small">{l.title}</td><td><strong>{l.total}</strong></td><td class="small muted">{fmtDate(l.finished_at)}</td></tr>
				{:else}
					<tr><td class="muted">Belum ada.</td></tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>

<form class="card mt help" method="POST" action="?/help" use:enhance={() => async ({ update }) => update({ reset: false })}>
	<h2>Kontak bantuan WhatsApp</h2>
	<p class="small muted">
		Jika diisi, tombol <strong>"Butuh bantuan?"</strong> muncul di pojok kanan bawah untuk semua peserta, dan di halaman "Lupa kata sandi".
		Kosongkan untuk menyembunyikan tombol.
	</p>
	{#if form?.helpError}<div class="alert error">{form.helpError}</div>{/if}
	{#if form?.helpSaved}<div class="alert success">Kontak bantuan tersimpan.</div>{/if}
	<div class="grid grid-2">
		<div>
			<label for="wa">Nomor WhatsApp admin</label>
			<input id="wa" name="wa" inputmode="tel" placeholder="contoh: 0812 3456 7890" value={data.help.wa ? `+${data.help.wa}` : ''} />
		</div>
		<div>
			<label for="message">Pesan pembuka otomatis</label>
			<input id="message" name="message" maxlength="300" placeholder="Halo admin TryoutCPNS, saya butuh bantuan." value={data.help.message} />
		</div>
	</div>
	<div class="row">
		<button class="btn">Simpan</button>
		{#if data.help.wa}<a class="btn secondary" href="https://wa.me/{data.help.wa}" target="_blank" rel="noopener">Coba buka WhatsApp</a>{/if}
	</div>
</form>

<style>
	.mt { margin-top: 20px; }
	.help { display: grid; gap: 12px; }
	.help h2, .help p { margin: 0; }
	.line { padding: 8px 0; border-bottom: 1px solid var(--border); }
</style>
