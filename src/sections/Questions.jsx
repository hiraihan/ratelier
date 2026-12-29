import { QUESTIONS } from '../data/site';
import './Questions.css';

export default function Questions() {
  return (
    <section id="tanya" className="questions" aria-labelledby="questions-title">
      <div className="wrap questions-grid">
        <h2 id="questions-title">Yang biasanya ditanyakan</h2>
        <div>
          {QUESTIONS.map(({ q, a }, index) => (
            <details key={q} name="tanya" open={index === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
