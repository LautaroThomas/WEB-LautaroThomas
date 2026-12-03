import { marquee } from "../data/cv";

// Cinta infinita de tecnologías (la lista se duplica para que el loop no tenga cortes)
export default function TechMarquee() {
  const items = [...marquee, ...marquee];

  return (
    <div className="marquee" aria-label="Tecnologías con las que trabajo">
      <ul className="marquee-track">
        {items.map((tech, i) => (
          <li key={i} aria-hidden={i >= marquee.length}>
            <span className="marquee-word">{tech}</span>
            <span className="marquee-sep">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
