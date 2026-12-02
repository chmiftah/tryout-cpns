import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (v: string | undefined) => v;

/**
 * Variabel lingkungan. Isi di file .env (lokal), Environment Variables (Vercel), atau .env di VPS.
 * Semua dibaca saat aplikasi berjalan, bukan saat build.
 */
export const variables = defineEnvVars({
	DATABASE_URL: {
		description: 'Alamat koneksi Postgres, mis. postgres://user:sandi@host:5432/nama_db',
		schema: optional
	},
	DB_SCHEMA: { description: 'Nama schema Postgres untuk tabel aplikasi (bawaan: tryout)', schema: optional },
	DB_POOL_MAX: { description: 'Jumlah koneksi maksimum (bawaan: 3 di Vercel, 10 di VPS)', schema: optional },
	DB_PREPARE: { description: 'Isi 1 untuk memakai prepared statement (jangan bila lewat PgBouncer)', schema: optional },
	VERCEL: { description: 'Diisi otomatis oleh Vercel', schema: optional },
	ADMIN_EMAIL: { description: 'Email admin awal (hanya untuk database kosong)', schema: optional },
	ADMIN_PASSWORD: { description: 'Sandi admin awal (hanya untuk database kosong)', schema: optional }
});
