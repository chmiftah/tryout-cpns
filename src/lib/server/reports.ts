import { materialByTopic } from './materials';
import { db, parseOptions, type Category } from './db';

export interface ResultRow {
	attempt_id: number;
	user_id: number;
	name: string;
	email: string;
	package_id: number | null;
	title: string;
	finished_at: number;
	score_twk: number;
	score_tiu: number;
	score_tkp: number;
	total: number;
	passed: number;
}

/** Semua hasil latihan ujian yang selesai, terbaru dulu. Opsional difilter per paket. */
export async function tryoutResults(packageId?: number): Promise<ResultRow[]> {
	return await db
		.prepare(
			`SELECT a.id AS attempt_id, u.id AS user_id, u.name, u.email, a.package_id, a.title, a.finished_at,
				a.score_twk, a.score_tiu, a.score_tkp, a.total, a.passed
			 FROM attempts a JOIN users u ON u.id = a.user_id
			 WHERE a.kind = 'tryout' AND a.finished_at IS NOT NULL AND a.opened = 1
			 ${packageId ? 'AND a.package_id = ?' : ''}
			 ORDER BY a.finished_at DESC`
		)
		.all(...(packageId ? [packageId] : [])) as unknown as ResultRow[];
}

/** Ringkasan per peserta: nilai terbaik, rata-rata, jumlah latihan. */
export async function participantSummary(packageId?: number) {
	const rows = await tryoutResults(packageId);
	const map = new Map<number, { user_id: number; name: string; email: string; count: number; best: number; sum: number; passed: number; last: number }>();
	for (const r of rows) {
		const m = map.get(r.user_id) ?? { user_id: r.user_id, name: r.name, email: r.email, count: 0, best: 0, sum: 0, passed: 0, last: 0 };
		m.count++;
		m.best = Math.max(m.best, r.total);
		m.sum += r.total;
		m.passed += r.passed;
		m.last = Math.max(m.last, r.finished_at);
		map.set(r.user_id, m);
	}
	return [...map.values()]
		.map((m) => ({ ...m, avg: Math.round(m.sum / m.count) }))
		.sort((a, b) => b.best - a.best);
}

/** Laporan lengkap satu peserta. */
export async function memberReport(userId: number) {
	const user = await db
		.prepare('SELECT id, name, email, role, active, must_change_password, premium_until, created_at FROM users WHERE id = ?')
		.get(userId) as
		| { id: number; name: string; email: string; role: string; active: number; must_change_password: number; premium_until: number | null; created_at: number }
		| undefined;
	if (!user) return null;

	const attempts = await db
		.prepare(
			`SELECT id, kind, title, finished_at, score_twk, score_tiu, score_tkp, total, passed, pg_twk, pg_tiu, pg_tkp
			 FROM attempts WHERE user_id = ? AND finished_at IS NOT NULL AND opened = 1 ORDER BY finished_at DESC`
		)
		.all(userId) as {
		id: number; kind: 'tryout' | 'quiz' | 'review'; title: string; finished_at: number;
		score_twk: number; score_tiu: number; score_tkp: number; total: number; passed: number;
		pg_twk: number; pg_tiu: number; pg_tkp: number;
	}[];

	const tryouts = attempts.filter((a) => a.kind === 'tryout');
	const avgPct = (f: (a: (typeof tryouts)[number]) => number) =>
		tryouts.length ? Math.round(tryouts.reduce((t, a) => t + f(a), 0) / tryouts.length) : null;
	const parts: Record<Category, number | null> = {
		TWK: avgPct((a) => (a.pg_twk ? (a.score_twk * 100) / a.pg_twk : 0)),
		TIU: avgPct((a) => (a.pg_tiu ? (a.score_tiu * 100) / a.pg_tiu : 0)),
		TKP: avgPct((a) => (a.pg_tkp ? (a.score_tkp * 100) / a.pg_tkp : 0))
	};

	// Topik terlemah dari seluruh jawaban peserta (latihan + kuis).
	const items = await db
		.prepare(
			`SELECT q.topic, q.category, q.options, ai.answer FROM attempt_items ai
			 JOIN attempts a ON a.id = ai.attempt_id JOIN questions q ON q.id = ai.question_id
			 WHERE a.user_id = ? AND a.finished_at IS NOT NULL AND a.opened = 1 AND q.topic != ''`
		)
		.all(userId) as { topic: string; category: Category; options: string; answer: number | null }[];
	const topicMap = new Map<string, { category: Category; n: number; earned: number }>();
	for (const it of items) {
		const t = topicMap.get(it.topic) ?? { category: it.category, n: 0, earned: 0 };
		t.n++;
		if (it.answer !== null) t.earned += parseOptions(it)[it.answer]?.score ?? 0;
		topicMap.set(it.topic, t);
	}
	const mats = await materialByTopic();
	const topics = [...topicMap.entries()]
		.map(([topic, t]) => ({
			topic,
			title: mats.get(topic)?.title ?? topic,
			category: t.category,
			n: t.n,
			pct: Math.round((t.earned / (t.n * 5)) * 100)
		}))
		.sort((a, b) => a.pct - b.pct);

	return {
		user,
		attempts,
		stats: {
			tryouts: tryouts.length,
			quizzes: attempts.length - tryouts.length,
			best: tryouts.length ? Math.max(...tryouts.map((a) => a.total)) : null,
			avg: tryouts.length ? Math.round(tryouts.reduce((t, a) => t + a.total, 0) / tryouts.length) : null,
			passed: tryouts.filter((a) => a.passed).length
		},
		parts,
		topics
	};
}

/** CSV ramah Excel Indonesia: pemisah titik koma + BOM UTF-8. */
export function toCsv(header: string[], rows: (string | number | null)[][]): string {
	const esc = (v: string | number | null) => {
		const s = v === null ? '' : String(v);
		return /[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
	};
	return '﻿' + [header, ...rows].map((r) => r.map(esc).join(';')).join('\r\n') + '\r\n';
}

export const fmtDateTime = (ms: number) =>
	new Date(ms).toLocaleString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
