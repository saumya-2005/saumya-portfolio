export const profile = {
  name: "Saumya Kushwaha",
  role: "Full Stack Developer | React, Next.js, TypeScript & Node.js",
  status: "Open to software developer roles",
  location: "Kanpur, Uttar Pradesh, India",
  summary:
    "Computer Science student (CGPA 9.18) with two internships, including a 40+ route multi-tenant SaaS dashboard at Appnix. Built FlowForge, a workflow automation engine with a Redis/BullMQ queue, an encrypted credentials vault and 430+ automated tests.",
  email: "saumyakushwaha1601@gmail.com",
  phone: "+91-8756876014",
  github: "https://github.com/saumya-2005",
  linkedin: "https://linkedin.com/in/saumya-kushwaha-691457301",
  photo: "/Saumya-portfolio.png",
  resume: "/Saumya_Resume_1.pdf",
};

export const stats = [
  { value: "9.18", label: "B.Tech CSE CGPA" },
  { value: "2", label: "Internships" },
  { value: "430+", label: "Automated tests in FlowForge" },
  { value: "160+", label: "DSA problems solved" },
];

// Add your years and marks for school; empty values can stay empty
export const education = [
  { school: "Rama University, Kanpur", degree: "B.Tech in Computer Science Engineering", period: "Sep 2023 – Jul 2027", score: "CGPA: 9.18 / 10" },
  { school: "St. Xavier's High School", degree: "Class 12", period: "", score: "" },
  { school: "St. Xavier's High School", degree: "Class 10", period: "", score: "" },
];

export const experience = [
  {
    role: "Full Stack Developer Intern",
    company: "Appnix Technologies",
    short: "AT",
    period: "Aug 2026 – Nov 2026",
    mode: "Hybrid",
    about: "Frontend work on a white-label, multi-tenant SaaS for business messaging and CRM.",
    metrics: [["40+", "Dashboard routes"], ["10", "Admin console pages"], ["4", "Messaging channels"]],
    points: [
      "Built features in Next.js 16 and TypeScript for WhatsApp, RCS, Instagram and Messenger workflows.",
      "Managed server data with TanStack Query and created reusable shadcn/ui components.",
      "Implemented audit logs recording actor, tenant, endpoint and time for admin actions.",
      "Profiled performance and fixed UI and functional bugs.",
    ],
    tech: ["Next.js", "TypeScript", "TanStack Query", "Tailwind CSS", "shadcn/ui", "REST APIs"],
    certificate: "https://drive.google.com/file/d/1f5bpktG77cRQQdp3bmGPQ3MWhR3KvqPp/view",
    github: "",
  },
  {
    role: "AI for Sustainability Intern",
    company: "1M1B (1 Million for 1 Billion)",
    short: "1B",
    period: "Jun 2026 – Aug 2026",
    mode: "",
    about: "Built EcoTwin AI, a campus sustainability dashboard running on simulated data.",
    metrics: [["2", "ML models"], ["4", "Resources tracked"], ["3", "User roles"]],
    points: [
      "Detected unusual readings with Isolation Forest and forecast 7, 30 and 90 days with Random Forest.",
      "Added a Gemini assistant that answers from the stored campus data.",
      "Built CSV/Excel upload with row-by-row validation and role-based access.",
      "Designed a Scope 1/2/3 carbon calculator and PDF reports.",
    ],
    tech: ["Next.js", "Express.js", "MongoDB", "FastAPI", "Python", "Random Forest", "Isolation Forest", "RAG (Gemini)"],
    certificate: "https://drive.google.com/file/d/1aSu8Z-c6XvF3BSkerxrSKcHb9iJDbEZC/view",
    github: "https://github.com/saumya-2005/ecoTwin-ai",
  },
];

export const skills = {
  Languages: ["JavaScript", "TypeScript", "Python", "Java"],
  Frontend: ["React.js", "Next.js", "Vite", "Tailwind CSS", "Material UI", "shadcn/ui", "TanStack Query"],
  "Backend & APIs": ["Node.js", "Express.js", "FastAPI", "REST APIs", "Socket.IO", "BullMQ", "JWT"],
  "Databases & Caching": ["MongoDB", "PostgreSQL", "Redis"],
  "DevOps & Testing": ["Git", "GitHub Actions", "Docker", "Vitest", "Supertest"],
  "AI/ML": ["RAG (Gemini)", "Random Forest", "Prophet", "Isolation Forest", "EfficientNet"],
};

