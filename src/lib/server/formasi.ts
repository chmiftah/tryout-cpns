import { db, insertMany } from './db';
import { parseCsv } from './questions';

/** Kolom CSV formasi. Nama kolom tidak peka huruf besar/kecil; beberapa sebutan lain juga diterima. */
export const CSV_COLUMNS = [
	{ key: 'tahun', label: 'tahun', required: true, aliases: ['tahun seleksi'] },
	{ key: 'seleksi', label: 'seleksi', required: false, aliases: ['nama seleksi', 'jenis seleksi'] },
	{ key: 'instansi', label: 'instansi', required: true, aliases: ['nama instansi'] },
	{ key: 'jabatan', label: 'jabatan', required: true, aliases: ['nama jabatan', 'formasi'] },
	{ key: 'lokasi', label: 'lokasi', required: false, aliases: ['lokasi formasi', 'unit penempatan', 'penempatan'] },
	{ key: 'jenis', label: 'jenis', required: false, aliases: ['jenis formasi'] },
	{ key: 'pendidikan', label: 'pendidikan', required: false, aliases: ['kualifikasi pendidikan', 'nama pendidikan', 'jurusan'] },
	{ key: 'kebutuhan', label: 'kebutuhan', required: false, aliases: ['jumlah kebutuhan', 'alokasi', 'kuota'] },
	{ key: 'gaji_min', label: 'gaji_min', required: false, aliases: ['gaji minimal', 'gaji min'] },
	{ key: 'gaji_max', label: 'gaji_max', required: false, aliases: ['gaji maksimal', 'gaji max'] },
	{ key: 'usia_min', label: 'usia_min', required: false, aliases: ['usia minimal', 'usia min'] },
	{ key: 'usia_max', label: 'usia_max', required: false, aliases: ['usia maksimal', 'usia max', 'batas usia'] },
	{ key: 'syarat', label: 'syarat', required: false, aliases: ['persyaratan', 'syarat khusus', 'keterangan'] },
	{ key: 'tautan', label: 'tautan', required: false, aliases: ['link', 'url', 'tautan pengumuman'] },
	{ key: 'sumber', label: 'sumber', required: false, aliases: ['sumber data'] }
] as const;

type Key = (typeof CSV_COLUMNS)[number]['key'];
export type FormasiInput = Record<Key, string>;

export interface FormasiRow {
	id: number; tahun: number; seleksi: string; instansi: string; jabatan: string; lokasi: string; jenis: string;
	pendidikan: string; kebutuhan: number | null; gaji_min: number | null; gaji_max: number | null;
	usia_min: number | null; usia_max: number | null; syarat: string; tautan: string; sumber: string;
	tanggal_sumber: number | null; created_at: number;
}

const norm = (s: string) => s.trim().toLowerCase().replace(/[_\s]+/g, ' ');
/** "Rp 6.360.320" atau "6360320" → 6360320. Kosong → null. */
const num = (s: string) => {
	const d = (s ?? '').replace(/[^\d]/g, '');
	return d ? Number(d) : null;
};

