<script lang="ts">
	import { plainPreview } from '#lib/rich.ts';
	import { CATEGORY_INFO } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	type Stat = (typeof data.stats)[number];
	type Filter = 'semua' | 'perlu-dicek' | 'cek-kunci' | 'terlalu-sulit' | 'terlalu-mudah' | 'belum-cukup';

	let filter = $state<Filter>('perlu-dicek');
	let cat = $state<'' | 'TWK' | 'TIU' | 'TKP'>('');
	let sort = $state<'sulit' | 'mudah' | 'sering' | 'id'>('sulit');

	const counts = $derived({
		'perlu-dicek': data.stats.filter((s) => s.flags.length).length,
		'cek-kunci': data.stats.filter((s) => s.flags.includes('cek-kunci')).length,
		'terlalu-sulit': data.stats.filter((s) => s.flags.includes('terlalu-sulit')).length,
		'terlalu-mudah': data.stats.filter((s) => s.flags.includes('terlalu-mudah')).length,
		'belum-cukup': data.stats.filter((s) => s.shown < data.minSample).length,
		semua: data.stats.length
	});

	const match = (s: Stat) =>
		filter === 'semua' ? true
		: filter === 'perlu-dicek' ? s.flags.length > 0
		: filter === 'belum-cukup' ? s.shown < data.minSample
		: s.flags.includes(filter);

	const rows = $derived(
		data.stats
			.filter((s) => (!cat || s.category === cat) && match(s))
			.sort((a, b) =>
				sort === 'id' ? a.id - b.id
				: sort === 'sering' ? b.shown - a.shown
				: sort === 'mudah' ? (b.correctPct ?? -1) - (a.correctPct ?? -1)
				: (a.correctPct ?? 101) - (b.correctPct ?? 101)
			)
	);
	const LETTERS = ['A', 'B', 'C', 'D', 'E'];
	const filters: [Filter, string][] = [
		['perlu-dicek', 'Perlu dicek'],
		['cek-kunci', 'Cek kunci'],
		['terlalu-sulit', 'Terlalu sulit'],
		['terlalu-mudah', 'Terlalu mudah'],
		['belum-cukup', 'Data belum cukup'],
		['semua', 'Semua soal']
	];
</script>

<svelte:head><title>Analisis soal · Admin</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>Analisis soal</h1>
		<p>Dihitung dari semua latihan dan kuis yang sudah selesai. Label baru diberikan setelah soal dikerjakan minimal {data.minSample} kali.</p>
	</div>
</header>

<section class="tiles">
	<div class="tile"><span>Soal pernah muncul</span><strong>{data.summary.used}<small> / {data.summary.total}</small></strong></div>
	<div class="tile"><span>Data cukup (≥ {data.minSample}×)</span><strong>{data.summary.enough}</strong></div>
	<div class="tile"><span>Total jawaban dianalisis</span><strong>{data.summary.totalAnswers}</strong></div>
	<div class="tile"><span>Rata-rata menjawab benar</span><strong>{data.summary.avgCorrect ?? '—'}{data.summary.avgCorrect !== null ? '%' : ''}</strong></div>
	<div class="tile warn"><span>Soal perlu dicek</span><strong>{data.summary.flagged}</strong></div>
</section>

