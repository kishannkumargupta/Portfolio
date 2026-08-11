// Place your resume PDF at /public/resume.pdf — that makes it available at
// this exact URL once the site is built and deployed.
export const RESUME_URL = "/resume.pdf";

export const PERSON = {
  name: "Kishan Kumar Gupta",
  title: "Software Engineer | GenAI Engineer | AI Agent Builder",
  email: "Kishangupta7689@gmail.com",
  phone: "+91 06265863457",
  location: "Chennai, Tamil Nadu, India",
};

export const LINKS = {
  github: "https://github.com/kishannkumargupta",
  linkedin: "https://www.linkedin.com/in/kishankumarrgupta/",
  leetcode: "https://leetcode.com/u/Codebykishan/",
  codechef: "https://www.codechef.com/users/shoyohinata",
  codeforces: "https://codeforces.com/profile/arima_kosei",
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "agent", label: "AI Agent" },
  { id: "stack", label: "Stack" },
  { id: "profiles", label: "Profiles" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlight: boolean;
  points?: string[];
  stack?: string[];
  areas?: { title: string; kind: string; description: string; stack: string[] }[];
};

export const EXPERIENCE: Experience[] = [
  {
    company: "HCLTech",
    role: "Software Engineer",
    period: "September 2024 – Present",
    location: "Chennai, Tamil Nadu, India",
    highlight: true,
    areas: [
      {
        title: "DB Automation / AI Agent",
        kind: "GenAI",
        description:
          "Designed and shipped an Intelligent DB Refresh Automation System for enterprise clients Meritor and Cummins, using LLM integration and Python to interpret natural-language requests and translate them into secure, real-time database refresh workflows. Built a custom AI agent as the core orchestration layer, replacing manual, script-driven refresh operations with a conversational, validated workflow.",
        stack: ["Python", "LLM Integration", "AI Agent", "NLP", "Databases"],
      },
      {
        title: "Industrial Automation — Ignition",
        kind: "Industrial",
        description:
          "Engineered and automated Python-based workflows within the Ignition industrial platform, integrating them with MySQL to streamline plant-level operational processes.",
        stack: ["Python", "Ignition", "PLC / Industrial Automation", "IoT", "MySQL"],
      },
    ],
  },
];

export type Project = {
  name: string;
  tag: string;
  overview: string;
  tech: string[];
  demo?: string;
  github?: string;
  note?: string;
  credentials?: { label: string; value: string }[];
  featured?: boolean;
  /** Optional deep-dive sections — filled in as technical details are confirmed. */
  details?: { heading: string; items: string[] }[];
};

export const PROJECTS: Project[] = [
  {
    name: "CID Investigation System",
    tag: "Full-Stack · GenAI",
    overview:
      "Full-stack investigation case-management platform with JWT authentication and role-based access control isolating data across 33 districts, semantic and cross-modal search, and a RAG assistant with a groundedness guardrail.",
    tech: [
      "Python",
      "FastAPI",
      "React.js",
      "SQLAlchemy",
      "PostgreSQL",
      "LangChain",
      "RAG",
      "FAISS",
      "CLIP",
      "JWT",
      "Docker",
    ],
    demo: "https://cidinvestigationnsystem.netlify.app/login",
    github: LINKS.github,
    note: "Admin demo access",
    featured: true,
    details: [
      {
        heading: "Access & Security",
        items: [
          "Full-stack case-record system built with FastAPI and React.",
          "JWT authentication with role-based access control isolating data across 33 districts.",
          "Auditable, time-boxed cross-district access-grant mechanism.",
        ],
      },
      {
        heading: "Search & AI",
        items: [
          "Semantic and cross-modal search using sentence-transformer embeddings, CLIP and FAISS.",
          "LangChain RAG assistant with a custom groundedness guardrail to flag ungrounded AI answers.",
        ],
      },
      {
        heading: "Pipeline & Deployment",
        items: [
          "Async OCR/indexing pipeline using Tesseract and FastAPI background tasks.",
          "Deployed via Docker on Render and Netlify with full audit logging.",
        ],
      },
    ],
    credentials: [
      { label: "Username", value: "cg-admin" },
      { label: "Password", value: "admin123" },
    ],
  },
  {
    name: "MLA e-Connect",
    tag: "Civic Platform",
    overview:
      "Citizen grievance-management platform for the MLA Office, Sitapur — replaced a manual intake process with unique ticket IDs and end-to-end status tracking, with role-based access separating citizen and administrative-staff permissions. Adopted into real MLA office workflows, improving visibility into complaint volume and resolution time.",
    tech: ["React.js", "Node.js", "MongoDB", "Role-Based Access"],
    demo: "https://mla-e-connect.netlify.app",
    github: LINKS.github,
    note: "Admin demo access",
    credentials: [
      { label: "Username", value: "MLA_sitapur@gmail.com" },
      { label: "Password", value: "Kishan@768" },
    ],
  },
];

export const STACK: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C++", "Python", "JavaScript", "TypeScript"] },
  {
    group: "GenAI / Agents",
    items: [
      "LangChain",
      "LangGraph",
      "RAG",
      "LLM Integration",
      "NLP",
      "FAISS",
      "CLIP",
      "Guardrails",
      "MCP",
    ],
  },
  {
    group: "Web & Data",
    items: [
      "React.js",
      "FastAPI",
      "Node.js",
      "HTML",
      "CSS",
      "Tailwind",
      "Bootstrap",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
    ],
  },
  { group: "Tools", items: ["Ignition", "Docker", "Git/GitHub", "GitHub Copilot"] },
];

export const EDUCATION = [
  {
    school: "National Institute of Technology, Raipur",
    detail: "B.Tech in Computer Science and Engineering",
    period: "2020 – 2024",
    score: "CGPA: 8.05",
  },
  {
    school: "Oriental Public School, Ambikapur",
    detail: "Senior Secondary (Class XII)",
    period: "2016 – 2019",
    score: "93.2%",
  },
  {
    school: "Oriental Public School, Ambikapur",
    detail: "Secondary (Class X)",
    period: "2016 – 2019",
    score: "CGPA: 10",
  },
];
