// Personal portfolio content for Nitish D.
import {
  css, express, git, github, html, javascript, mongodb, motion, nextjs,
  nodejs, react, tailwindcss, typescript
} from "../assets/icons";

export type SidebarLink = { route: string; label: string };
export type SkillType = "Frontend" | "Backend" | "Database" | "AI & ML" | "Tools" | "Version Control";
export type Skill = { imageUrl: string; name: string; type: SkillType };
export type ExtraLinks = { source_code: string };
export type Experience = {
  title: string; company_name: string; icon: string; iconBg: string;
  date: string; points: string[];
};
export type Project = {
  iconUrl: string; theme: string; name: string; description: string; link: string;
};

export const SIDEBAR_LINKS: SidebarLink[] = [
  { route: "/about", label: "About" },
  { route: "/projects", label: "Projects" },
  { route: "/contact", label: "Contact" },
];

export const SKILLS: Skill[] = [
  { imageUrl: html, name: "HTML", type: "Frontend" },
  { imageUrl: css, name: "CSS", type: "Frontend" },
  { imageUrl: javascript, name: "JavaScript", type: "Frontend" },
  { imageUrl: typescript, name: "TypeScript", type: "Frontend" },
  { imageUrl: react, name: "React", type: "Frontend" },
  { imageUrl: nextjs, name: "Next.js", type: "Frontend" },
  { imageUrl: tailwindcss, name: "Tailwind CSS", type: "Frontend" },
  { imageUrl: nodejs, name: "Node.js", type: "Backend" },
  { imageUrl: express, name: "Express.js", type: "Backend" },
  { imageUrl: mongodb, name: "MongoDB", type: "Database" },
  { imageUrl: git, name: "Git", type: "Version Control" },
  { imageUrl: github, name: "GitHub", type: "Version Control" },
  { imageUrl: motion, name: "GSAP / Motion", type: "Tools" },
];

export const SITE_NAME = "Nitish D";
export const EXTRA_LINKS: ExtraLinks = {
  source_code: "https://github.com/nitishkpriet",
};

// Only verified education and internship details are listed here.
// Update dates or add further experience when confirmed.
export const EXPERIENCES: Experience[] = [
  {
    title: "B.E. Computer Science & Engineering (AI & ML)",
    company_name: "KPR Institute of Engineering and Technology, Coimbatore",
    icon: github,
    iconBg: "#dbeafe",
    date: "2024 - 2028",
    points: [
      "Studying computer science with a focus on Artificial Intelligence and Machine Learning.",
      "Building full-stack applications and AI-powered projects as part of practical learning.",
    ],
  },
  {
    title: "AI Domain Intern",
    company_name: "Infosys Springboard",
    icon: github,
    iconBg: "#e0e7ff",
    date: "Dec 2025 - Mar 2026",
    points: [
      "Participated in an AI-domain internship through Infosys Springboard.",
      "Developed practical exposure to AI concepts and applied learning.",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    iconUrl: react,
    theme: "btn-back-blue",
    name: "OpsRelay",
    description:
      "A MERN-stack operations platform foundation with a React/Vite client, Express API, MongoDB integration, health endpoint, centralized error handling and workspace tooling.",
    link: "https://github.com/nitishkpriet/OpsRelay",
  },
  {
    iconUrl: nextjs,
    theme: "btn-back-pink",
    name: "AI-Powered Mock Interview Platform",
    description:
      "A resume-aware interview platform built with FastAPI, Next.js, PostgreSQL and Gemini. It generates personalized questions, adaptive follow-ups and AI-assisted answer feedback.",
    link: "https://github.com/vozlookstudios-stack/HR-Interview-AI",
  },
  {
    iconUrl: typescript,
    theme: "btn-back-green",
    name: "CertiTrack",
    description:
      "A certificate management frontend prototype built with React, TypeScript, Vite and Tailwind CSS. Some advanced workflow features are represented as prototype interactions.",
    link: "https://github.com/DharankumarB/certitrack",
  },
  {
    iconUrl: nextjs,
    theme: "btn-back-yellow",
    name: "Smart Hospital Patient Assistant",
    description:
      "An AI-assisted healthcare application concept using Next.js, Flask, MongoDB, Gemini API and Capacitor to support patient-facing hospital workflows.",
    link: "https://github.com/Dhanush-Kumar-007/Smart-Hospital-Patient-Assistant",
  },
  {
    iconUrl: javascript,
    theme: "btn-back-orange",
    name: "Job Portal Website",
    description:
      "A job portal web application focused on connecting job seekers with relevant opportunities through a web-based interface.",
    link: "https://github.com/nitishkpriet/job-website/tree/main/job",
  },
];
