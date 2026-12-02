import { randomInt } from 'node:crypto';
import { error } from '@sveltejs/kit';
import { db, tx, insertMany, parseOptions, CATEGORIES, type Category, type QuestionRow } from './db';

/** Passing grade resmi BKN untuk jumlah soal standar. */
const STANDARD = {
	TWK: { n: 30, pg: 65 },
	TIU: { n: 35, pg: 80 },
	TKP: { n: 45, pg: 166 }
} as const;

/** Toleransi keterlambatan jaringan saat menyimpan jawaban (ms). */
const GRACE_MS = 15_000;

/** Batas waktu sebuah ujian boleh berada di status persiapan sebelum dibatalkan otomatis. */
const PREP_TTL_MS = 7 * 86400_000;

export interface AttemptRow {
	id: number;
	opened: number;
	duration_ms: number | null;
	user_id: number;
	kind: 'tryout' | 'quiz' | 'review';
	package_id: number | null;
	material_id: number | null;
	title: string;
	started_at: number;
	deadline: number;
	finished_at: number | null;
	score_twk: number | null;
	score_tiu: number | null;
	score_tkp: number | null;
	total: number | null;
	pg_twk: number | null;
	pg_tiu: number | null;
	pg_tkp: number | null;
	passed: number | null;
	event_id: number | null;
}

interface PackageRow {
	id: number;
	mode: 'acak' | 'tetap';
	name: string;
	duration_min: number;
	n_twk: number;
	n_tiu: number;
	n_tkp: number;
	active: number;
}

async function pickRandom(category: Category, n: number, topic?: string): Promise<number[]> {
	if (n <= 0) return [];
	const rows = topic
		? await db
				.prepare('SELECT id FROM questions WHERE active = 1 AND exclusive = 0 AND category = ? AND topic = ? ORDER BY RANDOM() LIMIT ?')
				.all(category, topic, n)
		: await db.prepare('SELECT id FROM questions WHERE active = 1 AND exclusive = 0 AND category = ? ORDER BY RANDOM() LIMIT ?').all(category, n);
	return (rows as { id: number }[]).map((r) => r.id);
}

/** Soal paket bersoal tetap: dikelompokkan TWK → TIU → TKP, lalu sesuai urutan pilihan admin. */
export async function fixedQuestionIds(packageId: number): Promise<number[]> {
	return (
		await db
			.prepare(
				`SELECT q.id FROM package_questions pq JOIN questions q ON q.id = pq.question_id
				 WHERE pq.package_id = ? AND q.active = 1
				 ORDER BY CASE q.category WHEN 'TWK' THEN 1 WHEN 'TIU' THEN 2 ELSE 3 END, pq.pos`
			)
			.all(packageId) as { id: number }[]
	).map((r) => r.id);
}

/** Samakan jumlah soal per bagian di tabel packages dengan isi paket bersoal tetap. */
export async function syncFixedCounts(packageId: number) {
	const c = await db
		.prepare(
			`SELECT COUNT(*) FILTER (WHERE q.category = 'TWK') AS twk, COUNT(*) FILTER (WHERE q.category = 'TIU') AS tiu, COUNT(*) FILTER (WHERE q.category = 'TKP') AS tkp
			 FROM package_questions pq JOIN questions q ON q.id = pq.question_id WHERE pq.package_id = ? AND q.active = 1`
		)
		.get(packageId) as { twk: number | null; tiu: number | null; tkp: number | null };
	await db.prepare('UPDATE packages SET n_twk = ?, n_tiu = ?, n_tkp = ? WHERE id = ?').run(c.twk ?? 0, c.tiu ?? 0, c.tkp ?? 0, packageId);
}

export async function insertAttempt(
	userId: number,
	kind: 'tryout' | 'quiz' | 'review',
	title: string,
	durationMin: number,
	questionIds: number[],
	refs: { packageId?: number; materialId?: number; eventId?: number; prepUntil?: number }
): Promise<number> {
	if (questionIds.length === 0) error(400, 'Bank soal untuk paket ini masih kosong.');
	return tx(async () => {
		const now = Date.now();
		const res = await db
			.prepare(
				`INSERT INTO attempts (user_id, kind, package_id, material_id, title, started_at, deadline, opened, duration_ms, event_id)
				 VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`
			)
			// Status persiapan: waktu belum berjalan. deadline sementara diisi jauh ke depan
			// dan diganti saat peserta menekan "Mulai" (lihat beginAttempt).
			.run(userId, kind, refs.packageId ?? null, refs.materialId ?? null, title, now, refs.prepUntil ?? now + PREP_TTL_MS, durationMin * 60_000, refs.eventId ?? null);
		const id = Number(res.lastInsertRowid);
		await insertMany('attempt_items', ['attempt_id', 'idx', 'question_id', 'perm'], questionIds.map((qid, i) => [id, i, qid, JSON.stringify(shuffledOrder(5))]));
		return id;
	});
}

