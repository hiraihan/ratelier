import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import LightSwitch from '../components/LightSwitch';
import Page from '../components/Page';
import Rack from '../components/Rack';
import Tins from '../components/Tins';
import Wordmark from '../components/Wordmark';
import { TRADES } from '../data/trades';
import { chatLink, HELLO, planFor, togglePart } from '../lib/order';
import { fly, lift } from '../lib/flight';
import { pour } from '../lib/pour';
import { NAME_LIMIT } from '../lib/share';
import { prefersStill, useSwing } from '../lib/swing';
import './Builder.css';

const DRAG_START = 7;

const inside = (rect, x, y) =>
  x > rect.left - 40 && x < rect.right + 40 && y > rect.top - 40 && y < rect.bottom + 40;

export default function Builder({ chosen, setChosen, name, setName, sample, setTrade, paint, setPaint, onPreview }) {
  const pegs = useRef({});
  const slots = useRef({});
  const viewRef = useRef(null);
  const frameRef = useRef(null);
  const pageBody = useRef(null);
  const pageSwing = useSwing(pageBody, { pull: 40, drag: 2.6, max: 3 });
  const dragged = useRef(false);
  const stopDrag = useRef(null);
  const [waiting, setWaiting] = useState(false);
  const plan = planFor(chosen);

  useEffect(() => () => stopDrag.current?.(), []);

  const move = (id, from) => {
    const adding = !chosen.includes(id);
    const before = new Map(
      Object.entries(slots.current)
        .filter(([, slot]) => slot)
        .map(([key, slot]) => [key, slot.getBoundingClientRect().top]),
    );
    const start = from ?? (adding ? pegs.current[id].art : slots.current[id]).getBoundingClientRect();

    flushSync(() => setChosen(togglePart(chosen, id)));

    const view = viewRef.current;
    const slot = slots.current[id];
    if (adding) view.scrollTop = slot.offsetTop - (view.clientHeight - slot.offsetHeight) / 2;
    if (prefersStill()) return;

    // Bagian lain bergeser memberi tempat, bukan melompat.
    for (const [key, element] of Object.entries(slots.current)) {
      const shift = element && before.has(key) ? before.get(key) - element.getBoundingClientRect().top : 0;
      if (shift) {
        element.animate([{ transform: `translateY(${shift}px)` }, { transform: 'none' }], {
          duration: 380,
          easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        });
      }
    }

    const peg = pegs.current[id];
    if (adding) {
      const target = slot.firstElementChild;
      fly(id, target, start, target, () => pageSwing.kick(start.left < target.getBoundingClientRect().left ? -16 : 16));
    } else {
      fly(id, peg.art.firstElementChild, start, peg.art, () => peg.swing.kick(95));
    }
  };

  /** Semua yang tergantung ikut goyang saat isinya diganti. */
  const chooseTrade = (id) => {
    setTrade(id);
    Object.values(pegs.current).forEach((peg, index) => peg?.swing.kick(index % 2 ? 64 : -64));
    pageSwing.kick(12);
  };

  const choosePaint = (id, onCover) => {
    const probe = document.querySelector(`.tins [data-cat="${id}"]`);
    pour(frameRef.current, getComputedStyle(probe).getPropertyValue('--front'), () => {
      setPaint(id);
      onCover();
    });
  };

  const toggle = (id) => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    move(id);
  };

  /** Menyeret dengan mouse. Di layar sentuh cukup diketuk, supaya halaman tetap bisa digulir. */
  const grab = (id, event) => {
    if (event.pointerType === 'touch' || event.button !== 0 || chosen.includes(id)) return;
    dragged.current = false;

    const { art, swing } = pegs.current[id];
    const home = art.getBoundingClientRect();
    const origin = { x: event.clientX, y: event.clientY };
    const pointer = { ...origin };
    let layer = null;
    let lean = 0;
    let frame = 0;
    let previous = origin.x;

    const follow = () => {
      lean += ((pointer.x - previous) * 1.6 - lean) * 0.18;
      previous = pointer.x;
      const tilt = prefersStill() ? 0 : Math.max(-18, Math.min(18, lean));
      layer.style.transform = `translate(${pointer.x - origin.x}px, ${pointer.y - origin.y}px) rotate(${tilt}deg)`;
      frame = requestAnimationFrame(follow);
    };

    const onMove = (next) => {
      pointer.x = next.clientX;
      pointer.y = next.clientY;
      if (layer || Math.hypot(pointer.x - origin.x, pointer.y - origin.y) < DRAG_START) return;
      dragged.current = true;
      layer = lift(art.firstElementChild, home);
      layer.style.transformOrigin = `${origin.x - home.left}px ${origin.y - home.top}px`;
      art.parentElement.style.visibility = 'hidden';
      document.documentElement.classList.add('is-dragging');
      setWaiting(true);
      frame = requestAnimationFrame(follow);
    };

    const stop = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', stop);
      stopDrag.current = null;
      if (!layer) return;
      cancelAnimationFrame(frame);
      layer.remove();
      art.parentElement.style.visibility = '';
      document.documentElement.classList.remove('is-dragging');
      setWaiting(false);
      // Klik penutup seretan datang sesudah ini; klik berikutnya harus kembali normal.
      window.setTimeout(() => {
        dragged.current = false;
      }, 0);
    };

    const onUp = (end) => {
      const wasDragging = Boolean(layer);
      const from = {
        left: home.left + end.clientX - origin.x,
        top: home.top + end.clientY - origin.y,
        width: home.width,
      };
      stop();
      if (!wasDragging) return;
      if (inside(frameRef.current.getBoundingClientRect(), end.clientX, end.clientY)) move(id, from);
      else fly(id, art.firstElementChild, from, art, () => swing.kick(from.left > home.left ? 90 : -90));
    };

    stopDrag.current = stop;
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', stop);
  };

  return (
    <section className="builder" aria-labelledby="builder-title">
      <div className="wrap">
        <Wordmark />
        <div className="builder-grid">
          <div id="depan" className="hero">
            <h1 id="builder-title">
              Website untuk usaha Anda, <span>mulai Rp800.000</span>
            </h1>
            <p>Pilih isinya dari rak, lihat contohnya langsung tersusun, lalu kirim notanya lewat WhatsApp.</p>
            <div className="hero-actions">
              <a className="hero-go" href="#rak">
                Pilih isi websitenya
              </a>
              <a className="hero-chat" href={chatLink(HELLO)} target="_blank" rel="noopener noreferrer">
                Tanya dulu di WhatsApp
              </a>
            </div>
            <LightSwitch />
          </div>

          <div className="builder-page">
            <Page
              chosen={chosen}
              sample={sample}
              slots={slots}
              viewRef={viewRef}
              frameRef={frameRef}
              swing={pageSwing}
              bodyRef={pageBody}
              waiting={waiting}
              onRemove={(id) => move(id)}
            />
            <div className="page-tools">
              <Tins paint={paint} onPick={choosePaint} />
              <button type="button" className="try" disabled={!plan} onClick={() => onPreview(frameRef.current)}>
                Coba websitenya
              </button>
            </div>
            <a className="price-tag" href="#nota">
              <span className="price-tag-text" aria-live="polite">
                <b>{plan ? plan.price : 'Belum ada harga'}</b>
                <span>{plan ? `Paket ${plan.name}, ${plan.time}` : 'Pilih bagiannya dulu'}</span>
              </span>
              <span className="price-tag-go">Pesan</span>
            </a>
          </div>

          <section id="rak" className="builder-rack" aria-labelledby="rack-title">
            <h2 id="rack-title">Pilih isinya</h2>
            <p className="builder-hint">Paketnya mengikuti bagian paling lengkap yang Anda ambil.</p>
            <div className="builder-shop">
              <fieldset className="trades">
                <legend>Jenis usaha</legend>
                {TRADES.map((trade) => (
                  <label key={trade.id}>
                    <input
                      type="radio"
                      name="usaha"
                      value={trade.id}
                      checked={sample.trade.id === trade.id}
                      onChange={() => chooseTrade(trade.id)}
                    />
                    <span>{trade.label}</span>
                  </label>
                ))}
              </fieldset>
              <label className="builder-name">
                <span>Nama usaha</span>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={sample.trade.shop}
                  maxLength={NAME_LIMIT}
                  autoComplete="organization"
                />
              </label>
            </div>
            <Rack chosen={chosen} sample={sample} pegs={pegs} onToggle={toggle} onGrab={grab} />
          </section>
        </div>
      </div>
    </section>
  );
}
