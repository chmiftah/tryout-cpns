<script lang="ts">
	import RichText from '#lib/components/RichText.svelte';
	import { imageOnly } from '#lib/rich.ts';

	type Q = { id: number; category: string; body: string; options: { text: string; score: number }[]; explanation: string };
	/** Contoh soal interaktif untuk halaman publik: pilih jawaban, lalu kunci dan pembahasan muncul. */
	let { questions }: { questions: Q[] } = $props();
	const LETTERS = ['A', 'B', 'C', 'D', 'E'];
	let picked = $state<Record<number, number>>({});
	const best = (opts: { score: number }[]) => Math.max(...opts.map((o) => o.score));
</script>

{#each questions as q, n (q.id)}
	{@const done = picked[q.id] !== undefined}
	{@const top = best(q.options)}
	<div class="q">
		<div class="qbody"><b>{n + 1}.</b> <RichText text={q.body} /></div>
		<div class="opts" class:pics={imageOnly(q.options.map((o) => o.text))}>
			{#each q.options as o, i (i)}
				<button
					type="button"
					class="opt"
					class:right={done && o.score === top}
					class:wrong={done && picked[q.id] === i && o.score !== top}
					disabled={done}
					onclick={() => (picked[q.id] = i)}
				>
					<span class="letter">{LETTERS[i]}</span>
					<span class="otext"><RichText text={o.text} compact /></span>
					{#if done && q.category === 'TKP'}<span class="pts">{o.score}</span>{/if}
				</button>
			{/each}
		</div>
		{#if done}
			<div class="explain small">
				<b>Jawaban: {LETTERS[q.options.findIndex((o) => o.score === top)]}.</b>
				{#if q.explanation}<RichText text={q.explanation} />{/if}
			</div>
		{/if}
	</div>
{/each}

<style>
	.q { margin-top: 18px; }
	.qbody { margin-bottom: 10px; line-height: 1.6; }
	.opts { display: grid; gap: 8px; }
	.opts.pics { grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); }
	.opt {
		display: flex; gap: 10px; align-items: center; text-align: left; font: inherit; color: inherit; cursor: pointer;
		padding: 10px 12px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface);
	}
	.opts.pics .opt { flex-direction: column; }
	.opt:not(:disabled):hover { border-color: var(--primary); }
	.opt:disabled { cursor: default; }
	.opt.right { border-color: var(--success); background: var(--success-soft); }
	.opt.wrong { border-color: var(--danger); background: var(--danger-soft); }
	.letter { flex: none; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; font-size: 0.82rem; background: var(--surface-2); }
	.otext { flex: 1; }
	.pts { font-size: 0.8rem; font-weight: 700; color: var(--muted); }
	.explain { margin-top: 8px; padding: 10px 12px; border-radius: 8px; background: var(--surface-2); line-height: 1.6; }
</style>
