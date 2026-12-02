import { db } from '#lib/server/db.ts';
import { helpLink } from '#lib/server/settings.ts';
import { hasPremium } from '#lib/server/premium.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
	// Angka ringkas untuk panel di halaman masuk/daftar (hanya untuk tamu).
	const authStats = locals.user
		? null
		: {
				questions: (await db.prepare('SELECT COUNT(*) c FROM questions WHERE active = 1').get() as { c: number }).c,
				materials: (await db.prepare('SELECT COUNT(*) c FROM materials').get() as { c: number }).c
			};
	return {
		user: locals.user,
		helpLink: await helpLink(),
		authStats,
		premium: hasPremium(locals.user) && locals.user?.role !== 'admin'
	};
};
