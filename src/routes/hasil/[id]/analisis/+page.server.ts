import { redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { getAttempt, getAttemptAny, sealedUntil } from '#lib/server/exam.ts';
import { analyzeAttempt } from '#lib/server/analysis.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const viewer = locals.user!;
	// Sama seperti halaman hasil: pemilik, atau admin (hanya membaca).
	const attempt = viewer.role === 'admin' ? await getAttemptAny(Number(params.id)) : await getAttempt(Number(params.id), viewer.id);
	if (!attempt.finished_at || attempt.kind !== 'tryout') redirect(303, `/hasil/${attempt.id}`);
	// Tryout akbar: nilai baru terbuka saat pengumuman.
	if (viewer.role !== 'admin' && await sealedUntil(attempt)) redirect(303, `/akbar/${attempt.event_id}`);
	const owner =
		attempt.user_id === viewer.id
			? null
			: ((await db.prepare('SELECT id, name FROM users WHERE id = ?').get(attempt.user_id) as { id: number; name: string } | undefined) ?? null);
	return {
		attempt: { id: attempt.id, title: attempt.title, finished_at: attempt.finished_at, total: attempt.total, passed: attempt.passed },
		analysis: await analyzeAttempt(attempt),
		owner
	};
};
