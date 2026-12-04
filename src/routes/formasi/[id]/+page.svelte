<script lang="ts">
	import { fmtDay, fmtRp } from '#lib/format.ts';
	import { SSCASN_FORMASI_URL, namaSeleksi, rapikan as R } from '#lib/formasi-populer.ts';
	import Seo from '#lib/components/Seo.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const raw = $derived(data.formasi);
	// Data BKN umumnya huruf besar semua; dirapikan untuk tampilan.
	const f = $derived({ ...raw, jabatan: R(raw.jabatan), instansi: R(raw.instansi), lokasi: R(raw.lokasi), pendidikan: R(raw.pendidikan) });
	const seleksi = $derived(namaSeleksi(raw.seleksi, raw.tahun));
	const gaji = $derived(
		f.gaji_min && f.gaji_max ? `${fmtRp(f.gaji_min)} – ${fmtRp(f.gaji_max)}` : f.gaji_min ? `mulai ${fmtRp(f.gaji_min)}` : f.gaji_max ? `hingga ${fmtRp(f.gaji_max)}` : null
	);
	const usia = $derived(
		f.usia_min && f.usia_max ? `${f.usia_min}–${f.usia_max} tahun` : f.usia_max ? `maksimal ${f.usia_max} tahun` : f.usia_min ? `minimal ${f.usia_min} tahun` : null
	);
	const pendidikan = $derived(f.pendidikan.split(/\s*;\s*/).filter(Boolean));
</script>

<Seo
	title={`Formasi ${f.jabatan}, ${f.instansi} (${seleksi}) | TryoutCPNS`}
	description={[`Formasi ${f.jabatan} di ${f.instansi}${f.lokasi ? `, ${f.lokasi}` : ''}.`, f.kebutuhan !== null ? `Kebutuhan ${f.kebutuhan} orang.` : '', pendidikan.length ? `Pendidikan: ${pendidikan.slice(0, 3).join(', ')}${pendidikan.length > 3 ? ', dan lainnya' : ''}.` : '', 'Lihat syarat dan siapkan SKD-mu.'].filter(Boolean).join(' ')}
	url={`${data.origin}/formasi/${f.id}`}
	type="article"
	jsonLd={[{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
		{ '@type': 'ListItem', position: 1, name: 'Formasi CPNS', item: `${data.origin}/formasi` },
		{ '@type': 'ListItem', position: 2, name: f.jabatan, item: `${data.origin}/formasi/${f.id}` }
	] }]}
/>

<a href="/formasi" class="small back">← Cari formasi</a>

<header class="head">
	<div class="tags">
		<span class="pill">{seleksi}</span>
		{#if f.jenis}<span class="pill" class:warn={f.jenis !== 'UMUM'}>{f.jenis}</span>{/if}
	</div>
	<h1>{f.jabatan}</h1>
	<p class="muted">{f.instansi}{f.lokasi ? ` · ${f.lokasi}` : ''}</p>
</header>

<div class="layout">
	<section class="panel">
		<dl>
			{#if f.kebutuhan !== null}<div><dt>Kebutuhan</dt><dd class="big">{f.kebutuhan.toLocaleString('id-ID')} orang</dd></div>{/if}
			{#if gaji}<div><dt>Perkiraan gaji</dt><dd>{gaji}</dd></div>{/if}
			{#if usia}<div><dt>Batas usia</dt><dd>{usia}</dd></div>{/if}
			{#if f.lokasi}<div><dt>Lokasi</dt><dd>{f.lokasi}</dd></div>{/if}
		</dl>
		{#if pendidikan.length}
			<h2>Kualifikasi pendidikan</h2>
			<ul class="edu">{#each pendidikan as p (p)}<li>{p}</li>{/each}</ul>
		{/if}
		{#if f.syarat}
			<h2>Syarat khusus</h2>
			<p class="pre">{f.syarat}</p>
		{/if}
	</section>

	<aside class="side">
		<div class="panel cta">
			<strong>Mau lolos formasi ini?</strong>
			<p class="small muted">Semua formasi melewati SKD yang sama: TWK, TIU, dan TKP. Latih nilaimu sampai aman di atas ambang batas.</p>
			<a class="btn" href={data.loggedIn ? '/tryout' : '/register'}>{data.loggedIn ? 'Mulai latihan SKD' : 'Daftar gratis & latihan SKD'}</a>
		</div>
		<div class="panel src small">
			<div><span class="muted">Sumber:</span> {f.sumber || 'Pengumuman resmi'}{f.tanggal_sumber ? `, per ${fmtDay(f.tanggal_sumber)}` : ''}</div>
			{#if f.tautan}<a href={f.tautan} target="_blank" rel="noopener nofollow">Lihat pengumuman ↗</a>{/if}
			<a href={SSCASN_FORMASI_URL} target="_blank" rel="noopener">Cek di SSCASN ↗</a>
			<p class="muted">Pastikan data di portal resmi sebelum mendaftar; rincian bisa berubah.</p>
		</div>
	</aside>
</div>

<style>
	.back { display: inline-block; margin-bottom: 10px; }
	.head { margin-bottom: 18px; }
	.head h1 { margin: 8px 0 4px; font-size: clamp(1.4rem, 3vw, 1.8rem); }
	.head p { margin: 0; }
	.tags { display: flex; gap: 6px; flex-wrap: wrap; }
	.layout { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 16px; align-items: start; }
	dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 14px; margin: 0 0 6px; }
	dt { font-size: 0.78rem; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; }
	dd { margin: 2px 0 0; font-weight: 600; }
	dd.big { font-size: 1.3rem; }
	h2 { font-size: 1rem; margin: 20px 0 8px; }
	.edu { margin: 0; padding-left: 18px; }
	.edu li { margin: 3px 0; }
	.pre { white-space: pre-line; margin: 0; }
	.side { display: grid; gap: 12px; }
	.cta { display: flex; flex-direction: column; gap: 6px; border-color: color-mix(in srgb, var(--primary) 35%, var(--border)); }
	.cta p { margin: 0 0 6px; }
	.src { display: flex; flex-direction: column; gap: 6px; box-shadow: none; }
	.src a { font-weight: 600; }
	.src p { margin: 4px 0 0; }
	@media (max-width: 800px) { .layout { grid-template-columns: 1fr; } }
</style>
