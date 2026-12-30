/** Nomor tujuan semua tombol WhatsApp. Cukup diganti di sini. */
export const WHATSAPP = '6282333016806';

/** Urutan di sini adalah urutan bagian di halaman contoh. */
export const PARTS = [
  { id: 'halaman', label: 'Banyak halaman', plan: 'professional' },
  { id: 'depan', label: 'Tampilan depan', plan: 'starter' },
  { id: 'gerak', label: 'Animasi', plan: 'professional' },
  { id: 'cerita', label: 'Cerita usaha', plan: 'starter' },
  { id: 'daftar', label: 'Daftar harga', plan: 'starter' },
  { id: 'galeri', label: 'Galeri foto', plan: 'starter' },
  { id: 'login', label: 'Login pelanggan', plan: 'enterprise' },
  { id: 'bayar', label: 'Pembayaran online', plan: 'enterprise' },
  { id: 'dasbor', label: 'Dashboard', plan: 'enterprise' },
  { id: 'peta', label: 'Peta dan jam buka', plan: 'starter' },
  { id: 'seo', label: 'SEO on-page', plan: 'professional' },
  { id: 'wa', label: 'Tombol WhatsApp', plan: 'starter' },
];

/** Susunan gantungan di dinding, per rel. */
export const RAILS = [
  ['cerita', 'depan', 'peta', 'daftar'],
  ['galeri', 'halaman', 'wa', 'seo'],
  ['bayar', 'gerak', 'login', 'dasbor'],
];

export const FIRST_PARTS = ['depan', 'daftar', 'wa'];

/** Dari yang paling ringan ke yang paling lengkap. */
export const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 'Rp800.000',
    fit: 'Cukup kalau pembeli hanya perlu tahu apa yang Anda jual, berapa harganya, dan cara menghubungi Anda.',
    includes: ['Landing page satu halaman', 'Tampilan menyesuaikan HP', 'Tombol WhatsApp', 'Domain dan hosting 1 tahun'],
    time: '1–3 hari',
    revisions: '2 kali',
    support: '14 hari',
    parts: ['depan', 'daftar', 'peta', 'wa'],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 'Rp3.500.000',
    fit: 'Kalau isinya tidak muat di satu halaman, misalnya ada profil perusahaan, beberapa layanan, dan galeri.',
    includes: ['Company profile beberapa halaman', 'Desain khusus dan animasi', 'SEO on-page', 'Domain, hosting, dan SSL 1 tahun'],
    time: '5–7 hari',
    revisions: '5 kali',
    support: '30 hari',
    parts: ['halaman', 'depan', 'gerak', 'cerita', 'galeri', 'seo', 'wa'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Sesuai kebutuhan',
    fit: 'Kalau pelanggan perlu login atau membayar di website, atau Anda perlu dashboard untuk mengelola data.',
    includes: ['Backend, database, dan login', 'Pembayaran online', 'Desain UI/UX lengkap', 'Perawatan bulanan'],
    time: '4–8 minggu',
    revisions: 'tidak dibatasi',
    support: '90 hari',
    parts: ['halaman', 'depan', 'daftar', 'login', 'bayar', 'dasbor'],
  },
];

export const PROJECTS = [
  {
    id: 'digadoin',
    name: 'Digadoin',
    kind: 'Website studio digital',
    text: 'Isinya layanan, contoh proyek, harga, tanya jawab, dan formulir untuk memulai proyek.',
    image: '/portfolio/digadoin.webp',
    size: [1600, 1000],
    href: 'https://digadoin.vercel.app',
    parts: ['halaman', 'depan', 'cerita', 'daftar', 'galeri', 'login'],
  },
  {
    id: 'ecotrack',
    name: 'EcoTrack',
    kind: 'Dashboard pabrik tekstil',
    text: 'Menampilkan konsumsi listrik dan emisi karbon tiap mesin: pemintal, celup, tenun, dan packing.',
    image: '/portfolio/ecotrack.webp',
    size: [627, 511],
    parts: ['dasbor'],
  },
  {
    id: 'emaspedia',
    name: 'Emaspedia',
    kind: 'Website toko emas',
    text: 'Pengunjung bisa melihat harga hari ini, menghitung nilai emasnya, dan mencari cabang terdekat.',
    image: '/portfolio/emaspedia.webp',
    size: [1600, 1000],
    href: 'https://hiraihan.github.io/emaspedia/',
    parts: ['halaman', 'depan', 'cerita', 'daftar', 'dasbor', 'peta', 'wa'],
  },
];

export const STEPS = [
  { id: 'konsultasi', name: 'Konsultasi', text: 'Kita bahas dulu kebutuhan Anda, gratis. Setelah itu Anda menerima proposal dan perkiraan biaya.' },
  { id: 'desain', name: 'Desain', text: 'Kami buat gambar halamannya. Anda bisa minta perubahan sebelum kami mulai menulis kode.' },
  { id: 'development', name: 'Pembuatan', text: 'Kodenya kami tulis tanpa template, lalu tampilannya dicek di HP, tablet, dan laptop.' },
  { id: 'tayang', name: 'Tayang', text: 'Website sudah bisa dibuka di domain Anda. Kalau ada yang bermasalah, kabari kami selama masa dukungan.' },
];

export const QUESTIONS = [
  { q: 'Berapa lama sampai jadi?', a: 'Landing page 1–3 hari, company profile 5–7 hari, dan aplikasi web 4–8 minggu. Setelah konsultasi, kami beri perkiraan waktu untuk proyek Anda.' },
  { q: 'Kalau hasilnya belum cocok, bisa direvisi?', a: 'Bisa. Paket Starter mendapat 2 kali revisi, Professional 5 kali, dan Enterprise tidak dibatasi. Revisi tambahan dikenai biaya terpisah.' },
  { q: 'Apakah domain dan hosting sudah termasuk?', a: 'Sudah, untuk tahun pertama. Starter mendapat hosting dasar. Professional dan Enterprise mendapat hosting beserta SSL.' },
  { q: 'Dibuat dengan teknologi apa?', a: 'Biasanya React, Next.js, dan Node.js. Kalau proyek Anda perlu teknologi lain, bisa disesuaikan.' },
  { q: 'Kalau ada masalah setelah website tayang?', a: 'Hubungi kami. Masa dukungannya 14 hari untuk Starter, 30 hari untuk Professional, dan 90 hari untuk Enterprise. Setelah itu tersedia paket perawatan bulanan.' },
  { q: 'Bagaimana cara mulainya?', a: 'Isi formulir di bawah atau chat kami di WhatsApp. Kita atur jadwal konsultasi, lalu kami kirim proposal dan perkiraan biayanya.' },
];

/** Jam kerja WIB; indeks 0 = Minggu. */
export const HOURS = [null, [9, 18], [9, 18], [9, 18], [9, 18], [9, 18], [9, 14]];
