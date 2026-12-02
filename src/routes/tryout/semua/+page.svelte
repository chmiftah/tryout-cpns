<script lang="ts">
	import { page } from '$app/state';
	import PackageCard from '#lib/components/PackageCard.svelte';
	import { PACKAGE_CATEGORY, type PackageCategory } from '#lib/categories.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const CATS: PackageCategory[] = ['tryout', 'latihan'];
	const param = $derived(page.url.searchParams.get('kategori') ?? '');
	const active = $derived((CATS as string[]).includes(param) ? (param as PackageCategory) : null);
	const groups = $derived(
		CATS.filter((c) => !active || c === active)
			.map((c) => ({ c, list: data.packages.filter((p) => p.category === c) }))
			.filter((g) => g.list.length)
	);
</script>

<svelte:head><title>{active ? PACKAGE_CATEGORY[active].name : 'Semua paket'} · Latihan Ujian</title></svelte:head>

<header class="page-hero">
	<div>
		<h1>{active ? PACKAGE_CATEGORY[active].name : 'Semua paket latihan'}</h1>
		<p>{active ? PACKAGE_CATEGORY[active].desc : 'Semua paket tryout dan latihan singkat yang bisa kamu kerjakan.'}</p>
	</div>
</header>

<nav class="chips tabs" aria-label="Pilih kategori">
	<a class="chip" class:on={!active} href="/tryout/semua">Semua <span class="count">{data.packages.length}</span></a>
	{#each CATS as c (c)}
		<a class="chip" class:on={active === c} href="/tryout/semua?kategori={c}">
			{PACKAGE_CATEGORY[c].name} <span class="count">{data.packages.filter((p) => p.category === c).length}</span>
		</a>
	{/each}
</nav>

{#each groups as g (g.c)}
	<section class="group">
		{#if !active}<h2>{PACKAGE_CATEGORY[g.c].name} <span class="muted">· {g.list.length} paket</span></h2>{/if}
		<div class="grid-cards">
			{#each g.list as p (p.id)}<PackageCard {p} />{/each}
		</div>
	</section>
{:else}
	<div class="empty"><p><strong>Belum ada paket di kategori ini.</strong></p><a class="btn secondary sm" href="/tryout/semua">Lihat semua paket</a></div>
{/each}

<style>
	.tabs { margin-bottom: 8px; overflow-x: auto; flex-wrap: nowrap; padding-bottom: 4px; }
	.count { font-size: 0.75rem; color: var(--muted); }
	.group { margin-top: 22px; }
	.group h2 { font-size: 1.15rem; margin-bottom: 12px; }
	.grid-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 18px; }
	.empty { text-align: center; padding: 48px 16px; border: 1px dashed var(--border); border-radius: 12px; margin-top: 16px; }
</style>
