import { db, insertMany, tx } from './db';
import * as env from '$app/env/private';
import { hashPassword } from './password';
import { SEED_QUESTIONS_V2 } from './seed-extra';
import { NEW_MATERIALS, QUESTIONS_V3, REWRITES, type MaterialSeed } from './seed-materi-v3';
import { MATERIALS_V4, QUESTIONS_V4, type SeedQuestion } from './seed-materi-v4';
import { MATERIALS_V5, QUESTIONS_V5 } from './seed-materi-v5';
import { MATERIALS_V6, QUESTIONS_V6 } from './seed-materi-v6';
import { MATERIALS_V7, QUESTIONS_V7, REPLACE_V7 } from './seed-materi-v7';
import { ARTICLE_DRAFTS } from './seed-artikel';

type Seed = {
	category: 'TWK' | 'TIU' | 'TKP';
	topic: string;
	body: string;
	options: { text: string; score: number }[];
	explanation: string;
};

/** TWK / TIU: satu jawaban benar (skor 5), lainnya 0. */
function mc(
	category: 'TWK' | 'TIU',
	topic: string,
	body: string,
	opts: string[],
	correct: number,
	explanation: string
): Seed {
	return {
		category,
		topic,
		body,
		options: opts.map((text, i) => ({ text, score: i === correct ? 5 : 0 })),
		explanation
	};
}

/** TKP: setiap opsi memiliki skor 1–5. */
function tkp(topic: string, body: string, opts: [string, number][], explanation: string): Seed {
	return {
		category: 'TKP',
		topic,
		body,
		options: opts.map(([text, score]) => ({ text, score })),
		explanation
	};
}

