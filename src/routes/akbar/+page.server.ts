import { listEvents } from '#lib/server/events.ts';
import { hasPremium } from '#lib/server/premium.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => ({
	events: await listEvents(locals.user!.id),
	premium: hasPremium(locals.user)
});
