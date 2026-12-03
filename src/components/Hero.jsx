import { motion } from "motion/react";
import NetworkSphere from "./NetworkSphere";
import MagneticButton from "./MagneticButton";
import { profile } from "../data/cv";
import { cvHref } from "../utils";

const EASE = [0.22, 1, 0.36, 1];

// Palabra que entra letra por letra desde abajo
function AnimatedWord({ text, delay = 0, className }) {
  return (
    <span className={`line ${className ?? ""}`} aria-label={text}>
      {[...text].map((char, i) => (
        <span className="char-mask" key={i} aria-hidden="true">
          <motion.span
            className="char"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.045 }}
          >
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
});

export default function Hero() {
  // Luz que sigue al mouse (variables CSS --mx / --my)
  const onPointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="inicio" className="hero" onPointerMove={onPointerMove}>
      <NetworkSphere />
      <div className="hero-spotlight" aria-hidden="true" />

      <div className="hero-frame">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />

        <motion.p className="mono hero-tag tl-text" {...fadeUp(1.2)}>
          <span className="dot" /> Construyendo en público
        </motion.p>
        <motion.p className="mono hero-tag tr-text" {...fadeUp(1.3)}>
          {profile.focus}
        </motion.p>

        <div className="hero-center">
          <motion.p className="mono eyebrow" {...fadeUp(0.2)}>
            {profile.role} &nbsp;·&nbsp; {profile.stackLine}
          </motion.p>

          <h1 className="hero-name">
            <AnimatedWord text={profile.firstName} delay={0.35} />
            <span className="line-wrap">
              <AnimatedWord text={profile.lastName} delay={0.6} className="muted" />
              <motion.span
                className="accent-dot"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 14, delay: 1.05 }}
              >
                .
              </motion.span>
            </span>
          </h1>

          <motion.p className="hero-lead" {...fadeUp(1.0)}>
            {profile.lead}
          </motion.p>

          <motion.div className="hero-actions" {...fadeUp(1.15)}>
            <MagneticButton href="#experiencia" className="btn-primary">
              Ver experiencia <span className="arrow">↗</span>
            </MagneticButton>
            <MagneticButton href={cvHref} className="btn-ghost" download>
              Descargar CV <span className="arrow">↓</span>
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div className="hero-meta left" {...fadeUp(1.4)}>
          <p className="mono label">Ubicación</p>
          <p className="mono">{profile.location}</p>
          <a className="mono link-sm" href="#contacto">Hablemos ↗</a>
        </motion.div>
        <motion.div className="hero-meta right" {...fadeUp(1.5)}>
          <p className="mono label">Ahora mismo</p>
          {profile.now.map((item) => (
            <p className="mono" key={item}>{item}</p>
          ))}
        </motion.div>
      </div>

      <motion.div className="hero-bottom mono" {...fadeUp(1.6)}>
        <span>
          Probá <kbd>Ctrl</kbd> <kbd>K</kbd>
        </span>
        <a href="#sobre-mi" className="scroll-cue">
          Scroll para explorar <span className="scroll-arrow">↓</span>
        </a>
        <span>Disponible para trabajo remoto</span>
      </motion.div>
    </section>
  );
}
