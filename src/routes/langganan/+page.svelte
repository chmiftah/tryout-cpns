<script lang="ts">
	import { enhance } from '$app/forms';
	import { fmtDate, fmtDay, fmtRp, isLifetime } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const daysLeft = $derived(data.premiumUntil ? Math.ceil((data.premiumUntil - Date.now()) / 86_400_000) : 0);
	const lifetime = $derived(isLifetime(data.premiumUntil));
	let busy = $state(false);
</script>

<svelte:head><title>Premium · TryoutCPNS</title></svelte:head>

<header class="hero">
	<h1>Premium</h1>
	<p>Buka semua paket tryout Premium dengan memasukkan <b>kode Premium</b> yang kamu dapat dari admin.</p>
</header>

{#if form?.done}
	<div class="alert success">
		<strong>Kode berhasil dipakai.</strong>
		Premium aktif {form.days === 0 ? 'selamanya' : `sampai ${fmtDay(form.until)}`}. Semua paket Premium sudah terbuka.
		<a href="/tryout">Mulai latihan</a>
	</div>
{/if}

{#if data.isAdmin}
	<div class="status on"><strong>Kamu admin.</strong> Semua paket sudah terbuka untukmu.</div>
{:else if data.isPremium}
	<div class="status on">
		<strong>Premium aktif</strong>
		{#if lifetime}
			<span>Berlaku selamanya. Semua paket Premium terbuka untukmu.</span>
		{:else}
			<span>Berlaku sampai {fmtDay(data.premiumUntil!)} ({daysLeft} hari lagi). Masukkan kode baru untuk memperpanjang.</span>
		{/if}
	</div>
{:else}
	<div class="status">
		<strong>Kamu memakai akun gratis</strong>
		<span>{data.counts.free} paket gratis bisa dikerjakan. {data.counts.paid} paket Premium masih terkunci.</span>
	</div>
{/if}

{#if data.wantedFeature && !data.isPremium}
	<div class="alert info"><strong>{data.wantedFeature}</strong> adalah fitur Premium. Masukkan kode Premium untuk membukanya.</div>
{/if}
{#if data.wantedPackage && !data.isPremium}
	<div class="alert info">Paket <strong>{data.wantedPackage.name}</strong> khusus peserta Premium. Masukkan kode Premium untuk membukanya.</div>
{/if}

{#if !data.isAdmin && !lifetime}
	<div class="grid">
		<form
			class="panel redeem" method="POST" action="?/redeem"
			use:enhance={() => {
				busy = true;
				return async ({ update }) => {
					await update({ reset: false });
					busy = false;
				};
			}}
		>
			<h2>Punya kode Premium?</h2>
			<label for="code">Kode Premium</label>
			<div class="row">
				<input
					id="code" name="code" required autocomplete="off" autocapitalize="characters" spellcheck="false"
					placeholder="CPNS-XXXX-XXXX" value={form?.code ?? ''} class:bad={!!form?.error}
				/>
				<button class="btn" disabled={busy}>{busy ? 'Memeriksa…' : 'Pakai kode'}</button>
			</div>
			{#if form?.error}<p class="err">{form.error}</p>{:else}<p class="small muted">Huruf besar atau kecil sama saja. Tanda strip boleh diketik atau tidak.</p>{/if}
		</form>

		<div class="panel buy">
			<h2>Belum punya kode?</h2>
			{#if data.price}
				<div class="price"><strong>{fmtRp(data.price)}</strong><span class="muted">sekali bayar</span></div>
			{/if}
			<p class="note">{data.buyNote || 'Hubungi admin untuk membeli kode Premium. Kode dikirim setelah pembayaran diterima.'}</p>
			{#if data.buyLink}
				<a class="btn secondary" href={data.buyLink} target="_blank" rel="noopener">Beli lewat WhatsApp</a>
			{/if}
		</div>
	</div>
{/if}

<section class="panel compare">
	<div class="panel-head"><h2>Gratis dan Premium</h2></div>
	<table>
		<thead><tr><th></th><th>Gratis</th><th>Premium</th></tr></thead>
		<tbody>
			<tr><td>Paket latihan gratis ({data.counts.free})</td><td>Ya</td><td>Ya</td></tr>
			<tr><td>Paket tryout Premium ({data.counts.paid})</td><td class="muted">Tidak</td><td>Ya</td></tr>
			<tr><td>Flashcard</td><td>Dek gratis</td><td>Semua dek</td></tr>
			<tr><td>Latih ulang soal yang pernah salah</td><td class="muted">Tidak</td><td>Ya</td></tr>
			<tr><td>Pembahasan dan analisis pengerjaan</td><td>Ya</td><td>Ya</td></tr>
			<tr><td>Materi belajar dan kuis</td><td>Ya</td><td>Ya</td></tr>
			<tr><td>Peringkat dan tryout akbar gratis</td><td>Ya</td><td>Ya</td></tr>
		</tbody>
	</table>
</section>

{#if data.codes.length}
	<section class="panel hist">
		<div class="panel-head"><h2>Kode yang sudah dipakai</h2></div>
		<ul>
			{#each data.codes as c (c.code)}
				<li>
					<code>{c.code}</code>
					<span class="small muted">{c.days === 0 ? 'Premium selamanya' : `Premium ${c.days} hari`} · dipakai {fmtDate(c.used_at)}</span>
				</li>
			{/each}
		</ul>
	</section>
{/if}

<style>
	.hero h1 { font-size: clamp(1.6rem, 3vw, 2rem); margin: 4px 0 6px; }
	.hero p { margin: 0 0 18px; color: var(--muted); max-width: 62ch; }
	.alert { margin-bottom: 14px; }
	.alert a { font-weight: 700; margin-left: 6px; }

	.status { display: flex; flex-direction: column; gap: 2px; padding: 14px 18px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); margin-bottom: 14px; }
	.status span { color: var(--muted); font-size: 0.92rem; }
	.status.on { border-color: color-mix(in srgb, var(--primary) 35%, var(--border)); background: var(--primary-soft); }

	.grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 14px; margin-bottom: 18px; align-items: stretch; }
	.redeem, .buy { padding: 20px; display: flex; flex-direction: column; gap: 8px; }
	.redeem { border-color: var(--primary); }
	h2 { margin: 0 0 6px; font-size: 1.1rem; }
	.redeem label { margin: 0; font-size: 0.88rem; }
	.row { display: flex; gap: 8px; }
	.row input { flex: 1; min-width: 0; font-size: 1.15rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; font-variant-numeric: tabular-nums; }
	.row input::placeholder { font-weight: 400; letter-spacing: 0.04em; }
	.row input.bad { border-color: var(--danger); }
	.err { margin: 0; color: var(--danger); font-size: 0.9rem; font-weight: 600; }
	.redeem p { margin: 0; }
	.price { display: flex; align-items: baseline; gap: 8px; }
	.price strong { font-size: 1.6rem; font-variant-numeric: tabular-nums; }
	.note { margin: 0 0 6px; color: var(--muted); font-size: 0.92rem; white-space: pre-line; }
	.buy .btn { align-self: flex-start; margin-top: auto; }

	.compare { margin-bottom: 18px; overflow-x: auto; }
	.compare table { width: 100%; border-collapse: collapse; }
	.compare th, .compare td { padding: 10px 18px; text-align: left; border-top: 1px solid var(--border); font-size: 0.92rem; }
	.compare th { text-transform: none; font-size: 0.85rem; color: var(--muted); }
	.compare th:not(:first-child), .compare td:not(:first-child) { width: 110px; font-weight: 600; }

	.hist ul { list-style: none; margin: 0; padding: 0; }
	.hist li { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; padding: 12px 18px; border-top: 1px solid var(--border); }
	code { font-weight: 700; letter-spacing: 0.05em; }

	@media (max-width: 760px) {
		.grid { grid-template-columns: 1fr; }
		.row { flex-direction: column; }
		.row .btn { width: 100%; justify-content: center; }
	}
</style>