export const SEED_QUESTIONS: Seed[] = [
	// ===================== TWK =====================
	mc('TWK', 'pancasila', 'Rumusan Pancasila yang sah dan resmi sebagai dasar negara tercantum dalam ...',
		['Pembukaan UUD 1945 alinea pertama', 'Pembukaan UUD 1945 alinea kedua', 'Pembukaan UUD 1945 alinea ketiga', 'Pembukaan UUD 1945 alinea keempat', 'Piagam Jakarta 22 Juni 1945'],
		3, 'Rumusan Pancasila yang sah tercantum dalam alinea keempat Pembukaan UUD 1945 yang disahkan PPKI pada 18 Agustus 1945. Piagam Jakarta adalah rancangan, bukan rumusan resmi.'),
	mc('TWK', 'pancasila', 'Hari Lahir Pancasila diperingati setiap tanggal ...',
		['29 Mei', '1 Juni', '22 Juni', '18 Agustus', '1 Oktober'],
		1, '1 Juni merujuk pada pidato Ir. Soekarno di sidang BPUPKI tanggal 1 Juni 1945. 22 Juni adalah lahirnya Piagam Jakarta, 18 Agustus pengesahan UUD, dan 1 Oktober Hari Kesaktian Pancasila.'),
	mc('TWK', 'pancasila', 'Tokoh yang berperan menyampaikan usulan perubahan sila pertama Piagam Jakarta menjelang sidang PPKI 18 Agustus 1945 adalah ...',
		['Ir. Soekarno', 'Drs. Mohammad Hatta', 'Prof. Soepomo', 'Mr. Muhammad Yamin', 'dr. Radjiman Wedyodiningrat'],
		1, 'Mohammad Hatta menerima keberatan dari wakil Indonesia bagian timur lalu bermusyawarah dengan tokoh-tokoh Islam, sehingga tujuh kata pada sila pertama dihapus demi persatuan bangsa.'),
	mc('TWK', 'pancasila', 'Mengutamakan musyawarah dalam mengambil keputusan untuk kepentingan bersama merupakan pengamalan sila ke- ...',
		['Satu', 'Dua', 'Tiga', 'Empat', 'Lima'],
		3, 'Sila keempat: "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan" menekankan musyawarah untuk mufakat.'),
	mc('TWK', 'pancasila', 'Badan yang dibentuk Jepang pada 29 April 1945 untuk menyelidiki persiapan kemerdekaan dan membahas dasar negara adalah ...',
		['PPKI', 'BPUPKI', 'KNIP', 'PUTERA', 'Chuo Sangi In'],
		1, 'BPUPKI (Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia) diketuai dr. Radjiman Wedyodiningrat dan bersidang membahas dasar negara pada 29 Mei–1 Juni 1945.'),
	mc('TWK', 'uud', 'UUD NRI Tahun 1945 telah mengalami perubahan (amandemen) sebanyak ...',
		['Satu kali', 'Dua kali', 'Tiga kali', 'Empat kali', 'Lima kali'],
		3, 'Amandemen dilakukan empat kali oleh MPR, yaitu tahun 1999, 2000, 2001, dan 2002.'),
	mc('TWK', 'uud', 'Lembaga negara yang berwenang mengubah dan menetapkan Undang-Undang Dasar adalah ...',
		['Presiden', 'DPR', 'MPR', 'DPD', 'Mahkamah Konstitusi'],
		2, 'Pasal 3 ayat (1) UUD 1945: Majelis Permusyawaratan Rakyat berwenang mengubah dan menetapkan Undang-Undang Dasar.'),
	mc('TWK', 'uud', 'Ketentuan "Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat" terdapat dalam ...',
		['Pasal 27 ayat (2)', 'Pasal 28C ayat (1)', 'Pasal 31 ayat (1)', 'Pasal 33 ayat (3)', 'Pasal 34 ayat (1)'],
		3, 'Bunyi tersebut adalah Pasal 33 ayat (3) UUD 1945 tentang perekonomian nasional.'),
	mc('TWK', 'uud', 'Lembaga yang berwenang menguji undang-undang terhadap Undang-Undang Dasar adalah ...',
		['Mahkamah Agung', 'Mahkamah Konstitusi', 'Komisi Yudisial', 'DPR', 'MPR'],
		1, 'Pasal 24C ayat (1): Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir untuk menguji undang-undang terhadap UUD. MA menguji peraturan di bawah undang-undang.'),
	mc('TWK', 'uud', 'Menurut Pasal 7 UUD 1945, Presiden dan Wakil Presiden memegang jabatan selama ...',
		['4 tahun dan dapat dipilih kembali tanpa batas', '5 tahun dan dapat dipilih kembali tanpa batas', '5 tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan', '5 tahun dan tidak dapat dipilih kembali', '6 tahun untuk satu kali masa jabatan'],
		2, 'Pasal 7 hasil amandemen pertama membatasi masa jabatan menjadi lima tahun dan hanya dapat dipilih kembali untuk satu kali masa jabatan.'),
	mc('TWK', 'uud', 'Ketentuan tentang Hak Asasi Manusia dalam UUD 1945 diatur secara khusus pada ...',
		['Bab X Pasal 26–28', 'Bab XA Pasal 28A–28J', 'Bab XI Pasal 29', 'Bab XIII Pasal 31–32', 'Bab XIV Pasal 33–34'],
		1, 'Bab XA tentang Hak Asasi Manusia (Pasal 28A–28J) ditambahkan pada amandemen kedua tahun 2000.'),
	mc('TWK', 'nasionalisme', 'Semboyan "Bhinneka Tunggal Ika" diambil dari kitab ...',
		['Negarakertagama karya Mpu Prapanca', 'Sutasoma karya Mpu Tantular', 'Arjunawiwaha karya Mpu Kanwa', 'Pararaton', 'Bharatayudha karya Mpu Sedah'],
		1, 'Semboyan tersebut berasal dari kitab Sutasoma karya Mpu Tantular pada masa Majapahit.'),
	mc('TWK', 'nasionalisme', 'Sumpah Pemuda diikrarkan pada Kongres Pemuda II tanggal ...',
		['20 Mei 1908', '28 Oktober 1928', '1 Juni 1945', '17 Agustus 1945', '10 November 1945'],
		1, 'Sumpah Pemuda dibacakan pada 28 Oktober 1928. Tanggal 20 Mei 1908 adalah berdirinya Budi Utomo (Hari Kebangkitan Nasional).'),
	mc('TWK', 'nasionalisme', 'Berdirinya organisasi Budi Utomo pada 20 Mei 1908 diperingati sebagai ...',
		['Hari Pendidikan Nasional', 'Hari Sumpah Pemuda', 'Hari Kebangkitan Nasional', 'Hari Pahlawan', 'Hari Bela Negara'],
		2, 'Budi Utomo dianggap sebagai tonggak awal pergerakan nasional modern sehingga tanggal berdirinya diperingati sebagai Hari Kebangkitan Nasional.'),
	mc('TWK', 'nasionalisme', 'Contoh sikap bela negara yang paling tepat di era digital adalah ...',
		['Membagikan semua berita viral agar masyarakat cepat tahu', 'Memeriksa kebenaran informasi sebelum menyebarkannya', 'Menghindari media sosial sama sekali', 'Hanya menggunakan produk digital buatan luar negeri', 'Membalas komentar provokatif dengan ujaran yang sama'],
		1, 'Menyaring dan memverifikasi informasi (anti-hoaks) menjaga persatuan dan merupakan wujud bela negara nonfisik di era digital.'),

	// ===================== TIU =====================
	mc('TIU', 'verbal', 'PADI : PETANI = IKAN : ...',
		['Laut', 'Jala', 'Nelayan', 'Perahu', 'Pasar'],
		2, 'Padi dihasilkan oleh petani; ikan dihasilkan (ditangkap) oleh nelayan. Hubungannya: hasil — penghasil.'),
	mc('TIU', 'verbal', 'Sinonim kata AFIRMASI adalah ...',
		['Penolakan', 'Penegasan', 'Penundaan', 'Perbandingan', 'Pengakuan dosa'],
		1, 'Afirmasi berarti penetapan yang positif; penegasan.'),
	mc('TIU', 'verbal', 'Antonim kata KONKRET adalah ...',
		['Nyata', 'Abstrak', 'Jelas', 'Padat', 'Rumit'],
		1, 'Konkret berarti nyata/berwujud, lawan katanya abstrak (tidak berwujud).'),
	mc('TIU', 'verbal', 'Sinonim kata EKSODUS adalah ...',
		['Kedatangan', 'Perpindahan besar-besaran', 'Pengasingan', 'Pembebasan', 'Kemunduran'],
		1, 'Eksodus adalah kepergian atau perpindahan penduduk secara besar-besaran.'),
	mc('TIU', 'verbal', 'MATAHARI : SIANG = BULAN : ...',
		['Bintang', 'Gelap', 'Malam', 'Langit', 'Purnama'],
		2, 'Matahari tampak/berkaitan dengan siang; bulan tampak/berkaitan dengan malam.'),
	mc('TIU', 'numerik', 'Bilangan selanjutnya dari deret 2, 6, 12, 20, 30, ... adalah ...',
		['36', '40', '42', '44', '48'],
		2, 'Selisihnya +4, +6, +8, +10, sehingga berikutnya +12 → 30 + 12 = 42.'),
	mc('TIU', 'numerik', 'Bilangan selanjutnya dari deret 3, 5, 9, 17, 33, ... adalah ...',
		['49', '57', '63', '65', '66'],
		3, 'Polanya ×2 − 1: 3→5→9→17→33→65.'),
	mc('TIU', 'numerik', 'Hasil dari 15% × 240 + 25% × 160 adalah ...',
		['66', '70', '72', '76', '80'],
		3, '15% × 240 = 36 dan 25% × 160 = 40, jadi 36 + 40 = 76.'),
	mc('TIU', 'numerik', 'Suatu pekerjaan dapat diselesaikan 12 orang dalam 15 hari. Jika dikerjakan 18 orang, pekerjaan selesai dalam ... hari.',
		['8', '9', '10', '12', '22,5'],
		2, 'Perbandingan berbalik nilai: 12 × 15 = 18 × x → x = 180 / 18 = 10 hari.'),
	mc('TIU', 'numerik', 'Harga sebuah tas setelah diskon 20% adalah Rp96.000. Harga tas sebelum diskon adalah ...',
		['Rp112.000', 'Rp115.200', 'Rp116.000', 'Rp120.000', 'Rp125.000'],
		3, 'Harga setelah diskon = 80% harga awal. Harga awal = 96.000 / 0,8 = Rp120.000.'),
	mc('TIU', 'numerik', 'Rata-rata lima bilangan adalah 14. Setelah ditambah satu bilangan, rata-ratanya menjadi 15. Bilangan yang ditambahkan adalah ...',
		['15', '16', '18', '20', '21'],
		3, 'Jumlah awal 5 × 14 = 70. Jumlah baru 6 × 15 = 90. Bilangan tambahan = 90 − 70 = 20.'),
	mc('TIU', 'numerik', 'Sebuah mobil menempuh jarak 180 km dalam waktu 2 jam 30 menit. Kecepatan rata-rata mobil tersebut adalah ...',
		['60 km/jam', '65 km/jam', '70 km/jam', '72 km/jam', '75 km/jam'],
		3, 'Kecepatan = jarak / waktu = 180 / 2,5 = 72 km/jam.'),
	mc('TIU', 'logika', 'Semua pegawai yang disiplin mendapat bonus. Andi tidak mendapat bonus. Kesimpulan yang tepat adalah ...',
		['Andi pegawai yang disiplin', 'Andi bukan pegawai yang disiplin', 'Andi mungkin pegawai yang disiplin', 'Semua pegawai mendapat bonus', 'Tidak dapat disimpulkan'],
		1, 'Modus tollens: jika disiplin → bonus; tidak bonus → tidak disiplin. Jadi Andi bukan pegawai yang disiplin.'),
	mc('TIU', 'logika', 'Jika hujan turun, maka jalan basah. Jalan tidak basah. Kesimpulannya ...',
		['Hujan turun', 'Hujan tidak turun', 'Jalan kering karena panas', 'Mungkin hujan turun', 'Tidak dapat disimpulkan'],
		1, 'Modus tollens: p → q, ~q, maka ~p. Hujan tidak turun.'),
	mc('TIU', 'logika', 'A lebih tinggi dari B. C lebih pendek dari B. D lebih tinggi dari A. Siapakah yang paling pendek?',
		['A', 'B', 'C', 'D', 'Tidak dapat ditentukan'],
		2, 'Urutan dari tertinggi: D > A > B > C. Jadi yang paling pendek adalah C.'),

	// ===================== TKP =====================
	tkp('pelayanan', 'Seorang warga datang ke loket Anda 5 menit sebelum jam layanan berakhir dengan berkas yang belum lengkap. Sikap Anda ...', [
		['Menolak karena jam layanan hampir habis', 1],
		['Meminta warga kembali besok tanpa penjelasan', 2],
		['Menerima berkas dan memprosesnya walau belum lengkap', 3],
		['Menjelaskan berkas yang kurang dan memberikan daftar persyaratan agar besok bisa langsung diproses', 5],
		['Meminta rekan lain yang melayani', 4]
	], 'Pelayanan prima: tetap melayani dengan ramah, memberi solusi dan informasi yang jelas tanpa melanggar prosedur.'),
	tkp('pelayanan', 'Ada pengguna layanan yang marah-marah karena antrean panjang. Yang Anda lakukan ...', [
		['Membalas dengan nada tinggi agar ia diam', 1],
		['Membiarkannya sampai ia tenang sendiri', 2],
		['Mendengarkan keluhannya dengan tenang, meminta maaf atas ketidaknyamanan, dan menjelaskan kondisi antrean', 5],
		['Memanggil petugas keamanan', 3],
		['Mendahulukan layanannya agar tidak membuat keributan', 4]
	], 'Empati dan komunikasi yang tenang adalah kunci menangani keluhan tanpa mengorbankan keadilan antrean.'),
	tkp('pelayanan', 'Instansi Anda menerima banyak keluhan tentang lamanya proses perizinan. Sebagai staf, Anda ...', [
		['Menganggap itu urusan pimpinan', 1],
		['Mengidentifikasi tahapan yang paling lama lalu mengusulkan perbaikan alur kepada atasan', 5],
		['Bekerja lembur agar berkas cepat selesai', 4],
		['Meminta masyarakat bersabar', 2],
		['Mengikuti prosedur seperti biasa', 3]
	], 'Inisiatif perbaikan berkelanjutan menunjukkan orientasi pelayanan dan inovasi.'),
	tkp('profesionalisme', 'Atasan memberikan tugas mendadak dengan tenggat besok, padahal pekerjaan Anda sendiri masih banyak. Sikap Anda ...', [
		['Menolak karena pekerjaan sendiri belum selesai', 1],
		['Menerima lalu mengerjakan seadanya', 2],
		['Menerima, menyusun prioritas, dan mengomunikasikan dampaknya terhadap pekerjaan lain kepada atasan', 5],
		['Menerima dan meminta rekan mengerjakannya', 3],
		['Menerima dan lembur hingga semua selesai', 4]
	], 'Profesional berarti bertanggung jawab, mampu mengelola prioritas, dan berkomunikasi terbuka dengan atasan.'),
	tkp('profesionalisme', 'Anda menemukan kesalahan pada laporan yang sudah Anda kirim ke atasan. Tindakan Anda ...', [
		['Diam saja karena belum ada yang menyadari', 1],
		['Menunggu atasan menemukan sendiri', 2],
		['Segera memperbaiki dan mengirim ulang disertai penjelasan kepada atasan', 5],
		['Memperbaikinya pada laporan berikutnya', 3],
		['Meminta rekan memberitahukan atasan', 2]
	], 'Integritas dan akuntabilitas: mengakui kesalahan dan segera memperbaikinya.'),
	tkp('profesionalisme', 'Seorang kenalan menawarkan hadiah agar berkasnya diproses lebih dulu. Sikap Anda ...', [
		['Menerima karena tidak merugikan siapa pun', 1],
		['Menerima tetapi tetap memproses sesuai antrean', 2],
		['Menolak secara halus dan memproses berkas sesuai prosedur', 5],
		['Menolak dan memintanya tidak datang lagi', 3],
		['Menerima lalu menyerahkannya ke kantor', 2]
	], 'Menolak gratifikasi dengan sopan dan tetap melayani secara adil sesuai aturan.'),
	tkp('sosbud', 'Anda ditempatkan di daerah dengan budaya yang sangat berbeda dari daerah asal Anda. Sikap Anda ...', [
		['Meminta pindah tugas', 1],
		['Bergaul hanya dengan sesama pendatang', 2],
		['Mempelajari dan menghormati budaya setempat serta aktif berinteraksi dengan masyarakat', 5],
		['Menjalankan tugas tanpa perlu berbaur', 3],
		['Mengikuti budaya setempat hanya saat diperlukan', 4]
	], 'Adaptasi dan menghargai keberagaman adalah ciri ASN yang mampu bekerja di seluruh wilayah NKRI.'),
	tkp('sosbud', 'Dalam rapat, seorang rekan dari suku lain menyampaikan pendapat dengan gaya bicara yang menurut Anda kurang sopan. Anda ...', [
		['Menegurnya di depan forum', 1],
		['Tidak mau lagi bekerja sama dengannya', 1],
		['Memahami bahwa gaya komunikasi tiap budaya berbeda dan fokus pada isi pendapatnya', 5],
		['Membicarakannya dengan rekan lain', 2],
		['Diam saja meski merasa tersinggung', 3]
	], 'Menghargai perbedaan gaya komunikasi dan fokus pada substansi menunjukkan kepekaan sosial budaya.'),
	tkp('tik', 'Kantor Anda mulai menerapkan aplikasi persuratan elektronik, tetapi Anda belum terbiasa. Sikap Anda ...', [
		['Tetap menggunakan surat manual', 1],
		['Meminta rekan mengoperasikannya untuk Anda', 2],
		['Mempelajari panduan aplikasi dan bertanya kepada rekan yang sudah mahir', 5],
		['Menunggu pelatihan resmi', 3],
		['Menggunakannya hanya jika diperintah', 2]
	], 'ASN perlu adaptif dan proaktif terhadap transformasi digital pemerintahan (SPBE).'),
	tkp('tik', 'Anda menerima email berisi tautan yang meminta kata sandi akun dinas Anda. Tindakan Anda ...', [
		['Mengisi kata sandi karena tampaknya dari kantor', 1],
		['Mengabaikan dan menghapus email', 3],
		['Tidak mengklik tautan dan melaporkannya ke unit TI', 5],
		['Meneruskan email ke rekan untuk dicek', 2],
		['Mengklik tautan untuk melihat isinya saja', 1]
	], 'Kesadaran keamanan informasi: email phishing harus dilaporkan agar unit TI dapat mencegah korban lain.'),
	tkp('jejaring', 'Program kerja unit Anda membutuhkan data dari instansi lain yang belum pernah bekerja sama. Anda ...', [
		['Menunggu instansi tersebut menghubungi', 1],
		['Menggunakan data lama yang ada', 2],
		['Menghubungi instansi tersebut melalui jalur resmi dan membangun komunikasi untuk kerja sama', 5],
		['Meminta atasan yang mengurus', 3],
		['Mencari data di internet', 3]
	], 'Membangun jejaring kerja melalui komunikasi resmi dan proaktif memperlancar pencapaian tujuan organisasi.'),
	tkp('jejaring', 'Dalam tim, terdapat anggota yang jarang berkontribusi. Sebagai ketua tim, Anda ...', [
		['Mengeluarkannya dari tim', 1],
		['Mengerjakan bagiannya sendiri', 2],
		['Mengajaknya berdiskusi untuk memahami kendalanya dan membagi tugas sesuai kemampuannya', 5],
		['Melaporkannya kepada atasan', 3],
		['Membiarkannya', 1]
	], 'Kepemimpinan yang baik merangkul anggota dan mengoptimalkan potensi setiap orang.'),
	tkp('antiradikal', 'Di grup percakapan kantor, seorang rekan membagikan konten yang mengajak membenci kelompok tertentu. Anda ...', [
		['Ikut menyebarkannya', 1],
		['Diam saja', 2],
		['Mengingatkan dengan baik bahwa konten tersebut memecah belah dan melaporkannya kepada admin/atasan bila berlanjut', 5],
		['Keluar dari grup', 3],
		['Mendebatnya di grup', 2]
	], 'ASN wajib menjaga persatuan dan menolak paham/konten yang memecah belah, dengan cara yang santun dan sesuai prosedur.'),
	tkp('antiradikal', 'Seorang teman mengajak Anda mengikuti kelompok kajian yang menolak Pancasila sebagai dasar negara. Sikap Anda ...', [
		['Ikut agar tidak dianggap tidak setia kawan', 1],
		['Ikut sekali untuk mengetahui isinya', 2],
		['Menolak dan mengingatkan teman bahwa Pancasila adalah konsensus dasar negara', 5],
		['Menolak tanpa memberi alasan', 3],
		['Menghindari teman tersebut', 3]
	], 'Kesetiaan pada Pancasila, UUD 1945, NKRI, dan pemerintahan yang sah adalah kewajiban ASN.'),
	tkp('pelayanan', 'Seorang lansia kesulitan mengisi formulir daring di kantor layanan. Anda ...', [
		['Memintanya mengajak anggota keluarga', 2],
		['Membantunya mengisi formulir dengan sabar sambil menjelaskan langkahnya', 5],
		['Memberikan formulir kertas tanpa penjelasan', 2],
		['Menyuruhnya menunggu sampai antrean sepi', 1],
		['Menunjukkan video tutorial', 3]
	], 'Pelayanan inklusif memperhatikan kebutuhan kelompok rentan.')
];

