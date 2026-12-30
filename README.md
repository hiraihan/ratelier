# Ratelier

Situs satu halaman untuk Ratelier, dibuat dengan React dan Vite.

Pengunjung mengambil bagian website dari rak, melihat halamannya tersusun, lalu mengirim notanya lewat WhatsApp.
Halaman contohnya mengikuti jenis usaha dan cat yang dipilih, bisa dibuka penuh dan dicoba, dan bisa dibagikan sebagai tautan.

## Menjalankan

```bash
npm install
npm run dev      # server pengembangan
npm test         # tes logika paket, nota, dan jam buka
npm run build    # hasil jadi di dist/
```

## Yang sering diganti

Semuanya ada di `src/data/site.js`: nomor WhatsApp, bagian di rak, harga paket, karya, tanya jawab, dan jam buka. Gambar karya disimpan di `public/portfolio/`.

Contoh tiap jenis usaha (kedai, toko baju, laundry, bengkel, salon) ada di `src/data/trades.js`. Gambar barangnya di `src/parts/Good.jsx`.

Warna tiap bagian, termasuk versi "lampu dimatikan", dan lima warna cat contoh ada di awal `src/index.css`. Lidah awning di menu memakai warna yang sama dengan bagian yang ditujunya (`src/components/Header.css`).
