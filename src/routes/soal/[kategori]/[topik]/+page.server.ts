import { error, redirect } from '@sveltejs/kit';
import { publicTopics, sampleQuestions, soalPath } from '#lib/server/public-materi.ts';
import type { PageServerLoad } from './$types';

const PER_PAGE = 20;

export const load: PageServerLoad = async ({ params, locals, url }) => {
	const all = await publicTopics();
	const t = all.find((x) => x.category.toLowerCase() === params.kategori && x.topic === params.topik);
	if (!t) error(404, 'Contoh soal tidak ditemukan');
	// Peserta yang sudah masuk berlatih di halaman materi (kuis dengan pembahasan dan progres).
	if (locals.user) redirect(303, `/belajar/${t.slug}`);
	const related = all.filter((x) => x.category === t.category && x.topic !== t.topic).map((x) => ({ title: x.title, href: soalPath(x), n: x.n }));
	return {
		origin: url.origin,
		topic: { ...t, path: soalPath(t) },
		questions: await sampleQuestions(t.topic, PER_PAGE),
		related
	};
};
