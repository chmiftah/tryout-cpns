<script lang="ts">
	import { renderMarkdown } from '#lib/markdown.ts';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
	// svelte-ignore state_referenced_locally
	const m = form?.v ?? data.material;
	let content = $state(m?.content ?? '');
	let preview = $state(false);
</script>

<svelte:head><title>{data.material ? 'Edit materi' : 'Tambah materi'} · Admin</title></svelte:head>

<a href="/admin/materi" class="small">← Materi</a>
<h1>{data.material ? `Edit: ${data.material.title}` : 'Tambah materi'}</h1>
{#if form?.error}<div class="alert error">{form.error}</div>{/if}

<form method="POST" action="?/save" class="card stack">
	<div class="grid grid-3">
		<div>
			<label for="category">Kategori</label>
			<select id="category" name="category" value={m?.category ?? 'TWK'}>
				<option>TWK</option><option>TIU</option><option>TKP</option>
			</select>
		</div>
		<div>
			<label for="topic">Topik soal mini quiz</label>
			<input id="topic" name="topic" value={m?.topic ?? ''} placeholder="mis. pancasila" />
		</div>
		<div>
			<label for="sort">Urutan</label>
			<input id="sort" name="sort" type="number" value={m?.sort ?? 0} />
		</div>
	</div>
	<div class="grid grid-2">
		<div><label for="title">Judul</label><input id="title" name="title" required value={m?.title ?? ''} /></div>
		<div><label for="slug">Slug URL (opsional)</label><input id="slug" name="slug" value={m?.slug ?? ''} placeholder="otomatis dari judul" /></div>
	</div>
	<div><label for="summary">Ringkasan singkat</label><input id="summary" name="summary" value={m?.summary ?? ''} /></div>
	<div>
		<div class="row between">
			<label for="content">Isi materi (Markdown: ## judul, - daftar, **tebal**)</label>
			<button type="button" class="btn sm secondary" onclick={() => (preview = !preview)}>{preview ? 'Edit' : 'Pratinjau'}</button>
		</div>
		{#if preview}
			<div class="prose preview">{@html renderMarkdown(content)}</div>
			<input type="hidden" name="content" value={content} />
		{:else}
			<textarea id="content" name="content" rows="18" bind:value={content}></textarea>
		{/if}
	</div>
	<div class="row"><button class="btn">Simpan</button><a class="btn ghost" href="/admin/materi">Batal</a></div>
</form>

<style>
	.preview { border: 1px solid var(--border); border-radius: 10px; padding: 12px 16px; min-height: 200px; }
	textarea { font-family: ui-monospace, Menlo, monospace; font-size: 0.88rem; }
</style>
