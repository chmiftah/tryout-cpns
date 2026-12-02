import { error } from '@sveltejs/kit';
import { toCsv } from '#lib/server/reports.ts';
import { CSV_COLUMNS } from '#lib/server/formasi.ts';
import type { RequestHandler } from './$types';

/** Template CSV formasi dengan dua baris contoh (bukan data asli). */
export const GET: RequestHandler = async ({ locals }) => {
	if (locals.user?.role !== 'admin') error(403);
	const csv = toCsv(
		CSV_COLUMNS.map((c) => c.key),
		[
			[2026, 'CPNS 2026', 'Contoh Kementerian A', 'Penelaah Teknis Kebijakan', 'Jakarta Pusat', 'UMUM', 'S-1 Ilmu Hukum; S-1 Administrasi Publik', 5, 6360320, 7700650, 18, 35, 'IPK minimal 3,00', 'https://sscasn.bkn.go.id/daftar-formasi/', 'Pengumuman resmi instansi'],
			[2026, 'CPNS 2026', 'Contoh Pemerintah Kabupaten B', 'Ahli Pertama - Guru Matematika', 'SMP Negeri 1 Kabupaten B', 'CUMLAUDE', 'S-1 Pendidikan Matematika', 1, null, null, 18, 35, '', '', 'Pengumuman resmi instansi']
		]
	);
	return new Response(csv, {
		headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="template-formasi.csv"' }
	});
};
