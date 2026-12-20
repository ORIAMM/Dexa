# Clock-in API

Backend NestJS dengan TypeORM dan MySQL 8.4. Nest berjalan di komputer lokal. Docker Compose menjalankan MySQL dengan volume persisten.

## Persiapan

- Node.js 22.12 atau lebih baru dan npm.
- Docker Desktop yang sudah berjalan.
- Repository Clock In yang sudah di-clone, dengan folder `clock-in-api` dan `clock-in`.

## Menjalankan backend secara lokal

Buka terminal di folder `clock-in-api`. Pada salinan baru, buat file konfigurasi dari template.

```powershell
Copy-Item .env.example .env
```

Isi `MYSQL_PASSWORD` dan `MYSQL_ROOT_PASSWORD` dengan password yang berbeda. Buat session secret menggunakan Node.js.

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Salin hasil perintah tersebut ke `SESSION_SECRET` dalam file `.env`. Secret ini digunakan untuk menandatangani session cookie. Gunakan secret yang sama setiap kali backend dijalankan pada instalasi tersebut. File `.env` berisi konfigurasi privat dan tidak perlu di-commit ke GitHub.

Gunakan `.env` yang sudah ada jika proyek sudah disiapkan. Kemudian jalankan perintah berikut.

```powershell
npm ci
docker compose up -d --wait
npm run start:dev
```

API tersedia di [127.0.0.1:3000](http://127.0.0.1:3000/health). Endpoint `GET /health` menjalankan `SELECT 1` ke MySQL. Jika koneksi berhasil, hasilnya sebagai berikut.

```json
{"status":"ok","database":"up"}
```

### Inisialisasi database

Docker Compose memasang `sql/init.sql` ke direktori inisialisasi MySQL. Saat volume MySQL baru dibuat, script tersebut otomatis membuat tabel `users`, `attendances`, dan `sessions`, termasuk kolom penyimpanan foto. TypeORM menggunakan `synchronize: false` untuk mempertahankan struktur database yang dikelola melalui SQL.

Jika volume MySQL sudah ada, script inisialisasi tidak dijalankan ulang secara otomatis. Volume tetap menyimpan data dan kredensial awal MySQL ketika pertama kali diinisialisasi.

MySQL bisa diakses dari komputer lokal di `127.0.0.1:3307`. Nama database default adalah `clock_in`. Gunakan akun `clock_in_app` dengan `MYSQL_PASSWORD` dari `.env`. Jika port bentrok, ganti `MYSQL_PORT` atau `API_PORT` di `.env`. Jika `API_PORT` diubah, sesuaikan juga target proxy pada `clock-in/vite.config.ts`.

## Menjalankan frontend

Buka terminal lain di folder `clock-in`.

```powershell
npm ci
npm run dev
```

Buka [http://localhost:5173/login](http://localhost:5173/login). Frontend Vite pada port 5173 diizinkan mengakses API melalui CORS dan menggunakan proxy `/api`. Jika port pengembangan frontend berubah, sesuaikan `CORS_ORIGINS` di `.env`.

## Session authentication

Aplikasi menggunakan autentikasi stateful. Informasi session disimpan di tabel `sessions` pada MySQL, sedangkan browser menerima cookie session. Backend memeriksa session dan role pada endpoint yang memerlukan autentikasi.

| Method | Endpoint | Fungsi |
| --- | --- | --- |
| POST | `/auth/login` | Login dengan email dan password, lalu membuat session |
| GET | `/auth/me` | Memeriksa session dan mendapatkan informasi user |
| POST | `/auth/logout` | Mengakhiri session dan membersihkan cookie |

Frontend sudah menangani session cookie melalui request ke `/api`. Saat menguji API langsung menggunakan Postman, gunakan URL backend dan pertahankan cookie dari response login untuk request berikutnya.

## Menghentikan aplikasi

Hentikan server frontend dan backend dengan `Ctrl+C` pada masing-masing terminal. Jalankan `docker compose stop` dari folder `clock-in-api` untuk menghentikan MySQL. Volume tetap menyimpan data.

## Pemeriksaan

Jalankan perintah berikut dari folder `clock-in-api`.

```powershell
npm run typecheck
npm run build
docker compose config --quiet
```
