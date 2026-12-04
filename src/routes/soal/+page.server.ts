import { redirect } from '@sveltejs/kit';
import { publicTopics } from '#lib/server/public-materi.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	if (locals.user) redirect(303, '/belajar');
	return { origin: url.origin, topics: await publicTopics() };
};
