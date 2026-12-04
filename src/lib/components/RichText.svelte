<script lang="ts">
	import { imageUrl, splitRich } from '#lib/rich.ts';

	/** Teks dengan penanda [gambar:id]. `compact` untuk pilihan jawaban (gambar lebih kecil). */
	let { text, compact = false }: { text: string; compact?: boolean } = $props();
	const parts = $derived(splitRich(text ?? ''));
</script>

{#each parts as p, i (i)}
	{#if p.type === 'img'}
		<img class="rich-img" class:compact src={imageUrl(p.id)} alt="Gambar {compact ? 'pilihan' : 'soal'}" loading="lazy" decoding="async" />
	{:else}
		<span class="rich-text">{p.text}</span>
	{/if}
{/each}

<style>
	.rich-text { white-space: pre-line; }
	.rich-img {
		display: block; max-width: 100%; height: auto; margin: 10px 0; border-radius: 8px;
		/* Banyak gambar soal berlatar transparan; latar putih agar tetap terbaca di mode gelap. */
		background: #fff; padding: 4px;
	}
	.rich-img:first-child { margin-top: 0; }
	.rich-img.compact { max-height: 120px; margin: 2px 0; }
</style>
