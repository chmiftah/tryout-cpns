import { db } from '#lib/server/db.ts';
import { closeExpired, visibleSql } from '#lib/server/exam.ts';
import { nextEvent } from '#lib/server/events.ts';
import { reviewSummary } from '#lib/server/review.ts';
import { flashSummary } from '#lib/server/flashcards.ts';
import { hasPremium } from '#lib/server/premium.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const uid = locals.user!.id;
	await closeExpired(uid);

	const stats = await db
		.prepare(
			`SELECT COUNT(*) AS count, MAX(total) AS best, ROUND(AVG(total)) AS avg, SUM(passed) AS passed
			 FROM attempts WHERE user_id = ? AND kind = 'tryout' AND finished_at IS NOT NULL AND ${visibleSql()}`
		)
		.get(uid) as { count: number; best: number | null; avg: number | null; passed: number | null };

	const recent = await db
		.prepare(
			`SELECT id, title, kind, total, passed, finished_at, score_twk, score_tiu, score_tkp
			 FROM attempts WHERE user_id = ? AND finished_at IS NOT NULL AND ${visibleSql()} ORDER BY finished_at DESC LIMIT 5`
		)
		.all(uid);

	const ongoing = await db
		.prepare(
			`SELECT id, title, deadline, opened FROM attempts WHERE user_id = ? AND finished_at IS NULL ORDER BY id DESC`
		)
		.all(uid);

	const chart = (
		await db
			.prepare(
				`SELECT finished_at, total, score_twk, score_tiu, score_tkp FROM attempts
				 WHERE user_id = ? AND kind = 'tryout' AND finished_at IS NOT NULL AND ${visibleSql()} ORDER BY finished_at DESC LIMIT 10`
			)
			.all(uid) as { finished_at: number; total: number; score_twk: number; score_tiu: number; score_tkp: number }[]
	).reverse();

	const packages = await db
		.prepare("SELECT * FROM packages WHERE active = 1 AND (mode = 'acak' OR n_twk + n_tiu + n_tkp > 0) ORDER BY id")
		.all();

	// Rata-rata tiap bagian dibanding batas lulusnya (100% = tepat di batas lulus).
	const parts = await db
		.prepare(
			`SELECT ROUND(AVG(score_twk * 100.0 / pg_twk)) AS TWK, ROUND(AVG(score_tiu * 100.0 / pg_tiu)) AS TIU,
				ROUND(AVG(score_tkp * 100.0 / pg_tkp)) AS TKP
			 FROM attempts WHERE user_id = ? AND kind = 'tryout' AND finished_at IS NOT NULL AND ${visibleSql()}
			 AND pg_twk > 0 AND pg_tiu > 0 AND pg_tkp > 0`
		)
		.get(uid) as { TWK: number | null; TIU: number | null; TKP: number | null };

	// Saran materi: yang belum dikuasai (kuis < 70%), utamakan yang belum pernah dicoba.
	const nextMaterial = await db
		.prepare(
			`SELECT * FROM (
				SELECT m.slug, m.title, m.summary, m.category, m.sort,
					(SELECT MAX(a.total * 100.0 / 25) FROM attempts a WHERE a.material_id = m.id AND a.user_id = ? AND a.finished_at IS NOT NULL) AS best
				FROM materials m
			 ) x
			 WHERE COALESCE(best, 0) < 70
			 ORDER BY best IS NOT NULL, CASE category WHEN 'TWK' THEN 1 WHEN 'TIU' THEN 2 ELSE 3 END, sort
			 LIMIT 1`
		)
		.get(uid) as { slug: string; title: string; summary: string; category: 'TWK' | 'TIU' | 'TKP'; best: number | null } | undefined;

	return { stats, recent, ongoing, chart, packages, parts, nextMaterial: nextMaterial ?? null, event: await nextEvent(uid), premium: hasPremium(locals.user), wrongPending: (await reviewSummary(uid)).pending, flash: await flashSummary(uid, hasPremium(locals.user)) };
};