const SEED_MATERIALS = [
	{
		category: 'TWK', topic: 'pancasila', slug: 'sejarah-pancasila', title: 'Sejarah Perumusan Pancasila', sort: 1,
		summary: 'BPUPKI, Piagam Jakarta, hingga pengesahan oleh PPKI.',
		content: `## Lini masa penting

- **29 April 1945** — BPUPKI dibentuk, diketuai dr. Radjiman Wedyodiningrat.
- **29 Mei – 1 Juni 1945** — Sidang pertama BPUPKI membahas dasar negara. Usulan disampaikan oleh Muh. Yamin, Soepomo, dan Soekarno.
- **1 Juni 1945** — Pidato Soekarno yang memperkenalkan istilah *Pancasila* (Hari Lahir Pancasila).
- **22 Juni 1945** — Panitia Sembilan menghasilkan **Piagam Jakarta**.
- **18 Agustus 1945** — PPKI mengesahkan UUD 1945; tujuh kata pada sila pertama dihapus atas usulan yang disampaikan Moh. Hatta.

## Kedudukan Pancasila

Pancasila adalah **dasar negara**, **ideologi negara**, **pandangan hidup bangsa**, dan **sumber dari segala sumber hukum**. Rumusan resminya ada di alinea keempat Pembukaan UUD 1945.

## Tips menjawab soal

- Hafalkan tanggal dan tokoh kunci.
- Untuk soal pengamalan sila, cocokkan kata kunci: *musyawarah* → sila 4, *keadilan/gotong royong ekonomi* → sila 5, *persatuan* → sila 3.`
	},
	{
		category: 'TWK', topic: 'uud', slug: 'uud-1945', title: 'UUD NRI 1945 & Amandemen', sort: 2,
		summary: 'Pasal-pasal yang sering keluar dan lembaga negara.',
		content: `## Amandemen

UUD 1945 diamandemen **4 kali** (1999, 2000, 2001, 2002) oleh MPR.

## Pasal yang sering diujikan

- **Pasal 1 ayat (3)** — Indonesia adalah negara hukum.
- **Pasal 3 ayat (1)** — MPR mengubah dan menetapkan UUD.
- **Pasal 7** — Masa jabatan Presiden/Wapres 5 tahun, dapat dipilih kembali satu kali.
- **Pasal 24C** — Wewenang Mahkamah Konstitusi (menguji UU terhadap UUD).
- **Pasal 27–28J** — Hak dan kewajiban warga negara serta HAM (Bab XA).
- **Pasal 31** — Pendidikan.
- **Pasal 33** — Perekonomian nasional dan kekayaan alam.
- **Pasal 34** — Fakir miskin dan anak terlantar dipelihara negara.

## Lembaga negara

MPR, DPR, DPD, Presiden, MA, MK, KY, dan BPK.`
	},
	{
		category: 'TWK', topic: 'nasionalisme', slug: 'nasionalisme', title: 'Nasionalisme & Bela Negara', sort: 3,
		summary: 'Tonggak sejarah pergerakan nasional dan wujud bela negara.',
		content: `## Tonggak sejarah

- **20 Mei 1908** — Budi Utomo berdiri (Hari Kebangkitan Nasional).
- **28 Oktober 1928** — Sumpah Pemuda pada Kongres Pemuda II.
- **17 Agustus 1945** — Proklamasi kemerdekaan.

## Bhinneka Tunggal Ika

Berasal dari kitab **Sutasoma** karya **Mpu Tantular**, artinya "berbeda-beda tetapi tetap satu".

## Bela negara masa kini

Bela negara tidak hanya fisik. Contoh nonfisik: belajar sungguh-sungguh, menggunakan produk dalam negeri, menyaring informasi (anti-hoaks), dan menjaga kerukunan.`
	},
	{
		category: 'TIU', topic: 'verbal', slug: 'kemampuan-verbal', title: 'Kemampuan Verbal', sort: 1,
		summary: 'Sinonim, antonim, dan analogi kata.',
		content: `## Sinonim & antonim

Perbanyak kosakata baku dari KBBI. Kata serapan sering keluar: *afirmasi* (penegasan), *eksodus* (perpindahan besar-besaran), *konkret* >< *abstrak*.

## Analogi

Cari **hubungan** antara pasangan kata pertama, lalu cari pasangan dengan hubungan yang sama persis.

Contoh hubungan: hasil–penghasil (padi : petani), alat–fungsi, bagian–keseluruhan, waktu–gejala.

## Langkah cepat

1. Buat kalimat penghubung: "Padi *dihasilkan oleh* petani".
2. Uji setiap opsi dengan kalimat yang sama.
3. Pilih yang paling tepat dan spesifik.`
	},
	{
		category: 'TIU', topic: 'numerik', slug: 'kemampuan-numerik', title: 'Kemampuan Numerik', sort: 2,
		summary: 'Deret angka, aritmetika, perbandingan, dan soal cerita.',
		content: `## Deret angka

Cek pola berurutan: selisih tetap → selisih bertingkat → perkalian → kombinasi (×2 − 1, dsb.) → deret lompat (dua pola berselang).

## Persen & diskon

- Harga akhir = harga awal × (100% − diskon).
- Harga awal = harga akhir ÷ (100% − diskon).

## Perbandingan berbalik nilai

Pekerja × hari = tetap. Jika pekerja bertambah, hari berkurang.

## Kecepatan

Kecepatan = jarak ÷ waktu. Ubah menit ke jam: 30 menit = 0,5 jam.

## Rata-rata

Jumlah data = rata-rata × banyak data. Gunakan untuk mencari data yang ditambahkan/dikurangi.`
	},
	{
		category: 'TIU', topic: 'logika', slug: 'penalaran-logis', title: 'Penalaran Logis & Analitis', sort: 3,
		summary: 'Silogisme, modus ponens/tollens, dan soal urutan.',
		content: `## Pola penarikan kesimpulan

- **Modus ponens**: p → q, p, maka q.
- **Modus tollens**: p → q, ~q, maka ~p.
- **Silogisme**: p → q, q → r, maka p → r.

Hati-hati: p → q dan q **tidak** berarti p.

## Soal urutan (analitis)

Tuliskan setiap pernyataan dalam simbol, misalnya D > A > B > C, lalu jawab pertanyaan.`
	},
	{
		category: 'TKP', topic: 'pelayanan', slug: 'pelayanan-publik', title: 'Pelayanan Publik', sort: 1,
		summary: 'Cara memilih jawaban berskor 5 pada soal pelayanan.',
		content: `## Prinsip

Ramah, cepat, tepat, adil, dan tetap sesuai prosedur.

## Ciri jawaban skor 5

- Tetap melayani dan memberi **solusi**, bukan sekadar menolak.
- Tidak melanggar aturan atau mengistimewakan seseorang.
- Memperhatikan kelompok rentan (lansia, disabilitas).

## Ciri jawaban skor rendah

Menolak tanpa solusi, melempar ke orang lain, membalas emosi, atau melanggar antrean.`
	},
	{
		category: 'TKP', topic: 'profesionalisme', slug: 'profesionalisme', title: 'Profesionalisme & Integritas', sort: 2,
		summary: 'Tanggung jawab, prioritas kerja, dan menolak gratifikasi.',
		content: `## Kunci

- Bertanggung jawab atas pekerjaan, termasuk mengakui kesalahan.
- Mengelola prioritas dan berkomunikasi dengan atasan.
- Menolak gratifikasi dengan sopan, tetap melayani sesuai prosedur.

Jawaban skor 5 biasanya **aktif**, **solutif**, dan **komunikatif**.`
	},
	{
		category: 'TKP', topic: 'sosbud', slug: 'sosial-budaya', title: 'Sosial Budaya', sort: 3,
		summary: 'Adaptasi, toleransi, dan menghargai keberagaman.',
		content: `## Kunci

ASN dapat ditempatkan di seluruh Indonesia. Pilih jawaban yang menunjukkan **adaptasi**, **menghormati budaya setempat**, dan **fokus pada substansi** daripada perbedaan gaya.`
	},
	{
		category: 'TKP', topic: 'tik', slug: 'teknologi-informasi', title: 'Teknologi Informasi & Komunikasi', sort: 4,
		summary: 'Adaptasi digital dan keamanan informasi.',
		content: `## Kunci

- Proaktif mempelajari aplikasi baru (SPBE).
- Menjaga keamanan data: jangan bagikan kata sandi, laporkan phishing ke unit TI.`
	},
	{
		category: 'TKP', topic: 'jejaring', slug: 'jejaring-kerja', title: 'Jejaring Kerja', sort: 5,
		summary: 'Kerja sama tim dan antarinstansi.',
		content: `## Kunci

Bangun komunikasi melalui jalur resmi, rangkul anggota tim, dan cari solusi bersama alih-alih menyalahkan.`
	},
	{
		category: 'TKP', topic: 'antiradikal', slug: 'anti-radikalisme', title: 'Anti Radikalisme', sort: 6,
		summary: 'Menjaga persatuan dan setia pada Pancasila.',
		content: `## Kunci

ASN wajib setia pada Pancasila, UUD 1945, NKRI, dan pemerintahan yang sah. Pilih jawaban yang **menolak** paham memecah belah, **mengingatkan dengan santun**, dan **melapor** sesuai prosedur.`
	}
];

