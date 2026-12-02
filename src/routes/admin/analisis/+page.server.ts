import { questionStats, MIN_SAMPLE, FLAG_INFO } from '#lib/server/analytics.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const stats = await questionStats();
	const used = stats.filter((s) => s.shown > 0);
	const totalAnswers = used.reduce((t, s) => t + s.shown, 0);
	const avgCorrect = used.length ? Math.round(used.reduce((t, s) => t + (s.correctPct ?? 0), 0) / used.length) : null;
	return {
		stats: stats.map((s) => ({ ...s, body: s.body.length > 160 ? s.body.slice(0, 160) + '…' : s.body })),
		summary: {
			total: stats.length,
			used: used.length,
			enough: stats.filter((s) => s.shown >= MIN_SAMPLE).length,
			flagged: stats.filter((s) => s.flags.length).length,
			totalAnswers,
			avgCorrect
		},
		minSample: MIN_SAMPLE,
		flagInfo: FLAG_INFO
	};
};
