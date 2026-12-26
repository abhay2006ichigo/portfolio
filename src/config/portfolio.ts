export type BallTheme = "great" | "master" | "poke" | "ultra" | "safari";

export interface SkillConfig {
  id: string;
  slot: string;
  name: string;
  categoryLabel: string;
  accent: "green" | "cyan" | "purple";
  description: string;
  tools: string[];
}

export interface RadarStat {
  label: string;
  value: number; // 0 - 100
}

export interface TrainerAchievement {
  title: string;
  subtitle: string;
  badgeType: BallTheme;
}

export interface CertificateBadge {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  documentUrl?: string;
  image?: string;
  badgeType: BallTheme;
}

export const portfolioConfig = {
  brand: {
    logoText: "<RetroSec.io />",
    ctaLabel: "Battle & Hire Me",
  },
  trainer: {
    firstName: "ABHAY",
    lastName: "VISHWAKRAMA",
    subtitle: "Hi, I'm Abhay — Cybersecurity Student & Player 1",
    level: 19,
    classTitle: "CYBERSEC",
    hp: {
      current: 100,
      max: 100,
    },
    baseXp: 1200,
    xpPerLevel: 500,
    xpRewards: {
      githubContribution: 15,
      githubRepository: 100,
      leetcodeSolved: 40,
    },
    bio: "Cybersecurity student exploring offensive & defensive security, hunting vulnerabilities, and building security-focused tools and ML models. Focused on Cybersecurity, Machine Learning, and Python/C++.",
    aboutExtended:
      "I treat every security challenge like a high-stakes Boss Battle—combining offensive/defensive security thinking, network analysis, and data-driven machine learning. Whether I'm auditing network traffic, practicing CTF challenges, or sharpening C++ & Python problem-solving on LeetCode, I'm always grinding for the next level.",
    location: "India",
    status: "Cybersecurity Student · Open for Internships",
    email: "abhay2006.ab@gmail.com",
    resumeUrl: undefined as string | undefined,
    avatarImage: "/images/player-avatar.jpg",
    socials: {
      github: "https://github.com/abhay2006ichigo",
      leetcode: "https://leetcode.com/u/abhay2006_/",
      linkedin: "https://linkedin.com/in/abhayvishwakrama",
      twitter: "https://x.com/abhay2006ichigo",
    },
  },
  usernames: {
    github: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "abhay2006ichigo",
    leetcode: process.env.NEXT_PUBLIC_LEETCODE_USERNAME || "abhay2006_",
  },
  radarStats: [
    { label: "Speed", value: 90 },
    { label: "Web Dev", value: 95 },
    { label: "AI/ML", value: 89 },
    { label: "Security", value: 93 },
    { label: "Logic", value: 92 },
  ] satisfies RadarStat[],
  skills: [
    {
      id: "web-development",
      slot: "SLOT 01",
      name: "Web Development",
      categoryLabel: "API & AI WEB SYSTEMS",
      accent: "cyan",
      description: "Backend web frameworks and AI-powered application integration",
      tools: ["FastAPI", "Flask", "Prompt Engineering", "AI Integration"],
    },
    {
      id: "python-development",
      slot: "SLOT 02",
      name: "Python Development",
      categoryLabel: "CORE SCRIPTING & OOP",
      accent: "green",
      description: "HTTP automation, object-oriented design, and algorithmic problem solving",
      tools: [
        "Python",
        "Requests",
        "Object-Oriented Programming (OOP)",
        "Data Structures & Algorithms (DSA)",
      ],
    },
    {
      id: "machine-learning-ai",
      slot: "SLOT 03",
      name: "Machine Learning & AI",
      categoryLabel: "INTELLIGENT SYSTEMS",
      accent: "purple",
      description: "Foundational machine learning, generative models, and autonomous agent workflows",
      tools: ["ML Fundamentals", "Prompt Engineering", "Generative AI", "AI Agents"],
    },
    {
      id: "cybersecurity",
      slot: "SLOT 04",
      name: "Cybersecurity",
      categoryLabel: "OFFENSIVE & DEFENSIVE OPS",
      accent: "green",
      description: "Linux environments, network reconnaissance, and web application security",
      tools: ["Linux", "Kali Linux", "Nmap", "Computer Networking", "Web Application Security"],
    },
    {
      id: "cpp-development",
      slot: "SLOT 05",
      name: "C++ Development",
      categoryLabel: "ALGORITHMS & DSA",
      accent: "cyan",
      description: "Structured problem solving, complexity analysis, and core data structures",
      tools: ["C++", "OOP", "DSA", "Problem Solving", "Time & Space Complexity", "Algorithms"],
    },
    {
      id: "tools-platforms",
      slot: "SLOT 06",
      name: "Tools & Platforms",
      categoryLabel: "DEV & DEPLOYMENT GEAR",
      accent: "purple",
      description: "Version control, terminal workflows, databases, and cloud deployment",
      tools: ["Git", "GitHub", "Linux Terminal", "Supabase", "Vercel", "VS Code", "PostgreSQL"],
    },
  ] satisfies SkillConfig[],
  achievements: [
    {
      title: "Cyber Guardian",
      subtitle: "Security Auditing & Packet Defense",
      badgeType: "great",
    },
    {
      title: "Neural Architect",
      subtitle: "ML Pipelines & Anomaly Detection",
      badgeType: "master",
    },
    {
      title: "CTF & Lab Challenger",
      subtitle: "Network Analysis, Linux & Security Labs",
      badgeType: "poke",
    },
    {
      title: "Algorithm Grinder",
      subtitle: "Daily C++ & Python Problem Solving",
      badgeType: "ultra",
    },
  ] satisfies TrainerAchievement[],
  certificates: [
    {
      id: "coursera-create-first-python-program",
      title: "Create Your First Python Program From UST",
      issuer: "Coursera",
      date: "Dec 12, 2026",
      credentialUrl: "https://coursera.org/verify/LXYFI93NWZ67",
      documentUrl: "/certificates/create-your-first-python-program-from-ust.pdf",
      badgeType: "ultra",
    },
    {
      id: "hackerrank-python-basic",
      title: "Python (Basic)",
      issuer: "HackerRank",
      date: "Dec 14, 2026",
      credentialUrl: "https://www.hackerrank.com/certificates/9f8866f1f68f",
      documentUrl: "/certificates/hackerrank-python-basic.jpg",
      badgeType: "safari",
    },
    {
      id: "promptwars-codex-monarch",
      title: "PromptWars x Codex Monarch — Vibe-Coding Hackathon",
      issuer: "Google for Developers · H2S · Scalive",
      date: "Nov 29, 2026",
      documentUrl: "/certificates/promptwars-codex-monarch.jpg",
      badgeType: "master",
    },
    {
      id: "the-code-heist-1st-runner-up",
      title: "The Code Heist — 1st Runner-Up",
      issuer: "GDG on Campus LNCTS · LNCT Group of Colleges",
      date: "Dec 19, 2026",
      documentUrl: "/certificates/the-code-heist-1st-runner-up.jpg",
      badgeType: "great",
    },
  ] satisfies CertificateBadge[],
};
