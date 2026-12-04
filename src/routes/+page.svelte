<script lang="ts">
	import { onMount } from 'svelte';
	import OfficerScene from '#lib/components/landing/OfficerScene.svelte';
	import { ROLES } from '#lib/components/landing/roles.ts';
	import TryArt from '#lib/components/landing/TryArt.svelte';
	import ScoreArt from '#lib/components/landing/ScoreArt.svelte';
	import FeatureArt from '#lib/components/landing/FeatureArt.svelte';
	import SectionArt from '#lib/components/landing/SectionArt.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	const fmt = (n: number) => n.toLocaleString('id-ID');

	// ---------- Hero: tokoh jabatan ----------
	let selected = $state(0);
	let touched = $state(false);
	const role = $derived(ROLES[selected]);
	onMount(() => {
		// Bergilir otomatis sampai pengunjung memilih sendiri.
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce) return;
		const t = setInterval(() => {
			if (!touched && !document.hidden) selected = (selected + 1) % ROLES.length;
		}, 3200);
		return () => clearInterval(t);
	});
	// Bar ajakan di layar kecil: tampil setelah hero lewat, sembunyi lagi di bagian ajakan akhir.
	let showSticky = $state(false);
	onMount(() => {
		const hero = document.querySelector('.hero');
		const final = document.querySelector('.final-wrap');
		if (!hero || !final) return;
		let pastHero = false, atFinal = false;
		const io = new IntersectionObserver((entries) => {
			for (const e of entries) {
				if (e.target === hero) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
				if (e.target === final) atFinal = e.isIntersecting;
			}
			showSticky = pastHero && !atFinal;
		});
		io.observe(hero);
		io.observe(final);
		return () => io.disconnect();
	});
	const pick = (i: number) => {
		touched = true;
		selected = i;
	};

	// ---------- Coba satu soal ----------
	type Sample = { cat: 'TWK' | 'TIU' | 'TKP'; label: string; body: string; options: { text: string; score: number }[]; explanation: string };
	const SAMPLES: Sample[] = [
		{
			cat: 'TWK', label: 'Wawasan Kebangsaan',
			body: 'Lembaga yang berwenang menguji undang-undang terhadap Undang-Undang Dasar adalah ...',
			options: [
				{ text: 'Mahkamah Agung', score: 0 }, { text: 'Mahkamah Konstitusi', score: 5 }, { text: 'Komisi Yudisial', score: 0 },
				{ text: 'DPR', score: 0 }, { text: 'MPR', score: 0 }
			],
			explanation: 'Pasal 24C ayat (1): Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir untuk menguji undang-undang terhadap UUD. MA menguji peraturan di bawah undang-undang.'
		},
		{
			cat: 'TIU', label: 'Kemampuan Umum',
			body: 'Bilangan selanjutnya dari deret 2, 6, 12, 20, 30, ... adalah ...',
			options: [{ text: '36', score: 0 }, { text: '40', score: 0 }, { text: '42', score: 5 }, { text: '44', score: 0 }, { text: '48', score: 0 }],
			explanation: 'Selisihnya +4, +6, +8, +10, sehingga berikutnya +12 → 30 + 12 = 42.'
		},
		{
			cat: 'TKP', label: 'Sikap Kerja',
			body: 'Seorang warga datang ke loket Anda 5 menit sebelum jam layanan berakhir dengan berkas yang belum lengkap. Sikap Anda ...',
			options: [
				{ text: 'Menolak karena jam layanan hampir habis', score: 1 },
				{ text: 'Meminta warga kembali besok tanpa penjelasan', score: 2 },
				{ text: 'Menerima berkas dan memprosesnya walau belum lengkap', score: 3 },
				{ text: 'Menjelaskan berkas yang kurang dan memberikan daftar persyaratan agar besok bisa langsung diproses', score: 5 },
				{ text: 'Meminta rekan lain yang melayani', score: 4 }
			],
			explanation: 'Pelayanan prima: tetap melayani dengan ramah, memberi solusi dan informasi yang jelas tanpa melanggar prosedur. Di TKP setiap pilihan punya nilai 1–5.'
		}
	];
	let tab = $state(0);
	let answers = $state<(number | null)[]>([null, null, null]);
	const sample = $derived(SAMPLES[tab]);
	const chosen = $derived(answers[tab]);
	const best = $derived(Math.max(...sample.options.map((o) => o.score)));
	const L = ['A', 'B', 'C', 'D', 'E'];

	// ---------- Kalkulator nilai ----------
	const PARTS = [
		{ code: 'TWK', name: 'Wawasan Kebangsaan', n: 30, max: 150, pg: 65, step: 5, rule: 'Benar 5, salah atau kosong 0' },
		{ code: 'TIU', name: 'Kemampuan Umum', n: 35, max: 175, pg: 80, step: 5, rule: 'Benar 5, salah atau kosong 0' },
		{ code: 'TKP', name: 'Sikap Kerja', n: 45, max: 225, pg: 166, step: 1, rule: 'Tiap pilihan bernilai 1–5' }
	] as const;
	let scores = $state([70, 85, 160]);
	const total = $derived(scores.reduce((a, b) => a + b, 0));
	const allPass = $derived(PARTS.every((p, i) => scores[i] >= p.pg));
	const short = $derived(PARTS.map((p, i) => Math.max(0, p.pg - scores[i])));

	const features = [
		{ art: 'sim', title: 'Simulasi seperti CAT BKN', text: 'Waktu 100 menit, daftar nomor soal, tandai ragu, dan jawaban terkumpul otomatis saat waktu habis.' },
		{ art: 'analisis', title: 'Analisis pengerjaan', text: 'Lihat waktu per soal, topik terlemah, kebiasaan mengganti jawaban, dan posisimu dibanding peserta lain.' },
		{ art: 'ulang', title: 'Latih soal yang salah', text: 'Soal yang pernah salah dikumpulkan dan diulang sampai kamu benar dua kali berturut-turut.' },
		{ art: 'flash', title: 'Flashcard hafalan', text: 'Pasal UUD, tanggal sejarah, dan kosakata dengan pengulangan berjarak agar tidak mudah lupa.' },
		{ art: 'akbar', title: 'Tryout akbar terjadwal', text: 'Ujian serentak dengan peserta lain, nilai dan peringkat diumumkan bersama.' },
		{ art: 'materi', title: 'Materi dan kuis', text: 'Ringkasan per topik dengan kuis 5 soal, lengkap dengan pembahasan.' }
	] as const;

	const faqs = [
		{ q: 'Apakah tryout ini gratis?', a: 'Ya, kamu bisa mendaftar dan berlatih gratis: paket latihan gratis, materi, kuis, pembahasan, dan analisis. Paket tryout tertentu dan beberapa fitur tambahan khusus Premium, dibuka dengan kode Premium.' },
		{ q: 'Bagaimana nilai dihitung?', a: 'TWK dan TIU bernilai 5 untuk jawaban benar dan 0 untuk salah atau kosong. Setiap pilihan TKP bernilai 1–5. Kamu lulus ambang batas jika nilai ketiga bagian mencapai batasnya (TWK 65, TIU 80, TKP 166).' },
		{ q: 'Apakah SKD sama untuk semua formasi?', a: 'Untuk formasi umum, ya: semua peserta mengerjakan TWK, TIU, dan TKP dengan ambang batas yang sama. Setelah lulus SKD, seleksi berikutnya (SKB) menyesuaikan instansi dan jabatan yang dilamar.' },
		{ q: 'Bagaimana jika koneksi terputus saat ujian?', a: 'Jawaban disimpan di perangkat dan dikirim ulang otomatis saat sinyal kembali. Kamu juga bisa melanjutkan dari beranda selama waktunya belum habis.' },
		{ q: 'Apakah aplikasi ini resmi dari BKN?', a: 'Bukan. Ini platform latihan mandiri yang mengikuti format dan aturan penilaian SKD.' }
	];

	const groups = $derived(
		(['TWK', 'TIU', 'TKP'] as const).map((cat) => ({ cat, list: data.materials.filter((m) => m.category === cat) }))
	);
	const groupName = { TWK: 'Wawasan Kebangsaan', TIU: 'Kemampuan Umum', TKP: 'Sikap Kerja' } as const;
