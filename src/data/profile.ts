import coverCyber from "@/assets/projects/cyber-sathi.jpg";
import coverResume from "@/assets/projects/resume-builder.jpg";
import coverKino from "@/assets/projects/kino-verse.jpg";
import coverVibe from "@/assets/projects/vibe-store.jpg";

export const profile = {
  name: "Noman Nisar Sheikh",
  shortName: "Noman Sheikh",
  location: "Nagpur, Maharashtra, India",
  city: "Nagpur, India",
  phone: "+91 91309 7901",
  phoneRaw: "+91-913097901",
  phoneHref: "tel:+91913097901",
  email: "nomanofficial9130@gmail.com",
  github: "https://github.com/tf-Noman",
  githubHandle: "tf-Noman",
  linkedin: "https://www.linkedin.com/in/noman-sheikh-8b6276339/",
  linkedinHandle: "noman-sheikh-8b6276339",
  graduationYear: 2027,
  availability: "Open to Software Intern roles",
};

export const heroSummary =
  "B.Tech Cyber Security student (class of 2027) who builds AI-assisted fraud and phishing detection tools and full-stack web apps with React, TypeScript and Python.";

export const aboutLead =
  "I like building software that has to be right — fraud detectors that explain their verdicts, web apps that feel instant, and automations that quietly remove busywork.";

export const objective =
  "B.Tech Cybersecurity student (graduating 2027) seeking a Software Intern position. Hands-on with Python, React and TypeScript, AI-assisted development (Cursor, Claude, Gemini, Antigravity), API integration and n8n automation, with projects in AI-based fraud detection and full-stack web development. Open to relocate across India.";

export const education = {
  degree: "B.Tech in Computer Science and Engineering (Cyber Security)",
  college: "G.H. Raisoni College of Engineering and Management (GHRCEM)",
  city: "Nagpur",
  period: "Expected 2027",
  cgpa: "7.0",
  coursework: ["Web Technology", "Applied Cyber Security", "Data Structures", "Databases"],
};

export const facts = [
  { label: "Based in", value: "Nagpur, Maharashtra, India" },
  { label: "Graduating", value: "2027 · CGPA 7.0" },
  { label: "Seeking", value: "Software Intern role" },
  { label: "Relocation", value: "Open across India" },
];

export type SkillGroup = { label: string; note?: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  { label: "Languages", items: ["Python", "C", "C++", "JavaScript", "TypeScript", "SQL"] },
  { label: "Web development", items: ["React", "HTML5", "CSS3", "REST APIs", "Vercel deployment"] },
  { label: "AI / Data", items: ["NLP", "OCR", "Explainable AI (XAI)", "NumPy"] },
  {
    label: "AI-assisted development",
    note: "vibe coding",
    items: ["Cursor", "Antigravity", "Claude", "Gemini", "Vercel"],
  },
  { label: "Automation & integration", items: ["n8n", "API integration", "Workflow automation"] },
  {
    label: "Security",
    items: ["Phishing & fraud detection", "Log anomaly detection", "Secure coding fundamentals"],
  },
  { label: "Software & tools", items: ["VS Code", "Git", "GitHub", "Google Cloud", "Microsoft Excel", "Power BI"] },
];

export type Project = {
  id: string;
  name: string;
  kind: string;
  stack: string[];
  points: string[];
  repo: string;
  cover: string;
};

export const projects: Project[] = [
  {
    id: "cyber-sathi",
    name: "Cyber-Sathi-AI",
    kind: "AI · Security",
    stack: ["Python", "OCR", "NLP", "Explainable AI"],
    points: [
      "Built an AI-based fraud and phishing detection system that analyses suspicious content using OCR and NLP.",
      "Implemented explainable risk scoring so users can see why a message or document is flagged.",
    ],
    repo: profile.github,
    cover: coverCyber,
  },
  {
    id: "resume-builder",
    name: "Resume-Builder-Analyst",
    kind: "Web app",
    stack: ["TypeScript", "Vercel"],
    points: [
      "Developed a TypeScript web application for building and analysing resumes.",
      "Deployed to Vercel with a live, publicly accessible build.",
    ],
    repo: profile.github,
    cover: coverResume,
  },
  {
    id: "kino-verse",
    name: "Kino-Verse",
    kind: "Streaming · Front end",
    stack: ["React", "TypeScript"],
    points: ["Created an ad-free streaming website with a responsive React and TypeScript front end."],
    repo: profile.github,
    cover: coverKino,
  },
  {
    id: "vibe-store",
    name: "Vibe Skincare Storefront",
    kind: "E-commerce",
    stack: ["React", "VibeStore.jsx"],
    points: [
      "Built a single-file React e-commerce storefront with a filterable product grid, slide-out cart and checkout flow for a 19-product catalogue.",
    ],
    repo: profile.github,
    cover: coverVibe,
  },
];

export const certifications = [
  { name: "Python Certificate", issuer: "Deloitte", area: "Programming" },
  { name: "Data Analysis Certificate", issuer: "", area: "Analytics" },
];
