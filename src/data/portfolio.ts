export type ProjectCategory = "AI & Data" | "Web & Full-stack" | "Java & Systems";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  highlights: string;
  tech: string[];
  githubUrl: string;
  demoUrl?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ContactLink {
  platform: string;
  handle: string;
  href: string;
  copyValue?: string;
}

export const PROFILE = {
  name: "Nguyen Hoang Tung",
  alias: "Lufinn",
  handle: "tungkernel",
  role: "3rd-Year IT Student at PTIT",
  status: "Open to Internships · Hanoi, Vietnam",
  headline:
    "Building practical software across AI systems, web apps, and Java engineering.",
  intro:
    "I am a third-year Information Technology student at PTIT (Posts and Telecommunications Institute of Technology) in Hanoi. Without formal industry experience yet, I focus on turning coursework, tech club contests, and personal curiosity into working, documented projects on GitHub.",
  aboutExtra:
    "My recent work spans Vietnamese Retrieval-Augmented Generation (RAG) pipelines, cloud-backed web dashboards, bilingual AI learning resources, and desktop/game applications written in modern Java.",
  stats: [
    { label: "Academic Year", value: "Year 3 · PTIT" },
    { label: "Public Repositories", value: "12+ Projects" },
    { label: "Core Focus", value: "AI · Web · Java" },
  ],
  education: {
    school: "Posts and Telecommunications Institute of Technology (PTIT)",
    degree: "B.E. in Information Technology",
    period: "2024 — Present (3rd Year)",
    location: "Hanoi, Vietnam",
    languages: "Vietnamese (Native), English",
  },
  githubUrl: "https://github.com/tungkernel",
  email: "hoangtungcnh@gmail.com",
};

export const PROJECTS: Project[] = [
  {
    id: "neorag-cup-2026",
    title: "NeoRAG Cup 2026",
    category: "AI & Data",
    year: "2026",
    summary:
      "Vietnamese Retrieval-Augmented Generation (RAG) Q&A system built for the S2B student tech community (ProPTIT, MPC, GCC).",
    highlights:
      "Designed document retrieval and prompt grounding for Vietnamese queries with a live web showcase.",
    tech: ["Python", "RAG", "LLM", "NLP"],
    githubUrl: "https://github.com/tungkernel/NeoRAG-Cup-2026",
    demoUrl: "https://luffyreals.github.io/NeoRAG-Cup-2026/",
  },
  {
    id: "smart-parking-demo",
    title: "SmartParkingDemo",
    category: "Web & Full-stack",
    year: "2026",
    summary:
      "Smart parking management system developed for PTIT coursework with real-time slot tracking and cloud persistence.",
    highlights:
      "Integrated Streamlit frontend with TiDB Cloud / MySQL database operations and deployed an interactive demo.",
    tech: ["Python", "Streamlit", "TiDB Cloud", "MySQL"],
    githubUrl: "https://github.com/tungkernel/SmartParkingDemo",
    demoUrl: "https://luffyreals.github.io/SmartParkingDemo/",
  },
  {
    id: "ai-atlas",
    title: "AI Atlas",
    category: "AI & Data",
    year: "2026",
    summary:
      "Bilingual (Vietnamese / English) wiki and structured learning roadmap covering AI from Python fundamentals to LLMs.",
    highlights:
      "Authored modular MDX documentation designed for self-learners navigating modern machine learning.",
    tech: ["MDX", "Documentation", "AI Roadmap"],
    githubUrl: "https://github.com/tungkernel/ai-atlas",
  },
  {
    id: "mini-shop",
    title: "Mini Shop",
    category: "Java & Systems",
    year: "2026",
    summary:
      "Windows desktop retail & inventory management app built with modern Java 25, JavaFX 25, Spring Boot 4, and H2.",
    highlights:
      "Packaged via jpackage as a standalone Windows executable requiring no pre-installed Java runtime.",
    tech: ["Java 25", "JavaFX 25", "Spring Boot 4", "H2", "jpackage"],
    githubUrl: "https://github.com/tungkernel/mini-shop",
  },
  {
    id: "gnivol",
    title: "Gnivol",
    category: "Java & Systems",
    year: "2026",
    summary:
      "Horror visual novel built 100% in Java using the LibGDX framework for the ProPTIT Java Core final contest.",
    highlights:
      "Leveraged OpenGL rendering and custom asset management for smooth frame pacing and scene transitions.",
    tech: ["Java", "LibGDX", "OpenGL"],
    githubUrl: "https://github.com/tungkernel/Gnivol",
  },
  {
    id: "eduflaw-csattt",
    title: "EduFlaw CSATTT",
    category: "Web & Full-stack",
    year: "2026",
    summary:
      "Web-based information security learning project exploring common application flaws and defensive practices.",
    highlights:
      "Built as a static, accessible web interface hosted on GitHub Pages.",
    tech: ["HTML", "CSS", "Web Security"],
    githubUrl: "https://github.com/tungkernel/EduFlaw-CSATTT",
    demoUrl: "https://luffyreals.github.io/EduFlaw-CSATTT/",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "Java", "C / C++", "TypeScript / JS", "SQL", "HTML / CSS"],
  },
  {
    label: "AI & Data",
    items: ["RAG Pipelines", "LangChain / LLMs", "Data Analysis", "MDX Knowledge Bases"],
  },
  {
    label: "Frameworks & UI",
    items: ["Next.js", "React", "Tailwind CSS", "Streamlit", "Spring Boot", "JavaFX / LibGDX"],
  },
  {
    label: "Databases & Tooling",
    items: ["MySQL", "TiDB Cloud", "H2 Database", "Git & GitHub", "GitHub Pages"],
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    platform: "Email",
    handle: "hoangtungcnh@gmail.com",
    href: "mailto:hoangtungcnh@gmail.com",
    copyValue: "hoangtungcnh@gmail.com",
  },
  {
    platform: "GitHub",
    handle: "github.com/tungkernel",
    href: "https://github.com/tungkernel",
  },
  {
    platform: "Facebook",
    handle: "facebook.com/luffyreals",
    href: "https://www.facebook.com/luffyreals/",
  },
  {
    platform: "Discord",
    handle: "User ID: 807949321030205440",
    href: "https://discord.com/users/807949321030205440",
  },
];
