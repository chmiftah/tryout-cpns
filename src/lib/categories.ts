/** Nama kategori SKD dalam bahasa sehari-hari. */
export const CATEGORY_INFO = {
	TWK: { short: 'TWK', name: 'Wawasan Kebangsaan', desc: 'Pancasila, UUD 1945, sejarah & bela negara' },
	TIU: { short: 'TIU', name: 'Kemampuan Umum', desc: 'Bahasa, hitungan, dan logika' },
	TKP: { short: 'TKP', name: 'Sikap Kerja', desc: 'Pelayanan, kerja sama, dan sikap sebagai ASN' }
} as const;

export type CategoryKey = keyof typeof CATEGORY_INFO;

/** Kategori paket latihan (dipilih admin di form paket). */
export const PACKAGE_CATEGORY = {
	tryout: { name: 'Tryout', desc: 'Simulasi ujian dengan format dan waktu seperti SKD.' },
	latihan: { name: 'Latihan singkat', desc: 'Latihan cepat dengan soal lebih sedikit, cocok saat waktumu terbatas.' }
} as const;

export type PackageCategory = keyof typeof PACKAGE_CATEGORY;
