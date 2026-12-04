<script lang="ts">
	import { plainPreview } from '#lib/rich.ts';
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { SvelteSet } from 'svelte/reactivity';
	import { CATEGORY_INFO, type CategoryKey } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	const CATS: CategoryKey[] = ['TWK', 'TIU', 'TKP'];
	const STANDARD = { TWK: 30, TIU: 35, TKP: 45 } as const;

	const groups = $derived(CATS.map((c) => ({ c, list: data.items.filter((i) => i.category === c) })));
	const total = $derived(data.items.length);

	let tab = $state<'bank' | 'import'>('bank');
	const selected = new SvelteSet<number>();
	const allOnPageSelected = $derived(data.bank.length > 0 && data.bank.every((b) => selected.has(b.id)));
	function togglePage() {
		if (allOnPageSelected) data.bank.forEach((b) => selected.delete(b.id));
		else data.bank.forEach((b) => selected.add(b.id));
	}
	const link = (hal: number) => {
		const p = new URLSearchParams(page.url.search);
		p.set('hal', String(hal));
		return `?${p}`;
	};
	// Pertahankan filter pencarian (query string) saat menjalankan aksi form.
	const act = (name: string) => (page.url.search ? `${page.url.search}&/${name}` : `?/${name}`);
	const short = (s: string, n = 140) => (s.length > n ? s.slice(0, n) + '…' : s);
	// Nomor urut soal di paket (TWK → TIU → TKP), sama seperti yang dilihat peserta.
	const numberOf = $derived(new Map(data.items.map((it, i) => [it.id, i + 1])));
</script>

<svelte:head><title>Soal paket · {data.pkg.name} · Admin</title></svelte:head>

<a class="small" href="/admin/paket/{data.pkg.id}">Kembali ke pengaturan paket</a>
<header class="page-hero">
	<div>
		<h1>Soal paket: {data.pkg.name}</h1>
		<p>Semua peserta mendapat soal yang sama, dengan urutan TWK → TIU → TKP. Urutan pilihan jawaban tetap diacak per peserta.</p>
	</div>
</header>

