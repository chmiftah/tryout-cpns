<script lang="ts">
	import { enhance } from '$app/forms';
	import { renderMarkdown } from '#lib/markdown.ts';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
	// svelte-ignore state_referenced_locally
	const a = form?.v ?? data.article;
	// svelte-ignore state_referenced_locally
	let content = $state(a?.content ?? '');
	// svelte-ignore state_referenced_locally
	let summary = $state(a?.summary ?? '');
	let preview = $state(false);
</script>

<svelte:head><title>{data.article ? 'Edit artikel' : 'Tulis artikel'} · Admin</title></svelte:head>

<a href="/admin/artikel" class="small">← Artikel panduan</a>
<h1>{data.article ? `Edit: ${data.article.title}` : 'Tulis artikel'}</h1>
{#if form?.error}<div class="alert error">{form.error}</div>{/if}

<form method="POST" action="?/save" class="card stack">
	<div class="grid grid-2">
		<div><label for="title">Judul</label><input id="title" name="title" required maxlength="160" value={a?.title ?? ''} placeholder="mis. Cara Menghitung Nilai SKD CPNS" /></div>
		<div><label for="slug">Alamat (slug, opsional)</label><input id="slug" name="slug" value={a?.slug ?? ''} placeholder="otomatis dari judul" /></div>
	</div>
	<div>
		<label for="summary">Ringkasan <span class="muted small">({summary.length}/300, tampil di hasil pencarian Google; idealnya 120–160 karakter)</span></label>
		<textarea id="summary" name="summary" rows="2" maxlength="300" bind:value={summary}></textarea>
	</div>
	<div>
		<div class="row between">
			<label for="content">Isi (Markdown: ## judul, - daftar, **tebal**, [teks](https://tautan), tabel | a | b |, > catatan)</label>
			<button type="button" class="btn sm secondary" onclick={() => (preview = !preview)}>{preview ? 'Edit' : 'Pratinjau'}</button>
		</div>
		{#if preview}
			<div class="prose preview">{@html renderMarkdown(content)}</div>
			<input type="hidden" name="content" value={content} />
		{:else}
			<textarea id="content" name="content" rows="22" bind:value={content}></textarea>
		{/if}
	</div>
	<label class="check"><input type="checkbox" name="published" checked={!!a?.published} /> Terbitkan (tampil untuk umum dan masuk sitemap)</label>
	<div class="row"><button class="btn">Simpan</button><a class="btn ghost" href="/admin/artikel">Batal</a></div>
</form>

{#if data.article}
	<form method="POST" action="?/hapus" class="del" use:enhance={({ cancel }) => { if (!confirm('Hapus artikel ini? Tindakan ini tidak bisa dibatalkan.')) cancel(); }}>
		<button class="btn sm ghost danger-t">Hapus artikel</button>
	</form>
{/if}

<style>
	.preview { border: 1px solid var(--border); border-radius: 10px; padding: 12px 16px; min-height: 200px; max-width: none; }
	textarea#content { font-family: ui-monospace, Menlo, monospace; font-size: 0.88rem; }
	.check { display: flex; align-items: center; gap: 8px; font-weight: 600; }
	.check input { width: auto; }
	.del { margin-top: 12px; }
	.danger-t { color: var(--danger); }
</style>
