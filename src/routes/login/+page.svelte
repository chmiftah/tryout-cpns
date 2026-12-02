<script lang="ts">
	import { enhance } from '$app/forms';
	import AuthShell from '#lib/components/AuthShell.svelte';
	import PasswordInput from '#lib/components/PasswordInput.svelte';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
	let loading = $state(false);
</script>

<svelte:head><title>Masuk · TryoutCPNS</title></svelte:head>

<AuthShell title="Masuk" subtitle="Lanjutkan latihan dan lihat perkembangan nilaimu." stats={data.authStats ?? undefined}>
	<form
		class="auth-form"
		method="POST"
		use:enhance={() => {
			loading = true;
			return async ({ update }) => {
				await update();
				loading = false;
			};
		}}
	>
		{#if form?.error}<div class="alert error">{form.error}</div>{/if}
		<div>
			<label for="email">Email</label>
			<input id="email" name="email" type="email" required autocomplete="email" placeholder="nama@gmail.com" value={form?.email ?? ''} />
		</div>
		<div>
			<div class="label-row"><label for="password">Kata sandi</label><a href="/lupa-sandi">Lupa kata sandi?</a></div>
			<PasswordInput id="password" name="password" />
		</div>
		<button class="btn submit" disabled={loading}>{loading ? 'Memproses…' : 'Masuk'}</button>
	</form>

	<div class="switch">
		<span>Belum punya akun?</span>
		<a class="btn secondary" href="/register">Daftar gratis</a>
	</div>
</AuthShell>

<style>
	.auth-form { display: grid; gap: 18px; }
	.auth-form :global(input) { height: 48px; border-radius: 12px; font-size: 1rem; }
	.label-row { display: flex; justify-content: space-between; align-items: baseline; }
	.label-row a { font-size: 0.88rem; font-weight: 600; }
	.submit { width: 100%; height: 50px; border-radius: 12px; font-size: 1.02rem; margin-top: 4px; }
	.switch { margin-top: 28px; padding-top: 22px; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: 10px; align-items: stretch; text-align: center; }
	.switch span { color: var(--muted); font-size: 0.92rem; }
	.switch .btn { height: 46px; border-radius: 12px; }
</style>
