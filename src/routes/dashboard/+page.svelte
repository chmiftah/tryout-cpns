<script lang="ts">
	import EventCard from '#lib/components/EventCard.svelte';
	import ScoreChart from '#lib/components/ScoreChart.svelte';
	import { fmtDate } from '#lib/format.ts';
	import { CATEGORY_INFO, type CategoryKey } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	type Recent = { id: number; title: string; kind: string; total: number; passed: number; finished_at: number };
	type Ongoing = { id: number; title: string; deadline: number; opened: number };
	type Pkg = { id: number; name: string; description: string; duration_min: number; n_twk: number; n_tiu: number; n_tkp: number; mode: string; category: string };
	const recent = $derived(data.recent as unknown as Recent[]);
	const ongoing = $derived(data.ongoing as unknown as Ongoing[]);
	const packages = $derived(data.packages as unknown as Pkg[]);
	const isNew = $derived(data.stats.count === 0 && recent.length === 0 && ongoing.length === 0);
	const totalOf = (p: Pkg) => p.n_twk + p.n_tiu + p.n_tkp;
	// Paket dengan soal paling sedikit sebagai latihan pertama.
	// Latihan pertama: paket latihan singkat acak; bila tidak ada, paket acak terkecil.
	const starter = $derived(
		[...packages].filter((p) => p.mode !== 'tetap').sort((a, b) => (a.category === 'latihan' ? 0 : 1) - (b.category === 'latihan' ? 0 : 1) || totalOf(a) - totalOf(b))[0]
	);
	const points = $derived(
		data.chart.map((c) => ({
			label: new Date(c.finished_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
			total: c.total, twk: c.score_twk, tiu: c.score_tiu, tkp: c.score_tkp
		}))
	);
	const lastTryout = $derived(recent.find((r) => r.kind === 'tryout'));
	const firstName = $derived((data.user?.name ?? '').split(' ')[0]);
	const CATS: CategoryKey[] = ['TWK', 'TIU', 'TKP'];
</script>

<svelte:head><title>Beranda · TryoutCPNS</title></svelte:head>

<!-- ======= Kepala halaman + aksi utama ======= -->
<header class="page-hero">
	<div>
		<h1>Halo, {firstName}</h1>
		<p>
			{#if isNew}Mulai dengan latihan singkat untuk mengetahui posisimu, lalu pelajari bagian yang masih lemah.
			{:else if ongoing.length}Kamu punya latihan yang belum selesai.
			{:else}Ringkasan latihan dan perkembangan nilaimu.{/if}
		</p>
	</div>
	<div class="actions">
		{#if ongoing.length}
			<a class="btn lg" href="/tryout/{ongoing[0].id}">{ongoing[0].opened ? 'Lanjutkan' : 'Mulai'}: {ongoing[0].title}</a>
		{:else if isNew && starter}
			<form method="POST" action="/tryout?/start">
				<input type="hidden" name="package_id" value={starter.id} />
				<button class="btn lg">Mulai latihan pertama</button>
			</form>
		{:else}
			<a class="btn lg" href="/tryout">Mulai latihan</a>
		{/if}
		<a class="btn lg secondary" href="/belajar">Buka materi</a>
	</div>
</header>

{#if data.event}
	<section class="event" aria-label="Tryout akbar berikutnya">
		<div class="ev-head"><h2>Tryout Akbar</h2><a href="/akbar">Semua jadwal</a></div>
		<EventCard e={data.event} premium={data.premium} />
	</section>
{/if}

<section class="daily" aria-label="Tugas hari ini">
	<a class="daily-card" href={data.flash.due ? '/flashcard/hari-ini' : '/flashcard'}>
		<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 7h12v13H4zM8 4h12v13" /></svg></span>
		<div>
			<strong>
				{#if data.flash.due}{data.flash.due} kartu flashcard perlu diulang{:else if data.flash.seen}Flashcard: {data.flash.known} kartu dikuasai{:else}Hafalkan dengan flashcard{/if}
			</strong>
			<span>
				{#if data.flash.due}Ulang hari ini agar hafalan pasal dan istilahmu tidak hilang.{:else if data.flash.seen}Tidak ada kartu jatuh tempo. Tambah kartu baru dari dek lain.{:else}{data.flash.total} kartu pasal UUD, sejarah, dan kosakata siap dihafal.{/if}
			</span>
		</div>
		<span class="cta">{data.flash.due ? 'Ulang' : 'Buka'} →</span>
	</a>
	{#if data.wrongPending > 0}
		<a class="daily-card" href="/soal-salah">
			<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" /></svg></span>
			<div><strong>{data.wrongPending} soal salah menunggu dilatih</strong><span>Latih sampai benar 2 kali berturut-turut.</span></div>
			<span class="cta">Latih →</span>
		</a>
	{/if}
</section>

{#if isNew}
	<!-- ======= Langkah untuk pengguna baru ======= -->
	<ol class="steps">
		<li><b>1</b><div><strong>Kerjakan latihan singkat</strong><span>{starter ? `${totalOf(starter)} soal, ${starter.duration_min} menit.` : ''} Waktu baru berjalan setelah kamu siap.</span></div></li>
		<li><b>2</b><div><strong>Baca nilai & pembahasan</strong><span>Lihat jawaban yang benar beserta alasannya.</span></div></li>
		<li><b>3</b><div><strong>Pelajari bagian yang lemah</strong><span>Aplikasi menyarankan materi yang perlu dibaca.</span></div></li>
	</ol>
{:else}
	<!-- ======= Statistik ======= -->
	<section class="tiles">
		<div class="tile"><span>Latihan selesai</span><strong>{data.stats.count}</strong></div>
		<div class="tile"><span>Nilai tertinggi</span><strong>{data.stats.best ?? '—'}</strong></div>
		<div class="tile"><span>Rata-rata nilai</span><strong>{data.stats.avg ?? '—'}</strong></div>
		<div class="tile"><span>Kali lulus batas nilai</span><strong>{data.stats.passed ?? 0}</strong></div>
		{#if lastTryout}
			<a class="tile last" href="/hasil/{lastTryout.id}">
				<span>Nilai latihan terakhir</span>
				<strong>{lastTryout.total}</strong>
				<em class:ok={lastTryout.passed}>{lastTryout.passed ? 'Lulus' : 'Belum lulus'} &middot; lihat pembahasan</em>
			</a>
		{/if}
	</section>

	<!-- ======= Grafik + kekuatan ======= -->
	<section class="split">
		<div class="panel">
			<div class="panel-head"><h2>Perkembangan nilai</h2><a href="/riwayat">Riwayat lengkap</a></div>
			<ScoreChart {points} />
		</div>
		<div class="panel">
			<div class="panel-head"><h2>Nilai per bagian</h2></div>
			{#if data.parts.TWK === null}
				<p class="muted small">Selesaikan satu latihan ujian untuk melihat bagian terkuat dan terlemahmu.</p>
			{:else}
				<p class="muted small hint">Rata-rata nilaimu dibanding batas lulus. 100% berarti tepat di batas.</p>
				<ul class="parts">
					{#each CATS as c (c)}
						{@const v = data.parts[c] ?? 0}
						<li>
							<div class="row between small"><span>{CATEGORY_INFO[c].name}</span><b class:good={v >= 100}>{v}%</b></div>
							<div class="track"><i class:good={v >= 100} style="width:{Math.min(100, v / 1.5)}%"></i><span class="mark" title="Batas lulus"></span></div>
						</li>
					{/each}
				</ul>
			{/if}
		</div>
	</section>
{/if}

<!-- ======= Saran, paket, aktivitas ======= -->
<section class="split">
	<div class="stack-col">
		{#if data.nextMaterial}
			{@const m = data.nextMaterial}
			<a class="suggest panel hover-lift {m.category}" href="/belajar/{m.slug}">
				<span class="label">Saran belajar &middot; {CATEGORY_INFO[m.category].name}</span>
				<strong>{m.title}</strong>
				<span class="muted small">{m.summary}</span>
				<span class="link">{m.best === null ? 'Baca materi' : 'Ulangi materi ini'}</span>
			</a>
		{/if}

		<div class="panel">
			<div class="panel-head"><h2>Paket latihan</h2><a href="/tryout">Semua paket</a></div>
			<ul class="pkgs">
				{#each packages as p (p.id)}
					<li>
						<a href="/tryout">
							<span class="pkg-body">
								<strong>{p.name}</strong>
								<span class="muted small">{p.category === 'latihan' ? 'Latihan singkat' : 'Tryout'}{p.mode === 'tetap' ? ' · soal sama untuk semua' : ''}</span>
							</span>
							<span class="pkg-num">{totalOf(p)} soal &middot; {p.duration_min} menit</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="panel">
		<div class="panel-head"><h2>Aktivitas terbaru</h2>{#if recent.length}<a href="/riwayat">Lihat semua</a>{/if}</div>
		{#if recent.length === 0}
			<p class="muted small">Belum ada aktivitas. Hasil latihan dan kuismu akan muncul di sini.</p>
		{:else}
			<ul class="activity">
				{#each recent as r (r.id)}
					<li>
						<a href="/hasil/{r.id}">
							<span class="act-body">
								<strong>{r.title}</strong>
								<span class="muted small">{r.kind === 'tryout' ? 'Latihan ujian' : 'Kuis'} &middot; {fmtDate(r.finished_at)}</span>
							</span>
							<span class="act-score">
								<b>{r.total}</b>
								{#if r.kind === 'tryout'}<span class="pill {r.passed ? 'ok' : 'warn'}">{r.passed ? 'Lulus' : 'Belum lulus'}</span>{/if}
							</span>
						</a>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</section>

<style>
	.daily { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 12px; margin-bottom: 18px; }
	.daily-card { display: flex; align-items: center; gap: 14px; padding: 14px 18px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface); color: var(--text); text-decoration: none !important; }
	.daily-card:hover { border-color: var(--primary); }
	.daily-card .ic { flex: none; width: 40px; height: 40px; border-radius: 10px; display: grid; place-items: center; background: var(--primary-soft); color: var(--primary); }
	.daily-card div { display: flex; flex-direction: column; min-width: 0; }
	.daily-card div span { color: var(--muted); font-size: 0.88rem; }
	.daily-card .cta { margin-left: auto; font-weight: 700; color: var(--primary); white-space: nowrap; }
	.event { margin-bottom: 18px; }
	.ev-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
	.ev-head h2 { margin: 0; font-size: 1.05rem; }
	.ev-head a { font-weight: 700; font-size: 0.9rem; }
	.actions { display: flex; gap: 8px; flex-wrap: wrap; }
	.actions form { display: contents; }
	.btn.lg { padding: 11px 18px; }

	/* Langkah pengguna baru */
	.steps { list-style: none; padding: 0; margin: 0 0 18px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
	.steps li { display: flex; gap: 12px; padding: 16px; border: 1px solid var(--border); border-radius: 10px; background: var(--surface); }
	.steps b { flex: none; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; font-size: 0.85rem; border: 1.5px solid var(--primary); color: var(--primary); }
	.steps div { display: flex; flex-direction: column; gap: 2px; }
	.steps span { color: var(--muted); font-size: 0.88rem; }

	.tiles { margin-bottom: 18px; }
	.tile span { order: -1; }
	.last { text-decoration: none !important; color: var(--text); border-color: color-mix(in srgb, var(--primary) 30%, var(--border)); }
	.last:hover { border-color: var(--primary); }
	.last em { font-style: normal; font-size: 0.8rem; color: var(--warning); font-weight: 600; }
	.last em.ok { color: var(--success); }

	.split { display: grid; grid-template-columns: 1.6fr 1fr; gap: 18px; margin-bottom: 18px; align-items: start; }
	.stack-col { display: flex; flex-direction: column; gap: 18px; }
	.split > * { min-width: 0; }

	/* Nilai per bagian */
	.hint { margin: -6px 0 14px; }
	.parts { list-style: none; padding: 0; margin: 0; display: grid; gap: 16px; }
	.parts b { color: var(--warning); font-variant-numeric: tabular-nums; }
	.parts b.good { color: var(--success); }
	.track { position: relative; height: 6px; border-radius: 6px; background: var(--surface-2); margin-top: 6px; }
	.track i { display: block; height: 100%; border-radius: 6px; background: var(--warning); }
	.track i.good { background: var(--success); }
	.track .mark { position: absolute; top: -3px; bottom: -3px; left: calc(100% / 1.5); width: 2px; background: var(--text); opacity: 0.5; }

	/* Saran materi */
	.suggest { --c: var(--primary); display: flex; flex-direction: column; gap: 4px; color: var(--text); text-decoration: none !important; border-left: 3px solid var(--c); }
	.suggest.TWK { --c: var(--twk); }
	.suggest.TIU { --c: var(--tiu); }
	.suggest.TKP { --c: var(--tkp); }
	.suggest .label { font-size: 0.78rem; font-weight: 700; color: var(--c); }
	.suggest strong { font-size: 1.05rem; }
	.link { color: var(--primary); font-weight: 600; font-size: 0.9rem; margin-top: 6px; }

	/* Paket */
	.pkgs, .activity { list-style: none; padding: 0; margin: 0; }
	.pkgs li + li, .activity li + li { border-top: 1px solid var(--border); }
	.pkgs a, .activity a { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 0; color: var(--text); text-decoration: none !important; }
	.pkgs a:hover strong, .activity a:hover strong { color: var(--primary); }
	.pkg-body, .act-body { display: flex; flex-direction: column; min-width: 0; }
	.pkg-num { font-size: 0.85rem; color: var(--muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
	.act-body strong { font-size: 0.93rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.act-score { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
	.act-score b { font-size: 1.1rem; font-variant-numeric: tabular-nums; }

	@media (max-width: 960px) { .split { grid-template-columns: minmax(0, 1fr); } }
	@media (max-width: 640px) {
		.steps { grid-template-columns: 1fr; }
		.actions, .actions .btn, .actions form .btn { width: 100%; }
		.pkg-num { display: none; }
	}
</style>
