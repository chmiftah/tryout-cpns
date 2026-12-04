import { fail } from '@sveltejs/kit';
import { CATEGORIES, db, insertMany, type Category } from '#lib/server/db.ts';
import { buildQuestion, type QuestionInput } from '#lib/server/questions.ts';
import { analyzePlatform, commitPlatform, isPlatformFormat, readTable } from '#lib/server/import-soal.ts';
import type { Actions, PageServerLoad } from './$types';

const COLS = ['kategori', 'topik', 'soal', 'opsi_a', 'opsi_b', 'opsi_c', 'opsi_d', 'opsi_e', 'kunci', 'pembahasan'];

export const load: PageServerLoad = async () => ({
	topics: ((await db.prepare("SELECT DISTINCT topic FROM questions WHERE topic != '' ORDER BY topic").all()) as { topic: string }[]).map((t) => t.topic)
});

/** Format standar aplikasi: kategori, topik, soal, opsi_a–e, kunci, pembahasan. */
function analyzeStandard(rows: string[][]) {
	const header = rows[0].map((h) => h.trim().toLowerCase());
	const idx = Object.fromEntries(COLS.map((c) => [c, header.indexOf(c)]));
	const missing = COLS.filter((c) => c !== 'topik' && c !== 'pembahasan' && idx[c] < 0);
	if (missing.length) return { error: `Kolom wajib tidak ada: ${missing.join(', ')}. Gunakan template, atau file ekspor platform kuis.` };
	const ok: QuestionInput[] = [];
	const errors: string[] = [];
	rows.slice(1).forEach((r, n) => {
		const get = (c: string) => (idx[c] >= 0 ? (r[idx[c]] ?? '') : '');
		const q = buildQuestion({
			category: get('kategori'), topic: get('topik'), body: get('soal'),
			options: ['opsi_a', 'opsi_b', 'opsi_c', 'opsi_d', 'opsi_e'].map(get), key: get('kunci'), explanation: get('pembahasan')
		});
		if (typeof q === 'string') errors.push(`Baris ${n + 2}: ${q}`);
		else ok.push(q);
	});
	return { ok, errors };
}

export const actions: Actions = {
	default: async ({ request }) => {
		const f = await request.formData();
		const mode = f.get('mode') === 'impor' ? 'impor' : 'pratinjau';
		const file = f.get('file');
		let rows: string[][];
		try {
			rows = await readTable(file instanceof File ? file : null, String(f.get('text') ?? ''));
		} catch (e) {
			return fail(400, { error: (e as Error).message });
		}
		if (rows.length < 2) return fail(400, { error: 'Unggah file .xlsx/.csv atau tempel isi CSV (minimal judul kolom dan satu soal).' });

		if (isPlatformFormat(rows[0])) {
			const category = String(f.get('category') ?? '').toUpperCase() as Category;
			if (!CATEGORIES.includes(category)) return fail(400, { error: 'Pilih kategori soal untuk file ini (TWK, TIU, atau TKP).' });
			const topic = String(f.get('topic') ?? '').trim().toLowerCase().slice(0, 40);
			const download = f.get('download') === 'on';
			const drafts = analyzePlatform(rows, category, download);
			if (mode === 'pratinjau') return { format: 'platform' as const, items: drafts.map((d) => d.item) };
			const res = await commitPlatform(drafts, category, topic);
			return { format: 'platform' as const, imported: res.imported, failed: res.failed, items: drafts.map((d) => d.item) };
		}

		const std = analyzeStandard(rows);
		if ('error' in std) return fail(400, { error: std.error });
		if (std.errors.length) return fail(400, { error: 'Perbaiki baris berikut lalu periksa ulang:', errors: std.errors.slice(0, 20) });
		if (mode === 'pratinjau') return { format: 'standar' as const, ready: std.ok.length };
		const now = Date.now();
		await insertMany('questions', ['category', 'topic', 'body', 'options', 'explanation', 'created_at'], std.ok.map((q) => [q.category, q.topic, q.body, JSON.stringify(q.options), q.explanation, now]));
		return { format: 'standar' as const, imported: std.ok.length };
	}
};
