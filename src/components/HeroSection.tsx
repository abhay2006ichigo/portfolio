"use client";

import React from "react";
import { ArrowRight, FlaskConical, Heart, Save, Swords, BarChart3 } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import type { UnifiedBattleRecord } from "@/types/battle-record";

interface HeroSectionProps {
  battleRecord: UnifiedBattleRecord | null;
  onOpenBattleModal: () => void;
}

const questMenu = [
  { num: "01", label: "SELECTED WORK", tag: "[ QUESTS ]", href: "#projects", icon: Swords, active: true },
  { num: "02", label: "PLAYER BIO", tag: "[ ABOUT ]", href: "#about", icon: Heart, active: false },
  { num: "03", label: "TECH INVENTORY", tag: "[ SKILLS ]", href: "#skills", icon: FlaskConical, active: false },
  { num: "04", label: "BATTLE RECORD", tag: "[ STATS ]", href: "#battle-record", icon: BarChart3, active: false },
];

export function HeroSection({ battleRecord, onOpenBattleModal }: HeroSectionProps) {
  const { trainer } = portfolioConfig;
  const displayLevel = battleRecord?.combined.level ?? trainer.level;
  const displayScore = String(battleRecord?.combined.totalXp ?? trainer.baseXp).padStart(6, "0");

  return (
    <section id="home" className="relative mx-auto max-w-7xl px-4 pt-10 pb-6 sm:px-6 lg:px-8 lg:pt-14">
      {/* Centered Giant 2-Line Title */}
      <div className="text-center">
        <h1 className="font-display text-4xl font-black tracking-widest text-white uppercase drop-shadow-[0_0_24px_rgba(255,255,255,0.22)] sm:text-6xl lg:text-7xl">
          <span className="block">{trainer.firstName}</span>
          <span className="mt-1 block">{trainer.lastName}</span>
        </h1>
        <p className="mt-4 font-mono text-xs tracking-[0.22em] text-zinc-400 uppercase sm:text-sm">
          CYBERSECURITY STUDENT — LEVEL {displayLevel} SECURITY RESEARCHER
        </p>
      </div>

      {/* 3-Column Arcade Console Layout */}
      <div className="mt-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Panel: P1 // PLAYER STATUS */}
        <div className="lg:col-span-4">
          <div className="border border-[#262930] bg-[#111318]/95 shadow-2xl">
            <div className="border-b border-[#262930] bg-[#161920] px-4 py-2 font-mono text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
              P1 // PLAYER STATUS
            </div>
            <div className="p-4">
              <div className="flex items-start gap-3.5">
                <img
                  src={trainer.avatarImage}
                  alt={`${trainer.firstName} ${trainer.lastName} pixel avatar`}
                  className="h-20 w-20 shrink-0 border border-[#2e323b] bg-[#0B0C0E] object-cover p-1"
                />
                <div className="min-w-0 flex-1 space-y-2 font-mono text-[11px]">
                  <div className="font-bold text-zinc-200 uppercase">
                    LVL. {displayLevel} // {trainer.classTitle}
                  </div>
                  {/* Red XP Progress Bar */}
                  <div className="h-2 w-full bg-[#262930]">
                    <div className="h-full w-[78%] bg-[#FF3B30] shadow-[0_0_10px_rgba(255,59,48,0.65)]" />
                  </div>
                  <div className="space-y-1 text-[10px] text-zinc-400">
                    <div className="flex items-center justify-between">
                      <span>HP [■■■■■■■■■■]</span>
                      <span className="text-zinc-200">100%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>MP [■■■■■■■■■■]</span>
                      <span className="text-zinc-200">100% (SEC)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Loadout Tags */}
              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#262930] pt-3 font-mono text-[10px] text-zinc-300">
                <span className="border border-[#262930] bg-[#0B0C0E] px-2 py-0.5">+ PYTHON</span>
                <span className="border border-[#262930] bg-[#0B0C0E] px-2 py-0.5">+ C++</span>
                <span className="border border-[#262930] bg-[#0B0C0E] px-2 py-0.5">+ LINUX</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Panel: SELECT QUEST + Crimson CTA */}
        <div className="lg:col-span-5">
          <div className="border border-[#262930] bg-[#111318]/95 shadow-2xl">
            <div className="border-b border-[#262930] bg-[#161920] px-4 py-2 font-mono text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
              SELECT QUEST
            </div>
            <div className="space-y-1 p-3 font-mono text-xs">
              {questMenu.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.num}
                    href={item.href}
                    className="group flex items-center justify-between px-3 py-2 transition-colors hover:bg-[#1B1E26]"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className={item.active ? "text-[#FF3B30]" : "text-transparent group-hover:text-[#FF3B30]"}>
                        ▶
                      </span>
                      <span className={item.active ? "font-bold text-[#FF3B30]" : "text-zinc-400 group-hover:text-white"}>
                        {item.num} // {item.label}
                      </span>
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 group-hover:text-white">
                      <span>{item.tag}</span>
                      <Icon className={`h-3.5 w-3.5 ${item.active ? "text-[#FF3B30]" : "text-zinc-500 group-hover:text-[#FF3B30]"}`} />
                    </span>
                  </a>
                );
              })}

              <button
                type="button"
                onClick={onOpenBattleModal}
                className="group flex w-full cursor-pointer items-center justify-between px-3 py-2 transition-colors hover:bg-[#1B1E26]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-transparent group-hover:text-[#FF3B30]">▶</span>
                  <span className="text-zinc-400 group-hover:text-white">05 // SAVE GAME</span>
                </span>
                <span className="flex items-center gap-2 text-zinc-400 group-hover:text-white">
                  <span>[ CONTACT ]</span>
                  <Save className="h-3.5 w-3.5 text-zinc-500 group-hover:text-[#FF3B30]" />
                </span>
              </button>
            </div>
          </div>

          {/* Crimson CTA Button with Corner Brackets */}
          <div className="mt-5 flex justify-center">
            <a
              href="#battle-record"
              className="retro-btn-primary group relative inline-flex w-full max-w-sm items-center justify-between px-5 py-3 font-mono"
            >
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold tracking-wider uppercase sm:text-sm">
                  [ ▶ PRESS START TO EXPLORE ]
                </span>
                <span className="mt-0.5 text-[10px] text-red-100/85">
                  Ⓐ SELECT &nbsp;&nbsp; Ⓑ BACK
                </span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Right Visual: Retro Handheld Console + Cartridge Line-Art */}
        <div className="hidden justify-center lg:col-span-3 lg:flex">
          <svg
            viewBox="0 0 240 240"
            className="retro-float h-60 w-60 drop-shadow-[0_16px_28px_rgba(0,0,0,0.65)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Cartridge (top-left tilted) */}
            <g transform="translate(18, 62) rotate(-18)">
              <rect x="0" y="0" width="68" height="76" rx="6" fill="#111318" stroke="#D4D4D8" strokeWidth="2" />
              <rect x="8" y="10" width="52" height="34" rx="2" fill="#FF3B30" stroke="#F4F4F5" strokeWidth="1.5" />
              <rect x="14" y="16" width="40" height="22" fill="#111318" />
              <rect x="20" y="22" width="12" height="10" fill="#FF3B30" />
              <line x1="12" y1="56" x2="56" y2="56" stroke="#71717A" strokeWidth="2" />
              <line x1="12" y1="63" x2="44" y2="63" stroke="#71717A" strokeWidth="2" />
            </g>

            {/* Handheld Console */}
            <g transform="translate(96, 36) rotate(12)">
              <rect x="0" y="0" width="108" height="168" rx="12" fill="#111318" stroke="#E4E4E7" strokeWidth="2.5" />
              {/* Screen Bezel */}
              <rect x="12" y="14" width="84" height="70" rx="6" fill="#FF3B30" stroke="#F4F4F5" strokeWidth="1.5" />
              {/* Inner Pixel Screen */}
              <rect x="22" y="24" width="64" height="50" rx="2" fill="#0B0C0E" />
              {/* Mini Retro Platformer Scene on Screen */}
              <rect x="28" y="60" width="52" height="4" fill="#F4F4F5" />
              <rect x="34" y="48" width="8" height="12" fill="#FF3B30" />
              <rect x="54" y="40" width="14" height="4" fill="#A1A1AA" />
              <rect x="66" y="28" width="6" height="6" fill="#FBBF24" />
              {/* D-Pad */}
              <rect x="24" y="102" width="10" height="28" rx="1" fill="#27272A" stroke="#D4D4D8" strokeWidth="1.5" />
              <rect x="15" y="111" width="28" height="10" rx="1" fill="#27272A" stroke="#D4D4D8" strokeWidth="1.5" />
              {/* A / B Crimson Buttons */}
              <circle cx="82" cy="110" r="8" fill="#FF3B30" stroke="#F4F4F5" strokeWidth="1.5" />
              <circle cx="63" cy="122" r="8" fill="#FF3B30" stroke="#F4F4F5" strokeWidth="1.5" />
              {/* Speaker Grilles */}
              <line x1="68" y1="146" x2="76" y2="156" stroke="#71717A" strokeWidth="2" strokeLinecap="round" />
              <line x1="76" y1="146" x2="84" y2="156" stroke="#71717A" strokeWidth="2" strokeLinecap="round" />
              <line x1="84" y1="146" x2="92" y2="156" stroke="#71717A" strokeWidth="2" strokeLinecap="round" />
            </g>
          </svg>
        </div>
      </div>

      {/* Bottom Arcade Index Bar */}
      <div className="mt-12 border-t border-[#262930] pt-4 font-mono text-xs">
        <div className="grid grid-cols-1 gap-3 border-b border-[#262930] pb-4 text-zinc-400 sm:grid-cols-3">
          <a href="#projects" className="hover:text-white transition-colors">
            <span className="text-zinc-500">01</span> SELECTED WORK
          </a>
          <a href="#github-repos" className="border-zinc-800 hover:text-white transition-colors sm:border-l sm:pl-4">
            <span className="text-zinc-500">02</span> ARCHIVE
          </a>
          <a href="#battle-record" className="border-zinc-800 hover:text-white transition-colors sm:border-l sm:pl-4">
            <span className="text-zinc-500">03</span> PLAY
          </a>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
          <span>INDEX 2026 // INSERT COIN</span>
          <div className="flex items-center gap-6">
            <span>
              SCORE: <span className="text-zinc-200">{displayScore}</span>
            </span>
            <span>VER: 1.0.4</span>
          </div>
        </div>
      </div>
    </section>
  );
}
