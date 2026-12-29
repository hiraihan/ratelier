import { useRef } from 'react';
import { useHangIn, useSwing } from '../lib/swing';
import './Hanger.css';

/** Paku, tali berbentuk V, dan benda yang berayun di bawahnya. */
export default function Hanger({ children, className = '', nudge = 40, delay = 0, swing: given, bodyRef, ...rest }) {
  const ownRef = useRef(null);
  const ref = bodyRef ?? ownRef;
  const own = useSwing(ref, { pull: 42, drag: 2, max: 7 });
  const swing = given ?? own;
  useHangIn(ref, swing, nudge, delay);

  return (
    <div
      className={`hanger ${className}`}
      onPointerMove={(event) => event.pointerType === 'mouse' && swing.kick(event.movementX * 0.55)}
      {...rest}
    >
      <span className="hanger-nail" aria-hidden="true" />
      <div className="hanger-body" ref={ref}>
        <svg className="hanger-string" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 0 5 100M50 0l45 100" />
        </svg>
        {children}
      </div>
    </div>
  );
}
