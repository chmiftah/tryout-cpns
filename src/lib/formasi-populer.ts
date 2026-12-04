/**
 * Jabatan yang sering dicari peserta CPNS. Isinya bersifat umum; persyaratan pasti
 * selalu mengikuti pengumuman resmi tiap instansi.
 */
export interface JabatanPopuler {
	id: string;
	nama: string;
	kunci: string; // kata kunci pencarian di data formasi
	ringkas: string;
	pendidikan: string;
	instansi: string;
	ilustrasi: string; // id tokoh di ilustrasi landing page
}

export const JABATAN_POPULER: JabatanPopuler[] = [
	{
		id: 'guru', nama: 'Guru', kunci: 'guru', ilustrasi: 'guru',
		ringkas: 'Mengajar di sekolah negeri sesuai mata pelajaran atau jenjang.',
		pendidikan: 'Umumnya S-1/D-IV sesuai mata pelajaran atau pendidikan guru.',
		instansi: 'Pemerintah daerah, Kementerian Agama, sekolah di bawah kementerian.'
	},
	{
		id: 'nakes', nama: 'Tenaga Kesehatan', kunci: 'dokter', ilustrasi: 'nakes',
		ringkas: 'Dokter, perawat, bidan, apoteker, dan tenaga kesehatan lain di fasilitas pemerintah.',
		pendidikan: 'Pendidikan profesi kesehatan sesuai jabatan; sebagian mensyaratkan surat tanda registrasi.',
		instansi: 'Pemerintah daerah, rumah sakit dan balai di bawah kementerian.'
	},
	{
		id: 'penelaah', nama: 'Penelaah Teknis Kebijakan', kunci: 'penelaah', ilustrasi: 'analis',
		ringkas: 'Menelaah data dan bahan kebijakan untuk mendukung tugas unit kerja.',
		pendidikan: 'Beragam jurusan S-1/D-IV, tergantung kebutuhan unit.',
		instansi: 'Hampir semua kementerian, lembaga, dan pemerintah daerah.'
	},
	{
		id: 'komputer', nama: 'Pranata Komputer', kunci: 'pranata komputer', ilustrasi: 'pajak',
		ringkas: 'Mengelola sistem informasi, jaringan, dan aplikasi instansi.',
		pendidikan: 'Umumnya D-III atau S-1 bidang informatika, ilmu komputer, atau sistem informasi.',
		instansi: 'Kementerian, lembaga, dan pemerintah daerah.'
	},
	{
		id: 'hukum', nama: 'Analis Hukum', kunci: 'hukum', ilustrasi: 'diplomat',
		ringkas: 'Menyusun dan mengkaji peraturan serta memberi pertimbangan hukum.',
		pendidikan: 'Umumnya S-1 Ilmu Hukum.',
		instansi: 'Kementerian, lembaga, kejaksaan, dan pemerintah daerah.'
	},
	{
		id: 'keuangan', nama: 'Auditor & Analis Keuangan', kunci: 'auditor', ilustrasi: 'pajak',
		ringkas: 'Memeriksa dan menganalisis pengelolaan keuangan negara.',
		pendidikan: 'Umumnya S-1/D-IV akuntansi, ekonomi, atau manajemen keuangan.',
		instansi: 'Lembaga pemeriksa dan pengawas keuangan, Kementerian Keuangan, inspektorat.'
	},
	{
		id: 'statistisi', nama: 'Statistisi', kunci: 'statistisi', ilustrasi: 'analis',
		ringkas: 'Mengumpulkan, mengolah, dan menyajikan data statistik.',
		pendidikan: 'Umumnya S-1/D-IV statistika, matematika, atau bidang terkait.',
		instansi: 'Badan Pusat Statistik dan unit statistik di instansi lain.'
	},
	{
		id: 'penyuluh', nama: 'Penyuluh Pertanian', kunci: 'penyuluh', ilustrasi: 'penyuluh',
		ringkas: 'Mendampingi petani agar produksi dan kesejahteraannya meningkat.',
		pendidikan: 'Umumnya D-III/S-1 pertanian, peternakan, atau bidang terkait.',
		instansi: 'Kementerian Pertanian dan pemerintah daerah.'
	}
];

export const SSCASN_FORMASI_URL = 'https://sscasn.bkn.go.id/daftar-formasi/';

// ---------- Tampilan data formasi ----------
const KECIL = new Set(['dan', 'di', 'ke', 'dari', 'untuk', 'pada', 'yang', 'atau', 'dengan', 'serta', 'bagi', 'of', 'and']);
const SINGKATAN = new Set([
	'BKN', 'BPS', 'BPK', 'BPKP', 'KPK', 'KPU', 'DPR', 'DPRD', 'DPD', 'MPR', 'MA', 'MK', 'KY', 'TNI', 'POLRI', 'ASN', 'PNS', 'PPPK', 'CPNS', 'CASN',
	'RI', 'RS', 'RSUD', 'RSUP', 'UPT', 'UPTD', 'BLUD', 'SD', 'SMP', 'SMA', 'SMK', 'MI', 'MTS', 'MA', 'MAN', 'IT', 'TI', 'IAIN', 'UIN', 'STR', 'BMKG', 'BNN', 'BNPB', 'BPOM', 'LIPI', 'BRIN', 'IPK', 'K3', 'PAUD'
]);
const ROMAWI_RE = /^(I{1,3}|IV|VI{0,3}|IX|X)$/; // angka Romawi I–X (mis. Analis II)

/** Ubah teks HURUF BESAR SEMUA (seperti data BKN) menjadi huruf kapital di awal kata. Teks campuran dibiarkan. */
export function rapikan(s: string): string {
	if (!s || s !== s.toUpperCase() || !/[A-Z]{3}/.test(s)) return s;
	let first = true;
	return s.replace(/[A-Za-z0-9]+(?:[-'][A-Za-z0-9]+)*/g, (w) => {
		const up = w.toUpperCase();
		const lower = w.toLowerCase();
		const out =
			!first && KECIL.has(lower) ? lower
			: SINGKATAN.has(up) || ROMAWI_RE.test(up) || /\d/.test(w) || /^[A-Z]{1,2}-[A-Z0-9]+$/.test(up) ? up
			: lower.charAt(0).toUpperCase() + lower.slice(1).replace(/-([a-z])/g, (_, c) => '-' + c.toUpperCase());
		first = false;
		return out;
	});
}

/** "CASN Nasional 2026" + 2026 → tidak ditulis dua kali. */
export const namaSeleksi = (seleksi: string, tahun: number) =>
	!seleksi ? `CPNS ${tahun}` : seleksi.includes(String(tahun)) ? seleksi : `${seleksi} ${tahun}`;
