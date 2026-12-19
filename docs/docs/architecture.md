# Architecture

Orbitory is a Next.js application on a single Node process with PostgreSQL behind it. There is no message queue, no background worker, no object storage and no outbound AI call: a request arrives, a route handler validates and authorises it, a server module reads or writes through Prisma, and the response goes back. The product's honesty rules live in the schema, so the architecture is mostly about keeping one path for data and one vocabulary for evidence.

## Runtime topology

```
server.ts (custom Node server)
  └── http.createServer(handler)
        └── Next.js App Router
              ├── pages: /  /explore  /companies/[slug]  /metrics  /compare
              │          /reports  /saved  /playbook  /admin  /login  /register
              └── route handlers: /api/*
                    ├── auth        login, register, logout
                    ├── research    companies, companies/[slug], industries, niches,
                    │               universe, metrics, admin/research
                    ├── outputs     compare, compare/download, reports,
                    │               reports/download/[[...filename]], reports/snapshots/[id]
                    ├── account     bookmarks
                    └── ops         health
        │
        ├── src/server/*        auth, session, http, authorization, rate-limit,
        │                       dossier, universe, compare, report-snapshots
        ├── src/lib/*           env, prisma, errors, schemas, metrics, pdf, utils
        ├── src/data/*          curated case notes and reviewed profiles
        └── Prisma 6 ── PostgreSQL 17
```

`server.ts` exists for two reasons: it gives the app a normal `HOST`/`PORT` entry point for hosts that expect one, and it owns graceful shutdown, closing the HTTP server and disconnecting Prisma on `SIGINT` or `SIGTERM`. It adds no routing of its own; every request goes to the Next handler.

## Request lifecycle

