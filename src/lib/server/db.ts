import postgres from 'postgres';
import { AsyncLocalStorage } from 'node:async_hooks';
import * as env from '$app/env/private';
import { SCHEMA, SCHEMA_VERSION, schemaName } from './schema';
import { seed } from './seed';
import { seedFlashcards } from './seed-flash';

/**
 * Akses database Postgres.
 *
 * Kode aplikasi memakai gaya `await db.prepare(sql).get|all|run(...params)` dengan tanda `?`
 * sebagai parameter. Lapisan ini mengubahnya ke format Postgres ($1, $2, …) dan menyesuaikan
 * beberapa sintaks lama (INSERT OR IGNORE, INSERT OR REPLACE, LIKE).
 */

type Sql = postgres.Sql<Record<string, never>>;
let client: Sql | null = null;
let dbSchema = 'tryout';

function sqlClient(): Sql {
	if (client) return client;
	const url = env.DATABASE_URL;
	if (!url) throw new Error('DATABASE_URL belum diisi. Tambahkan di file .env (lokal) atau Environment Variables (Vercel/VPS).');
	const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
	dbSchema = schemaName(env.DB_SCHEMA);
	client = postgres(url, {
		// Semua query memakai schema aplikasi ini lebih dulu.
		connection: { search_path: dbSchema },
		// Vercel menjalankan banyak instance kecil; jaga jumlah koneksi tetap sedikit.
		max: Number(env.DB_POOL_MAX) || (env.VERCEL ? 3 : 10),
		idle_timeout: 20,
		connect_timeout: 15,
		// Prepared statement dimatikan agar aman dipakai lewat PgBouncer (mode transaction).
		prepare: env.DB_PREPARE === '1',
		ssl: /sslmode=/.test(url) ? undefined : local ? false : 'prefer',
		onnotice: () => {},
		// BIGINT (COUNT, waktu ms) dan NUMERIC (AVG, ROUND) dibaca sebagai number biasa.
		types: {
			bigint: { to: 20, from: [20], serialize: (x: number) => String(x), parse: (x: string) => Number(x) },
			numeric: { to: 1700, from: [1700], serialize: (x: number) => String(x), parse: (x: string) => Number(x) }
		}
	}) as unknown as Sql;
	return client;
}

// ---------- Inisialisasi skema (sekali per instance) ----------
const initCtx = new AsyncLocalStorage<true>();
let readyPromise: Promise<void> | null = null;

export function ready(): Promise<void> {
	if (initCtx.getStore()) return Promise.resolve();
	return (readyPromise ??= initCtx.run(true, init).catch((e) => {
		readyPromise = null;
		throw e;
	}));
}