{#if page.url.searchParams.get('baru') && total === 0}
	<div class="alert success">Paket dibuat. Sekarang pilih soal dari bank soal atau import CSV.</div>
{/if}
{#if form?.notice}<div class="alert success">{form.notice}</div>{/if}
{#if form?.error}<div class="alert error">{form.error}</div>{/if}

<section class="summary">
	<div class="tile"><span>Total soal</span><strong>{total}</strong></div>
	{#each CATS as c (c)}
		{@const n = groups.find((g) => g.c === c)?.list.length ?? 0}
		<div class="tile">
			<span>{CATEGORY_INFO[c].name}</span>
			<strong>{n}<small> / {STANDARD[c]}</small></strong>
			<em class:ok={n === STANDARD[c]}>{n === STANDARD[c] ? 'Sesuai format SKD' : n < STANDARD[c] ? `Kurang ${STANDARD[c] - n} untuk format SKD` : `Lebih ${n - STANDARD[c]} dari format SKD`}</em>
		</div>
	{/each}
	<div class="tile"><span>Durasi</span><strong>{data.pkg.duration_min}<small> menit</small></strong></div>
</section>

<div class="layout">
	<!-- ======= Isi paket ======= -->
	<section class="panel col">
		<div class="panel-head">
			<h2>Isi paket</h2>
			{#if total}
				<form method="POST" action={act('clear')} use:enhance={({ cancel }) => { if (!confirm('Keluarkan semua soal dari paket ini? Soal tetap ada di bank soal.')) cancel(); }}>
					<button class="linkbtn danger">Kosongkan paket</button>
				</form>
			{/if}
		</div>
		{#if total === 0}
			<p class="muted small empty">Belum ada soal. Pilih dari bank soal di sebelah kanan, atau import CSV.</p>
		{/if}
		{#each groups as g (g.c)}
			{#if g.list.length}
				<h3 class="sec"><span class="badge {g.c}">{g.c}</span> {CATEGORY_INFO[g.c].name} <span class="muted">· {g.list.length} soal</span></h3>
				<ol class="items">
					{#each g.list as it, i (it.id)}
						<li>
							<span class="no">{numberOf.get(it.id)}</span>
							<div class="txt">
								<span>{short(plainPreview(it.body))}</span>
								<span class="meta">#{it.id}{it.topic ? ` · ${it.topic}` : ''}{#if it.exclusive} · <b>khusus paket</b>{/if}</span>
							</div>
							<div class="ctl">
								<form method="POST" action={act('move')} use:enhance={() => async ({ update }) => update({ reset: false })}>
									<input type="hidden" name="id" value={it.id} />
									<button name="dir" value="up" disabled={i === 0} aria-label="Pindah ke atas" title="Pindah ke atas">
										<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 15l6-6 6 6" /></svg>
									</button>
									<button name="dir" value="down" disabled={i === g.list.length - 1} aria-label="Pindah ke bawah" title="Pindah ke bawah">
										<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6" /></svg>
									</button>
								</form>
								<form method="POST" action={act('remove')} use:enhance>
									<input type="hidden" name="id" value={it.id} />
									<button class="rm" title="Keluarkan dari paket">Keluarkan</button>
								</form>
							</div>
						</li>
					{/each}
				</ol>
			{/if}
		{/each}
	</section>

	<!-- ======= Tambah soal ======= -->
	<section class="panel col">
		<div class="tabs" role="tablist">
			<button role="tab" aria-selected={tab === 'bank'} class:on={tab === 'bank'} onclick={() => (tab = 'bank')}>Pilih dari bank soal</button>
			<button role="tab" aria-selected={tab === 'import'} class:on={tab === 'import'} onclick={() => (tab = 'import')}>Import CSV</button>
		</div>

		{#if tab === 'bank'}
			<form class="filters" method="GET">
				<input name="q" type="search" placeholder="Cari teks soal…" value={data.filters.q} aria-label="Cari soal" />
				<select name="kategori" value={data.filters.cat} aria-label="Bagian">
					<option value="">Semua bagian</option>
					<option value="TWK">TWK</option><option value="TIU">TIU</option><option value="TKP">TKP</option>
				</select>
				<select name="topik" value={data.filters.topic} aria-label="Topik">
					<option value="">Semua topik</option>
					{#each data.topics as t (t)}<option>{t}</option>{/each}
				</select>
				<button class="btn secondary sm">Cari</button>
			</form>

			<div class="bar">
				<label class="check"><input type="checkbox" checked={allOnPageSelected} onchange={togglePage} /> Pilih semua di halaman ini</label>
				<span class="small muted">{data.bankTotal} soal tersedia</span>
			</div>

			<ul class="bank">
				{#each data.bank as b (b.id)}
					<li>
						<label>
							<input type="checkbox" checked={selected.has(b.id)} onchange={() => (selected.has(b.id) ? selected.delete(b.id) : selected.add(b.id))} />
							<span class="txt">
								<span>{short(plainPreview(b.body), 160)}</span>
								<span class="meta"><span class="badge {b.category}">{b.category}</span> #{b.id}{b.topic ? ` · ${b.topic}` : ''}{#if b.exclusive} · khusus paket lain{/if}</span>
							</span>
						</label>
					</li>
				{:else}
					<li class="muted small empty">Tidak ada soal yang cocok, atau semua sudah ada di paket.</li>
				{/each}
			</ul>

			{#if data.pages > 1}
				<div class="pager">
					{#if data.page > 1}<a class="btn sm secondary" href={link(data.page - 1)}>Sebelumnya</a>{/if}
					<span class="small muted">Halaman {data.page} / {data.pages}</span>
					{#if data.page < data.pages}<a class="btn sm secondary" href={link(data.page + 1)}>Berikutnya</a>{/if}
				</div>
			{/if}

			<div class="add-actions">
				<form method="POST" action={act('add')} use:enhance={() => async ({ update, result }) => { await update({ reset: false }); if (result.type === 'success') selected.clear(); }}>
					{#each [...selected] as id (id)}<input type="hidden" name="ids" value={id} />{/each}
					<button class="btn" disabled={selected.size === 0}>Tambahkan {selected.size || ''} soal terpilih</button>
				</form>
				{#if data.bankTotal}
					<form method="POST" action={act('addFiltered')} use:enhance={({ cancel }) => { if (!confirm(`Tambahkan ${Math.min(data.bankTotal, 300)} soal hasil filter ke paket?`)) cancel(); }}>
						<input type="hidden" name="q" value={data.filters.q} />
						<input type="hidden" name="kategori" value={data.filters.cat} />
						<input type="hidden" name="topik" value={data.filters.topic} />
						<button class="btn secondary">Tambahkan semua hasil ({Math.min(data.bankTotal, 300)})</button>
					</form>
				{/if}
			</div>
		{:else}
			<form class="stack" method="POST" action={act('import')} enctype="multipart/form-data" use:enhance>
				{#if form?.importError}
					<div class="alert error">{form.importError}{#if form.errors?.length}<ul>{#each form.errors as e (e)}<li>{e}</li>{/each}</ul>{/if}</div>
				{/if}
				<p class="small muted">Soal dari CSV ditambahkan ke bank soal sekaligus dimasukkan ke paket ini. Formatnya sama dengan <a href="/admin/soal/import">Import CSV bank soal</a>.</p>
				<div><label for="file">File CSV</label><input id="file" type="file" name="file" accept=".csv,text/csv" /></div>
				<div><label for="text">atau tempel isi CSV</label><textarea id="text" name="text" rows="7" placeholder="kategori,topik,soal,opsi_a,opsi_b,opsi_c,opsi_d,opsi_e,kunci,pembahasan"></textarea></div>
				<label class="check">
					<input type="checkbox" name="exclusive" checked />
					<span>Jadikan <b>soal khusus paket</b>: tidak muncul di latihan acak maupun kuis materi.</span>
				</label>
				<button class="btn">Import ke paket</button>
			</form>
		{/if}
	</section>
</div>

<style>
	.summary { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-bottom: 18px; }
	.summary .tile span { order: -1; }
	.summary small { font-size: 0.85rem; color: var(--muted); font-weight: 500; }
	.summary em { font-style: normal; font-size: 0.76rem; color: var(--warning); }
	.summary em.ok { color: var(--success); }

	.layout { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: start; }
	.col { min-width: 0; }
	.empty { padding: 12px 0; }
	.sec { font-size: 0.92rem; display: flex; align-items: center; gap: 8px; margin: 16px 0 8px; }
	.items, .bank { list-style: none; padding: 0; margin: 0; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; }
	.items li, .bank li { display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px; }
	.items li + li, .bank li + li { border-top: 1px solid var(--border); }
	.no { flex: none; width: 28px; font-size: 0.8rem; font-weight: 700; color: var(--muted); font-variant-numeric: tabular-nums; padding-top: 1px; }
	.txt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; font-size: 0.88rem; line-height: 1.4; }
	.meta { font-size: 0.75rem; color: var(--muted); display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
	.ctl { display: flex; gap: 6px; align-items: center; flex: none; }
	.ctl form { display: flex; gap: 2px; }
	.ctl button { border: 1px solid var(--border); background: var(--surface); color: var(--muted); border-radius: 6px; height: 26px; min-width: 26px; display: grid; place-items: center; cursor: pointer; font: inherit; font-size: 0.75rem; }
	.ctl button:hover:not(:disabled) { color: var(--text); border-color: var(--primary); }
	.ctl button:disabled { opacity: 0.35; cursor: default; }
	.ctl .rm { padding: 0 8px; }
	.ctl .rm:hover { color: var(--danger) !important; border-color: var(--danger) !important; }
	.linkbtn { border: 0; background: none; font: inherit; font-size: 0.85rem; cursor: pointer; color: var(--primary); padding: 0; }
	.linkbtn.danger { color: var(--danger); }

	.tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--border); margin: -4px 0 14px; }
	.tabs button { border: 0; background: none; font: inherit; font-weight: 600; color: var(--muted); padding: 8px 12px; border-bottom: 2px solid transparent; cursor: pointer; }
	.tabs button.on { color: var(--primary); border-bottom-color: var(--primary); }
	.filters { display: grid; grid-template-columns: 1fr 1fr auto; gap: 8px; margin-bottom: 10px; }
	.filters input { grid-column: 1 / -1; }
	.bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
	.check { display: flex; gap: 8px; align-items: center; font-weight: 500; font-size: 0.9rem; margin: 0; }
	.check input { width: auto; }
	.bank label { display: flex; gap: 10px; align-items: flex-start; cursor: pointer; font-weight: 400; margin: 0; width: 100%; }
	.bank input { width: auto; margin-top: 3px; }
	.bank { max-height: 520px; overflow-y: auto; }
	.pager { display: flex; justify-content: center; align-items: center; gap: 10px; margin-top: 10px; }
	.add-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border); }
	textarea { font-family: ui-monospace, Menlo, monospace; font-size: 0.85rem; }

	@media (max-width: 1100px) {
		.layout { grid-template-columns: 1fr; }
		.summary { grid-template-columns: repeat(3, 1fr); }
	}
	@media (max-width: 640px) {
		.summary { grid-template-columns: 1fr 1fr; }
		.filters { grid-template-columns: 1fr 1fr; }
		.filters input { grid-column: 1 / -1; }
	}
</style>
