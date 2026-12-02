/**
 * Materi versi 3: materi lama diperkaya + materi baru sesuai kisi-kisi SKD.
 * Dipasang sekali lewat seed (meta seed_version = 3).
 */

export interface MaterialSeed {
	category: 'TWK' | 'TIU' | 'TKP';
	topic: string;
	slug: string;
	title: string;
	sort: number;
	summary: string;
	content: string;
}

/** Isi baru untuk materi yang sudah ada (berdasarkan slug). */
export const REWRITES: Record<string, { summary: string; content: string }> = {
	'sejarah-pancasila': {
		summary: 'BPUPKI, usulan dasar negara, Piagam Jakarta, hingga pengesahan PPKI.',
		content: `## Lini masa perumusan

| Tanggal | Peristiwa |
|---|---|
| 29 April 1945 | BPUPKI dibentuk, diketuai dr. K.R.T. Radjiman Wedyodiningrat |
| 29 Mei – 1 Juni 1945 | Sidang I BPUPKI membahas dasar negara |
| 1 Juni 1945 | Pidato Ir. Soekarno memperkenalkan nama *Pancasila* (Hari Lahir Pancasila) |
| 22 Juni 1945 | Panitia Sembilan menghasilkan **Piagam Jakarta** |
| 10 – 17 Juli 1945 | Sidang II BPUPKI membahas rancangan UUD |
| 7 Agustus 1945 | PPKI dibentuk, diketuai Soekarno dengan wakil Moh. Hatta |
| 18 Agustus 1945 | PPKI mengesahkan UUD 1945 beserta rumusan Pancasila |

## Usulan dasar negara di Sidang I BPUPKI

- **Muhammad Yamin (29 Mei):** peri kebangsaan, peri kemanusiaan, peri ketuhanan, peri kerakyatan, kesejahteraan rakyat.
- **Soepomo (31 Mei):** persatuan, kekeluargaan, keseimbangan lahir dan batin, musyawarah, keadilan rakyat.
- **Soekarno (1 Juni):** kebangsaan Indonesia, internasionalisme atau perikemanusiaan, mufakat atau demokrasi, kesejahteraan sosial, ketuhanan yang berkebudayaan. Soekarno juga menawarkan **Trisila** (sosio-nasionalisme, sosio-demokrasi, ketuhanan) dan **Ekasila** (gotong royong).

## Panitia Sembilan dan Piagam Jakarta

Panitia Sembilan diketuai Soekarno, beranggotakan Moh. Hatta, A.A. Maramis, Abikoesno Tjokrosoejoso, Abdul Kahar Muzakkir, H. Agus Salim, Achmad Soebardjo, K.H. Wahid Hasjim, dan Muhammad Yamin.

Sila pertama dalam Piagam Jakarta berbunyi *"Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya"*. Menjelang sidang PPKI 18 Agustus 1945, Moh. Hatta menyampaikan keberatan dari wakil Indonesia bagian timur dan bermusyawarah dengan tokoh Islam, sehingga sila pertama menjadi **"Ketuhanan Yang Maha Esa"** demi persatuan.

## Kedudukan Pancasila

- **Dasar negara**: rumusan resminya ada di alinea keempat Pembukaan UUD 1945.
- **Ideologi negara** dan **pandangan hidup bangsa**.
- **Sumber dari segala sumber hukum negara.**
- Tata urutan dan rumusan resmi dibakukan lewat Instruksi Presiden Nomor 12 Tahun 1968. Hari Lahir Pancasila ditetapkan lewat Keputusan Presiden Nomor 24 Tahun 2016.

## Lambang setiap sila

| Sila | Lambang |
|---|---|
| 1. Ketuhanan Yang Maha Esa | Bintang |
| 2. Kemanusiaan yang adil dan beradab | Rantai |
| 3. Persatuan Indonesia | Pohon beringin |
| 4. Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan | Kepala banteng |
| 5. Keadilan sosial bagi seluruh rakyat Indonesia | Padi dan kapas |

> **Tips soal pengamalan sila:** cari kata kuncinya. Beribadah dan toleransi beragama → sila 1. Tenggang rasa dan membela kebenaran → sila 2. Cinta tanah air dan mengutamakan persatuan → sila 3. Musyawarah dan menghormati hasil keputusan → sila 4. Gotong royong, hidup hemat, dan menghargai hak orang lain → sila 5.`
	},
	'uud-1945': {
		summary: 'Amandemen, Pembukaan, lembaga negara, dan pasal-pasal yang sering keluar.',
		content: `## Amandemen UUD 1945

UUD 1945 diubah **empat kali** oleh MPR:

| Perubahan | Tanggal |
|---|---|
| Pertama | 19 Oktober 1999 |
| Kedua | 18 Agustus 2000 |
| Ketiga | 9 November 2001 |
| Keempat | 10 Agustus 2002 |

Hasil penting amandemen: masa jabatan presiden dibatasi, presiden dipilih langsung oleh rakyat, lahir **DPD**, **Mahkamah Konstitusi**, dan **Komisi Yudisial**, sedangkan **DPA dihapus**. MPR tidak lagi menjadi lembaga tertinggi negara.

## Isi Pembukaan per alinea

1. Kemerdekaan adalah hak segala bangsa, penjajahan harus dihapuskan.
2. Perjuangan pergerakan kemerdekaan telah sampai pada saat yang berbahagia.
3. Pernyataan kemerdekaan "atas berkat rahmat Allah Yang Maha Kuasa".
4. **Tujuan negara** dan **dasar negara** (Pancasila).

Tujuan negara: melindungi segenap bangsa dan seluruh tumpah darah Indonesia, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, dan ikut melaksanakan ketertiban dunia.

## Lembaga negara dan pasalnya

| Lembaga | Pasal | Catatan |
|---|---|---|
| MPR | 2–3 | Terdiri atas anggota DPR dan DPD; mengubah dan menetapkan UUD |
| Presiden | 4–16 | Dipilih langsung (Pasal 6A); masa jabatan 5 tahun (Pasal 7) |
| DPR | 19–22B | Membentuk undang-undang; fungsi legislasi, anggaran, pengawasan (Pasal 20A) |
| DPD | 22C–22D | Mengajukan dan membahas RUU terkait otonomi daerah |
| BPK | 23E–23G | Memeriksa pengelolaan dan tanggung jawab keuangan negara |
| MA | 24A | Mengadili tingkat kasasi; menguji peraturan di bawah undang-undang |
| KY | 24B | Mengusulkan pengangkatan hakim agung, menjaga kehormatan hakim |
| MK | 24C | Menguji UU terhadap UUD, sengketa kewenangan lembaga negara, pembubaran partai politik, perselisihan hasil pemilu |

MK beranggotakan **9 hakim konstitusi**: masing-masing 3 orang diajukan oleh MA, DPR, dan Presiden.

## Pasal lain yang sering diujikan

- **Pasal 1 ayat (1), (2), (3)**: negara kesatuan berbentuk republik; kedaulatan di tangan rakyat; negara hukum.
- **Pasal 18**: pembagian daerah provinsi, kabupaten, dan kota.
- **Pasal 25A**: negara kepulauan berciri Nusantara.
- **Pasal 27–28J**: hak dan kewajiban warga negara serta HAM (Bab XA, hasil amandemen kedua).
- **Pasal 29**: kebebasan beragama.
- **Pasal 30**: pertahanan dan keamanan, sistem pertahanan dan keamanan rakyat semesta.
- **Pasal 31 ayat (4)**: anggaran pendidikan minimal 20% dari APBN dan APBD.
- **Pasal 33 ayat (3)**: bumi, air, dan kekayaan alam dikuasai negara untuk kemakmuran rakyat.
- **Pasal 35–36C**: bendera, bahasa, lambang negara, dan lagu kebangsaan.
- **Pasal 37**: tata cara perubahan UUD. Usul diajukan sedikitnya 1/3 anggota MPR, sidang dihadiri sedikitnya 2/3 anggota, disetujui sedikitnya 50% + 1 dari seluruh anggota. Bentuk NKRI tidak dapat diubah.

> **Tips:** banyak soal menanyakan "lembaga mana yang berwenang …". Ingat pembagiannya: MPR (UUD), DPR (undang-undang), MK (menguji UU terhadap UUD), MA (menguji peraturan di bawah UU), BPK (memeriksa keuangan negara).`
	},
	nasionalisme: {
		summary: 'Nasionalisme, patriotisme, dan bela negara menurut peraturan.',
		content: `## Nasionalisme dan patriotisme

- **Nasionalisme**: paham yang menempatkan kesetiaan tertinggi pada bangsa dan negara.
- **Patriotisme**: semangat rela berkorban demi bangsa dan negara.
- **Chauvinisme**: cinta tanah air yang berlebihan sampai merendahkan bangsa lain. Ini **bukan** sikap yang diharapkan.

Nasionalisme Indonesia bersifat terbuka: bangga pada bangsa sendiri sambil tetap menghormati bangsa lain (sejalan dengan sila kedua dan ketiga).

## Dasar hukum bela negara

- **Pasal 27 ayat (3)**: setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.
- **Pasal 30 ayat (1)**: setiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara.
- **Pasal 30 ayat (2)**: pertahanan dan keamanan dilaksanakan melalui **sistem pertahanan dan keamanan rakyat semesta** (sishankamrata), dengan TNI dan Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung.
- **UU Nomor 3 Tahun 2002** tentang Pertahanan Negara.
- **UU Nomor 23 Tahun 2019** tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara.

## Lima nilai dasar bela negara (UU 23/2019)

1. Cinta tanah air.
2. Sadar berbangsa dan bernegara.
3. Setia pada Pancasila sebagai ideologi negara.
4. Rela berkorban untuk bangsa dan negara.
5. Kemampuan awal bela negara.

**Hari Bela Negara** diperingati setiap **19 Desember**, mengenang pembentukan Pemerintahan Darurat Republik Indonesia (PDRI) tahun 1948.

## Wujud bela negara masa kini

Bela negara tidak selalu angkat senjata. Contoh nonfisik:

- Belajar dan bekerja dengan sungguh-sungguh sesuai profesi.
- Menggunakan produk dalam negeri.
- Menyaring informasi dan tidak menyebarkan hoaks.
- Menjaga kerukunan di tengah perbedaan.
- Taat membayar pajak dan menaati hukum.

> **Tips:** jika soal meminta contoh bela negara bagi pelajar atau ASN, pilih tindakan nyata sesuai perannya sehari-hari, bukan tindakan heroik yang tidak relevan.`
	},
	'kemampuan-verbal': {
		summary: 'Sinonim, antonim, analogi, dan cara membaca teks dengan cepat.',
		content: `## Sinonim dan antonim

Soal TIU sering memakai kata serapan dan kata baku. Contoh yang sering muncul:

| Kata | Sinonim | Antonim |
|---|---|---|
| Absolut | Mutlak | Relatif (nisbi) |
| Afirmasi | Penegasan | Negasi |
| Konkret | Nyata | Abstrak |
| Ekspansi | Perluasan | Penyempitan |
| Konsensus | Kesepakatan | Perselisihan |
| Sporadis | Jarang, sesekali | Kontinu (terus-menerus) |
| Mutakhir | Terbaru | Usang |
| Deviasi | Penyimpangan | Kesesuaian |
| Kendala | Hambatan | Dukungan |
| Prolog | Kata pembuka | Epilog |

> **Tips:** jika ragu, masukkan setiap pilihan ke dalam kalimat. Kata yang maknanya tetap sama saat dipertukarkan adalah sinonim.

## Analogi

Cari **hubungan** antara pasangan kata pertama, lalu cari pasangan dengan hubungan yang sama persis.

| Jenis hubungan | Contoh |
|---|---|
| Penghasil – hasil | Petani : padi |
| Alat – fungsi | Gunting : memotong |
| Bagian – keseluruhan | Roda : mobil |
| Pelaku – alat | Penulis : pena |
| Sebab – akibat | Hujan : banjir |
| Tingkatan | Gerimis : hujan : badai |

### Langkah cepat

1. Buat kalimat penghubung yang spesifik, misalnya "padi **dihasilkan oleh** petani".
2. Uji setiap pilihan dengan kalimat yang sama, dengan urutan yang sama.
3. Jika lebih dari satu pilihan cocok, pilih hubungan yang paling spesifik.

## Memahami bacaan

- Baca pertanyaan dulu, baru cari bagian teks yang relevan.
- **Gagasan utama** biasanya ada di kalimat pertama atau terakhir paragraf.
- Waspadai pilihan yang benar secara umum tetapi tidak disebut dalam teks.`
	},
	'kemampuan-numerik': {
		summary: 'Berhitung cepat, pecahan, persen, dan perbandingan.',
		content: `## Berhitung cepat

Soal numerik TIU menguji ketelitian, bukan rumus rumit. Kuasai dulu konversi pecahan berikut:

| Pecahan | Desimal | Persen |
|---|---|---|
| 1/2 | 0,5 | 50% |
| 1/3 | 0,333… | 33,3% |
| 1/4 | 0,25 | 25% |
| 1/5 | 0,2 | 20% |
| 1/8 | 0,125 | 12,5% |
| 3/4 | 0,75 | 75% |
| 3/8 | 0,375 | 37,5% |

## Trik hitung

- **Mengalikan dengan 5**: kalikan 10 lalu bagi 2. Contoh 48 × 5 = 480 ÷ 2 = 240.
- **Mengalikan dengan 25**: kalikan 100 lalu bagi 4.
- **Persen dari persen**: 20% dari 30% = 0,2 × 0,3 = 6%.
- **x% dari y = y% dari x**. Contoh 16% dari 25 = 25% dari 16 = 4.
- Untuk pilihan berupa angka yang jauh berbeda, cukup **perkirakan** hasilnya.

## Perbandingan

- **Senilai**: jika satu naik, yang lain ikut naik. Contoh: banyak barang dan total harga.
- **Berbalik nilai**: jika satu naik, yang lain turun. Contoh: banyak pekerja dan lama pekerjaan. Rumusnya pekerja × hari = tetap.

Contoh: 6 pekerja menyelesaikan pekerjaan dalam 10 hari. Dengan 4 pekerja: 6 × 10 = 60, sehingga 60 ÷ 4 = **15 hari**.

## Materi numerik lainnya

Deret angka, soal cerita, dan perbandingan kuantitatif dibahas di materi tersendiri dalam bagian ini.

> **Tips waktu:** jika satu soal hitungan memakan lebih dari 1,5 menit, tandai ragu dan lanjutkan. Kembali setelah soal lain selesai.`
	},
	'penalaran-logis': {
		summary: 'Silogisme, modus ponens/tollens, negasi, dan soal analitis.',
		content: `## Pola penarikan kesimpulan

| Nama | Premis | Kesimpulan |
|---|---|---|
| Modus ponens | p → q; p | q |
| Modus tollens | p → q; bukan q | bukan p |
| Silogisme | p → q; q → r | p → r |

> **Hati-hati:** dari p → q dan q, kita **tidak** bisa menyimpulkan p. Contoh: "Jika hujan, jalan basah. Jalan basah." Belum tentu hujan, bisa saja jalan disiram.

## Kesetaraan dan negasi

- p → q setara dengan **bukan q → bukan p**, dan setara dengan **bukan p atau q**.
- Negasi "p dan q" adalah "**bukan p atau bukan q**".
- Negasi "p atau q" adalah "**bukan p dan bukan q**".
- Negasi "jika p maka q" adalah "**p dan bukan q**".
- Negasi "semua A adalah B" adalah "**ada (sebagian) A yang bukan B**".
- Negasi "ada A yang B" adalah "**semua A bukan B**".

## Silogisme kategoris

- Semua A adalah B. Semua B adalah C. → **Semua A adalah C.**
- Semua A adalah B. Sebagian C adalah A. → **Sebagian C adalah B.**
- Semua A adalah B. Tidak ada B yang C. → **Tidak ada A yang C.**

Jika kedua premis memakai kata "sebagian", biasanya **tidak ada kesimpulan yang pasti**.

## Soal analitis (urutan dan posisi)

1. Tulis setiap pernyataan dalam simbol, misalnya "D lebih tinggi dari A" menjadi D > A.
2. Mulai dari pernyataan yang paling pasti, misalnya "C duduk paling ujung".
3. Gambar urutan atau kursi, lalu uji setiap pilihan jawaban.

> **Tips:** untuk soal "manakah yang PASTI benar", coret pilihan yang hanya mungkin benar dalam sebagian susunan.`
	},
	'pelayanan-publik': {
		summary: 'Asas pelayanan publik dan cara memilih jawaban berskor 5.',
		content: `## Dasar hukum

Pelayanan publik diatur dalam **UU Nomor 25 Tahun 2009** tentang Pelayanan Publik. Beberapa asasnya: kepentingan umum, kepastian hukum, kesamaan hak, keprofesionalan, persamaan perlakuan (tidak diskriminatif), keterbukaan, akuntabilitas, fasilitas dan perlakuan khusus bagi kelompok rentan, ketepatan waktu, serta kecepatan, kemudahan, dan keterjangkauan.

## Nilai yang dinilai di soal TKP

Ramah, cepat, tepat, adil, dan tetap sesuai prosedur.

## Ciri jawaban skor tinggi

- Tetap melayani dan **memberi solusi**, bukan sekadar menolak.
- Mengikuti prosedur tanpa mengistimewakan siapa pun (termasuk kenalan atau atasan).
- Memperhatikan **kelompok rentan**: lansia, ibu hamil, penyandang disabilitas.
- Menanggapi keluhan dengan tenang, mendengarkan, lalu menindaklanjuti.
- Berinisiatif memperbaiki layanan, misalnya mengusulkan antrean daring.

## Ciri jawaban skor rendah

- Menolak tanpa penjelasan atau solusi.
- Melempar tanggung jawab ke rekan lain.
- Membalas emosi pengguna layanan.
- Melanggar antrean atau prosedur demi orang tertentu.

## Contoh

Seorang warga datang 5 menit sebelum loket tutup dengan berkas belum lengkap.

| Pilihan | Skor |
|---|---|
| Menjelaskan berkas yang kurang dan memberi daftar persyaratan agar besok bisa langsung diproses | 5 |
| Meminta rekan lain melayani | 4 |
| Menerima dan memproses walau belum lengkap | 3 |
| Meminta kembali besok tanpa penjelasan | 2 |
| Menolak karena hampir tutup | 1 |

> **Tips:** skor 5 hampir selalu memadukan dua hal: **tetap sesuai aturan** dan **tetap membantu**.`
	},
	profesionalisme: {
		summary: 'Tanggung jawab, prioritas kerja, nilai BerAKHLAK, dan menolak gratifikasi.',
		content: `## Nilai dasar ASN: BerAKHLAK

| Nilai | Artinya dalam kerja |
|---|---|
| Berorientasi pelayanan | Memahami dan memenuhi kebutuhan masyarakat |
| Akuntabel | Bertanggung jawab atas kepercayaan yang diberikan |
| Kompeten | Terus belajar dan mengembangkan kemampuan |
| Harmonis | Saling peduli dan menghargai perbedaan |
| Loyal | Setia pada bangsa dan negara |
| Adaptif | Cepat menyesuaikan diri menghadapi perubahan |
| Kolaboratif | Membangun kerja sama yang sinergis |

## Sikap profesional yang dinilai

- **Bertanggung jawab** atas pekerjaan, termasuk mengakui dan memperbaiki kesalahan.
- **Mengelola prioritas**: mendahulukan tugas yang mendesak dan penting, lalu mengomunikasikan kendala ke atasan.
- **Menuntaskan pekerjaan** meski di luar jam kerja bila memang dibutuhkan, tanpa mengorbankan prosedur.
- **Menolak gratifikasi** dengan sopan dan tetap melayani sesuai prosedur.
- **Terbuka terhadap kritik** dan menjadikannya bahan perbaikan.

## Pola jawaban

Jawaban skor 5 biasanya **aktif**, **solutif**, dan **komunikatif**. Jawaban skor rendah biasanya pasif (menunggu perintah), menghindar, atau mengutamakan kepentingan pribadi.

> **Contoh:** atasan memberi tugas mendadak saat pekerjaan lain belum selesai. Pilihan terbaik: mengerjakan sesuai prioritas dan menyampaikan ke atasan perkiraan waktu selesainya, bukan menolak atau mengerjakan setengah-setengah.`
	},
	'sosial-budaya': {
		summary: 'Adaptasi, toleransi, dan menghargai keberagaman di tempat tugas.',
		content: `## Mengapa materi ini penting

ASN dapat ditempatkan di seluruh Indonesia dan melayani masyarakat dengan latar belakang beragam. Soal TKP sosial budaya menilai kemampuan beradaptasi dan bersikap adil terhadap perbedaan.

## Sikap yang dinilai tinggi

- **Beradaptasi** dengan budaya setempat: mempelajari bahasa dan adat, ikut kegiatan warga.
- **Menghormati** keyakinan dan kebiasaan orang lain tanpa memaksakan pandangan sendiri.
- **Tidak membeda-bedakan** rekan kerja atau warga berdasarkan suku, agama, ras, dan golongan.
- **Fokus pada substansi** pekerjaan, bukan perbedaan gaya bicara atau kebiasaan.
- **Menjadi penengah** saat terjadi gesekan, dengan cara yang santun.

## Sikap yang dinilai rendah

- Mengeluh dan meminta pindah tugas karena perbedaan budaya.
- Bergaul hanya dengan kelompok yang sama latar belakangnya.
- Membiarkan atau ikut dalam candaan yang merendahkan kelompok lain.

> **Contoh:** kamu ditempatkan di daerah dengan bahasa daerah yang belum kamu pahami. Pilihan terbaik: mempelajari bahasa setempat sambil tetap melayani dengan bahasa Indonesia yang mudah dipahami, bukan menunggu warga yang menyesuaikan.`
	},
	'teknologi-informasi': {
		summary: 'Adaptasi digital, SPBE, dan keamanan informasi.',
		content: `## Pemerintahan digital

Pemerintah menerapkan **Sistem Pemerintahan Berbasis Elektronik (SPBE)** berdasarkan Peraturan Presiden Nomor 95 Tahun 2018. ASN diharapkan memanfaatkan teknologi untuk membuat layanan lebih cepat, transparan, dan mudah diakses.

## Sikap yang dinilai tinggi

- **Proaktif mempelajari** aplikasi atau sistem baru, tidak menunggu dilatih.
- **Membantu rekan** yang kesulitan memakai teknologi.
- **Mengusulkan inovasi digital** yang relevan, misalnya formulir daring atau antrean digital.
- Memakai teknologi untuk **memudahkan masyarakat**, bukan menambah kerumitan.

## Keamanan informasi

- Jangan membagikan kata sandi, termasuk kepada rekan kerja.
- Waspadai tautan atau lampiran mencurigakan (*phishing*), lalu laporkan ke unit TI.
- Jangan menyimpan atau mengirim data pribadi warga lewat aplikasi pribadi.
- Kunci perangkat saat ditinggalkan.

## Bijak bermedia sosial

ASN tetap terikat kode etik di media sosial: tidak menyebarkan hoaks, ujaran kebencian, atau informasi rahasia jabatan, dan menjaga netralitas.

> **Contoh:** sistem kepegawaian diganti aplikasi baru yang belum kamu kuasai. Pilihan terbaik: mempelajari panduan dan bertanya pada yang sudah bisa, lalu berbagi pemahaman dengan rekan lain.`
	},
	'jejaring-kerja': {
		summary: 'Kerja sama tim, koordinasi antarunit, dan membangun relasi kerja.',
		content: `## Apa yang dinilai

Kemampuan membangun dan menjaga hubungan kerja yang produktif, baik dalam tim, antarunit, maupun antarinstansi, untuk mencapai tujuan organisasi.

## Sikap yang dinilai tinggi

- **Berkoordinasi lewat jalur resmi** dan menjaga komunikasi tetap terbuka.
- **Merangkul** anggota tim yang kurang aktif, bukan mengucilkannya.
- **Berbagi informasi** yang dibutuhkan unit lain.
- **Mencari solusi bersama** saat ada masalah, alih-alih saling menyalahkan.
- **Menghargai kontribusi** orang lain dan mau menerima masukan.
- **Membangun relasi** dengan pihak luar demi kepentingan organisasi, bukan pribadi.

## Sikap yang dinilai rendah

- Bekerja sendiri dan menutup informasi.
- Menyerahkan seluruh pekerjaan tim kepada satu orang.
- Memanfaatkan relasi untuk keuntungan pribadi.

> **Contoh:** rekan satu tim tidak mengerjakan bagiannya menjelang tenggat. Pilihan terbaik: menanyakan kendalanya, menawarkan bantuan, dan menyepakati pembagian ulang bila perlu, sambil tetap memberi tahu ketua tim.`
	},
	'anti-radikalisme': {
		summary: 'Setia pada Pancasila, menolak paham radikal, dan menjaga netralitas.',
		content: `## Kewajiban ASN

ASN wajib setia dan taat pada **Pancasila, UUD 1945, NKRI, dan pemerintahan yang sah**. Soal TKP anti radikalisme menilai sikap terhadap paham yang ingin mengganti ideologi negara atau memaksakan kehendak dengan kekerasan.

## Ciri paham radikal yang harus ditolak

- Menolak Pancasila dan ingin mengganti dasar negara.
- Intoleran: menganggap kelompok lain salah dan pantas dimusuhi.
- Membenarkan kekerasan untuk mencapai tujuan.
- Menyebarkan ujaran kebencian dan hoaks untuk memecah belah.

## Sikap yang dinilai tinggi

- **Menolak** ajakan atau konten yang memecah belah, tanpa ikut menyebarkannya.
- **Mengingatkan dengan santun** rekan yang mulai terpapar.
- **Melaporkan** ke pihak berwenang sesuai prosedur bila ada indikasi bahaya.
- **Menyaring informasi** dan memeriksa sumbernya sebelum percaya.
- **Mempromosikan toleransi** dan moderasi di lingkungan kerja.

## Sikap yang dinilai rendah

- Diam dan membiarkan, atau justru ikut menyebarkan.
- Langsung menghakimi atau mempermalukan rekan di depan umum.

> **Contoh:** di grup percakapan kantor ada yang membagikan ajakan menolak Pancasila. Pilihan terbaik: tidak ikut menyebarkan, mengingatkan secara pribadi dengan santun, dan melaporkan ke atasan atau pihak berwenang bila terus berlanjut.`
	}
};

