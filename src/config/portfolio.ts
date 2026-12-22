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
      atk: 2,
      def: 3,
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
      atk: 1,
      def: 3,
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
      atk: 5,
      def: 4,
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
      atk: 6,
      def: 8,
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
      atk: 5,
      def: 4,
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
