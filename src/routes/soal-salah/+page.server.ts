import { redirect } from '@sveltejs/kit';
import { hasPremium } from '#lib/server/premium.ts';
import { openReview, reviewSummary, startReview } from '#lib/server/review.ts';
import type { Category } from '#lib/server/db.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => ({
	summary: await reviewSummary(locals.user!.id),
	open: await openReview(locals.user!.id),
	premium: hasPremium(locals.user)
});

export const actions: Actions = {
	start: async ({ request, locals }) => {
		// Fitur Premium.
		if (!hasPremium(locals.user)) redirect(303, '/langganan?fitur=soal-salah');
		const f = await request.formData();
		const c = String(f.get('category') ?? '');
		const category = (['TWK', 'TIU', 'TKP'].includes(c) ? c : null) as Category | null;
		const n = Number(f.get('count'));
		const count = [10, 20, 30].includes(n) ? n : 50; // "Semua" dibatasi 50 soal per sesi
		const id = await startReview(locals.user!.id, count, category);
		redirect(303, `/tryout/${id}`);
	}
};
