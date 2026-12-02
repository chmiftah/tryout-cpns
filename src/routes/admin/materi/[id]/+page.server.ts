import { error, fail, redirect } from '@sveltejs/kit';
import { db, CATEGORIES, type Category } from '#lib/server/db.ts';
import type { Actions, PageServerLoad } from './$types';

type Material = { id: number; category: string; topic: string; slug: string; title: string; summary: string; content: string; sort: number };

export const load: PageServerLoad = async ({ params }) => {
	if (params.id === 'baru') return { material: null };
	const m = await db.prepare('SELECT * FROM materials WHERE id = ?').get(Number(params.id)) as Material | undefined;
	if (!m) error(404, 'Materi tidak ditemukan');
	return { material: m };
};

const slugify = (s: string) =>
	s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-');

export const actions: Actions = {
	save: async ({ request, params }) => {
		const f = await request.formData();
		const v = {
			category: String(f.get('category')) as Category,
			topic: String(f.get('topic') ?? '').trim().toLowerCase(),
			title: String(f.get('title') ?? '').trim(),
			summary: String(f.get('summary') ?? '').trim(),
			content: String(f.get('content') ?? ''),
			sort: Number(f.get('sort')) || 0,
			slug: slugify(String(f.get('slug') || f.get('title') || ''))
		};
		if (!CATEGORIES.includes(v.category)) return fail(400, { error: 'Kategori tidak valid', v });
		if (!v.title) return fail(400, { error: 'Judul wajib diisi', v });
		if (!v.slug) return fail(400, { error: 'Slug tidak valid', v });
		const clash = await db.prepare('SELECT id FROM materials WHERE slug = ?').get(v.slug) as { id: number } | undefined;
		if (clash && String(clash.id) !== params.id) return fail(400, { error: 'Slug sudah dipakai materi lain', v });

		if (params.id === 'baru') {
			await db.prepare('INSERT INTO materials (category, topic, slug, title, summary, content, sort) VALUES (?, ?, ?, ?, ?, ?, ?)')
				.run(v.category, v.topic, v.slug, v.title, v.summary, v.content, v.sort);
		} else {
			await db.prepare('UPDATE materials SET category=?, topic=?, slug=?, title=?, summary=?, content=?, sort=? WHERE id=?')
				.run(v.category, v.topic, v.slug, v.title, v.summary, v.content, v.sort, Number(params.id));
		}
		redirect(303, '/admin/materi');
	}
};
