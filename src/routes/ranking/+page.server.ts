import { db } from '#lib/server/db.ts';
import { visibleSql } from '#lib/server/exam.ts';
import type { PageServerLoad } from './$types';

export interface RankRow {
	user_id: number; name: string; total: number; score_twk: number; score_tiu: number; score_tkp: number;
	passed: number; finished_at: number; attempts: number;
}

export const load: PageServerLoad = async ({ url, locals }) => {
	const packages = await db.prepare('SELECT id, name FROM packages ORDER BY id').all() as { id: number; name: string }[];
	const pid = Number(url.searchParams.get('paket')) || packages[0]?.id;

	// Nilai terbaik per peserta. Urutan seri mengikuti aturan BKN: total, lalu TKP, TIU, TWK.
	const rows = await db
		.prepare(
			`WITH ranked AS (
				SELECT a.*, ROW_NUMBER() OVER (
					PARTITION BY a.user_id ORDER BY a.total DESC, a.score_tkp DESC, a.score_tiu DESC, a.score_twk DESC, a.finished_at
				) AS rn,
				COUNT(*) OVER (PARTITION BY a.user_id) AS attempts
				FROM attempts a WHERE a.package_id = ? AND a.kind = 'tryout' AND a.finished_at IS NOT NULL AND ${visibleSql('a')}
			)
			SELECT r.user_id, u.name, r.total, r.score_twk, r.score_tiu, r.score_tkp, r.passed, r.finished_at, r.attempts
			FROM ranked r JOIN users u ON u.id = r.user_id
			WHERE r.rn = 1
			ORDER BY r.total DESC, r.score_tkp DESC, r.score_tiu DESC, r.score_twk DESC, r.finished_at
			LIMIT 100`
		)
		.all(pid) as unknown as RankRow[];

	return { packages, pid, rows, me: locals.user!.id };
};
