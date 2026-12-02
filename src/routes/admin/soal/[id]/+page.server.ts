import { error, fail, redirect } from '@sveltejs/kit';
import { db, parseOptions, type QuestionRow } from '#lib/server/db.ts';
import { buildQuestion } from '#lib/server/questions.ts';
import { questionStat, FLAG_INFO, MIN_SAMPLE } from '#lib/server/analytics.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const topics = (await db.prepare("SELECT DISTINCT topic FROM questions WHERE topic != '' ORDER BY topic").all() as { topic: string }[]).map((t) => t.topic);
	if (params.id === 'baru') return { question: null, topics, stat: null, flagInfo: FLAG_INFO, minSample: MIN_SAMPLE };
	const q = await db.prepare('SELECT * FROM questions WHERE id = ? AND active = 1').get(Number(params.id)) as QuestionRow | undefined;
	if (!q) error(404, 'Soal tidak ditemukan');
	return { question: { ...q, options: parseOptions(q) }, topics, stat: await questionStat(q.id) ?? null, flagInfo: FLAG_INFO, minSample: MIN_SAMPLE };
};

export const actions: Actions = {
	save: async ({ request, params }) => {
		const f = await request.formData();
		const category = String(f.get('category') ?? '');
		const options = [0, 1, 2, 3, 4].map((i) => String(f.get(`opt${i}`) ?? ''));
		const q = buildQuestion({
			category,
			topic: String(f.get('topic') ?? ''),
			body: String(f.get('body') ?? ''),
			options,
			key: String(f.get('key') ?? ''),
			scores: category === 'TKP' ? [0, 1, 2, 3, 4].map((i) => String(f.get(`score${i}`) ?? '')) : undefined,
			explanation: String(f.get('explanation') ?? '')
		});
		if (typeof q === 'string') return fail(400, { error: q });

		if (params.id === 'baru') {
			await db.prepare('INSERT INTO questions (category, topic, body, options, explanation, created_at) VALUES (?, ?, ?, ?, ?, ?)')
				.run(q.category, q.topic, q.body, JSON.stringify(q.options), q.explanation, Date.now());
		} else {
			await db.prepare('UPDATE questions SET category = ?, topic = ?, body = ?, options = ?, explanation = ? WHERE id = ?')
				.run(q.category, q.topic, q.body, JSON.stringify(q.options), q.explanation, Number(params.id));
		}
		redirect(303, f.get('again') ? '/admin/soal/baru?ok=1' : '/admin/soal');
	}
};
