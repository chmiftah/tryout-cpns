import { error } from '@sveltejs/kit';
import { getArticle, listArticles } from '#lib/server/articles.ts';
import { renderMarkdown } from '#lib/markdown.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals, url }) => {
	const a = await getArticle(params.slug);
	const isAdmin = locals.user?.role === 'admin';
	// Draf hanya bisa dilihat admin (untuk pratinjau sebelum terbit).
	if (!a || (!a.published && !isAdmin)) error(404, 'Artikel tidak ditemukan');
	const others = (await listArticles(true)).filter((x) => x.slug !== a.slug).slice(0, 5);
	return {
		origin: url.origin,
		article: { ...a, html: renderMarkdown(a.content) },
		others,
		loggedIn: !!locals.user
	};
};
