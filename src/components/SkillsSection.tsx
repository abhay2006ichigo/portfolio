"use client";

import React, { useState } from "react";
import {
  BrainCircuit,
  Code2,
  Cpu,
  Globe,
  Layers,
  ShieldAlert,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { portfolioConfig, SkillConfig } from "@/config/portfolio";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "web-development": Globe,
  "python-development": Code2,
  "machine-learning-ai": BrainCircuit,
  cybersecurity: ShieldAlert,
  "cpp-development": Cpu,
  "tools-platforms": Wrench,
};

const accentStyles: Record<
  SkillConfig["accent"],
  {
    badge: string;
    iconBox: string;
    borderHover: string;
    glow: string;
    bar: string;
    dot: string;
    chipHover: string;
  }
> = {
  green: {
    badge: "border-emerald-400/40 bg-emerald-500/10 text-emerald-300",
    iconBox: "border-emerald-400/40 bg-emerald-500/10 text-emerald-400",
    borderHover: "hover:border-emerald-400/60",
    glow: "0 12px 32px -12px rgba(52, 211, 153, 0.32)",
    bar: "from-emerald-400 via-green-400 to-cyan-400",
    dot: "bg-emerald-400",
    chipHover: "group-hover:border-emerald-400/30",
  },
  cyan: {
    badge: "border-cyan-400/40 bg-cyan-500/10 text-cyan-300",
    iconBox: "border-cyan-400/40 bg-cyan-500/10 text-cyan-400",
    borderHover: "hover:border-cyan-400/60",
    glow: "0 12px 32px -12px rgba(34, 211, 238, 0.32)",
    bar: "from-cyan-400 via-sky-400 to-emerald-400",
    dot: "bg-cyan-400",
    chipHover: "group-hover:border-cyan-400/30",
  },
  purple: {
    badge: "border-purple-400/40 bg-purple-500/10 text-purple-300",
    iconBox: "border-purple-400/40 bg-purple-500/10 text-purple-400",
    borderHover: "hover:border-purple-400/60",
    glow: "0 12px 32px -12px rgba(192, 132, 252, 0.32)",
    bar: "from-purple-400 via-fuchsia-400 to-cyan-400",
    dot: "bg-purple-400",
    chipHover: "group-hover:border-purple-400/30",
  },
};

export function SkillsSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { skills } = portfolioConfig;
  const totalModules = skills.reduce((sum, cat) => sum + cat.tools.length, 0);

  return (
    <section id="skills" className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border border-[#262930] bg-[#111318]/95 p-6 sm:p-7">
          {/* Header Bar */}
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#262930] pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-emerald-400/40 bg-emerald-500/10 text-emerald-400">
                <Layers className="h-4.5 w-4.5" />
              </span>
              <div>
                <h2 className="font-mono text-base font-bold tracking-wider text-white uppercase sm:text-lg">
                  03 // EQUIPPED LOADOUT
                </h2>
                <p className="font-mono text-xs text-zinc-400">
                  Character technical inventory &amp; active equipment slots
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                [ {skills.length} SLOTS EQUIPPED ]
              </span>
              <span className="inline-flex items-center gap-1.5 border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1 text-cyan-300">
                <Terminal className="h-3 w-3" />
                [ {totalModules} MODULES ]
              </span>
            </div>
          </div>

          {/* 6-Category RPG Equipment Slots Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((category) => {
              const Icon = categoryIcons[category.id] ?? Sparkles;
              const style = accentStyles[category.accent];
              const isHovered = hoveredId === category.id;

              return (
                <article
                  key={category.id}
                  onMouseEnter={() => setHoveredId(category.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group relative flex flex-col justify-between border border-[#262930] bg-[#0B0C0E]/95 p-5 transition-all duration-300 hover:-translate-y-1 ${style.borderHover}`}
                  style={{
                    boxShadow: isHovered ? style.glow : undefined,
                  }}
                >
                  <div>
                    {/* Slot Top Meta Row */}
                    <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px]">
                      <span className={`border px-2 py-0.5 font-bold tracking-wider uppercase ${style.badge}`}>
                        {category.slot} // {category.categoryLabel}
                      </span>
                      <span className="flex items-center gap-1.5 text-zinc-400">
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        ACTIVE
                      </span>
                    </div>

                    {/* Category Title + Icon */}
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center border transition-transform duration-300 group-hover:scale-105 ${style.iconBox}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-mono text-sm font-bold tracking-wide text-white uppercase sm:text-base">
                          {category.name}
                        </h3>
                        <p className="mt-0.5 text-xs leading-snug text-zinc-400">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    {/* Animated Energy / Slot Charge Bar (no invented proficiency levels) */}
                    <div className="mt-4">
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                        <span>LOADOUT STATUS</span>
                        <span className="text-zinc-300">[ {category.tools.length} EQUIPPED ]</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden bg-[#1A1D24]">
                        <div
                          className={`h-full w-full origin-left bg-gradient-to-r ${style.bar} transition-transform duration-500 ease-out group-hover:scale-x-100 scale-x-[0.88]`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Equipment Item Slots */}
                  <div className="mt-4 border-t border-[#1D2028] pt-3.5">
                    <div className="flex flex-wrap gap-2">
                      {category.tools.map((tool) => (
                        <span
                          key={tool}
                          className={`inline-flex items-center gap-1.5 border border-[#262930] bg-[#111318] px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition-colors duration-200 group-hover:text-white ${style.chipHover}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${style.dot} opacity-80`} />
                          <span>{tool}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
