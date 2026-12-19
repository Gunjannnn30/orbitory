# Orbitory — The Universe of Business

[![Next.js 15](https://img.shields.io/badge/Next.js-15%20App%20Router-000000.svg?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB.svg?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6.svg?style=flat&logo=typescript&logoColor=white)](tsconfig.json)
[![PostgreSQL 17](https://img.shields.io/badge/PostgreSQL-17%20%2B%20Prisma%206-336791.svg?style=flat&logo=postgresql&logoColor=white)](prisma/schema.prisma)
[![Three.js](https://img.shields.io/badge/Three.js-universe%20view-000000.svg?style=flat&logo=threedotjs&logoColor=white)](src/components/universe)
[![Tests](https://img.shields.io/badge/tests-3%20suites%20%C2%B7%20Vitest-6E9F18.svg?style=flat&logo=vitest&logoColor=white)](tests)

> A product-management intelligence platform that organises companies into an explorable universe of industries, niches and companies, and refuses to state a number it cannot source. Every factual claim carries an evidence status and a link; every missing value says it is missing.

**Live:** https://orbitory-omega.vercel.app

**Working name.** "Orbitory" is Orbit + Story, and it is a working name until domain, trademark and existing-product availability are checked. The repo says so and the app does not claim otherwise.

---

## Why I built this

Product management is taught through case studies, and case studies are almost always written after the outcome is known. A founder's blog post explains the pivot that worked. A post-mortem explains the failure. Neither shows the decision as it looked with the information available, and almost none of them separate what the company disclosed from what the author inferred.

I wanted a place where those distinctions survive. That is the whole product thesis:

- **A claim is not a fact until it has a source and a status.** The schema has an `EvidenceStatus` ladder: `VERIFIED`, `REPORTED`, `ESTIMATED`, `INTERPRETATION`, `ILLUSTRATIVE`, `UNKNOWN`. A dossier that says "revenue is unknown" is more useful to a PM than one that quietly invents a plausible figure.
- **Partial and honest beats complete and made up.** Ten companies are seeded, one of them (Zerodha) is a deep dossier with cited research, the rest are field notes with one proposed product metric each. The app says so on the page instead of implying coverage it does not have.
- **The shape of the space matters.** Companies sit inside niches, and niches inside industries, and that nesting is how a PM actually explores: start wide, then zoom into the one company whose decision you want to study. A list does not carry that structure; a map does.

Two secondary goals shaped the build:

- **It had to be a working application, not a mockup.** Real Postgres, real migrations, real auth, real PDF generation, real tests on the formulas.
- **It had to survive a bad data day.** Missing metrics, unresearched companies and unknown values are normal states in this schema, not errors. The UI shows them as such.

---

## What is in it

| Surface | Route | What it does |
| :--- | :--- | :--- |
| Universe | `/` | A Three.js map of industries (galaxies), niches (systems) and companies (planets), with pan and zoom, search, filters, and a conventional list view for anyone who does not want the map. |
| Explore | `/explore` | A searchable, filterable directory over the same records: text, industry, niche, country, status, ownership, business model, research coverage, with sorting and pagination. |
| Dossiers | `/companies/[slug]` | One company as a tabbed story: overview, origin and timeline, products, business model, strategy, decisions, failures, metrics, sources. |
| PM Metrics Lab | `/metrics` | A library of metric definitions with formulas, plus a calculator for conversion, retention, churn, CAC and MRR. |
| Compare | `/compare` | Two to five stored dossiers side by side, with a downloadable comparison PDF and optional private saved comparisons. |
| Reports | `/reports` | Server-generated, source-cited PDFs (company intelligence and PM metrics), built from database rows, not from a template. |
| Saved | `/saved` | Bookmarks: private and synced when signed in, kept in the browser when signed out, importable later. |
| Research workspace | `/admin` | Company creation, source registry, claim editing with evidence labels and citations, gated to operator-approved editor IDs. |

---

## Small terms used in this repo

| Term | What it means here |
| :--- | :--- |
| **Evidence status** | A required label on every claim: `VERIFIED` (a primary source states it), `REPORTED` (a credible secondhand source), `ESTIMATED` (a calculated guess with a stated basis), `INTERPRETATION` (analysis), `ILLUSTRATIVE` (a teaching example, not a company fact), `UNKNOWN`. |
| **Research status** | How far a company's record has been built: `UNRESEARCHED`, `PARTIAL`, `RESEARCHED`, `VERIFIED`. Different from evidence status: one is about the whole record, the other about a single claim. |
| **Dossier** | The full company record: profile, products, timeline, decisions, metrics, sources. |
| **Galaxy / system / planet** | Industry / niche / company, in the universe view. The metaphor is navigation, not decoration: it is how the records nest. |
| **Niche** | A market inside an industry (for example "discount brokerage" inside "financial services"). Companies link to niches through join tables. |
| **Claim** | One factual statement about a company, with an evidence status, a confidence level and one or more citations. |
| **Source** | A citation record with a type (`COMPANY_FILING`, `REGULATORY_FILING`, `FOUNDER_INTERVIEW`, `BUSINESS_JOURNALISM`, `RESEARCH_PAPER`, `INDUSTRY_REPORT`, and so on), a URL, a retrieval date and a quoted excerpt. |
| **Metric definition vs observation** | A definition is the formula and its convention (what counts, over what period). An observation is one value for one company in one period, with its own value type and source. |
| **Metric value type** | `REPORTED`, `CALCULATED`, `ESTIMATED`, `ILLUSTRATIVE`. A metric with no disclosed value can be shown as illustrative without pretending it is real. |
| **Conversion rate** | Conversions ÷ eligible opportunities × 100. The denominator is "eligible opportunities", not "visitors", because the two give different answers. |
| **Retention rate** | Retained users from a cohort ÷ original cohort × 100, with the cohort defined as users active in the original period and again in the measured one. |
| **Churn rate** | Users lost during a period ÷ users at the start of that period × 100. |
| **CAC** | Customer acquisition cost: eligible acquisition spend ÷ new customers acquired. |
| **MRR** | Monthly recurring revenue: the sum of eligible recurring revenue for the month. |
| **Prisma migration** | A versioned SQL file applied in order. They are committed, so a deploy can bring a database to the expected schema without anyone hand-editing it. |
| **Seed** | A script that writes the curated dataset. It is idempotent: running it again clears and recreates the research data rather than duplicating it. |
| **Zod schema** | A runtime validator. Every request body and query string is parsed through one before the handler touches the database. |
| **Route handler** | A Next.js App Router API endpoint (`src/app/api/**/route.ts`). Thin: validate, authorise, call a server module, serialise. |
| **Server component** | A React component that renders on the server and ships no JavaScript for itself. Most pages here are these. |
| **Session token hashing** | The cookie carries a random 32-byte token; the database stores only its SHA-256 hash, so a database leak does not hand out live sessions. |
| **Origin check** | On state-changing requests, the `Origin` header must match the app's own origins. A cheap CSRF defence that works with `SameSite=Lax` cookies. |
| **Rate limit** | A fixed-window counter per key (IP or user) held in process memory. Correct for one instance, documented as not correct for a fleet. |
| **Server-side PDF** | The report is generated in memory with `pdfkit` and streamed, so the deployment needs no writable filesystem. |
| **Report snapshot** | A stored copy of a generated report, so a signed-in user can reopen the version they downloaded rather than a live regeneration. |
| **Research editor** | An account whose database ID appears in `RESEARCH_EDITOR_IDS`. Registration never grants write access. |

---

## Architecture

```text
Browser
  │
  ├── App Router pages (server components)
  │     /  /explore  /companies/[slug]  /metrics  /compare  /reports  /saved  /admin
  │        └── src/components/universe/*  (Three.js scene, panels, reduced-motion hook)
  │
  └── /api/* route handlers
        └── handleApi() ─ error envelope ─ requireUser / requireResearchEditor
                          ─ Zod parse ─ rate limit ─ assertTrustedOrigin
                             │
                             ▼
                    src/server/*  (dossier, universe, compare, report-snapshots,
                                   session, auth, authorization, rate-limit)
                             │
                             ▼
                    Prisma 6 client ── PostgreSQL 17
                             │
                    prisma/seed.ts + src/data/*  (curated research, case notes)
                             │
                             ▼
                    src/lib/pdf.ts  (pdfkit, in memory)
```

Two rules hold the shape together. **Pages and API routes share the same server modules**, so a dossier rendered on the server and a dossier returned by the API cannot drift apart. **Data honesty lives in the schema**, not in the UI copy: a claim cannot exist without an evidence status, and a metric observation cannot exist without a value type.

---

## The data model

The schema is the product's argument, so it is worth reading in its own right. The enums are the vocabulary:

```prisma
enum EvidenceStatus { VERIFIED REPORTED ESTIMATED INTERPRETATION ILLUSTRATIVE UNKNOWN }
enum ResearchStatus { UNRESEARCHED PARTIAL RESEARCHED VERIFIED }
enum MetricValueType { REPORTED CALCULATED ESTIMATED ILLUSTRATIVE }
enum SourceType { COMPANY_FILING COMPANY_ANNOUNCEMENT COMPANY_DOCUMENTATION REGULATORY_FILING
                  FOUNDER_INTERVIEW BUSINESS_JOURNALISM RESEARCH_PAPER INDUSTRY_REPORT
                  CUSTOMER_FEEDBACK OTHER }
```

The models that matter:

| Model | Role |
| :--- | :--- |
| `Company` | The record itself: slug, description, founding, headquarters, status, ownership, business model, research status. |
| `Industry`, `Niche` | The two levels above a company, joined through `CompanyIndustry` and `CompanyNiche`. |
| `Product`, `Founder`, `CompanyFounder` | What the company sells and who started it, both many-to-many. |
| `TimelineEvent`, `StrategicDecision` | The story: what happened, when, and what was decided, each with its own source join table. |
| `MetricDefinition`, `MetricObservation` | The formula and its conventions, then one value per company per period, with a value type and sources. |
| `Source`, `Claim`, `ClaimSource` | The evidence layer: a claim carries a status and one or more sources; a source can support many claims. |
| `CompetitorRelationship` | Directed links between companies: competitor, alternative, partner, acquired by. |
| `Report`, `ReportSnapshot` | Generated reports and stored copies of them. |
| `User`, `Session`, `UserSettings`, `UserCollection`, `CollectionItem`, `SavedComparison` | Accounts, hashed sessions, private collections and saved comparisons. |

Everything is an explicit relation. Nothing important is hidden in a JSON blob, which is why the dossiers can be queried, compared and exported without special cases.

---

## The code, section by section

### 1. The metric engine (`src/lib/metrics.ts`)

102 lines, no dependencies, and the only part of the app with unit tests that predate the UI. Each function returns either a value or an error, never `NaN`:

```ts
export type MetricError = { kind: "error"; message: string };

export function conversionRate(conversions: number, eligibleOpportunities: number): MetricResult | MetricError {
  if (!Number.isFinite(conversions) || !Number.isFinite(eligibleOpportunities)) {
    return { kind: "error", message: "Inputs must be finite numbers." };
  }
  if (eligibleOpportunities <= 0) {
    return { kind: "error", message: "Eligible opportunities must be greater than 0." };
  }
  if (conversions < 0 || eligibleOpportunities < 0) {
    return { kind: "error", message: "Inputs must be non-negative." };
  }
  if (conversions > eligibleOpportunities) {
    return { kind: "error", message: "Conversions cannot exceed eligible opportunities." };
  }
  return { value: (conversions / eligibleOpportunities) * 100, label: "%" };
}
```

The guards are the interesting part, and each one is a real bug class:

- **A zero denominator** is the classic divide-by-zero that renders as `Infinity` in a chart and as `NaN` in a table. It is rejected with a sentence a PM can act on.
- **Conversions above opportunities** is not a rounding problem, it is a definition problem: the two numbers came from different populations. Refusing the calculation forces the convention question.
- **Negative inputs** usually mean a sign was flipped in a spreadsheet export.
- **Non-finite inputs** catch `NaN` from an empty form field before it propagates.

`forPresentation()` rounds for display only, and its comment says so, because rounding a rounded number is how dashboards drift.

### 2. The universe query (`src/server/universe.ts`)

The whole map comes from one query set, assembled in memory into galaxies, systems and planets:

```ts
const industries = await prisma.industry.findMany({
  where: { companies: { some: {} } },
  orderBy: { name: "asc" },
  include: {
    companies: { include: { company: { include: {
      niches: { include: { niche: true } },
      _count: { select: { products: true, timelineEvents: true, metrics: true, claims: true } },
    } } } },
  },
});
```

Two deliberate choices in a few lines:

- `where: { companies: { some: {} } }` drops empty industries, so the map never renders a galaxy with nothing in it.
- Membership comes from the join tables, **not** from a denormalised `Industry.companyCount` counter. The comment in the file says exactly that: the seed does not maintain the counter, so trusting it would put companies in the wrong galaxy the moment data changed.
- Industries without a stored colour get one from a fixed fallback palette by index, so the scene is stable between renders instead of random.

The Three.js layer lives in `src/components/universe/` (`scene.tsx`, `objects.tsx`, `universe-panels.tsx`) and has a `use-reduced-motion.ts` hook, so a reader who asks for less motion gets the list view and a static scene rather than a spinning galaxy.

### 3. Search and filtering (`src/app/api/companies/route.ts`)

Every filter is optional and composed, never string-concatenated:

```ts
const parsed = companySearchSchema.safeParse(raw);
if (!parsed.success) {
  return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid filters." } }, { status: 422 });
}
const { q, industry, niche, country, status, businessModel, ownership, researchStatus, sort, direction, limit, offset } = parsed.data;

const where: Prisma.CompanyWhereInput = {};
if (q) {
  where.OR = [
    { name: { contains: q, mode: "insensitive" } },
    { shortDescription: { contains: q, mode: "insensitive" } },
    { description: { contains: q, mode: "insensitive" } },
    { headquarters: { contains: q, mode: "insensitive" } },
  ];
}
if (industry) where.industries = { some: { industry: { slug: industry } } };
```

Three details worth copying:

- **Enum filters are checked against the enum object** (`Object.hasOwn(CompanyStatus, status)`) before being used, so a crafted query string cannot reach Prisma as an invalid enum value and produce a 500.
- **Free text is case-insensitive across four fields**, which is why searching "bengaluru" finds a company whose headquarters string says "Bengaluru, India" even when its description never mentions it.
- **The list and the count run in parallel** (`Promise.all([findMany, count])`), so pagination costs one round trip, not two.

### 4. Sessions (`src/server/session.ts`)

```ts
export function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
export function generateSessionToken() {
  return crypto.randomBytes(32).toString("base64url");
}
```

The cookie holds the raw token; the `Session` row holds only its SHA-256 hash, plus a truncated user agent and IP for the "where am I signed in" case. Validation looks the session up by hash, deletes it if expired, and returns a narrow `SessionUser` (id, email, username, name, avatar, settings) rather than the whole user row, so a route cannot accidentally serialise a password hash.

The 200-character guard at the top of `validateSessionToken` is there so a huge cookie is rejected before it reaches a database lookup.

### 5. The API envelope and the origin check (`src/server/http.ts`)

Every handler is wrapped:

```ts
export async function handleApi(fn: () => Promise<NextResponse>): Promise<NextResponse> {
  try { return await fn(); } catch (error) { return jsonError(error); }
}
```

`jsonError` maps three cases to one shape: an `AppError` keeps its own status and code, a `ZodError` becomes `422 VALIDATION_ERROR` with a per-field list, and anything else is logged and becomes a generic `500 INTERNAL_ERROR` so internal details never reach the client. That is why the client can render a form error and a server error with the same component.

The CSRF guard is deliberately small:

```ts
export function assertTrustedOrigin(req: NextRequest) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return;
  const origin = req.headers.get("origin");
  if (!origin) return;                       // non-browser client; the session cookie is still required
  if (!trustedOrigins(req).has(origin)) {
    throw new AppError(403, "CSRF_REJECTED", "Request origin is not allowed.");
  }
}
```

`trustedOrigins` accepts `APP_URL`, the request's own origin and the forwarded host, so it works behind a proxy without a hardcoded list.

### 6. Who may write (`src/server/authorization.ts`)

```ts
export function isResearchEditor(id: string) {
  // Verify by an operator-pinned database identity, not a self-registered email.
  const allowed = (process.env.RESEARCH_EDITOR_IDS ?? "").split(",").map(s => s.trim());
  return Boolean(id) && allowed.includes(id);
}
```

Research records and metric creation fail closed: if `RESEARCH_EDITOR_IDS` is unset, nobody is an editor. Registration creates an account and grants nothing.

### 7. Reports (`src/lib/pdf.ts`)

Reports are built from database rows and streamed from memory:

```ts
export function generateCompanyReport(company: Dossier, type: ReportType, now = new Date()): Promise<Buffer> {
  const doc = new PDFDocument({ size: 'A4', margin: 48, info: { Title: `Orbitory | ${company.name}`, Author: 'Orbitory' } });
  const chunks: Buffer[] = [];
  doc.on('data', (chunk: Buffer) => chunks.push(chunk));
  doc.on('end', () => resolve(Buffer.concat(chunks)));
```

`pdfText()` rewrites characters the built-in Helvetica cannot encode (₹ to "INR", en and em dashes to a hyphen, × to "x") so a currency value never renders as a black box. `heading()` starts a new page when the cursor passes 720pt, which is why a long dossier paginates cleanly without measuring text up front. Links are emitted as real PDF link annotations, so a reader can click through to the source.

Report snapshots (`prisma/migrations/20261217190000_report_snapshots`) store a copy when a signed-in user asks for one, so "the report I downloaded last month" is a thing they can reopen.

### 8. Tests

```bash
npm test
```

Three Vitest suites: the metric formulas (`tests/metrics.test.ts`), the universe layout maths (`tests/universe-layout.test.ts`) and the benchmark calculations (`tests/benchmarks.test.ts`). The layout suite exists because a galaxy map that positions planets by an untested function is a map that silently overlaps its labels.

---

## Skills this repo demonstrates

**Languages**
- TypeScript in strict mode across the app, server modules and scripts
- SQL: hand-written Prisma migrations, enums and join tables
- CSS through Tailwind utility classes plus a small set of design tokens

**Frameworks and libraries**
- Next.js 15 App Router: server components, route handlers, dynamic routes (`/companies/[slug]`, `/api/reports/download/[[...filename]]`)
- React 19, Radix UI primitives, Tailwind CSS, class-variance-authority, lucide icons
- Prisma 6 with PostgreSQL 17: relations, enums, migrations, seed scripts, `_count` aggregates
- Three.js with `@react-three/fiber` and `drei` for the universe view
- `pdfkit` for server-side PDF generation, `recharts` available for charts
- Zod for request validation, `bcryptjs` for password hashing, Vitest for tests

**APIs, data and services**
- REST route handlers with a single JSON error envelope
- Cookie sessions with hashed tokens, `HttpOnly`, `SameSite=Lax`, expiry sweeps
- Origin-checked state-changing requests, fixed-window rate limiting
- PostgreSQL in production and an embedded Postgres helper (`embedded-postgres`) for local development
- PDF report generation and download, with stored snapshots

**Concepts a reader can take away**
- Designing a schema so data honesty is enforced (evidence status, metric value type, claim-to-source joins) rather than promised in copy
- Separating a metric's definition from its observations, and refusing to compute a metric whose inputs disagree
- Thin route handlers over shared server modules, so the page and the API cannot drift
- Failing closed on write access with an operator-pinned allowlist
- Seeding idempotently and shipping migrations with the code
- Building a 3D navigation surface with a reduced-motion and list-view fallback

---

## Getting started

**Prerequisites:** Node.js 22+, npm. No Docker: the repo includes an embedded PostgreSQL helper (`scripts/db.mjs`).

```powershell
npm install
Copy-Item .env.example .env
npm run db:setup     # starts embedded PostgreSQL, applies migrations, seeds data
npm run dev
```

Open http://localhost:3000. The cluster lives in `.pgdata/`; stop it with `npm run db:stop`.

With an existing PostgreSQL:

```bash
cp .env.example .env      # edit DATABASE_URL
npx prisma migrate deploy
npm run db:seed
npm run dev
```

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Dev server (`tsx server.ts`) |
| `npm run build` | `prisma generate` + production Next build |
| `npm start` | Production server |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Vitest |
| `npm run db:start / db:stop / db:status` | Embedded PostgreSQL lifecycle |
| `npm run db:setup` | Start DB, migrate, seed |
| `npm run db:migrate` / `db:seed` / `db:studio` | Migrations, seed, Prisma Studio |

Environment: `DATABASE_URL` (required), `APP_URL`, `NODE_ENV`, `SESSION_TTL_DAYS`, and `RESEARCH_EDITOR_IDS` for research write access. Never commit `.env`.

**Seed dataset:** ten companies across industries and outcomes, honestly labelled: Zerodha, Groww, Stripe, Shopify, Airbnb, Netflix, Slack, Nokia, WeWork, Quibi. Zerodha is the deep dossier; the others are partial records with a source-linked field note. Demo account in development: `pm@orbitory.demo` / `DemoPass123!`.

---

## What the research actually claims

- Zerodha is the one deep dossier: products, timeline, strategic decisions, evidence-labelled claims, and an editable fictional funnel clearly marked as illustrative.
- Nine further companies have a source-linked field note and one proposed product metric.
- Case notes live in `src/data/`; the related records and source tables live in Postgres.
- No claim of global market coverage, live market data or trademark clearance is made anywhere in the app.
- Nothing in the app should be read as an internal company result. Illustrative metrics are labelled `ILLUSTRATIVE` and are teaching devices.

---

## Known limits

- **Research editing is gated and narrow.** Company creation, source registry and claim editing exist behind `RESEARCH_EDITOR_IDS`; bulk import and a full editorial workflow are not built.
- **Coverage is ten companies.** The data model supports expansion; the dataset does not yet have it.
- **Charts are not rendered in dossiers or reports yet.** Metrics appear as labelled values; `recharts` is installed for the next phase.
- **Private data scoping is minimal.** Sign-in and bookmarks work; per-collection permissions are stubbed.
- **The rate limiter is in memory.** Correct for one instance, wrong for a fleet; Redis is the documented replacement.
- **`docs/architecture.md` and `docs/security.md` describe an earlier project (NEXA)** and do not match this codebase. The authoritative description of Orbitory is this README and `prisma/schema.prisma`. The `nexaRateBuckets` global in `src/server/rate-limit.ts` is the same leftover.
- **ESLint is skipped during production builds** because of pre-existing `no-explicit-any` patterns in route handlers; `tsc --noEmit` passes clean.
- **The `iconv-lite` font-subsetting warnings** during the build do not affect PDF text output.

---

## Frequently asked questions

### Why a universe instead of a normal directory?

Because the product's core question is "how does this company fit into its market", and a flat list answers only "does this company exist". The nesting is real data: industries contain niches, niches contain companies, and the map draws that. The directory still exists at `/explore` because sometimes you want to filter by business model and sort by founding date, and a galaxy is a bad tool for that.

### What stops the app from inventing a metric?

Three things. The schema requires a value type on every observation (`REPORTED`, `CALCULATED`, `ESTIMATED`, `ILLUSTRATIVE`), the UI renders that label next to the number, and the metric engine refuses impossible inputs instead of producing a number. The seed data has companies with no metrics at all, and the dossier says "unknown" rather than leaving a blank that reads as zero.

### Why is evidence status an enum rather than a free-text note?

Because free text is not queryable and not consistent. A reviewer can filter for claims marked `INTERPRETATION` and check them differently from claims marked `VERIFIED`. The enum also forces the author to make the call at write time, which is exactly when they know the answer.

### What is the difference between research status and evidence status?

Research status describes the record (how much of this company has been built). Evidence status describes one claim (how well is this specific sentence supported). A company can be `PARTIAL` overall and still contain a `VERIFIED` claim about its founding date.

### Why Prisma with committed migrations instead of an ORM that syncs the schema?

Because a deployed database is state, not code. `prisma migrate deploy` applies the same ordered SQL everywhere, including production, and the migration files are reviewable in a diff. Schema-push workflows are convenient locally and dangerous in production, where a dropped column is a data loss event rather than a type error.

### Why is the seed idempotent?

Because seeds get run more than once: after a migration, on a fresh clone, in CI. `npm run db:seed` clears and recreates the research records, so the result is the same dataset every time instead of a pile of duplicates with slightly different timestamps.

### How do sessions work, and why hash the token?

The cookie holds a random 32-byte token; the database stores its SHA-256 hash. A database dump therefore contains no usable session tokens. Expired sessions are deleted on first use rather than by a cron job, which is enough at this scale and one less moving part.

### Why check the `Origin` header if cookies are `SameSite=Lax`?

Because `SameSite=Lax` is a browser default that has changed behaviour across versions and does not cover every client. The origin check costs three lines and closes the gap for state-changing requests. Requests without an `Origin` header (curl, server-to-server) still need a valid session cookie, so skipping the check there is safe.

### Who can edit research data?

Only accounts whose database ID appears in `RESEARCH_EDITOR_IDS`. The check is on the ID, not the email, because an email can be self-registered. If the variable is unset, nobody can write research records: the default is closed.

### Why generate the PDF on the server instead of in the browser?

Because the report must match the database, and the browser only has what the page chose to send. Generating on the server also means the same function can produce a stored snapshot. `pdfkit` is small, has no native dependencies, and streams, so the deployment needs no writable disk.

### Why does the PDF rewrite the rupee sign?

The built-in Helvetica encoding does not include ₹, so it renders as a box or a blank. Rewriting to "INR" and normalising dashes and the multiplication sign is a two-line fix that keeps every value readable. Embedding a Unicode font would be the alternative, at the cost of a larger dependency and slower first render.

### How does the comparison work?

It takes two to five company slugs, loads their stored dossiers, and renders the same fields side by side with the evidence label attached to each value. It can export that as a PDF, and a signed-in user can save the comparison privately. It does not compute new numbers; comparison is a reading aid, not an analysis engine.

### Why are there tests for the universe layout?

Because the map positions planets with trigonometry, and an untested layout function produces overlapping labels and off-screen systems that look like a data problem. Testing the maths separately from the render is much cheaper than eyeballing a canvas.

### What would you build next?

Three things, in order: the research-editing workspace end to end (create, attach sources, label evidence, import and export), chart rendering from stored metric observations so a dossier can show a trend rather than a number, and a second deep dossier so the app can demonstrate comparison at real depth rather than comparing one rich record with nine thin ones.

### Is the name cleared?

No. Orbitory is a working name; domain, trademark and existing-product availability are unchecked, and the README and the app both say so. It is a research tool for a portfolio, not a launched product.

---

## Repository layout

```text
prisma/
  schema.prisma            data model: companies, industries, niches, metrics, sources,
                           claims, decisions, collections, reports, users
  migrations/              applied SQL, committed
  seed.ts                  curated, idempotent seed dataset
src/
  app/                     pages and API route handlers
  components/              UI primitives and the Three.js universe
  data/                    case notes and reviewed profiles (zerodha-research, field-notes, ...)
  lib/                     env, prisma client, errors, schemas, metrics engine, PDF
  server/                  auth, session, http, authorization, rate limit, dossier,
                           universe, compare, report snapshots
tests/                     Vitest suites: metrics, universe layout, benchmarks
scripts/                   embedded PostgreSQL helper, report snapshot deploy helper, e2e
docs/                      architecture, security, report snapshot notes (see Known limits)
server.ts                  custom Next.js + HTTP server
```

## Licence

UNLICENSED. Internal build and portfolio piece. Check domain, trademark and existing-product availability before adopting the "Orbitory" name.
