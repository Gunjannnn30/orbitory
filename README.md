# Orbitory — A Universe of Company Stories, Told as Books

[![Next.js 15](https://img.shields.io/badge/Next.js-15%20App%20Router-000000.svg?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB.svg?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6.svg?style=flat&logo=typescript&logoColor=white)](tsconfig.json)
[![Three.js](https://img.shields.io/badge/Three.js-3D%20solar%20system-000000.svg?style=flat&logo=threedotjs&logoColor=white)](src/components/encyclopedia)
[![PDFKit](https://img.shields.io/badge/PDFKit-typeset%20book%20PDFs-1e293b.svg?style=flat)](src/lib/book-pdf.ts)
[![Tests](https://img.shields.io/badge/Vitest-4%20suites-6E9F18.svg?style=flat&logo=vitest&logoColor=white)](tests)

> **Orbitory** is an immersive, carefully researched **business-story encyclopedia** where industries are galaxies, niches are solar systems, and every company is a deeply sourced book written for curious beginners and product managers.

**Live Site:** https://orbitory-omega.vercel.app

---

## Two Solar Systems · Ten Complete Books

Orbitory now spans **two distinct solar systems** with **five complete company books each**:

### System I — Food Delivery & Local Commerce

| Book | Company | Status & Ownership | Route | Download PDF |
| :--- | :--- | :--- | :--- | :--- |
| **Book I** | **Zomato** | Brand operated by **Eternal Limited** (formerly Zomato Ltd.; renamed March 20, 2025; NSE/BSE: `ETERNAL`) | [`/books/zomato`](https://orbitory-omega.vercel.app/books/zomato) | `/api/books/zomato/pdf` |
| **Book II** | **Swiggy** | Independent public company (**Swiggy Limited**, NSE/BSE; listed Nov 2024) | [`/books/swiggy`](https://orbitory-omega.vercel.app/books/swiggy) | `/api/books/swiggy/pdf` |
| **Book III** | **DoorDash** | Independent public parent (**DoorDash, Inc.**, `DASH`); owns **Wolt** (2022) & **Deliveroo** (Oct 2, 2025) | [`/books/doordash`](https://orbitory-omega.vercel.app/books/doordash) | `/api/books/doordash/pdf` |
| **Book IV** | **Uber Eats** | Product & **Delivery segment** inside **Uber Technologies, Inc.** (`NYSE: UBER`); cross-linked to Uber's Mobility book | [`/books/uber-eats`](https://orbitory-omega.vercel.app/books/uber-eats) | `/api/books/uber-eats/pdf` |
| **Book V** | **Deliveroo** | Independent history preserved; **acquired by DoorDash on Oct 2, 2025** (~£2.9B; delisted from LSE) | [`/books/deliveroo`](https://orbitory-omega.vercel.app/books/deliveroo) | `/api/books/deliveroo/pdf` |

### System II — Ride-Hailing & Urban Mobility

| Book | Company | Status & Ownership | Route | Download PDF |
| :--- | :--- | :--- | :--- | :--- |
| **Book I** | **Uber** | Independent public parent (**Uber Technologies, Inc.**, `NYSE: UBER`); core **Mobility** segment, cross-linked to Uber Eats | [`/books/uber`](https://orbitory-omega.vercel.app/books/uber) | `/api/books/uber/pdf` |
| **Book II** | **Lyft** | Independent public company (**Lyft, Inc.**, `NASDAQ: LYFT`); acquired **FreeNow** (July 31, 2025, ~€175M) | [`/books/lyft`](https://orbitory-omega.vercel.app/books/lyft) | `/api/books/lyft/pdf` |
| **Book III** | **Grab** | Independent public company (**Grab Holdings Limited**, `NASDAQ: GRAB`); Uber holds minority equity stake | [`/books/grab`](https://orbitory-omega.vercel.app/books/grab) | `/api/books/grab/pdf` |
| **Book IV** | **DiDi** | Trading OTC (**DiDi Global Inc.**, `OTC: DIDIY`; delisted NYSE June 2022; VIE structure) | [`/books/didi`](https://orbitory-omega.vercel.app/books/didi) | `/api/books/didi/pdf` |
| **Book V** | **Bolt** | Private company (**Bolt Technology OÜ**, Tallinn, Estonia); first full-year net profit in FY25 | [`/books/bolt`](https://orbitory-omega.vercel.app/books/bolt) | `/api/books/bolt/pdf` |

---

## The Visual Journey

Orbitory avoids generic SaaS dashboards and lets the story unfold in three calm, accessible steps:

1. **Universe (`/`)** — Deep-space cinematic opening introducing Orbitory as a collection of detailed company stories, with a clear **Begin the journey** button.
2. **Two Systems (`/?stage=galaxy`)** — Displays both distinct solar systems side by side (**Food Delivery & Local Commerce** in warm amber, **Ride-Hailing & Urban Mobility** in cool sky blue) so readers choose either world.
3. **Solar System (`/?stage=solar&system=<id>`)** — Five distinct, glowing, labeled planets orbiting each system's central star, with a live switcher between the two systems. Click, tap, or press `Enter` on any planet to focus and open a translucent glass editorial panel with ownership context and **Read the full story**. Press `Escape` or Back to return to orbit.
4. **Accessible 2D & Reduced-Motion Support** — Automatically respects `prefers-reduced-motion` and devices without WebGL, plus offers a manual **2D / 3D orbital view** toggle.

---

## Inside Every Company Book (`/books/[slug]`)

Every book follows a consistent **12-chapter editorial structure** so readers can learn deeply and compare business models honestly:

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

At the **very bottom of each full book**, readers can click **Download this company book as PDF** to receive a professionally typeset multi-page PDF generated directly from the same structured book data.

---

## Content, Citations & Asset Rights Methodology

- **Typed single source of truth:** All five books live in `src/content/books/*.ts`, governed by strict TypeScript interfaces in [src/content/types.ts](src/content/types.ts). Both the web reader and the PDF book generator read the exact same objects — so citations and numbers never drift.
- **Evidence labeling:** Every narrative paragraph is labeled `disclosed` (official filings/releases), `reporting` (credible journalism/academic/court records), `analysis` (Orbitory interpretation), or `unknown` (explicitly not disclosed).
- **Primary sources prioritized:** SEC EDGAR (10-K & 8-K), NSE/BSE filings, London Stock Exchange RNS, company annual reports, UK Supreme Court rulings, Competition Commission of India orders, and NYU Stern case research. Wikipedia is used solely for initial orientation.
- **No fabricated numbers:** Missing internal metrics (CAC, LTV, refund rates, city-level utilization) are explicitly marked `Not disclosed`. Worked examples are always labeled *illustrative*.
- **Zero unclear-rights hotlinks:** All planetary graphics, orbital rings, marketplace flow diagrams, money flow diagrams, and growth charts are **Orbitory-created original procedural/vector visuals** — no unlicensed stock photos or hotlinked brand imagery.

---

## PDF Book Architecture (`src/lib/book-pdf.ts`)

`GET /api/books/[slug]/pdf` builds each book in memory using **`pdfkit`** and streams it directly in the HTTP response (no writable server filesystem required — works cleanly on Vercel serverless).

Every PDF includes:
- Geometric deep-space **Cover Page** with planet vector art, Edition badge, and ownership strip
- **Table of Contents** and *At a glance* summary
- All 12 chapters with inline `[n]` citation numbers
- Dated vertical **Timeline**
- **Vector 4-column Marketplace Flow Diagram** and **Money Flow Diagram**
- **Strategic Bets** cards
- **Vector zero-based Bar Chart** with exact periods, currency, source notes, and caveats
- **Metrics Chapter & Plain-Language Glossary**
- Full clickable **Source Ledger / Bibliography** & visual credits
- Footer page numbers (`Page X of Y`) on all interior pages

---

## Adding a Sixth Company Book

Adding another company takes two steps:

1. Create `src/content/books/<slug>.ts` exporting a `CompanyBook` matching `src/content/types.ts`.
2. Import and append it to `BOOKS` in [src/content/books/index.ts](src/content/books/index.ts).

The Solar System selector, `/books/[slug]` static generation, `Five Books` navigation menu, PDF generator (`/api/books/[slug]/pdf`), and `tests/books.test.ts` validation suite pick it up automatically.

---

## Technology Stack & Why Each Piece Is Used

| Layer | Technology | Why it is used here |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15** (App Router) | Static-ready editorial book pages + dynamic PDF API route handlers in one repository. |
| **UI & Styling** | **React 19**, **Tailwind CSS 3**, **Lucide icons** | Clean, accessible, responsive deep-space & editorial reading surfaces. |
| **3D Stage** | **Three.js**, **@react-three/fiber**, **@react-three/drei** | Smooth procedural Universe → Galaxy → Solar System stage, lazy-loaded only on `/` with 2D & reduced-motion fallbacks. |
| **Content Engine** | **Typed TypeScript Modules** (`src/content/books/*`) | Enforces citation integrity, ownership clarity, and schema validation at compile & test time. |
| **PDF Books** | **pdfkit** | Razor-sharp vector book PDFs (cover, diagrams, bar charts, clickable bibliography) generated in memory on serverless hosts. |
| **Testing** | **Vitest** | Validates all 5 books (citation resolution, unique source IDs, growth series alignment, ownership disclosures, PDF generation). |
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
| `npm test` | Run Vitest suites (including `tests/books.test.ts` validating all 5 books & PDFs). |
| `npm run lint` | Run ESLint. |

### Environment Variables
Only variable names are listed here; never commit `.env` or secret values:
- `DATABASE_URL` — PostgreSQL connection string used by `/api/health` and legacy API routes (never reset/dropped by Orbitory Edition One).
- `APP_URL` — Public site origin (defaults to `http://localhost:3000`).
- `NODE_ENV` — `development` | `test` | `production`.
- `SESSION_TTL_DAYS` — Optional legacy session lifetime setting.

### Retired Routes
Previous SaaS/directory routes (`/explore`, `/metrics`, `/playbook`, `/compare`, `/saved`, `/reports`, `/admin`, `/login`, `/register`, `/companies/[slug]`) redirect cleanly to `/` or the corresponding `/books/[slug]` page so old bookmarks never 404.

---

## Deploying to Vercel

Configured via [vercel.json](vercel.json). Pushing to `master` automatically triggers a Vercel production build and deployment at **https://orbitory-omega.vercel.app**.

Verify after deploy:
- `GET /api/health` returns `{"status":"ok","database":"ok",...}`
- All 10 books (`/books/{zomato,swiggy,doordash,uber-eats,deliveroo,uber,lyft,grab,didi,bolt}`) return HTTP `200`
- All 10 PDFs (`/api/books/<slug>/pdf`) return HTTP `200` with `Content-Type: application/pdf`

---

## FAQ

**Why only five companies in Edition One?**
Depth beats breadth. Five richly researched, source-linked biographies teach far more about marketplace economics, product craft, and regulation than fifty thin blurbs.

**Is Uber Eats a separate company?**
No. Uber Eats is a product and operating segment (`Delivery`) inside **Uber Technologies, Inc.** (`NYSE: UBER`). Its book clearly distinguishes Delivery segment numbers from Uber's consolidated results.

**Who owns Deliveroo now?**
**DoorDash, Inc.** completed its acquisition of Deliveroo on **October 2, 2025** (~£2.9 billion equity value, 180 pence/share cash offer; SEC Form 8-K). Book V preserves Deliveroo's full twelve-year independent history while clearly labeling DoorDash's current ownership.

**Are the planet graphics or diagrams copied from third-party sites?**
No. Every 3D sphere, nebula, marketplace diagram, money flow chart, and growth bar chart is an original Orbitory-created procedural or vector graphic.

**Can I compare INR, USD, and GBP charts directly?**
No. Every company's growth chart stays in its own disclosed reporting currency and fiscal calendar (Indian FY ends March 31; U.S./UK calendar years end December 31).

---

## License

UNLICENSED — original Orbitory editorial build and portfolio project. Check domain and trademark availability before commercial use.
