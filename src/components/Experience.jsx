import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import SectionHead from "./SectionHead";
import ExperienceItem from "./ExperienceItem";
import { experience } from "../data/cv";
import { cvHref } from "../utils";

export default function Experience() {
  const listRef = useRef(null);

  // Progreso del scroll a lo largo de la lista → la línea verde se va llenando
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experiencia" className="section container">
      <SectionHead kicker="02 / Experiencia">
        <a href={cvHref} className="mono link-sm" download>CV en PDF ↓</a>
      </SectionHead>

      <div className="xp-layout">
        <div className="xp-sticky">
          <h2 className="display reveal">
            Donde
            <br />
            <span className="muted">
              trabajé<span className="accent-dot">.</span>
            </span>
          </h2>
          <p className="xp-intro reveal">
            De microservicios como trainee a migrar sistemas completos a .NET 9. Cada lugar sumó una pieza.
          </p>
          <div className="xp-meter reveal" aria-hidden="true">
            <span className="mono">Feb 2023</span>
            <div className="xp-meter-bar">
              <motion.div className="xp-meter-fill" style={{ scaleX: progress }} />
            </div>
            <span className="mono">Hoy</span>
          </div>
        </div>

        <div className="xp-timeline" ref={listRef}>
          <div className="xp-rail" aria-hidden="true">
            <motion.div className="xp-rail-fill" style={{ scaleY: progress }} />
          </div>
          <ol className="xp-list">
            {experience.map((job, i) => (
              <ExperienceItem key={job.company} index={i} job={job} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
