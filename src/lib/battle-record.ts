import { portfolioConfig } from "@/config/portfolio";
import { cacheLife } from "next/cache";
import type {
  GitHubStats,
  HeatmapDay,
  LanguageStat,
  LeetCodeStats,
  UnifiedBattleRecord,
} from "@/types/battle-record";

const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql";

function formatDateUtc(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function buildFallbackWeeks(): HeatmapDay[][] {
  const weeks: HeatmapDay[][] = [];
  const today = new Date();
  const end = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  // Start 52 weeks ago on Sunday
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 52 * 7 - start.getUTCDay());

  const cursor = new Date(start);
  for (let w = 0; w < 53; w++) {
    const week: HeatmapDay[] = [];
    for (let d = 0; d < 7; d++) {
      if (cursor > end) break;
      week.push({ date: formatDateUtc(cursor), count: 0 });
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    if (week.length > 0) weeks.push(week);
  }
  return weeks;
}

function computeStreaksFromDays(days: HeatmapDay[]): { current: number; longest: number } {
  if (days.length === 0) return { current: 0, longest: 0 };

  let longest = 0;
  let running = 0;
  for (const day of days) {
    if (day.count > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  // Current streak: count backwards from last day (allow today to be 0 if yesterday > 0)
  let current = 0;
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0) {
    idx -= 1;
  }
  while (idx >= 0 && days[idx].count > 0) {
    current += 1;
    idx -= 1;
  }

  return { current, longest };
}

export async function fetchGitHubStats(username: string): Promise<GitHubStats> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    const fallbackWeeks = buildFallbackWeeks();
    return {
      username,
      totalContributions: 0,
      repositoryCount: 0,
      currentStreak: 0,
      longestStreak: 0,
      topLanguages: [],
      weeks: fallbackWeeks,
      isFallback: true,
      error: "GITHUB_TOKEN not configured",
    };
  }

  const query = `
    query($username: String!) {
      user(login: $username) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
              }
            }
          }
        }
        repositories(first: 30, ownerAffiliations: OWNER, isFork: false, orderBy: { field: PUSHED_AT, direction: DESC }) {
          totalCount
          nodes {
            primaryLanguage {
              name
              color
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch(GITHUB_GRAPHQL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "PokeDev-Portfolio",
      },
      body: JSON.stringify({ query, variables: { username } }),
    });

    if (!res.ok) {
      throw new Error(`GitHub API HTTP ${res.status}`);
    }

    const json = await res.json();
    if (json.errors?.length) {
      throw new Error(json.errors[0].message || "GitHub GraphQL error");
    }

    const user = json.data?.user;
    if (!user) {
      throw new Error(`GitHub user "${username}" not found`);
    }

    const calendar = user.contributionsCollection.contributionCalendar;
    const weeks: HeatmapDay[][] = calendar.weeks.map(
      (w: { contributionDays: { date: string; contributionCount: number }[] }) =>
        w.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
        }))
    );

    const flatDays = weeks.flat();
    const streaks = computeStreaksFromDays(flatDays);

    const langCounts = new Map<string, { color: string; count: number }>();
    for (const repo of user.repositories?.nodes ?? []) {
      const lang = repo?.primaryLanguage;
      if (!lang?.name) continue;
      const existing = langCounts.get(lang.name);
      if (existing) {
        existing.count += 1;
      } else {
        langCounts.set(lang.name, { color: lang.color || "#38BDF8", count: 1 });
      }
    }

    const totalLangRepos = Array.from(langCounts.values()).reduce((s, v) => s + v.count, 0) || 1;
    const topLanguages: LanguageStat[] = Array.from(langCounts.entries())
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 4)
      .map(([name, info]) => ({
        name,
        color: info.color,
        count: info.count,
        percentage: Math.round((info.count / totalLangRepos) * 100),
      }));

    return {
      username,
      totalContributions: calendar.totalContributions,
      repositoryCount: user.repositories?.totalCount ?? 0,
      currentStreak: streaks.current,
      longestStreak: streaks.longest,
      topLanguages,
      weeks,
      isFallback: false,
    };
  } catch (err) {
    const fallbackWeeks = buildFallbackWeeks();
    return {
      username,
      totalContributions: 0,
      repositoryCount: 0,
      currentStreak: 0,
      longestStreak: 0,
      topLanguages: [],
      weeks: fallbackWeeks,
      isFallback: true,
      error: err instanceof Error ? err.message : "Failed to fetch GitHub data",
    };
  }
}

function parseLeetCodeCalendar(calendarJson: string): HeatmapDay[][] {
  let parsed: Record<string, number> = {};
  try {
    parsed = JSON.parse(calendarJson || "{}");
  } catch {
    parsed = {};
  }

  // Convert Unix timestamp keys (seconds) to YYYY-MM-DD map
  const dayMap = new Map<string, number>();
  for (const [tsStr, count] of Object.entries(parsed)) {
    const tsMs = Number(tsStr) * 1000;
    if (!Number.isFinite(tsMs)) continue;
    const key = formatDateUtc(new Date(tsMs));
    dayMap.set(key, (dayMap.get(key) ?? 0) + Number(count || 0));
  }

  const weeks: HeatmapDay[][] = [];
  const today = new Date();
  const end = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 52 * 7 - start.getUTCDay());

  const cursor = new Date(start);
  for (let w = 0; w < 53; w++) {
    const week: HeatmapDay[] = [];
    for (let d = 0; d < 7; d++) {
      if (cursor > end) break;
      const dateStr = formatDateUtc(cursor);
      week.push({
        date: dateStr,
        count: dayMap.get(dateStr) ?? 0,
      });
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    if (week.length > 0) weeks.push(week);
  }
  return weeks;
}

export async function fetchLeetCodeStats(username: string): Promise<LeetCodeStats> {
  const query = `
    query getUserProfile($username: String!) {
      allQuestionsCount {
        difficulty
        count
      }
      matchedUser(username: $username) {
        username
        profile {
          ranking
        }
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
        userCalendar {
          streak
          totalActiveDays
          submissionCalendar
        }
      }
      userContestRanking(username: $username) {
        attendedContestsCount
        rating
      }
    }
  `;

  try {
    const res = await fetch(LEETCODE_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "*/*",
        Referer: `https://leetcode.com/u/${username}/`,
        Origin: "https://leetcode.com",
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      },
      body: JSON.stringify({
        query,
        variables: { username },
        operationName: "getUserProfile",
      }),
    });

    if (!res.ok) {
      throw new Error(`LeetCode API HTTP ${res.status}`);
    }

    const json = await res.json();
    if (json.errors?.length) {
      throw new Error(json.errors[0].message || "LeetCode GraphQL error");
    }

    const matchedUser = json.data?.matchedUser;
    if (!matchedUser) {
      throw new Error(`LeetCode user "${username}" not found`);
    }

    const allCounts = json.data?.allQuestionsCount ?? [];
    const acCounts = matchedUser.submitStatsGlobal?.acSubmissionNum ?? [];

    const getCount = (arr: { difficulty: string; count: number }[], diff: string) =>
      arr.find((item) => item.difficulty === diff)?.count ?? 0;

    const weeks = parseLeetCodeCalendar(matchedUser.userCalendar?.submissionCalendar ?? "{}");

    return {
      username,
      totalSolved: getCount(acCounts, "All"),
      easySolved: getCount(acCounts, "Easy"),
      mediumSolved: getCount(acCounts, "Medium"),
      hardSolved: getCount(acCounts, "Hard"),
      easyTotal: getCount(allCounts, "Easy") || 830,
      mediumTotal: getCount(allCounts, "Medium") || 1750,
      hardTotal: getCount(allCounts, "Hard") || 760,
      globalRanking: matchedUser.profile?.ranking ?? null,
      contestRating: json.data?.userContestRanking?.rating
        ? Math.round(json.data.userContestRanking.rating)
        : null,
      attendedContests: json.data?.userContestRanking?.attendedContestsCount ?? 0,
      streak: matchedUser.userCalendar?.streak ?? 0,
      totalActiveDays: matchedUser.userCalendar?.totalActiveDays ?? 0,
      weeks,
      isFallback: false,
    };
  } catch (err) {
    const fallbackWeeks = buildFallbackWeeks();
    return {
      username,
      totalSolved: 0,
      easySolved: 0,
      mediumSolved: 0,
      hardSolved: 0,
      easyTotal: 0,
      mediumTotal: 0,
      hardTotal: 0,
      globalRanking: null,
      contestRating: null,
      attendedContests: 0,
      streak: 0,
      totalActiveDays: 0,
      weeks: fallbackWeeks,
      isFallback: true,
      error: err instanceof Error ? err.message : "LeetCode endpoint unreachable",
    };
  }
}

