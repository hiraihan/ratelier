/** Isi contoh menurut jenis usaha. Barang ke-n digambar oleh gambar ke-n (lihat src/parts/Good.jsx). */
export const TRADES = [
  {
    id: 'kedai',
    label: 'Kedai',
    shop: 'Kedai Anda',
    promise: 'Soto ayam, roti bakar, dan kopi. Bisa dibungkus.',
    ticker: ['Hari Minggu tetap buka', 'Terima pesanan nasi kotak', 'Bisa bayar pakai QRIS'],
    story: 'Awalnya jualan soto pakai gerobak. Sejak 2019 kami menetap di sini.',
    list: 'Menu',
    items: [['Kopi susu', 18000], ['Soto ayam', 25000], ['Roti bakar', 15000]],
    goods: ['cangkir', 'mangkuk', 'roti'],
    ask: 'mau pesan',
    hours: [8, 21],
  },
  {
    id: 'baju',
    label: 'Toko baju',
    shop: 'Butik Anda',
    promise: 'Kaos, celana, dan tas. Ukuran S sampai XXL.',
    ticker: ['Bisa tukar ukuran', 'Kirim ke seluruh Indonesia', 'Bisa bayar di tempat'],
    story: 'Semua dijahit di Bandung. Kalau ukurannya salah, bisa ditukar dalam 7 hari.',
    list: 'Koleksi',
    items: [['Kaos polos', 85000], ['Celana kain', 165000], ['Tas kanvas', 120000]],
    goods: ['kaos', 'celana', 'tas'],
    ask: 'mau pesan',
    hours: [10, 20],
  },
  {
    id: 'laundry',
    label: 'Laundry',
    shop: 'Laundry Anda',
    promise: 'Cuci dan setrika kiloan. Bisa dijemput ke rumah.',
    ticker: ['Selesai besok', 'Terima karpet dan bed cover', 'Terima cuci sepatu'],
    story: 'Satu mesin dipakai untuk satu pelanggan, jadi cucian Anda tidak tercampur.',
    list: 'Harga per kilo',
    items: [['Cuci kering', 6000], ['Cuci lipat', 7000], ['Setrika saja', 5000]],
    goods: ['mesin', 'lipatan', 'setrika'],
    ask: 'mau titip',
    hours: [7, 20],
  },
  {
    id: 'bengkel',
    label: 'Bengkel',
    shop: 'Bengkel Anda',
    promise: 'Servis motor semua merek. Bisa ditunggu.',
    ticker: ['Ban bocor bisa dijemput', 'Terima servis panggilan', 'Bisa bayar pakai QRIS'],
    story: 'Buka sejak 2012. Kalau ada suku cadang yang harus diganti, kami kabari dulu harganya.',
    list: 'Harga servis',
    items: [['Tambal ban', 15000], ['Servis ringan', 75000], ['Ganti oli', 55000]],
    goods: ['ban', 'kunci', 'oli'],
    ask: 'mau booking',
    hours: [8, 17],
  },
  {
    id: 'salon',
    label: 'Salon',
    shop: 'Salon Anda',
    promise: 'Potong rambut, blow, dan keramas untuk pria dan wanita.',
    ticker: ['Bisa pesan jam dulu', 'Hari Minggu tetap buka', 'Terima potong rambut anak'],
    story: 'Penata rambut kami ada tiga. Anda boleh pilih mau dikerjakan siapa.',
    list: 'Perawatan',
    items: [['Potong rambut', 45000], ['Sisir dan blow', 50000], ['Keramas', 25000]],
    goods: ['gunting', 'sisir', 'botol'],
    ask: 'mau booking',
    hours: [9, 19],
  },
];

/** Warnanya ada di src/index.css, per `data-cat`. */
export const PAINTS = [
  { id: 'kuning', label: 'Cat kuning' },
  { id: 'merah', label: 'Cat merah' },
  { id: 'hijau', label: 'Cat hijau' },
  { id: 'biru', label: 'Cat biru' },
  { id: 'jambon', label: 'Cat merah muda' },
];

export const rupiah = (amount) => amount.toLocaleString('id-ID');

export const clock = ([from, to]) => [from, to].map((hour) => `${String(hour).padStart(2, '0')}.00`).join('–');
