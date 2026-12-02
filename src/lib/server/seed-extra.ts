/**
 * Soal contoh tambahan (batch 2) agar paket SKD lengkap terpenuhi:
 * total bank soal menjadi 30 TWK, 35 TIU, 45 TKP.
 */
type Seed = {
	category: 'TWK' | 'TIU' | 'TKP';
	topic: string;
	body: string;
	options: { text: string; score: number }[];
	explanation: string;
};

function mc(category: 'TWK' | 'TIU', topic: string, body: string, opts: string[], correct: number, explanation: string): Seed {
	return { category, topic, body, options: opts.map((text, i) => ({ text, score: i === correct ? 5 : 0 })), explanation };
}

let tkpCounter = 0;
/** Opsi TKP ditulis berurutan skor 1→5, lalu diputar agar posisi jawaban terbaik bervariasi. */
function tkp(topic: string, body: string, opts: [string, number][], explanation: string): Seed {
	const shift = (tkpCounter++ * 2) % 5;
	const rotated = [...opts.slice(shift), ...opts.slice(0, shift)];
	return { category: 'TKP', topic, body, options: rotated.map(([text, score]) => ({ text, score })), explanation };
}

export const SEED_QUESTIONS_V2: Seed[] = [
	// ===================== TWK (15) =====================
	mc('TWK', 'uud', 'Ketentuan "Negara Indonesia adalah negara hukum" tercantum dalam UUD 1945 ...',
		['Pasal 1 ayat (1)', 'Pasal 1 ayat (2)', 'Pasal 1 ayat (3)', 'Pasal 2 ayat (1)', 'Pasal 3 ayat (1)'],
		2, 'Pasal 1 ayat (3) hasil amandemen ketiga menegaskan Indonesia sebagai negara hukum. Pasal 1 ayat (1) mengatur bentuk negara kesatuan berbentuk republik.'),
	mc('TWK', 'uud', '"Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar" merupakan bunyi ...',
		['Pasal 1 ayat (2)', 'Pasal 1 ayat (3)', 'Pasal 2 ayat (1)', 'Pasal 6A ayat (1)', 'Pasal 22E ayat (1)'],
		0, 'Pasal 1 ayat (2) UUD 1945 hasil amandemen. Sebelum amandemen, kedaulatan dilakukan sepenuhnya oleh MPR.'),
	mc('TWK', 'uud', 'Lembaga negara yang bertugas memeriksa pengelolaan dan tanggung jawab tentang keuangan negara adalah ...',
		['Kementerian Keuangan', 'Bank Indonesia', 'Komisi Pemberantasan Korupsi', 'Badan Pemeriksa Keuangan', 'Otoritas Jasa Keuangan'],
		3, 'Pasal 23E ayat (1): untuk memeriksa pengelolaan dan tanggung jawab keuangan negara diadakan satu Badan Pemeriksa Keuangan yang bebas dan mandiri.'),
	mc('TWK', 'uud', 'Lembaga yang berwenang mengusulkan pengangkatan hakim agung adalah ...',
		['Mahkamah Konstitusi', 'Komisi Yudisial', 'Dewan Perwakilan Rakyat', 'Presiden', 'Mahkamah Agung'],
		1, 'Pasal 24B ayat (1): Komisi Yudisial bersifat mandiri dan berwenang mengusulkan pengangkatan hakim agung. Calon hakim agung kemudian disetujui DPR dan ditetapkan Presiden.'),
	mc('TWK', 'uud', 'Menurut Pasal 31 ayat (4) UUD 1945, negara memprioritaskan anggaran pendidikan sekurang-kurangnya ... dari APBN dan APBD.',
		['10%', '15%', '20%', '25%', '30%'],
		2, 'Pasal 31 ayat (4) menetapkan anggaran pendidikan sekurang-kurangnya 20% dari APBN serta APBD.'),
	mc('TWK', 'uud', 'Ketentuan mengenai lambang negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika diatur dalam ...',
		['Pasal 35', 'Pasal 36', 'Pasal 36A', 'Pasal 36B', 'Pasal 36C'],
		2, 'Pasal 35 mengatur bendera, Pasal 36 bahasa negara, Pasal 36A lambang negara, Pasal 36B lagu kebangsaan, dan Pasal 36C menyerahkan pengaturan lebih lanjut kepada undang-undang.'),
	mc('TWK', 'pancasila', 'Undang-undang yang menegaskan Pancasila sebagai sumber segala sumber hukum negara adalah ...',
		['UU No. 39 Tahun 1999', 'UU No. 24 Tahun 2009', 'UU No. 23 Tahun 2014', 'UU No. 20 Tahun 2023', 'UU No. 12 Tahun 2011'],
		4, 'Pasal 2 UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan menyatakan Pancasila merupakan sumber segala sumber hukum negara.'),
	mc('TWK', 'pancasila', 'Lambang sila ketiga Pancasila pada perisai Garuda adalah ...',
		['Bintang', 'Rantai', 'Pohon beringin', 'Kepala banteng', 'Padi dan kapas'],
		2, 'Bintang (sila 1), rantai (sila 2), pohon beringin (sila 3), kepala banteng (sila 4), padi dan kapas (sila 5).'),
	mc('TWK', 'pancasila', 'Panitia Sembilan yang merumuskan Piagam Jakarta diketuai oleh ...',
		['Ir. Soekarno', 'Drs. Mohammad Hatta', 'Mr. Achmad Soebardjo', 'K.H. Wahid Hasjim', 'Mr. A.A. Maramis'],
		0, 'Panitia Sembilan diketuai Ir. Soekarno dan menghasilkan Piagam Jakarta pada 22 Juni 1945.'),
	mc('TWK', 'pancasila', 'Menggalang dana untuk korban bencana tanpa membedakan suku dan agama merupakan pengamalan sila ke- ...',
		['Pertama', 'Kedua', 'Ketiga', 'Keempat', 'Kelima'],
		1, 'Salah satu butir sila kedua (Kemanusiaan yang adil dan beradab) adalah gemar melakukan kegiatan kemanusiaan dan mengakui persamaan derajat setiap manusia.'),
	mc('TWK', 'nasionalisme', 'Teks Proklamasi Kemerdekaan Indonesia dibacakan di ...',
		['Lapangan Ikada, Jakarta', 'Rumah Laksamana Maeda, Jakarta', 'Jalan Pegangsaan Timur No. 56, Jakarta', 'Rengasdengklok, Karawang', 'Gedung Joang 45, Jakarta'],
		2, 'Proklamasi dibacakan di kediaman Soekarno, Jalan Pegangsaan Timur No. 56. Teksnya dirumuskan di rumah Laksamana Maeda.'),
	mc('TWK', 'nasionalisme', 'Peristiwa Rengasdengklok, ketika golongan muda membawa Soekarno dan Hatta ke luar Jakarta, terjadi pada tanggal ...',
		['14 Agustus 1945', '15 Agustus 1945', '16 Agustus 1945', '17 Agustus 1945', '18 Agustus 1945'],
		2, 'Pada 16 Agustus 1945 golongan muda membawa Soekarno-Hatta ke Rengasdengklok agar segera memproklamasikan kemerdekaan tanpa pengaruh Jepang.'),
	mc('TWK', 'nasionalisme', 'Hari Pahlawan yang diperingati setiap 10 November berawal dari pertempuran besar di kota ...',
		['Bandung', 'Semarang', 'Ambarawa', 'Surabaya', 'Medan'],
		3, 'Pertempuran 10 November 1945 di Surabaya melawan pasukan Sekutu menjadi dasar peringatan Hari Pahlawan.'),
	mc('TWK', 'nasionalisme', 'Deklarasi Djuanda tahun 1957 memiliki arti penting karena ...',
		['Menetapkan Pancasila sebagai dasar negara', 'Menyatakan laut di antara pulau-pulau Indonesia sebagai bagian wilayah NKRI', 'Membentuk Republik Indonesia Serikat', 'Mengembalikan Irian Barat ke Indonesia', 'Menetapkan bahasa Indonesia sebagai bahasa negara'],
		1, 'Deklarasi Djuanda (13 Desember 1957) menegaskan konsep negara kepulauan: laut di sekitar, di antara, dan di dalam kepulauan Indonesia menjadi satu kesatuan wilayah NKRI.'),
	mc('TWK', 'nasionalisme', '"Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara" tercantum dalam UUD 1945 ...',
		['Pasal 27 ayat (1)', 'Pasal 27 ayat (2)', 'Pasal 27 ayat (3)', 'Pasal 28 ayat (1)', 'Pasal 31 ayat (1)'],
		2, 'Pasal 27 ayat (3) menjadi dasar konstitusional bela negara. Pasal 30 ayat (1) mengatur hak dan kewajiban dalam usaha pertahanan dan keamanan negara.'),

	// ===================== TIU (20) =====================
	mc('TIU', 'verbal', 'Sinonim kata KONTEMPORER adalah ...',
		['Kuno', 'Sementara', 'Masa kini', 'Bersamaan', 'Tradisional'],
		2, 'Kontemporer berarti pada waktu yang sama atau masa kini.'),
	mc('TIU', 'verbal', 'Sinonim kata NISBI adalah ...',
		['Mutlak', 'Relatif', 'Abadi', 'Nyata', 'Pasti'],
		1, 'Nisbi berarti hanya terlihat atau berlaku jika dibandingkan dengan yang lain; relatif. Lawannya mutlak.'),
	mc('TIU', 'verbal', 'Antonim kata PROGRESIF adalah ...',
		['Maju', 'Agresif', 'Aktif', 'Regresif', 'Dinamis'],
		3, 'Progresif berarti ke arah kemajuan; lawannya regresif (bersifat mundur).'),
	mc('TIU', 'verbal', 'Antonim kata APATIS adalah ...',
		['Acuh', 'Pasif', 'Lesu', 'Malas', 'Peduli'],
		4, 'Apatis berarti acuh tak acuh atau tidak peduli, sehingga lawannya adalah peduli.'),
	mc('TIU', 'verbal', 'GURU : SEKOLAH = DOKTER : ...',
		['Obat', 'Rumah sakit', 'Pasien', 'Stetoskop', 'Perawat'],
		1, 'Hubungan profesi dan tempat bekerjanya: guru bekerja di sekolah, dokter bekerja di rumah sakit.'),
	mc('TIU', 'verbal', 'AIR : HAUS = MAKANAN : ...',
		['Kenyang', 'Piring', 'Lapar', 'Nasi', 'Lezat'],
		2, 'Air menghilangkan haus; makanan menghilangkan lapar.'),
	mc('TIU', 'numerik', 'Bilangan selanjutnya dari deret 1, 4, 9, 16, 25, ... adalah ...',
		['30', '32', '35', '36', '49'],
		3, 'Deret bilangan kuadrat: 1², 2², 3², 4², 5², sehingga berikutnya 6² = 36.'),
	mc('TIU', 'numerik', 'Bilangan selanjutnya dari deret 2, 3, 5, 8, 12, 17, ... adalah ...',
		['21', '22', '23', '24', '25'],
		2, 'Selisihnya +1, +2, +3, +4, +5, sehingga berikutnya +6 → 17 + 6 = 23.'),
	mc('TIU', 'numerik', 'Bilangan selanjutnya dari deret 5, 10, 8, 16, 14, ... adalah ...',
		['12', '18', '24', '28', '30'],
		3, 'Polanya bergantian ×2 lalu −2: 5×2=10, 10−2=8, 8×2=16, 16−2=14, 14×2=28.'),
	mc('TIU', 'numerik', 'Hasil dari 0,25 × 0,4 + 1/2 adalah ...',
		['0,35', '0,5', '0,6', '0,65', '0,75'],
		2, '0,25 × 0,4 = 0,1 dan 1/2 = 0,5, sehingga hasilnya 0,6.'),
	mc('TIU', 'numerik', 'Hasil dari √144 + 3² adalah ...',
		['18', '21', '24', '27', '153'],
		1, '√144 = 12 dan 3² = 9, sehingga 12 + 9 = 21.'),
	mc('TIU', 'numerik', 'Perbandingan uang Ani dan Budi adalah 3 : 5. Jika jumlah uang mereka Rp480.000, uang Budi adalah ...',
		['Rp180.000', 'Rp240.000', 'Rp288.000', 'Rp300.000', 'Rp320.000'],
		3, 'Uang Budi = 5/(3+5) × 480.000 = 5/8 × 480.000 = Rp300.000.'),
	mc('TIU', 'numerik', 'Tabungan Rp2.000.000 mendapat bunga tunggal 6% per tahun. Besar bunga setelah 8 bulan adalah ...',
		['Rp60.000', 'Rp80.000', 'Rp96.000', 'Rp100.000', 'Rp120.000'],
		1, 'Bunga = 2.000.000 × 6% × 8/12 = 120.000 × 2/3 = Rp80.000.'),
	mc('TIU', 'numerik', 'Keran A dapat mengisi penuh sebuah kolam dalam 6 jam, sedangkan keran B dalam 3 jam. Jika kedua keran dibuka bersamaan, kolam penuh dalam ...',
		['1,5 jam', '2 jam', '2,5 jam', '4,5 jam', '9 jam'],
		1, 'Dalam 1 jam terisi 1/6 + 1/3 = 1/6 + 2/6 = 1/2 kolam, sehingga kolam penuh dalam 2 jam.'),
	mc('TIU', 'numerik', 'Jika x = 3 dan y = −2, nilai dari 2x² − 3y adalah ...',
		['12', '18', '24', '30', '42'],
		2, '2(3²) − 3(−2) = 18 + 6 = 24.'),
	mc('TIU', 'logika', 'Semua mahasiswa memiliki kartu mahasiswa. Budi memiliki kartu mahasiswa. Kesimpulan yang tepat adalah ...',
		['Budi pasti mahasiswa', 'Budi bukan mahasiswa', 'Sebagian mahasiswa bernama Budi', 'Semua pemilik kartu mahasiswa adalah Budi', 'Tidak dapat ditarik kesimpulan'],
		4, 'Pola p → q dan q tidak menghasilkan p (kesalahan menegaskan konsekuen). Memiliki kartu mahasiswa tidak menjamin Budi seorang mahasiswa.'),
	mc('TIU', 'logika', 'Jika seseorang rajin belajar, ia lulus ujian. Jika lulus ujian, ia diterima bekerja. Kesimpulannya ...',
		['Jika seseorang diterima bekerja, ia rajin belajar', 'Jika seseorang rajin belajar, ia diterima bekerja', 'Jika seseorang tidak rajin belajar, ia tidak diterima bekerja', 'Semua yang lulus ujian rajin belajar', 'Tidak dapat disimpulkan'],
		1, 'Silogisme: p → q dan q → r, maka p → r. Jadi jika rajin belajar, ia diterima bekerja.'),
	mc('TIU', 'logika', 'Ingkaran (negasi) dari pernyataan "Semua peserta hadir tepat waktu" adalah ...',
		['Semua peserta tidak hadir tepat waktu', 'Tidak ada peserta yang hadir tepat waktu', 'Ada peserta yang tidak hadir tepat waktu', 'Beberapa peserta hadir tepat waktu', 'Semua peserta terlambat'],
		2, 'Negasi dari "semua p" adalah "ada/beberapa yang tidak p".'),
	mc('TIU', 'logika', 'Lima orang P, Q, R, S, dan T duduk berjajar. P duduk di ujung kiri dan T di ujung kanan. Q duduk tepat di sebelah P, dan R tidak duduk di sebelah T. Siapa yang duduk di tengah?',
		['P', 'Q', 'R', 'S', 'T'],
		2, 'Posisi 1 = P, 5 = T, 2 = Q. Sisa posisi 3 dan 4 untuk R dan S. Karena R tidak di sebelah T (posisi 4), R di posisi 3 (tengah) dan S di posisi 4.'),
	mc('TIU', 'logika', 'Ingkaran dari pernyataan "Jika hujan, maka saya membawa payung" adalah ...',
		['Jika tidak hujan, maka saya tidak membawa payung', 'Hujan dan saya tidak membawa payung', 'Tidak hujan dan saya membawa payung', 'Jika saya membawa payung, maka hujan', 'Hujan atau saya membawa payung'],
		1, 'Negasi dari p → q adalah p ∧ ~q: hujan dan saya tidak membawa payung.'),

	// ===================== TKP (30) =====================
	tkp('pelayanan', 'Sistem antrean daring di kantor Anda tiba-tiba error sehingga warga menumpuk di ruang tunggu. Sikap Anda ...', [
		['Menutup layanan sampai sistem kembali normal', 1],
		['Meminta warga menunggu tanpa kepastian waktu', 2],
		['Menghubungi unit TI lalu menunggu perbaikan', 3],
		['Mencatat antrean secara manual', 4],
		['Beralih ke antrean manual, menginformasikan kondisi kepada warga, dan melaporkan gangguan ke unit TI', 5]
	], 'Layanan harus tetap berjalan dengan solusi sementara, disertai komunikasi yang jelas dan penanganan akar masalah.'),
	tkp('pelayanan', 'Seorang warga meminta didahulukan karena mengaku kenal dengan pimpinan Anda. Sikap Anda ...', [
		['Mendahulukannya agar pimpinan tidak marah', 1],
		['Menyuruhnya mengantre tanpa penjelasan', 2],
		['Menanyakan kepada pimpinan apakah boleh didahulukan', 3],
		['Memberi informasi perkiraan waktu tunggu sambil memintanya mengantre', 4],
		['Menjelaskan dengan sopan bahwa semua warga dilayani sesuai nomor antrean', 5]
	], 'Pelayanan publik harus adil dan tidak diskriminatif, disampaikan dengan cara yang santun.'),
	tkp('pelayanan', 'Unit Anda mendapat kritik tajam di media sosial terkait lambatnya pelayanan. Tindakan Anda ...', [
		['Membalas bahwa kritik tersebut tidak benar', 1],
		['Mengabaikannya karena hanya opini warganet', 2],
		['Meneruskannya kepada atasan', 3],
		['Menyampaikan permintaan maaf secara umum', 4],
		['Menanggapi dengan sopan melalui kanal resmi, menelusuri penyebabnya, dan menindaklanjuti perbaikan', 5]
	], 'Kritik adalah masukan. Respons terbaik bersifat terbuka, sopan, dan diikuti perbaikan nyata.'),
	tkp('pelayanan', 'Seorang penyandang disabilitas pengguna kursi roda datang, sementara loket layanan berada di lantai dua tanpa lift. Anda ...', [
		['Menyampaikan bahwa kantor belum memiliki fasilitas untuknya', 1],
		['Memintanya datang bersama keluarga yang bisa membantu', 2],
		['Meminta petugas keamanan membantunya naik tangga', 3],
		['Melayaninya di lantai dasar', 4],
		['Melayaninya di lantai dasar dan mengusulkan penyediaan fasilitas yang ramah disabilitas', 5]
	], 'Pelayanan inklusif: memberi solusi langsung sekaligus mendorong perbaikan fasilitas.'),
	tkp('pelayanan', 'Seorang warga menanyakan urusan yang bukan wewenang unit Anda. Sikap Anda ...', [
		['Mengatakan itu bukan urusan unit Anda', 1],
		['Menyuruhnya mencari informasi sendiri di internet', 2],
		['Menjawab sebisanya walaupun tidak yakin', 3],
		['Memintanya menunggu sementara Anda bertanya kepada rekan', 4],
		['Mengarahkannya ke unit yang berwenang disertai informasi lokasi dan kontak yang jelas', 5]
	], 'Meski bukan wewenang sendiri, ASN tetap membantu warga mendapatkan layanan yang tepat.'),
	tkp('profesionalisme', 'Anda ditempatkan di bidang yang tidak sesuai dengan latar belakang pendidikan Anda. Sikap Anda ...', [
		['Mengajukan pindah tugas secepatnya', 1],
		['Bekerja seadanya karena bukan keahlian Anda', 2],
		['Menerima tetapi banyak bergantung pada rekan', 3],
		['Menerima dan menunggu pelatihan dari kantor', 4],
		['Menerima dengan terbuka dan aktif mempelajari bidang baru tersebut', 5]
	], 'Profesionalisme ditunjukkan dengan kesiapan ditempatkan di mana saja dan kemauan terus belajar.'),
	tkp('profesionalisme', 'Rekan kerja meminta Anda mengisi daftar hadir atas namanya karena ia akan datang terlambat. Sikap Anda ...', [
		['Mengisikannya karena ia teman dekat', 1],
		['Mengisikannya hanya kali ini', 2],
		['Menolak tanpa memberi alasan', 3],
		['Langsung melaporkannya kepada atasan', 4],
		['Menolak dengan sopan dan mengingatkan bahwa hal itu melanggar disiplin', 5]
	], 'Integritas: tidak memanipulasi kehadiran, sambil tetap menjaga hubungan baik dengan rekan.'),
	tkp('profesionalisme', 'Target tim tidak tercapai karena ada kesalahan dalam bagian pekerjaan Anda. Sikap Anda ...', [
		['Menyalahkan keadaan dan beban kerja yang tinggi', 1],
		['Diam dan berharap tidak ada yang tahu', 2],
		['Meminta maaf kepada tim', 3],
		['Bekerja lebih keras di periode berikutnya', 4],
		['Mengakui kesalahan, mengevaluasi penyebabnya, dan menyusun rencana perbaikan', 5]
	], 'Akuntabilitas berarti berani mengakui kesalahan dan memastikan tidak terulang.'),
	tkp('profesionalisme', 'Anda ditawari pekerjaan sampingan yang jam kerjanya bertabrakan dengan jam dinas. Sikap Anda ...', [
		['Menerima dan mengerjakannya saat jam kantor', 1],
		['Menerima dan sesekali meminta izin dari kantor', 2],
		['Mempertimbangkannya karena menambah penghasilan', 3],
		['Menerima hanya jika dapat dikerjakan di luar jam dinas sesuai aturan', 4],
		['Menolak karena bertabrakan dengan jam dinas dan mengutamakan tugas sebagai ASN', 5]
	], 'Tugas kedinasan adalah prioritas. Kegiatan lain tidak boleh mengganggu jam kerja dan harus sesuai aturan.'),
	tkp('profesionalisme', 'Atasan meminta Anda mengubah angka dalam laporan agar kinerja unit terlihat lebih baik. Sikap Anda ...', [
		['Menuruti karena itu perintah atasan', 1],
		['Mengubah sebagian angka saja', 2],
		['Menolak lalu menghindari atasan', 3],
		['Menolak dan melapor ke pengawas internal jika atasan tetap memaksa', 4],
		['Menolak dengan sopan, menjelaskan risikonya, dan menawarkan penyajian data apa adanya beserta penjelasan', 5]
	], 'Integritas data adalah kewajiban. Penolakan disampaikan secara santun dengan menawarkan alternatif yang benar.'),
	tkp('sosbud', 'Masyarakat di tempat Anda bertugas mengadakan upacara adat yang menutup jalan menuju kantor. Sikap Anda ...', [
		['Memprotes kepada panitia upacara', 1],
		['Melaporkannya kepada aparat', 2],
		['Mengeluhkannya kepada rekan kerja', 3],
		['Menunggu sampai upacara selesai', 4],
		['Menghormati upacara tersebut dan mencari jalan lain atau berangkat lebih awal', 5]
	], 'Menghormati tradisi setempat sambil tetap menjalankan tugas dengan menyesuaikan diri.'),
	tkp('sosbud', 'Rekan baru dari daerah lain kesulitan memahami bahasa daerah yang sering dipakai di kantor. Sikap Anda ...', [
		['Menertawakan kesalahannya', 1],
		['Membiarkannya belajar sendiri', 2],
		['Menerjemahkan jika ia bertanya', 3],
		['Menyarankannya belajar bahasa daerah', 4],
		['Menggunakan bahasa Indonesia saat berbicara dengannya dan membantunya beradaptasi', 5]
	], 'Bahasa Indonesia sebagai bahasa pemersatu dan sikap inklusif membantu rekan beradaptasi.'),
	tkp('sosbud', 'Rekan kerja Anda merayakan hari besar agama yang berbeda dengan agama Anda. Sikap Anda ...', [
		['Mengkritik perayaan tersebut', 1],
		['Tidak peduli', 2],
		['Hadir karena terpaksa', 3],
		['Memberikan ucapan selamat', 4],
		['Menghormati, memberikan ucapan, dan membantu menjaga kelancaran kegiatan sesuai kapasitas', 5]
	], 'Toleransi beragama diwujudkan dengan saling menghormati dan menjaga kerukunan.'),
	tkp('sosbud', 'Warga desa tempat Anda bertugas menolak program pemerintah karena dianggap bertentangan dengan kebiasaan setempat. Anda ...', [
		['Memaksakan program karena sudah ditetapkan', 1],
		['Membatalkan program di desa tersebut', 2],
		['Melaporkan penolakan kepada atasan', 3],
		['Melakukan sosialisasi ulang', 4],
		['Berdialog dengan melibatkan tokoh masyarakat dan menyesuaikan pendekatan program dengan budaya setempat', 5]
	], 'Pendekatan partisipatif dan peka budaya membuat program lebih mudah diterima.'),
	tkp('sosbud', 'Dalam diskusi kelompok, seorang rekan melontarkan candaan yang merendahkan suku tertentu. Sikap Anda ...', [
		['Ikut tertawa agar suasana tetap cair', 1],
		['Diam saja', 2],
		['Meninggalkan diskusi', 3],
		['Menegurnya dengan keras di depan semua orang', 4],
		['Mengingatkannya dengan santun bahwa candaan itu tidak pantas, lalu mengarahkan diskusi kembali', 5]
	], 'Menolak sikap diskriminatif dengan cara yang santun dan tetap menjaga suasana kerja.'),
	tkp('tik', 'Data penting kantor hanya tersimpan di laptop pribadi Anda. Tindakan Anda ...', [
		['Membiarkannya karena laptop selalu dibawa', 1],
		['Mengunggahnya ke layanan cloud pribadi', 2],
		['Menyalinnya ke flashdisk', 3],
		['Membuat salinan di komputer kantor', 4],
		['Memindahkannya ke penyimpanan resmi kantor yang memiliki cadangan dan hak akses sesuai aturan', 5]
	], 'Data kedinasan harus disimpan di sistem resmi yang aman dan memiliki cadangan.'),
	tkp('tik', 'Rekan meminjam akun aplikasi kantor Anda karena akunnya sendiri terkunci. Sikap Anda ...', [
		['Meminjamkan beserta kata sandinya', 1],
		['Meminjamkan sambil Anda awasi', 2],
		['Meminjamkan lalu mengganti kata sandi setelahnya', 3],
		['Menolak meminjamkan', 4],
		['Menolak meminjamkan dan membantunya menghubungi admin agar akunnya segera dibuka', 5]
	], 'Akun bersifat pribadi demi akuntabilitas; bantu rekan melalui jalur yang benar.'),
	tkp('tik', 'Ada aplikasi baru yang dapat mempercepat pekerjaan, tetapi belum disetujui instansi. Sikap Anda ...', [
		['Langsung memasang dan memakainya dengan data kantor', 1],
		['Memakainya di perangkat pribadi untuk mengolah data kantor', 2],
		['Mengabaikannya karena belum resmi', 3],
		['Mencobanya dengan data contoh, bukan data kantor', 4],
		['Mengusulkannya kepada atasan dan unit TI untuk dikaji keamanan serta manfaatnya', 5]
	], 'Inovasi digital perlu didorong melalui prosedur resmi agar keamanan data terjaga.'),
	tkp('tik', 'Anda diminta membuat bahan presentasi, tetapi belum menguasai aplikasi presentasi. Sikap Anda ...', [
		['Menolak tugas tersebut', 1],
		['Meminta rekan membuatkannya', 2],
		['Membuatnya seadanya di dokumen biasa', 3],
		['Meminta tambahan waktu untuk belajar', 4],
		['Belajar dari tutorial dan rekan, lalu menyelesaikannya tepat waktu', 5]
	], 'Adaptif dan mau belajar teknologi baru demi menyelesaikan tugas.'),
	tkp('tik', 'Di grup percakapan kantor beredar pesan berantai tentang kebijakan baru yang tidak jelas sumbernya. Anda ...', [
		['Meneruskannya ke grup lain', 1],
		['Memercayainya dan ikut membahas', 2],
		['Mengabaikannya', 3],
		['Menanyakan kebenarannya di grup', 4],
		['Mengecek ke sumber resmi lalu menyampaikan klarifikasi kepada grup', 5]
	], 'Literasi digital: verifikasi informasi ke sumber resmi dan bantu meluruskan informasi keliru.'),
	tkp('jejaring', 'Anda ditunjuk menjadi koordinator acara lintas instansi, padahal belum mengenal panitia dari instansi lain. Anda ...', [
		['Mengerjakan semuanya sendiri', 1],
		['Menyerahkan koordinasi kepada instansi lain', 2],
		['Berkomunikasi hanya melalui surat resmi', 3],
		['Meminta atasan memperkenalkan Anda', 4],
		['Mengadakan rapat koordinasi awal untuk membangun komunikasi dan membagi peran', 5]
	], 'Membangun jejaring dimulai dari komunikasi langsung dan pembagian peran yang jelas.'),
	tkp('jejaring', 'Usulan Anda ditolak dalam rapat tim. Sikap Anda ...', [
		['Kecewa dan tidak mau berkontribusi lagi', 1],
		['Terus mempertahankan usulan sampai rapat berlarut', 2],
		['Diam dan mengikuti saja', 3],
		['Menerima dan mencatat usulan untuk evaluasi berikutnya', 4],
		['Menerima keputusan bersama dan tetap mendukung pelaksanaannya dengan sungguh-sungguh', 5]
	], 'Kerja sama tim menuntut sikap legawa dan komitmen pada keputusan bersama.'),
	tkp('jejaring', 'Rekan dari unit lain meminta bantuan data ketika Anda sedang menyelesaikan pekerjaan mendesak. Sikap Anda ...', [
		['Menolaknya', 1],
		['Menyuruhnya meminta kepada orang lain', 2],
		['Membantunya nanti tanpa memberi kabar', 3],
		['Meninggalkan pekerjaan mendesak untuk membantunya', 4],
		['Menyampaikan kapan Anda dapat membantu, lalu memberikan data sesuai jadwal dan prosedur', 5]
	], 'Tetap membantu rekan tanpa mengorbankan prioritas, dengan komunikasi yang jelas.'),
	tkp('jejaring', 'Terjadi konflik antara dua anggota tim yang Anda pimpin. Tindakan Anda ...', [
		['Membiarkan mereka menyelesaikannya sendiri', 1],
		['Memihak salah satu yang Anda anggap benar', 2],
		['Melaporkannya kepada atasan', 3],
		['Memisahkan tugas keduanya', 4],
		['Mempertemukan keduanya, mendengarkan masing-masing pihak, dan mencari solusi bersama', 5]
	], 'Pemimpin yang baik menengahi konflik secara adil dan mencari solusi yang diterima semua pihak.'),
	tkp('jejaring', 'Anda mendapat kesempatan mengikuti forum nasional bersama peserta dari berbagai instansi. Anda ...', [
		['Hadir hanya untuk mengisi daftar hadir', 1],
		['Mendengarkan materi saja', 2],
		['Bergaul dengan rekan sekantor saja', 3],
		['Mencatat materi untuk dibagikan di kantor', 4],
		['Aktif berdiskusi, berbagi pengalaman, dan menjalin kontak untuk kerja sama', 5]
	], 'Forum lintas instansi adalah kesempatan memperluas jejaring kerja.'),
	tkp('antiradikal', 'Anda menemukan akun media sosial yang menyebarkan ajakan kekerasan atas nama agama. Tindakan Anda ...', [
		['Membagikannya agar orang lain waspada', 1],
		['Berdebat di kolom komentar', 2],
		['Mengabaikannya', 3],
		['Memblokir akun tersebut', 4],
		['Melaporkannya melalui fitur pelaporan platform atau kanal aduan resmi pemerintah tanpa ikut menyebarkannya', 5]
	], 'Konten radikal dilaporkan melalui kanal resmi, bukan disebarkan ulang.'),
	tkp('antiradikal', 'Seorang tokoh di lingkungan Anda mengajak warga untuk tidak mengakui pemerintahan yang sah. Sikap Anda ...', [
		['Ikut mendukung ajakannya', 1],
		['Diam saja', 2],
		['Menjauhi tokoh tersebut', 3],
		['Menolak ikut serta', 4],
		['Menolak ikut, memberi pemahaman kepada warga, dan melapor kepada pihak berwenang bila mengarah pada pelanggaran hukum', 5]
	], 'ASN setia pada pemerintahan yang sah dan berperan aktif menjaga ketertiban masyarakat.'),
	tkp('antiradikal', 'Seorang remaja di lingkungan Anda mulai tertutup dan terpapar paham intoleran dari media sosial. Anda ...', [
		['Mengucilkannya', 1],
		['Membiarkannya', 2],
		['Langsung melaporkannya kepada polisi', 3],
		['Menasihatinya dengan keras', 4],
		['Mendekatinya secara persuasif, mengajaknya berdialog, dan melibatkan keluarga serta tokoh setempat', 5]
	], 'Pencegahan radikalisme paling efektif melalui pendekatan persuasif dan dukungan lingkungan.'),
	tkp('antiradikal', 'Dalam sebuah kajian, pembicara menyatakan bahwa Pancasila bertentangan dengan agama. Sikap Anda ...', [
		['Menyetujui pendapat tersebut', 1],
		['Diam saja', 2],
		['Keluar dari kajian', 3],
		['Berhenti mengikuti kajian tersebut dan mengingatkan teman', 4],
		['Menyampaikan dengan santun bahwa nilai-nilai Pancasila sejalan dengan ajaran agama', 5]
	], 'Pancasila adalah konsensus bangsa yang nilai-nilainya sejalan dengan ajaran agama.'),
	tkp('antiradikal', 'Rekan sesama ASN membagikan meme yang menghina simbol negara di media sosial. Sikap Anda ...', [
		['Ikut menyebarkan meme tersebut', 1],
		['Ikut menertawakannya', 2],
		['Diam saja', 3],
		['Melaporkannya kepada atasan tanpa menegur', 4],
		['Mengingatkannya secara pribadi agar menghapus unggahan dan menjelaskan kewajiban ASN menjaga kehormatan simbol negara', 5]
	], 'ASN wajib menjaga kehormatan simbol negara; teguran pribadi yang santun adalah langkah pertama yang tepat.')
];
