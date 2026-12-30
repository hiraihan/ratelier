import { useEffect, useState } from 'react';
import './Header.css';

/** Lidah awning. Nama pendeknya dipakai di HP, saat keenamnya berbagi satu baris. */
const FLAPS = [
  { id: 'rak', label: 'Pilih isi', short: 'Pilih' },
  { id: 'karya', label: 'Karya' },
  { id: 'cara-kerja', label: 'Cara kerja', short: 'Cara' },
  { id: 'harga', label: 'Harga' },
  { id: 'tanya', label: 'Tanya jawab', short: 'Tanya' },
  { id: 'nota', label: 'Nota' },
];

/** Bagian halaman yang sedang dibaca. Garisnya di dua pertiga layar, karena di HP rak berada di bawah halaman contoh. */
function useCurrentSection() {
  const [current, setCurrent] = useState('depan');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: '-64% 0px -35% 0px' },
    );
    for (const id of ['depan', ...FLAPS.map((flap) => flap.id)]) observer.observe(document.getElementById(id));
    return () => observer.disconnect();
  }, []);

  return current;
}

/** Awning toko sekaligus menu: tiap lidah berwarna sama dengan bagian yang ditujunya. */
export default function Header({ count }) {
  const current = useCurrentSection();

  return (
    <header className="canopy">
      <nav aria-label="Utama">
        <a className={`flap flap-brand${current === 'depan' ? '' : ' is-open'}`} href="#top" aria-label="Ratelier, ke atas">
          <span aria-hidden="true">
            R<i>atelier</i>
          </span>
        </a>
        {FLAPS.map(({ id, label, short = label }) => (
          <a key={id} className={`flap flap-${id}`} href={`#${id}`} aria-current={current === id ? 'location' : undefined}>
            <span className="flap-long">{label}</span>
            <span className="flap-short">{short}</span>
            {id === 'nota' && (
              <b key={count} className="flap-count">
                {count}
                <span className="hidden-text"> bagian</span>
              </b>
            )}
          </a>
        ))}
      </nav>
    </header>
  );
}