/** Baca CSV formasi. Mengembalikan baris valid dan pesan kesalahan per baris. */
export function parseFormasiCsv(text: string): { rows: FormasiInput[]; errors: string[] } {
	const table = parseCsv(text.replace(/^﻿/, ''));
	if (table.length < 2) return { rows: [], errors: ['File kosong atau hanya berisi judul kolom.'] };
	const header = table[0].map(norm);
	const index = {} as Record<Key, number>;
	for (const c of CSV_COLUMNS) {
		const names = [c.key, c.label, ...c.aliases].map(norm);
		index[c.key] = header.findIndex((h) => names.includes(h));
	}
	const missing = CSV_COLUMNS.filter((c) => c.required && index[c.key] < 0).map((c) => c.key);
	if (missing.length) return { rows: [], errors: [`Kolom wajib tidak ditemukan: ${missing.join(', ')}. Gunakan template CSV.`] };

	const rows: FormasiInput[] = [];
	const errors: string[] = [];
	table.slice(1).forEach((r, i) => {
		const get = (k: Key) => (index[k] >= 0 ? (r[index[k]] ?? '').trim() : '');
		const row = Object.fromEntries(CSV_COLUMNS.map((c) => [c.key, get(c.key)])) as FormasiInput;
		const line = i + 2;
		if (!row.instansi || !row.jabatan) return errors.push(`Baris ${line}: instansi dan jabatan wajib diisi.`);
		const t = Number(row.tahun);
		if (!Number.isInteger(t) || t < 2000 || t > 2100) return errors.push(`Baris ${line}: tahun tidak valid (${row.tahun || 'kosong'}).`);
		if (row.tautan && !/^https?:\/\//i.test(row.tautan)) return errors.push(`Baris ${line}: tautan harus diawali http:// atau https://.`);
		rows.push(row);
	});
	return { rows, errors };
}

export async function importFormasi(rows: FormasiInput[], tanggalSumber: number | null) {
	const now = Date.now();
	await insertMany(
		'formasi',
		['tahun', 'seleksi', 'instansi', 'jabatan', 'lokasi', 'jenis', 'pendidikan', 'kebutuhan', 'gaji_min', 'gaji_max', 'usia_min', 'usia_max', 'syarat', 'tautan', 'sumber', 'tanggal_sumber', 'created_at'],
		rows.map((r) => [
			Number(r.tahun), r.seleksi, r.instansi, r.jabatan, r.lokasi, (r.jenis || 'UMUM').toUpperCase(), r.pendidikan,
			num(r.kebutuhan), num(r.gaji_min), num(r.gaji_max), num(r.usia_min), num(r.usia_max), r.syarat, r.tautan, r.sumber,
			tanggalSumber, now
		])
	);
}

export interface FormasiFilter { q?: string; instansi?: string; lokasi?: string; pendidikan?: string; jenis?: string; tahun?: number }

/** Cari formasi dengan beberapa saringan. Kata kunci q mencocokkan jabatan, instansi, dan pendidikan. */
export async function searchFormasi(f: FormasiFilter, page = 1, perPage = 20) {
	const where: string[] = [];
	const args: (string | number)[] = [];
	const like = (s: string) => `%${s.trim()}%`;
	if (f.q) {
		where.push('(jabatan LIKE ? OR instansi LIKE ? OR pendidikan LIKE ?)');
		args.push(like(f.q), like(f.q), like(f.q));
	}
	if (f.instansi) { where.push('instansi = ?'); args.push(f.instansi); }
	if (f.lokasi) { where.push('lokasi LIKE ?'); args.push(like(f.lokasi)); }
	if (f.pendidikan) { where.push('pendidikan LIKE ?'); args.push(like(f.pendidikan)); }
	if (f.jenis) { where.push('jenis = ?'); args.push(f.jenis); }
	if (f.tahun) { where.push('tahun = ?'); args.push(f.tahun); }
	const w = where.length ? `WHERE ${where.join(' AND ')}` : '';
	const [{ n }] = (await db.prepare(`SELECT COUNT(*) AS n FROM formasi ${w}`).all(...args)) as { n: number }[];
	const rows = (await db
		.prepare(`SELECT * FROM formasi ${w} ORDER BY tahun DESC, kebutuhan DESC NULLS LAST, jabatan, id LIMIT ${perPage} OFFSET ${(page - 1) * perPage}`)
		.all(...args)) as FormasiRow[];
	return { total: n, rows, pages: Math.max(1, Math.ceil(n / perPage)) };
}

/** Pilihan untuk saringan (instansi, jenis, tahun) dan ringkasan data. */
export async function formasiFacets() {
	const [instansi, jenis, tahun, ringkas] = await Promise.all([
		db.prepare('SELECT instansi, COUNT(*) AS n FROM formasi GROUP BY instansi ORDER BY instansi').all() as Promise<{ instansi: string; n: number }[]>,
		db.prepare('SELECT jenis, COUNT(*) AS n FROM formasi GROUP BY jenis ORDER BY n DESC').all() as Promise<{ jenis: string; n: number }[]>,
		db.prepare('SELECT DISTINCT tahun FROM formasi ORDER BY tahun DESC').all() as Promise<{ tahun: number }[]>,
		db.prepare('SELECT COUNT(*) AS formasi, COALESCE(SUM(kebutuhan), 0) AS kebutuhan, MAX(tanggal_sumber) AS tanggal FROM formasi').get() as Promise<{ formasi: number; kebutuhan: number; tanggal: number | null }>
	]);
	return { instansi, jenis, tahun: tahun.map((t) => t.tahun), ringkas };
}

export async function getFormasi(id: number): Promise<FormasiRow | null> {
	return ((await db.prepare('SELECT * FROM formasi WHERE id = ?').get(id)) as FormasiRow | undefined) ?? null;
}

/** Jumlah formasi per seleksi (untuk admin, termasuk tombol hapus per kelompok). */
export async function formasiBatches() {
	return (await db
		.prepare(
			`SELECT tahun, seleksi, COUNT(*) AS n, COALESCE(SUM(kebutuhan), 0) AS kebutuhan, MAX(created_at) AS diimpor, MAX(tanggal_sumber) AS tanggal
			 FROM formasi GROUP BY tahun, seleksi ORDER BY tahun DESC, seleksi`
		)
		.all()) as { tahun: number; seleksi: string; n: number; kebutuhan: number; diimpor: number; tanggal: number | null }[];
}
