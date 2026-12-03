import SectionHead from "./SectionHead";
import ProjectCard from "./ProjectCard";
import { profile, projects } from "../data/cv";

export default function Projects() {
  return (
    <section id="proyectos" className="section container">
      <SectionHead kicker="03 / Proyectos">
        <a href={profile.github} className="mono link-sm" target="_blank" rel="noopener noreferrer">
          Todo en GitHub ↗
        </a>
      </SectionHead>

      <h2 className="display reveal">
        Menos charla.
        <br />
        <span className="muted">
          Más commits<span className="accent-dot">.</span>
        </span>
      </h2>
      <p className="projects-intro reveal">
        Trabajos para clientes y proyectos en curso: de webs para negocios locales a una app de escritorio
        para una plataforma de IA.
      </p>

      <div className="project-grid">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} total={projects.length} />
        ))}
      </div>
    </section>
  );
}
