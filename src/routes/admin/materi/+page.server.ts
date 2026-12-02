import { db } from '#lib/server/db.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({
	rows: await db.prepare('SELECT id, category, topic, slug, title, sort FROM materials ORDER BY category, sort, id').all() as {
		id: number; category: string; topic: string; slug: string; title: string; sort: number;
	}[]
});

export const actions: Actions = {
	delete: async ({ request }) => {
		await db.prepare('DELETE FROM materials WHERE id = ?').run(Number((await request.formData()).get('id')));
	}
};
