import { db } from './db';

export interface Article {
	id: number; slug: string; title: string; summary: string; content: string;
	published: number; published_at: number | null; created_at: number; updated_at: number;
}

export const slugify = (s: string) =>
	s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 80);

export async function listArticles(onlyPublished: boolean) {
	return (await db
		.prepare(`SELECT id, slug, title, summary, published, published_at, updated_at FROM articles ${onlyPublished ? 'WHERE published = 1' : ''} ORDER BY COALESCE(published_at, updated_at) DESC, id DESC`)
		.all()) as Omit<Article, 'content' | 'created_at'>[];
}

export async function getArticle(slug: string) {
	return ((await db.prepare('SELECT * FROM articles WHERE slug = ?').get(slug)) as Article | undefined) ?? null;
}
