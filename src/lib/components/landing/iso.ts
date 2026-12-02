/**
 * Bantuan gambar isometrik (2.5D).
 * Sumbu u mengarah ke kanan-bawah, v ke kiri-bawah, z ke atas.
 */
const C = 0.866;
const S = 0.5;

/** Titik di layar untuk koordinat isometrik (u, v, z) relatif ke (cx, cy). */
export function pt(cx: number, cy: number, u: number, v: number, z = 0): [number, number] {
	return [cx + (u - v) * C, cy + (u + v) * S - z];
}

const poly = (ps: [number, number][]) => 'M ' + ps.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ') + ' Z';

/**
 * Balok berpusat di (cx, cy) pada lantai, lebar w (arah u), dalam d (arah v), tinggi h, mulai dari ketinggian z.
 * Mengembalikan path untuk tiga sisi yang terlihat.
 */
export function box(cx: number, cy: number, w: number, d: number, h: number, z = 0) {
	const a = w / 2, b = d / 2, t = z + h;
	return {
		top: poly([pt(cx, cy, -a, -b, t), pt(cx, cy, a, -b, t), pt(cx, cy, a, b, t), pt(cx, cy, -a, b, t)]),
		left: poly([pt(cx, cy, -a, b, z), pt(cx, cy, a, b, z), pt(cx, cy, a, b, t), pt(cx, cy, -a, b, t)]),
		right: poly([pt(cx, cy, a, -b, z), pt(cx, cy, a, b, z), pt(cx, cy, a, b, t), pt(cx, cy, a, -b, t)])
	};
}

/**
 * Matriks SVG untuk menggambar konten 2D biasa (x ke kanan, y ke bawah) pada bidang isometrik.
 * - 'left'  : bidang tegak menghadap kiri-bawah (memanjang ke kanan-bawah)
 * - 'right' : bidang tegak menghadap kanan-bawah (memanjang ke kanan-atas)
 * - 'floor' : bidang datar
 */
export function plane(kind: 'left' | 'right' | 'floor', x: number, y: number) {
	if (kind === 'left') return `matrix(${C} ${S} 0 1 ${x} ${y})`;
	if (kind === 'right') return `matrix(${C} ${-S} 0 1 ${x} ${y})`;
	return `matrix(${C} ${S} ${-C} ${S} ${x} ${y})`;
}
