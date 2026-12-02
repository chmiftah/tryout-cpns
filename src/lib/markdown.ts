/** Renderer markdown minimal (heading, list, bold, italic, paragraf) dengan escaping HTML. */
const esc = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const inline = (s: string) =>
	esc(s)
		.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
		.replace(/\*(.+?)\*/g, '<em>$1</em>')
		.replace(/`(.+?)`/g, '<code>$1</code>');

export function renderMarkdown(src: string): string {
	const out: string[] = [];
	let list: 'ul' | 'ol' | null = null;
	let para: string[] = [];
	const flushPara = () => {
		if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`);
		para = [];
	};
	const closeList = () => {
		if (list) out.push(`</${list}>`);
		list = null;
	};
	for (const raw of src.split('\n')) {
		const line = raw.trimEnd();
		let m;
		if (!line.trim()) {
			flushPara();
			closeList();
		} else if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
			flushPara();
			closeList();
			const level = Math.min(m[1].length + 1, 4);
			out.push(`<h${level}>${inline(m[2])}</h${level}>`);
		} else if ((m = line.match(/^\s*[-*]\s+(.*)$/)) || (m = line.match(/^\s*\d+\.\s+(.*)$/))) {
			flushPara();
			const kind = /^\s*\d+\./.test(line) ? 'ol' : 'ul';
			if (list !== kind) {
				closeList();
				out.push(`<${kind}>`);
				list = kind;
			}
			out.push(`<li>${inline(m[1])}</li>`);
		} else {
			closeList();
			para.push(line.trim());
		}
	}
	flushPara();
	closeList();
	return out.join('\n');
}

export function escapeHtml(s: string) {
	return esc(s);
}
