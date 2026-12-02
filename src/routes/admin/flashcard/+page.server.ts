import { db } from '#lib/server/db.ts';
import { KNOWN_BOX } from '#lib/server/flashcards.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({
	decks: await db
		.prepare(
			`SELECT d.id, d.title, d.category, d.premium, d.active,
				(SELECT COUNT(*) FROM flash_cards c WHERE c.deck_id = d.id) AS cards,
				(SELECT COUNT(DISTINCT p.user_id) FROM flash_progress p JOIN flash_cards c ON c.id = p.card_id WHERE c.deck_id = d.id) AS learners,
				(SELECT COUNT(*) FROM flash_progress p JOIN flash_cards c ON c.id = p.card_id WHERE c.deck_id = d.id AND p.box >= ${KNOWN_BOX}) AS known
			 FROM flash_decks d ORDER BY CASE d.category WHEN 'TWK' THEN 1 WHEN 'TIU' THEN 2 ELSE 3 END, d.sort, d.id`
		)
		.all() as { id: number; title: string; category: string; premium: number; active: number; cards: number; learners: number; known: number }[]
});
