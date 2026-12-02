import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { getSetting, setSetting } from '#lib/server/settings.ts';
import { formatCode, generateCodes } from '#lib/server/premium.ts';
import { FILTERS, findCodes, type CodeFilter } from './query';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const f = (url.searchParams.get('f') ?? 'tersedia') as CodeFilter;
	const filter: CodeFilter = f in FILTERS ? f : 'tersedia';
	const q = (url.searchParams.get('q') ?? '').trim().slice(0, 60);
	const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
	const n = async (sql: string, ...a: number[]) => (await db.prepare(sql).get(...a) as { c: number }).c;
	return {
		filter, q,
		rows: (await findCodes(filter, q)).map((r) => ({ ...r, code: formatCode(r.code) })),
		stats: {
			available: await n('SELECT COUNT(*) c FROM premium_codes WHERE used_by IS NULL AND revoked = 0'),
			used: await n('SELECT COUNT(*) c FROM premium_codes WHERE used_by IS NOT NULL'),
			usedMonth: await n('SELECT COUNT(*) c FROM premium_codes WHERE used_at >= ?', monthStart.getTime()),
			activePremium: await n(`SELECT COUNT(*) c FROM users WHERE premium_until > ? AND role != 'admin'`, Date.now())
		},
		price: await getSetting('premium_price'),
		note: await getSetting('premium_note')
	};
};

export const actions: Actions = {
	generate: async ({ request, locals }) => {
		const f = await request.formData();
		const count = Math.floor(Number(f.get('count')));
		const lifetime = f.get('term') !== 'hari';
		const days = lifetime ? 0 : Math.floor(Number(f.get('days')));
		const note = String(f.get('note') ?? '').trim().slice(0, 80);
		if (!(count >= 1 && count <= 500)) return fail(400, { error: 'Jumlah kode antara 1 dan 500.' });
		if (!lifetime && !(days >= 1 && days <= 3650)) return fail(400, { error: 'Masa berlaku antara 1 dan 3650 hari.' });
		const codes = await generateCodes(count, days, note, locals.user!.id);
		return { generated: codes, days, note };
	},
	revoke: async ({ request }) => {
		const id = Number((await request.formData()).get('id'));
		const r = await db.prepare('UPDATE premium_codes SET revoked = 1 WHERE id = ? AND used_by IS NULL').run(id);
		return r.changes ? { done: 'Kode dicabut dan tidak bisa dipakai lagi.' } : fail(400, { error: 'Kode sudah dipakai, tidak bisa dicabut.' });
	},
	restore: async ({ request }) => {
		const id = Number((await request.formData()).get('id'));
		await db.prepare('UPDATE premium_codes SET revoked = 0 WHERE id = ?').run(id);
		return { done: 'Kode berlaku lagi.' };
	},
	settings: async ({ request }) => {
		const f = await request.formData();
		const price = String(f.get('price') ?? '').replace(/\D/g, '');
		await setSetting('premium_price', price);
		await setSetting('premium_note', String(f.get('note') ?? '').trim().slice(0, 400));
		return { done: 'Info pembelian disimpan.' };
	}
};
