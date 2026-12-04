import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { getSessionUser, SESSION_COOKIE } from '#lib/server/auth.ts';

const PUBLIC = ['/', '/login', '/register', '/lupa-sandi'];

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = await getSessionUser(event.cookies.get(SESSION_COOKIE));
	const path = event.url.pathname;

	// Request file (favicon.ico, robots.txt, dll.) jangan diarahkan ke login.
	const isFile = /\.[a-z0-9]+$/i.test(path);
	// Gambar soal boleh diakses tanpa login agar bisa di-cache browser dan CDN.
	const isImage = path.startsWith('/gambar/');
	// Materi terbuka untuk umum (dan mesin pencari).
	const isPublicMateri = /^\/(materi|soal|panduan|formasi)(\/|$)/.test(path);
	if (!event.locals.user && !PUBLIC.includes(path) && !isFile && !isImage && !isPublicMateri) {
		redirect(303, `/login?next=${encodeURIComponent(path)}`);
	}
	// Setelah kata sandi direset admin, user wajib membuat kata sandi baru dulu.
	if (event.locals.user?.mustChangePassword && !path.startsWith('/profil') && path !== '/logout' && !isFile) {
		redirect(303, '/profil?wajib=1#password');
	}
	if (path.startsWith('/admin') && event.locals.user?.role !== 'admin') {
		redirect(303, '/dashboard');
	}
	const response = await resolve(event);
	// Header keamanan dasar.
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('X-Frame-Options', 'DENY');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
	return response;
};
