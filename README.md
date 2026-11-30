# ArenaBook – Sewa Lapangan Basket, Padel & Badminton Online

Tugas Project 1 (Website) dan Project 2 (CRUD API) dalam satu repository.

**NPM:** 24552011337 | **Nama:** Raihan Zaki Buhori | **Kelas:** TIF RP 24E CNS

## Struktur
```
/                 -> Project 1 (website statis, Bootstrap 5)
  index.html      Halaman Utama (informasi perusahaan)
  detail.html     Halaman Detail Informasi (?id=basket, padel, dst.)
  login.html      Halaman Login (validasi JavaScript if)
  register.html   Halaman Registrasi
  menu.html       Menu Utama (setelah login)
  css/ js/        Aset
/api              -> Project 2 (CRUD API Express)
```

## Menjalankan Project 1
Buka `index.html` di browser. Akun demo: `admin@arenabook.id` / `admin123`, atau daftar akun baru.

## Menjalankan Project 2
```bash
cd api
npm install
npm start     # http://localhost:3000
```

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /api/lapangan | Daftar lapangan (opsional `?jenis=padel`) |
| GET | /api/lapangan/:id | Detail lapangan |
| POST | /api/lapangan | Tambah lapangan |
| PUT | /api/lapangan/:id | Ubah lapangan |
| DELETE | /api/lapangan/:id | Hapus lapangan |

Contoh body POST/PUT:
```json
{ "nama": "Padel Court 3", "jenis": "padel", "harga": 320000 }
```

## Screenshot Project 1
<!-- Ganti dengan screenshot milikmu, simpan di folder screenshots/ -->
![Halaman Utama](screenshots/home.png)
![Detail Informasi](screenshots/detail.png)
![Login](screenshots/login.png)
![Registrasi](screenshots/register.png)
![Menu Utama](screenshots/menu.png)

## Screenshot Pengujian API (Postman/Bruno)
![GET](screenshots/api-get.png)
![POST](screenshots/api-post.png)
![PUT](screenshots/api-put.png)
![DELETE](screenshots/api-delete.png)
