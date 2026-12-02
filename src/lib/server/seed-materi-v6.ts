/**
 * Materi versi 6.
 * TWK: proklamasi dan sidang PPKI, perjuangan dan diplomasi 1945–1949, hierarki hukum dan peradilan, ejaan dan tanda baca.
 * TIU: pangkat, akar, dan pecahan; kosakata dan makna kata.
 * Dipasang sekali lewat seed (meta seed_version = 6).
 */
import type { MaterialSeed } from './seed-materi-v3';
import { mc, type SeedQuestion } from './seed-materi-v4';

export const MATERIALS_V6: MaterialSeed[] = [
	{
		category: 'TWK', topic: 'proklamasi', slug: 'proklamasi-ppki', title: 'Proklamasi & Sidang PPKI', sort: 15,
		summary: 'Peristiwa Rengasdengklok, perumusan teks proklamasi, pembacaan 17 Agustus 1945, dan hasil sidang PPKI.',
		content: `## Menjelang proklamasi

- **14–15 Agustus 1945:** Jepang menyerah kepada Sekutu. Golongan muda mendesak proklamasi segera, sedangkan golongan tua ingin menunggu sidang PPKI.
- **16 Agustus 1945, Peristiwa Rengasdengklok:** golongan muda, antara lain **Sukarni, Wikana, dan Chaerul Saleh**, membawa Soekarno dan Hatta ke Rengasdengklok. Tujuannya menjauhkan keduanya dari pengaruh Jepang agar segera memproklamasikan kemerdekaan.
- **Ahmad Soebardjo** menjemput keduanya kembali ke Jakarta dengan jaminan proklamasi dilaksanakan keesokan harinya.

## Perumusan teks

| Hal | Keterangan |
|---|---|
| Tempat | Rumah **Laksamana Tadashi Maeda**, Jalan Imam Bonjol 1, Jakarta |
| Perumus | Soekarno, Mohammad Hatta, dan Ahmad Soebardjo |
| Pengetik | **Sayuti Melik** |
| Penanda tangan | Soekarno dan Hatta "atas nama bangsa Indonesia", atas usul **Sukarni** |

Perubahan dari naskah tulisan tangan ke naskah ketikan: *tempoh* → *tempo*, *wakil-wakil bangsa Indonesia* → *atas nama bangsa Indonesia*, dan *Djakarta, 17-8-05* → *Djakarta, hari 17 boelan 8 tahoen 05* (tahun 05 adalah tahun Jepang 2605).

## 17 Agustus 1945

- Dibacakan Soekarno sekitar pukul **10.00** di **Jalan Pegangsaan Timur 56**, Jakarta.
- Bendera Merah Putih dijahit **Fatmawati** dan dikibarkan oleh **Latief Hendraningrat** dan **Suhud**.

## Sidang PPKI

| Tanggal | Hasil |
|---|---|
| 18 Agustus 1945 | Mengesahkan UUD 1945; memilih Soekarno sebagai Presiden dan Hatta sebagai Wakil Presiden; Presiden untuk sementara dibantu sebuah komite nasional |
| 19 Agustus 1945 | Membagi wilayah menjadi **8 provinsi** dan membentuk **12 kementerian** |
| 22 Agustus 1945 | Membentuk Komite Nasional Indonesia (KNI), Partai Nasional Indonesia, dan Badan Keamanan Rakyat (BKR) |

> **Jebakan soal:** pembagian 8 provinsi terjadi pada sidang **19 Agustus**, bukan 18 Agustus.

## Delapan provinsi pertama

Sumatra, Jawa Barat, Jawa Tengah, Jawa Timur, Borneo (Kalimantan), Sulawesi, Maluku, dan Sunda Kecil.`
	},
	{
		category: 'TWK', topic: 'perjuangan', slug: 'perjuangan-diplomasi', title: 'Perjuangan & Diplomasi 1945–1949', sort: 16,
		summary: 'Pertempuran mempertahankan kemerdekaan, Linggarjati, Renville, Roem-Roijen, KMB, dan PDRI.',
		content: `## Pertempuran mempertahankan kemerdekaan

| Peristiwa | Waktu | Catatan |
|---|---|---|
| Pertempuran Lima Hari | Oktober 1945, Semarang | Melawan tentara Jepang |
| Pertempuran Surabaya | 10 November 1945 | Dipicu tewasnya Brigjen Mallaby; Bung Tomo membakar semangat rakyat; diperingati sebagai Hari Pahlawan |
| Palagan Ambarawa | 12–15 Desember 1945 | Dipimpin Kolonel Soedirman; diperingati sebagai Hari Juang Kartika (Hari Juang TNI AD) |
| Bandung Lautan Api | 24 Maret 1946 | Rakyat membakar kota agar tidak dimanfaatkan Sekutu |
| Puputan Margarana | 20 November 1946, Bali | Dipimpin I Gusti Ngurah Rai |
| Serangan Umum 1 Maret | 1949, Yogyakarta | Membuktikan kepada dunia bahwa TNI masih ada |

## Jalur diplomasi

| Perundingan | Waktu | Isi utama |
|---|---|---|
| Linggarjati | Disepakati November 1946, ditandatangani Maret 1947 | Belanda mengakui secara de facto wilayah RI atas **Jawa, Sumatra, dan Madura** |
| Renville | 17 Januari 1948, di atas kapal USS Renville | Wilayah RI makin sempit; berlaku **garis demarkasi Van Mook** |
| Roem-Roijen | 7 Mei 1949 | Pemerintah RI dikembalikan ke Yogyakarta; disepakati menuju KMB |
| Konferensi Meja Bundar | 23 Agustus – 2 November 1949, Den Haag | Belanda menyerahkan kedaulatan kepada RIS; masalah Irian Barat ditunda satu tahun |

## Agresi militer Belanda

- **Agresi Militer I:** 21 Juli 1947, melanggar Perjanjian Linggarjati.
- **Agresi Militer II:** 19 Desember 1948, Yogyakarta diduduki dan Soekarno-Hatta ditawan.

## Komisi Tiga Negara (KTN)

Dibentuk PBB untuk menengahi Indonesia dan Belanda:

| Negara | Dipilih oleh |
|---|---|
| Australia | Indonesia |
| Belgia | Belanda |
| Amerika Serikat | Pihak netral, dipilih Australia dan Belgia |

Kemudian KTN diganti menjadi **UNCI** (United Nations Commission for Indonesia).

## PDRI

Saat Agresi Militer II, **Sjafruddin Prawiranegara** membentuk Pemerintah Darurat Republik Indonesia di **Bukittinggi**, Sumatra Barat, agar pemerintahan RI tetap berjalan. Tanggal 19 Desember diperingati sebagai **Hari Bela Negara**.

> **Hafalkan pasangan:** Linggarjati–de facto Jawa, Sumatra, Madura; Renville–garis Van Mook; Roem-Roijen–kembali ke Yogyakarta; KMB–pengakuan kedaulatan.`
	},
	{
		category: 'TWK', topic: 'hukum', slug: 'hierarki-hukum-peradilan', title: 'Hierarki Hukum & Peradilan', sort: 17,
		summary: 'Urutan peraturan perundang-undangan, Perppu, asas hukum, dan lingkungan peradilan di Indonesia.',
		content: `## Negara hukum

Pasal 1 ayat (3) UUD 1945: **Negara Indonesia adalah negara hukum.** Artinya kekuasaan dijalankan berdasarkan hukum, bukan kekuasaan semata.

## Hierarki peraturan perundang-undangan

Menurut **UU Nomor 12 Tahun 2011 Pasal 7**, dari yang tertinggi:

1. Undang-Undang Dasar 1945
2. Ketetapan MPR
3. Undang-Undang / Peraturan Pemerintah Pengganti Undang-Undang (Perppu)
4. Peraturan Pemerintah (PP)
5. Peraturan Presiden (Perpres)
6. Peraturan Daerah Provinsi
7. Peraturan Daerah Kabupaten/Kota

> **Yang sering menjebak:** Perppu **setara** dengan undang-undang, Peraturan Pemerintah berada **di atas** Peraturan Presiden, dan peraturan menteri **tidak** termasuk dalam tujuh jenis hierarki ini.

## Perppu

- Ditetapkan Presiden dalam **hal ihwal kegentingan yang memaksa** (Pasal 22 UUD 1945).
- Harus mendapat persetujuan DPR pada persidangan berikutnya. Jika tidak disetujui, Perppu harus dicabut.
- Kedudukannya **setara dengan undang-undang**.

## Asas-asas hukum

| Asas | Arti |
|---|---|
| Lex superior derogat legi inferiori | Peraturan yang lebih tinggi mengesampingkan yang lebih rendah |
| Lex specialis derogat legi generali | Peraturan yang khusus mengesampingkan yang umum |
| Lex posterior derogat legi priori | Peraturan yang baru mengesampingkan yang lama |
| Praduga tak bersalah | Seseorang dianggap tidak bersalah sampai ada putusan berkekuatan hukum tetap |
| Nonretroaktif | Hukum tidak berlaku surut |

## Lembaga peradilan

Pasal 24 ayat (2): kekuasaan kehakiman dilakukan oleh **Mahkamah Agung** beserta badan peradilan di bawahnya, dan oleh **Mahkamah Konstitusi**.

| Lingkungan peradilan di bawah MA | Mengadili |
|---|---|
| Peradilan umum | Perkara pidana dan perdata umum |
| Peradilan agama | Perkara perkawinan, waris, wakaf, dan ekonomi syariah bagi yang beragama Islam |
| Peradilan militer | Tindak pidana oleh anggota TNI |
| Peradilan tata usaha negara | Sengketa akibat keputusan pejabat tata usaha negara |

Tingkatan di peradilan umum: **pengadilan negeri** (tingkat pertama) → **pengadilan tinggi** (banding) → **Mahkamah Agung** (kasasi dan peninjauan kembali).

## Pengujian peraturan

- UU terhadap UUD diuji di **Mahkamah Konstitusi**.
- Peraturan di bawah UU terhadap UU diuji di **Mahkamah Agung**.`
	},
	{
		category: 'TWK', topic: 'ejaan', slug: 'ejaan-tanda-baca', title: 'Ejaan & Tanda Baca (EYD V)', sort: 18,
		summary: 'Partikel pun, unsur terikat, gabungan kata, penggunaan koma, dan penulisan angka.',
		content: `## Partikel *pun*

- Umumnya ditulis **terpisah**: *apa pun*, *siapa pun*, *ke mana pun*, *kami pun*.
- Ditulis **serangkai** pada kata penghubung yang sudah padu: **adapun, andaipun, ataupun, bagaimanapun, biarpun, kalaupun, kendatipun, maupun, meskipun, sekalipun, walaupun**.

> **Cara cepat:** jika *pun* bisa diganti "juga", tulis terpisah. Jika kata itu berfungsi sebagai kata penghubung ("meskipun", "walaupun"), tulis serangkai.

## Unsur terikat

Ditulis **serangkai** dengan kata yang mengikutinya: *antar-, pasca-, pra-, non-, multi-, swa-, tuna-, ekstra-, inter-, semi-, sub-, super-*.

| Benar | Salah |
|---|---|
| antarkota | antar kota |
| pascasarjana | pasca sarjana |
| nonformal | non formal |
| multifungsi | multi fungsi |
| swadaya | swa daya |

Jika diikuti kata berhuruf kapital, gunakan tanda hubung: *non-Indonesia*, *pan-Afrika*.

## Gabungan kata

| Bentuk | Aturan | Contoh |
|---|---|---|
| Gabungan kata biasa | Ditulis terpisah | kerja sama, tanggung jawab, rumah sakit |
| Mendapat awalan **atau** akhiran saja | Tetap terpisah | bekerja sama, bertanggung jawab, tanggung jawabnya |
| Mendapat awalan **dan** akhiran sekaligus | Ditulis serangkai | pertanggungjawaban, dilipatgandakan, menyebarluaskan |
| Sudah padu | Ditulis serangkai | bilamana, kacamata, matahari, sukarela, segitiga |

## Tanda koma

- Dipakai **sebelum** kata penghubung *tetapi, melainkan, sedangkan*: *Ia rajin, tetapi kurang teliti.*
- Dipakai **setelah anak kalimat** yang mendahului induk kalimat: *Jika hujan turun, acara dipindahkan ke aula.*
- **Tidak** dipakai bila anak kalimat berada di belakang: *Acara dipindahkan ke aula jika hujan turun.*
- **Tidak** dipakai sebelum kata *bahwa*: *Saya tahu bahwa ia jujur.*
- Dipakai setelah kata atau ungkapan penghubung antarkalimat: *Oleh karena itu, ...*, *Jadi, ...*

## Penulisan angka dan bilangan

- Bilangan di **awal kalimat** ditulis dengan huruf: *Dua puluh peserta hadir pagi ini.*
- Bilangan tingkat: *abad ke-21* atau *abad XXI*, *lantai ke-3*.
- Mata uang tanpa spasi: *Rp50.000,00*.
- Bilangan yang dapat dinyatakan dengan satu atau dua kata ditulis dengan huruf dalam teks biasa: *tiga buku*, *dua puluh orang*.

## Huruf miring

Dipakai untuk kata atau ungkapan dalam bahasa daerah atau asing yang belum diserap, misalnya *online* (padanannya *daring*) dan *offline* (*luring*).`
	},
	{
		category: 'TIU', topic: 'pangkat', slug: 'pangkat-akar-pecahan', title: 'Pangkat, Akar & Pecahan', sort: 11,
		summary: 'Sifat bilangan berpangkat, bentuk akar, operasi pecahan, dan hafalan kuadrat untuk berhitung cepat.',
		content: `## Sifat bilangan berpangkat

| Sifat | Contoh |
|---|---|
| aᵐ × aⁿ = aᵐ⁺ⁿ | 2³ × 2⁴ = 2⁷ = 128 |
| aᵐ : aⁿ = aᵐ⁻ⁿ | 5⁶ : 5⁴ = 5² = 25 |
| (aᵐ)ⁿ = aᵐˣⁿ | (3²)³ = 3⁶ = 729 |
| a⁰ = 1 | 2026⁰ = 1 |
| a⁻ⁿ = 1/aⁿ | 2⁻³ = 1/8 |

## Bentuk akar

- √(a × b) = √a × √b. Sederhanakan dengan mencari faktor kuadrat: √50 = √(25 × 2) = 5√2.
- Akar sejenis bisa dijumlahkan: 5√2 − 3√2 = 2√2.
- √a × √a = a.

## Hafalan kuadrat dan pangkat tiga

| n | n² | n | n² | n | n³ |
|---|---|---|---|---|---|
| 11 | 121 | 16 | 256 | 2 | 8 |
| 12 | 144 | 17 | 289 | 3 | 27 |
| 13 | 169 | 18 | 324 | 4 | 64 |
| 14 | 196 | 19 | 361 | 5 | 125 |
| 15 | 225 | 25 | 625 | 6 | 216 |

> **Trik kuadrat berakhiran 5:** kalikan puluhan dengan bilangan berikutnya, lalu tambahkan 25. Contoh 35² → 3 × 4 = 12, ditambah 25 di belakang → 1.225.

## Selisih dua kuadrat

**a² − b² = (a + b)(a − b)**

Contoh: 25² − 15² = (25 + 15)(25 − 15) = 40 × 10 = 400. Jauh lebih cepat daripada menghitung 625 − 225.

## Operasi pecahan

- **Penjumlahan dan pengurangan:** samakan penyebut dengan KPK. 3/4 + 5/6 = 9/12 + 10/12 = 19/12 = 1 7/12.
- **Perkalian:** kalikan pembilang dengan pembilang, penyebut dengan penyebut. Sederhanakan silang lebih dulu agar angkanya kecil.
- **Pembagian:** kalikan dengan kebalikan pecahan pembagi. 2/3 : 4/9 = 2/3 × 9/4 = 3/2.
- **Membandingkan pecahan:** kali silang. 5/8 dan 3/5 → 5 × 5 = 25 dan 3 × 8 = 24, sehingga 5/8 lebih besar.

## Desimal

- 0,1 × 0,1 = 0,01 (jumlah angka di belakang koma dijumlahkan).
- Membagi dengan 0,25 sama dengan mengalikan dengan 4; membagi dengan 0,5 sama dengan mengalikan dengan 2.`
	},
	{
		category: 'TIU', topic: 'kosakata', slug: 'kosakata-makna-kata', title: 'Kosakata & Makna Kata', sort: 12,
		summary: 'Daftar sinonim dan antonim yang sering diujikan, homonim, polisemi, serta makna denotasi dan konotasi.',
		content: `## Sinonim yang sering diujikan

| Kata | Sinonim |
|---|---|
| Efektif | Mangkus |
| Efisien | Sangkil |
| Remunerasi | Imbalan, gaji |
| Kredibel | Dapat dipercaya |
| Kompeten | Cakap, mampu |
| Akurat | Cermat, tepat |
| Ambigu | Bermakna ganda |
| Nirlaba | Tidak mencari keuntungan |
| Elegi | Syair ratapan |
| Euforia | Kegembiraan berlebihan |
| Adaptasi | Penyesuaian |
| Asumsi | Anggapan, dugaan |
| Intensif | Sungguh-sungguh dan terus-menerus |
| Insentif | Tambahan penghasilan sebagai pendorong |

> **Waspadai kata mirip:** *intensif* ≠ *insentif*, *efektif* ≠ *efisien*, *kreditor* (pemberi pinjaman) ≠ *debitur* (peminjam).

## Antonim yang sering diujikan

| Kata | Antonim |
|---|---|
| Eksplisit | Implisit |
| Skeptis | Yakin, percaya |
| Konservatif | Progresif |
| Ekstrovert | Introvert |
| Optimis | Pesimis |
| Statis | Dinamis |
| Homogen | Heterogen |
| Defisit | Surplus |
| Sentralisasi | Desentralisasi |
| Makro | Mikro |

## Relasi makna

| Jenis | Arti | Contoh |
|---|---|---|
| Homonim | Ejaan dan bunyi sama, makna berbeda | *bisa* (racun) – *bisa* (mampu) |
| Homofon | Bunyi sama, ejaan berbeda | *bank* – *bang* |
| Homograf | Ejaan sama, bunyi dan makna berbeda | *apel* (buah) – *apel* (upacara) |
| Polisemi | Satu kata dengan beberapa makna yang masih berkaitan | *kepala* sekolah, *kepala* surat, *kepala* manusia |
| Hiponim | Kata yang maknanya tercakup dalam kata lain | *mawar* adalah hiponim dari *bunga* |

## Denotasi dan konotasi

- **Denotasi:** makna sebenarnya. *Rumah itu terbakar.*
- **Konotasi:** makna tambahan atau kiasan. *Ia menjadi kambing hitam dalam masalah itu* (orang yang disalahkan).

## Strategi menjawab

1. Tentukan dulu apakah soal meminta sinonim atau antonim. Kesalahan paling sering adalah salah membaca perintah.
2. Pakai kata dalam kalimat, lalu ganti dengan pilihan jawaban.
3. Jika tidak tahu artinya, cari akar kata atau kata serapan yang mirip, lalu eliminasi pilihan yang jelas tidak berkaitan.`
	}
];

