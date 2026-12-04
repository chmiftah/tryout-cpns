# Panduan Online-kan TryoutCPNS

Aplikasi ini memakai **SvelteKit** dan database **Postgres**. Kodenya sama untuk dua cara:

| | A. Vercel + Postgres (SumoPod) | B. VPS + Postgres |
|---|---|---|
| Cocok untuk | Cek ombak, belum banyak peserta | Peserta sudah ramai, mulai berjualan |
| Mengurus server | Tidak perlu | Perlu (panduan di bawah) |
| Biaya | Vercel Hobby gratis **hanya untuk non-komersial**. Begitu menjual kode Premium, perlu Vercel Pro (± US$20/bulan). | VPS ± Rp50–150 rb/bulan |

Pindah dari A ke B tidak mengubah kode. Database tetap di SumoPod, atau dipindah dengan backup dan pemulihan.

---

## Penting: tabel aplikasi ada di schema `tryout`

Database SumoPod Anda juga dipakai aplikasi lain (tabel di schema `public`). Semua tabel TryoutCPNS dibuat di **schema terpisah bernama `tryout`**, jadi tidak pernah menyentuh tabel aplikasi lain. Aplikasi dan semua skrip memeriksa hal ini sebelum menulis data.

---

## Di laptop

1. Salin `.env.example` menjadi `.env`, isi `DATABASE_URL`.
2. Pindahkan data lama dari SQLite (sekali saja, sudah dilakukan):

   ```bash
   npm run db:pindah
   ```

3. Jalankan:

   ```bash
   npm run dev
   ```

| Perintah | Fungsi |
|---|---|
| `npm run backup` | Backup semua tabel aplikasi ke `backups/tryout-…json` |
| `npm run db:pulihkan -- backups/tryout-….json --timpa` | Mengganti isi database dengan isi backup |
| `npm run db:pindah -- --timpa` | Mengisi ulang Postgres dari `data/tryout.db` (SQLite lama) |

> Di `.env` laptop, hapus baris `BACKUP_DIR=/var/lib/...` bila ada (itu khusus VPS), supaya backup tersimpan di folder `backups/` proyek.

---

## A. Vercel + Postgres SumoPod

### 1. Taruh kode di GitHub

Vercel mengambil kode dari GitHub. Buat repository **private** di GitHub, lalu dari folder proyek:

```bash
git init && git add . && git commit -m "TryoutCPNS"
```

```bash
git branch -M main && git remote add origin https://github.com/NAMA-ANDA/tryout-cpns.git && git push -u origin main
```

File `.env`, `data/`, dan `backups/` tidak ikut terunggah (sudah diatur di `.gitignore`).

### 2. Buat project di Vercel

1. Buka vercel.com, **Add New → Project**, pilih repository `tryout-cpns`.
2. Framework otomatis terdeteksi **SvelteKit**. Biarkan pengaturan build bawaan.
3. Buka **Environment Variables**, isi:
   - `DATABASE_URL`: alamat koneksi SumoPod (sama dengan di `.env` laptop)
   - `DB_SCHEMA`: `tryout`
4. Klik **Deploy**.

Aplikasi berjalan di region **Singapura (sin1)**, yang paling dekat ke Indonesia. Ini sudah diatur di `vite.config.ts`.

### 3. Setelah online

- Buka alamat `https://….vercel.app`, lalu masuk dengan akun admin Anda (data sudah ada di SumoPod).
- Setiap `git push` ke GitHub otomatis membuat versi baru.
- Domain sendiri: Vercel → Project → **Settings → Domains**.

### Catatan Vercel

- Bila SumoPod menyediakan alamat **pooler (PgBouncer)**, pakai alamat itu di Vercel. Vercel membuka banyak koneksi kecil.
- Pembatas percobaan login dan kode Premium disimpan di database, jadi tetap berlaku walau Vercel menjalankan banyak instance.

---

## B. Pindah ke VPS (saat peserta sudah ramai)

Kebutuhan: VPS Ubuntu 24.04, minimal 1 vCPU / 1–2 GB RAM, sebaiknya **satu lokasi dengan database** (mis. sama-sama di Jakarta).

### 1. Siapkan server (sekali)

```bash
ssh root@1.2.3.4
```

