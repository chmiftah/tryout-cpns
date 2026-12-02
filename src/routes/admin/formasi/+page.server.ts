import { fail } from '@sveltejs/kit';
import { db, tx } from '#lib/server/db.ts';
import { formasiBatches, importFormasi, parseFormasiCsv } from '#lib/server/formasi.ts';
import type { Actions, PageServerLoad } from './$types';

const MAX_BYTES = 8 * 1024 * 1024;

export const load: PageServerLoad = async () => {
	const batches = await formasiBatches();
	return {
		batches,
		total: batches.reduce((s, b) => s + b.n, 0),
		kebutuhan: batches.reduce((s, b) => s + b.kebutuhan, 0)
	};
};

export const actions: Actions = {
	impor: async ({ request }) => {
		const f = await request.formData();
		const file = f.get('file');
		let text = String(f.get('text') ?? '');
		if (file instanceof File && file.size > 0) {
			if (file.size > MAX_BYTES) return fail(400, { error: 'File terlalu besar (maksimal 8 MB). Pecah menjadi beberapa file.', errors: [] as string[] });
			text = await file.text();
		}
		if (!text.trim()) return fail(400, { error: 'Unggah file CSV atau tempel isinya.', errors: [] as string[] });

		const { rows, errors } = parseFormasiCsv(text);
		if (errors.length) {
			return fail(400, {
				error: rows.length ? `Impor dibatalkan: ${errors.length} baris bermasalah. Perbaiki lalu unggah ulang.` : errors[0],
				errors: rows.length ? errors.slice(0, 20) : []
			});
		}
		const tgl = String(f.get('tanggal') ?? '');
		const tanggal = tgl ? Date.parse(tgl + 'T00:00:00+07:00') : null;
		const ganti = f.get('ganti') === 'on';

		let dihapus = 0;
		await tx(async () => {
			if (ganti) {
				const groups = new Map(rows.map((r) => [`${r.tahun}|${r.seleksi}`, r]));
				for (const r of groups.values()) {
					dihapus += (await db.prepare('DELETE FROM formasi WHERE tahun = ? AND seleksi = ?').run(Number(r.tahun), r.seleksi)).changes;
				}
			}
			await importFormasi(rows, Number.isFinite(tanggal) ? tanggal : null);
		});
		return { imported: rows.length, dihapus };
	},
	hapus: async ({ request }) => {
		const f = await request.formData();
		const tahun = Number(f.get('tahun'));
		const seleksi = String(f.get('seleksi') ?? '');
		const r = await db.prepare('DELETE FROM formasi WHERE tahun = ? AND seleksi = ?').run(tahun, seleksi);
		return { done: `${r.changes} formasi dihapus.` };
	}
};
