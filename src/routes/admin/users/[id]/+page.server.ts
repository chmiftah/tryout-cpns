import { error, fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { memberReport } from '#lib/server/reports.ts';
import { extendPremium, revokePremium } from '#lib/server/premium.ts';
import { fmtDay } from '#lib/format.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const report = await memberReport(Number(params.id));
	if (!report) error(404, 'Pengguna tidak ditemukan');
	return { member: report.user, report, isSelf: report.user.id === locals.user!.id };
};

export const actions: Actions = {
	premium: async ({ params, request }) => {
		const id = Number(params.id);
		const f = await request.formData();
		if (f.get('revoke')) {
			await revokePremium(id);
			return { done: 'Premium dicabut. Peserta kembali memakai akun gratis.' };
		}
		if (f.get('lifetime')) {
			await extendPremium(id, 0);
			return { done: 'Premium diaktifkan selamanya.' };
		}
		const days = Math.floor(Number(f.get('days')));
		if (!(days > 0 && days <= 3650)) return fail(400, { error: 'Isi jumlah hari antara 1 dan 3650.' });
		const until = await extendPremium(id, days);
		return { done: `Premium ditambah ${days} hari, berlaku sampai ${fmtDay(until)}.` };
	},
	toggleActive: async ({ params, locals }) => {
		const id = Number(params.id);
		if (id === locals.user!.id) return fail(400, { error: 'Tidak bisa menonaktifkan akun sendiri.' });
		const u = await db.prepare('SELECT active FROM users WHERE id = ?').get(id) as { active: number } | undefined;
		if (!u) error(404);
		await db.prepare('UPDATE users SET active = ? WHERE id = ?').run(u.active ? 0 : 1, id);
		if (u.active) await db.prepare('DELETE FROM sessions WHERE user_id = ?').run(id);
		return { done: u.active ? 'Akun dinonaktifkan. Pengguna tidak bisa masuk sampai diaktifkan lagi.' : 'Akun diaktifkan kembali.' };
	},
	delete: async ({ params, locals, request }) => {
		const id = Number(params.id);
		if (id === locals.user!.id) return fail(400, { error: 'Tidak bisa menghapus akun sendiri.' });
		const u = await db.prepare('SELECT email FROM users WHERE id = ?').get(id) as { email: string } | undefined;
		if (!u) error(404);
		// Konfirmasi dengan mengetik email, karena penghapusan tidak bisa dibatalkan.
		const confirmEmail = String((await request.formData()).get('confirm') ?? '').trim().toLowerCase();
		if (confirmEmail !== u.email) return fail(400, { error: 'Email konfirmasi tidak cocok. Akun tidak dihapus.' });
		await db.exec('PRAGMA foreign_keys = ON');
		await db.prepare('DELETE FROM users WHERE id = ?').run(id);
		redirect(303, '/admin/users?hapus=1');
	}
};
