import { clock, rupiah, TRADES } from '../data/trades';
import Good from './Good';
import './Part.css';

/**
 * Gambar tiap bagian website. Semua ukuran memakai em yang dihitung dari lebar wadah
 * (36em = lebar penuh), jadi gambar yang sama dipakai di dinding, di halaman, dan saat terbang.
 */
const ART = {
  halaman: ({ trade }) => (
    <>
      <i>Beranda</i>
      <i>{trade.list.split(' ')[0]}</i>
      <i>Cerita</i>
      <i>Kontak</i>
    </>
  ),
  depan: ({ name, trade }) => (
    <>
      <b className={name.length > 20 ? 'is-long' : name.length > 12 ? 'is-medium' : ''}>{name}</b>
      <i className="awning" />
      <svg viewBox="0 0 36 10.4" aria-hidden="true">
        <path fill="#0e1726" d="M0 10h36v.4H0z" />
        <path fill="#fff" d="M3.5 1h19v7.6h-19z" />
        {trade.goods.map((good, index) => (
          <Good key={good} id={good} x={4.4 + index * 5.9} y="3.9" width="5.4" height="4.7" />
        ))}
        <path fill="#0e1726" d="M25 1h7.4v9H25z" />
        <path fill="#9ad6ef" d="M26.2 2.2h5v3.6h-5z" />
        <circle cx="31" cy="7.2" r=".45" fill="#fff" />
      </svg>
    </>
  ),
  gerak: ({ trade }) => (
    <span>
      {[0, 1].map((n) => (
        <i key={n}>{trade.ticker.map((line) => `${line} ● `).join('')}&nbsp;</i>
      ))}
    </span>
  ),
  cerita: ({ trade }) => (
    <>
      <svg viewBox="0 0 8 8" aria-hidden="true">
        <circle cx="4" cy="4" r="4" className="accent" />
        <circle cx="4" cy="3.2" r="1.5" fill="#fff" />
        <path fill="#fff" d="M1.2 6.9a2.9 2.9 0 0 1 5.6 0A4 4 0 0 1 4 8a4 4 0 0 1-2.8-1.1Z" />
      </svg>
      <span>
        <b>Cerita kami</b>
        <i>{trade.story}</i>
      </span>
    </>
  ),
  daftar: ({ trade }) => (
    <>
      <b>{trade.list}</b>
      {trade.items.map(([item, price]) => (
        <i key={item}>
          <span>{item}</span>
          <span>{rupiah(price)}</span>
        </i>
      ))}
    </>
  ),
  galeri: ({ trade }) => (
    <svg viewBox="0 0 36 11.6" aria-hidden="true">
      {['action', 'accent', 'ice'].map((tone, index) => (
        <g key={tone} className={`on-${tone}`}>
          <path className="tile" d={`M${1 + index * 11.6} 1h10.8v9.6H${1 + index * 11.6}z`} />
          <Good id={trade.goods[index]} x={2.6 + index * 11.6} y="2.6" width="7.6" height="6.4" />
        </g>
      ))}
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
  bayar: ({ trade }) => (
    <>
      <span>
        <i>2 barang di keranjang</i>
        <b>Rp{rupiah(trade.items[0][1] + trade.items[1][1])}</b>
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
      <b>Pesanan per hari</b>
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
  peta: ({ trade }) => (
    <>
      <svg viewBox="0 0 36 13" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path fill="#cfe9d3" d="M0 0h36v13H0z" />
        <path fill="#9ad6ef" d="M27 0c-2 4 3 6 1 13h8V0z" />
        <path fill="none" stroke="#fff" strokeWidth="1.3" d="M-1 9.5 37 4.5M8-1l4 15M20-1l1 15M-1 3l10-1" />
        <path className="accent" d="M17 1.4a3 3 0 0 1 3 3c0 2.1-3 5-3 5s-3-2.9-3-5a3 3 0 0 1 3-3Z" />
        <circle cx="17" cy="4.4" r="1.1" fill="#fff" />
      </svg>
      <b>Buka {clock(trade.hours)}</b>
    </>
  ),
  seo: ({ name, address, trade }) => (
    <>
      <span>
        <svg viewBox="0 0 10 10" aria-hidden="true">
          <circle cx="4.2" cy="4.2" r="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path stroke="currentColor" strokeWidth="1.2" d="m6.5 6.5 2.7 2.7" />
        </svg>
        {name.toLowerCase()}
      </span>
      <i>{address}</i>
      <b>{name}: {trade.list.toLowerCase()} dan jam buka</b>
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

const PLAIN = { name: TRADES[0].shop, address: '', trade: TRADES[0] };

export default function Part({ id, sample = PLAIN, shade = false }) {
  return (
    <span className="part" aria-hidden="true">
      <span className={`art art-${id}${shade ? ' is-shade' : ''}`}>{ART[id](sample)}</span>
    </span>
  );
}
