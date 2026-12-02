import { error, json } from '@sveltejs/kit';
import { deckOfCard, rateCard, type Rating } from '#lib/server/flashcards.ts';
import { hasPremium } from '#lib/server/premium.ts';
import type { RequestHandler } from './$types';

/** Simpan penilaian satu kartu: { cardId, rating: 'lupa' | 'ragu' | 'hafal' }. */
export const POST: RequestHandler = async ({ request, locals }) => {
	if (!locals.user) error(401);
	const body = (await request.json().catch(() => null)) as { cardId?: number; rating?: string } | null;
	const rating = body?.rating as Rating;
	if (!body?.cardId || !['lupa', 'ragu', 'hafal'].includes(rating)) error(400, 'Data tidak valid');
	const deck = await deckOfCard(Number(body.cardId));
	if (!deck) error(404, 'Kartu tidak ditemukan');
	if (deck.premium && !hasPremium(locals.user)) error(403, 'Dek ini khusus Premium');
	return json((await rateCard(locals.user.id, Number(body.cardId), rating)));
};
