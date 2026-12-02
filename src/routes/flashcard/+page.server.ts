import { flashSummary, listDecks } from '#lib/server/flashcards.ts';
import { hasPremium } from '#lib/server/premium.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const premium = hasPremium(locals.user);
	return { decks: await listDecks(locals.user!.id, premium), summary: await flashSummary(locals.user!.id, premium), premium };
};
