import { useEffect, useRef, useState } from 'react';
import { HOURS, PARTS } from '../data/site';
import { chatLink, HELLO, openStatus, orderMessage, planFor } from '../lib/order';
import './Nota.css';

const today = () =>
  new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }).format(
    new Date(),
  );

function OpenNow() {
  const [open, setOpen] = useState(() => openStatus(HOURS));

  useEffect(() => {
    const timer = window.setInterval(() => setOpen(openStatus(HOURS)), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className="nota-open">
      {open ? 'Kami sedang buka. Biasanya dibalas dalam 1–2 jam.' : 'Kami sedang tutup. Pesan Anda dibalas saat buka lagi.'}
    </p>
  );
}

export default function Nota({ chosen, name, setName }) {
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('idle');
  const nameRef = useRef(null);
  const plan = planFor(chosen);
  const parts = PARTS.filter((part) => chosen.includes(part.id));

  const send = (event) => {
    if (name.trim()) {
      setStatus('sent');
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
          <h2 id="nota-title">Kirim notanya, kita bahas di WhatsApp</h2>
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
            Belum tahu isinya?{' '}
            <a href={chatLink(HELLO)} target="_blank" rel="noopener noreferrer">
              Langsung chat saja
            </a>
            , konsultasinya gratis.
          </p>
        </div>

        <div className="nota-stack">
          <form className="nota" onSubmit={(event) => event.preventDefault()}>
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
                maxLength={28}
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
                  <th scope="col">Mulai paket</th>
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
                      <a href="#rak">Ambil isinya dari rak</a>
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
                    {plan ? `Paket ${plan.name}, jadi ${plan.time}` : 'Jumlah'}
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
                onChange={(event) => setNote(event.target.value)}
                maxLength={600}
                placeholder="Contoh: sudah punya logo, perlu tayang bulan depan"
              />
            </label>

            <a
              className="nota-send"
              href={chatLink(orderMessage({ name: name || 'usaha saya', note, chosen }))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={send}
            >
              Kirim lewat WhatsApp
            </a>
            <p className="nota-status" role="status">
              {status === 'sent' && 'WhatsApp terbuka dengan isi nota ini. Tekan kirim di sana.'}
            </p>
          </form>
        </div>
      </div>

      <footer className="wrap footer">
        <p>© {new Date().getFullYear()} Ratelier</p>
        <a href="#rak">Kembali ke rak</a>
      </footer>
    </section>
  );
}
