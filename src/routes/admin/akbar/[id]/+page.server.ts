import { error, fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { EventRow } from '#lib/server/events.ts';
import { fromWibInput } from '#lib/format.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const packages = await db
		.prepare(`SELECT id, name, mode, premium, n_twk + n_tiu + n_tkp AS total, duration_min FROM packages WHERE n_twk + n_tiu + n_tkp > 0 ORDER BY id`)
		.all() as { id: number; name: string; mode: string; premium: number; total: number; duration_min: number }[];
	if (params.id === 'baru') return { ev: null, packages, started: 0 };
	const ev = await db.prepare('SELECT * FROM events WHERE id = ?').get(Number(params.id)) as EventRow | undefined;
	if (!ev) error(404, 'Tryout akbar tidak ditemukan');
	const started = (await db.prepare('SELECT COUNT(*) c FROM attempts WHERE event_id = ?').get(ev.id) as { c: number }).c;
	return { ev, packages, started };
};

export const actions: Actions = {
	save: async ({ request, params }) => {
		const f = await request.formData();
		const v = {
			title: String(f.get('title') ?? '').trim(),
			description: String(f.get('description') ?? '').trim(),
			package_id: Number(f.get('package_id')),
			starts_at: fromWibInput(String(f.get('starts_at') ?? '')),
			ends_at: fromWibInput(String(f.get('ends_at') ?? '')),
			results_at: fromWibInput(String(f.get('results_at') ?? '')),
			premium: f.get('premium') ? 1 : 0,
			active: f.get('active') ? 1 : 0
		};
		const err = (m: string) => fail(400, { error: m });
		if (!v.title) return err('Nama tryout akbar wajib diisi.');
		if (!await db.prepare('SELECT 1 FROM packages WHERE id = ?').get(v.package_id)) return err('Pilih paket soal.');
		if ([v.starts_at, v.ends_at, v.results_at].some((t) => Number.isNaN(t))) return err('Isi ketiga waktu jadwal.');
		if (v.ends_at <= v.starts_at) return err('Waktu tutup harus setelah waktu buka.');
		if (v.results_at < v.ends_at) return err('Pengumuman tidak boleh sebelum pengerjaan ditutup.');

		if (params.id === 'baru') {
			const r = await db
				.prepare(
					`INSERT INTO events (title, description, package_id, starts_at, ends_at, results_at, premium, active, created_at)
					 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
				)
				.run(v.title, v.description, v.package_id, v.starts_at, v.ends_at, v.results_at, v.premium, v.active, Date.now());
			redirect(303, `/admin/akbar?baru=${r.lastInsertRowid}`);
		}
		const id = Number(params.id);
		const started = (await db.prepare('SELECT COUNT(*) c FROM attempts WHERE event_id = ?').get(id) as { c: number }).c;
		const cur = await db.prepare('SELECT package_id FROM events WHERE id = ?').get(id) as { package_id: number } | undefined;
		if (!cur) error(404);
		// Soal tidak boleh diganti setelah ada peserta yang mulai, agar peringkat tetap adil.
		if (started && cur.package_id !== v.package_id) return err('Paket soal tidak bisa diganti karena sudah ada peserta yang mengerjakan.');
		await db.prepare(
			`UPDATE events SET title=?, description=?, package_id=?, starts_at=?, ends_at=?, results_at=?, premium=?, active=? WHERE id=?`
		).run(v.title, v.description, v.package_id, v.starts_at, v.ends_at, v.results_at, v.premium, v.active, id);
		redirect(303, '/admin/akbar');
	},
	delete: async ({ params }) => {
		const id = Number(params.id);
		const started = (await db.prepare('SELECT COUNT(*) c FROM attempts WHERE event_id = ?').get(id) as { c: number }).c;
		if (started) return fail(400, { error: 'Tidak bisa dihapus karena sudah ada peserta. Sembunyikan saja (hapus centang "Tampilkan").' });
		await db.exec('PRAGMA foreign_keys = ON');
		await db.prepare('DELETE FROM events WHERE id = ?').run(id);
		redirect(303, '/admin/akbar');
	}
};
