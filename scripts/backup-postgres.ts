// Backup semua tabel aplikasi (schema "tryout") ke satu file JSON, tanpa perlu pg_dump.
// Pakai: npm run backup            -> backups/tryout-YYYY-MM-DD-HH-MM.json (WIB)
//        BACKUP_KEEP=30 npm run backup
//
// Memulihkan: npm run db:pulihkan -- backups/tryout-....json --timpa
import postgres from 'postgres';
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { TABLE_ORDER, schemaName } from '../src/lib/server/schema.ts';

const url = process.env.DATABASE_URL;
if (!url) {
	console.error('DATABASE_URL belum diisi di file .env.');
	process.exit(1);
}
const dbSchema = schemaName(process.env.DB_SCHEMA);
const dir = resolve(process.env.BACKUP_DIR ?? 'backups');
const keep = Number(process.env.BACKUP_KEEP ?? 14);
const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
const sql = postgres(url, {
	max: 1, prepare: false, onnotice: () => {}, ssl: /sslmode=/.test(url) ? undefined : local ? false : 'prefer',
	connection: { search_path: dbSchema },
	types: { bigint: { to: 20, from: [20], serialize: (x: number) => String(x), parse: (x: string) => Number(x) } }
});

try {
	const data: Record<string, unknown[]> = {};
	let total = 0;
	// Satu transaksi baca agar semua tabel konsisten pada waktu yang sama.
	await sql.begin('ISOLATION LEVEL REPEATABLE READ READ ONLY', async (tx) => {
		for (const t of TABLE_ORDER) {
			data[t] = await tx.unsafe(`SELECT * FROM ${dbSchema}.${t}`);
			total += data[t].length;
		}
	});
	mkdirSync(dir, { recursive: true });
	const stamp = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Jakarta' }).replace(/[: ]/g, '-').slice(0, 16);
	const out = join(dir, `tryout-${stamp}.json`);
	writeFileSync(out, JSON.stringify({ app: 'tryout-cpns', schema: dbSchema, created_at: Date.now(), tables: data }));

	const files = readdirSync(dir)
		.filter((f) => /^tryout-.*\.json$/.test(f))
		.map((f) => ({ f, t: statSync(join(dir, f)).mtimeMs }))
		.sort((a, b) => b.t - a.t);
	for (const { f } of files.slice(keep)) rmSync(join(dir, f));

	const mb = (statSync(out).size / 1024 / 1024).toFixed(2);
	console.log(`Backup selesai: ${out} (${mb} MB, ${total} baris, ${(data.users ?? []).length} pengguna).`);
} catch (e) {
	console.error('Backup gagal:', e instanceof Error ? e.message : e);
	process.exitCode = 1;
} finally {
	await sql.end({ timeout: 5 });
}
