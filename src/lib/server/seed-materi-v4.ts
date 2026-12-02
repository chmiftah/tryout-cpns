/**
 * Materi versi 4: topik yang masih kurang menurut kisi-kisi SKD.
 * TWK: lembaga negara, sejarah ketatanegaraan, hak dan kewajiban warga negara, otonomi daerah.
 * TIU: penalaran figural, statistika dan peluang.
 * TKP: etika, netralitas, dan disiplin ASN, plus kuis untuk materi strategi TKP.
 * Dipasang sekali lewat seed (meta seed_version = 4).
 */
import type { MaterialSeed } from './seed-materi-v3';

export const MATERIALS_V4: MaterialSeed[] = [
	{
		category: 'TWK', topic: 'lembaga', slug: 'lembaga-negara', title: 'Lembaga Negara & Sistem Pemerintahan', sort: 9,
		summary: 'Wewenang MPR, DPR, DPD, Presiden, MA, MK, KY, dan BPK, serta mekanisme pemberhentian Presiden.',
		content: `## Sistem pemerintahan

Indonesia menganut sistem **presidensial**: Presiden adalah kepala negara sekaligus kepala pemerintahan, dipilih langsung oleh rakyat (Pasal 6A), dan tidak bertanggung jawab kepada parlemen. Masa jabatan 5 tahun dan dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan (Pasal 7).

Setelah amandemen tidak ada lagi "lembaga tertinggi negara". Semua lembaga negara utama berkedudukan sejajar dan saling mengawasi (*checks and balances*).

## Wewenang lembaga negara

| Lembaga | Wewenang utama | Pasal |
|---|---|---|
| MPR | Mengubah dan menetapkan UUD, melantik Presiden dan Wakil Presiden, memberhentikan Presiden/Wapres dalam masa jabatan | 3 |
| DPR | Fungsi legislasi, anggaran, dan pengawasan; hak interpelasi, angket, dan menyatakan pendapat | 20A |
| DPD | Mengajukan dan ikut membahas RUU yang berkaitan dengan otonomi daerah dan hubungan pusat-daerah | 22C–22D |
| Presiden | Memegang kekuasaan pemerintahan, mengajukan RUU, menetapkan peraturan pemerintah | 4–5 |
| MA | Mengadili tingkat kasasi, menguji peraturan di bawah undang-undang terhadap undang-undang | 24A |
| MK | Menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, pembubaran partai politik, dan perselisihan hasil pemilu | 24C |
| KY | Mengusulkan pengangkatan hakim agung dan menjaga kehormatan hakim | 24B |
| BPK | Memeriksa pengelolaan dan tanggung jawab keuangan negara | 23E–23G |

> **Hafalkan:** MA menguji peraturan **di bawah** UU terhadap UU, sedangkan MK menguji **UU** terhadap **UUD**.

## Komposisi yang sering ditanyakan

- **Hakim konstitusi** berjumlah 9 orang: masing-masing 3 diajukan oleh MA, DPR, dan Presiden.
- **Anggota DPD** dari setiap provinsi jumlahnya sama, dan seluruhnya tidak lebih dari sepertiga jumlah anggota DPR.
- **Anggota BPK** dipilih DPR dengan memperhatikan pertimbangan DPD, lalu diresmikan Presiden.
- **Pemilu** (Pasal 22E) diselenggarakan setiap lima tahun secara langsung, umum, bebas, rahasia, jujur, dan adil untuk memilih DPR, DPD, Presiden dan Wakil Presiden, serta DPRD.

## Pemberhentian Presiden (Pasal 7A–7B)

1. DPR mengajukan permintaan kepada **MK** dengan dukungan 2/3 anggota yang hadir dalam rapat paripurna yang dihadiri 2/3 anggota.
2. MK memeriksa dan memutus paling lama **90 hari**.
3. Bila MK membenarkan pendapat DPR, DPR meneruskan usul ke **MPR**.
4. MPR bersidang paling lambat **30 hari** dan memutus dalam rapat yang dihadiri 3/4 anggota, dengan persetujuan 2/3 anggota yang hadir.

Pasal 7C menegaskan bahwa Presiden **tidak dapat membekukan atau membubarkan DPR**.`
	},
	{
		category: 'TWK', topic: 'ketatanegaraan', slug: 'sejarah-ketatanegaraan', title: 'Sejarah Konstitusi & Ketatanegaraan', sort: 10,
		summary: 'UUD 1945, Konstitusi RIS, UUDS 1950, Dekrit Presiden 5 Juli 1959, hingga masa reformasi.',
		content: `## Konstitusi yang pernah berlaku

| Periode | Konstitusi | Bentuk negara | Sistem pemerintahan |
|---|---|---|---|
| 18 Agustus 1945 – 27 Desember 1949 | UUD 1945 | Kesatuan | Presidensial, lalu praktik parlementer sejak November 1945 |
| 27 Desember 1949 – 17 Agustus 1950 | Konstitusi RIS | Serikat (federal) | Parlementer |
| 17 Agustus 1950 – 5 Juli 1959 | UUDS 1950 | Kesatuan | Parlementer (demokrasi liberal) |
| 5 Juli 1959 – sekarang | UUD 1945 (diamandemen 1999–2002) | Kesatuan | Presidensial |

## Masa awal kemerdekaan

- **Maklumat Wakil Presiden No. X (16 Oktober 1945):** KNIP diserahi kekuasaan legislatif dan ikut menetapkan garis-garis besar haluan negara sebelum MPR dan DPR terbentuk.
- **Maklumat Pemerintah 14 November 1945:** menteri bertanggung jawab kepada KNIP. Kabinet parlementer pertama dipimpin Sutan Sjahrir.
- **Konferensi Meja Bundar (1949):** Belanda menyerahkan kedaulatan kepada Republik Indonesia Serikat pada 27 Desember 1949.

## Dekrit Presiden 5 Juli 1959

Konstituante hasil Pemilu 1955 gagal menyusun UUD baru. Presiden Soekarno lalu mengeluarkan dekrit yang berisi:

1. Pembubaran Konstituante.
2. Berlakunya kembali UUD 1945 dan tidak berlakunya UUDS 1950.
3. Pembentukan MPRS dan DPAS dalam waktu sesingkat-singkatnya.

> **Jebakan soal:** DPR hasil Pemilu 1955 tidak dibubarkan oleh dekrit. DPR itu baru dibubarkan pada Maret 1960.

## Tiga masa sesudahnya

- **Demokrasi Terpimpin (1959–1966):** kekuasaan terpusat pada Presiden.
- **Orde Baru (1966–1998):** diawali Surat Perintah Sebelas Maret (Supersemar) 1966. Pemilu diadakan rutin sejak 1971.
- **Reformasi (1998–sekarang):** UUD 1945 diamandemen empat kali (1999, 2000, 2001, 2002). Presiden dipilih langsung untuk pertama kali pada Pemilu 2004.

## Pemilu pertama

Pemilu pertama Indonesia diadakan tahun **1955** dalam dua tahap: memilih anggota DPR (29 September 1955) dan anggota Konstituante (15 Desember 1955).`
	},
	{
		category: 'TWK', topic: 'warganegara', slug: 'hak-kewajiban-warga-negara', title: 'Hak & Kewajiban Warga Negara', sort: 11,
		summary: 'Pasal 26–34 UUD 1945, hak asasi manusia, dan asas kewarganegaraan menurut UU 12/2006.',
		content: `## Pasal-pasal kunci

| Pasal | Isi |
|---|---|
| 26 | Warga negara adalah orang bangsa Indonesia asli dan orang bangsa lain yang disahkan dengan undang-undang |
| 27 ayat (1) | Persamaan kedudukan di dalam hukum dan pemerintahan |
| 27 ayat (2) | Hak atas pekerjaan dan penghidupan yang layak |
| 27 ayat (3) | Hak dan kewajiban ikut serta dalam upaya pembelaan negara |
| 28 | Kemerdekaan berserikat, berkumpul, dan mengeluarkan pendapat |
| 29 | Kemerdekaan memeluk agama dan beribadat |
| 30 ayat (1) | Hak dan kewajiban ikut serta dalam usaha pertahanan dan keamanan negara |
| 31 | Hak mendapat pendidikan; wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya; anggaran pendidikan minimal **20%** dari APBN dan APBD |
| 33 | Perekonomian disusun sebagai usaha bersama berdasar asas kekeluargaan |
| 34 | Fakir miskin dan anak telantar dipelihara oleh negara |

## Hak asasi manusia (Pasal 28A–28J)

- **28A:** hak untuk hidup serta mempertahankan hidup dan kehidupannya.
- **28B:** hak membentuk keluarga; hak anak atas kelangsungan hidup dan perlindungan dari kekerasan.
- **28D:** pengakuan, jaminan, dan kepastian hukum yang adil.
- **28E:** kebebasan memeluk agama dan berserikat.
- **28F:** hak berkomunikasi dan memperoleh informasi.
- **28H:** hak atas kesehatan, lingkungan hidup yang baik, dan jaminan sosial.
- **28I ayat (1):** hak yang **tidak dapat dikurangi dalam keadaan apa pun**: hak hidup, hak tidak disiksa, kemerdekaan pikiran dan hati nurani, hak beragama, hak tidak diperbudak, hak diakui sebagai pribadi di hadapan hukum, dan hak untuk tidak dituntut atas dasar hukum yang berlaku surut.
- **28J:** setiap orang wajib menghormati hak asasi orang lain; pelaksanaan hak dapat dibatasi dengan undang-undang.

> **Ingat:** hak dan kewajiban berjalan bersama. Pasal 28J adalah "rem" agar hak seseorang tidak melanggar hak orang lain.

## Asas kewarganegaraan (UU 12/2006)

- **Ius sanguinis:** kewarganegaraan berdasarkan keturunan (asas utama).
- **Ius soli terbatas:** berdasarkan tempat lahir, berlaku terbatas untuk anak.
- **Kewarganegaraan tunggal:** satu orang satu kewarganegaraan.
- **Kewarganegaraan ganda terbatas:** hanya untuk anak, yang wajib memilih salah satu kewarganegaraan setelah berusia 18 tahun atau sudah kawin.

## Lembaga terkait

Undang-Undang Nomor 39 Tahun 1999 mengatur HAM dan memperkuat **Komnas HAM**. Pelanggaran HAM berat diadili di Pengadilan HAM berdasarkan UU Nomor 26 Tahun 2000.`
	},
	{
		category: 'TWK', topic: 'otda', slug: 'otonomi-daerah', title: 'Otonomi Daerah', sort: 12,
		summary: 'Asas desentralisasi, dekonsentrasi, tugas pembantuan, pembagian urusan, dan daerah khusus atau istimewa.',
		content: `## Dasar hukum

- **Pasal 18 UUD 1945:** NKRI dibagi atas daerah provinsi, dan provinsi dibagi atas kabupaten dan kota. Gubernur, bupati, dan wali kota dipilih **secara demokratis**.
- **Pasal 18B:** negara mengakui satuan pemerintahan daerah yang bersifat khusus atau istimewa, serta kesatuan masyarakat hukum adat.
- **UU Nomor 23 Tahun 2014** tentang Pemerintahan Daerah.

## Tiga asas penyelenggaraan

| Asas | Arti | Contoh |
|---|---|---|
| Desentralisasi | Penyerahan urusan pemerintahan oleh pemerintah pusat kepada daerah otonom | Kabupaten mengelola puskesmas dan sekolah dasar |
| Dekonsentrasi | Pelimpahan sebagian urusan pemerintah pusat kepada gubernur sebagai wakil pemerintah pusat atau kepada instansi vertikal | Gubernur membina dan mengawasi kabupaten/kota |
| Tugas pembantuan | Penugasan dari pemerintah pusat kepada daerah, atau dari provinsi kepada kabupaten/kota, untuk melaksanakan sebagian urusan | Desa membantu pendataan program pusat |

## Pembagian urusan pemerintahan

| Jenis urusan | Siapa | Isi |
|---|---|---|
| Absolut | Sepenuhnya pemerintah pusat | Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama |
| Konkuren wajib pelayanan dasar | Dibagi pusat, provinsi, kabupaten/kota | Pendidikan; kesehatan; pekerjaan umum dan penataan ruang; perumahan rakyat dan kawasan permukiman; ketenteraman, ketertiban umum, dan pelindungan masyarakat; sosial |
| Konkuren wajib non-pelayanan dasar | Dibagi pusat, provinsi, kabupaten/kota | Misalnya tenaga kerja, lingkungan hidup, dan kependudukan |
| Konkuren pilihan | Sesuai potensi daerah | Misalnya kelautan dan perikanan, pariwisata, dan pertanian |
| Pemerintahan umum | Presiden sebagai kepala pemerintahan | Misalnya pembinaan wawasan kebangsaan |

> **Cara cepat:** enam urusan absolut bisa diingat sebagai **"Polu-Han-Kam-Yus-Mon-Ag"**: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal, agama.

## Pemerintah daerah dan DPRD

- Pemerintah daerah terdiri atas kepala daerah dan DPRD.
- **Peraturan daerah** ditetapkan kepala daerah setelah mendapat persetujuan bersama DPRD.

## Daerah khusus dan istimewa

- **Aceh:** keistimewaan di bidang agama, adat, pendidikan, dan peran ulama (UU 11/2006).
- **Daerah Istimewa Yogyakarta:** gubernur dan wakilnya adalah Sultan dan Adipati yang bertakhta (UU 13/2012).
- **Papua:** otonomi khusus (UU 21/2001 yang diubah dengan UU 2/2021).
- **Jakarta:** berstatus daerah khusus.`
	},
	{
		category: 'TIU', topic: 'figural', slug: 'penalaran-figural', title: 'Penalaran Figural', sort: 7,
		summary: 'Pola rotasi, pencerminan, jumlah unsur, dan jaring-jaring kubus pada soal gambar.',
		content: `## Apa yang diuji

Soal figural menampilkan rangkaian gambar dan meminta gambar berikutnya, gambar yang berbeda sendiri, atau pasangan gambar (analogi). Kuncinya adalah **memeriksa satu unsur pada satu waktu**.

## Urutan memeriksa pola

1. **Jumlah:** jumlah sisi, titik, garis, atau bangun bertambah atau berkurang dengan pola tetap?
2. **Posisi dan rotasi:** objek berputar searah atau berlawanan jarum jam? Berapa derajat setiap langkah (45°, 90°, 135°, 180°)?
3. **Pencerminan:** gambar dibalik terhadap sumbu tegak atau mendatar?
4. **Arsiran dan warna:** bagian yang diarsir berpindah atau bergantian?
5. **Ukuran:** objek membesar atau mengecil?

> **Tips:** jika satu gambar berisi beberapa objek, lacak setiap objek secara terpisah. Sering kali objek A berputar 90° sementara objek B berpindah satu kotak.

## Rotasi

| Putaran | Arah atas menjadi ... (searah jarum jam) |
|---|---|
| 90° | Kanan |
| 180° | Bawah |
| 270° | Kiri |
| 360° | Kembali ke atas |

Putaran lebih dari 360° dikurangi 360° dulu. Contoh: 4 × 135° = 540° = 360° + 180°, sehingga arahnya sama dengan putaran 180°.

## Pencerminan

- Cermin **tegak** menukar kiri dan kanan. Huruf kapital yang bayangannya tetap sama antara lain A, H, I, M, O, T, U, V, W, X, Y.
- Cermin **mendatar** menukar atas dan bawah. Huruf yang tetap sama antara lain B, C, D, E, H, I, K, O, X.

## Jaring-jaring kubus

- Ada **11** jaring-jaring kubus yang berbeda.
- Dua persegi yang dipisahkan tepat satu persegi pada satu deretan lurus akan menjadi **sisi yang berhadapan**.
- Dua sisi yang berhadapan tidak pernah bersebelahan pada kubus jadi.

## Pola bilangan dalam gambar

Susunan titik sering membentuk barisan khusus:

| Bentuk susunan | Barisan |
|---|---|
| Segitiga | 1, 3, 6, 10, 15, 21, ... (selisih bertambah 1) |
| Persegi | 1, 4, 9, 16, 25, ... (bilangan kuadrat) |
| Persegi panjang n × (n+1) | 2, 6, 12, 20, 30, ... |`
	},
	{
		category: 'TIU', topic: 'statistika', slug: 'statistika-peluang', title: 'Statistika, Peluang & Himpunan', sort: 8,
		summary: 'Rata-rata, median, modus, peluang kejadian, permutasi, kombinasi, dan diagram Venn.',
		content: `## Ukuran pemusatan data

| Ukuran | Cara menghitung |
|---|---|
| Rata-rata (mean) | Jumlah seluruh data dibagi banyak data |
| Median | Nilai tengah setelah data diurutkan; jika banyak data genap, rata-rata dua nilai tengah |
| Modus | Nilai yang paling sering muncul |
| Jangkauan | Data terbesar dikurangi data terkecil |

> **Trik rata-rata:** jika rata-rata *n* data adalah *r*, jumlahnya *n × r*. Saat ada data baru, hitung ulang dari jumlah, bukan dari rata-rata.

Contoh: rata-rata 5 bilangan adalah 12 (jumlah 60). Setelah satu bilangan ditambahkan, rata-rata menjadi 13 (jumlah 78). Bilangan yang ditambahkan = 78 − 60 = **18**.

## Peluang

- Peluang kejadian A: **P(A) = n(A) / n(S)**, dengan n(S) banyak seluruh kemungkinan.
- Nilai peluang selalu antara 0 dan 1.
- Peluang komplemen: P(bukan A) = 1 − P(A).
- Dua dadu memiliki 36 pasangan hasil. Jumlah 7 muncul dari 6 pasangan, sehingga peluangnya 6/36 = **1/6**.

## Permutasi dan kombinasi

| | Urutan diperhatikan? | Rumus | Contoh |
|---|---|---|---|
| Permutasi | Ya | n! / (n − r)! | Memilih ketua, sekretaris, dan bendahara dari 6 orang: 6 × 5 × 4 = 120 |
| Kombinasi | Tidak | n! / (r! × (n − r)!) | Memilih 3 anggota tim dari 7 orang: 35 |

> **Cara membedakan:** jika jabatan atau posisinya berbeda, urutan penting (permutasi). Jika hanya "memilih anggota", urutan tidak penting (kombinasi).

## Himpunan dan diagram Venn

**n(A ∪ B) = n(A) + n(B) − n(A ∩ B)**

Contoh: dari 40 siswa, 25 suka matematika, 20 suka IPA, dan 8 tidak suka keduanya. Yang suka minimal satu pelajaran = 40 − 8 = 32. Maka yang suka keduanya = 25 + 20 − 32 = **13**.`
	},
	{
		category: 'TKP', topic: 'etika', slug: 'etika-netralitas-asn', title: 'Etika, Netralitas & Disiplin ASN', sort: 7,
		summary: 'Kode etik, larangan politik praktis, gratifikasi, dan tingkat hukuman disiplin ASN.',
		content: `## Mengapa materi ini penting

Banyak soal TKP berupa situasi dilema: diminta atasan melanggar aturan, diajak rekan berpolitik, atau ditawari imbalan. Jawaban berskor tertinggi selalu **menjaga aturan sambil tetap santun dan memberi solusi**.

## Dasar hukum

- **UU Nomor 20 Tahun 2023** tentang Aparatur Sipil Negara.
- **PP Nomor 94 Tahun 2021** tentang Disiplin Pegawai Negeri Sipil.
- Nilai dasar ASN **BerAKHLAK**: Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.

## Netralitas dalam politik

ASN wajib netral dan bebas dari pengaruh semua golongan dan partai politik. Contoh yang dilarang:

- Menjadi anggota atau pengurus partai politik.
- Ikut kampanye atau memakai atribut peserta pemilu.
- Berfoto dengan calon sambil menunjukkan simbol dukungan, misalnya pose jari nomor urut.
- Membuat, menyukai, atau membagikan unggahan yang mendukung calon di media sosial.
- Menggunakan fasilitas kantor untuk kegiatan politik.

> **ASN tetap punya hak pilih.** Yang dilarang adalah menunjukkan keberpihakan dan terlibat dalam kegiatan politik praktis.

## Gratifikasi

- Pemberian yang berhubungan dengan jabatan dan berlawanan dengan tugas dianggap suap.
- Sikap terbaik: **menolak dengan sopan** dan menjelaskan bahwa layanan tidak memerlukan imbalan.
- Jika terpaksa menerima, laporkan ke KPK atau unit pengendali gratifikasi instansi paling lambat **30 hari kerja**.

## Hukuman disiplin PNS (PP 94/2021)

| Tingkat | Jenis hukuman |
|---|---|
| Ringan | Teguran lisan, teguran tertulis, pernyataan tidak puas secara tertulis |
| Sedang | Pemotongan tunjangan kinerja 25% selama 6, 9, atau 12 bulan |
| Berat | Penurunan jabatan setingkat lebih rendah selama 12 bulan, pembebasan dari jabatan menjadi jabatan pelaksana selama 12 bulan, atau pemberhentian dengan hormat tidak atas permintaan sendiri |

Tidak masuk kerja tanpa alasan sah selama **28 hari kerja** (kumulatif dalam setahun) atau **10 hari kerja berturut-turut** dapat berujung pemberhentian.

## Pola jawaban di soal TKP

| Skor tinggi | Skor rendah |
|---|---|
| Menolak pelanggaran dengan santun dan menjelaskan aturannya | Menuruti permintaan karena sungkan atau takut |
| Menawarkan jalan keluar yang sesuai prosedur | Menolak tanpa solusi atau dengan nada marah |
| Mengingatkan rekan sebelum melapor | Ikut terlibat atau pura-pura tidak tahu |`
	}
];

