import { useEffect, useRef, useState } from "react";
import { FiSearch, FiExternalLink, FiChevronRight, FiX, FiCheckCircle, FiCalendar, FiLayers } from "react-icons/fi";
import { projects } from "../data/portfolio";
import TechChip, { icons } from "./TechChip";

const filters = ["All", "Full Stack", "AI/ML"];

function MainLink({ project, className }) {
  const href = project.live || project.github;
  if (!href) return <span className="muted">Links coming soon</span>;
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {project.live ? "Open live app" : "View code"} <FiExternalLink />
    </a>
  );
}

function Modal({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  return (
    <dialog ref={ref} className="modal" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="modal-body">
        <button className="icon close" aria-label="Close" onClick={onClose}><FiX /></button>
        <div className="chips tags">
          <span className="chip tech"><FiLayers /> {project.category}</span>
          <span className="chip tech"><FiCalendar /> {project.period}</span>
          <span className="status">{project.badge}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        <div className="highlights">
          <h4>Key engineering highlights</h4>
          {project.highlights.map((h) => (
            <p key={h}><FiCheckCircle aria-hidden="true" /> <span>{h}</span></p>
          ))}
        </div>
        <h4>Tech stack</h4>
        <div className="chips">{project.tech.map((t) => <TechChip key={t} name={t} />)}</div>
        <div className="card-foot">
          <MainLink project={project} className="btn primary" />
          <button className="btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const visible = projects.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      `${p.title} ${p.tech.join(" ")}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section id="projects" className="wrap">
      <h2>Featured Projects</h2>
      <p className="subtitle">Full stack platforms and AI-powered web applications</p>

      <div className="toolbar">
        <div className="actions filters">
          {filters.map((f) => (
            <button key={f} className={filter === f ? "btn pill primary" : "btn pill"} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <label className="search">
          <FiSearch />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects or tech..." />
        </label>
      </div>

      <div className="project-grid">
        {visible.map((p) => {
          const [Icon, color] = icons[p.tech[0]];
          return (
            <article className="card project" key={p.title}>
              <div className="card-top">
                <span className="icon-box"><Icon style={{ color }} /></span>
                <div>
                  <span className="status">{p.badge}</span>
                  <p className="period">{p.period}</p>
                </div>
              </div>
              <h3>{p.title}</h3>
              <p className="muted">{p.text}</p>
              <div className="chips push">
                {p.tech.slice(0, 6).map((t) => <TechChip key={t} name={t} />)}
                {p.tech.length > 6 && <span className="chip">+{p.tech.length - 6} more</span>}
              </div>
              <div className="card-foot">
                <MainLink project={p} className="live" />
                <button className="btn" onClick={() => setSelected(p)}>Details <FiChevronRight /></button>
              </div>
            </article>
          );
        })}
      </div>
      {visible.length === 0 && <p className="muted">No projects match. Try another word or choose All.</p>}
      {selected && <Modal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}