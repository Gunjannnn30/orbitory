import type { CompanyBook } from "../types";

export const xaiBook: CompanyBook = {
  slug: "xai",
  name: "xAI",
  editionNumber: "Story 04",
  subtitle:
    "From a 2023 Memphis supercluster sprint to absorbing X Corp and SpaceX's landmark February 2026 acquisition",
  parentRelationship:
    "Acquired by SpaceX on February 2, 2026 in an all-stock merger valuing xAI at $250B (and SpaceX at $1T; combined entity ~$1.25T). Previously absorbed X Corp (formerly Twitter) in March 2025. Preserves xAI's full independent origin history while clearly labeling its SpaceX ownership.",
  currentStatus:
    "Wholly owned AI unit inside SpaceX (acquired Feb 2, 2026 at $250B valuation) · Creator of Grok & Colossus supercluster",
  founded: "March 2023 (publicly announced July 2023)",
  founders: ["Elon Musk", "and founding research team"],
  headquarters: "Austin, Texas & Memphis, Tennessee (Colossus campus), United States",
  geographies: "Global — Grok embedded inside the X social platform, standalone web/mobile apps, and enterprise APIs.",
  primaryOffering:
    "Grok multimodal AI models (Grok 3 / 4 / 5), SuperGrok consumer subscriptions, enterprise APIs, real-time X social integration, and the Colossus GPU supercluster in Memphis.",
  oneMinuteSummary:
    "Launched by Elon Musk in 2023 as a rival to OpenAI, xAI differentiated on extreme hardware execution — building the 100,000-GPU Colossus supercluster in Memphis in just 122 days before scaling far beyond it. In March 2025, xAI absorbed X Corp (Twitter) in an all-stock deal to unite real-time social data and distribution with Grok. After raising a $20B Series E in January 2026 ($230B valuation), SpaceX acquired xAI on February 2, 2026 in a landmark $250B all-stock transaction.",
  readingTimeMinutes: 13,
  visual: {
    orbitIndex: 4,
    orbitRadius: 24.0,
    planetSize: 1.46,
    orbitSpeed: 0.021,
    startAngle: 4.25,
    color: "#c084fc",
    secondaryColor: "#581c87",
    tagline: "Extreme GPU buildout (Colossus), real-time X data, and SpaceX's $250B AI merger.",
    regionLabel: "Global (US HQ · SpaceX unit)",
    foundingYear: 2023,
    parentNote: "Acquired by SpaceX (Feb 2026)",
  },
  flowDiagram: {
    title: "How xAI pairs the Colossus supercluster with X's real-time stream",
    caption: "Orbitory-created original diagram of xAI's hardware-first + real-time data architecture.",
    nodes: [
      {
        role: "Users / Enterprise",
        summary: "X subscribers, SuperGrok users, developers, and enterprise analysts.",
        steps: [
          "Queries Grok directly inside X posts for live breaking news and context",
          "Subscribes to SuperGrok or X Premium+ tiers",
          "Integrates Grok APIs for real-time sentiment, coding, and multimodal workflows",
        ],
      },
      {
        role: "Model Platform",
        summary: "Trains Grok models on Memphis's Colossus supercluster with live X data access.",
        steps: [
          "Scales rapid GPU cluster deployments across power, cooling, and fiber",
          "Continuously grounds responses in real-time public posts from X",
          "Iterates fast across Grok 3, Grok 4, and next-gen multimodal releases",
        ],
      },
      {
        role: "Hardware / Partners",
        summary: "Energy/chip suppliers (Nvidia) and sister companies inside SpaceX/Musk orbit.",
        steps: [
          "Deploys Nvidia H100/next-gen GPU racks at hyperscale speed",
          "Pairs long-term orbital compute ambitions with SpaceX launch & Starlink infrastructure",
          "Leases spare compute capacity to enterprise customers",
        ],
      },
      {
        role: "Colossus / Infra",
        summary: "Memphis Colossus campus + global CDN serving low-latency Grok replies.",
        steps: [
          "Executes high-throughput training runs alongside live user inference",
          "Synchronizes live X feed indexing with model serving",
          "Balances energy supply, liquid cooling, and network uptime",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside xAI / SpaceX's AI unit",
    caption: "Orbitory-created original diagram illustrating xAI subscriptions, APIs, and capital-intensive infrastructure.",
    steps: [
      {
        actor: "Subscribers & API Buyers",
        action: "Pay X Premium / SuperGrok / API fees",
        detail: "Consumer subscriptions, X platform advertising/data licensing, and enterprise Grok API usage.",
      },
      {
        actor: "xAI (SpaceX AI Unit)",
        action: "Funds Colossus & frontier R&D",
        detail: "Massive upfront GPU, power, and cooling outlays bankrolled by $30B+ in cumulative pre-merger equity raises and SpaceX's balance sheet.",
      },
      {
        actor: "Hardware & Power Suppliers",
        action: "Receive capex spend",
        detail: "Nvidia GPU racks, electrical substations, backup turbines, and high-density data-center engineering.",
      },
    ],
    definitionsNote:
      "Honesty note: xAI was private through February 2, 2026 and does not break out audited standalone GAAP revenue or net profit publicly. Valuation milestones reflect disclosed/reported transaction prices.",
  },
  timeline: [
    {
      date: "2023-03",
      title: "xAI founded by Elon Musk",
      summary: "Incorporated in Nevada in March 2023 and announced publicly in July 2023 with the stated mission to 'understand the true nature of the universe'.",
      category: "Origin",
      citeIds: ["wiki-xai"],
    },
    {
      date: "2024",
      title: "Colossus built in 122 days; $12B raised (Series B & C)",
      summary: "Launched Memphis's 100,000-H100 Colossus cluster at record speed while raising two $6B rounds.",
      category: "Product",
      citeIds: ["wiki-xai"],
    },
    {
      date: "2025-03",
      title: "Absorbed X Corp (Twitter)",
      summary: "All-stock combination valuing xAI at $80B and X at $33B equity ($45B incl. debt), uniting real-time social data with Grok.",
      category: "Acquisition",
      citeIds: ["wiki-xai"],
    },
    {
      date: "2026-01",
      title: "$20B Series E at $230B valuation",
      summary: "Raised massive institutional capital (including Nvidia and Fidelity) to push Colossus beyond 1M H100-equivalents.",
      category: "Funding & Listing",
      citeIds: ["wiki-xai"],
    },
    {
      date: "2026-02",
      title: "Acquired by SpaceX ($250B all-stock)",
      summary: "Completed February 2, 2026, combining xAI ($250B) with SpaceX ($1T) into a ~$1.25T aerospace-and-AI entity eyeing long-term space-based data centers.",
      category: "Acquisition",
      citeIds: ["techcrunch-spacex-xai", "wiki-xai"],
    },
  ],
  growthSeries: {
    title: "xAI Standalone Valuation Milestones (2024–Feb 2026)",
    subtitle: "Private funding & acquisition valuation progression (NOT revenue) · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Disclosed/reported equity valuations from Series B through SpaceX acquisition (Feb 2, 2026).",
    sourceNote: "Reported financing rounds and Feb 2026 SpaceX acquisition coverage (TechCrunch / Wikipedia).",
    citeIds: ["techcrunch-spacex-xai", "wiki-xai"],
    primaryLabel: "Implied Valuation ($B)",
    primaryPoints: [
      { period: "May 2024", value: 24 },
      { period: "Dec 2024", value: 45 },
      { period: "Mar 2025", value: 80 },
      { period: "Jan 2026", value: 230 },
      { period: "Feb 2026", value: 250 },
    ],
    caveat: "Chart tracks PRIVATE EQUITY VALUATION milestones (NOT annual revenue — xAI's exact GAAP revenue and profits are not publicly disclosed).",
  },
  strategicBets: [
    {
      title: "Hardware execution speed (Colossus)",
      when: "2024–2026",
      bet: "Build giant GPU clusters in months rather than years using Tesla/SpaceX industrial urgency.",
      whyItMadeSense:
        "Compute velocity directly accelerates model iteration cycles.",
      outcome:
        "Stood up 100,000 H100s in 122 days and scaled rapidly toward massive cluster capacity.",
      tradeoff:
        "Triggered intense local environmental and power-grid scrutiny in Memphis.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-xai"],
    },
    {
      title: "Vertical merger with X Corp & SpaceX",
      when: "2025–2026",
      bet: "Combine proprietary real-time data (X) and aerospace/energy/capital scale (SpaceX) under one roof.",
      whyItMadeSense:
        "Real-time posts differentiate Grok from static snapshots, while SpaceX unlocks massive capital and orbital-compute vision.",
      outcome:
        "Closed X Corp (Mar 2025) and SpaceX ($250B, Feb 2026).",
      tradeoff:
        "High integration complexity and governance/conflict scrutiny across Musk-led entities.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["techcrunch-spacex-xai", "wiki-xai"],
    },
  ],
  criticisms: [
    {
      theme: "Environmental & power-grid impact in Memphis",
      period: "Ongoing",
      summary:
        "Local residents and regulators criticized Colossus's use of gas turbines and heavy municipal power/water demand during its rapid buildout.",
      companyResponse:
        "xAI cites grid investments, emissions controls, and local economic investment alongside long-term clean-power goals.",
      citeIds: ["wiki-xai"],
    },
    {
      theme: "Content moderation & AI-safety controversies",
      period: "Ongoing",
      summary:
        "Grok's looser guardrails and real-time social generation drew criticism over misinformation and controversial outputs.",
      companyResponse:
        "xAI frames Grok around open inquiry and rapid model iteration while refining safety policies where required by law.",
      citeIds: ["wiki-xai"],
    },
  ],
  metricsChapter: [
    {
      term: "Acquisition Valuation (Feb 2026)",
      shortLabel: "Final standalone valuation",
      plainDefinition: "Equity value assigned to xAI in SpaceX's all-stock merger on February 2, 2026.",
      formula: "Disclosed all-stock transaction valuation",
      workedExample: "Illustrative: xAI ($250B) + SpaceX ($1T) ≈ $1.25T combined entity at announcement.",
      decisionUse: "Shows how rapidly investors priced frontier compute + X distribution.",
      caveat: "All-stock valuation is NOT cash paid or operating revenue.",
      companyObservedValue: "$250B (acquired by SpaceX)",
      companyObservedPeriod: "Feb 2, 2026",
      valueStatus: "Disclosed",
      citeIds: ["techcrunch-spacex-xai"],
    },
    {
      term: "Standalone Revenue, Gross Margin & Profit",
      shortLabel: "Private financials",
      plainDefinition: "Actual annual revenue earned by Grok subscriptions, APIs, and compute leasing.",
      formula: "Not publicly reported",
      workedExample: "Illustrative only: GPU depreciation often dominates frontier-lab cost structures.",
      decisionUse: "Required to evaluate real ROI on Colossus capital expenditure.",
      caveat: "Not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "Speed-running a frontier AI lab — into SpaceX",
      lead: "Born in 2023 as a late entrant, xAI caught the frontier through brutal GPU execution (Colossus), absorbed X Corp in 2025, and merged into SpaceX in February 2026 at $250B.",
      paragraphs: [
        {
          text: "Orbitory keeps xAI's full independent story while clearly labeling its current ownership as a wholly owned AI unit inside SpaceX.",
          citeIds: ["techcrunch-spacex-xai"],
          kind: "reporting",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Elon Musk's return to frontier AI",
      lead: "Five years after departing OpenAI's board, Elon Musk launched xAI in 2023 to build a direct challenger powered by Tesla/SpaceX-style engineering intensity.",
      paragraphs: [
        {
          text: "Rather than inventing a brand-new architecture first, xAI bet that hiring elite researchers and deploying unprecedented compute speed would close the gap fast.",
          citeIds: ["wiki-xai"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Colossus, X Corp, and SpaceX in under three years",
      lead: "xAI achieved one of the fastest startup-to-$250B M&A arcs in technology history.",
      paragraphs: [
        {
          text: "February 2, 2026's SpaceX acquisition folded xAI's Colossus cluster and Grok models directly into Musk's flagship aerospace and Starlink company.",
          citeIds: ["techcrunch-spacex-xai"],
          kind: "reporting",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Grok: real-time social intelligence",
      lead: "Live access to breaking posts on X gives Grok a distinct edge on fast-moving news compared with static web snapshots.",
      paragraphs: [
        {
          text: "The Colossus Memphis supercluster anchors both massive training runs and expanding enterprise API inference.",
          citeIds: ["wiki-xai"],
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Valuation velocity vs. undisclosed revenue",
      lead: "Private financing powered extreme capex ahead of mature SaaS cash flows.",
      paragraphs: [
        {
          text: "Without public GAAP statements for xAI, readers must distinguish clearly between headline $250B equity valuation and undisclosed operating earnings.",
          kind: "analysis",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Owning power, data, and long-term orbital compute",
      lead: "SpaceX's acquisition reflects a bold long-horizon thesis: future AI bottlenecks are energy and cooling — potentially answered by solar-powered orbital data centers.",
      paragraphs: [
        {
          text: "Whether space-based data centers become economically competitive with terrestrial grids remains an extraordinary open engineering bet.",
          citeIds: ["techcrunch-spacex-xai"],
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Distribution inside a real-time town square",
      lead: "Placing Grok one tap away inside X solved cold-start distribution overnight.",
      paragraphs: [
        {
          text: "Balancing unfiltered real-time speed against factual accuracy and brand safety remains Grok's toughest product trade-off.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Power-grid strain, moderation, and governance",
      lead: "Rapid hardware construction and permissive guardrails both attract sustained regulatory attention.",
      paragraphs: [
        {
          text: "Local environmental debates in Memphis and related-party scrutiny around Musk-company mergers are central to xAI's public record.",
          citeIds: ["wiki-xai"],
          kind: "reporting",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Part of a $1.25T aerospace-and-AI titan",
      lead: "Inside SpaceX, xAI commands capital and engineering reach few startups can dream of.",
      paragraphs: [
        {
          text: "Actual standalone AI revenue, Colossus utilization margins, and orbital compute timelines remain undisclosed.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "User, developer & local perspectives (contextualized)",
    note: "Qualitative themes from public reporting — not statistical polling.",
    items: [
      {
        role: "X / Grok User",
        dateContext: "2025–2026",
        summary: "X users value Grok for summarizing breaking news threads directly in-feed.",
        citeIds: ["wiki-xai"],
      },
      {
        role: "Local Community",
        dateContext: "2024–2026",
        summary: "Memphis community groups continue monitoring power, air-quality, and noise impacts around Colossus.",
        citeIds: ["wiki-xai"],
      },
      {
        role: "Infra Engineer",
        dateContext: "2025–2026",
        summary: "Hardware engineers widely note Colossus's 122-day ramp as an extraordinary industrial benchmark.",
        citeIds: ["wiki-xai"],
      },
    ],
  },
  sources: [
    {
      id: "techcrunch-spacex-xai",
      title: "SpaceX acquires xAI in $250B all-stock transaction (Feb 2, 2026)",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/",
      publishedDate: "2026-02-02",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "wiki-xai",
      title: "xAI — History, Colossus, X Corp merger & SpaceX acquisition",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/XAI_(company)",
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
      note: "Vector SVG/PDFKit diagrams built directly from cited disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
