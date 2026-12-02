// Pindahkan semua data dari database SQLite lama (data/tryout.db) ke Postgres.
//
// Pakai (DATABASE_URL dibaca dari file .env):
//   npm run db:pindah                 -> cek dulu, tidak mengubah apa pun bila Postgres sudah berisi data
//   npm run db:pindah -- --timpa      -> kosongkan Postgres lalu isi dengan data dari SQLite
//
// SQLITE_PATH bisa diatur bila file SQLite ada di tempat lain.
import { DatabaseSync } from 'node:sqlite';
import { existsSync } from 'node:fs';
import postgres from 'postgres';
import { SCHEMA, SCHEMA_VERSION, TABLE_ORDER, IDENTITY_TABLES, schemaName } from '../src/lib/server/schema.ts';

const sqlitePath = process.env.SQLITE_PATH ?? 'data/tryout.db';
const url = process.env.DATABASE_URL;
const overwrite = process.argv.includes('--timpa');

if (!url) {
	console.error('DATABASE_URL belum diisi di file .env.');
	process.exit(1);
}
if (!existsSync(sqlitePath)) {
	console.error(`File SQLite tidak ditemukan: ${sqlitePath}`);
	process.exit(1);
}

const lite = new DatabaseSync(sqlitePath, { readOnly: true });
const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
const dbSchema = schemaName(process.env.DB_SCHEMA);
// Semua tabel dibuat dan diisi di schema aplikasi ini saja; schema lain (mis. public) tidak disentuh.
const pg = postgres(url, { max: 1, prepare: false, onnotice: () => {}, ssl: /sslmode=/.test(url) ? undefined : local ? false : 'prefer', connection: { search_path: dbSchema } });

const liteTables = new Set((lite.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all() as { name: string }[]).map((r) => r.name));

try {
	await pg.unsafe(`CREATE SCHEMA IF NOT EXISTS ${dbSchema}`);
	// Pengaman: hentikan bila koneksi tidak memakai schema aplikasi.
	const [sp] = await pg.unsafe('SHOW search_path');
	if (String(sp?.search_path).replace(/"/g, '') !== dbSchema) throw new Error(`search_path bukan "${dbSchema}" (${sp?.search_path}). Dibatalkan.`);
	await pg.unsafe(SCHEMA);
	const [{ n }] = await pg.unsafe(`SELECT COUNT(*)::int AS n FROM ${dbSchema}.users`);
	if (n > 0 && !overwrite) {
		console.log(`Postgres sudah berisi ${n} pengguna. Tidak ada yang diubah.`);
		console.log('Jalankan dengan --timpa untuk MENGOSONGKAN Postgres lalu mengisinya dari SQLite.');
		process.exit(0);
	}

	console.log(`Memindahkan data dari ${sqlitePath} …`);
	await pg.begin(async (tx) => {
		// Nama tabel ditulis lengkap dengan schema agar TRUNCATE tidak pernah menyentuh schema lain.
		await tx.unsafe(`TRUNCATE ${[...TABLE_ORDER, 'rate_hits'].map((t) => `${dbSchema}.${t}`).join(', ')} RESTART IDENTITY`);
		for (const table of TABLE_ORDER) {
			if (!liteTables.has(table)) {
				console.log(`  ${table.padEnd(18)} (tidak ada di SQLite, dilewati)`);
				continue;
			}
			const pgCols = (
				await tx.unsafe(`SELECT column_name FROM information_schema.columns WHERE table_schema = $1 AND table_name = $2`, [dbSchema, table])
			).map((r) => r.column_name as string);
			const rows = lite.prepare(`SELECT * FROM ${table}`).all() as Record<string, unknown>[];
			if (!rows.length) {
				console.log(`  ${table.padEnd(18)} 0`);
				continue;
			}
			const cols = Object.keys(rows[0]).filter((c) => pgCols.includes(c));
			for (let i = 0; i < rows.length; i += 300) {
				const part = rows.slice(i, i + 300);
				const values: unknown[] = [];
				const tuples = part.map((r) => `(${cols.map((c) => (values.push(r[c] ?? null), `$${values.length}`)).join(', ')})`);
				await tx.unsafe(`INSERT INTO ${table} (${cols.join(', ')}) VALUES ${tuples.join(', ')}`, values as never[]);
			}
			console.log(`  ${table.padEnd(18)} ${rows.length}`);
		}
		// Lanjutkan penomoran id dari nilai terbesar yang sudah ada.
		for (const t of IDENTITY_TABLES) {
			await tx.unsafe(`SELECT setval(pg_get_serial_sequence('${dbSchema}.${t}', 'id'), COALESCE((SELECT MAX(id) FROM ${dbSchema}.${t}), 0) + 1, false)`);
		}
		await tx.unsafe(
			`INSERT INTO meta (key, value) VALUES ('schema_version', $1), ('seed_flash', '1'), ('seed_version', '2')
			 ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
			[String(SCHEMA_VERSION)]
		);
	});
	console.log('Selesai. Data sudah ada di Postgres.');
} catch (e) {
	console.error('Gagal:', e instanceof Error ? e.message : e);
	process.exitCode = 1;
} finally {
	await pg.end({ timeout: 5 });
	lite.close();
}
