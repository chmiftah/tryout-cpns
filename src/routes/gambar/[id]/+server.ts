import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import type { RequestHandler } from './$types';

/** Gambar soal. Isinya tidak pernah berubah untuk id yang sama, jadi boleh di-cache selamanya. */
export const GET: RequestHandler = async ({ params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id) || id < 1) error(404);
	const img = (await db.prepare('SELECT mime, data FROM gambar WHERE id = ?').get(id)) as { mime: string; data: string } | undefined;
	if (!img) error(404, 'Gambar tidak ditemukan');
	return new Response(Buffer.from(img.data, 'base64'), {
		headers: {
			'content-type': img.mime,
			'cache-control': 'public, max-age=31536000, immutable',
			// SVG tidak boleh menjalankan skrip walau dibuka langsung.
			'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
			'x-content-type-options': 'nosniff'
		}
	});
};
