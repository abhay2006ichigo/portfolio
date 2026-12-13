"use client";

import Image from "next/image";
import { Download } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { PokeballIcon } from "@/components/PokeballIcon";
import { RadarChart } from "@/components/RadarChart";
import type { UnifiedBattleRecord } from "@/types/battle-record";

interface HeroSectionProps {
  battleRecord: UnifiedBattleRecord | null;
}

export function HeroSection({ battleRecord }: HeroSectionProps) {
  const { trainer, radarStats } = portfolioConfig;

  const displayLevel = battleRecord?.combined.level ?? trainer.level;
  const totalXp = battleRecord?.combined.totalXp ?? trainer.baseXp;
  const xpProgress = battleRecord?.combined.xpProgressPercent ?? 72;
  const ghContribs = battleRecord?.github.totalContributions ?? 0;
  const lcSolved = battleRecord?.leetcode.totalSolved ?? 0;

  return (
    <section id="home" className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-1">
            <h1 className="font-display text-4xl font-black tracking-wider uppercase leading-[1.06] sm:text-5xl xl:text-[3.5rem]">
              <span className="block text-white">{trainer.firstName}</span>
              <span className="block text-[#FDE68A] drop-shadow-[0_0_20px_rgba(253,230,138,0.2)]">
                {trainer.lastName}
              </span>
            </h1>
          </div>

          <p className="text-lg font-semibold text-slate-200 sm:text-xl">
            {trainer.subtitle}
          </p>

          <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {trainer.bio}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#quests"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(255,255,255,0.22)] transition-all hover:-translate-y-0.5 hover:bg-cyan-50 hover:shadow-[0_0_28px_rgba(56,189,248,0.45)]"
            >
              <span>Explore Projects</span>
              <PokeballIcon theme="standard" className="group-hover:animate-pokemon-catch h-4 w-4" />
            </a>

            {trainer.resumeUrl && (
              <a
                href={trainer.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#1F2937] bg-[#131A2A] px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-white"
              >
                <span>View Resume</span>
                <Download className="h-4 w-4 text-slate-400" />
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Trainer Card HUD */}
        <div className="lg:col-span-6">
          <div className="hud-card-glow relative overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#131A2A]">
            {/* Background Illustration */}
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={trainer.avatarImage}
                alt={`${trainer.firstName} ${trainer.lastName} — Developer & Trainer HUD`}
                fill
                priority
                className="object-cover"
              />
              {/* Dark vignette for HUD readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/80 via-transparent to-[#0B0F19]/50" />

              {/* Floating Pokéballs add a little world-map energy to the trainer HUD. */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                <PokeballIcon theme="great" className="pokemon-float absolute top-[38%] left-[12%] h-6 w-6 opacity-70 drop-shadow-[0_0_12px_rgba(56,189,248,0.55)]" />
                <PokeballIcon theme="master" className="pokemon-float-delayed absolute bottom-[27%] left-[43%] h-5 w-5 opacity-60 drop-shadow-[0_0_12px_rgba(232,121,249,0.55)]" />
              </div>

              {/* Top-Left Level Badge */}
              <div className="absolute top-3.5 left-3.5 rounded-lg border border-slate-500/40 bg-[#0B0F19]/85 px-3 py-1.5 backdrop-blur-md">
                <div className="font-display text-base font-extrabold tracking-wider text-white sm:text-lg">
                  LV. {displayLevel}
                </div>
                <div className="font-mono text-[10px] font-semibold tracking-widest text-cyan-300 uppercase">
                  {trainer.classTitle}
                </div>
              </div>

              {/* Top-Right HP & Dynamic XP Bars */}
              <div className="absolute top-3.5 right-3.5 w-44 rounded-lg border border-slate-500/40 bg-[#0B0F19]/85 p-2.5 backdrop-blur-md sm:w-52">
                {/* HP Bar */}
                <div className="mb-2">
                  <div className="mb-1 flex items-center justify-between font-mono text-[11px] font-bold">
                    <span className="text-emerald-400">HP:</span>
                    <span className="text-slate-200">
                      {trainer.hp.current}/{trainer.hp.max}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-green-500 shadow-[0_0_8px_rgba(74,222,128,0.6)]"
                      style={{ width: `${(trainer.hp.current / trainer.hp.max) * 100}%` }}
                    />
                  </div>
                </div>

                {/* XP Bar */}
                <div>
                  <div className="mb-1 flex items-center justify-between font-mono text-[11px] font-bold">
                    <span className="text-amber-300">XP:</span>
                    <span className="text-slate-200">{totalXp.toLocaleString()}</span>
                  </div>
                  <p className="mb-1 font-mono text-[8px] text-slate-400">
                    +100 / repo · +40 / solved · +15 / contribution
                  </p>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 shadow-[0_0_8px_rgba(250,204,21,0.6)] transition-all duration-700"
                      style={{ width: `${xpProgress}%` }}
                    />
                  </div>
                  <div className="mt-1 flex items-center justify-between font-mono text-[9px] text-slate-400">
                    <span>GH: {ghContribs}</span>
                    <span>LC: {lcSolved}</span>
                  </div>
                </div>
              </div>

              {/* Bottom-Right Interactive Radar Pentagon Stat Chart */}
              <div className="absolute right-3 bottom-3">
                <RadarChart stats={radarStats} />
              </div>

              {/* Bottom-Left Live Status Pill */}
              <div className="absolute bottom-3.5 left-3.5 hidden items-center gap-2 rounded-full border border-emerald-500/30 bg-[#0B0F19]/85 px-3 py-1 backdrop-blur-md sm:inline-flex">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] font-medium text-emerald-300">
                  TRAINER ONLINE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
