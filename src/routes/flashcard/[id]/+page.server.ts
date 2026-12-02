import { error, redirect } from '@sveltejs/kit';
import { deckSession, getDeck, nextLabel, todaySession } from '#lib/server/flashcards.ts';
import { hasPremium } from '#lib/server/premium.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals, url }) => {
	const uid = locals.user!.id;
	const premium = hasPremium(locals.user);
	const all = url.searchParams.get('semua') === '1';

	if (params.id === 'hari-ini') {
		const cards = await todaySession(uid, premium);
		return { mode: 'today' as const, deck: null, cards: withHints(cards), all: false };
	}
	const deck = await getDeck(Number(params.id));
	if (!deck || (!deck.active && locals.user!.role !== 'admin')) error(404, 'Dek tidak ditemukan');
	if (deck.premium && !premium) redirect(303, '/langganan?fitur=flashcard');
	return { mode: 'deck' as const, deck, cards: withHints((await deckSession(uid, deck.id, all))), all };
};

function withHints<T extends { box: number }>(cards: T[]) {
	return cards.map((c) => ({ ...c, hints: { lupa: nextLabel(c.box, 'lupa'), ragu: nextLabel(c.box, 'ragu'), hafal: nextLabel(c.box, 'hafal') } }));
}
