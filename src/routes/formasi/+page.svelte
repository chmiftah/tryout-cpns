<script lang="ts">
	import { page } from '$app/state';
	import { fmtDay, fmtRp } from '#lib/format.ts';
	import { JABATAN_POPULER, SSCASN_FORMASI_URL, rapikan as R } from '#lib/formasi-populer.ts';
	import Officer from '#lib/components/landing/Officer.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { ROLES, PESERTA } from '#lib/components/landing/roles.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const nf = (n: number) => n.toLocaleString('id-ID');
	const hasData = $derived(data.facets.ringkas.formasi > 0);
	const roleOf = (id: string) => ROLES.find((r) => r.id === id) ?? PESERTA;
	let open = $state<string | null>(null);

	const qs = (patch: Record<string, string | number | null>) => {
		const p = new URLSearchParams(page.url.search);
		for (const [k, v] of Object.entries(patch)) {
			if (v === null || v === '') p.delete(k);
			else p.set(k, String(v));
		}
		const s = p.toString();
		return s ? `?${s}` : '/formasi';
	};
	const gaji = (a: number | null, b: number | null) =>
		a && b ? `${fmtRp(a)} – ${fmtRp(b)}` : a ? `mulai ${fmtRp(a)}` : b ? `hingga ${fmtRp(b)}` : null;
</script>

