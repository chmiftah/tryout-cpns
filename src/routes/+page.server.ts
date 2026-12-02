import { redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) redirect(303, '/dashboard');
	const c = async (sql: string) => (await db.prepare(sql).get() as { c: number }).c;
	const materials = await db
		.prepare(
			`SELECT category, title FROM materials
			 ORDER BY CASE category WHEN 'TWK' THEN 1 WHEN 'TIU' THEN 2 ELSE 3 END, sort, id`
		)
		.all() as { category: 'TWK' | 'TIU' | 'TKP'; title: string }[];
	return {
		stats: {
			questions: await c('SELECT COUNT(*) c FROM questions WHERE active = 1'),
			materials: materials.length,
			users: await c("SELECT COUNT(*) c FROM users WHERE role = 'user'"),
			attempts: await c("SELECT COUNT(*) c FROM attempts WHERE finished_at IS NOT NULL AND kind = 'tryout'")
		},
		materials
	};
};
