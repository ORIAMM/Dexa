# Clock-in API

Backend NestJS dengan TypeORM dan MySQL 8.4. Nest berjalan di komputer lokal. Docker Compose menjalankan MySQL dengan volume persisten.

## Menjalankan secara lokal

Buka Docker Desktop dan jalankan perintah ini dari folder `clock-in-api`.

1. Pada salinan baru, jalankan `Copy-Item .env.example .env`, lalu isi `MYSQL_PASSWORD` dan `MYSQL_ROOT_PASSWORD` dengan password yang berbeda. Gunakan `.env` yang sudah ada jika proyek sudah disiapkan.
2. Jalankan `npm ci` untuk memasang dependensi dari lockfile.
3. Jalankan `docker compose up -d --wait` dan tunggu sampai MySQL siap.
4. Jalankan `npm run start:dev`.

API tersedia di [127.0.0.1:3000](http://127.0.0.1:3000/health). Endpoint `GET /health` menjalankan `SELECT 1` ke MySQL. Jika koneksi berhasil, hasilnya:

```json
{"status":"ok","database":"up"}
```

MySQL bisa diakses dari komputer lokal di `127.0.0.1:3307`. Nama database default adalah `clock_in`. Gunakan akun `clock_in_app` dengan `MYSQL_PASSWORD` dari `.env`. Jika port bentrok, ganti `MYSQL_PORT` atau `API_PORT` di `.env`.

Frontend Vite pada port 5173 diizinkan mengakses API melalui CORS. Jika port pengembangan frontend berubah, sesuaikan `CORS_ORIGINS` di `.env`.

Jalankan `docker compose stop` untuk menghentikan MySQL. Volume tetap menyimpan data. MySQL menggunakan kredensial awal di `.env` ketika volume pertama kali diinisialisasi.

## Pemeriksaan

```powershell
npm run typecheck
npm run build
docker compose config --quiet
```

Sinkronisasi skema otomatis dinonaktifkan. Tabel untuk pengguna, absensi, dan monitoring dapat ditambahkan melalui migrasi saat fitur tersebut dibuat.
