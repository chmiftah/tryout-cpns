import { db, insertMany } from './db';

/**
 * Dek flashcard contoh. Hanya diisi sekali (ditandai di tabel meta), supaya dek yang
 * dihapus admin tidak muncul lagi.
 */
const DECKS: { title: string; description: string; category: 'TWK' | 'TIU' | 'TKP'; topic: string; premium: number; cards: [string, string][] }[] = [
	{
		title: 'Pasal-pasal Penting UUD 1945',
		description: 'Isi pasal UUD 1945 yang paling sering keluar di soal TWK.',
		category: 'TWK',
		topic: 'uud',
		premium: 0,
		cards: [
			['Pasal 1 ayat 1', 'Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik.'],
			['Pasal 1 ayat 2', 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.'],
			['Pasal 1 ayat 3', 'Negara Indonesia adalah negara hukum.'],
			['Pasal 3 ayat 1', 'MPR berwenang mengubah dan menetapkan Undang-Undang Dasar.'],
			['Pasal 4 ayat 1', 'Presiden memegang kekuasaan pemerintahan menurut Undang-Undang Dasar.'],
			['Pasal 7', 'Presiden dan Wakil Presiden memegang jabatan selama lima tahun, dan sesudahnya dapat dipilih kembali dalam jabatan yang sama, hanya untuk satu kali masa jabatan.'],
			['Pasal 10', 'Presiden memegang kekuasaan yang tertinggi atas Angkatan Darat, Angkatan Laut, dan Angkatan Udara.'],
			['Pasal 18 ayat 1', 'NKRI dibagi atas daerah-daerah provinsi, dan daerah provinsi dibagi atas kabupaten dan kota, yang masing-masing mempunyai pemerintahan daerah.'],
			['Pasal 20 ayat 1', 'DPR memegang kekuasaan membentuk undang-undang.'],
			['Pasal 22E ayat 1', 'Pemilihan umum dilaksanakan secara langsung, umum, bebas, rahasia, jujur, dan adil setiap lima tahun sekali.'],
			['Pasal 24C ayat 1: wewenang Mahkamah Konstitusi', 'Mengadili pada tingkat pertama dan terakhir: menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, memutus pembubaran partai politik, dan memutus perselisihan hasil pemilu.'],
			['Pasal 27 ayat 1', 'Segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan dan wajib menjunjung hukum dan pemerintahan itu dengan tidak ada kecualinya.'],
			['Pasal 27 ayat 3', 'Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.'],
			['Pasal 28', 'Kemerdekaan berserikat dan berkumpul, mengeluarkan pikiran dengan lisan dan tulisan dan sebagainya ditetapkan dengan undang-undang.'],
			['Pasal 29 ayat 2', 'Negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan untuk beribadat menurut agamanya dan kepercayaannya itu.'],
			['Pasal 30 ayat 1', 'Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara.'],
			['Pasal 31 ayat 1', 'Setiap warga negara berhak mendapat pendidikan.'],
			['Pasal 31 ayat 4: anggaran pendidikan', 'Negara memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD.'],
			['Pasal 33 ayat 3', 'Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat.'],
			['Pasal 34 ayat 1', 'Fakir miskin dan anak-anak yang terlantar dipelihara oleh negara.'],
			['Pasal 36A', 'Lambang Negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika.'],
			['Pasal 37 ayat 5', 'Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan.'],
			['Berapa kali UUD 1945 diamandemen?', 'Empat kali: 1999, 2000, 2001, dan 2002.']
		]
	},
	{
		title: 'Sejarah Pancasila & Kemerdekaan',
		description: 'Tokoh, tanggal, dan peristiwa penting seputar lahirnya Pancasila dan proklamasi.',
		category: 'TWK',
		topic: 'pancasila',
		premium: 0,
		cards: [
			['Hari Lahir Pancasila', '1 Juni 1945, saat pidato Ir. Soekarno di sidang BPUPKI.'],
			['Ketua BPUPKI', 'dr. K.R.T. Radjiman Wedyodiningrat.'],
			['Sidang pertama BPUPKI', '29 Mei – 1 Juni 1945, membahas dasar negara.'],
			['Tiga tokoh yang menyampaikan gagasan dasar negara di sidang pertama BPUPKI', 'Mr. Muhammad Yamin (29 Mei), Mr. Soepomo (31 Mei), dan Ir. Soekarno (1 Juni).'],
			['Ketua Panitia Sembilan', 'Ir. Soekarno.'],
			['Piagam Jakarta ditandatangani', '22 Juni 1945.'],
			['Bunyi sila pertama dalam Piagam Jakarta', 'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya.'],
			['Ketua dan wakil ketua PPKI', 'Ir. Soekarno (ketua) dan Drs. Mohammad Hatta (wakil ketua).'],
			['Hasil sidang PPKI 18 Agustus 1945', 'Mengesahkan UUD 1945 serta memilih Soekarno dan Hatta sebagai Presiden dan Wakil Presiden.'],
			['Peristiwa Rengasdengklok', '16 Agustus 1945. Golongan muda membawa Soekarno dan Hatta agar segera memproklamasikan kemerdekaan.'],
			['Tempat pembacaan proklamasi', 'Jalan Pegangsaan Timur No. 56, Jakarta, 17 Agustus 1945.'],
			['Pengetik naskah proklamasi', 'Sayuti Melik.'],
			['Sumpah Pemuda', '28 Oktober 1928, pada Kongres Pemuda II.'],
			['Berdirinya Budi Utomo', '20 Mei 1908, kini diperingati sebagai Hari Kebangkitan Nasional.'],
			['Lambang sila ke-1', 'Bintang.'],
			['Lambang sila ke-2', 'Rantai.'],
			['Lambang sila ke-3', 'Pohon beringin.'],
			['Lambang sila ke-4', 'Kepala banteng.'],
			['Lambang sila ke-5', 'Padi dan kapas.'],
			['Asal semboyan Bhinneka Tunggal Ika', 'Kitab Sutasoma karya Mpu Tantular.'],
			['Dasar hukum 1 Juni sebagai Hari Lahir Pancasila', 'Keputusan Presiden Nomor 24 Tahun 2016.']
		]
	},
	{
		title: 'Sinonim & Antonim',
		description: 'Kosakata yang sering muncul di soal verbal TIU.',
		category: 'TIU',
		topic: 'verbal',
		premium: 1,
		cards: [
			['Sinonim: eskalasi', 'Peningkatan, kenaikan.'],
			['Sinonim: absurd', 'Mustahil, tidak masuk akal.'],
			['Sinonim: ambigu', 'Bermakna ganda.'],
			['Sinonim: elegi', 'Syair ratapan, sajak duka.'],
			['Sinonim: fiktif', 'Rekaan, khayalan.'],
			['Sinonim: kontemporer', 'Masa kini.'],
			['Sinonim: mutakhir', 'Terbaru.'],
			['Sinonim: nirlaba', 'Tidak mencari keuntungan.'],
			['Sinonim: prestise', 'Wibawa, gengsi.'],
			['Sinonim: valid', 'Sahih.'],
			['Sinonim: spekulasi', 'Dugaan, untung-untungan.'],
			['Antonim: defisit', 'Surplus.'],
			['Antonim: optimis', 'Pesimis.'],
			['Antonim: statis', 'Dinamis.'],
			['Antonim: homogen', 'Heterogen.'],
			['Antonim: konkret', 'Abstrak.'],
			['Antonim: eksplisit', 'Implisit.'],
			['Antonim: prolog', 'Epilog.'],
			['Antonim: sporadis', 'Terus-menerus, sering.'],
			['Antonim: rigid', 'Luwes, fleksibel.']
		]
	}
];

export async function seedFlashcards() {
	if (await db.prepare("SELECT 1 FROM meta WHERE key = 'seed_flash'").get()) return;
	if (!(await db.prepare('SELECT 1 FROM flash_decks LIMIT 1').get())) {
		const now = Date.now();
		for (const [i, d] of DECKS.entries()) {
			const { lastInsertRowid: id } = await db
				.prepare('INSERT INTO flash_decks (title, description, category, topic, premium, sort, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
				.run(d.title, d.description, d.category, d.topic, d.premium, i + 1, now);
			await insertMany('flash_cards', ['deck_id', 'front', 'back', 'sort'], d.cards.map(([f, b], j) => [id!, f, b, j + 1]));
		}
	}
	await db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('seed_flash', '1')").run();
}
