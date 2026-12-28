import { FaGraduationCap, FaTrophy } from "react-icons/fa6";
import { education, achievements } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="wrap">
      <p className="eyebrow"><FaGraduationCap /> Background & recognition</p>
      <h2>Education & Achievements</h2>
      <p className="subtitle">My academic foundation and leadership milestones</p>

      <div className="two-col">
        <div className="card">
          <div className="panel-head"><span className="icon-box small"><FaGraduationCap /></span><h3>Education</h3></div>
          {education.map((e) => (
            <div className="timeline-item" key={e.degree}>
              <div className="row">
                <h4>{e.school}</h4>
                {e.period && <span className="pill-tag">{e.period}</span>}
              </div>
              <p className="muted">{e.degree}</p>
              {e.score && <strong>{e.score}</strong>}
            </div>
          ))}
        </div>

        <div className="card">
          <div className="panel-head"><span className="icon-box small"><FaTrophy /></span><h3>Key Achievements</h3></div>
          {achievements.map((a) => (
            <div className="achievement" key={a.title}>
              <div className="row">
                <h4>{a.title}</h4>
                <span className="status">{a.tag}</span>
              </div>
              <p className="muted">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}