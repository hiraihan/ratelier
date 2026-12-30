import { useEffect, useRef, useState } from 'react';
import { chatLink, HELLO } from '../lib/order';
import { useSwing } from '../lib/swing';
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

/** Bagian halaman yang sedang melewati tengah layar. */
function useCurrentSection() {
  const [current, setCurrent] = useState('rak');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    for (const section of document.querySelectorAll('main > section[id]')) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return current;
}

/** Benda yang tergantung di navbar ikut terayun saat halaman digulir. */
function useScrollSway(swing, active, strength) {
  useEffect(() => {
    if (!active) return undefined;
    let last = window.scrollY;
    const sway = () => {
      const moved = window.scrollY - last;
      last = window.scrollY;
      swing.kick(Math.max(-40, Math.min(40, moved * strength)));
    };
    window.addEventListener('scroll', sway, { passive: true });
    return () => window.removeEventListener('scroll', sway);
  }, [swing, active, strength]);
}

function Brand() {
  const ref = useRef(null);
  const swing = useSwing(ref, { pull: 90, drag: 3.4, max: 5 });
  useScrollSway(swing, true, 0.35);

  return (
    <a className="brand" href="#rak">
      <span ref={ref}>Ratelier</span>
    </a>
  );
}

function NavLink({ href, label, current }) {
  const ref = useRef(null);
  const swing = useSwing(ref, { pull: 110, drag: 3.6, max: 9 });
  useScrollSway(swing, current, -0.7);

  useEffect(() => {
    if (current) swing.kick(110);
  }, [current, swing]);

  return (
    <a href={href} aria-current={current ? 'location' : undefined}>
      <span ref={ref}>{label}</span>
    </a>
  );
}

export default function Header() {
  const current = useCurrentSection();
  const [open, setOpen] = useState(false);
  const closeMenu = () => document.getElementById('menu').hidePopover();

  return (
    <header className="header">
      <div className="wrap header-row">
        <Brand />
        <nav className="header-links" aria-label="Utama">
          {LINKS.map(([href, label]) => (
            <NavLink key={href} href={href} label={label} current={href === `#${current}`} />
          ))}
        </nav>
        <LightSwitch />
        <a className="header-chat" href={chatLink(HELLO)} target="_blank" rel="noopener noreferrer">
          Chat WhatsApp
        </a>
        <button type="button" className="menu-button" popoverTarget="menu">
          {open ? 'Tutup' : 'Menu'}
        </button>
        <nav
          id="menu"
          className="menu"
          popover="auto"
          aria-label="Menu"
          onToggle={(event) => setOpen(event.newState === 'open')}
        >
          {[...LINKS, ['#nota', 'Pesan']].map(([href, label]) => (
            <a key={href} href={href} aria-current={href === `#${current}` ? 'location' : undefined} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="menu-chat" href={chatLink(HELLO)} target="_blank" rel="noopener noreferrer">
            Chat WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