async function init() {
	const c = sqlClient();
	await c.unsafe(`CREATE SCHEMA IF NOT EXISTS ${dbSchema}`);
	// Pengaman: pastikan semua query memakai schema aplikasi, bukan schema lain (mis. public).
	const [sp] = await c.unsafe('SHOW search_path');
	if (String(sp?.search_path).replace(/"/g, '') !== dbSchema) {
		throw new Error(`search_path bukan "${dbSchema}" (${sp?.search_path}). Dibatalkan agar tidak menyentuh tabel lain.`);
	}
	const [reg] = await c.unsafe(`SELECT to_regclass('${dbSchema}.meta') AS t`);
	let version = 0;
	if (reg?.t) {
		const [v] = await c.unsafe(`SELECT value FROM meta WHERE key = 'schema_version'`);
		version = Number(v?.value ?? 0);
	}
	if (version >= SCHEMA_VERSION) return;
	await c.unsafe(SCHEMA);
	// Data awal (database baru) dan pembaruan konten. Versi skema dicatat setelah berhasil,
	// sehingga bila gagal di tengah jalan akan dicoba lagi.
	await seed();
	await seedFlashcards();
	await c.unsafe(
		`INSERT INTO meta (key, value) VALUES ('schema_version', $1) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
		[String(SCHEMA_VERSION)]
	);
}

// ---------- Penerjemah SQL ----------
const cache = new Map<string, { text: string; names: string[] | null }>();

function translate(src: string) {
	const hit = cache.get(src);
	if (hit) return hit;
	let s = src;
	let conflict = '';
	if (/^\s*INSERT\s+OR\s+IGNORE\s+INTO/i.test(s)) {
		s = s.replace(/INSERT\s+OR\s+IGNORE\s+INTO/i, 'INSERT INTO');
		conflict = ' ON CONFLICT DO NOTHING';
	} else if (/^\s*INSERT\s+OR\s+REPLACE\s+INTO\s+meta/i.test(s)) {
		s = s.replace(/INSERT\s+OR\s+REPLACE\s+INTO/i, 'INSERT INTO');
		conflict = ' ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value';
	}
	// Klausa ON CONFLICT harus sebelum RETURNING.
	if (conflict) {
		const m = /\s+RETURNING\s[\s\S]*$/i.exec(s);
		s = m ? s.slice(0, m.index) + conflict + m[0] : s.trimEnd() + conflict;
	}
	// LIKE di SQLite tidak membedakan huruf besar/kecil; di Postgres padanannya ILIKE.
	s = s.replace(/\bLIKE\b/g, 'ILIKE');

	// Parameter bernama (:nama) atau posisi (?).
	let names: string[] | null = null;
	if (/(^|[^:]):[a-zA-Z_]\w*/.test(s) && !s.includes('?')) {
		names = [];
		const order = names;
		s = s.replace(/(^|[^:]):([a-zA-Z_]\w*)/g, (_m, pre: string, name: string) => {
			let i = order.indexOf(name);
			if (i < 0) i = order.push(name) - 1;
			return `${pre}$${i + 1}`;
		});
	} else {
		let n = 0;
		s = s.replace(/\?/g, () => `$${++n}`);
	}
	const out = { text: s, names };
	cache.set(src, out);
	return out;
}

const tx$ = new AsyncLocalStorage<Sql>();
const conn = (): Sql => tx$.getStore() ?? sqlClient();

type Param = string | number | boolean | null | undefined | Record<string, unknown>;
function normalize(params: Param[], names: string[] | null): (string | number | null)[] {
	const values =
		names && params.length === 1 && params[0] && typeof params[0] === 'object'
			? names.map((n) => (params[0] as Record<string, unknown>)[n] as Param)
			: params;
	return values.map((v) => (v === undefined ? null : typeof v === 'boolean' ? (v ? 1 : 0) : (v as string | number | null)));
}

async function query(text: string, params: Param[]) {
	await ready();
	const t = translate(text);
	return conn().unsafe(t.text, normalize(params, t.names) as never[]);
}

export interface RunResult {
	changes: number;
	lastInsertRowid: number | undefined;
}

export interface Statement {
	get(...params: Param[]): Promise<any>;
	all(...params: Param[]): Promise<any[]>;
	run(...params: Param[]): Promise<RunResult>;
}

export const db = {
	prepare(text: string): Statement {
		return {
			get: async (...p) => (await query(text, p))[0],
			all: async (...p) => [...(await query(text, p))],
			run: async (...p) => {
				// INSERT mengembalikan baris baru agar id-nya bisa dipakai (pengganti lastInsertRowid).
				const isInsert = /^\s*INSERT\b/i.test(text) && !/\bRETURNING\b/i.test(text);
				const r = await query(isInsert ? `${text} RETURNING *` : text, p);
				return { changes: r.count, lastInsertRowid: (r[0] as { id?: number } | undefined)?.id };
			}
		};
	},
	/** Jalankan SQL mentah tanpa parameter (boleh beberapa perintah). PRAGMA SQLite diabaikan. */
	async exec(text: string): Promise<void> {
		if (/^\s*PRAGMA/i.test(text)) return;
		await ready();
		await conn().unsafe(text);
	}
};

/** Jalankan fungsi di dalam satu transaksi. Semua query di dalamnya memakai koneksi transaksi. */
export async function tx<T>(fn: () => Promise<T>): Promise<T> {
	if (tx$.getStore()) return fn();
	await ready();
	return (await sqlClient().begin((t) => tx$.run(t as unknown as Sql, fn))) as T;
}

/** Sisipkan banyak baris sekaligus (lebih cepat lewat jaringan daripada satu per satu). */
export async function insertMany(table: string, cols: string[], rows: (string | number | null)[][], chunk = 200) {
	for (let i = 0; i < rows.length; i += chunk) {
		const part = rows.slice(i, i + chunk);
		const values: (string | number | null)[] = [];
		const tuples = part.map((r) => `(${r.map((v) => (values.push(v), `$${values.length}`)).join(', ')})`);
		await query(`INSERT INTO ${table} (${cols.join(', ')}) VALUES ${tuples.join(', ')}`.replace(/\$\d+/g, '?'), values);
	}
}

/** Tutup koneksi (dipakai skrip). */
export async function closeDb() {
	await client?.end({ timeout: 5 });
	client = null;
	readyPromise = null;
}

export type Category = 'TWK' | 'TIU' | 'TKP';
export const CATEGORIES: Category[] = ['TWK', 'TIU', 'TKP'];
export type Option = { text: string; score: number };

export interface QuestionRow {
	id: number;
	category: Category;
	topic: string;
	body: string;
	options: string;
	explanation: string;
}

export function parseOptions(q: { options: string }): Option[] {
	return JSON.parse(q.options) as Option[];
}
