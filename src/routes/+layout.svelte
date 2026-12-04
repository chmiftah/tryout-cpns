<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import Topbar from '#lib/components/Topbar.svelte';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import HelpButton from '#lib/components/HelpButton.svelte';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	// Ikon garis sederhana (24×24, stroke).
	const ICONS: Record<string, string> = {
		dashboard: 'M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z',
		tryout: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9',
		belajar: 'M2 4h7a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-7a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h8z',
		riwayat: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 3',
		ranking: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3',
		admin: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
		logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
		// Ikon menu pengelola
		ringkasan: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
		soal: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
		analisis: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
		materi: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5',
		paket: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8',
		pengguna: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
		premium: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z',
		ulang: 'M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5',
		flash: 'M4 7h12v13H4zM8 4h12v13',
		akbar: 'M3 4h18v18H3zM16 2v4M8 2v4M3 10h18M8 14h2M14 14h2M8 18h2',
		formasi: 'M3 7h18v13H3zM8 7V4h8v3M3 13h18M11 12h2v2h-2z',
		panduan: 'M4 4h11l5 5v11H4zM15 4v5h5M8 13h8M8 17h5',
		kode: 'M15 7a4 4 0 1 1-3.9 4.9L3 20v-3h3v-3h3l2.1-2.1A4 4 0 0 1 15 7zM16 10h.01',
		laporan: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M12 18v-6M9 15l3 3 3-3',
		collapse: 'M15 18l-6-6 6-6',
		menu: 'M3 6h18M3 12h18M3 18h18',
		close: 'M18 6L6 18M6 6l12 12'
	};

	const groups = $derived([
		{
			label: 'Menu utama',
			items: [
				{ href: '/dashboard', label: 'Beranda', icon: 'dashboard' },
				{ href: '/tryout', label: 'Latihan Ujian', icon: 'tryout' },
				{ href: '/soal-salah', label: 'Soal Salah', icon: 'ulang' },
				{ href: '/akbar', label: 'Tryout Akbar', icon: 'akbar' },
				{ href: '/belajar', label: 'Belajar', icon: 'belajar' },
				{ href: '/flashcard', label: 'Flashcard', icon: 'flash' },
				{ href: '/formasi', label: 'Formasi', icon: 'formasi' },
				{ href: '/langganan', label: data.premium ? 'Premium aktif' : 'Premium', icon: 'premium' }
			]
		},
		{
			label: 'Progres',
			items: [
				{ href: '/riwayat', label: 'Riwayat Nilai', icon: 'riwayat' },
				{ href: '/ranking', label: 'Peringkat', icon: 'ranking' }
			]
		},
		...(data.user?.role === 'admin'
			? [
					{
						label: 'Pengelola',
						items: [
							{ href: '/admin', label: 'Ringkasan', icon: 'ringkasan', exact: true },
							{ href: '/admin/soal', label: 'Bank Soal', icon: 'soal' },
							{ href: '/admin/analisis', label: 'Analisis Soal', icon: 'analisis' },
							{ href: '/admin/paket', label: 'Paket Tryout', icon: 'paket' },
							{ href: '/admin/akbar', label: 'Tryout Akbar', icon: 'akbar' },
							{ href: '/admin/materi', label: 'Materi', icon: 'materi' },
							{ href: '/admin/artikel', label: 'Panduan', icon: 'panduan' },
							{ href: '/admin/flashcard', label: 'Flashcard', icon: 'flash' },
							{ href: '/admin/formasi', label: 'Formasi', icon: 'formasi' },
							{ href: '/admin/users', label: 'Pengguna', icon: 'pengguna' },
							{ href: '/admin/kode', label: 'Kode Premium', icon: 'kode' },
							{ href: '/admin/laporan', label: 'Laporan', icon: 'laporan' }
						]
					}
				]
			: [])
	]);

	const isLanding = $derived(page.url.pathname === '/');
	// Halaman publik untuk tamu (juga muncul di menu HP).
	const PUBLIC_LINKS = [
		{ href: '/formasi', label: 'Formasi' },
		{ href: '/materi', label: 'Materi' },
		{ href: '/soal', label: 'Contoh soal' },
		{ href: '/panduan', label: 'Panduan' }
	];
	// Halaman masuk/daftar punya tata letak layar penuh sendiri (AuthShell).
	const isAuth = $derived(['/login', '/register', '/lupa-sandi'].includes(page.url.pathname));
	const inExam = $derived(/^\/tryout\/\d+/.test(page.url.pathname));
	const withSidebar = $derived(!!data.user && !inExam);
	const isActive = (href: string, exact = false) =>
		page.url.pathname === href || (!exact && page.url.pathname.startsWith(href + '/'));

	let mini = $state(false); // sidebar diperkecil (desktop)
	let drawerOpen = $state(false); // sidebar terbuka (HP)
	let mnav = $state<HTMLDetailsElement>(); // menu tamu di HP

	onMount(() => {
		try {
			mini = localStorage.getItem('sidebar-mini') === '1';
		} catch {}
	});
	function toggleMini() {
		mini = !mini;
		try {
			localStorage.setItem('sidebar-mini', mini ? '1' : '0');
		} catch {}
	}
	// Tutup drawer setiap kali halaman berganti.
	$effect(() => {
		page.url.pathname;
		drawerOpen = false;
		if (mnav) mnav.open = false;
	});
