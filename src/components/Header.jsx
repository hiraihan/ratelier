import { useState } from 'react';
import { chatLink, HELLO } from '../lib/order';
import './Header.css';

const LINKS = [
  ['#karya', 'Karya'],
  ['#cara-kerja', 'Cara kerja'],
  ['#harga', 'Harga'],
  ['#tanya', 'Tanya jawab'],
];

function LightSwitch() {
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

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="#rak">
          Ratelier
        </a>
        <nav className="header-links" aria-label="Utama">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-chat" href={chatLink(HELLO)} target="_blank" rel="noopener noreferrer">
          Chat WhatsApp
        </a>
        <LightSwitch />
        <button type="button" className="menu-button" popoverTarget="menu">
          Menu
        </button>
        <nav id="menu" className="menu" popover="auto" aria-label="Menu">
          {[...LINKS, ['#nota', 'Isi nota']].map(([href, label]) => (
            <a key={href} href={href} onClick={() => document.getElementById('menu').hidePopover()}>
              {label}
            </a>
          ))}
          <a href={chatLink(HELLO)} target="_blank" rel="noopener noreferrer">
            Chat WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
