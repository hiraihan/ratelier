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
    fit: 'Untuk usaha kecil yang butuh satu halaman rapi di internet.',
    includes: ['Landing page satu halaman', 'Nyaman dibuka di HP', 'Tersambung ke WhatsApp', 'Domain dan hosting 1 tahun'],
    time: '1–3 hari',
    revisions: '2 kali',
    support: '14 hari',
    parts: ['depan', 'daftar', 'peta', 'wa'],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 'Rp3.500.000',
    fit: 'Untuk usaha yang perlu company profile dengan beberapa halaman.',
    includes: ['Company profile banyak halaman', 'Desain khusus dan animasi', 'SEO on-page', 'Domain, hosting, dan SSL 1 tahun'],
    time: '5–7 hari',
    revisions: '5 kali',
    support: '30 hari',
    parts: ['halaman', 'depan', 'gerak', 'cerita', 'galeri', 'seo', 'wa'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Sesuai kebutuhan',
    fit: 'Untuk aplikasi web, toko online, atau dashboard dengan alur kerja sendiri.',
    includes: ['Backend, database, dan login', 'Payment gateway', 'Desain UI/UX lengkap', 'Maintenance bulanan'],
    time: '4–8 minggu',
    revisions: 'tanpa batas',
    support: '90 hari',
    parts: ['halaman', 'depan', 'daftar', 'login', 'bayar', 'dasbor'],
  },
];

export const PROJECTS = [
  {
    id: 'digadoin',
    name: 'Digadoin',
    kind: 'Website studio digital',
    text: 'Layanan, contoh proyek, alur kerja, dan harga dalam satu alur baca.',
    image: '/portfolio/digadoin.webp',
    size: [1600, 1000],
    href: 'https://digadoin.vercel.app',
  },
  {
    id: 'ecotrack',
    name: 'EcoTrack',
    kind: 'Dashboard pabrik tekstil',
    text: 'Konsumsi listrik dan emisi karbon tiap mesin, dari pemintal sampai packing.',
    image: '/portfolio/ecotrack.webp',
    size: [627, 511],
  },
  {
    id: 'emaspedia',
    name: 'Emaspedia',
    kind: 'Website toko emas',
    text: 'Harga emas dan buyback, kalkulator, dan lokasi empat cabang dari Seturan sampai Klaten.',
    image: '/portfolio/emaspedia.webp',
    size: [1600, 1000],
    href: 'https://hiraihan.github.io/emaspedia/',
  },
];

export const STEPS = [
  { id: 'konsultasi', name: 'Konsultasi', text: 'Gratis. Anda bercerita, kami mencatat apa yang perlu ada dan apa yang tidak.' },
  { id: 'desain', name: 'Desain', text: 'Anda melihat gambar halamannya dulu dan bisa minta ubah sebelum kami menulis kode.' },
  { id: 'development', name: 'Development', text: 'Halaman dibuat dari nol, tanpa template, dan dicoba di HP, tablet, dan laptop.' },
  { id: 'tayang', name: 'Tayang', text: 'Website online di domain Anda. Kami tetap membantu setelahnya.' },
];

export const QUESTIONS = [
  { q: 'Berapa lama pengerjaannya?', a: 'Landing page 1–3 hari, company profile 5–7 hari, dan aplikasi web 4–8 minggu. Perkiraan yang lebih pasti kami berikan setelah konsultasi.' },
  { q: 'Bisa minta revisi?', a: 'Bisa. Starter 2 kali, Professional 5 kali, dan Enterprise tanpa batas. Revisi di luar itu dikenai biaya terpisah.' },
  { q: 'Domain dan hosting sudah termasuk?', a: 'Sudah, untuk tahun pertama. Starter mendapat domain dan hosting dasar. Professional dan Enterprise juga mendapat SSL.' },
  { q: 'Pakai teknologi apa?', a: 'Umumnya React, Next.js, dan Node.js. Kalau proyek Anda butuh yang lain, kami sesuaikan.' },
  { q: 'Setelah tayang, masih dibantu?', a: 'Masih. Starter 14 hari, Professional 30 hari, dan Enterprise 90 hari. Untuk jangka panjang ada paket maintenance bulanan.' },
  { q: 'Mulainya dari mana?', a: 'Isi nota di bawah atau langsung chat lewat WhatsApp. Kita jadwalkan konsultasi gratis, lalu Anda menerima proposal dan perkiraan biaya.' },
];

/** Jam kerja WIB; indeks 0 = Minggu. */
export const HOURS = [null, [9, 18], [9, 18], [9, 18], [9, 18], [9, 18], [9, 14]];
