import { error, fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { slugify, type Article } from '#lib/server/articles.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	if (params.id === 'baru') return { article: null };
	const a = (await db.prepare('SELECT * FROM articles WHERE id = ?').get(Number(params.id))) as Article | undefined;
	if (!a) error(404, 'Artikel tidak ditemukan');
	return { article: a };
};

export const actions: Actions = {
	save: async ({ request, params }) => {
		const f = await request.formData();
		const v = {
			title: String(f.get('title') ?? '').trim().slice(0, 160),
			slug: slugify(String(f.get('slug') || f.get('title') || '')),
			summary: String(f.get('summary') ?? '').trim().slice(0, 300),
			content: String(f.get('content') ?? ''),
			published: f.get('published') === 'on' ? 1 : 0
		};
		if (!v.title) return fail(400, { error: 'Judul wajib diisi.', v });
		if (!v.slug) return fail(400, { error: 'Slug tidak valid.', v });
		if (!v.summary) return fail(400, { error: 'Ringkasan wajib diisi (dipakai sebagai deskripsi di hasil pencarian Google).', v });
		const clash = (await db.prepare('SELECT id FROM articles WHERE slug = ?').get(v.slug)) as { id: number } | undefined;
		if (clash && String(clash.id) !== params.id) return fail(400, { error: 'Slug sudah dipakai artikel lain.', v });

		const now = Date.now();
		if (params.id === 'baru') {
			await db
				.prepare('INSERT INTO articles (slug, title, summary, content, published, published_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
				.run(v.slug, v.title, v.summary, v.content, v.published, v.published ? now : null, now, now);
		} else {
			// Tanggal terbit dicatat saat pertama kali diterbitkan.
			await db
				.prepare('UPDATE articles SET slug = ?, title = ?, summary = ?, content = ?, published = ?, published_at = CASE WHEN ? = 1 THEN COALESCE(published_at, ?) ELSE published_at END, updated_at = ? WHERE id = ?')
				.run(v.slug, v.title, v.summary, v.content, v.published, v.published, now, now, Number(params.id));
		}
		redirect(303, '/admin/artikel');
	},
	hapus: async ({ params }) => {
		await db.prepare('DELETE FROM articles WHERE id = ?').run(Number(params.id));
		redirect(303, '/admin/artikel');
	}
};
