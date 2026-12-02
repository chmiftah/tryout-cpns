import { db } from './db';

/**
 * Pembatas percobaan (login, pendaftaran, kode Premium).
 * Disimpan di database agar berlaku di semua instance server (mis. Vercel).
 */
export async function tooMany(key: string, max: number, windowMs: number): Promise<boolean> {
	const r = (await db.prepare('SELECT COUNT(*) AS n FROM rate_hits WHERE key = ? AND at > ?').get(key, Date.now() - windowMs)) as { n: number };
	return r.n >= max;
}

export async function hit(key: string) {
	const now = Date.now();
	await db.prepare('INSERT INTO rate_hits (key, at) VALUES (?, ?)').run(key, now);
	// Sesekali bersihkan catatan lama (lebih dari 1 hari).
	if (Math.random() < 0.02) await db.prepare('DELETE FROM rate_hits WHERE at < ?').run(now - 86_400_000);
}

export async function clear(key: string) {
	await db.prepare('DELETE FROM rate_hits WHERE key = ?').run(key);
}