export async function seed() {
	const now = Date.now();
	const count = async (t: string) => ((await db.prepare(`SELECT COUNT(*) AS c FROM ${t}`).get()) as { c: number }).c;

	if ((await count('questions')) === 0) {
		const rows = [...SEED_QUESTIONS, ...SEED_QUESTIONS_V2].map((q) => [q.category, q.topic, q.body, JSON.stringify(q.options), q.explanation, now]);
		await insertMany('questions', ['category', 'topic', 'body', 'options', 'explanation', 'created_at'], rows);
		await db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('seed_version', '2')").run();
	}

	if ((await count('materials')) === 0) {
		await insertMany(
			'materials',
			['category', 'topic', 'slug', 'title', 'summary', 'content', 'sort'],
			SEED_MATERIALS.map((m) => [m.category, m.topic, m.slug, m.title, m.summary, m.content, m.sort])
		);
	}

	if ((await count('packages')) === 0) {
		await insertMany('packages', ['name', 'description', 'duration_min', 'n_twk', 'n_tiu', 'n_tkp', 'category'], [
			['Tryout SKD Lengkap', 'Simulasi sesuai format BKN: 30 TWK, 35 TIU, 45 TKP dalam 100 menit. Soal diambil acak dari bank soal.', 100, 30, 35, 45, 'tryout'],
			['Tryout SKD Mini', 'Latihan singkat 10 soal tiap kategori dalam 30 menit.', 30, 10, 10, 10, 'latihan']
		]);
	}

	const admin = await db.prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1").get();
	if (!admin) {
		const email = env.ADMIN_EMAIL ?? 'admin@tryout.test';
		const password = env.ADMIN_PASSWORD ?? 'admin12345';
		// Tanpa ADMIN_PASSWORD, sandi bawaan wajib diganti saat admin pertama kali masuk.
		const mustChange = env.ADMIN_PASSWORD ? 0 : 1;
		await db
			.prepare(
				"INSERT OR IGNORE INTO users (name, email, password_hash, role, created_at, must_change_password) VALUES (?, ?, ?, 'admin', ?, ?)"
			)
			.run('Administrator', email, hashPassword(password), now, mustChange);
		if (mustChange) console.warn(`[tryout] Akun admin awal dibuat: ${email}. Sandi bawaan wajib diganti saat pertama masuk.`);
	}

	// ---------- Versi 3: materi lebih lengkap + materi dan soal baru ----------
	const sv = Number(((await db.prepare("SELECT value FROM meta WHERE key = 'seed_version'").get()) as { value: string } | undefined)?.value ?? 1);
	if (sv < 3) await seedV3();
	if (sv < 4) await seedContent(4, MATERIALS_V4, QUESTIONS_V4);
	if (sv < 5) await seedContent(5, MATERIALS_V5, QUESTIONS_V5);
	if (sv < 6) await seedContent(6, MATERIALS_V6, QUESTIONS_V6);
	if (sv < 7) {
		// Ganti soal yang isinya kembar dengan soal lama.
		for (const { oldBody, question: q } of REPLACE_V7) {
			await db.prepare('UPDATE questions SET body = ?, options = ?, explanation = ? WHERE body = ?').run(q.body, JSON.stringify(q.options), q.explanation, oldBody);
		}
		await seedContent(7, MATERIALS_V7, QUESTIONS_V7);
	}
	if (sv < 8) {
		// Draf artikel panduan (belum terbit; admin memeriksa dulu sebelum menerbitkan).
		const now = Date.now();
		await tx(async () => {
			for (const a of ARTICLE_DRAFTS) {
				await db
					.prepare('INSERT INTO articles (slug, title, summary, content, published, created_at, updated_at) VALUES (?, ?, ?, ?, 0, ?, ?) ON CONFLICT (slug) DO NOTHING')
					.run(a.slug, a.title, a.summary, a.content, now, now);
			}
			await db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('seed_version', '8')").run();
		});
	}
}