export const QUESTIONS_V6: SeedQuestion[] = [
	// ---------- Proklamasi dan PPKI ----------
	mc('TWK', 'proklamasi', 'Teks proklamasi kemerdekaan Indonesia dirumuskan di rumah ...',
		['Ir. Soekarno', 'Mohammad Hatta', 'Laksamana Tadashi Maeda', 'Ahmad Soebardjo', 'Djiaw Kie Siong'],
		2, 'Teks proklamasi dirumuskan pada malam 16–17 Agustus 1945 di rumah Laksamana Tadashi Maeda, Jalan Imam Bonjol 1, Jakarta. Rumah Djiaw Kie Siong berada di Rengasdengklok.'),
	mc('TWK', 'proklamasi', 'Naskah proklamasi yang ditulis tangan Soekarno kemudian diketik oleh ...',
		['Sukarni', 'Sayuti Melik', 'Chaerul Saleh', 'B.M. Diah', 'Latief Hendraningrat'],
		1, 'Sayuti Melik mengetik naskah proklamasi dengan beberapa perubahan dari naskah tulisan tangan.'),
	mc('TWK', 'proklamasi', 'Berikut ini yang bukan hasil sidang PPKI tanggal 18 Agustus 1945 adalah ...',
		['Mengesahkan UUD 1945', 'Memilih Soekarno sebagai Presiden', 'Memilih Hatta sebagai Wakil Presiden', 'Presiden untuk sementara dibantu komite nasional', 'Membagi wilayah Indonesia menjadi 8 provinsi'],
		4, 'Pembagian wilayah menjadi 8 provinsi dan pembentukan 12 kementerian adalah hasil sidang PPKI 19 Agustus 1945.'),
	mc('TWK', 'proklamasi', 'Bendera Merah Putih pada upacara proklamasi 17 Agustus 1945 dikibarkan oleh ...',
		['Sukarni dan Wikana', 'Latief Hendraningrat dan Suhud', 'Fatmawati dan Sayuti Melik', 'Chaerul Saleh dan Sukarni', 'Ahmad Soebardjo dan Hatta'],
		1, 'Bendera yang dijahit Fatmawati dikibarkan oleh Latief Hendraningrat dan Suhud.'),
	mc('TWK', 'proklamasi', 'Tujuan golongan muda membawa Soekarno dan Hatta ke Rengasdengklok adalah ...',
		['Melindungi mereka dari serangan Sekutu', 'Menjauhkan mereka dari pengaruh Jepang agar segera memproklamasikan kemerdekaan', 'Mempersiapkan sidang PPKI', 'Menyusun rancangan UUD', 'Bertemu dengan pimpinan tentara Jepang'],
		1, 'Golongan muda ingin proklamasi segera dilakukan tanpa campur tangan Jepang, sehingga membawa Soekarno dan Hatta ke Rengasdengklok pada 16 Agustus 1945.'),

	// ---------- Perjuangan dan diplomasi ----------
	mc('TWK', 'perjuangan', 'Dalam Perjanjian Linggarjati, Belanda mengakui secara de facto wilayah Republik Indonesia yang meliputi ...',
		['Jawa dan Bali', 'Jawa, Sumatra, dan Madura', 'Seluruh bekas Hindia Belanda', 'Sumatra dan Kalimantan', 'Jawa dan Sulawesi'],
		1, 'Perjanjian Linggarjati mengakui secara de facto wilayah RI atas Jawa, Sumatra, dan Madura.'),
	mc('TWK', 'perjuangan', 'Anggota Komisi Tiga Negara (KTN) yang dipilih oleh Indonesia adalah ...',
		['Amerika Serikat', 'Belgia', 'Australia', 'India', 'Inggris'],
		2, 'Indonesia memilih Australia, Belanda memilih Belgia, lalu keduanya memilih Amerika Serikat sebagai pihak netral.'),
	mc('TWK', 'perjuangan', 'Pemerintah Darurat Republik Indonesia (PDRI) dibentuk di Bukittinggi pada masa Agresi Militer II dan dipimpin oleh ...',
		['Soedirman', 'Sjafruddin Prawiranegara', 'Sutan Sjahrir', 'Mohammad Natsir', 'Amir Sjarifuddin'],
		1, 'Sjafruddin Prawiranegara memimpin PDRI di Bukittinggi setelah Soekarno dan Hatta ditawan Belanda pada Agresi Militer II, 19 Desember 1948.'),
	mc('TWK', 'perjuangan', 'Perundingan yang menghasilkan kesepakatan dikembalikannya pemerintahan RI ke Yogyakarta pada tahun 1949 adalah ...',
		['Linggarjati', 'Renville', 'Roem-Roijen', 'Konferensi Meja Bundar', 'Konferensi Inter-Indonesia'],
		2, 'Perjanjian Roem-Roijen (7 Mei 1949) antara Mohammad Roem dan Herman van Roijen menyepakati kembalinya pemerintah RI ke Yogyakarta dan persiapan KMB.'),
	mc('TWK', 'perjuangan', 'Pertempuran Puputan Margarana di Bali tahun 1946 dipimpin oleh ...',
		['Bung Tomo', 'I Gusti Ngurah Rai', 'Pattimura', 'Mohammad Toha', 'Robert Wolter Monginsidi'],
		1, 'Puputan Margarana (20 November 1946) dipimpin Letnan Kolonel I Gusti Ngurah Rai.'),

	// ---------- Hierarki hukum dan peradilan ----------
	mc('TWK', 'hukum', 'Menurut UU Nomor 12 Tahun 2011, jenis peraturan yang berada tepat di bawah Undang-Undang/Perppu adalah ...',
		['Ketetapan MPR', 'Peraturan Presiden', 'Peraturan Pemerintah', 'Peraturan Daerah Provinsi', 'Peraturan Menteri'],
		2, 'Urutannya: UUD 1945, TAP MPR, UU/Perppu, Peraturan Pemerintah, Peraturan Presiden, Perda Provinsi, Perda Kabupaten/Kota.'),
	mc('TWK', 'hukum', 'Peraturan yang ditetapkan Presiden dalam hal ihwal kegentingan yang memaksa disebut ...',
		['Peraturan Pemerintah', 'Peraturan Presiden', 'Perppu', 'Keputusan Presiden', 'Instruksi Presiden'],
		2, 'Pasal 22 UUD 1945: dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu), yang harus disetujui DPR pada persidangan berikutnya.'),
	mc('TWK', 'hukum', 'Asas hukum yang menyatakan peraturan yang bersifat khusus mengesampingkan peraturan yang bersifat umum adalah ...',
		['Lex superior derogat legi inferiori', 'Lex specialis derogat legi generali', 'Lex posterior derogat legi priori', 'Presumption of innocence', 'Nullum delictum'],
		1, 'Lex specialis derogat legi generali: aturan khusus mengesampingkan aturan umum.'),
	mc('TWK', 'hukum', 'Berikut ini yang tidak termasuk lingkungan peradilan di bawah Mahkamah Agung adalah ...',
		['Peradilan umum', 'Peradilan agama', 'Peradilan militer', 'Peradilan tata usaha negara', 'Peradilan konstitusi'],
		4, 'Empat lingkungan peradilan di bawah MA: umum, agama, militer, dan tata usaha negara. Perkara konstitusi ditangani Mahkamah Konstitusi yang berdiri sendiri.'),
	mc('TWK', 'hukum', 'Ketentuan bahwa Negara Indonesia adalah negara hukum terdapat dalam UUD 1945 ...',
		['Pasal 1 ayat (1)', 'Pasal 1 ayat (2)', 'Pasal 1 ayat (3)', 'Pasal 24 ayat (1)', 'Pasal 27 ayat (1)'],
		2, 'Pasal 1 ayat (3): Negara Indonesia adalah negara hukum. Ayat (1) tentang bentuk negara kesatuan berbentuk republik, ayat (2) tentang kedaulatan rakyat.'),

	// ---------- Ejaan dan tanda baca ----------
	mc('TWK', 'ejaan', 'Kalimat dengan penulisan partikel "pun" yang benar adalah ...',
		['Walau pun hujan, ia tetap datang.', 'Apapun yang terjadi, kami siap.', 'Meskipun lelah, ia tetap bekerja.', 'Siapapun boleh mendaftar.', 'Ke manapun ia pergi, ia membawa buku.'],
		2, '"Meskipun" adalah kata penghubung yang ditulis serangkai. "Apa pun", "siapa pun", dan "ke mana pun" ditulis terpisah, sedangkan "walaupun" ditulis serangkai.'),
	mc('TWK', 'ejaan', 'Penulisan unsur terikat yang benar adalah ...',
		['antar kota', 'pasca sarjana', 'nonformal', 'multi fungsi', 'swa daya'],
		2, 'Unsur terikat seperti antar-, pasca-, non-, multi-, dan swa- ditulis serangkai: antarkota, pascasarjana, nonformal, multifungsi, swadaya.'),
	mc('TWK', 'ejaan', 'Penulisan gabungan kata yang benar adalah ...',
		['pertanggung jawaban', 'bertanggungjawab', 'pertanggungjawaban', 'di lipat gandakan', 'kerjasama'],
		2, 'Gabungan kata yang mendapat awalan dan akhiran sekaligus ditulis serangkai (pertanggungjawaban). Jika hanya mendapat awalan, tetap terpisah (bertanggung jawab). "Kerja sama" ditulis terpisah.'),
	mc('TWK', 'ejaan', 'Kalimat dengan penggunaan tanda koma yang tepat adalah ...',
		['Acara dipindahkan ke aula, jika hujan turun.', 'Saya tahu, bahwa ia jujur.', 'Ia rajin tetapi kurang teliti.', 'Jika hujan turun, acara dipindahkan ke aula.', 'Jika hujan turun acara dipindahkan ke aula.'],
		3, 'Koma dipakai setelah anak kalimat yang mendahului induk kalimat. Koma tidak dipakai bila anak kalimat di belakang, tidak dipakai sebelum "bahwa", dan wajib dipakai sebelum "tetapi".'),
	mc('TWK', 'ejaan', 'Penulisan bilangan yang sesuai dengan EYD adalah ...',
		['20 peserta hadir pagi ini.', 'Dua puluh peserta hadir pagi ini.', 'Peristiwa itu terjadi pada abad ke 21.', 'Harganya Rp 50.000,00.', 'Kantornya di lantai ke 3.'],
		1, 'Bilangan di awal kalimat ditulis dengan huruf. Bilangan tingkat memakai tanda hubung (abad ke-21, lantai ke-3), dan lambang mata uang ditulis tanpa spasi (Rp50.000,00).'),

	// ---------- Pangkat, akar, pecahan ----------
	mc('TIU', 'pangkat', 'Hasil dari 2⁵ × 2³ : 2⁶ adalah ...',
		['2', '4', '8', '16', '32'],
		1, '2⁵ × 2³ = 2⁸. Lalu 2⁸ : 2⁶ = 2² = 4.'),
	mc('TIU', 'pangkat', 'Hasil dari √144 + √81 adalah ...',
		['15', '19', '21', '23', '25'],
		2, '√144 = 12 dan √81 = 9, sehingga 12 + 9 = 21.'),
	mc('TIU', 'pangkat', 'Hasil dari 25² − 15² adalah ...',
		['100', '200', '300', '400', '500'],
		3, 'Gunakan selisih dua kuadrat: (25 + 15)(25 − 15) = 40 × 10 = 400.'),
	mc('TIU', 'pangkat', 'Hasil dari 3/4 + 5/6 adalah ...',
		['8/10', '1 1/12', '1 5/12', '1 7/12', '1 3/4'],
		3, 'Samakan penyebut menjadi 12: 9/12 + 10/12 = 19/12 = 1 7/12.'),
	mc('TIU', 'pangkat', 'Bentuk sederhana dari √50 − √18 adalah ...',
		['√32', '2√2', '4√2', '8√2', '√2'],
		1, '√50 = 5√2 dan √18 = 3√2, sehingga 5√2 − 3√2 = 2√2.'),

	// ---------- Kosakata ----------
	mc('TIU', 'kosakata', 'Sinonim kata EFISIEN adalah ...',
		['Mangkus', 'Sangkil', 'Tangkas', 'Giat', 'Lazim'],
		1, 'Efisien berpadanan dengan sangkil, sedangkan efektif berpadanan dengan mangkus.'),
	mc('TIU', 'kosakata', 'Antonim kata EKSPLISIT adalah ...',
		['Tegas', 'Jelas', 'Implisit', 'Terbuka', 'Gamblang'],
		2, 'Eksplisit berarti dinyatakan dengan jelas; lawannya implisit, yaitu tersirat.'),
	mc('TIU', 'kosakata', 'Kata "bisa" pada kalimat "Bisa ular itu mematikan" dan "Saya bisa datang besok" merupakan contoh ...',
		['Sinonim', 'Antonim', 'Homonim', 'Hiponim', 'Polisemi'],
		2, 'Homonim adalah kata dengan ejaan dan bunyi sama tetapi maknanya tidak berkaitan: bisa (racun) dan bisa (mampu).'),
	mc('TIU', 'kosakata', 'Sinonim kata REMUNERASI adalah ...',
		['Pengurangan', 'Imbalan', 'Pemberhentian', 'Penilaian', 'Pengangkatan'],
		1, 'Remunerasi berarti imbalan atau gaji yang diberikan atas jasa atau pekerjaan.'),
	mc('TIU', 'kosakata', 'Antonim kata SKEPTIS adalah ...',
		['Ragu', 'Curiga', 'Yakin', 'Kritis', 'Sinis'],
		2, 'Skeptis berarti kurang percaya atau ragu-ragu. Lawannya adalah yakin atau percaya.')
];
