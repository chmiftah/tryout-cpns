import { fail } from '@sveltejs/kit';
import { randomInt } from 'node:crypto';
import { db, tx } from '#lib/server/db.ts';
import { hashPassword } from '#lib/server/password.ts';
import { parseCsv } from '#lib/server/questions.ts';
import type { Actions } from './$types';

const MAX_ROWS = 500;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function tempPassword() {
	const letters = 'abcdefghjkmnpqrstuvwxyz';
	return Array.from({ length: 3 }, () => letters[randomInt(letters.length)]).join('') + String(randomInt(10000)).padStart(4, '0');
}

export const actions: Actions = {
	default: async ({ request }) => {
		const f = await request.formData();
		const file = f.get('file');
		let text = String(f.get('text') ?? '');
		if (file instanceof File && file.size > 0) text = await file.text();
		text = text.replace(/^﻿/, '').trim();
		if (!text) return fail(400, { error: 'Unggah file CSV atau tempel daftar akun.' });

		let rows = parseCsv(text).map((r) => r.map((c) => c.trim()));
		// Baris judul bersifat opsional.
		if (rows[0]?.some((c) => c.toLowerCase() === 'email')) rows = rows.slice(1);
		if (rows.length === 0) return fail(400, { error: 'Tidak ada baris data.' });
		if (rows.length > MAX_ROWS) return fail(400, { error: `Maksimal ${MAX_ROWS} akun sekali proses.` });

		// Cek email yang sudah terdaftar dengan satu query.
		const emails = rows.map((r) => (r[1] ?? '').toLowerCase()).filter(Boolean);
		const taken = new Set(
			emails.length
				? ((await db.prepare(`SELECT email FROM users WHERE email IN (${emails.map(() => '?').join(', ')})`).all(...emails)) as { email: string }[]).map((r) => r.email)
				: []
		);
		const seen = new Set<string>();
		const created: { name: string; email: string; password: string; generated: boolean }[] = [];
		const skipped: { line: number; text: string; reason: string }[] = [];

		const toCreate: { name: string; email: string; password: string; generated: boolean }[] = [];
		rows.forEach((r, i) => {
			const [name = '', rawEmail = '', pass = ''] = r;
			const email = rawEmail.toLowerCase();
			const line = i + 1;
			const reason =
				name.length < 2 ? 'Nama kosong/terlalu pendek'
				: !EMAIL_RE.test(email) ? 'Email tidak valid'
				: seen.has(email) ? 'Email ganda di file'
				: taken.has(email) ? 'Email sudah terdaftar'
				: pass && pass.length < 8 ? 'Kata sandi kurang dari 8 karakter'
				: '';
			if (reason) {
				skipped.push({ line, text: r.join(', '), reason });
				return;
			}
			seen.add(email);
			toCreate.push({ name, email, password: pass || tempPassword(), generated: !pass });
		});

		await tx(async () => {
			const ins = db.prepare(
				"INSERT INTO users (name, email, password_hash, role, created_at, must_change_password) VALUES (?, ?, ?, 'user', ?, 1)"
			);
			const now = Date.now();
			for (const c of toCreate) {
				await ins.run(c.name, c.email, hashPassword(c.password), now);
				created.push(c);
			}
		});

		return { created, skipped };
	}
};
