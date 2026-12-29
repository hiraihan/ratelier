import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Page from '../components/Page';
import Rack from '../components/Rack';
import { planFor, togglePart } from '../lib/order';
import { fly, lift } from '../lib/flight';
import { prefersStill, useSwing } from '../lib/swing';
import './Builder.css';

const DRAG_START = 7;

const inside = (rect, x, y) =>
  x > rect.left - 40 && x < rect.right + 40 && y > rect.top - 40 && y < rect.bottom + 40;

export default function Builder({ chosen, setChosen, name, setName, shopName, address }) {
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
    <section id="rak" className="builder" aria-labelledby="builder-title">
      <div className="wrap builder-grid">
        <div className="builder-intro">
          <h1 id="builder-title">
            <span>Pilih isinya. </span>
            <span>Kami buatkan websitenya.</span>
          </h1>
          <p>
            Ratelier membuat landing page, company profile, dan aplikasi web tanpa template. Satu halaman mulai
            Rp800.000, jadi dalam 1–3 hari.
          </p>
          <label className="builder-name">
            <span>Nama usaha Anda</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Toko Anda"
              maxLength={28}
              autoComplete="organization"
            />
          </label>
        </div>

        <div className="builder-rack">
          <Rack
            chosen={chosen}
            name={shopName}
            address={address}
            pegs={pegs}
            onToggle={toggle}
            onGrab={grab}
          />
        </div>

        <div className="builder-page">
          <Page
            chosen={chosen}
            name={shopName}
            address={address}
            slots={slots}
            viewRef={viewRef}
            frameRef={frameRef}
            swing={pageSwing}
            bodyRef={pageBody}
            waiting={waiting}
            onRemove={(id) => move(id)}
          />
          <a className="price-tag" href="#nota">
            <span className="price-tag-text" aria-live="polite">
              <b>{plan ? plan.price : 'Belum ada isi'}</b>
              <span>{plan ? `${plan.name}, jadi ${plan.time}` : 'Ambil satu bagian dulu'}</span>
            </span>
            <span className="price-tag-go">Isi nota</span>
          </a>
        </div>
      </div>
    </section>
  );
}
