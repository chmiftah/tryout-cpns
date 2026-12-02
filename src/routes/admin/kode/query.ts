import { db } from '#lib/server/db.ts';

export type CodeFilter = 'tersedia' | 'terpakai' | 'dicabut' | 'semua';
export const FILTERS: Record<CodeFilter, string> = {
	tersedia: 'c.used_by IS NULL AND c.revoked = 0',
	terpakai: 'c.used_by IS NOT NULL',
	dicabut: 'c.revoked = 1 AND c.used_by IS NULL',
	semua: '1=1'
};

export interface AdminCode {
	id: number; code: string; days: number; note: string; created_at: number;
	used_by: number | null; used_at: number | null; revoked: number; user_name: string | null; user_email: string | null;
}

/** Daftar kode untuk admin, dengan filter status dan pencarian (kode, catatan, atau email pemakai). */
export async function findCodes(filter: CodeFilter, q: string, limit = 500): Promise<AdminCode[]> {
	const where = [FILTERS[filter]];
	const args: string[] = [];
	if (q) {
		where.push('(c.code LIKE ? OR c.note LIKE ? OR u.email LIKE ? OR u.name LIKE ?)');
		const like = `%${q.replace(/[^A-Za-z0-9@.\s_-]/g, '')}%`;
		args.push(`%${q.toUpperCase().replace(/[^A-Z0-9]/g, '')}%`, like, like, like);
	}
	return await db
		.prepare(
			`SELECT c.*, u.name AS user_name, u.email AS user_email FROM premium_codes c LEFT JOIN users u ON u.id = c.used_by
			 WHERE ${where.join(' AND ')} ORDER BY c.id DESC LIMIT ${limit}`
		)
		.all(...args) as unknown as AdminCode[];
}
