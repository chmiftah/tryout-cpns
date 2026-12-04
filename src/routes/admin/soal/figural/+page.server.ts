import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { generateFigural, saveFigural, JENIS, TINGKAT, type Jenis, type Tingkat } from '#lib/server/figural.ts';
import type { Actions, PageServerLoad } from './$types';

const toDataUrl = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

function params(f: FormData) {
	const jenis = String(f.get('jenis') ?? 'campur') as Jenis | 'campur';
	const tingkat = String(f.get('tingkat') ?? 'campur') as Tingkat | 'campur';
	const jumlah = Math.floor(Number(f.get('jumlah')));
	if (jenis !== 'campur' && !(jenis in JENIS)) return null;
	if (tingkat !== 'campur' && !(tingkat in TINGKAT)) return null;
	if (!(jumlah >= 1 && jumlah <= 30)) return null;
	return { jenis, tingkat, jumlah };
}

export const load: PageServerLoad = async () => ({
	total: ((await db.prepare("SELECT COUNT(*) AS n FROM questions WHERE topic = 'figural' AND active = 1").get()) as { n: number }).n,
	jenis: JENIS,
	tingkat: TINGKAT
});

export const actions: Actions = {
	buat: async ({ request }) => {
		const p = params(await request.formData());
		if (!p) return fail(400, { error: 'Jumlah soal antara 1 dan 30.' });
		const seed = Math.floor(Math.random() * 2 ** 31);
		const qs = generateFigural(seed, p.jenis, p.tingkat, p.jumlah);
		return {
			...p, seed,
			items: qs.map((q) => ({ jenis: q.jenis, tingkat: q.tingkat, body: q.body, stem: q.stem ? toDataUrl(q.stem) : null, options: q.options.map(toDataUrl), correct: q.correct, explanation: q.explanation }))
		};
	},
	simpan: async ({ request }) => {
		const f = await request.formData();
		const p = params(f);
		const seed = Number(f.get('seed'));
		if (!p || !Number.isInteger(seed)) return fail(400, { error: 'Data pratinjau tidak valid. Buat ulang soalnya.' });
		const chosen = new Set(f.getAll('pilih').map(Number));
		// Benih yang sama menghasilkan soal yang sama persis dengan pratinjau.
		const qs = generateFigural(seed, p.jenis, p.tingkat, p.jumlah).filter((_, i) => chosen.has(i));
		if (!qs.length) return fail(400, { error: 'Pilih minimal satu soal untuk disimpan.' });
		const saved = await saveFigural(qs);
		return { saved, skipped: qs.length - saved };
	}
};
