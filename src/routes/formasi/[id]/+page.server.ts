import { error } from '@sveltejs/kit';
import { getFormasi } from '#lib/server/formasi.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, url, locals }) => {
	const id = Number(params.id);
	const formasi = Number.isInteger(id) && id > 0 ? await getFormasi(id) : null;
	if (!formasi) error(404, 'Formasi tidak ditemukan');
	return { formasi, origin: url.origin, loggedIn: !!locals.user };
};