<Seo
	title={`Formasi CPNS${data.facets.tahun[0] ? ` ${data.facets.tahun[0]}` : ''}: Cari Jabatan, Instansi, dan Syarat Pendidikan | TryoutCPNS`}
	description="Cari formasi CPNS berdasarkan jabatan, instansi, lokasi, dan jurusan pendidikan. Lihat kebutuhan, perkiraan gaji, dan syaratnya, lalu siapkan SKD-mu."
	url={`${data.origin}/formasi`}
	noindex={data.filtered || data.page > 1}
	jsonLd={[{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Formasi CPNS', item: `${data.origin}/formasi` }] }]}
/>

<header class="page-hero">
	<div>
		<h1>Cari Formasi</h1>
		<p>Lihat jabatan, instansi, dan syarat pendidikan sebelum mendaftar. Data resmi dan terbaru selalu ada di portal SSCASN BKN.</p>
	</div>
	<a class="btn secondary" href={SSCASN_FORMASI_URL} target="_blank" rel="noopener">Buka daftar resmi SSCASN ↗</a>
</header>

{#if hasData}
	<section class="tiles">
		<div class="tile"><span>Formasi tercatat</span><strong>{nf(data.facets.ringkas.formasi)}</strong></div>
		<div class="tile"><span>Total kebutuhan</span><strong>{nf(data.facets.ringkas.kebutuhan)}</strong></div>
		<div class="tile"><span>Instansi</span><strong>{nf(data.facets.instansi.length)}</strong></div>
		{#if data.facets.ringkas.tanggal}<div class="tile"><span>Data per</span><strong class="date">{fmtDay(data.facets.ringkas.tanggal)}</strong></div>{/if}
	</section>

	<form class="panel search" method="GET">
		<div class="main">
			<input name="q" type="search" value={data.filter.q} placeholder="Cari jabatan, instansi, atau jurusan…" aria-label="Kata kunci" />
			<button class="btn">Cari</button>
		</div>
		<div class="filters">
			<label>Instansi
				<select name="instansi">
					<option value="">Semua instansi</option>
					{#each data.facets.instansi as i (i.instansi)}<option value={i.instansi} selected={i.instansi === data.filter.instansi}>{R(i.instansi)} ({i.n})</option>{/each}
				</select>
			</label>
			<label>Lokasi <input name="lokasi" value={data.filter.lokasi} placeholder="mis. Bandung" /></label>
			<label>Pendidikan <input name="pendidikan" value={data.filter.pendidikan} placeholder="mis. S-1 Akuntansi" /></label>
			{#if data.facets.jenis.length > 1}
				<label>Jenis
					<select name="jenis">
						<option value="">Semua</option>
						{#each data.facets.jenis as j (j.jenis)}<option value={j.jenis} selected={j.jenis === data.filter.jenis}>{j.jenis}</option>{/each}
					</select>
				</label>
			{/if}
			{#if data.facets.tahun.length > 1}
				<label>Tahun
					<select name="tahun">
						<option value="">Semua</option>
						{#each data.facets.tahun as t (t)}<option value={t} selected={t === data.filter.tahun}>{t}</option>{/each}
					</select>
				</label>
			{/if}
		</div>
	</form>

	<div class="result-head">
		<span><strong>{nf(data.total)}</strong> formasi{data.filtered ? ' cocok' : ''}</span>
		{#if data.filtered}<a href="/formasi">Hapus saringan</a>{/if}
	</div>

	<div class="list">
		{#each data.rows as f (f.id)}
			{@const g = gaji(f.gaji_min, f.gaji_max)}
			<a class="item hover-lift" href="/formasi/{f.id}">
				<div class="item-main">
					<strong class="jab">{R(f.jabatan)}</strong>
					<span class="ins">{R(f.instansi)}</span>
					<div class="meta">
						{#if f.lokasi}<span>{R(f.lokasi)}</span>{/if}
						{#if f.pendidikan}<span>{R(f.pendidikan)}</span>{/if}
					</div>
				</div>
				<div class="item-side">
					{#if f.kebutuhan !== null}<span class="need"><strong>{nf(f.kebutuhan)}</strong> kebutuhan</span>{/if}
					<div class="tags">
						{#if f.jenis && f.jenis !== 'UMUM'}<span class="pill warn">{f.jenis}</span>{/if}
						<span class="pill">{f.tahun}</span>
					</div>
					{#if g}<span class="small muted">{g}</span>{/if}
				</div>
			</a>
		{:else}
			<div class="panel empty">
				<strong>Tidak ada formasi yang cocok.</strong>
				<p class="muted small">Coba kata kunci lain, misalnya nama jabatan saja, atau periksa langsung di <a href={SSCASN_FORMASI_URL} target="_blank" rel="noopener">SSCASN</a>.</p>
			</div>
		{/each}
	</div>

	{#if data.pages > 1}
		<nav class="pager" aria-label="Halaman">
			{#if data.page > 1}<a class="btn sm secondary" href={qs({ hal: data.page - 1 })}>← Sebelumnya</a>{:else}<span></span>{/if}
			<span class="small muted">Halaman {data.page} dari {data.pages}</span>
			{#if data.page < data.pages}<a class="btn sm secondary" href={qs({ hal: data.page + 1 })}>Berikutnya →</a>{:else}<span></span>{/if}
		</nav>
	{/if}
{:else}
	<section class="panel intro">
		<div>
			<h2>Data formasi belum dimuat</h2>
			<p class="muted">Rincian formasi diumumkan resmi oleh BKN dan tiap instansi saat seleksi dibuka. Sambil menunggu, kenali jabatan yang paling sering dicari di bawah ini, lalu cek kebutuhannya di SSCASN.</p>
			<ol class="steps small">
				<li>Buka <a href={SSCASN_FORMASI_URL} target="_blank" rel="noopener">daftar formasi SSCASN</a>.</li>
				<li>Pilih jenis pengadaan, instansi, lalu cari berdasarkan jurusan pendidikanmu.</li>
				<li>Catat jabatan, lokasi, dan syarat khusus sebelum mendaftar.</li>
			</ol>
		</div>
	</section>
{/if}

<section class="popular">
	<div class="panel-head plain">
		<h2>Jabatan populer</h2>
		<span class="small muted">Gambaran umum. Syarat pasti mengikuti pengumuman tiap instansi.</span>
	</div>
	<div class="pop-grid">
		{#each JABATAN_POPULER as j (j.id)}
			<article class="pop panel" class:open={open === j.id}>
				<svg class="fig iso-art" viewBox="-40 -150 80 160" aria-hidden="true"><Officer r={roleOf(j.ilustrasi)} /></svg>
				<div class="pop-body">
					<h3>{j.nama}</h3>
					<p class="small">{j.ringkas}</p>
					{#if open === j.id}
						<dl class="small">
							<dt>Pendidikan</dt><dd>{j.pendidikan}</dd>
							<dt>Instansi</dt><dd>{j.instansi}</dd>
						</dl>
					{/if}
					<div class="pop-acts">
						<button type="button" class="link" onclick={() => (open = open === j.id ? null : j.id)} aria-expanded={open === j.id}>{open === j.id ? 'Tutup' : 'Syarat umum'}</button>
						{#if hasData}<a href="/formasi?q={encodeURIComponent(j.kunci)}">Cari formasi →</a>{/if}
					</div>
				</div>
			</article>
		{/each}
	</div>
</section>

<p class="note small muted">
	Data di halaman ini disusun dari pengumuman resmi untuk membantu belajar dan bisa tertinggal dari pembaruan terakhir. Selalu pastikan di
	<a href={SSCASN_FORMASI_URL} target="_blank" rel="noopener">sscasn.bkn.go.id</a> sebelum mendaftar.
</p>

<style>
	.tiles { margin-bottom: 16px; }
	.tile strong.date { font-size: 1.15rem; }
	.search { padding: 16px; margin-bottom: 14px; }
	.main { display: flex; gap: 8px; }
	.main input { flex: 1; }
	.filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; margin-top: 12px; }
	.filters label { font-size: 0.8rem; color: var(--muted); margin: 0; }
	.filters input, .filters select { margin-top: 4px; padding: 7px 10px; font-size: 0.9rem; color: var(--text); }

	.result-head { display: flex; justify-content: space-between; align-items: center; margin: 4px 2px 10px; font-size: 0.92rem; }
	.result-head a { font-weight: 600; font-size: 0.88rem; }
	.list { display: grid; gap: 10px; }
	.item {
		display: flex; justify-content: space-between; gap: 16px; padding: 14px 16px; color: var(--text); text-decoration: none !important;
		background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
	}
	.item-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
	.jab { font-size: 1rem; }
	.ins { color: var(--muted); font-size: 0.9rem; }
	.meta { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 6px; font-size: 0.84rem; color: var(--muted); }
	.meta span + span::before { content: '·'; margin-right: 14px; margin-left: -8px; opacity: 0.6; }
	.item-side { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; flex-shrink: 0; text-align: right; }
	.need { font-size: 0.85rem; color: var(--muted); }
	.need strong { font-size: 1.1rem; color: var(--text); font-variant-numeric: tabular-nums; }
	.tags { display: flex; gap: 6px; }
	.empty { text-align: center; padding: 28px; }
	.empty p { margin: 6px 0 0; }
	.pager { display: flex; justify-content: space-between; align-items: center; margin-top: 14px; }

	.intro h2 { margin: 0 0 6px; font-size: 1.15rem; }
	.intro p { margin: 0 0 10px; max-width: 70ch; }
	.steps { margin: 0; padding-left: 20px; }
	.steps li { margin: 3px 0; }

	.popular { margin-top: 28px; }
	.plain { margin-bottom: 12px; flex-wrap: wrap; }
	.pop-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }
	.pop { display: flex; gap: 12px; padding: 14px; box-shadow: none; }
	.fig { width: 56px; height: 112px; flex-shrink: 0; border-radius: 10px; background: var(--surface-2); padding-top: 6px; }
	.pop-body { min-width: 0; display: flex; flex-direction: column; }
	.pop h3 { margin: 2px 0 4px; font-size: 1rem; }
	.pop p { margin: 0; color: var(--muted); }
	dl { margin: 10px 0 0; display: grid; gap: 2px; }
	dt { font-weight: 700; font-size: 0.78rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; margin-top: 6px; }
	dd { margin: 0; }
	.pop-acts { display: flex; gap: 14px; margin-top: auto; padding-top: 10px; font-size: 0.86rem; font-weight: 600; }
	.link { background: none; border: 0; padding: 0; font: inherit; color: var(--primary); cursor: pointer; }
	.note { margin-top: 24px; max-width: 80ch; }

	@media (max-width: 640px) {
		.item { flex-direction: column; gap: 8px; }
		.item-side { flex-direction: row; align-items: center; justify-content: space-between; text-align: left; flex-wrap: wrap; }
	}
</style>