type Opt = { text: string; score: number };
export type SeedQuestion = { category: 'TWK' | 'TIU' | 'TKP'; topic: string; body: string; options: Opt[]; explanation: string };
type Q = SeedQuestion;
export const mc = (category: 'TWK' | 'TIU', topic: string, body: string, opts: string[], correct: number, explanation: string): Q => ({
	category, topic, body, options: opts.map((text, i) => ({ text, score: i === correct ? 5 : 0 })), explanation
});
/** Soal TKP: setiap pilihan diberi skor 1–5. */
export const tkp = (topic: string, body: string, opts: [string, number][], explanation: string): Q => ({
	category: 'TKP', topic, body, options: opts.map(([text, score]) => ({ text, score })), explanation
});

/** Soal konflik kepentingan; menggantikan soal manipulasi laporan yang mirip soal profesionalisme lama. */
export const ETIKA_KONFLIK: Q = tkp('etika', 'Anda ditunjuk menjadi panitia seleksi pegawai, lalu mengetahui bahwa adik kandung Anda termasuk salah satu pelamar. Sikap Anda ...',
	[
		['Memberi gambaran materi seleksi kepada adik agar lebih siap', 1],
		['Tetap menilai seperti biasa tanpa memberi tahu siapa pun', 2],
		['Meminta rekan panitia ikut memantau penilaian Anda', 3],
		['Mengundurkan diri dari kepanitiaan tanpa menjelaskan alasannya', 4],
		['Melaporkan hubungan keluarga tersebut kepada ketua panitia dan meminta tidak dilibatkan dalam penilaian adik', 5]
	],
	'Konflik kepentingan harus diungkapkan secara terbuka. Skor tertinggi melapor kepada pimpinan dan menghindari keterlibatan dalam keputusan yang menyangkut keluarga sendiri.');

