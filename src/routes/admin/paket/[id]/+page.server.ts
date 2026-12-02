import { error, fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { syncFixedCounts } from '#lib/server/exam.ts';
import type { Actions, PageServerLoad } from './$types';

type Pkg = {
	id: number; name: string; description: string; duration_min: number;
	n_twk: number; n_tiu: number; n_tkp: number; active: number; premium: number; mode: 'acak' | 'tetap'; category: 'tryout' | 'latihan';
};

export const load: PageServerLoad = async ({ params }) => {
	if (params.id === 'baru') return { pkg: null };
	const p = await db.prepare('SELECT * FROM packages WHERE id = ?').get(Number(params.id)) as Pkg | undefined;
	if (!p) error(404, 'Paket tidak ditemukan');
	return { pkg: p };
};

export const actions: Actions = {
	save: async ({ request, params }) => {
		const f = await request.formData();
		const int = (k: string) => Math.max(0, Math.floor(Number(f.get(k)) || 0));
		const mode = f.get('mode') === 'tetap' ? 'tetap' : 'acak';
		const category = f.get('category') === 'latihan' ? 'latihan' : 'tryout';
		const v = {
			name: String(f.get('name') ?? '').trim(),
			description: String(f.get('description') ?? '').trim(),
			duration_min: int('duration_min'),
			n_twk: int('n_twk'), n_tiu: int('n_tiu'), n_tkp: int('n_tkp'),
			active: f.get('active') ? 1 : 0,
			premium: f.get('premium') ? 1 : 0
		};
		if (!v.name) return fail(400, { error: 'Nama paket wajib diisi' });
		if (v.duration_min < 1) return fail(400, { error: 'Durasi minimal 1 menit' });
		if (mode === 'acak' && v.n_twk + v.n_tiu + v.n_tkp === 0) return fail(400, { error: 'Jumlah soal tidak boleh nol' });

		let id = Number(params.id);
		if (params.id === 'baru') {
			const res = await db
				.prepare('INSERT INTO packages (name, description, duration_min, n_twk, n_tiu, n_tkp, active, premium, mode, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
				.run(v.name, v.description, v.duration_min, v.n_twk, v.n_tiu, v.n_tkp, v.active, v.premium, mode, category);
			id = Number(res.lastInsertRowid);
		} else {
			await db.prepare('UPDATE packages SET name=?, description=?, duration_min=?, active=?, premium=?, mode=?, category=? WHERE id=?')
				.run(v.name, v.description, v.duration_min, v.active, v.premium, mode, category, id);
			if (mode === 'acak') {
				await db.prepare('UPDATE packages SET n_twk=?, n_tiu=?, n_tkp=? WHERE id=?').run(v.n_twk, v.n_tiu, v.n_tkp, id);
			}
		}
		if (mode === 'tetap') {
			// Jumlah soal per bagian mengikuti soal yang dipilih.
			await syncFixedCounts(id);
			const empty = !(await db.prepare('SELECT 1 FROM package_questions WHERE package_id = ? LIMIT 1').get(id));
			redirect(303, empty ? `/admin/paket/${id}/soal?baru=1` : '/admin/paket');
		}
		redirect(303, '/admin/paket');
	}
};
