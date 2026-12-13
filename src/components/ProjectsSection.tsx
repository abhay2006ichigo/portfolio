import Image from "next/image";
import { CodeXml, ExternalLink, Swords } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import type { ProjectConfig } from "@/config/portfolio";

const tagStyleMap: Record<string, string> = {
  Python: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  Cybersecurity: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
  "Machine Learning": "border-purple-400/30 bg-purple-400/10 text-purple-300",
  PyTorch: "border-fuchsia-400/30 bg-fuchsia-400/10 text-fuchsia-300",
  React: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  "Next.js": "border-slate-400/30 bg-slate-400/10 text-slate-200",
  TypeScript: "border-blue-400/30 bg-blue-400/10 text-blue-300",
  "C++": "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  FastAPI: "border-teal-400/30 bg-teal-400/10 text-teal-300",
  Tailwind: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
};

export function ProjectsSection() {
  const projects: ProjectConfig[] = portfolioConfig.projects;

  return (
    <section id="quests" className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/30 bg-amber-400/10 text-amber-300">
            <Swords className="h-4 w-4" />
          </span>
          <h2 className="font-display text-lg font-bold tracking-wider text-white uppercase sm:text-xl">
            FEATURED QUESTS (PROJECTS)
          </h2>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#1F2937] bg-[#131A2A]/90 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/40 hover:shadow-[0_12px_32px_-12px_rgba(56,189,248,0.3)]"
            >
              {/* Preview Thumbnail */}
              <div className="relative aspect-video w-full overflow-hidden border-b border-[#1F2937] bg-[#0B0F19]">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 rounded-md border border-amber-400/40 bg-[#0B0F19]/85 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300 backdrop-blur-sm">
                  {project.questRank}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  {/* Pokémon-type-styled tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                          tagStyleMap[tag] ??
                          "border-[#1F2937] bg-[#0B0F19] text-slate-300"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                {(project.liveUrl || project.sourceUrl) && (
                  <div className="mt-5 flex items-center gap-3 border-t border-[#1F2937] pt-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/95 px-3 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-cyan-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
                      >
                        <CodeXml className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
