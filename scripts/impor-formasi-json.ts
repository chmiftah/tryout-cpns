// Impor data formasi dari file JSON yang Anda simpan sendiri dari browser (portal SSCASN).
// Skrip ini hanya membaca file lokal; tidak mengakses situs BKN.
//
// Pakai:
//   npm run formasi:impor -- data/formasi-nasional.json --seleksi "CASN Nasional 2026" --pendidikan "teknik informatika" --jenjang S-1 --uji
//   (hapus --uji untuk benar-benar menyimpan)
//
// Opsi:
//   --seleksi "..."      wajib; nama seleksi yang tampil di aplikasi
//   --tahun 2026         bawaan: angka tahun di nama seleksi, atau tahun ini
//   --pendidikan "a,b"   hanya ambil formasi yang nama pendidikannya memuat salah satu kata ini
//   --jenjang S-1        hanya jenjang ini (S-1/S1, D-3/D3, D-4, S-2, SMA, ...)
//   --tanggal 2026-12-03 tanggal data diunduh (bawaan: hari ini)
//   --tambah             tambahkan tanpa menghapus data lama seleksi ini (bawaan: data lama seleksi ini diganti)
//   --uji                hanya tampilkan ringkasan, tidak menyimpan apa pun
import postgres from 'postgres';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { schemaName } from '../src/lib/server/schema.ts';

// ---------- Argumen ----------
const argv = process.argv.slice(2);
const flag = (name: string) => argv.includes(`--${name}`);
const opt = (name: string) => {
	const i = argv.indexOf(`--${name}`);
	return i >= 0 ? argv[i + 1] : undefined;
};
const file = argv.find((a, i) => !a.startsWith('--') && !argv[i - 1]?.startsWith('--'));
const seleksi = opt('seleksi')?.trim();
if (!file || !seleksi) {
	console.error('Pakai: npm run formasi:impor -- <file.json|file.json.gz> --seleksi "CASN Nasional 2026" [--pendidikan "teknik informatika"] [--jenjang S-1] [--uji]');
	process.exit(1);
}
const tahun = Number(opt('tahun') ?? /\b(20\d\d)\b/.exec(seleksi)?.[1] ?? new Date().getFullYear());
const terms = (opt('pendidikan') ?? '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
const jenjang = opt('jenjang')?.trim();
const tanggal = opt('tanggal') ? Date.parse(`${opt('tanggal')}T00:00:00+07:00`) : Date.now();
const dryRun = flag('uji');
const append = flag('tambah');
if (!Number.isInteger(tahun) || tahun < 2000 || tahun > 2100) throw new Error('Tahun tidak valid. Isi dengan --tahun 2026.');
if (!Number.isFinite(tanggal)) throw new Error('Format --tanggal harus YYYY-MM-DD.');

// ---------- Baca file ----------
const raw = readFileSync(file);
const text = (file.endsWith('.gz') ? gunzipSync(raw) : raw).toString('utf8').replace(/^﻿/, '');
const json = JSON.parse(text);
const list: Record<string, unknown>[] = Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];
if (!list.length) throw new Error('Tidak ada data formasi di file. Pastikan file berisi daftar formasi (array, atau objek dengan "data").');

// ---------- Pemetaan kolom (nama kolom API bisa berubah, jadi beberapa sebutan diterima) ----------
const str = (v: unknown): string => {
	if (v == null) return '';
	if (typeof v === 'object') return str((v as Record<string, unknown>).nama ?? (v as Record<string, unknown>).name ?? '');
	return String(v).trim();
};
const pick = (o: Record<string, unknown>, ...keys: string[]) => {
	for (const k of keys) if (o[k] != null && o[k] !== '') return o[k];
	return undefined;
};
const num = (v: unknown) => {
	const n = Number(String(v ?? '').replace(/[^\d.]/g, ''));
	return v == null || v === '' || !Number.isFinite(n) ? null : Math.round(n);
};
const yes = (v: unknown) => v === true || v === 1 || v === '1' || String(v).toLowerCase() === 'true';
const stripHtml = (s: string) =>
	s.replace(/<br\b[^>]*>/gi, ' ').replace(/<\/(p|li|div)>/gi, ' ').replace(/<[^>]+>/g, '')
		.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
		.replace(/\s+/g, ' ').trim();

