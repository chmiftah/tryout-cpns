<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();

	const LETTERS = ['A', 'B', 'C', 'D', 'E'];
	let busy = $state(false);
	let chosen = $state<boolean[]>([]);
	let showKey = $state(true);
	const items = $derived(form && 'items' in form && form.items ? form.items : []);
	$effect(() => {
		chosen = items.map(() => true);
	});
	const count = $derived(chosen.filter(Boolean).length);
</script>

<svelte:head><title>Soal figural · Admin</title></svelte:head>

<a href="/admin/soal" class="small">← Bank soal</a>
<header class="page-hero">
	<div>
		<h1>Buat soal figural</h1>
		<p>Soal TIU bergambar dibuat otomatis dari aturan pola: rotasi, pencerminan, jumlah titik, posisi arsiran, dan jumlah sisi. Pilihan salah selalu berbeda tepat satu ciri dari jawaban benar, dan pembahasannya ikut dibuat. Saat ini ada <b>{data.total}</b> soal figural di bank soal.</p>
	</div>
</header>

{#if form?.error}<div class="alert error">{form.error}</div>{/if}
{#if form && 'saved' in form}
	<div class="alert success">
		{form.saved} soal figural disimpan ke bank soal (kategori TIU, topik figural){form.skipped ? `, ${form.skipped} dilewati karena sudah ada` : ''}.
		<a href="/admin/soal?kategori=TIU&topik=figural">Lihat bank soal</a>
	</div>
{/if}

<form
	class="panel controls"
	method="POST"
	action="?/buat"
	use:enhance={() => {
		busy = true;
		return async ({ update }) => {
			await update({ reset: false });
			busy = false;
		};
	}}
>
	<label>Jenis
		<select name="jenis">
			<option value="campur">Campuran</option>
			{#each Object.entries(data.jenis) as [k, v] (k)}<option value={k} selected={form && 'jenis' in form && form.jenis === k}>{v}</option>{/each}
		</select>
	</label>
	<label>Tingkat
		<select name="tingkat">
			<option value="campur">Campuran</option>
			{#each Object.entries(data.tingkat) as [k, v] (k)}<option value={k} selected={form && 'tingkat' in form && form.tingkat === k}>{v}</option>{/each}
		</select>
	</label>
	<label>Jumlah <input name="jumlah" type="number" min="1" max="30" value={form && 'jumlah' in form ? form.jumlah : 10} /></label>
	<button class="btn" disabled={busy}>{busy ? 'Membuat…' : items.length ? 'Buat ulang' : 'Buat pratinjau'}</button>
</form>

{#if items.length && form && 'seed' in form}
	<form method="POST" action="?/simpan" use:enhance={() => async ({ update }) => update({ reset: false })}>
		<input type="hidden" name="seed" value={form.seed} />
		<input type="hidden" name="jenis" value={form.jenis} />
		<input type="hidden" name="tingkat" value={form.tingkat} />
		<input type="hidden" name="jumlah" value={form.jumlah} />

		<div class="savebar">
			<span><b>{count}</b> dari {items.length} soal dipilih</span>
			<label class="check"><input type="checkbox" bind:checked={showKey} /> Tampilkan kunci</label>
			<button class="btn" disabled={!count}>Simpan {count} soal ke bank soal</button>
		</div>

		<div class="list">
			{#each items as q, i (i)}
				<article class="panel q" class:off={!chosen[i]}>
					<div class="qhead">
						<label class="check"><input type="checkbox" name="pilih" value={i} bind:checked={chosen[i]} /> Soal {i + 1}</label>
						<span class="pill">{data.jenis[q.jenis as keyof typeof data.jenis]}</span>
						<span class="pill">{data.tingkat[q.tingkat as keyof typeof data.tingkat]}</span>
					</div>
					<p>{q.body}</p>
					{#if q.stem}<img class="stem" src={q.stem} alt="Gambar soal {i + 1}" />{/if}
					<div class="opts">
						{#each q.options as o, j (j)}
							<figure class:key={showKey && j === q.correct}>
								<img src={o} alt="Pilihan {LETTERS[j]}" />
								<figcaption>{LETTERS[j]}</figcaption>
							</figure>
						{/each}
					</div>
					{#if showKey}<p class="small muted expl">{q.explanation}</p>{/if}
				</article>
			{/each}
		</div>
	</form>
{/if}

<style>
	.alert { margin-bottom: 14px; }
	.controls { display: flex; flex-wrap: wrap; gap: 12px; align-items: end; margin-bottom: 18px; padding: 16px; }
	.controls label { display: flex; flex-direction: column; gap: 4px; font-size: 0.85rem; margin: 0; }
	.controls select, .controls input { min-width: 160px; }
	.controls input[type='number'] { min-width: 0; width: 90px; }
	.savebar {
		position: sticky; top: 64px; z-index: 5; display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
		padding: 10px 14px; margin-bottom: 12px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface);
	}
	.savebar .btn { margin-left: auto; }
	.check { display: inline-flex; align-items: center; gap: 6px; margin: 0; font-weight: 600; }
	.check input { width: auto; }
	.list { display: grid; gap: 12px; }
	.q { padding: 16px; box-shadow: none; }
	.q.off { opacity: 0.5; }
	.qhead { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
	.q p { margin: 10px 0; }
	.stem { display: block; max-width: 100%; height: auto; }
	.opts { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 10px; }
	figure { margin: 0; padding: 6px; border: 2px solid transparent; border-radius: 12px; text-align: center; }
	figure img { width: 86px; height: 86px; display: block; }
	figure.key { border-color: var(--success); background: var(--success-soft); }
	figcaption { font-weight: 700; font-size: 0.85rem; margin-top: 2px; }
	.expl { margin-bottom: 0; }
</style>
