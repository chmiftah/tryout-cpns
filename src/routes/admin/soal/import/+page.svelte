<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();

	const template = `kategori,topik,soal,opsi_a,opsi_b,opsi_c,opsi_d,opsi_e,kunci,pembahasan
TWK,pancasila,"Sila keempat Pancasila menekankan ...",Ketuhanan,Kemanusiaan,Persatuan,Musyawarah,Keadilan,D,"Sila keempat tentang kerakyatan dan musyawarah."
TKP,pelayanan,"Warga datang tanpa berkas lengkap. Sikap Anda ...",Menolak,Menyuruh pulang,Menerima saja,Menjelaskan persyaratan,Memanggil rekan,1|2|3|5|4,"Beri solusi yang jelas."`;
	const href = `data:text/csv;charset=utf-8,${encodeURIComponent(template)}`;

	let busy = $state<'' | 'pratinjau' | 'impor'>('');
	let showSkipped = $state(false);
	const items = $derived(form && 'items' in form ? (form.items ?? []) : []);
	const ready = $derived(items.filter((i) => i.status === 'siap'));
	const skipped = $derived(items.filter((i) => i.status === 'dilewati'));
	const isPreview = $derived(!!form && !('imported' in form) && !form.error);
</script>

<svelte:head><title>Import soal · Admin</title></svelte:head>

<a href="/admin/soal" class="small">← Bank soal</a>
<h1>Import soal</h1>

