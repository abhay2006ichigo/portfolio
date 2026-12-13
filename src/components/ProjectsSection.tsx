"use client";

import { useState } from "react";
import { ExternalLink, Github, Swords } from "lucide-react";
import { PokeballIcon } from "@/components/PokeballIcon";
import { projects } from "@/config/projects";
import type { Project } from "@/config/projects";

type QuestFilter = "All Quests" | "Cybersecurity" | "ML / AI" | "Web Dev";

const filters: QuestFilter[] = ["All Quests", "Cybersecurity", "ML / AI", "Web Dev"];

const categoryStyles: Record<string, string> = {
  Cybersecurity: "from-cyan-500/20 via-slate-900 to-blue-950/80 text-cyan-200",
  "ML / AI": "from-purple-500/20 via-slate-900 to-fuchsia-950/80 text-purple-200",
  "Web Dev": "from-rose-500/20 via-slate-900 to-orange-950/80 text-rose-200",
};

const tagStyleMap: Record<string, string> = {
  Python: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  Scapy: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  Cybersecurity: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
  "Machine Learning": "border-purple-400/30 bg-purple-400/10 text-purple-300",
  PyTorch: "border-fuchsia-400/30 bg-fuchsia-400/10 text-fuchsia-300",
  FastAPI: "border-teal-400/30 bg-teal-400/10 text-teal-300",
  "Next.js": "border-slate-400/30 bg-slate-400/10 text-slate-200",
  TypeScript: "border-blue-400/30 bg-blue-400/10 text-blue-300",
  PostgreSQL: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  "Tailwind CSS": "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
  "AI / ML": "border-purple-400/30 bg-purple-400/10 text-purple-300",
  "SHA-256": "border-amber-400/30 bg-amber-400/10 text-amber-300",
  "Web Dev": "border-rose-400/30 bg-rose-400/10 text-rose-300",
  "Google Gen AI SDK": "border-violet-400/30 bg-violet-400/10 text-violet-300",
  "TinyFish API": "border-teal-400/30 bg-teal-400/10 text-teal-300",
  Authentication: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  "Data Visualization": "border-indigo-400/30 bg-indigo-400/10 text-indigo-300",
};

function matchesFilter(project: Project, filter: QuestFilter) {
  if (filter === "All Quests") return true;
  return project.questType === filter;
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<QuestFilter>("All Quests");
  const visibleProjects = projects.filter(
    (project) => project.featured && matchesFilter(project, activeFilter),
  );

  return (
    <section id="quests" className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/30 bg-amber-400/10 text-amber-300">
            <Swords className="h-4 w-4" />
          </span>
          <h2 className="font-display text-lg font-bold tracking-wider text-white uppercase sm:text-xl">
            FEATURED QUESTS (PROJECTS)
          </h2>
        </div>

        <div className="mb-6 flex flex-wrap gap-2" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                activeFilter === filter
                  ? "border-cyan-300/60 bg-cyan-300/15 text-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.16)]"
                  : "border-slate-700 bg-[#131A2A] text-slate-400 hover:border-slate-500 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const category = project.questType;
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#263247] bg-[#131A2A] transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/45 hover:shadow-[0_12px_36px_-12px_rgba(56,189,248,0.34)]"
              >
                <div className="relative flex aspect-video w-full items-end overflow-hidden border-b border-[#263247] bg-[#0B0F19]">
                  {project.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={project.image} alt={`${project.title} preview`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-5 ${categoryStyles[category] ?? "from-cyan-500/20 via-slate-900 to-slate-950 text-cyan-200"}`}>
                      <div className="flex items-center justify-between">
                        <PokeballIcon theme={category === "ML / AI" ? "master" : category === "Web Dev" ? "poke" : "great"} className="h-9 w-9 opacity-90" />
                        <span className="rounded-md border border-white/15 bg-black/20 px-2 py-1 font-mono text-[10px] font-bold tracking-widest text-white/75">QUEST LOG</span>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50">Featured Project</p>
                        <p className="mt-1 text-2xl font-black tracking-tight text-white">{category}</p>
                      </div>
                    </div>
                  )}
                  <span className="absolute top-3 right-3 rounded-md border border-amber-400/40 bg-[#0B0F19]/85 px-2 py-1 font-mono text-[10px] font-bold text-amber-300 backdrop-blur-sm">
                    {category.toUpperCase()} QUEST
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-white transition-colors group-hover:text-cyan-300">{project.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-400">{project.description}</p>
                    {project.highlights && (
                      <ul className="space-y-1.5 pl-4 text-xs leading-relaxed text-slate-300 marker:text-cyan-400">
                        {project.highlights.map((highlight) => <li key={highlight} className="list-disc">{highlight}</li>)}
                      </ul>
                    )}
                    <div className="flex flex-wrap gap-1.5 pt-1" aria-label="Technology stack">
                      {project.techStack.map((tag) => (
                        <span key={tag} className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${tagStyleMap[tag] ?? "border-[#1F2937] bg-[#0B0F19] text-slate-300"}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-[#263247] pt-4">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#334155] bg-[#0B0F19] px-3 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-cyan-400/50 hover:text-white">
                      <Github className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/95 px-3 py-2 text-xs font-bold text-slate-950 transition-all hover:bg-cyan-300 hover:shadow-[0_0_18px_rgba(34,211,238,0.25)]">
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
