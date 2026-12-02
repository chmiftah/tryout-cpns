import { db } from './db';
import { materialByTopic } from './materials';

/**
 * Flashcard dengan sistem kotak Leitner.
 * - Lupa  : kembali ke kotak 0, muncul lagi 10 menit kemudian (dan diulang di sesi yang sama).
 * - Ragu  : kotak tetap, diulang besok.
 * - Hafal : naik satu kotak; jeda makin panjang (1, 3, 7, 14, 30 hari).
 * Kartu dianggap "hafal" bila sudah di kotak 3 ke atas (jeda 7 hari atau lebih).
 */
export type Rating = 'lupa' | 'ragu' | 'hafal';
const DAY = 86_400_000;
const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];
export const MAX_BOX = INTERVAL_DAYS.length - 1;
export const KNOWN_BOX = 3;
const NEW_PER_SESSION = 20;
const SESSION_MAX = 50;

export interface DeckRow {
	id: number; title: string; description: string; category: 'TWK' | 'TIU' | 'TKP'; topic: string;
	premium: number; active: number; sort: number; created_at: number;
}
export interface DeckCard extends DeckRow {
	cards: number; seen: number; known: number; due: number; locked: boolean; material: { slug: string; title: string } | null;
	/** Sisi depan kartu pertama, sebagai contoh isi dek. */
	sample: string | null;
}
export interface StudyCard { id: number; front: string; back: string; deck: string; category: string; box: number; isNew: boolean }

/** Label jeda berikutnya untuk tombol penilaian. */
export function nextLabel(box: number, rating: Rating): string {
	if (rating === 'lupa') return '10 mnt';
	if (rating === 'ragu') return '1 hari';
	const d = INTERVAL_DAYS[Math.min(box + 1, MAX_BOX)];
	return `${d} hari`;
}

export async function listDecks(userId: number, isPremium: boolean, includeInactive = false): Promise<DeckCard[]> {
	const now = Date.now();
	const rows = await db
		.prepare(
			`SELECT d.*,
				(SELECT COUNT(*) FROM flash_cards c WHERE c.deck_id = d.id) AS cards,
				(SELECT COUNT(*) FROM flash_progress p JOIN flash_cards c ON c.id = p.card_id WHERE c.deck_id = d.id AND p.user_id = ?) AS seen,
				(SELECT COUNT(*) FROM flash_progress p JOIN flash_cards c ON c.id = p.card_id WHERE c.deck_id = d.id AND p.user_id = ? AND p.box >= ${KNOWN_BOX}) AS known,
				(SELECT COUNT(*) FROM flash_progress p JOIN flash_cards c ON c.id = p.card_id WHERE c.deck_id = d.id AND p.user_id = ? AND p.due_at <= ?) AS due,
				(SELECT c.front FROM flash_cards c WHERE c.deck_id = d.id ORDER BY c.sort, c.id LIMIT 1) AS sample
			 FROM flash_decks d ${includeInactive ? '' : 'WHERE d.active = 1'}
			 ORDER BY CASE d.category WHEN 'TWK' THEN 1 WHEN 'TIU' THEN 2 ELSE 3 END, d.sort, d.id`
		)
		.all(userId, userId, userId, now) as unknown as (DeckRow & { cards: number; seen: number; known: number; due: number; sample: string | null })[];
	const mats = await materialByTopic();
	return rows
		.filter((d) => includeInactive || d.cards > 0)
		.map((d) => ({
			...d,
			locked: !!d.premium && !isPremium,
			material: (d.topic && mats.get(d.topic)) || null
		}));
}

export async function getDeck(id: number): Promise<DeckRow | null> {
	return (await db.prepare('SELECT * FROM flash_decks WHERE id = ?').get(id) as DeckRow | undefined) ?? null;
}

/** Ringkasan untuk Beranda dan halaman Flashcard. */
export async function flashSummary(userId: number, isPremium: boolean) {
	const decks = (await listDecks(userId, isPremium)).filter((d) => !d.locked);
	return {
		due: decks.reduce((t, d) => t + d.due, 0),
		known: decks.reduce((t, d) => t + d.known, 0),
		seen: decks.reduce((t, d) => t + d.seen, 0),
		total: decks.reduce((t, d) => t + d.cards, 0),
		nextDue: (await db.prepare('SELECT MIN(due_at) AS t FROM flash_progress WHERE user_id = ? AND due_at > ?').get(userId, Date.now()) as { t: number | null }).t
	};
}

