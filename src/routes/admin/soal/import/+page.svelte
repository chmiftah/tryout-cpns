<script lang="ts">
	import type { PageProps } from './$types';
	let { form }: PageProps = $props();
	const template = `kategori,topik,soal,opsi_a,opsi_b,opsi_c,opsi_d,opsi_e,kunci,pembahasan
TWK,pancasila,"Sila keempat Pancasila menekankan ...",Ketuhanan,Kemanusiaan,Persatuan,Musyawarah,Keadilan,D,"Sila keempat tentang kerakyatan dan musyawarah."
TKP,pelayanan,"Warga datang tanpa berkas lengkap. Sikap Anda ...",Menolak,Menyuruh pulang,Menerima saja,Menjelaskan persyaratan,Memanggil rekan,1|2|3|5|4,"Beri solusi yang jelas."`;
	const href = `data:text/csv;charset=utf-8,${encodeURIComponent(template)}`;
</script>

<svelte:head><title>Import soal · Admin</title></svelte:head>

<a href="/admin/soal" class="small">← Bank soal</a>
<h1>Import soal dari CSV</h1>

{#if form?.imported}<div class="alert success">{form.imported} soal berhasil diimport. <a href="/admin/soal">Lihat bank soal</a></div>{/if}
{#if form?.error}
	<div class="alert error">
		{form.error}
		{#if form.errors}<ul>{#each form.errors as e (e)}<li>{e}</li>{/each}</ul>{/if}
	</div>
{/if}

<div class="grid grid-2">
	<form class="card stack" method="POST" enctype="multipart/form-data">
		<div>
			<label for="file">File CSV</label>
			<input id="file" type="file" name="file" accept=".csv,text/csv" />
		</div>
		<div>
			<label for="text">…atau tempel isi CSV</label>
			<textarea id="text" name="text" rows="10" placeholder={template}></textarea>
		</div>
		<button class="btn">Import</button>
	</form>
	<div class="card small">
		<h3>Format</h3>
		<p>Baris pertama berisi header: <code>kategori, topik, soal, opsi_a … opsi_e, kunci, pembahasan</code>. Pemisah koma atau titik koma.</p>
		<ul>
			<li><strong>TWK/TIU:</strong> kolom <code>kunci</code> berisi huruf jawaban benar (A–E).</li>
			<li><strong>TKP:</strong> kolom <code>kunci</code> berisi 5 skor opsi A–E dipisah <code>|</code>, mis. <code>1|2|3|5|4</code>.</li>
			<li>Teks yang mengandung koma diapit tanda kutip ganda.</li>
			<li>Jika ada satu baris salah, seluruh import dibatalkan.</li>
		</ul>
		<a class="btn sm secondary" {href} download="template-soal.csv">Unduh template CSV</a>
	</div>
</div>

<style>
	code { background: var(--surface-2); padding: 1px 5px; border-radius: 4px; }
	ul { padding-left: 18px; }
</style>
