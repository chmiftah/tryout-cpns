/**
 * Renderer markdown minimal dengan escaping HTML.
 * Mendukung: heading (#), daftar (- / 1.), tebal, miring, kode, tautan [teks](url), paragraf,
 * tabel (| a | b | dengan baris pemisah |---|) dan kotak tips (> teks).
 */
const esc = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Tautan [teks](url): hanya http(s) atau alamat di situs ini. Tautan keluar dibuka di tab baru. */
const link = (_: string, text: string, href: string) =>
	href.startsWith('/')
		? `<a href="${href}">${text}</a>`
		: `<a href="${href}" target="_blank" rel="noopener nofollow">${text}</a>`;

const inline = (s: string) =>
	esc(s)
		.replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/(?!\/))[^\s)]+)\)/g, link)
		.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
		.replace(/\*(.+?)\*/g, '<em>$1</em>')
		.replace(/`(.+?)`/g, '<code>$1</code>');

const cells = (line: string) =>
	line
		.trim()
		.replace(/^\|/, '')
		.replace(/\|$/, '')
		.split('|')
		.map((c) => c.trim());

export function renderMarkdown(src: string): string {
	const out: string[] = [];
	let list: 'ul' | 'ol' | null = null;
	let para: string[] = [];
	let quote: string[] = [];
	let table: string[][] | null = null;

	const flushPara = () => {
		if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`);
		para = [];
	};
	const closeList = () => {
		if (list) out.push(`</${list}>`);
		list = null;
	};
	const flushQuote = () => {
		if (quote.length) out.push(`<blockquote>${quote.map((q) => `<p>${inline(q)}</p>`).join('')}</blockquote>`);
		quote = [];
	};
	const flushTable = () => {
		if (!table) return;
		const [head, ...body] = table;
		out.push(
			`<div class="table-wrap"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body
				.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
				.join('')}</tbody></table></div>`
		);
		table = null;
	};
	const flushAll = () => {
		flushPara();
		closeList();
		flushQuote();
		flushTable();
	};

	for (const raw of src.split('\n')) {
		const line = raw.trimEnd();
		let m;
		if (!line.trim()) {
			flushAll();
		} else if (/^\s*\|.*\|\s*$/.test(line)) {
			flushPara();
			closeList();
			flushQuote();
			if (/^\s*\|[\s:|-]+\|\s*$/.test(line)) continue; // baris pemisah |---|
			(table ??= []).push(cells(line));
		} else if ((m = line.match(/^\s*>\s?(.*)$/))) {
			flushPara();
			closeList();
			flushTable();
			quote.push(m[1]);
		} else if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
			flushAll();
			const level = Math.min(m[1].length + 1, 4);
			out.push(`<h${level}>${inline(m[2])}</h${level}>`);
		} else if ((m = line.match(/^\s*[-*]\s+(.*)$/)) || (m = line.match(/^\s*\d+\.\s+(.*)$/))) {
			flushPara();
			flushQuote();
			flushTable();
			const kind = /^\s*\d+\./.test(line) ? 'ol' : 'ul';
			if (list !== kind) {
				closeList();
				out.push(`<${kind}>`);
				list = kind;
			}
			out.push(`<li>${inline(m[1])}</li>`);
		} else {
			closeList();
			flushQuote();
			flushTable();
			para.push(line.trim());
		}
	}
	flushAll();
	return out.join('\n');
}

export function escapeHtml(s: string) {
	return esc(s);
}
