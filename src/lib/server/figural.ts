import { db, insertMany } from './db';
import { saveImage } from './images';
import { imageToken } from '#lib/rich.ts';

/**
 * Generator soal TIU figural. Setiap soal dibuat dari aturan (rotasi, pencerminan,
 * jumlah titik, posisi arsiran, jumlah sisi), lalu digambar sebagai SVG.
 * Pilihan salah dibuat dengan mengubah tepat satu ciri dari jawaban benar.
 * Generator memakai bilangan acak berbenih, sehingga benih yang sama selalu menghasilkan soal yang sama.
 */

export type Jenis = 'serial' | 'analogi' | 'ketidaksamaan';
export type Tingkat = 'mudah' | 'sedang' | 'sulit';
export const JENIS: Record<Jenis, string> = { serial: 'Serial (deret gambar)', analogi: 'Analogi gambar', ketidaksamaan: 'Ketidaksamaan (gambar yang berbeda)' };
export const TINGKAT: Record<Tingkat, string> = { mudah: 'Mudah', sedang: 'Sedang', sulit: 'Sulit' };

export interface FiguralQ {
	jenis: Jenis;
	tingkat: Tingkat;
	body: string;
	stem: string | null;
	options: string[];
	correct: number;
	explanation: string;
}

type Shape = 'panah' | 'L' | 'poligon';
interface Fig { shape: Shape; rot: number; mirror: boolean; dots: number; shade: number; sides: number }
interface Show { dots: boolean; shade: boolean }

