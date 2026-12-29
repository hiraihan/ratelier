import { PLANS } from '../data/site';
import './Prices.css';

export default function Prices({ plan, onPick }) {
  return (
    <section id="harga" className="prices" aria-labelledby="prices-title">
      <div className="wrap">
        <h2 id="prices-title">Daftar harga</h2>
        {PLANS.map((item) => {
          const fits = plan?.id === item.id;
          return (
            <article key={item.id} className={`price${fits ? ' is-fit' : ''}`}>
              <h3>
                <span className="price-name">{item.name}</span>
                <span className="price-dots" aria-hidden="true" />
                <span className="price-amount">
                  {item.price}
                  {fits && (
                    <svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
                      <path
                        d="M196 9C120-3 14 12 9 50c-5 41 112 46 178 41 62-5 109-22 104-50C286 10 190 3 92 16"
                      />
                    </svg>
                  )}
                </span>
              </h3>
              <div className="price-detail">
                <p className="price-fit">
                  {item.fit}
                  {fits && <em>Cocok untuk halaman yang Anda susun.</em>}
                </p>
                <ul>
                  {item.includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <dl>
                  <div>
                    <dt>Pengerjaan</dt>
                    <dd>{item.time}</dd>
                  </div>
                  <div>
                    <dt>Revisi</dt>
                    <dd>{item.revisions}</dd>
                  </div>
                  <div>
                    <dt>Dukungan</dt>
                    <dd>{item.support}</dd>
                  </div>
                </dl>
                <a href="#nota" onClick={() => onPick(item.parts)}>
                  Pilih {item.name}
                </a>
              </div>
            </article>
          );
        })}
        <p className="prices-foot">Harga bisa disesuaikan dengan isi website. Angka pastinya ada di proposal setelah konsultasi.</p>
      </div>
    </section>
  );
}
