import { db } from './db';

/** Pengaturan sederhana yang bisa diubah admin, disimpan di tabel meta. */
export async function getSetting(key: string): Promise<string> {
	return (await db.prepare('SELECT value FROM meta WHERE key = ?').get(`setting:${key}`) as { value: string } | undefined)?.value ?? '';
}

export async function setSetting(key: string, value: string) {
	await db.prepare('INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)').run(`setting:${key}`, value);
}

/** Ubah nomor seperti "0812-3456-789" atau "+62 812..." menjadi format wa.me: 62812... */
export function normalizeWa(raw: string): string {
	let d = raw.replace(/\D/g, '');
	if (d.startsWith('0')) d = '62' + d.slice(1);
	else if (d.startsWith('8')) d = '62' + d;
	return d;
}

export async function helpLink(): Promise<string | null> {
	const wa = await getSetting('wa_number');
	if (!wa) return null;
	const text = await getSetting('wa_message') || 'Halo admin TryoutCPNS, saya butuh bantuan.';
	return `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
}
