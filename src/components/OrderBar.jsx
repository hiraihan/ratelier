import { useEffect, useState } from 'react';
import './OrderBar.css';

/** Harga susunan pengunjung, terlihat selama rak, daftar harga, dan nota tidak di layar. */
export default function OrderBar({ plan }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = new Map();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) seen.set(entry.target.id, entry.isIntersecting);
      setVisible(![...seen.values()].some(Boolean));
    });
    for (const id of ['rak', 'harga', 'nota']) observer.observe(document.getElementById(id));
    return () => observer.disconnect();
  }, []);

  return (
    <aside aria-label="Pesanan Anda" hidden={!visible}>
      <a className="order-bar" href="#nota">
        <span>{plan ? `Paket ${plan.name}: ${plan.price}` : 'Belum ada yang dipilih'}</span>
        <b>Pesan</b>
      </a>
    </aside>
  );
}
