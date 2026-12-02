import { error, fail, redirect } from '@sveltejs/kit';
import { db, tx, CATEGORIES } from '#lib/server/db.ts';
import { syncFixedCounts } from '#lib/server/exam.ts';
import { buildQuestion, parseCsv, type QuestionInput } from '#lib/server/questions.ts';
import type { Actions, PageServerLoad } from './$types';

const PER_PAGE = 20;
const COLS = ['kategori', 'topik', 'soal', 'opsi_a', 'opsi_b', 'opsi_c', 'opsi_d', 'opsi_e', 'kunci', 'pembahasan'];

type Pkg = { id: number; name: string; mode: string; n_twk: number; n_tiu: number; n_tkp: number; duration_min: number };

async function getPkg(id: number): Promise<Pkg> {
	const p = await db.prepare('SELECT id, name, mode, n_twk, n_tiu, n_tkp, duration_min FROM packages WHERE id = ?').get(id) as Pkg | undefined;
	if (!p) error(404, 'Paket tidak ditemukan');
	return p;
}

/** Kondisi WHERE untuk pencarian bank soal (dipakai daftar & "tambah semua hasil"). */
function bankFilter(pkgId: number, q: string, cat: string, topic: string) {
	const where = ['q.active = 1', 'q.id NOT IN (SELECT question_id FROM package_questions WHERE package_id = ?)'];
	const args: (string | number)[] = [pkgId];
	if ((CATEGORIES as string[]).includes(cat)) { where.push('q.category = ?'); args.push(cat); }
	if (topic) { where.push('q.topic = ?'); args.push(topic); }
	if (q) { where.push('q.body LIKE ?'); args.push(`%${q}%`); }
	return { w: where.join(' AND '), args };
}

async function addToPackage(pkgId: number, ids: number[]) {
	const max = (await db.prepare('SELECT COALESCE(MAX(pos), 0) m FROM package_questions WHERE package_id = ?').get(pkgId) as { m: number }).m;
	if (!ids.length) return 0;
	const values: number[] = [];
	const tuples = ids.map((id, i) => (values.push(pkgId, id, max + i + 1), '(?, ?, ?)')).join(', ');
	const { changes: added } = await db
		.prepare(`INSERT INTO package_questions (package_id, question_id, pos) VALUES ${tuples} ON CONFLICT DO NOTHING`)
		.run(...values);
	await syncFixedCounts(pkgId);
	return added;
}

export const load: PageServerLoad = async ({ params, url }) => {
	const pkg = await getPkg(Number(params.id));
	if (pkg.mode !== 'tetap') redirect(303, `/admin/paket/${pkg.id}`);

	const items = await db
		.prepare(
			`SELECT q.id, q.category, q.topic, q.body, q.exclusive, pq.pos FROM package_questions pq
			 JOIN questions q ON q.id = pq.question_id
			 WHERE pq.package_id = ? AND q.active = 1
			 ORDER BY CASE q.category WHEN 'TWK' THEN 1 WHEN 'TIU' THEN 2 ELSE 3 END, pq.pos`
		)
		.all(pkg.id) as { id: number; category: 'TWK' | 'TIU' | 'TKP'; topic: string; body: string; exclusive: number; pos: number }[];

	const q = (url.searchParams.get('q') ?? '').trim();
	const cat = url.searchParams.get('kategori') ?? '';
	const topic = url.searchParams.get('topik') ?? '';
	const page = Math.max(1, Number(url.searchParams.get('hal')) || 1);
	const { w, args } = bankFilter(pkg.id, q, cat, topic);
	const bankTotal = (await db.prepare(`SELECT COUNT(*) c FROM questions q WHERE ${w}`).get(...args) as { c: number }).c;
	const bank = await db
		.prepare(`SELECT q.id, q.category, q.topic, q.body, q.exclusive FROM questions q WHERE ${w} ORDER BY q.category, q.id LIMIT ? OFFSET ?`)
		.all(...args, PER_PAGE, (page - 1) * PER_PAGE) as { id: number; category: 'TWK' | 'TIU' | 'TKP'; topic: string; body: string; exclusive: number }[];
	const topics = (await db.prepare("SELECT DISTINCT topic FROM questions WHERE active = 1 AND topic != '' ORDER BY topic").all() as { topic: string }[]).map((t) => t.topic);

	return {
		pkg,
		items,
		bank,
		bankTotal,
		page,
		pages: Math.max(1, Math.ceil(bankTotal / PER_PAGE)),
		filters: { q, cat, topic },
		topics
	};
};

