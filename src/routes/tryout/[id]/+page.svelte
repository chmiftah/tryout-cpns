<script lang="ts">
	import ExamView from '#lib/components/ExamView.svelte';
	import { CATEGORY_INFO, type CategoryKey } from '#lib/categories.ts';
	import { fmtWib, fmtWibTime } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const isQuiz = $derived(data.attempt.kind === 'quiz');
	let starting = $state(false);
</script>

<svelte:head><title>{data.attempt.title} · TryoutCPNS</title></svelte:head>

{#if data.prep}
	<div class="prep-wrap">
		<div class="card prep">
			<span class="badge">{isQuiz ? 'Kuis singkat' : data.attempt.kind === 'review' ? 'Latihan soal salah' : data.event ? 'Tryout Akbar' : 'Latihan ujian'}</span>
			<h1>{data.attempt.title}</h1>
			<p class="lead">Baca petunjuk di bawah ini dulu. <strong>Waktu belum berjalan</strong> sampai kamu menekan tombol Mulai.</p>

			<div class="facts">
				<div><span class="big">{data.total}</span><span>soal</span></div>
				<div><span class="big">{data.durationMin}</span><span>menit</span></div>
			</div>

			{#if data.event}
				{@const left = Math.max(0, Math.floor((data.event.ends_at - Date.now()) / 60_000))}
				<div class="ev-note">
					<strong>Tryout akbar hanya bisa dikerjakan satu kali.</strong>
					Pengerjaan ditutup pukul {fmtWibTime(data.event.ends_at)}{#if left < data.durationMin}, jadi waktumu tinggal <b>{left} menit</b> jika mulai sekarang{/if}.
					Nilai dan peringkat diumumkan {fmtWib(data.event.results_at)}.
				</div>
			{/if}

			<ul class="cats">
				{#each Object.entries(data.count) as [cat, n] (cat)}
					{#if n > 0}
						{@const c = CATEGORY_INFO[cat as CategoryKey]}
						<li>
							<span class="badge {cat}">{cat}</span>
							<div><strong>{c.name}</strong> · {n} soal<br /><span class="small muted">{c.desc}</span></div>
						</li>
					{/if}
				{/each}
			</ul>

			<h2>Cara mengerjakan</h2>
			<ol class="howto">
				<li><strong>Ketuk salah satu pilihan</strong> (A sampai E) untuk menjawab. Jawaban langsung tersimpan.</li>
				<li>Pakai tombol <strong>Berikutnya →</strong> dan <strong>← Sebelumnya</strong> untuk pindah soal.</li>
				<li>Belum yakin? Tekan <strong>Tandai ragu</strong>, lalu kembali lagi nanti lewat daftar soal.</li>
				<li>Huruf terlalu kecil? Tekan <strong>A+</strong> di pojok kanan soal.</li>
				<li>Kalau internet putus, <strong>tetap lanjutkan</strong>. Jawaban dikirim otomatis saat sinyal kembali.</li>
				<li>Setelah selesai, tekan <strong>Selesai &amp; kumpulkan</strong> di bawah daftar soal (atau di soal terakhir). Jika waktu habis, jawaban dikumpulkan otomatis.</li>
			</ol>

			{#if !isQuiz}
				<p class="note small">Penilaian: jawaban benar Wawasan Kebangsaan & Kemampuan Umum bernilai 5, salah atau kosong 0. Setiap pilihan Sikap Kerja bernilai 1–5. Tidak ada pengurangan nilai, jadi <strong>jawab semua soal</strong>.</p>
			{/if}

			<form method="POST" action="?/begin" onsubmit={() => (starting = true)}>
				<button class="btn go" disabled={starting}>{starting ? 'Menyiapkan soal…' : 'Saya siap, mulai sekarang'}</button>
			</form>
			<a class="later" href={isQuiz ? '/belajar' : data.attempt.kind === 'review' ? '/soal-salah' : data.event ? `/akbar/${data.event.id}` : '/tryout'}>Nanti saja</a>
		</div>
	</div>
{:else}
	<ExamView attempt={data.attempt} items={data.items} remainingMs={data.remainingMs} />
{/if}

<style>
	.ev-note { margin: 0 0 16px; padding: 12px 14px; border-radius: 10px; background: var(--primary-soft); border: 1px solid color-mix(in srgb, var(--primary) 30%, var(--border)); font-size: 0.92rem; }
	.ev-note strong { display: block; margin-bottom: 2px; }
	.prep-wrap { min-height: 100vh; display: grid; place-items: start center; padding: 32px 16px; }
	.prep { max-width: 620px; width: 100%; padding: 28px; }
	h1 { margin: 12px 0 6px; font-size: 1.7rem; }
	.lead { font-size: 1.05rem; margin: 0 0 20px; }
	.facts { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
	.facts div { display: flex; align-items: baseline; gap: 8px; padding: 14px 16px; border-radius: 12px; background: var(--surface-2); }
	.big { font-size: 2rem; font-weight: 800; }
	.cats { list-style: none; padding: 0; margin: 0 0 20px; display: grid; gap: 10px; }
	.cats li { display: flex; gap: 12px; align-items: flex-start; }
	.cats .badge { margin-top: 3px; }
	h2 { font-size: 1.1rem; margin: 8px 0 10px; }
	.howto { padding-left: 22px; margin: 0 0 16px; display: grid; gap: 8px; font-size: 1rem; }
	.note { padding: 10px 12px; border-radius: 10px; background: var(--primary-soft); margin: 0 0 20px; }
	.go { width: 100%; padding: 16px; font-size: 1.1rem; border-radius: 12px; }
	.later { display: block; text-align: center; margin-top: 14px; color: var(--muted); }
</style>
