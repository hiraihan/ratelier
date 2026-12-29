import { PARTS } from '../data/site';
import Part from '../parts/Part';
import Hanger from './Hanger';
import './Page.css';

/** Halaman contoh yang tergantung di sebelah rak. Mengeklik bagiannya mengembalikannya ke rak. */
export default function Page({ chosen, name, address, slots, viewRef, frameRef, swing, bodyRef, waiting, onRemove }) {
  return (
    <Hanger className={`page${waiting ? ' is-waiting' : ''}`} nudge={14} swing={swing} bodyRef={bodyRef}>
      <div className="page-frame" ref={frameRef}>
        <p className="page-bar">{address}</p>
        <div className="page-view" ref={viewRef} tabIndex={0} role="group" aria-label="Halaman contoh">
          {chosen.length < 4 && (
            <p className="page-empty">
              {chosen.length ? 'Masih ada tempat. Ambil lagi dari rak.' : 'Masih kosong. Ambil satu bagian dari rak.'}
            </p>
          )}
          {PARTS.filter((part) => chosen.includes(part.id)).map((part) => (
            <button
              key={part.id}
              type="button"
              className={`slot slot-${part.id}`}
              ref={(element) => {
                slots.current[part.id] = element;
              }}
              onClick={() => onRemove(part.id)}
            >
              <Part id={part.id} name={name} address={address} />
              <span className="slot-label">Lepas {part.label}</span>
            </button>
          ))}
        </div>
      </div>
    </Hanger>
  );
}

/** Halaman yang sama pada satu tahap pengerjaan, tanpa interaksi. */
export function PageSketch({ chosen, name, address, stage }) {
  const parts = PARTS.filter((part) => chosen.includes(part.id));
  const built = stage === 'development' ? Math.ceil(parts.length / 2) : parts.length;

  return (
    <div className="page-frame sketch" aria-hidden="true">
      <p className="page-bar">{stage === 'tayang' ? address : 'belum tayang'}</p>
      <div className="sketch-view">
        {parts.map((part, index) => (
          <div key={part.id} className={stage === 'desain' || index >= built ? 'is-draft' : ''}>
            <Part id={part.id} name={name} address={address} />
          </div>
        ))}
      </div>
    </div>
  );
}
