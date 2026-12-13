# PokeDev Portfolio

A Pokémon inspired developer portfolio built with Next.js, React, TypeScript, and Tailwind CSS. Portfolio content lives in `src/config/portfolio.ts`; the page includes skills, projects, a trainer profile, and GitHub/LeetCode activity panels.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add your GitHub personal access token to `GITHUB_TOKEN` in `.env.local`. This file is ignored by Git; `.env.example` contains safe placeholders for the required variables.

Open [http://localhost:3000](http://localhost:3000).

## Live coding stats

GitHub contribution history requires a personal access token with access to the GitHub GraphQL API. Set `GITHUB_TOKEN` in the server environment. Optional username overrides are `NEXT_PUBLIC_GITHUB_USERNAME` and `NEXT_PUBLIC_LEETCODE_USERNAME`.

If either stats API is unavailable, its panel is labeled unavailable and displays zeroed values rather than sample activity. The **Sync Stats** button requests fresh data.

## Portfolio content

Update the trainer, social links, skills, achievements, and project entries in `src/config/portfolio.ts`. Add a resume file under `public/` and set `trainer.resumeUrl` to its path to show the resume link. Set project `liveUrl` or `sourceUrl` values to the actual project destinations to show those links.

The contact form opens a message in the visitor's configured email application; it does not send or store messages on the server.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve a production build
- `npm run lint` — run ESLint
