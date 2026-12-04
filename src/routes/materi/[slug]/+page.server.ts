import { error, redirect } from '@sveltejs/kit';
import { renderMarkdown } from '#lib/markdown.ts';
import { publicMaterials, publicTopics, readMinutes, sampleQuestions, soalPath } from '#lib/server/public-materi.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals, url }) => {
	// Peserta yang sudah masuk langsung dibawa ke halaman belajar (ada kuis dan progres).
	if (locals.user) redirect(303, `/belajar/${params.slug}`);
	const all = await publicMaterials();
	const i = all.findIndex((m) => m.slug === params.slug);
	if (i < 0) error(404, 'Materi tidak ditemukan');
	const m = all[i];
	const series = all.filter((x) => x.category === m.category);
	const pos = series.findIndex((x) => x.slug === m.slug);
	return {
		origin: url.origin,
		material: { slug: m.slug, category: m.category, title: m.title, summary: m.summary, qcount: m.qcount, html: renderMarkdown(m.content), readMin: readMinutes(m.content) },
		samples: await sampleQuestions(m.topic),
		moreSamples: (await publicTopics()).some((t) => t.topic === m.topic && t.n > 3) ? soalPath(m) : null,
		series: series.map((x) => ({ slug: x.slug, title: x.title })),
		episode: pos + 1,
		prev: pos > 0 ? { slug: series[pos - 1].slug, title: series[pos - 1].title } : null,
		next: pos < series.length - 1 ? { slug: series[pos + 1].slug, title: series[pos + 1].title } : null,
		total: all.length
	};
};
