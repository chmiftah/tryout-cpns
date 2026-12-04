<script lang="ts">
	import { page } from '$app/state';
	import ImageInsert from '#lib/components/ImageInsert.svelte';
	import RichText from '#lib/components/RichText.svelte';
	import { IMG_TOKEN, imageToken } from '#lib/rich.ts';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();

	const LETTERS = ['A', 'B', 'C', 'D', 'E'];
	const q = $derived(data.question);
	// svelte-ignore state_referenced_locally
	let category = $state(data.question?.category ?? 'TWK');
	const keyIdx = $derived(q && q.category !== 'TKP' ? q.options.findIndex((o) => o.score === 5) : 0);

	// Isi kolom disimpan di state agar gambar bisa disisipkan dan dipratinjau.
	// svelte-ignore state_referenced_locally
	let body = $state(data.question?.body ?? '');
	// svelte-ignore state_referenced_locally
	let opts = $state<string[]>([0, 1, 2, 3, 4].map((i) => data.question?.options[i]?.text ?? ''));
	// svelte-ignore state_referenced_locally
	let explanation = $state(data.question?.explanation ?? '');
	const hasImg = (s: string) => new RegExp(IMG_TOKEN.source).test(s);

	/** Sisipkan penanda gambar di posisi kursor (atau di akhir teks). */
	function insert(el: HTMLInputElement | HTMLTextAreaElement | null, value: string, id: number, own = false) {
		const token = imageToken(id);
		if (own) return token;
		const at = el && document.activeElement === el ? (el.selectionStart ?? value.length) : value.length;
		const sep = (s: string) => (s && !s.endsWith('\n') ? '\n' : '');
		return value.slice(0, at) + sep(value.slice(0, at)) + token + (value.slice(at) ? '\n' : '') + value.slice(at);
	}
	let bodyEl = $state<HTMLTextAreaElement | null>(null);
	let explEl = $state<HTMLTextAreaElement | null>(null);
</script>

<svelte:head><title>{q ? `Edit soal #${q.id}` : 'Tambah soal'} · Admin</title></svelte:head>

<a href="/admin/soal" class="small">← Bank soal</a>
<h1>{q ? `Edit soal #${q.id}` : 'Tambah soal'}</h1>