<div class="legend panel">
	{#each Object.entries(data.flagInfo) as [k, f] (k)}
		<p><span class="pill {f.tone}">{f.label}</span> {f.help}</p>
	{/each}
</div>

<div class="toolbar">
	<div class="chips">
		{#each filters as [k, label] (k)}
			<button class="chip" class:on={filter === k} onclick={() => (filter = k)}>{label} <span class="count">{counts[k]}</span></button>
		{/each}
	</div>
	<div class="selects">
		<select bind:value={cat} aria-label="Bagian">
			<option value="">Semua bagian</option>
			<option value="TWK">Wawasan Kebangsaan</option>
			<option value="TIU">Kemampuan Umum</option>
			<option value="TKP">Sikap Kerja</option>
		</select>
		<select bind:value={sort} aria-label="Urutkan">
			<option value="sulit">Paling sulit dulu</option>
			<option value="mudah">Paling mudah dulu</option>
			<option value="sering">Paling sering muncul</option>
			<option value="id">Nomor soal</option>
		</select>
	</div>
</div>

<div class="panel table-wrap list">
	<table>
		<thead>
			<tr>
				<th>Soal</th>
				<th class="num">Muncul</th>
				<th class="w-bar">Menjawab benar</th>
				<th>Sebaran jawaban</th>
				<th>Label</th>
				<th></th>
			</tr>
		</thead>
		<tbody>
			{#each rows as s (s.id)}
				<tr>
					<td class="q">
						<span class="small muted">#{s.id} &middot; <span class="badge {s.category}">{s.category}</span> {s.topic}</span>
						<span class="body">{plainPreview(s.body)}</span>
					</td>
					<td class="num">{s.shown}×{#if s.blank}<span class="small muted block">{s.blank} kosong</span>{/if}</td>
					<td class="w-bar">
						{#if s.correctPct === null}
							<span class="muted small">Belum pernah muncul</span>
						{:else}
							<span class="pct" class:low={s.correctPct < 20} class:high={s.correctPct > 90}>{s.correctPct}%</span>
							<span class="bar"><i style="width:{s.correctPct}%"></i></span>
						{/if}
					</td>
					<td>
						{#if s.answered}
							<span class="dist" title="Jumlah pemilih tiap opsi (urutan opsi di bank soal). Opsi bergaris hijau = kunci.">
								{#each s.dist as v, i (i)}
									<span class="opt" class:key={i === s.keyIdx}>
										<b>{LETTERS[i]}</b>
										<span class="col"><i style="height:{s.answered ? (v / s.answered) * 100 : 0}%"></i></span>
										<small>{v}</small>
									</span>
								{/each}
							</span>
						{:else}<span class="muted small">—</span>{/if}
					</td>
					<td class="flags">
						{#each s.flags as f (f)}<span class="pill {data.flagInfo[f].tone}" title={data.flagInfo[f].help}>{data.flagInfo[f].label}</span>{/each}
						{#if s.shown < data.minSample}<span class="small muted">Data belum cukup</span>{/if}
					</td>
					<td><a class="btn sm secondary" href="/admin/soal/{s.id}">Buka</a></td>
				</tr>
			{:else}
				<tr><td colspan="6" class="muted empty">Tidak ada soal untuk filter ini.</td></tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.tiles { margin-bottom: 16px; }
	.tile small { font-size: 0.9rem; color: var(--muted); font-weight: 500; }
	.tile span { order: -1; }
	.tile.warn strong { color: var(--warning); }
	.legend { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 24px; padding: 14px 18px; margin-bottom: 16px; }
	.legend p { margin: 0; font-size: 0.86rem; color: var(--muted); }
	.legend .pill { margin-right: 6px; }

	.toolbar { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 12px; }
	.count { font-size: 0.75rem; color: var(--muted); }
	.selects { display: flex; gap: 8px; }
	.selects select { width: auto; }

	.list { padding: 0; }
	th, td { padding: 12px 14px; }
	th { background: var(--surface-2); }
	.q { max-width: 420px; }
	.q .body { display: block; margin-top: 4px; font-size: 0.9rem; line-height: 1.45; }
	.num { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
	.block { display: block; }
	.w-bar { width: 150px; }
	.pct { font-weight: 700; font-variant-numeric: tabular-nums; }
	.pct.low { color: var(--danger); }
	.pct.high { color: var(--success); }
	.bar { display: block; height: 5px; margin-top: 4px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
	.bar i { display: block; height: 100%; background: var(--primary); }

	.dist { display: flex; gap: 6px; align-items: flex-end; }
	.opt { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 0.72rem; color: var(--muted); }
	.opt b { font-weight: 600; }
	.col { width: 16px; height: 34px; border-radius: 3px; background: var(--surface-2); display: flex; align-items: flex-end; overflow: hidden; }
	.col i { display: block; width: 100%; background: var(--muted); opacity: 0.55; }
	.opt.key b, .opt.key small { color: var(--success); font-weight: 700; }
	.opt.key .col i { background: var(--success); opacity: 1; }
	.flags { display: flex; flex-wrap: wrap; gap: 4px; min-width: 120px; }
	.empty { text-align: center; padding: 32px; }

	@media (max-width: 760px) {
		.legend { grid-template-columns: 1fr; }
		.selects, .selects select { width: 100%; }
	}
</style>
