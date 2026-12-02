import { closeExpired } from '#lib/server/exam.ts';
import { hasPremium } from '#lib/server/premium.ts';
import { listPackages } from '#lib/server/packages.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	await closeExpired(locals.user!.id);
	return { packages: await listPackages(locals.user!.id, hasPremium(locals.user)) };
};