{#if form && 'imported' in form && form.imported !== undefined}
	<div class="alert success">
		{form.imported} soal berhasil diimpor. <a href="/admin/soal">Lihat bank soal</a>
		{#if 'failed' in form && form.failed?.length}
			<ul>{#each form.failed as f (f.no)}<li>No. {f.no}: {f.reason}</li>{/each}</ul>
		{/if}
	</div>
{/if}
{#if form?.error}
	<div class="alert error">
		{form.error}
		{#if 'errors' in form && Array.isArray(form.errors)}<ul>{#each form.errors as string[] as e (e)}<li>{e}</li>{/each}</ul>{/if}
	</div>
{/if}

<form
	class="card stack"
	method="POST"
	enctype="multipart/form-data"
	use:enhance={({ submitter }) => {
		busy = (submitter?.getAttribute('value') as 'pratinjau' | 'impor') ?? 'pratinjau';
		return async ({ update }) => {
			await update({ reset: false });
			busy = '';
		};
	}}
>
	<div class="grid grid-2">
		<div>
			<label for="file">File soal (.xlsx atau .csv)</label>
			<input id="file" type="file" name="file" accept=".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />
			<p class="small muted hint">Bisa file template aplikasi ini, atau file ekspor platform kuis (kolom "Pertanyaan (HTML)", "Jawaban 1–5", "Skor", "Status").</p>
		</div>
		<div>
			<label for="text">…atau tempel isi CSV</label>
			<textarea id="text" name="text" rows="3" placeholder="kategori,topik,soal,opsi_a,…"></textarea>
		</div>
	</div>

	<fieldset class="grid grid-3">
		<legend class="small muted">Untuk file ekspor platform (file tanpa kolom kategori)</legend>
		<div>
			<label for="category">Kategori</label>
			<select id="category" name="category">
				<option value="TIU">TIU — Intelegensia Umum</option>
				<option value="TWK">TWK — Wawasan Kebangsaan</option>
				<option value="TKP">TKP — Karakteristik Pribadi</option>
			</select>
		</div>
		<div>
			<label for="topic">Topik (opsional)</label>
			<input id="topic" name="topic" list="topics" placeholder="mis. figural, logika" />
			<datalist id="topics">{#each data.topics as t (t)}<option value={t}></option>{/each}</datalist>
		</div>
		<label class="check"><input type="checkbox" name="download" /> Unduh gambar dari tautan<span class="small muted">Gambar yang berupa link ke situs lain diunduh dan disimpan di sini.</span></label>
	</fieldset>

	<div class="row">
		<button class="btn" name="mode" value="pratinjau" disabled={!!busy}>{busy === 'pratinjau' ? 'Memeriksa…' : 'Periksa file'}</button>
		{#if isPreview && ((form && 'ready' in form && form.ready) || ready.length)}
			<button class="btn secondary" name="mode" value="impor" disabled={!!busy}>
				{busy === 'impor' ? 'Mengimpor… (bisa agak lama bila ada gambar)' : `Impor ${form && 'ready' in form && form.ready ? form.ready : ready.length} soal`}
			</button>
		{/if}
	</div>
</form>

{#if form && 'ready' in form && form.ready && isPreview}
	<div class="alert info">{form.ready} soal siap diimpor. Tekan <b>Impor</b> untuk menyimpan.</div>
{/if}

{#if items.length}
	<section class="panel result">
		<div class="panel-head">
			<h2>Hasil pemeriksaan</h2>
			<span class="small muted"><b>{ready.length}</b> siap · <b>{skipped.length}</b> dilewati</span>
		</div>
		<div class="table-wrap">
			<table>
				<thead><tr><th>No</th><th>Soal</th><th>Gambar</th><th>Status</th></tr></thead>
				<tbody>
					{#each items.filter((i) => showSkipped || i.status === 'siap' || skipped.length <= 12) as it (it.no)}
						<tr class:skip={it.status === 'dilewati'}>
							<td>{it.no}</td>
							<td>
								{it.preview}
								{#each it.problems as p (p)}<div class="small bad">{p}</div>{/each}
								{#each it.warnings as w (w)}<div class="small warn">{w}</div>{/each}
							</td>
							<td>{it.images || '—'}</td>
							<td><span class="pill" class:ok={it.status === 'siap'} class:bad={it.status === 'dilewati'}>{it.status === 'siap' ? 'Siap' : 'Dilewati'}</span></td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		{#if skipped.length > 12}
			<button class="btn sm ghost" type="button" onclick={() => (showSkipped = !showSkipped)}>{showSkipped ? 'Sembunyikan yang dilewati' : `Tampilkan ${skipped.length} soal yang dilewati`}</button>
		{/if}
	</section>
{/if}

<details class="card small fmt">
	<summary>Format template aplikasi</summary>
	<p>Baris pertama berisi header: <code>kategori, topik, soal, opsi_a … opsi_e, kunci, pembahasan</code>. Pemisah koma atau titik koma.</p>
	<ul>
		<li><strong>TWK/TIU:</strong> kolom <code>kunci</code> berisi huruf jawaban benar (A–E).</li>
		<li><strong>TKP:</strong> kolom <code>kunci</code> berisi 5 skor opsi A–E dipisah <code>|</code>, mis. <code>1|2|3|5|4</code>.</li>
		<li>Teks yang mengandung koma diapit tanda kutip ganda. Jika ada satu baris salah, seluruh impor dibatalkan.</li>
		<li>Untuk soal bergambar, unggah gambarnya lewat form <b>Tambah soal</b>, atau gunakan file ekspor platform yang sudah berisi gambar.</li>
	</ul>
	<a class="btn sm secondary" {href} download="template-soal.csv">Unduh template CSV</a>
</details>

<style>
	code { background: var(--surface-2); padding: 1px 5px; border-radius: 4px; }
	ul { padding-left: 18px; margin: 6px 0 0; }
	.hint { margin: 6px 0 0; }
	fieldset { border: 1px dashed var(--border); border-radius: 10px; padding: 12px 14px; margin: 0; align-items: end; }
	legend { padding: 0 6px; }
	.check { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; font-weight: 600; margin: 0 0 6px; }
	.check input { width: auto; }
	.check .small { flex-basis: 100%; font-weight: 400; }
	.alert { margin: 14px 0; }
	.result { margin-top: 16px; }
	.skip td { color: var(--muted); }
	.bad { color: var(--danger); }
	.warn { color: var(--warning); }
	.pill.ok { background: var(--success-soft); color: var(--success); }
	.pill.bad { background: var(--danger-soft); color: var(--danger); }
	.fmt { margin-top: 16px; }
	.fmt summary { cursor: pointer; font-weight: 600; }
</style>
