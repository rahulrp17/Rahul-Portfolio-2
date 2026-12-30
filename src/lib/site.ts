/* Single source of truth for every fact shown on the page (from the resume PDF). */

export const EMAIL = "rahulrp4021@gmail.com";

export const LINKS = {
  github: "https://github.com/rahulrp17",
  linkedin: "https://www.linkedin.com/in/rahulrp4021",
  resume: "/resume.pdf",
  portfolio: "https://rahul-portfolio-krhj.onrender.com/",
} as const;

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type NavId = (typeof NAV)[number]["id"];

/* ------------------------------ About ------------------------------ */

export const ABOUT_STATEMENT: { t: string; cls?: string }[] = [
  ..."I build responsive, full-stack web apps with MongoDB, Express.js, React.js and Node.js — REST APIs, JWT auth and role-based access, shipped in three deployed projects."
    .split(" ")
    .map((t) => ({
      t,
      cls: /^(responsive,|full-stack|MongoDB,|Express.js,|React.js|Node.js|REST|APIs,|JWT|auth)$/.test(t)
        ? "strong"
        : undefined,
    })),
  ..."Seeking an entry-level MERN Stack Developer role."
    .split(" ")
    .map((t) => ({ t, cls: "line2" })),
];

export const STATS: { value: number; cap: string }[] = [
  { value: 3, cap: "Deployed projects" },
  { value: 1, cap: "Internship" },
  { value: 2024, cap: "B.Sc. Computer Science" },
  { value: 7, cap: "Skill areas" },
];

/* ------------------------------ Skills ------------------------------ */

export const SKILL_GROUPS: { id: string; tab: string; items: string[] }[] = [
  { id: "languages", tab: "Languages", items: ["JavaScript", "Java", "SQL"] },
  {
    id: "backend",
    tab: "Backend",
    items: ["Node.js", "Express.js", "Spring Boot", "Hibernate", "JPA"],
  },
  {
    id: "frontend",
    tab: "Frontend",
    items: ["React.js", "Redux Toolkit", "Tailwind CSS", "Framer Motion"],
  },
  { id: "databases", tab: "Databases", items: ["MongoDB", "MySQL"] },
  {
    id: "tools",
    tab: "Tools",
    items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Postman", "Maven"],
  },
  { id: "cloud", tab: "Cloud", items: ["Vercel", "Netlify", "Render", "Heroku"] },
  {
    id: "core",
    tab: "Core",
    items: [
      "REST APIs",
      "JWT Authentication",
      "Spring Security",
      "JSON",
      "Docker (Basics)",
    ],
  },
];

/* ------------------------------ Projects ------------------------------ */

export type Project = {
  id: string;
  index: string;
  date: string;
  name: string;
  sub: string;
  desc: string;
  stack: string[];
  live: string;
  code: string;
  visual: "ride" | "hotel" | "craft";
};

export const PROJECTS: Project[] = [
  {
    id: "genzrides",
    index: "01",
    date: "Sep 2026",
    name: "GenZRides",
    sub: "Cab Booking & Ride Management Platform",
    desc: "Customer, driver and admin workflows with ride-status tracking, WhatsApp booking alerts and JWT auth.",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Framer Motion",
      "JWT",
    ],
    live: "https://genzrides.vercel.app/",
    code: "https://github.com/rahulrp17/GenZRides",
    visual: "ride",
  },
  {
    id: "aureliastay",
    index: "02",
    date: "Jul 2026",
    name: "AureliaStay",
    sub: "Luxury Hotel Booking Platform",
    desc: "Animated React interfaces, JWT-secured REST APIs, Redux Toolkit state and end-to-end hotel booking.",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Redux Toolkit",
      "Framer Motion",
    ],
    live: "https://aureliastay.vercel.app/",
    code: "https://github.com/rahulrp17/AureliaStay",
    visual: "hotel",
  },
  {
    id: "craftai",
    index: "03",
    date: "Jun 2026",
    name: "CraftAI",
    sub: "AI-Powered Handmade Marketplace",
    desc: "RESTful APIs, role-based JWT auth, an admin dashboard with Cloudinary uploads and an AI chatbot.",
    stack: [
      "React.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Cloudinary",
      "OpenRouterAI",
    ],
    live: "https://craftai-qb66.onrender.com/",
    code: "https://github.com/rahulrp17/CraftAI",
    visual: "craft",
  },
];

/* ------------------------------ Certifications ------------------------------ */

export const CERT = {
  title: "Full Stack Web Development",
  issuer: "Besant Technologies",
  year: "2024",
} as const;

/* ------------------------------ Experience ------------------------------ */

export const EXPERIENCE = {
  when: "Apr 2023 — May 2023",
  role: "Web Development Intern",
  org: "Fantasy Solution",
  points: [
    "Developed responsive web applications using HTML, CSS, JavaScript and React.js.",
    "Improved UI/UX design and optimized website performance.",
    "Collaborated with team members using Git for version control and project management.",
    "Performed frontend testing, debugging and issue resolution.",
    "Assisted in developing reusable, user-friendly interface components.",
  ],
} as const;

/* ------------------------------ Frames ------------------------------ */

export const FRAME_COUNT = 240;
export const FRAME_RANGE_X = 2.2; // cursor nudge, in frames
