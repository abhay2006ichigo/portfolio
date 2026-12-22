"use client";

import { useState } from "react";
import { portfolioConfig } from "@/config/portfolio";
import { PokeballIcon } from "@/components/PokeballIcon";

export function SkillsSection() {
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);

  return (
    <section id="skills" className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border border-[#262930] bg-[#111318]/95 p-6 sm:p-7">
          {/* Section Header */}
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#262930] pb-4">
            <div className="flex items-center gap-3">
              <PokeballIcon theme="poke" className="h-5 w-5" />
              <h2 className="font-mono text-base font-bold tracking-wider text-white uppercase sm:text-lg">
                03 // TECH INVENTORY &amp; SKILLS
              </h2>
            </div>
            <span className="hidden font-mono text-xs text-[#FF3B30] sm:inline">
              [ HOVER TO INSPECT LOADOUT ]
            </span>
          </div>

          {/* 5-Column RPG Stat Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {portfolioConfig.skills.map((skill) => {
              const isHovered = hoveredSkillId === skill.id;
              const avgPower = Math.round(((skill.atk + skill.def) / 2) * 10);

              return (
                <div
                  key={skill.id}
                  onMouseEnter={() => setHoveredSkillId(skill.id)}
                  onMouseLeave={() => setHoveredSkillId(null)}
                  className="group relative flex flex-col justify-between border border-[#262930] bg-[#0B0C0E]/95 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF3B30]/60"
                  style={{
                    boxShadow: isHovered ? `0 12px 28px -10px ${skill.glowColor}` : undefined,
                  }}
                >
                  {/* Tooltip for Tools & Frameworks */}
                  {isHovered && (
                    <div className="pointer-events-none absolute -top-2 left-1/2 z-20 w-56 -translate-x-1/2 -translate-y-full rounded-xl border border-slate-700 bg-[#131A2A] p-3 shadow-2xl">
                      <div className="mb-1.5 font-mono text-[10px] font-bold tracking-wider text-cyan-300 uppercase">
                        Equipped Loadout
                      </div>
                      <p className="mb-2 text-[11px] leading-snug text-slate-300">
                        {skill.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {skill.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded bg-[#0B0F19] px-1.5 py-0.5 font-mono text-[10px] text-slate-200 border border-[#1F2937]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Top Row: Pokeball + Skill Name */}
                  <div className="mb-4 flex items-center gap-2.5">
                    <PokeballIcon
                      theme={skill.ballTheme}
                      className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:scale-110"
                    />
                    <h3 className="text-sm font-bold tracking-tight text-white">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${skill.barGradient} transition-all duration-500`}
                        style={{
                          width: `${avgPower}%`,
                          boxShadow: `0 0 10px ${skill.glowColor}`,
                        }}
                      />
                    </div>

                    {/* ATK / DEF Stats */}
                    <div className="font-mono text-[11px] font-medium text-slate-400">
                      ATK: <span className="text-slate-200">{skill.atk}/10</span> / DEF:{" "}
                      <span className="text-slate-200">{skill.def}/10</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