export async function getUnifiedBattleRecord(
  bypassCache = false
): Promise<UnifiedBattleRecord> {
  if (bypassCache) return buildUnifiedBattleRecord();
  return getCachedUnifiedBattleRecord();
}

async function getCachedUnifiedBattleRecord(): Promise<UnifiedBattleRecord> {
  "use cache";
  cacheLife("hours");
  return buildUnifiedBattleRecord();
}

async function buildUnifiedBattleRecord(): Promise<UnifiedBattleRecord> {
  const githubUser = portfolioConfig.usernames.github;
  const leetcodeUser = portfolioConfig.usernames.leetcode;

  const [github, leetcode] = await Promise.all([
    fetchGitHubStats(githubUser),
    fetchLeetCodeStats(leetcodeUser),
  ]);

  // Merge GitHub + LeetCode daily activity into unified streak
  const mergedMap = new Map<string, number>();
  for (const day of github.weeks.flat()) {
    mergedMap.set(day.date, (mergedMap.get(day.date) ?? 0) + day.count);
  }
  for (const day of leetcode.weeks.flat()) {
    mergedMap.set(day.date, (mergedMap.get(day.date) ?? 0) + day.count);
  }

  const mergedSorted: HeatmapDay[] = Array.from(mergedMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, count]) => ({ date, count }));

  const unifiedStreaks = computeStreaksFromDays(mergedSorted);
  const totalActionsLastYear = mergedSorted.reduce((sum, d) => sum + d.count, 0);

  // XP grows with GitHub activity, owned repositories, and LeetCode problems solved.
  const { xpRewards } = portfolioConfig.trainer;
  const totalXp =
    portfolioConfig.trainer.baseXp +
    github.totalContributions * xpRewards.githubContribution +
    github.repositoryCount * xpRewards.githubRepository +
    leetcode.totalSolved * xpRewards.leetcodeSolved;
  const xpPerLevel = portfolioConfig.trainer.xpPerLevel;
  const level = Math.max(portfolioConfig.trainer.level, Math.floor(totalXp / xpPerLevel));
  const xpIntoCurrentLevel = totalXp % xpPerLevel;
  const xpProgressPercent = Math.min(100, Math.round((xpIntoCurrentLevel / xpPerLevel) * 100));

  return {
    github,
    leetcode,
    combined: {
      totalXp,
      level,
      xpIntoCurrentLevel,
      xpForNextLevel: xpPerLevel,
      xpProgressPercent,
      unifiedStreak: unifiedStreaks.current,
      totalActionsLastYear,
      lastSynced: new Date().toISOString(),
    },
  };
}
