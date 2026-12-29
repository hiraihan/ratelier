import Hanger from '../components/Hanger';
import { PageSketch } from '../components/Page';
import { FIRST_PARTS, PARTS, STEPS } from '../data/site';
import { planFor } from '../lib/order';
import './Process.css';

export default function Process({ chosen, shopName, address }) {
  const shown = chosen.length ? chosen : FIRST_PARTS;
  const plan = planFor(shown);
  const notes = PARTS.filter((part) => shown.includes(part.id));

  return (
    <section id="cara-kerja" className="process" aria-labelledby="process-title">
      <div className="wrap">
        <h2 id="process-title">Halaman yang sama, empat tahap</h2>
        <ol className="process-steps">
          {STEPS.map((step, index) => (
            <li key={step.id}>
              <Hanger nudge={index % 2 ? 26 : -26} delay={index * 70}>
                {step.id === 'konsultasi' ? (
                  <div className="process-note" aria-hidden="true">
                    <p>{shopName}, perlu:</p>
                    {notes.slice(0, 8).map((part) => (
                      <p key={part.id}>– {part.label.toLowerCase()}</p>
                    ))}
                    {notes.length > 8 && <p>+ {notes.length - 8} lagi</p>}
                  </div>
                ) : (
                  <PageSketch chosen={shown} name={shopName} address={address} stage={step.id} />
                )}
              </Hanger>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="process-time">
          Untuk isi seperti ini, pengerjaannya sekitar <b>{plan.time}</b> dan kami bantu selama <b>{plan.support}</b>{' '}
          setelah tayang.
        </p>
      </div>
    </section>
  );
}