export const actions: Actions = {
	add: async ({ request, params }) => {
		const ids = (await request.formData()).getAll('ids').map(Number).filter(Number.isInteger);
		if (!ids.length) return fail(400, { error: 'Pilih minimal satu soal.' });
		const n = await addToPackage(Number(params.id), ids);
		return { notice: `${n} soal ditambahkan ke paket.` };
	},
	addFiltered: async ({ request, params }) => {
		const f = await request.formData();
		const pkgId = Number(params.id);
		const { w, args } = bankFilter(pkgId, String(f.get('q') ?? '').trim(), String(f.get('kategori') ?? ''), String(f.get('topik') ?? ''));
		const ids = (await db.prepare(`SELECT q.id FROM questions q WHERE ${w} ORDER BY q.category, q.id LIMIT 300`).all(...args) as { id: number }[]).map((r) => r.id);
		if (!ids.length) return fail(400, { error: 'Tidak ada soal yang cocok dengan filter.' });
		const n = await addToPackage(pkgId, ids);
		return { notice: `${n} soal ditambahkan ke paket.` };
	},
	remove: async ({ request, params }) => {
		const id = Number((await request.formData()).get('id'));
		await db.prepare('DELETE FROM package_questions WHERE package_id = ? AND question_id = ?').run(Number(params.id), id);
		await syncFixedCounts(Number(params.id));
	},
	clear: async ({ params }) => {
		await db.prepare('DELETE FROM package_questions WHERE package_id = ?').run(Number(params.id));
		await syncFixedCounts(Number(params.id));
		return { notice: 'Semua soal dikeluarkan dari paket. Soalnya tetap ada di bank soal.' };
	},
	move: async ({ request, params }) => {
		const f = await request.formData();
		const pkgId = Number(params.id);
		const id = Number(f.get('id'));
		const dir = f.get('dir') === 'up' ? -1 : 1;
		// Tukar posisi dengan soal tetangga di bagian (kategori) yang sama.
		const list = await db
			.prepare(
				`SELECT pq.question_id AS id, pq.pos FROM package_questions pq JOIN questions q ON q.id = pq.question_id
				 WHERE pq.package_id = ? AND q.category = (SELECT category FROM questions WHERE id = ?) AND q.active = 1
				 ORDER BY pq.pos`
			)
			.all(pkgId, id) as { id: number; pos: number }[];
		const i = list.findIndex((x) => x.id === id);
		const j = i + dir;
		if (i < 0 || j < 0 || j >= list.length) return;
		const upd = db.prepare('UPDATE package_questions SET pos = ? WHERE package_id = ? AND question_id = ?');
		await tx(async () => {
			await upd.run(list[j].pos, pkgId, list[i].id);
			await upd.run(list[i].pos, pkgId, list[j].id);
		});
	},
	import: async ({ request, params }) => {
		const f = await request.formData();
		const file = f.get('file');
		let text = String(f.get('text') ?? '');
		if (file instanceof File && file.size > 0) text = await file.text();
		text = text.replace(/^﻿/, '').trim();
		if (!text) return fail(400, { importError: 'Unggah file CSV atau tempel isinya.', errors: [] as string[] });
		const exclusive = f.get('exclusive') ? 1 : 0;

		const rows = parseCsv(text);
		const header = rows[0].map((h) => h.trim().toLowerCase());
		const idx = Object.fromEntries(COLS.map((c) => [c, header.indexOf(c)]));
		const missing = COLS.filter((c) => c !== 'topik' && c !== 'pembahasan' && idx[c] < 0);
		if (missing.length) return fail(400, { importError: `Kolom wajib tidak ada: ${missing.join(', ')}`, errors: [] as string[] });

		const ok: QuestionInput[] = [];
		const errors: string[] = [];
		rows.slice(1).forEach((r, n) => {
			const get = (c: string) => (idx[c] >= 0 ? (r[idx[c]] ?? '') : '');
			const q = buildQuestion({
				category: get('kategori'), topic: get('topik'), body: get('soal'),
				options: ['opsi_a', 'opsi_b', 'opsi_c', 'opsi_d', 'opsi_e'].map(get),
				key: get('kunci'), explanation: get('pembahasan')
			});
			if (typeof q === 'string') errors.push(`Baris ${n + 2}: ${q}`);
			else ok.push(q);
		});
		if (errors.length) return fail(400, { importError: 'Import dibatalkan, perbaiki baris berikut:', errors: errors.slice(0, 20) });

		const values: (string | number)[] = [];
		const now = Date.now();
		const tuples = ok.map((q) => (values.push(q.category, q.topic, q.body, JSON.stringify(q.options), q.explanation, now, exclusive), '(?, ?, ?, ?, ?, ?, ?)')).join(', ');
		const ids = ok.length
			? ((await db
					.prepare(`INSERT INTO questions (category, topic, body, options, explanation, created_at, exclusive) VALUES ${tuples} RETURNING id`)
					.all(...values)) as { id: number }[]).map((r) => r.id)
			: [];
		await addToPackage(Number(params.id), ids);
		return { notice: `${ids.length} soal baru diimport${exclusive ? ' sebagai soal khusus paket' : ''} dan dimasukkan ke paket.` };
	}
};
