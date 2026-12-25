# Orbitory — Inside the Companies Reshaping Everyday Life

[![Next.js 15](https://img.shields.io/badge/Next.js-15%20App%20Router-000000.svg?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB.svg?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6.svg?style=flat&logo=typescript&logoColor=white)](tsconfig.json)
[![Three.js](https://img.shields.io/badge/Three.js-Five%20Worlds-000000.svg?style=flat&logo=threedotjs&logoColor=white)](src/components/encyclopedia)
[![PDFKit](https://img.shields.io/badge/PDFKit-story%20dossiers-1e293b.svg?style=flat)](src/lib/book-pdf.ts)
[![Tests](https://img.shields.io/badge/Vitest-4%20suites-6E9F18.svg?style=flat&logo=vitest&logoColor=white)](tests)

> **Orbitory** is an interactive, deeply sourced collection of **company stories** — designed as a cinematic, guided journey through real business histories, marketplace mechanics, ownership structures, and unit economics.

**Live Edition One:** https://orbitory-omega.vercel.app

---

## Edition One — Food Delivery & Local Commerce

Our first edition focuses deeply on **one galaxy and five complete company dossiers** instead of thin summaries across dozens of names:

| Story | Company | Status & Ownership | Route | Download PDF |
| :--- | :--- | :--- | :--- | :--- |
| **Story 01** | **Zomato** | Brand operated by **Eternal Limited** (formerly Zomato Ltd.; renamed March 20, 2025; NSE/BSE: `ETERNAL`) | [`/stories/zomato`](https://orbitory-omega.vercel.app/stories/zomato) | `/api/stories/zomato/pdf` |
| **Story 02** | **Swiggy** | Independent public company (**Swiggy Limited**, NSE/BSE; listed Nov 2024) | [`/stories/swiggy`](https://orbitory-omega.vercel.app/stories/swiggy) | `/api/stories/swiggy/pdf` |
| **Story 03** | **DoorDash** | Independent public parent (**DoorDash, Inc.**, `NASDAQ: DASH`; transferred from NYSE Sept 27, 2023); owns **Wolt** (2022) & **Deliveroo** (Oct 2, 2025) | [`/stories/doordash`](https://orbitory-omega.vercel.app/stories/doordash) | `/api/stories/doordash/pdf` |
| **Story 04** | **Uber Eats** | Product & **Delivery segment** inside **Uber Technologies, Inc.** (`NYSE: UBER`) | [`/stories/uber-eats`](https://orbitory-omega.vercel.app/stories/uber-eats) | `/api/stories/uber-eats/pdf` |
| **Story 05** | **Deliveroo** | Independent history preserved; **acquired by DoorDash on Oct 2, 2025** (~£2.9B; delisted from LSE) | [`/stories/deliveroo`](https://orbitory-omega.vercel.app/stories/deliveroo) | `/api/stories/deliveroo/pdf` |

---

## The Guided Walkthrough

Orbitory avoids SaaS dashboards and lets users discover each layer in three minimal steps (`1/3` → `2/3` → `3/3`):

1. **01 / 03 · Universe (`/`)** — Deep-space opening layered over a looping NASA public-domain galaxy fly-through visualization with a single **Enter Orbit** button, quiet **Skip to overview** link, dark readability scrim, and pause/play motion control.
2. **02 / 03 · Galaxy (`/?stage=galaxy`)** — Introduces **Food Delivery & Local Commerce** as a **three-sided marketplace** connecting Customer → Kitchen → Courier.
3. **03 / 03 · Five Worlds (`/?stage=solar`)** — Five distinct orbiting worlds. Click, tap, or press `Enter` to open a translucent preview panel with a concise hook, ownership disclosure, and **Explore this story**. Press `Escape` or Back to return to the same orbit and focus.
4. **Input & Accessibility Support** — Supports mouse wheel/scroll, touch swipe, keyboard arrows (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`), `Enter`/`Space`, `Escape`, explicit Back/Next controls, automatic `prefers-reduced-motion` static poster fallback, mobile low-bandwidth poster default (opt-in play), and a **2D / 3D view** toggle.

---

## Inside Every Company Story (`/stories/[slug]`)

Every dossier follows a consistent **12-chapter structure**:

1. **One-minute introduction** — product, audience, geography, ownership, and why it matters.
2. **Founders & origin story** — earliest problem, city, constraints, and first orders.
3. **Dated biography & timeline** — launches, pivots, listings, acquisitions, exits, and labor/regulatory milestones.
4. **Product & operations** — Orbitory-created **Three-Sided Marketplace Flow Diagram**.
5. **Money flow & economics** — Orbitory-created **Who Pays Whom** diagram and definitions of GOV/GMV/GTV, Revenue, Take Rate, Contribution Margin, Adjusted EBITDA, and NOV.
6. **Strategic bets** — what made sense *then*, observed outcomes, and trade-offs.
7. **Public growth record** — zero-based bar charts using exact disclosed annual figures in the company's own currency and fiscal calendar (never interpolated or mixed).
8. **PM analysis** — jobs to be done, flywheel, activation/retention, and hard trade-offs.
9. **Balanced criticism & perspectives** — merchant economics, gig-worker classification, regulatory filings, and clearly attributed worker/merchant/customer perspectives.
10. **Current position & unknowns** — what happened next and what remains publicly undisclosed.
11. **Metrics chapter & glossary** — plain definitions, formulas, illustrative worked examples, decision uses, caveats, and disclosed vs. `Not disclosed` labels.
12. **Source ledger & credits** — working clickable citations with publisher, publication date, access date, source type, and visual credits.

At the **very bottom of each full story**, readers can click **Download the full company story (PDF)** to download a typeset multi-page PDF dossier built from the exact same structured source data.

---

## Content, Citations & Media Credits

- **Typed single source of truth:** All five stories live in `src/content/books/*.ts`, governed by strict TypeScript interfaces in [src/content/types.ts](src/content/types.ts). Both the web reader and the PDF generator consume the exact same objects.
- **Evidence labeling:** Narrative paragraphs are labeled `disclosed` (official filings/releases), `reporting` (credible journalism/academic/court records), `analysis` (Orbitory interpretation), or `unknown` (explicitly not disclosed).
- **Primary sources prioritized:** SEC EDGAR (10-K & 8-K), NSE/BSE filings, London Stock Exchange RNS, company annual reports, UK Supreme Court rulings, Competition Commission of India orders, and NYU Stern case research.
- **No fabricated numbers:** Missing internal metrics (CAC, LTV, refund rates, city-level utilization) are explicitly marked `Not disclosed`. Worked examples are always labeled *illustrative*.
- **NASA Universe Entry Media Credit:**
  - **Title:** *Flying Through Galaxies* (**NASA Scientific Visualization Studio, SVS #14950**, Nancy Grace Roman Space Telescope)
  - **Official Source:** https://svs.gsfc.nasa.gov/14950
  - **Credits:** Producer: Scott Wiessinger (eMITS); Animator: Adriana Manrique Gutierrez (eMITS); Artistic Director: Walt Feimer (eMITS); NASA's Goddard Space Flight Center.
  - **License / Note:** **Public domain** under NASA Media Usage Guidelines. This is an official NASA **artist's concept animation** imagining flying through the visible universe (not raw telescope footage). The still poster is bundled locally at `public/media/nasa-galaxies-poster.jpg` (834 KB), while the 1080p MP4 streams from NASA's official `assets.science.nasa.gov` CDN (`Accept-Ranges: bytes`, CORS enabled) because the file is 51.6 MB.
- **Original Diagrams & Charts:** All marketplace flow diagrams, money flow diagrams, and growth bar charts are **Orbitory-created vector graphics**.

---

## PDF Dossier Architecture (`src/lib/book-pdf.ts`)

`GET /api/stories/[slug]/pdf` builds each dossier in memory using **`pdfkit`** and streams it directly in the HTTP response (no writable server filesystem required — works cleanly on Vercel serverless).

Every PDF includes:
- Deep-space **Cover Page** with geometric planet vector art, Story badge, and ownership strip
- **Contents** page and *At a glance* summary
- All 12 chapters with inline `[n]` citation numbers
- Dated vertical **Timeline**
- **Vector 4-column Marketplace Flow Diagram** and **Money Flow Diagram**
- **Strategic Bets** cards
- **Vector zero-based Bar Chart** with exact periods, currency, source notes, and caveats
- **Metrics Chapter & Plain-Language Glossary**
- Full clickable **Source Ledger / Bibliography** & visual credits
- Footer page numbers (`Page X of Y`) on all interior pages

---

## Adding a Sixth Company Story

Adding another company takes two steps:

1. Create `src/content/books/<slug>.ts` exporting a `CompanyBook` matching `src/content/types.ts`.
2. Import and append it to `BOOKS` in [src/content/books/index.ts](src/content/books/index.ts).

The five-world selector, `/stories/[slug]` static generation, `Stories` navigation menu, PDF generator (`/api/stories/[slug]/pdf`), and `tests/books.test.ts` validation suite pick it up automatically.

---

## Technology Stack & Why Each Piece Is Used

| Layer | Technology | Why it is used here |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15** (App Router) | Static-ready editorial story pages + dynamic PDF API route handlers in one repository. |
| **UI & Styling** | **React 19**, **Tailwind CSS 3**, **Lucide icons** | Clean, accessible, responsive deep-space & editorial reading surfaces. |
| **3D Worlds** | **Three.js**, **@react-three/fiber**, **@react-three/drei** | Optional interactive 3D five-world stage loaded only on stage 3 with 2D & reduced-motion fallbacks. |
| **Content Engine** | **Typed TypeScript Modules** (`src/content/books/*`) | Enforces citation integrity, ownership clarity, and schema validation at compile & test time. |
| **PDF Dossiers** | **pdfkit** | Razor-sharp vector PDF dossiers (cover, diagrams, bar charts, clickable bibliography) generated in memory on serverless hosts. |
| **Testing** | **Vitest** | Validates all 5 stories (citation resolution, unique source IDs, growth series alignment, ownership disclosures, copy checks, PDF generation). |
| **Health / Legacy DB** | **PostgreSQL** + **Prisma 6** | Preserved untouched for `/api/health` and historical data safety (zero destructive migrations or drops). |

---

## Setup & Commands

### Prerequisites
- **Node.js 22+** and **npm**

```bash
git clone https://github.com/Gunjannnn30/orbitory.git
cd orbitory
npm install
cp .env.example .env   # Windows PowerShell: Copy-Item .env.example .env
npm run dev
```

Open <http://localhost:3000>.

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start development server (`tsx server.ts`). |
| `npm run build` | Generate Prisma client and build Next.js production bundle. |
| `npm run typecheck` | Run strict TypeScript checking (`tsc --noEmit`). |
| `npm test` | Run Vitest suites (including `tests/books.test.ts` validating all 5 stories & PDFs). |
| `npm run lint` | Run ESLint. |

### Environment Variables
Only variable names are listed here; never commit `.env` or secret values:
- `DATABASE_URL` — PostgreSQL connection string used by `/api/health` and legacy API routes (never reset/dropped by Orbitory Edition One).
- `APP_URL` — Public site origin (defaults to `http://localhost:3000`).
- `NODE_ENV` — `development` | `test` | `production`.
- `SESSION_TTL_DAYS` — Optional legacy session lifetime setting.

### Legacy & Retired Routes
Previous routes (`/books/[slug]`, `/api/books/[slug]/pdf`, `/companies/[slug]`, `/metrics`, `/explore`, `/playbook`, `/compare`, `/saved`, `/reports`, `/admin`, `/login`, `/register`) redirect cleanly to `/` or the canonical `/stories/[slug]` / `/api/stories/[slug]/pdf` routes so existing links never 404.

---

## Deploying to Vercel

Configured via [vercel.json](vercel.json). Pushing to `master` automatically triggers a Vercel production build and deployment at **https://orbitory-omega.vercel.app**.

Verify after deploy:
- `GET /api/health` returns `{"status":"ok","database":"ok",...}`
- `GET /stories/zomato` (and `/swiggy`, `/doordash`, `/uber-eats`, `/deliveroo`) return HTTP `200`
- `GET /api/stories/zomato/pdf` (and the other four) return HTTP `200` with `Content-Type: application/pdf`

---

## FAQ

**Why only five companies in Edition One?**
Depth beats breadth. Five deeply researched, source-linked stories teach far more about marketplace economics, product craft, and regulation than fifty thin blurbs.

**Is Uber Eats a separate company?**
No. Uber Eats is a product and operating segment (`Delivery`) inside **Uber Technologies, Inc.** (`NYSE: UBER`). Its story clearly distinguishes Delivery segment numbers from Uber's consolidated results.

**Who owns Deliveroo now?**
**DoorDash, Inc.** completed its acquisition of Deliveroo on **October 2, 2025** (~£2.9 billion equity value, 180 pence/share cash offer; SEC Form 8-K). Story 05 preserves Deliveroo's full twelve-year independent history while clearly labeling DoorDash's current ownership.

**Can I compare INR, USD, and GBP charts directly?**
No. Every company's growth chart stays in its own disclosed reporting currency and fiscal calendar (Indian FY ends March 31; U.S./UK calendar years end December 31).

---

## License

UNLICENSED — original Orbitory editorial build and portfolio project. Check domain and trademark availability before commercial use.
