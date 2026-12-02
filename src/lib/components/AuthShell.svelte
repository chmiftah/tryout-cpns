<script lang="ts">
	import type { Snippet } from 'svelte';
	import ThemeToggle from './ThemeToggle.svelte';

	let {
		title,
		subtitle,
		stats,
		children
	}: { title: string; subtitle: string; stats?: { questions: number; materials: number }; children: Snippet } = $props();

	// Format resmi SKD — informasi yang benar-benar berguna bagi calon peserta.
	const format = [
		{ code: 'TWK', name: 'Wawasan Kebangsaan', n: 30, max: 150, pg: 65 },
		{ code: 'TIU', name: 'Kemampuan Umum', n: 35, max: 175, pg: 80 },
		{ code: 'TKP', name: 'Sikap Kerja', n: 45, max: 225, pg: 166 }
	];
</script>

<div class="auth">
	<aside class="side">
		<a class="brand" href="/">
			<span class="logo" aria-hidden="true">
				<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" /></svg>
			</span>
			TryoutCPNS
		</a>

		<div class="pitch">
			<h2>Latihan Seleksi Kompetensi Dasar CPNS</h2>
			<p>Simulasi dengan format, waktu, dan cara penilaian yang sama dengan ujian CAT BKN. Setiap soal dilengkapi pembahasan.</p>
		</div>

		<div class="format">
			<table>
				<caption>Format SKD &middot; 110 soal &middot; 100 menit</caption>
				<thead>
					<tr><th scope="col">Bagian</th><th scope="col">Soal</th><th scope="col">Nilai maks.</th><th scope="col">Batas lulus</th></tr>
				</thead>
				<tbody>
					{#each format as f (f.code)}
						<tr>
							<th scope="row"><span class="code">{f.code}</span>{f.name}</th>
							<td>{f.n}</td>
							<td>{f.max}</td>
							<td><b>{f.pg}</b></td>
						</tr>
					{/each}
				</tbody>
			</table>
			{#if stats}
				<p class="bank">Bank soal saat ini: {stats.questions} soal dan {stats.materials} materi belajar.</p>
			{/if}
		</div>
	</aside>

	<main class="form-side">
		<div class="form-top">
			<a class="home" href="/">Kembali ke beranda</a>
			<ThemeToggle />
		</div>
		<div class="form-wrap">
			<h1>{title}</h1>
			<p class="sub">{subtitle}</p>
			{@render children()}
		</div>
		<p class="legal">Platform latihan mandiri. Tidak berafiliasi dengan BKN.</p>
	</main>
</div>

<style>
	.auth { display: grid; grid-template-columns: minmax(420px, 1fr) minmax(420px, 540px); min-height: 100vh; background: var(--surface); }

	.side {
		display: flex; flex-direction: column; gap: 40px; padding: 40px clamp(32px, 5vw, 72px);
		background: var(--primary); color: #fff;
	}
	:root[data-theme='dark'] .side { background: #131c30; }
	.brand { display: inline-flex; align-items: center; gap: 10px; color: #fff; font-weight: 700; font-size: 1.05rem; text-decoration: none !important; }
	.logo { width: 32px; height: 32px; border-radius: 8px; display: grid; place-items: center; background: rgb(255 255 255 / 0.14); }
	.pitch { margin-top: auto; max-width: 520px; }
	.pitch h2 { font-size: clamp(1.7rem, 2.6vw, 2.25rem); line-height: 1.2; margin: 0 0 14px; }
	.pitch p { margin: 0; color: rgb(255 255 255 / 0.78); font-size: 1.02rem; line-height: 1.6; }

	.format { max-width: 520px; margin-bottom: auto; }
	table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
	caption { text-align: left; font-weight: 600; font-size: 0.85rem; color: rgb(255 255 255 / 0.7); padding-bottom: 10px; }
	th, td { padding: 11px 0; border-bottom: 1px solid rgb(255 255 255 / 0.14); text-align: right; color: #fff; font-weight: 400; }
	thead th { font-size: 0.75rem; text-transform: none; letter-spacing: 0; color: rgb(255 255 255 / 0.6); font-weight: 500; padding-top: 0; }
	th:first-child { text-align: left; }
	tbody th { font-weight: 500; text-transform: none; letter-spacing: 0; font-size: 0.92rem; }
	.code { display: inline-block; width: 40px; font-weight: 700; font-size: 0.78rem; color: rgb(255 255 255 / 0.65); }
	td b { font-weight: 700; }
	.bank { margin: 14px 0 0; font-size: 0.85rem; color: rgb(255 255 255 / 0.7); }

	.form-side { display: flex; flex-direction: column; padding: 28px clamp(24px, 5vw, 64px); }
	.form-top { display: flex; justify-content: space-between; align-items: center; }
	.home { color: var(--muted); font-weight: 500; font-size: 0.9rem; }
	.form-wrap { margin: auto 0; width: 100%; max-width: 380px; align-self: center; padding: 32px 0; }
	.form-wrap h1 { font-size: 1.75rem; margin: 0 0 6px; }
	.sub { color: var(--muted); margin: 0 0 28px; }
	.legal { text-align: center; font-size: 0.78rem; color: var(--muted); margin: 0; }

	@media (max-width: 980px) {
		.auth { grid-template-columns: 1fr; }
		.side { padding: 20px; gap: 0; }
		.pitch, .format { display: none; }
		.form-side { padding: 20px; }
		.form-wrap { padding: 20px 0 28px; margin: 0 auto; }
	}
</style>
