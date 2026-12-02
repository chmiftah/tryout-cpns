import { error } from '@sveltejs/kit';
import { fmtDateTime, toCsv, tryoutResults } from '#lib/server/reports.ts';
import type { RequestHandler } from './$types';

/** Semua hasil latihan ujian (satu baris per latihan). */
export const GET: RequestHandler = async ({ locals, url }) => {
	if (locals.user?.role !== 'admin') error(403);
	const pid = Number(url.searchParams.get('paket')) || undefined;
	const rows = (await tryoutResults(pid)).map((r) => [
		r.name, r.email, r.title, fmtDateTime(r.finished_at), r.score_twk, r.score_tiu, r.score_tkp, r.total, r.passed ? 'Lulus' : 'Belum lulus'
	]);
	const csv = toCsv(['Nama', 'Email', 'Paket', 'Tanggal', 'TWK', 'TIU', 'TKP', 'Total', 'Status'], rows);
	return new Response(csv, {
		headers: {
			'content-type': 'text/csv; charset=utf-8',
			'content-disposition': `attachment; filename="hasil-latihan-${new Date().toISOString().slice(0, 10)}.csv"`
		}
	});
};
