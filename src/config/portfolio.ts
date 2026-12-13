export type BallTheme = "great" | "master" | "poke" | "ultra" | "safari";

export interface SkillConfig {
  id: string;
  name: string;
  ballTheme: BallTheme;
  atk: number;
  def: number;
  accentColor: string;
  barGradient: string;
  glowColor: string;
  description: string;
  tools: string[];
}

export interface RadarStat {
  label: string;
  value: number; // 0 - 100
}

export interface ProjectConfig {
  id: string;
  title: string;
  questRank: "S-RANK" | "A-RANK" | "B-RANK";
  description: string;
  thumbnail: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
  featured?: boolean;
}

export interface TrainerAchievement {
  title: string;
  subtitle: string;
  badgeType: BallTheme;
}

export const portfolioConfig = {
  brand: {
    logoText: "<PokeDev.io />",
    ctaLabel: "Battle & Hire Me",
  },
  trainer: {
    firstName: "ABHAY",
    lastName: "VISHWAKRAMA",
    subtitle: "Hi, I'm Abhay — Developer & Trainer",
    level: 28,
    classTitle: "DEVELOPER",
    hp: {
      current: 100,
      max: 100,
    },
    baseXp: 1200,
    xpPerLevel: 500,
    bio: "Crafting resilient full-stack applications, hunting security vulnerabilities, and training intelligent ML models across the digital ecosystem. Specialized in Cybersecurity, Machine Learning, and Full-Stack Web Development.",
    aboutExtended:
      "I treat every engineering challenge like a high-stakes Gym Battle—combining offensive/defensive security thinking, data-driven machine learning pipelines, and crisp full-stack architecture. Whether I'm auditing network traffic, optimizing C++ algorithms on LeetCode, or shipping Next.js interfaces, I'm always grinding for the next level.",
    location: "India",
    status: "Open for Internships & Full-Time Roles",
    email: "abhay@pokedev.io",
    resumeUrl: undefined as string | undefined,
    avatarImage: "/images/trainer-avatar.svg",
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
      id: "cybersecurity",
      name: "Cybersecurity",
      ballTheme: "great",
      atk: 92,
      def: 95,
      accentColor: "#38BDF8",
      barGradient: "from-cyan-400 to-sky-500",
      glowColor: "rgba(56, 189, 248, 0.35)",
      description: "Network defense, vulnerability assessment & CTF exploitation",
      tools: ["Wireshark", "Burp Suite", "Nmap", "Metasploit", "OWASP", "Linux"],
    },
    {
      id: "machine-learning",
      name: "Machine Learning",
      ballTheme: "master",
      atk: 89,
      def: 91,
      accentColor: "#C084FC",
      barGradient: "from-purple-400 to-fuchsia-500",
      glowColor: "rgba(192, 132, 252, 0.35)",
      description: "Deep learning, anomaly detection & predictive modeling",
      tools: ["PyTorch", "Scikit-Learn", "TensorFlow", "Pandas", "NumPy", "OpenCV"],
    },
    {
      id: "web-dev",
      name: "Web Dev",
      ballTheme: "poke",
      atk: 96,
      def: 94,
      accentColor: "#F87171",
      barGradient: "from-rose-400 to-red-500",
      glowColor: "rgba(248, 113, 113, 0.35)",
      description: "Modern full-stack interfaces, APIs & real-time systems",
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    },
    {
      id: "python",
      name: "Python",
      ballTheme: "ultra",
      atk: 94,
      def: 90,
      accentColor: "#FACC15",
      barGradient: "from-amber-300 to-yellow-500",
      glowColor: "rgba(250, 204, 21, 0.35)",
      description: "Automation, security scripting, data pipelines & backends",
      tools: ["FastAPI", "Flask", "Scapy", "AsyncIO", "Pytest", "Jupyter"],
    },
    {
      id: "cpp",
      name: "C++",
      ballTheme: "safari",
      atk: 88,
      def: 86,
      accentColor: "#4ADE80",
      barGradient: "from-emerald-400 to-green-500",
      glowColor: "rgba(74, 222, 128, 0.35)",
      description: "Competitive programming, DSA & systems-level performance",
      tools: ["STL", "Modern C++20", "CMake", "GDB", "Memory Profiling", "DSA"],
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
      title: "Full-Stack Ace",
      subtitle: "Next.js, TypeScript & Cloud APIs",
      badgeType: "poke",
    },
    {
      title: "Algorithm Grinder",
      subtitle: "Daily C++ & Python Problem Solving",
      badgeType: "ultra",
    },
  ] satisfies TrainerAchievement[],
  projects: [
    {
      id: "sentinel-ids",
      title: "SentinelNet IDS",
      questRank: "S-RANK",
      description:
        "Real-time network intrusion detection system combining Scapy packet inspection with an ML anomaly classifier and a live WebSocket threat HUD.",
      thumbnail: "/images/quest-cyber.svg",
      tags: ["Python", "Cybersecurity", "PyTorch", "Next.js"],
      featured: true,
    },
    {
      id: "cortex-vision",
      title: "CortexVision AI",
      questRank: "A-RANK",
      description:
        "End-to-end machine learning workbench for training, evaluating, and visualizing computer vision and tabular models with interactive confusion matrices.",
      thumbnail: "/images/quest-ml.svg",
      tags: ["Machine Learning", "Python", "React", "FastAPI"],
      featured: true,
    },
    {
      id: "pokedev-arena",
      title: "PokeDev Arena",
      questRank: "S-RANK",
      description:
        "Full-stack competitive coding & developer telemetry platform featuring live GitHub/LeetCode sync, custom C++ judge sandbox, and RPG progression.",
      thumbnail: "/images/quest-web.svg",
      tags: ["TypeScript", "Next.js", "C++", "Tailwind"],
      featured: true,
    },
  ] satisfies ProjectConfig[],
};
