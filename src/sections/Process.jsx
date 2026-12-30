import Hanger from '../components/Hanger';
import { PageSketch } from '../components/Page';
import { FIRST_PARTS, PARTS, STEPS } from '../data/site';
import { inSentence, planFor } from '../lib/order';
import './Process.css';

export default function Process({ chosen, sample }) {
  const shown = chosen.length ? chosen : FIRST_PARTS;
  const plan = planFor(shown);
  const notes = PARTS.filter((part) => shown.includes(part.id));

  return (
    <section id="cara-kerja" className="process" aria-labelledby="process-title">
      <div className="wrap">
        <h2 id="process-title">Cara pengerjaannya</h2>
        <ol className="process-steps">
          {STEPS.map((step, index) => (
            <li key={step.id}>
              <Hanger nudge={index % 2 ? 26 : -26} delay={index * 70}>
                {step.id === 'konsultasi' ? (
                  <div className="process-note" aria-hidden="true">
                    <p>{sample.name} perlu:</p>
                    {notes.slice(0, 8).map((part) => (
                      <p key={part.id}>– {inSentence(part.label)}</p>
                    ))}
                    {notes.length > 8 && <p>+ {notes.length - 8} lagi</p>}
                  </div>
                ) : (
                  <PageSketch chosen={shown} sample={sample} stage={step.id} />
                )}
              </Hanger>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="process-time">
          Dengan isi yang Anda pilih sekarang, pengerjaannya <b>{plan.time}</b> dan masa dukungannya{' '}
          <b>{plan.support}</b> setelah tayang.
        </p>
      </div>
    </section>
  );
}
