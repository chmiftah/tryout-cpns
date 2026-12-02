<script lang="ts">
	import { fmtDate, fmtShort } from '#lib/format.ts';
	import { CATEGORY_INFO } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const a = $derived(data.analysis);
	const t = $derived(a.timing);
	const m = $derived(a.mastery);
	const b = $derived(a.behavior);
	const c = $derived(a.comparison);

	// ---------- Grafik waktu per soal ----------
	const W = 900, H = 200, PAD = { l: 44, r: 8, t: 10, b: 24 };
	const maxT = $derived(Math.max(t.target * 2, ...t.series.map((s) => s.time), 1));
	const bw = $derived((W - PAD.l - PAD.r) / Math.max(1, t.series.length));
	const y = (v: number) => PAD.t + (1 - v / maxT) * (H - PAD.t - PAD.b);
	const ticks = $derived([0, 0.5, 1].map((f) => f * maxT));
	// Batas antar bagian (TWK | TIU | TKP) untuk label di bawah grafik.
	const sections = $derived(
		(['TWK', 'TIU', 'TKP'] as const)
			.map((cat) => {
				const idxs = t.series.map((s, i) => (s.category === cat ? i : -1)).filter((i) => i >= 0);
				return idxs.length ? { cat, from: idxs[0], to: idxs[idxs.length - 1] } : null;
			})
			.filter((s) => s !== null)
	);
	let hover = $state<number | null>(null);
	const delta = (v: number) => (v > 0 ? `+${v}` : `${v}`);
</script>

<svelte:head><title>Analisis · {data.attempt.title}</title></svelte:head>

