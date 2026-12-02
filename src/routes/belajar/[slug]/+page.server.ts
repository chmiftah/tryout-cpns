import { error, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { startQuiz } from '#lib/server/exam.ts';
import { renderMarkdown } from '#lib/markdown.ts';
import { listMaterials } from '#lib/server/materials.ts';
import { deckForTopic } from '#lib/server/flashcards.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const m = await db.prepare('SELECT * FROM materials WHERE slug = ?').get(params.slug) as
		| { id: number; category: string; topic: string; title: string; summary: string; content: string }
		| undefined;
	if (!m) error(404, 'Materi tidak ditemukan');
	const history = await db
		.prepare(
			`SELECT id, total, finished_at FROM attempts WHERE material_id = ? AND user_id = ? AND finished_at IS NOT NULL
			 ORDER BY finished_at DESC LIMIT 5`
		)
		.all(m.id, locals.user!.id) as { id: number; total: number; finished_at: number }[];
	// Materi lain dalam seri (kategori) yang sama, beserta progres user.
	const series = (await listMaterials(locals.user!.id)).filter((x) => x.category === m.category);
	const pos = series.findIndex((x) => x.id === m.id);
	const self = series[pos];
	return {
		material: { ...m, category: m.category as 'TWK' | 'TIU' | 'TKP', html: renderMarkdown(m.content) },
		history,
		deck: m.topic ? await deckForTopic(m.topic) : null,
		episode: pos + 1,
		readMin: self?.readMin ?? 1,
		bestPct: self?.best_pct ?? null,
		series: series.map((x) => ({ slug: x.slug, title: x.title, episode: x.episode, best_pct: x.best_pct, quizzes: x.quizzes })),
		prev: pos > 0 ? { slug: series[pos - 1].slug, title: series[pos - 1].title } : null,
		next: pos < series.length - 1 ? { slug: series[pos + 1].slug, title: series[pos + 1].title } : null
	};
};

export const actions: Actions = {
	quiz: async ({ params, locals }) => {
		const m = await db.prepare('SELECT id FROM materials WHERE slug = ?').get(params.slug) as { id: number } | undefined;
		if (!m) error(404);
		const id = await startQuiz(locals.user!.id, m.id);
		redirect(303, `/tryout/${id}`);
	}
};