/**
 * Kondisi SQL: nilai ujian boleh ditampilkan ke peserta.
 * Ujian tryout akbar disembunyikan sampai waktu pengumuman.
 */
export function visibleSql(alias = 'attempts'): string {
	return `(${alias}.event_id IS NULL OR ${alias}.event_id IN (SELECT id FROM events WHERE results_at <= ${Date.now()}))`;
}

/** Nilai ujian ini masih disegel (tryout akbar yang belum diumumkan)? Mengembalikan waktu pengumuman. */
export async function sealedUntil(a: { event_id: number | null }): Promise<number | null> {
	if (!a.event_id) return null;
	const ev = await db.prepare('SELECT results_at FROM events WHERE id = ?').get(a.event_id) as { results_at: number } | undefined;
	return ev && ev.results_at > Date.now() ? ev.results_at : null;
}

/** Ikut tryout akbar: satu kali per peserta. Mengembalikan id ujian (baru atau yang sedang berjalan). */
export async function startEventAttempt(userId: number, eventId: number): Promise<number> {
	const ev = await db.prepare('SELECT * FROM events WHERE id = ? AND active = 1').get(eventId) as
		| { id: number; title: string; package_id: number; starts_at: number; ends_at: number }
		| undefined;
	if (!ev) error(404, 'Tryout akbar tidak ditemukan');
	await closeExpired(userId);
	const mine = await db.prepare('SELECT id, finished_at FROM attempts WHERE user_id = ? AND event_id = ? ORDER BY id DESC LIMIT 1').get(userId, eventId) as
		| { id: number; finished_at: number | null }
		| undefined;
	if (mine && !mine.finished_at) return mine.id;
	if (mine) error(409, 'Kamu sudah mengerjakan tryout akbar ini.');
	const now = Date.now();
	if (now < ev.starts_at) error(409, 'Tryout akbar belum dibuka.');
	if (now >= ev.ends_at) error(409, 'Waktu pengerjaan tryout akbar sudah ditutup.');
	const pkg = await db.prepare('SELECT * FROM packages WHERE id = ?').get(ev.package_id) as PackageRow | undefined;
	if (!pkg) error(404, 'Paket soal tryout akbar tidak ditemukan');
	const ids =
		pkg.mode === 'tetap'
			? await fixedQuestionIds(pkg.id)
			: [...await pickRandom('TWK', pkg.n_twk), ...await pickRandom('TIU', pkg.n_tiu), ...await pickRandom('TKP', pkg.n_tkp)];
	await db.prepare('INSERT OR IGNORE INTO event_regs (event_id, user_id, created_at) VALUES (?, ?, ?)').run(eventId, userId, now);
	return insertAttempt(userId, 'tryout', ev.title, pkg.duration_min, ids, { packageId: pkg.id, eventId, prepUntil: ev.ends_at });
}

/** Mulai tryout baru, atau lanjutkan tryout yang belum selesai untuk paket yang sama. */
export async function startTryout(userId: number, packageId: number): Promise<number> {
	const pkg = await db.prepare('SELECT * FROM packages WHERE id = ? AND active = 1').get(packageId) as
		| PackageRow
		| undefined;
	if (!pkg) error(404, 'Paket tryout tidak ditemukan');

	await closeExpired(userId);
	const open = await db
		.prepare(
			`SELECT id, deadline FROM attempts WHERE user_id = ? AND package_id = ? AND kind = 'tryout' AND finished_at IS NULL AND event_id IS NULL
			 ORDER BY id DESC LIMIT 1`
		)
		.get(userId, packageId) as { id: number; deadline: number } | undefined;
	if (open) {
		if (open.deadline > Date.now()) return open.id;
		await finishAttempt(open.id);
	}

	// Urutan soal mengikuti format SKD: TWK → TIU → TKP.
	const ids =
		pkg.mode === 'tetap'
			? await fixedQuestionIds(pkg.id)
			: [...await pickRandom('TWK', pkg.n_twk), ...await pickRandom('TIU', pkg.n_tiu), ...await pickRandom('TKP', pkg.n_tkp)];
	return insertAttempt(userId, 'tryout', pkg.name, pkg.duration_min, ids, { packageId: pkg.id });
}

