import { fail } from '@sveltejs/kit';
import { randomInt } from 'node:crypto';
import { db } from '#lib/server/db.ts';
import { hashPassword } from '#lib/server/password.ts';
import type { Actions, PageServerLoad } from './$types';

const PER_PAGE = 25;

export interface UserRow {
	id: number; name: string; email: string; role: string; active: number; must_change_password: number;
	created_at: number; tryouts: number; best: number | null; last: number | null;
}

export const load: PageServerLoad = async ({ locals, url }) => {
	const q = (url.searchParams.get('q') ?? '').trim();
	const role = url.searchParams.get('peran') ?? '';
	const status = url.searchParams.get('status') ?? '';
	const page = Math.max(1, Number(url.searchParams.get('hal')) || 1);

	const where: string[] = [];
	const args: (string | number)[] = [];
	if (q) { where.push('(u.name LIKE ? OR u.email LIKE ?)'); args.push(`%${q}%`, `%${q}%`); }
	if (role === 'admin' || role === 'user') { where.push('u.role = ?'); args.push(role); }
	if (status === 'aktif') where.push('u.active = 1');
	if (status === 'nonaktif') where.push('u.active = 0');
	if (status === 'belum-latihan') where.push("NOT EXISTS (SELECT 1 FROM attempts a WHERE a.user_id = u.id AND a.kind = 'tryout' AND a.finished_at IS NOT NULL)");
	const w = where.length ? `WHERE ${where.join(' AND ')}` : '';

	const total = (await db.prepare(`SELECT COUNT(*) c FROM users u ${w}`).get(...args) as { c: number }).c;
	const rows = await db
		.prepare(
			`SELECT u.id, u.name, u.email, u.role, u.active, u.must_change_password, u.created_at,
				(SELECT COUNT(*) FROM attempts a WHERE a.user_id = u.id AND a.finished_at IS NOT NULL AND a.kind = 'tryout') AS tryouts,
				(SELECT MAX(total) FROM attempts a WHERE a.user_id = u.id AND a.kind = 'tryout' AND a.finished_at IS NOT NULL) AS best,
				(SELECT MAX(finished_at) FROM attempts a WHERE a.user_id = u.id) AS last
			 FROM users u ${w} ORDER BY u.id DESC LIMIT ? OFFSET ?`
		)
		.all(...args, PER_PAGE, (page - 1) * PER_PAGE) as unknown as UserRow[];

	const counts = await db
		.prepare("SELECT COUNT(*) total, COUNT(*) FILTER (WHERE role = 'admin') admins, COUNT(*) FILTER (WHERE active = 0) inactive FROM users")
		.get() as { total: number; admins: number; inactive: number };

	return {
		me: locals.user!.id,
		rows,
		total,
		page,
		pages: Math.max(1, Math.ceil(total / PER_PAGE)),
		filters: { q, role, status },
		counts
	};
};

export const actions: Actions = {
	role: async ({ request, locals }) => {
		const f = await request.formData();
		const id = Number(f.get('id'));
		if (id === locals.user!.id) return fail(400, { error: 'Tidak bisa mengubah peran akun sendiri.' });
		const role = f.get('role') === 'admin' ? 'admin' : 'user';
		await db.prepare('UPDATE users SET role = ? WHERE id = ?').run(role, id);
		await db.prepare('DELETE FROM sessions WHERE user_id = ?').run(id);
	},
	reset: async ({ request, locals }) => {
		const id = Number((await request.formData()).get('id'));
		if (id === locals.user!.id) return fail(400, { error: 'Ganti kata sandi akun sendiri lewat halaman Profil.' });
		const u = await db.prepare('SELECT name, email FROM users WHERE id = ?').get(id) as { name: string; email: string } | undefined;
		if (!u) return fail(404, { error: 'Pengguna tidak ditemukan.' });
		// Kata sandi sementara yang mudah dibacakan: 3 huruf + 4 angka (tanpa huruf mirip seperti l/1, o/0).
		const letters = 'abcdefghjkmnpqrstuvwxyz';
		const temp =
			Array.from({ length: 3 }, () => letters[randomInt(letters.length)]).join('') +
			String(randomInt(10000)).padStart(4, '0');
		await db.prepare('UPDATE users SET password_hash = ?, must_change_password = 1 WHERE id = ?').run(hashPassword(temp), id);
		await db.prepare('DELETE FROM sessions WHERE user_id = ?').run(id);
		return { reset: { name: u.name, email: u.email, temp } };
	}
};
