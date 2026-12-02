<script lang="ts">
	import { enhance } from '$app/forms';
	import AuthShell from '#lib/components/AuthShell.svelte';
	import PasswordInput from '#lib/components/PasswordInput.svelte';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
	let loading = $state(false);
</script>

<svelte:head><title>Daftar · TryoutCPNS</title></svelte:head>

<AuthShell title="Buat akun gratis" subtitle="Simpan riwayat nilai, dapatkan saran belajar, dan lihat peringkatmu." stats={data.authStats ?? undefined}>
	<form
		class="auth-form"
		method="POST"
		use:enhance={() => {
			loading = true;
			return async ({ update }) => {
				await update({ reset: false });
				loading = false;
			};
		}}
	>
		{#if form?.error}<div class="alert error">{form.error}</div>{/if}
		<div>
			<label for="name">Nama lengkap</label>
			<input id="name" name="name" required autocomplete="name" placeholder="Nama kamu" value={form?.name ?? ''} />
		</div>
		<div>
			<label for="email">Email</label>
			<input id="email" name="email" type="email" required autocomplete="email" placeholder="nama@gmail.com" value={form?.email ?? ''} />
		</div>
		<div>
			<label for="password">Kata sandi</label>
			<PasswordInput id="password" name="password" minlength={8} autocomplete="new-password" />
			<p class="hint">Minimal 8 huruf/angka. Tekan <strong>Lihat</strong> untuk memastikan ketikanmu benar, lalu catat di tempat aman.</p>
		</div>
		<button class="btn submit" disabled={loading}>{loading ? 'Membuat akun…' : 'Daftar'}</button>
	</form>


	<div class="switch">
		<span>Sudah punya akun?</span>
		<a class="btn secondary" href="/login">Masuk</a>
	</div>
</AuthShell>

<style>
	.auth-form { display: grid; gap: 18px; }
	.auth-form :global(input) { height: 48px; border-radius: 12px; font-size: 1rem; }
	.hint { margin: 8px 0 0; font-size: 0.84rem; color: var(--muted); }
	.submit { width: 100%; height: 50px; border-radius: 12px; font-size: 1.02rem; margin-top: 4px; }
	.switch { margin-top: 24px; padding-top: 22px; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: 10px; text-align: center; }
	.switch span { color: var(--muted); font-size: 0.92rem; }
	.switch .btn { height: 46px; border-radius: 12px; }
</style>
