export const fmtDate = (ms: number) =>
	new Date(ms).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export const fmtDuration = (ms: number) => {
	const s = Math.max(0, Math.round(ms / 1000));
	const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
	const pad = (n: number) => String(n).padStart(2, '0');
	return h ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
};

/** Durasi singkat yang mudah dibaca: "45 dtk", "2 mnt 10 dtk", "1 jam 5 mnt". */
export const fmtShort = (ms: number) => {
	const s = Math.max(0, Math.round(ms / 1000));
	if (s < 60) return `${s} dtk`;
	const m = Math.floor(s / 60);
	if (m < 60) return s % 60 ? `${m} mnt ${s % 60} dtk` : `${m} mnt`;
	return `${Math.floor(m / 60)} jam ${m % 60} mnt`;
};

/** Rupiah tanpa desimal: "Rp49.000". */
export const fmtRp = (n: number) => 'Rp' + Math.round(n).toLocaleString('id-ID');

/** Tanggal saja: "30 Des 2026". */
export const fmtDay = (ms: number) => new Date(ms).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

/** Jadwal tryout akbar selalu dalam WIB, agar sama untuk semua peserta. */
const WIB = 'Asia/Jakarta';
export const fmtWibDate = (ms: number) =>
	new Date(ms).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: WIB });
export const fmtWibTime = (ms: number) =>
	new Date(ms).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: WIB }) + ' WIB';
export const fmtWib = (ms: number) =>
	new Date(ms).toLocaleString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: WIB }) + ' WIB';
/** Nilai untuk <input type="datetime-local"> dalam WIB. */
export const toWibInput = (ms: number) => new Date(ms + 7 * 3600_000).toISOString().slice(0, 16);
/** Kebalikan toWibInput. */
export const fromWibInput = (v: string) => (v ? Date.parse(v + ':00+07:00') : NaN);

/** Premium selamanya disimpan sebagai tanggal yang sangat jauh (1 Jan 2200). */
export const LIFETIME_UNTIL = 7258118400000;
export const isLifetime = (until: number | null | undefined) => (until ?? 0) >= LIFETIME_UNTIL;
