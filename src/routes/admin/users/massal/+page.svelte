<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';
	let { form }: PageProps = $props();
	let loading = $state(false);

	const example = `nama,email,kata_sandi
Budi Santoso,budi@contoh.com,
Siti Aminah,siti@contoh.com,rahasia123`;

	// Daftar akun + kata sandi untuk dibagikan ke peserta (dibuat di browser, tidak disimpan di server).
	const credentialsCsv = $derived(
		form?.created?.length
			? '﻿' + ['Nama;Email;Kata sandi sementara', ...form.created.map((c) => `${c.name};${c.email};${c.password}`)].join('\r\n')
			: ''
	);
	const href = $derived(credentialsCsv ? `data:text/csv;charset=utf-8,${encodeURIComponent(credentialsCsv)}` : '');
</script>

<svelte:head><title>Buat akun massal · Admin</title></svelte:head>

<a class="small" href="/admin/users">Kembali ke daftar pengguna</a>
<header class="page-hero">
	<div>
		<h1>Buat akun massal</h1>
		<p>Daftarkan banyak peserta sekaligus, misalnya satu kelas bimbel. Semua akun baru diminta mengganti kata sandi saat pertama masuk.</p>
	</div>
</header>

{#if form?.error}<div class="alert error">{form.error}</div>{/if}

{#if form?.created}
	<section class="panel result">
		<div class="panel-head">
			<h2>{form.created.length} akun dibuat{#if form.skipped.length}, {form.skipped.length} dilewati{/if}</h2>
			{#if form.created.length}<a class="btn" {href} download="akun-peserta.csv">Unduh daftar akun (CSV)</a>{/if}
		</div>
		{#if form.created.length}
			<p class="small warnnote">Kata sandi hanya ditampilkan sekali. Unduh atau salin sekarang, lalu bagikan ke masing-masing peserta.</p>
			<div class="table-wrap">
				<table>
					<thead><tr><th>Nama</th><th>Email</th><th>Kata sandi sementara</th></tr></thead>
					<tbody>
						{#each form.created as c (c.email)}
							<tr><td>{c.name}</td><td>{c.email}</td><td><code>{c.password}</code>{#if !c.generated} <span class="small muted">(dari file)</span>{/if}</td></tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}
		{#if form.skipped.length}
			<h3 class="skip-title">Baris yang dilewati</h3>
			<ul class="skipped small">
				{#each form.skipped as s (s.line)}
					<li><b>Baris {s.line}:</b> {s.reason} <span class="muted">({s.text})</span></li>
				{/each}
			</ul>
		{/if}
	</section>
{/if}

<div class="split">
	<form
		class="panel stack"
		method="POST"
		enctype="multipart/form-data"
		use:enhance={() => {
			loading = true;
			return async ({ update }) => {
				await update({ reset: true });
				loading = false;
			};
		}}
	>
		<div>
			<label for="file">File CSV</label>
			<input id="file" type="file" name="file" accept=".csv,text/csv,text/plain" />
		</div>
		<div>
			<label for="text">atau tempel daftar di sini</label>
			<textarea id="text" name="text" rows="9" placeholder={example}></textarea>
		</div>
		<button class="btn" disabled={loading}>{loading ? 'Memproses…' : 'Buat akun'}</button>
	</form>

	<div class="panel help small">
		<h2>Format</h2>
		<ul>
			<li>Satu baris per peserta: <code>nama, email, kata_sandi</code>. Pemisah koma atau titik koma.</li>
			<li>Kolom <b>kata_sandi boleh dikosongkan</b>. Aplikasi akan membuat kata sandi sementara.</li>
			<li>Baris judul (nama, email, …) boleh ada atau tidak.</li>
			<li>Email yang sudah terdaftar atau tidak valid akan dilewati, baris lainnya tetap diproses.</li>
			<li>Maksimal 500 akun sekali proses.</li>
		</ul>
		<p>Contoh:</p>
		<pre>{example}</pre>
	</div>
</div>

<style>
	.split { display: grid; grid-template-columns: 1.2fr 1fr; gap: 18px; align-items: start; }
	textarea { font-family: ui-monospace, Menlo, monospace; font-size: 0.88rem; }
	.help h2 { font-size: 1rem; }
	.help ul { padding-left: 18px; display: grid; gap: 6px; margin: 0 0 12px; }
	.help p { margin: 0 0 6px; }
	pre { margin: 0; padding: 12px; border-radius: 8px; background: var(--surface-2); font-size: 0.82rem; overflow-x: auto; }
	code { background: var(--surface-2); padding: 1px 6px; border-radius: 4px; }
	.result { margin-bottom: 18px; }
	.warnnote { color: var(--warning); font-weight: 600; margin: 0 0 10px; }
	th { background: var(--surface-2); }
	th, td { padding: 9px 12px; }
	.skip-title { font-size: 0.95rem; margin: 16px 0 6px; }
	.skipped { margin: 0; padding-left: 18px; display: grid; gap: 4px; }
	@media (max-width: 860px) { .split { grid-template-columns: 1fr; } }
</style>
