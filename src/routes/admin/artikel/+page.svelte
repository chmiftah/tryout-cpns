<script lang="ts">
	import { fmtDay } from '#lib/format.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head><title>Panduan · Admin</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>Artikel panduan</h1>
		<p>Artikel yang terbit tampil di <a href="/panduan" target="_blank" rel="noopener">/panduan</a>, bisa dibaca tanpa login, dan masuk ke sitemap untuk mesin pencari.</p>
	</div>
	<a class="btn" href="/admin/artikel/baru">+ Tulis artikel</a>
</header>

<div class="panel table-wrap">
	<table>
		<thead><tr><th>Judul</th><th>Status</th><th>Diperbarui</th><th></th></tr></thead>
		<tbody>
			{#each data.articles as a (a.id)}
				<tr>
					<td><strong>{a.title}</strong><div class="small muted">/panduan/{a.slug}</div></td>
					<td>{#if a.published}<span class="pill ok">Terbit</span>{:else}<span class="pill warn">Draf</span>{/if}</td>
					<td class="small muted">{fmtDay(a.updated_at)}</td>
					<td class="acts">
						<a class="btn sm ghost" href="/panduan/{a.slug}" target="_blank" rel="noopener">Lihat</a>
						<a class="btn sm secondary" href="/admin/artikel/{a.id}">Edit</a>
					</td>
				</tr>
			{:else}
				<tr><td colspan="4" class="empty muted">Belum ada artikel.</td></tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.acts { text-align: right; white-space: nowrap; }
	.empty { text-align: center; padding: 28px; }
</style>
