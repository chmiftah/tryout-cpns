import type { RequestHandler } from './$types';

/** Halaman yang perlu login tidak perlu dijelajahi mesin pencari. */
export const GET: RequestHandler = ({ url }) =>
	new Response(
		[
			'User-agent: *',
			'Allow: /',
			'Disallow: /admin',
			'Disallow: /api',
			'Disallow: /tryout',
			'Disallow: /hasil',
			'Disallow: /profil',
			'',
			`Sitemap: ${url.origin}/sitemap.xml`,
			''
		].join('\n'),
		{ headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } }
	);
