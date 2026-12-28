import { SiJavascript, SiTypescript, SiPython, SiReact, SiNextdotjs, SiVite, SiTailwindcss, SiMui, SiShadcnui, SiReactquery, SiNodedotjs, SiExpress, SiFastapi, SiSocketdotio, SiJsonwebtokens, SiMongodb, SiPostgresql, SiRedis, SiDocker, SiGithubactions, SiVitest, SiGit, SiGooglegemini, SiScikitlearn, SiDjango } from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { FiCpu, FiLayers, FiLink, FiCheckCircle } from "react-icons/fi";

export const icons = {
  JavaScript: [SiJavascript, "#e8c61a"],
  TypeScript: [SiTypescript, "#3178c6"],
  Python: [SiPython, "#4b8bbe"],
  Java: [FaJava, "#f89820"],
  React: [SiReact, "#61dafb"],
  "React.js": [SiReact, "#61dafb"],
  "Next.js": [SiNextdotjs, "currentColor"],
  Vite: [SiVite, "#9466ff"],
  "Tailwind CSS": [SiTailwindcss, "#38bdf8"],
  "Material UI": [SiMui, "#007fff"],
  "shadcn/ui": [SiShadcnui, "currentColor"],
  "TanStack Query": [SiReactquery, "#ff4154"],
  "Node.js": [SiNodedotjs, "#5fa04e"],
  "Express.js": [SiExpress, "currentColor"],
  FastAPI: [SiFastapi, "#10a878"],
  "REST APIs": [FiLink, "#a78bfa"],
  "Socket.IO": [SiSocketdotio, "currentColor"],
  BullMQ: [FiLayers, "#e5573f"],
  JWT: [SiJsonwebtokens, "#d63aff"],
  MongoDB: [SiMongodb, "#47a248"],
  PostgreSQL: [SiPostgresql, "#699ece"],
  Redis: [SiRedis, "#ff4438"],
  Git: [SiGit, "#f05032"],
  "GitHub Actions": [SiGithubactions, "#2088ff"],
  Docker: [SiDocker, "#2496ed"],
  Vitest: [SiVitest, "#86b91a"],
  Supertest: [FiCheckCircle, "#10a878"],
  "RAG (Gemini)": [SiGooglegemini, "#8e75ff"],
  "Random Forest": [SiScikitlearn, "#f7931e"],
  "Isolation Forest": [SiScikitlearn, "#f7931e"],
  Prophet: [FiCpu, "#38bdf8"],
  EfficientNet: [FiCpu, "#f59e0b"],
  Django: [SiDjango, "#44b78b"],
};

export default function TechChip({ name }) {
  const [Icon, color] = icons[name] || [FiLayers, "currentColor"];
  return (
    <span className="chip tech">
      <Icon style={{ color }} aria-hidden="true" /> {name}
    </span>
  );
}