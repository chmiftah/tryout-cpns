<script lang="ts">
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
	const p = $derived(data.pkg);
	// Nilai form disimpan sebagai state agar tidak ter-reset saat jenis paket diganti.
	// svelte-ignore state_referenced_locally
	let mode = $state<'acak' | 'tetap'>(data.pkg?.mode ?? 'acak');
	// svelte-ignore state_referenced_locally
	let category = $state<'tryout' | 'latihan'>(data.pkg?.category ?? 'tryout');
	// svelte-ignore state_referenced_locally
	const init = data.pkg;
	let name = $state(init?.name ?? '');
	let description = $state(init?.description ?? '');
	let duration = $state(init?.duration_min ?? 100);
	// Untuk paket soal tetap, n_* berisi jumlah soal pilihan (bukan komposisi acak),
	// jadi bila admin beralih ke "acak" gunakan komposisi format SKD sebagai awal.
	const useStored = init && init.mode === 'acak';
	let nTwk = $state(useStored ? init.n_twk : 30);
	let nTiu = $state(useStored ? init.n_tiu : 35);
	let nTkp = $state(useStored ? init.n_tkp : 45);
	const fixedCount = $derived(init && init.mode === 'tetap' ? init.n_twk + init.n_tiu + init.n_tkp : 0);
</script>

<svelte:head><title>{p ? 'Edit paket' : 'Tambah paket'} · Admin</title></svelte:head>

<a href="/admin/paket" class="small">Kembali ke paket tryout</a>
<header class="page-hero">
	<div>
		<h1>{p ? p.name : 'Tambah paket'}</h1>
		<p>Atur nama, durasi, dan cara soal dipilih untuk paket ini.</p>
	</div>
	{#if p?.mode === 'tetap'}<a class="btn" href="/admin/paket/{p.id}/soal">Kelola soal paket</a>{/if}
</header>
{#if form?.error}<div class="alert error">{form.error}</div>{/if}

<form method="POST" action="?/save" class="panel stack">
	<div><label for="name">Nama paket</label><input id="name" name="name" required bind:value={name} placeholder="mis. Tryout Akbar 1" /></div>
	<div><label for="description">Deskripsi</label><textarea id="description" name="description" rows="2" bind:value={description}></textarea></div>

	<fieldset class="modes">
		<legend>Kategori</legend>
		<label class="mode" class:on={category === 'tryout'}>
			<input type="radio" name="category" value="tryout" bind:group={category} />
			<span>
				<strong>Tryout</strong>
				<small>Simulasi ujian, biasanya format lengkap (110 soal, 100 menit). Tampil dengan label "Tryout" di katalog.</small>
			</span>
		</label>
		<label class="mode" class:on={category === 'latihan'}>
			<input type="radio" name="category" value="latihan" bind:group={category} />
			<span>
				<strong>Latihan singkat</strong>
				<small>Latihan cepat dengan soal lebih sedikit, misalnya 30 soal dalam 30 menit.</small>
			</span>
		</label>
	</fieldset>

	<fieldset class="modes">
		<legend>Cara memilih soal</legend>
		<label class="mode" class:on={mode === 'acak'}>
			<input type="radio" name="mode" value="acak" bind:group={mode} />
			<span>
				<strong>Acak dari bank soal</strong>
				<small>Soal diambil acak setiap kali peserta mulai, sesuai jumlah per bagian. Cocok untuk latihan berulang.</small>
			</span>
		</label>
		<label class="mode" class:on={mode === 'tetap'}>
			<input type="radio" name="mode" value="tetap" bind:group={mode} />
			<span>
				<strong>Soal tetap</strong>
				<small>Kamu memilih soalnya sendiri; semua peserta mendapat soal yang sama. Cocok untuk try out serentak atau paket khusus.</small>
			</span>
		</label>
	</fieldset>

	<div class="grid grid-4">
		{#if mode === 'acak'}
			<div><label for="n_twk">Jumlah TWK</label><input id="n_twk" name="n_twk" type="number" min="0" bind:value={nTwk} /></div>
			<div><label for="n_tiu">Jumlah TIU</label><input id="n_tiu" name="n_tiu" type="number" min="0" bind:value={nTiu} /></div>
			<div><label for="n_tkp">Jumlah TKP</label><input id="n_tkp" name="n_tkp" type="number" min="0" bind:value={nTkp} /></div>
		{/if}
		<div><label for="duration_min">Durasi (menit)</label><input id="duration_min" name="duration_min" type="number" min="1" bind:value={duration} /></div>
	</div>
	{#if mode === 'tetap' && fixedCount === 0}
		<div class="alert warn">
			<strong>Paket ini belum tampil untuk peserta</strong> sampai kamu memilih soalnya.
			{#if p?.mode === 'acak'}Paket yang sedang dipakai peserta akan hilang dari katalog setelah disimpan, sampai soalnya diisi.{/if}
		</div>
	{/if}
	{#if mode === 'tetap'}
		<p class="small muted">
			Jumlah soal per bagian mengikuti soal yang kamu pilih.
			{#if p?.mode === 'tetap'}Saat ini: {p.n_twk} TWK, {p.n_tiu} TIU, {p.n_tkp} TKP.{:else}Setelah disimpan, kamu langsung diarahkan untuk memilih soal.{/if}
		</p>
	{:else}
		<p class="small muted">Format resmi SKD: 30 TWK, 35 TIU, 45 TKP, 100 menit. Batas lulus disesuaikan dengan jumlah soal.</p>
	{/if}

	<label class="check"><input type="checkbox" name="premium" checked={!!p?.premium} /> Premium (hanya untuk peserta yang berlangganan)</label>
	<label class="check"><input type="checkbox" name="active" checked={p ? !!p.active : true} /> Aktif (tampil untuk peserta)</label>
	<div class="row"><button class="btn">Simpan</button><a class="btn ghost" href="/admin/paket">Batal</a></div>
</form>

<style>
	.modes { border: 0; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
	.modes legend { font-weight: 600; font-size: 0.9rem; margin-bottom: 6px; }
	.mode { display: flex; gap: 10px; align-items: flex-start; padding: 14px; border: 1px solid var(--border); border-radius: 10px; cursor: pointer; font-weight: 400; margin: 0; }
	.mode.on { border-color: var(--primary); background: var(--primary-soft); }
	.mode input { width: auto; margin-top: 3px; }
	.mode span { display: flex; flex-direction: column; gap: 2px; }
	.mode small { color: var(--muted); font-size: 0.85rem; }
	.alert.warn { background: var(--warning-soft); color: var(--text); }
	.check { display: flex; gap: 8px; align-items: center; font-weight: 500; }
	.check input { width: auto; }
	@media (max-width: 700px) { .modes { grid-template-columns: 1fr; } }
</style>
