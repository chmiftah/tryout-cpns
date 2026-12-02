# TryoutCPNS

Aplikasi tryout SKD CPNS full-stack: **SvelteKit 3 (Svelte 5)** + **Postgres** (driver `postgres`). Semua tabel berada di schema `tryout`.

## Fitur

- **Akun**: register, login, logout (session cookie httpOnly, password di-hash scrypt), peran `user` / `admin`.
- **Simulasi SKD**: paket tryout (default 30 TWK / 35 TIU / 45 TKP, 100 menit), soal diacak dari bank soal,
  timer berbasis server, autosave tiap jawaban, tandai ragu-ragu, navigasi nomor soal, pintasan keyboard (A–E, ← →),
  submit otomatis saat waktu habis, bisa dilanjutkan jika tab tertutup.
- **Penilaian BKN**: TWK/TIU benar = 5, TKP 1–5 per opsi. Passing grade 65 / 80 / 166 (disesuaikan proporsional
  untuk paket dengan jumlah soal berbeda). Lulus jika ketiga kategori memenuhi PG.
- **Hasil & pembahasan**: nilai per kategori, status lulus, peringkat, filter benar/salah/kosong, skor tiap opsi TKP.
- **Riwayat & statistik**: tabel semua ujian, rata-rata per kategori, grafik perkembangan nilai.
- **Ranking**: nilai terbaik tiap peserta per paket, urutan seri TKP → TIU → TWK.
- **Belajar**: materi per topik (Markdown) + **mini quiz** 5 soal sesuai topik materi.
- **Panel admin**: CRUD bank soal (filter, cari, paginasi), import CSV, CRUD materi (dengan pratinjau), paket tryout,
  manajemen peran pengguna.

## Menjalankan

```bash
npm install
npm run dev
```

Butuh Node.js ≥ 22.18 dan database Postgres. Salin `.env.example` menjadi `.env` lalu isi `DATABASE_URL`.
Tabel dibuat otomatis di schema `tryout` dan diisi data contoh (110 soal, 12 materi, 2 paket, 3 dek flashcard)
saat pertama kali jalan bila database masih kosong. Panduan online: **[DEPLOY.md](DEPLOY.md)**.

### Akun admin awal

Dibuat otomatis jika belum ada admin. Atur lewat environment variable sebelum run pertama:

```
ADMIN_EMAIL=admin@tryout.test
ADMIN_PASSWORD=admin12345
```

Nilai di atas adalah default untuk development — **ganti sebelum deploy**.

## Produksi

Panduan lengkap memasang di VPS (HTTPS, layanan otomatis, backup harian): lihat **[DEPLOY.md](DEPLOY.md)**.

```bash
npm run build
npm start          # membaca .env (lihat .env.example)
npm run backup     # salinan database ke folder backups/
```

## Format import CSV

Header: `kategori,topik,soal,opsi_a,opsi_b,opsi_c,opsi_d,opsi_e,kunci,pembahasan`

- TWK/TIU: `kunci` = huruf jawaban benar (A–E).
- TKP: `kunci` = lima skor A–E dipisah `|`, mis. `1|2|3|5|4`.

Template bisa diunduh dari halaman **Admin → Bank soal → Import CSV**.

## Struktur

```
src/lib/server/db.ts        koneksi Postgres
src/lib/server/schema.ts    skema tabel
src/lib/server/seed.ts      data contoh (soal, materi, paket, admin)
src/lib/server/exam.ts      logika ujian & penilaian
src/lib/server/auth.ts      sesi login
src/routes/tryout/[id]      halaman ujian (CAT)
src/routes/hasil/[id]       hasil & pembahasan
src/routes/admin/*          panel admin
```
# tryout-cpns
