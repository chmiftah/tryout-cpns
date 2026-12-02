<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	const d = $derived(data.deck);
	let editing = $state<number | null>(null);
	let confirmDelete = $state(false);
	let filter = $state('');
	const shown = $derived(
		filter.trim()
			? data.cards.filter((c) => (c.front + ' ' + c.back).toLowerCase().includes(filter.trim().toLowerCase()))
			: data.cards
	);
	const keep = () => async ({ update }: { update: (o?: { reset?: boolean }) => Promise<void> }) => {
		await update({ reset: false });
		editing = null;
	};
</script>

<svelte:head><title>{d ? d.title : 'Dek baru'} · Flashcard · Admin</title></svelte:head>

<a href="/admin/flashcard" class="small">Kembali ke daftar dek</a>
<header class="page-hero">
	<div>
		<h1>{d ? d.title : 'Dek baru'}</h1>
		<p>{d ? `${data.cards.length} kartu` : 'Isi data dek, lalu tambahkan kartunya.'}</p>
	</div>
	{#if d}<a class="btn secondary" href="/flashcard/{d.id}">Coba sebagai peserta</a>{/if}
</header>

{#if form?.error}<div class="alert error">{form.error}</div>{/if}
{#if form?.done}<div class="alert success">{form.done}</div>{/if}
{#if page.url.searchParams.get('baru') && !form}<div class="alert success">Dek dibuat. Sekarang tambahkan kartunya di bawah.</div>{/if}

<form class="panel pad deck-form" method="POST" action="?/saveDeck" use:enhance={keep}>
	<div class="grid2">
		<label>Nama dek <input name="title" required maxlength="120" value={d?.title ?? ''} placeholder="mis. Pasal-pasal Penting UUD 1945" /></label>
		<label>Bagian
			<select name="category" value={d?.category ?? 'TWK'}>
				<option value="TWK">TWK · Wawasan Kebangsaan</option>
				<option value="TIU">TIU · Kemampuan Umum</option>
				<option value="TKP">TKP · Sikap Kerja</option>
			</select>
		</label>
	</div>
	<label>Keterangan singkat <input name="description" maxlength="300" value={d?.description ?? ''} placeholder="mis. Isi pasal yang paling sering keluar di soal TWK" /></label>
	<label>Hubungkan dengan materi
		<select name="topic" value={d?.topic ?? ''}>
			<option value="">Tidak dihubungkan</option>
			{#each data.topics as t (t.topic)}<option value={t.topic}>{t.category} · {t.title}</option>{/each}
		</select>
	</label>
	<div class="checks">
		<label class="check"><input type="checkbox" name="premium" checked={!!d?.premium} /> Khusus Premium</label>
		<label class="check"><input type="checkbox" name="active" checked={d ? !!d.active : true} /> Tampilkan ke peserta</label>
	</div>
	<button class="btn">{d ? 'Simpan dek' : 'Buat dek'}</button>
</form>

{#if d}
	<form class="panel pad" method="POST" action="?/addCards" use:enhance={keep}>
		<h2>Tambah kartu</h2>
		<p class="small muted">
			Satu baris = satu kartu. Pisahkan sisi depan dan belakang dengan tanda <code>|</code>, atau tempel langsung dua kolom dari Excel/Google Sheets.
		</p>
		<textarea name="lines" rows="6" placeholder={'Pasal 1 ayat 3 | Negara Indonesia adalah negara hukum.\nSinonim: eskalasi | Peningkatan'}>{form?.lines ?? ''}</textarea>
		<button class="btn">Tambahkan</button>
	</form>

	<section class="panel cards">
		<div class="panel-head">
			<h2>Kartu ({data.cards.length})</h2>
			<input class="find" type="search" bind:value={filter} placeholder="Cari kartu…" />
		</div>
		{#if shown.length}
			<ol>
				{#each shown as c, i (c.id)}
					<li>
						{#if editing === c.id}
							<form class="edit" method="POST" action="?/updateCard" use:enhance={keep}>
								<input type="hidden" name="id" value={c.id} />
								<label>Depan <textarea name="front" rows="2" required>{c.front}</textarea></label>
								<label>Belakang <textarea name="back" rows="3" required>{c.back}</textarea></label>
								<div class="row">
									<button class="btn sm">Simpan</button>
									<button class="btn sm ghost" type="button" onclick={() => (editing = null)}>Batal</button>
								</div>
							</form>
						{:else}
							<span class="no">{filter ? '' : i + 1}</span>
							<div class="faces">
								<strong>{c.front}</strong>
								<span>{c.back}</span>
							</div>
							<div class="acts">
								<button class="btn sm ghost" type="button" onclick={() => (editing = c.id)}>Edit</button>
								<form method="POST" action="?/deleteCard" use:enhance={keep}>
									<input type="hidden" name="id" value={c.id} />
									<button class="btn sm ghost danger-text">Hapus</button>
								</form>
							</div>
						{/if}
					</li>
				{/each}
			</ol>
		{:else}
			<p class="muted pad">{filter ? 'Tidak ada kartu yang cocok.' : 'Belum ada kartu. Tambahkan di atas.'}</p>
		{/if}
	</section>

	<div class="danger-zone">
		{#if confirmDelete}
			<form method="POST" action="?/deleteDeck">
				<span>Hapus dek ini beserta {data.cards.length} kartu dan progres hafalan semua peserta? Tidak bisa dibatalkan.</span>
				<button class="btn sm danger">Ya, hapus dek</button>
				<button class="btn sm ghost" type="button" onclick={() => (confirmDelete = false)}>Batal</button>
			</form>
		{:else}
			<button class="linkbtn" onclick={() => (confirmDelete = true)}>Hapus dek</button>
		{/if}
	</div>
{/if}

<style>
	.alert { margin-bottom: 14px; }
	.pad { padding: 18px; margin-bottom: 16px; }
	.pad h2 { margin: 0 0 6px; font-size: 1.1rem; }
	.pad p { margin: 0 0 10px; }
	.deck-form label, .pad > label { display: block; margin-bottom: 12px; font-size: 0.88rem; }
	.grid2 { display: grid; grid-template-columns: 2fr 1fr; gap: 12px; }
	.checks { display: flex; gap: 18px; flex-wrap: wrap; margin-bottom: 14px; }
	.check { display: flex !important; align-items: center; gap: 8px; margin: 0 !important; font-weight: 500; }
	.check input { width: auto; }
	textarea { width: 100%; font: inherit; }
	.pad textarea { margin-bottom: 10px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.88rem; }
	code { background: var(--surface-2); padding: 1px 5px; border-radius: 4px; }

	.cards .panel-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
	.find { max-width: 240px; padding: 6px 10px; }
	.cards ol { list-style: none; margin: 0; padding: 0; }
	.cards li { display: flex; gap: 14px; align-items: flex-start; padding: 12px 18px; border-top: 1px solid var(--border); }
	.no { flex: none; width: 26px; color: var(--muted); font-size: 0.85rem; font-variant-numeric: tabular-nums; padding-top: 2px; }
	.faces { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
	.faces span { color: var(--muted); font-size: 0.92rem; white-space: pre-line; }
	.acts { display: flex; gap: 4px; flex: none; }
	.edit { flex: 1; display: grid; gap: 8px; }
	.edit label { margin: 0; font-size: 0.85rem; }
	.danger-text { color: var(--danger); }
	.danger-zone { margin-top: 18px; }
	.danger-zone form { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
	.linkbtn { background: none; border: 0; padding: 0; color: var(--danger); text-decoration: underline; cursor: pointer; font: inherit; font-size: 0.9rem; }

	@media (max-width: 700px) {
		.grid2 { grid-template-columns: 1fr; }
		.cards li { flex-wrap: wrap; }
		.acts { width: 100%; justify-content: flex-end; }
	}
</style>
