import { useState } from 'react';
import './LightSwitch.css';

/** Saklar di dinding toko. Mematikannya mengganti seluruh halaman ke warna malam. */
export default function LightSwitch() {
  const [on, setOn] = useState(() => document.documentElement.dataset.theme !== 'dark');

  const flip = () => {
    const theme = on ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('ratelier-theme', theme);
    } catch {
      // Penyimpanan bisa diblokir; saklarnya tetap berfungsi untuk kunjungan ini.
    }
    setOn(!on);
  };

  return (
    <button type="button" className="light-switch" role="switch" aria-checked={on} aria-label="Lampu" onClick={flip}>
      <span />
    </button>
  );
}
