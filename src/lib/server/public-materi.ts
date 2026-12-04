import { db, parseOptions, type QuestionRow } from './db';

export interface PublicMaterial { slug: string; category: 'TWK' | 'TIU' | 'TKP'; topic: string; title: string; summary: string; content: string; qcount: number }

const ORDER = "CASE category WHEN 'TWK' THEN 1 WHEN 'TIU' THEN 2 ELSE 3 END, sort, id";

/** Daftar materi untuk halaman publik (tanpa data pengguna). */
export async function publicMaterials(): Promise<PublicMaterial[]> {
	return (await db
		.prepare(
			`SELECT slug, category, topic, title, summary, content,
				(SELECT COUNT(*) FROM questions q WHERE q.active = 1 AND q.topic = m.topic AND m.topic != '') AS qcount
			 FROM materials m ORDER BY ${ORDER}`
		)
		.all()) as PublicMaterial[];
}

/** Beberapa contoh soal untuk halaman publik. Soal khusus paket (Premium) tidak ditampilkan. */
export async function sampleQuestions(topic: string, limit = 3) {
	if (!topic) return [];
	const rows = (await db
		.prepare('SELECT * FROM questions WHERE topic = ? AND active = 1 AND exclusive = 0 ORDER BY id LIMIT ?')
		.all(topic, limit)) as QuestionRow[];
	return rows.map((q) => ({ id: q.id, category: q.category, body: q.body, options: parseOptions(q), explanation: q.explanation }));
}

/** Perkiraan lama membaca (±200 kata per menit). */
export const readMinutes = (content: string) => Math.max(1, Math.round(content.split(/\s+/).length / 200));

export interface PublicTopic { category: 'TWK' | 'TIU' | 'TKP'; topic: string; slug: string; title: string; n: number }

/** Topik yang punya materi dan cukup banyak soal publik (minimal 3) untuk halaman contoh soal. */
export async function publicTopics(): Promise<PublicTopic[]> {
	return (await db
		.prepare(
			`SELECT m.category, m.topic, m.slug, m.title,
				(SELECT COUNT(*) FROM questions q WHERE q.active = 1 AND q.exclusive = 0 AND q.topic = m.topic) AS n
			 FROM materials m
			 WHERE m.topic != '' AND m.sort = (SELECT MIN(x.sort) FROM materials x WHERE x.topic = m.topic)
			 ORDER BY ${ORDER}`
		)
		.all() as PublicTopic[]).filter((t, i, all) => t.n >= 3 && all.findIndex((x) => x.topic === t.topic) === i);
}

export const soalPath = (t: { category: string; topic: string }) => `/soal/${t.category.toLowerCase()}/${t.topic}`;