export async function startQuiz(userId: number, materialId: number): Promise<number> {
	const m = await db.prepare('SELECT id, title, category, topic FROM materials WHERE id = ?').get(materialId) as
		| { id: number; title: string; category: Category; topic: string }
		| undefined;
	if (!m) error(404, 'Materi tidak ditemukan');
	let ids = await pickRandom(m.category, 5, m.topic);
	if (ids.length < 5) {
		const extra = (await pickRandom(m.category, 20)).filter((id) => !ids.includes(id));
		ids = [...ids, ...extra].slice(0, 5);
	}
	return insertAttempt(userId, 'quiz', `Kuis Singkat: ${m.title}`, 10, ids, { materialId: m.id });
}

/** Admin boleh melihat ujian milik siapa pun (hanya untuk dibaca). */
export async function getAttemptAny(id: number): Promise<AttemptRow> {
	const a = await db.prepare('SELECT * FROM attempts WHERE id = ?').get(id) as AttemptRow | undefined;
	if (!a) error(404, 'Sesi ujian tidak ditemukan');
	return a;
}

export async function getAttempt(id: number, userId: number): Promise<AttemptRow> {
	const a = await db.prepare('SELECT * FROM attempts WHERE id = ?').get(id) as AttemptRow | undefined;
	if (!a || a.user_id !== userId) error(404, 'Sesi ujian tidak ditemukan');
	return a;
}

