import { fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { verifyPassword } from '#lib/server/password.ts';
import { createSession } from '#lib/server/auth.ts';
import { clear, hit, tooMany } from '#lib/server/ratelimit.ts';
import type { Actions, PageServerLoad } from './$types';

const safeNext = (n: string | null) => (n && n.startsWith('/') && !n.startsWith('//') ? n : '/dashboard');

export const load: PageServerLoad = ({ locals, url }) => {
	if (locals.user) redirect(303, safeNext(url.searchParams.get('next')));
};

export const actions: Actions = {
	default: async ({ request, cookies, url, getClientAddress }) => {
		const f = await request.formData();
		const email = String(f.get('email') ?? '').trim().toLowerCase();
		const password = String(f.get('password') ?? '');
		// Batasi tebakan kata sandi: per akun dan per alamat IP.
		const ipKey = `login-ip:${getClientAddress()}`;
		const mailKey = `login-mail:${email}`;
		if (await tooMany(mailKey, 8, 15 * 60_000) || await tooMany(ipKey, 30, 15 * 60_000)) {
			return fail(429, { email, error: 'Terlalu banyak percobaan masuk. Tunggu 15 menit, atau pakai Lupa kata sandi.' });
		}
		const user = await db.prepare('SELECT id, password_hash, active FROM users WHERE email = ?').get(email) as
			| { id: number; password_hash: string; active: number }
			| undefined;
		if (!user || !verifyPassword(password, user.password_hash)) {
			await hit(ipKey);
			await hit(mailKey);
			return fail(400, { email, error: 'Email atau kata sandi salah.' });
		}
		if (!user.active) {
			return fail(403, { email, error: 'Akun ini dinonaktifkan. Hubungi admin untuk mengaktifkannya kembali.' });
		}
		await clear(mailKey);
		await createSession(cookies, user.id);
		redirect(303, safeNext(url.searchParams.get('next')));
	}
};
