import type { CompanyBook } from "../types";

export const mistralAiBook: CompanyBook = {
  slug: "mistral-ai",
  name: "Mistral AI",
  editionNumber: "Story 05",
  subtitle:
    "How three Paris researchers built Europe's open-weight frontier AI champion — backed by ASML and Samsung past €21B",
  parentRelationship:
    "Independent privately held European company: Mistral AI SAS (headquartered in Paris, France). Major strategic backers include ASML (€1.3B stake in Sept 2025 Series C), Samsung Electronics, EQT, and PSG Equity (Sept 2026 Series D).",
  currentStatus:
    "Private (Mistral AI SAS) · Raised €3B Series D in Sept 2026 at >€21B (~$24B) valuation; >$400M ARR in early 2026",
  founded: "April 2023 in Paris, France",
  founders: ["Arthur Mensch", "Guillaume Lample", "Timothée Lacroix"],
  headquarters: "Paris, France",
  geographies: "Europe and global enterprise customers — strong adoption across European governments, finance, telecom, and semiconductor manufacturing.",
  primaryOffering:
    "Open-weight & frontier commercial models (Mistral Large, Flash, Nano series), La Plateforme enterprise API, Le Chat assistant, and sovereign on-premise/cloud deployments.",
  oneMinuteSummary:
    "Founded in Paris in April 2023 by ex-DeepMind researcher Arthur Mensch and ex-Meta researchers Guillaume Lample and Timothée Lacroix, Mistral AI rapidly became Europe's answer to U.S. closed AI labs. By releasing powerful open-weight Mixture-of-Experts models alongside sovereign enterprise deployments, Mistral won backing from semiconductor giant ASML (€1.7B Series C, Sept 2025, €11.7B valuation) and closed a €3B Series D led by Samsung Electronics in September 2026 past a €21B valuation.",
  readingTimeMinutes: 13,
  visual: {
    orbitIndex: 5,
    orbitRadius: 28.8,
    planetSize: 1.38,
    orbitSpeed: 0.017,
    startAngle: 5.5,
    color: "#f59e0b",
    secondaryColor: "#78350f",
    tagline: "Paris's open-weight frontier champion powering European digital sovereignty.",
    regionLabel: "Europe & Global (Paris HQ)",
    foundingYear: 2023,
    parentNote: "Private · €21B+ (Sept 2026 Series D)",
  },
  flowDiagram: {
    title: "How Mistral AI pairs open-weight adoption with sovereign enterprise contracts",
    caption: "Orbitory-created original diagram of Mistral's open-weight funnel and full-stack enterprise business.",
    nodes: [
      {
        role: "Developers / Gov",
        summary: "Open-source developers, European governments, and industrial giants (e.g., ASML).",
        steps: [
          "Downloads open-weight models freely for self-hosting and fine-tuning",
          "Upgrades to commercial APIs (La Plateforme) or Le Chat Enterprise",
          "Deploys sovereign private instances inside regulated EU data centers",
        ],
      },
      {
        role: "Model Platform",
        summary: "Compact, high-efficiency dense and Mixture-of-Experts (MoE) frontier models.",
        steps: [
          "Focuses on parameter efficiency and low inference cost per token",
          "Supports air-gapped on-premise deployment for defense, banking, and healthcare",
          "Integrates custom fine-tuning directly with industrial datasets (e.g., ASML)",
        ],
      },
      {
        role: "Industrial Partners",
        summary: "European cloud providers, Microsoft Azure, Nvidia, and industrial partners.",
        steps: [
          "Distributes commercial models via La Plateforme & partner clouds",
          "Co-develops specialized semiconductor/engineering AI with ASML",
          "Leverages strategic backing from Samsung Electronics & European funds",
        ],
      },
      {
        role: "EU Compute / Infra",
        summary: "European sovereign data centers & global cloud inference nodes.",
        steps: [
          "Keeps EU customer data inside local jurisdiction",
          "Serves fast lightweight models on edge or compact GPU clusters",
          "Scales flagship 1T+ MoE reasoning models for complex enterprise tasks",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Mistral AI",
    caption: "Orbitory-created original diagram explaining the dual open-weight + commercial enterprise model.",
    steps: [
      {
        actor: "Enterprise & Gov Buyers",
        action: "Pay APIs, licenses & sovereign deals",
        detail: "Commercial API metering on La Plateforme, enterprise Le Chat seats, and multi-year custom/sovereign deployments (>$400M ARR in early 2026).",
      },
      {
        actor: "Mistral AI SAS",
        action: "Funds lean R&D & EU compute",
        detail: "Raised €1.7B Series C (Sept 2025) and €3B Series D (Sept 2026) to finance European AI data centers and frontier training.",
      },
      {
        actor: "Open-Source Community",
        action: "Adopts free weights (zero license cost)",
        detail: "Drives developer mindshare, benchmarking credibility, and inbound enterprise leads.",
      },
    ],
    definitionsNote:
      "Honesty note: Mistral AI is private and does not publish audited GAAP financial statements. Revenue run-rate milestones reflect public executive statements and credible reporting.",
  },
  timeline: [
    {
      date: "2023-04",
      title: "Founded in Paris by Arthur Mensch, Guillaume Lample & Timothée Lacroix",
      summary: "Raised a record European seed round within weeks of founding to build open, efficient frontier models.",
      category: "Origin",
      citeIds: ["mistral-site", "wiki-mistral"],
    },
    {
      date: "2023–2024",
      title: "Open-weight hits & La Plateforme launch",
      summary: "Shipped breakout open-weight models matching much larger peers, earning massive developer adoption worldwide.",
      category: "Product",
      citeIds: ["mistral-site", "wiki-mistral"],
    },
    {
      date: "2025-09",
      title: "€1.7B Series C led by ASML (€11.7B valuation)",
      summary: "Dutch semiconductor equipment leader ASML invested €1.3B (~11% stake) to link frontier AI with chip manufacturing.",
      category: "Funding & Listing",
      citeIds: ["mistral-site", "wiki-mistral"],
    },
    {
      date: "2026",
      title: "€3B Series D (>€21B valuation) & >$400M ARR",
      summary: "CEO Arthur Mensch cited >$400M ARR in early 2026 (targeting $1B ARR), followed by a €3B Series D in Sept 2026 led by Samsung Electronics.",
      category: "Funding & Listing",
      citeIds: ["mistral-site", "wiki-mistral"],
    },
  ],
  growthSeries: {
    title: "Mistral AI Valuation Milestones (Sept 2025 vs. Sept 2026)",
    subtitle: "Private funding round post-money valuations (NOT revenue) · EUR billion",
    currency: "EUR billion",
    unit: "billion",
    periodNote: "Disclosed Series C (Sept 2025) and Series D (Sept 2026) post-money valuations in EUR.",
    sourceNote: "Mistral AI official announcements and Wikipedia summary.",
    citeIds: ["mistral-site", "wiki-mistral"],
    primaryLabel: "Post-Money Valuation (€B)",
    primaryPoints: [
      { period: "Series C (2025)", value: 11.7 },
      { period: "Series D (2026)", value: 21.0 },
    ],
    caveat: "Chart tracks PRIVATE EQUITY VALUATION milestones in EUR — NOT recognized revenue (audited financials are not publicly disclosed).",
  },
  strategicBets: [
    {
      title: "Open weights + European digital sovereignty",
      when: "2023–present",
      bet: "Give enterprises downloadable, auditable weights they can run on their own servers inside EU jurisdiction.",
      whyItMadeSense:
        "European banks, defense agencies, and governments hesitate to send sensitive data exclusively to U.S. closed APIs.",
      outcome:
        "Positioned Mistral as Europe's indisputable sovereign AI leader with >$400M ARR by early 2026.",
      tradeoff:
        "Free open weights lower barriers for competitors to deploy Mistral models without paying API fees.",
      analysisLabel: "Observed outcome",
      citeIds: ["mistral-site", "wiki-mistral"],
    },
    {
      title: "Industrial deep-tech alliances (ASML & Samsung)",
      when: "2025–2026",
      bet: "Partner with semiconductor supply-chain titans rather than relying purely on U.S. cloud hyperscalers.",
      whyItMadeSense:
        "ASML and Samsung gain cutting-edge engineering AI; Mistral gains strategic capital and global industrial demand.",
      outcome:
        "Anchored €4.7B combined across Series C & D, pushing valuation past €21B.",
      tradeoff:
        "Requires balancing bespoke industrial co-development with general-purpose frontier research.",
      analysisLabel: "Observed outcome",
      citeIds: ["mistral-site", "wiki-mistral"],
    },
  ],
  criticisms: [
    {
      theme: "Scale gap vs. U.S. hyperscalers & public Anthropic",
      period: "Ongoing",
      summary:
        "Even after raising €4.7B across Series C and D, Mistral's capital and compute budgets remain far smaller than Alphabet, OpenAI, Anthropic, and SpaceX/xAI.",
      companyResponse:
        "Mistral emphasizes parameter efficiency, faster inference, and specialized sovereign enterprise value over brute-force capex alone.",
      citeIds: ["mistral-site"],
    },
    {
      theme: "Balancing open source with commercial monetization",
      period: "Ongoing",
      summary:
        "Reserving flagship models for paid APIs while keeping smaller models open-weight drew debate among open-source purists.",
      companyResponse:
        "Mistral pairs generous open-weight releases with commercial enterprise offerings that fund ongoing research.",
      citeIds: ["wiki-mistral"],
    },
  ],
  metricsChapter: [
    {
      term: "Series D Valuation (Sept 2026)",
      shortLabel: "Private equity benchmark",
      plainDefinition: "Post-money valuation following Mistral's €3B Series D financing led by Samsung Electronics.",
      formula: "Disclosed financing valuation",
      workedExample: "Illustrative: Nearly doubled from €11.7B (Series C, Sept 2025) to >€21B (Series D, Sept 2026).",
      decisionUse: "Reflects strategic confidence in Europe's leading independent AI platform.",
      caveat: "Private valuation is NOT revenue or cash profit.",
      companyObservedValue: ">€21B (~$24B) post-money",
      companyObservedPeriod: "September 2026",
      valueStatus: "Disclosed",
      citeIds: ["mistral-site", "wiki-mistral"],
    },
    {
      term: "GAAP Revenue, Burn Rate & Customer Retention",
      shortLabel: "Private financials",
      plainDefinition: "Audited full-year recognized revenue, operating losses, and enterprise cohort retention.",
      formula: "Not publicly reported",
      workedExample: "Illustrative only: Early-2026 >$400M ARR implies rapid growth from ~20M a year prior.",
      decisionUse: "Needed to evaluate long-term profitability against U.S. rivals.",
      caveat: "Exact audited GAAP revenue and net losses are not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "Europe's independent champion of open-weight AI",
      lead: "Mistral AI proves world-class frontier intelligence does not belong solely to Silicon Valley — turning Parisian research talent into a €21B+ enterprise platform.",
      paragraphs: [
        {
          text: "Founded in April 2023, Mistral built its reputation on lean, ultra-efficient open-weight models and sovereign enterprise deployments backed by ASML and Samsung Electronics.",
          citeIds: ["mistral-site", "wiki-mistral"],
          kind: "reporting",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Three researchers leaving Big Tech to bet on Europe",
      lead: "Arthur Mensch (DeepMind), Guillaume Lample (Meta), and Timothée Lacroix (Meta) founded Mistral in Paris in April 2023.",
      paragraphs: [
        {
          text: "Their premise was simple: Europe holds extraordinary mathematics and AI talent — it only lacked a bold, fast-moving frontier lab.",
          citeIds: ["wiki-mistral"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "From record seed round to €21B+ Series D",
      lead: "Within three and a half years, Mistral scaled from open-weight releases to historic strategic partnerships with ASML (€1.7B Series C, 2025) and Samsung (€3B Series D, 2026).",
      paragraphs: [
        {
          text: "Annualized revenue run-rate passed $400M in early 2026, putting sovereign enterprise AI firmly on the commercial map.",
          citeIds: ["mistral-site", "wiki-mistral"],
          kind: "reporting",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Efficiency and sovereignty as core features",
      lead: "Compact open-weight models and Mixture-of-Experts architectures let customers run intelligence inside their own clouds and factories.",
      paragraphs: [
        {
          text: "That deployment flexibility wins regulated European contracts where sending raw data abroad is a non-starter.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Monetizing around open weights",
      lead: "Free open weights act as developer distribution; commercial APIs, Le Chat Enterprise, and custom industrial deals capture the revenue.",
      paragraphs: [
        {
          text: "Mistral's private status means exact profitability and gross margins remain undisclosed.",
          kind: "unknown",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Partnering with hardware titans",
      lead: "Deep alliances with ASML and Samsung link Mistral directly into the physical foundation of the global semiconductor stack.",
      paragraphs: [
        {
          text: "The trade-off is competing on efficiency and specialization rather than matching $100B+ U.S. hyperscaler compute budgets dollar for dollar.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Turning geopolitical trust into a moat",
      lead: "For sovereign buyers, data residency and open auditability are deciding product requirements — not just leaderboard decimals.",
      paragraphs: [
        {
          text: "Mistral pairs fast developer onboarding (downloadable weights) with high-touch enterprise customization.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Competing against trillion-dollar neighbors",
      lead: "Open-source purists watch the boundary between free weights and commercial tiers, while analysts measure compute scale vs. U.S. labs.",
      paragraphs: [
        {
          text: "Europe's evolving AI Act compliance landscape creates both administrative overhead and a potential home-field advantage for Mistral.",
          kind: "analysis",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Europe's flagship AI company at €21B+",
      lead: "With €4.7B raised across Series C and D, Mistral has runway to defend European sovereignty while scaling toward $1B+ ARR.",
      paragraphs: [
        {
          text: "Long-term audited revenue, compute margins, and potential IPO plans remain undisclosed.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Developer & enterprise perspectives (contextualized)",
    note: "General themes from European tech and open-source communities — anecdotal context, not polling.",
    items: [
      {
        role: "Open-Source Dev",
        dateContext: "2024–2026",
        summary: "Developers praise Mistral's compact, fast open-weight models for local and cost-sensitive deployments.",
        citeIds: ["wiki-mistral"],
      },
      {
        role: "Enterprise Buyer",
        dateContext: "2025–2026",
        summary: "European enterprises cite data sovereignty and on-premise flexibility as primary reasons to evaluate Mistral alongside U.S. labs.",
        citeIds: ["mistral-site"],
      },
      {
        role: "Le Chat User",
        dateContext: "2025–2026",
        summary: "Le Chat users appreciate speed and European identity while comparing ecosystem polish with ChatGPT and Claude.",
        citeIds: ["mistral-site"],
      },
    ],
  },
  sources: [
    {
      id: "mistral-site",
      title: "Mistral AI — Official Newsroom, Series C (ASML) & Series D",
      publisher: "Mistral AI SAS",
      url: "https://mistral.ai/",
      publishedDate: "2025–2026",
      accessedDate: "2026-12-25",
      type: "Official company site",
    },
    {
      id: "wiki-mistral",
      title: "Mistral AI — Founding, models & funding history",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Mistral_AI",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Encyclopedia overview",
    },
  ],
  imageCredits: [
    {
      asset: "3D planetary sphere & orbital path",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Procedural Three.js canvas geometry — no external hotlinked imagery.",
    },
    {
      asset: "Platform flow, money flow & valuation chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited announcements.",
    },
  ],
  lastVerified: "2026-12-25",
};
