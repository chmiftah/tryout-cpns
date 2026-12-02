import { fail } from '@sveltejs/kit';
import { db, insertMany } from '#lib/server/db.ts';
import { buildQuestion, parseCsv, type QuestionInput } from '#lib/server/questions.ts';
import type { Actions } from './$types';

const COLS = ['kategori', 'topik', 'soal', 'opsi_a', 'opsi_b', 'opsi_c', 'opsi_d', 'opsi_e', 'kunci', 'pembahasan'];

export const actions: Actions = {
	default: async ({ request }) => {
		const f = await request.formData();
		const file = f.get('file');
		let text = String(f.get('text') ?? '');
		if (file instanceof File && file.size > 0) text = await file.text();
		text = text.replace(/^﻿/, '').trim();
		if (!text) return fail(400, { error: 'Unggah file CSV atau tempel isinya.', errors: [] as string[] });

		const rows = parseCsv(text);
		const header = rows[0].map((h) => h.trim().toLowerCase());
		const idx = Object.fromEntries(COLS.map((c) => [c, header.indexOf(c)]));
		const missing = COLS.filter((c) => c !== 'topik' && c !== 'pembahasan' && idx[c] < 0);
		if (missing.length) return fail(400, { error: `Kolom wajib tidak ada: ${missing.join(', ')}`, errors: [] as string[] });

		const ok: QuestionInput[] = [];
		const errors: string[] = [];
		rows.slice(1).forEach((r, n) => {
			const get = (c: string) => (idx[c] >= 0 ? (r[idx[c]] ?? '') : '');
			const q = buildQuestion({
				category: get('kategori'),
				topic: get('topik'),
				body: get('soal'),
				options: ['opsi_a', 'opsi_b', 'opsi_c', 'opsi_d', 'opsi_e'].map(get),
				key: get('kunci'),
				explanation: get('pembahasan')
			});
			if (typeof q === 'string') errors.push(`Baris ${n + 2}: ${q}`);
			else ok.push(q);
		});
		if (errors.length) return fail(400, { error: 'Import dibatalkan, perbaiki baris berikut:', errors: errors.slice(0, 20) });

		const now = Date.now();
		await insertMany('questions', ['category', 'topic', 'body', 'options', 'explanation', 'created_at'], ok.map((q) => [q.category, q.topic, q.body, JSON.stringify(q.options), q.explanation, now]));
		return { imported: ok.length };
	}
};
