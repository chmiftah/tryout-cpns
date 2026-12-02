// Pulihkan database dari file backup JSON (hasil npm run backup).
// Pakai: npm run db:pulihkan -- backups/tryout-2026-12-02-08-30.json --timpa
//
// PERHATIAN: semua data di schema aplikasi akan DIGANTI dengan isi backup.
import postgres from 'postgres';
import { readFileSync } from 'node:fs';
import { SCHEMA, SCHEMA_VERSION, TABLE_ORDER, IDENTITY_TABLES, schemaName } from '../src/lib/server/schema.ts';

const url = process.env.DATABASE_URL;
const file = process.argv.slice(2).find((a) => a.endsWith('.json'));
if (!url || !file) {
	console.error('Pakai: npm run db:pulihkan -- <file-backup.json> --timpa   (DATABASE_URL di .env)');
	process.exit(1);
}
if (!process.argv.includes('--timpa')) {
	console.error('Tambahkan --timpa untuk mengonfirmasi bahwa data sekarang akan diganti isi backup.');
	process.exit(1);
}
const dbSchema = schemaName(process.env.DB_SCHEMA);
const backup = JSON.parse(readFileSync(file, 'utf8')) as { app?: string; tables: Record<string, Record<string, unknown>[]> };
if (backup.app !== 'tryout-cpns') {
	console.error('File ini bukan backup TryoutCPNS.');
	process.exit(1);
}
const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
const sql = postgres(url, { max: 1, prepare: false, onnotice: () => {}, ssl: /sslmode=/.test(url) ? undefined : local ? false : 'prefer', connection: { search_path: dbSchema } });

try {
	await sql.unsafe(`CREATE SCHEMA IF NOT EXISTS ${dbSchema}`);
	const [sp] = await sql.unsafe('SHOW search_path');
	if (String(sp?.search_path).replace(/"/g, '') !== dbSchema) throw new Error(`search_path bukan "${dbSchema}". Dibatalkan.`);
	await sql.unsafe(SCHEMA);
	await sql.begin(async (tx) => {
		await tx.unsafe(`TRUNCATE ${[...TABLE_ORDER, 'rate_hits'].map((t) => `${dbSchema}.${t}`).join(', ')} RESTART IDENTITY`);
		for (const t of TABLE_ORDER) {
			const rows = backup.tables[t] ?? [];
			if (!rows.length) continue;
			const cols = Object.keys(rows[0]);
			for (let i = 0; i < rows.length; i += 300) {
				const values: unknown[] = [];
				const tuples = rows.slice(i, i + 300).map((r) => `(${cols.map((c) => (values.push(r[c] ?? null), `$${values.length}`)).join(', ')})`);
				await tx.unsafe(`INSERT INTO ${dbSchema}.${t} (${cols.join(', ')}) VALUES ${tuples.join(', ')}`, values as never[]);
			}
			console.log(`  ${t.padEnd(18)} ${rows.length}`);
		}
		for (const t of IDENTITY_TABLES) {
			await tx.unsafe(`SELECT setval(pg_get_serial_sequence('${dbSchema}.${t}', 'id'), COALESCE((SELECT MAX(id) FROM ${dbSchema}.${t}), 0) + 1, false)`);
		}
		await tx.unsafe(`INSERT INTO ${dbSchema}.meta (key, value) VALUES ('schema_version', $1) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`, [String(SCHEMA_VERSION)]);
	});
	console.log('Pemulihan selesai.');
} catch (e) {
	console.error('Gagal:', e instanceof Error ? e.message : e);
	process.exitCode = 1;
} finally {
	await sql.end({ timeout: 5 });
}
