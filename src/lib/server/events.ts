import { db } from './db';

export type EventPhase = 'akan' | 'berlangsung' | 'menunggu' | 'selesai';

export interface EventRow {
	id: number; title: string; description: string; package_id: number;
	starts_at: number; ends_at: number; results_at: number; premium: number; active: number; created_at: number;
}

export interface EventCard extends EventRow {
	phase: EventPhase;
	package_name: string;
	n_twk: number; n_tiu: number; n_tkp: number; duration_min: number;
	registered: number;
	participants: number;
	/** Status milik user yang sedang melihat. */
	me: { registered: boolean; attempt: number | null; opened: boolean; finished: boolean };
}

export function phaseOf(e: { starts_at: number; ends_at: number; results_at: number }, now = Date.now()): EventPhase {
	if (now < e.starts_at) return 'akan';
	if (now < e.ends_at) return 'berlangsung';
	if (now < e.results_at) return 'menunggu';
	return 'selesai';
}

const BASE = `
	SELECT e.*, p.name AS package_name, p.n_twk, p.n_tiu, p.n_tkp, p.duration_min,
		(SELECT COUNT(*) FROM event_regs r WHERE r.event_id = e.id) AS registered,
		(SELECT COUNT(DISTINCT user_id) FROM attempts a WHERE a.event_id = e.id AND a.finished_at IS NOT NULL) AS participants,
		EXISTS (SELECT 1 FROM event_regs r WHERE r.event_id = e.id AND r.user_id = :uid) AS my_reg,
		(SELECT id FROM attempts a WHERE a.event_id = e.id AND a.user_id = :uid ORDER BY id DESC LIMIT 1) AS my_attempt,
		(SELECT opened FROM attempts a WHERE a.event_id = e.id AND a.user_id = :uid ORDER BY id DESC LIMIT 1) AS my_opened,
		(SELECT finished_at FROM attempts a WHERE a.event_id = e.id AND a.user_id = :uid ORDER BY id DESC LIMIT 1) AS my_finished
	FROM events e JOIN packages p ON p.id = e.package_id`;

type Raw = Omit<EventCard, 'phase' | 'me'> & { my_reg: number; my_attempt: number | null; my_opened: number | null; my_finished: number | null };

function toCard(r: Raw): EventCard {
	const { my_reg, my_attempt, my_opened, my_finished, ...e } = r;
	return {
		...e,
		phase: phaseOf(e),
		me: { registered: !!my_reg || !!my_attempt, attempt: my_attempt, opened: !!my_opened, finished: !!my_finished }
	};
}

/** Event aktif: yang belum selesai urut paling dekat, lalu yang sudah selesai (terbaru dulu). */
export async function listEvents(uid: number): Promise<EventCard[]> {
	const rows = (await db.prepare(`${BASE} WHERE e.active = 1 ORDER BY e.starts_at`).all({ uid }) as unknown as Raw[]).map(toCard);
	const open = rows.filter((e) => e.phase !== 'selesai');
	const done = rows.filter((e) => e.phase === 'selesai').reverse();
	return [...open, ...done];
}

export async function getEvent(id: number, uid: number, includeInactive = false): Promise<EventCard | null> {
	const r = await db.prepare(`${BASE} WHERE e.id = :id ${includeInactive ? '' : 'AND e.active = 1'}`).get({ uid, id }) as Raw | undefined;
	return r ? toCard(r) : null;
}

/** Event terdekat yang belum lewat pengumumannya (untuk banner beranda). */
export async function nextEvent(uid: number): Promise<EventCard | null> {
	return (await listEvents(uid)).find((e) => e.phase !== 'selesai') ?? null;
}

export interface LeaderRow {
	rank: number; user_id: number; name: string; attempt_id: number;
	total: number; score_twk: number; score_tiu: number; score_tkp: number; passed: number; time_ms: number;
}

/** Peringkat peserta: nilai total tertinggi, bila sama yang lebih cepat selesai di atas. */
export async function leaderboard(eventId: number): Promise<LeaderRow[]> {
	const rows = await db
		.prepare(
			`SELECT a.user_id, u.name, a.id AS attempt_id, a.total, a.score_twk, a.score_tiu, a.score_tkp, a.passed,
				(a.finished_at - a.started_at) AS time_ms
			 FROM attempts a JOIN users u ON u.id = a.user_id
			 WHERE a.event_id = ? AND a.finished_at IS NOT NULL AND a.opened = 1
			 ORDER BY a.total DESC, a.passed DESC, time_ms ASC`
		)
		.all(eventId) as unknown as Omit<LeaderRow, 'rank'>[];
	let rank = 0, prevKey = '';
	return rows.map((r, i) => {
		const key = `${r.total}|${r.passed}|${r.time_ms}`;
		if (key !== prevKey) rank = i + 1;
		prevKey = key;
		return { ...r, rank };
	});
}

export async function register(eventId: number, uid: number) {
	await db.prepare('INSERT OR IGNORE INTO event_regs (event_id, user_id, created_at) VALUES (?, ?, ?)').run(eventId, uid, Date.now());
}
export async function unregister(eventId: number, uid: number) {
	await db.prepare('DELETE FROM event_regs WHERE event_id = ? AND user_id = ?').run(eventId, uid);
}
