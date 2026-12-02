import { redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { beginAttempt, closeExpired, displayItem, finishAttempt, getAttempt, getItems } from '#lib/server/exam.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	await closeExpired(locals.user!.id);
	let attempt;
	try {
		attempt = await getAttempt(Number(params.id), locals.user!.id);
	} catch {
		// Ujian persiapan yang kedaluwarsa sudah dibuang.
		redirect(303, '/tryout');
	}
	if (attempt.finished_at || attempt.deadline < Date.now() - 15_000) {
		if (!attempt.finished_at) await finishAttempt(attempt.id);
		redirect(303, `/hasil/${attempt.id}`);
	}

	const raw = await getItems(attempt.id);
	const info = { id: attempt.id, title: attempt.title, kind: attempt.kind };

	// Halaman persiapan: waktu belum berjalan.
	if (!attempt.opened) {
		const count = { TWK: 0, TIU: 0, TKP: 0 };
		for (const it of raw) count[it.category]++;
		return {
			prep: true as const,
			attempt: info,
			count,
			total: raw.length,
			durationMin: Math.round((attempt.duration_ms ?? 0) / 60_000),
			event: attempt.event_id
				? ((await db.prepare('SELECT id, ends_at, results_at FROM events WHERE id = ?').get(attempt.event_id) as { id: number; ends_at: number; results_at: number } | undefined) ?? null)
				: null,
			remainingMs: 0,
			items: []
		};
	}

	// Kirim soal TANPA skor/kunci jawaban.
	// Opsi dikirim dalam urutan acak milik ujian ini; jawaban dalam indeks tampil.
	const items = raw.map((it) => {
		const d = displayItem(it);
		return {
			idx: it.idx,
			category: it.category,
			body: it.body,
			options: d.options.map((o) => o.text),
			answer: d.answer,
			flagged: !!it.flagged
		};
	});
	return {
		prep: false as const,
		attempt: info,
		remainingMs: attempt.deadline - Date.now(),
		items
	};
};

export const actions: Actions = {
	begin: async ({ params, locals }) => {
		await beginAttempt((await getAttempt(Number(params.id), locals.user!.id)));
		redirect(303, `/tryout/${params.id}`);
	},
	finish: async ({ params, locals }) => {
		const attempt = await getAttempt(Number(params.id), locals.user!.id);
		await finishAttempt(attempt.id);
		redirect(303, `/hasil/${attempt.id}`);
	}
};
