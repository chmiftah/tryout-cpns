<script lang="ts">
	import { enhance } from '$app/forms';
	import Countdown from '#lib/components/Countdown.svelte';
	import { fmtShort, fmtWib, fmtWibDate, fmtWibTime } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	const e = $derived(data.ev);
	const locked = $derived(!!e.premium && !data.premium);
	const total = $derived(e.n_twk + e.n_tiu + e.n_tkp);
	const windowMin = $derived(Math.round((e.ends_at - e.starts_at) / 60_000));
	const PHASE = { akan: 'Akan datang', berlangsung: 'Sedang berlangsung', menunggu: 'Menunggu pengumuman', selesai: 'Selesai' } as const;

	/** Nama di papan peringkat disingkat: "Budi Santoso Putra" → "Budi S. P." */
	const short = (n: string) => {
		const [first, ...rest] = n.trim().split(/\s+/);
		return [first, ...rest.map((r) => r[0].toUpperCase() + '.')].join(' ');
	};
	const steps = $derived([
		{ key: 'akan', label: 'Pengerjaan dibuka', at: e.starts_at },
		{ key: 'berlangsung', label: 'Pengerjaan ditutup', at: e.ends_at },
		{ key: 'menunggu', label: 'Nilai dan peringkat diumumkan', at: e.results_at }
	]);
	const ORDER = ['akan', 'berlangsung', 'menunggu', 'selesai'];
	const stepState = (k: string) => {
		const i = ORDER.indexOf(k), cur = ORDER.indexOf(e.phase);
		return i < cur ? 'past' : i === cur ? 'now' : 'next';
	};
</script>

<svelte:head><title>{e.title} · Tryout Akbar</title></svelte:head>

<a class="small back" href="/akbar">Semua tryout akbar</a>

