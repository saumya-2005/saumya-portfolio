import { FiDownload, FiFileText, FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { profile, stats } from "../data/portfolio";


export default function Hero() {
  return (
    <div id="about" className="wrap">
      <div className="hero">
        <div>
          <span className="badge">{profile.status}</span>
          <h1>Hi, I'm <span className="gradient">{profile.name}</span></h1>
          <p className="role">{profile.role}</p>
          <p className="muted">{profile.summary}</p>
          <p className="location"><FiMapPin /> {profile.location}</p>

          <div className="actions">
            <a className="btn primary" href={profile.resume} download="Saumya_Kushwaha_Resume.pdf">
              <FiDownload /> Download resume
            </a>
            <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
              <FiFileText /> View resume
            </a>
          </div>
        </div>

        <div className="card photo-card">
          <img className="photo" src={profile.photo} alt={profile.name} />
          <div className="chips">
            {["Full Stack", "React & Next.js", "Node.js"].map((tag) => (
              <span className="chip" key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>

      

      <div className="stats">
        {stats.map((s) => (
          <div className="card stat" key={s.label}>
            <strong>{s.value}</strong>
            {s.label}
          </div>
        ))}
      </div>
    </div>
  );
}