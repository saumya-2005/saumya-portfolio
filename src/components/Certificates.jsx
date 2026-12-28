import { FiAward, FiExternalLink } from "react-icons/fi";
import { certificates } from "../data/portfolio";

export default function Certificates() {
  return (
    <section id="certificates" className="wrap">
      <p className="eyebrow"><FiAward /> Credentials</p>
      <h2>Certifications</h2>
      <p className="subtitle">NPTEL courses and problem-solving practice</p>

      <div className="cert-grid">
        {certificates.map((c) => (
          <article className="card cert" key={c.title}>
            <div className="row">
              <span className="icon-box small"><FiAward /></span>
              <span className="status">Completed</span>
            </div>
            <h3>{c.title}</h3>
            <p className="muted">Issuer: <strong>{c.issuer}</strong></p>
            <div className="card-foot">
              <span className="muted">{c.note}</span>
              <a className="live" href={c.link} target="_blank" rel="noreferrer">
                Verify credential <FiExternalLink />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}