</script>

{#snippet icon(name: string)}
	<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d={ICONS[name]} />
	</svg>
{/snippet}

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>TryoutCPNS</title>
</svelte:head>

{#if withSidebar && data.user}
	<div class="shell" class:mini>
		{#if drawerOpen}
			<div class="scrim" role="presentation" onclick={() => (drawerOpen = false)}></div>
		{/if}

		<aside class="sidebar" class:open={drawerOpen} aria-label="Menu utama">
			<div class="side-head">
				<a class="brand" href="/dashboard" title="TryoutCPNS">
					<span class="logo" aria-hidden="true">
						<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" /></svg>
					</span>
					<span class="label brand-text">
						<strong>Tryout<span class="accent">CPNS</span></strong>
						<small>Latihan SKD CPNS</small>
					</span>
				</a>
				<button class="iconbtn close" onclick={() => (drawerOpen = false)} aria-label="Tutup menu">{@render icon('close')}</button>
			</div>

			<nav>
				{#each groups as g (g.label)}
					<div class="group">
						<span class="group-label label">{g.label}</span>
						{#each g.items as l (l.href)}
							<a href={l.href} class:active={isActive(l.href, 'exact' in l && l.exact)} title={mini ? l.label : undefined} aria-current={isActive(l.href, 'exact' in l && l.exact) ? 'page' : undefined}>
								{@render icon(l.icon)}<span class="label">{l.label}</span>{#if 'count' in l && l.count}<span class="count" title="{l.count} perlu dicek">{l.count}</span>{/if}
							</a>
						{/each}
					</div>
				{/each}
			</nav>

			<div class="side-foot">
				<button class="collapse" onclick={toggleMini} title={mini ? 'Perlebar menu' : undefined} aria-label={mini ? 'Perlebar menu' : 'Perkecil menu'}>
					{@render icon('collapse')}<span class="label">Perkecil menu</span>
				</button>
			</div>
		</aside>

		<main class="content">
			<Topbar user={data.user} premium={data.premium} onMenu={() => (drawerOpen = true)} />
			<div class="container">{@render children()}</div>
			{#if data.helpLink}<HelpButton href={data.helpLink} />{/if}
		</main>
	</div>
{:else}
	{#if !inExam && !isAuth}
		<header class="topbar">
			<div class="bar">
				<a class="brand" href="/">Tryout<span class="accent">CPNS</span></a>
				<nav class="guest">
					{#if isLanding}
						<a class="anchor" href="#coba">Coba soal</a>
						<a class="anchor" href="#harga">Harga</a>
						<a class="anchor" href="#faq">FAQ</a>
					{/if}
					{#each PUBLIC_LINKS as l (l.href)}
						<a class="anchor" href={l.href} class:on={page.url.pathname.startsWith(l.href)}>{l.label}</a>
					{/each}
					<span class="sep"></span>
					<details class="mnav" bind:this={mnav}>
						<summary aria-label="Buka menu">Menu</summary>
						<div class="mnav-list">
							{#each PUBLIC_LINKS as l (l.href)}<a href={l.href}>{l.label}</a>{/each}
						</div>
					</details>
					<ThemeToggle />
					<a href="/login">Masuk</a>
					<a class="btn sm" href="/register">{isLanding ? 'Coba gratis' : 'Daftar'}</a>
				</nav>
			</div>
		</header>
	{/if}
	<main class={inExam || isLanding || isAuth ? '' : 'container'}>
		{@render children()}
	</main>
{/if}

<style>
	.brand { font-weight: 800; font-size: 1.15rem; color: var(--text); text-decoration: none !important; white-space: nowrap; }
	.accent { color: var(--primary); }

	/* ---------- Tamu (belum login) ---------- */
	.topbar { background: var(--surface); border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 10; }
	.bar { max-width: 1100px; margin: 0 auto; padding: 10px 16px; display: flex; align-items: center; justify-content: space-between; }
	.guest { display: flex; align-items: center; gap: 8px; }
	.guest a:not(.btn) { color: var(--muted); font-weight: 600; padding: 6px 10px; border-radius: 8px; }
	.guest a:not(.btn):hover { color: var(--text); background: var(--surface-2); text-decoration: none; }
	.sep { width: 1px; height: 20px; background: var(--border); margin: 0 6px; }
	.topbar { backdrop-filter: saturate(1.4) blur(8px); background: color-mix(in srgb, var(--surface) 88%, transparent); }
	.guest a.on { color: var(--primary); }
	.mnav { display: none; position: relative; }
	.mnav summary { list-style: none; cursor: pointer; font-weight: 600; color: var(--muted); padding: 6px 10px; border-radius: 8px; }
	.mnav summary::-webkit-details-marker { display: none; }
	.mnav[open] summary { background: var(--surface-2); color: var(--text); }
	.mnav-list {
		position: absolute; right: 0; top: calc(100% + 8px); min-width: 180px; display: grid; padding: 6px;
		background: var(--surface); border: 1px solid var(--border); border-radius: 12px; box-shadow: var(--shadow);
	}
	.mnav-list a { padding: 10px 12px !important; }
	@media (max-width: 760px) {
		.anchor, .sep { display: none; }
		.mnav { display: block; }
	}

	/* ---------- Sidebar ---------- */
	.shell { --side-w: 256px; display: grid; grid-template-columns: var(--side-w) 1fr; min-height: 100vh; transition: grid-template-columns 0.18s ease; }
	.shell.mini { --side-w: 76px; }

	.sidebar {
		position: sticky; top: 0; height: 100vh;
		display: flex; flex-direction: column;
		background: var(--surface); border-right: 1px solid var(--border);
		padding: 0 14px 14px; overflow-x: hidden; overflow-y: auto;
	}
	/* Tinggi kepala sidebar = tinggi navbar, supaya garisnya sejajar */
	.side-head { height: 64px; flex: none; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 -14px 10px; padding: 0 18px; border-bottom: 1px solid var(--border); }
	.side-head .brand { display: flex; align-items: center; gap: 11px; min-width: 0; }
	.logo { flex: none; width: 34px; height: 34px; border-radius: 8px; display: grid; place-items: center; background: var(--primary); }
	:root[data-theme='dark'] .logo { background: #1c2a4a; }
	.brand-text { display: flex; flex-direction: column; line-height: 1.15; }
	.brand-text strong { font-size: 1.08rem; letter-spacing: -0.01em; }
	.brand-text small { font-size: 0.72rem; color: var(--muted); font-weight: 500; }

	.sidebar nav { display: flex; flex-direction: column; gap: 14px; }
	.group { display: flex; flex-direction: column; gap: 2px; }
	.group-label { padding: 0 12px 4px; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); opacity: 0.85; }
	.sidebar nav a {
		position: relative; display: flex; align-items: center; gap: 12px; height: 42px; padding: 0 12px;
		border-radius: 10px; color: var(--muted); font-size: 0.93rem; font-weight: 600; text-decoration: none !important; white-space: nowrap;
		transition: background 0.12s, color 0.12s;
	}
	.sidebar nav a :global(svg) { flex: none; }
	.sidebar nav a:hover { background: var(--surface-2); color: var(--text); }
	.sidebar nav a.active { background: var(--primary-soft); color: var(--primary); font-weight: 700; }
	.count { margin-left: auto; min-width: 20px; height: 20px; padding: 0 6px; border-radius: 10px; background: var(--danger); color: #fff; font-size: 0.72rem; font-weight: 700; display: grid; place-items: center; }
	.shell.mini .count { position: absolute; top: 4px; right: 6px; min-width: 16px; height: 16px; padding: 0 4px; font-size: 0.62rem; margin: 0; }
	.sidebar nav a.active::before {
		content: ''; position: absolute; left: -14px; top: 10px; bottom: 10px; width: 4px; border-radius: 0 4px 4px 0; background: var(--primary);
	}

	.side-foot { margin-top: auto; padding-top: 16px; display: flex; flex-direction: column; gap: 10px; }
	.collapse {
		display: flex; align-items: center; gap: 10px; height: 38px; padding: 0 12px; border-radius: 10px;
		border: 1px solid var(--border); background: none; color: var(--muted); font: inherit; font-size: 0.85rem; font-weight: 600; cursor: pointer;
	}
	.collapse:hover { color: var(--text); background: var(--surface-2); }
	.collapse :global(svg) { flex: none; width: 18px; height: 18px; transition: transform 0.18s ease; }

	/* Mode mini: hanya ikon */
	.shell.mini .label { display: none; }
	.shell.mini .sidebar { padding-left: 12px; padding-right: 12px; }
	.shell.mini .side-head { justify-content: center; padding: 0; margin: 0 -12px 10px; }
	.shell.mini .sidebar nav { gap: 6px; }
	.shell.mini .group + .group { border-top: 1px solid var(--border); padding-top: 6px; }
	.shell.mini .sidebar nav a { justify-content: center; padding: 0; height: 44px; }
	.shell.mini .sidebar nav a.active::before { left: -12px; }
	.shell.mini .collapse { justify-content: center; padding: 0; }
	.shell.mini .collapse :global(svg) { transform: rotate(180deg); }

	.content { min-width: 0; }
	/* Area konten setelah login: lebih lebar di layar besar, tetap nyaman dibaca.
	   Ruang bawah ekstra agar tombol bantuan melayang tidak menutupi isi. */
	.content .container { max-width: 1360px; padding: 28px clamp(16px, 3vw, 40px) 104px; }
	.iconbtn { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 10px; border: 0; background: none; color: var(--text); cursor: pointer; flex: none; }
	.iconbtn:hover { background: var(--surface-2); }
	.close, .scrim { display: none; }

	/* ---------- HP: sidebar jadi drawer ---------- */
	@media (max-width: 860px) {
		.shell, .shell.mini { grid-template-columns: 1fr; }
		.sidebar {
			position: fixed; inset: 0 auto 0 0; z-index: 30;
			transform: translateX(-100%); transition: transform 0.2s ease;
			box-shadow: 0 0 40px rgb(0 0 0 / 0.25);
		}
		.sidebar.open { transform: none; }
		.scrim { display: block; position: fixed; inset: 0; background: rgb(0 0 0 / 0.45); z-index: 25; }
		.close { display: grid; }
		.collapse { display: none; }
		/* Di HP selalu tampil lengkap walau mode mini aktif di desktop */
		.shell.mini .label { display: inline; }
		.shell.mini .brand-text, .shell.mini .group-label { display: flex; }
		.shell.mini .sidebar { padding: 0 14px 14px; }
		.shell.mini .side-head { justify-content: space-between; padding: 0 18px; margin: 0 -14px 10px; }
		.shell.mini .sidebar nav a { justify-content: flex-start; padding: 0 12px; height: 42px; }
		.shell.mini .group + .group { border-top: 0; padding-top: 0; }
		.sidebar { width: 272px; }
	}
</style>
