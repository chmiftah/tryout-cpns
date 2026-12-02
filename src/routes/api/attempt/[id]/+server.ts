import { json, error } from '@sveltejs/kit';
import { getAttempt, saveAnswer } from '#lib/server/exam.ts';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ params, locals, request }) => {
	if (!locals.user) error(401);
	const attempt = await getAttempt(Number(params.id), locals.user.id);
	const body = (await request.json()) as { idx: number; answer?: number | null; flagged?: boolean; dwell?: number };
	if (!Number.isInteger(body.idx)) error(400, 'idx tidak valid');
	const dwell = typeof body.dwell === 'number' && Number.isFinite(body.dwell) ? body.dwell : undefined;
	await saveAnswer(attempt, body.idx, { answer: body.answer, flagged: body.flagged, dwell });
	return json({ ok: true });
};
