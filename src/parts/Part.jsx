import './Part.css';

/**
 * Gambar tiap bagian website. Semua ukuran memakai em yang dihitung dari lebar wadah
 * (36em = lebar penuh), jadi gambar yang sama dipakai di dinding, di halaman, dan saat terbang.
 */
const ART = {
  halaman: () => (
    <>
      <i>Beranda</i>
      <i>Produk</i>
      <i>Cerita</i>
      <i>Kontak</i>
    </>
  ),
  depan: ({ name }) => (
    <>
      <b className={name.length > 20 ? 'is-long' : name.length > 12 ? 'is-medium' : ''}>{name}</b>
      <i className="awning" />
      <svg viewBox="0 0 36 10.4" aria-hidden="true">
        <path fill="#0e1726" d="M0 10h36v.4H0z" />
        <path fill="#fff" d="M3.5 1h18v7.6h-18z" />
        <path fill="#1d4fb8" d="M6 4.4h3.4v4.2H6zM15.6 3h3.2v5.6h-3.2z" />
        <path fill="#e5341f" d="M10.4 5.6a2 2 0 0 1 4 0v3h-4z" />
        <path fill="#0e1726" d="M25 1h7.4v9H25z" />
        <path fill="#9ad6ef" d="M26.2 2.2h5v3.6h-5z" />
        <circle cx="31" cy="7.2" r=".45" fill="#ffcb1f" />
      </svg>
    </>
  ),
  gerak: () => (
    <span>
      {[0, 1].map((n) => (
        <i key={n}>Buka hari Minggu ● Bisa antar ● Bisa pesan dulu ●&nbsp;</i>
      ))}
    </span>
  ),
  cerita: () => (
    <>
      <svg viewBox="0 0 8 8" aria-hidden="true">
        <circle cx="4" cy="4" r="4" fill="#e5341f" />
        <circle cx="4" cy="3.2" r="1.5" fill="#fff" />
        <path fill="#fff" d="M1.2 6.9a2.9 2.9 0 0 1 5.6 0A4 4 0 0 1 4 8a4 4 0 0 1-2.8-1.1Z" />
      </svg>
      <span>
        <b>Cerita kami</b>
        <i>Usaha keluarga yang masih dikerjakan sendiri, setiap hari.</i>
      </span>
    </>
  ),
  daftar: () => (
    <>
      <b>Daftar harga</b>
      {[
        ['Paket hemat', '25.000'],
        ['Paket keluarga', '60.000'],
        ['Pesanan besar', 'tanya dulu'],
      ].map(([item, price]) => (
        <i key={item}>
          <span>{item}</span>
          <span>{price}</span>
        </i>
      ))}
    </>
  ),
  galeri: () => (
    <svg viewBox="0 0 36 11.6" aria-hidden="true">
      <path fill="#1d4fb8" d="M1 1h11v9.6H1z" />
      <path fill="#fff" d="M3.6 4h5v3.4a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2z" />
      <path fill="none" stroke="#fff" strokeWidth=".7" d="M8.6 5h.7a1.1 1.1 0 0 1 0 2.2h-.7" />
      <path fill="#e5341f" d="M12.6 1h11v9.6h-11z" />
      <path fill="#ffcb1f" d="M18.1 2.4a3 3 0 0 1 0 6 3 3 0 0 1 0-6Z" />
      <path fill="#0e1726" d="M14.6 9.2h7v.5h-7z" />
      <path fill="#9ad6ef" d="M24.2 1h11v9.6h-11z" />
      <path fill="#0e1726" d="M27 5h5.4v4H27z" />
      <path fill="#ffcb1f" d="M29.3 5h.9v4h-.9zM27 6.6h5.4v.8H27zM29.7 5c-2.4-3-3.6-.2 0 0 3.6-.2 2.4-3 0 0Z" />
    </svg>
  ),
  login: () => (
    <>
      <b>Masuk ke akun</b>
      <i>nama@email.com</i>
      <i>••••••••</i>
      <u>Masuk</u>
    </>
  ),
  bayar: () => (
    <>
      <span>
        <i>2 barang di keranjang</i>
        <b>Rp85.000</b>
        <u>Bayar</u>
      </span>
      <svg viewBox="0 0 9 9" aria-hidden="true">
        <path fill="#fff" d="M0 0h9v9H0z" />
        <path
          fill="#0e1726"
          d="M1 1h2.5v2.5H1zM5.5 1H8v2.5H5.5zM1 5.5h2.5V8H1zM4.1 1h.8v1.6h-.8zM4.1 3.6h1.6v.8H4.1zM6.6 4.2H8v.8H6.6zM5 5.4h1v1H5zM6.9 6h1.1v1H6.9zM4.2 7h1.3v1H4.2zM6.2 7.4H7V8h-.8z"
        />
        <path fill="#fff" d="M1.7 1.7h1.1v1.1H1.7zM6.2 1.7h1.1v1.1H6.2zM1.7 6.2h1.1v1.1H1.7z" />
      </svg>
    </>
  ),
  dasbor: () => (
    <>
      <b>Pesanan minggu ini</b>
      <span>
        {[38, 52, 44, 60, 72, 100, 88].map((height, day) => (
          <i key={day} style={{ height: `${height}%` }} />
        ))}
      </span>
      <u>
        {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((day) => (
          <i key={day}>{day}</i>
        ))}
      </u>
    </>
  ),
  peta: () => (
    <>
      <svg viewBox="0 0 36 13" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path fill="#cfe9d3" d="M0 0h36v13H0z" />
        <path fill="#9ad6ef" d="M27 0c-2 4 3 6 1 13h8V0z" />
        <path fill="none" stroke="#fff" strokeWidth="1.3" d="M-1 9.5 37 4.5M8-1l4 15M20-1l1 15M-1 3l10-1" />
        <path fill="#e5341f" d="M17 1.4a3 3 0 0 1 3 3c0 2.1-3 5-3 5s-3-2.9-3-5a3 3 0 0 1 3-3Z" />
        <circle cx="17" cy="4.4" r="1.1" fill="#fff" />
      </svg>
      <b>Buka 08.00–21.00</b>
    </>
  ),
  seo: ({ name, address }) => (
    <>
      <span>
        <svg viewBox="0 0 10 10" aria-hidden="true">
          <circle cx="4.2" cy="4.2" r="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path stroke="currentColor" strokeWidth="1.2" d="m6.5 6.5 2.7 2.7" />
        </svg>
        {name.toLowerCase()}
      </span>
      <i>{address}</i>
      <b>{name}: harga dan jam buka</b>
    </>
  ),
  wa: () => (
    <span>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 1.5A10.4 10.4 0 0 0 3 17.1L1.5 22.5l5.5-1.4A10.4 10.4 0 1 0 12 1.5Zm-3.9 5c.3 0 .6 0 .8.5l1 2.3c.1.3 0 .6-.1.8l-.8 1c.8 1.5 2 2.6 3.6 3.3l1-1.2c.2-.3.5-.3.8-.2l2.2 1c.4.2.5.4.5.7-.1 1.5-1.3 2.5-2.7 2.5-3.9-.2-8.3-4.4-8.4-8.2 0-1.4 1-2.5 2.1-2.5Z"
        />
      </svg>
      Pesan lewat WhatsApp
    </span>
  ),
};

export default function Part({ id, name = 'Toko Anda', address = 'tokoanda.com', shade = false }) {
  return (
    <span className="part" aria-hidden="true">
      <span className={`art art-${id}${shade ? ' is-shade' : ''}`}>{ART[id]({ name, address })}</span>
    </span>
  );
}
