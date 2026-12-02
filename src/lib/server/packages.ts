import { db } from './db';
import { visibleSql } from './exam';

export interface PackageCard {
	id: number;
	name: string;
	description: string;
	duration_min: number;
	mode: 'acak' | 'tetap';
	category: 'tryout' | 'latihan';
	premium: boolean;
	/** Paket premium dan peserta belum berlangganan. */
	locked: boolean;
	counts: { TWK: number; TIU: number; TKP: number };
	total: number;
	done: number;
	best: number | null;
	ongoing: number | null;
	ongoing_opened: number | null;
	participants: number;
	avg_total: number | null;
}

/** Paket aktif yang bisa dikerjakan peserta, beserta progres milik user. */
export async function listPackages(uid: number, isPremium = false): Promise<PackageCard[]> {
	const rows = await db
		.prepare(
			`SELECT p.id, p.name, p.description, p.duration_min, p.mode, p.category, p.premium, p.n_twk, p.n_tiu, p.n_tkp,
				(SELECT COUNT(*) FROM attempts a WHERE a.package_id = p.id AND a.user_id = ? AND a.finished_at IS NOT NULL) AS done,
				(SELECT MAX(total) FROM attempts a WHERE a.package_id = p.id AND a.user_id = ? AND a.finished_at IS NOT NULL AND ${visibleSql('a')}) AS best,
				(SELECT id FROM attempts a WHERE a.package_id = p.id AND a.user_id = ? AND a.finished_at IS NULL AND a.event_id IS NULL LIMIT 1) AS ongoing,
				(SELECT opened FROM attempts a WHERE a.package_id = p.id AND a.user_id = ? AND a.finished_at IS NULL AND a.event_id IS NULL LIMIT 1) AS ongoing_opened,
				(SELECT COUNT(DISTINCT user_id) FROM attempts a WHERE a.package_id = p.id AND a.finished_at IS NOT NULL AND ${visibleSql('a')}) AS participants,
				(SELECT ROUND(AVG(total)) FROM attempts a WHERE a.package_id = p.id AND a.finished_at IS NOT NULL AND ${visibleSql('a')}) AS avg_total
			 FROM packages p WHERE p.active = 1 ORDER BY p.id`
		)
		.all(uid, uid, uid, uid) as unknown as (Omit<PackageCard, 'counts' | 'total' | 'premium' | 'locked'> & { premium: number; n_twk: number; n_tiu: number; n_tkp: number })[];

	// Paket acak dibatasi isi bank soal (tanpa soal khusus paket).
	const bank = Object.fromEntries(
		(await db.prepare('SELECT category, COUNT(*) c FROM questions WHERE active = 1 AND exclusive = 0 GROUP BY category').all() as { category: string; c: number }[]).map(
			(r) => [r.category, r.c]
		)
	) as Record<string, number>;

	return rows
		.map(({ n_twk, n_tiu, n_tkp, premium, ...p }) => {
			const fixed = p.mode === 'tetap';
			const counts = {
				TWK: fixed ? n_twk : Math.min(n_twk, bank.TWK ?? 0),
				TIU: fixed ? n_tiu : Math.min(n_tiu, bank.TIU ?? 0),
				TKP: fixed ? n_tkp : Math.min(n_tkp, bank.TKP ?? 0)
			};
			return { ...p, premium: !!premium, locked: !!premium && !isPremium, counts, total: counts.TWK + counts.TIU + counts.TKP };
		})
		.filter((p) => p.total > 0); // paket soal tetap yang belum diisi tidak ditampilkan
}