const CARD_SELECT = `SELECT c.id, c.front, c.back, d.title AS deck, d.category, COALESCE(p.box, 0) AS box, p.card_id IS NULL AS "isNew"
	FROM flash_cards c JOIN flash_decks d ON d.id = c.deck_id
	LEFT JOIN flash_progress p ON p.card_id = c.id AND p.user_id = ?`;

/** Kartu untuk satu sesi di satu dek: yang jatuh tempo dulu, lalu kartu baru. `all` = ulang semua kartu. */
export async function deckSession(userId: number, deckId: number, all = false): Promise<StudyCard[]> {
	const fix = (r: StudyCard) => ({ ...r, isNew: !!r.isNew });
	if (all) {
		const rows = await db.prepare(`${CARD_SELECT} WHERE c.deck_id = ? ORDER BY RANDOM() LIMIT ${SESSION_MAX}`).all(userId, deckId) as unknown as StudyCard[];
		return rows.map(fix);
	}
	const due = await db
		.prepare(`${CARD_SELECT} WHERE c.deck_id = ? AND p.due_at <= ? ORDER BY p.due_at LIMIT ${SESSION_MAX}`)
		.all(userId, deckId, Date.now()) as unknown as StudyCard[];
	const fresh = await db
		.prepare(`${CARD_SELECT} WHERE c.deck_id = ? AND p.card_id IS NULL ORDER BY c.sort, c.id LIMIT ?`)
		.all(userId, deckId, Math.max(0, Math.min(NEW_PER_SESSION, SESSION_MAX - due.length))) as unknown as StudyCard[];
	return [...due, ...fresh].map(fix);
}

/** Semua kartu yang jatuh tempo hari ini dari dek yang bisa diakses peserta. */
export async function todaySession(userId: number, isPremium: boolean): Promise<StudyCard[]> {
	const rows = await db
		.prepare(
			`${CARD_SELECT} WHERE d.active = 1 AND p.due_at <= ? ${isPremium ? '' : 'AND d.premium = 0'}
			 ORDER BY p.due_at LIMIT ${SESSION_MAX}`
		)
		.all(userId, Date.now()) as unknown as StudyCard[];
	return rows.map((r) => ({ ...r, isNew: false }));
}

/** Simpan penilaian satu kartu. Mengembalikan kotak baru. */
export async function rateCard(userId: number, cardId: number, rating: Rating): Promise<{ box: number; dueAt: number }> {
	const now = Date.now();
	const cur = await db.prepare('SELECT box FROM flash_progress WHERE user_id = ? AND card_id = ?').get(userId, cardId) as { box: number } | undefined;
	const box0 = cur?.box ?? 0;
	let box: number, dueAt: number;
	if (rating === 'lupa') {
		box = 0;
		dueAt = now + 10 * 60_000;
	} else if (rating === 'ragu') {
		box = Math.max(1, box0);
		dueAt = now + DAY;
	} else {
		box = Math.min(box0 + 1, MAX_BOX);
		dueAt = now + INTERVAL_DAYS[box] * DAY;
	}
	await db.prepare(
		`INSERT INTO flash_progress (user_id, card_id, box, due_at, reviews, lapses, last_at) VALUES (?, ?, ?, ?, 1, ?, ?)
		 ON CONFLICT (user_id, card_id) DO UPDATE SET box = excluded.box, due_at = excluded.due_at,
			reviews = flash_progress.reviews + 1, lapses = flash_progress.lapses + excluded.lapses, last_at = excluded.last_at`
	).run(userId, cardId, box, dueAt, rating === 'lupa' ? 1 : 0, now);
	return { box, dueAt };
}

/** Dek dari sebuah kartu, untuk cek akses Premium. */
export async function deckOfCard(cardId: number): Promise<DeckRow | null> {
	return (await db.prepare('SELECT d.* FROM flash_cards c JOIN flash_decks d ON d.id = c.deck_id WHERE c.id = ?').get(cardId) as DeckRow | undefined) ?? null;
}

/** Dek yang terhubung dengan topik materi (untuk tombol di halaman Belajar). */
export async function deckForTopic(topic: string): Promise<{ id: number; title: string; cards: number } | null> {
	return (
		(await db
			.prepare(
				`SELECT d.id, d.title, (SELECT COUNT(*) FROM flash_cards c WHERE c.deck_id = d.id) AS cards
				 FROM flash_decks d WHERE d.topic = ? AND d.active = 1 ORDER BY d.sort LIMIT 1`
			)
			.get(topic) as { id: number; title: string; cards: number } | undefined) ?? null
	);
}
