# Ratelier

Situs satu halaman untuk Ratelier, dibuat dengan React dan Vite.

Pengunjung mengambil bagian website dari rak, melihat halamannya tersusun, lalu mengirim notanya lewat WhatsApp.

## Menjalankan

```bash
npm install
npm run dev      # server pengembangan
npm test         # tes logika paket, nota, dan jam buka
npm run build    # hasil jadi di dist/
```

## Yang sering diganti

Semuanya ada di `src/data/site.js`: nomor WhatsApp, bagian di rak, harga paket, karya, tanya jawab, dan jam buka. Gambar karya disimpan di `public/portfolio/`.

Warna dinding, termasuk versi "lampu dimatikan", ada di awal `src/index.css`.
