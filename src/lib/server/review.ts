import { materialByTopic } from './materials';
import { error } from '@sveltejs/kit';
import { db, parseOptions, type Category } from './db';
import { closeExpired, insertAttempt, visibleSql } from './exam';

/**
 * Latihan soal yang pernah salah.
 *
 * Sebuah soal masuk daftar bila peserta pernah menjawabnya salah (soal kosong tidak dihitung,
 * karena belum tentu sempat dibaca). Soal keluar dari daftar ("dikuasai") setelah dijawab benar
 * DUA KALI BERTURUT-TURUT, di latihan apa pun.
 */
export const MASTERY_STREAK = 2;
const CAT_ORDER: Record<Category, number> = { TWK: 1, TIU: 2, TKP: 3 };

export interface QuestionHistory {
	qid: number;
	category: Category;
	topic: string;
	wrong: number;      // berapa kali salah
	streak: number;     // benar berturut-turut di jawaban terakhir
	lastWrongAt: number;
	lastCorrect: boolean;
}

/** Riwayat jawaban peserta per soal, dari semua ujian yang sudah selesai. */
export async function questionHistory(userId: number): Promise<Map<number, QuestionHistory>> {
	const rows = await db
		.prepare(
			`SELECT ai.question_id AS qid, ai.answer, q.category, q.topic, q.options, a.finished_at
			 FROM attempt_items ai
			 JOIN attempts a ON a.id = ai.attempt_id
			 JOIN questions q ON q.id = ai.question_id
			 WHERE a.user_id = ? AND a.finished_at IS NOT NULL AND a.opened = 1 AND ${visibleSql('a')}
			   AND q.active = 1 AND ai.answer IS NOT NULL
			 ORDER BY a.finished_at, ai.idx`
		)
		.all(userId) as { qid: number; answer: number; category: Category; topic: string; options: string; finished_at: number }[];

	const map = new Map<number, QuestionHistory>();
	const bestCache = new Map<string, { best: number; scores: number[] }>();
	for (const r of rows) {
		let o = bestCache.get(r.options);
		if (!o) {
			const scores = parseOptions(r).map((x) => x.score);
			o = { best: Math.max(...scores), scores };
			bestCache.set(r.options, o);
		}
		const correct = (o.scores[r.answer] ?? 0) === o.best;
		const h = map.get(r.qid) ?? { qid: r.qid, category: r.category, topic: r.topic, wrong: 0, streak: 0, lastWrongAt: 0, lastCorrect: false };
		if (correct) h.streak++;
		else {
			h.wrong++;
			h.streak = 0;
			h.lastWrongAt = r.finished_at;
		}
		h.lastCorrect = correct;
		map.set(r.qid, h);
	}
	return map;
}

const isPending = (h: QuestionHistory) => h.wrong > 0 && h.streak < MASTERY_STREAK;
const isMastered = (h: QuestionHistory) => h.wrong > 0 && h.streak >= MASTERY_STREAK;

/** Ringkasan untuk halaman Soal Salah. */
export async function reviewSummary(userId: number) {
	const all = [...(await questionHistory(userId)).values()];
	const pending = all.filter(isPending);
	const byCat = { TWK: 0, TIU: 0, TKP: 0 } as Record<Category, number>;
	for (const h of pending) byCat[h.category]++;

	const topicMap = new Map<string, { topic: string; category: Category; n: number }>();
	for (const h of pending) {
		if (!h.topic) continue;
		const t = topicMap.get(h.topic) ?? { topic: h.topic, category: h.category, n: 0 };
		t.n++;
		topicMap.set(h.topic, t);
	}
	const mats = await materialByTopic();
	const topics = [...topicMap.values()]
		.sort((a, b) => b.n - a.n)
		.slice(0, 6)
		.map((t) => {
			const m = mats.get(t.topic);
			return { ...t, title: m?.title ?? t.topic, slug: m?.slug ?? null };
		});

	return {
		pending: pending.length,
		byCat,
		mastered: all.filter(isMastered).length,
		almost: pending.filter((h) => h.streak === MASTERY_STREAK - 1).length, // tinggal sekali benar lagi
		topics
	};
}

/** Sesi latihan soal salah yang belum selesai (bila ada). */
export async function openReview(userId: number): Promise<{ id: number; opened: number } | null> {
	await closeExpired(userId);
	return (
		(await db.prepare(`SELECT id, opened FROM attempts WHERE user_id = ? AND kind = 'review' AND finished_at IS NULL ORDER BY id DESC LIMIT 1`).get(userId) as
			| { id: number; opened: number }
			| undefined) ?? null
	);
}

/**
 * Mulai sesi latihan soal salah. Prioritas: soal yang terakhir dijawab salah, lalu yang paling
 * sering salah, lalu yang paling baru salah. Waktu 1 menit per soal.
 */
export async function startReview(userId: number, count: number, category: Category | null): Promise<number> {
	const open = await openReview(userId);
	if (open) return open.id;
	const pool = [...(await questionHistory(userId)).values()].filter((h) => isPending(h) && (!category || h.category === category));
	if (!pool.length) error(400, 'Tidak ada soal salah untuk dilatih.');
	pool.sort(
		(a, b) => Number(a.lastCorrect) - Number(b.lastCorrect) || b.wrong - a.wrong || b.lastWrongAt - a.lastWrongAt
	);
	const picked = pool.slice(0, count).sort((a, b) => CAT_ORDER[a.category] - CAT_ORDER[b.category]);
	const label = category ? ` ${category}` : '';
	return insertAttempt(userId, 'review', `Latihan Soal Salah${label}`, Math.max(5, picked.length), picked.map((h) => h.qid), {});
}

/** Untuk halaman hasil sesi latihan ulang: berapa soal kini dikuasai. */
export async function reviewOutcome(userId: number, questionIds: number[]) {
	const hist = await questionHistory(userId);
	let mastered = 0, almost = 0;
	for (const id of questionIds) {
		const h = hist.get(id);
		if (!h) continue;
		if (isMastered(h)) mastered++;
		else if (h.streak === MASTERY_STREAK - 1) almost++;
	}
	return { mastered, almost, remaining: [...hist.values()].filter(isPending).length };
}
