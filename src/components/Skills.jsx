import { FiCode } from "react-icons/fi";
import { skills } from "../data/portfolio";
import TechChip from "./TechChip";

export default function Skills() {
  return (
    <section id="skills" className="wrap">
      <p className="eyebrow"><FiCode /> Core stack</p>
      <h2>Technical Skillset</h2>
      <p className="subtitle">Languages, frameworks, databases, DevOps and AI/ML tools I work with</p>

      <div className="skill-grid">
        {Object.entries(skills).map(([group, items]) => (
          <div className="card skill-card" key={group}>
            <div className="skill-head">
              <h3>{group}</h3>
              <span className="count">{items.length}</span>
            </div>
            <div className="chips">
              {items.map((item) => <TechChip key={item} name={item} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}