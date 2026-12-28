import { FiBriefcase, FiCalendar, FiCheckCircle, FiAward, FiExternalLink } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { experience } from "../data/portfolio";
import TechChip from "./TechChip";

export default function Experience() {
  return (
    <section id="experience" className="wrap">
      <p className="eyebrow"><FiBriefcase /> Work history</p>
      <h2>Experience</h2>
      <p className="subtitle">Two internships in full stack and AI development</p>

      <div className="xp-line">
        {experience.map((job) => (
          <div className="xp-item" key={job.company}>
            <span className="xp-badge">{job.short}</span>
            <article className="card xp-card">
              <div className="row">
                <div>
                  <h3>{job.role}</h3>
                  <p className="role">{job.company}</p>
                </div>
                <span className="pill-tag"><FiCalendar /> {job.period}{job.mode && ` · ${job.mode}`}</span>
              </div>
              <p className="muted">{job.about}</p>

              <div className="xp-metrics">
                {job.metrics.map(([value, label]) => (
                  <div key={label}><strong>{value}</strong><span>{label}</span></div>
                ))}
              </div>

              <ul className="xp-points">
                {job.points.map((p) => (
                  <li key={p}><FiCheckCircle aria-hidden="true" /> {p}</li>
                ))}
              </ul>

              <div className="chips">{job.tech.map((t) => <TechChip key={t} name={t} />)}</div>

              <div className="card-foot">
                <a className="btn primary" href={job.certificate} target="_blank" rel="noreferrer">
                  <FiAward /> View certificate
                </a>
                {job.github && (
                  <a className="live" href={job.github} target="_blank" rel="noreferrer">
                    <FaGithub /> Project code <FiExternalLink />
                  </a>
                )}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}