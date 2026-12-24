# Orbitory — Product & Market Research Directory for PMs

[![Next.js 15](https://img.shields.io/badge/Next.js-15%20App%20Router-000000.svg?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB.svg?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6.svg?style=flat&logo=typescript&logoColor=white)](tsconfig.json)
[![PostgreSQL 17](https://img.shields.io/badge/PostgreSQL-17%20%2B%20Prisma%206-336791.svg?style=flat&logo=postgresql&logoColor=white)](prisma/schema.prisma)
[![Three.js](https://img.shields.io/badge/Three.js-3D%20universe%20map-000000.svg?style=flat&logo=threedotjs&logoColor=white)](src/components/universe)
[![Tests](https://img.shields.io/badge/tests-3%20suites%20%C2%B7%20Vitest-6E9F18.svg?style=flat&logo=vitest&logoColor=white)](tests)

> Orbitory helps product managers, students, and builders study how real companies make product and business decisions. Explore 52 companies in an interactive 3D industry map or searchable directory, read source-linked dossiers, compare competitors side by side, check product metrics with formulas, and download clean PDF briefs.

**Live demo:** https://orbitory-omega.vercel.app

**Working name:** "Orbitory" (*Orbit + Story*) is a working name until domain, trademark, and existing-product availability are checked.

---

## Why Orbitory exists

Most business case studies are written in hindsight and blur the line between what a company **disclosed**, what someone **estimated**, and what is purely **opinion**. Orbitory keeps those distinctions visible:

- **Every claim is labeled.** Claims and metrics carry explicit statuses (`Verified`, `Reported`, `Estimated`, `Interpretation`, `Illustrative`, `Unknown`) and link to sources when recorded.
- **Missing data stays honest.** Partial dossiers say what is recorded and what is not — never inventing revenue, user counts, or competitor scores.
- **Two ways to explore.** Browse visually via the 3D industry map (`/`) when you want market context, or use the table/filter directory (`/explore`) when you want fast search and sorting.

---

## Who it helps

- **Product managers** researching competitors, pricing models, and metric definitions before writing a PRD or strategy memo.
- **Aspiring PMs & students** learning how acquisition, activation, retention, churn, CAC, and MRR behave in real companies (starting with the deep Zerodha case study).
- **Founders & analysts** pulling quick side-by-side comparisons and exportable PDF briefs without composite black-box scores.

---

## Feature walkthrough

| Feature | Route | What you can do |
| :--- | :--- | :--- |
| **Universe** | `/` | Explore 52 unique companies grouped into **9 active industries** ("galaxies") and **markets** ("systems") using an interactive Three.js 3D map, or switch to the accessible **List view** anytime. Includes a beginner orientation card, zoom/reset controls, and keyboard navigation. |
| **Explore** | `/explore` | Search across companies, products, founders, industries, markets, metrics, and decisions. Filter by industry, market/niche, status, research depth, business model, or region; sort by name, founding year, or last updated; paginate cleanly. |
| **Company dossiers** | `/companies/[slug]` | Structured 8-tab (plus Evidence when claims exist) research pages: Overview, Origin Story, Products, Business Model, Strategy, Decisions, Failures, Metrics, and Evidence. Bookmark locally or sync to your account. |
| **PM Metrics Lab** | `/metrics` | Browse plain-English metric definitions, formulas, "why it matters", and pitfalls with category filters, plus a working browser calculator for conversion rate, cohort retention, churn rate, CAC, and MRR. |
| **PM Playbook** | `/playbook` | Study practical product lessons linked to real company dossiers (including Zerodha's *Stress-test the subsidy* plus reviewed case lessons from Stripe, Shopify, Airbnb, Netflix, Spotify, Uber, GitHub, Notion, and Figma). |
| **Compare** | `/compare` | Compare 2–5 companies side by side with no composite scores, including a matched **NSE active brokerage clients** benchmark for Indian brokerages (`Zerodha`, `Groww`, `Upstox`, `Angel One`). Download a comparison PDF or save privately. |
| **Saved Research** | `/saved` | Manage bookmarked companies (browser-local when signed out, synced across devices when signed in), saved comparisons, and dated private PDF snapshots. |
| **Reports** | `/reports` | Download live PDF briefs (**Company dossier** or **PM metrics report**) with no sign-in required, or save a frozen dated snapshot inside your account. |
| **Research workspace** | `/admin` | Operator-gated editor page for adding companies and managing cited sources. Public accounts are read-only for shared data. |

---

## Current catalog coverage (verified)

- **52 companies** seeded in PostgreSQL across **9 active industries** (11 industries defined in seed data; 2 currently empty: Healthtech and Climate & Clean Energy) and **25 markets/niches**.
- **5 deep/researched dossiers** (`zerodha`, `stripe`, `shopify`, `netflix`, `quibi`) and **47 partial dossiers** enriched with source-linked reviewed case studies or field notes in `src/data/company-research.ts` and `src/data/field-notes.ts`.
- **11 canonical metric definitions** surfaced in the PM Metrics Lab library (merging database `MetricDefinition` records with `src/data/metric-library.ts` so raw slugs never show up without explanations).
- **1 matched numeric benchmark** in Compare: NSE active brokerage clients (`src/data/benchmarks.ts`).

---

## Technology stack & why each piece is used

| Layer | Technology | Why it is used here |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15** (App Router) | Combines fast server-rendered pages (dossiers, directory, comparisons) with REST API route handlers in one repo and deploys cleanly to Vercel. |
| **UI & Styling** | **React 19**, **Tailwind CSS 3**, **Radix UI**, **Lucide icons** | Accessible dialogs, tabs, switches, and labels paired with utility-first dark/light theming and clean responsive layouts. |
| **3D Visualization** | **Three.js**, **@react-three/fiber**, **@react-three/drei** | Renders the interactive industry/market/company universe map with a reduced-motion hook, WebGL fallback, and full accessible List view. |
| **Language** | **TypeScript** (strict mode) | Catches schema and API mismatches at compile time, including `noUncheckedIndexedAccess`. |
| **Database & ORM** | **PostgreSQL 17** + **Prisma 6** | Explicit relational schema (`Company`, `Industry`, `Niche`, `Claim`, `Source`, `MetricDefinition`, `MetricObservation`, `ReportSnapshot`, `Session`) with committed SQL migrations. |
| **Local DB** | **embedded-postgres** (`scripts/db.mjs`) | Lets developers run real PostgreSQL locally with zero Docker setup. |
| **Validation & Security** | **Zod**, **bcryptjs** | Validates every API request payload and query string; hashes passwords with bcrypt (cost 12) and stores only SHA-256 hashes of opaque session tokens. |
| **PDF Generation** | **pdfkit** | Generates downloadable dossier, metrics, and comparison PDFs in memory as streams — works cleanly on serverless hosts without writable disk. |
| **Charts** | **recharts** | Installed for visual metric trends (currently dossiers use clean inline progress bars and tables). |
| **Testing** | **Vitest** | Fast unit tests for metric formulas, universe layout geometry, and NSE benchmark matching. |

---

## Architecture & data flow

```text
Browser (Desktop & Mobile)
  │
  ├── App Router pages (src/app/**/page.tsx)
  │     /  /explore  /companies/[slug]  /metrics  /playbook
  │     /compare  /reports  /saved  /admin  /login  /register
  │        └── Interactive client views (Three.js map, calculator, bookmarks, forms)
  │
  └── API Route Handlers (src/app/api/**/route.ts)
        handleApi() → error envelope → origin check → rate limit → Zod validation
           │
           ▼
        Shared Server Modules (src/server/*)
          universe · dossier · compare · report-snapshots · auth · session · authorization
           │
           ├── Prisma 6 ──► PostgreSQL 17 (committed migrations in prisma/migrations/)
           ├── Research data modules (src/data/*)
           └── pdfkit (src/lib/pdf.ts) → in-memory PDF Buffer
```

Key design rules:
- **Pages and API routes share the same server loaders** (`src/server/dossier.ts`, `src/server/universe.ts`, `src/server/compare.ts`) so rendered HTML and JSON stay consistent.
- **Sessions are opaque, hashed tokens**: the browser stores a random 32-byte cookie (`orbitory_session`, `HttpOnly`, `SameSite=Lax`, `Secure` in production); Postgres stores only its SHA-256 hash.
- **Write access fails closed**: creating or editing shared research requires the user's database ID to appear in `RESEARCH_EDITOR_IDS`. Self-registration never grants write access.
- **Safe signed-out UX**: browsing, filtering, comparing, calculating metrics, and downloading live PDFs all work without signing in. Bookmarks gracefully fall back to browser `localStorage` when signed out.

---

## Prerequisites & local setup

### Prerequisites
- **Node.js 22+** and **npm**
- No Docker required on Windows (local embedded PostgreSQL 17 is bundled via `scripts/db.mjs`)

### Quick start (Windows PowerShell)

```powershell
git clone https://github.com/Gunjannnn30/orbitory.git
cd orbitory
npm install
Copy-Item .env.example .env
npm run db:setup   # starts embedded Postgres, runs migrations, seeds data
npm run dev
```

Open <http://localhost:3000>. Stop the local database anytime with `npm run db:stop`.

### Quick start (using your own PostgreSQL)

```bash
cp .env.example .env
# Edit DATABASE_URL in .env to point to your Postgres instance
npx prisma migrate deploy
npm run db:seed
npm run dev
```

> **Note:** `npm run db:seed` resets and recreates research and demo data in the target database. Only run it against a local or fresh database — never against a live production database holding user data.

---

## Environment variables

Copy `.env.example` to `.env`. Never commit `.env` or secret values.

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `DATABASE_URL` | **Yes** | PostgreSQL connection string used by Prisma Client and migrations. |
| `APP_URL` | No | Public origin URL for trusted origin/CSRF checks (defaults to `http://localhost:3000`). |
| `NODE_ENV` | No | Runtime mode (`development`, `test`, or `production`). |
| `SESSION_TTL_DAYS` | No | Session cookie lifetime in days (default `30`, range `1–365`). |
| `RESEARCH_EDITOR_IDS` | No | Comma-separated user IDs allowed to edit shared research via `/admin`. Empty by default (read-only). |
| `ORBITORY_ENABLE_LOCAL_DEMO` | No | Set to `1` only in local testing to allow the seeded `pm@orbitory.demo` login on `localhost`. Disabled in production. |
| `TEST_DATABASE_URL` | No | Optional separate Postgres URL for integration tests. |
| `PG_PORT`, `PG_USER`, `PG_PASSWORD`, `PG_DATABASE`, `PG_TEST_DATABASE`, `PG_DATA_DIR` | No | Local embedded PostgreSQL helper settings used only by `scripts/db.mjs`. |

---

## Database & migrations

Schema: [prisma/schema.prisma](prisma/schema.prisma)

Committed migrations under `prisma/migrations/`:
1. `20261029025328_init` — initial relational schema (users, sessions, industries, niches, companies, products, founders, timelines, decisions, claims, sources, metrics, competitors, collections, comparisons, reports).
2. `20261217190000_report_snapshots` — stores dated private PDF snapshots (`ReportSnapshot`) per user.

Apply pending migrations without dropping data:

```bash
npm run db:migrate   # runs: prisma migrate deploy
```

Inspect tables visually with:

```bash
npm run db:studio    # runs: prisma studio
```

---

## Available commands

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Starts the custom Next.js development server (`tsx server.ts`). |
| `npm run build` | Generates Prisma Client and builds the production Next.js bundle. |
| `npm start` | Starts the built production server (`NODE_ENV=production`). |
| `npm run typecheck` | Runs strict TypeScript checking (`tsc --noEmit`). |
| `npm run lint` | Runs ESLint across the repository. |
| `npm test` | Runs Vitest unit tests (`tests/metrics.test.ts`, `tests/universe-layout.test.ts`, `tests/benchmarks.test.ts`). |
| `npm run db:start` / `db:stop` / `db:status` | Manages the embedded local PostgreSQL cluster in `.pgdata/`. |
| `npm run db:setup` | Starts local Postgres, applies migrations, and seeds sample data. |
| `npm run db:migrate` | Applies committed Prisma migrations (`prisma migrate deploy`). |
| `npm run db:seed` | Seeds curated data via `prisma/seed.ts` (**local/fresh DB only**). |
| `npm run db:studio` | Opens Prisma Studio to browse database records. |

---

## Deploying to Vercel

Orbitory includes [vercel.json](vercel.json) configured for Next.js App Router on Vercel (`npm run build` generates Prisma Client and builds Next.js).

1. Provision a PostgreSQL database (for example Prisma Postgres or Neon) and set `DATABASE_URL` in Vercel Environment Variables.
2. Optionally set `APP_URL` to your production domain and `RESEARCH_EDITOR_IDS` to your own database user ID if you want editor access.
3. Apply committed migrations safely against the production database:
   ```bash
   npx prisma migrate deploy
   ```
   See [docs/deploy/report-snapshots.md](docs/deploy/report-snapshots.md) for snapshot release/rollback notes.
4. Deploy with Git push to `master` or via Vercel CLI (`vercel --prod`).
5. Verify `GET /api/health` returns `{"status":"ok","database":"ok",...}`.

---

## Troubleshooting

- **`PostgreSQL not running` locally:** Run `npm run db:start` (or `npm run db:setup` on a fresh machine). Check `.pgdata/postgres.log` if port `5432` is already occupied by another Postgres instance — you can change `PG_PORT` and `DATABASE_URL` in `.env`.
- **3D Universe map shows List view instead:** WebGL may be disabled, unavailable in your browser, or `prefers-reduced-motion` is turned on. Click **3D map** if supported, or continue using the accessible **List view** / **Explore** directory.
- **Cannot sign in with `pm@orbitory.demo` on the live site:** That demo account is intentionally disabled on public production deployments for security. Create a free account at `/register` to sync bookmarks and save private PDF snapshots.
- **Save private PDF snapshot asks to sign in:** Downloading live PDFs is always free and public; only storing a frozen dated snapshot inside your account requires signing in.
- **`npm run lint` reports warnings/errors:** `next.config.mjs` sets `eslint.ignoreDuringBuilds: true` because legacy route handlers still contain a few pre-existing `@typescript-eslint/no-explicit-any` warnings. `npm run typecheck` checks strict TypeScript across the codebase.

---

## FAQ

**Do I need an account to use Orbitory?**
No. You can explore the 3D map, search/filter all 52 companies, read every dossier, use the PM Metrics Lab calculator, compare companies, and download live PDF reports without signing in. An account is only needed to sync bookmarks across devices, save comparisons, and store dated PDF snapshots.

**Why are some companies marked "Partial" instead of "Researched"?**
Only 5 companies currently have deeply structured multi-tab seed records; the other 47 include sourced company summaries, reviewed case notes, or field notes where publicly verified. Orbitory labels coverage honestly instead of filling gaps with guessed numbers.

**Why does a galaxy count add up to more than 52?**
Some multi-product companies (such as Stripe, Google / Alphabet, Amazon, or Netflix) belong to more than one industry. The footer shows unique companies (`52`).

**Does Orbitory compute a single score to rank companies?**
No. Side-by-side comparisons avoid composite scores so you can examine business models, metrics, and primary sources directly.

**How are PDFs generated on serverless hosting?**
`src/lib/pdf.ts` uses `pdfkit` to stream PDFs into memory (`Buffer`) and sends them directly in the HTTP response — no writable server filesystem is required.

---

## Additional documentation

- [docs/architecture.md](docs/architecture.md) — runtime topology, request lifecycle, and module boundaries
- [docs/security.md](docs/security.md) — auth model, CSRF origin checks, rate limiting, and authorization rules
- [docs/deploy/report-snapshots.md](docs/deploy/report-snapshots.md) — snapshot migration deployment and rollback checklist

## License

UNLICENSED — internal build and portfolio project. Check domain, trademark, and existing-product availability before adopting the "Orbitory" name for commercial use.
