# CHILL

Aplikasi streaming film dan series berbasis React, Vite, dan Tailwind CSS.

## Menjalankan project

Jalankan aplikasi React dari folder project:

```bash
npm run dev
```

Aplikasi tersedia di `http://localhost:5173`. Secara default data CRUD
menggunakan resource `movies` pada MockAPI sehingga dapat digunakan setelah
frontend di-deploy.

## Konfigurasi API

Salin `.env.example` menjadi `.env` apabila file tersebut belum tersedia:

```env
VITE_API_BASE_URL=https://6a68962e157beab892d4a174.mockapi.io/api/v1
```

URL dasar tidak ditulis langsung di komponen. Semua pemanggilan Fetch berada di
`src/services/api/moviesApi.js`.

Build production memakai `.env.production`, sehingga URL MockAPI otomatis
tersedia ketika project dibangun dari GitHub. Nilai ini tetap dapat diganti
melalui environment variable `VITE_API_BASE_URL` pada platform deployment.

## State management

Data hasil API disimpan sebagai state global menggunakan Redux Toolkit dan
React Redux:

- `src/store/redux/store.js` mengonfigurasi Redux store.
- `src/store/redux/moviesSlice.js` berisi initial state, reducer, selector, dan
  async thunk untuk GET, ADD, UPDATE, serta DELETE.
- `src/main.jsx` menyediakan store ke seluruh aplikasi melalui `Provider`.
- Halaman `/daftar-saya` membaca data dengan `useSelector` dan menjalankan
  async action dengan `useDispatch`.

Endpoint Mock API:

- `GET /movies` — mengambil seluruh koleksi.
- `GET /movies/:id` — mengambil satu film.
- `POST /movies` — menambahkan film.
- `PUT /movies/:id` — memperbarui film.
- `DELETE /movies/:id` — menghapus film.

Untuk pengembangan tanpa internet, jalankan `npm run api` lalu ubah
`VITE_API_BASE_URL` di `.env` menjadi `http://localhost:3001`. Data server lokal
tersebut tersimpan pada `server/db.json`.

## Halaman utama

- `/` — beranda
- `/series` — katalog series
- `/film` — katalog film
- `/daftar-saya` — CRUD daftar tontonan melalui Mock API
- `/profil` — profil dan status langganan
- `/premium` — pilihan paket premium
- `/pembayaran` — simulasi pembayaran

Status premium dan data profil disimpan secara lokal pada browser. Pembayaran
dalam proyek ini hanya simulasi dan tidak memproses transaksi nyata.
