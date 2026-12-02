import { error } from '@sveltejs/kit';
import { formatCode } from '#lib/server/premium.ts';
import { fmtDateTime, toCsv } from '#lib/server/reports.ts';
import { FILTERS, findCodes, type CodeFilter } from '../query';
import type { RequestHandler } from './$types';

/** Unduh daftar kode (mengikuti filter dan pencarian di halaman). */
export const GET: RequestHandler = async ({ locals, url }) => {
	if (locals.user?.role !== 'admin') error(403);
	const f = (url.searchParams.get('f') ?? 'tersedia') as CodeFilter;
	const filter: CodeFilter = f in FILTERS ? f : 'tersedia';
	const rows = (await findCodes(filter, (url.searchParams.get('q') ?? '').trim().slice(0, 60), 100_000)).map((r) => [
		formatCode(r.code),
		r.days === 0 ? 'Selamanya' : `${r.days} hari`,
		r.note,
		fmtDateTime(r.created_at),
		r.used_by ? 'Terpakai' : r.revoked ? 'Dicabut' : 'Tersedia',
		r.user_name, r.user_email,
		r.used_at ? fmtDateTime(r.used_at) : null
	]);
	const csv = toCsv(['Kode', 'Masa berlaku', 'Catatan', 'Dibuat', 'Status', 'Dipakai oleh', 'Email', 'Waktu dipakai'], rows);
	return new Response(csv, {
		headers: {
			'content-type': 'text/csv; charset=utf-8',
			'content-disposition': `attachment; filename="kode-premium-${filter}-${new Date().toISOString().slice(0, 10)}.csv"`
		}
	});
};
