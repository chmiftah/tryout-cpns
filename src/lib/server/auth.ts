import { createHash, randomBytes } from 'node:crypto';
import type { Cookies } from '@sveltejs/kit';
import { db } from './db';

export const SESSION_COOKIE = 'session';
const SESSION_DAYS = 30;

export interface SessionUser {
	id: number;
	name: string;
	email: string;
	role: 'user' | 'admin';
	mustChangePassword: boolean;
	/** Premium aktif sampai (ms), atau null. */
	premiumUntil: number | null;
}

const hashToken = (t: string) => createHash('sha256').update(t).digest('hex');

export async function createSession(cookies: Cookies, userId: number) {
	const token = randomBytes(32).toString('base64url');
	const expires = Date.now() + SESSION_DAYS * 86400_000;
	await db.prepare('INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)').run(
		hashToken(token),
		userId,
		expires
	);
	cookies.set(SESSION_COOKIE, token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		expires: new Date(expires)
	});
}

export async function getSessionUser(token: string | undefined): Promise<SessionUser | null> {
	if (!token) return null;
	const row = await db
		.prepare(
			`SELECT u.id, u.name, u.email, u.role, u.must_change_password, u.premium_until, s.expires_at FROM sessions s
			 JOIN users u ON u.id = s.user_id WHERE s.id = ? AND u.active = 1`
		)
		.get(hashToken(token)) as
		| (Omit<SessionUser, 'mustChangePassword' | 'premiumUntil'> & { must_change_password: number; premium_until: number | null; expires_at: number })
		| undefined;
	if (!row) return null;
	if (row.expires_at < Date.now()) {
		await db.prepare('DELETE FROM sessions WHERE id = ?').run(hashToken(token));
		return null;
	}
	return {
		id: row.id,
		name: row.name,
		email: row.email,
		role: row.role,
		mustChangePassword: !!row.must_change_password,
		premiumUntil: row.premium_until
	};
}

export async function destroySession(cookies: Cookies) {
	const token = cookies.get(SESSION_COOKIE);
	if (token) await db.prepare('DELETE FROM sessions WHERE id = ?').run(hashToken(token));
	cookies.delete(SESSION_COOKIE, { path: '/' });
}

/** Keluarkan sesi user di perangkat lain, pertahankan sesi saat ini. */
export async function destroyOtherSessions(cookies: Cookies, userId: number) {
	const token = cookies.get(SESSION_COOKIE);
	await db.prepare('DELETE FROM sessions WHERE user_id = ? AND id != ?').run(userId, token ? hashToken(token) : '');
}
