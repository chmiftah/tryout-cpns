import { db } from '#lib/server/db.ts';
import { participantSummary, tryoutResults } from '#lib/server/reports.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const packages = await db.prepare('SELECT id, name FROM packages ORDER BY id').all() as { id: number; name: string }[];
	const pid = Number(url.searchParams.get('paket')) || undefined;
	const results = await tryoutResults(pid);
	const people = await participantSummary(pid);
	const avg = (f: (r: (typeof results)[number]) => number) =>
		results.length ? Math.round(results.reduce((t, r) => t + f(r), 0) / results.length) : null;
	return {
		packages,
		pid: pid ?? null,
		summary: {
			participants: people.length,
			attempts: results.length,
			avgTotal: avg((r) => r.total),
			passRate: results.length ? Math.round((results.filter((r) => r.passed).length / results.length) * 100) : null,
			twk: avg((r) => r.score_twk),
			tiu: avg((r) => r.score_tiu),
			tkp: avg((r) => r.score_tkp)
		},
		people,
		recent: results.slice(0, 20)
	};
};
