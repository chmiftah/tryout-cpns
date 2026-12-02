<script lang="ts">
	import { enhance } from '$app/forms';
	import { fmtDate, isLifetime } from '#lib/format.ts';
	import { CATEGORY_INFO, type CategoryKey } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	const u = $derived(data.report.user);
	const r = $derived(data.report);
	const CATS: CategoryKey[] = ['TWK', 'TIU', 'TKP'];
	let showDelete = $state(false);
</script>

<svelte:head><title>{u.name} · Pengguna · Admin</title></svelte:head>

<a class="small back" href="/admin/users">Kembali ke daftar pengguna</a>

<header class="page-hero">
	<div>
		<h1>{u.name}</h1>
		<p>
			{u.email} &middot; {u.role === 'admin' ? 'Administrator' : 'Peserta'} &middot; bergabung {fmtDate(u.created_at)}
			{#if !u.active}&middot; <span class="st bad">Nonaktif</span>{/if}
			{#if u.must_change_password}&middot; <span class="st warn">Menunggu ganti kata sandi</span>{/if}
		</p>
	</div>
	{#if !data.isSelf}
		<div class="actions">
			<form method="POST" action="?/toggleActive" use:enhance>
				<button class="btn secondary">{u.active ? 'Nonaktifkan akun' : 'Aktifkan akun'}</button>
			</form>
			<button class="btn secondary danger-text" onclick={() => (showDelete = !showDelete)}>Hapus akun</button>
		</div>
	{/if}
</header>

{#if form?.error}<div class="alert error">{form.error}</div>{/if}
{#if form?.done}<div class="alert success">{form.done}</div>{/if}

{#if showDelete}
	<form class="panel delete" method="POST" action="?/delete" use:enhance>
		<strong>Hapus akun {u.name} secara permanen?</strong>
		<p class="small muted">Semua riwayat latihan dan kuis milik akun ini ikut terhapus dan <b>tidak bisa dikembalikan</b>. Jika hanya ingin mencegah pengguna masuk, pilih <b>Nonaktifkan akun</b>.</p>
		<label for="confirm">Ketik email <b>{u.email}</b> untuk konfirmasi</label>
		<div class="row">
			<input id="confirm" name="confirm" autocomplete="off" required />
			<button class="btn danger">Hapus permanen</button>
			<button type="button" class="btn ghost" onclick={() => (showDelete = false)}>Batal</button>
		</div>
	</form>
{/if}

{#if u.role !== 'admin'}
	{@const active = (u.premium_until ?? 0) > Date.now()}
	<section class="panel prem">
		<div>
			<strong>{active ? 'Premium aktif' : 'Akun gratis'}</strong>
			<span class="small muted">
				{#if active && isLifetime(u.premium_until)}berlaku selamanya{:else if active}berlaku sampai {fmtDate(u.premium_until!)}{:else if u.premium_until}Premium berakhir {fmtDate(u.premium_until)}{:else}Belum pernah berlangganan{/if}
			</span>
		</div>
		<form method="POST" action="?/premium" class="prem-form" use:enhance>
			<label class="small">Tambah masa Premium
				<span class="row"><input name="days" type="number" min="1" max="3650" value="30" /> <span class="muted">hari</span></span>
			</label>
			<button class="btn sm">Tambahkan</button>
			{#if !isLifetime(u.premium_until)}<button class="btn sm secondary" name="lifetime" value="1">Jadikan selamanya</button>{/if}
			{#if active}<button class="btn sm secondary" name="revoke" value="1">Cabut</button>{/if}
		</form>
	</section>
{/if}

<section class="tiles">
	<div class="tile"><span>Latihan selesai</span><strong>{r.stats.tryouts}</strong></div>
	<div class="tile"><span>Kuis selesai</span><strong>{r.stats.quizzes}</strong></div>
	<div class="tile"><span>Nilai terbaik</span><strong>{r.stats.best ?? '—'}</strong></div>
	<div class="tile"><span>Rata-rata nilai</span><strong>{r.stats.avg ?? '—'}</strong></div>
	<div class="tile"><span>Kali lulus</span><strong>{r.stats.passed}</strong></div>
</section>

<section class="split">
	<div class="panel">
		<div class="panel-head"><h2>Nilai per bagian</h2></div>
		{#if r.parts.TWK === null}
			<p class="muted small">Belum ada latihan ujian yang selesai.</p>
		{:else}
			<p class="small muted hint">Rata-rata dibanding batas lulus. 100% berarti tepat di batas.</p>
			<ul class="parts">
				{#each CATS as c (c)}
					{@const v = r.parts[c] ?? 0}
					<li>
						<div class="row between small"><span>{CATEGORY_INFO[c].name}</span><b class:good={v >= 100}>{v}%</b></div>
						<div class="track"><i class:good={v >= 100} style="width:{Math.min(100, v / 1.5)}%"></i><span class="mark"></span></div>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
	<div class="panel">
		<div class="panel-head"><h2>Topik</h2><span class="small muted">dari yang paling lemah</span></div>
		{#if r.topics.length === 0}
			<p class="muted small">Belum ada data.</p>
		{:else}
			<ul class="topics">
				{#each r.topics.slice(0, 8) as t (t.topic)}
					<li>
						<span class="t"><span class="badge {t.category}">{t.category}</span> {t.title}</span>
						<span class="tb"><i class:low={t.pct < 50} class:good={t.pct >= 70} style="width:{t.pct}%"></i></span>
						<span class="tp">{t.pct}% <small>({t.n} soal)</small></span>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</section>

<section class="panel table-wrap tbl">
	<div class="panel-head pad"><h2>Riwayat</h2><span class="small muted">{r.attempts.length} latihan dan kuis</span></div>
	<table>
		<thead><tr><th>Tanggal</th><th>Jenis</th><th>Judul</th><th class="num">TWK</th><th class="num">TIU</th><th class="num">TKP</th><th class="num">Total</th><th>Status</th><th></th></tr></thead>
		<tbody>
			{#each r.attempts as a (a.id)}
				<tr>
					<td class="small muted nowrap">{fmtDate(a.finished_at)}</td>
					<td class="small">{a.kind === 'tryout' ? 'Latihan' : 'Kuis'}</td>
					<td>{a.title}</td>
					<td class="num">{a.score_twk}</td>
					<td class="num">{a.score_tiu}</td>
					<td class="num">{a.score_tkp}</td>
					<td class="num"><b>{a.total}</b></td>
					<td>{#if a.kind === 'tryout'}<span class="st" class:ok={a.passed}>{a.passed ? 'Lulus' : 'Belum lulus'}</span>{/if}</td>
					<td class="acts-cell"><a class="btn sm secondary" href="/hasil/{a.id}">Pembahasan</a>{#if a.kind === 'tryout'}<a class="btn sm secondary" href="/hasil/{a.id}/analisis">Analisis</a>{/if}</td>
				</tr>
			{:else}
				<tr><td colspan="9" class="muted empty">Belum ada riwayat.</td></tr>
			{/each}
		</tbody>
	</table>
</section>

<style>
	.prem { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; padding: 14px 18px; margin-bottom: 16px; }
	.prem > div { display: flex; flex-direction: column; }
	.prem-form { display: flex; align-items: flex-end; gap: 8px; flex-wrap: wrap; }
	.prem-form label { margin: 0; }
	.prem-form .row { display: flex; align-items: center; gap: 6px; }
	.prem-form input { width: 90px; padding: 6px 10px; }
	.back { display: inline-block; margin-bottom: 8px; }
	.actions { display: flex; gap: 8px; flex-wrap: wrap; }
	.danger-text { color: var(--danger); }
	.st { font-size: 0.85rem; font-weight: 600; color: var(--warning); }
	.st.ok { color: var(--success); }
	.st.bad { color: var(--danger); }
	.delete { border-color: var(--danger); margin-bottom: 18px; display: grid; gap: 8px; }
	.delete p { margin: 0; }
	.delete .row input { max-width: 320px; }

	.tiles { margin-bottom: 18px; }
	.tile span { order: -1; }
	.split { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 18px; align-items: start; }
	.split > * { min-width: 0; }
	.hint { margin: -6px 0 14px; }
	.parts, .topics { list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; }
	.parts b { color: var(--warning); }
	.parts b.good { color: var(--success); }
	.track { position: relative; height: 6px; border-radius: 6px; background: var(--surface-2); margin-top: 6px; }
	.track i { display: block; height: 100%; border-radius: 6px; background: var(--warning); }
	.track i.good { background: var(--success); }
	.track .mark { position: absolute; top: -3px; bottom: -3px; left: calc(100% / 1.5); width: 2px; background: var(--text); opacity: 0.5; }
	.topics { gap: 10px; }
	.topics li { display: grid; grid-template-columns: minmax(0, 1fr) 90px 92px; gap: 10px; align-items: center; font-size: 0.88rem; }
	.t { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.tb { height: 6px; border-radius: 6px; background: var(--surface-2); overflow: hidden; }
	.tb i { display: block; height: 100%; background: var(--warning); }
	.tb i.low { background: var(--danger); }
	.tb i.good { background: var(--success); }
	.tp { text-align: right; font-variant-numeric: tabular-nums; }
	.tp small { color: var(--muted); }

	.tbl { padding: 0; overflow: hidden; }
	.pad { padding: 16px 16px 0; }
	th { background: var(--surface-2); }
	th, td { padding: 11px 14px; vertical-align: middle; }
	.num { text-align: right; font-variant-numeric: tabular-nums; }
	.nowrap { white-space: nowrap; }
	.acts-cell { display: flex; gap: 6px; justify-content: flex-end; }
	.empty { text-align: center; padding: 28px; }
	@media (max-width: 860px) { .split { grid-template-columns: 1fr; } }
</style>