/** Materi baru. */
export const NEW_MATERIALS: MaterialSeed[] = [
	{
		category: 'TWK', topic: 'nkri', slug: 'nkri-wawasan-nusantara', title: 'NKRI & Wawasan Nusantara', sort: 4,
		summary: 'Negara kepulauan, Deklarasi Djuanda, UNCLOS, dan ketahanan nasional.',
		content: `## NKRI dalam UUD 1945

- **Pasal 1 ayat (1)**: Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik.
- **Pasal 25A**: NKRI adalah negara kepulauan yang berciri Nusantara, dengan wilayah yang batas-batas dan hak-haknya ditetapkan dengan undang-undang.
- **Pasal 37 ayat (5)**: bentuk NKRI tidak dapat diubah.

Empat konsensus dasar berbangsa dan bernegara: **Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika**.

## Wawasan Nusantara

Wawasan Nusantara adalah cara pandang bangsa Indonesia tentang diri dan lingkungannya yang beragam dan bernilai strategis, dengan mengutamakan **persatuan dan kesatuan** wilayah serta bangsa.

## Dari Deklarasi Djuanda ke UNCLOS

| Peristiwa | Isi |
|---|---|
| **Deklarasi Djuanda, 13 Desember 1957** | Laut di antara dan di sekitar pulau-pulau Indonesia adalah bagian wilayah NKRI. Indonesia menjadi negara kepulauan |
| **UNCLOS 1982** | Konvensi Hukum Laut PBB mengakui konsep negara kepulauan |
| **UU Nomor 17 Tahun 1985** | Indonesia meratifikasi UNCLOS 1982 |

Tanggal 13 Desember diperingati sebagai **Hari Nusantara**.

## Batas wilayah laut menurut UNCLOS

| Zona | Lebar dari garis pangkal |
|---|---|
| Laut teritorial | 12 mil laut |
| Zona tambahan | 24 mil laut |
| Zona Ekonomi Eksklusif (ZEE) | 200 mil laut |

## Ketahanan nasional dan Asta Gatra

Ketahanan nasional adalah kondisi dinamis bangsa yang berisi keuletan dan ketangguhan untuk menghadapi ancaman, tantangan, hambatan, dan gangguan. Aspeknya disebut **Asta Gatra**:

- **Tri Gatra** (alamiah): geografi, kekayaan alam, kependudukan.
- **Panca Gatra** (sosial): ideologi, politik, ekonomi, sosial budaya, pertahanan dan keamanan.

> **Tips:** bedakan Tri Gatra dan Panca Gatra. Yang alamiah (tidak bisa dibentuk manusia) masuk Tri Gatra.`
	},
	{
		category: 'TWK', topic: 'bhinneka', slug: 'bhinneka-tunggal-ika', title: 'Bhinneka Tunggal Ika & Simbol Negara', sort: 5,
		summary: 'Makna semboyan, lambang Garuda Pancasila, bendera, bahasa, dan lagu kebangsaan.',
		content: `## Makna semboyan

**Bhinneka Tunggal Ika** berarti "berbeda-beda tetapi tetap satu". Semboyan ini diambil dari kitab **Sutasoma** karya **Mpu Tantular** pada masa Majapahit, lengkapnya *"Bhinneka tunggal ika tan hana dharma mangrwa"*.

## Simbol negara dalam UUD 1945

| Simbol | Pasal |
|---|---|
| Bendera Sang Merah Putih | Pasal 35 |
| Bahasa negara: Bahasa Indonesia | Pasal 36 |
| Lambang negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika | Pasal 36A |
| Lagu kebangsaan Indonesia Raya | Pasal 36B |

Ketentuan lengkapnya diatur dalam **UU Nomor 24 Tahun 2009** tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan (sesuai Pasal 36C).

## Lambang Garuda Pancasila

Jumlah bulu Garuda melambangkan tanggal proklamasi **17-8-1945**:

| Bagian | Jumlah bulu |
|---|---|
| Sayap (masing-masing) | 17 |
| Ekor | 8 |
| Pangkal ekor | 19 |
| Leher | 45 |

Perisai di dada Garuda memuat lambang kelima sila. Garis hitam tebal di tengah perisai melambangkan garis khatulistiwa.

## Lagu kebangsaan

**Indonesia Raya** diciptakan **Wage Rudolf Supratman** dan pertama kali diperdengarkan pada **Kongres Pemuda II, 28 Oktober 1928**.

## Mewujudkan Bhinneka Tunggal Ika

- Menghormati teman yang berbeda agama, suku, dan budaya.
- Tidak memaksakan kehendak kelompok sendiri.
- Bekerja sama tanpa memandang latar belakang.
- Menolak ujaran kebencian berbasis SARA.

> **Tips:** angka bulu Garuda sering ditanyakan. Ingat urutannya dari sayap ke leher: 17, 8, 19, 45.`
	},
	{
		category: 'TWK', topic: 'sejarah', slug: 'sejarah-pergerakan-nasional', title: 'Sejarah Pergerakan Nasional', sort: 6,
		summary: 'Organisasi pergerakan, Sumpah Pemuda, hingga pengakuan kedaulatan.',
		content: `## Organisasi pergerakan

| Organisasi | Tahun | Tokoh |
|---|---|---|
| Budi Utomo | 20 Mei 1908 | Digagas dr. Wahidin Sudirohusodo, didirikan dr. Soetomo dan pelajar STOVIA |
| Sarekat Islam | 1912 | H.O.S. Tjokroaminoto (berawal dari Sarekat Dagang Islam, Haji Samanhudi) |
| Indische Partij | 25 Desember 1912 | Tiga Serangkai: Douwes Dekker, dr. Tjipto Mangoenkoesoemo, Soewardi Soerjaningrat |
| Muhammadiyah | 18 November 1912 | K.H. Ahmad Dahlan |
| Taman Siswa | 3 Juli 1922 | Ki Hajar Dewantara (Soewardi Soerjaningrat) |
| Nahdlatul Ulama | 31 Januari 1926 | K.H. Hasyim Asy'ari |
| Partai Nasional Indonesia | 4 Juli 1927 | Ir. Soekarno |

Berdirinya **Budi Utomo** dianggap sebagai awal kebangkitan nasional, sehingga 20 Mei diperingati sebagai **Hari Kebangkitan Nasional**. Di Belanda, mahasiswa Indonesia membentuk **Perhimpunan Indonesia**, dengan Mohammad Hatta sebagai salah satu tokohnya.

## Sumpah Pemuda

Diikrarkan pada **Kongres Pemuda II, 28 Oktober 1928**. Isinya mengaku bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan, yaitu Indonesia. Pada kongres ini lagu Indonesia Raya pertama kali diperdengarkan.

## Menuju dan mempertahankan kemerdekaan

| Tanggal | Peristiwa |
|---|---|
| 16 Agustus 1945 | Peristiwa Rengasdengklok |
| 17 Agustus 1945 | Proklamasi kemerdekaan di Jalan Pegangsaan Timur 56, Jakarta |
| 10 November 1945 | Pertempuran Surabaya (Hari Pahlawan) |
| 19 Desember 1948 | Agresi Militer Belanda II; dibentuk PDRI (Hari Bela Negara) |
| 23 Agustus – 2 November 1949 | Konferensi Meja Bundar (KMB) di Den Haag |
| 27 Desember 1949 | Pengakuan kedaulatan oleh Belanda |
| 17 Agustus 1950 | Kembali ke bentuk negara kesatuan |
| 5 Juli 1959 | Dekrit Presiden: kembali ke UUD 1945, pembubaran Konstituante |

> **Tips:** banyak soal menanyakan tokoh pendiri organisasi. Buat pasangan hafalan: Muhammadiyah–Ahmad Dahlan, NU–Hasyim Asy'ari, Taman Siswa–Ki Hajar Dewantara.`
	},
	{
		category: 'TWK', topic: 'integritas', slug: 'integritas-antikorupsi', title: 'Integritas & Antikorupsi', sort: 7,
		summary: 'Nilai integritas, gratifikasi, dan dasar hukum pemberantasan korupsi.',
		content: `## Apa itu integritas

Integritas adalah **kesatuan antara pikiran, perkataan, dan perbuatan** yang sesuai dengan nilai dan aturan, termasuk saat tidak ada yang mengawasi. Integritas termasuk materi TWK.

## Sembilan nilai antikorupsi

Jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, dan adil.

## Dasar hukum

| Aturan | Isi pokok |
|---|---|
| UU Nomor 31 Tahun 1999 jo. UU Nomor 20 Tahun 2001 | Pemberantasan tindak pidana korupsi |
| UU Nomor 30 Tahun 2002 (diubah UU Nomor 19 Tahun 2019) | Komisi Pemberantasan Korupsi (KPK) |

## Gratifikasi

**Gratifikasi** adalah pemberian dalam arti luas: uang, barang, diskon, komisi, tiket perjalanan, fasilitas, dan lainnya. Gratifikasi kepada pegawai negeri dianggap **suap** bila berhubungan dengan jabatannya dan berlawanan dengan kewajiban atau tugasnya.

Gratifikasi wajib **dilaporkan ke KPK paling lambat 30 hari kerja** sejak diterima. Bila dilaporkan tepat waktu, ancaman pidananya tidak berlaku.

## Konflik kepentingan

Terjadi saat kepentingan pribadi bisa memengaruhi keputusan jabatan, misalnya menilai lelang yang diikuti perusahaan keluarga. Sikap yang benar: **menyatakan konflik kepentingan dan mundur** dari proses penilaian.

> **Tips:** dalam soal, pilih tindakan yang menolak pemberian berkaitan dengan jabatan, melaporkan, dan tetap melayani sesuai prosedur. Hindari pilihan "menerima lalu menyumbangkannya" tanpa melapor.`
	},
	{
		category: 'TWK', topic: 'bahasa', slug: 'bahasa-indonesia', title: 'Bahasa Indonesia (EYD)', sort: 8,
		summary: 'Kata baku, huruf kapital, kata depan, imbuhan, dan kalimat efektif.',
		content: `## Kedudukan Bahasa Indonesia

- **Bahasa persatuan** sejak Sumpah Pemuda 1928.
- **Bahasa negara** menurut Pasal 36 UUD 1945.
- Kaidah penulisan yang berlaku saat ini adalah **Ejaan yang Disempurnakan (EYD) Edisi V** (2022).

## Kata baku yang sering keluar

| Baku | Tidak baku |
|---|---|
| analisis | analisa |
| aktivitas | aktifitas |
| apotek | apotik |
| risiko | resiko |
| praktik | praktek |
| sistem | sistim |
| izin | ijin |
| nasihat | nasehat |
| zaman | jaman |
| kualitas | kwalitas |
| objek | obyek |
| Februari | Pebruari |

## Kata depan dan awalan

- **Kata depan** *di*, *ke*, *dari* ditulis **terpisah** dan menunjukkan tempat: *di rumah*, *ke kantor*.
- **Awalan** *di-* ditulis **serangkai** dan membentuk kata kerja pasif: *disimpan*, *dibaca*.

## Imbuhan meN- yang sering salah

| Benar | Salah |
|---|---|
| mengubah | merubah |
| menyukseskan | mensukseskan |
| memopulerkan | mempopulerkan |
| mencolok | menyolok |

Huruf **k, p, t, s** di awal kata dasar luluh saat diberi awalan meN-: *tulis → menulis*, *pakai → memakai*, *sapu → menyapu*.

## Huruf kapital

- Nama hari dan bulan diawali huruf kapital, tetapi kata *hari* dan *bulan* tidak: *pada hari Senin*, *bulan Februari*.
- Jabatan yang diikuti nama orang atau wilayah diawali huruf kapital: *Gubernur Jawa Barat*. Jabatan yang tidak diikuti nama ditulis kecil: *seorang gubernur*.

## Kalimat efektif

Kalimat efektif itu hemat, jelas, dan tidak bermakna ganda. Hindari **pleonasme** (pemborosan kata):

- *para hadirin* → *hadirin* atau *para tamu* (kata *hadirin* sudah jamak).
- *naik ke atas* → *naik*.
- *sangat indah sekali* → *sangat indah* atau *indah sekali*.

> **Tips:** jika ragu soal kata baku, ingat pola serapan: *-isasi*, *-itas*, *-ik* (praktik, teknik), dan *-isis* (analisis).`
	},
	{
		category: 'TIU', topic: 'deret', slug: 'deret-pola-bilangan', title: 'Deret & Pola Bilangan', sort: 4,
		summary: 'Deret aritmetika, geometri, bertingkat, Fibonacci, deret lompat, dan deret huruf.',
		content: `## Urutan memeriksa pola

1. **Selisih tetap** (aritmetika): 3, 7, 11, 15 → selalu +4.
2. **Rasio tetap** (geometri): 2, 6, 18, 54 → selalu ×3.
3. **Selisih bertingkat**: 2, 6, 12, 20, 30 → selisihnya +4, +6, +8, +10.
4. **Penjumlahan dua suku sebelumnya** (Fibonacci): 1, 1, 2, 3, 5, 8.
5. **Kuadrat atau kubik**: 1, 4, 9, 16, 25 → 1², 2², 3²…
6. **Deret lompat**: dua pola berselang. Contoh 2, 10, 4, 20, 8, 40: suku ganjil 2, 4, 8 (×2), suku genap 10, 20, 40 (×2).
7. **Kombinasi**: ×2 lalu +1, dan seterusnya: 3, 7, 15, 31 → ×2 + 1.

## Rumus dasar

| Deret | Suku ke-n |
|---|---|
| Aritmetika (suku awal a, beda b) | a + (n − 1)b |
| Geometri (suku awal a, rasio r) | a × r^(n − 1) |

## Deret huruf

Ubah huruf menjadi angka urutan alfabet: A = 1, B = 2, … Z = 26.

| Huruf | A | E | J | O | T | Y |
|---|---|---|---|---|---|---|
| Urutan | 1 | 5 | 10 | 15 | 20 | 25 |

Contoh: A, C, F, J, … → 1, 3, 6, 10 (selisih +2, +3, +4) → berikutnya +5 = 15 = **O**.

> **Tips:** hafalkan huruf kelipatan lima (E, J, O, T, Y) agar cepat mengubah huruf ke angka tanpa menghitung dari A.`
	},
	{
		category: 'TIU', topic: 'aritmetika', slug: 'soal-cerita-aritmetika', title: 'Soal Cerita & Aritmetika Sosial', sort: 5,
		summary: 'Diskon, untung rugi, bunga, kecepatan, pekerjaan bersama, dan rata-rata.',
		content: `## Persen dan diskon

- Harga setelah diskon = harga awal × (100% − diskon).
- **Diskon bertingkat** dihitung bertahap, bukan dijumlahkan. Diskon 20% + 10% dari Rp200.000: 200.000 × 0,8 = 160.000, lalu × 0,9 = **Rp144.000** (bukan diskon 30%).

## Untung dan rugi

- Untung = harga jual − harga beli.
- Persentase untung = untung ÷ **harga beli** × 100%.

Contoh: beli Rp80.000, jual Rp100.000 → untung 20.000 ÷ 80.000 = **25%**.

## Bunga tunggal

Bunga = modal × persen bunga per tahun × lama (tahun).

Contoh: tabungan Rp2.000.000, bunga 6% per tahun, selama 1,5 tahun → 2.000.000 × 6% × 1,5 = **Rp180.000**.

## Jarak, kecepatan, waktu

| Dicari | Rumus |
|---|---|
| Jarak | kecepatan × waktu |
| Kecepatan | jarak ÷ waktu |
| Waktu | jarak ÷ kecepatan |

Ingat: 1 jam = 60 menit, sehingga 15 menit = 0,25 jam. Dua kendaraan **berpapasan**: jumlahkan kecepatannya. Satu **menyusul** yang lain: kurangkan kecepatannya.

## Pekerjaan bersama

Jika A selesai dalam a hari dan B dalam b hari, maka bersama-sama: 1/a + 1/b = 1/waktu bersama.

Contoh: A 6 hari, B 3 hari → 1/6 + 2/6 = 3/6 = 1/2 → **2 hari**.

## Rata-rata

Jumlah data = rata-rata × banyak data.

Contoh: rata-rata 5 bilangan adalah 12. Setelah ditambah satu bilangan, rata-ratanya 13. Bilangan baru = 6 × 13 − 5 × 12 = 78 − 60 = **18**.

> **Tips:** tuliskan dulu yang diketahui dan yang ditanya. Banyak soal cerita gagal karena satuan tertukar (menit dan jam, ribu dan juta).`
	},
	{
		category: 'TIU', topic: 'kuantitatif', slug: 'perbandingan-kuantitatif', title: 'Perbandingan Kuantitatif', sort: 6,
		summary: 'Membandingkan nilai x dan y dengan cepat dan teliti.',
		content: `## Bentuk soal

Kamu diberi dua besaran, **x** dan **y**, lalu diminta memilih hubungan yang benar: x > y, x < y, x = y, atau **hubungan tidak dapat ditentukan**.

## Langkah mengerjakan

1. Hitung atau sederhanakan x dan y sejauh yang perlu, tidak harus sampai angka akhir.
2. Bandingkan dengan bentuk yang sama, misalnya keduanya dijadikan pecahan atau desimal.
3. Waspadai variabel yang nilainya bisa lebih dari satu.

## Jebakan yang sering muncul

| Situasi | Contoh | Hubungan |
|---|---|---|
| Akar kuadrat dari persamaan | x² = 49, y = 7 | Tidak dapat ditentukan (x bisa 7 atau −7) |
| Akar bilangan positif | x = √144, y = 11 | x > y (√144 berarti 12) |
| Bilangan negatif dipangkatkan | x = (−2)³, y = (−2)² | x < y (−8 dan 4) |
| Persen tukar posisi | x = 15% dari 60, y = 60% dari 15 | x = y (keduanya 9) |
| Pecahan dan desimal | x = 3/4, y = 0,8 | x < y (0,75 dan 0,8) |

> **Ingat:** lambang √ selalu berarti akar positif. Tetapi persamaan x² = 49 punya dua penyelesaian, yaitu 7 dan −7.

## Kapan memilih "tidak dapat ditentukan"

Pilih jawaban ini hanya jika ada lebih dari satu kemungkinan nilai yang membuat hubungannya berubah. Jika semua kemungkinan memberi hubungan yang sama, hubungannya bisa ditentukan.`
	},
	{
		category: 'TKP', topic: 'strategi', slug: 'strategi-menjawab-tkp', title: 'Strategi Menjawab TKP', sort: 0,
		summary: 'Cara kerja penilaian TKP dan pola jawaban berskor tinggi.',
		content: `## Cara penilaian TKP

- Setiap soal TKP punya lima pilihan dengan nilai **1 sampai 5**. Tidak ada jawaban yang bernilai 0 kecuali tidak dijawab.
- Jumlah soal 45, sehingga nilai maksimal **225**. Ambang batasnya **166**, artinya rata-rata kamu perlu sekitar **3,7 poin per soal**.
- Karena tidak ada pengurangan nilai, **jawab semua soal**.

## Enam aspek yang diuji

Pelayanan publik, jejaring kerja, sosial budaya, teknologi informasi dan komunikasi, profesionalisme, dan anti radikalisme. Masing-masing dibahas di materi tersendiri dalam bagian ini.

## Pola jawaban berskor tinggi

| Biasanya skor tinggi | Biasanya skor rendah |
|---|---|
| Aktif mengambil inisiatif | Pasif, menunggu perintah |
| Memberi solusi | Menolak tanpa solusi |
| Tetap sesuai aturan dan prosedur | Melanggar aturan demi kemudahan |
| Mengutamakan kepentingan organisasi dan masyarakat | Mengutamakan kepentingan pribadi |
| Berkomunikasi dan berkoordinasi | Bekerja sendiri dan menutup diri |
| Tenang dan objektif | Emosional atau menyalahkan orang lain |

## Langkah memilih

1. **Coret** pilihan yang jelas negatif: melanggar aturan, menghindar, atau emosional.
2. Dari sisa pilihan, cari yang **paling tuntas** menyelesaikan masalah tanpa melanggar aturan.
3. Jika dua pilihan sama-sama baik, pilih yang **lebih proaktif** dan **melibatkan diri sendiri** daripada menyerahkan ke orang lain.

## Kesalahan yang sering terjadi

- Memilih jawaban yang terlalu sempurna tetapi tidak realistis atau melampaui wewenang.
- Memilih "melapor ke atasan" untuk masalah yang sebenarnya bisa diselesaikan sendiri.
- Terlalu lama memikirkan satu soal. Sisakan waktu sekitar 30–35 detik per soal TKP.

> **Tips:** baca pilihan sebagai rangkaian tindakan. Pilihan terbaik biasanya berbunyi "melakukan X **sekaligus** memastikan Y", misalnya tetap melayani sekaligus sesuai prosedur.`
	}
];

