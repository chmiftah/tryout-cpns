#!/usr/bin/env bash
# (Untuk VPS) Build di laptop lalu kirim ke server dan jalankan ulang aplikasi.
# Pakai: SERVER=root@1.2.3.4 ./deploy/kirim.sh
set -euo pipefail
: "${SERVER:?Isi SERVER, contoh: SERVER=root@1.2.3.4 ./deploy/kirim.sh}"
cd "$(dirname "$0")/.."

echo "1/3 Memeriksa dan membangun aplikasi…"
npm run check
npm run build

echo "2/3 Mengirim ke $SERVER…"
rsync -az --delete build/ "$SERVER:/opt/tryout-cpns/build/"
rsync -az package.json package-lock.json "$SERVER:/opt/tryout-cpns/"
rsync -az --delete scripts/ "$SERVER:/opt/tryout-cpns/scripts/"
ssh "$SERVER" 'mkdir -p /opt/tryout-cpns/src/lib/server'
rsync -az src/lib/server/schema.ts "$SERVER:/opt/tryout-cpns/src/lib/server/"

echo "3/3 Memasang paket, backup database, lalu menjalankan ulang…"
ssh "$SERVER" 'cd /opt/tryout-cpns && npm ci --omit=dev --no-audit --no-fund && sudo -u tryout node --env-file=.env scripts/backup-postgres.ts && systemctl restart tryout-cpns && sleep 2 && systemctl is-active tryout-cpns'
echo "Selesai."
