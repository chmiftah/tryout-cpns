import adapterNode from '@sveltejs/adapter-node';
import adapterVercel from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Di Vercel (variabel VERCEL diisi otomatis saat build) memakai adapter Vercel,
			// region Singapura agar dekat ke Indonesia. Selain itu (VPS) memakai adapter Node.
			adapter: process.env.VERCEL
				? adapterVercel({ runtime: 'nodejs24.x', regions: ['sin1'], maxDuration: 30 })
				: adapterNode()
		})
	]
});
