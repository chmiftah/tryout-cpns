<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	const fmt = (n: number) => n.toLocaleString('id-ID');

	const format = [
		{ code: 'TWK', name: 'Tes Wawasan Kebangsaan', n: 30, max: 150, pg: 65, rule: 'Benar 5, salah/kosong 0' },
		{ code: 'TIU', name: 'Tes Intelegensia Umum', n: 35, max: 175, pg: 80, rule: 'Benar 5, salah/kosong 0' },
		{ code: 'TKP', name: 'Tes Karakteristik Pribadi', n: 45, max: 225, pg: 166, rule: 'Tiap opsi bernilai 1–5' }
	];

	const features = [
		{ title: 'Simulasi seperti CAT BKN', text: 'Waktu 100 menit, daftar nomor soal, tandai ragu-ragu, dan jawaban dikumpulkan otomatis saat waktu habis.' },
		{ title: 'Penilaian sesuai aturan', text: 'Nilai tiap bagian dihitung otomatis dan dibandingkan dengan batas lulus.' },
		{ title: 'Pembahasan setiap soal', text: 'Kunci jawaban, skor setiap pilihan TKP, dan penjelasan singkat.' },
		{ title: 'Saran belajar', text: 'Setelah latihan, aplikasi menunjukkan topik terlemah beserta materinya.' },
		{ title: 'Riwayat dan peringkat', text: 'Lihat perkembangan nilaimu dan posisimu di antara peserta lain.' },
		{ title: 'Ramah untuk semua', text: 'Bisa di HP, huruf bisa diperbesar, dan jawaban tetap tersimpan walau sinyal putus.' }
	];

	const faqs = [
		{ q: 'Apakah tryout ini gratis?', a: 'Ya. Kamu cukup membuat akun untuk mengerjakan latihan, membaca materi, dan menyimpan riwayat nilai.' },
		{ q: 'Bagaimana nilai dihitung?', a: 'TWK dan TIU bernilai 5 untuk jawaban benar dan 0 untuk salah atau kosong. Setiap pilihan TKP bernilai 1–5. Kamu dinyatakan lulus jika nilai ketiga bagian mencapai batas lulus (TWK 65, TIU 80, TKP 166).' },
		{ q: 'Apakah soalnya sama setiap kali mengerjakan?', a: 'Tidak. Soal diambil acak dari bank soal dan urutan pilihan jawaban juga diacak setiap kali latihan.' },
		{ q: 'Bagaimana jika koneksi terputus saat ujian?', a: 'Jawaban disimpan di perangkat dan dikirim ulang otomatis saat sinyal kembali. Kamu juga bisa melanjutkan dari beranda selama waktunya belum habis.' },
		{ q: 'Apakah aplikasi ini resmi dari BKN?', a: 'Bukan. Ini platform latihan mandiri yang mengikuti format dan aturan penilaian SKD.' }
	];

	const groups = $derived(
		(['TWK', 'TIU', 'TKP'] as const).map((cat) => ({ cat, list: data.materials.filter((m) => m.category === cat) }))
	);
	const groupName = { TWK: 'Wawasan Kebangsaan', TIU: 'Kemampuan Umum', TKP: 'Sikap Kerja' } as const;
</script>

<svelte:head>
	<title>TryoutCPNS — Latihan SKD CPNS</title>
	<meta
		name="description"
		content="Latihan SKD CPNS gratis dengan format CAT BKN: 110 soal, 100 menit, penilaian sesuai batas lulus, pembahasan, materi, dan kuis."
	/>
</svelte:head>