<header class="hero">
	<div class="tags">
		<span class="phase {e.phase}">{PHASE[e.phase]}</span>
		{#if e.premium}<span class="prem">Premium</span>{:else}<span class="free">Gratis</span>{/if}
		{#if !e.active}<span class="pill warn">Disembunyikan dari peserta</span>{/if}
	</div>
	<h1>{e.title}</h1>
	{#if e.description}<p>{e.description}</p>{/if}
</header>

{#if form?.error}<div class="alert error">{form.error}</div>{/if}
{#if form?.done}<div class="alert success">{form.done}</div>{/if}

<div class="grid">
	<!-- ======= Aksi utama ======= -->
	<section class="panel action">
		{#if e.phase === 'akan'}
			<span class="label">Dimulai dalam</span>
			<Countdown to={e.starts_at} />
			<p class="when">{fmtWibDate(e.starts_at)}, pukul {fmtWibTime(e.starts_at)}</p>
			{#if locked}
				<p class="small muted">Tryout akbar ini khusus peserta Premium.</p>
				<a class="btn" href="/langganan">Buka Premium</a>
			{:else if e.me.registered}
				<div class="ok-line">Kamu sudah terdaftar. Buka halaman ini lagi saat jadwal dimulai.</div>
				<form method="POST" action="?/unregister" use:enhance><button class="linkbtn">Batalkan pendaftaran</button></form>
			{:else}
				<form method="POST" action="?/register" use:enhance><button class="btn">Daftar sekarang</button></form>
				<p class="small muted">Gratis mendaftar. Kamu tetap bisa ikut tanpa mendaftar, tetapi pendaftaran membantu kami menyiapkan peringkat.</p>
			{/if}
		{:else if e.phase === 'berlangsung'}
			<span class="label">Pengerjaan ditutup dalam</span>
			<Countdown to={e.ends_at} />
			{#if e.me.finished}
				<div class="ok-line">Jawabanmu sudah dikumpulkan. Nilai diumumkan {fmtWib(e.results_at)}.</div>
			{:else if locked}
				<p class="small muted">Tryout akbar ini khusus peserta Premium.</p>
				<a class="btn" href="/langganan">Buka Premium</a>
			{:else}
				{@const left = Math.floor((e.ends_at - Date.now()) / 60_000)}
				<form method="POST" action="?/start"><button class="btn big">{e.me.attempt && e.me.opened ? 'Lanjutkan mengerjakan' : 'Mulai mengerjakan'}</button></form>
				<p class="small muted">
					Hanya bisa dikerjakan <b>satu kali</b>. Waktu pengerjaan {e.duration_min} menit{#if left < e.duration_min}, tetapi jadwal
						tinggal <b>{left} menit</b>; semua jawaban dikumpulkan saat jadwal ditutup{/if}.
				</p>
			{/if}
		{:else if e.phase === 'menunggu'}
			<span class="label">Pengumuman dalam</span>
			<Countdown to={e.results_at} />
			<p class="when">{fmtWib(e.results_at)}</p>
			{#if e.me.finished}
				<div class="ok-line">Jawabanmu sudah dikumpulkan. Nilai dan peringkatmu muncul di sini saat pengumuman.</div>
			{:else}
				<p class="small muted">Kamu tidak mengikuti tryout akbar ini. Peringkat tetap bisa dilihat setelah pengumuman.</p>
			{/if}
		{:else if data.mine}
			<span class="label">Hasilmu</span>
			<div class="mine">
				<div><b>#{data.mine.rank}</b><span>dari {data.stats.count} peserta</span></div>
				<div><b>{data.mine.total}</b><span>nilai total</span></div>
				<div><span class="pill {data.mine.passed ? 'ok' : 'warn'}">{data.mine.passed ? 'Lulus' : 'Belum lulus'}</span></div>
			</div>
			<div class="row">
				<a class="btn secondary sm" href="/hasil/{data.mine.attempt_id}">Pembahasan</a>
				<a class="btn sm" href="/hasil/{data.mine.attempt_id}/analisis">Analisis</a>
			</div>
		{:else}
			<span class="label">Sudah diumumkan</span>
			<p class="small muted">Kamu tidak mengikuti tryout akbar ini. Ikuti jadwal berikutnya di halaman Tryout Akbar.</p>
		{/if}
	</section>

	<!-- ======= Jadwal ======= -->
	<section class="panel sched">
		<div class="panel-head"><h2>Jadwal</h2><span class="small muted">semua waktu WIB</span></div>
		<ol>
			{#each steps as s (s.key)}
				<li class={stepState(s.key)}>
					<i></i>
					<div><strong>{s.label}</strong><span>{fmtWib(s.at)}</span></div>
				</li>
			{/each}
		</ol>
		<dl>
			<div><dt>Soal</dt><dd>{total} ({e.n_twk} TWK, {e.n_tiu} TIU, {e.n_tkp} TKP)</dd></div>
			<div><dt>Waktu mengerjakan</dt><dd>{e.duration_min} menit</dd></div>
			<div><dt>Jendela mulai</dt><dd>{windowMin} menit</dd></div>
			<div><dt>{e.phase === 'akan' || e.phase === 'berlangsung' ? 'Terdaftar' : 'Peserta'}</dt><dd>{e.phase === 'akan' || e.phase === 'berlangsung' ? e.registered : e.participants} orang</dd></div>
		</dl>
	</section>
</div>

{#if data.showBoard}
	<section class="tiles">
		<div class="tile"><span>Peserta</span><strong>{data.stats.count}</strong></div>
		<div class="tile"><span>Nilai tertinggi</span><strong>{data.stats.top}</strong></div>
		<div class="tile"><span>Rata-rata</span><strong>{data.stats.avg}</strong></div>
		<div class="tile"><span>Lulus ambang batas</span><strong>{data.stats.passRate}%</strong></div>
	</section>

	<section class="panel table-wrap board">
		<div class="panel-head pad">
			<h2>Peringkat</h2>
			<span class="small muted">{data.isAdmin && e.phase !== 'selesai' ? 'Hanya admin yang melihat sebelum pengumuman · ' : ''}nilai sama diurutkan dari yang lebih cepat</span>
		</div>
		{#if data.board.length}
			<table>
				<thead><tr><th class="num">#</th><th>Nama</th><th class="num">TWK</th><th class="num">TIU</th><th class="num">TKP</th><th class="num">Total</th><th class="num">Waktu</th><th></th></tr></thead>
				<tbody>
					{#each data.board as r (r.attempt_id)}
						<tr class:me={data.mine?.attempt_id === r.attempt_id}>
							<td class="num"><b>{r.rank}</b></td>
							<td>{data.isAdmin ? r.name : short(r.name)}{#if data.mine?.attempt_id === r.attempt_id} <span class="you">kamu</span>{/if}</td>
							<td class="num">{r.score_twk}</td><td class="num">{r.score_tiu}</td><td class="num">{r.score_tkp}</td>
							<td class="num"><b>{r.total}</b></td>
							<td class="num small muted">{fmtShort(r.time_ms)}</td>
							<td>{#if r.passed}<span class="pill ok">Lulus</span>{/if}</td>
						</tr>
					{/each}
				</tbody>
			</table>
			{#if data.stats.count > data.board.length}<p class="small muted more">Menampilkan 100 teratas dari {data.stats.count} peserta.</p>{/if}
		{:else}
			<p class="muted pad">Belum ada peserta yang menyelesaikan.</p>
		{/if}
	</section>
{/if}

<style>
	.back { display: inline-block; margin-bottom: 10px; }
	.hero h1 { font-size: clamp(1.5rem, 3vw, 1.9rem); margin: 8px 0 6px; }
	.hero p { margin: 0 0 18px; color: var(--muted); max-width: 66ch; }
	.tags { display: flex; gap: 6px; flex-wrap: wrap; }
	.phase, .prem, .free { font-size: 0.75rem; font-weight: 700; padding: 3px 9px; border-radius: 6px; background: var(--surface-2); color: var(--muted); }
	.phase.berlangsung { background: var(--primary); color: #fff; }
	.phase.menunggu { background: var(--warning-soft); color: var(--warning); }
	.prem { color: var(--primary); background: var(--primary-soft); }
	.free { color: var(--tkp); background: color-mix(in srgb, var(--tkp) 12%, var(--surface)); }
	.alert { margin-bottom: 14px; }

	.grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 16px; align-items: start; margin-bottom: 18px; }
	.action { padding: 22px; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
	.action .label { font-size: 0.82rem; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; }
	.action p { margin: 0; }
	.when { font-weight: 600; }
	.btn.big { padding: 12px 28px; font-size: 1.02rem; }
	.ok-line { padding: 10px 14px; border-radius: 10px; background: var(--success-soft); color: var(--success); font-size: 0.92rem; font-weight: 600; }
	.linkbtn { background: none; border: 0; padding: 0; color: var(--muted); text-decoration: underline; cursor: pointer; font: inherit; font-size: 0.88rem; }
	.mine { display: flex; gap: 22px; align-items: center; flex-wrap: wrap; }
	.mine div { display: flex; flex-direction: column; }
	.mine b { font-size: 2rem; line-height: 1.1; font-variant-numeric: tabular-nums; }
	.mine span { font-size: 0.82rem; color: var(--muted); }
	.row { display: flex; gap: 8px; }

	.sched ol { list-style: none; margin: 0; padding: 14px 18px 4px; display: grid; gap: 14px; }
	.sched li { display: flex; gap: 12px; align-items: flex-start; }
	.sched li i { flex: none; width: 12px; height: 12px; margin-top: 4px; border-radius: 50%; border: 2px solid var(--border); background: var(--surface); }
	.sched li.past i { background: var(--muted); border-color: var(--muted); }
	.sched li.now i { background: var(--primary); border-color: var(--primary); box-shadow: 0 0 0 4px var(--primary-soft); }
	.sched li div { display: flex; flex-direction: column; }
	.sched li span { font-size: 0.88rem; color: var(--muted); }
	.sched li.past strong { color: var(--muted); font-weight: 600; }
	.sched dl { margin: 10px 0 0; padding: 12px 18px 16px; border-top: 1px solid var(--border); display: grid; gap: 6px; }
	.sched dl div { display: flex; justify-content: space-between; gap: 12px; font-size: 0.9rem; }
	.sched dt { color: var(--muted); }
	.sched dd { margin: 0; font-weight: 600; text-align: right; }

	.tiles { margin-bottom: 16px; }
	.pad { padding: 14px 18px; }
	.board tr.me td { background: var(--primary-soft); }
	.you { font-size: 0.72rem; font-weight: 700; color: var(--primary); margin-left: 4px; }
	.more { padding: 10px 18px; margin: 0; }

	@media (max-width: 860px) {
		.grid { grid-template-columns: 1fr; }
	}
</style>
