import { db } from '#lib/server/db.ts';
import { closeExpired, visibleSql } from '#lib/server/exam.ts';
import type { PageServerLoad } from './$types';

export interface HistoryRow {
	id: number; title: string; kind: 'tryout' | 'quiz' | 'review'; started_at: number; finished_at: number;
	score_twk: number; score_tiu: number; score_tkp: number; total: number; passed: number;
}

export const load: PageServerLoad = async ({ locals, url }) => {
	const uid = locals.user!.id;
	await closeExpired(uid);
	const kind = url.searchParams.get('jenis') === 'quiz' ? 'quiz' : 'tryout';
	const rows = await db
		.prepare(
			`SELECT id, title, kind, started_at, finished_at, score_twk, score_tiu, score_tkp, total, passed
			 FROM attempts WHERE user_id = ? AND (kind = ? OR (? = 'quiz' AND kind = 'review')) AND finished_at IS NOT NULL AND ${visibleSql()} ORDER BY finished_at DESC`
		)
		.all(uid, kind, kind) as unknown as HistoryRow[];

	const avg = (k: keyof HistoryRow) =>
		rows.length ? Math.round(rows.reduce((s, r) => s + (r[k] as number), 0) / rows.length) : null;
	return {
		kind,
		rows,
		summary: { twk: avg('score_twk'), tiu: avg('score_tiu'), tkp: avg('score_tkp'), total: avg('total') }
	};
};
