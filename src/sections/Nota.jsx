import { useEffect, useRef, useState } from 'react';
import ShareButton from '../components/ShareButton';
import { HOURS, PARTS } from '../data/site';
import { chatLink, HELLO, nextOpening, openStatus, orderMessage, planFor } from '../lib/order';
import { NAME_LIMIT } from '../lib/share';
import { tearOff } from '../lib/tear';
import './Nota.css';

const today = () =>
  new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }).format(
    new Date(),
  );

function OpenNow() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className="nota-open">
      {openStatus(HOURS, now)
        ? 'Kami sedang buka dan biasanya membalas dalam 1–2 jam.'
        : `Sekarang kami tutup. Buka lagi ${nextOpening(HOURS, now)}.`}
    </p>
  );
}

export default function Nota({ chosen, name, setName, link }) {
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('idle');
  const nameRef = useRef(null);
  const sheetRef = useRef(null);
  const copied = status === 'copy';
  const plan = planFor(chosen);
  const parts = PARTS.filter((part) => chosen.includes(part.id));

  const send = (event) => {
    if (name.trim()) {
      tearOff(sheetRef.current, () => setStatus('copy'));
      return;
    }
    event.preventDefault();
    setStatus('unnamed');
    nameRef.current.focus();
  };

  return (
    <section id="nota" className="nota-section" aria-labelledby="nota-title">
      <div className="wrap nota-grid">
        <div className="nota-side">
          <h2 id="nota-title">Pesan lewat WhatsApp</h2>
          <p>
            Nota ini sudah terisi dengan bagian yang Anda pilih. Setelah tombolnya ditekan, isinya terbuka sebagai pesan di
            WhatsApp.
          </p>
          <OpenNow />
          <dl>
            <div>
              <dt>Senin–Jumat</dt>
              <dd>09.00–18.00 WIB</dd>
            </div>
            <div>
              <dt>Sabtu</dt>
              <dd>09.00–14.00 WIB</dd>
            </div>
          </dl>
          <p>
            Kalau belum tahu butuh apa,{' '}
            <a href={chatLink(HELLO)} target="_blank" rel="noopener noreferrer">
              chat kami dulu
            </a>
            . Konsultasinya gratis.
          </p>
        </div>

        <div className="nota-stack">
          <form ref={sheetRef} className={`nota${copied ? ' is-copy' : ''}`} onSubmit={(event) => event.preventDefault()}>
            {copied && (
              <p className="nota-stamp" aria-hidden="true">
                Salinan Anda
              </p>
            )}
            <header>
              <p className="nota-brand">Ratelier</p>
              <p>Pembuatan website dan aplikasi web</p>
              <p className="nota-date">{today()}</p>
            </header>

            <label className="nota-line">
              <span>Tuan/Toko</span>
              <input
                ref={nameRef}
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setStatus('idle');
                }}
                maxLength={NAME_LIMIT}
                autoComplete="organization"
                aria-invalid={status === 'unnamed'}
                aria-describedby={status === 'unnamed' ? 'nota-error' : undefined}
              />
            </label>
            {status === 'unnamed' && (
              <p id="nota-error" className="nota-error" role="alert">
                Tulis nama Anda atau nama usaha dulu.
              </p>
            )}

            <table>
              <thead>
                <tr>
                  <th scope="col">Banyaknya</th>
                  <th scope="col">Nama barang</th>
                  <th scope="col">Paket</th>
                </tr>
              </thead>
              <tbody>
                {parts.map((part) => (
                  <tr key={part.id}>
                    <td>1</td>
                    <td>{part.label}</td>
                    <td className="nota-plan">{part.plan}</td>
                  </tr>
                ))}
                {parts.length === 0 && (
                  <tr>
                    <td />
                    <td colSpan={2}>
                      <a href="#rak">Pilih isinya dulu</a>
                    </td>
                  </tr>
                )}
                {Array.from({ length: Math.max(0, 4 - parts.length) }, (_, row) => (
                  <tr key={row} aria-hidden="true">
                    <td />
                    <td />
                    <td />
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" colSpan={2}>
                    {plan ? `Paket ${plan.name}, ${plan.time}` : 'Jumlah'}
                  </th>
                  <td>{plan ? plan.price : '–'}</td>
                </tr>
              </tfoot>
            </table>

            <label className="nota-line nota-note">
              <span>Catatan</span>
              <textarea
                rows={2}
                value={note}
                onChange={(event) => {
                  setNote(event.target.value);
                  setStatus('idle');
                }}
                maxLength={600}
                placeholder="Contoh: sudah punya logo, perlu tayang bulan depan"
              />
            </label>

            <a
              className="nota-send"
              href={chatLink(orderMessage({ name: name || 'usaha saya', note, chosen, link }))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={send}
            >
              {copied ? 'Buka WhatsApp lagi' : 'Kirim lewat WhatsApp'}
            </a>
            <p className="nota-status" role="status">
              {copied && 'Pesannya sudah siap di WhatsApp. Tekan kirim di sana supaya sampai ke kami.'}
            </p>
            {copied && chosen.length > 0 && (
              <ShareButton link={link} className="nota-share">
                Salin tautan contoh websitenya
              </ShareButton>
            )}
          </form>
        </div>
      </div>

      <footer className="wrap footer">
        <p>© {new Date().getFullYear()} Ratelier</p>
        <a href="#top">Kembali ke atas</a>
      </footer>
    </section>
  );
}
