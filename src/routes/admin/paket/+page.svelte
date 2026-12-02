<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head><title>Paket tryout · Admin</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>Paket tryout</h1>
		<p><b>Kategori</b> menentukan label di katalog (Tryout atau Latihan singkat). <b>Cara memilih soal</b>: acak dari bank soal setiap kali dimulai, atau soal tetap pilihanmu.</p>
	</div>
	<a class="btn" href="/admin/paket/baru">Tambah paket</a>
</header>

<div class="panel table-wrap tbl">
	<table>
		<thead><tr><th>Nama</th><th>Kategori</th><th>Akses</th><th>Cara memilih soal</th><th class="num">TWK</th><th class="num">TIU</th><th class="num">TKP</th><th class="num">Durasi</th><th class="num">Dikerjakan</th><th>Status</th><th></th></tr></thead>
		<tbody>
			{#each data.rows as p (p.id)}
				<tr>
					<td><strong>{p.name}</strong></td>
					<td class="small">{p.category === 'latihan' ? 'Latihan singkat' : 'Tryout'}</td>
					<td class="small">{#if p.premium}<b class="prem">Premium</b>{:else}Gratis{/if}</td>
					<td class="small">{p.mode === 'tetap' ? 'Soal tetap' : 'Acak'}</td>
					<td class="num">{p.n_twk}</td><td class="num">{p.n_tiu}</td><td class="num">{p.n_tkp}</td>
					<td class="num">{p.duration_min} mnt</td><td class="num">{p.done}×</td>
					<td>
						{#if p.mode === 'tetap' && p.n_twk + p.n_tiu + p.n_tkp === 0}
							<span class="st warn">Belum ada soal (tidak tampil)</span>
						{:else}
							<span class="st" class:ok={p.active}>{p.active ? 'Aktif' : 'Nonaktif'}</span>
						{/if}
					</td>
					<td class="acts">
						{#if p.mode === 'tetap'}<a class="btn sm" href="/admin/paket/{p.id}/soal">Kelola soal</a>{/if}
						<a class="btn sm secondary" href="/admin/paket/{p.id}">Edit</a>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.prem { color: var(--primary); }
	.tbl { padding: 0; overflow: hidden; }
	th { background: var(--surface-2); }
	th, td { padding: 11px 14px; vertical-align: middle; }
	.num { text-align: right; font-variant-numeric: tabular-nums; }
	.st { font-size: 0.85rem; font-weight: 600; color: var(--muted); }
	.st.ok { color: var(--success); }
	.st.warn { color: var(--warning); }
	.acts { display: flex; gap: 6px; justify-content: flex-end; }
</style>