function syarat(o: Record<string, unknown>) {
	const out: string[] = [];
	const p = o.persyaratan;
	if (Array.isArray(p)) for (const x of p) { const t = stripHtml(str(x)); if (t) out.push(t); }
	else if (p) out.push(stripHtml(str(p)));
	if (yes(o.is_disabilitas)) out.push('Formasi untuk penyandang disabilitas.');
	if (yes(o.is_butuh_str)) out.push('Wajib memiliki STR (Surat Tanda Registrasi).');
	return out.join('\n');
}

// Pola jenjang: "S-1", "S1", "S 1", dst. di awal nama pendidikan.
// Angka jenjang juga dicocokkan dengan angka Romawi (D-3 = D-III, D-4 = D-IV).
const ROMAWI: Record<string, string> = { '1': 'I', '2': 'II', '3': 'III', '4': 'IV' };
const jenjangPattern = (() => {
	const m = /^([A-Za-z]+?)[-\s]?(\d|I{1,3}|IV)?$/i.exec(jenjang ?? '');
	if (!m) return (jenjang ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const n = m[2] ? (/\d/.test(m[2]) ? m[2] : Object.keys(ROMAWI).find((k) => ROMAWI[k] === m[2].toUpperCase())!) : '';
	return n ? `${m[1]}[-\\s]?(?:${n}|${ROMAWI[n]})` : m[1];
})();
const jenjangRe = jenjang ? new RegExp(`^\\s*${jenjangPattern}\\b`, 'i') : null;

type Row = { instansi: string; jabatan: string; lokasi: string; jenis: string; pendidikan: Set<string>; kebutuhan: number | null; usia_min: number | null; usia_max: number | null; gaji_min: number | null; gaji_max: number | null; syarat: string };
const merged = new Map<string, Row>();
let matched = 0;
for (const o of list) {
	const pendidikan = str(pick(o, 'nama_pendidikan', 'pendidikan_nama', 'pendidikan'));
	const p = pendidikan.toLowerCase();
	if (terms.length && !terms.some((t) => p.includes(t))) continue;
	if (jenjangRe && !jenjangRe.test(pendidikan)) continue;
	matched++;
	const r: Row = {
		instansi: str(pick(o, 'instansi', 'ins_nm', 'instansi_nama', 'nama_instansi')),
		jabatan: str(pick(o, 'nama_jabatan', 'jabatan_nama', 'jabatan')),
		lokasi: str(pick(o, 'lokasi_formasi', 'lokasi_nama', 'lokasi')),
		jenis: str(pick(o, 'jenis_formasi', 'formasi_nama', 'jenis')).toUpperCase() || 'UMUM',
		pendidikan: new Set(pendidikan ? [pendidikan] : []),
		kebutuhan: num(pick(o, 'jumlah', 'jumlah_formasi', 'kebutuhan')),
		usia_min: num(o.usia_min), usia_max: num(o.usia_max),
		gaji_min: num(pick(o, 'penghasilan_min', 'gaji_min')), gaji_max: num(pick(o, 'penghasilan_max', 'gaji_max')),
		syarat: syarat(o)
	};
	if (!r.instansi || !r.jabatan) continue;
	// Satu formasi bisa muncul beberapa kali (satu baris per jurusan yang diterima): gabungkan,
	// dan jangan jumlahkan kebutuhannya dua kali.
	const key = [str(o.jabatan_kode) || r.jabatan, r.instansi, r.lokasi, r.jenis].join('|');
	const prev = merged.get(key);
	if (prev) {
		r.pendidikan.forEach((x) => prev.pendidikan.add(x));
		prev.kebutuhan = Math.max(prev.kebutuhan ?? 0, r.kebutuhan ?? 0) || null;
	} else merged.set(key, r);
}
const rows = [...merged.values()];

// ---------- Ringkasan ----------
const total = rows.reduce((s, r) => s + (r.kebutuhan ?? 0), 0);
console.log(`File: ${list.length.toLocaleString('id-ID')} baris formasi.`);
console.log(`Cocok dengan saringan: ${matched.toLocaleString('id-ID')} baris → ${rows.length.toLocaleString('id-ID')} formasi setelah digabung, total kebutuhan ${total.toLocaleString('id-ID')}.`);
if (terms.length || jenjang) console.log(`Saringan: ${[jenjang && `jenjang ${jenjang}`, terms.length && `pendidikan memuat "${terms.join('" atau "')}"`].filter(Boolean).join(', ')}.`);
const top = Object.entries(rows.reduce<Record<string, number>>((a, r) => ((a[r.jabatan] = (a[r.jabatan] ?? 0) + (r.kebutuhan ?? 0)), a), {}))
	.sort((a, b) => b[1] - a[1]).slice(0, 8);
if (top.length) {
	console.log('Jabatan dengan kebutuhan terbanyak:');
	for (const [j, n] of top) console.log(`  ${n.toLocaleString('id-ID').padStart(6)}  ${j}`);
}
if (!rows.length) { console.log('Tidak ada formasi yang cocok. Periksa ejaan --pendidikan atau --jenjang.'); process.exit(0); }
if (dryRun) { console.log('\nMode uji: tidak ada yang disimpan. Jalankan ulang tanpa --uji untuk menyimpan.'); process.exit(0); }

// ---------- Simpan ----------
const url = process.env.DATABASE_URL;
if (!url) { console.error('DATABASE_URL belum diisi di file .env.'); process.exit(1); }
const dbSchema = schemaName(process.env.DB_SCHEMA);
const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
const sql = postgres(url, { max: 1, prepare: false, onnotice: () => {}, ssl: /sslmode=/.test(url) ? undefined : local ? false : 'prefer', connection: { search_path: dbSchema } });
try {
	const [{ search_path }] = await sql`SHOW search_path`;
	if (String(search_path).replace(/"/g, '') !== dbSchema) throw new Error(`search_path bukan "${dbSchema}". Dibatalkan.`);
	const now = Date.now();
	// Tanggal unduh disimpan di tanggal_sumber; tautan SSCASN sudah selalu tampil di halaman formasi.
	const sumber = 'Portal SSCASN BKN';
	const values = rows.map((r) => ({
		tahun, seleksi, instansi: r.instansi, jabatan: r.jabatan, lokasi: r.lokasi, jenis: r.jenis,
		pendidikan: [...r.pendidikan].join('; '), kebutuhan: r.kebutuhan, gaji_min: r.gaji_min, gaji_max: r.gaji_max,
		usia_min: r.usia_min, usia_max: r.usia_max, syarat: r.syarat, tautan: '', sumber, tanggal_sumber: tanggal, created_at: now
	}));
	let removed = 0;
	await sql.begin(async (tx) => {
		if (!append) removed = (await tx`DELETE FROM formasi WHERE tahun = ${tahun} AND seleksi = ${seleksi}`).count;
		for (let i = 0; i < values.length; i += 500) await tx`INSERT INTO formasi ${tx(values.slice(i, i + 500))}`;
	});
	console.log(`\nTersimpan ${values.length.toLocaleString('id-ID')} formasi untuk "${seleksi}" (${tahun})${removed ? `, menggantikan ${removed.toLocaleString('id-ID')} data lama` : ''}.`);
} finally {
	await sql.end({ timeout: 5 });
}
