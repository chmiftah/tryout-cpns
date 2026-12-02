import { randomInt } from 'node:crypto';
import { db, tx } from './db';
import { clear, hit, tooMany } from './ratelimit';
import { LIFETIME_UNTIL } from '#lib/format.ts';

export const DAY = 86_400_000;

/** Admin selalu punya akses penuh. */
export function hasPremium(u: { role: string; premiumUntil: number | null } | null | undefined): boolean {
	return !!u && (u.role === 'admin' || (u.premiumUntil ?? 0) > Date.now());
}

export async function premiumUntilOf(userId: number): Promise<number | null> {
	return (await db.prepare('SELECT premium_until FROM users WHERE id = ?').get(userId) as { premium_until: number | null } | undefined)?.premium_until ?? null;
}

/** Tambah masa premium. Bila masih aktif, diperpanjang dari tanggal berakhirnya. days = 0 berarti selamanya. */
export async function extendPremium(userId: number, days: number): Promise<number> {
	const now = Date.now();
	const cur = await premiumUntilOf(userId) ?? 0;
	const until = days === 0 || cur >= LIFETIME_UNTIL ? LIFETIME_UNTIL : Math.max(cur, now) + days * DAY;
	await db.prepare('UPDATE users SET premium_until = ? WHERE id = ?').run(until, userId);
	return until;
}

export async function revokePremium(userId: number) {
	await db.prepare('UPDATE users SET premium_until = NULL WHERE id = ?').run(userId);
}

// ---------- Kode Premium ----------

export interface CodeRow {
	id: number; code: string; days: number; note: string; created_at: number;
	used_by: number | null; used_at: number | null; revoked: number;
}

/** Huruf dan angka yang tidak mudah tertukar saat diketik (tanpa 0/O, 1/I/L). */
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const part = (n: number) => Array.from({ length: n }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');

/** Bentuk baku kode: huruf besar tanpa spasi/strip, mis. "CPNSAB12CD34" → ditampilkan "CPNS-AB12-CD34". */
export const normalizeCode = (raw: string) => raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
export const formatCode = (c: string) => `${c.slice(0, 4)}-${c.slice(4, 8)}-${c.slice(8)}`;

/** Buat sejumlah kode baru. Mengembalikan kode dalam bentuk tampilan. */
export async function generateCodes(count: number, days: number, note: string, adminId: number): Promise<string[]> {
	const out: string[] = [];
	const now = Date.now();
	// Sisipkan sekaligus; kode yang kebetulan sudah ada dilewati lalu dibuat ulang.
	while (out.length < count) {
		const batch = Array.from({ length: count - out.length }, () => 'CPNS' + part(4) + part(4));
		const values: (string | number)[] = [];
		const tuples = batch.map((c) => (values.push(c, days, note, now, adminId), '(?, ?, ?, ?, ?)')).join(', ');
		const rows = (await db
			.prepare(`INSERT INTO premium_codes (code, days, note, created_at, created_by) VALUES ${tuples} ON CONFLICT (code) DO NOTHING RETURNING code`)
			.all(...values)) as { code: string }[];
		out.push(...rows.map((r) => formatCode(r.code)));
	}
	return out;
}

// Batasi percobaan kode yang salah agar kode tidak bisa ditebak beruntun.
const WINDOW_MS = 15 * 60_000;
const MAX_FAILS = 8;

export type RedeemResult = { ok: true; days: number; until: number } | { ok: false; error: string };

export async function redeemCode(userId: number, raw: string): Promise<RedeemResult> {
	const now = Date.now();
	const key = `redeem:${userId}`;
	if (await tooMany(key, MAX_FAILS, WINDOW_MS)) {
		return { ok: false, error: 'Terlalu banyak kode salah. Coba lagi dalam 15 menit, atau hubungi admin.' };
	}
	const fail = async (error: string): Promise<RedeemResult> => {
		await hit(key);
		return { ok: false, error };
	};
	const code = normalizeCode(raw);
	if (code.length < 8) return fail('Kode terlalu pendek. Periksa lagi kodenya.');
	const row = await db.prepare('SELECT * FROM premium_codes WHERE code = ?').get(code) as CodeRow | undefined;
	if (!row) return fail('Kode tidak ditemukan. Periksa huruf dan angkanya.');
	if (row.revoked) return fail('Kode ini sudah tidak berlaku. Hubungi admin.');
	if (row.used_by) return fail(row.used_by === userId ? 'Kode ini sudah kamu pakai sebelumnya.' : 'Kode ini sudah dipakai akun lain.');

	return tx(async () => {
		// Tandai terpakai lebih dulu; bila dua orang memakai kode yang sama bersamaan, hanya satu yang berhasil.
		const r = await db.prepare('UPDATE premium_codes SET used_by = ?, used_at = ? WHERE id = ? AND used_by IS NULL AND revoked = 0').run(userId, now, row.id);
		if (!r.changes) return { ok: false as const, error: 'Kode ini sudah dipakai akun lain.' };
		await clear(key);
		return { ok: true as const, days: row.days, until: await extendPremium(userId, row.days) };
	});
}

/** Kode yang pernah dipakai user (untuk riwayat di halaman Premium). */
export async function userCodes(userId: number) {
	return (await db.prepare('SELECT code, days, used_at FROM premium_codes WHERE used_by = ? ORDER BY used_at DESC').all(userId) as { code: string; days: number; used_at: number }[]).map(
		(c) => ({ ...c, code: formatCode(c.code) })
	);
}
