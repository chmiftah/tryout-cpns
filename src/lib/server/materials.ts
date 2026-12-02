import { db } from './db';

export interface MaterialCard {
	id: number;
	category: 'TWK' | 'TIU' | 'TKP';
	slug: string;
	title: string;
	summary: string;
	len: number;
	qcount: number;
	quizzes: number;
	best_pct: number | null;
	readMin: number;
	/** Nomor episode di dalam kategorinya (1, 2, 3, …). */
	episode: number;
}

/** Semua materi beserta progres kuis milik user, urut per kategori lalu urutan materi. */
export async function listMaterials(uid: number): Promise<MaterialCard[]> {
	const rows = await db
		.prepare(
			`SELECT m.id, m.category, m.slug, m.title, m.summary, LENGTH(m.content) AS len,
				(SELECT COUNT(*) FROM questions q WHERE q.active = 1 AND q.topic = m.topic AND m.topic != '') AS qcount,
				(SELECT COUNT(*) FROM attempts a WHERE a.material_id = m.id AND a.user_id = ? AND a.finished_at IS NOT NULL) AS quizzes,
				(SELECT MAX(ROUND(a.total * 100.0 / NULLIF((SELECT COUNT(*) * 5 FROM attempt_items ai WHERE ai.attempt_id = a.id), 0)))
				   FROM attempts a WHERE a.material_id = m.id AND a.user_id = ? AND a.finished_at IS NOT NULL) AS best_pct
			 FROM materials m
			 ORDER BY CASE m.category WHEN 'TWK' THEN 1 WHEN 'TIU' THEN 2 ELSE 3 END, m.sort, m.id`
		)
		.all(uid, uid) as unknown as Omit<MaterialCard, 'readMin' | 'episode'>[];

	const counter: Record<string, number> = {};
	return rows.map((m) => ({
		...m,
		// Perkiraan waktu baca: ±6 karakter per kata, 180 kata per menit.
		readMin: Math.max(1, Math.round(m.len / 6 / 180)),
		episode: (counter[m.category] = (counter[m.category] ?? 0) + 1)
	}));
}

/** Materi pertama untuk setiap topik (satu query untuk semua topik). */
export async function materialByTopic(): Promise<Map<string, { slug: string; title: string }>> {
	const rows = (await db
		.prepare('SELECT DISTINCT ON (topic) topic, slug, title FROM materials ORDER BY topic, sort')
		.all()) as { topic: string; slug: string; title: string }[];
	return new Map(rows.map((r) => [r.topic, { slug: r.slug, title: r.title }]));
}
