const ICONS = {
  nodes: (
    <>
      <rect x="6" y="6" width="16" height="16" rx="4" />
      <rect x="26" y="26" width="16" height="16" rx="4" />
      <path d="M22 14h8a4 4 0 0 1 4 4v8" />
    </>
  ),
  frame: (
    <>
      <path d="M8 14V8h6M34 8h6v6M40 34v6h-6M14 40H8v-6" />
      <path d="M16 24h16" />
    </>
  ),
  chat: (
    <>
      <path d="M8 10h32a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H20l-8 7v-7H8a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z" />
      <path d="M15 19h18M15 25h11" />
    </>
  ),
};

const pad = (n) => String(n).padStart(2, "0");
const MAX_TILT = 6; // grados

// Inclinación 3D según la posición del mouse sobre la tarjeta
const onTilt = (e) => {
  if (e.pointerType !== "mouse") return; // sin inclinación al tocar en celular
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  card.style.setProperty("--rx", `${(-py * MAX_TILT).toFixed(2)}deg`);
  card.style.setProperty("--ry", `${(px * MAX_TILT).toFixed(2)}deg`);
  card.style.setProperty("--gx", `${(px + 0.5) * 100}%`);
  card.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
};
const resetTilt = (e) => {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
};

export default function ProjectCard({ project, index, total }) {
  const asset = (path) => (path ? `${import.meta.env.BASE_URL}${path}` : null);
  const imageSrc = asset(project.image);
  const logoSrc = asset(project.logo);

  // Portada: foto, logo sobre el color de la marca, o ícono
  let visualClass = "project-visual";
  if (imageSrc) visualClass += " has-image";
  else if (logoSrc) visualClass += " has-logo";
  const visualStyle =
    logoSrc && project.brand
      ? { "--brand-a": project.brand[0], "--brand-b": project.brand[1] }
      : undefined;

  return (
    <div className="project-tilt reveal">
      <article className="project-card" onPointerMove={onTilt} onPointerLeave={resetTilt}>
        <div className="project-glare" aria-hidden="true" />

        <div className={visualClass} style={visualStyle}>
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={`Vista del proyecto ${project.title}`}
              loading="lazy"
              style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
            />
          ) : logoSrc ? (
            <img className="project-logo" src={logoSrc} alt={`Logo de ${project.title}`} loading="lazy" />
          ) : (
            <svg viewBox="0 0 48 48" aria-hidden="true">{ICONS[project.icon] ?? ICONS.nodes}</svg>
          )}
          <span className="mono project-idx">
            {pad(index + 1)} / {pad(total)}
          </span>
          <span className={`tag project-status${project.statusTone === "accent" ? " tag-accent" : ""}`}>
            {project.status}
          </span>
        </div>

        <div className="project-info">
          <p className="mono project-kind">{project.kind}</p>
          <div className="project-title">
            <h3>{project.title}</h3>
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Ver ${project.title}`} className="icon-link">
                ↗
              </a>
            )}
          </div>
          <p>{project.description}</p>

          {project.highlights?.length > 0 && (
            <ul className="project-highlights">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}

          <div className="project-foot mono">
            <ul className="project-stack">
              {project.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {project.repo ? (
              <a href={project.repo} target="_blank" rel="noopener noreferrer">Ver código ↗</a>
            ) : (
              project.privateNote && <span className="project-private">{project.privateNote}</span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
