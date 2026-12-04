/**
 * Teks soal, pilihan jawaban, dan pembahasan boleh berisi gambar dengan penanda [gambar:12].
 * Gambarnya disimpan di tabel gambar dan ditampilkan lewat /gambar/12.
 */
export const IMG_TOKEN = /\[gambar:(\d+)\]/g;

export type RichPart = { type: 'text'; text: string } | { type: 'img'; id: number };

export function splitRich(text: string): RichPart[] {
	const parts: RichPart[] = [];
	let last = 0;
	for (const m of text.matchAll(IMG_TOKEN)) {
		const before = text.slice(last, m.index);
		if (before.trim()) parts.push({ type: 'text', text: before.replace(/^\n+|\n+$/g, '') });
		parts.push({ type: 'img', id: Number(m[1]) });
		last = m.index! + m[0].length;
	}
	const rest = text.slice(last);
	if (rest.trim() || !parts.length) parts.push({ type: 'text', text: rest.replace(/^\n+|\n+$/g, '') });
	return parts;
}

/** Untuk daftar dan ringkasan: penanda gambar diganti tulisan [gambar]. */
export const plainPreview = (text: string) => text.replace(IMG_TOKEN, '[gambar]').replace(/\s+/g, ' ').trim();

export const imageUrl = (id: number) => `/gambar/${id}`;
export const imageToken = (id: number) => `[gambar:${id}]`;

/** True bila setiap pilihan hanya berisi gambar (mis. soal figural), agar bisa ditata berjajar. */
export const imageOnly = (opts: string[]) => opts.length > 0 && opts.every((o) => /^\s*\[gambar:\d+\]\s*$/.test(o));
