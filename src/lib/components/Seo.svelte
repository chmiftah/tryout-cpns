<script lang="ts">
	/** Tag SEO untuk halaman publik: judul, deskripsi, canonical, Open Graph, dan data terstruktur JSON-LD. */
	let { title, description, url, type = 'website', jsonLd = [], noindex = false }: { title: string; description: string; url: string; type?: 'website' | 'article'; jsonLd?: object[]; noindex?: boolean } = $props();
	// "<" di-escape agar isi JSON tidak bisa menutup tag <script>.
	// Tag penutup dipecah agar tidak dianggap penutup blok <script> komponen ini.
	const CLOSE = '</' + 'script>';
	const ld = $derived(jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}${CLOSE}`).join(''));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	{#if noindex}<meta name="robots" content="noindex, follow" />{/if}
	<meta property="og:type" content={type} />
	<meta property="og:site_name" content="TryoutCPNS" />
	<meta property="og:locale" content="id_ID" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta name="twitter:card" content="summary" />
	{@html ld}
</svelte:head>
