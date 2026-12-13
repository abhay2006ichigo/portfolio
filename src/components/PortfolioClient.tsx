"use client";

import { useState } from "react";
import { portfolioConfig } from "@/config/portfolio";
import type { UnifiedBattleRecord } from "@/types/battle-record";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { BadgesSection } from "@/components/BadgesSection";
import { BattleRecordSection } from "@/components/BattleRecordSection";
import { GitHubReposSection } from "@/components/GitHubReposSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { BattleModal } from "@/components/BattleModal";
import { PokeballIcon } from "@/components/PokeballIcon";

interface PortfolioClientProps {
  initialBattleRecord: UnifiedBattleRecord;
}

export function PortfolioClient({ initialBattleRecord }: PortfolioClientProps) {
  const [battleRecord, setBattleRecord] =
    useState<UnifiedBattleRecord>(initialBattleRecord);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/battle-record?refresh=1", {
        cache: "no-store",
      });
      if (res.ok) {
        const freshData: UnifiedBattleRecord = await res.json();
        setBattleRecord(freshData);
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0B0F19] bg-cyber-grid">
      {/* Subtle radial ambient glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(56, 189, 248, 0.16), transparent)",
        }}
      />

      <Navbar onOpenBattleModal={() => setModalOpen(true)} />

      <main className="pb-16">
        <HeroSection battleRecord={battleRecord} />
        <SkillsSection />
        <BadgesSection />
        <BattleRecordSection
          battleRecord={battleRecord}
          isRefreshing={isRefreshing}
          onRefresh={handleRefresh}
        />
        <GitHubReposSection />
        <ProjectsSection />
        <AboutSection />
      </main>

      <footer className="border-t border-[#1F2937] bg-[#0B0F19]/90 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <PokeballIcon theme="standard" className="h-4 w-4" />
            <span>
              {portfolioConfig.brand.logoText} — Crafted by{" "}
              <span className="text-slate-200 font-semibold">
                {portfolioConfig.trainer.firstName} {portfolioConfig.trainer.lastName}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs text-slate-400">
            <a
              href={portfolioConfig.trainer.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              GitHub
            </a>
            <a
              href={portfolioConfig.trainer.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              LeetCode
            </a>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="text-cyan-300 hover:underline cursor-pointer"
            >
              Battle &amp; Hire Me
            </button>
          </div>
        </div>
      </footer>

      <BattleModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
