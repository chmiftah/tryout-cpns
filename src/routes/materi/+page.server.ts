import { redirect } from '@sveltejs/kit';
import { publicMaterials, readMinutes } from '#lib/server/public-materi.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	if (locals.user) redirect(303, '/belajar');
	const list = await publicMaterials();
	return {
		origin: url.origin,
		materials: list.map(({ content, ...m }) => ({ ...m, readMin: readMinutes(content) }))
	};
};
