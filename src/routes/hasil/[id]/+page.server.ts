import { error, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { displayItem, sealedUntil, finishAttempt, getAttempt, getAttemptAny, getItems, maxScore, visibleSql } from '#lib/server/exam.ts';
import { reviewOutcome } from '#lib/server/review.ts';
import { materialByTopic } from '#lib/server/materials.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const viewer = locals.user!;
	const isAdmin = viewer.role === 'admin';
	let attempt = isAdmin ? await getAttemptAny(Number(params.id)) : await getAttempt(Number(params.id), viewer.id);
	const isOwner = attempt.user_id === viewer.id;
	if (!attempt.finished_at) {
		if (!isOwner) error(404, 'Ujian ini belum selesai dikerjakan peserta.');
		if (attempt.deadline > Date.now()) redirect(303, `/tryout/${attempt.id}`);
		await finishAttempt(attempt.id);
		attempt = await getAttempt(attempt.id, viewer.id);
	}
	// Tryout akbar: nilai dan pembahasan baru terbuka saat pengumuman.
	if (!isAdmin && await sealedUntil(attempt)) redirect(303, `/akbar/${attempt.event_id}?selesai=1`);

	// Saat admin melihat hasil milik peserta lain.
	const owner = isOwner
		? null
		: (await db.prepare('SELECT id, name FROM users WHERE id = ?').get(attempt.user_id) as { id: number; name: string } | undefined) ?? null;

	const raw = await getItems(attempt.id);
	const items = raw.map((it) => {
		// Tampilkan opsi sesuai urutan yang dilihat peserta saat ujian.
		const { options, answer } = displayItem(it);
		const best = Math.max(...options.map((o) => o.score));
		const earned = answer === null ? 0 : (options[answer]?.score ?? 0);
		return {
			idx: it.idx,
			category: it.category,
			topic: it.topic,
			body: it.body,
			options,
			answer,
			explanation: it.explanation,
			earned,
			best,
			status: answer === null ? 'kosong' : earned === best ? 'benar' : 'salah'
		} as const;
	});

	let rank: { position: number; of: number } | null = null;
	if (attempt.kind === 'tryout' && attempt.package_id) {
		// Peringkat berdasarkan nilai terbaik tiap peserta pada paket ini.
		const best = await db
			.prepare(
				`SELECT user_id, MAX(total) AS total FROM attempts
				 WHERE package_id = ? AND kind = 'tryout' AND finished_at IS NOT NULL AND ${visibleSql()} GROUP BY user_id`
			)
			.all(attempt.package_id) as { user_id: number; total: number }[];
		const position = best.filter((b) => b.total > attempt.total!).length + 1;
		rank = { position, of: best.length };
	}

	// ---------- Saran belajar: topik dengan persentase nilai terendah ----------
	const byTopic = new Map<string, { category: string; n: number; earned: number }>();
	for (const it of items) {
		if (!it.topic) continue;
		const t = byTopic.get(it.topic) ?? { category: it.category, n: 0, earned: 0 };
		t.n++;
		t.earned += it.earned;
		byTopic.set(it.topic, t);
	}
	const mats = await materialByTopic();
	const advice = [...byTopic.entries()]
		.map(([topic, t]) => ({ topic, category: t.category, n: t.n, pct: Math.round((t.earned / (t.n * 5)) * 100) }))
		.filter((t) => t.pct < 70)
		.sort((a, b) => a.pct - b.pct)
		.slice(0, 3)
		.map((t) => ({ ...t, material: mats.get(t.topic) ?? null }));

	// ---------- Perbandingan dengan percobaan sebelumnya di paket yang sama ----------
	let previous: number | null = null;
	if (attempt.kind === 'tryout' && attempt.package_id) {
		const prev = await db
			.prepare(
				`SELECT total FROM attempts WHERE user_id = ? AND package_id = ? AND kind = 'tryout'
				 AND finished_at IS NOT NULL AND ${visibleSql()} AND finished_at < ? ORDER BY finished_at DESC LIMIT 1`
			)
			.get(attempt.user_id, attempt.package_id, attempt.finished_at) as { total: number } | undefined;
		previous = prev?.total ?? null;
	}

	// Latihan soal salah: berapa soal yang kini dikuasai.
	const review = attempt.kind === 'review' ? await reviewOutcome(attempt.user_id, raw.map((r) => r.id)) : null;
	const wrongCount = items.filter((i) => i.status === 'salah').length;

	return { attempt, items, max: maxScore(raw), rank, advice, previous, owner, review, wrongCount };
};
