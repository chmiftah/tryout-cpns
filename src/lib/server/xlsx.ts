import { inflateRawSync } from 'node:zlib';

/**
 * Pembaca .xlsx minimal tanpa pustaka tambahan: membuka arsip ZIP, lalu membaca
 * lembar kerja pertama sebagai tabel teks. Cukup untuk file ekspor soal.
 */
function unzip(buf: Buffer): Map<string, Buffer> {
	// Cari "end of central directory" dari belakang.
	let eocd = -1;
	for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65_557); i--) {
		if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
	}
	if (eocd < 0) throw new Error('File bukan .xlsx yang valid.');
	const count = buf.readUInt16LE(eocd + 10);
	let p = buf.readUInt32LE(eocd + 16);
	const files = new Map<string, Buffer>();
	for (let n = 0; n < count; n++) {
		if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('Struktur .xlsx rusak.');
		const method = buf.readUInt16LE(p + 10);
		const csize = buf.readUInt32LE(p + 20);
		const nameLen = buf.readUInt16LE(p + 28);
		const extraLen = buf.readUInt16LE(p + 30);
		const commentLen = buf.readUInt16LE(p + 32);
		const local = buf.readUInt32LE(p + 42);
		const name = buf.subarray(p + 46, p + 46 + nameLen).toString('utf8');
		const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
		const raw = buf.subarray(start, start + csize);
		if (method === 0) files.set(name, raw);
		else if (method === 8) files.set(name, inflateRawSync(raw));
		p += 46 + nameLen + extraLen + commentLen;
	}
	return files;
}

const decode = (s: string) =>
	s
		.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
		.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
		.replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
		.replace(/&amp;/g, '&');

/** Gabungkan semua <t> dalam satu elemen (teks bisa terpecah menjadi beberapa "run"). */
const texts = (xml: string) => [...xml.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map((m) => decode(m[1])).join('');

const colIndex = (ref: string) => {
	const letters = /^[A-Z]+/.exec(ref)![0];
	let n = 0;
	for (const ch of letters) n = n * 26 + (ch.charCodeAt(0) - 64);
	return n - 1;
};

export function readXlsx(buf: Buffer): string[][] {
	const files = unzip(buf);
	const shared = files.get('xl/sharedStrings.xml')?.toString('utf8') ?? '';
	const strings = [...shared.matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => texts(m[1]));
	const sheetName = [...files.keys()].filter((k) => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort()[0];
	if (!sheetName) throw new Error('Lembar kerja tidak ditemukan di file .xlsx.');
	const sheet = files.get(sheetName)!.toString('utf8');
	const rows: string[][] = [];
	for (const rm of sheet.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
		const row: string[] = [];
		for (const cm of rm[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
			const attrs = cm[1];
			const inner = cm[2] ?? '';
			const ref = /\br="([A-Z]+\d+)"/.exec(attrs)?.[1];
			const type = /\bt="(\w+)"/.exec(attrs)?.[1];
			const v = /<v>([\s\S]*?)<\/v>/.exec(inner)?.[1];
			let val = '';
			if (type === 's' && v !== undefined) val = strings[Number(v)] ?? '';
			else if (type === 'inlineStr') val = texts(inner);
			else if (v !== undefined) val = decode(v);
			const idx = ref ? colIndex(ref) : row.length;
			while (row.length < idx) row.push('');
			row[idx] = val;
		}
		if (row.some((c) => c.trim())) rows.push(row);
	}
	return rows;
}

export const isZip = (buf: Buffer) => buf.length > 4 && buf.readUInt32LE(0) === 0x04034b50;
