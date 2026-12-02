/**
 * Materi versi 5.
 * TWK: Pancasila sebagai ideologi, politik luar negeri bebas aktif.
 * TIU: geometri, aljabar dan soal umur.
 * TKP: pengendalian diri dan adaptasi, kepemimpinan dan inisiatif.
 * Dipasang sekali lewat seed (meta seed_version = 5).
 */
import type { MaterialSeed } from './seed-materi-v3';
import { mc, tkp, type SeedQuestion } from './seed-materi-v4';

export const MATERIALS_V5: MaterialSeed[] = [
	{
		category: 'TWK', topic: 'ideologi', slug: 'pancasila-ideologi', title: 'Pancasila sebagai Ideologi', sort: 13,
		summary: 'Kedudukan dan fungsi Pancasila, ideologi terbuka, tiga tingkatan nilai, dan perbandingan ideologi dunia.',
		content: `## Kedudukan dan fungsi Pancasila

| Kedudukan | Makna |
|---|---|
| Dasar negara | Landasan penyelenggaraan negara, tercantum dalam Pembukaan UUD 1945 alinea IV |
| Ideologi negara | Cita-cita dan tujuan bersama bangsa |
| Pandangan hidup bangsa | Pedoman sikap dan perilaku sehari-hari |
| Sumber dari segala sumber hukum | Setiap peraturan tidak boleh bertentangan dengan Pancasila (UU 12/2011 Pasal 2) |
| Perjanjian luhur | Disepakati para pendiri bangsa saat negara didirikan |

## Pancasila sebagai ideologi terbuka

Ideologi terbuka nilai-nilainya digali dari budaya bangsa sendiri, tidak dipaksakan dari luar, dan mampu menyesuaikan diri dengan perkembangan zaman tanpa mengubah nilai dasarnya.

| Tingkatan nilai | Sifat | Contoh |
|---|---|---|
| Nilai dasar | Tetap, tidak berubah | Lima sila dalam Pembukaan UUD 1945 |
| Nilai instrumental | Bisa disesuaikan dengan zaman | UUD, undang-undang, kebijakan pemerintah |
| Nilai praksis | Pelaksanaan nyata | Sikap toleran, gotong royong, musyawarah di lingkungan kerja |

> **Kunci soal:** jika pilihannya "dapat berubah mengikuti zaman", itu nilai instrumental. Jika "tidak boleh diubah", itu nilai dasar.

## Perbandingan ideologi

| Ideologi | Ciri utama | Bedanya dengan Pancasila |
|---|---|---|
| Liberalisme | Kebebasan individu di atas segalanya | Pancasila menyeimbangkan kepentingan pribadi dan bersama |
| Komunisme | Kepemilikan kolektif, masyarakat tanpa kelas, menolak agama | Pancasila berketuhanan dan mengakui hak milik pribadi |
| Fasisme | Kekuasaan terpusat pada satu pemimpin atau ras | Pancasila menjunjung kedaulatan rakyat dan kemanusiaan |

## Contoh pengamalan per sila

1. **Ketuhanan:** menghormati kebebasan orang lain beribadah menurut agamanya.
2. **Kemanusiaan:** memperlakukan semua orang setara tanpa membedakan suku atau agama.
3. **Persatuan:** mendahulukan kepentingan bangsa di atas kepentingan pribadi atau golongan.
4. **Kerakyatan:** mengutamakan musyawarah untuk mufakat dan menerima hasil keputusan bersama.
5. **Keadilan sosial:** bersikap adil, tidak boros, dan menghargai hasil karya orang lain.

## Peristiwa dan lembaga terkait

- **1 Juni:** Hari Lahir Pancasila. **1 Oktober:** Hari Kesaktian Pancasila.
- **TAP MPR No. XVIII/MPR/1998** mencabut TAP tentang P4 dan menegaskan Pancasila sebagai dasar negara.
- **BPIP** (Badan Pembinaan Ideologi Pancasila) membantu Presiden membina ideologi Pancasila.`
	},
	{
		category: 'TWK', topic: 'luarnegeri', slug: 'politik-luar-negeri', title: 'Politik Luar Negeri Bebas Aktif', sort: 14,
		summary: 'Dasar politik bebas aktif, Konferensi Asia Afrika, Gerakan Non-Blok, ASEAN, dan peran Indonesia di PBB.',
		content: `## Dasar politik luar negeri

- **Pembukaan UUD 1945 alinea IV:** ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial.
- **Pasal 11:** Presiden menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain dengan persetujuan DPR.
- **Pasal 13:** Presiden mengangkat duta dan konsul.
- **UU Nomor 37 Tahun 1999** tentang Hubungan Luar Negeri.

## Arti bebas aktif

- **Bebas:** tidak memihak blok kekuatan mana pun.
- **Aktif:** ikut berperan menjaga perdamaian dunia dan meredakan ketegangan.

Gagasan ini disampaikan **Mohammad Hatta** dalam pidato *Mendayung di Antara Dua Karang* di depan BP KNIP pada **2 September 1948**, saat dunia terbelah antara blok Barat dan blok Timur.

## Peran Indonesia di dunia

| Peristiwa | Waktu dan tempat | Catatan |
|---|---|---|
| Masuk PBB | 28 September 1950 | Anggota ke-60 |
| Konferensi Asia Afrika | 18–24 April 1955, Bandung | Dihadiri 29 negara, menghasilkan Dasasila Bandung |
| Pasukan Garuda I | 1957 | Misi perdamaian PBB pertama yang diikuti Indonesia, ke Timur Tengah |
| KTT I Gerakan Non-Blok | 1961, Beograd | Soekarno termasuk tokoh pendiri bersama Nehru, Nasser, Tito, dan Nkrumah |
| Keluar dari PBB | Januari 1965 | Kembali menjadi anggota pada September 1966 |
| Berdirinya ASEAN | 8 Agustus 1967, Bangkok | Melalui Deklarasi Bangkok |

## ASEAN

Lima negara pendiri dan wakilnya saat menandatangani Deklarasi Bangkok:

| Negara | Tokoh |
|---|---|
| Indonesia | Adam Malik |
| Malaysia | Tun Abdul Razak |
| Filipina | Narciso Ramos |
| Singapura | S. Rajaratnam |
| Thailand | Thanat Khoman |

Sekretariat ASEAN berkedudukan di **Jakarta**.

> **Jebakan soal:** Gerakan Non-Blok tidak berdiri di Bandung. KAA 1955 di Bandung menjadi cikal bakalnya, sedangkan KTT pertama GNB berlangsung di Beograd tahun 1961.`
	},
	{
		category: 'TIU', topic: 'geometri', slug: 'geometri-dasar', title: 'Geometri Dasar', sort: 9,
		summary: 'Rumus luas, keliling, volume, teorema Pythagoras, dan sudut bangun datar.',
		content: `## Bangun datar

| Bangun | Keliling | Luas |
|---|---|---|
| Persegi (sisi s) | 4s | s × s |
| Persegi panjang | 2 × (p + l) | p × l |
| Segitiga | Jumlah ketiga sisi | ½ × alas × tinggi |
| Jajar genjang | 2 × (a + b) | alas × tinggi |
| Trapesium | Jumlah keempat sisi | ½ × (sisi sejajar 1 + sisi sejajar 2) × tinggi |
| Lingkaran (jari-jari r) | 2πr | πr² |

> **Pilih π yang memudahkan:** gunakan 22/7 bila jari-jari kelipatan 7, dan 3,14 bila tidak.

## Bangun ruang

| Bangun | Volume |
|---|---|
| Kubus (rusuk s) | s³ |
| Balok | p × l × t |
| Tabung | πr² × t |
| Kerucut | ⅓ × πr² × t |
| Limas | ⅓ × luas alas × t |
| Bola | 4/3 × πr³ |

## Teorema Pythagoras

Pada segitiga siku-siku: **c² = a² + b²**, dengan c sisi miring.

Tripel yang sering muncul (dan kelipatannya):

| Tripel | Kelipatan 2 | Kelipatan 3 |
|---|---|---|
| 3, 4, 5 | 6, 8, 10 | 9, 12, 15 |
| 5, 12, 13 | 10, 24, 26 | 15, 36, 39 |
| 8, 15, 17 | 16, 30, 34 | — |
| 7, 24, 25 | — | — |

## Sudut

- Jumlah sudut dalam segitiga **180°**.
- Jumlah sudut dalam segi-*n*: **(n − 2) × 180°**. Contoh segilima: 3 × 180° = 540°.
- Sudut berpelurus berjumlah 180°, sudut berpenyiku berjumlah 90°.
- Satu putaran penuh 360°.

## Perubahan ukuran

Jika semua sisi diperbesar *k* kali, **luas menjadi k² kali** dan **volume menjadi k³ kali**. Contoh: rusuk kubus dibuat 2 kali lipat, volumenya menjadi 8 kali lipat.`
	},
	{
		category: 'TIU', topic: 'aljabar', slug: 'aljabar-soal-umur', title: 'Aljabar & Soal Umur', sort: 10,
		summary: 'Persamaan linear, sistem dua variabel, trik penjumlahan, perbandingan bertingkat, dan soal umur.',
		content: `## Persamaan linear satu variabel

Pindahkan semua variabel ke satu ruas dan angka ke ruas lain. Saat pindah ruas, tanda berubah.

Contoh: 3x − 4 = 2x + 5 → 3x − 2x = 5 + 4 → **x = 9**.

> **Baca pertanyaannya:** soal sering menanyakan 2x atau x + 3, bukan x. Pastikan menjawab yang ditanya.

## Sistem persamaan dua variabel

Cara cepat yang sering berlaku di soal SKD: **jumlahkan atau kurangkan kedua persamaan**, lalu lihat apakah hasilnya langsung menjawab pertanyaan.

Contoh: 2 pensil + 3 buku = Rp19.000 dan 3 pensil + 2 buku = Rp16.000. Ditanya harga 1 pensil + 1 buku.
Jumlahkan: 5 pensil + 5 buku = Rp35.000, sehingga 1 pensil + 1 buku = **Rp7.000**, tanpa perlu mencari harga masing-masing.

## Perbandingan bertingkat

Jika a : b = 2 : 3 dan b : c = 4 : 5, samakan nilai b dengan KPK 3 dan 4, yaitu 12.

| | a | b | c |
|---|---|---|---|
| a : b = 2 : 3 (× 4) | 8 | 12 | |
| b : c = 4 : 5 (× 3) | | 12 | 15 |

Maka a : c = **8 : 15**.

## Soal umur

Langkah:

1. Misalkan umur yang ditanya **sekarang** dengan satu variabel.
2. Tulis umur orang lain dalam variabel yang sama.
3. Tambahkan atau kurangi tahun **pada semua orang** sesuai waktu di soal ("5 tahun lagi" berarti semua umur + 5).
4. Susun persamaannya.

Contoh: umur ayah 4 kali umur anak. Lima tahun lagi umur ayah 3 kali umur anak.
Misal umur anak = a, ayah = 4a. Lima tahun lagi: 4a + 5 = 3(a + 5) → 4a + 5 = 3a + 15 → **a = 10**.

> **Fakta penting:** selisih umur dua orang selalu tetap dari tahun ke tahun.

## Jumlah dan selisih

Jika jumlah dua bilangan J dan selisihnya S, maka:

- Bilangan besar = (J + S) : 2
- Bilangan kecil = (J − S) : 2`
	},
	{
		category: 'TKP', topic: 'pengendalian', slug: 'pengendalian-diri-adaptasi', title: 'Pengendalian Diri & Adaptasi', sort: 8,
		summary: 'Menjaga emosi, menerima kritik, bekerja di bawah tekanan, dan menyesuaikan diri dengan perubahan.',
		content: `## Apa yang dinilai

Soal ini menguji apakah kamu tetap tenang, objektif, dan produktif saat menghadapi tekanan, kritik, atau perubahan yang tidak nyaman. ASN sering ditempatkan di lingkungan baru, menghadapi warga yang marah, atau harus menerima aturan baru.

## Pengendalian diri

| Situasi | Skor tinggi | Skor rendah |
|---|---|---|
| Dikritik di depan umum | Menerima dengan tenang, mengevaluasi, dan memperbaiki | Membalas, membela diri berlebihan, atau sakit hati |
| Diprovokasi warga atau rekan | Tetap sopan, fokus pada masalah, mencari solusi | Terpancing emosi atau membalas dengan nada tinggi |
| Difitnah | Mengklarifikasi dengan bukti melalui jalur yang tepat | Menyebarkan balasan di media sosial |
| Gagal mencapai target | Mengevaluasi penyebab dan menyusun rencana perbaikan | Menyalahkan orang lain atau keadaan |

## Kemampuan beradaptasi

- **Mutasi atau penempatan di daerah terpencil:** menerima sebagai bagian dari tugas dan segera mempelajari kondisi setempat.
- **Aturan atau sistem kerja baru:** mempelajarinya, lalu menyampaikan masukan melalui jalur resmi bila ada kendala.
- **Atasan atau tim baru:** mengenali gaya kerja mereka dan menyesuaikan cara berkomunikasi.

## Bekerja di bawah tekanan

1. Tetap tenang dan petakan masalahnya.
2. Susun prioritas berdasarkan urgensi dan dampak.
3. Kerjakan yang paling penting lebih dulu dan komunikasikan progres.
4. Minta bantuan bila memang di luar kemampuan, bukan menghindar.

> **Pola jawaban:** pilihan terbaik biasanya memadukan **sikap tenang + tindakan nyata**. Pilihan yang hanya "bersabar" atau "berdoa" tanpa tindakan jarang mendapat skor 5.`
	},
	{
		category: 'TKP', topic: 'kepemimpinan', slug: 'kepemimpinan-inisiatif', title: 'Kepemimpinan & Inisiatif', sort: 9,
		summary: 'Mengoordinasi tim, mengambil keputusan, berinovasi, menuntaskan pekerjaan, dan terus belajar.',
		content: `## Apa yang dinilai

Tidak harus menjadi atasan untuk menunjukkan kepemimpinan. Soal TKP menilai apakah kamu mau mengambil peran, menggerakkan orang lain secara positif, dan menuntaskan pekerjaan dengan inisiatif sendiri.

## Aspek yang sering muncul

| Aspek | Contoh sikap skor tinggi |
|---|---|
| Inisiatif | Mengerjakan hal yang perlu tanpa menunggu diperintah, selama masih dalam kewenangan |
| Mengoordinasi tim | Membagi tugas sesuai kemampuan anggota dan memantau hasilnya |
| Mengambil keputusan | Mengumpulkan informasi, menimbang risiko, lalu memutuskan dan bertanggung jawab |
| Kreativitas dan inovasi | Mengusulkan cara kerja baru yang lebih efisien dan mencobanya |
| Bekerja tuntas | Menyelesaikan tugas sampai selesai dengan kualitas baik, tidak setengah jalan |
| Belajar berkelanjutan | Aktif menambah ilmu lewat pelatihan, membaca, atau bertanya |
| Semangat berprestasi | Menetapkan target lebih tinggi dan berusaha melampauinya |

## Saat memimpin tim

- Anggota tidak aktif: ajak bicara secara pribadi, cari tahu penyebabnya, lalu beri peran yang sesuai.
- Terjadi konflik antaranggota: pertemukan, dengarkan kedua pihak, dan arahkan pada tujuan bersama.
- Hasil kerja tim buruk: ambil tanggung jawab sebagai ketua, lalu evaluasi bersama.
- Hasil kerja tim baik: berikan apresiasi kepada seluruh anggota, bukan mengklaim sendiri.

## Inisiatif yang tetap sesuai aturan

Inisiatif tidak berarti melangkahi wewenang. Jika keputusan di luar kewenangan, sampaikan usulan kepada atasan beserta data pendukung dan alternatif solusinya.

> **Pola jawaban:** skor tertinggi biasanya **proaktif, melibatkan orang lain, dan bertanggung jawab**. Skor rendah biasanya pasif, menunggu perintah, atau melempar tanggung jawab.`
	}
];

