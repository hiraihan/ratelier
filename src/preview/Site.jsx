import { useRef, useState } from 'react';
import { HOURS, PARTS } from '../data/site';
import { clock, rupiah } from '../data/trades';
import { openStatus } from '../lib/order';
import Good from '../parts/Good';
import Part from '../parts/Part';
import './Site.css';

const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const USUAL = [12, 16, 14, 19, 23, 31, 28];
const TONES = ['action', 'accent', 'ice'];

/** Hari ini menurut WIB, 0 = Senin. */
const today = () => (new Date(Date.now() + 7 * 3600 * 1000).getUTCDay() + 6) % 7;

/** Website contoh yang bisa dipakai: keranjang, pembayaran, dan dashboard-nya saling terhubung. */
export default function Site({ chosen, sample }) {
  const { name, address, trade } = sample;
  const root = useRef(null);
  const [cart, setCart] = useState([1, 0, 0]);
  const [step, setStep] = useState('keranjang');
  const [orders, setOrders] = useState(0);
  const [member, setMember] = useState(false);
  const [chat, setChat] = useState(false);

  const has = (id) => chosen.includes(id);
  const count = cart.reduce((sum, amount) => sum + amount, 0);
  const total = cart.reduce((sum, amount, index) => sum + amount * trade.items[index][1], 0);
  const basket = trade.items
    .map(([item], index) => (cart[index] ? `${cart[index]} ${item.toLowerCase()}` : ''))
    .filter(Boolean)
    .join(', ');
  const isOpen = openStatus(HOURS.map(() => trade.hours));

  const add = (index, amount) => {
    setCart((old) => old.map((value, item) => (item === index ? Math.max(0, Math.min(9, value + amount)) : value)));
    setStep('keranjang');
  };

  const pay = () => {
    setOrders((old) => old + 1);
    setCart([0, 0, 0]);
    setStep('lunas');
  };

  const goTo = (id) =>
    root.current.querySelector(`[data-part="${id}"]`).scrollIntoView({ behavior: 'smooth', block: 'start' });

  const SECTIONS = {
    halaman: () => (
      <nav aria-label={`Halaman ${name}`}>
        <b>{name}</b>
        {[
          ['depan', 'Beranda'],
          [has('daftar') ? 'daftar' : 'galeri', trade.list.split(' ')[0]],
          ['cerita', 'Cerita'],
          ['peta', 'Kontak'],
        ]
          .filter(([id]) => has(id))
          .map(([id, label]) => (
            <button key={id} type="button" onClick={() => goTo(id)}>
              {label}
            </button>
          ))}
      </nav>
    ),
    depan: () => (
      <>
        <h2>{name}</h2>
        <p>{trade.promise}</p>
        <div className="site-shop" aria-hidden="true">
          <i className="site-awning" />
          <div className="site-window">
            {trade.goods.map((good) => (
              <Good key={good} id={good} />
            ))}
          </div>
          <div className="site-door">
            <span>{isOpen ? 'Buka' : 'Tutup'}</span>
          </div>
        </div>
      </>
    ),
    gerak: () => (
      <div className="site-run" aria-hidden="true">
        {[0, 1, 2, 3].map((n) => (
          <span key={n}>{trade.ticker.map((line) => `${line} ● `).join('')}&nbsp;</span>
        ))}
      </div>
    ),
    cerita: () => (
      <>
        <h3>Cerita kami</h3>
        <p>{trade.story}</p>
      </>
    ),
    daftar: () => (
      <>
        <h3>{trade.list}</h3>
        <ul>
          {trade.items.map(([item, price], index) => (
            <li key={item}>
              <span>{item}</span>
              <span className="site-price">Rp{rupiah(price)}</span>
              {has('bayar') && (
                <span className="site-amount">
                  <button type="button" aria-label={`Kurangi ${item}`} onClick={() => add(index, -1)}>
                    −
                  </button>
                  <output aria-label={`Jumlah ${item}`}>{cart[index]}</output>
                  <button type="button" aria-label={`Tambah ${item}`} onClick={() => add(index, 1)}>
                    +
                  </button>
                </span>
              )}
            </li>
          ))}
        </ul>
      </>
    ),
    galeri: () => (
      <ul aria-label="Galeri foto">
        {trade.items.map(([item], index) => (
          <li key={item} className={`on-${TONES[index]}`}>
            <Good id={trade.goods[index]} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ),
    login: () =>
      member ? (
        <>
          <h3>Selamat datang kembali</h3>
          <p>
            Pesanan terakhir Anda: {trade.items[1][0].toLowerCase()}.
          </p>
          <button type="button" className="site-button" onClick={() => setMember(false)}>
            Keluar
          </button>
        </>
      ) : (
        <>
          <h3>Akun pelanggan</h3>
          <p>Pelanggan bisa melihat pesanan lama dan memesan ulang.</p>
          <button type="button" className="site-button" onClick={() => setMember(true)}>
            Coba masuk
          </button>
        </>
      ),
    bayar: () => (
      <>
        <div>
          <h3>{step === 'lunas' ? 'Lunas' : `Rp${rupiah(total)}`}</h3>
          <p role="status">
            {step === 'lunas' && (has('dasbor') ? 'Pesanannya sudah masuk ke dashboard.' : 'Pesanannya sudah masuk.')}
            {step === 'qr' && 'QR contoh, tidak bisa dipakai membayar.'}
            {step === 'keranjang' && (count ? `Keranjang: ${basket}` : 'Keranjangnya masih kosong.')}
          </p>
          {step === 'keranjang' && (
            <button
              type="button"
              className="site-button"
              onClick={() => (count ? setStep('qr') : add(0, 1))}
            >
              {count ? 'Bayar' : `Tambah ${trade.items[0][0].toLowerCase()}`}
            </button>
          )}
          {step === 'qr' && (
            <button type="button" className="site-button" onClick={pay}>
              Anggap sudah dibayar
            </button>
          )}
          {step === 'lunas' && (
            <button type="button" className="site-button" onClick={() => add(0, 1)}>
              Pesan lagi
            </button>
          )}
        </div>
        {step === 'qr' && (
          <svg className="site-qr" viewBox="0 0 9 9" aria-hidden="true">
            <path fill="#fff" d="M0 0h9v9H0z" />
            <path
              fill="#0e1726"
              d="M1 1h2.5v2.5H1zM5.5 1H8v2.5H5.5zM1 5.5h2.5V8H1zM4.1 1h.8v1.6h-.8zM4.1 3.6h1.6v.8H4.1zM6.6 4.2H8v.8H6.6zM5 5.4h1v1H5zM6.9 6h1.1v1H6.9zM4.2 7h1.3v1H4.2zM6.2 7.4H7V8h-.8z"
            />
            <path fill="#fff" d="M1.7 1.7h1.1v1.1H1.7zM6.2 1.7h1.1v1.1H6.2zM1.7 6.2h1.1v1.1H1.7z" />
          </svg>
        )}
      </>
    ),
    dasbor: () => (
      <>
        <h3>Pesanan 7 hari terakhir</h3>
        <p>Hanya Anda yang bisa membuka halaman ini.</p>
        <ol>
          {DAYS.map((_, index) => {
            const day = (today() + 1 + index) % 7;
            const now = index === 6;
            const value = USUAL[day] + (now ? orders : 0);
            return (
              <li key={DAYS[day]} className={now ? 'is-today' : ''}>
                <b>{value}</b>
                <i style={{ height: `${value * 0.28}rem` }} />
                <span>{now ? 'Hari ini' : DAYS[day]}</span>
              </li>
            );
          })}
        </ol>
        {orders > 0 && (
          <p className="site-hand" role="status">
            +{orders} dari pembayaran tadi
          </p>
        )}
      </>
    ),
    peta: () => (
      <>
        <Part id="peta" sample={sample} />
        <div>
          <h3>{isOpen ? 'Sekarang buka' : 'Sekarang tutup'}</h3>
          <p>Buka tiap hari, {clock(trade.hours)} WIB.</p>
        </div>
      </>
    ),
    seo: () => (
      <>
        <p>Di hasil pencarian Google, tampilnya kira-kira begini:</p>
        <div>
          <span>{address}</span>
          <h3>
            {name}: {trade.list.toLowerCase()} dan jam buka
          </h3>
          <p>
            {trade.promise} Buka tiap hari {clock(trade.hours)}.
          </p>
        </div>
      </>
    ),
    wa: () => (
      <>
        {chat && (
          <div className="site-chat" role="status">
            <p>
              Halo {name}, {basket ? `saya ${trade.ask} ${basket}.` : 'hari ini buka sampai jam berapa?'}
            </p>
            <small>Di website Anda nanti, pesan ini masuk ke nomor WhatsApp Anda.</small>
          </div>
        )}
        <button type="button" aria-expanded={chat} onClick={() => setChat(!chat)}>
          <Part id="wa" />
          <span className="hidden-text">Pesan lewat WhatsApp</span>
        </button>
      </>
    ),
  };

  return (
    <div className="site" ref={root} tabIndex={0} role="group" aria-label={`Website contoh ${name}`}>
      {PARTS.filter((part) => has(part.id)).map((part) => (
        <section key={part.id} className={`site-${part.id}`} data-part={part.id}>
          {SECTIONS[part.id]()}
        </section>
      ))}
      <p className="site-end">
        Nama barang, harga, dan gambar di halaman ini cuma contoh. Website Anda nanti kami desain dari awal.
      </p>
    </div>
  );
}
