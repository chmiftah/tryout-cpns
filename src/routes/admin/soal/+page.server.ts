import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { syncFixedCounts } from '#lib/server/exam.ts';
import type { Actions, PageServerLoad } from './$types';

const PER_PAGE = 25;

export const load: PageServerLoad = async ({ url }) => {
	const cat = url.searchParams.get('kategori') ?? '';
	const topic = url.searchParams.get('topik') ?? '';
	const q = url.searchParams.get('q') ?? '';
	const page = Math.max(1, Number(url.searchParams.get('hal')) || 1);

	const where = ['active = 1'];
	const args: (string | number)[] = [];
	if (cat) { where.push('category = ?'); args.push(cat); }
	if (topic) { where.push('topic = ?'); args.push(topic); }
	if (q) { where.push('body LIKE ?'); args.push(`%${q}%`); }
	const w = where.join(' AND ');

	const total = (await db.prepare(`SELECT COUNT(*) c FROM questions WHERE ${w}`).get(...args) as { c: number }).c;
	const rows = await db
		.prepare(`SELECT id, category, topic, body, exclusive,
			(SELECT COUNT(*) FROM package_questions pq WHERE pq.question_id = questions.id) AS in_packages
		 FROM questions WHERE ${w} ORDER BY id DESC LIMIT ? OFFSET ?`)
		.all(...args, PER_PAGE, (page - 1) * PER_PAGE) as { id: number; category: string; topic: string; body: string; exclusive: number; in_packages: number }[];
	const topics = (await db.prepare("SELECT DISTINCT topic FROM questions WHERE active = 1 AND topic != '' ORDER BY topic").all() as { topic: string }[]).map((t) => t.topic);

	return { rows, total, page, pages: Math.max(1, Math.ceil(total / PER_PAGE)), filters: { cat, topic, q }, topics };
};

export const actions: Actions = {
	delete: async ({ request }) => {
		const id = Number((await request.formData()).get('id'));
		const pkgs = (await db.prepare('SELECT package_id FROM package_questions WHERE question_id = ?').all(id) as { package_id: number }[]).map((r) => r.package_id);
		const used = await db.prepare('SELECT 1 FROM attempt_items WHERE question_id = ? LIMIT 1').get(id);
		if (used) await db.prepare('UPDATE questions SET active = 0 WHERE id = ?').run(id);
		else await db.prepare('DELETE FROM questions WHERE id = ?').run(id);
		// Jumlah soal di paket bersoal tetap ikut diperbarui.
		for (const p of pkgs) await syncFixedCounts(p);
		if (!await db.prepare('SELECT 1 FROM questions WHERE id = ? AND active = 1').get(id)) return { deleted: id };
		return fail(500, { error: 'Gagal menghapus soal' });
	}
};
