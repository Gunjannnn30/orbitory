# Orbitory — A Universe of Company Stories

[![Next.js 15](https://img.shields.io/badge/Next.js-15.5%20App%20Router-000000.svg?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.1-61DAFB.svg?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9%20strict-3178C6.svg?style=flat&logo=typescript&logoColor=white)](tsconfig.json)
[![Three.js](https://img.shields.io/badge/Three.js-0.180%203D%20Orbits-000000.svg?style=flat&logo=threedotjs&logoColor=white)](src/components/encyclopedia)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4.svg?style=flat&logo=tailwindcss&logoColor=white)](tailwind.config.ts)
[![PDFKit](https://img.shields.io/badge/PDFKit-0.15%20Deck%20PDFs-1e293b.svg?style=flat)](src/lib/book-pdf.ts)
[![Prisma](https://img.shields.io/badge/Prisma-6.19%20%2B%20PostgreSQL-2D3748.svg?style=flat&logo=prisma&logoColor=white)](prisma/schema.prisma)
[![Tests](https://img.shields.io/badge/Vitest-4%20suites%20%7C%2027%20tests-6E9F18.svg?style=flat&logo=vitest&logoColor=white)](tests)
[![Live](https://img.shields.io/badge/Live-orbitory--omega.vercel.app-f59e0b.svg?style=flat)](https://orbitory-omega.vercel.app)

> **Orbitory** is an interactive, deeply sourced **company story atlas**. Industries are solar systems, companies are orbiting planets, and every planet opens a **12-chapter biographical monograph** complete with verified photography, inline source citations, custom diagrams, zero-based growth charts, plain-language business metrics, and a downloadable **colorful presentation-deck PDF dossier**.

**Live Site:** [https://orbitory-omega.vercel.app](https://orbitory-omega.vercel.app)  
**Repository:** [https://github.com/Gunjannnn30/orbitory](https://github.com/Gunjannnn30/orbitory)

---

## Live Screenshots

Every image below is captured directly from the live production deployment at [orbitory-omega.vercel.app](https://orbitory-omega.vercel.app) and the generated PDF dossiers.

### 1. Opening Universe (`01 / 03`) & Four Solar Systems (`02 / 03`)
| Universe Opening (`1440×900`) | Four Solar Systems Chooser (`2×2`) |
| :---: | :---: |
| ![Orbitory universe opening screen over NASA SVS 14950](docs/screenshots/01-universe-home.png) | ![Orbitory four solar systems 2x2 chooser](docs/screenshots/02-four-systems.png) |

### 2. Interactive 10-Planet Solar System & Planet Focus (`03 / 03`)
| Big Tech Solar System (10 3D Planets · `5×2` Dock) | Focused Planet Preview Dialog (`NVIDIA`) |
| :---: | :---: |
| ![Big Tech 10-planet 3D solar system over NASA SVS 4851 star map](docs/screenshots/03-solar-system-big-tech.png) | ![Focused translucent NVIDIA preview panel](docs/screenshots/04-planet-preview-nvidia.png) |

### 3. Long-Form Monograph Reader & Verified Data
| Story Cover Hero (`NVIDIA`) | 5-Year SEC Form 10-K Growth Chart (`Microsoft`) |
| :---: | :---: |
| ![NVIDIA monograph cover hero and metadata sidebar](docs/screenshots/05-story-reader-nvidia.png) | ![Microsoft FY22-FY26 zero-based revenue and net income chart](docs/screenshots/06-story-growth-chart.png) |

### 4. Verified Photography, Mobile Layout & Colorful Deck PDFs
| Verified Archive Photo (`Waymo` — Wikimedia Commons) | Mobile View (`390×844` Responsive Chooser) |
| :---: | :---: |
| ![Waymo autonomous Jaguar I-PACE with Commons attribution](docs/screenshots/07-story-waymo-photo.png) | <img src="docs/screenshots/08-mobile-four-systems.png" alt="Orbitory mobile responsive four-system chooser" width="270" /> |

#### Colorful Presentation-Deck PDF Dossiers (4-System Sample)
*Actual rendered slides from **Zomato** (cover), **Google** (contents grid), **NVIDIA** (executive snapshot & KPI delta), and **OpenAI** (dark keynote growth chart):*

![Colorful PPT/Keynote-style PDF deck showcase across four Orbitory solar systems](docs/screenshots/09-pdf-deck-showcase.png)

---

## Table of Contents

1. [What Is Orbitory? (Plain-Language Overview)](#what-is-orbitory-plain-language-overview)
2. [Why I Made This Project](#why-i-made-this-project)
3. [About This Project & Skills Demonstrated](#about-this-project--skills-demonstrated)
4. [Complete Catalog: Four Solar Systems · Forty Stories](#complete-catalog-four-solar-systems--forty-stories)
5. [Interactive Experience & Official NASA Media](#interactive-experience--official-nasa-media)
6. [Verified Company Photography & Asset Rights](#verified-company-photography--asset-rights)
7. [Inside Every 12-Chapter Monograph & Deck PDF](#inside-every-12-chapter-monograph--deck-pdf)
8. [Technology Stack — Explained in Detail](#technology-stack--explained-in-detail)
9. [Technical & Engineering Terms Glossary](#technical--engineering-terms-glossary)
10. [Business, Finance & Product Management Glossary](#business-finance--product-management-glossary)
11. [Architecture, Data Flow & Folder Structure](#architecture-data-flow--folder-structure)
12. [Prerequisites, Local Setup & Commands](#prerequisites-local-setup--commands)
13. [Environment Variables & Database Setup](#environment-variables--database-setup)
14. [How to Add a 41st Company (or a 5th Solar System)](#how-to-add-a-41st-company-or-a-5th-solar-system)
15. [Deployment & Legacy Route Redirects](#deployment--legacy-route-redirects)
16. [Troubleshooting](#troubleshooting)
17. [Frequently Asked Questions (FAQ)](#frequently-asked-questions-faq)
18. [Known Limitations & Licensing](#known-limitations--licensing)

---

## What Is Orbitory? (Plain-Language Overview)

If you have never used Orbitory before, here is the entire idea in one sentence:

> **Instead of reading dry spreadsheets or scattered blog posts to understand famous companies, you fly through a universe where each industry is a solar system and each company is a planet whose story you can read online or download as a colorful PDF deck.**

Every part of the space metaphor has a simple meaning:

| Space Term in Orbitory | Plain-Language Meaning |
| :--- | :--- |
| **Universe** (`01 / 03`) | The full Orbitory atlas opening screen. |
| **Four Solar Systems** (`02 / 03`) | Four industries: **Food Delivery**, **Ride-Hailing**, **Frontier AI**, and **Big Tech**. |
| **Planet / World** (`03 / 03`) | One specific company (for example, *DoorDash*, *Uber*, *OpenAI*, or *NVIDIA*). Each solar system holds **10 orbiting worlds**. |
| **Company Story / Monograph** (`/stories/<slug>`) | A full 12-chapter biography covering founders, origin pains, timeline, product flows, money flows, strategic bets, growth charts, PM lessons, criticism, metrics, and bibliography. |
| **Deck PDF Dossier** (`/api/stories/<slug>/pdf`) | A downloadable, brand-colored, presentation-style PDF (**20–29 slides each**, **1,003 slides total** across all 40 companies) generated dynamically on the server from the exact same data as the web page. |

### Who Is Orbitory For?
- **Curious beginners** who want to understand how everyday apps like Zomato, Uber, ChatGPT, Google, and Netflix *actually* make money — with every jargon term explained on first use.
- **Aspiring & practicing Product Managers (PMs)** studying marketplace flywheels, cold-start launches, pricing trade-offs, retention loops, and real-world metric formulas.
- **Students, analysts & interview candidates** preparing for case studies, consulting interviews, or business-strategy discussions using cited primary filings instead of guesswork.
- **Engineers & designers** exploring how TypeScript typed content, React Three Fiber 3D scenes, Next.js static generation, and server-side PDFKit rendering fit together inside one maintainable repository.

---

## Why I Made This Project

Learning how real companies actually work is surprisingly frustrating online:

1. **Shallow summaries everywhere.** Most articles repeat the same five bullet points — founding year, founder names, and a headline valuation — without explaining *why* an early product worked, *what* almost killed the company, or *how* money actually moves between customers, merchants, workers, and shareholders.
2. **Paywalls and scattered sources.** Deep business cases are often locked behind expensive journal paywalls or scattered across hundreds of pages of SEC Form 10-K filings, Indian NSE/BSE annual reports, European merger notices, and court rulings.
3. **Unlabeled opinions and invented metrics.** Many blogs casually mix estimated press rumors, management-adjusted EBITDA, GAAP net income, and different fiscal calendars without telling beginners what is real, what is calculated, and what is simply *not publicly disclosed*.
4. **Forgettable dashboard UIs.** Research tools almost always look like identical gray SaaS spreadsheets. I wanted studying business history to feel calm, tactile, memorable, and cinematic — like visiting a museum of modern companies where every exhibit ends with a beautifully designed takeaway deck.

Orbitory was built to solve all four problems in one place: **one single source of truth** where deeply researched, transparently cited business biographies power an interactive 3D atlas, a distraction-free long-form reader, and **40 colorful, offline-ready PDF dossiers**.

---

## About This Project & Skills Demonstrated

### Project Snapshot (Verified Metrics)
- **4 Solar Systems** (industries) · **40 Complete Company Monographs** (10 per system)
- **2.22 MB** of structured, strictly typed TypeScript content (`src/content/books/*.ts`)
- **65 pre-rendered/static Next.js routes** (including all 40 `/stories/[slug]` pages built at compile time)
- **40 colorful presentation-deck PDFs** totaling **1,003 slides (16.50 MB)**
- **66 locally bundled, rights-cleared Wikimedia Commons photographs** across all 40 companies (plus **2 public-domain NASA SVS backdrops**)
- **28 Prisma/PostgreSQL models** preserving the project's research database schema and `/api/health` endpoint
- **4 Vitest test suites · 27 automated checks** verifying ownership notes, citation integrity, local asset existence, forbidden-phrase consistency, chart sanity, and real PDF generation for all 40 companies

### Skills Demonstrated

| Domain | Concrete Skills Used in Orbitory |
| :--- | :--- |
| **Full-Stack Web Engineering** | Next.js 15 App Router, React 19, TypeScript (`strict` + `noUncheckedIndexedAccess`), Server & Client Components, Static Site Generation (`generateStaticParams`), Dynamic API Route Handlers, HTTP `307` redirect routing, custom HTTP security headers. |
| **3D Graphics & Interactive UX** | Three.js (`0.180`), React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), WebGL feature detection, procedural radial glow textures, dynamic orbital framing for 10-planet systems, `2D`/`3D` fallback toggle, keyboard & touch-swipe navigation, focus restoration. |
| **Visual & Editorial Design** | Tailwind CSS, responsive mobile-first layouts, adaptive dark readability scrims over motion video, serif/sans editorial typography hierarchy, long-form reading progress indicator, accessible sticky Table of Contents, consistent vocabulary design. |
| **Document Engineering (PDF)** | Server-side PDFKit (`0.15`) rendering engine, dynamic brand-color palette generator (RGB mixing, relative luminance contrast protection), alternating dark/pastel/rose slide layouts, vector bar charts, vector marketplace-flow cards, embedded aspect-ratio-safe images, clickable PDF links, adaptive running headers & `Slide X of Y` footers, serverless file tracing (`outputFileTracingIncludes`). |
| **Data Modeling & Validation** | Typed content schemas (`src/content/types.ts`), Zod runtime schemas (`src/lib/schemas.ts`), Prisma ORM (`6.19`), PostgreSQL (`pg`), embedded PostgreSQL local dev scripting, non-destructive migrations, idempotent seeding. |
| **Research & Source Verification** | Reading SEC Form 10-K filings, NSE/BSE & HKEX annual reports, LSE disclosures, antitrust court records, corporate M&A releases; distinguishing fiscal vs. calendar years; separating GAAP vs. non-GAAP metrics; flagging undisclosed internal metrics honestly. |
| **Asset Rights & Media Compliance** | Sourcing public-domain NASA SVS scientific visualizations (`#14950`, `#4851`), downloading Wikimedia Commons photos under verified `CC0` / `CC BY` / `CC BY-SA` / `OGL 3` licenses, verifying JPEG magic bytes (`ffd8ff*`), recording full creator/date/license/URL attribution. |
| **Testing, QA & DevOps** | Vitest unit & PDF-generation integration tests, ESLint (`eslint-config-next`), TypeScript CI checks, automated live HTTP byte-for-byte PDF verification, desktop/mobile visual browser QA, Git workflows, Vercel serverless deployment. |

---

## Complete Catalog: Four Solar Systems · Forty Stories

Every story below is live on Vercel, cross-linked where companies share a parent or acquisition (such as **Uber ↔ Uber Eats**, **Google ↔ Google DeepMind**, **Waymo → Google**, and **Careem → Uber**), and exports its own colorful PDF deck.

### System I — Food Delivery & Local Commerce (10 Stories)

| Story | Company | Ownership & Key Verified Snapshot | Live Story | PDF Endpoint |
| :--- | :--- | :--- | :--- | :--- |
| **Story 01** | **Zomato** | Brand inside **Eternal Limited** (renamed Mar 20, 2025; NSE/BSE: `ETERNAL`); FY25 `₹20,243 Cr` rev | [`/stories/zomato`](https://orbitory-omega.vercel.app/stories/zomato) | `/api/stories/zomato/pdf` |
| **Story 02** | **Swiggy** | Public (**Swiggy Limited**, NSE/BSE; listed Nov 2024); Food Delivery + Instamart quick commerce | [`/stories/swiggy`](https://orbitory-omega.vercel.app/stories/swiggy) | `/api/stories/swiggy/pdf` |
| **Story 03** | **DoorDash** | Public parent (**DoorDash, Inc.**, `NASDAQ: DASH`); owns **Wolt** & **Deliveroo** (Oct 2, 2025) | [`/stories/doordash`](https://orbitory-omega.vercel.app/stories/doordash) | `/api/stories/doordash/pdf` |
| **Story 04** | **Uber Eats** | **Delivery segment** inside **Uber Technologies, Inc.** (`NYSE: UBER`); cross-linked to Uber | [`/stories/uber-eats`](https://orbitory-omega.vercel.app/stories/uber-eats) | `/api/stories/uber-eats/pdf` |
| **Story 05** | **Deliveroo** | Independent history preserved; **acquired by DoorDash Oct 2, 2025** (~£2.9B; LSE delisted) | [`/stories/deliveroo`](https://orbitory-omega.vercel.app/stories/deliveroo) | `/api/stories/deliveroo/pdf` |
| **Story 06** | **Instacart** | Public (**Maplebear Inc.**, `NASDAQ: CART`); FY25 `$37.2B` GTV, `$3.74B` rev, `$1.07B` Ads & Other | [`/stories/instacart`](https://orbitory-omega.vercel.app/stories/instacart) | `/api/stories/instacart/pdf` |
| **Story 07** | **Meituan** | Public (**Meituan**, `HKEX: 3690`); FY25 `RMB 364.9B` rev, China super-app + **Keeta** expansion | [`/stories/meituan`](https://orbitory-omega.vercel.app/stories/meituan) | `/api/stories/meituan/pdf` |
| **Story 08** | **Delivery Hero** | Public (**Delivery Hero SE**, `FWB: DHER`); Baemin, foodpanda, Glovo, PedidosYa, **Talabat** IPO | [`/stories/delivery-hero`](https://orbitory-omega.vercel.app/stories/delivery-hero) | `/api/stories/delivery-hero/pdf` |
| **Story 09** | **Just Eat Takeaway.com** | Independent history preserved; **acquired by Prosus** (`~€4.1B`; delisted Nov 17, 2025) | [`/stories/just-eat-takeaway`](https://orbitory-omega.vercel.app/stories/just-eat-takeaway) | `/api/stories/just-eat-takeaway/pdf` |
| **Story 10** | **Zepto** | Private pre-IPO (**Zepto Limited**, India); FY25 `₹11,109.9 Cr` rev, `1,000+` dark stores | [`/stories/zepto`](https://orbitory-omega.vercel.app/stories/zepto) | `/api/stories/zepto/pdf` |

### System II — Ride-Hailing & Urban Mobility (10 Stories)

| Story | Company | Ownership & Key Verified Snapshot | Live Story | PDF Endpoint |
| :--- | :--- | :--- | :--- | :--- |
| **Story 01** | **Uber** | Public parent (**Uber Technologies, Inc.**, `NYSE: UBER`); Mobility core (`$97.5B` FY25 GB) | [`/stories/uber`](https://orbitory-omega.vercel.app/stories/uber) | `/api/stories/uber/pdf` |
| **Story 02** | **Lyft** | Public (**Lyft, Inc.**, `NASDAQ: LYFT`); North America #2 + **FreeNow** (July 2025) | [`/stories/lyft`](https://orbitory-omega.vercel.app/stories/lyft) | `/api/stories/lyft/pdf` |
| **Story 03** | **Grab** | Public (**Grab Holdings Limited**, `NASDAQ: GRAB`); Southeast Asia mobility/delivery/fintech | [`/stories/grab`](https://orbitory-omega.vercel.app/stories/grab) | `/api/stories/grab/pdf` |
| **Story 04** | **DiDi** | Trading OTC (**DiDi Global Inc.**, `OTC: DIDIY`); VIE structure, delisted NYSE June 2022 | [`/stories/didi`](https://orbitory-omega.vercel.app/stories/didi) | `/api/stories/didi/pdf` |
| **Story 05** | **Bolt** | Private (**Bolt Technology OÜ**, Tallinn, Estonia); frugal European & African challenger | [`/stories/bolt`](https://orbitory-omega.vercel.app/stories/bolt) | `/api/stories/bolt/pdf` |
| **Story 06** | **Ola** | Private (**ANI Technologies Pvt. Ltd.**); distinct from listed **Ola Electric** (`NSE: OLAELEC`) | [`/stories/ola`](https://orbitory-omega.vercel.app/stories/ola) | `/api/stories/ola/pdf` |
| **Story 07** | **Waymo** | Autonomous subsidiary inside **Alphabet Other Bets** (`NASDAQ: GOOGL`); cross-linked to Google | [`/stories/waymo`](https://orbitory-omega.vercel.app/stories/waymo) | `/api/stories/waymo/pdf` |
| **Story 08** | **Gojek** | On-Demand pillar inside **GoTo Group** (`IDX: GOTO`); TikTok owns 75.01% of Tokopedia | [`/stories/gojek`](https://orbitory-omega.vercel.app/stories/gojek) | `/api/stories/gojek/pdf` |
| **Story 09** | **inDrive** | Private (Mountain View HQ); peer-to-peer fare-negotiation model across `47+` countries | [`/stories/indrive`](https://orbitory-omega.vercel.app/stories/indrive) | `/api/stories/indrive/pdf` |
| **Story 10** | **Careem** | Dual structure: **Careem Rides** (100% Uber) & **Super App** (Uber majority + e& 37.53%) | [`/stories/careem`](https://orbitory-omega.vercel.app/stories/careem) | `/api/stories/careem/pdf` |

### System III — Frontier AI & Foundation Models (10 Stories)

| Story | Company | Ownership & Key Verified Snapshot | Live Story | PDF Endpoint |
| :--- | :--- | :--- | :--- | :--- |
| **Story 01** | **OpenAI** | **OpenAI Foundation** → **OpenAI Group PBC** (Oct 28, 2025; Microsoft ~24–27% stake) | [`/stories/openai`](https://orbitory-omega.vercel.app/stories/openai) | `/api/stories/openai/pdf` |
| **Story 02** | **Anthropic** | Public PBC (**Anthropic, PBC**, `NASDAQ: ANT`; listed Nov 19, 2026) | [`/stories/anthropic`](https://orbitory-omega.vercel.app/stories/anthropic) | `/api/stories/anthropic/pdf` |
| **Story 03** | **Google DeepMind** | Core AI unit inside **Alphabet Inc.** (`NASDAQ: GOOGL`); 2024 Chemistry Nobel (AlphaFold) | [`/stories/google-deepmind`](https://orbitory-omega.vercel.app/stories/google-deepmind) | `/api/stories/google-deepmind/pdf` |
| **Story 04** | **xAI** | Independent origin history preserved; **acquired by SpaceX Feb 2, 2026** (`$250B` all-stock) | [`/stories/xai`](https://orbitory-omega.vercel.app/stories/xai) | `/api/stories/xai/pdf` |
| **Story 05** | **Mistral AI** | Private (**Mistral AI SAS**, Paris); open-weight European champion | [`/stories/mistral-ai`](https://orbitory-omega.vercel.app/stories/mistral-ai) | `/api/stories/mistral-ai/pdf` |
| **Story 06** | **DeepSeek** | Hangzhou open-weight lab (High-Flyer Quant origins); V2, V3, R1, V4-Pro | [`/stories/deepseek`](https://orbitory-omega.vercel.app/stories/deepseek) | `/api/stories/deepseek/pdf` |
| **Story 07** | **Cohere** | Private enterprise AI lab (Toronto/Berlin); **Aleph Alpha merger** closed Dec 23, 2026 | [`/stories/cohere`](https://orbitory-omega.vercel.app/stories/cohere) | `/api/stories/cohere/pdf` |
| **Story 08** | **Perplexity** | Private AI answer engine (SF); Comet browser, `$35B` val & `$1B` ARR milestone | [`/stories/perplexity`](https://orbitory-omega.vercel.app/stories/perplexity) | `/api/stories/perplexity/pdf` |
| **Story 09** | **Hugging Face** | Open-source AI Hub (NYC/Paris); `3M+` models; pending **Nvidia `$11.9B` deal** | [`/stories/hugging-face`](https://orbitory-omega.vercel.app/stories/hugging-face) | `/api/stories/hugging-face/pdf` |
| **Story 10** | **Midjourney** | Private, **100% bootstrapped** visual AI studio (SF; zero external VC) | [`/stories/midjourney`](https://orbitory-omega.vercel.app/stories/midjourney) | `/api/stories/midjourney/pdf` |

### System IV — Big Tech & Cloud Ecosystems (10 Stories)

| Story | Company | Ownership & Key Verified Snapshot | Live Story | PDF Endpoint |
| :--- | :--- | :--- | :--- | :--- |
| **Story 01** | **Google** | Flagship unit inside **Alphabet Inc.** (`NASDAQ: GOOGL`); FY25 `$402.8B` rev, `$132.2B` net inc | [`/stories/google`](https://orbitory-omega.vercel.app/stories/google) | `/api/stories/google/pdf` |
| **Story 02** | **Apple** | Public (**Apple Inc.**, `NASDAQ: AAPL`, late-Sept FY); FY25 `$416.2B` rev (`$109.2B` Services) | [`/stories/apple`](https://orbitory-omega.vercel.app/stories/apple) | `/api/stories/apple/pdf` |
| **Story 03** | **Microsoft** | Public (**Microsoft Corp.**, `NASDAQ: MSFT`, June 30 FY); FY26 `$331.8B` rev, `$133.7B` net inc | [`/stories/microsoft`](https://orbitory-omega.vercel.app/stories/microsoft) | `/api/stories/microsoft/pdf` |
| **Story 04** | **Amazon** | Public (**Amazon.com, Inc.**, `NASDAQ: AMZN`); FY25 `$716.9B` sales (`$128.7B` AWS, `$68.6B` Ads) | [`/stories/amazon`](https://orbitory-omega.vercel.app/stories/amazon) | `/api/stories/amazon/pdf` |
| **Story 05** | **Meta** | Public (**Meta Platforms, Inc.**, `NASDAQ: META`); FY25 `$201.0B` rev, `3.58B` Dec DAP | [`/stories/meta`](https://orbitory-omega.vercel.app/stories/meta) | `/api/stories/meta/pdf` |
| **Story 06** | **NVIDIA** | Public (**NVIDIA Corp.**, `NASDAQ: NVDA`, late-Jan FY); FY26 `$215.9B` rev, `$120.1B` net inc | [`/stories/nvidia`](https://orbitory-omega.vercel.app/stories/nvidia) | `/api/stories/nvidia/pdf` |
| **Story 07** | **Tesla** | Public (**Tesla, Inc.**, `NASDAQ: TSLA`); FY25 `$94.8B` rev, EVs + Megapack Energy + FSD | [`/stories/tesla`](https://orbitory-omega.vercel.app/stories/tesla) | `/api/stories/tesla/pdf` |
| **Story 08** | **Oracle** | Public (**Oracle Corp.**, `NYSE: ORCL`, May 31 FY); FY26 `$67.4B` rev, `$638B` RPO backlog | [`/stories/oracle`](https://orbitory-omega.vercel.app/stories/oracle) | `/api/stories/oracle/pdf` |
| **Story 09** | **Salesforce** | Public (**Salesforce, Inc.**, `NYSE: CRM`, Jan 31 FY); FY26 `$41.5B` rev, Data Cloud & Agentforce | [`/stories/salesforce`](https://orbitory-omega.vercel.app/stories/salesforce) | `/api/stories/salesforce/pdf` |
| **Story 10** | **Netflix** | Public (**Netflix, Inc.**, `NASDAQ: NFLX`); FY25 `$45.2B` rev, `>325M` global members | [`/stories/netflix`](https://orbitory-omega.vercel.app/stories/netflix) | `/api/stories/netflix/pdf` |

---

## Interactive Experience & Official NASA Media

Orbitory guides users through three calm, reversible stages (`01 / 03` → `02 / 03` → `03 / 03`):

1. **01 / 03 · Universe (`/`)** — Minimal cinematic opening over **NASA SVS #14950** (*Flying Through Galaxies*) with one primary **Enter Orbit** button and a quiet **Skip to overview** link.
2. **02 / 03 · Four Systems (`/?stage=galaxy`)** — Balanced `2×2` system chooser: **Food Delivery & Local Commerce** (amber star), **Ride-Hailing & Urban Mobility** (sky-blue star), **Frontier AI & Foundation Models** (violet star), and **Big Tech & Cloud Ecosystems** (emerald star).
3. **03 / 03 · Solar System (`/?stage=solar&system=<id>`)** — **10 interactive 3D orbiting planets** layered transparently over **NASA SVS #4851** (*Deep Star Maps 2020*), plus a live system switcher, a **2D / 3D view** toggle, and a `2×5` accessible planet dock. Clicking any planet zooms the camera and opens a translucent preview panel with **`Explore this story`**.

### Accessibility & Motion Controls
- **Pause / Play** button in the bottom HUD lets users stop background space video at any time.
- **`prefers-reduced-motion`** automatically switches to static local JPEG posters and disables continuous orbital/video motion.
- **Mobile (`<768px`) & `saveData`** default to crisp static posters so mobile data plans are respected, with opt-in playback.
- **Keyboard & Focus:** `ArrowLeft`/`ArrowRight` (or `Up`/`Down`) step between stages; `Enter`/`Space` advance; `Escape` closes preview dialogs and **restores focus** to the exact planet card that opened it.
- **Deep Links:** URL query parameters (`?stage=solar&system=big-tech-cloud-ecosystems&planet=nvidia`) stay synced via `history.replaceState` so views are shareable without page reloads.

### Official NASA Backdrop Credits
- **Universe / Galaxy Stages:** *Flying Through Galaxies* — [NASA SVS #14950](https://svs.gsfc.nasa.gov/14950) (public-domain **artist's concept visualization** created for the Nancy Grace Roman Space Telescope, *not* raw telescope footage). Local fallback: `public/media/nasa-galaxies-poster.jpg`.
- **Solar System Stage:** *Deep Star Maps 2020* — [NASA SVS #4851](https://svs.gsfc.nasa.gov/4851) (public-domain **scientific visualization** by Ernie Wright using Hipparcos/Tycho-2 star-catalog data). Local fallback: `public/media/nasa-starmap-poster.jpg`.
- Both 1080p MP4 clips stream directly from NASA's official `assets.science.nasa.gov` CDN (with HTTP `206` byte-range streaming and CORS headers) rather than bloating the Git repository.

---

## Verified Company Photography & Asset Rights

Every company story page and generated PDF dossier includes **locally bundled, rights-cleared photographs** downloaded from **Wikimedia Commons** under verified open licenses (`CC0 1.0`, `CC BY 2.0 / 3.0 / 4.0`, `CC BY-SA 2.0 / 3.0 / 4.0`, or `OGL 3`). All metadata — exact creator, license link, date, role, caption, dimensions, and Wikimedia source URL — lives in [src/content/media.ts](src/content/media.ts).

- **Safety check:** Every downloaded file's raw header (**magic bytes**) is verified to start with `ffd8ff` (true JPEG), preventing mislabeled PNGs or HTML error pages from breaking PDFKit embedding.
- **Honest gaps:** Where no openly licensed founder portrait exists on Wikimedia Commons (for example, Deepinder Goyal, Pankaj Chaddah, Sriharsha Majety, Cheng Wei, Bhavish Aggarwal, Liang Wenfeng, David Holz, or Zepto's founders), Orbitory explicitly notes that limitation in the caption and uses verified headquarters, fleet, delivery, or launch-city context photography instead — **never hotlinking unclear-rights images**.

---

## Inside Every 12-Chapter Monograph & Deck PDF

Both the web reader ([book-reader.tsx](src/components/encyclopedia/book-reader.tsx)) and PDF deck generator ([book-pdf.ts](src/lib/book-pdf.ts)) consume the exact same typed `CompanyBook` object, so numbers, facts, and citations never drift between web and PDF.

| Chapter | Section | What You Get |
| :--- | :--- | :--- |
| **01** | **One-minute introduction** | Plain-language thesis, scale, parent/ownership relationship, and key callouts. |
| **02** | **Founders & origin story** | Human backstory, initial pain point, earliest prototype/city, and constraints. |
| **03** | **Dated biography & timeline** | Narrative arc + 10–15 categorized milestones (`Origin`, `Product`, `Market`, `Funding & Listing`, `Acquisition`, `Crisis & Exit`, `Regulation & Labor`). |
| **04** | **Product & flow diagram** | How the product works operationally + Orbitory-created 4-actor flow diagram. |
| **05** | **Money flow & unit economics** | Who pays whom, stepped revenue/cost diagram, and strict accounting definitions. |
| **06** | **Strategic bets & trade-offs** | 4–6 concrete bets detailing *the bet*, *why it made sense then*, *observed/mixed outcome*, and *trade-offs*. |
| **07** | **Public growth record** | Zero-based multi-year bar chart in the company's exact currency & fiscal calendar (never interpolated). |
| **08** | **Product management analysis** | Customer jobs, flywheel mechanics, retention loops, prioritization trade-offs, and PM takeaways. |
| **09** | **Criticism, regulation & perspectives** | Balanced historic & ongoing challenges with explicit **company stances** + **4 contextualized stakeholder voices**. |
| **10** | **Current position & unknowns** | Where the business stands today and which important questions remain publicly unanswered. |
| **11** | **Metrics chapter & glossary** | 6–8 metrics with plain definitions, formulas, illustrative worked examples, caveats, and disclosed vs. `Not disclosed` status + shared glossary. |
| **12** | **Source ledger & credits** | Numbered clickable citations (`[1]`, `[2]`, ...), source types, publish/access dates, plus full photo/NASA credits. |

### Evidence Labels (Shown on Every Paragraph & Callout)
- **`disclosed`** (Emerald) — Taken directly from an official SEC Form 10-K, NSE/BSE/HKEX/LSE filing, annual report, or company release.
- **`reporting`** (Sky Blue) — Credible independent journalism, court/regulatory record, or academic case study.
- **`analysis`** (Amber) — Orbitory's own synthesis, product interpretation, or strategic reasoning.
- **`unknown`** (Slate) — Explicitly flags facts, margins, or internal metrics that the company does **not** publicly disclose.

### Colorful PPT / Keynote-Style PDF Engine (`src/lib/book-pdf.ts`)
Unlike plain black-and-white text exports, every company's PDF is dynamically styled like a **presentation deck** derived from that planet's exact hex color:
- **Luminance-aware color generator:** Computes deep dark backgrounds, elevated dark cards, soft pastel interior tints, hairline borders, and high-contrast ink automatically (protecting pale planets like *Uber*, *OpenAI*, *Apple*, and *Midjourney*).
- **Alternating slide rhythm:** Luminous dark cover → 2-column Contents card grid → Dark Executive Snapshot with 2×2 Corporate Fact Sheet & KPI Delta banner → Dark museum-framed Field Photography gallery → Soft tinted editorial chapter spreads → Vertical spine Timeline → 4-column colored-header Actor Flow cards → Stepped Money Flow cards → 2-column Strategic Bet cards → **Dark keynote Growth Chart slide** → Rose-tinted Criticism cards & 2×2 Stakeholder Voices → Dark-formula Metrics cards & 2-column Glossary → Dark closing Bibliography slide.
- **Adaptive running headers & footers:** Automatically switch text colors between light and dark slides (`Slide X of Y`).

---

## Technology Stack — Explained in Detail

Every package below is verified directly against [package.json](package.json).

### Core Framework & Language
| Technology | Version | What It Does & Why Orbitory Uses It |
| :--- | :--- | :--- |
| **Next.js (App Router)** | `15.5.31` | React full-stack framework providing file-based routing, Server/Client Components, Static Site Generation (`generateStaticParams`), API Route Handlers, and security headers. Pre-renders all 40 stories as fast static HTML while generating PDFs dynamically on demand. |
| **React & React DOM** | `19.1.10` | Component UI library driving interactive orbit controls, preview dialogs, reading progress bars, sticky TOC drawers, and diagrams. |
| **TypeScript** | `5.9.3` | Adds strict static typing (`strict` + `noUncheckedIndexedAccess`) on top of JavaScript. Guarantees every single one of the 40 company files adheres to the exact `CompanyBook` contract with zero missing required fields. |
| **tsx** | `4.20.6` | Fast TypeScript runner used for local dev (`tsx server.ts`), database seeding, and standalone export/verification scripts without manual pre-compilation. |
| **cross-env** | `10.1.0` | Sets environment variables like `NODE_ENV=production` cleanly across both Windows PowerShell and macOS/Linux shells. |

### Styling, Icons & UI Primitives
| Technology | Version | What It Does & Why Orbitory Uses It |
| :--- | :--- | :--- |
| **Tailwind CSS** | `3.4.19` | Utility-first CSS framework enabling rapid, consistent spacing, responsive grids (`2×2`, `2×5`), translucent glass cards (`backdrop-blur`), and dark scrims with tiny production CSS bundles. |
| **PostCSS & Autoprefixer** | `8.5.6` / `10.4.21` | Processes Tailwind directives and adds vendor prefixes for reliable cross-browser rendering. |
| **Radix UI Primitives** | `1.x–2.x` | Unstyled, accessible headless UI components (`dialog`, `dropdown-menu`, `popover`, `select`, `tabs`, `tooltip`, `scroll-area`, `avatar`, `checkbox`, `label`, `separator`, `switch`, `slot`) supporting keyboard navigation and ARIA semantics. |
| **Lucide React** | `0.468.0` | Lightweight, crisp SVG icon set (orbits, compasses, arrows, pause/play, download, external links). |
| **clsx & tailwind-merge & CVA** | `2.1.1` / `3.3.1` / `0.7.1` | Cleanly compose conditional Tailwind class names and type-safe component variants without conflicting utility overrides. |
| **Sonner** | `2.0.7` | Toast notification library retained for interactive feedback states. |

### 3D Graphics & Data Visualization
| Technology | Version | What It Does & Why Orbitory Uses It |
| :--- | :--- | :--- |
| **Three.js** | `^0.180.0` | Industry-standard WebGL 3D rendering engine creating the central star, glowing radial sprites, orbital rings, 3D spheres, planetary rings, starfield, and galaxy spiral. |
| **React Three Fiber** | `^9.8.2` | Declarative React renderer for Three.js so planets, lighting, and camera focus respond naturally to React state (`stage`, `selectedSlug`, `reducedMotion`). |
| **@react-three/drei** | `^10.7.9` | Useful R3F helpers (`OrbitControls`, `Stars`) simplifying smooth drag/zoom exploration and background starfields. |
| **Recharts** | `2.15.0` | React charting library powering legacy analytics views; the monograph reader itself uses crisp custom zero-based SVG bar charts (`book-diagrams.tsx`) for exact source-note alignment. |

### Server-Side PDF Generation & Validation
| Technology | Version | What It Does & Why Orbitory Uses It |
| :--- | :--- | :--- |
| **PDFKit** | `0.15.0` | Low-level programmatic PDF engine running directly in Node.js (no fragile headless Chrome needed on Vercel!). Draws custom colored slide backgrounds, rounded cards, vector bar charts, clickable URLs, embedded JPEGs, running headers, and `Slide X of Y` footers at exact coordinates. |
| **Zod** | `3.25.76` | Runtime TypeScript schema validator securing API inputs, environment variables, and legacy research forms. |
| **date-fns** | `4.1.0` | Lightweight date formatting utilities. |

### Database, Auth & Security (Preserved Legacy Backend)
| Technology | Version | What It Does & Why Orbitory Uses It |
| :--- | :--- | :--- |
| **Prisma ORM** | `6.19.3` | Type-safe database client and migration toolkit managing the 28 PostgreSQL models in `prisma/schema.prisma`, powering `/api/health` and preserved legacy research endpoints without risking data loss. |
| **PostgreSQL (`pg`)** | `^8.16.3` | Relational SQL database driver connecting to production Postgres or local embedded dev Postgres. |
| **embedded-postgres** | `17.10.0-beta.17` | Zero-Docker local PostgreSQL binary managed via `scripts/db.mjs` so beginners can run a real Postgres instance locally if needed. |
| **bcryptjs** | `3.0.2` | Salted password hashing utility for legacy user accounts. |
| **dotenv** | `^16.6.1` | Loads environment variables from `.env` in scripts and standalone servers. |

### Testing, Linting & Code Quality
| Technology | Version | What It Does & Why Orbitory Uses It |
| :--- | :--- | :--- |
| **Vitest** | `3.2.4` | Ultra-fast TypeScript test runner running `4` test suites (`27` tests) — including validating every single citation across 40 stories, checking local image existence, enforcing zero `book`/`min read` phrasing leaks, and **actually generating all 40 colorful deck PDFs**. |
| **ESLint & eslint-config-next** | `8.57.1` / `15.5.31` | Catches React, accessibility, hook, and Next.js static issues before deployment. |

---

## Technical & Engineering Terms Glossary

Plain-English explanations for every minor and major technical word you might encounter in this repository:

| Term | Plain-Language Definition |
| :--- | :--- |
| **App Router** | Next.js's modern folder-based router inside `src/app/`, where each subfolder with a `page.tsx` becomes a URL route and `route.ts` becomes an API endpoint. |
| **SSR (Server-Side Rendering)** | Building a page's HTML on the server fresh for each visitor request. |
| **SSG (Static Site Generation)** | Building a page's HTML **once at build time** (used for all 40 `/stories/[slug]` pages) so pages load near-instantly from a CDN. |
| **`generateStaticParams`** | A Next.js function that tells the build step the exact list of 40 company slugs to pre-render statically. |
| **Dynamic Route (`[slug]`)** | A folder name in brackets that matches variable URLs — `/stories/nvidia` and `/stories/zomato` both run through `src/app/stories/[slug]/page.tsx`. |
| **API Route Handler (`route.ts`)** | A backend HTTP endpoint inside `src/app/api/` (for example `/api/stories/[slug]/pdf` returns a binary `application/pdf` file). |
| **Serverless Function** | Small on-demand cloud code that wakes up when someone hits an API route (like downloading a PDF) and sleeps when idle — hosted on Vercel. |
| **`outputFileTracingIncludes`** | A `next.config.mjs` setting that explicitly bundles extra files (like `public/media/companies/**/*` and PDFKit's font metrics) into serverless API functions so they don't go missing in production. |
| **`serverExternalPackages`** | Tells Next.js to keep a Node package (`pdfkit`) external instead of bundling it with Webpack, preserving its internal font data files. |
| **WebGL** | A browser graphics standard that lets JavaScript use your device's GPU to draw smooth 3D scenes right inside a `<canvas>`. |
| **`prefers-reduced-motion`** | An OS/browser accessibility setting signaling that a user gets dizzy or distracted by animations — Orbitory responds by pausing video/3D orbits and showing static posters. |
| **HTTP `206` Partial Content** | Byte-range streaming used by `<video>` tags to load NASA MP4 footage in small chunks as you watch, rather than waiting for the entire file to download. |
| **HTTP `307` Temporary Redirect** | Tells browsers to jump cleanly from an old URL (like `/companies/google`) to the new canonical URL (`/stories/google`) without showing a `404` error. |
| **Magic Bytes** | The very first few raw bytes inside a file identifying its true format — genuine JPEGs always start with hex `ffd8ff`, preventing broken PNGs disguised with `.jpg` extensions. |
| **ORM (Object-Relational Mapping)** | A tool (Prisma) that lets developers query SQL database tables using clean, type-safe TypeScript objects instead of hand-writing raw SQL strings. |
| **Migration** | A versioned SQL script (`prisma/migrations/`) that safely evolves database tables over time without deleting existing data. |
| **Seed Script** | Code (`prisma/seed.ts`) that inserts starter sample rows into a fresh local database. Never run against production data carelessly. |
| **Environment Variable (`.env`)** | Secret or machine-specific settings (like `DATABASE_URL`) stored outside Git so passwords and credentials are never leaked publicly. |
| **CDN (Content Delivery Network)** | A global network of edge servers that serve static files and cached pages from the location physically closest to each visitor. |
| **CORS** | Cross-Origin Resource Sharing — browser security headers allowing Orbitory to stream NASA's public video files cleanly from `assets.science.nasa.gov`. |
| **Creative Commons (`CC0`, `CC BY`, `CC BY-SA`)** | Standardized open copyright licenses explaining how photos can be reused: `CC0` = public domain dedication; `CC BY` = credit required; `CC BY-SA` = credit + share-alike under the same license. |
| **`OGL 3`** | UK Open Government Licence v3.0 — allows free reuse with attribution (used for UK Number 10 photographs like Arthur Mensch). |
| **Public Domain** | Works free of copyright restrictions (such as official NASA visualizations created by U.S. government staff). |
| **`noUncheckedIndexedAccess`** | A strict TypeScript rule reminding code that accessing `array[0]` might be `undefined`, catching runtime crashes at compile time. |
| **Security Headers** | HTTP rules in `next.config.mjs` (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) protecting visitors from clickjacking and MIME-sniffing attacks. |

---

## Business, Finance & Product Management Glossary

Key business terms explained in plain language inside Orbitory's stories and Chapter 11 PDF appendices:

| Term | Short Meaning | Plain-Language Explanation |
| :--- | :--- | :--- |
| **GOV / GMV / GTV** | Total order value | Gross Order / Merchandise / Transaction Value — total checkout dollars before deducting the platform's own share. Definitions vary across companies (tips, taxes, discounts). |
| **NOV** | Net Order Value | Eternal's (Zomato parent) FY25 metric adjusting GOV for restaurant- and platform-funded discounts. |
| **Revenue** | Money the company keeps | Official accounting top line — commissions, fees, ads, subscriptions, software, hardware, or principal inventory sales depending on the business model. |
| **Take Rate** | Revenue ÷ GOV | The percentage of total order value that becomes platform revenue (e.g., `$20` revenue on `$100` GOV = `20%` take rate). |
| **Contribution Margin** | Profit per order | Order revenue minus direct variable fulfillment costs (courier payout, payment fees, discounts, support) before fixed corporate overhead. |
| **GAAP vs. Non-GAAP** | Official vs. adjusted | **GAAP** (or Ind-AS / IFRS) follows strict legal accounting rules. **Non-GAAP** (like Adjusted EBITDA) strips out items like stock-based compensation — useful for trends, never identical across firms. |
| **Adjusted EBITDA** | Operating cash proxy | Management-defined operating profit before interest, taxes, depreciation, amortization, and selected non-cash charges. |
| **Operating Income vs. Net Income** | Core vs. bottom line | Operating income is profit from core business operations. Net income is final profit after interest, taxes, and one-time investment gains/losses. |
| **Free Cash Flow (FCF)** | Actual cash generated | Operating cash flow minus capital expenditures (CapEx) — shows real cash left for growth, buybacks, or debt payoff. |
| **CapEx** | Big long-term spending | Capital Expenditures — cash spent on physical assets like AI GPU clusters, data centers, fulfillment warehouses, and vehicles. |
| **ARR** | Annualized run-rate | Annual Recurring Revenue — monthly subscription/contract run-rate × 12. Commonly quoted by private AI labs (not identical to audited GAAP revenue!). |
| **RPO / cRPO** | Contracted backlog | Remaining Performance Obligations — signed future customer contract revenue not yet recognized (cRPO = due within 12 months). |
| **FY vs. CY** | Fiscal vs. calendar year | **Calendar Year (CY)** ends Dec 31. **Fiscal Year (FY)** varies: India ends Mar 31; Microsoft June 30; Apple late Sept; NVIDIA & Salesforce late Jan; Oracle May 31! Never compare mismatched windows blindly. |
| **Three-Sided Marketplace** | Buyers · Sellers · Couriers | Apps like DoorDash, Uber, and Grab must balance demand, supply, and fulfillment labor simultaneously — shortages on any one side break the whole experience. |
| **Marketplace Flywheel** | Self-reinforcing loop | More customers attract more merchants/drivers → better selection and faster pickups → even more customers and lower cost per drop. |
| **Cold-Start Problem** | Empty-room launch hurdle | New marketplaces fail without both buyers and sellers present at the exact same moment — usually solved neighborhood by neighborhood. |
| **Multi-Homing** | Using rival apps | When riders, diners, or drivers keep 2–3 competing apps installed simultaneously, switching costs are low and loyalty is fragile. |
| **Dark Store / Quick Commerce** | 10–30 min delivery | Closed neighborhood mini-warehouses stocked for rapid picking (Blinkit, Instamart, Zepto) rather than walk-in retail stores. |
| **AOV / CAC / LTV** | Unit-economics trio | **AOV**: average order basket size. **CAC**: cost to acquire one new customer. **LTV**: total contribution profit over a customer's lifetime. Private internals like exact CAC/LTV are marked **`Not disclosed`**. |
| **Cohort Retention** | Repeat usage over time | Share of users who joined in a specific month and still return months later. |
| **PBC (Public Benefit Corp.)** | Mission + profit structure | U.S. corporate form (used by OpenAI Group PBC and Anthropic, PBC) balancing shareholder returns with a stated public benefit mission. |
| **VIE Structure** | Cross-border equity wrapper | Variable Interest Entity — contractual arrangement commonly used by Chinese tech firms (like DiDi or Meituan) to list overseas. |
| **Dual-Class Shares** | Unequal voting rights | Allows founders (e.g., Alphabet, Meta, Snap) to retain majority voting control while owning a smaller economic stake. |
| **Behavioral vs. Structural Remedies** | Antitrust outcomes | **Behavioral** remedies restrict contracts/require interoperability (e.g., Search/Ad-tech rules); **structural** remedies force selling off entire divisions. |
| **Open-Weight vs. Closed Model** | AI distribution choices | **Open-weight** models (Llama, Mistral, DeepSeek) publish downloadable weights for local/sovereign hosting; **closed** models stay behind paid APIs. |
| **MoE (Mixture of Experts)** | Sparse AI architecture | Routes each token to only a subset of specialized sub-networks ("experts"), slashing inference compute while keeping huge total model capacity. |
| **Training vs. Inference Compute** | Building vs. running AI | **Training** is the one-time massive GPU/TPU run to teach a model; **inference** is the ongoing compute spent every time a user asks a question. |

---

## Architecture, Data Flow & Folder Structure

Orbitory uses a **Single Source of Truth** design: one typed TypeScript file per company powers all three user-facing outputs so facts, numbers, and citations can never disagree.

```mermaid
flowchart LR
    A["Typed Company Monographs\nsrc/content/books/*.ts (40 files)"] --> B["Registry & Helpers\nsrc/content/books/index.ts"]
    M["Verified Commons Media\nsrc/content/media.ts + public/media/"] --> R["Web Story Reader\nsrc/app/stories/[slug]/page.tsx"]
    M --> P["Serverless Deck PDF Engine\nsrc/lib/book-pdf.ts (PDFKit)"]
    G["Shared Glossary\nsrc/content/glossary.ts"] --> R
    G --> P
    B --> U["3D Solar System Explorer\nsrc/components/encyclopedia/universe-journey.tsx"]
    B --> R
    B --> P
    B --> T["Automated Integrity Tests\ntests/books.test.ts (Vitest)"]
    DB["PostgreSQL + Prisma\n(28 models)"] --> H["/api/health & Legacy Backend"]
```

```text
orbitory/
├── public/
│   └── media/
│       ├── nasa-galaxies-poster.jpg      # Static fallback for NASA SVS #14950
│       ├── nasa-starmap-poster.jpg       # Static fallback for NASA SVS #4851
│       └── companies/<slug>/*.jpg        # Verified local Wikimedia Commons JPEGs (40 dirs)
├── docs/
│   └── screenshots/                      # Live production UI & PDF deck screenshots for README
├── prisma/
│   ├── schema.prisma                     # 28 PostgreSQL models (preserved backend)
│   ├── migrations/                       # Versioned SQL migrations
│   └── seed.ts                           # Local dev seed script
├── scripts/
│   ├── db.mjs                            # Local embedded PostgreSQL start/stop/status
│   └── deploy-report-snapshots.mjs       # Vercel build helper
├── src/
│   ├── app/
│   │   ├── layout.tsx                    # Root layout, SEO metadata, shell wrapper
│   │   ├── page.tsx                      # Interactive 3-stage Universe → Systems → Solar System
│   │   ├── stories/[slug]/page.tsx       # 40 statically pre-rendered monograph reader pages
│   │   └── api/
│   │       ├── health/route.ts           # Live DB + service health check
│   │       └── stories/[slug]/pdf/       # Dynamic colorful deck PDF generator endpoint
│   ├── components/
│   │   └── encyclopedia/
│   │       ├── encyclopedia-shell.tsx    # Top bar & 40-story grouped dropdown menu
│   │       ├── universe-journey.tsx      # 3-stage walkthrough, NASA video, HUD, 2x5 dock
│   │       ├── planet-system-scene.tsx   # React Three Fiber 3D star, orbits & 10 planets
│   │       ├── book-reader.tsx           # 12-chapter reader, photos, callouts, citations
│   │       └── book-diagrams.tsx         # Flow, money-flow & zero-based SVG growth charts
│   ├── content/
│   │   ├── types.ts                      # Strict CompanyBook & SolarSystemEdition schema
│   │   ├── glossary.ts                   # Shared plain-language business/PM glossary
│   │   ├── media.ts                      # NASA backdrops & 40-company Wikimedia photo ledger
│   │   └── books/
│   │       ├── index.ts                  # Registers all 4 solar systems & 40 monographs
│   │       └── <slug>.ts                 # One deep biographical monograph per company
│   └── lib/
│       └── book-pdf.ts                   # Dynamic brand-themed PPT/Keynote PDFKit engine
├── tests/
│   ├── books.test.ts                     # Validates all 4 systems, 40 stories, media & 40 PDFs
│   ├── benchmarks.test.ts                # Benchmark helpers
│   ├── metrics.test.ts                   # Metric math tests
│   └── universe-layout.test.ts           # Deterministic layout unit tests
├── next.config.mjs                       # Security headers & serverless PDF asset tracing
├── vercel.json                           # Vercel production build configuration
└── package.json                          # Dependencies & scripts
```

---

## Prerequisites, Local Setup & Commands

### Prerequisites
- **Node.js** `20+` (LTS recommended) and **npm** `10+`
- **Git**
- Optional: **PostgreSQL** (or simply use the built-in `npm run db:start` powered by `embedded-postgres` — no Docker required!)

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/Gunjannnn30/orbitory.git
cd orbitory

# 2. Install dependencies
npm install

# 3. Copy environment variable template
cp .env.example .env          # macOS / Linux
# Windows PowerShell:
# Copy-Item .env.example .env

# 4. Start the development server
npm run dev
```

Open **`http://localhost:3000`** in your browser. All **4 solar systems, 40 stories, verified photos, and colorful deck PDFs** work immediately **without needing any API keys**!

### Complete Command Reference

| Command | What It Does |
| :--- | :--- |
| `npm run dev` | Starts the local development server (`tsx server.ts`). |
| `npm run build` | Generates the Prisma client and builds the production Next.js bundle (`65` static pages). |
| `npm start` | Runs the compiled production server locally (`NODE_ENV=production`). |
| `npm run typecheck` | Runs strict TypeScript validation (`tsc --noEmit`). |
| `npm test` | Runs all 4 Vitest suites (`27` tests, including building all 40 colorful deck PDFs!). |
| `npm run test:watch` | Runs Vitest in interactive watch mode. |
| `npm run lint` | Runs ESLint (`next lint`). |
| `npm run db:start` | Starts the local embedded PostgreSQL server (`scripts/db.mjs`). |
| `npm run db:stop` | Stops the local embedded PostgreSQL server. |
| `npm run db:status` | Checks whether local embedded PostgreSQL is running. |
| `npm run db:setup` | Starts local DB, deploys Prisma migrations, and runs `prisma/seed.ts`. |
| `npm run db:migrate` | Applies pending Prisma migrations safely (`prisma migrate deploy`). |
| `npm run db:seed` | Populates local sample data (`prisma/seed.ts`). |
| `npm run db:studio` | Opens Prisma Studio visual database browser in your browser. |
| `npm run pdf:test` | Runs the standalone PDF test harness (`scripts/pdf-test.ts`). |

---

## Environment Variables & Database Setup

Only variable **names** and purposes are listed here — **never commit `.env` or secret values to Git.**

| Variable Name | Required? | Purpose |
| :--- | :--- | :--- |
| `APP_URL` | Optional | Public origin URL of the site (defaults to `http://localhost:3000`). |
| `NODE_ENV` | Automatic | Runtime mode: `development`, `test`, or `production`. |
| `DATABASE_URL` | For DB/health | PostgreSQL connection string used by `/api/health` and preserved legacy backend routes. |
| `TEST_DATABASE_URL` | Optional | Separate PostgreSQL database used only by optional DB integration tests. |
| `SESSION_TTL_DAYS` | Optional | Session cookie lifespan (in days) for legacy auth routes (default `30`). |
| `PG_PORT`, `PG_USER`, `PG_PASSWORD`, `PG_DATABASE`, `PG_TEST_DATABASE`, `PG_DATA_DIR` | Local dev only | Controls the optional `embedded-postgres` local server via `scripts/db.mjs`. |

**Database safety policy:** Orbitory **never** drops, resets, or overwrites production PostgreSQL tables. The 40 company stories live directly in version-controlled TypeScript (`src/content/books/`), while Postgres keeps legacy schema tables and `/api/health` intact.

---

## How to Add a 41st Company (or a 5th Solar System)

Orbitory is designed so adding another company takes minutes and automatically updates **every route, menu, 3D orbit, test, and PDF**:

1. **Create the monograph file** at `src/content/books/<slug>.ts` exporting a `CompanyBook` (copy any existing file in the same solar system as your template, assign the next `editionNumber`, `orbitIndex`, and `orbitRadius`, and verify every citation URL).
2. **Add verified photography** to `public/media/companies/<slug>/` (confirm true JPEG magic bytes `ffd8ff*` and an open license such as `CC0` / `CC BY` / `CC BY-SA`), then register its attribution in [src/content/media.ts](src/content/media.ts).
3. **Register the company** in [src/content/books/index.ts](src/content/books/index.ts) (inside one of the four `SYSTEMS` arrays, or create a brand-new `SolarSystemEdition`).
4. **Update expected test counts** in [tests/books.test.ts](tests/books.test.ts).
5. **Run verification:** `npm run typecheck && npm test && npm run build` — then open `/stories/<slug>` and `/api/stories/<slug>/pdf`!

---

## Deployment & Legacy Route Redirects

- **Hosting:** Auto-deploys to **Vercel** ([https://orbitory-omega.vercel.app](https://orbitory-omega.vercel.app)) on every push to `master`, configured by [vercel.json](vercel.json).
- **Serverless PDF asset tracing:** [next.config.mjs](next.config.mjs) sets `serverExternalPackages: ["pdfkit"]` and `outputFileTracingIncludes` so `./public/media/companies/**/*` and `./node_modules/pdfkit/js/data/**/*` ship inside the `/api/stories/[slug]/pdf` serverless function.
- **Health check:** `GET /api/health` returns `200 {"status":"ok","database":"ok","service":"orbitory"}`.
- **Legacy `307` redirects:** Older URLs (`/books/[slug]`, `/api/books/[slug]/pdf`, `/companies/[slug]`, `/metrics`, `/explore`, `/playbook`, `/compare`, `/saved`, `/reports`, `/admin`, `/login`, `/register`) redirect cleanly with HTTP `307` so existing bookmarks never break.

---

## Troubleshooting

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| **`tsc` complains about missing `.next/types/...` after switching branches or reverting commits** | Stale generated Next.js type cache. | Delete `.next` (`rm -rf .next` or PowerShell `Remove-Item -Recurse -Force .next`), then run `npm run build`. |
| **Downloaded Commons photo crashes PDFKit (`Not a valid JPEG`)** | Wikimedia returned an HTML rate-limit page or a PNG saved with a `.jpg` extension. | Check the first 4 bytes (**magic bytes**): real JPEGs start with `ffd8ff`. Always sleep `1s+` between Commons API calls and send a descriptive `User-Agent`. |
| **PDF works locally but fails or misses photos on Vercel** | Serverless bundler pruned `public/media/companies/` or PDFKit font metrics. | Verify `outputFileTracingIncludes` in `next.config.mjs` includes both `./node_modules/pdfkit/js/data/**/*` and `./public/media/companies/**/*`. |
| **Browser console shows `net::ERR_ABORTED` for `assets.science.nasa.gov/...mp4`** | Normal behavior when navigating away while a streaming HTTP `206` video chunk is mid-flight. | Harmless! Local JPEG poster fallbacks appear instantly if video playback is cancelled or blocked. |
| **Pale planet colors look washed out on light PDF slides** | Light hex values (silver, chalk, aluminum) lack contrast against white/pastel backgrounds. | Handled automatically by `luminance()` inside `buildTheme()` in [src/lib/book-pdf.ts](src/lib/book-pdf.ts), which darkens pale accents dynamically. |
| **PowerShell 5.1 rejects `&&` or `||` chaining** | Windows PowerShell 5.1 doesn't support Bash chaining operators. | Use `;` and check `$LASTEXITCODE` (for example: `npm run typecheck; if ($LASTEXITCODE -eq 0) { npm test }`). |
| **`vitest` PDF test times out on a slower laptop** | Generating all 40 multi-slide PDFs with embedded JPEGs takes ~10–30 seconds. | Increase timeout locally or run `npx vitest run tests/books.test.ts --testTimeout=180000`. |

---

## Frequently Asked Questions (FAQ)

**1. Is Orbitory free to read and download?**  
Yes. All 40 stories and all 40 colorful PDF dossiers are completely free to browse and download directly from the live site with no login or paywall.

**2. Do I need a database or API keys just to run Orbitory locally?**  
No. All 40 monographs, diagrams, glossary terms, NASA poster fallbacks, and Wikimedia Commons photos live right inside the repository. PostgreSQL is only needed for `/api/health` and preserved legacy backend routes.

**3. Are the numbers in Orbitory real or AI-generated?**  
Every headline revenue, net income, order volume, acquisition price, and filing date is checked against official SEC Form 10-K filings, NSE/BSE/HKEX/LSE reports, company newsrooms, court records, or credible journalism — and linked directly via numbered `[n]` citations. Anything a private company does not publish (such as exact CAC, LTV, churn, or standalone lab margins) is explicitly labeled **`Not disclosed`**.

**4. Why can't I compare Zomato's bar chart directly with DoorDash's or NVIDIA's?**  
Companies report in **different currencies** (INR crore, USD million/billion, EUR, GBP, RMB, IDR) and **different fiscal calendars** (India ends March 31; Microsoft June 30; Apple late September; NVIDIA & Salesforce late January; Oracle May 31; others Dec 31). Orbitory deliberately keeps each chart strictly in its own reporting currency and fiscal window rather than distorting data through guesses.

**5. Why are Uber and Uber Eats separate stories? Same for Google, Google DeepMind, and Waymo?**  
Because readers often study the *consumer business* (food delivery, frontier AI science, or autonomous robotaxis) separately from the *parent holding company*. Orbitory keeps every relationship crystal clear in the **Ownership & status** banner and links parent and subsidiary stories directly back and forth (`Uber ↔ Uber Eats`, `Google ↔ Google DeepMind`, `Waymo → Google`, `Careem → Uber`).

**6. Why are acquired companies like Deliveroo, Just Eat Takeaway.com, and xAI still planets?**  
Because their independent founding stories, strategic bets, and product histories remain deeply valuable to study — and each profile clearly labels current ownership at the very top (*Deliveroo* → DoorDash Oct 2, 2025; *Just Eat Takeaway.com* → Prosus Nov 17, 2025; *xAI* → SpaceX Feb 2, 2026).

**7. Are the background space videos real telescope videos?**  
No — and Orbitory labels them honestly. **NASA SVS #14950** (*Flying Through Galaxies*) is an **artist's concept visualization**, and **NASA SVS #4851** (*Deep Star Maps 2020*) is a **scientific visualization** constructed from real Hipparcos/Tycho-2 star-catalog coordinates. Both are public-domain NASA works.

**8. Why do some companies show HQ or city skyline photos instead of founder portraits?**  
Orbitory never hotlinks copyrighted press photos with unclear reuse rights. When no freely licensed founder portrait exists on Wikimedia Commons, we explicitly disclose that in the photo caption and show verified headquarters, delivery, fleet, or city context images instead.

**9. Why does the PDF look like a colorful slide deck instead of a plain Word document?**  
Because each downloadable dossier is designed to feel visually memorable and scannable — like receiving a custom keynote deck + mini-monograph in one file, complete with brand-tinted backgrounds, 2-column cards, dark KPI charts, rose-tinted criticism blocks, embedded photos, and clickable source links.

**10. Where is the PDF download button?**  
Intentionally at the **very bottom** of each full company story (after Chapter 12 sources and credits), encouraging readers to experience the interactive narrative first and grab the offline deck afterward. You can also access `/api/stories/<slug>/pdf` directly.

**11. Why does the header say `4 Solar Systems · 40 Stories` without saying "books"?**  
To keep one consistent, modern editorial vocabulary across the UI, navigation, metadata, and PDFs: **company story**, **profile**, **monograph**, **dossier**, and **field notes**.

**12. Does Orbitory work on mobile phones and slower connections?**  
Yes. All 40 stories use responsive single-column reading layouts with a sticky compact `Contents` drawer. On viewports under `768px` (or when `saveData` is enabled), heavy space video defaults to a fast local JPEG poster with an optional Play button.

**13. Can I use Orbitory's content as investment advice?**  
**No.** Orbitory is an educational business-history and product-management atlas — not financial, legal, or investment advice.

**14. Can I fork this repo or suggest corrections?**  
Yes! If you spot a newer SEC/annual filing, a factual update, or a broken citation link, open an issue or pull request citing the primary source URL.

**15. Why are there legacy folders like `/explore`, `/compare`, `/metrics`, and `prisma/schema.prisma`?**  
An earlier prototype of Orbitory was a PM research directory backed by PostgreSQL. When Orbitory pivoted to an immersive company story atlas, the database schema and `/api/health` were preserved untouched so zero existing data was ever reset or dropped, while old UI routes redirect cleanly with `307`.

---

## Known Limitations & Licensing

### Known Limitations
- **NASA MP4 streaming:** Both background space clips (`#14950` and `#4851`) stream from `assets.science.nasa.gov` rather than bundling compressed local MP4 copies (local `ffmpeg` is not installed in the build environment). Instant local JPEG posters serve as fallbacks.
- **Intermediate viewport dock width:** Below `1024px` (tablet / narrow desktop windows around `768px–1023px`), the 10-planet dock renders as `2 columns × 5 rows` and may require scrolling on `/?stage=solar` to reach planets 9–10. At full desktop (`≥1024px`), it renders as a balanced `5 columns × 2 rows`.
- **Snapshot verification date:** All 40 monographs are verified through **December 26, 2026**; subsequent earnings, mergers, or court rulings should be checked against each company's linked official filing hub.

### Licensing & Attribution
- **Original Orbitory code, narrative prose, diagrams & deck layouts:** `UNLICENSED` — original portfolio and editorial build.
- **NASA SVS visualizations (`#14950`, `#4851`):** Public Domain (credited on-screen, on every story page, and inside every PDF closing slide).
- **Company photographs (`public/media/companies/`):** Remain under their individual Wikimedia Commons licenses (`CC0 1.0`, `CC BY 2.0/3.0/4.0`, `CC BY-SA 2.0/3.0/4.0`, `OGL 3`) with full creator, date, license link, and source URL tracked in [src/content/media.ts](src/content/media.ts).
