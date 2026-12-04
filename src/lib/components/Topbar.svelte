<script lang="ts">
	import { page } from '$app/state';
	import ThemeToggle from './ThemeToggle.svelte';

	interface User { name: string; email: string; role: string }
	let { user, premium = false, onMenu }: { user: User; premium?: boolean; onMenu: () => void } = $props();

	const isAdmin = $derived(user.role === 'admin');
	const initial = $derived(user.name.trim().charAt(0).toUpperCase());
	const inAdmin = $derived(page.url.pathname.startsWith('/admin'));

	// ---------- Breadcrumb ----------
	const LABELS: Record<string, string> = {
		dashboard: 'Beranda', tryout: 'Latihan Ujian', belajar: 'Belajar', riwayat: 'Riwayat Nilai', ranking: 'Peringkat',
		profil: 'Profil', hasil: 'Hasil', admin: 'Admin', soal: 'Bank soal', materi: 'Materi',
		paket: 'Paket tryout', users: 'Pengguna', analisis: 'Analisis soal', laporan: 'Laporan', massal: 'Buat akun massal', langganan: 'Premium', akbar: 'Tryout Akbar', 'soal-salah': 'Soal Salah', flashcard: 'Flashcard', 'hari-ini': 'Kartu hari ini', kode: 'Kode Premium', import: 'Import soal', figural: 'Soal figural', baru: 'Tambah baru', formasi: 'Formasi', artikel: 'Panduan', panduan: 'Panduan'
	};
	/** Judul untuk segmen dinamis, diambil dari data halaman bila ada. */
	function dynamicLabel(parent: string, seg: string): string {
		const d = page.data as Record<string, any>;
		if (parent === 'hasil') return d.attempt?.title ?? `#${seg}`;
		if (parent === 'belajar') return seg === 'semua' ? 'Semua materi' : (d.material?.title ?? seg);
		if (parent === 'tryout' && seg === 'semua') return 'Semua paket';
		if (parent === 'materi') return d.material?.title ?? `Edit #${seg}`;
		if (parent === 'paket') return d.pkg?.name ?? `Edit #${seg}`;
		if (parent === 'users') return d.member?.name ?? `#${seg}`;
		if (parent === 'flashcard') return seg === 'hari-ini' ? 'Kartu hari ini' : (d.deck?.title ?? `Dek #${seg}`);
		if (parent === 'formasi') return d.formasi?.jabatan ?? `#${seg}`;
		if (parent === 'panduan') return d.article?.title ?? seg;
		if (parent === 'artikel') return seg === 'baru' ? 'Tulis artikel' : (d.article?.title ?? `#${seg}`);
		if (parent === 'akbar') return seg === 'baru' ? 'Tambah baru' : (d.ev?.title ?? `#${seg}`);
		return /^\d+$/.test(seg) ? `Edit #${seg}` : seg;
	}
	const crumbs = $derived.by(() => {
		const parts = page.url.pathname.split('/').filter(Boolean);
		let href = '';
		return parts.map((seg, i) => {
			href += `/${seg}`;
			const label =
				seg === 'soal' && parts[i - 2] === 'paket' ? 'Soal paket'
				: seg === 'analisis' && parts[i - 2] === 'hasil' ? 'Analisis'
				: LABELS[seg] && !(i > 0 && parts[i - 1] === 'belajar') ? LABELS[seg]
				: dynamicLabel(parts[i - 1] ?? '', seg);
			// /hasil tidak punya halaman sendiri → arahkan ke Riwayat
			return { href: seg === 'hasil' ? '/riwayat' : href, label };
		});
	});

	const title = $derived(crumbs.at(-1)?.label ?? 'Beranda');
	const parents = $derived(crumbs.slice(0, -1));
	let q = $state('');

	// ---------- Menu profil ----------
	let open = $state(false);
	let box = $state<HTMLElement>();
	const onWindowClick = (e: MouseEvent) => {
		if (open && box && !box.contains(e.target as Node)) open = false;
	};
	const onKey = (e: KeyboardEvent) => {
		if (e.key === 'Escape') open = false;
	};
	$effect(() => {
		page.url.pathname;
		open = false;
	});

	const I = {
		menu: 'M3 6h18M3 12h18M3 18h18',
		search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3',
		user: 'M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',
		lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
		history: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 3',
		admin: 'M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z',
		home: 'M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z',
		play: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9',
		logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
		chev: 'M6 9l6 6 6-6'
	};
