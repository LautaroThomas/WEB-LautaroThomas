export default function ExperienceItem({ index, job }) {
  return (
    <li className="xp-item reveal">
      <span className="xp-num mono">{String(index + 1).padStart(2, "0")}</span>

      <div className="xp-body">
        <div className="tags">
          {job.current && <span className="tag tag-accent">Actual</span>}
          {job.tags.map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>
        <h3>
          {job.company} <span className="role">— {job.role}</span>
        </h3>
        <ul className="xp-points">
          {job.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="tech mono">
          {job.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      <div className="xp-date mono">
        {job.from}
        <br />
        <span>{job.to}</span>
      </div>
    </li>
  );
}
