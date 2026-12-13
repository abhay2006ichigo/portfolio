export interface HeatmapDay {
  date: string; // YYYY-MM-DD
  count: number;
}

export interface LanguageStat {
  name: string;
  color: string;
  count: number;
  percentage: number;
}

export interface GitHubStats {
  username: string;
  totalContributions: number;
  repositoryCount: number;
  currentStreak: number;
  longestStreak: number;
  topLanguages: LanguageStat[];
  weeks: HeatmapDay[][];
  isFallback: boolean;
  error?: string;
}

export interface LeetCodeStats {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  easyTotal: number;
  mediumTotal: number;
  hardTotal: number;
  globalRanking: number | null;
  contestRating: number | null;
  attendedContests: number;
  streak: number;
  totalActiveDays: number;
  weeks: HeatmapDay[][];
  isFallback: boolean;
  error?: string;
}

export interface UnifiedBattleRecord {
  github: GitHubStats;
  leetcode: LeetCodeStats;
  combined: {
    totalXp: number;
    level: number;
    xpIntoCurrentLevel: number;
    xpForNextLevel: number;
    xpProgressPercent: number;
    unifiedStreak: number;
    totalActionsLastYear: number;
    lastSynced: string;
  };
}
