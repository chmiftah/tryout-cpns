<script lang="ts">
	import { enhance } from '$app/forms';
	import PasswordInput from '#lib/components/PasswordInput.svelte';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
	const user = $derived(data.user!);
	const joined = $derived(new Date(data.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }));
</script>

<svelte:head><title>Profil · TryoutCPNS</title></svelte:head>

<div class="page-head">
	<h1>Profil</h1>
	<p class="muted">Kelola informasi akun dan keamanan.</p>
</div>

<div class="layout">
	<aside class="card me">
		<span class="avatar">{user.name.trim().charAt(0).toUpperCase()}</span>
		<h2>{user.name}</h2>
		<p class="muted small">{user.email}</p>
		<span class="badge {user.role === 'admin' ? 'ok' : ''}">{user.role === 'admin' ? 'Administrator' : 'Peserta'}</span>
		<dl>
			<div><dt>Bergabung</dt><dd>{joined}</dd></div>
			<div><dt>Latihan selesai</dt><dd>{data.stats.tryouts}</dd></div>
			<div><dt>Nilai terbaik</dt><dd>{data.stats.best ?? '—'}</dd></div>
			<div><dt>Kuis singkat</dt><dd>{data.stats.quizzes}</dd></div>
		</dl>
	</aside>

	<div class="stack">
		<form class="card stack" method="POST" action="?/profile" use:enhance={() => async ({ update }) => update({ reset: false })}>
			<div>
				<h2>Informasi akun</h2>
				<p class="muted small">Nama ditampilkan di ranking dan sidebar.</p>
			</div>
			{#if form?.form === 'profile'}
				<div class="alert {form.error ? 'error' : 'success'}">{form.error ?? form.success}</div>
			{/if}
			<div class="grid grid-2">
				<div><label for="name">Nama lengkap</label><input id="name" name="name" required minlength="2" value={user.name} /></div>
				<div><label for="email">Email</label><input id="email" value={user.email} disabled /></div>
			</div>
			<div><button class="btn">Simpan perubahan</button></div>
		</form>

		<form id="password" class="card stack" method="POST" action="?/password" use:enhance>
			<div>
				<h2>Ganti kata sandi</h2>
				<p class="muted small">Setelah diganti, akun akan dikeluarkan dari perangkat lain.</p>
			</div>
			{#if user.mustChangePassword}
				<div class="alert error must">
					<strong>Buat kata sandi baru dulu sebelum lanjut.</strong> Kamu masuk dengan kata sandi sementara dari admin.
					Ketik kata sandi sementara itu di kolom pertama, lalu buat kata sandi baru yang mudah kamu ingat.
				</div>
			{/if}
			{#if form?.form === 'password'}
				<div class="alert {form.error ? 'error' : 'success'}">{form.error ?? form.success}</div>
			{/if}
			<div><label for="current">Kata sandi saat ini</label><PasswordInput id="current" name="current" /></div>
			<div><label for="next">Kata sandi baru <span class="muted small">(minimal 8 huruf/angka)</span></label><PasswordInput id="next" name="next" minlength={8} autocomplete="new-password" /></div>
			<div><button class="btn">Ganti kata sandi</button></div>
		</form>
	</div>
</div>

<style>
	.layout { display: grid; grid-template-columns: 280px 1fr; gap: 16px; align-items: start; }
	@media (max-width: 860px) { .layout { grid-template-columns: 1fr; } }
	.me { text-align: center; }
	.me h2 { margin: 12px 0 2px; }
	.me p { margin: 0 0 10px; word-break: break-all; }
	.avatar {
		width: 72px; height: 72px; border-radius: 50%; display: inline-grid; place-items: center;
		background: var(--primary); color: var(--primary-ink); font-size: 1.8rem; font-weight: 800;
	}
	dl { margin: 18px 0 0; text-align: left; border-top: 1px solid var(--border); }
	dl div { display: flex; justify-content: space-between; padding: 9px 0; border-bottom: 1px solid var(--border); font-size: 0.9rem; }
	dt { color: var(--muted); }
	dd { margin: 0; font-weight: 700; }
	form h2 { margin-bottom: 2px; }
	form p { margin: 0; }
</style>
