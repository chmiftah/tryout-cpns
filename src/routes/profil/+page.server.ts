import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { visibleSql } from '#lib/server/exam.ts';
import { hashPassword, verifyPassword } from '#lib/server/password.ts';
import { destroyOtherSessions } from '#lib/server/auth.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const uid = locals.user!.id;
	const info = await db.prepare('SELECT created_at FROM users WHERE id = ?').get(uid) as { created_at: number };
	const stats = await db
		.prepare(
			`SELECT COUNT(*) AS tryouts, MAX(total) AS best,
				(SELECT COUNT(*) FROM attempts WHERE user_id = ? AND kind = 'quiz' AND finished_at IS NOT NULL) AS quizzes
			 FROM attempts WHERE user_id = ? AND kind = 'tryout' AND finished_at IS NOT NULL AND ${visibleSql()}`
		)
		.get(uid, uid) as { tryouts: number; best: number | null; quizzes: number };
	return { createdAt: info.created_at, stats };
};

export const actions: Actions = {
	profile: async ({ request, locals }) => {
		const name = String((await request.formData()).get('name') ?? '').trim();
		if (name.length < 2) return fail(400, { form: 'profile', error: 'Nama minimal 2 karakter.' });
		await db.prepare('UPDATE users SET name = ? WHERE id = ?').run(name, locals.user!.id);
		return { form: 'profile', success: 'Nama berhasil diperbarui.' };
	},
	password: async ({ request, locals, cookies }) => {
		const f = await request.formData();
		const current = String(f.get('current') ?? '');
		const next = String(f.get('next') ?? '');
		const row = await db.prepare('SELECT password_hash FROM users WHERE id = ?').get(locals.user!.id) as { password_hash: string };
		if (!verifyPassword(current, row.password_hash))
			return fail(400, { form: 'password', error: 'Kata sandi saat ini salah.' });
		if (next.length < 8) return fail(400, { form: 'password', error: 'Kata sandi baru minimal 8 karakter.' });
		await db.prepare('UPDATE users SET password_hash = ?, must_change_password = 0 WHERE id = ?').run(hashPassword(next), locals.user!.id);
		await destroyOtherSessions(cookies, locals.user!.id);
		return { form: 'password', success: 'Kata sandi diganti. Sesi di perangkat lain telah dikeluarkan.' };
	}
};
