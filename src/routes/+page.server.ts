import { redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { getSetting } from '#lib/server/settings.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	if (locals.user) redirect(303, '/dashboard');
	const c = async (sql: string) => (await db.prepare(sql).get() as { c: number }).c;
	const materials = await db
		.prepare(
			`SELECT category, title, slug FROM materials
			 ORDER BY CASE category WHEN 'TWK' THEN 1 WHEN 'TIU' THEN 2 ELSE 3 END, sort, id`
		)
		.all() as { category: 'TWK' | 'TIU' | 'TKP'; title: string; slug: string }[];
	const pk = (await db
		.prepare('SELECT COUNT(*) FILTER (WHERE premium = 0) AS free, COUNT(*) FILTER (WHERE premium = 1) AS paid FROM packages WHERE active = 1')
		.get()) as { free: number | null; paid: number | null };
	return {
		origin: url.origin,
		price: Number(await getSetting('premium_price')) || 0,
		packages: { free: pk.free ?? 0, paid: pk.paid ?? 0 },
		stats: {
			questions: await c('SELECT COUNT(*) c FROM questions WHERE active = 1'),
			materials: materials.length,
			users: await c("SELECT COUNT(*) c FROM users WHERE role = 'user'"),
			attempts: await c("SELECT COUNT(*) c FROM attempts WHERE finished_at IS NOT NULL AND kind = 'tryout'")
		},
		materials
	};
};