</script>

{#snippet ic(d: string, size = 18)}
	<svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path {d} /></svg>
{/snippet}

<svelte:window onclick={onWindowClick} onkeydown={onKey} />

<header class="topnav">
	<button class="iconbtn menu-btn" onclick={onMenu} aria-label="Buka menu">{@render ic(I.menu, 20)}</button>

	<div class="heading">
		{#if parents.length}
			<nav class="crumbs" aria-label="Breadcrumb">
				{#each parents as c, i (c.href + i)}
					<a href={c.href}>{c.label}</a><span aria-hidden="true">/</span>
				{/each}
			</nav>
		{/if}
		<strong class="title" aria-current="page">{title}</strong>
	</div>

	<form class="search" action="/belajar" method="GET" role="search">
		{@render ic(I.search, 17)}
		<input name="q" type="search" placeholder="Cari materi…" aria-label="Cari materi" bind:value={q} />
	</form>

	<div class="right">
		{#if isAdmin}
			<a class="btn-ghost" href={inAdmin ? '/dashboard' : '/admin'} title={inAdmin ? 'Lihat sebagai peserta' : 'Panel admin'}>
				{@render ic(inAdmin ? I.home : I.admin, 17)}<span>{inAdmin ? 'Mode peserta' : 'Panel admin'}</span>
			</a>
		{/if}
		{#if !inAdmin}
			<a class="btn-primary" href="/tryout" title="Mulai latihan ujian">{@render ic(I.play, 17)}<span>Mulai latihan</span></a>
		{/if}

		<ThemeToggle />
		<span class="divider" aria-hidden="true"></span>

		<div class="profile" bind:this={box}>
			<button class="trigger" onclick={() => (open = !open)} aria-haspopup="menu" aria-expanded={open} aria-label="Menu profil">
				<span class="avatar">{initial}</span>
				<span class="who"><strong>{user.name}</strong><small>{isAdmin ? 'Administrator' : premium ? 'Peserta Premium' : 'Peserta'}</small></span>
				<span class="chev" class:up={open}>{@render ic(I.chev, 16)}</span>
			</button>

			{#if open}
				<div class="menu" role="menu">
					<div class="menu-head">
						<span class="avatar lg">{initial}</span>
						<div class="min0">
							<strong class="ellipsis">{user.name}</strong>
							<div class="small muted email">{user.email}</div>
						</div>
					</div>
					<a role="menuitem" href="/profil">{@render ic(I.user)} Profil saya</a>
					<a role="menuitem" href="/profil#password">{@render ic(I.lock)} Ganti kata sandi</a>
					<a role="menuitem" href="/riwayat">{@render ic(I.history)} Riwayat nilai</a>
					{#if !isAdmin}<a role="menuitem" href="/langganan">{@render ic(I.lock)} {premium ? 'Premium aktif' : 'Buka Premium'}</a>{/if}
					{#if isAdmin}
						<a role="menuitem" href={inAdmin ? '/dashboard' : '/admin'}>
							{@render ic(inAdmin ? I.home : I.admin)} {inAdmin ? 'Beranda peserta' : 'Panel admin'}
						</a>
					{/if}
					<form method="POST" action="/logout">
						<button role="menuitem" class="danger">{@render ic(I.logout)} Keluar</button>
					</form>
				</div>
			{/if}
		</div>
	</div>
</header>

<style>
	.topnav {
		position: sticky; top: 0; z-index: 15;
		display: flex; align-items: center; gap: 16px;
		height: 64px; padding: 0 clamp(16px, 3vw, 40px);
		background: color-mix(in srgb, var(--surface) 90%, transparent);
		backdrop-filter: saturate(1.4) blur(10px);
		border-bottom: 1px solid var(--border);
	}

	/* Judul halaman */
	.heading { display: flex; flex-direction: column; justify-content: center; min-width: 0; flex: 1 1 auto; line-height: 1.2; }
	.crumbs { display: flex; align-items: center; gap: 6px; font-size: 0.78rem; color: var(--muted); white-space: nowrap; overflow: hidden; }
	.crumbs a { color: var(--muted); }
	.crumbs a:hover { color: var(--primary); }
	.title { font-size: 1.05rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

	/* Pencarian */
	.search {
		display: flex; align-items: center; gap: 8px; flex: 0 1 320px; height: 38px; padding: 0 12px;
		border-radius: 8px; background: var(--surface-2); border: 1px solid transparent; color: var(--muted);
	}
	.search:focus-within { background: var(--surface); border-color: var(--primary); box-shadow: 0 0 0 3px var(--primary-soft); }
	.search input { border: 0; padding: 0; height: 100%; background: none; outline: none; font-size: 0.92rem; }
	.search :global(svg) { flex: none; }

	/* Aksi kanan — semua kontrol setinggi 40px */
	.right { display: flex; align-items: center; gap: 8px; flex: none; }
	.btn-primary, .btn-ghost {
		display: inline-flex; align-items: center; gap: 8px; height: 38px; padding: 0 14px; border-radius: 8px;
		font-size: 0.9rem; font-weight: 600; text-decoration: none !important; white-space: nowrap;
	}
	.btn-primary { background: var(--primary); color: var(--primary-ink); }
	.btn-primary:hover { filter: brightness(1.06); }
	.btn-ghost { color: var(--text); border: 1px solid var(--border); }
	.btn-ghost:hover { background: var(--surface-2); }
	.right :global(.toggle) { width: 38px; height: 38px; border-radius: 8px; }
	.divider { width: 1px; height: 24px; background: var(--border); margin: 0 4px; }

	.iconbtn { display: none; place-items: center; width: 40px; height: 40px; border-radius: 12px; border: 0; background: none; color: var(--text); cursor: pointer; flex: none; }
	.iconbtn:hover { background: var(--surface-2); }

	/* Profil */
	.profile { position: relative; }
	.trigger {
		display: flex; align-items: center; gap: 10px; height: 44px; padding: 0 8px 0 4px; border-radius: 12px;
		font: inherit; color: inherit; cursor: pointer; border: 0; background: none;
	}
	.trigger:hover, .trigger[aria-expanded='true'] { background: var(--surface-2); }
	.avatar {
		flex: none; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
		background: var(--primary); color: var(--primary-ink); font-weight: 800; font-size: 0.92rem;
	}
	.avatar.lg { width: 44px; height: 44px; font-size: 1.1rem; }
	.who { display: flex; flex-direction: column; text-align: left; line-height: 1.2; }
	.who strong { font-size: 0.88rem; max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.who small { color: var(--muted); font-size: 0.74rem; }
	.chev { display: grid; color: var(--muted); transition: transform 0.15s; }
	.chev.up { transform: rotate(180deg); }

	.menu {
		position: absolute; right: 0; top: calc(100% + 8px); width: 272px; padding: 8px; z-index: 30;
		background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
		box-shadow: 0 18px 44px -14px rgb(0 0 0 / 0.35);
	}
	.menu-head { display: flex; gap: 12px; align-items: center; padding: 8px 8px 12px; margin-bottom: 6px; border-bottom: 1px solid var(--border); }
	.min0 { min-width: 0; }
	.ellipsis { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.email { word-break: break-all; }
	.menu a, .menu button {
		display: flex; align-items: center; gap: 10px; width: 100%; height: 40px; padding: 0 10px; border-radius: 10px; border: 0; background: none;
		font: inherit; font-size: 0.92rem; font-weight: 500; color: var(--text); text-decoration: none; cursor: pointer; text-align: left;
	}
	.menu a:hover, .menu button:hover { background: var(--surface-2); }
	.menu :global(svg) { color: var(--muted); flex: none; }
	.menu form { margin-top: 4px; padding-top: 4px; border-top: 1px solid var(--border); }
	.menu .danger, .menu .danger :global(svg) { color: var(--danger); }

	@media (max-width: 1180px) {
		.btn-ghost span, .btn-primary span { display: none; }
		.btn-ghost, .btn-primary { width: 40px; padding: 0; justify-content: center; }
	}
	@media (max-width: 1000px) {
		.search { display: none; }
	}
	@media (max-width: 860px) {
		.topnav { height: 58px; gap: 10px; padding: 0 12px; }
		.iconbtn { display: grid; }
		.who, .chev, .divider { display: none; }
		.trigger { padding: 0; height: 40px; }
		.crumbs { display: none; }
	}
</style>
