<script lang="ts">
	import { plainPreview } from '#lib/rich.ts';
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();

	const link = (hal: number) => {
		const p = new URLSearchParams();
		if (data.filters.cat) p.set('kategori', data.filters.cat);
		if (data.filters.topic) p.set('topik', data.filters.topic);
		if (data.filters.q) p.set('q', data.filters.q);
		p.set('hal', String(hal));
		return `?${p}`;
	};
</script>

<svelte:head><title>Bank soal · Admin</title></svelte:head>

<div class="row between page-head">
	<h1>Bank soal <span class="muted small">({data.total})</span></h1>
	<div class="row">
		<a class="btn secondary" href="/admin/soal/import">Import Excel/CSV</a>
		<a class="btn secondary" href="/admin/soal/figural">Buat soal figural</a>
		<a class="btn" href="/admin/soal/baru">+ Tambah soal</a>
	</div>
</div>

{#if form?.deleted}<div class="alert success">Soal #{form.deleted} dihapus.</div>{/if}

<form class="card filters" method="GET">
	<select name="kategori" value={data.filters.cat}>
		<option value="">Semua kategori</option>
		<option>TWK</option><option>TIU</option><option>TKP</option>
	</select>
	<select name="topik" value={data.filters.topic}>
		<option value="">Semua topik</option>
		{#each data.topics as t (t)}<option>{t}</option>{/each}
	</select>
	<input name="q" placeholder="Cari teks soal…" value={data.filters.q} />
	<button class="btn secondary">Filter</button>
</form>

<div class="card table-wrap">
	<table>
		<thead><tr><th>ID</th><th>Kategori</th><th>Topik</th><th>Soal</th><th></th></tr></thead>
		<tbody>
			{#each data.rows as r (r.id)}
				<tr>
					<td>#{r.id}</td>
					<td><span class="badge {r.category}">{r.category}</span></td>
					<td class="small">{r.topic || '—'}</td>
					<td><span class="body">{plainPreview(r.body)}</span>{#if r.exclusive || r.in_packages}<span class="small muted tags">{r.exclusive ? 'Khusus paket' : ''}{r.exclusive && r.in_packages ? ' · ' : ''}{r.in_packages ? `dipakai di ${r.in_packages} paket` : ''}</span>{/if}</td>
					<td class="actions">
						<a class="btn sm secondary" href="/admin/soal/{r.id}">Edit</a>
						<form method="POST" action="?/delete" use:enhance={({ cancel }) => { if (!confirm(`Hapus soal #${r.id}?`)) cancel(); }}>
							<input type="hidden" name="id" value={r.id} />
							<button class="btn sm danger">Hapus</button>
						</form>
					</td>
				</tr>
			{:else}
				<tr><td colspan="5" class="muted">Tidak ada soal.</td></tr>
			{/each}
		</tbody>
	</table>
</div>

{#if data.pages > 1}
	<div class="row pager">
		{#if data.page > 1}<a class="btn sm secondary" href={link(data.page - 1)}>← Sebelumnya</a>{/if}
		<span class="small muted">Halaman {data.page} dari {data.pages}</span>
		{#if data.page < data.pages}<a class="btn sm secondary" href={link(data.page + 1)}>Berikutnya →</a>{/if}
	</div>
{/if}

<style>
	.filters { display: grid; grid-template-columns: 160px 180px 1fr auto; gap: 10px; margin-bottom: 16px; }
	@media (max-width: 700px) { .filters { grid-template-columns: 1fr 1fr; } }
	.body { max-width: 520px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; }
	.tags { display: block; margin-top: 2px; }
	.actions { display: flex; gap: 6px; white-space: nowrap; }
	.pager { justify-content: center; margin-top: 16px; }
</style>
