<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { fmtDate } from '#lib/format.ts';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();

	const link = (hal: number) => {
		const p = new URLSearchParams(page.url.search);
		p.set('hal', String(hal));
		return `?${p}`;
	};
</script>

<svelte:head><title>Pengguna · Admin</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>Pengguna</h1>
		<p>{data.counts.total} akun &middot; {data.counts.admins} admin{#if data.counts.inactive} &middot; {data.counts.inactive} nonaktif{/if}</p>
	</div>
	<a class="btn" href="/admin/users/massal">Buat akun massal</a>
</header>

{#if page.url.searchParams.get('hapus')}<div class="alert success">Akun berhasil dihapus.</div>{/if}
{#if form?.error}<div class="alert error">{form.error}</div>{/if}
{#if form?.reset}
	<div class="panel resetbox">
		<strong>Kata sandi {form.reset.name} sudah direset.</strong>
		<p class="small">Berikan kata sandi sementara ini kepada {form.reset.email}. Kata sandi hanya ditampilkan sekali.</p>
		<div class="row">
			<code class="temp">{form.reset.temp}</code>
			<button class="btn sm secondary" type="button" onclick={() => navigator.clipboard?.writeText(form!.reset!.temp)}>Salin</button>
		</div>
		<p class="small muted">Setelah masuk dengan kata sandi ini, pengguna diminta membuat kata sandi baru.</p>
	</div>
{/if}

<form class="filters panel" method="GET">
	<input name="q" type="search" placeholder="Cari nama atau email…" value={data.filters.q} aria-label="Cari pengguna" />
	<select name="peran" value={data.filters.role} aria-label="Peran">
		<option value="">Semua peran</option>
		<option value="user">Peserta</option>
		<option value="admin">Admin</option>
	</select>
	<select name="status" value={data.filters.status} aria-label="Status">
		<option value="">Semua status</option>
		<option value="aktif">Aktif</option>
		<option value="nonaktif">Nonaktif</option>
		<option value="belum-latihan">Belum pernah latihan</option>
	</select>
	<button class="btn secondary">Terapkan</button>
	{#if data.filters.q || data.filters.role || data.filters.status}<a class="small" href="/admin/users">Hapus filter</a>{/if}
</form>

<div class="panel table-wrap tbl">
	<table>
		<thead>
			<tr><th>Pengguna</th><th>Peran</th><th>Status</th><th class="num">Latihan</th><th class="num">Terbaik</th><th>Terakhir aktif</th><th></th></tr>
		</thead>
		<tbody>
			{#each data.rows as u (u.id)}
				<tr class:off={!u.active}>
					<td>
						<a class="name" href="/admin/users/{u.id}">{u.name}{u.id === data.me ? ' (kamu)' : ''}</a>
						<span class="small muted block">{u.email} &middot; daftar {fmtDate(u.created_at)}</span>
					</td>
					<td>
						{#if u.id === data.me}
							<span class="small">Admin</span>
						{:else}
							<form method="POST" action="?/role" use:enhance class="inline">
								<input type="hidden" name="id" value={u.id} />
								<input type="hidden" name="role" value={u.role === 'admin' ? 'user' : 'admin'} />
								<span class="small">{u.role === 'admin' ? 'Admin' : 'Peserta'}</span>
								<button class="linkbtn" title={u.role === 'admin' ? 'Jadikan peserta' : 'Jadikan admin'}>ubah</button>
							</form>
						{/if}
					</td>
					<td>
						{#if !u.active}<span class="st bad">Nonaktif</span>
						{:else if u.must_change_password}<span class="st warn">Menunggu ganti sandi</span>
						{:else}<span class="st ok">Aktif</span>{/if}
					</td>
					<td class="num">{u.tryouts}</td>
					<td class="num">{u.best ?? '—'}</td>
					<td class="small muted">{u.last ? fmtDate(u.last) : '—'}</td>
					<td class="acts">
						<a class="btn sm secondary" href="/admin/users/{u.id}">Detail</a>
						{#if u.id !== data.me}
							<form method="POST" action="?/reset" use:enhance={({ cancel }) => { if (!confirm(`Reset kata sandi ${u.name}? Kata sandi lamanya tidak bisa dipakai lagi.`)) cancel(); }}>
								<input type="hidden" name="id" value={u.id} />
								<button class="btn sm secondary">Reset sandi</button>
							</form>
						{/if}
					</td>
				</tr>
			{:else}
				<tr><td colspan="7" class="muted empty">Tidak ada pengguna yang cocok.</td></tr>
			{/each}
		</tbody>
	</table>
</div>

{#if data.pages > 1}
	<div class="pager">
		{#if data.page > 1}<a class="btn sm secondary" href={link(data.page - 1)}>Sebelumnya</a>{/if}
		<span class="small muted">Halaman {data.page} dari {data.pages} &middot; {data.total} pengguna</span>
		{#if data.page < data.pages}<a class="btn sm secondary" href={link(data.page + 1)}>Berikutnya</a>{/if}
	</div>
{/if}

<style>
	.resetbox { border-color: var(--warning); background: var(--warning-soft); margin-bottom: 16px; display: grid; gap: 6px; }
	.resetbox p { margin: 0; }
	.temp { font-size: 1.35rem; font-weight: 800; letter-spacing: 0.08em; padding: 6px 14px; border-radius: 8px; background: var(--surface); }

	.filters { display: grid; grid-template-columns: minmax(0, 1fr) 160px 200px auto auto; gap: 10px; align-items: center; padding: 12px; margin-bottom: 14px; }
	.tbl { padding: 0; overflow: hidden; }
	th { background: var(--surface-2); }
	th, td { padding: 11px 14px; vertical-align: middle; }
	.num { text-align: right; font-variant-numeric: tabular-nums; }
	.block { display: block; }
	.name { font-weight: 600; color: var(--text); }
	.name:hover { color: var(--primary); }
	tr.off td { opacity: 0.6; }
	.inline { display: flex; align-items: center; gap: 6px; }
	.linkbtn { border: 0; background: none; padding: 0; font: inherit; font-size: 0.82rem; color: var(--primary); cursor: pointer; }
	.linkbtn:hover { text-decoration: underline; }
	.st { font-size: 0.82rem; font-weight: 600; }
	.st.ok { color: var(--success); }
	.st.warn { color: var(--warning); }
	.st.bad { color: var(--danger); }
	.acts { display: flex; gap: 6px; justify-content: flex-end; white-space: nowrap; }
	.empty { text-align: center; padding: 28px; }
	.pager { display: flex; justify-content: center; align-items: center; gap: 12px; margin-top: 16px; }
	@media (max-width: 860px) { .filters { grid-template-columns: 1fr 1fr; } .filters input { grid-column: 1 / -1; } }
</style>
