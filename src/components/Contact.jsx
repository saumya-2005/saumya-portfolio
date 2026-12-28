import { profile } from "../data/portfolio";

export default function Contact() {
  return (
    <footer id="contact" className="wrap contact">
      <h2>Let's connect</h2>
      <p className="muted">I'm open to software developer roles. Send me a message.</p>
      <div className="actions">
        <a className="btn primary" href={`mailto:${profile.email}`}>Email me</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <p className="muted copy">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  );
}