</script>

<Seo
	title="TryoutCPNS — Latihan SKD CPNS"
	description="Latihan SKD CPNS dengan format CAT BKN: simulasi 110 soal 100 menit, penilaian sesuai ambang batas, pembahasan, analisis, flashcard, dan materi."
	url={`${data.origin}/`}
	jsonLd={[{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'TryoutCPNS', url: `${data.origin}/`, inLanguage: 'id' }]}
/>

<!-- ======= Hero ======= -->
<section class="hero">
	<div class="wrap hero-grid">
		<div class="copy">
			<span class="eyebrow">Tryout SKD CPNS</span>
			<h1>Formasi boleh beda, ujiannya tetap <span class="mark">SKD</span>.</h1>
			<p class="lead">
				Latihan persis seperti hari ujian: 110 soal dalam 100 menit, dinilai dengan ambang batas BKN.
				Setelahnya, kamu tahu jawaban yang benar dan bagian yang perlu diperbaiki.
			</p>
			<div class="cta">
				<a class="btn lg" href="/register">Mulai latihan gratis</a>
				<a class="btn lg secondary" href="#coba">Coba 1 soal dulu</a>
			</div>
			<ul class="assure">
				<li>Gratis, tanpa kartu kredit</li>
				<li>Daftar cukup dengan email</li>
				<li>Langsung bisa latihan</li>
			</ul>
			<dl class="facts">
				<div><dt>Soal di bank soal</dt><dd>{fmt(data.stats.questions)}</dd></div>
				<div><dt>Materi belajar</dt><dd>{fmt(data.stats.materials)}</dd></div>
				<div><dt>Peserta terdaftar</dt><dd>{fmt(data.stats.users)}</dd></div>
			</dl>
		</div>

		<div class="stage">
			<div class="scene">
				<OfficerScene bind:selected onpick={pick} />
			</div>
			<div class="role-cap">
				<button class="nav" onclick={() => pick((selected + ROLES.length - 1) % ROLES.length)} aria-label="Jabatan sebelumnya">
					<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
				</button>
				<div class="cap" aria-live="polite">
					<strong>{role.title}</strong>
					<span>{role.desc}</span>
				</div>
				<button class="nav" onclick={() => pick((selected + 1) % ROLES.length)} aria-label="Jabatan berikutnya">
					<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
				</button>
			</div>
		</div>
	</div>
