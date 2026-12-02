/**
 * Tokoh ilustrasi di landing page: contoh jabatan ASN dari berbagai instansi.
 * Semua formasi umum melewati SKD yang sama; SKB menyesuaikan instansi.
 */
export type Hair = 'short' | 'hijab' | 'bun' | 'side';
export type Gear = 'book' | 'coat' | 'tablet' | 'briefcase' | 'cap' | 'hat' | 'folder' | 'none';

export interface Role {
	id: string;
	title: string;
	agency: string;
	desc: string;
	examples: string[];
	// Tampilan
	skin: string;
	skinShade: string;
	hair: Hair;
	hairColor: string;
	top: string;
	topShade: string;
	pants: string;
	pantsShade: string;
	gear: Gear;
	accent?: string;
	batik?: boolean;
}

/** Peserta seleksi (pakaian kemeja putih, celana hitam) untuk ilustrasi bagian lain. */
export const PESERTA: Role = {
	id: 'peserta', title: 'Peserta', agency: '', desc: '', examples: [],
	skin: '#dba582', skinShade: '#c08a66',
	hair: 'side', hairColor: '#1f1a17',
	top: '#f8fafc', topShade: '#dbe1e8', pants: '#1f2937', pantsShade: '#111827',
	gear: 'none', accent: '#1e3a8a'
};
export const PESERTA_HIJAB: Role = {
	...PESERTA, id: 'peserta-h', hair: 'hijab', hairColor: '#1e3a8a', skin: '#eec09a', skinShade: '#d4a37d'
};

export const ROLES: Role[] = [
	{
		id: 'guru',
		title: 'Guru',
		agency: 'Pendidikan',
		desc: 'Mengajar di sekolah negeri dan membimbing siswa sesuai kurikulum.',
		examples: ['Guru Ahli Pertama', 'Guru Kelas SD', 'Guru Mapel SMA'],
		skin: '#e7b48f', skinShade: '#cf9873',
		hair: 'hijab', hairColor: '#4a5d8a',
		top: '#c9b27c', topShade: '#ad955f', pants: '#8f7a4c', pantsShade: '#76633b',
		gear: 'book', accent: '#1e3a8a'
	},
	{
		id: 'nakes',
		title: 'Tenaga Kesehatan',
		agency: 'Kesehatan',
		desc: 'Melayani pasien di puskesmas dan rumah sakit milik pemerintah.',
		examples: ['Dokter Ahli Pertama', 'Perawat Terampil', 'Bidan'],
		skin: '#c98f6a', skinShade: '#ad7652',
		hair: 'short', hairColor: '#1f2937',
		top: '#f4f6f8', topShade: '#d6dbe1', pants: '#2f7d7a', pantsShade: '#246462',
		gear: 'coat', accent: '#2f7d7a'
	},
	{
		id: 'imigrasi',
		title: 'Petugas Imigrasi',
		agency: 'Imigrasi',
		desc: 'Memeriksa dokumen perjalanan di bandara dan pelabuhan.',
		examples: ['Pemeriksa Keimigrasian', 'Analis Keimigrasian'],
		skin: '#d9a07a', skinShade: '#bd845e',
		hair: 'short', hairColor: '#111827',
		top: '#24356b', topShade: '#1a2752', pants: '#1f2d5c', pantsShade: '#172247',
		gear: 'cap', accent: '#d4a72c'
	},
	{
		id: 'pajak',
		title: 'Pegawai Pajak',
		agency: 'Keuangan',
		desc: 'Melayani wajib pajak dan menganalisis penerimaan negara.',
		examples: ['Penelaah Keberatan', 'Pemeriksa Pajak', 'Penyuluh Pajak'],
		skin: '#eec09a', skinShade: '#d4a37d',
		hair: 'side', hairColor: '#3b2a1e',
		top: '#bcd3ea', topShade: '#9db9d6', pants: '#273449', pantsShade: '#1d2737',
		gear: 'tablet', accent: '#1e3a8a'
	},
	{
		id: 'diplomat',
		title: 'Diplomat',
		agency: 'Luar Negeri',
		desc: 'Mewakili Indonesia dan melindungi WNI di perwakilan luar negeri.',
		examples: ['Diplomat Ahli Pertama', 'Penata Kanselerai'],
		skin: '#d6a07c', skinShade: '#ba845f',
		hair: 'bun', hairColor: '#1f1a17',
		top: '#2b2f3a', topShade: '#1e2129', pants: '#2b2f3a', pantsShade: '#1e2129',
		gear: 'briefcase', accent: '#9f1239'
	},
	{
		id: 'penyuluh',
		title: 'Penyuluh Pertanian',
		agency: 'Pertanian',
		desc: 'Mendampingi petani di lapangan agar hasil panen meningkat.',
		examples: ['Penyuluh Pertanian Ahli Pertama', 'Pengawas Benih Tanaman'],
		skin: '#b97c58', skinShade: '#9c6443',
		hair: 'short', hairColor: '#111827',
		top: '#7d8a4c', topShade: '#66713c', pants: '#5b5a4a', pantsShade: '#48473a',
		gear: 'hat', accent: '#c9b27c'
	},
	{
		id: 'analis',
		title: 'Analis Kebijakan',
		agency: 'Kementerian',
		desc: 'Menyusun kajian dan rekomendasi kebijakan untuk pimpinan.',
		examples: ['Analis Kebijakan Ahli Pertama', 'Perencana', 'Pranata Komputer'],
		skin: '#f0c4a0', skinShade: '#d6a782',
		hair: 'hijab', hairColor: '#9f1239',
		top: '#3a5a9c', topShade: '#2c4680', pants: '#2b2f3a', pantsShade: '#1e2129',
		gear: 'folder', accent: '#c9b27c', batik: true
	}
];
