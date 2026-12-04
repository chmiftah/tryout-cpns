import { db, insertMany, type Category } from './db';
import { buildQuestion, parseCsv, type QuestionInput } from './questions';
import { decodeDataUrl, fetchImage, saveImage } from './images';
import { isZip, readXlsx } from './xlsx';
import { imageToken, plainPreview } from '#lib/rich.ts';

/** Baca file unggahan (.xlsx atau .csv) atau teks tempelan menjadi tabel. */
export async function readTable(file: File | null, pasted: string): Promise<string[][]> {
	if (file && file.size) {
		const buf = Buffer.from(await file.arrayBuffer());
		if (isZip(buf)) return readXlsx(buf);
		return parseCsv(buf.toString('utf8').replace(/^﻿/, ''));
	}
	return parseCsv(pasted.replace(/^﻿/, '').trim());
}

const norm = (s: string) => s.trim().toLowerCase();

/** Format ekspor platform kuis: kolom "Pertanyaan (HTML)", "Jawaban 1", "Skor 1", "Status 1", dst. */
export const isPlatformFormat = (header: string[]) => {
	const h = header.map(norm);
	return h.includes('jawaban 1') && (h.includes('pertanyaan (html)') || h.includes('pertanyaan (teks)') || h.includes('pertanyaan'));
};

const entities = (s: string) =>
	s
		.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
		.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
		.replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
		.replace(/&amp;/g, '&');

interface Parsed { text: string; imgs: string[]; truncated: boolean }

/** Ubah HTML soal menjadi teks biasa. Gambar diganti penanda sementara \0n\0. */
export function htmlToParts(html: string): Parsed {
	const imgs: string[] = [];
	let s = html.replace(/<img\b[^>]*>/gi, (tag) => {
		const src = /\bsrc\s*=\s*"([^"]*)"/i.exec(tag)?.[1] ?? /\bsrc\s*=\s*'([^']*)'/i.exec(tag)?.[1] ?? '';
		imgs.push(entities(src));
		return `\u0000${imgs.length - 1}\u0000`;
	});
	// Tag <img> yang tidak tertutup berarti isi sel terpotong (batas 32.767 karakter per sel di Excel).
	const truncated = /<img\b/i.test(s);
	if (truncated) s = s.replace(/<img\b[\s\S]*$/i, '');
	s = s
		.replace(/<br\b[^>]*>/gi, '\n')
		.replace(/<\/(p|div|li|tr|h[1-6]|table|ul|ol)>/gi, '\n')
		.replace(/<\/t[dh]>/gi, ' | ')
		.replace(/<li\b[^>]*>/gi, '• ')
		.replace(/<[^>]+>/g, '');
	const lines = entities(s)
		.replace(/ /g, ' ')
		.split('\n')
		.map((l) => l.replace(/[ \t]+/g, ' ').replace(/\s*\|\s*$/, '').trim());
	const out: string[] = [];
	for (const l of lines) if (l || (out.length && out.at(-1))) out.push(l);
	return { text: out.join('\n').trim(), imgs, truncated };
}