</section>

<!-- ======= Format SKD ======= -->
<section class="format-band">
	<div class="wrap format-row">
		{#each PARTS as p (p.code)}
			<div class="fmt {p.code}">
				<span class="badge {p.code}">{p.code}</span>
				<div>
					<strong>{p.name}</strong>
					<span>{p.n} soal · maks. {p.max} · ambang batas <b>{p.pg}</b></span>
				</div>
			</div>
		{/each}
		<div class="fmt total"><strong>110 soal · 100 menit</strong><span>Nilai maksimal 550</span></div>
	</div>
</section>

<!-- ======= Coba satu soal ======= -->
<section id="coba" class="wrap section">
	<div class="sec-head">
		<span class="eyebrow">Coba sekarang, tanpa daftar</span>
		<h2>Seperti apa soal SKD?</h2>
		<p class="muted">Pilih bagian, jawab, lalu lihat pembahasannya. Di TKP tidak ada jawaban salah, tapi nilainya berbeda.</p>
	</div>

	<div class="try">
		<div class="try-side">
			<div class="try-tabs" role="tablist" aria-label="Bagian soal">
				{#each SAMPLES as s, i (s.cat)}
					<button role="tab" aria-selected={tab === i} class:on={tab === i} class={s.cat} onclick={() => (tab = i)}>
						<span class="badge {s.cat}">{s.cat}</span>{s.label}
						{#if answers[i] !== null}<i class="done" aria-label="sudah dijawab"></i>{/if}
					</button>
				{/each}
			</div>
			<div class="try-art"><TryArt cat={sample.cat} answered={chosen !== null} /></div>
		</div>

		<div class="q-card">
			<p class="q-body">{sample.body}</p>
			<div class="opts">
				{#each sample.options as o, i (i)}
					{@const isBest = o.score === best}
					<button
						class="opt"
						class:picked={chosen === i}
						class:right={chosen !== null && isBest}
						class:wrong={chosen === i && !isBest}
						disabled={chosen !== null}
						onclick={() => (answers[tab] = i)}
					>
						<span class="letter">{L[i]}</span>
						<span class="text">{o.text}</span>
						{#if chosen !== null}<span class="pts">{o.score}</span>{/if}
					</button>
				{/each}
			</div>

			{#if chosen !== null}
				{@const got = sample.options[chosen].score}
				<div class="verdict" class:good={got === best}>
					<strong>
						{#if sample.cat === 'TKP'}Nilaimu {got} dari {best}.{:else if got === best}Benar, +5 poin.{:else}Belum tepat, 0 poin.{/if}
					</strong>
					<p>{sample.explanation}</p>
					<div class="verdict-cta">
						<a class="btn" href="/register">Lanjut latihan 110 soal</a>
						<button class="linkbtn" onclick={() => (answers[tab] = null)}>Ulangi soal ini</button>
						{#if tab < SAMPLES.length - 1}<button class="linkbtn" onclick={() => tab++}>Soal {SAMPLES[tab + 1].cat} →</button>{/if}
					</div>
				</div>
			{/if}
		</div>
	</div>
</section>

<!-- ======= Kalkulator nilai ======= -->
<section id="penilaian" class="band">
	<div class="wrap section">
		<div class="sec-head">
			<span class="eyebrow">Ambang batas SKD</span>
			<h2>Apakah nilaimu sudah cukup?</h2>
			<p class="muted">Geser nilai tiap bagian. Kamu lulus ambang batas hanya jika ketiganya mencapai batas, walau totalnya tinggi.</p>
		</div>

		<div class="calc">
			<div class="sliders">
				{#each PARTS as p, i (p.code)}
					{@const ok = scores[i] >= p.pg}
					<div class="sl {p.code}">
						<div class="sl-top">
							<label for="sl-{p.code}"><span class="badge {p.code}">{p.code}</span> {p.name}</label>
							<output for="sl-{p.code}"><b>{scores[i]}</b> / {p.max}</output>
						</div>
						<div class="track">
							<input id="sl-{p.code}" type="range" min="0" max={p.max} step={p.step} bind:value={scores[i]} style="--pct:{(scores[i] / p.max) * 100}%" />
							<i class="pg" style="left:{(p.pg / p.max) * 100}%" title="Ambang batas {p.pg}"></i>
						</div>
						<div class="sl-foot">
							<span class="small muted">{p.rule}</span>
							<span class="state" class:ok>{ok ? `Lolos batas ${p.pg}` : `Kurang ${p.pg - scores[i]} dari ${p.pg}`}</span>
						</div>
					</div>
				{/each}
			</div>

			<div class="result" class:pass={allPass}>
				<div class="score-art"><ScoreArt parts={PARTS.map((p, i) => ({ code: p.code, max: p.max, pg: p.pg, value: scores[i] }))} /></div>
				<span class="eyebrow">Hasil</span>
				<div class="big"><b>{total}</b><span>/ 550</span></div>
				<strong class="status">{allPass ? 'Lulus ambang batas' : 'Belum lulus ambang batas'}</strong>
				<p>
					{#if allPass}
						Ketiga bagian sudah mencapai batas. Di seleksi sebenarnya, peserta yang lulus diurutkan berdasarkan nilai total untuk lanjut ke SKB.
					{:else}
						Masih kurang di
						{PARTS.filter((_, i) => short[i] > 0).map((p) => `${p.code} (${short[PARTS.indexOf(p)]} poin)`).join(', ')}.
						Nilai bagian lain yang tinggi tidak bisa menutupinya.
					{/if}
				</p>
				<a class="btn" href="/register">Ukur nilai aslimu</a>
			</div>
		</div>
	</div>
</section>

<!-- ======= Fitur ======= -->
<section id="fitur" class="wrap section">
	<div class="sec-head">
		<span class="eyebrow">Fitur</span>
		<h2>Bukan sekadar latihan soal</h2>
	</div>
	<div class="features">
		{#each features as f (f.title)}
			<div class="feature">
				<div class="art"><FeatureArt kind={f.art} /></div>
				<h3>{f.title}</h3>
				<p>{f.text}</p>
			</div>
		{/each}
	</div>
</section>

<!-- ======= Materi ======= -->
{#if data.materials.length}
	<section id="materi" class="band">
		<div class="wrap section mat-layout">
			<div class="mat-side">
				<div class="sec-head">
					<span class="eyebrow">Materi belajar</span>
					<h2>{data.materials.length} materi, masing-masing dengan kuis</h2>
					<p class="muted">Ringkasan per topik yang bisa dibaca dalam beberapa menit, lalu langsung diuji dengan kuis 5 soal. Pasal dan istilah penting juga tersedia sebagai flashcard.</p>
					<a class="btn secondary mat-all" href="/materi">Baca materinya gratis →</a>
				</div>
				<div class="head-art"><SectionArt kind="materi" /></div>
			</div>
			<div class="mat-list">
				{#each groups as g (g.cat)}
					{#if g.list.length}
						<div class="mat {g.cat}">
							<div class="mat-head">
								<h3><span class="badge {g.cat}">{g.cat}</span> {groupName[g.cat]}</h3>
								<span class="small muted">{g.list.length} materi</span>
							</div>
							<ol>
								{#each g.list as m, i (m.title)}<li><a href="/materi/{m.slug}"><span class="no">{i + 1}</span>{m.title}</a></li>{/each}
							</ol>
						</div>
					{/if}
				{/each}
			</div>
		</div>
	</section>
{/if}

<!-- ======= Gratis & Premium ======= -->
<section id="harga" class="wrap section">
	<div class="sec-head center">
		<span class="eyebrow">Coba gratis</span>
		<h2>Mulai gratis, upgrade kalau sudah yakin</h2>
		<p class="muted">Akun gratis sudah cukup untuk merasakan simulasi SKD lengkap dengan pembahasannya. Premium membuka seluruh paket dan fitur latihan tambahan.</p>
	</div>
	<div class="plans">
		<div class="plan free">
			<div class="plan-top">
				<h3>Gratis</h3>
				<div class="price"><b>Rp0</b><span>selamanya</span></div>
				<p>Untuk mencoba dan mengukur kemampuan awal.</p>
			</div>
			<ul class="ticks">
				<li>{data.packages.free ? `${data.packages.free} paket latihan gratis` : 'Paket latihan gratis'} format CAT BKN</li>
				<li>Pembahasan setiap soal dan analisis pengerjaan</li>
				<li>{data.stats.materials} materi belajar dengan kuis</li>
				<li>Flashcard dek gratis</li>
				<li>Peringkat dan tryout akbar gratis</li>
			</ul>
			<a class="btn lg plan-btn" href="/register">Daftar gratis sekarang</a>
			<span class="plan-note">Tanpa kartu kredit. Tidak ada tagihan otomatis.</span>
		</div>
		<div class="plan pro">
			<div class="plan-top">
				<h3>Premium <span class="pill">Sekali bayar</span></h3>
				<div class="price">
					{#if data.price}<b>{'Rp' + fmt(data.price)}</b><span>berlaku selamanya</span>{:else}<b>Sekali bayar</b><span>berlaku selamanya</span>{/if}
				</div>
				<p>Untuk latihan intensif sampai hari ujian.</p>
			</div>
			<ul class="ticks">
				<li>Semua yang ada di paket Gratis</li>
				<li>{data.packages.paid ? `${data.packages.paid} paket tryout Premium` : 'Semua paket tryout Premium'}</li>
				<li>Latih ulang soal yang pernah salah</li>
				<li>Semua dek flashcard</li>
				<li>Tryout akbar Premium</li>
			</ul>
			<a class="btn lg secondary plan-btn" href="/register">Daftar dulu, upgrade kapan saja</a>
			<span class="plan-note">Premium dibuka dengan kode setelah kamu punya akun.</span>
		</div>
	</div>
</section>

<!-- ======= FAQ ======= -->
<section id="faq" class="wrap section faq-grid">
	<div class="faq-side">
		<div class="sec-head">
			<span class="eyebrow">FAQ</span>
			<h2>Pertanyaan umum</h2>
			<p class="muted">Belum menemukan jawabannya? Setelah mendaftar, tombol bantuan WhatsApp tersedia di setiap halaman.</p>
		</div>
		<div class="faq-art"><SectionArt kind="faq" /></div>
	</div>
	<div class="faq">
		{#each faqs as f (f.q)}
			<details>
				<summary>{f.q}</summary>
				<p>{f.a}</p>
			</details>
		{/each}
	</div>
</section>

<!-- ======= Ajakan ======= -->
<section class="wrap final-wrap">
	<div class="final">
		<div>
			<h2>Mulai dari satu latihan hari ini</h2>
			<p>Gratis. Buat akun dalam satu menit, lalu kerjakan latihan pertamamu.</p>
			<a class="btn-on" href="/register">Daftar gratis</a>
		</div>
		<div class="cta-art"><SectionArt kind="cta" /></div>
	</div>
</section>

<!-- Ajakan menempel di layar kecil, muncul setelah melewati hero -->
<div class="sticky-cta" class:show={showSticky} aria-hidden={!showSticky}>
	<div>
		<strong>Coba gratis</strong>
		<span>Tanpa kartu kredit</span>
	</div>
	<a class="btn" href="/register" tabindex={showSticky ? 0 : -1}>Daftar gratis</a>
</div>

<footer class="wrap foot">
	<span><b>TryoutCPNS</b> &middot; platform latihan mandiri, tidak berafiliasi dengan BKN atau KemenPAN-RB.</span>
	<nav><a href="/materi">Materi SKD</a><a href="/soal">Contoh soal</a><a href="/panduan">Panduan</a><a href="/login">Masuk</a><a href="/register">Daftar</a></nav>
</footer>

<style>
	.wrap { max-width: 1160px; margin: 0 auto; padding: 0 24px; }
	.section { padding: 72px 24px; }
	.narrow { max-width: 780px; }
	.band { background: var(--surface); border-block: 1px solid var(--border); }
	.btn.lg { padding: 13px 24px; font-size: 1rem; }
	.eyebrow { display: inline-block; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--primary); }
	.sec-head { max-width: 640px; margin-bottom: 30px; }
	.sec-head h2 { font-size: clamp(1.5rem, 2.8vw, 2rem); margin: 6px 0 8px; letter-spacing: -0.02em; }
	.sec-head p { margin: 0; line-height: 1.6; }

	/* ---------- Hero ---------- */
	.hero { padding: 56px 0 40px; background: var(--surface); border-bottom: 1px solid var(--border); overflow: hidden; }
	.hero-grid { display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr); gap: 48px; align-items: center; }
	.hero h1 { font-size: clamp(2.1rem, 4.4vw, 3.3rem); line-height: 1.08; letter-spacing: -0.035em; margin: 12px 0 18px; }
	.mark { color: var(--primary); position: relative; white-space: nowrap; }
	.mark::after { content: ''; position: absolute; left: -2px; right: -2px; bottom: 0.06em; height: 0.22em; background: var(--primary-soft); z-index: -1; border-radius: 3px; }
	.lead { font-size: 1.08rem; color: var(--muted); max-width: 52ch; margin: 0 0 28px; line-height: 1.65; }
	.cta { display: flex; gap: 10px; flex-wrap: wrap; }
	.facts { display: flex; gap: 0; margin: 32px 0 0; }
	.facts div { display: flex; flex-direction: column-reverse; padding: 0 22px; border-left: 1px solid var(--border); }
	.facts div:first-child { padding-left: 0; border-left: 0; }
	.facts dt { font-size: 0.8rem; color: var(--muted); }
	.facts dd { margin: 0; font-size: 1.5rem; font-weight: 800; font-variant-numeric: tabular-nums; }

	.stage { display: flex; flex-direction: column; gap: 14px; }
	.scene { margin: -10px -10px 0; }
	.role-cap { display: flex; align-items: center; gap: 12px; max-width: 460px; margin: 0 auto; width: 100%; }
	.cap { flex: 1; min-width: 0; text-align: center; display: flex; flex-direction: column; gap: 2px; }
	.cap strong { font-size: 1.05rem; }
	.cap span { font-size: 0.9rem; color: var(--muted); }
	.nav {
		flex: none; width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; cursor: pointer;
		border: 1px solid var(--border); background: var(--surface); color: var(--text);
	}
	.nav:hover { border-color: var(--primary); color: var(--primary); }

	/* ---------- Format ---------- */
	.format-band { border-bottom: 1px solid var(--border); background: var(--bg); }
	.format-row { display: grid; grid-template-columns: repeat(4, 1fr); }
	.fmt { display: flex; align-items: center; gap: 12px; padding: 20px 18px; border-left: 1px solid var(--border); }
	.fmt:first-child { border-left: 0; padding-left: 0; }
	.fmt > div, .fmt.total { display: flex; flex-direction: column; }
	.fmt.total { align-items: flex-start; justify-content: center; }
	.fmt strong { font-size: 0.95rem; }
	.fmt span:not(.badge) { font-size: 0.82rem; color: var(--muted); }
	.fmt b { color: var(--text); }

	/* ---------- Coba soal ---------- */
	.try { display: grid; grid-template-columns: 320px minmax(0, 1fr); gap: 22px; align-items: start; }
	.try > * { min-width: 0; }
	.try-side { display: flex; flex-direction: column; gap: 10px; }
	.try-art { margin: 6px -6px 0; }
	.score-art { margin: -6px -8px 4px; }
	.try-tabs { display: flex; flex-direction: column; gap: 8px; }
	.try-tabs button {
		display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 12px; cursor: pointer; text-align: left;
		font: inherit; font-weight: 600; font-size: 0.92rem; border: 1px solid var(--border); background: var(--surface); color: var(--text);
	}
	.try-tabs button.on { border-color: var(--primary); box-shadow: inset 3px 0 0 var(--primary); }
	.done { margin-left: auto; width: 8px; height: 8px; border-radius: 50%; background: var(--success); }
	.q-card { padding: 24px; border: 1px solid var(--border); border-radius: 16px; background: var(--surface); }
	.q-body { margin: 0 0 18px; font-size: 1.1rem; font-weight: 600; line-height: 1.55; }
	.opts { display: grid; gap: 8px; }
	.opt {
		display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 12px; cursor: pointer; text-align: left;
		font: inherit; font-size: 0.97rem; border: 1px solid var(--border); background: var(--bg); color: var(--text); transition: border-color 0.15s, background 0.15s;
	}
	.opt:not(:disabled):hover { border-color: var(--primary); background: var(--primary-soft); }
	.opt:disabled { cursor: default; }
	.letter { flex: none; width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center; font-weight: 700; font-size: 0.85rem; background: var(--surface); border: 1px solid var(--border); }
	.text { flex: 1; }
	.pts { flex: none; font-size: 0.8rem; font-weight: 700; color: var(--muted); padding: 2px 8px; border-radius: 6px; background: var(--surface); border: 1px solid var(--border); }
	.opt.right { border-color: var(--success); background: var(--success-soft); }
	.opt.right .letter { background: var(--success); color: #fff; border-color: var(--success); }
	.opt.wrong { border-color: var(--danger); background: var(--danger-soft); }
	.opt.wrong .letter { background: var(--danger); color: #fff; border-color: var(--danger); }
	.opt.picked:not(.wrong):not(.right) { border-color: var(--primary); }
	.verdict { margin-top: 16px; padding: 16px; border-radius: 12px; background: var(--warning-soft); }
	.verdict.good { background: var(--success-soft); }
	.verdict strong { font-size: 1.02rem; }
	.verdict p { margin: 6px 0 12px; line-height: 1.6; color: var(--text); font-size: 0.95rem; }
	.verdict-cta { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
	.linkbtn { background: none; border: 0; padding: 0; font: inherit; font-weight: 600; color: var(--primary); cursor: pointer; }

	/* ---------- Kalkulator ---------- */
	.calc { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 20px; align-items: stretch; }
	.sliders { display: grid; gap: 14px; }
	.sl { --c: var(--primary); padding: 16px 18px; border: 1px solid var(--border); border-radius: 14px; background: var(--bg); }
	.sl.TWK { --c: var(--twk); }
	.sl.TIU { --c: var(--tiu); }
	.sl.TKP { --c: var(--tkp); }
	.sl-top, .sl-foot { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
	.sl-top label { margin: 0; font-weight: 600; display: flex; align-items: center; gap: 8px; }
	output { font-variant-numeric: tabular-nums; color: var(--muted); }
	output b { font-size: 1.3rem; color: var(--text); }
	.track { position: relative; margin: 12px 0 10px; }
	input[type='range'] {
		-webkit-appearance: none; appearance: none; width: 100%; height: 8px; border-radius: 8px; margin: 0; padding: 0; border: 0;
		background: linear-gradient(to right, var(--c) var(--pct), var(--surface-2) var(--pct));
		outline: none; cursor: pointer;
	}
	input[type='range']::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; border-radius: 50%; background: var(--surface); border: 3px solid var(--c); box-shadow: 0 1px 3px rgb(0 0 0 / 0.2); }
	input[type='range']::-moz-range-thumb { width: 18px; height: 18px; border-radius: 50%; background: var(--surface); border: 3px solid var(--c); }
	input[type='range']:focus-visible::-webkit-slider-thumb { outline: 3px solid var(--primary-soft); }
	.pg { position: absolute; top: -5px; width: 2px; height: 18px; background: var(--text); pointer-events: none; transform: translateX(-1px); }
	.state { font-size: 0.82rem; font-weight: 700; color: var(--danger); }
	.state.ok { color: var(--success); }
	.result { display: flex; flex-direction: column; gap: 6px; padding: 24px; border-radius: 16px; background: var(--danger-soft); border: 1px solid color-mix(in srgb, var(--danger) 30%, var(--border)); }
	.result.pass { background: var(--success-soft); border-color: color-mix(in srgb, var(--success) 30%, var(--border)); }
	.big { display: flex; align-items: baseline; gap: 6px; margin-top: 4px; }
	.big b { font-size: 3.2rem; line-height: 1; font-variant-numeric: tabular-nums; letter-spacing: -0.03em; }
	.big span { color: var(--muted); font-weight: 600; }
	.status { font-size: 1.1rem; color: var(--danger); }
	.result.pass .status { color: var(--success); }
	.result p { margin: 4px 0 14px; color: var(--text); line-height: 1.6; font-size: 0.95rem; }
	.result .btn { align-self: flex-start; margin-top: auto; }

	/* ---------- Fitur ---------- */
	.features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
	.feature { padding: 22px; border: 1px solid var(--border); border-radius: 16px; background: var(--surface); transition: border-color 0.15s, transform 0.15s; }
	.feature:hover { border-color: color-mix(in srgb, var(--primary) 45%, var(--border)); transform: translateY(-2px); }
	.feature .art { height: 176px; margin: -6px -6px 16px; padding: 6px 0; border-radius: 12px; background: var(--bg); overflow: hidden; }
	.feature h3 { font-size: 1.02rem; margin: 0 0 6px; }
	.feature p { margin: 0; color: var(--muted); font-size: 0.93rem; line-height: 1.6; }

	/* ---------- Materi ---------- */
	.mat-layout { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 40px; align-items: center; }
	.mat-side .sec-head { margin-bottom: 8px; }
	.head-art { max-width: 400px; }
	.mat-list { display: grid; gap: 12px; }
	.mat { --c: var(--primary); padding: 16px 18px; border-radius: 14px; border: 1px solid var(--border); border-left: 4px solid var(--c); background: var(--bg); }
	.mat.TWK { --c: var(--twk); }
	.mat.TIU { --c: var(--tiu); }
	.mat.TKP { --c: var(--tkp); }
	.mat-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 10px; }
	.mat h3 { font-size: 1rem; margin: 0; display: flex; align-items: center; gap: 8px; }
	.mat ol { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 6px; }
	.mat li { display: inline-flex; align-items: center; gap: 7px; padding: 5px 11px 5px 5px; border-radius: 999px; background: var(--surface); border: 1px solid var(--border); font-size: 0.88rem; font-weight: 500; }
	.mat li a { display: inline-flex; align-items: center; gap: 7px; color: inherit; text-decoration: none !important; }
	.mat li:has(a:hover) { border-color: var(--c); }
	.mat-all { margin-top: 16px; }
	.mat .no { width: 20px; height: 20px; border-radius: 50%; display: grid; place-items: center; font-size: 0.72rem; font-weight: 700; color: var(--c); background: color-mix(in srgb, var(--c) 12%, var(--surface)); }

	/* ---------- Hero: jaminan ---------- */
	.assure { list-style: none; display: flex; flex-wrap: wrap; gap: 6px 18px; padding: 0; margin: 16px 0 0; font-size: 0.88rem; color: var(--muted); }
	.assure li { display: inline-flex; align-items: center; gap: 6px; }
	.assure li::before, .ticks li::before {
		content: ''; flex: none; width: 16px; height: 16px; border-radius: 50%;
		background: var(--success-soft) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 8.2l2.3 2.3 4.7-4.9' fill='none' stroke='%2316a34a' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/16px no-repeat;
	}

	/* ---------- Gratis & Premium ---------- */
	.sec-head.center { margin-left: auto; margin-right: auto; text-align: center; }
	.plans { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; max-width: 880px; margin: 0 auto; }
	.plan { display: flex; flex-direction: column; padding: 28px; border-radius: 18px; border: 1px solid var(--border); background: var(--surface); }
	.plan.free { border: 2px solid var(--primary); box-shadow: 0 12px 30px -18px color-mix(in srgb, var(--primary) 60%, transparent); }
	.plan-top h3 { display: flex; align-items: center; gap: 8px; font-size: 1.1rem; margin: 0 0 10px; }
	.price { display: flex; align-items: baseline; gap: 8px; }
	.price b { font-size: 2.2rem; letter-spacing: -0.03em; line-height: 1.1; font-variant-numeric: tabular-nums; }
	.price span { color: var(--muted); font-weight: 600; font-size: 0.92rem; }
	.plan-top p { margin: 6px 0 0; color: var(--muted); font-size: 0.93rem; }
	.ticks { list-style: none; padding: 18px 0 0; margin: 18px 0 22px; border-top: 1px solid var(--border); display: grid; gap: 10px; font-size: 0.94rem; }
	.ticks li { display: flex; gap: 10px; align-items: flex-start; line-height: 1.45; }
	.ticks li::before { margin-top: 2px; }
	.plan-btn { margin-top: auto; width: 100%; }
	.plan-note { margin-top: 10px; text-align: center; font-size: 0.82rem; color: var(--muted); }

	/* ---------- Ajakan menempel (layar kecil) ---------- */
	.sticky-cta { display: none; }
	@media (max-width: 760px) {
		.sticky-cta {
			position: fixed; left: 12px; right: 12px; bottom: 12px; z-index: 40;
			display: flex; align-items: center; justify-content: space-between; gap: 12px;
			padding: 10px 10px 10px 16px; border-radius: 14px; border: 1px solid var(--border);
			background: var(--surface); box-shadow: 0 10px 30px -10px rgb(17 24 39 / 0.35);
			transform: translateY(140%); transition: transform 0.25s ease; pointer-events: none;
		}
		.sticky-cta.show { transform: none; pointer-events: auto; }
		.sticky-cta div { display: flex; flex-direction: column; line-height: 1.25; }
		.sticky-cta strong { font-size: 0.95rem; }
		.sticky-cta span { font-size: 0.8rem; color: var(--muted); }
		.foot { padding-bottom: 96px; }
	}
	@media (prefers-reduced-motion: reduce) { .sticky-cta { transition: none; } }

	/* ---------- FAQ ---------- */
	.faq-grid { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); gap: 48px; align-items: start; }
	.faq-art { max-width: 340px; margin-top: 8px; }
	.faq { border-top: 1px solid var(--border); }
	details { border-bottom: 1px solid var(--border); }
	summary { cursor: pointer; list-style: none; padding: 18px 0; font-weight: 600; display: flex; justify-content: space-between; gap: 16px; }
	summary::-webkit-details-marker { display: none; }
	summary::after { content: '+'; color: var(--muted); font-weight: 400; font-size: 1.3rem; line-height: 1; }
	details[open] summary::after { content: '−'; }
	details p { margin: 0 0 18px; color: var(--muted); line-height: 1.65; }

	/* ---------- Ajakan ---------- */
	.final-wrap { padding-bottom: 56px; }
	.final {
		position: relative; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr); align-items: center; gap: 28px;
		padding: 36px 40px; border-radius: 20px; background: var(--primary); color: var(--primary-ink); overflow: hidden;
	}
	.cta-art { margin: -30px -20px -44px 0; }
	.final h2 { margin: 0 0 6px; font-size: clamp(1.4rem, 2.6vw, 1.8rem); }
	.final p { margin: 0; opacity: 0.85; }
	.btn-on { display: inline-block; margin-top: 20px; padding: 13px 26px; border-radius: 10px; font-weight: 700; background: var(--primary-ink); color: var(--primary); text-decoration: none !important; }
	.btn-on:hover { opacity: 0.92; }

	.foot { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding-top: 24px; padding-bottom: 40px; border-top: 1px solid var(--border); font-size: 0.88rem; color: var(--muted); }
	.foot nav { display: flex; gap: 16px; }

	@media (max-width: 960px) {
		.hero-grid { grid-template-columns: 1fr; gap: 28px; }
		.format-row { grid-template-columns: 1fr 1fr; }
		.fmt:nth-child(3) { border-left: 0; padding-left: 0; }
		.fmt { border-top: 1px solid var(--border); }
		.fmt:nth-child(-n + 2) { border-top: 0; }
		.try { grid-template-columns: 1fr; }
		.try-tabs { flex-direction: row; overflow-x: auto; }
		.try-tabs button { flex: 1 0 auto; }
		.try-art { max-width: 340px; width: 100%; align-self: center; }
		.score-art { max-width: 380px; align-self: center; width: 100%; }
		.calc { grid-template-columns: 1fr; }
		.features { grid-template-columns: 1fr 1fr; }
		.mat-layout { grid-template-columns: 1fr; gap: 16px; }
		.head-art { max-width: 340px; margin: 0 auto; }
		.faq-grid { grid-template-columns: 1fr; gap: 20px; }
		.faq-art { display: none; }
		.final { grid-template-columns: 1fr; }
		.cta-art { max-width: 320px; justify-self: center; margin: 0 auto -40px; }
	}
	@media (max-width: 600px) {
		.hero { padding-top: 32px; }
		.section { padding: 52px 16px; }
		.wrap { padding: 0 16px; }
		.cta .btn { flex: 1 1 100%; justify-content: center; }
		.facts div { padding: 0 14px; }
		.facts dd { font-size: 1.25rem; }
		.format-row { grid-template-columns: 1fr; }
		.fmt { border-left: 0 !important; padding-left: 0 !important; border-top: 1px solid var(--border) !important; }
		.fmt:first-child { border-top: 0 !important; }
		.try-tabs button { padding: 10px 12px; font-size: 0.85rem; }
		.q-card { padding: 18px; }
		.try-art { display: none; }
		.feature .art { height: 140px; }
		.cta-art { max-width: 260px; }
		.features { grid-template-columns: 1fr; }
		.plans { grid-template-columns: 1fr; }
		.plan { padding: 22px; }
		.final { padding: 26px 22px; }
		.btn-on { width: 100%; text-align: center; }
	}
</style>
