"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ExternalLink,
  Flame,
  GitBranch,
  RefreshCw,
  Swords,
  Trophy,
  Zap,
} from "lucide-react";
import type { HeatmapDay, UnifiedBattleRecord } from "@/types/battle-record";

interface BattleRecordSectionProps {
  battleRecord: UnifiedBattleRecord | null;
  isRefreshing: boolean;
  onRefresh: () => void;
}

interface HeatmapGridProps {
  weeks: HeatmapDay[][];
  variant: "github" | "leetcode";
  unitLabel: string;
}

function getHeatmapColor(count: number, variant: "github" | "leetcode"): string {
  if (count === 0) return "bg-[#161E2E] border border-[#1F2937]/70";
  if (variant === "github") {
    if (count <= 2) return "bg-emerald-900/90 border border-emerald-700/50";
    if (count <= 5) return "bg-emerald-600/90 border border-emerald-400/50";
    if (count <= 9) return "bg-teal-400 border border-cyan-300/60 shadow-[0_0_8px_rgba(45,212,191,0.45)]";
    return "bg-cyan-300 border border-cyan-100 shadow-[0_0_10px_rgba(34,211,238,0.75)]";
  }
  // LeetCode warm gold/amber-cyan Pokémon palette
  if (count <= 1) return "bg-amber-900/80 border border-amber-700/50";
  if (count <= 3) return "bg-amber-600/90 border border-amber-400/50";
  if (count <= 6) return "bg-amber-400 border border-yellow-200/60 shadow-[0_0_8px_rgba(251,191,36,0.45)]";
  return "bg-yellow-300 border border-yellow-100 shadow-[0_0_10px_rgba(253,224,71,0.75)]";
}