1. **Transport.** The host terminates TLS and forwards to `PORT`. `APP_URL` (or the host's external URL) is the canonical origin for cookies and links.
2. **Route handler.** Thin by design: `handleApi(async () => { ... })` wraps the body, `assertTrustedOrigin(req)` runs on state-changing methods, `requireUser(req)` establishes the session, `enforceRate(...)` applies a fixed-window limit, and a Zod schema parses the body or query string.
3. **Server module.** `src/server/dossier.ts`, `universe.ts`, `compare.ts` and `report-snapshots.ts` hold the reads and writes. They take a slug or an id, load what they need, and return a shaped object. Pages and route handlers call the same functions, which is why the dossier a browser renders and the dossier the API returns cannot disagree.
4. **Serialisation.** Records leave through a mapping function that picks fields explicitly. `reviewedProfile()` is the one place where a company record is normalised for display, including the curated overrides in `src/data/reviewed-profiles.ts`.
5. **Response.** Success returns the payload directly. Failure returns `{ error: { code, message, details? } }` with a status: `AppError` keeps its own code and status, a `ZodError` becomes `422 VALIDATION_ERROR` with per-field issues, and anything else is logged and becomes a generic `500 INTERNAL_ERROR`.

## Pages and where their data comes from

| Page | Route | Data |
| :--- | :--- | :--- |
| Universe | `/` | `src/server/universe.ts` → industries with their companies and niches, assembled into galaxies, systems and planets |
| Explore | `/explore` | `GET /api/companies` with composed filters, or the same query server-side |
| Company dossier | `/companies/[slug]` | `loadDossier(slug)` → profile, products, founders, timeline, decisions, metrics, claims and sources |
| PM Metrics Lab | `/metrics` | Metric definitions from the database, formulas from `src/lib/metrics.ts` |
| Compare | `/compare` | Two to five dossiers, field by field; PDF via `/api/compare/download` |
| Reports | `/reports` | Live generation through `/api/reports/download/[[...filename]]`, snapshots through `/api/reports/snapshots/[id]` |
| Saved | `/saved` | Private bookmarks collection per user, `/api/bookmarks` |
| Research workspace | `/admin` | Company creation, source registry, claim editing; gated by `RESEARCH_EDITOR_IDS` |

## The data model

`prisma/schema.prisma` is the authoritative description. It is organised in four layers:

**Vocabulary (enums).** `CompanyStatus`, `OwnershipType`, `BusinessModel`, `ResearchStatus`, `EvidenceStatus`, `ConfidenceLevel`, `MetricValueType`, `SourceType`, `EventType`, `RelationshipType`, `ReportType`, `ReportStatus`, `CollectionVisibility`. These are not labels on a form; they are the terms the product is allowed to use. A claim cannot be stored without an `EvidenceStatus`, and a metric observation cannot be stored without a `MetricValueType`.

**Structure.** `Industry` and `Niche` sit above `Company`, joined through `CompanyIndustry` and `CompanyNiche`. `Founder` and `CompanyFounder`, `Product`, `CompetitorRelationship` cover the rest of the company shape.

**Story.** `TimelineEvent`, `StrategicDecision`, each with its own source join table, so "what happened" and "who says so" are separate rows.

**Evidence.** `Source` holds the citation (type, URL, retrieved date, excerpt). `Claim` holds one statement with an evidence status and a confidence level. `ClaimSource` joins them many-to-many. `MetricDefinition` holds a formula and its conventions; `MetricObservation` holds one value for one company in one period with its own value type and sources.

**Accounts and outputs.** `User`, `UserSettings`, `Session`; `UserCollection`, `CollectionItem`, `SavedComparison`, `Report`, `ReportSnapshot`.

Nothing important is stored in an opaque JSON blob. That is what makes comparison, PDF generation and export possible without special cases.

## The universe view

`src/components/universe/` holds the 3D layer:

| File | Role |
| :--- | :--- |
| `scene.tsx` | The `@react-three/fiber` canvas, camera and lighting |
| `objects.tsx` | Galaxies, systems and planets, drawn from the layout output |
| `layout.ts` | Positions and sizes, pure functions, unit-tested in `tests/universe-layout.test.ts` |
| `universe-experience.tsx` | The interactive wrapper: pan, zoom, selection, search |
| `universe-panels.tsx` | The DOM side: filters, search, the conventional list view |
| `use-reduced-motion.ts` | Detects `prefers-reduced-motion` so the map degrades to a static scene |

`src/server/universe.ts` builds the data once per request: industries that have at least one company, each with its companies and niches, plus counts of products, timeline events, metrics and claims. Membership comes from the join tables, never from the denormalised `Industry.companyCount` counter, which the seed does not maintain. Industries without a stored colour get one from a fixed fallback palette by index, so the scene is stable between renders.

## Reports

`src/lib/pdf.ts` generates both report types with `pdfkit` into memory: A4, 48pt margins, a heading helper that starts a new page past 720pt, a `pdfText()` sanitiser for characters the built-in Helvetica cannot encode, and real link annotations for sources. `reportTypes` is `company-intelligence` and `pm-metrics`.

`src/server/report-snapshots.ts` stores a copy when a signed-in user asks for one: 50 per account, 512 KiB per PDF, server-generated bytes only, served with `Cache-Control: private, no-store` and checked against the owner on every read. `isMissingSnapshotTable()` detects the `P2021` error so a deployment that has not yet applied the snapshot migration fails with a clear message instead of a stack trace.

Live reports (`/api/reports/download/...`) are generated per request and cached for five minutes because they contain only public research data. Snapshots are per-account and never publicly cached.

## Data and seed

`src/data/` holds the curated case notes as typed modules: `zerodha-research.ts` (the deep dossier), `field-notes.ts` (one source-linked note per company), `company-research.ts`, `reviewed-profiles.ts` (display overrides), `companies.ts` and `benchmarks.ts` (the same-period NSE benchmark, unit-tested). `prisma/seed.ts` writes the companies, industries, niches, metrics and sources into Postgres and is idempotent: it clears and recreates the research records so the result is the same dataset on every run.

The split is deliberate: prose that needs a review lives in code, where a diff shows it; records that need to be queried live in the database.

## Local development

`scripts/db.mjs` starts an embedded PostgreSQL cluster in `.pgdata/` so no Docker is required, and `npm run db:setup` starts it, applies migrations and seeds. `prisma/migrations/` holds the applied SQL: the initial schema and the report-snapshot migration. `docs/deploy/report-snapshots.md` covers applying the snapshot migration to an existing database.

## Deployment

Any Node host that can run `next build` works; the reference deployment is on Vercel. Requirements: `DATABASE_URL`, `APP_URL`, and `SESSION_TTL_DAYS` if the 30-day default is wrong for the environment. Migrations run with `npm run db:migrate` against the intended database, never with `db:setup` or a reset. `GET /api/health` reports process liveness and whether `SELECT 1` succeeds.

## What is deliberately absent

- **No real-time layer.** Nothing streams; pages are server-rendered and actions return responses.
- **No background jobs.** PDF generation happens in the request, in memory.
- **No object storage.** Nothing binary is uploaded or stored; reports are generated, snapshots are bytes in Postgres.
- **No AI call.** The app makes no outbound request to a model provider.
- **No client state library.** Server components read the database; the interactive surfaces keep local state.
