import { useState } from "react";
import { FaWhatsapp, FaLinkedinIn, FaGithub } from "react-icons/fa6";
import { SiGeeksforgeeks } from "react-icons/si";
import { FiMail, FiPhone, FiShare2, FiChevronsLeft, FiChevronsRight, FiCheck } from "react-icons/fi";
import { profile } from "../data/portfolio";

const items = [
  { label: "WhatsApp", Icon: FaWhatsapp, color: "#16a34a", href: `https://wa.me/${profile.phone.replace(/\D/g, "")}` },
  { label: "LinkedIn", Icon: FaLinkedinIn, color: "#0a66c2", href: profile.linkedin },
  { label: "GitHub", Icon: FaGithub, color: "#24292f", href: profile.github },
  { label: "Email me", Icon: FiMail, color: "#0891b2", href: `mailto:${profile.email}` },
  { label: "GeeksforGeeks", Icon: SiGeeksforgeeks, color: "#2f8d46", href: profile.gfg },
  { label: "Call me", Icon: FiPhone, color: "#2563eb", href: `tel:${profile.phone}` },
];

export default function ConnectDock() {
  const [open, setOpen] = useState(() => window.matchMedia("(min-width: 1360px)").matches);
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const data = { title: `${profile.name} | Portfolio`, url: window.location.href };
    try {
      if (navigator.share) return await navigator.share(data);
      await navigator.clipboard.writeText(data.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The visitor closed the share window or blocked copying
    }
  };

  if (!open) {
    return (
      <button className="dock-tab" aria-label="Show contact links" onClick={() => setOpen(true)}>
        <FiChevronsRight />
      </button>
    );
  }

  return (
    <aside className="dock" aria-label="Contact links">
      <p className="dock-title">Connect</p>
      {items.filter((i) => i.href).map(({ label, Icon, color, href }) => (
        <a key={label} className="dock-btn" style={{ background: color }} href={href} target="_blank" rel="noreferrer" aria-label={label}>
          <Icon /> <span>{label}</span>
        </a>
      ))}
      <button className="dock-btn" style={{ background: "#475569" }} onClick={share} aria-label="Share portfolio">
        {copied ? <FiCheck /> : <FiShare2 />} <span>{copied ? "Link copied" : "Share"}</span>
      </button>
      <button className="dock-close" aria-label="Hide contact links" onClick={() => setOpen(false)}>
        <FiChevronsLeft />
      </button>
    </aside>
  );
}