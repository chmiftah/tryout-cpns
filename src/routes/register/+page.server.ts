import { fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { hashPassword } from '#lib/server/password.ts';
import { createSession } from '#lib/server/auth.ts';
import { hit, tooMany } from '#lib/server/ratelimit.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) redirect(303, '/dashboard');
};

export const actions: Actions = {
	default: async ({ request, cookies, getClientAddress }) => {
		const f = await request.formData();
		const name = String(f.get('name') ?? '').trim();
		const email = String(f.get('email') ?? '').trim().toLowerCase();
		const password = String(f.get('password') ?? '');

		if (name.length < 2) return fail(400, { name, email, error: 'Nama minimal 2 karakter.' });
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400, { name, email, error: 'Email tidak valid.' });
		if (password.length < 8) return fail(400, { name, email, error: 'Kata sandi minimal 8 karakter.' });
		if (await db.prepare('SELECT 1 FROM users WHERE email = ?').get(email)) {
			return fail(400, { name, email, error: 'Email sudah terdaftar.' });
		}
		// Batasi pembuatan akun beruntun dari satu alamat (bot).
		const ipKey = `register:${getClientAddress()}`;
		if (await tooMany(ipKey, 10, 60 * 60_000)) return fail(429, { name, email, error: 'Terlalu banyak pendaftaran dari jaringan ini. Coba lagi nanti.' });
		await hit(ipKey);
		const res = await db
			.prepare("INSERT INTO users (name, email, password_hash, role, created_at) VALUES (?, ?, ?, 'user', ?)")
			.run(name, email, hashPassword(password), Date.now());
		await createSession(cookies, Number(res.lastInsertRowid));
		redirect(303, '/dashboard');
	}
};
