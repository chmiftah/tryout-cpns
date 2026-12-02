import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { getSetting, normalizeWa, setSetting } from '#lib/server/settings.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const c = async (sql: string) => (await db.prepare(sql).get() as { c: number }).c;
	const byCat = await db.prepare('SELECT category, COUNT(*) c FROM questions WHERE active = 1 AND exclusive = 0 GROUP BY category').all() as { category: string; c: number }[];
	const latest = await db
		.prepare(
			`SELECT a.id, a.title, a.total, a.passed, a.kind, a.finished_at, u.name FROM attempts a JOIN users u ON u.id = a.user_id
			 WHERE a.finished_at IS NOT NULL ORDER BY a.finished_at DESC LIMIT 10`
		)
		.all() as { id: number; title: string; total: number; passed: number; kind: string; finished_at: number; name: string }[];
	return {
		users: await c('SELECT COUNT(*) c FROM users'),
		questions: await c('SELECT COUNT(*) c FROM questions WHERE active = 1'),
		materials: await c('SELECT COUNT(*) c FROM materials'),
		attempts: await c('SELECT COUNT(*) c FROM attempts WHERE finished_at IS NOT NULL'),
		byCat,
		latest,
		help: { wa: await getSetting('wa_number'), message: await getSetting('wa_message') }
	};
};

export const actions: Actions = {
	help: async ({ request }) => {
		const f = await request.formData();
		const raw = String(f.get('wa') ?? '').trim();
		const wa = raw ? normalizeWa(raw) : '';
		if (raw && (wa.length < 10 || wa.length > 15)) return fail(400, { helpError: 'Nomor WhatsApp tidak valid. Contoh: 0812 3456 7890' });
		await setSetting('wa_number', wa);
		await setSetting('wa_message', String(f.get('message') ?? '').trim().slice(0, 300));
		return { helpSaved: true };
	}
};
