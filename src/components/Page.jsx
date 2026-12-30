import { PARTS } from '../data/site';
import Part from '../parts/Part';
import Hanger from './Hanger';
import './Page.css';

/** Halaman contoh yang tergantung di sebelah rak. Mengeklik bagiannya mengembalikannya ke rak. */
export default function Page({ chosen, sample, slots, viewRef, frameRef, swing, bodyRef, waiting, onRemove }) {
  return (
    <Hanger className={`page${waiting ? ' is-waiting' : ''}`} nudge={14} swing={swing} bodyRef={bodyRef}>
      <div className="page-frame" ref={frameRef}>
        <p className="page-bar">{sample.address}</p>
        <div className="page-view" ref={viewRef} tabIndex={0} role="group" aria-label="Halaman contoh">
          {chosen.length < 4 && (
            <p className="page-empty">
              {chosen.length ? 'Klik bagian lain di rak untuk menambah.' : 'Halamannya masih kosong. Klik salah satu bagian di rak.'}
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
              <Part id={part.id} sample={sample} />
              <span className="slot-label">Hapus {part.label}</span>
            </button>
          ))}
        </div>
      </div>
    </Hanger>
  );
}

/** Halaman yang sama pada satu tahap pengerjaan, tanpa interaksi. */
export function PageSketch({ chosen, sample, stage }) {
  const parts = PARTS.filter((part) => chosen.includes(part.id));
  const layer = (kind) => (
    <div className={kind}>
      {parts.map((part) => (
        <Part key={part.id} id={part.id} sample={sample} />
      ))}
    </div>
  );

  return (
    <div className="page-frame sketch" aria-hidden="true">
      <p className="page-bar">{stage === 'tayang' ? sample.address : 'belum tayang'}</p>
      <div className="sketch-view">
        {stage !== 'tayang' && layer('is-draft')}
        {stage !== 'desain' && layer(stage === 'development' ? 'is-rising' : '')}
      </div>
    </div>
  );
}
