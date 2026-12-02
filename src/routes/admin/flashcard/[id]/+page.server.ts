import { error, fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { DeckRow } from '#lib/server/flashcards.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const topics = await db.prepare('SELECT topic, title, category FROM materials ORDER BY category, sort').all() as { topic: string; title: string; category: string }[];
	if (params.id === 'baru') return { deck: null, cards: [], topics };
	const deck = await db.prepare('SELECT * FROM flash_decks WHERE id = ?').get(Number(params.id)) as DeckRow | undefined;
	if (!deck) error(404, 'Dek tidak ditemukan');
	const cards = await db.prepare('SELECT id, front, back FROM flash_cards WHERE deck_id = ? ORDER BY sort, id').all(deck.id) as { id: number; front: string; back: string }[];
	return { deck, cards, topics };
};

/** Pisahkan satu baris "depan | belakang" atau "depan<TAB>belakang" (tempel dari Excel/Sheets). */
function splitLine(line: string): [string, string] | null {
	const sep = line.includes('\t') ? '\t' : line.includes('|') ? '|' : null;
	if (!sep) return null;
	const i = line.indexOf(sep);
	const front = line.slice(0, i).trim(), back = line.slice(i + 1).trim();
	return front && back ? [front, back] : null;
}

export const actions: Actions = {
	saveDeck: async ({ request, params }) => {
		const f = await request.formData();
		const v = {
			title: String(f.get('title') ?? '').trim().slice(0, 120),
			description: String(f.get('description') ?? '').trim().slice(0, 300),
			category: ['TWK', 'TIU', 'TKP'].includes(String(f.get('category'))) ? String(f.get('category')) : 'TWK',
			topic: String(f.get('topic') ?? '').trim(),
			premium: f.get('premium') ? 1 : 0,
			active: f.get('active') ? 1 : 0
		};
		if (!v.title) return fail(400, { error: 'Nama dek wajib diisi.' });
		if (params.id === 'baru') {
			const id = (await db
				.prepare(
					`INSERT INTO flash_decks (title, description, category, topic, premium, active, sort, created_at)
					 VALUES (?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(sort), 0) + 1 FROM flash_decks), ?)`
				)
				.run(v.title, v.description, v.category, v.topic, v.premium, v.active, Date.now())).lastInsertRowid;
			redirect(303, `/admin/flashcard/${id}?baru=1`);
		}
		await db.prepare('UPDATE flash_decks SET title=?, description=?, category=?, topic=?, premium=?, active=? WHERE id=?')
			.run(v.title, v.description, v.category, v.topic, v.premium, v.active, Number(params.id));
		return { done: 'Dek disimpan.' };
	},
	addCards: async ({ request, params }) => {
		const text = String((await request.formData()).get('lines') ?? '');
		const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
		const pairs = lines.map(splitLine);
		const ok = pairs.filter((p): p is [string, string] => !!p);
		const bad = lines.filter((_, i) => !pairs[i]);
		if (!ok.length) return fail(400, { error: 'Tidak ada kartu yang bisa dibaca. Pisahkan depan dan belakang dengan tanda | atau tab.', lines: text });
		const deckId = Number(params.id);
		let sort = (await db.prepare('SELECT COALESCE(MAX(sort), 0) AS s FROM flash_cards WHERE deck_id = ?').get(deckId) as { s: number }).s;
		const ins = db.prepare('INSERT INTO flash_cards (deck_id, front, back, sort) VALUES (?, ?, ?, ?)');
		for (const [front, back] of ok) await ins.run(deckId, front, back, ++sort);
		return bad.length
			? { done: `${ok.length} kartu ditambahkan. ${bad.length} baris dilewati karena tidak ada pemisah.`, lines: bad.join('\n') }
			: { done: `${ok.length} kartu ditambahkan.` };
	},
	updateCard: async ({ request }) => {
		const f = await request.formData();
		const front = String(f.get('front') ?? '').trim(), back = String(f.get('back') ?? '').trim();
		if (!front || !back) return fail(400, { error: 'Sisi depan dan belakang wajib diisi.' });
		await db.prepare('UPDATE flash_cards SET front = ?, back = ? WHERE id = ?').run(front, back, Number(f.get('id')));
		return { done: 'Kartu diperbarui.' };
	},
	deleteCard: async ({ request }) => {
		await db.exec('PRAGMA foreign_keys = ON');
		await db.prepare('DELETE FROM flash_cards WHERE id = ?').run(Number((await request.formData()).get('id')));
		return { done: 'Kartu dihapus.' };
	},
	deleteDeck: async ({ params }) => {
		await db.exec('PRAGMA foreign_keys = ON');
		await db.prepare('DELETE FROM flash_decks WHERE id = ?').run(Number(params.id));
		redirect(303, '/admin/flashcard');
	}
};
