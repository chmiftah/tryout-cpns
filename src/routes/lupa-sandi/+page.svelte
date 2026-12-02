<script lang="ts">
	import AuthShell from '#lib/components/AuthShell.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	const steps = [
		{ t: 'Hubungi admin/pengelola', d: 'Misalnya admin bimbel atau grup belajar tempat kamu mendapat aplikasi ini.' },
		{ t: 'Sebutkan email akunmu', d: 'Email yang kamu pakai saat mendaftar.' },
		{ t: 'Terima kata sandi sementara', d: 'Admin akan memberimu kata sandi sementara.' },
		{ t: 'Masuk & buat kata sandi baru', d: 'Setelah masuk, kamu langsung diminta membuat kata sandi baru.' }
	];
</script>

<svelte:head><title>Lupa kata sandi · TryoutCPNS</title></svelte:head>

<AuthShell title="Lupa kata sandi" subtitle="Akun dan riwayat nilaimu tetap aman. Ikuti langkah berikut untuk masuk kembali." stats={data.authStats ?? undefined}>
	<ol class="steps">
		{#each steps as s, i (s.t)}
			<li>
				<span class="n">{i + 1}</span>
				<div><strong>{s.t}</strong><p>{s.d}</p></div>
			</li>
		{/each}
	</ol>

	<div class="actions">
		{#if data.helpLink}
			<a class="btn wa" href={data.helpLink} target="_blank" rel="noopener">Hubungi admin lewat WhatsApp</a>
		{/if}
		<a class="btn {data.helpLink ? 'secondary' : ''}" href="/login">Kembali ke halaman masuk</a>
	</div>
</AuthShell>

<style>
	.steps { list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; }
	.steps li { display: flex; gap: 14px; align-items: flex-start; padding: 14px; border-radius: 14px; background: var(--surface-2); }
	.n { flex: none; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: var(--primary); color: var(--primary-ink); font-weight: 800; }
	.steps p { margin: 2px 0 0; color: var(--muted); font-size: 0.9rem; }
	.actions { margin-top: 24px; display: grid; gap: 10px; }
	.actions .btn { height: 48px; border-radius: 12px; }
	.wa { background: #1fa855; color: #fff; }
</style>
