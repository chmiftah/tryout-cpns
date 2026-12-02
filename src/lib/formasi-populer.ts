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
