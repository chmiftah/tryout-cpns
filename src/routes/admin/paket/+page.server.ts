import { db } from '#lib/server/db.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({
	rows: await db
		.prepare(
			`SELECT p.*, (SELECT COUNT(*) FROM attempts a WHERE a.package_id = p.id AND a.finished_at IS NOT NULL) AS done
			 FROM packages p ORDER BY p.id`
		)
		.all() as {
		id: number; name: string; duration_min: number; n_twk: number; n_tiu: number; n_tkp: number;
		active: number; done: number; mode: 'acak' | 'tetap'; category: 'tryout' | 'latihan'; premium: number;
	}[]
});