{#if data.stat && data.question}
	{@const st = data.stat}
	<section class="card statbox">
		<div class="row between">
			<strong>Statistik soal ini</strong>
			<span class="small muted">Muncul {st.shown}× &middot; {st.blank} kosong</span>
		</div>
		{#if st.shown === 0}
			<p class="small muted">Soal ini belum pernah muncul di ujian yang selesai.</p>
		{:else}
			<p class="small">Menjawab benar: <b>{st.correctPct}%</b>
				{#each st.flags as f (f)}<span class="pill {data.flagInfo[f].tone}" title={data.flagInfo[f].help}>{data.flagInfo[f].label}</span>{/each}
				{#if st.shown < data.minSample}<span class="muted"> (data belum cukup untuk diberi label)</span>{/if}
			</p>
			<div class="dist">
				{#each st.dist as v, i (i)}
					<div class="drow" class:key={i === st.keyIdx}>
						<span class="dl">{LETTERS[i]}{i === st.keyIdx ? ' (kunci)' : ''}</span>
						<span class="dbar"><i style="width:{st.answered ? (v / st.answered) * 100 : 0}%"></i></span>
						<span class="dv">{v} &middot; {st.answered ? Math.round((v / st.answered) * 100) : 0}%</span>
					</div>
				{/each}
			</div>
			{#if st.flags.includes('cek-kunci')}
				<p class="small warn-note">Ada pilihan lain yang lebih sering dipilih daripada kunci. Periksa apakah kuncinya benar atau soalnya ambigu.</p>
			{/if}
		{/if}
	</section>
{/if}

{#if page.url.searchParams.get('ok')}<div class="alert success">Soal tersimpan. Silakan tambah soal berikutnya.</div>{/if}
{#if form?.error}<div class="alert error">{form.error}</div>{/if}

<form method="POST" action="?/save" class="card stack">
	<div class="grid grid-2">
		<div>
			<label for="category">Kategori</label>
			<select id="category" name="category" bind:value={category}>
				<option value="TWK">TWK — Wawasan Kebangsaan</option>
				<option value="TIU">TIU — Intelegensia Umum</option>
				<option value="TKP">TKP — Karakteristik Pribadi</option>
			</select>
		</div>
		<div>
			<label for="topic">Topik (untuk mini quiz materi)</label>
			<input id="topic" name="topic" list="topics" value={q?.topic ?? ''} placeholder="mis. pancasila, numerik, pelayanan" />
			<datalist id="topics">{#each data.topics as t (t)}<option value={t}></option>{/each}</datalist>
		</div>
	</div>

	<div>
		<div class="fieldhead"><label for="body">Teks soal</label><ImageInsert onuploaded={(id) => (body = insert(bodyEl, body, id))} /></div>
		<textarea id="body" name="body" rows="4" required bind:value={body} bind:this={bodyEl}></textarea>
		{#if hasImg(body)}<div class="preview"><span class="small muted">Pratinjau</span><RichText text={body} /></div>{/if}
	</div>

	<div>
		<span class="lbl">Pilihan jawaban {category === 'TKP' ? '& skor (1–5)' : '— pilih kunci jawaban'}</span>
		<div class="opts">
			{#each LETTERS as L, i (L)}
				<div class="opt">
					{#if category === 'TKP'}
						<input class="score" type="number" name="score{i}" min="1" max="5" required value={q?.category === 'TKP' ? q.options[i].score : 5 - i} aria-label="Skor {L}" />
					{:else}
						<label class="radio"><input type="radio" name="key" value={L} checked={i === keyIdx} required /> {L}</label>
					{/if}
					<input name="opt{i}" required placeholder="Opsi {L}" bind:value={opts[i]} />
					<ImageInsert onuploaded={(id) => (opts[i] = opts[i].trim() ? `${opts[i].trim()} ${imageToken(id)}` : imageToken(id))} />
				</div>
				{#if hasImg(opts[i])}<div class="preview opt-prev"><RichText text={opts[i]} compact /></div>{/if}
			{/each}
		</div>
	</div>

	<div>
		<div class="fieldhead"><label for="explanation">Pembahasan</label><ImageInsert onuploaded={(id) => (explanation = insert(explEl, explanation, id))} /></div>
		<textarea id="explanation" name="explanation" rows="3" bind:value={explanation} bind:this={explEl}></textarea>
		{#if hasImg(explanation)}<div class="preview"><span class="small muted">Pratinjau</span><RichText text={explanation} /></div>{/if}
	</div>

	<div class="row">
		<button class="btn">Simpan</button>
		{#if !q}<button class="btn secondary" name="again" value="1">Simpan & tambah lagi</button>{/if}
		<a class="btn ghost" href="/admin/soal">Batal</a>
	</div>
</form>

<style>
	.statbox { margin-bottom: 16px; display: grid; gap: 8px; }
	.statbox p { margin: 0; }
	.statbox .pill { margin-left: 6px; }
	.dist { display: grid; gap: 6px; }
	.drow { display: grid; grid-template-columns: 90px 1fr 80px; gap: 10px; align-items: center; font-size: 0.85rem; }
	.dbar { height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
	.dbar i { display: block; height: 100%; background: var(--muted); opacity: 0.5; }
	.drow.key .dl, .drow.key .dv { color: var(--success); font-weight: 700; }
	.drow.key .dbar i { background: var(--success); opacity: 1; }
	.dv { text-align: right; color: var(--muted); font-variant-numeric: tabular-nums; }
	.warn-note { color: var(--danger); }
	.lbl { display: block; font-weight: 600; font-size: 0.9rem; margin-bottom: 6px; }
	.opts { display: grid; gap: 8px; }
	.opt { display: flex; gap: 10px; align-items: center; }
	.radio { display: flex; align-items: center; gap: 6px; margin: 0; width: 56px; flex: none; }
	.radio input { width: auto; }
	.score { width: 70px; flex: none; }
	.fieldhead { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 4px; }
	.fieldhead label { margin: 0; }
	.preview { margin-top: 8px; padding: 10px 12px; border: 1px dashed var(--border); border-radius: 10px; background: var(--surface-2); }
	.preview > span { display: block; margin-bottom: 6px; }
	.opt-prev { margin: -2px 0 4px 66px; padding: 6px 10px; }
</style>