type ImgSrc = { kind: 'data'; buf: Buffer } | { kind: 'url'; url: string } | { kind: 'broken' };
const classify = (src: string): ImgSrc => {
	if (src.startsWith('data:')) {
		const buf = decodeDataUrl(src);
		return buf ? { kind: 'data', buf } : { kind: 'broken' };
	}
	if (/^https?:\/\//i.test(src)) return { kind: 'url', url: src };
	return { kind: 'broken' };
};

export interface ImportItem {
	no: string;
	preview: string;
	images: number;
	status: 'siap' | 'dilewati';
	problems: string[];
	warnings: string[];
}

interface Draft {
	item: ImportItem;
	body: { text: string; imgs: ImgSrc[] };
	expl: { text: string; imgs: ImgSrc[] };
	options: string[];
	scores: number[];
}

/** Periksa setiap baris file format platform. Belum ada yang disimpan. */
export function analyzePlatform(rows: string[][], category: Category, download: boolean): Draft[] {
	const header = rows[0].map(norm);
	const col = (...names: string[]) => header.findIndex((h) => names.includes(h));
	const c = {
		no: col('no', 'nomor'),
		qHtml: col('pertanyaan (html)'),
		qText: col('pertanyaan (teks)', 'pertanyaan'),
		eHtml: col('pembahasan (html)'),
		eText: col('pembahasan (teks)', 'pembahasan'),
		ans: [1, 2, 3, 4, 5].map((n) => col(`jawaban ${n}`)),
		score: [1, 2, 3, 4, 5].map((n) => col(`skor ${n}`)),
		status: [1, 2, 3, 4, 5].map((n) => col(`status ${n}`))
	};
	const get = (r: string[], i: number) => (i >= 0 ? (r[i] ?? '') : '');

	return rows.slice(1).map((r, n) => {
		const problems: string[] = [];
		const warnings: string[] = [];
		const no = get(r, c.no) || String(n + 1);

		const qp = get(r, c.qHtml) ? htmlToParts(get(r, c.qHtml)) : { text: entities(get(r, c.qText)).trim(), imgs: [], truncated: false };
		const qImgs = qp.imgs.map(classify);
		if (qp.truncated || qImgs.some((i) => i.kind === 'broken')) problems.push('Gambar soal terpotong atau rusak di file.');
		if (!download && qImgs.some((i) => i.kind === 'url')) problems.push('Gambar soal berupa tautan. Centang "Unduh gambar dari tautan" untuk memasukkannya.');
		if (!qp.text && !qImgs.length) problems.push('Teks soal kosong.');

		const ep = get(r, c.eHtml) ? htmlToParts(get(r, c.eHtml)) : { text: entities(get(r, c.eText)).trim(), imgs: [], truncated: false };
		let eImgs = ep.imgs.map(classify);
		if (ep.truncated || eImgs.some((i) => i.kind === 'broken')) warnings.push('Sebagian gambar pembahasan rusak dan dilewati.');
		if (!download && eImgs.some((i) => i.kind === 'url')) warnings.push('Gambar pembahasan berupa tautan tidak diunduh.');
		eImgs = eImgs.map((i) => (i.kind === 'broken' || (i.kind === 'url' && !download) ? { kind: 'broken' } : i));
		// Bila pembahasan HTML terpotong, versi teksnya biasanya utuh tetapi barisnya menempel.
		// Pakai versi HTML (lebih rapi) kecuali isinya jauh lebih pendek daripada versi teks.
		const plainExpl = entities(get(r, c.eText)).trim();
		const explText = ep.truncated && ep.text.replace(/\u0000\d+\u0000/g, '').length < plainExpl.length * 0.6 ? plainExpl : ep.text;

		const options = c.ans.map((i) => {
			const v = get(r, i);
			return (v.includes('<') ? htmlToParts(v).text : entities(v)).trim();
		});
		if (options.some((o) => !o)) problems.push('Ada pilihan jawaban yang kosong (kemungkinan berupa gambar yang tidak ikut terekspor).');

		const rawScores = c.score.map((i) => Number(get(r, i).replace(',', '.')) || 0);
		const benar = c.status.map((i) => norm(get(r, i)) === 'benar');
		let scores: number[];
		if (category === 'TKP') {
			scores = rawScores;
			if (scores.some((s) => !Number.isInteger(s) || s < 1 || s > 5)) problems.push('Soal TKP membutuhkan skor 1–5 di setiap pilihan.');
		} else {
			const keys = benar.some(Boolean) ? benar : rawScores.map((s) => s > 0);
			if (keys.filter(Boolean).length !== 1) problems.push('Kunci jawaban harus tepat satu pilihan.');
			scores = keys.map((k) => (k ? 5 : 0));
		}

		return {
			item: {
				no,
				preview: plainPreview(qp.text.replace(/\u0000\d+\u0000/g, ' [gambar] ')).slice(0, 140) || '(soal berupa gambar)',
				images: qImgs.length,
				status: problems.length ? 'dilewati' : 'siap',
				problems,
				warnings
			},
			body: { text: qp.text, imgs: qImgs },
			expl: { text: explText, imgs: eImgs },
			options,
			scores
		} satisfies Draft;
	});
}

/** Simpan gambar lalu ganti penanda sementara \0n\0 dengan [gambar:id]. Gambar yang gagal dibuang. */
async function resolve(text: string, imgs: ImgSrc[], required: boolean): Promise<string | null> {
	const ids: (number | null)[] = [];
	for (const img of imgs) {
		try {
			if (img.kind === 'data') ids.push(await saveImage(img.buf));
			else if (img.kind === 'url') ids.push(await saveImage(await fetchImage(img.url)));
			else ids.push(null);
		} catch {
			if (required) return null;
			ids.push(null);
		}
	}
	return text
		.replace(/\u0000(\d+)\u0000/g, (_, i) => (ids[Number(i)] ? `\n${imageToken(ids[Number(i)]!)}\n` : ''))
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

/** Simpan soal yang siap. Soal yang teksnya sama persis dengan soal di bank soal dilewati. */
export async function commitPlatform(drafts: Draft[], category: Category, topic: string) {
	const existing = new Set(((await db.prepare('SELECT body FROM questions WHERE active = 1').all()) as { body: string }[]).map((r) => r.body));
	const saved: QuestionInput[] = [];
	const failed: { no: string; reason: string }[] = [];
	for (const d of drafts.filter((d) => d.item.status === 'siap')) {
		const body = await resolve(d.body.text, d.body.imgs, true);
		if (body === null) { failed.push({ no: d.item.no, reason: 'Gambar soal gagal diunduh atau rusak.' }); continue; }
		if (existing.has(body)) { failed.push({ no: d.item.no, reason: 'Soal sudah ada di bank soal.' }); continue; }
		const explanation = (await resolve(d.expl.text, d.expl.imgs, false)) ?? '';
		const q = buildQuestion({ category, topic, body, options: d.options, scores: category === 'TKP' ? d.scores : undefined, key: category === 'TKP' ? undefined : 'ABCDE'[d.scores.indexOf(5)], explanation });
		if (typeof q === 'string') { failed.push({ no: d.item.no, reason: q }); continue; }
		existing.add(body);
		saved.push(q);
	}
	if (saved.length) {
		const now = Date.now();
		await insertMany('questions', ['category', 'topic', 'body', 'options', 'explanation', 'created_at'], saved.map((q) => [q.category, q.topic, q.body, JSON.stringify(q.options), q.explanation, now]));
	}
	return { imported: saved.length, failed };
}
