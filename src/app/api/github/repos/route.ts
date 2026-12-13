import { cacheLife } from "next/cache";

interface GitHubRepository {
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
  fork: boolean;
}

interface GitHubProfile {
  public_repos: number;
}

async function getPublicRepositories(username: string, token: string) {
  "use cache";
  cacheLife({ stale: 3600, revalidate: 3600, expire: 86400 });

  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const [response, profileResponse] = await Promise.all([
    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=12&type=owner`,
      { headers },
    ),
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
  ]);

  if (!response.ok || !profileResponse.ok) {
    throw new Error(`GitHub API returned ${response.status} / ${profileResponse.status}`);
  }

  const [repos, profile] = await Promise.all([
    response.json() as Promise<GitHubRepository[]>,
    profileResponse.json() as Promise<GitHubProfile>,
  ]);
  return {
    totalCount: profile.public_repos,
    repositories: repos.filter((repo) => !repo.fork).map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      html_url: repo.html_url,
      homepage: repo.homepage,
      language: repo.language,
      stargazers_count: repo.stargazers_count,
      forks_count: repo.forks_count,
      topics: repo.topics,
      updated_at: repo.updated_at,
    })),
  };
}

export async function GET() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "abhay2006ichigo";
  const token = process.env.GITHUB_TOKEN || "";

  try {
    const { repositories, totalCount } = await getPublicRepositories(username, token);
    return Response.json(
      { repositories, totalCount },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200" } },
    );
  } catch (error) {
    console.error("Failed to fetch GitHub repositories:", error);
    return Response.json(
      { error: "Unable to load GitHub repositories right now." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
