import { useState } from 'react';
import { PAINTS } from '../data/trades';
import './Tins.css';

/** Kaleng cat di papan kecil bawah halaman. Kuasnya ada di kaleng yang sedang dipakai. */
export default function Tins({ paint, onPick }) {
  // Kuas pindah seketika, walau catnya baru berganti setelah tuangannya menutup halaman.
  const [dipped, setDipped] = useState(null);

  const pick = (id) => {
    setDipped(id);
    onPick(id, () => setDipped(null));
  };

  return (
    <fieldset className="tins">
      <legend className="hidden-text">Ganti cat</legend>
      {PAINTS.map(({ id, label }) => (
        <label key={id} data-cat={id} title={label}>
          <input type="radio" name="cat" value={id} aria-label={label} checked={(dipped ?? paint) === id} onChange={() => pick(id)} />
          <svg viewBox="0 0 28 30" aria-hidden="true">
            <path className="tin-brush" d="M15 8 20-9l3 1-5 16z" />
            <path className="tin-body" d="M3.5 9v16.6c0 1.7 4.7 3 10.5 3s10.5-1.3 10.5-3V9z" />
            <path
              className="tin-paint"
              d="M3.5 9c0-1.8 4.7-3.2 10.5-3.2S24.5 7.2 24.5 9v9a1.7 1.7 0 0 1-3.4 0v-3.5a1.5 1.5 0 0 0-3 0V22a1.7 1.7 0 0 1-3.4 0v-7c0-2-2.7-1.7-2.7.2v1.2a1.6 1.6 0 0 1-3.2 0V15c0-2.2-5.3-2-5.3-6z"
            />
          </svg>
        </label>
      ))}
    </fieldset>
  );
}