function HeatmapGrid({ weeks, variant, unitLabel }: HeatmapGridProps) {
  const [hoveredDay, setHoveredDay] = useState<HeatmapDay | null>(null);

  return (
    <div className="space-y-2">
      {/* Tooltip / Status Line */}
      <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
        <span>52-Week Activity Grid</span>
        <span className="min-h-[16px] text-cyan-300">
          {hoveredDay
            ? `${hoveredDay.count} ${unitLabel}${hoveredDay.count === 1 ? "" : "s"} on ${hoveredDay.date}`
            : "Hover any cell to inspect"}
        </span>
      </div>

      {/* Scrollable Heatmap Grid */}
      <div className="overflow-x-auto pb-1">
        <div className="inline-flex gap-[3px]">
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-[3px]">
              {week.map((day) => (
                <button
                  key={day.date}
                  type="button"
                  onMouseEnter={() => setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay(null)}
                  onFocus={() => setHoveredDay(day)}
                  aria-label={`${day.count} ${unitLabel}s on ${day.date}`}
                  className={`h-[10px] w-[10px] rounded-[2px] transition-transform duration-150 hover:scale-125 focus:outline-none ${getHeatmapColor(
                    day.count,
                    variant
                  )}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Intensity Legend */}
      <div className="flex items-center justify-end gap-1.5 font-mono text-[10px] text-slate-400">
        <span>Less</span>
        {[0, 1, 3, 6, 10].map((lvl) => (
          <span
            key={lvl}
            className={`inline-block h-2.5 w-2.5 rounded-[2px] ${getHeatmapColor(lvl, variant)}`}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

function BattleRecordSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-20 rounded-2xl border border-[#1F2937] bg-[#131A2A]" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="h-72 rounded-2xl border border-[#1F2937] bg-[#131A2A]" />
        <div className="h-72 rounded-2xl border border-[#1F2937] bg-[#131A2A]" />
      </div>
    </div>
  );
}

export function BattleRecordSection({
  battleRecord,
  isRefreshing,
  onRefresh,
}: BattleRecordSectionProps) {
  const github = battleRecord?.github;
  const leetcode = battleRecord?.leetcode;
  const combined = battleRecord?.combined;

  const formattedSyncTime = combined?.lastSynced
    ? new Date(combined.lastSynced).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "--:--";

  return (
    <section id="battle-record" className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              <Swords className="h-4 w-4" />
            </span>
            <h2 className="font-display text-lg font-bold tracking-wider text-white uppercase sm:text-xl">
              ⚔️ LIVE BATTLE RECORD (CODING STATS)
            </h2>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 rounded-xl border border-[#1F2937] bg-[#131A2A] px-3.5 py-2 font-mono text-xs font-semibold text-slate-200 transition-all hover:border-cyan-400/50 hover:text-cyan-300 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-cyan-300" : ""}`} />
            <span>{isRefreshing ? "Syncing..." : "Sync Stats"}</span>
          </button>
        </div>

        {!battleRecord || isRefreshing ? (
          <BattleRecordSkeleton />
        ) : (
          <>
            {/* Unified Daily Grind / Combined XP Summary Bar */}
            <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-[#131A2A] via-[#152036] to-[#131A2A] p-4 sm:p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 border border-amber-400/30">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] text-slate-400 uppercase">
                        Daily Grind / Combined XP
                      </div>
                      <div className="font-display text-lg font-bold text-amber-300">
                        {combined?.totalXp.toLocaleString()} XP{" "}
                        <span className="font-mono text-xs text-slate-300">
                          (LV. {combined?.level})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="h-8 w-px bg-[#1F2937] hidden sm:block" />

                  <div className="flex items-center gap-2.5">
                    <Flame className="h-5 w-5 text-orange-400" />
                    <div>
                      <div className="font-mono text-[11px] text-slate-400 uppercase">
                        Unified Streak
                      </div>
                      <div className="font-mono text-sm font-bold text-white">
                        {combined?.unifiedStreak} Days
                      </div>
                    </div>
                  </div>

                  <div className="h-8 w-px bg-[#1F2937] hidden sm:block" />

                  <div className="flex items-center gap-2.5">
                    <Activity className="h-5 w-5 text-cyan-400" />
                    <div>
                      <div className="font-mono text-[11px] text-slate-400 uppercase">
                        52-Week Combined Actions
                      </div>
                      <div className="font-mono text-sm font-bold text-white">
                        {combined?.totalActionsLastYear.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Last Synced & Fallback Status */}
                <div className="flex flex-wrap items-center gap-3">
                  {(github?.isFallback || leetcode?.isFallback) && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 font-mono text-[11px] text-amber-300">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Live data unavailable
                    </span>
                  )}
                  <span className="rounded-full border border-[#1F2937] bg-[#0B0F19] px-3 py-1 font-mono text-[11px] text-slate-400">
                    Last Synced: <span className="text-emerald-400">{formattedSyncTime}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Two-Column Battle Logs: GitHub + LeetCode */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* GitHub Contribution Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#131A2A]/90 p-5 sm:p-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                        <GitBranch className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">GitHub Battle Log</h3>
                        <a
                          href={`https://github.com/${github?.username}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-cyan-400 hover:underline"
                        >
                          @{github?.username}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                    {github?.isFallback ? (
                      <span className="rounded-md bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-300 border border-amber-500/30">
                        UNAVAILABLE
                      </span>
                    ) : (
                      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300 border border-emerald-500/30">
                        LIVE GRAPHQL
                      </span>
                    )}
                  </div>

                  {/* Summary Badges */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/80 p-3">
                      <div className="font-mono text-[11px] text-slate-400">
                        Total Contributions
                      </div>
                      <div className="font-display text-xl font-bold text-emerald-400">
                        {github?.totalContributions.toLocaleString()}
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/80 p-3">
                      <div className="font-mono text-[11px] text-slate-400">Owned Repos</div>
                      <div className="font-display text-xl font-bold text-amber-300">
                        {github?.repositoryCount.toLocaleString()}
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/80 p-3">
                      <div className="font-mono text-[11px] text-slate-400">Current Streak</div>
                      <div className="font-display text-xl font-bold text-cyan-300">
                        {github?.currentStreak} Days
                      </div>
                    </div>
                  </div>

                  {/* Heatmap */}
                  {github && (
                    <HeatmapGrid
                      weeks={github.weeks}
                      variant="github"
                      unitLabel="contribution"
                    />
                  )}
                </div>

                {/* Top Languages */}
                <div className="mt-5 border-t border-[#1F2937] pt-4">
                  <div className="mb-2 font-mono text-[11px] font-semibold text-slate-400 uppercase">
                    Top Languages
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {github?.topLanguages.map((lang) => (
                      <span
                        key={lang.name}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#1F2937] bg-[#0B0F19] px-2.5 py-1 font-mono text-xs text-slate-200"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: lang.color }}
                        />
                        {lang.name}
                        <span className="text-slate-400">{lang.percentage}%</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* LeetCode Stats & Submission Heatmap Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#131A2A]/90 p-5 sm:p-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                        <Trophy className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">LeetCode Arena</h3>
                        <a
                          href={`https://leetcode.com/u/${leetcode?.username}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-amber-300 hover:underline"
                        >
                          @{leetcode?.username}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                    {leetcode?.isFallback ? (
                      <span className="rounded-md bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-300 border border-amber-500/30">
                        UNAVAILABLE
                      </span>
                    ) : (
                      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300 border border-emerald-500/30">
                        LIVE GRAPHQL
                      </span>
                    )}
                  </div>

                  {/* Summary Metrics */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/80 p-3">
                      <div className="font-mono text-[10px] text-slate-400">Total Solved</div>
                      <div className="font-display text-lg font-bold text-amber-300 sm:text-xl">
                        {leetcode?.totalSolved}
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/80 p-3">
                      <div className="font-mono text-[10px] text-slate-400">Global Rank</div>
                      <div className="font-display text-base font-bold text-white sm:text-lg">
                        {leetcode?.globalRanking
                          ? `#${leetcode.globalRanking.toLocaleString()}`
                          : "N/A"}
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/80 p-3">
                      <div className="font-mono text-[10px] text-slate-400">Contest Rating</div>
                      <div className="font-display text-lg font-bold text-cyan-300 sm:text-xl">
                        {leetcode?.contestRating ?? "N/A"}
                      </div>
                    </div>
                  </div>

                  {/* Submission Heatmap */}
                  {leetcode && (
                    <HeatmapGrid
                      weeks={leetcode.weeks}
                      variant="leetcode"
                      unitLabel="submission"
                    />
                  )}
                </div>

                {/* Pokémon-style HP/Type Breakdown: Easy / Medium / Hard */}
                <div className="mt-5 border-t border-[#1F2937] pt-4 space-y-2.5">
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <div className="mb-1 flex justify-between font-mono text-[11px]">
                        <span className="text-emerald-400 font-semibold">Easy</span>
                        <span className="text-slate-300">{leetcode?.easySolved}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-emerald-400"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round(
                                ((leetcode?.easySolved ?? 0) / (leetcode?.easyTotal || 1)) * 100
                              )
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 flex justify-between font-mono text-[11px]">
                        <span className="text-amber-400 font-semibold">Medium</span>
                        <span className="text-slate-300">{leetcode?.mediumSolved}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-amber-400"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round(
                                ((leetcode?.mediumSolved ?? 0) / (leetcode?.mediumTotal || 1)) * 100
                              )
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 flex justify-between font-mono text-[11px]">
                        <span className="text-rose-400 font-semibold">Hard</span>
                        <span className="text-slate-300">{leetcode?.hardSolved}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-rose-400"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round(
                                ((leetcode?.hardSolved ?? 0) / (leetcode?.hardTotal || 1)) * 100
                              )
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
