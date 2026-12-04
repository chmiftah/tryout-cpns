<script lang="ts">
	/** Tombol unggah gambar untuk form soal. Foto diperkecil di browser (WebP, lebar maks. 900 px) sebelum dikirim. */
	let { onuploaded, label = 'Gambar' }: { onuploaded: (id: number) => void; label?: string } = $props();
	let busy = $state(false);
	let err = $state('');
	let input: HTMLInputElement;

	async function shrink(file: File): Promise<Blob> {
		if (file.type === 'image/svg+xml' || file.type === 'image/gif') return file;
		const bmp = await createImageBitmap(file);
		const scale = Math.min(1, 900 / bmp.width);
		const canvas = document.createElement('canvas');
		canvas.width = Math.round(bmp.width * scale);
		canvas.height = Math.round(bmp.height * scale);
		canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
		const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/webp', 0.85));
		// Pakai hasil kompresi hanya bila memang lebih kecil.
		return blob && blob.size < file.size ? blob : file;
	}

	async function pick() {
		const file = input.files?.[0];
		input.value = '';
		if (!file) return;
		busy = true;
		err = '';
		try {
			const fd = new FormData();
			fd.append('file', await shrink(file));
			const res = await fetch('/admin/gambar', { method: 'POST', body: fd });
			const out = await res.json();
			if (!res.ok) throw new Error(out.error ?? 'Gagal mengunggah gambar.');
			onuploaded(out.id);
		} catch (e) {
			err = (e as Error).message;
		} finally {
			busy = false;
		}
	}
</script>

<span class="wrap">
	<button type="button" class="btn sm ghost add" disabled={busy} onclick={() => input.click()}>{busy ? 'Mengunggah…' : `+ ${label}`}</button>
	<input bind:this={input} type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden onchange={pick} />
	{#if err}<span class="err small">{err}</span>{/if}
</span>

<style>
	.wrap { display: inline-flex; align-items: center; gap: 8px; }
	.err { color: var(--danger); }
	.add { white-space: nowrap; flex: none; }
</style>
