import { useRef } from 'react';
import { PARTS, PLANS, RAILS } from '../data/site';
import { useHangIn, useSwing } from '../lib/swing';
import Part from '../parts/Part';
import './Rack.css';

const partOf = (id) => PARTS.find((part) => part.id === id);
const planOf = (part) => PLANS.find((plan) => plan.id === part.plan);

function Peg({ id, index, taken, name, address, register, onToggle, onGrab }) {
  const part = partOf(id);
  const bodyRef = useRef(null);
  const artRef = useRef(null);
  const swing = useSwing(bodyRef);
  useHangIn(bodyRef, swing, index % 2 ? 55 : -55, index * 45);

  return (
    <li className={`peg peg-${part.plan}${taken ? ' is-taken' : ''}`}>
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
          <Part id={id} name={name} address={address} shade />
          <span className="peg-body" ref={bodyRef}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M50 0 6 100M50 0l44 100" />
            </svg>
            <span className="peg-art" ref={artRef}>
              <Part id={id} name={name} address={address} />
            </span>
          </span>
        </span>
        <span className="peg-label">
          {part.label}
          <small>{taken ? 'Terpasang' : planOf(part).name}</small>
        </span>
      </button>
    </li>
  );
}

export default function Rack({ chosen, name, address, pegs, onToggle, onGrab }) {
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
      {RAILS.map((rail, row) => (
        <ul key={rail.join()} aria-label={`Rak ${row + 1}`}>
          {rail.map((id, column) => (
            <Peg
              key={id}
              id={id}
              index={row * 4 + column}
              taken={chosen.includes(id)}
              name={name}
              address={address}
              register={(key, value) => {
                pegs.current[key] = value;
              }}
              onToggle={onToggle}
              onGrab={onGrab}
            />
          ))}
        </ul>
      ))}
    </div>
  );
}
