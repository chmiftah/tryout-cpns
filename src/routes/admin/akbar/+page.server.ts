import { db } from '#lib/server/db.ts';
import { phaseOf, type EventRow } from '#lib/server/events.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const rows = (
		await db
			.prepare(
				`SELECT e.*, p.name AS package_name,
					(SELECT COUNT(*) FROM event_regs r WHERE r.event_id = e.id) AS registered,
					(SELECT COUNT(*) FROM attempts a WHERE a.event_id = e.id AND a.finished_at IS NOT NULL) AS finished
				 FROM events e JOIN packages p ON p.id = e.package_id ORDER BY e.starts_at DESC`
			)
			.all() as unknown as (EventRow & { package_name: string; registered: number; finished: number })[]
	).map((e) => ({ ...e, phase: phaseOf(e) }));
	return { rows };
};