export const QUESTIONS_V4: Q[] = [
	// ---------- Lembaga negara ----------
	mc('TWK', 'lembaga', 'Sembilan hakim konstitusi diajukan masing-masing tiga orang oleh ...',
		['MA, DPR, dan Presiden', 'MA, KY, dan DPR', 'DPR, DPD, dan Presiden', 'MPR, DPR, dan DPD', 'KY, MA, dan Presiden'],
		0, 'Pasal 24C ayat (3): hakim konstitusi diajukan masing-masing tiga orang oleh Mahkamah Agung, tiga orang oleh DPR, dan tiga orang oleh Presiden.'),
	mc('TWK', 'lembaga', 'Lembaga negara yang berwenang mengusulkan pengangkatan hakim agung adalah ...',
		['Mahkamah Konstitusi', 'Komisi Yudisial', 'Dewan Perwakilan Daerah', 'Badan Pemeriksa Keuangan', 'Majelis Permusyawaratan Rakyat'],
		1, 'Pasal 24B: Komisi Yudisial berwenang mengusulkan pengangkatan hakim agung dan menjaga kehormatan serta perilaku hakim. Calon hakim agung kemudian disetujui DPR.'),
	mc('TWK', 'lembaga', 'Setelah MK memutus bahwa Presiden terbukti melanggar hukum, lembaga yang memutuskan pemberhentian Presiden adalah ...',
		['DPR', 'Mahkamah Agung', 'MPR', 'Mahkamah Konstitusi', 'DPD'],
		2, 'Pasal 7B: DPR meneruskan usul pemberhentian kepada MPR. MPR memutus dalam rapat yang dihadiri sekurang-kurangnya 3/4 anggota dan disetujui 2/3 anggota yang hadir.'),
	mc('TWK', 'lembaga', 'Berikut ini yang bukan fungsi DPR menurut Pasal 20A UUD 1945 adalah ...',
		['Legislasi', 'Anggaran', 'Pengawasan', 'Yudikasi', 'Semua termasuk fungsi DPR'],
		3, 'DPR memiliki fungsi legislasi, anggaran, dan pengawasan. Kekuasaan kehakiman (yudikatif) dijalankan oleh MA dan MK.'),
	mc('TWK', 'lembaga', 'Ketentuan bahwa Presiden tidak dapat membekukan dan/atau membubarkan DPR terdapat dalam pasal ...',
		['Pasal 7A', 'Pasal 7B', 'Pasal 7C', 'Pasal 20A', 'Pasal 22E'],
		2, 'Pasal 7C menegaskan Presiden tidak dapat membekukan atau membubarkan DPR, ciri penting sistem presidensial.'),

	// ---------- Sejarah ketatanegaraan ----------
	mc('TWK', 'ketatanegaraan', 'Konstitusi yang berlaku di Indonesia pada periode 17 Agustus 1950 sampai 5 Juli 1959 adalah ...',
		['UUD 1945', 'Konstitusi RIS', 'UUDS 1950', 'UUD 1945 hasil amandemen', 'Piagam Jakarta'],
		2, 'UUDS 1950 berlaku sejak Indonesia kembali menjadi negara kesatuan (17 Agustus 1950) hingga Dekrit Presiden 5 Juli 1959.'),
	mc('TWK', 'ketatanegaraan', 'Berikut ini yang tidak termasuk isi Dekrit Presiden 5 Juli 1959 adalah ...',
		['Pembubaran Konstituante', 'Berlakunya kembali UUD 1945', 'Tidak berlakunya UUDS 1950', 'Pembentukan MPRS dan DPAS', 'Pembubaran DPR hasil Pemilu 1955'],
		4, 'Dekrit berisi pembubaran Konstituante, berlakunya kembali UUD 1945 dan tidak berlakunya UUDS 1950, serta pembentukan MPRS dan DPAS. DPR hasil Pemilu 1955 baru dibubarkan pada Maret 1960.'),
	mc('TWK', 'ketatanegaraan', 'Bentuk negara Indonesia pada masa berlakunya Konstitusi RIS adalah ...',
		['Kesatuan', 'Serikat (federal)', 'Kerajaan', 'Persemakmuran', 'Konfederasi'],
		1, 'Hasil Konferensi Meja Bundar menjadikan Indonesia negara serikat (Republik Indonesia Serikat) sejak 27 Desember 1949 hingga 17 Agustus 1950.'),
	mc('TWK', 'ketatanegaraan', 'Maklumat Wakil Presiden No. X tanggal 16 Oktober 1945 mengubah kedudukan KNIP menjadi ...',
		['Pembantu Presiden', 'Lembaga yang diserahi kekuasaan legislatif', 'Badan pemeriksa keuangan', 'Lembaga peradilan tertinggi', 'Dewan pertimbangan agung'],
		1, 'Melalui Maklumat No. X, KNIP diserahi kekuasaan legislatif dan ikut menetapkan garis-garis besar haluan negara sebelum MPR dan DPR terbentuk.'),
	mc('TWK', 'ketatanegaraan', 'Pemilihan umum pertama di Indonesia diselenggarakan pada tahun ...',
		['1945', '1950', '1955', '1959', '1971'],
		2, 'Pemilu pertama tahun 1955 memilih anggota DPR (29 September 1955) dan anggota Konstituante (15 Desember 1955).'),

	// ---------- Hak dan kewajiban warga negara ----------
	mc('TWK', 'warganegara', 'Ketentuan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD terdapat dalam ...',
		['Pasal 28C', 'Pasal 31 ayat (4)', 'Pasal 32 ayat (1)', 'Pasal 33 ayat (3)', 'Pasal 34 ayat (2)'],
		1, 'Pasal 31 ayat (4): negara memprioritaskan anggaran pendidikan sekurang-kurangnya dua puluh persen dari APBN serta APBD.'),
	mc('TWK', 'warganegara', 'Hak berikut yang termasuk hak asasi yang tidak dapat dikurangi dalam keadaan apa pun menurut Pasal 28I ayat (1) adalah ...',
		['Hak berserikat', 'Hak untuk hidup', 'Hak atas pekerjaan', 'Hak memperoleh informasi', 'Hak bertempat tinggal'],
		1, 'Pasal 28I ayat (1) menyebut hak hidup, hak tidak disiksa, kemerdekaan pikiran dan hati nurani, hak beragama, hak tidak diperbudak, hak diakui sebagai pribadi di hadapan hukum, dan hak tidak dituntut atas hukum yang berlaku surut.'),
	mc('TWK', 'warganegara', 'Hak dan kewajiban warga negara untuk ikut serta dalam upaya pembelaan negara diatur dalam ...',
		['Pasal 27 ayat (1)', 'Pasal 27 ayat (3)', 'Pasal 28E ayat (2)', 'Pasal 29 ayat (2)', 'Pasal 31 ayat (2)'],
		1, 'Pasal 27 ayat (3): setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. Pasal 30 ayat (1) mengatur usaha pertahanan dan keamanan negara.'),
	mc('TWK', 'warganegara', 'Asas kewarganegaraan yang menentukan kewarganegaraan seseorang berdasarkan keturunan disebut ...',
		['Ius soli', 'Ius sanguinis', 'Kewarganegaraan tunggal', 'Naturalisasi', 'Apatride'],
		1, 'Ius sanguinis berarti berdasarkan keturunan dan menjadi asas utama UU 12/2006. Ius soli berdasarkan tempat lahir dan hanya berlaku terbatas.'),
	mc('TWK', 'warganegara', 'Pasal UUD 1945 yang mewajibkan setiap orang menghormati hak asasi orang lain dan membolehkan pembatasan hak dengan undang-undang adalah ...',
		['Pasal 28A', 'Pasal 28D', 'Pasal 28F', 'Pasal 28I', 'Pasal 28J'],
		4, 'Pasal 28J mengatur kewajiban menghormati hak asasi orang lain serta pembatasan pelaksanaan hak dengan undang-undang.'),

	// ---------- Otonomi daerah ----------
	mc('TWK', 'otda', 'Pelimpahan sebagian urusan pemerintah pusat kepada gubernur sebagai wakil pemerintah pusat disebut ...',
		['Desentralisasi', 'Dekonsentrasi', 'Tugas pembantuan', 'Sentralisasi', 'Otonomi khusus'],
		1, 'Dekonsentrasi adalah pelimpahan sebagian urusan pemerintah pusat kepada gubernur sebagai wakil pemerintah pusat atau kepada instansi vertikal.'),
	mc('TWK', 'otda', 'Urusan berikut yang tidak termasuk urusan pemerintahan absolut adalah ...',
		['Pertahanan', 'Yustisi', 'Agama', 'Moneter dan fiskal nasional', 'Pendidikan'],
		4, 'Urusan absolut: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama. Pendidikan adalah urusan konkuren wajib pelayanan dasar.'),
	mc('TWK', 'otda', 'Daerah yang gubernurnya dijabat oleh Sultan yang bertakhta adalah ...',
		['Aceh', 'Daerah Istimewa Yogyakarta', 'Papua', 'Jakarta', 'Bali'],
		1, 'Berdasarkan UU 13/2012, Gubernur DIY dijabat Sultan Hamengku Buwono yang bertakhta dan Wakil Gubernur oleh Adipati Paku Alam yang bertakhta.'),
	mc('TWK', 'otda', 'Menurut Pasal 18 ayat (4) UUD 1945, gubernur, bupati, dan wali kota dipilih secara ...',
		['Langsung oleh Presiden', 'Demokratis', 'Ditunjuk DPRD', 'Ditetapkan Menteri Dalam Negeri', 'Turun-temurun'],
		1, 'Pasal 18 ayat (4): gubernur, bupati, dan wali kota masing-masing sebagai kepala pemerintah daerah dipilih secara demokratis.'),
	mc('TWK', 'otda', 'Peraturan daerah ditetapkan oleh kepala daerah setelah mendapat persetujuan bersama ...',
		['Presiden', 'Menteri Dalam Negeri', 'DPRD', 'DPD', 'Gubernur'],
		2, 'Perda dibentuk oleh kepala daerah bersama DPRD dan ditetapkan setelah mendapat persetujuan bersama keduanya.'),

	// ---------- Penalaran figural ----------
	mc('TIU', 'figural', 'Sebuah panah mula-mula menunjuk ke atas, lalu berputar 135° searah jarum jam pada setiap langkah. Setelah 4 langkah, panah menunjuk ke arah ...',
		['Atas', 'Bawah', 'Kanan', 'Kiri', 'Kanan bawah'],
		1, '4 × 135° = 540° = 360° + 180°. Putaran 180° dari atas membuat panah menunjuk ke bawah.'),
	mc('TIU', 'figural', 'Huruf kapital berikut yang bayangannya pada cermin tegak sama persis dengan aslinya adalah ...',
		['B', 'C', 'E', 'H', 'K'],
		3, 'Cermin tegak menukar kiri dan kanan. H simetris terhadap sumbu tegak, sedangkan B, C, E, dan K simetris terhadap sumbu mendatar.'),
	mc('TIU', 'figural', 'Banyaknya jaring-jaring kubus yang berbeda adalah ...',
		['6', '8', '10', '11', '12'],
		3, 'Terdapat 11 jaring-jaring kubus yang berbeda (tidak termasuk hasil rotasi atau pencerminan dari bentuk yang sama).'),
	mc('TIU', 'figural', 'Titik-titik disusun membentuk segitiga dengan jumlah 1, 3, 6, 10, ... Jumlah titik pada susunan keenam adalah ...',
		['15', '18', '21', '24', '28'],
		2, 'Selisihnya +2, +3, +4, +5, +6: 10 + 5 = 15 (kelima), lalu 15 + 6 = 21 (keenam).'),
	mc('TIU', 'figural', 'Jaring-jaring kubus berbentuk salib: persegi 1, 2, 3, dan 4 berderet dari atas ke bawah, persegi 5 menempel di kiri persegi 2, dan persegi 6 di kanan persegi 2. Sisi yang berhadapan dengan sisi 1 adalah ...',
		['2', '3', '4', '5', '6'],
		1, 'Pada deretan lurus, dua persegi yang dipisahkan tepat satu persegi akan berhadapan. Sisi 1 dan 3 dipisahkan oleh sisi 2, sehingga berhadapan.'),

	// ---------- Statistika dan peluang ----------
	mc('TIU', 'statistika', 'Modus dari data 4, 7, 5, 7, 8, 5, 7, 6 adalah ...',
		['5', '6', '6,125', '7', '8'],
		3, 'Modus adalah nilai yang paling sering muncul. Angka 7 muncul tiga kali, lebih sering daripada nilai lainnya.'),
	mc('TIU', 'statistika', 'Median dari data 7, 3, 9, 5, 8, 4 adalah ...',
		['5', '5,5', '6', '6,5', '7'],
		2, 'Urutkan data: 3, 4, 5, 7, 8, 9. Banyak data genap, sehingga median = (5 + 7) : 2 = 6.'),
	mc('TIU', 'statistika', 'Dua dadu dilempar bersamaan. Peluang muncul mata dadu berjumlah 7 adalah ...',
		['1/12', '1/9', '1/6', '5/36', '7/36'],
		2, 'Ada 36 pasangan hasil. Jumlah 7 muncul dari (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 pasangan. Peluangnya 6/36 = 1/6.'),
	mc('TIU', 'statistika', 'Dari 7 orang akan dipilih 3 orang sebagai anggota tim. Banyaknya cara memilih adalah ...',
		['21', '35', '42', '210', '343'],
		1, 'Urutan tidak penting, sehingga memakai kombinasi: 7! / (3! × 4!) = (7 × 6 × 5) / (3 × 2 × 1) = 35.'),
	mc('TIU', 'statistika', 'Dari 40 siswa, 25 suka matematika, 20 suka IPA, dan 8 tidak suka keduanya. Banyak siswa yang suka keduanya adalah ...',
		['5', '8', '12', '13', '17'],
		3, 'Yang suka minimal satu = 40 − 8 = 32. Suka keduanya = 25 + 20 − 32 = 13.'),

	// ---------- Etika, netralitas, dan disiplin ASN ----------
	tkp('etika', 'Menjelang pemilu, rekan kerja mengajak Anda berfoto bersama seorang calon legislatif sambil berpose jari menunjukkan nomor urutnya. Sikap Anda ...',
		[
			['Ikut berfoto karena hanya untuk kenang-kenangan', 1],
			['Diam saja dan menunggu sampai acara selesai', 2],
			['Ikut berfoto tetapi tanpa berpose apa pun', 3],
			['Menolak, lalu melaporkan rekan tersebut kepada atasan', 4],
			['Menolak dengan sopan dan mengingatkan rekan tentang aturan netralitas ASN', 5]
		],
		'ASN wajib netral. Berpose dengan simbol dukungan termasuk pelanggaran. Pilihan terbaik menolak sekaligus mengingatkan rekan secara santun sebelum menempuh pelaporan.'),
	ETIKA_KONFLIK,
	tkp('etika', 'Rekan yang sering datang terlambat meminta Anda mengisikan daftar hadirnya. Sikap Anda ...',
		[
			['Mengisikan karena kasihan kepadanya', 1],
			['Mengisikan untuk kali ini saja', 2],
			['Pura-pura lupa agar tidak perlu menolak', 3],
			['Menolak permintaannya', 4],
			['Menolak, mengingatkan aturan disiplin, dan menanyakan apakah ada masalah yang bisa dibantu', 5]
		],
		'Mengisi daftar hadir orang lain adalah pelanggaran disiplin. Skor tertinggi menolak sambil menunjukkan kepedulian kepada rekan.'),
	tkp('etika', 'Setelah urusannya selesai, seorang warga yang Anda layani datang membawa parsel sebagai ucapan terima kasih. Sikap Anda ...',
		[
			['Menerima karena urusannya sudah selesai', 1],
			['Menerima lalu membagikannya kepada rekan kantor', 2],
			['Membiarkan parsel di meja tanpa menyentuhnya', 3],
			['Menerima lalu melaporkannya ke unit pengendali gratifikasi', 4],
			['Menolak dengan sopan dan menjelaskan bahwa layanan tidak memerlukan imbalan', 5]
		],
		'Pemberian terkait jabatan termasuk gratifikasi. Yang terbaik menolak dengan santun. Melapor dalam 30 hari kerja adalah langkah benar bila pemberian terlanjur diterima.'),
	tkp('etika', 'Di grup percakapan kantor, seorang rekan membagikan unggahan yang mengajak memilih pasangan calon tertentu. Sikap Anda ...',
		[
			['Ikut membagikan karena setuju dengan isinya', 1],
			['Memberi tanda suka tanpa berkomentar', 2],
			['Mengabaikannya', 3],
			['Keluar dari grup agar tidak terlibat', 4],
			['Tidak ikut menanggapi dan mengingatkan dengan santun bahwa ASN wajib menjaga netralitas', 5]
		],
		'Menyukai atau membagikan unggahan dukungan termasuk pelanggaran netralitas. Mengingatkan secara santun menjaga aturan sekaligus hubungan kerja.'),

	// ---------- Strategi TKP (soal campuran enam aspek) ----------
	tkp('strategi', 'Dua pekerjaan penting harus selesai pada hari yang sama dan Anda tidak mungkin menuntaskan keduanya dengan baik. Sikap Anda ...',
		[
			['Mengerjakan yang lebih mudah dulu dan membiarkan yang lain', 1],
			['Mengerjakan keduanya seadanya asal selesai', 2],
			['Meminta rekan mengerjakan salah satunya tanpa memberi tahu atasan', 3],
			['Mengerjakan yang paling mendesak, lalu lembur untuk yang lain', 4],
			['Menyusun prioritas berdasarkan dampak dan tenggat, lalu mengomunikasikannya kepada atasan sejak awal', 5]
		],
		'Profesionalisme: skor tertinggi mengatur prioritas dan berkomunikasi terbuka, bukan mengorbankan kualitas atau diam-diam melempar tugas.'),
	tkp('strategi', 'Rekan baru dari daerah lain tampak kesulitan beradaptasi dengan budaya kerja di kantor Anda. Sikap Anda ...',
		[
			['Membiarkan karena nanti juga terbiasa sendiri', 1],
			['Membicarakan kebiasaannya dengan rekan lain', 2],
			['Membantu hanya bila ia meminta', 3],
			['Mengenalkan aturan kantor kepadanya', 4],
			['Mengajaknya berkenalan, mengenalkan budaya kerja, dan menghargai kebiasaannya yang berbeda', 5]
		],
		'Sosial budaya: skor tertinggi aktif membantu dan menghargai perbedaan.'),
	tkp('strategi', 'Kantor mulai memakai aplikasi layanan baru, tetapi Anda belum memahaminya. Sikap Anda ...',
		[
			['Tetap memakai cara lama sampai ada teguran', 1],
			['Menunggu rekan yang sudah paham mengerjakannya', 2],
			['Mempelajarinya saat ada waktu luang', 3],
			['Mengikuti pelatihan yang disediakan kantor', 4],
			['Segera mempelajari panduannya, bertanya bila perlu, dan berbagi cara pakainya kepada rekan', 5]
		],
		'Teknologi informasi: skor tertinggi proaktif belajar dan ikut membantu tim beradaptasi.'),
	tkp('strategi', 'Seorang warga menyampaikan keluhan bernada keras di media sosial tentang lambatnya layanan di unit Anda. Sikap Anda ...',
		[
			['Membalas dengan menjelaskan bahwa keluhannya tidak benar', 1],
			['Meminta akun tersebut dilaporkan agar unggahannya dihapus', 2],
			['Mengabaikan karena bukan wewenang Anda', 3],
			['Meneruskan keluhan itu kepada pengelola media sosial instansi', 4],
			['Meneruskan keluhan ke kanal pengaduan resmi, memastikan masalahnya ditindaklanjuti, dan menyampaikan perkembangan kepada warga tersebut', 5]
		],
		'Pelayanan publik: keluhan adalah masukan. Skor tertinggi menindaklanjuti lewat jalur resmi dan memberi kepastian kepada warga.'),
	tkp('strategi', 'Rekan satu tim berbeda pendapat dengan Anda tentang cara menyelesaikan suatu tugas. Sikap Anda ...',
		[
			['Tetap memakai cara sendiri tanpa memberi tahu', 1],
			['Mengikuti cara rekan agar tidak terjadi keributan', 2],
			['Meminta atasan memutuskan siapa yang benar', 3],
			['Mempertahankan pendapat dengan alasan yang kuat', 4],
			['Mendiskusikan kelebihan dan kekurangan kedua cara, lalu memilih yang paling baik untuk hasil kerja bersama', 5]
		],
		'Jejaring kerja: skor tertinggi mengutamakan tujuan bersama melalui diskusi terbuka.')
];
