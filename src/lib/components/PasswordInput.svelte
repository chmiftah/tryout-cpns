<script lang="ts">
	/** Kolom kata sandi dengan tombol untuk menampilkan/menyembunyikan isi. */
	let {
		id,
		name,
		autocomplete = 'current-password',
		minlength,
		required = true
	}: { id: string; name: string; autocomplete?: 'current-password' | 'new-password'; minlength?: number; required?: boolean } = $props();
	let show = $state(false);
</script>

<div class="pw">
	<input {id} {name} type={show ? 'text' : 'password'} {autocomplete} {minlength} {required} autocapitalize="off" spellcheck="false" />
	<button type="button" class="eye" onclick={() => (show = !show)} aria-label={show ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'} aria-pressed={show}>
		{#if show}
			<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.9 17.9A10 10 0 0 1 12 20c-7 0-10-8-10-8a18 18 0 0 1 5.1-6M9.9 4.2A9 9 0 0 1 12 4c7 0 10 8 10 8a18 18 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M2 2l20 20" /></svg>
			<span>Sembunyikan</span>
		{:else}
			<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-8 10-8 10 8 10 8-3 8-10 8S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
			<span>Lihat</span>
		{/if}
	</button>
</div>

<style>
	.pw { position: relative; }
	.pw input { padding-right: 120px; }
	.eye {
		position: absolute; right: 6px; top: 50%; transform: translateY(-50%);
		display: flex; align-items: center; gap: 6px; height: calc(100% - 10px);
		padding: 0 10px; border: 0; border-radius: 8px; cursor: pointer;
		background: var(--surface-2); color: var(--muted); font: inherit; font-size: 0.85rem; font-weight: 600;
	}
	.eye:hover { color: var(--text); }
</style>
