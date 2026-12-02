import { error } from '@sveltejs/kit';
import { fmtDateTime, participantSummary, toCsv } from '#lib/server/reports.ts';
import type { RequestHandler } from './$types';

/** Rekap per peserta (satu baris per peserta). */
export const GET: RequestHandler = async ({ locals, url }) => {
	if (locals.user?.role !== 'admin') error(403);
	const pid = Number(url.searchParams.get('paket')) || undefined;
	const rows = (await participantSummary(pid)).map((p, i) => [i + 1, p.name, p.email, p.count, p.best, p.avg, p.passed, fmtDateTime(p.last)]);
	const csv = toCsv(['Peringkat', 'Nama', 'Email', 'Jumlah latihan', 'Nilai terbaik', 'Rata-rata', 'Kali lulus', 'Terakhir berlatih'], rows);
	return new Response(csv, {
		headers: {
			'content-type': 'text/csv; charset=utf-8',
			'content-disposition': `attachment; filename="rekap-peserta-${new Date().toISOString().slice(0, 10)}.csv"`
		}
	});
};