/** Permutasi acak 0..n-1 (Fisher–Yates). */
function shuffledOrder(n: number): number[] {
	const a = Array.from({ length: n }, (_, i) => i);
	for (let i = n - 1; i > 0; i--) {
		const j = randomInt(i + 1);
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

/** Urutan tampil opsi untuk sebuah item (identitas untuk ujian lama tanpa perm). */
export function orderOf(it: { perm: string | null; options: string }): number[] {
	const n = parseOptions(it).length;
	const p = it.perm ? (JSON.parse(it.perm) as number[]) : null;
	return p && p.length === n ? p : Array.from({ length: n }, (_, i) => i);
}

/** Opsi dalam urutan tampil + jawaban peserta dalam indeks tampil. Jawaban di DB selalu indeks opsi asli. */
export function displayItem(it: ItemRow) {
	const order = orderOf(it);
	const options = parseOptions(it);
	return {
		options: order.map((o) => options[o]),
		answer: it.answer === null ? null : order.indexOf(it.answer)
	};
}

export type ItemRow = {
	idx: number;
	perm: string | null;
	answer: number | null;
	flagged: number;
} & QuestionRow;

export async function getItems(attemptId: number): Promise<ItemRow[]> {
	return await db
		.prepare(
			`SELECT ai.idx, ai.answer, ai.flagged, ai.perm, q.id, q.category, q.topic, q.body, q.options, q.explanation
			 FROM attempt_items ai JOIN questions q ON q.id = ai.question_id
			 WHERE ai.attempt_id = ? ORDER BY ai.idx`
		)
		.all(attemptId) as unknown as ItemRow[];
}

/** Peserta menekan "Mulai": waktu ujian mulai dihitung sekarang. */
export async function beginAttempt(attempt: AttemptRow) {
	if (attempt.opened || attempt.finished_at) return;
	const now = Date.now();
	let deadline = now + (attempt.duration_ms ?? 0);
	if (attempt.event_id) {
		// Tryout akbar: semua jawaban dikumpulkan paling lambat saat jendela pengerjaan ditutup.
		const ev = await db.prepare('SELECT starts_at, ends_at FROM events WHERE id = ?').get(attempt.event_id) as { starts_at: number; ends_at: number } | undefined;
		if (ev) {
			if (now < ev.starts_at) error(409, 'Tryout akbar belum dibuka.');
			if (now >= ev.ends_at) error(409, 'Waktu pengerjaan tryout akbar sudah ditutup.');
			deadline = Math.min(deadline, ev.ends_at);
		}
	}
	await db.prepare('UPDATE attempts SET opened = 1, started_at = ?, deadline = ? WHERE id = ? AND opened = 0').run(now, deadline, attempt.id);
}

export async function saveAnswer(
	attempt: AttemptRow,
	idx: number,
	patch: { answer?: number | null; flagged?: boolean; dwell?: number }
) {
	if (!attempt.opened) error(409, 'Ujian belum dimulai');
	if (attempt.finished_at) error(409, 'Ujian sudah selesai');
	if (Date.now() > attempt.deadline + GRACE_MS) error(409, 'Waktu ujian sudah habis');
	// Semua perubahan digabung dalam satu UPDATE agar hemat perjalanan ke database.
	const sets: string[] = [];
	const args: (number | null)[] = [];
	if (patch.answer !== undefined) {
		if (patch.answer !== null && (patch.answer < 0 || patch.answer > 4)) error(400, 'Jawaban tidak valid');
		// Klien mengirim indeks tampil; simpan sebagai indeks opsi asli.
		const row = (await db
			.prepare(
				`SELECT ai.perm, ai.answer, ai.first_answer, q.options FROM attempt_items ai JOIN questions q ON q.id = ai.question_id
				 WHERE ai.attempt_id = ? AND ai.idx = ?`
			)
			.get(attempt.id, idx)) as { perm: string | null; answer: number | null; first_answer: number | null; options: string } | undefined;
		if (!row) error(404, 'Soal tidak ditemukan');
		const original = patch.answer === null ? null : orderOf(row)[patch.answer];
		if (original !== row.answer) {
			// Catat jawaban pertama, dan hitung penggantian jawaban setelahnya.
			const isFirst = row.first_answer === null && original !== null;
			const isChange = row.first_answer !== null && row.answer !== original;
			sets.push('answer = ?', 'first_answer = COALESCE(first_answer, ?)', 'first_answered_at = COALESCE(first_answered_at, ?)', 'changes = changes + ?');
			args.push(original, isFirst ? original : null, isFirst ? Date.now() : null, isChange ? 1 : 0);
		}
	}
	if (patch.dwell !== undefined) {
		// Lama melihat soal (ms), dikirim bertahap oleh klien. Dibatasi agar data aneh tidak merusak analisis.
		const ms = Math.max(0, Math.min(Math.round(patch.dwell), 15 * 60_000));
		if (ms > 0) {
			sets.push('time_ms = time_ms + ?');
			args.push(ms);
		}
	}
	if (patch.flagged !== undefined) {
		sets.push('flagged = ?');
		args.push(patch.flagged ? 1 : 0);
	}
	if (sets.length) {
		await db.prepare(`UPDATE attempt_items SET ${sets.join(', ')} WHERE attempt_id = ? AND idx = ?`).run(...args, attempt.id, idx);
	}
}

export async function finishAttempt(attemptId: number) {
	const a = await db.prepare('SELECT * FROM attempts WHERE id = ?').get(attemptId) as unknown as AttemptRow;
	if (a.finished_at) return;
	const items = await getItems(attemptId);

	const score: Record<Category, number> = { TWK: 0, TIU: 0, TKP: 0 };
	const count: Record<Category, number> = { TWK: 0, TIU: 0, TKP: 0 };
	for (const it of items) {
		count[it.category]++;
		if (it.answer !== null) score[it.category] += parseOptions(it).at(it.answer)?.score ?? 0;
	}
	const pg = Object.fromEntries(
		CATEGORIES.map((c) => [c, Math.ceil((STANDARD[c].pg * count[c]) / STANDARD[c].n)])
	) as Record<Category, number>;
	const passed = a.kind === 'tryout' && CATEGORIES.every((c) => score[c] >= pg[c]) ? 1 : 0;

	await db.prepare(
		`UPDATE attempts SET finished_at = ?, score_twk = ?, score_tiu = ?, score_tkp = ?, total = ?,
		 pg_twk = ?, pg_tiu = ?, pg_tkp = ?, passed = ? WHERE id = ?`
	).run(
		Math.min(Date.now(), a.deadline),
		score.TWK,
		score.TIU,
		score.TKP,
		score.TWK + score.TIU + score.TKP,
		pg.TWK,
		pg.TIU,
		pg.TKP,
		passed,
		attemptId
	);
}

/** Tutup otomatis sesi milik user yang waktunya sudah habis. */
export async function closeExpired(userId: number) {
	// Ujian yang tidak pernah dimulai cukup dibuang, jangan dicatat sebagai nilai 0.
	await db.prepare('DELETE FROM attempts WHERE user_id = ? AND finished_at IS NULL AND opened = 0 AND deadline < ?').run(
		userId,
		Date.now()
	);
	const rows = await db
		.prepare('SELECT id FROM attempts WHERE user_id = ? AND finished_at IS NULL AND opened = 1 AND deadline < ?')
		.all(userId, Date.now() - GRACE_MS) as { id: number }[];
	for (const r of rows) await finishAttempt(r.id);
}

export function maxScore(items: { category: Category }[]) {
	const m: Record<Category, number> = { TWK: 0, TIU: 0, TKP: 0 };
	for (const it of items) m[it.category] += 5;
	return m;
}