```bash
apt update && apt upgrade -y && apt install -y curl rsync debian-keyring debian-archive-keyring apt-transport-https
```

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | bash - && apt install -y nodejs
```

```bash
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg && curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list && apt update && apt install -y caddy
```

```bash
useradd --system --create-home --shell /usr/sbin/nologin tryout && mkdir -p /opt/tryout-cpns /var/lib/tryout-cpns/backups && chown -R tryout:tryout /var/lib/tryout-cpns
```

```bash
ufw allow OpenSSH && ufw allow 80 && ufw allow 443 && ufw --force enable
```

### 2. File `.env` di server

```bash
nano /opt/tryout-cpns/.env
```

Isi (sesuaikan domain):

```
DATABASE_URL=postgres://...   (sama dengan di Vercel)
DB_SCHEMA=tryout
ORIGIN=https://tryoutcpns.example.com
PORT=3000
HOST=127.0.0.1
ADDRESS_HEADER=X-Forwarded-For
XFF_DEPTH=1
BODY_SIZE_LIMIT=10M
BACKUP_DIR=/var/lib/tryout-cpns/backups
BACKUP_KEEP=14
```

`BODY_SIZE_LIMIT` menaikkan batas ukuran unggahan dari bawaan 512 KB, supaya file Excel soal bergambar bisa diimpor. Di Vercel batasnya sekitar 4,5 MB dan tidak perlu diatur.

```bash
chown root:tryout /opt/tryout-cpns/.env && chmod 640 /opt/tryout-cpns/.env
```

### 3. Layanan aplikasi dan HTTPS

Dari laptop:

```bash
scp deploy/tryout-cpns.service root@1.2.3.4:/etc/systemd/system/
```

```bash
scp deploy/Caddyfile root@1.2.3.4:/etc/caddy/Caddyfile
```

Di server, ganti domain di Caddyfile, lalu aktifkan:

```bash
sed -i 's/tryoutcpns.example.com/DOMAIN-ANDA.com/g' /etc/caddy/Caddyfile && systemctl daemon-reload && systemctl enable tryout-cpns && systemctl reload caddy
```

Arahkan DNS domain (record A `@` dan `www`) ke IP VPS.

### 4. Kirim aplikasi

Di laptop:

```bash
SERVER=root@1.2.3.4 ./deploy/kirim.sh
```

Skrip ini memeriksa kode, build, mengirim ke server, memasang paket (`npm ci`), membuat backup, lalu menjalankan ulang aplikasi.

### 5. Backup otomatis

```bash
scp deploy/backup.cron root@1.2.3.4:/tmp/backup.cron
```

```bash
crontab -u tryout /tmp/backup.cron
```

Backup dibuat setiap hari pukul 02.30 dan 14.30 WIB.

### 6. Matikan Vercel

Setelah domain mengarah ke VPS dan semuanya normal, hapus atau nonaktifkan project di Vercel.

---

## Data formasi dari file JSON

Data formasi bisa diimpor dari file JSON yang Anda **simpan sendiri dari browser** (buka alamat data formasi di browser, lalu Ctrl+S). Skrip ini hanya membaca file di laptop dan tidak mengakses situs BKN. Ambil seperlunya dan tidak berulang-ulang, lalu cantumkan sumbernya. Data resmi dan terbaru tetap di SSCASN.

1. Simpan file di folder `data/` proyek (folder ini tidak ikut ke GitHub), misalnya `data/formasi-nasional.json`. File `.json.gz` juga bisa.
2. Coba dulu dengan `--uji` (tidak menyimpan apa pun, hanya ringkasan):

```bash
npm run formasi:impor -- data/formasi-nasional.json --seleksi "CASN Nasional 2026" --pendidikan "teknik informatika" --jenjang S-1 --uji
```

3. Jika ringkasannya sudah sesuai, jalankan ulang tanpa `--uji`.

Opsi lain: `--pendidikan "teknik informatika,ilmu komputer"` (beberapa jurusan, dipisah koma), `--jenjang D-3` (juga cocok dengan D-III), `--tanggal 2026-12-03` (tanggal data diunduh), dan `--tambah` (menambah tanpa menghapus data lama seleksi yang sama). Tanpa `--tambah`, data lama untuk seleksi dengan nama yang sama diganti.

## Backup dan pemulihan

- **Backup sendiri:** `npm run backup` (di laptop atau VPS). Hasilnya satu file JSON berisi semua tabel aplikasi. Simpan salinannya di luar server, misalnya di Google Drive.
- **Tanyakan ke SumoPod:** seberapa sering mereka membuat backup database, dan bagaimana cara memulihkannya.
- **Memulihkan:** `npm run db:pulihkan -- <file.json> --timpa`. Hanya schema `tryout` yang diganti.

## Sehari-hari di VPS

| Keperluan | Perintah |
|---|---|
| Kirim versi terbaru | `SERVER=root@1.2.3.4 ./deploy/kirim.sh` (di laptop) |
| Lihat status | `systemctl status tryout-cpns` |
| Lihat log / error | `journalctl -u tryout-cpns -n 100 --no-pager` |
| Jalankan ulang | `systemctl restart tryout-cpns` |
