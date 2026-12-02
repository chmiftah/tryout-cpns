<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head><title>Flashcard · Admin</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>Flashcard</h1>
		<p>Dek kartu hafalan untuk peserta. Hubungkan dek dengan materi agar muncul tombol "Hafalkan dengan flashcard" di halaman materi.</p>
	</div>
	<a class="btn" href="/admin/flashcard/baru">Tambah dek</a>
</header>

<div class="panel table-wrap tbl">
	<table>
		<thead><tr><th>Dek</th><th>Bagian</th><th>Akses</th><th class="num">Kartu</th><th class="num">Peserta belajar</th><th class="num">Kartu dikuasai</th><th></th></tr></thead>
		<tbody>
			{#each data.decks as d (d.id)}
				<tr>
					<td><strong>{d.title}</strong>{#if !d.active}<div class="small muted">Disembunyikan</div>{/if}</td>
					<td><span class="badge {d.category}">{d.category}</span></td>
					<td class="small">{#if d.premium}<b class="prem">Premium</b>{:else}Gratis{/if}</td>
					<td class="num">{d.cards}</td>
					<td class="num">{d.learners}</td>
					<td class="num">{d.known}</td>
					<td class="acts"><a class="btn sm secondary" href="/admin/flashcard/{d.id}">Kelola</a></td>
				</tr>
			{:else}
				<tr><td colspan="7" class="empty muted">Belum ada dek.</td></tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.prem { color: var(--primary); }
	.acts { text-align: right; }
	.empty { text-align: center; padding: 28px; }
</style>
