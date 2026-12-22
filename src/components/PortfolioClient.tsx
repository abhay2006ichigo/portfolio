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
    <div className="relative min-h-screen bg-[#0B0C0E] bg-retro-grid">
      {/* Subtle CRT scanlines overlay */}
      <div className="retro-scanlines pointer-events-none fixed inset-0 z-50 opacity-20" />

      {/* Subtle radial ambient glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] opacity-35"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255, 59, 48, 0.14), transparent)",
        }}
      />

      <Navbar
        onOpenBattleModal={() => setModalOpen(true)}
        level={battleRecord?.combined.level}
        score={battleRecord?.combined.totalXp}
      />

      <main className="pb-16">
        <HeroSection
          battleRecord={battleRecord}
          onOpenBattleModal={() => setModalOpen(true)}
        />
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

      <footer className="border-t border-[#262930] bg-[#0B0C0E]/95 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 font-mono text-xs text-zinc-400">
            <PokeballIcon theme="poke" className="h-4 w-4" />
            <span>
              © 2026 {portfolioConfig.trainer.firstName} {portfolioConfig.trainer.lastName} // INSERT COIN //{" "}
              <span className="text-[#FF3B30]">P1</span>
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs text-zinc-400">
            <a
              href={portfolioConfig.trainer.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              [ GITHUB ]
            </a>
            <a
              href={portfolioConfig.trainer.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              [ LEETCODE ]
            </a>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="text-[#FF3B30] hover:underline cursor-pointer"
            >
              [ SAVE GAME / CONTACT ]
            </button>
          </div>
        </div>
      </footer>

      <BattleModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
