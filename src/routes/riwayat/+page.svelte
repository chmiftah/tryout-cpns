<script lang="ts">
	import ScoreChart from '#lib/components/ScoreChart.svelte';
	import { fmtDate } from '#lib/format.ts';
	import { CATEGORY_INFO, type CategoryKey } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const isTryout = $derived(data.kind === 'tryout');
	const points = $derived(
		[...data.rows].reverse().map((r) => ({
			label: fmtDate(r.finished_at), total: r.total, twk: r.score_twk, tiu: r.score_tiu, tkp: r.score_tkp
		}))
	);
	const best = $derived(data.rows.length ? Math.max(...data.rows.map((r) => r.total)) : null);
	const CATS: CategoryKey[] = ['TWK', 'TIU', 'TKP'];
	const day = (ms: number) => new Date(ms).toLocaleDateString('id-ID', { day: '2-digit' });
	const mon = (ms: number) => new Date(ms).toLocaleDateString('id-ID', { month: 'short' });
	const time = (ms: number) => new Date(ms).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
	const scoreOf = (r: (typeof data.rows)[number], c: CategoryKey) => (c === 'TWK' ? r.score_twk : c === 'TIU' ? r.score_tiu : r.score_tkp);
</script>

<svelte:head><title>Riwayat Nilai · TryoutCPNS</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>Riwayat nilai</h1>
		<p>Semua hasil latihan dan kuismu. Buka salah satu untuk melihat pembahasan dan saran belajar.</p>
	</div>
	<nav class="chips" aria-label="Jenis riwayat">
		<a class="chip" class:on={isTryout} href="?jenis=tryout">Latihan ujian</a>
		<a class="chip" class:on={!isTryout} href="?jenis=quiz">Kuis &amp; latihan ulang</a>
	</nav>
</header>

<section class="tiles">
	<div class="tile"><strong>{data.rows.length}</strong><span>{isTryout ? 'Latihan' : 'Kuis'} dikerjakan</span></div>
	<div class="tile"><strong>{best ?? '—'}</strong><span>Nilai tertinggi</span></div>
	{#each CATS as c (c)}
		<div class="tile">
			<strong>{c === 'TWK' ? (data.summary.twk ?? '—') : c === 'TIU' ? (data.summary.tiu ?? '—') : (data.summary.tkp ?? '—')}</strong>
			<span>Rata-rata {CATEGORY_INFO[c].name}</span>
		</div>
	{/each}
</section>

{#if isTryout && data.rows.length}
	<section class="panel chart">
		<div class="panel-head"><h2>Grafik nilai total</h2><span class="small muted">{data.rows.length} latihan terakhir</span></div>
		<ScoreChart {points} />
	</section>
{/if}

<section class="list">
	{#each data.rows as r (r.id)}
		<div class="result panel">
			<span class="date">
				<b>{day(r.finished_at)}</b>
				<span>{mon(r.finished_at)}</span>
			</span>
			<span class="info">
				<a class="title" href="/hasil/{r.id}">{r.title}</a>
				<span class="meta">
					<span class="small muted">Selesai pukul {time(r.finished_at)}</span>
					{#if isTryout}<span class="pill {r.passed ? 'ok' : 'warn'}">{r.passed ? 'Lulus' : 'Belum lulus'}</span>{/if}
				</span>
			</span>
			<span class="scores">
				{#each CATS as c (c)}
					{#if scoreOf(r, c) > 0 || isTryout}
						<span class="sc"><span class="lbl"><i class="dot {c}"></i>{c}</span><b>{scoreOf(r, c)}</b></span>
					{/if}
				{/each}
				<span class="sc total"><span class="lbl">Total</span><b>{r.total}</b></span>
			</span>
			<span class="acts">
				<a class="btn sm secondary" href="/hasil/{r.id}">Pembahasan</a>
				{#if isTryout}<a class="btn sm" href="/hasil/{r.id}/analisis">Analisis</a>{/if}
			</span>
		</div>
	{:else}
		<div class="empty panel">
			<p><strong>Belum ada riwayat.</strong></p>
			<p class="muted small">{isTryout ? 'Kerjakan latihan ujian pertamamu untuk melihat nilai di sini.' : 'Baca materi lalu coba kuis singkatnya.'}</p>
			<a class="btn" href={isTryout ? '/tryout' : '/belajar'}>{isTryout ? 'Pilih latihan ujian' : 'Buka materi'}</a>
		</div>
	{/each}
</section>

<style>
	.tiles { margin-bottom: 18px; }
	.chart { margin-bottom: 18px; }
	.list { display: grid; gap: 10px; }
	.result { display: flex; align-items: center; gap: 20px; padding: 14px 18px; color: var(--text); }
	.title { font-weight: 700; color: var(--text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.title:hover { color: var(--primary); }
	.date {
		flex: none; width: 56px; height: 60px; border-radius: 12px; display: flex; flex-direction: column; align-items: center; justify-content: center;
		background: var(--surface-2); color: var(--text); line-height: 1.1;
	}
	.date b { font-size: 1.4rem; }
	.date span { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; }
	.info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
	.meta { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
	.meta .pill { font-size: 0.75rem; padding: 2px 8px; }

	.scores { display: flex; flex: none; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
	.sc { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-width: 64px; padding: 8px 10px; }
	.sc + .sc { border-left: 1px solid var(--border); }
	.sc .lbl { display: flex; align-items: center; gap: 5px; font-size: 0.72rem; font-weight: 700; color: var(--muted); }
	.sc b { font-size: 1.05rem; font-variant-numeric: tabular-nums; line-height: 1.2; }
	.sc.total { background: var(--surface-2); min-width: 72px; }
	.sc.total b { font-size: 1.25rem; }
	.dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; }
	.dot.TWK { background: var(--twk); }
	.dot.TIU { background: var(--tiu); }
	.dot.TKP { background: var(--tkp); }

	.acts { display: flex; gap: 8px; flex: none; }
	.acts .btn { min-width: 112px; justify-content: center; }
	.empty { text-align: center; padding: 36px 16px; }
	.empty p { margin: 6px 0; }
	.empty .btn { margin-top: 10px; }

	@media (max-width: 1100px) {
		.result { flex-wrap: wrap; }
		.info { flex-basis: calc(100% - 76px); }
		.scores { order: 3; }
		.acts { order: 4; margin-left: auto; }
	}
	@media (max-width: 640px) {
		.result { gap: 12px; padding: 12px; }
		.date { width: 48px; height: 54px; }
		.info { flex-basis: calc(100% - 60px); }
		.scores { width: 100%; }
		.sc { flex: 1; min-width: 0; }
		.acts { width: 100%; }
		.acts .btn { flex: 1; min-width: 0; }
	}
</style>