export const projects = [
  {
    title: "FlowForge – Workflow Automation Engine",
    category: "Full Stack",
    badge: "Live app",
    period: "Oct 2026 – Dec 2026",
    text: "A drag-and-drop platform that runs user-defined workflows through a Redis/BullMQ queue, with crash recovery and live run tracking.",
    highlights: [
      "Built a React Flow builder with 5 trigger types and 13+ node types, including a tool-calling AI agent with step and token budgets.",
      "Added exponential-backoff retries, per-node timeouts, error paths, run cancellation and resume from the last saved step.",
      "Secured it with an AES-256-GCM credentials vault, rotating refresh cookies, HMAC-signed webhooks, SSRF protection and rate limiting.",
      "Shipped with 430+ automated tests, Docker Compose and GitHub Actions CI.",
    ],
    tech: ["React", "TypeScript", "Node.js", "Redis", "BullMQ", "Docker", "GitHub Actions", "Socket.IO", "Vitest"],
        github: "https://github.com/saumya-2005/flowforge",
    live: "https://flowforge-02eq.onrender.com/",
  },
  {
    title: "PlaComm – Placement Portal",
    category: "Full Stack",
    badge: "Team project",
    period: "Aug 2025 – Oct 2025",
    text: "A placement portal with 4 role-based portals, built by a 10-member team. I delivered the Placement Coordinator module.",
    highlights: [
      "Built job listings, application tracking, interview scheduling and automated email notifications in React and Django.",
      "Implemented an NLP resume analyzer that scores 500+ candidates against job descriptions.",
      "Secured it with httpOnly cookie authentication and role-based access across 6 levels.",
    ],
    tech: ["React", "Django", "PostgreSQL", "Python"],
    github: "https://github.com/saumya-2005/PlaComm",
  },
  {
    title: "CereScan AI – Brain Tumor Detection",
    category: "AI/ML",
    badge: "AI web app",
    period: "Sep 2025 – Nov 2025",
    text: "A brain tumor detection app that classifies MRI images into 4 tumor classes, built by a 6-member team.",
    highlights: [
      "Created the app with React, Material UI and Django REST.",
      "Served an EfficientNet model trained on 3,000+ MRI images.",
    ],
    tech: ["React", "Material UI", "Django", "EfficientNet"],
    github: "https://github.com/saumya-2005/Radiology",
    live: "https://radiology-two.vercel.app/",
  },
];


export const achievements = [
  { title: "Vice Chairperson, Tech Fusion Club", tag: "Leadership", text: "Run workshops and hackathons for 130+ members." },
  { title: "National Science Day Week 2026", tag: "Co-organizer", text: "Co-organized a hackathon during the week-long event." },
  { title: "160+ DSA problems", tag: "Coding", text: "Solved in Java, including GeeksforGeeks GFG 160." },
];


export const certificates = [
  {
    title: "NPTEL: Design and Analysis of Algorithms",
    issuer: "IIT Madras",
    note: "NPTEL certified",
    link: "https://nptel.ac.in/noc/E_Certificate/NPTEL26CS67S45900012403175698",
  },
  {
    title: "NPTEL: Programming in Java",
    issuer: "IIT Kharagpur",
    note: "Jul – Oct 2024 · 12 weeks",
    link: "https://archive.nptel.ac.in/content/noc/NOC24/SEM2/Ecertificates/106/noc24-cs105/Course/NPTEL24CS105S55170025604280117.pdf",
  },
  {
    title: "NPTEL: Database Management Systems",
    issuer: "IIT Kharagpur",
    note: "NPTEL certified",
    link: "https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs18/Course/NPTEL25CS18S64820012501371133.pdf",
  },
  {
    title: "GFG 160: DSA in Java",
    issuer: "GeeksforGeeks",
    note: "160+ problems solved",
    link: "https://docs.google.com/document/d/1fCWxAGwDkuF1X-xGL64O3OTkldn-0AH47w7AnxPCjNs/preview",
  },
];