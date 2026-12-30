import { useRef } from 'react';
import { PARTS, PLANS } from '../data/site';
import { useHangIn, useSwing } from '../lib/swing';
import Part from '../parts/Part';
import './Rack.css';

/** Satu rak per paket, dari yang paling ringan. */
const SHELVES = PLANS.map((plan) => ({ plan, parts: PARTS.filter((part) => part.plan === plan.id) }));

function Peg({ part, index, taken, sample, register, onToggle, onGrab }) {
  const { id, label } = part;
  const bodyRef = useRef(null);
  const artRef = useRef(null);
  const swing = useSwing(bodyRef);
  useHangIn(bodyRef, swing, index % 2 ? 55 : -55, index * 45);

  return (
    <li className={`peg${taken ? ' is-taken' : ''}`}>
      <button
        type="button"
        aria-pressed={taken}
        ref={(element) => register(id, element && { art: artRef.current, swing })}
        onClick={() => onToggle(id)}
        onPointerDown={(event) => onGrab(id, event)}
        onPointerMove={(event) => event.pointerType === 'mouse' && swing.kick(event.movementX * 2.2)}
      >
        <span className="peg-hook" aria-hidden="true" />
        <span className="peg-place">
          <Part id={id} sample={sample} shade />
          <span className="peg-body" ref={bodyRef}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M50 0 6 100M50 0l44 100" />
            </svg>
            <span className="peg-art" ref={artRef}>
              <Part id={id} sample={sample} />
            </span>
          </span>
        </span>
        <span className="peg-label">
          {label}
          {taken && <small>Terpasang</small>}
        </span>
      </button>
    </li>
  );
}

export default function Rack({ chosen, sample, pegs, onToggle, onGrab }) {
  const scrolled = useRef(0);

  // Menggeser rak di HP membuat isinya ikut berayun.
  const handleScroll = (event) => {
    const now = event.currentTarget.scrollLeft;
    const pushed = now - scrolled.current;
    scrolled.current = now;
    for (const peg of Object.values(pegs.current)) peg?.swing.kick(-pushed * 0.9);
  };

  return (
    <div className="rack" onScroll={handleScroll}>
      {SHELVES.map(({ plan, parts }) => (
        <div key={plan.id} className="shelf">
          <h3 id={`rak-${plan.id}`}>
            {plan.name}
            <span>
              {plan.price}, {plan.time}
            </span>
          </h3>
          <ul aria-labelledby={`rak-${plan.id}`}>
            {parts.map((part, index) => (
              <Peg
                key={part.id}
                part={part}
                index={index}
                taken={chosen.includes(part.id)}
                sample={sample}
                register={(key, value) => {
                  pegs.current[key] = value;
                }}
                onToggle={onToggle}
                onGrab={onGrab}
              />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
