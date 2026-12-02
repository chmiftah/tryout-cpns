<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { fmtDate } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let term = $state<'selamanya' | 'hari'>('selamanya');
	let copied = $state('');
	async function copy(key: string, text: string) {
		try {
			await navigator.clipboard.writeText(text);
			copied = key;
			setTimeout(() => (copied = ''), 1800);
		} catch {}
	}
	const qs = (f: string) => {
		const p = new URLSearchParams(page.url.search);
		p.set('f', f);
		return `?${p}`;
	};
	const csvHref = $derived(`/admin/kode/kode.csv?f=${data.filter}${data.q ? `&q=${encodeURIComponent(data.q)}` : ''}`);
</script>

<svelte:head><title>Kode Premium · Admin</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>Kode Premium</h1>
		<p>Buat kode, kirim ke pembeli (misalnya lewat WhatsApp), lalu pembeli memasukkannya di halaman <b>Premium</b>. Setiap kode hanya bisa dipakai satu akun.</p>
	</div>
</header>

{#if form?.error}<div class="alert error">{form.error}</div>{/if}
{#if form?.done}<div class="alert success">{form.done}</div>{/if}

{#if form?.generated}
	{@const text = form.generated.join('\n')}
	<section class="panel fresh">
		<div class="fresh-head">
			<div>
				<strong>{form.generated.length} kode baru dibuat</strong>
				<span class="small muted">{form.days === 0 ? 'Premium selamanya' : `Premium ${form.days} hari`}{form.note ? ` · ${form.note}` : ''}</span>
			</div>
			<div class="row">
				<button class="btn sm" type="button" onclick={() => copy('all', text)}>{copied === 'all' ? 'Tersalin' : 'Salin semua'}</button>
				{#if form.note}<a class="btn sm secondary" href="/admin/kode/kode.csv?f=tersedia&q={encodeURIComponent(form.note)}">Unduh CSV</a>{/if}
			</div>
		</div>
		<div class="codes">
			{#each form.generated as c (c)}
				<button type="button" class="code-chip" onclick={() => copy(c, c)} title="Salin">{copied === c ? 'Tersalin' : c}</button>
			{/each}
		</div>
	</section>
{/if}

<section class="tiles">
	<div class="tile"><span>Kode tersedia</span><strong>{data.stats.available}</strong></div>
	<div class="tile"><span>Sudah dipakai</span><strong>{data.stats.used}</strong></div>
	<div class="tile"><span>Dipakai bulan ini</span><strong>{data.stats.usedMonth}</strong></div>
	<div class="tile"><span>Peserta Premium aktif</span><strong>{data.stats.activePremium}</strong></div>
</section>

<section class="forms">
	<form class="panel pad" method="POST" action="?/generate" use:enhance={() => async ({ update }) => update({ reset: false })}>
		<h2>Buat kode</h2>
		<div class="two">
			<label>Jumlah kode <input name="count" type="number" min="1" max="500" value="1" required /></label>
			<label>Catatan <input name="note" maxlength="80" placeholder="mis. nama pembeli / Promo Desember" /></label>
		</div>
		<fieldset>
			<legend>Masa berlaku</legend>
			<label class="radio"><input type="radio" name="term" value="selamanya" bind:group={term} /> Selamanya</label>
			<label class="radio"><input type="radio" name="term" value="hari" bind:group={term} /> Selama
				<input class="days" name="days" type="number" min="1" max="3650" value="30" disabled={term !== 'hari'} /> hari</label>
		</fieldset>
		<button class="btn">Buat kode</button>
	</form>

	<form class="panel pad" method="POST" action="?/settings" use:enhance={() => async ({ update }) => update({ reset: false })}>
		<h2>Info pembelian</h2>
		<p class="small muted">Ditampilkan ke peserta di halaman Premium, di samping kolom kode. Tombol "Beli lewat WhatsApp" memakai nomor bantuan di <a href="/admin">Ringkasan</a>.</p>
		<label>Harga (Rp) <input name="price" inputmode="numeric" value={data.price} placeholder="99000" /></label>
		<label>Cara membeli <textarea name="note" rows="3" maxlength="400" placeholder="mis. Transfer ke BCA 123456 a.n. ..., lalu kirim bukti ke WhatsApp admin. Kode dikirim maksimal 1×24 jam.">{data.note}</textarea></label>
		<button class="btn secondary">Simpan info</button>
	</form>
</section>

<div class="toolbar">
	<nav class="chips">
		<a class="chip" class:on={data.filter === 'tersedia'} href={qs('tersedia')}>Tersedia</a>
		<a class="chip" class:on={data.filter === 'terpakai'} href={qs('terpakai')}>Terpakai</a>
		<a class="chip" class:on={data.filter === 'dicabut'} href={qs('dicabut')}>Dicabut</a>
		<a class="chip" class:on={data.filter === 'semua'} href={qs('semua')}>Semua</a>
	</nav>
	<form class="search" method="GET">
		<input type="hidden" name="f" value={data.filter} />
		<input name="q" value={data.q} placeholder="Cari kode, catatan, atau email…" />
		<button class="btn sm secondary">Cari</button>
	</form>
	<a class="btn sm ghost" href={csvHref}>Unduh CSV</a>
</div>

<div class="panel table-wrap tbl">
	<table>
		<thead><tr><th>Kode</th><th>Masa berlaku</th><th>Catatan</th><th>Dibuat</th><th>Status</th><th></th></tr></thead>
		<tbody>
			{#each data.rows as c (c.id)}
				<tr>
					<td>
						<code>{c.code}</code>
						{#if !c.used_by && !c.revoked}<button class="mini" type="button" onclick={() => copy(c.code, c.code)}>{copied === c.code ? 'Tersalin' : 'Salin'}</button>{/if}
					</td>
					<td class="small">{c.days === 0 ? 'Selamanya' : `${c.days} hari`}</td>
					<td class="small">{c.note || '—'}</td>
					<td class="small muted">{fmtDate(c.created_at)}</td>
					<td class="small">
						{#if c.used_by}
							<span class="pill ok">Terpakai</span>
							<div><a href="/admin/users/{c.used_by}">{c.user_name}</a> <span class="muted">· {fmtDate(c.used_at!)}</span></div>
						{:else if c.revoked}
							<span class="pill bad">Dicabut</span>
						{:else}
							<span class="pill">Tersedia</span>
						{/if}
					</td>
					<td class="acts">
						{#if !c.used_by}
							<form method="POST" action={c.revoked ? '?/restore' : '?/revoke'} use:enhance>
								<input type="hidden" name="id" value={c.id} />
								<button class="btn sm ghost">{c.revoked ? 'Pulihkan' : 'Cabut'}</button>
							</form>
						{/if}
					</td>
				</tr>
			{:else}
				<tr><td colspan="6" class="empty muted">{data.q ? 'Tidak ada kode yang cocok.' : 'Belum ada kode di daftar ini.'}</td></tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.alert { margin-bottom: 14px; }
	.fresh { padding: 16px 18px; margin-bottom: 16px; border-color: var(--primary); }
	.fresh-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 12px; }
	.fresh-head > div:first-child { display: flex; flex-direction: column; }
	.row { display: flex; gap: 8px; }
	.codes { display: flex; flex-wrap: wrap; gap: 8px; max-height: 240px; overflow-y: auto; }
	.code-chip {
		font: inherit; font-weight: 700; letter-spacing: 0.06em; font-variant-numeric: tabular-nums; min-width: 160px;
		padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface-2); color: var(--text); cursor: pointer;
	}
	.code-chip:hover { border-color: var(--primary); }

	.tiles { margin-bottom: 16px; }
	.forms { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 16px; margin-bottom: 20px; align-items: start; }
	.pad { padding: 18px; }
	.pad h2 { margin: 0 0 10px; font-size: 1.1rem; }
	.pad p { margin: -4px 0 10px; }
	.pad label { display: block; margin-bottom: 10px; font-size: 0.88rem; }
	.two { display: grid; grid-template-columns: 140px 1fr; gap: 10px; }
	fieldset { border: 0; padding: 0; margin: 0 0 12px; }
	legend { font-weight: 600; font-size: 0.88rem; margin-bottom: 6px; }
	.radio { display: flex !important; align-items: center; gap: 8px; margin-bottom: 6px !important; font-weight: 500; }
	.radio input[type='radio'] { width: auto; }
	.days { width: 90px; padding: 6px 10px; }

	.toolbar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 12px; }
	.search { display: flex; gap: 6px; margin-left: auto; }
	.search input[name='q'] { width: 260px; padding: 7px 10px; }
	code { font-weight: 700; letter-spacing: 0.05em; white-space: nowrap; }
	.mini { margin-left: 8px; font: inherit; font-size: 0.75rem; font-weight: 600; color: var(--primary); background: none; border: 0; cursor: pointer; padding: 0; }
	.acts { text-align: right; }
	.empty { text-align: center; padding: 28px; }

	@media (max-width: 900px) {
		.forms { grid-template-columns: 1fr; }
		.search { margin-left: 0; width: 100%; }
		.search input[name='q'] { flex: 1; width: auto; }
	}
</style>