export const QUESTIONS_V5: SeedQuestion[] = [
	// ---------- Pancasila sebagai ideologi ----------
	mc('TWK', 'ideologi', 'Dalam Pancasila sebagai ideologi terbuka, nilai yang dapat disesuaikan dengan perkembangan zaman, misalnya dalam bentuk undang-undang dan kebijakan, disebut nilai ...',
		['Dasar', 'Instrumental', 'Praksis', 'Moral', 'Fundamental'],
		1, 'Nilai instrumental adalah penjabaran nilai dasar dalam bentuk UUD, undang-undang, dan kebijakan, sehingga dapat disesuaikan dengan zaman. Nilai dasar bersifat tetap, nilai praksis adalah pelaksanaannya.'),
	mc('TWK', 'ideologi', 'Kedudukan Pancasila sebagai sumber dari segala sumber hukum negara ditegaskan dalam ...',
		['UU Nomor 12 Tahun 2011', 'UU Nomor 39 Tahun 1999', 'UU Nomor 23 Tahun 2014', 'UU Nomor 24 Tahun 2009', 'UU Nomor 20 Tahun 2023'],
		0, 'Pasal 2 UU Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan menyatakan Pancasila merupakan sumber segala sumber hukum negara.'),
	mc('TWK', 'ideologi', 'Ideologi yang menempatkan kebebasan individu di atas segalanya dan membatasi campur tangan negara disebut ...',
		['Komunisme', 'Sosialisme', 'Liberalisme', 'Fasisme', 'Pancasila'],
		2, 'Liberalisme mengutamakan kebebasan individu. Pancasila berbeda karena menyeimbangkan kepentingan pribadi dan kepentingan bersama.'),
	mc('TWK', 'ideologi', 'Mengutamakan musyawarah untuk mufakat dalam mengambil keputusan bersama merupakan pengamalan sila ke- ...',
		['Satu', 'Dua', 'Tiga', 'Empat', 'Lima'],
		3, 'Sila keempat, Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan, menekankan musyawarah untuk mufakat.'),
	mc('TWK', 'ideologi', 'Hari Kesaktian Pancasila diperingati setiap tanggal ...',
		['1 Juni', '18 Agustus', '1 Oktober', '28 Oktober', '10 November'],
		2, 'Hari Kesaktian Pancasila diperingati 1 Oktober. Tanggal 1 Juni adalah Hari Lahir Pancasila.'),

	// ---------- Politik luar negeri ----------
	mc('TWK', 'luarnegeri', 'Gagasan politik luar negeri bebas aktif pertama kali disampaikan Mohammad Hatta melalui pidato berjudul ...',
		['Lahirnya Pancasila', 'Mendayung di Antara Dua Karang', 'Indonesia Menggugat', 'Tahun Vivere Pericoloso', 'Jasmerah'],
		1, 'Pidato Mendayung di Antara Dua Karang disampaikan Hatta di depan BP KNIP pada 2 September 1948 dan menjadi dasar politik bebas aktif.'),
	mc('TWK', 'luarnegeri', 'Konferensi Asia Afrika tahun 1955 di Bandung menghasilkan ...',
		['Deklarasi Bangkok', 'Dasasila Bandung', 'Piagam PBB', 'Deklarasi Djuanda', 'Konvensi Wina'],
		1, 'KAA 18–24 April 1955 di Bandung, dihadiri 29 negara, menghasilkan Dasasila Bandung. Deklarasi Bangkok adalah dasar berdirinya ASEAN.'),
	mc('TWK', 'luarnegeri', 'Tokoh yang mewakili Indonesia saat penandatanganan Deklarasi Bangkok tahun 1967 adalah ...',
		['Soekarno', 'Mohammad Hatta', 'Adam Malik', 'Ali Sastroamidjojo', 'Mochtar Kusumaatmadja'],
		2, 'Adam Malik, Menteri Luar Negeri saat itu, menandatangani Deklarasi Bangkok pada 8 Agustus 1967 bersama wakil Malaysia, Filipina, Singapura, dan Thailand.'),
	mc('TWK', 'luarnegeri', 'Konferensi Tingkat Tinggi pertama Gerakan Non-Blok diselenggarakan pada tahun 1961 di kota ...',
		['Bandung', 'Kairo', 'New Delhi', 'Beograd', 'Jakarta'],
		3, 'KTT I GNB berlangsung di Beograd (Yugoslavia) tahun 1961. KAA 1955 di Bandung menjadi cikal bakalnya.'),
	mc('TWK', 'luarnegeri', 'Kewenangan Presiden membuat perjanjian dengan negara lain dengan persetujuan DPR diatur dalam UUD 1945 pasal ...',
		['Pasal 10', 'Pasal 11', 'Pasal 12', 'Pasal 13', 'Pasal 14'],
		1, 'Pasal 11: Presiden dengan persetujuan DPR menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain. Pasal 13 mengatur pengangkatan duta dan konsul.'),

	// ---------- Geometri ----------
	mc('TIU', 'geometri', 'Sebuah segitiga siku-siku memiliki sisi tegak 6 cm dan 8 cm. Panjang sisi miringnya adalah ...',
		['9 cm', '10 cm', '12 cm', '14 cm', '48 cm'],
		1, 'c² = 6² + 8² = 36 + 64 = 100, sehingga c = 10 cm. Ini kelipatan 2 dari tripel 3, 4, 5.'),
	mc('TIU', 'geometri', 'Luas lingkaran dengan jari-jari 14 cm (π = 22/7) adalah ...',
		['88 cm²', '154 cm²', '308 cm²', '616 cm²', '1.232 cm²'],
		3, 'L = πr² = 22/7 × 14 × 14 = 22 × 2 × 14 = 616 cm².'),
	mc('TIU', 'geometri', 'Volume tabung dengan jari-jari alas 7 cm dan tinggi 10 cm (π = 22/7) adalah ...',
		['440 cm³', '770 cm³', '1.540 cm³', '3.080 cm³', '4.620 cm³'],
		2, 'V = πr²t = 22/7 × 7 × 7 × 10 = 22 × 7 × 10 = 1.540 cm³.'),
	mc('TIU', 'geometri', 'Jumlah besar sudut dalam sebuah segilima adalah ...',
		['360°', '450°', '540°', '720°', '900°'],
		2, 'Jumlah sudut dalam segi-n = (n − 2) × 180°. Untuk segilima: 3 × 180° = 540°.'),
	mc('TIU', 'geometri', 'Rusuk sebuah kubus diperpanjang menjadi 3 kali semula. Volume kubus menjadi ... kali semula.',
		['3', '6', '9', '18', '27'],
		4, 'Jika ukuran diperbesar k kali, volume menjadi k³ kali. 3³ = 27.'),

	// ---------- Aljabar dan soal umur ----------
	mc('TIU', 'aljabar', 'Jika 3x − 4 = 2x + 5, nilai 2x adalah ...',
		['9', '11', '14', '18', '20'],
		3, '3x − 2x = 5 + 4, sehingga x = 9. Yang ditanya 2x = 18.'),
	mc('TIU', 'aljabar', 'Harga 2 pensil dan 3 buku Rp19.000, sedangkan harga 3 pensil dan 2 buku Rp16.000. Harga 1 pensil dan 1 buku adalah ...',
		['Rp5.000', 'Rp6.000', 'Rp7.000', 'Rp8.000', 'Rp9.000'],
		2, 'Jumlahkan kedua persamaan: 5 pensil + 5 buku = Rp35.000, sehingga 1 pensil + 1 buku = Rp7.000.'),
	mc('TIU', 'aljabar', 'Umur ayah 4 kali umur anaknya. Lima tahun lagi, umur ayah 3 kali umur anaknya. Umur anak sekarang adalah ...',
		['5 tahun', '8 tahun', '10 tahun', '12 tahun', '15 tahun'],
		2, 'Misal umur anak a, ayah 4a. Lima tahun lagi: 4a + 5 = 3(a + 5) → 4a + 5 = 3a + 15 → a = 10.'),
	mc('TIU', 'aljabar', 'Jumlah umur kakak dan adik 30 tahun, dan selisihnya 6 tahun. Umur kakak adalah ...',
		['12 tahun', '15 tahun', '16 tahun', '18 tahun', '24 tahun'],
		3, 'Bilangan besar = (jumlah + selisih) : 2 = (30 + 6) : 2 = 18.'),
	mc('TIU', 'aljabar', 'Jika a : b = 2 : 3 dan b : c = 4 : 5, maka a : c adalah ...',
		['2 : 5', '8 : 15', '6 : 5', '4 : 9', '10 : 12'],
		1, 'Samakan b menjadi 12: a : b = 8 : 12 dan b : c = 12 : 15. Maka a : c = 8 : 15.'),

	// ---------- Pengendalian diri dan adaptasi ----------
	tkp('pengendalian', 'Dalam rapat, atasan mengkritik hasil kerja Anda di depan rekan-rekan. Sikap Anda ...',
		[
			['Membantah karena merasa dipermalukan', 1],
			['Diam, tetapi kemudian mengeluhkan atasan kepada rekan', 2],
			['Menerima kritik tanpa menanggapi', 3],
			['Meminta penjelasan lebih lanjut setelah rapat', 4],
			['Menerima dengan tenang, mencatat masukannya, dan segera memperbaiki hasil kerja', 5]
		],
		'Pengendalian diri: skor tertinggi menerima kritik secara objektif dan menindaklanjutinya dengan perbaikan nyata.'),
	tkp('pengendalian', 'Anda dimutasi ke kantor di daerah terpencil yang jauh dari keluarga. Sikap Anda ...',
		[
			['Menolak mutasi dan meminta tetap di tempat lama', 1],
			['Menerima dengan berat hati dan bekerja seadanya', 2],
			['Menerima sambil terus mengajukan permohonan pindah', 3],
			['Menerima dan menjalankan tugas sesuai aturan', 4],
			['Menerima sebagai bagian dari tugas, segera mempelajari kondisi setempat, dan memberikan kinerja terbaik', 5]
		],
		'Adaptasi: ASN bersedia ditempatkan di mana saja. Skor tertinggi menerima dan aktif menyesuaikan diri.'),
	tkp('pengendalian', 'Seorang warga marah dan membentak Anda karena berkasnya belum selesai, padahal keterlambatan terjadi di unit lain. Sikap Anda ...',
		[
			['Membalas dengan nada yang sama agar ia berhenti', 1],
			['Mengatakan bahwa itu bukan kesalahan Anda', 2],
			['Meminta satpam membawanya keluar', 3],
			['Meminta maaf dan memintanya menunggu', 4],
			['Tetap tenang, mendengarkan keluhannya, lalu mengecek posisi berkas ke unit terkait dan memberi kepastian waktu', 5]
		],
		'Pengendalian diri dan pelayanan: skor tertinggi menjaga emosi sambil memberi solusi nyata, bukan sekadar meminta maaf atau melempar kesalahan.'),
	tkp('pengendalian', 'Kantor menerapkan sistem absensi dan pelaporan kinerja baru yang menurut Anda lebih merepotkan. Sikap Anda ...',
		[
			['Tetap memakai cara lama sampai ditegur', 1],
			['Mengeluhkannya bersama rekan-rekan', 2],
			['Mengikuti dengan terpaksa', 3],
			['Mengikuti aturan baru tersebut', 4],
			['Mempelajari dan menjalankannya, lalu menyampaikan masukan perbaikan melalui jalur resmi', 5]
		],
		'Adaptasi: skor tertinggi patuh terhadap perubahan sekaligus memberi masukan yang membangun.'),
	tkp('pengendalian', 'Menjelang tenggat, beberapa pekerjaan mendesak datang bersamaan dan Anda merasa sangat tertekan. Sikap Anda ...',
		[
			['Mengambil cuti agar tidak stres', 1],
			['Mengerjakan sekenanya asal selesai', 2],
			['Menunda sebagian pekerjaan tanpa memberi tahu siapa pun', 3],
			['Lembur untuk menyelesaikan semuanya sendiri', 4],
			['Tetap tenang, menyusun prioritas, mengerjakan yang paling mendesak, dan mengomunikasikan progres kepada atasan', 5]
		],
		'Bekerja di bawah tekanan: skor tertinggi tenang, terencana, dan komunikatif.'),

	// ---------- Kepemimpinan dan inisiatif ----------
	tkp('kepemimpinan', 'Anda ditunjuk menjadi ketua tim, tetapi ada anggota yang jarang berkontribusi. Sikap Anda ...',
		[
			['Mengeluarkannya dari tim', 1],
			['Membiarkan dan mengerjakan bagiannya sendiri', 2],
			['Melaporkannya kepada atasan', 3],
			['Menegurnya di depan anggota lain agar lebih aktif', 4],
			['Mengajaknya bicara secara pribadi, mencari tahu kendalanya, dan memberi peran yang sesuai kemampuannya', 5]
		],
		'Kepemimpinan: skor tertinggi menggerakkan anggota secara personal dan solutif.'),
	tkp('kepemimpinan', 'Anda melihat proses layanan di unit Anda memakan waktu lama karena ada tahapan yang berulang. Sikap Anda ...',
		[
			['Membiarkan karena sudah prosedur sejak lama', 1],
			['Mengeluhkannya kepada rekan', 2],
			['Menunggu atasan menyadarinya sendiri', 3],
			['Memangkas tahapan itu sendiri agar lebih cepat', 4],
			['Menyusun usulan penyederhanaan beserta datanya, lalu mengajukannya kepada atasan', 5]
		],
		'Inovasi: inisiatif tetap harus sesuai kewenangan. Mengubah prosedur sendiri berisiko, sedangkan usulan berbasis data adalah langkah terbaik.'),
	tkp('kepemimpinan', 'Hasil kerja tim yang Anda pimpin mendapat penilaian buruk dari atasan. Sikap Anda ...',
		[
			['Menyalahkan anggota yang kurang teliti', 1],
			['Menjelaskan bahwa waktunya terlalu singkat', 2],
			['Menerima penilaian tanpa tindak lanjut', 3],
			['Memperbaiki hasil kerja itu sendirian', 4],
			['Bertanggung jawab sebagai ketua, mengevaluasi bersama tim, dan menyusun rencana perbaikan', 5]
		],
		'Kepemimpinan: pemimpin mengambil tanggung jawab dan memperbaiki bersama tim.'),
	tkp('kepemimpinan', 'Instansi membuka beasiswa pelatihan yang relevan dengan pekerjaan Anda, tetapi pendaftarannya cukup rumit. Sikap Anda ...',
		[
			['Tidak mendaftar karena repot', 1],
			['Mendaftar hanya bila diwajibkan atasan', 2],
			['Menunggu kesempatan berikutnya', 3],
			['Mendaftar bila masih sempat', 4],
			['Menyiapkan persyaratannya dan mendaftar karena pelatihan itu akan meningkatkan kinerja', 5]
		],
		'Belajar berkelanjutan: skor tertinggi aktif memanfaatkan kesempatan mengembangkan diri.'),
	tkp('kepemimpinan', 'Tugas Anda sudah selesai lebih cepat, sementara rekan satu tim masih kewalahan dengan bagiannya. Sikap Anda ...',
		[
			['Pulang lebih awal karena tugas sudah selesai', 1],
			['Menggunakan waktu untuk urusan pribadi', 2],
			['Menunggu bila ada yang meminta bantuan', 3],
			['Melaporkan kepada atasan bahwa tugas sudah selesai', 4],
			['Menawarkan bantuan kepada rekan agar pekerjaan tim selesai tepat waktu', 5]
		],
		'Inisiatif dan kerja sama: skor tertinggi proaktif membantu demi keberhasilan tim.')
];