type Q = { category: 'TWK' | 'TIU'; topic: string; body: string; options: { text: string; score: number }[]; explanation: string };
const mc = (category: 'TWK' | 'TIU', topic: string, body: string, opts: string[], correct: number, explanation: string): Q => ({
	category, topic, body, options: opts.map((text, i) => ({ text, score: i === correct ? 5 : 0 })), explanation
});

/** Soal kuis untuk topik baru (5 soal per topik). */
export const QUESTIONS_V3: Q[] = [
	// ---------- NKRI & Wawasan Nusantara ----------
	mc('TWK', 'nkri', 'Deklarasi Djuanda yang menyatakan laut di antara pulau-pulau Indonesia sebagai bagian wilayah NKRI dicetuskan pada ...',
		['17 Agustus 1945', '28 Oktober 1928', '13 Desember 1957', '27 Desember 1949', '10 Desember 1982'],
		2, 'Deklarasi Djuanda dicetuskan 13 Desember 1957 dan menjadi dasar konsep negara kepulauan. Tanggal ini diperingati sebagai Hari Nusantara.'),
	mc('TWK', 'nkri', 'Konvensi internasional yang mengakui konsep negara kepulauan (archipelagic state) yang diperjuangkan Indonesia adalah ...',
		['Konvensi Jenewa 1949', 'UNCLOS 1982', 'Konferensi Asia Afrika 1955', 'Perjanjian Linggarjati 1947', 'Konferensi Meja Bundar 1949'],
		1, 'UNCLOS (Konvensi Hukum Laut PBB) 1982 mengakui konsep negara kepulauan. Indonesia meratifikasinya melalui UU Nomor 17 Tahun 1985.'),
	mc('TWK', 'nkri', 'Menurut UNCLOS 1982, lebar laut teritorial suatu negara diukur dari garis pangkal adalah ...',
		['3 mil laut', '12 mil laut', '24 mil laut', '200 mil laut', '350 mil laut'],
		1, 'Laut teritorial selebar 12 mil laut, zona tambahan 24 mil laut, dan Zona Ekonomi Eksklusif 200 mil laut dari garis pangkal.'),
	mc('TWK', 'nkri', 'Dalam konsep Asta Gatra ketahanan nasional, aspek berikut yang termasuk Tri Gatra (aspek alamiah) adalah ...',
		['Ideologi', 'Politik', 'Geografi', 'Ekonomi', 'Pertahanan dan keamanan'],
		2, 'Tri Gatra terdiri atas geografi, kekayaan alam, dan kependudukan. Ideologi, politik, ekonomi, sosial budaya, serta pertahanan dan keamanan termasuk Panca Gatra.'),
	mc('TWK', 'nkri', 'Ketentuan bahwa NKRI adalah negara kepulauan yang berciri Nusantara terdapat dalam UUD 1945 pasal ...',
		['Pasal 1 ayat (1)', 'Pasal 18', 'Pasal 25A', 'Pasal 30', 'Pasal 37 ayat (5)'],
		2, 'Pasal 25A: NKRI adalah sebuah negara kepulauan yang berciri Nusantara dengan wilayah yang batas-batas dan hak-haknya ditetapkan dengan undang-undang.'),

	// ---------- Bhinneka Tunggal Ika & simbol negara ----------
	mc('TWK', 'bhinneka', 'Jumlah bulu pada leher burung Garuda dalam lambang negara Garuda Pancasila adalah ...',
		['8', '17', '19', '45', '5'],
		3, 'Bulu Garuda melambangkan 17-8-1945: sayap 17, ekor 8, pangkal ekor 19, dan leher 45.'),
	mc('TWK', 'bhinneka', 'Lagu Indonesia Raya pertama kali diperdengarkan di depan umum pada ...',
		['Sidang BPUPKI 1945', 'Kongres Pemuda II, 28 Oktober 1928', 'Proklamasi, 17 Agustus 1945', 'Berdirinya Budi Utomo, 1908', 'Sidang PPKI, 18 Agustus 1945'],
		1, 'W.R. Supratman memperdengarkan Indonesia Raya pada Kongres Pemuda II tanggal 28 Oktober 1928, hari diikrarkannya Sumpah Pemuda.'),
	mc('TWK', 'bhinneka', 'Ketentuan bahwa bendera negara Indonesia ialah Sang Merah Putih diatur dalam UUD 1945 pasal ...',
		['Pasal 35', 'Pasal 36', 'Pasal 36A', 'Pasal 36B', 'Pasal 36C'],
		0, 'Pasal 35 mengatur bendera, Pasal 36 bahasa negara, Pasal 36A lambang negara, Pasal 36B lagu kebangsaan, dan Pasal 36C memerintahkan pengaturan lebih lanjut dengan undang-undang.'),
	mc('TWK', 'bhinneka', 'Undang-undang yang mengatur bendera, bahasa, dan lambang negara, serta lagu kebangsaan adalah ...',
		['UU Nomor 12 Tahun 2011', 'UU Nomor 24 Tahun 2009', 'UU Nomor 25 Tahun 2009', 'UU Nomor 3 Tahun 2002', 'UU Nomor 17 Tahun 1985'],
		1, 'UU Nomor 24 Tahun 2009 mengatur bendera, bahasa, dan lambang negara, serta lagu kebangsaan sebagai pelaksanaan Pasal 36C UUD 1945.'),
	mc('TWK', 'bhinneka', 'Tetangga yang berbeda agama sedang merayakan hari besar keagamaannya. Sikap yang paling mencerminkan semboyan Bhinneka Tunggal Ika adalah ...',
		['Tidak peduli karena bukan urusan kita', 'Menghormati perayaannya dan ikut menjaga lingkungan tetap tertib', 'Menyindir karena perayaannya ramai', 'Pindah sementara agar tidak terganggu', 'Meminta perayaan diadakan di tempat lain'],
		1, 'Bhinneka Tunggal Ika diwujudkan dengan menghormati perbedaan dan menjaga kerukunan, bukan mengabaikan atau mempersoalkan perbedaan.'),

	// ---------- Sejarah pergerakan nasional ----------
	mc('TWK', 'sejarah', 'Berikut adalah tokoh Tiga Serangkai pendiri Indische Partij, kecuali ...',
		['Douwes Dekker', 'dr. Tjipto Mangoenkoesoemo', 'Soewardi Soerjaningrat', 'dr. Soetomo', 'Danudirja Setiabudi'],
		3, 'Tiga Serangkai adalah Douwes Dekker (kemudian bernama Danudirja Setiabudi), dr. Tjipto Mangoenkoesoemo, dan Soewardi Soerjaningrat. dr. Soetomo adalah pendiri Budi Utomo.'),
	mc('TWK', 'sejarah', 'Organisasi Muhammadiyah didirikan pada tahun 1912 oleh ...',
		["K.H. Hasyim Asy'ari", 'K.H. Ahmad Dahlan', 'H.O.S. Tjokroaminoto', 'Haji Samanhudi', 'K.H. Agus Salim'],
		1, "Muhammadiyah didirikan K.H. Ahmad Dahlan di Yogyakarta pada 18 November 1912. K.H. Hasyim Asy'ari mendirikan Nahdlatul Ulama (1926)."),
	mc('TWK', 'sejarah', 'Salah satu isi Dekrit Presiden 5 Juli 1959 adalah ...',
		['Pembentukan Republik Indonesia Serikat', 'Berlakunya kembali UUD 1945', 'Pembentukan BPUPKI', 'Pemilihan umum pertama', 'Pengakuan kedaulatan oleh Belanda'],
		1, 'Dekrit Presiden 5 Juli 1959 berisi pembubaran Konstituante, berlakunya kembali UUD 1945 dan tidak berlakunya UUDS 1950, serta pembentukan MPRS dan DPAS.'),
	mc('TWK', 'sejarah', 'Organisasi yang berdirinya dianggap sebagai awal kebangkitan nasional dan diperingati setiap 20 Mei adalah ...',
		['Sarekat Islam', 'Indische Partij', 'Budi Utomo', 'Taman Siswa', 'Perhimpunan Indonesia'],
		2, 'Budi Utomo berdiri 20 Mei 1908 dan tanggal tersebut diperingati sebagai Hari Kebangkitan Nasional.'),
	mc('TWK', 'sejarah', 'Pengakuan kedaulatan Indonesia oleh Belanda sebagai hasil Konferensi Meja Bundar terjadi pada ...',
		['17 Agustus 1945', '10 November 1945', '19 Desember 1948', '27 Desember 1949', '17 Agustus 1950'],
		3, 'KMB berlangsung 23 Agustus–2 November 1949 di Den Haag. Pengakuan kedaulatan dilaksanakan pada 27 Desember 1949.'),

	// ---------- Integritas & antikorupsi ----------
	mc('TWK', 'integritas', 'Gratifikasi yang diterima pegawai negeri wajib dilaporkan kepada KPK paling lambat ...',
		['7 hari kerja', '14 hari kerja', '30 hari kerja', '60 hari kerja', '3 bulan'],
		2, 'Menurut UU Tipikor, gratifikasi wajib dilaporkan ke KPK paling lambat 30 hari kerja sejak diterima agar tidak dianggap suap.'),
	mc('TWK', 'integritas', 'Berikut yang BUKAN termasuk nilai dasar ASN "BerAKHLAK" adalah ...',
		['Berorientasi pelayanan', 'Akuntabel', 'Harmonis', 'Disiplin', 'Kolaboratif'],
		3, 'BerAKHLAK terdiri atas Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif. Disiplin penting, tetapi bukan salah satu unsurnya.'),
	mc('TWK', 'integritas', 'Komisi Pemberantasan Korupsi (KPK) dibentuk berdasarkan ...',
		['UU Nomor 31 Tahun 1999', 'UU Nomor 30 Tahun 2002', 'UU Nomor 20 Tahun 2001', 'UU Nomor 25 Tahun 2009', 'UU Nomor 5 Tahun 2014'],
		1, 'KPK dibentuk dengan UU Nomor 30 Tahun 2002 yang kemudian diubah dengan UU Nomor 19 Tahun 2019. UU 31/1999 jo. UU 20/2001 mengatur tindak pidana korupsinya.'),
	mc('TWK', 'integritas', 'Contoh gratifikasi yang wajib ditolak atau dilaporkan oleh seorang pegawai adalah ...',
		['Hadiah ulang tahun dari keluarga inti', 'Parsel dari pihak yang sedang mengurus izin di unit kerjanya', 'Hadiah lomba yang terbuka untuk umum', 'Makanan bersama saat rapat dinas', 'Beasiswa yang diperoleh lewat seleksi terbuka'],
		1, 'Pemberian dari pihak yang berkepentingan dengan jabatan, seperti pengurus izin di unit kerja sendiri, berpotensi memengaruhi keputusan dan wajib ditolak atau dilaporkan.'),
	mc('TWK', 'integritas', 'Seorang pegawai mengembalikan kelebihan uang perjalanan dinas meski tidak ada yang mengetahuinya. Nilai antikorupsi yang paling tercermin adalah ...',
		['Kerja keras', 'Mandiri', 'Jujur', 'Berani', 'Sederhana'],
		2, 'Mengembalikan uang yang bukan haknya walau tidak diawasi mencerminkan kejujuran, inti dari integritas.'),

	// ---------- Bahasa Indonesia ----------
	mc('TWK', 'bahasa', 'Penulisan kata yang baku adalah ...',
		['Analisa', 'Aktifitas', 'Apotik', 'Analisis', 'Resiko'],
		3, 'Bentuk baku: analisis, aktivitas, apotek, dan risiko.'),
	mc('TWK', 'bahasa', 'Kalimat berikut yang tidak efektif karena mengandung pleonasme adalah ...',
		['Hadirin dimohon berdiri.', 'Para hadirin dimohon berdiri.', 'Para tamu dimohon berdiri.', 'Semua tamu dimohon berdiri.', 'Tamu undangan dimohon berdiri.'],
		1, 'Kata hadirin sudah bermakna jamak, sehingga penambahan kata para merupakan pemborosan (pleonasme).'),
	mc('TWK', 'bahasa', 'Penulisan kata depan dan awalan "di" yang benar terdapat pada kalimat ...',
		['Berkas itu di simpan dilemari.', 'Berkas itu disimpan dilemari.', 'Berkas itu di simpan di lemari.', 'Berkas itu disimpan di lemari.', 'Berkas itu disimpan di-lemari.'],
		3, 'Awalan di- pada kata kerja pasif ditulis serangkai (disimpan), sedangkan kata depan di yang menunjukkan tempat ditulis terpisah (di lemari).'),
	mc('TWK', 'bahasa', 'Penulisan huruf kapital yang tepat sesuai EYD terdapat pada kalimat ...',
		['Rapat diadakan pada Hari Senin, 3 Februari.', 'Rapat diadakan pada hari senin, 3 februari.', 'Rapat diadakan pada hari Senin, 3 Februari.', 'Rapat diadakan pada Hari senin, 3 Februari.', 'Rapat diadakan pada hari Senin, 3 februari.'],
		2, 'Nama hari dan bulan diawali huruf kapital (Senin, Februari), tetapi kata hari di tengah kalimat ditulis dengan huruf kecil.'),
	mc('TWK', 'bahasa', 'Bentuk kata berimbuhan yang baku adalah ...',
		['Merubah', 'Mengubah', 'Mensukseskan', 'Menyolok', 'Mempopulerkan'],
		1, 'Bentuk baku: mengubah (dari kata dasar ubah), menyukseskan, mencolok, dan memopulerkan.'),

	// ---------- Deret ----------
	mc('TIU', 'deret', 'Bilangan selanjutnya dari deret 3, 7, 11, 15, ... adalah ...',
		['17', '18', '19', '20', '21'],
		2, 'Deret aritmetika dengan beda +4: 15 + 4 = 19.'),
	mc('TIU', 'deret', 'Bilangan selanjutnya dari deret 2, 6, 18, 54, ... adalah ...',
		['108', '126', '144', '162', '216'],
		3, 'Deret geometri dengan rasio ×3: 54 × 3 = 162.'),
	mc('TIU', 'deret', 'Bilangan selanjutnya dari deret 1, 1, 2, 3, 5, 8, ... adalah ...',
		['10', '11', '12', '13', '16'],
		3, 'Deret Fibonacci: setiap suku adalah jumlah dua suku sebelumnya, 5 + 8 = 13.'),
	mc('TIU', 'deret', 'Bilangan selanjutnya dari deret 2, 10, 4, 20, 8, 40, ... adalah ...',
		['12', '16', '48', '60', '80'],
		1, 'Deret lompat: suku ganjil 2, 4, 8 (dikali 2) dan suku genap 10, 20, 40 (dikali 2). Suku berikutnya adalah suku ganjil: 8 × 2 = 16.'),
	mc('TIU', 'deret', 'Huruf selanjutnya dari deret A, C, F, J, ... adalah ...',
		['M', 'N', 'O', 'P', 'Q'],
		2, 'Urutan huruf 1, 3, 6, 10 dengan selisih +2, +3, +4. Berikutnya +5 = 15, yaitu huruf O.'),

	// ---------- Aritmetika sosial ----------
	mc('TIU', 'aritmetika', 'Sebuah barang seharga Rp200.000 mendapat diskon 20% kemudian diskon tambahan 10%. Harga yang harus dibayar adalah ...',
		['Rp140.000', 'Rp144.000', 'Rp150.000', 'Rp160.000', 'Rp180.000'],
		1, 'Diskon bertingkat dihitung bertahap: 200.000 × 80% = 160.000, lalu 160.000 × 90% = 144.000.'),
	mc('TIU', 'aritmetika', 'Seorang pedagang membeli barang seharga Rp80.000 dan menjualnya Rp100.000. Persentase keuntungannya adalah ...',
		['20%', '22,5%', '25%', '30%', '80%'],
		2, 'Untung Rp20.000 dibagi harga beli Rp80.000 = 25%.'),
	mc('TIU', 'aritmetika', 'A dapat menyelesaikan suatu pekerjaan dalam 6 hari, sedangkan B dalam 3 hari. Jika dikerjakan bersama, pekerjaan selesai dalam ...',
		['1,5 hari', '2 hari', '2,5 hari', '4,5 hari', '9 hari'],
		1, '1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2, sehingga pekerjaan selesai dalam 2 hari.'),
	mc('TIU', 'aritmetika', 'Sebuah mobil melaju dengan kecepatan rata-rata 60 km/jam. Waktu yang dibutuhkan untuk menempuh jarak 150 km adalah ...',
		['2 jam', '2 jam 15 menit', '2 jam 30 menit', '2 jam 45 menit', '3 jam'],
		2, 'Waktu = jarak ÷ kecepatan = 150 ÷ 60 = 2,5 jam = 2 jam 30 menit.'),
	mc('TIU', 'aritmetika', 'Rata-rata 5 bilangan adalah 12. Setelah ditambah satu bilangan, rata-ratanya menjadi 13. Bilangan yang ditambahkan adalah ...',
		['13', '15', '16', '18', '20'],
		3, 'Jumlah awal 5 × 12 = 60. Jumlah baru 6 × 13 = 78. Bilangan yang ditambahkan = 78 − 60 = 18.'),

	// ---------- Perbandingan kuantitatif ----------
	mc('TIU', 'kuantitatif', 'Jika x = 25% dari 80 dan y = 20% dari 100, maka ...',
		['x > y', 'x < y', 'x = y', 'x = 2y', 'Hubungan x dan y tidak dapat ditentukan'],
		2, 'x = 0,25 × 80 = 20 dan y = 0,2 × 100 = 20, sehingga x = y.'),
	mc('TIU', 'kuantitatif', 'Jika x = √144 dan y = 3² + 2, maka ...',
		['x > y', 'x < y', 'x = y', 'x = 2y', 'Hubungan x dan y tidak dapat ditentukan'],
		0, 'Lambang √ berarti akar positif, jadi x = 12. y = 9 + 2 = 11. Maka x > y.'),
	mc('TIU', 'kuantitatif', 'Jika x² = 49 (x bilangan real) dan y = 7, maka ...',
		['x > y', 'x < y', 'x = y', 'x = 2y', 'Hubungan x dan y tidak dapat ditentukan'],
		4, 'x bisa bernilai 7 atau −7. Jika x = 7 maka x = y, jika x = −7 maka x < y. Karena hubungannya berubah, hubungan tidak dapat ditentukan.'),
	mc('TIU', 'kuantitatif', 'Jika x = 3/4 dan y = 0,8, maka ...',
		['x > y', 'x < y', 'x = y', 'x = 2y', 'Hubungan x dan y tidak dapat ditentukan'],
		1, '3/4 = 0,75, sedangkan y = 0,8. Maka x < y.'),
	mc('TIU', 'kuantitatif', 'Jika x = (−2)³ dan y = (−2)², maka ...',
		['x > y', 'x < y', 'x = y', 'x = 2y', 'Hubungan x dan y tidak dapat ditentukan'],
		1, '(−2)³ = (−2) × (−2) × (−2) = −8, sedangkan (−2)² = 4. Bilangan negatif berpangkat ganjil tetap negatif, sehingga x < y.')
];