{#if data.owner}
	<div class="alert viewing">Kamu melihat analisis milik <strong>{data.owner.name}</strong> sebagai admin. <a href="/admin/users/{data.owner.id}">Kembali ke laporan peserta</a></div>
{/if}

<header class="page-hero">
	<div>
		<h1>Analisis pengerjaan</h1>
		<p>{data.attempt.title} &middot; selesai {fmtDate(data.attempt.finished_at!)} &middot; nilai <b>{data.attempt.total}</b> ({data.attempt.passed ? 'lulus' : 'belum lulus'})</p>
	</div>
	<a class="btn secondary" href="/hasil/{data.attempt.id}">Lihat nilai & pembahasan</a>
</header>

<!-- ======= Kesimpulan ======= -->
<section class="panel tips">
	<h2>Kesimpulan & saran</h2>
	<ol>{#each a.tips as tip (tip)}<li>{tip}</li>{/each}</ol>
</section>

<!-- ======= 1. Waktu ======= -->
<section class="block">
	<h2>1. Manajemen waktu</h2>
	{#if !t.hasTiming}
		<p class="note">Rincian waktu per soal tidak tersedia untuk ujian ini karena dikerjakan sebelum fitur analisis aktif. Ujian berikutnya akan tercatat lengkap.</p>
	{/if}
	<div class="tiles">
		<div class="tile"><span>Waktu dipakai</span><strong>{fmtShort(t.used)}</strong><em>dari {fmtShort(t.limit)}</em></div>
		<div class="tile"><span>Sisa waktu saat selesai</span><strong>{fmtShort(t.remaining)}</strong><em class:bad={b.ranOut}>{b.ranOut ? 'waktu habis' : t.remaining > t.limit * 0.3 ? 'cukup banyak tersisa' : ''}</em></div>
		<div class="tile"><span>Rata-rata per soal</span><strong>{fmtShort(t.avg)}</strong><em class:bad={t.avg > t.target}>acuan {fmtShort(t.target)}</em></div>
		{#if t.hasTiming}
			<div class="tile"><span>Dijawab &lt; 10 detik</span><strong>{t.fast.count}</strong><em>{t.fast.count ? `${t.fast.correct} benar` : 'tidak ada'}</em></div>
		{/if}
	</div>

	{#if t.hasTiming}
		<div class="panel chart">
			<div class="panel-head">
				<h3>Waktu per soal</h3>
				<span class="legend small muted"><i class="sw benar"></i> benar <i class="sw salah"></i> salah <i class="sw kosong"></i> kosong <i class="sw line"></i> acuan</span>
			</div>
			<div class="chart-wrap">
				<svg viewBox="0 0 {W} {H}" role="img" aria-label="Grafik lama pengerjaan setiap soal">
					{#each ticks as v (v)}
						<line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} class="grid" />
						<text x={PAD.l - 6} y={y(v) + 4} text-anchor="end" class="tick">{Math.round(v / 1000)}s</text>
					{/each}
					{#each t.series as s, i (s.idx)}
						<rect
							x={PAD.l + i * bw + bw * 0.15}
							y={y(s.time)}
							width={Math.max(1, bw * 0.7)}
							height={Math.max(0, H - PAD.b - y(s.time))}
							class="bar {s.status}"
							class:hl={hover === i}
							role="presentation"
							onmouseenter={() => (hover = i)}
							onmouseleave={() => (hover = null)}
						/>
					{/each}
					<line x1={PAD.l} x2={W - PAD.r} y1={y(t.target)} y2={y(t.target)} class="target" />
					{#each sections as sct (sct.cat)}
						<text x={PAD.l + ((sct.from + sct.to + 1) / 2) * bw} y={H - 6} text-anchor="middle" class="sec">{sct.cat}</text>
						{#if sct.from > 0}<line x1={PAD.l + sct.from * bw} x2={PAD.l + sct.from * bw} y1={PAD.t} y2={H - PAD.b} class="divider" />{/if}
					{/each}
				</svg>
				{#if hover !== null}
					{@const s = t.series[hover]}
					<div class="tip" style="left:{((PAD.l + (hover + 0.5) * bw) / W) * 100}%">
						Soal {s.idx + 1} &middot; {s.category} &middot; {fmtShort(s.time)} &middot; {s.status}
					</div>
				{/if}
			</div>
		</div>

		<div class="two">
			<div class="panel table-wrap tbl">
				<table>
					<thead><tr><th>Bagian</th><th class="num">Waktu</th><th class="num">Per soal</th><th class="num">Porsi waktu</th><th class="num">Benar</th></tr></thead>
					<tbody>
						{#each t.perCat as pc (pc.cat)}
							<tr>
								<td>{CATEGORY_INFO[pc.cat].name} <span class="muted small">({pc.n} soal)</span></td>
								<td class="num">{fmtShort(pc.time)}</td>
								<td class="num" class:warn={pc.avg > t.target * 1.3}>{fmtShort(pc.avg)}</td>
								<td class="num">{pc.timePct}% <span class="muted small">/ {pc.countPct}% soal</span></td>
								<td class="num">{pc.correctPct}%</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			<div class="panel">
				<h3>Soal paling lama</h3>
				<ol class="slow">
					{#each t.slowest as s (s.idx)}
						<li>
							<span>Soal {s.idx + 1} <span class="muted small">· {s.category}{s.topic ? ` · ${s.topic}` : ''}</span></span>
							<b>{fmtShort(s.time)}</b>
							<span class="st {s.answered ? (s.correct ? 'ok' : 'bad') : 'muted'}">{s.answered ? (s.correct ? 'benar' : 'salah') : 'kosong'}</span>
						</li>
					{/each}
				</ol>
			</div>
		</div>
	{/if}
</section>

<!-- ======= 2. Penguasaan ======= -->
<section class="block">
	<h2>2. Penguasaan materi</h2>
	<div class="parts">
		{#each m.parts as p (p.cat)}
			<div class="panel part">
				<div class="row between"><strong>{CATEGORY_INFO[p.cat].name}</strong><span class="st {p.ok ? 'ok' : 'bad'}">{p.ok ? 'Lulus' : 'Belum lulus'}</span></div>
				<div class="big">{p.score}<small> / {p.max}</small>
					{#if m.trend}<span class="trend" class:up={m.trend[p.cat] > 0} class:down={m.trend[p.cat] < 0}>{delta(m.trend[p.cat])}</span>{/if}
				</div>
				<div class="track"><i class:good={p.ok} style="width:{(p.score / p.max) * 100}%"></i><span class="mark" style="left:{(p.pg / p.max) * 100}%"></span></div>
				<span class="small muted">Batas lulus {p.pg}</span>
			</div>
		{/each}
	</div>
	{#if m.trend}
		<p class="small muted">Angka kecil di samping nilai adalah perubahan dibanding <a href="/hasil/{m.trend.id}/analisis">latihan sebelumnya</a> di paket yang sama (total {delta(m.trend.total)}).</p>
	{/if}

	<div class="panel table-wrap tbl">
		<table>
			<thead><tr><th>Topik</th><th class="num">Soal</th><th class="w-bar">Penguasaan</th>{#if t.hasTiming}<th class="num">Rata-rata waktu</th>{/if}<th></th></tr></thead>
			<tbody>
				{#each m.topics as tp (tp.topic)}
					<tr>
						<td><span class="badge {tp.category}">{tp.category}</span> {tp.title}</td>
						<td class="num">{tp.n}</td>
						<td class="w-bar"><span class="pct" class:low={tp.pct < 50} class:high={tp.pct >= 70}>{tp.pct}%</span><span class="bar2"><i class:low={tp.pct < 50} class:high={tp.pct >= 70} style="width:{tp.pct}%"></i></span></td>
						{#if t.hasTiming}<td class="num">{fmtShort(tp.avgTime)}</td>{/if}
						<td class="right">{#if tp.slug && tp.pct < 70}<a class="btn sm secondary" href="/belajar/{tp.slug}">Pelajari</a>{/if}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>

<!-- ======= 3. Perilaku ======= -->
<section class="block">
	<h2>3. Perilaku mengerjakan</h2>
	{#if !b.hasTracking}
		<p class="note">Data penggantian jawaban tidak tersedia untuk ujian ini (dikerjakan sebelum fitur analisis aktif).</p>
	{/if}
	<div class="tiles">
		{#if b.hasTracking}
			<div class="tile"><span>Jawaban diganti</span><strong>{b.changed}</strong><em>soal</em></div>
			<div class="tile"><span>Salah jadi benar</span><strong class="ok">{b.wrongToRight}</strong><em>penggantian yang tepat</em></div>
			<div class="tile"><span>Benar jadi salah</span><strong class:bad={b.rightToWrong > 0}>{b.rightToWrong}</strong><em>penggantian yang keliru</em></div>
		{/if}
		<div class="tile"><span>Ditandai ragu</span><strong>{b.flagged}</strong><em>{b.flagged ? `${b.flaggedCorrect} akhirnya benar` : 'tidak ada'}</em></div>
		<div class="tile"><span>Tidak dijawab</span><strong class:bad={b.blank > 0}>{b.blank}</strong><em>{b.blank ? (b.ranOut ? 'karena waktu habis' : `${b.blankTail} di bagian akhir`) : 'semua dijawab'}</em></div>
	</div>
</section>

<!-- ======= 4. Perbandingan ======= -->
<section class="block">
	<h2>4. Dibanding peserta lain</h2>
	{#if c.others === 0}
		<p class="note">Belum ada peserta lain yang mengerjakan paket ini.</p>
	{:else}
		<div class="tiles">
			<div class="tile"><span>Posisimu</span><strong>{c.percentile}%</strong><em>lebih baik dari {c.percentile}% peserta</em></div>
			<div class="tile"><span>Nilaimu / rata-rata peserta</span><strong>{data.attempt.total} <small>/ {c.avgOthers}</small></strong><em>{c.others} peserta lain (nilai terbaik masing-masing)</em></div>
			{#if t.hasTiming && c.avgTimeOthers}
				<div class="tile"><span>Waktu per soal / peserta lain</span><strong>{fmtShort(t.avg)} <small>/ {fmtShort(c.avgTimeOthers)}</small></strong><em>{t.avg > c.avgTimeOthers ? 'lebih lambat' : 'lebih cepat'} dari rata-rata</em></div>
			{/if}
		</div>
	{/if}
</section>

<style>
	.viewing { background: var(--primary-soft); color: var(--text); margin-bottom: 16px; }
	.tips { border-left: 3px solid var(--primary); margin-bottom: 8px; }
	.tips h2 { font-size: 1.05rem; margin-bottom: 8px; }
	.tips ol { margin: 0; padding-left: 20px; display: grid; gap: 6px; }

	.block { margin-top: 32px; }
	.block > h2 { font-size: 1.2rem; margin-bottom: 12px; }
	h3 { font-size: 0.98rem; margin: 0 0 10px; }
	.note { margin: 0 0 12px; padding: 10px 14px; border-radius: 8px; background: var(--surface-2); color: var(--muted); font-size: 0.9rem; }
	.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin-bottom: 14px; }
	.tile span { order: -1; }
	.tile em { font-style: normal; font-size: 0.8rem; color: var(--muted); }
	.tile em.bad, .tile strong.bad, td.warn { color: var(--danger); }
	.tile strong.ok { color: var(--success); }
	.tile small { font-size: 0.9rem; color: var(--muted); font-weight: 500; }

	.chart { margin-bottom: 14px; }
	.legend { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
	.sw { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-left: 8px; }
	.sw.benar { background: var(--success); }
	.sw.salah { background: var(--danger); }
	.sw.kosong { background: var(--border); }
	.sw.line { height: 2px; background: var(--text); }
	.chart-wrap { position: relative; }
	svg { width: 100%; height: auto; display: block; }
	.grid { stroke: var(--border); }
	.tick, .sec { fill: var(--muted); font-size: 11px; }
	.sec { font-weight: 700; }
	.divider { stroke: var(--border); stroke-dasharray: 3 3; }
	.bar.benar { fill: var(--success); }
	.bar.salah { fill: var(--danger); }
	.bar.kosong { fill: var(--border); }
	.bar.hl { opacity: 0.7; }
	.target { stroke: var(--text); stroke-width: 1.5; stroke-dasharray: 5 4; opacity: 0.6; }
	.tip { position: absolute; top: 0; transform: translateX(-50%); background: var(--text); color: var(--bg); padding: 4px 8px; border-radius: 6px; font-size: 0.78rem; white-space: nowrap; pointer-events: none; }

	.two { display: grid; grid-template-columns: 1.3fr 1fr; gap: 14px; align-items: start; }
	.tbl { padding: 0; overflow: hidden; }
	th { background: var(--surface-2); }
	th, td { padding: 10px 14px; vertical-align: middle; }
	.num { text-align: right; font-variant-numeric: tabular-nums; }
	.right { text-align: right; }
	.slow { list-style: none; padding: 0; margin: 0; }
	.slow li { display: grid; grid-template-columns: 1fr auto 60px; gap: 10px; align-items: center; padding: 8px 0; border-top: 1px solid var(--border); font-size: 0.9rem; }
	.slow li:first-child { border-top: 0; }
	.st { font-size: 0.8rem; font-weight: 600; text-align: right; }
	.st.ok { color: var(--success); }
	.st.bad { color: var(--danger); }

	.parts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 10px; }
	.part { display: flex; flex-direction: column; gap: 6px; }
	.big { font-size: 1.6rem; font-weight: 800; font-variant-numeric: tabular-nums; }
	.big small { font-size: 0.9rem; color: var(--muted); font-weight: 500; }
	.trend { font-size: 0.85rem; font-weight: 700; margin-left: 8px; color: var(--muted); }
	.trend.up { color: var(--success); }
	.trend.down { color: var(--danger); }
	.track { position: relative; height: 6px; border-radius: 6px; background: var(--surface-2); }
	.track i { display: block; height: 100%; border-radius: 6px; background: var(--warning); }
	.track i.good { background: var(--success); }
	.track .mark { position: absolute; top: -3px; bottom: -3px; width: 2px; background: var(--text); opacity: 0.6; }
	.w-bar { width: 200px; }
	.pct { font-weight: 700; font-variant-numeric: tabular-nums; }
	.pct.low { color: var(--danger); }
	.pct.high { color: var(--success); }
	.bar2 { display: block; height: 5px; margin-top: 4px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
	.bar2 i { display: block; height: 100%; background: var(--warning); }
	.bar2 i.low { background: var(--danger); }
	.bar2 i.high { background: var(--success); }

	@media (max-width: 860px) {
		.two, .parts { grid-template-columns: 1fr; }
		.w-bar { width: 120px; }
	}
</style>