async function seedV3() {
	const now = Date.now();
	await tx(async () => {
		// Perkaya materi lama, hanya bila isinya belum pernah diubah admin.
		for (const m of SEED_MATERIALS) {
			const r = REWRITES[m.slug];
			if (r) await db.prepare('UPDATE materials SET content = ?, summary = ? WHERE slug = ? AND content = ?').run(r.content, r.summary, m.slug, m.content);
		}
		// Materi baru (dilewati bila slug sudah ada).
		for (const m of NEW_MATERIALS) {
			await db
				.prepare('INSERT INTO materials (category, topic, slug, title, summary, content, sort) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (slug) DO NOTHING')
				.run(m.category, m.topic, m.slug, m.title, m.summary, m.content, m.sort);
		}
		// Soal kuis untuk topik baru (dilewati bila soal yang sama sudah ada).
		const existing = new Set(((await db.prepare('SELECT body FROM questions').all()) as { body: string }[]).map((r) => r.body));
		const fresh = QUESTIONS_V3.filter((q) => !existing.has(q.body));
		if (fresh.length) {
			await insertMany('questions', ['category', 'topic', 'body', 'options', 'explanation', 'created_at'], fresh.map((q) => [q.category, q.topic, q.body, JSON.stringify(q.options), q.explanation, now]));
		}
		await db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('seed_version', '3')").run();
	});
}

/** Materi baru beserta soal kuisnya (versi 4 dan seterusnya). Materi dan soal yang sudah ada dilewati. */
async function seedContent(version: number, materials: MaterialSeed[], questions: SeedQuestion[]) {
	const now = Date.now();
	await tx(async () => {
		for (const m of materials) {
			await db
				.prepare('INSERT INTO materials (category, topic, slug, title, summary, content, sort) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (slug) DO NOTHING')
				.run(m.category, m.topic, m.slug, m.title, m.summary, m.content, m.sort);
		}
		const existing = new Set(((await db.prepare('SELECT body FROM questions').all()) as { body: string }[]).map((r) => r.body));
		const fresh = questions.filter((q) => !existing.has(q.body));
		if (fresh.length) {
			await insertMany('questions', ['category', 'topic', 'body', 'options', 'explanation', 'created_at'], fresh.map((q) => [q.category, q.topic, q.body, JSON.stringify(q.options), q.explanation, now]));
		}
		await db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('seed_version', ?)").run(String(version));
	});
}
