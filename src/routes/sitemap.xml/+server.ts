import { publicMaterials, publicTopics, soalPath } from '#lib/server/public-materi.ts';
import { listArticles } from '#lib/server/articles.ts';
import { db } from '#lib/server/db.ts';
import type { RequestHandler } from './$types';

/** Peta situs untuk mesin pencari: beranda, materi, contoh soal, dan panduan yang sudah terbit. */
export const GET: RequestHandler = async ({ url }) => {
	const base = url.origin;
	const [materials, topics, articles, formasi] = await Promise.all([
		publicMaterials(), publicTopics(), listArticles(true),
		// Batas sitemap 50.000 alamat; formasi dibatasi agar tetap aman.
		db.prepare('SELECT id FROM formasi ORDER BY tahun DESC, kebutuhan DESC NULLS LAST, id LIMIT 40000').all() as Promise<{ id: number }[]>
	]);
	const pages = [
		'/', '/materi', '/soal', '/panduan', '/formasi',
		...materials.map((m) => `/materi/${m.slug}`),
		...topics.map(soalPath),
		...articles.map((a) => `/panduan/${a.slug}`),
		...formasi.map((f) => `/formasi/${f.id}`)
	];
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `	<url><loc>${base}${p}</loc></url>`).join('\n')}
</urlset>`;
	return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
};
