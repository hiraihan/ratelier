import Hanger from '../components/Hanger';
import { PARTS, PROJECTS } from '../data/site';
import { inSentence } from '../lib/order';
import './Works.css';

const labels = (ids) =>
  PARTS.filter((part) => ids.includes(part.id))
    .map((part) => inSentence(part.label))
    .join(', ');

export default function Works({ onPick }) {
  return (
    <section id="karya" className="works" aria-labelledby="works-title">
      <div className="wrap works-wall">
        <h2 id="works-title">Yang sudah kami kerjakan</h2>
        {PROJECTS.map((project, index) => (
          <article key={project.id} className={`work work-${project.id}`}>
            <Hanger nudge={index % 2 ? 20 : -20} delay={index * 60}>
              <img
                src={project.image}
                alt={`Tampilan ${project.name}`}
                width={project.size[0]}
                height={project.size[1]}
                loading="lazy"
                draggable="false"
              />
            </Hanger>
            <h3>{project.name}</h3>
            <p>
              <b>{project.kind}.</b> {project.text}
            </p>
            <p className="work-parts">Bagian yang dipakai: {labels(project.parts)}</p>
            <a href="#rak" onClick={() => onPick(project.parts)}>
              Pakai isi yang sama
            </a>
            {project.href && (
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                Buka websitenya
              </a>
            )}
          </article>
        ))}
        <a className="work work-next" href="#nota">
          <span className="hanger-nail" aria-hidden="true" />
          <span>Mau dibuatkan juga?</span>
        </a>
      </div>
    </section>
  );
}
