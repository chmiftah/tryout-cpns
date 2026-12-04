import { createHash } from 'node:crypto';
import { db } from './db';

export const MAX_IMAGE_BYTES = 1_500_000;

/** Kenali jenis gambar dari isi file (bukan dari nama atau header yang bisa salah). */
export function sniffMime(buf: Buffer): string | null {
	if (buf.length > 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
	if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
	if (buf.length > 6 && buf.subarray(0, 4).toString('latin1') === 'GIF8') return 'image/gif';
	if (buf.length > 12 && buf.subarray(0, 4).toString('latin1') === 'RIFF' && buf.subarray(8, 12).toString('latin1') === 'WEBP') return 'image/webp';
	const head = buf.subarray(0, 512).toString('utf8').trimStart();
	if ((head.startsWith('<svg') || head.startsWith('<?xml')) && head.includes('<svg')) return 'image/svg+xml';
	return null;
}

/** Simpan gambar dan kembalikan id-nya. Gambar yang isinya sama tidak disimpan dua kali. */
export async function saveImage(buf: Buffer): Promise<number> {
	const mime = sniffMime(buf);
	if (!mime) throw new Error('Format gambar tidak dikenali (gunakan PNG, JPG, WebP, GIF, atau SVG).');
	if (buf.length > MAX_IMAGE_BYTES) throw new Error('Ukuran gambar maksimal 1,5 MB.');
	const hash = createHash('sha256').update(buf).digest('hex');
	const found = (await db.prepare('SELECT id FROM gambar WHERE hash = ?').get(hash)) as { id: number } | undefined;
	if (found) return found.id;
	await db
		.prepare('INSERT INTO gambar (mime, data, size, hash, created_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (hash) DO NOTHING')
		.run(mime, buf.toString('base64'), buf.length, hash, Date.now());
	return ((await db.prepare('SELECT id FROM gambar WHERE hash = ?').get(hash)) as { id: number }).id;
}

/** Ubah data URL base64 menjadi isi file. Mengembalikan null bila datanya terpotong atau rusak. */
export function decodeDataUrl(src: string): Buffer | null {
	const m = /^data:image\/[\w.+-]+;base64,([A-Za-z0-9+/=\s]+)$/.exec(src.trim());
	if (!m) return null;
	const b64 = m[1].replace(/\s+/g, '');
	if (b64.length % 4 !== 0) return null;
	const buf = Buffer.from(b64, 'base64');
	return sniffMime(buf) && isComplete(buf) ? buf : null;
}

/** Periksa penutup file PNG/JPEG agar gambar yang terpotong ketahuan. */
function isComplete(buf: Buffer): boolean {
	const mime = sniffMime(buf);
	if (mime === 'image/png') return buf.subarray(-8).toString('latin1').includes('IEND');
	if (mime === 'image/jpeg') return buf[buf.length - 2] === 0xff && buf[buf.length - 1] === 0xd9;
	return true;
}

/** Unduh gambar dari tautan (dipakai saat impor bila admin mengizinkan). */
export async function fetchImage(url: string): Promise<Buffer> {
	if (!/^https?:\/\//i.test(url)) throw new Error('Tautan gambar tidak valid.');
	const res = await fetch(url, { signal: AbortSignal.timeout(10_000), redirect: 'follow' });
	if (!res.ok) throw new Error(`Gambar tidak bisa diunduh (HTTP ${res.status}).`);
	const buf = Buffer.from(await res.arrayBuffer());
	if (buf.length > MAX_IMAGE_BYTES) throw new Error('Gambar dari tautan lebih dari 1,5 MB.');
	if (!sniffMime(buf)) throw new Error('Tautan tidak berisi gambar.');
	return buf;
}
