/**
 * Materi versi 7.
 * Materi baru: ancaman disintegrasi dan pemberontakan, demokrasi dan pemilu (TWK), membaca tabel dan grafik (TIU).
 * Soal tambahan: 3 soal untuk sepuluh topik yang soalnya masih sedikit.
 * Dipasang sekali lewat seed (meta seed_version = 7).
 */
import type { MaterialSeed } from './seed-materi-v3';
import { ETIKA_KONFLIK, mc, tkp, type SeedQuestion } from './seed-materi-v4';

export const MATERIALS_V7: MaterialSeed[] = [
	{
		category: 'TWK', topic: 'disintegrasi', slug: 'ancaman-disintegrasi', title: 'Ancaman Disintegrasi & Pemberontakan', sort: 19,
		summary: 'Pemberontakan pascakemerdekaan berdasarkan latar belakangnya, tokoh, dan cara penumpasannya.',
		content: `## Mengapa materi ini penting

Soal TWK sering menanyakan tokoh dan latar belakang pemberontakan untuk menguji pemahaman tentang ancaman terhadap persatuan. Cara paling mudah mengingatnya adalah mengelompokkan menurut **latar belakang**.

## Berlatar ideologi

| Peristiwa | Waktu dan tempat | Tokoh |
|---|---|---|
| PKI Madiun | 18 September 1948, Madiun | Musso dan Amir Sjarifuddin, memproklamasikan "Republik Soviet Indonesia" |
| DI/TII Jawa Barat | 7 Agustus 1949 | S.M. Kartosoewirjo; ditumpas lewat Operasi Pagar Betis, Kartosoewirjo ditangkap 1962 |
| DI/TII Jawa Tengah | 1949 | Amir Fatah |
| DI/TII Aceh | 1953 | Daud Beureueh; diselesaikan lewat musyawarah |
| DI/TII Sulawesi Selatan | 1950-an | Kahar Muzakkar |
| DI/TII Kalimantan Selatan | 1950 | Ibnu Hadjar |
| G30S/PKI | 30 September 1965, Jakarta | Menculik dan membunuh sejumlah perwira tinggi TNI AD |

## Berlatar kepentingan kelompok

| Peristiwa | Waktu dan tempat | Tokoh |
|---|---|---|
| APRA (Angkatan Perang Ratu Adil) | Januari 1950, Bandung | Raymond Westerling |
| Pemberontakan Andi Aziz | April 1950, Makassar | Andi Aziz, menolak masuknya pasukan APRIS dari TNI |
| RMS (Republik Maluku Selatan) | 25 April 1950, Ambon | Chr. Soumokil |

## Berlatar sistem pemerintahan

| Peristiwa | Waktu dan tempat | Tokoh |
|---|---|---|
| Permesta | 2 Maret 1957, Sulawesi | Ventje Sumual |
| PRRI | 15 Februari 1958, Padang | Ahmad Husein; Sjafruddin Prawiranegara sebagai perdana menteri |

PRRI dan Permesta dipicu **ketidakpuasan daerah terhadap pemerintah pusat**, terutama soal pembagian pembangunan dan otonomi.

> **Hafalkan pasangan:** Madiun–Musso, DI/TII Jabar–Kartosoewirjo, APRA–Westerling, RMS–Soumokil, PRRI–Ahmad Husein, Permesta–Ventje Sumual.

## Ancaman masa kini

UU Nomor 3 Tahun 2002 tentang Pertahanan Negara membedakan dua jenis ancaman:

- **Ancaman militer:** agresi, pemberontakan bersenjata, sabotase, spionase, dan terorisme bersenjata.
- **Ancaman nonmiliter:** ideologi, politik, ekonomi, sosial budaya, teknologi informasi, dan keselamatan umum. Contohnya hoaks yang memecah belah, narkoba, dan serangan siber.

Menghadapinya dilakukan dengan **sistem pertahanan semesta**, yang melibatkan seluruh warga negara, wilayah, dan sumber daya nasional.`
	},
	{
		category: 'TWK', topic: 'pemilu', slug: 'demokrasi-pemilu', title: 'Demokrasi & Pemilu', sort: 20,
		summary: 'Kedaulatan rakyat, perjalanan demokrasi Indonesia, asas pemilu, penyelenggara, dan syarat kemenangan Pilpres.',
		content: `## Kedaulatan rakyat

Pasal 1 ayat (2) UUD 1945: **kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.** Pemilu adalah sarana utama rakyat menjalankan kedaulatannya.

## Perjalanan demokrasi Indonesia

| Masa | Periode | Ciri |
|---|---|---|
| Demokrasi parlementer (liberal) | 1950–1959 | Kabinet bertanggung jawab kepada parlemen dan sering berganti; Pemilu 1955 |
| Demokrasi terpimpin | 1959–1965 | Kekuasaan terpusat pada Presiden |
| Demokrasi Pancasila (Orde Baru) | 1966–1998 | Pemilu rutin sejak 1971; sejak 1977 hanya tiga kontestan: PPP, Golkar, dan PDI |
| Reformasi | 1998–sekarang | Multipartai, Presiden dipilih langsung sejak 2004, masa jabatan dibatasi |

## Asas dan dasar hukum pemilu

- **Pasal 22E:** pemilu dilaksanakan secara **langsung, umum, bebas, rahasia, jujur, dan adil** (luber jurdil) setiap lima tahun sekali.
- Pemilu memilih anggota DPR, DPD, Presiden dan Wakil Presiden, serta DPRD.
- Peserta pemilu anggota DPR dan DPRD adalah **partai politik**; peserta pemilu anggota DPD adalah **perseorangan**.
- **UU Nomor 7 Tahun 2017** tentang Pemilihan Umum.

## Penyelenggara pemilu

| Lembaga | Tugas |
|---|---|
| KPU | Menyelenggarakan pemilu; bersifat nasional, tetap, dan mandiri |
| Bawaslu | Mengawasi penyelenggaraan pemilu dan menangani pelanggaran |
| DKPP | Memeriksa dan memutus pelanggaran **kode etik** penyelenggara pemilu |

## Pemilihan Presiden (Pasal 6A)

- Pasangan calon diusulkan oleh **partai politik atau gabungan partai politik**.
- Pasangan terpilih bila memperoleh **lebih dari 50% suara** dan sedikitnya **20% suara di lebih dari setengah jumlah provinsi**.
- Jika tidak ada yang memenuhi, dua pasangan dengan suara terbanyak maju ke putaran kedua.

## Hak pilih

- Warga negara yang sudah berusia **17 tahun**, sudah kawin, atau pernah kawin berhak memilih.
- Anggota TNI dan Polri aktif tidak menggunakan hak pilih.
- ASN tetap memilih, tetapi wajib netral (lihat materi Etika, Netralitas & Disiplin ASN).

> **Jebakan soal:** Bawaslu mengawasi pemilu, sedangkan DKPP mengadili **etik penyelenggara**, bukan sengketa hasil. Sengketa hasil pemilu diputus **Mahkamah Konstitusi**.`
	},
	{
		category: 'TIU', topic: 'data', slug: 'membaca-tabel-grafik', title: 'Membaca Tabel & Grafik', sort: 13,
		summary: 'Persentase perubahan, diagram lingkaran, rata-rata dari tabel frekuensi, dan perubahan persen berurutan.',
		content: `## Persentase perubahan

**Perubahan (%) = (nilai baru − nilai lama) : nilai lama × 100%**

- Penjualan naik dari 120 menjadi 150: (150 − 120) : 120 = 30 : 120 = **25%**.
- Produksi turun dari 400 ton menjadi 360 ton: 40 : 400 = **10%** (turun).

> **Jebakan utama:** pembaginya selalu **nilai lama**, bukan nilai baru.

## Perubahan persen berurutan

Naik a% lalu turun a% **tidak** kembali ke semula.

| Langkah | Harga |
|---|---|
| Awal | 100 |
| Naik 20% | 120 |
| Turun 20% dari 120 | 96 |

Hasil akhirnya turun **4%**. Rumus cepat: perubahan total = a + b + (a × b : 100). Untuk +20% lalu −20%: 20 − 20 + (20 × (−20) : 100) = −4%.

## Diagram lingkaran

Satu lingkaran = **360°** = 100%.

| Sudut | Persen |
|---|---|
| 36° | 10% |
| 72° | 20% |
| 90° | 25% |
| 180° | 50% |

Contoh: dari 500 responden, sektor 72° mewakili 20% × 500 = **100 orang**.

## Rata-rata dari tabel frekuensi

Kalikan setiap nilai dengan frekuensinya, jumlahkan, lalu bagi total frekuensi.

| Nilai | Frekuensi | Nilai × frekuensi |
|---|---|---|
| 6 | 3 | 18 |
| 7 | 5 | 35 |
| 8 | 2 | 16 |
| **Jumlah** | **10** | **69** |

Rata-rata = 69 : 10 = **6,9**.

## Rata-rata gabungan

Jika kelompok A (n₁ orang, rata-rata r₁) digabung dengan kelompok B (n₂ orang, rata-rata r₂):

**Rata-rata gabungan = (n₁ × r₁ + n₂ × r₂) : (n₁ + n₂)**

Contoh: 30 siswa rata-rata 70 dan 20 siswa rata-rata 80 → (2.100 + 1.600) : 50 = **74**.

## Strategi

1. Baca judul, satuan, dan keterangan tabel atau grafik lebih dulu.
2. Perhatikan apakah yang ditanya jumlah, selisih, atau persentase.
3. Bila pilihan jawabannya berjauhan, perkirakan saja dengan pembulatan.`
	}
];

