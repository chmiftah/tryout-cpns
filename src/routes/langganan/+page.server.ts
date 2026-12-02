import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { getSetting } from '#lib/server/settings.ts';
import { hasPremium, premiumUntilOf, redeemCode, userCodes } from '#lib/server/premium.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	const uid = locals.user!.id;
	const until = await premiumUntilOf(uid);
	const pid = Number(url.searchParams.get('paket'));
	const wantedPackage = pid
		? ((await db.prepare('SELECT id, name FROM packages WHERE id = ? AND premium = 1').get(pid) as { id: number; name: string } | undefined) ?? null)
		: null;
	const counts = await db
		.prepare('SELECT COUNT(*) FILTER (WHERE premium = 0) AS free, COUNT(*) FILTER (WHERE premium = 1) AS paid FROM packages WHERE active = 1')
		.get() as { free: number | null; paid: number | null };
	const wa = await getSetting('wa_number');
	const price = Number((await getSetting('premium_price'))) || 0;
	return {
		premiumUntil: until,
		isPremium: hasPremium({ role: locals.user!.role, premiumUntil: until }),
		isAdmin: locals.user!.role === 'admin',
		codes: await userCodes(uid),
		price,
		buyNote: await getSetting('premium_note'),
		buyLink: wa
			? `https://wa.me/${wa}?text=${encodeURIComponent(`Halo admin, saya ingin membeli kode Premium TryoutCPNS. Akun saya: ${locals.user!.email}`)}`
			: null,
		wantedPackage,
		wantedFeature: ({ 'soal-salah': 'Latih Soal Salah', flashcard: 'Dek flashcard Premium' } as Record<string, string>)[url.searchParams.get('fitur') ?? ''] ?? null,
		counts: { free: counts.free ?? 0, paid: counts.paid ?? 0 }
	};
};

export const actions: Actions = {
	redeem: async ({ request, locals }) => {
		const code = String((await request.formData()).get('code') ?? '');
		const r = await redeemCode(locals.user!.id, code);
		if (!r.ok) return fail(400, { error: r.error, code });
		return { done: true, days: r.days, until: r.until };
	}
};