// ---------- Bilangan acak berbenih ----------
function mulberry32(a: number) {
	return () => {
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}
type Rng = () => number;
const pick = <T>(r: Rng, arr: readonly T[]) => arr[Math.floor(r() * arr.length)];
const shuffle = <T>(r: Rng, arr: T[]) => {
	const a = [...arr];
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(r() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
};
const mod = (n: number, m: number) => ((n % m) + m) % m;

// ---------- Gambar ----------
const INK = '#334155';
const ARROW = 'M50 20 L66 38 L56 38 L56 72 L44 72 L44 38 L34 38 Z';
// Bendera: tiang dengan segitiga di satu sisi. Tidak simetris, sehingga hasil pencerminannya jelas berbeda.
const LSHAPE = 'M35 20 L44 20 L44 22 L66 33 L44 44 L44 76 L35 76 Z';
const CORNERS = [[13, 13], [87, 13], [87, 87], [13, 87]] as const;

function polygon(n: number) {
	const pts = Array.from({ length: n }, (_, i) => {
		const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
		return `${(50 + 25 * Math.cos(a)).toFixed(1)},${(47 + 25 * Math.sin(a)).toFixed(1)}`;
	});
	return `<polygon points="${pts.join(' ')}" fill="${INK}"/>`;
}

function cell(f: Fig, show: Show, x = 0, y = 0) {
	let s = `<g transform="translate(${x} ${y})"><rect x="1" y="1" width="98" height="98" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>`;
	if (f.shape === 'poligon') s += polygon(f.sides);
	else {
		const t = `rotate(${f.rot} 50 48)${f.mirror ? ' translate(100 0) scale(-1 1)' : ''}`;
		s += `<path d="${f.shape === 'panah' ? ARROW : LSHAPE}" fill="${INK}" transform="${t}"/>`;
	}
	if (show.dots) {
		const x0 = 50 - ((f.dots - 1) * 9) / 2;
		for (let i = 0; i < f.dots; i++) s += `<circle cx="${x0 + i * 9}" cy="88" r="3.2" fill="${INK}"/>`;
	}
	if (show.shade) {
		CORNERS.forEach(([cx, cy], i) => {
			s += `<circle cx="${cx}" cy="${cy}" r="5.5" fill="${i === f.shade ? INK : '#fff'}" stroke="${INK}" stroke-width="1.8"/>`;
		});
	}
	return s + '</g>';
}

const svg = (w: number, h: number, inner: string) =>
	`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
const blank = (x: number) =>
	`<g transform="translate(${x} 0)"><rect x="1" y="1" width="98" height="98" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 4"/><text x="50" y="62" font-size="34" font-family="Arial, sans-serif" font-weight="700" fill="#64748b" text-anchor="middle">?</text></g>`;
const arrowRight = (x: number) => `<path d="M${x} 50 H${x + 26} M${x + 18} 42 L${x + 26} 50 L${x + 18} 58" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;

const optionSvg = (f: Fig, show: Show) => svg(100, 100, cell(f, show));
function seriesSvg(frames: Fig[], show: Show) {
	const gap = 14;
	const w = (frames.length + 1) * 100 + frames.length * gap;
	return svg(w, 100, frames.map((f, i) => cell(f, show, i * (100 + gap))).join('') + blank(frames.length * (100 + gap)));
}
function analogiSvg(a: Fig, b: Fig, c: Fig, show: Show) {
	return svg(
		570, 100,
		cell(a, show, 0) + arrowRight(112) + cell(b, show, 150) +
		'<line x1="285" y1="12" x2="285" y2="88" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 4"/>' +
		cell(c, show, 320) + arrowRight(432) + blank(470)
	);
}

// ---------- Transformasi di ruang gambar ----------
// Gambar sebuah Fig = putar(rot) setelah cermin(mirror). Mencerminkan gambar yang terlihat
// (terhadap sumbu tegak) membalik arah putaran: M·R(r) = R(−r)·M.
const rotateFig = (f: Fig, deg: number): Fig => ({ ...f, rot: f.rot + deg });
const mirrorFig = (f: Fig): Fig => ({ ...f, rot: -f.rot, mirror: !f.mirror });

// ---------- Deskripsi untuk pembahasan ----------
const ARAH = ['atas', 'kanan atas', 'kanan', 'kanan bawah', 'bawah', 'kiri bawah', 'kiri', 'kiri atas'];
const SUDUT = ['kiri atas', 'kanan atas', 'kanan bawah', 'kiri bawah'];
const SEGI: Record<number, string> = { 3: 'segitiga', 4: 'segi empat', 5: 'segi lima', 6: 'segi enam', 7: 'segi tujuh', 8: 'segi delapan' };
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function describe(f: Fig, show: Show) {
	const parts: string[] = [];
	if (f.shape === 'panah') parts.push(`panah menunjuk ke ${ARAH[mod(f.rot, 360) / 45]}`);
	if (f.shape === 'poligon') parts.push(SEGI[f.sides]);
	if (show.dots) parts.push(`${f.dots} titik`);
	if (show.shade) parts.push(`lingkaran ${SUDUT[f.shade]} diarsir`);
	return parts.join(', ');
}
const putarText = (deg: number) => (Math.abs(deg) === 180 ? 'berputar 180°' : `berputar ${Math.abs(deg)}° ${deg > 0 ? 'searah' : 'berlawanan arah'} jarum jam`);

// ---------- Kunci dan pengecoh ----------
const key = (f: Fig, show: Show) =>
	[f.shape, f.shape === 'poligon' ? f.sides : mod(f.rot, 360), f.shape === 'L' ? f.mirror : '', show.dots ? f.dots : '', show.shade ? f.shade : ''].join('|');

/** Pengecoh: jawaban benar yang diubah tepat satu cirinya. */
function distractors(r: Rng, ans: Fig, show: Show, rules: string[], step = 90, extra: Fig[] = []): Fig[] {
	const pools: Fig[][] = [];
	const v = (patch: Partial<Fig>) => ({ ...ans, ...patch });
	if (ans.shape !== 'poligon' && (rules.includes('putar') || rules.length < 2))
		pools.push([v({ rot: ans.rot + step }), v({ rot: ans.rot - step }), v({ rot: ans.rot + 180 }), v({ rot: ans.rot + 90 }), v({ rot: ans.rot - 45 })]);
	if (ans.shape === 'L') pools.push([v({ mirror: !ans.mirror }), v({ mirror: !ans.mirror, rot: ans.rot + 90 })]);
	if (show.dots) pools.push([v({ dots: ans.dots + 1 }), v({ dots: ans.dots - 1 }), v({ dots: ans.dots + 2 })].filter((f) => f.dots >= 1 && f.dots <= 8));
	if (show.shade) pools.push([v({ shade: mod(ans.shade + 1, 4) }), v({ shade: mod(ans.shade - 1, 4) }), v({ shade: mod(ans.shade + 2, 4) })]);
	if (ans.shape === 'poligon') pools.push([v({ sides: ans.sides + 1 }), v({ sides: ans.sides - 1 })].filter((f) => f.sides >= 3 && f.sides <= 8));
	if (ans.shape !== 'poligon') pools.push([v({ rot: ans.rot + 135 }), v({ rot: ans.rot - 90 })]);

	const seen = new Set([key(ans, show)]);
	const out: Fig[] = [];
	const add = (f: Fig) => {
		const k = key(f, show);
		if (!seen.has(k) && out.length < 4) { seen.add(k); out.push(f); }
	};
	extra.forEach(add);
	const shuffled = pools.map((p) => shuffle(r, p));
	for (let round = 0; out.length < 4 && round < 6; round++) for (const p of shuffled) if (p[round]) add(p[round]);
	return out;
}

function assemble(r: Rng, ans: Fig, wrong: Fig[], show: Show) {
	const all = shuffle(r, [ans, ...wrong]);
	return { options: all.map((f) => optionSvg(f, show)), correct: all.indexOf(ans) };
}

// ---------- Serial ----------
function serial(r: Rng, tingkat: Tingkat): FiguralQ {
	const n = { mudah: 1, sedang: 2, sulit: 3 }[tingkat];
	const rules: string[] = [];
	for (const rule of shuffle(r, ['putar', 'titik', 'arsir', 'sisi', 'cermin'])) {
		if (rules.length >= n) break;
		if (rule === 'sisi' && (rules.includes('putar') || rules.includes('cermin'))) continue;
		if ((rule === 'putar' || rule === 'cermin') && rules.includes('sisi')) continue;
		if (rule === 'cermin' && n === 1) continue; // cermin saja terlalu monoton untuk soal mudah
		// Putar lalu cermin di setiap langkah sama dengan satu pencerminan berulang: gambarnya hanya bolak-balik.
		if ((rule === 'cermin' && rules.includes('putar')) || (rule === 'putar' && rules.includes('cermin'))) continue;
		rules.push(rule);
	}
	const shape: Shape = rules.includes('sisi') ? 'poligon' : rules.includes('cermin') ? 'L' : pick(r, ['panah', 'L'] as const);
	const show: Show = { dots: rules.includes('titik'), shade: rules.includes('arsir') };
	const step = pick(r, [45, 90, -45, -90]);
	const dd = pick(r, [1, -1]);
	const d0 = dd > 0 ? pick(r, [1, 2]) : pick(r, [6, 5]);
	const sdir = pick(r, [1, -1]);
	const s0 = Math.floor(r() * 4);
	const sides0 = pick(r, [3, 4]);
	const r0 = shape === 'poligon' ? 0 : Math.floor(r() * 8) * 45;

	// Setiap langkah: putar dulu, lalu cerminkan gambar yang terlihat (sesuai urutan di pembahasan).
	const next = (f: Fig): Fig => {
		let g = rules.includes('putar') ? rotateFig(f, step) : f;
		if (rules.includes('cermin')) g = mirrorFig(g);
		return {
			...g,
			dots: rules.includes('titik') ? g.dots + dd : g.dots,
			shade: rules.includes('arsir') ? mod(g.shade + sdir, 4) : g.shade,
			sides: rules.includes('sisi') ? g.sides + 1 : g.sides
		};
	};
	const frames: Fig[] = [{ shape, rot: r0, mirror: false, dots: rules.includes('titik') ? d0 : 3, shade: s0, sides: rules.includes('sisi') ? sides0 : 4 }];
	for (let k = 1; k < 4; k++) frames.push(next(frames[k - 1]));
	const ans = next(frames[3]);
	const { options, correct } = assemble(r, ans, distractors(r, ans, show, rules, Math.abs(step)), show);

	const order = ['putar', 'cermin', 'titik', 'arsir', 'sisi'];
	const desc = [...rules].sort((a, b) => order.indexOf(a) - order.indexOf(b)).map((x) =>
		x === 'putar' ? `bangun ${putarText(step)} setiap langkah`
		: x === 'cermin' ? 'bangun dicerminkan (dibalik kiri-kanan) setiap langkah'
		: x === 'titik' ? `jumlah titik ${dd > 0 ? 'bertambah' : 'berkurang'} satu`
		: x === 'arsir' ? `lingkaran yang diarsir berpindah satu sudut ${sdir > 0 ? 'searah' : 'berlawanan arah'} jarum jam`
		: 'jumlah sisi bangun bertambah satu'
	);
	const last = describe(ans, show);
	return {
		jenis: 'serial', tingkat,
		body: 'Perhatikan deret gambar berikut. Gambar yang tepat untuk mengisi tanda tanya adalah ...',
		stem: seriesSvg(frames, show), options, correct,
		explanation: `Pola deret: ${desc.join('; ')}. Gambar kelima mengikuti pola yang sama${last ? ` (${last})` : ''}. Jawaban: ${LETTERS[correct]}.`
	};
}

// ---------- Analogi ----------
function analogi(r: Rng, tingkat: Tingkat): FiguralQ {
	const n = { mudah: 1, sedang: 2, sulit: 3 }[tingkat];
	const ops: string[] = [];
	for (const op of shuffle(r, ['putar', 'cermin', 'titik', 'arsir'])) if (ops.length < n) ops.push(op);
	const shape: Shape = ops.includes('cermin') || r() < 0.5 ? 'L' : 'panah';
	const show: Show = { dots: ops.includes('titik'), shade: ops.includes('arsir') };
	const deg = pick(r, [90, -90, 180, 45, -45]);
	const dd = pick(r, [1, 2, -1]);
	const sd = pick(r, [1, -1, 2]);
	// Operasi diterapkan berurutan pada gambar yang terlihat, sama dengan urutan di pembahasan.
	const T = (f: Fig): Fig =>
		ops.reduce<Fig>((g, op) =>
			op === 'putar' ? rotateFig(g, deg)
			: op === 'cermin' ? mirrorFig(g)
			: op === 'titik' ? { ...g, dots: g.dots + dd }
			: { ...g, shade: mod(g.shade + sd, 4) }, f);
	const base = (): Fig => ({ shape, rot: Math.floor(r() * 8) * 45, mirror: false, dots: dd > 0 ? pick(r, [1, 2, 3]) : pick(r, [3, 4, 5]), shade: Math.floor(r() * 4), sides: 4 });
	const a = base();
	let c = base();
	for (let i = 0; i < 10 && (mod(c.rot, 360) === mod(a.rot, 360) || (show.dots && c.dots === a.dots)); i++) c = base();
	const b = T(a);
	const ans = T(c);
	const { options, correct } = assemble(r, ans, distractors(r, ans, show, ops, Math.abs(deg) === 180 ? 90 : Math.abs(deg), [c]), show);
	const desc = ops.map((x) =>
		x === 'putar' ? `bangun ${putarText(deg)}`
		: x === 'cermin' ? 'bangun dicerminkan (dibalik kiri-kanan)'
		: x === 'titik' ? `jumlah titik ${dd > 0 ? `bertambah ${dd}` : 'berkurang 1'}`
		: `lingkaran yang diarsir berpindah ${Math.abs(sd)} sudut ${sd > 0 ? 'searah' : 'berlawanan arah'} jarum jam`
	);
	return {
		jenis: 'analogi', tingkat,
		body: 'Gambar pertama berubah menjadi gambar kedua. Dengan aturan perubahan yang sama, gambar ketiga berubah menjadi ...',
		stem: analogiSvg(a, b, c, show), options, correct,
		explanation: `Perubahan dari gambar pertama ke gambar kedua: ${desc.join(', lalu ')}. Terapkan perubahan yang sama, dengan urutan yang sama, pada gambar ketiga. Jawaban: ${LETTERS[correct]}.`
	};
}

// ---------- Ketidaksamaan ----------
function ketidaksamaan(r: Rng, tingkat: Tingkat): FiguralQ {
	const body = 'Empat dari lima gambar berikut mengikuti aturan yang sama. Gambar yang berbeda adalah ...';
	const odd = Math.floor(r() * 5);
	let figs: Fig[];
	let show: Show;
	let rule: string;
	if (tingkat === 'mudah') {
		show = { dots: true, shade: false };
		figs = shuffle(r, [3, 4, 5, 6, 7]).map((s) => ({ shape: 'poligon' as Shape, rot: 0, mirror: false, dots: s, shade: 0, sides: s }));
		figs[odd] = { ...figs[odd], dots: figs[odd].dots + (figs[odd].dots >= 7 || r() < 0.5 ? -1 : 1) };
		rule = 'jumlah titik sama dengan jumlah sisi bangun';
	} else if (tingkat === 'sedang') {
		// Jumlah titik hanya pembeda tampilan (1–5, berbeda tiap gambar), bukan bagian aturan.
		show = { dots: true, shade: true };
		const diag = [315, 45, 135, 225]; // panah menunjuk ke sudut kiri atas, kanan atas, kanan bawah, kiri bawah
		figs = Array.from({ length: 5 }, (_, i) => {
			const c = i < 4 ? i : Math.floor(r() * 4);
			return { shape: 'panah' as Shape, rot: diag[c], mirror: false, dots: i + 1, shade: c, sides: 4 };
		});
		figs = shuffle(r, figs);
		figs[odd] = { ...figs[odd], shade: mod(figs[odd].shade + pick(r, [1, 2, 3]), 4) };
		rule = 'lingkaran yang diarsir selalu berada di sudut yang ditunjuk panah (jumlah titik tidak berpengaruh)';
	} else {
		show = { dots: false, shade: false };
		figs = shuffle(r, [0, 45, 90, 135, 180, 225, 270, 315]).slice(0, 5).map((rot) => ({ shape: 'L' as Shape, rot, mirror: false, dots: 0, shade: 0, sides: 4 }));
		figs[odd] = { ...figs[odd], mirror: true };
		rule = 'semuanya bangun yang sama yang hanya diputar, sedangkan satu gambar dicerminkan sehingga tidak bisa diperoleh dengan memutar';
	}
	return {
		jenis: 'ketidaksamaan', tingkat, body, stem: null,
		options: figs.map((f) => optionSvg(f, show)), correct: odd,
		explanation: `Aturannya: ${rule}. Gambar ${LETTERS[odd]} tidak mengikuti aturan tersebut. Jawaban: ${LETTERS[odd]}.`
	};
}

const MAKERS = { serial, analogi, ketidaksamaan };

/** Buat sejumlah soal figural yang tidak kembar satu sama lain. */
export function generateFigural(seed: number, jenis: Jenis | 'campur', tingkat: Tingkat | 'campur', count: number): FiguralQ[] {
	const out: FiguralQ[] = [];
	const seen = new Set<string>();
	for (let i = 0, salt = 0; out.length < count && salt < count * 20; salt++) {
		const r = mulberry32((seed + salt * 7919) >>> 0);
		const j = jenis === 'campur' ? pick(r, ['serial', 'analogi', 'ketidaksamaan'] as const) : jenis;
		const t = tingkat === 'campur' ? pick(r, ['mudah', 'sedang', 'sulit'] as const) : tingkat;
		const q = MAKERS[j](r, t);
		const sig = (q.stem ?? '') + q.options.join('');
		if (seen.has(sig) || new Set(q.options).size !== 5) continue;
		seen.add(sig);
		out.push(q);
		i++;
	}
	return out;
}

/** Simpan soal figural ke bank soal (kategori TIU, topik figural). Soal yang sama persis dilewati. */
export async function saveFigural(qs: FiguralQ[]) {
	const rows = (await db.prepare("SELECT body, options FROM questions WHERE topic = 'figural'").all()) as { body: string; options: string }[];
	// Soal ketidaksamaan tidak punya gambar soal, jadi duplikat dikenali dari teks soal + pilihan jawabannya.
	const existing = new Set(rows.map((r) => r.body + r.options));
	const out: (string | number)[][] = [];
	const now = Date.now();
	for (const q of qs) {
		const stemId = q.stem ? await saveImage(Buffer.from(q.stem)) : null;
		const body = stemId ? `${q.body}\n${imageToken(stemId)}` : q.body;
		const options: { text: string; score: number }[] = [];
		for (let i = 0; i < 5; i++) options.push({ text: imageToken(await saveImage(Buffer.from(q.options[i]))), score: i === q.correct ? 5 : 0 });
		const opts = JSON.stringify(options);
		if (existing.has(body + opts)) continue;
		existing.add(body + opts);
		out.push(['TIU', 'figural', body, opts, q.explanation, now]);
	}
	if (out.length) await insertMany('questions', ['category', 'topic', 'body', 'options', 'explanation', 'created_at'], out);
	return out.length;
}