export const QUESTIONS_V7: SeedQuestion[] = [
	// ---------- Ancaman disintegrasi ----------
	mc('TWK', 'disintegrasi', 'Pemberontakan PKI di Madiun tahun 1948 dipimpin oleh ...',
		['Musso', 'S.M. Kartosoewirjo', 'Raymond Westerling', 'Chr. Soumokil', 'Kahar Muzakkar'],
		0, 'Pemberontakan PKI Madiun (18 September 1948) dipimpin Musso bersama Amir Sjarifuddin dan memproklamasikan "Republik Soviet Indonesia".'),
	mc('TWK', 'disintegrasi', 'Pemberontakan DI/TII di Jawa Barat dipimpin oleh ...',
		['Daud Beureueh', 'Amir Fatah', 'S.M. Kartosoewirjo', 'Ibnu Hadjar', 'Kahar Muzakkar'],
		2, 'DI/TII Jawa Barat dipimpin S.M. Kartosoewirjo dan ditumpas melalui Operasi Pagar Betis; ia ditangkap pada 1962.'),
	mc('TWK', 'disintegrasi', 'Angkatan Perang Ratu Adil (APRA) yang menyerang Bandung pada Januari 1950 dipimpin oleh ...',
		['Andi Aziz', 'Raymond Westerling', 'Chr. Soumokil', 'Ventje Sumual', 'Ahmad Husein'],
		1, 'APRA dipimpin Kapten Raymond Westerling, bekas perwira KNIL, dan termasuk pemberontakan berlatar kepentingan kelompok.'),
	mc('TWK', 'disintegrasi', 'Republik Maluku Selatan (RMS) diproklamasikan pada 25 April 1950 oleh ...',
		['Chr. Soumokil', 'Andi Aziz', 'Raymond Westerling', 'Musso', 'Daud Beureueh'],
		0, 'RMS diproklamasikan oleh Chr. Soumokil di Ambon dan ingin memisahkan diri dari NKRI.'),
	mc('TWK', 'disintegrasi', 'Pemberontakan yang terutama dilatarbelakangi ketidakpuasan daerah terhadap pemerintah pusat dalam pembagian pembangunan adalah ...',
		['PKI Madiun', 'DI/TII', 'PRRI/Permesta', 'APRA', 'RMS'],
		2, 'PRRI (Padang, 1958) dan Permesta (Sulawesi, 1957) dipicu ketidakpuasan daerah terhadap pemerintah pusat, termasuk soal pembangunan dan otonomi.'),

	// ---------- Demokrasi dan pemilu ----------
	mc('TWK', 'pemilu', 'Lembaga yang bertugas mengawasi penyelenggaraan pemilu adalah ...',
		['KPU', 'Bawaslu', 'DKPP', 'Mahkamah Konstitusi', 'Komisi Yudisial'],
		1, 'Bawaslu mengawasi penyelenggaraan pemilu. KPU menyelenggarakan, DKPP menangani kode etik penyelenggara, dan MK memutus sengketa hasil.'),
	mc('TWK', 'pemilu', 'Pelanggaran kode etik yang dilakukan penyelenggara pemilu diperiksa dan diputus oleh ...',
		['Bawaslu', 'KPU', 'DKPP', 'Mahkamah Agung', 'DPR'],
		2, 'Dewan Kehormatan Penyelenggara Pemilu (DKPP) memeriksa dan memutus pelanggaran kode etik penyelenggara pemilu.'),
	mc('TWK', 'pemilu', 'Menurut Pasal 6A UUD 1945, pasangan calon Presiden dan Wakil Presiden ditetapkan terpilih bila memperoleh ...',
		['Suara terbanyak di seluruh provinsi', 'Lebih dari 50% suara dan sedikitnya 20% suara di lebih dari setengah jumlah provinsi', 'Lebih dari 50% suara di setiap provinsi', 'Minimal 30% suara nasional', 'Dukungan mayoritas anggota MPR'],
		1, 'Pasal 6A ayat (3): pasangan yang memperoleh lebih dari 50% suara dengan sedikitnya 20% suara di lebih dari setengah jumlah provinsi dilantik menjadi Presiden dan Wakil Presiden.'),
	mc('TWK', 'pemilu', 'Peserta pemilu untuk memilih anggota DPD adalah ...',
		['Partai politik', 'Gabungan partai politik', 'Perseorangan', 'Organisasi kemasyarakatan', 'Utusan golongan'],
		2, 'Pasal 22E ayat (4): peserta pemilu anggota DPD adalah perseorangan. Peserta pemilu DPR dan DPRD adalah partai politik.'),
	mc('TWK', 'pemilu', 'Pada Pemilu 1977 hingga 1997, peserta pemilu terdiri atas ...',
		['10 partai politik', 'PNI, Masyumi, NU, dan PKI', 'PPP, Golkar, dan PDI', '48 partai politik', 'Golkar saja'],
		2, 'Setelah penyederhanaan (fusi) partai tahun 1973, Pemilu 1977–1997 diikuti tiga kontestan: PPP, Golkar, dan PDI.'),

	// ---------- Membaca tabel dan grafik ----------
	mc('TIU', 'data', 'Penjualan sebuah toko pada Januari 120 unit dan pada Februari 150 unit. Persentase kenaikan penjualan adalah ...',
		['20%', '25%', '30%', '35%', '40%'],
		1, '(150 − 120) : 120 × 100% = 30 : 120 × 100% = 25%. Pembaginya nilai lama.'),
	mc('TIU', 'data', 'Sebuah survei melibatkan 500 responden. Pada diagram lingkaran, kelompok yang memilih transportasi umum digambarkan dengan sudut 72°. Banyak responden kelompok itu adalah ...',
		['72 orang', '90 orang', '100 orang', '120 orang', '144 orang'],
		2, '72° : 360° = 20%. Maka 20% × 500 = 100 orang.'),
	mc('TIU', 'data', 'Hasil ulangan: nilai 6 diperoleh 3 siswa, nilai 7 diperoleh 5 siswa, dan nilai 8 diperoleh 2 siswa. Rata-rata nilai ulangan tersebut adalah ...',
		['6,5', '6,8', '6,9', '7,0', '7,2'],
		2, '(6 × 3 + 7 × 5 + 8 × 2) : 10 = (18 + 35 + 16) : 10 = 69 : 10 = 6,9.'),
	mc('TIU', 'data', 'Harga sebuah barang naik 20%, kemudian turun 20% dari harga setelah kenaikan. Dibandingkan harga awal, harga akhirnya ...',
		['Tetap', 'Naik 4%', 'Turun 4%', 'Turun 2%', 'Naik 2%'],
		2, 'Dari 100 naik 20% menjadi 120, lalu turun 20% dari 120 menjadi 96. Harga akhir turun 4%.'),
	mc('TIU', 'data', 'Rata-rata nilai 30 siswa putra adalah 70 dan rata-rata nilai 20 siswa putri adalah 80. Rata-rata nilai seluruh siswa adalah ...',
		['72', '74', '75', '76', '78'],
		1, '(30 × 70 + 20 × 80) : 50 = (2.100 + 1.600) : 50 = 3.700 : 50 = 74.'),

	// ---------- Tambahan: bahasa ----------
	mc('TWK', 'bahasa', 'Di antara kata berikut, yang ditulis sesuai kaidah baku adalah ...',
		['hakekat', 'standarisasi', 'ijasah', 'jadwal', 'katagori'],
		3, 'Bentuk baku: hakikat, standardisasi, ijazah, jadwal, dan kategori.'),
	mc('TWK', 'bahasa', 'Kalimat yang tidak mengandung pleonasme adalah ...',
		['Para hadirin dimohon berdiri.', 'Mereka saling tolong-menolong.', 'Ia naik ke atas panggung.', 'Sejak dari pagi ia menunggu.', 'Hadirin dimohon berdiri.'],
		4, '"Hadirin" sudah jamak sehingga tidak perlu "para". "Saling" berlebihan dengan kata ulang berbalasan, "naik" sudah berarti ke atas, dan "sejak" bermakna sama dengan "dari".'),
	mc('TWK', 'bahasa', 'Ketentuan bahwa bahasa negara ialah Bahasa Indonesia terdapat dalam UUD 1945 pasal ...',
		['Pasal 35', 'Pasal 36', 'Pasal 36A', 'Pasal 36B', 'Pasal 36C'],
		1, 'Pasal 35 tentang bendera, Pasal 36 tentang bahasa negara, Pasal 36A tentang lambang negara, Pasal 36B tentang lagu kebangsaan.'),

	// ---------- Tambahan: sejarah pergerakan ----------
	mc('TWK', 'sejarah', 'Sumpah Pemuda diikrarkan dalam ...',
		['Kongres Pemuda I tahun 1926', 'Kongres Pemuda II tahun 1928', 'Kongres Perempuan I tahun 1928', 'Kongres Budi Utomo tahun 1908', 'Sidang BPUPKI tahun 1945'],
		1, 'Sumpah Pemuda diikrarkan pada Kongres Pemuda II, 28 Oktober 1928.'),
	mc('TWK', 'sejarah', 'Organisasi Nahdlatul Ulama didirikan pada tahun 1926 oleh ...',
		['K.H. Ahmad Dahlan', 'K.H. Hasyim Asy\'ari', 'H.O.S. Tjokroaminoto', 'Haji Samanhudi', 'K.H. Agus Salim'],
		1, 'Nahdlatul Ulama didirikan K.H. Hasyim Asy\'ari pada 31 Januari 1926. Muhammadiyah didirikan K.H. Ahmad Dahlan.'),
	mc('TWK', 'sejarah', 'Perguruan Taman Siswa yang didirikan tahun 1922 merupakan gagasan ...',
		['dr. Soetomo', 'Ki Hajar Dewantara', 'dr. Wahidin Sudirohusodo', 'Douwes Dekker', 'R.A. Kartini'],
		1, 'Taman Siswa didirikan Ki Hajar Dewantara (Soewardi Soerjaningrat) pada 3 Juli 1922 di Yogyakarta.'),

	// ---------- Tambahan: integritas ----------
	mc('TWK', 'integritas', 'Berikut yang tidak termasuk sembilan nilai antikorupsi adalah ...',
		['Jujur', 'Sederhana', 'Berani', 'Adil', 'Populer'],
		4, 'Sembilan nilai antikorupsi: jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, dan adil.'),
	mc('TWK', 'integritas', 'Seorang pejabat pengadaan memenangkan perusahaan milik kerabatnya dalam lelang proyek. Tindakan tersebut merupakan contoh ...',
		['Gratifikasi', 'Konflik kepentingan', 'Pemerasan', 'Penggelapan', 'Pungutan liar'],
		1, 'Konflik kepentingan terjadi saat keputusan jabatan dipengaruhi kepentingan pribadi atau keluarga, sehingga tidak objektif.'),
	mc('TWK', 'integritas', 'Hari Antikorupsi Sedunia diperingati setiap tanggal ...',
		['9 Desember', '10 Desember', '1 Desember', '17 Agustus', '28 Oktober'],
		0, 'Hari Antikorupsi Sedunia diperingati 9 Desember, sedangkan 10 Desember adalah Hari HAM Sedunia.'),

	// ---------- Tambahan: deret ----------
	mc('TIU', 'deret', 'Bilangan selanjutnya dari deret 5, 8, 14, 26, 50, ... adalah ...',
		['74', '86', '98', '100', '102'],
		2, 'Selisihnya +3, +6, +12, +24 (dikali 2), sehingga berikutnya +48: 50 + 48 = 98.'),
	mc('TIU', 'deret', 'Bilangan selanjutnya dari deret 100, 95, 85, 70, 50, ... adalah ...',
		['20', '25', '30', '35', '15'],
		1, 'Selisihnya −5, −10, −15, −20, sehingga berikutnya −25: 50 − 25 = 25.'),
	mc('TIU', 'deret', 'Huruf selanjutnya dari deret B, E, H, K, ... adalah ...',
		['M', 'N', 'O', 'L', 'P'],
		1, 'Setiap huruf melompat tiga: B(2), E(5), H(8), K(11), sehingga berikutnya N(14).'),

	// ---------- Tambahan: perbandingan kuantitatif ----------
	mc('TIU', 'kuantitatif', 'Jika x = 15% dari 60 dan y = 60% dari 15, maka ...',
		['x > y', 'x < y', 'x = y', 'x = 2y', 'Hubungan x dan y tidak dapat ditentukan'],
		2, 'x = 9 dan y = 9. Ingat sifat a% dari b = b% dari a.'),
	mc('TIU', 'kuantitatif', 'Jika x = 0,5² dan y = √0,25, maka ...',
		['x > y', 'x < y', 'x = y', 'x = 2y', 'Hubungan x dan y tidak dapat ditentukan'],
		1, 'x = 0,25 dan y = 0,5, sehingga x < y. Kuadrat bilangan antara 0 dan 1 justru lebih kecil.'),
	mc('TIU', 'kuantitatif', 'Jika x = 7/8 dan y = 0,85, maka ...',
		['x > y', 'x < y', 'x = y', 'x + y = 1', 'Hubungan x dan y tidak dapat ditentukan'],
		0, '7/8 = 0,875, lebih besar dari 0,85.'),

	// ---------- Tambahan: penalaran logis ----------
	mc('TIU', 'logika', 'Semua ASN wajib menjaga netralitas. Sebagian pegawai kantor X adalah ASN. Kesimpulan yang tepat adalah ...',
		['Semua pegawai kantor X wajib menjaga netralitas', 'Sebagian pegawai kantor X wajib menjaga netralitas', 'Tidak ada pegawai kantor X yang wajib menjaga netralitas', 'Semua yang wajib menjaga netralitas adalah pegawai kantor X', 'Tidak dapat ditarik kesimpulan'],
		1, 'Hanya pegawai yang ASN yang pasti wajib netral, dan itu sebagian pegawai kantor X.'),
	mc('TIU', 'logika', 'Ingkaran dari pernyataan "Ada peserta yang tidak lulus" adalah ...',
		['Ada peserta yang lulus', 'Semua peserta tidak lulus', 'Semua peserta lulus', 'Tidak ada peserta yang lulus', 'Sebagian peserta lulus'],
		2, 'Ingkaran "ada yang tidak P" adalah "semua P". Jadi ingkarannya "Semua peserta lulus".'),
	mc('TIU', 'logika', 'Empat rapat P, Q, R, dan S diadakan pada hari berbeda. P diadakan sebelum Q, R setelah Q, dan S sebelum P. Rapat yang diadakan paling akhir adalah ...',
		['P', 'Q', 'R', 'S', 'Tidak dapat ditentukan'],
		2, 'Urutannya S, P, Q, R. Rapat terakhir adalah R.'),

	// ---------- Tambahan: soal cerita ----------
	mc('TIU', 'aritmetika', 'A berangkat pukul 08.00 dengan kecepatan 60 km/jam. B berangkat dari tempat yang sama pukul 09.00 dengan kecepatan 80 km/jam melalui jalan yang sama. B menyusul A pada pukul ...',
		['11.00', '11.30', '12.00', '12.30', '13.00'],
		2, 'Saat B berangkat, A sudah 60 km di depan. Selisih kecepatan 20 km/jam, sehingga butuh 60 : 20 = 3 jam. B menyusul pukul 12.00.'),
	mc('TIU', 'aritmetika', 'Uang Rp2.000.000 ditabung dengan bunga tunggal 6% per tahun. Besar bunga setelah 8 bulan adalah ...',
		['Rp60.000', 'Rp80.000', 'Rp96.000', 'Rp120.000', 'Rp160.000'],
		1, 'Bunga = 2.000.000 × 6% × 8/12 = 120.000 × 2/3 = Rp80.000.'),
	mc('TIU', 'aritmetika', 'Sebuah pekerjaan dapat diselesaikan 12 orang dalam 15 hari. Jika pekerjaan itu harus selesai dalam 10 hari, banyak pekerja yang dibutuhkan adalah ...',
		['15 orang', '16 orang', '18 orang', '20 orang', '24 orang'],
		2, 'Perbandingan berbalik nilai: 12 × 15 = 180 orang-hari. Untuk 10 hari dibutuhkan 180 : 10 = 18 orang.'),

	// ---------- Tambahan: figural ----------
	mc('TIU', 'figural', 'Titik-titik disusun membentuk persegi dengan jumlah 1, 4, 9, 16, ... Jumlah titik pada susunan ketujuh adalah ...',
		['36', '42', '45', '49', '64'],
		3, 'Susunan persegi mengikuti bilangan kuadrat: susunan ke-n berisi n² titik, sehingga ke-7 berisi 49 titik.'),
	mc('TIU', 'figural', 'Huruf kapital berikut yang bayangannya pada cermin mendatar (sumbu horizontal) sama persis dengan aslinya adalah ...',
		['A', 'M', 'T', 'D', 'V'],
		3, 'D simetris terhadap sumbu mendatar. A, M, T, dan V simetris terhadap sumbu tegak, sehingga terbalik bila dicerminkan secara mendatar.'),
	mc('TIU', 'figural', 'Sebuah jarum jam menunjuk angka 12, lalu diputar 90° berlawanan arah jarum jam sebanyak tiga kali. Jarum sekarang menunjuk angka ...',
		['3', '6', '9', '12', '4'],
		0, 'Setiap putaran 90° berlawanan arah jarum jam: 12 → 9 → 6 → 3. Sama dengan berputar 90° searah jarum jam satu kali.'),

	// ---------- Tambahan: teknologi informasi (TKP) ----------
	tkp('tik', 'Anda menemukan celah keamanan pada aplikasi layanan instansi yang membuat data warga bisa diakses siapa saja. Tindakan Anda ...',
		[
			['Mencoba mengakses data itu untuk membuktikan celahnya', 1],
			['Mengunggah temuan ke media sosial agar cepat diperbaiki', 2],
			['Memberi tahu rekan satu ruangan', 3],
			['Melaporkannya kepada atasan', 4],
			['Segera melaporkan ke pengelola TI melalui jalur resmi dan tidak menyebarkan detail celahnya', 5]
		],
		'Keamanan informasi: celah harus dilaporkan secepatnya kepada pihak yang berwenang memperbaikinya, tanpa disebarluaskan atau dicoba sendiri.'),
	tkp('tik', 'Seorang warga meminta Anda mengirimkan data pribadi warga lain melalui aplikasi pesan, dengan alasan masih kerabat. Sikap Anda ...',
		[
			['Mengirimkannya karena ia kerabat orang tersebut', 1],
			['Mengirim sebagian data yang dianggap tidak penting', 2],
			['Mengatakan akan mengirimkannya nanti', 3],
			['Menolak permintaannya', 4],
			['Menolak dengan sopan, menjelaskan aturan perlindungan data pribadi, dan mengarahkan ke prosedur permohonan resmi', 5]
		],
		'Data pribadi wajib dilindungi. Skor tertinggi menolak sambil memberi jalan keluar yang sesuai prosedur.'),
	tkp('tik', 'Instansi mulai mewajibkan tanda tangan elektronik, tetapi Anda khawatir akan keamanannya. Sikap Anda ...',
		[
			['Tetap memakai tanda tangan basah', 1],
			['Meminta rekan menandatangani atas nama Anda', 2],
			['Memakainya hanya bila diminta atasan', 3],
			['Memakainya sesuai aturan', 4],
			['Mempelajari cara kerjanya, menjaga kerahasiaan kode akses, dan menyampaikan kekhawatiran melalui jalur resmi bila masih ada', 5]
		],
		'Teknologi informasi: skor tertinggi mau beradaptasi dengan aman dan tetap memberi masukan secara resmi.'),

	// ---------- Tambahan: anti radikalisme (TKP) ----------
	tkp('antiradikal', 'Penceramah di tempat ibadah kantor menyampaikan ujaran kebencian terhadap pemerintah dan kelompok tertentu. Sikap Anda ...',
		[
			['Ikut menyebarkan rekaman ceramahnya', 1],
			['Diam karena bukan urusan Anda', 2],
			['Meninggalkan tempat tanpa berbuat apa pun', 3],
			['Membicarakannya dengan rekan', 4],
			['Melaporkannya kepada pengurus dan atasan agar penceramah dievaluasi dan kejadian serupa dicegah', 5]
		],
		'Anti radikalisme: ujaran kebencian perlu dilaporkan melalui jalur yang tepat agar dapat dicegah, bukan disebarkan atau didiamkan.'),
	tkp('antiradikal', 'Anda diajak berdonasi ke sebuah kelompok yang tidak jelas legalitasnya dan tampak berkaitan dengan jaringan kekerasan. Sikap Anda ...',
		[
			['Berdonasi karena tujuannya terdengar baik', 1],
			['Berdonasi dalam jumlah kecil', 2],
			['Menolak tanpa berbuat apa-apa lagi', 3],
			['Menolak dan mengingatkan yang mengajak', 4],
			['Menolak dan melaporkan informasi tersebut kepada pihak berwenang', 5]
		],
		'Pendanaan kelompok kekerasan adalah ancaman serius. Skor tertinggi menolak sekaligus melapor kepada pihak berwenang.'),
	tkp('antiradikal', 'Anggota keluarga Anda menyebarkan berita bohong bermuatan SARA di grup keluarga. Sikap Anda ...',
		[
			['Ikut membagikannya ke grup lain', 1],
			['Mendiamkannya agar tidak terjadi keributan', 2],
			['Keluar dari grup keluarga', 3],
			['Menegurnya secara langsung di grup', 4],
			['Mengingatkannya dengan bijak dan membagikan klarifikasi dari sumber resmi', 5]
		],
		'Melawan hoaks SARA dilakukan dengan cara santun dan berbasis fakta agar tidak memicu konflik.')
];

/**
 * Perbaikan soal yang isinya kembar dengan soal lama:
 * soal statistika (sama dengan soal aritmetika) dan soal etika (sama dengan soal profesionalisme).
 */
export const REPLACE_V7: { oldBody: string; question: SeedQuestion }[] = [
	{
		oldBody: 'Rata-rata lima bilangan adalah 12. Setelah satu bilangan ditambahkan, rata-ratanya menjadi 13. Bilangan yang ditambahkan adalah ...',
		question: mc('TIU', 'statistika', 'Modus dari data 4, 7, 5, 7, 8, 5, 7, 6 adalah ...',
			['5', '6', '6,125', '7', '8'],
			3, 'Modus adalah nilai yang paling sering muncul. Angka 7 muncul tiga kali, lebih sering daripada nilai lainnya.')
	},
	{
		oldBody: 'Atasan meminta Anda mengubah angka dalam laporan agar capaian kinerja unit terlihat memenuhi target. Sikap Anda ...',
		question: ETIKA_KONFLIK
	}
];
