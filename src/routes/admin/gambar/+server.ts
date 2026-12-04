import { error, json } from '@sveltejs/kit';
import { saveImage } from '#lib/server/images.ts';
import type { RequestHandler } from './$types';

/** Unggah satu gambar dari form soal admin. */
export const POST: RequestHandler = async ({ request, locals }) => {
	if (locals.user?.role !== 'admin') error(403);
	const file = (await request.formData()).get('file');
	if (!(file instanceof File) || !file.size) return json({ error: 'Pilih file gambar.' }, { status: 400 });
	try {
		return json({ id: await saveImage(Buffer.from(await file.arrayBuffer())) });
	} catch (e) {
		return json({ error: (e as Error).message }, { status: 400 });
	}
};
