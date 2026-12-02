<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head><title>Materi · Admin</title></svelte:head>

<div class="row between page-head">
	<h1>Materi belajar</h1>
	<a class="btn" href="/admin/materi/baru">+ Tambah materi</a>
</div>

<div class="card table-wrap">
	<table>
		<thead><tr><th>Kategori</th><th>Judul</th><th>Topik quiz</th><th>Urutan</th><th></th></tr></thead>
		<tbody>
			{#each data.rows as r (r.id)}
				<tr>
					<td><span class="badge {r.category}">{r.category}</span></td>
					<td><a href="/belajar/{r.slug}">{r.title}</a></td>
					<td class="small">{r.topic || '—'}</td>
					<td>{r.sort}</td>
					<td class="actions">
						<a class="btn sm secondary" href="/admin/materi/{r.id}">Edit</a>
						<form method="POST" action="?/delete" use:enhance={({ cancel }) => { if (!confirm(`Hapus materi "${r.title}"?`)) cancel(); }}>
							<input type="hidden" name="id" value={r.id} /><button class="btn sm danger">Hapus</button>
						</form>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>.actions { display: flex; gap: 6px; }</style>
