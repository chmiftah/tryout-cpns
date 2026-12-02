import { redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { closeExpired, startTryout } from '#lib/server/exam.ts';
import { listPackages } from '#lib/server/packages.ts';
import { hasPremium } from '#lib/server/premium.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await closeExpired(locals.user!.id);
	return { packages: await listPackages(locals.user!.id, hasPremium(locals.user)), premium: hasPremium(locals.user) };
};

export const actions: Actions = {
	start: async ({ request, locals }) => {
		const f = await request.formData();
		const pid = Number(f.get('package_id'));
		const pkg = await db.prepare('SELECT premium FROM packages WHERE id = ?').get(pid) as { premium: number } | undefined;
		// Paket premium hanya untuk peserta yang berlangganan.
		if (pkg?.premium && !hasPremium(locals.user)) redirect(303, `/langganan?paket=${pid}`);
		const id = await startTryout(locals.user!.id, pid);
		redirect(303, `/tryout/${id}`);
	}
};
