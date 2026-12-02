import { db, parseOptions, type Category } from './db';

/** Minimal berapa kali soal dikerjakan sebelum diberi label (agar tidak menyimpulkan dari data terlalu sedikit). */
export const MIN_SAMPLE = 5;

export type Flag = 'cek-kunci' | 'terlalu-sulit' | 'terlalu-mudah' | 'banyak-kosong';

export interface QuestionStat {
	id: number;
	category: Category;
	topic: string;
	body: string;
	/** Berapa kali soal muncul di ujian yang sudah selesai */
	shown: number;
	answered: number;
	blank: number;
	/** % peserta yang memilih jawaban terbaik (TWK/TIU: benar; TKP: opsi skor 5) dari semua yang melihat soal */
	correctPct: number | null;
	/** Jumlah pemilih tiap opsi, berdasarkan urutan opsi ASLI (A–E di bank soal) */
	dist: number[];
	keyIdx: number;
	flags: Flag[];
}

export const FLAG_INFO: Record<Flag, { label: string; tone: 'bad' | 'warn' | 'ok'; help: string }> = {
	'cek-kunci': { label: 'Cek kunci', tone: 'bad', help: 'Ada pilihan lain yang lebih sering dipilih daripada kunci. Mungkin kuncinya salah atau soalnya ambigu.' },
	'terlalu-sulit': { label: 'Terlalu sulit', tone: 'warn', help: 'Kurang dari 20% peserta menjawab benar.' },
	'terlalu-mudah': { label: 'Terlalu mudah', tone: 'ok', help: 'Lebih dari 90% peserta menjawab benar.' },
	'banyak-kosong': { label: 'Banyak dikosongkan', tone: 'warn', help: 'Lebih dari 30% peserta tidak menjawab soal ini.' }
};

/** Statistik semua soal aktif dari ujian yang sudah selesai (latihan maupun kuis). */
export async function questionStats(): Promise<QuestionStat[]> {
	const questions = await db
		.prepare('SELECT id, category, topic, body, options FROM questions WHERE active = 1 ORDER BY id')
		.all() as { id: number; category: Category; topic: string; body: string; options: string }[];

	const answers = await db
		.prepare(
			`SELECT ai.question_id AS qid, ai.answer FROM attempt_items ai
			 JOIN attempts a ON a.id = ai.attempt_id
			 WHERE a.finished_at IS NOT NULL AND a.opened = 1`
		)
		.all() as { qid: number; answer: number | null }[];

	const byQ = new Map<number, (number | null)[]>();
	for (const a of answers) (byQ.get(a.qid) ?? byQ.set(a.qid, []).get(a.qid)!).push(a.answer);

	return questions.map((q) => {
		const opts = parseOptions(q);
		const best = Math.max(...opts.map((o) => o.score));
		const keyIdx = opts.findIndex((o) => o.score === best);
		const list = byQ.get(q.id) ?? [];
		const dist = opts.map(() => 0);
		let blank = 0;
		let correct = 0;
		for (const a of list) {
			if (a === null) blank++;
			else {
				dist[a] = (dist[a] ?? 0) + 1;
				if (opts[a]?.score === best) correct++;
			}
		}
		const shown = list.length;
		const correctPct = shown ? Math.round((correct / shown) * 100) : null;

		const flags: Flag[] = [];
		if (shown >= MIN_SAMPLE) {
			const keyVotes = dist[keyIdx];
			if (dist.some((v, i) => i !== keyIdx && v > keyVotes)) flags.push('cek-kunci');
			if (correctPct! < 20) flags.push('terlalu-sulit');
			if (correctPct! > 90) flags.push('terlalu-mudah');
			if (blank / shown > 0.3) flags.push('banyak-kosong');
		}
		return { id: q.id, category: q.category, topic: q.topic, body: q.body, shown, answered: shown - blank, blank, correctPct, dist, keyIdx, flags };
	});
}

export async function questionStat(id: number): Promise<QuestionStat | undefined> {
	return (await questionStats()).find((q) => q.id === id);
}
