<script lang="ts">
	import { enhance } from '$app/forms';
	import { toWibInput, fromWibInput } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	// svelte-ignore state_referenced_locally
	const init = data.ev;

	/** Usulan jadwal awal: Sabtu berikutnya pukul 19.00 WIB, ditutup 21.00, diumumkan 21.30. */
	function nextSaturday() {
		const wibNow = new Date(Date.now() + 7 * 3600_000);
		const add = ((6 - wibNow.getUTCDay() + 7) % 7) || 7;
		const d = new Date(Date.UTC(wibNow.getUTCFullYear(), wibNow.getUTCMonth(), wibNow.getUTCDate() + add, 19 - 7, 0));
		return d.getTime();
	}
	const s0 = init?.starts_at ?? nextSaturday();
	let title = $state(init?.title ?? '');
	let description = $state(init?.description ?? '');
	// svelte-ignore state_referenced_locally
	let packageId = $state(init?.package_id ?? data.packages.find((p) => p.mode === 'tetap')?.id ?? data.packages[0]?.id);
	let startsAt = $state(toWibInput(s0));
	let endsAt = $state(toWibInput(init?.ends_at ?? s0 + 2 * 3600_000));
	let resultsAt = $state(toWibInput(init?.results_at ?? s0 + 2.5 * 3600_000));
	let premium = $state(init ? !!init.premium : false);

	const pkg = $derived(data.packages.find((p) => p.id === Number(packageId)));
	const windowMin = $derived(Math.round((fromWibInput(endsAt) - fromWibInput(startsAt)) / 60_000));
	let confirmDelete = $state(false);
</script>

<svelte:head><title>{init ? 'Edit tryout akbar' : 'Tryout akbar baru'} · Admin</title></svelte:head>

<a href="/admin/akbar" class="small">Kembali ke tryout akbar</a>
<header class="page-hero">
	<div>
		<h1>{init ? init.title : 'Tryout akbar baru'}</h1>
		<p>Semua waktu dalam <b>WIB</b>. Peserta bisa mulai kapan saja di antara waktu buka dan tutup; semua jawaban dikumpulkan paling lambat saat waktu tutup.</p>
	</div>
	{#if init}<a class="btn secondary" href="/akbar/{init.id}">Lihat halaman peserta</a>{/if}
</header>

{#if form?.error}<div class="alert error">{form.error}</div>{/if}

<form method="POST" action="?/save" class="panel stack">
	<div><label for="title">Nama</label><input id="title" name="title" required bind:value={title} placeholder="mis. Tryout Akbar Nasional #1" /></div>
	<div><label for="desc">Keterangan <span class="muted small">(opsional)</span></label><textarea id="desc" name="description" rows="2" bind:value={description} placeholder="mis. Soal baru sesuai kisi-kisi 2026"></textarea></div>

	<div>
		<label for="pkg">Paket soal</label>
		<select id="pkg" name="package_id" bind:value={packageId} disabled={!!data.started}>
			{#each data.packages as p (p.id)}
				<option value={p.id}>{p.name} · {p.total} soal · {p.duration_min} menit{p.mode === 'tetap' ? ' · soal tetap' : ' · acak'}</option>
			{/each}
		</select>
		{#if data.started}<input type="hidden" name="package_id" value={packageId} /><p class="small muted">Tidak bisa diganti: {data.started} peserta sudah mulai.</p>{/if}
		{#if pkg && pkg.mode !== 'tetap'}
			<p class="hint warn">Paket ini mengambil soal <b>acak</b>, jadi tiap peserta mendapat soal berbeda. Untuk peringkat yang adil, sebaiknya pakai paket <b>soal tetap</b>.</p>
		{/if}
	</div>

	<div class="times">
		<div><label for="s">Pengerjaan dibuka</label><input id="s" type="datetime-local" name="starts_at" required bind:value={startsAt} /></div>
		<div><label for="e">Pengerjaan ditutup</label><input id="e" type="datetime-local" name="ends_at" required bind:value={endsAt} /></div>
		<div><label for="r">Pengumuman nilai</label><input id="r" type="datetime-local" name="results_at" required bind:value={resultsAt} /></div>
	</div>
	{#if pkg && windowMin > 0 && windowMin < pkg.duration_min + 15}
		<p class="hint warn">Jendela pengerjaan hanya {windowMin} menit, sedangkan ujiannya {pkg.duration_min} menit. Peserta yang terlambat mulai akan mendapat waktu lebih sedikit. Sebaiknya beri kelonggaran minimal 15–30 menit.</p>
	{/if}

	<label class="check"><input type="checkbox" name="premium" bind:checked={premium} /> Khusus peserta Premium</label>
	<label class="check"><input type="checkbox" name="active" checked={init ? !!init.active : true} /> Tampilkan ke peserta</label>
	<div class="row"><button class="btn">Simpan</button><a class="btn ghost" href="/admin/akbar">Batal</a></div>
</form>

{#if init && !data.started}
	<div class="danger-zone">
		{#if confirmDelete}
			<form method="POST" action="?/delete" use:enhance>
				<span>Hapus tryout akbar ini? Pendaftar akan ikut terhapus.</span>
				<button class="btn danger sm">Ya, hapus</button>
				<button class="btn ghost sm" type="button" onclick={() => (confirmDelete = false)}>Batal</button>
			</form>
		{:else}
			<button class="linkbtn" onclick={() => (confirmDelete = true)}>Hapus tryout akbar</button>
		{/if}
	</div>
{/if}

<style>
	.times { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
	.hint { margin: 8px 0 0; font-size: 0.88rem; padding: 10px 12px; border-radius: 8px; }
	.hint.warn { background: var(--warning-soft); color: var(--text); }
	.check { display: flex; gap: 8px; align-items: center; font-weight: 500; }
	.check input { width: auto; }
	.danger-zone { margin-top: 16px; }
	.danger-zone form { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
	.linkbtn { background: none; border: 0; padding: 0; color: var(--danger); text-decoration: underline; cursor: pointer; font: inherit; font-size: 0.9rem; }
	@media (max-width: 760px) { .times { grid-template-columns: 1fr; } }
</style>
