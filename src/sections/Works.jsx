import Hanger from '../components/Hanger';
import { PROJECTS } from '../data/site';
import './Works.css';

export default function Works() {
  return (
    <section id="karya" className="works" aria-labelledby="works-title">
      <div className="wrap works-wall">
        <h2 id="works-title">Yang sudah terpasang</h2>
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
            {project.href && (
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                Buka situsnya
              </a>
            )}
          </article>
        ))}
        <a className="work work-next" href="#nota">
          <span className="hanger-nail" aria-hidden="true" />
          <span>Paku ini masih kosong. Untuk website Anda?</span>
        </a>
      </div>
    </section>
  );
}
