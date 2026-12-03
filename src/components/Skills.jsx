import SectionHead from "./SectionHead";
import { skills, education } from "../data/cv";

export default function Skills() {
  return (
    <section id="aptitudes" className="section container">
      <SectionHead kicker="04 / Aptitudes y educación" />

      <div className="skills-grid">
        <h2 className="display reveal">
          Con qué
          <br />
          <span className="muted">
            trabajo<span className="accent-dot">.</span>
          </span>
        </h2>

        <div className="skills reveal">
          {skills.map((group) => (
            <div className="skill-group" key={group.label}>
              <p className="mono label">{group.label}</p>
              <ul className="chips mono">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="edu-list">
        {education.map((edu) => (
          <div className="edu-item reveal" key={edu.title}>
            <p className="mono xp-date">{edu.period}</p>
            <div>
              <h3>{edu.title}</h3>
              <p className="muted-text">{edu.place}</p>
            </div>
            <span className={`tag${edu.accent ? " tag-accent" : ""}`}>{edu.badge}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
