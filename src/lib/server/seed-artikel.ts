/**
 * Draf artikel panduan awal. Disimpan sebagai DRAF (belum terbit) agar admin memeriksa
 * dan menyesuaikan dengan ketentuan seleksi tahun berjalan sebelum menerbitkannya.
 */
export const ARTICLE_DRAFTS: { slug: string; title: string; summary: string; content: string }[] = [
	{
		slug: 'cara-menghitung-nilai-skd-cpns',
		title: 'Cara Menghitung Nilai SKD CPNS dan Ambang Batasnya',
		summary: 'Penjelasan sistem penilaian TWK, TIU, dan TKP, nilai maksimal, ambang batas, dan contoh perhitungannya.',
		content: `Seleksi Kompetensi Dasar (SKD) CPNS terdiri atas tiga bagian: **TWK** (Tes Wawasan Kebangsaan), **TIU** (Tes Intelegensia Umum), dan **TKP** (Tes Karakteristik Pribadi). Ketiganya dikerjakan dengan sistem CAT (*Computer Assisted Test*) dalam satu sesi.

## Jumlah soal dan nilai maksimal

| Bagian | Jumlah soal | Cara penilaian | Nilai maksimal |
|---|---|---|---|
| TWK | 30 | Benar 5, salah atau kosong 0 | 150 |
| TIU | 35 | Benar 5, salah atau kosong 0 | 175 |
| TKP | 45 | Setiap pilihan bernilai 1–5 | 225 |
| **Total** | **110** | | **550** |

Waktu pengerjaan seluruhnya 100 menit.

## Ambang batas (passing grade)

Peserta harus mencapai ambang batas **di setiap bagian**, bukan hanya nilai total. Pada seleksi CPNS beberapa tahun terakhir, ambang batas untuk formasi umum adalah:

| Bagian | Ambang batas |
|---|---|
| TWK | 65 |
| TIU | 80 |
| TKP | 166 |

> **Penting:** ambang batas ditetapkan dalam peraturan Menteri PANRB untuk setiap seleksi dan bisa berubah. Formasi khusus (misalnya cumlaude atau disabilitas) juga dapat memiliki ketentuan berbeda. Selalu periksa pengumuman resmi seleksi tahun berjalan.

## Contoh perhitungan

Misalkan seorang peserta menjawab benar 16 soal TWK, 20 soal TIU, dan memperoleh skor TKP 170.

- TWK: 16 × 5 = **80** (lulus, ambang batas 65)
- TIU: 20 × 5 = **100** (lulus, ambang batas 80)
- TKP: **170** (lulus, ambang batas 166)
- Total: 80 + 100 + 170 = **350**

Jika TIU-nya hanya 15 benar (75), peserta **tidak lulus** walaupun nilai totalnya tinggi, karena TIU di bawah 80.

## Hal yang perlu diingat

1. **Tidak ada nilai minus.** Jawaban salah pada TWK dan TIU bernilai 0, sama dengan tidak menjawab. Jadi, jawab semua soal.
2. **TKP tidak punya jawaban salah.** Setiap pilihan bernilai 1–5, sehingga yang dicari adalah pilihan paling tepat.
3. **Lulus ambang batas belum berarti lolos ke SKB.** Peserta yang lulus ambang batas diurutkan berdasarkan nilai total untuk setiap formasi, lalu sejumlah peringkat teratas berhak mengikuti SKB.

Ingin tahu nilaimu saat ini? Coba [simulasi SKD 110 soal](/register) dengan penilaian yang sama, atau pelajari dulu [materi SKD](/materi).`
	},
	{
		slug: 'beda-skd-dan-skb-cpns',
		title: 'Beda SKD dan SKB CPNS: Tahapan, Materi, dan Penilaian',
		summary: 'Perbedaan Seleksi Kompetensi Dasar dan Seleksi Kompetensi Bidang, urutannya, dan cara keduanya menentukan kelulusan.',
		content: `Seleksi CPNS umumnya berjalan dalam tiga tahap: **seleksi administrasi**, **Seleksi Kompetensi Dasar (SKD)**, lalu **Seleksi Kompetensi Bidang (SKB)**. SKD dan SKB sering tertukar, padahal isi dan tujuannya berbeda.

## Perbandingan singkat

| | SKD | SKB |
|---|---|---|
| Kepanjangan | Seleksi Kompetensi Dasar | Seleksi Kompetensi Bidang |
| Tujuan | Mengukur kemampuan dasar yang wajib dimiliki setiap ASN | Mengukur kemampuan sesuai jabatan yang dilamar |
| Materi | TWK, TIU, TKP | Berbeda-beda sesuai jabatan dan instansi |
| Peserta | Semua pelamar yang lulus seleksi administrasi | Peserta dengan peringkat teratas yang lulus ambang batas SKD |
| Bentuk | CAT (tes berbasis komputer) | CAT bidang, dan dapat ditambah wawancara, praktik kerja, psikotes, atau tes fisik |

## SKD: sama untuk semua formasi

Untuk formasi umum, semua pelamar mengerjakan SKD dengan format dan ambang batas yang sama, apa pun jabatan yang dilamar. Karena itu, persiapan SKD bisa dilakukan jauh hari sebelum formasi diumumkan. Penjelasan nilainya ada di artikel [cara menghitung nilai SKD](/panduan/cara-menghitung-nilai-skd-cpns).

## SKB: sesuai jabatan

Materi SKB disusun oleh instansi pembina jabatan. Contohnya, pelamar guru diuji kompetensi bidang pendidikan, sedangkan pelamar pranata komputer diuji bidang teknologi informasi. Rincian materi dan bentuk tesnya diumumkan oleh masing-masing instansi.

## Nilai akhir

Pada seleksi CPNS beberapa tahun terakhir, nilai akhir dihitung dari gabungan nilai SKD dan SKB dengan bobot yang ditetapkan pemerintah (sebelumnya **40% SKD dan 60% SKB**). Peserta kemudian diurutkan per formasi berdasarkan nilai akhir tersebut.

> **Catatan:** bobot dan aturan kelulusan dapat berubah setiap tahun. Pastikan membaca pengumuman resmi seleksi yang sedang berjalan di portal SSCASN dan situs instansi.

## Strategi persiapan

1. Mulai dari **SKD**, karena wajib untuk semua formasi dan menjadi syarat masuk SKB.
2. Kuasai materi dasar per bagian: [materi TWK, TIU, dan TKP](/materi).
3. Latih kecepatan dengan simulasi 110 soal dalam 100 menit.
4. Setelah formasi dipilih, pelajari kisi-kisi SKB dari instansi tujuan.`
	},
	{
		slug: 'tips-mengerjakan-skd-cpns',
		title: 'Tips Mengerjakan SKD CPNS dengan Sistem CAT',
		summary: 'Strategi membagi waktu 100 menit, urutan mengerjakan, dan cara menghadapi soal TWK, TIU, dan TKP.',
		content: `SKD CPNS berisi 110 soal yang harus diselesaikan dalam 100 menit. Artinya rata-rata hanya sekitar **55 detik per soal**. Persiapan materi penting, tetapi strategi saat ujian sering menjadi pembeda.

## 1. Kenali aturan penilaiannya

- Jawaban salah pada TWK dan TIU bernilai **0**, tidak dikurangi. Jangan biarkan ada soal kosong.
- Setiap pilihan TKP bernilai 1–5. Tidak ada jawaban yang bernilai nol.
- Kamu harus lulus ambang batas **di ketiga bagian**. Jangan habiskan waktu di satu bagian saja.

## 2. Atur waktu

Contoh pembagian waktu yang bisa disesuaikan dengan kekuatanmu:

| Bagian | Jumlah soal | Perkiraan waktu |
|---|---|---|
| TKP | 45 | ±30 menit |
| TWK | 30 | ±25 menit |
| TIU | 35 | ±40 menit |
| Cadangan | | ±5 menit |

> **Tips:** banyak peserta mendahulukan bagian yang paling dikuasai untuk membangun kepercayaan diri, lalu menyisakan waktu terbanyak untuk TIU yang butuh hitungan.

## 3. Gunakan tanda ragu

Sistem CAT menyediakan daftar nomor soal. Jika satu soal memakan lebih dari 1,5 menit, pilih jawaban sementara, tandai ragu, lalu lanjutkan. Kembali ke soal itu setelah semua soal terjawab.

## 4. Strategi per bagian

- **TWK:** baca kata kunci pertanyaan, misalnya pasal, tahun, atau tokoh. Soal hafalan bisa dijawab cepat, sehingga waktunya bisa dipakai untuk soal analisis.
- **TIU:** kerjakan dulu soal yang cepat (sinonim, antonim, analogi), lalu soal hitungan. Untuk pilihan angka yang berjauhan, cukup perkirakan.
- **TKP:** pilih jawaban yang **tetap melayani, sesuai aturan, dan memberi solusi**. Hindari pilihan yang menolak, menunda, atau melempar tanggung jawab. Pelajari polanya di [strategi menjawab TKP](/materi/strategi-menjawab-tkp).

## 5. Latihan dengan kondisi yang sama

Kecepatan hanya terbentuk dari latihan. Kerjakan simulasi lengkap 110 soal dalam 100 menit, lalu pelajari pembahasan dan topik yang paling sering salah. Coba [contoh soal per topik](/soal) atau [daftar gratis](/register) untuk simulasi dengan penilaian seperti CAT BKN.`
	}
];
