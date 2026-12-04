import { formasiFacets, searchFormasi, type FormasiFilter } from '#lib/server/formasi.ts';
import type { PageServerLoad } from './$types';

const PER_PAGE = 20;

export const load: PageServerLoad = async ({ url, locals }) => {
	const p = url.searchParams;
	const s = (k: string) => (p.get(k) ?? '').trim().slice(0, 80);
	const tahun = Number(p.get('tahun'));
	const filter: FormasiFilter = {
		q: s('q'), instansi: s('instansi'), lokasi: s('lokasi'), pendidikan: s('pendidikan'), jenis: s('jenis'),
		tahun: Number.isInteger(tahun) && tahun > 0 ? tahun : undefined
	};
	const page = Math.max(1, Math.floor(Number(p.get('hal')) || 1));
	const facets = await formasiFacets();
	const result = facets.ringkas.formasi ? await searchFormasi(filter, page, PER_PAGE) : { total: 0, rows: [], pages: 1 };
	return { origin: url.origin, loggedIn: !!locals.user, filter, page, facets, ...result, filtered: Object.values(filter).some(Boolean) };
};
