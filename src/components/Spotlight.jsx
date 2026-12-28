import { useEffect, useState } from "react";
import { FiZap, FiCpu, FiShield, FiCheckCircle, FiExternalLink, FiBookOpen, FiLayers } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

const LIVE = "https://flowforge-02eq.onrender.com/";
const REPO = "https://github.com/saumya-2005/flowforge";

const numbers = [
  ["430+", "Automated tests"],
  ["13+", "Node types"],
  ["5", "Trigger types"],
  ["AES-256", "Encrypted credentials vault"],
];

// In "flow", a pair is a branch: the second box is the path that runs
const tabs = [
  {
    name: "System overview",
    Icon: FiZap,
    title: "Design, run and debug workflows",
    text: "Example: a support ticket arrives by webhook, an AI node decides if it is urgent, and only urgent tickets send an alert.",
    points: ["Drag-and-drop canvas built with React Flow", "Manual, webhook, cron, Telegram and email triggers", "Live view of every step, with run history and token cost"],
    flow: ["Webhook: new ticket", "AI node: classify", "Condition: urgent?", ["Normal: log", "Urgent: alert"], "Run saved"],
  },
  {
    name: "Execution engine",
    Icon: FiCpu,
    title: "Built to survive failures",
    text: "The API never runs a workflow. It saves the run, queues its id and replies at once, while a separate worker executes it.",
    points: ["Retries with exponential backoff and jitter", "Progress saved after every step, so a crashed run resumes", "Per-node timeouts, on-error paths and cancellation"],
    flow: ["API: save run", "BullMQ + Redis queue", "Worker runs each step", "Redis Pub/Sub", "Socket.IO to browser"],
  },
  {
    name: "Security",
    Icon: FiShield,
    title: "Secure by design",
    text: "Secrets, sessions and outgoing requests are each protected.",
    points: ["AES-256-GCM vault with key rotation", "Rotating refresh tokens with reuse detection", "SSRF protection, HMAC-signed webhooks and rate limits"],
    flow: ["Incoming request", "Rate limit and signature", "Owner-only data access", "Encrypted credentials", "SSRF-checked HTTP call"],
  },
  {
    name: "Testing & DevOps",
    Icon: FiCheckCircle,
    title: "Checked on every push",
    text: "Tests cover the engine, retries, SSRF, encryption, scheduling and the API.",
    points: ["430+ tests with Vitest and Supertest", "Integration tests on real MongoDB and Redis", "GitHub Actions and Docker Compose with scalable workers"],
    flow: ["Git push", "GitHub Actions", "Vitest + Supertest", "Docker build check"],
  },
];

const resources = [
  ["Live demo", "Try the flow builder in your browser.", LIVE, FiExternalLink],
  ["Source code", "Backend, frontend and design notes.", REPO, FaGithub],
  ["API overview", "Main endpoints, with examples.", `${REPO}#api-overview`, FiBookOpen],
  ["Architecture", "How the API, queue and workers fit.", `${REPO}#architecture`, FiLayers],
];

function Workflow({ flow }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (flow.length + 1)), 1100);
    return () => clearInterval(id);
  }, [flow]);

  const state = (i) => (i === step ? "node active" : i < step ? "node done" : "node");

  return (
    <div className="flow">
      {flow.map((item, i) => (
        <div className="flow-step" key={i}>
          {i > 0 && <span className={i === step ? "wire live-wire" : "wire"} />}
          {Array.isArray(item) ? (
            <div className="branch">
              <span className="node">{item[0]}</span>
              <span className={state(i)}>{item[1]}</span>
            </div>
          ) : (
            <span className={state(i)}>{item}</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Spotlight() {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <section id="spotlight" className="wrap">
      <div className="spot">
        <span className="badge">Capstone project · Oct – Dec 2026</span>
        <h2>FlowForge: Fault-Tolerant Workflow Automation Engine</h2>
        <p className="muted intro">
          Design a workflow as a graph, run it reliably in the background, watch it live and debug it step by step.
        </p>
        <div className="actions">
          <a className="btn primary" href={LIVE} target="_blank" rel="noreferrer"><FiExternalLink /> Open live demo</a>
          <a className="btn" href={REPO} target="_blank" rel="noreferrer"><FaGithub /> View code</a>
        </div>

        <div className="stats spot-stats">
          {numbers.map(([value, label]) => (
            <div className="card stat" key={label}><strong>{value}</strong>{label}</div>
          ))}
        </div>

        <div className="actions tabs">
          {tabs.map(({ name, Icon }, i) => (
            <button key={name} className={i === active ? "btn pill primary" : "btn pill"} aria-pressed={i === active} onClick={() => setActive(i)}>
              <Icon /> {name}
            </button>
          ))}
        </div>

        <div className="spot-panel" key={active}>
          <div>
            <h3>{tab.title}</h3>
            <p>{tab.text}</p>
            <ul>{tab.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <Workflow flow={tab.flow} />
        </div>

        <h3 className="resources-title">Explore the project</h3>
        <div className="cert-grid">
          {resources.map(([title, text, href, Icon]) => (
            <a className="card" key={title} href={href} target="_blank" rel="noreferrer">
              <Icon className="award" />
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}