<script lang="ts">
	// Navigasi admin ada di sidebar (grup "Pengelola"), jadi layout ini hanya meneruskan isi halaman.
	let { children } = $props();
</script>

{@render children()}
