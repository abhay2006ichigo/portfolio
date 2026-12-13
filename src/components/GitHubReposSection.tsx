"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, GitBranch, GitFork, Search, Star } from "lucide-react";
import { PokeballIcon } from "@/components/PokeballIcon";

interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
}

type RepositoriesResponse = {
  repositories: Repository[];
  totalCount: number;
};

const languageStyles: Record<string, string> = {
  Python: "border-amber-400/35 bg-amber-400/10 text-amber-300",
  TypeScript: "border-cyan-400/35 bg-cyan-400/10 text-cyan-300",
  JavaScript: "border-yellow-400/35 bg-yellow-400/10 text-yellow-300",
  "C++": "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  HTML: "border-orange-400/35 bg-orange-400/10 text-orange-300",
  CSS: "border-sky-400/35 bg-sky-400/10 text-sky-300",
  Java: "border-rose-400/35 bg-rose-400/10 text-rose-300",
  Go: "border-cyan-400/35 bg-cyan-400/10 text-cyan-300",
  Rust: "border-orange-400/35 bg-orange-400/10 text-orange-300",
};

function relativeUpdatedAt(value: string) {
  const days = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 86_400_000));
  if (!Number.isFinite(days) || days === 0) return "Updated today";
  if (days === 1) return "Updated 1 day ago";
  if (days < 30) return `Updated ${days} days ago`;
  const months = Math.floor(days / 30);
  if (months === 1) return "Updated 1 month ago";
  if (months < 12) return `Updated ${months} months ago`;
  const years = Math.floor(days / 365);
  return years === 1 ? "Updated 1 year ago" : `Updated ${years} years ago`;
}

function RepositorySkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading repositories">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="h-52 animate-pulse rounded-xl border border-[#1F2937] bg-[#131A2A] p-5">
          <div className="h-4 w-2/3 rounded bg-slate-700/60" />
          <div className="mt-5 h-3 w-full rounded bg-slate-800" />
          <div className="mt-2 h-3 w-4/5 rounded bg-slate-800" />
          <div className="mt-7 h-7 w-1/2 rounded bg-slate-800" />
        </div>
      ))}
    </div>
  );
}

function GitHubMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.42 7.86 10.96.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a10.99 10.99 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.77.12 3.06.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.4-5.28 5.69.42.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function GitHubReposSection() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [search, setSearch] = useState("");
  const [languageFilter, setLanguageFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/github/repos", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Repository request failed");
        return (await response.json()) as RepositoriesResponse;
      })
      .then((data) => {
        setRepositories(data.repositories);
        setTotalCount(data.totalCount);
      })
      .catch((fetchError: unknown) => {
        if (fetchError instanceof Error && fetchError.name === "AbortError") return;
        setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const languages = useMemo(() => {
    const repositoryLanguages = repositories
      .map((repo) => repo.language)
      .filter((language): language is string => Boolean(language));
    return ["All", ...Array.from(new Set(repositoryLanguages)).sort()];
  }, [repositories]);

  const filteredRepositories = useMemo(() => {
    const query = search.trim().toLowerCase();
    return repositories.filter((repo) => {
      const matchesLanguage = languageFilter === "All" || repo.language === languageFilter;
      const matchesSearch = !query || [repo.name, repo.description ?? "", ...repo.topics].join(" ").toLowerCase().includes(query);
      return matchesLanguage && matchesSearch;
    });
  }, [languageFilter, repositories, search]);
  const displayedRepositories = showAll ? filteredRepositories : filteredRepositories.slice(0, 6);
  const githubUsername = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "abhay2006ichigo";

  return (
    <section id="github-repos" className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              <GitBranch className="h-4.5 w-4.5" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-lg font-bold tracking-wider text-white uppercase sm:text-xl">CODE VAULT (GITHUB REPOSITORIES)</h2>
                {!loading && !error && <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">{totalCount} PUBLIC</span>}
              </div>
              <p className="mt-1 font-mono text-xs text-slate-400">Trainer Pokédex · Repository Archive</p>
            </div>
          </div>
          <a href={`https://github.com/${githubUsername}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-100">
            View Full GitHub Profile <span aria-hidden="true">↗</span>
          </a>
        </div>

        {!loading && !error && repositories.length > 0 && (
          <div className="mb-5 space-y-3">
            <label className="relative block max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input aria-label="Search repositories" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search repositories..." className="w-full rounded-lg border border-[#263247] bg-[#131A2A] py-2.5 pr-3 pl-9 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-cyan-400/50" />
            </label>
            <div className="flex flex-wrap gap-2" aria-label="Filter repositories by language">
              {languages.map((language) => (
                <button key={language} type="button" onClick={() => setLanguageFilter(language)} aria-pressed={languageFilter === language} className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${languageFilter === language ? "border-cyan-300/50 bg-cyan-300/10 text-cyan-200" : "border-slate-700 bg-[#0B0F19] text-slate-400 hover:border-slate-500 hover:text-white"}`}>
                  {language}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading ? <RepositorySkeleton /> : error ? (
          <div className="rounded-xl border border-rose-400/20 bg-[#131A2A] px-5 py-8 text-center">
            <p className="font-semibold text-slate-200">The Code Vault is temporarily unavailable.</p>
            <p className="mt-1 text-sm text-slate-400">Please try again in a little while.</p>
          </div>
        ) : repositories.length === 0 ? (
          <div className="rounded-xl border border-[#1F2937] bg-[#131A2A] px-5 py-8 text-center text-sm text-slate-400">No public repositories found.</div>
        ) : filteredRepositories.length === 0 ? (
          <div className="rounded-xl border border-[#1F2937] bg-[#131A2A] px-5 py-8 text-center text-sm text-slate-400">No repositories match those filters.</div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {displayedRepositories.map((repo) => (
              <article key={repo.id} className="group flex min-h-56 flex-col rounded-xl border border-[#1F2937] bg-[#131A2A] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/35 hover:shadow-[0_12px_32px_-14px_rgba(34,211,238,0.27)]">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="break-all text-base font-bold text-white transition-colors group-hover:text-cyan-200">{repo.name}</h3>
                  {repo.language && <span className={`shrink-0 rounded-md border px-2 py-1 font-mono text-[10px] font-semibold ${languageStyles[repo.language] ?? "border-slate-500/30 bg-slate-500/10 text-slate-300"}`}>{repo.language}</span>}
                </div>
                <p className="mt-3 line-clamp-3 min-h-[3.75rem] text-sm leading-relaxed text-slate-400">{repo.description || "Trainer source code repository."}</p>
                {repo.topics.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{repo.topics.slice(0, 5).map((topic) => <span key={topic} className="rounded-md border border-[#273449] bg-[#0B0F19] px-2 py-1 font-mono text-[10px] text-slate-400">{topic}</span>)}</div>}
                <div className="mt-auto pt-5">
                  <div className="flex items-center gap-3 border-b border-[#263247] pb-3 font-mono text-[10px] text-slate-400">
                    <span className="inline-flex items-center gap-1"><Star className="h-3 w-3 text-amber-300" />{repo.stargazers_count}</span>
                    <span className="inline-flex items-center gap-1"><GitFork className="h-3 w-3" />{repo.forks_count}</span>
                    <span className="ml-auto">{relativeUpdatedAt(repo.updated_at)}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3">
                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-cyan-200">
                      <GitHubMark className="h-3.5 w-3.5" /> GitHub Repo
                    </a>
                    {repo.homepage && <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-100"><ExternalLink className="h-3.5 w-3.5" /> Live Demo</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && !error && filteredRepositories.length > 6 && (
          <div className="mt-6 flex justify-center">
            <button type="button" onClick={() => setShowAll((current) => !current)} className="rounded-lg border border-[#334155] bg-[#131A2A] px-5 py-2.5 text-xs font-semibold text-slate-200 transition-all hover:border-cyan-400/50 hover:text-cyan-200">
              {showAll ? "Show Less" : `Show More (${filteredRepositories.length - 6})`}
            </button>
          </div>
        )}
        <div className="mt-5 flex items-center justify-center gap-2 font-mono text-[10px] text-slate-600"><PokeballIcon theme="dark" className="h-3.5 w-3.5" />Synced with the trainer&apos;s public GitHub archive</div>
      </div>
    </section>
  );
}
