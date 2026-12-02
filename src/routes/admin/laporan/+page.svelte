<script lang="ts">
	import { fmtDate } from '#lib/format.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const q = $derived(data.pid ? `?paket=${data.pid}` : '');
	const s = $derived(data.summary);
</script>

<svelte:head><title>Laporan · Admin</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>Laporan</h1>
		<p>Rekap hasil latihan ujian peserta. File CSV bisa dibuka di Excel atau Google Sheets.</p>
	</div>
	<div class="dl">
		<a class="btn" href="/admin/laporan/peserta.csv{q}" download>Unduh rekap peserta</a>
		<a class="btn secondary" href="/admin/laporan/hasil.csv{q}" download>Unduh semua hasil</a>
	</div>
</header>

<nav class="chips tabs" aria-label="Pilih paket">
	<a class="chip" class:on={!data.pid} href="/admin/laporan">Semua paket</a>
	{#each data.packages as p (p.id)}
		<a class="chip" class:on={data.pid === p.id} href="?paket={p.id}">{p.name}</a>
	{/each}
</nav>

<section class="tiles">
	<div class="tile"><span>Peserta</span><strong>{s.participants}</strong></div>
	<div class="tile"><span>Latihan selesai</span><strong>{s.attempts}</strong></div>
	<div class="tile"><span>Rata-rata nilai</span><strong>{s.avgTotal ?? '—'}</strong></div>
	<div class="tile"><span>Tingkat lulus</span><strong>{s.passRate ?? '—'}{s.passRate !== null ? '%' : ''}</strong></div>
	<div class="tile"><span>Rata-rata TWK / TIU / TKP</span><strong class="trio">{s.twk ?? '—'} / {s.tiu ?? '—'} / {s.tkp ?? '—'}</strong></div>
</section>

<section class="panel table-wrap tbl">
	<div class="panel-head pad"><h2>Rekap per peserta</h2><span class="small muted">Diurutkan dari nilai terbaik</span></div>
	<table>
		<thead><tr><th>#</th><th>Peserta</th><th class="num">Latihan</th><th class="num">Terbaik</th><th class="num">Rata-rata</th><th class="num">Kali lulus</th><th>Terakhir</th><th></th></tr></thead>
		<tbody>
			{#each data.people as p, i (p.user_id)}
				<tr>
					<td class="muted">{i + 1}</td>
					<td><strong>{p.name}</strong><span class="small muted block">{p.email}</span></td>
					<td class="num">{p.count}</td>
					<td class="num"><b>{p.best}</b></td>
					<td class="num">{p.avg}</td>
					<td class="num">{p.passed}</td>
					<td class="small muted">{fmtDate(p.last)}</td>
					<td><a class="btn sm secondary" href="/admin/users/{p.user_id}">Detail</a></td>
				</tr>
			{:else}
				<tr><td colspan="8" class="muted empty">Belum ada peserta yang menyelesaikan latihan.</td></tr>
			{/each}
		</tbody>
	</table>
</section>

<section class="panel table-wrap tbl">
	<div class="panel-head pad"><h2>Hasil terbaru</h2><span class="small muted">20 terakhir</span></div>
	<table>
		<thead><tr><th>Tanggal</th><th>Peserta</th><th>Paket</th><th class="num">TWK</th><th class="num">TIU</th><th class="num">TKP</th><th class="num">Total</th><th>Status</th></tr></thead>
		<tbody>
			{#each data.recent as r (r.attempt_id)}
				<tr>
					<td class="small muted nowrap">{fmtDate(r.finished_at)}</td>
					<td><a href="/admin/users/{r.user_id}">{r.name}</a></td>
					<td class="small">{r.title}</td>
					<td class="num">{r.score_twk}</td>
					<td class="num">{r.score_tiu}</td>
					<td class="num">{r.score_tkp}</td>
					<td class="num"><a href="/hasil/{r.attempt_id}"><b>{r.total}</b></a></td>
					<td><span class="st" class:ok={r.passed}>{r.passed ? 'Lulus' : 'Belum lulus'}</span></td>
				</tr>
			{:else}
				<tr><td colspan="8" class="muted empty">Belum ada data.</td></tr>
			{/each}
		</tbody>
	</table>
</section>

<style>
	.dl { display: flex; gap: 8px; flex-wrap: wrap; }
	.tabs { margin-bottom: 16px; overflow-x: auto; flex-wrap: nowrap; padding-bottom: 4px; }
	.tiles { margin-bottom: 18px; }
	.tile span { order: -1; }
	.trio { font-size: 1.25rem !important; }
	.tbl { padding: 0; margin-bottom: 18px; overflow: hidden; }
	.block { display: block; }
	.pad { padding: 16px 16px 0; }
	th { background: var(--surface-2); }
	th, td { padding: 11px 14px; vertical-align: middle; }
	.num { text-align: right; font-variant-numeric: tabular-nums; }
	.nowrap { white-space: nowrap; }
	.st { font-size: 0.82rem; font-weight: 600; color: var(--warning); }
	.st.ok { color: var(--success); }
	.empty { text-align: center; padding: 28px; }
</style>
