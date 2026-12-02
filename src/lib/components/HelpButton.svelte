<script lang="ts">
	let { href }: { href: string } = $props();
</script>

<a class="help" {href} target="_blank" rel="noopener" aria-label="Butuh bantuan? Hubungi admin lewat WhatsApp">
	<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
		<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.3z" />
	</svg>
	<span>Butuh bantuan?</span>
</a>

<style>
	.help {
		position: fixed; right: 20px; bottom: 20px; z-index: 40;
		display: flex; align-items: center; gap: 8px;
		padding: 12px 18px 12px 14px; border-radius: 999px;
		background: #1fa855; color: #fff !important; font-weight: 700; text-decoration: none !important;
		box-shadow: 0 10px 24px -8px rgb(0 0 0 / 0.45);
	}
	.help:hover { filter: brightness(1.06); }
	@media (max-width: 860px) {
		.help { right: 14px; bottom: 14px; padding: 12px; }
		.help span { display: none; }
	}
</style>
