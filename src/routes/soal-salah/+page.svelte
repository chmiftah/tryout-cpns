<script lang="ts">
	import CategoryIcon from '#lib/components/CategoryIcon.svelte';
	import { CATEGORY_INFO } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const s = $derived(data.summary);
	const CATS = ['TWK', 'TIU', 'TKP'] as const;

	let category = $state<'' | 'TWK' | 'TIU' | 'TKP'>('');
	let count = $state('10');
	const available = $derived(category ? s.byCat[category] : s.pending);
	const n = $derived(Math.min(available, count === 'semua' ? 50 : Number(count)));
	let starting = $state(false);
</script>

<svelte:head><title>Soal Salah · TryoutCPNS</title></svelte:head>

<header class="hero">
	<h1>Latih Soal Salah</h1>
	<p>Kerjakan lagi soal yang pernah kamu jawab salah. Soal keluar dari daftar setelah kamu jawab <b>benar 2 kali berturut-turut</b>.</p>
</header>

{#if data.open}
	<a class="resume" href="/tryout/{data.open.id}">
		<div>
			<strong>{data.open.opened ? 'Lanjutkan latihan soal salah' : 'Latihan soal salah siap dimulai'}</strong>
			<span>{data.open.opened ? 'Jawabanmu sudah tersimpan' : 'Waktu belum berjalan'}</span>
		</div>
		<span class="resume-cta">{data.open.opened ? 'Lanjutkan' : 'Buka'} →</span>
	</a>
{/if}

<section class="tiles">
	<div class="tile"><span>Menunggu dilatih</span><strong>{s.pending}</strong><small>soal</small></div>
	<div class="tile"><span>Hampir dikuasai</span><strong>{s.almost}</strong><small>tinggal benar sekali lagi</small></div>
	<div class="tile"><span>Sudah dikuasai</span><strong>{s.mastered}</strong><small>keluar dari daftar</small></div>
</section>

{#if s.pending === 0}
	<div class="empty panel">
		{#if s.mastered > 0}
			<p><strong>Semua soal salahmu sudah dikuasai.</strong></p>
			<p class="small muted">Kerjakan latihan ujian lagi. Soal yang salah akan otomatis masuk ke sini.</p>
		{:else}
			<p><strong>Belum ada soal salah.</strong></p>
			<p class="small muted">Setelah kamu mengerjakan latihan ujian atau kuis, soal yang dijawab salah akan muncul di sini.</p>
		{/if}
		<a class="btn" href="/tryout">Pilih latihan ujian</a>
	</div>
{:else}
	<div class="grid">
		<form
			class="panel start" class:locked={!data.premium} method="POST" action="?/start"
			onsubmit={() => (starting = true)}
		>
			<div class="start-head">
				<h2>Mulai latihan</h2>
				{#if !data.premium}<span class="prem">Premium</span>{/if}
			</div>

			<fieldset>
				<legend>Bagian</legend>
				<div class="opts">
					<label class="opt" class:on={category === ''}>
						<input type="radio" name="category" value="" bind:group={category} />
						<span>Semua bagian</span><b>{s.pending}</b>
					</label>
					{#each CATS as c (c)}
						<label class="opt" class:on={category === c} class:off={s.byCat[c] === 0}>
							<input type="radio" name="category" value={c} bind:group={category} disabled={s.byCat[c] === 0} />
							<CategoryIcon cat={c} size={26} />
							<span>{CATEGORY_INFO[c].name}</span><b>{s.byCat[c]}</b>
						</label>
					{/each}
				</div>
			</fieldset>

			<fieldset>
				<legend>Jumlah soal</legend>
				<div class="counts">
					{#each ['10', '20', '30', 'semua'] as v (v)}
						<label class="chip" class:on={count === v}>
							<input type="radio" name="count" value={v} bind:group={count} />{v === 'semua' ? 'Semua' : v}
						</label>
					{/each}
				</div>
			</fieldset>

			{#if data.premium}
				<button class="btn big" disabled={starting || n === 0}>{starting ? 'Menyiapkan soal…' : `Mulai ${n} soal · ${Math.max(5, n)} menit`}</button>
				<p class="small muted">Soal yang terakhir kamu jawab salah dan paling sering salah didahulukan.</p>
			{:else}
				<a class="btn big" href="/langganan?fitur=soal-salah">Buka dengan Premium</a>
				<p class="small muted">Latihan soal salah adalah fitur Premium. Daftar soalmu tetap tersimpan dan bisa langsung dilatih setelah Premium aktif.</p>
			{/if}
		</form>

		<section class="panel topics">
			<div class="panel-head"><h2>Paling sering salah</h2></div>
			{#if s.topics.length}
				<ul>
					{#each s.topics as t (t.topic)}
						<li>
							<CategoryIcon cat={t.category} size={30} />
							<div><strong>{t.title}</strong><span class="small muted">{t.n} soal menunggu</span></div>
							{#if t.slug}<a class="btn sm secondary" href="/belajar/{t.slug}">Pelajari</a>{/if}
						</li>
					{/each}
				</ul>
			{:else}
				<p class="muted pad">Belum ada topik.</p>
			{/if}
		</section>
	</div>
{/if}

<style>
	.hero h1 { font-size: clamp(1.6rem, 3vw, 2rem); margin: 4px 0 6px; }
	.hero p { margin: 0 0 18px; color: var(--muted); max-width: 64ch; }

	.resume {
		display: flex; align-items: center; gap: 14px; margin-bottom: 14px; padding: 14px 18px; border-radius: 12px; color: var(--text);
		text-decoration: none !important; background: var(--primary-soft); border: 1px solid color-mix(in srgb, var(--primary) 35%, var(--border));
	}
	.resume div { display: flex; flex-direction: column; }
	.resume div span { color: var(--muted); font-size: 0.9rem; }
	.resume-cta { margin-left: auto; font-weight: 700; color: var(--primary); }

	.tiles { margin-bottom: 16px; }
	.empty { text-align: center; padding: 36px 16px; }
	.empty p { margin: 4px 0; }
	.empty .btn { margin-top: 12px; }

	.grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 16px; align-items: start; }
	.start { padding: 20px; display: flex; flex-direction: column; gap: 14px; }
	.start-head { display: flex; align-items: center; justify-content: space-between; }
	h2 { margin: 0; font-size: 1.1rem; }
	.prem { font-size: 0.75rem; font-weight: 700; padding: 3px 9px; border-radius: 6px; color: #fff; background: var(--primary); }
	fieldset { border: 0; margin: 0; padding: 0; }
	legend { font-weight: 600; font-size: 0.88rem; margin-bottom: 8px; }
	.opts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
	.opt {
		display: flex; align-items: center; gap: 10px; margin: 0; padding: 10px 12px; min-height: 48px;
		border: 1px solid var(--border); border-radius: 10px; cursor: pointer; font-weight: 500; font-size: 0.92rem;
	}
	.opt input { width: auto; margin: 0; }
	.opt span { flex: 1; min-width: 0; }
	.opt b { font-variant-numeric: tabular-nums; }
	.opt.on { border-color: var(--primary); background: var(--primary-soft); }
	.opt.off { opacity: 0.45; cursor: default; }
	.counts { display: flex; gap: 8px; flex-wrap: wrap; }
	.counts .chip { cursor: pointer; margin: 0; }
	.counts input { display: none; }
	.btn.big { align-self: flex-start; padding: 12px 24px; font-size: 1rem; }
	.start p { margin: -6px 0 0; }

	.topics ul { list-style: none; margin: 0; padding: 0; }
	.topics li { display: flex; align-items: center; gap: 12px; padding: 12px 18px; border-top: 1px solid var(--border); }
	.topics li > div { flex: 1; min-width: 0; display: flex; flex-direction: column; }
	.pad { padding: 14px 18px; margin: 0; }

	@media (max-width: 860px) {
		.grid { grid-template-columns: 1fr; }
		.opts { grid-template-columns: 1fr; }
		.btn.big { align-self: stretch; justify-content: center; }
	}
</style>
