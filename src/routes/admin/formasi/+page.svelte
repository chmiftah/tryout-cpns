<script lang="ts">
	import { enhance } from '$app/forms';
	import { fmtDate, fmtDay } from '#lib/format.ts';
	import { SSCASN_FORMASI_URL } from '#lib/formasi-populer.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let busy = $state(false);
	const nf = (n: number) => n.toLocaleString('id-ID');
</script>

<svelte:head><title>Formasi · Admin</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>Data Formasi</h1>
		<p>Impor rincian formasi dari pengumuman resmi instansi atau ekspor SSCASN dalam bentuk CSV. Peserta bisa mencarinya di menu <a href="/formasi">Formasi</a>.</p>
	</div>
</header>

{#if form?.imported}
	<div class="alert success">{nf(form.imported)} formasi berhasil diimpor{form.dihapus ? `, ${nf(form.dihapus)} data lama diganti` : ''}. <a href="/formasi">Lihat halaman peserta</a></div>
{/if}
{#if form?.done}<div class="alert success">{form.done}</div>{/if}
{#if form?.error}
	<div class="alert error">
		{form.error}
		{#if form.errors?.length}<ul>{#each form.errors as e (e)}<li>{e}</li>{/each}</ul>{/if}
	</div>
{/if}

<section class="tiles">
	<div class="tile"><span>Total formasi</span><strong>{nf(data.total)}</strong></div>
	<div class="tile"><span>Total kebutuhan</span><strong>{nf(data.kebutuhan)}</strong></div>
	<div class="tile"><span>Kelompok seleksi</span><strong>{data.batches.length}</strong></div>
</section>

<section class="forms">
	<form
		class="panel pad"
		method="POST"
		action="?/impor"
		enctype="multipart/form-data"
		use:enhance={() => {
			busy = true;
			return async ({ update }) => {
				await update();
				busy = false;
			};
		}}
	>
		<h2>Impor CSV</h2>
		<label>File CSV <input type="file" name="file" accept=".csv,text/csv" /></label>
		<label>…atau tempel isi CSV <textarea name="text" rows="5" placeholder="tahun;seleksi;instansi;jabatan;…"></textarea></label>
		<div class="two">
			<label>Tanggal data <input type="date" name="tanggal" /></label>
			<label class="check"><input type="checkbox" name="ganti" checked /> Ganti data lama dengan tahun & seleksi yang sama</label>
		</div>
		<button class="btn" disabled={busy}>{busy ? 'Mengimpor…' : 'Impor'}</button>
	</form>

	<div class="panel pad small">
		<h2>Format</h2>
		<p>Baris pertama berisi nama kolom. Pemisah titik koma atau koma. Kolom wajib: <code>tahun</code>, <code>instansi</code>, <code>jabatan</code>.</p>
		<p class="cols">
			<code>seleksi</code> <code>lokasi</code> <code>jenis</code> <code>pendidikan</code> <code>kebutuhan</code> <code>gaji_min</code> <code>gaji_max</code> <code>usia_min</code> <code>usia_max</code> <code>syarat</code> <code>tautan</code> <code>sumber</code>
		</p>
		<ul>
			<li>Angka boleh ditulis seperti "Rp 6.360.320"; selain angka akan diabaikan.</li>
			<li>Jika ada satu baris salah, seluruh impor dibatalkan.</li>
			<li>Ambil data dari pengumuman resmi instansi, lalu cantumkan sumbernya di kolom <code>sumber</code>.</li>
		</ul>
		<div class="row">
			<a class="btn sm secondary" href="/admin/formasi/template.csv">Unduh template CSV</a>
			<a class="btn sm ghost" href={SSCASN_FORMASI_URL} target="_blank" rel="noopener">Buka SSCASN ↗</a>
		</div>
	</div>
</section>

<div class="panel table-wrap tbl">
	<table>
		<thead><tr><th>Seleksi</th><th>Formasi</th><th>Kebutuhan</th><th>Tanggal data</th><th>Diimpor</th><th></th></tr></thead>
		<tbody>
			{#each data.batches as b (`${b.tahun}|${b.seleksi}`)}
				<tr>
					<td><strong>{b.seleksi || 'Tanpa nama seleksi'}</strong> <span class="pill">{b.tahun}</span></td>
					<td>{nf(b.n)}</td>
					<td>{nf(b.kebutuhan)}</td>
					<td class="small muted">{b.tanggal ? fmtDay(b.tanggal) : '—'}</td>
					<td class="small muted">{fmtDate(b.diimpor)}</td>
					<td class="acts">
						<form method="POST" action="?/hapus" use:enhance={({ cancel }) => { if (!confirm(`Hapus ${b.n} formasi ${b.seleksi || ''} ${b.tahun}? Tindakan ini tidak bisa dibatalkan.`)) cancel(); }}>
							<input type="hidden" name="tahun" value={b.tahun} />
							<input type="hidden" name="seleksi" value={b.seleksi} />
							<button class="btn sm ghost danger-text">Hapus</button>
						</form>
					</td>
				</tr>
			{:else}
				<tr><td colspan="6" class="empty muted">Belum ada data formasi. Unduh template, isi, lalu impor.</td></tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.alert { margin-bottom: 14px; }
	.alert ul { margin: 6px 0 0; padding-left: 18px; }
	.tiles { margin-bottom: 16px; }
	.forms { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 16px; margin-bottom: 20px; align-items: start; }
	.pad { padding: 18px; }
	.pad h2 { margin: 0 0 10px; font-size: 1.1rem; }
	.pad label { display: block; margin-bottom: 10px; font-size: 0.88rem; }
	.pad p { margin: 0 0 10px; }
	.pad ul { margin: 0 0 14px; padding-left: 18px; }
	.two { display: grid; grid-template-columns: 170px 1fr; gap: 12px; align-items: end; }
	.check { display: flex !important; align-items: center; gap: 8px; font-weight: 500; padding-bottom: 10px; }
	.check input { width: auto; }
	.cols { display: flex; flex-wrap: wrap; gap: 4px; }
	code { background: var(--surface-2); padding: 1px 6px; border-radius: 4px; font-size: 0.82rem; }
	.acts { text-align: right; }
	.danger-text { color: var(--danger); }
	.empty { text-align: center; padding: 28px; }
	@media (max-width: 900px) {
		.forms { grid-template-columns: 1fr; }
		.two { grid-template-columns: 1fr; }
	}
</style>
