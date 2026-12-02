<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	const myIdx = $derived(data.rows.findIndex((r) => r.user_id === data.me));
	const mine = $derived(myIdx >= 0 ? data.rows[myIdx] : null);
	const pkgName = $derived(data.packages.find((p) => p.id === data.pid)?.name ?? '');
	const initial = (n: string) => n.trim().charAt(0).toUpperCase();
</script>

<svelte:head><title>Peringkat · TryoutCPNS</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>Peringkat peserta</h1>
		<p>Berdasarkan nilai terbaik tiap peserta. Jika total sama, diurutkan menurut Sikap Kerja, Kemampuan Umum, lalu Wawasan Kebangsaan.</p>
	</div>
</header>

<nav class="chips tabs" aria-label="Pilih paket">
	{#each data.packages as p (p.id)}
		<a class="chip" class:on={p.id === data.pid} href="?paket={p.id}">{p.name}</a>
	{/each}
</nav>

<section class="summary">
	{#if mine}
		<div class="tile">
			<span>Peringkatmu</span>
			<strong>{myIdx + 1}<small> / {data.rows.length}</small></strong>
		</div>
		<div class="tile">
			<span>Nilai terbaikmu</span>
			<strong>{mine.total}</strong>
		</div>
		<div class="tile">
			<span>Status</span>
			<strong class="status" class:ok={mine.passed}>{mine.passed ? 'Lulus' : 'Belum lulus'}</strong>
		</div>
	{:else}
		<div class="none panel">
			<div>
				<strong>Kamu belum masuk peringkat {pkgName}.</strong>
				<p class="muted small">Selesaikan latihan ini untuk melihat posisimu.</p>
			</div>
			<a class="btn" href="/tryout">Pilih latihan</a>
		</div>
	{/if}
</section>

{#if data.rows.length === 0}
	<div class="panel empty">
		<strong>Belum ada peserta di paket ini.</strong>
		<p class="muted small">Peringkat akan muncul setelah ada yang menyelesaikan latihan.</p>
	</div>
{:else}
	<div class="panel table-wrap board">
		<table>
			<thead>
				<tr>
					<th class="pos">#</th>
					<th>Peserta</th>
					<th class="num hide-sm" title="Wawasan Kebangsaan">TWK</th>
					<th class="num hide-sm" title="Kemampuan Umum">TIU</th>
					<th class="num hide-sm" title="Sikap Kerja">TKP</th>
					<th class="num">Total</th>
					<th class="hide-sm">Status</th>
				</tr>
			</thead>
			<tbody>
				{#each data.rows as r, i (r.user_id)}
					<tr class:mine={r.user_id === data.me}>
						<td class="pos"><span class="rank r{i + 1}">{i + 1}</span></td>
						<td>
							<span class="who">
								<span class="avatar">{initial(r.name)}</span>
								<span>
									<strong>{r.name}{r.user_id === data.me ? ' (kamu)' : ''}</strong>
									<span class="small muted">{r.attempts}× berlatih</span>
								</span>
							</span>
						</td>
						<td class="num hide-sm">{r.score_twk}</td>
						<td class="num hide-sm">{r.score_tiu}</td>
						<td class="num hide-sm">{r.score_tkp}</td>
						<td class="num"><b>{r.total}</b></td>
						<td class="hide-sm"><span class="st" class:ok={r.passed}>{r.passed ? 'Lulus' : 'Belum lulus'}</span></td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/if}

<style>
	.tabs { margin-bottom: 16px; overflow-x: auto; flex-wrap: nowrap; padding-bottom: 4px; }
	.summary { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 18px; }
	.summary .tile span { order: -1; }
	.summary small { font-size: 0.9rem; color: var(--muted); font-weight: 500; }
	.status { color: var(--warning); font-size: 1.25rem !important; }
	.status.ok { color: var(--success); }
	.none { grid-column: 1 / -1; display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
	.none p { margin: 4px 0 0; }
	.empty { text-align: center; padding: 36px 16px; }
	.empty p { margin: 6px 0 0; }

	.board { padding: 0; overflow: hidden; }
	table { font-size: 0.93rem; }
	th { background: var(--surface-2); }
	th, td { padding: 12px 16px; vertical-align: middle; }
	.num { text-align: right; font-variant-numeric: tabular-nums; }
	.pos { width: 56px; }
	.rank { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; font-weight: 700; font-size: 0.85rem; color: var(--muted); font-variant-numeric: tabular-nums; }
	.rank.r1 { background: #b7791f; color: #fff; }
	.rank.r2 { background: #6b7280; color: #fff; }
	.rank.r3 { background: #9a5b34; color: #fff; }
	.who { display: flex; align-items: center; gap: 10px; }
	.who > span:last-child { display: flex; flex-direction: column; }
	.avatar { flex: none; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; font-size: 0.85rem; background: var(--surface-2); color: var(--muted); }
	tr.mine td { background: var(--primary-soft); }
	tr.mine .avatar { background: var(--primary); color: var(--primary-ink); }
	.st { font-size: 0.82rem; font-weight: 600; color: var(--warning); }
	.st.ok { color: var(--success); }

	@media (max-width: 640px) {
		.summary { grid-template-columns: 1fr 1fr; }
		.hide-sm { display: none; }
		th, td { padding: 10px 12px; }
	}
</style>
