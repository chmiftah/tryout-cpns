import { materialByTopic } from './materials';
import { db, parseOptions, type Category } from './db';
import { visibleSql, type AttemptRow } from './exam';

const CATS: Category[] = ['TWK', 'TIU', 'TKP'];
const CAT_NAME: Record<Category, string> = { TWK: 'Wawasan Kebangsaan', TIU: 'Kemampuan Umum', TKP: 'Sikap Kerja' };
/** Jawaban di bawah batas ini dianggap terlalu cepat (kemungkinan menebak). */
const FAST_MS = 10_000;

interface Row {
	idx: number; category: Category; topic: string; options: string;
	answer: number | null; first_answer: number | null; changes: number; flagged: number; time_ms: number;
}

export async function analyzeAttempt(a: AttemptRow) {
	const rows = await db
		.prepare(
			`SELECT ai.idx, q.category, q.topic, q.options, ai.answer, ai.first_answer, ai.changes, ai.flagged, ai.time_ms
			 FROM attempt_items ai JOIN questions q ON q.id = ai.question_id WHERE ai.attempt_id = ? ORDER BY ai.idx`
		)
		.all(a.id) as unknown as Row[];

	const items = rows.map((r) => {
		const opts = parseOptions(r);
		const best = Math.max(...opts.map((o) => o.score));
		const scoreOf = (ans: number | null) => (ans === null ? 0 : (opts[ans]?.score ?? 0));
		const earned = scoreOf(r.answer);
		return {
			idx: r.idx, category: r.category, topic: r.topic, time: r.time_ms, changes: r.changes, flagged: !!r.flagged,
			answered: r.answer !== null, correct: r.answer !== null && earned === best,
			firstCorrect: r.first_answer !== null && scoreOf(r.first_answer) === best,
			hadFirst: r.first_answer !== null, earned, best
		};
	});
	const n = items.length;

	// ---------- 1. Waktu ----------
	const limit = a.duration_ms ?? a.deadline - a.started_at;
	const used = Math.min((a.finished_at ?? a.deadline) - a.started_at, limit);
	const remaining = Math.max(0, a.deadline - (a.finished_at ?? a.deadline));
	const tracked = items.reduce((t, i) => t + i.time, 0);
	const hasTiming = tracked > 0;
	const target = n ? limit / n : 0;
	const perCat = CATS.map((c) => {
		const list = items.filter((i) => i.category === c);
		const time = list.reduce((t, i) => t + i.time, 0);
		return {
			cat: c, n: list.length, time,
			avg: list.length ? time / list.length : 0,
			timePct: tracked ? Math.round((time / tracked) * 100) : 0,
			countPct: n ? Math.round((list.length / n) * 100) : 0,
			correctPct: list.length ? Math.round((list.filter((i) => i.correct).length / list.length) * 100) : 0
		};
	}).filter((c) => c.n > 0);
	const slowest = [...items].filter((i) => i.time > 0).sort((x, y) => y.time - x.time).slice(0, 5);
	const fast = items.filter((i) => i.answered && i.time > 0 && i.time < FAST_MS);
	const timing = {
		hasTiming, limit, used, remaining, tracked, target,
		avg: n ? (hasTiming ? tracked : used) / n : 0,
		perCat, slowest,
		fast: { count: fast.length, correct: fast.filter((i) => i.correct).length },
		series: items.map((i) => ({ idx: i.idx, category: i.category, time: i.time, status: !i.answered ? 'kosong' : i.correct ? 'benar' : 'salah' }))
	};

	// ---------- 2. Penguasaan ----------
	const score: Record<Category, number> = { TWK: a.score_twk ?? 0, TIU: a.score_tiu ?? 0, TKP: a.score_tkp ?? 0 };
	const pg: Record<Category, number> = { TWK: a.pg_twk ?? 0, TIU: a.pg_tiu ?? 0, TKP: a.pg_tkp ?? 0 };
	const parts = perCat.map((c) => ({ cat: c.cat, score: score[c.cat], pg: pg[c.cat], max: c.n * 5, ok: score[c.cat] >= pg[c.cat] }));

	const topicMap = new Map<string, { category: Category; n: number; earned: number; time: number }>();
	for (const i of items) {
		if (!i.topic) continue;
		const t = topicMap.get(i.topic) ?? { category: i.category, n: 0, earned: 0, time: 0 };
		t.n++; t.earned += i.earned; t.time += i.time;
		topicMap.set(i.topic, t);
	}
	const mats = await materialByTopic();
	const topics = [...topicMap.entries()]
		.map(([topic, t]) => {
			const m = mats.get(topic);
			return { topic, title: m?.title ?? topic, slug: m?.slug ?? null, category: t.category, n: t.n, pct: Math.round((t.earned / (t.n * 5)) * 100), avgTime: t.time / t.n };
		})
		.sort((x, y) => x.pct - y.pct);

	const prev = a.package_id
		? (await db
				.prepare(
					`SELECT id, total, score_twk, score_tiu, score_tkp FROM attempts
					 WHERE user_id = ? AND package_id = ? AND kind = 'tryout' AND finished_at IS NOT NULL AND ${visibleSql()} AND finished_at < ?
					 ORDER BY finished_at DESC LIMIT 1`
				)
				.get(a.user_id, a.package_id, a.finished_at) as { id: number; total: number; score_twk: number; score_tiu: number; score_tkp: number } | undefined)
		: undefined;
	const trend = prev
		? { id: prev.id, total: (a.total ?? 0) - prev.total, TWK: score.TWK - prev.score_twk, TIU: score.TIU - prev.score_tiu, TKP: score.TKP - prev.score_tkp }
		: null;

	// ---------- 3. Perilaku ----------
	const changedItems = items.filter((i) => i.changes > 0);
	const wrongToRight = changedItems.filter((i) => i.hadFirst && !i.firstCorrect && i.correct).length;
	const rightToWrong = changedItems.filter((i) => i.hadFirst && i.firstCorrect && !i.correct).length;
	const flagged = items.filter((i) => i.flagged);
	const blanks = items.filter((i) => !i.answered);
	const lastAnswered = Math.max(-1, ...items.filter((i) => i.answered).map((i) => i.idx));
	const blankTail = blanks.filter((i) => i.idx > lastAnswered).length;
	const ranOut = remaining < 60_000 && blanks.length > 0;
	const behavior = {
		hasTracking: items.some((i) => i.hadFirst),
		changed: changedItems.length, wrongToRight, rightToWrong,
		flagged: flagged.length, flaggedCorrect: flagged.filter((i) => i.correct).length,
		blank: blanks.length, blankTail, ranOut
	};

	// ---------- 4. Perbandingan ----------
	const others = a.package_id
		? (await db
				.prepare(
					`SELECT user_id, MAX(total) AS best FROM attempts
					 WHERE package_id = ? AND kind = 'tryout' AND finished_at IS NOT NULL AND ${visibleSql()} AND user_id != ? GROUP BY user_id`
				)
				.all(a.package_id, a.user_id) as { user_id: number; best: number }[])
		: [];
	const othersTime = a.package_id
		? (await db
				.prepare(
					`SELECT AVG(ai.time_ms) AS t FROM attempt_items ai JOIN attempts x ON x.id = ai.attempt_id
					 WHERE x.package_id = ? AND x.user_id != ? AND x.finished_at IS NOT NULL AND ${visibleSql('x')} AND ai.time_ms > 0`
				)
				.get(a.package_id, a.user_id) as { t: number | null })
		: { t: null };
	const comparison = {
		others: others.length,
		percentile: others.length ? Math.round((others.filter((o) => o.best < (a.total ?? 0)).length / others.length) * 100) : null,
		avgOthers: others.length ? Math.round(others.reduce((t, o) => t + o.best, 0) / others.length) : null,
		avgTimeOthers: othersTime.t
	};

	// ---------- 5. Saran ----------
	const tips: string[] = [];
	const sec = (ms: number) => `${Math.round(ms / 1000)} detik`;
	if (ranOut) {
		tips.push(`Waktumu habis dengan ${blanks.length} soal belum dijawab. Atur waktu per bagian dan jangan terlalu lama di satu soal; tandai ragu lalu lanjutkan.`);
	} else if (blanks.length) {
		tips.push(`Ada ${blanks.length} soal yang kosong padahal waktu masih tersisa. Tidak ada pengurangan nilai, jadi isi semua soal.`);
	}
	for (const p of parts) {
		if (!p.ok) tips.push(`${CAT_NAME[p.cat]} masih kurang ${p.pg - p.score} poin dari batas lulus (${p.pg}).`);
	}
	if (hasTiming) {
		const heavy = perCat.filter((c) => c.timePct - c.countPct >= 15).sort((x, y) => y.timePct - x.timePct)[0];
		if (heavy) tips.push(`Kamu menghabiskan ${heavy.timePct}% waktu di ${CAT_NAME[heavy.cat]}, padahal soalnya hanya ${heavy.countPct}% dari total.`);
		const slowWeak = topics.find((t) => t.pct < 50 && t.avgTime > target * 1.5);
		if (slowWeak) tips.push(`Soal ${slowWeak.title} lama dikerjakan (rata-rata ${sec(slowWeak.avgTime)}) dan sering salah. Pelajari lagi materinya.`);
		if (fast.length >= 3 && fast.filter((i) => i.correct).length / fast.length < 0.5) {
			tips.push(`${fast.length} soal dijawab kurang dari 10 detik dan hanya ${fast.filter((i) => i.correct).length} yang benar. Baca soal lebih teliti.`);
		}
	}
	if (rightToWrong > wrongToRight && rightToWrong >= 2) {
		tips.push(`Kamu ${rightToWrong} kali mengganti jawaban yang sudah benar menjadi salah. Jika ragu, jawaban pertama sering lebih tepat.`);
	}
	if (flagged.length >= 3) {
		tips.push(`Dari ${flagged.length} soal yang ditandai ragu, ${flagged.filter((i) => i.correct).length} benar.`);
	}
	const weakest = topics[0];
	if (weakest && weakest.pct < 60 && !tips.some((t) => t.includes(weakest.title))) {
		tips.push(`Topik terlemahmu: ${weakest.title} (${weakest.pct}%). Mulai belajar dari sini.`);
	}
	if (!tips.length) tips.push('Hasilmu sudah baik di semua bagian. Pertahankan dengan latihan rutin.');

	return { timing, mastery: { parts, topics, trend }, behavior, comparison, tips: tips.slice(0, 6) };
}

export type Analysis = ReturnType<typeof analyzeAttempt>;
