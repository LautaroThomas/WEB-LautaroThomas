import { profile } from "../data/cv";
import { cvHref } from "../utils";

export default function Contact() {
  return (
    <section id="contacto" className="section container contact">
      <div className="contact-icon reveal" aria-hidden="true">&gt;_</div>
      <p className="mono kicker center reveal">05 / Contacto</p>
      <h2 className="display center reveal">
        ¿Tenés un proyecto?
        <br />
        <span className="muted">
          Hablemos<span className="accent-dot">.</span>
        </span>
      </h2>
      <p className="contact-lead reveal">
        Estoy abierto a oportunidades como desarrollador backend, proyectos freelance y
        colaboraciones. Respondo rápido.
      </p>

      <div className="contact-actions reveal">
        <a href={`mailto:${profile.email}`} className="btn btn-primary">
          {profile.email} <span className="arrow">↗</span>
        </a>
      </div>

      <ul className="contact-links mono reveal">
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </li>
        <li>
          <a href={cvHref} download>CV en PDF ↓</a>
        </li>
      </ul>
    </section>
  );
}
