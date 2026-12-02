import { CATEGORIES, type Category, type Option } from './db';

export interface QuestionInput {
	category: Category;
	topic: string;
	body: string;
	options: Option[];
	explanation: string;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

/** Validasi data soal. `key` = huruf jawaban (TWK/TIU) atau 5 skor dipisah | / , (TKP). */
export function buildQuestion(raw: {
	category: string;
	topic?: string;
	body: string;
	options: string[];
	key?: string;
	scores?: (string | number)[];
	explanation?: string;
}): QuestionInput | string {
	const category = raw.category.trim().toUpperCase() as Category;
	if (!CATEGORIES.includes(category)) return `Kategori "${raw.category}" tidak valid (TWK/TIU/TKP).`;
	const body = raw.body.trim();
	if (!body) return 'Teks soal wajib diisi.';
	const texts = raw.options.map((o) => o.trim());
	if (texts.length !== 5 || texts.some((t) => !t)) return 'Kelima opsi (A–E) wajib diisi.';

	let scores: number[];
	if (category === 'TKP') {
		const src = raw.scores ?? (raw.key ?? '').split(/[|,;\s]+/).filter(Boolean);
		scores = src.map((s) => Number(s));
		if (scores.length !== 5 || scores.some((s) => !Number.isInteger(s) || s < 1 || s > 5))
			return 'Soal TKP membutuhkan skor 1–5 untuk setiap opsi.';
	} else {
		const k = LETTERS.indexOf((raw.key ?? '').trim().toUpperCase());
		if (k < 0) return 'Kunci jawaban harus A–E.';
		scores = texts.map((_, i) => (i === k ? 5 : 0));
	}
	return {
		category,
		topic: (raw.topic ?? '').trim().toLowerCase(),
		body,
		options: texts.map((text, i) => ({ text, score: scores[i] })),
		explanation: (raw.explanation ?? '').trim()
	};
}

/** Parser CSV sederhana (mendukung tanda kutip ganda, koma/titik koma). */
export function parseCsv(text: string): string[][] {
	const firstLine = text.split('\n', 1)[0];
	const sep = (firstLine.match(/;/g)?.length ?? 0) > (firstLine.match(/,/g)?.length ?? 0) ? ';' : ',';
	const rows: string[][] = [];
	let row: string[] = [];
	let cell = '';
	let quoted = false;
	for (let i = 0; i < text.length; i++) {
		const ch = text[i];
		if (quoted) {
			if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
			else if (ch === '"') quoted = false;
			else cell += ch;
		} else if (ch === '"') quoted = true;
		else if (ch === sep) { row.push(cell); cell = ''; }
		else if (ch === '\n' || ch === '\r') {
			if (ch === '\r' && text[i + 1] === '\n') i++;
			row.push(cell); cell = '';
			if (row.some((c) => c.trim())) rows.push(row);
			row = [];
		} else cell += ch;
	}
	row.push(cell);
	if (row.some((c) => c.trim())) rows.push(row);
	return rows;
}
