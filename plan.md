Build a complete, responsive, production-ready developer portfolio web application using Next.js (App Router), TypeScript, Tailwind CSS, and Lucide Icons, styled after a dark-mode Pokémon Trainer & RPG HUD theme.

### 1. Visual Design & Aesthetic
- **Theme:** Deep dark navy/charcoal background (`#0B0F19`) with a subtle grid overlay, elevated dark slate cards (`#131A2A`), crisp subtle borders (`#1F2937`), and glowing cyan/gold accents.
- **Typography:** Clean geometric sans-serif for body text and a bold, slightly futuristic/retro-tech display font for headings.
- **Navigation Bar:**
  - Left: Pokéball icon + `<PokeDev.io />` brand logo.
  - Center links: `Home`, `About Trainer`, `Technical Skills`, `Quest Log (Projects)`, `Battle Record (Stats)`.
  - Right CTA: White rounded button with a Pokéball icon reading `Battle & Hire Me` (scrolls to contact section or opens a modal).

### 2. Hero Section
- **Left Column:**
  - Massive bold uppercase heading: `ABHAY` (white) on line 1, `VISHWAKRAMA` (warm gold `#FDE68A`) on line 2.
  - Subtitle: `Hi, I'm Abhay — Developer & Trainer`
  - Bio paragraph: Placeholder text describing focus on Cybersecurity, Machine Learning, and Full-Stack Web Development (make it easy to edit in a single `config/portfolio.ts` file).
  - Action Buttons: Solid white primary button `Explore Projects` (with Pokéball icon) and dark outlined secondary button `View Resume` (with download icon).
- **Right Column (Trainer Card HUD):**
  - Glowing cyan-bordered card featuring a developer trainer illustration/avatar, an RPG level badge (`LV. 28` / `DEVELOPER`), a live `HP: 100/100` bar, an `XP` bar dynamically calculated from total GitHub contributions + LeetCode problems solved, and an interactive SVG Radar/Pentagon Stat Chart (Speed, Logic, Security, AI/ML, Web Dev).

### 3. Technical Skills Section (RPG Stat Cards)
- Section Header: Pokéball icon + `TECHNICAL SKILLS`
- Data-driven from `config/portfolio.ts` so I can easily add, remove, or edit skills.
- Default cards in a responsive 5-column grid:
  1. **Cybersecurity** (Shield/Great Ball theme, cyan progress bar, `ATK: 92% / DEF: 95%`)
  2. **Machine Learning** (Master Ball theme, purple progress bar, `ATK: 89% / DEF: 91%`)
  3. **Web Dev** (Pokéball theme, red progress bar, `ATK: 96% / DEF: 94%`)
  4. **Python** (Ultra Ball theme, gold/yellow progress bar, `ATK: 94% / DEF: 90%`)
  5. **C++** (Safari/Friend Ball theme, green progress bar, `ATK: 88% / DEF: 86%`)
- Include smooth hover lift effects and tooltips showing specific tools/frameworks per skill.

### 4. Live Battle Record (Connected GitHub & LeetCode Graphs)
Create a dedicated section titled `⚔️ LIVE BATTLE RECORD (CODING STATS)` with a unified Pokémon Battle Log / Trainer Activity aesthetic, fetching **real-time live data** via Next.js Server Actions / API Route Handlers with ISR caching (`revalidate: 3600`) and loading skeletons:
- **GitHub Contribution Graph:**
  - Fetch GitHub contribution calendar data for `abhay2006ichigo` using `GITHUB_TOKEN` from the ignored `.env.local` file. Never put tokens in this plan or source control.
  - Render an interactive 52-week heatmap grid styled with glowing Pokémon emerald/cyan intensity levels, hover tooltips showing exact commit counts and dates, plus summary badges for **Total Contributions**, **Current Streak**, and **Top Languages**.
- **LeetCode Stats & Submission Heatmap:**
  - Fetch live stats and submission calendar for `abhay2006_` via LeetCode public GraphQL endpoint (`https://leetcode.com/graphql`). Use public profile data; do not store browser cookies or session headers.
  - Display an interactive LeetCode submission heatmap matching the GitHub graph's card aesthetic, alongside a Pokémon-style HP/Type breakdown card showing **Total Solved**, **Easy / Medium / Hard** progress bars, **Global Ranking**, and **Contest Rating**.
- **Unified "Trainer XP & Sync" Connection:**
  - Connect both data sources into a combined **"Daily Grind / Combined XP"** summary bar at the top of the section that merges GitHub commits and LeetCode submissions into a unified activity streak and live "Last Synced" timestamp, with a manual refresh button and graceful fallback UI if an API rate limit occurs.

### 5. Featured Quests (Projects Section)
- Section Header: Crossed swords icon + `FEATURED QUESTS (PROJECTS)`
- Responsive 3-column grid of project cards (driven from `config/portfolio.ts`) featuring project preview thumbnails, title, brief description, Pokémon-type-styled tech stack pills (`Python`, `Cybersecurity`, `React`, `C++`, etc.), and `Live Demo` / `Source Code` links.

### 6. Code Structure & Setup Requirements
- Centralize all personal info, usernames, skills, and projects in `src/config/portfolio.ts` for effortless updates.
- Provide `.env.example` with `GITHUB_TOKEN`, `NEXT_PUBLIC_GITHUB_USERNAME`, and `NEXT_PUBLIC_LEETCODE_USERNAME`.
- Ensure full mobile responsiveness, clean modular components, and zero TypeScript errors.