<!-- ======= Hero ======= -->
<section class="hero">
	<div class="wrap hero-grid">
		<div>
			<h1>Latihan SKD CPNS dengan format ujian yang sebenarnya.</h1>
			<p class="lead">
				Kerjakan latihan Wawasan Kebangsaan, Kemampuan Umum, dan Sikap Kerja dalam simulasi seperti CAT BKN.
				Nilai dihitung otomatis dan setiap soal punya pembahasan.
			</p>
			<div class="cta">
				<a class="btn lg" href="/register">Daftar gratis</a>
				<a class="btn lg secondary" href="/login">Masuk</a>
			</div>
			<p class="facts">{fmt(data.stats.questions)} soal &middot; {fmt(data.stats.materials)} materi &middot; {fmt(data.stats.users)} peserta terdaftar</p>
		</div>

		<div class="format panel">
			<table>
				<caption>Format SKD &middot; 110 soal &middot; 100 menit</caption>
				<thead>
					<tr><th>Bagian</th><th class="num">Soal</th><th class="num">Maks.</th><th class="num">Batas lulus</th></tr>
				</thead>
				<tbody>
					{#each format as f (f.code)}
						<tr>
							<th scope="row"><span class="badge {f.code}">{f.code}</span> {f.name}</th>
							<td class="num">{f.n}</td>
							<td class="num">{f.max}</td>
							<td class="num"><b>{f.pg}</b></td>
						</tr>
					{/each}
				</tbody>
			</table>
			<p class="small muted note">Lulus jika ketiga bagian mencapai batasnya. Nilai maksimal 550.</p>
		</div>
	</div>
</section>

<!-- ======= Fitur ======= -->
<section id="fitur" class="wrap section">
	<h2>Yang kamu dapat</h2>
	<div class="features">
		{#each features as f (f.title)}
			<div class="feature">
				<h3>{f.title}</h3>
				<p>{f.text}</p>
			</div>
		{/each}
	</div>
</section>

<!-- ======= Cara penilaian ======= -->
<section id="penilaian" class="band">
	<div class="wrap section">
		<h2>Cara penilaian</h2>
		<div class="rules">
			{#each format as f (f.code)}
				<div class="rule {f.code}">
					<strong>{f.name}</strong>
					<span>{f.rule}</span>
					<span>Batas lulus <b>{f.pg}</b> dari {f.max}</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ======= Materi ======= -->
{#if data.materials.length}
	<section id="materi" class="wrap section">
		<h2>Materi belajar</h2>
		<p class="muted intro">Ringkasan per topik, masing-masing dengan kuis 5 soal.</p>
		<div class="mat-grid">
			{#each groups as g (g.cat)}
				{#if g.list.length}
					<div>
						<h3 class={g.cat}>{groupName[g.cat]}</h3>
						<ol>
							{#each g.list as m (m.title)}<li>{m.title}</li>{/each}
						</ol>
					</div>
				{/if}
			{/each}
		</div>
	</section>
{/if}

<!-- ======= FAQ ======= -->
<section id="faq" class="band">
	<div class="wrap section narrow">
		<h2>Pertanyaan umum</h2>
		<div class="faq">
			{#each faqs as f (f.q)}
				<details>
					<summary>{f.q}</summary>
					<p>{f.a}</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<!-- ======= Ajakan ======= -->
<section class="wrap section">
	<div class="final">
		<div>
			<h2>Mulai latihan pertamamu</h2>
			<p class="muted">Gratis. Buat akun dalam satu menit.</p>
		</div>
		<a class="btn lg" href="/register">Daftar gratis</a>
	</div>
</section>

<footer class="wrap foot">
	<span><b>TryoutCPNS</b> &middot; platform latihan mandiri, tidak berafiliasi dengan BKN atau KemenPAN-RB.</span>
	<nav><a href="/login">Masuk</a><a href="/register">Daftar</a></nav>
</footer>

<style>
	.wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
	.section { padding: 64px 24px; }
	.narrow { max-width: 760px; }
	.band { background: var(--surface); border-block: 1px solid var(--border); }
	h2 { font-size: clamp(1.4rem, 2.6vw, 1.75rem); margin-bottom: 24px; }
	.btn.lg { padding: 12px 22px; font-size: 1rem; }

	/* Hero */
	.hero { padding: 64px 0 56px; border-bottom: 1px solid var(--border); background: var(--surface); }
	.hero-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 56px; align-items: center; }
	.hero h1 { font-size: clamp(2rem, 4.2vw, 3rem); line-height: 1.12; letter-spacing: -0.03em; margin: 0 0 18px; }
	.lead { font-size: 1.1rem; color: var(--muted); max-width: 54ch; margin: 0 0 28px; line-height: 1.6; }
	.cta { display: flex; gap: 10px; flex-wrap: wrap; }
	.facts { margin: 22px 0 0; font-size: 0.9rem; color: var(--muted); }

	.format { padding: 20px 22px; }
	.format table { font-size: 0.92rem; }
	.format caption { text-align: left; font-weight: 700; padding-bottom: 12px; }
	.format th, .format td { padding: 11px 0; }
	.format thead th { font-size: 0.75rem; }
	.format tbody th { font-weight: 500; text-transform: none; letter-spacing: 0; font-size: 0.92rem; color: var(--text); }
	.num { text-align: right; font-variant-numeric: tabular-nums; }
	.note { margin: 12px 0 0; }

	/* Fitur */
	.features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px 40px; }
	.feature { border-top: 2px solid var(--text); padding-top: 14px; }
	.feature h3 { font-size: 1rem; margin-bottom: 6px; }
	.feature p { margin: 0; color: var(--muted); font-size: 0.95rem; line-height: 1.55; }

	/* Penilaian */
	.rules { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
	.rule { --c: var(--primary); display: flex; flex-direction: column; gap: 6px; padding: 18px; border: 1px solid var(--border); border-left: 3px solid var(--c); border-radius: 8px; background: var(--bg); }
	.rule.TWK { --c: var(--twk); }
	.rule.TIU { --c: var(--tiu); }
	.rule.TKP { --c: var(--tkp); }
	.rule span { color: var(--muted); font-size: 0.92rem; }
	.rule b { color: var(--text); }

	/* Materi */
	.intro { margin: -14px 0 24px; }
	.mat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
	.mat-grid h3 { font-size: 1rem; padding-bottom: 10px; border-bottom: 2px solid currentColor; }
	.mat-grid h3.TWK { color: var(--twk); }
	.mat-grid h3.TIU { color: var(--tiu); }
	.mat-grid h3.TKP { color: var(--tkp); }
	.mat-grid ol { padding-left: 20px; margin: 0; display: grid; gap: 8px; color: var(--text); }

	/* FAQ */
	.faq { border-top: 1px solid var(--border); }
	details { border-bottom: 1px solid var(--border); }
	summary { cursor: pointer; list-style: none; padding: 18px 0; font-weight: 600; display: flex; justify-content: space-between; gap: 16px; }
	summary::-webkit-details-marker { display: none; }
	summary::after { content: '+'; color: var(--muted); font-weight: 400; font-size: 1.3rem; line-height: 1; }
	details[open] summary::after { content: '−'; }
	details p { margin: 0 0 18px; color: var(--muted); line-height: 1.6; }

	/* Ajakan */
	.final { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; padding: 32px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); }
	.final h2 { margin: 0 0 4px; }
	.final p { margin: 0; }

	.foot { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding-top: 24px; padding-bottom: 40px; border-top: 1px solid var(--border); font-size: 0.88rem; color: var(--muted); }
	.foot nav { display: flex; gap: 16px; }

	@media (max-width: 900px) {
		.hero-grid { grid-template-columns: 1fr; gap: 32px; }
		.features, .rules, .mat-grid { grid-template-columns: 1fr 1fr; }
	}
	@media (max-width: 600px) {
		.hero { padding-top: 36px; }
		.section { padding: 48px 16px; }
		.wrap { padding: 0 16px; }
		.features, .rules, .mat-grid { grid-template-columns: 1fr; }
		.cta .btn { flex: 1 1 100%; }
		.final { padding: 22px; }
		.final .btn { width: 100%; }
	}
</style>
