export type ProjectCategory = "Cybersecurity" | "ML / AI" | "Web Dev";

export interface Project {
  id: string;
  title: string;
  questType: ProjectCategory;
  description: string;
  highlights?: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "trusthire",
    title: "TrustHire",
    questType: "Cybersecurity",
    description:
      "AI-powered recruitment verification platform built for PromptWars 2026 (H2S x Google for Developers) to combat fake job offers, company impersonation, and recruitment scams.",
    highlights: [
      "Job Offer Verification & Explainable AI Risk Analysis",
      "SHA-256 Document Fingerprinting for tamper detection",
      "Employer Authentication & Transparent Fraud Registry",
    ],
    techStack: ["Cybersecurity", "AI / ML", "SHA-256", "Web Dev"],
    githubUrl: "https://github.com/abhay2006ichigo/trusthire",
    liveUrl: "https://trusthire-wk91.vercel.app",
    featured: true,
  },
  {
    id: "opportunity-radar",
    title: "Opportunity Radar",
    questType: "ML / AI",
    description:
      "An intelligent, live web-powered radar that helps Indian college students discover currently open internships, hackathons, competitions, scholarships, fellowships, and open-source programs matched to their profile.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Google Gen AI SDK", "TinyFish API"],
    githubUrl: "https://github.com/abhay2006ichigo/growthsquare",
    featured: true,
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    questType: "Web Dev",
    description:
      "A personal finance management application designed to help users track daily expenses, manage budgets, categorize transactions, and visualize spending habits through an intuitive analytics dashboard.",
    techStack: ["Web Dev", "Authentication", "Data Visualization"],
    githubUrl: "https://github.com/abhay2006ichigo/Mini-project-Expense-tracker",
    liveUrl: "https://mini-project-expense-tracker-expens.vercel.app/login",
    featured: true,
  },
];
