import { error, fail, redirect } from '@sveltejs/kit';
import { startEventAttempt } from '#lib/server/exam.ts';
import { getEvent, leaderboard, register, unregister } from '#lib/server/events.ts';
import { hasPremium } from '#lib/server/premium.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const isAdmin = locals.user!.role === 'admin';
	const ev = await getEvent(Number(params.id), locals.user!.id, isAdmin);
	if (!ev) error(404, 'Tryout akbar tidak ditemukan');
	// Peringkat baru dibuka setelah pengumuman (admin boleh melihat lebih awal).
	const showBoard = ev.phase === 'selesai' || (isAdmin && ev.phase !== 'akan');
	const board = showBoard ? await leaderboard(ev.id) : [];
	const mine = board.find((r) => r.user_id === locals.user!.id) ?? null;
	const passRate = board.length ? Math.round((board.filter((r) => r.passed).length / board.length) * 100) : 0;
	const avg = board.length ? Math.round(board.reduce((t, r) => t + r.total, 0) / board.length) : 0;
	return {
		ev,
		premium: hasPremium(locals.user),
		isAdmin,
		showBoard,
		board: board.slice(0, 100),
		mine,
		stats: { count: board.length, passRate, avg, top: board[0]?.total ?? 0 }
	};
};

async function ev(params: { id: string }, uid: number) {
	const e = await getEvent(Number(params.id), uid);
	if (!e) error(404, 'Tryout akbar tidak ditemukan');
	return e;
}

export const actions: Actions = {
	register: async ({ params, locals }) => {
		const e = await ev(params, locals.user!.id);
		if (e.premium && !hasPremium(locals.user)) redirect(303, '/langganan');
		if (e.phase !== 'akan' && e.phase !== 'berlangsung') return fail(400, { error: 'Pendaftaran sudah ditutup.' });
		await register(e.id, locals.user!.id);
		return { done: 'Kamu terdaftar. Jangan lupa datang tepat waktu.' };
	},
	unregister: async ({ params, locals }) => {
		const e = await ev(params, locals.user!.id);
		if (e.me.attempt) return fail(400, { error: 'Kamu sudah mulai mengerjakan.' });
		await unregister(e.id, locals.user!.id);
		return { done: 'Pendaftaran dibatalkan.' };
	},
	start: async ({ params, locals }) => {
		const e = await ev(params, locals.user!.id);
		if (e.premium && !hasPremium(locals.user)) redirect(303, '/langganan');
		const id = await startEventAttempt(locals.user!.id, e.id);
		redirect(303, `/tryout/${id}`);
	}
};
