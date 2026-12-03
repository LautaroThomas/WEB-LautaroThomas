import SectionHead from "./SectionHead";
import CountUp from "./CountUp";
import { about, experience, yearsOfExperience } from "../data/cv";
import { cvHref } from "../utils";

// Borde y brillo que siguen al mouse en las tarjetas bento
const onSpotlightMove = (e) => {
  for (const card of e.currentTarget.querySelectorAll(".bento-card")) {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - r.left}px`);
    card.style.setProperty("--y", `${e.clientY - r.top}px`);
  }
};

export default function About() {
  const [title, subtitle] = about.title;
  const activeRoles = experience.filter((j) => j.current).length;

  return (
    <section id="sobre-mi" className="section container">
      <SectionHead kicker="01 / Sobre mí" />

      <div className="about-grid">
        <h2 className="display reveal">
          {title}
          <br />
          <span className="muted">{subtitle}</span>
        </h2>

        <div className="about-text reveal">
          {about.paragraphs.map((html, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: html }} />
          ))}
          <a href={cvHref} className="link-arrow mono" download>
            Descargar CV completo ↓
          </a>
        </div>
      </div>

      <div className="bento reveal" onPointerMove={onSpotlightMove}>
        <article className="bento-card span-2">
          <p className="mono label">Experiencia</p>
          <p className="bento-number">
            <CountUp to={yearsOfExperience()} suffix="+" />
            <span className="bento-unit">años</span>
          </p>
          <p className="bento-text">
            Construyendo backends en producción: ERPs, APIs y migraciones de escritorio a .NET moderno.
          </p>
        </article>

        <article className="bento-card">
          <p className="mono label">Empresas</p>
          <p className="bento-number">
            <CountUp to={experience.length} />
          </p>
          <p className="bento-text">Desde trainee hasta contractor.</p>
        </article>

        <article className="bento-card">
          <p className="mono label">Hoy</p>
          <p className="bento-number">
            <CountUp to={activeRoles} />
          </p>
          <p className="bento-text">Proyectos activos en paralelo.</p>
        </article>

        <article className="bento-card span-2">
          <p className="mono label">Mi forma de trabajar</p>
          <pre className="code-card">
            <code>
              <span className="c">{"// cada día"}</span>
              {"\n"}
              <span className="k">while</span>
              {" (proyecto.EnCurso)\n{\n    Entender();\n    Construir();\n    Mejorar();\n}"}
            </code>
          </pre>
        </article>

        <article className="bento-card span-2">
          <p className="mono label">Stack de todos los días</p>
          <ul className="chips mono">
            {about.dailyStack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <p className="bento-text bento-foot">
            <span className="dot" /> Ing. en Informática · UNLaM
          </p>
        </article>
      </div>
    </section>
  );
}
