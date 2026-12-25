import type { CompanyBook } from "../types";

export const appleBook: CompanyBook = {
  slug: "apple",
  name: "Apple",
  editionNumber: "Story 02",
  subtitle:
    "How integrated hardware, custom silicon, and a $109B Services ecosystem built the world's tightest consumer moat",
  parentRelationship:
    "Independent publicly listed company: Apple Inc. (NASDAQ: AAPL; IPO December 12, 1980). Fiscal year ends late September.",
  currentStatus:
    "Publicly listed (NASDAQ: AAPL) · FY25 revenue $416.2B and net income $112.0B",
  founded: "April 1, 1976 in Los Altos, California",
  founders: ["Steve Jobs", "Steve Wozniak", "Ronald Wayne"],
  headquarters: "Cupertino, California, United States (Apple Park)",
  geographies: "Global — retail stores, carriers, App Store, and supply chain spanning North America, Europe, Greater China, India, Japan, and Rest of Asia.",
  primaryOffering:
    "iPhone, Mac (Apple Silicon), iPad, Wearables (Apple Watch, AirPods), and high-margin Services (App Store, iCloud, Apple Music, TV+, Pay, licensing).",
  oneMinuteSummary:
    "Founded by Steve Jobs, Steve Wozniak, and Ronald Wayne in 1976, Apple pioneered the personal computer, nearly collapsed in the 1990s, then launched one of history's greatest corporate comebacks via the iPod, iPhone (2007), App Store, and Apple Silicon. In FY25 (ended Sept 27, 2025), Apple generated $416.2B in net sales ($209.6B iPhone, $109.2B high-margin Services) and $112.0B in net income.",
  readingTimeMinutes: 14,
  visual: {
    orbitIndex: 2,
    orbitRadius: 14.2,
    planetSize: 1.56,
    orbitSpeed: 0.035,
    startAngle: 1.65,
    color: "#cbd5e1",
    secondaryColor: "#334155",
    tagline: "Tightly integrated hardware, custom chips, and $109B in recurring Services.",
    regionLabel: "Global (Cupertino HQ)",
    foundingYear: 1976,
    parentNote: "Public (NASDAQ: AAPL) · FY ends Sept",
  },
  flowDiagram: {
    title: "How Apple links hardware devices, custom silicon, and recurring Services",
    caption: "Orbitory-created original diagram of Apple's vertical hardware + Services ecosystem.",
    nodes: [
      {
        role: "Customers",
        summary: "Premium device buyers anchored by switching costs across iPhone, Mac, iPad, Watch, and AirPods.",
        steps: [
          "Purchases iPhone or Mac for design, longevity, and privacy defaults",
          "Syncs photos, messages, passwords, and backups seamlessly via iCloud",
          "Subscribes to Apple Music, TV+, AppleCare+, and uses Apple Pay daily",
        ],
      },
      {
        role: "Apple Platform",
        summary: "Controls silicon (A-series/M-series), OS (iOS/macOS), hardware, retail, and App Store.",
        steps: [
          "Co-designs chips and operating systems for industry-leading efficiency",
          "Operates global Apple Retail stores and direct online commerce",
          "Governs App Store security, privacy nutrition labels, and payment rails",
        ],
      },
      {
        role: "Developers & Suppliers",
        summary: "Millions of third-party app creators and precision global manufacturers.",
        steps: [
          "Developers ship iOS/macOS apps paying App Store commissions on eligible digital goods",
          "Global partners (TSMC, Foxconn, Indian/Vietnamese plants) fabricate and assemble devices",
          "Distribution partners (carriers, retailers) sell financed hardware globally",
        ],
      },
      {
        role: "Retail & Supply Chain",
        summary: "Ultra-disciplined inventory, logistics, and privacy-first on-device computing.",
        steps: [
          "Ships hundreds of millions of precision devices each year with lean inventory",
          "Expands India & Southeast Asia assembly alongside China manufacturing",
          "Runs encrypted cloud services and on-device Apple Intelligence",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Apple Inc.",
    caption: "Orbitory-created original diagram based on Apple FY25 Form 10-K (ended Sept 27, 2025).",
    steps: [
      {
        actor: "Device Buyers",
        action: "Buy hardware ($307.0B FY25)",
        detail: "iPhone ($209.6B), Wearables/Home ($35.7B), Mac ($33.7B), and iPad ($28.0B).",
      },
      {
        actor: "Services Subscribers & Partners",
        action: "Pay recurring Services ($109.2B FY25)",
        detail: "App Store commissions, iCloud, Apple Music/TV+, AppleCare, Apple Pay, and search-licensing agreements.",
      },
      {
        actor: "Manufacturing & Chip Partners",
        action: "Receive hardware COGS",
        detail: "TSMC silicon fabrication, displays, cameras, batteries, and contract assembly.",
      },
      {
        actor: "Apple Shareholders",
        action: "Own $112.0B FY25 net income",
        detail: "Apple generates enormous free cash flow, returning capital heavily through buybacks and dividends.",
      },
    ],
    definitionsNote:
      "Fiscal calendar note: Apple's FY25 ended September 27, 2025 (52 weeks) — unlike calendar-year peers Alphabet, Amazon, and Meta.",
  },
  timeline: [
    {
      date: "1976-04",
      title: "Founded in Los Altos; Apple II sparks PC boom",
      summary: "Steve Jobs, Steve Wozniak, and Ronald Wayne formed Apple; IPO followed December 12, 1980.",
      category: "Origin",
      citeIds: ["wiki-apple"],
    },
    {
      date: "1997–2001",
      title: "Steve Jobs returns; iMac & iPod turnaround",
      summary: "Focused product line, design discipline, and digital music rescued Apple from near-bankruptcy.",
      category: "Product",
      citeIds: ["wiki-apple"],
    },
    {
      date: "2007–2008",
      title: "iPhone & App Store launch",
      summary: "Redefined personal computing and created the modern mobile software economy.",
      category: "Product",
      citeIds: ["wiki-apple"],
    },
    {
      date: "2020",
      title: "Apple Silicon (M1) transition begins",
      summary: "Replaced Intel Mac chips with in-house ARM-based processors delivering dramatic battery and performance leaps.",
      category: "Product",
      citeIds: ["wiki-apple"],
    },
    {
      date: "2025-09",
      title: "FY25 hits $416.2B revenue & $109.2B Services",
      summary: "Services surpassed $100B annually for the first time while net income reached $112.0B (+19.5% YoY).",
      category: "Market",
      citeIds: ["apple-10k-2025"],
    },
  ],
  growthSeries: {
    title: "Apple Inc. Revenue & Services Mix (FY24–FY25)",
    subtitle: "Disclosed SEC Form 10-K (fiscal years ended late September) · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "FY24 ended Sept 28, 2024; FY25 ended Sept 27, 2025.",
    sourceNote: "Apple Inc. FY25 Form 10-K (SEC EDGAR).",
    citeIds: ["apple-10k-2025"],
    primaryLabel: "Total Net Sales ($B)",
    primaryPoints: [
      { period: "FY24", value: 391.0 },
      { period: "FY25", value: 416.2 },
    ],
    secondaryLabel: "Services Revenue ($B)",
    secondaryPoints: [
      { period: "FY24", value: 96.2 },
      { period: "FY25", value: 109.2 },
    ],
    caveat: "Apple's fiscal year ends in late September, not December 31 — keep fiscal calendars distinct when comparing with peers.",
  },
  strategicBets: [
    {
      title: "Services atop an installed device moat",
      when: "2015–present",
      bet: "Monetize loyal hardware owners with recurring high-margin Services (iCloud, Music, Pay, App Store).",
      whyItMadeSense:
        "Smartphone upgrade cycles lengthened; Services smooth cyclical hardware swings.",
      outcome:
        "Services climbed from $96.2B (FY24) to $109.2B (FY25, +13.5% YoY).",
      tradeoff:
        "Triggered intense EU DMA and U.S. regulatory battles over App Store rules and fees.",
      analysisLabel: "Observed outcome",
      citeIds: ["apple-10k-2025"],
    },
    {
      title: "In-house Apple Silicon (A & M series)",
      when: "2010–present",
      bet: "Design custom ARM processors tightly tuned to iOS and macOS.",
      whyItMadeSense:
        "Decoupled Apple's roadmap from external CPU bottlenecks while maximizing battery life per watt.",
      outcome:
        "Revitalized Mac growth ($33.7B in FY25, +12.4% YoY) and unified device architecture.",
      tradeoff:
        "Deep concentration in TSMC's leading-edge fabrication nodes.",
      analysisLabel: "Observed outcome",
      citeIds: ["apple-10k-2025", "wiki-apple"],
    },
  ],
  criticisms: [
    {
      theme: "App Store fees & EU/U.S. antitrust rules",
      period: "Ongoing",
      summary:
        "Regulators and developers challenged App Store commissions (up to 30%), anti-steering clauses, and ecosystem lock-in, prompting EU Digital Markets Act changes.",
      companyResponse:
        "Apple emphasizes App Store privacy, fraud prevention, security review, and that most small developers pay reduced 15% rates.",
      citeIds: ["apple-10k-2025"],
    },
    {
      theme: "China concentration & AI pace scrutiny",
      period: "Ongoing",
      summary:
        "Heavy manufacturing ties to China expose Apple to geopolitical/tariff risks, while analysts compare Apple's cautious AI rollout against OpenAI and Google.",
      companyResponse:
        "Apple continues diversifying assembly into India and Vietnam while prioritizing private, on-device AI integration.",
      citeIds: ["apple-10k-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "iPhone Net Sales",
      shortLabel: "Core hardware anchor",
      plainDefinition: "Annual global revenue generated from iPhone sales.",
      formula: "Units sold × Average selling price (ASP)",
      workedExample: "Illustrative: $209.6B ÷ $416.2B ≈ 50.4% of Apple's FY25 revenue.",
      decisionUse: "Primary driver of Apple's installed base growth.",
      caveat: "Apple no longer discloses exact quarterly unit shipments.",
      companyObservedValue: "$209.6B (+4.2% YoY)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["apple-10k-2025"],
    },
    {
      term: "Services Net Sales",
      shortLabel: "High-margin recurring layer",
      plainDefinition: "Revenue from App Store, iCloud, licensing, AppleCare, Apple Pay, and media subscriptions.",
      formula: "Sum of digital services + licensing fees",
      workedExample: "Illustrative: Grew 13.5% YoY to cross $109B in FY25.",
      decisionUse: "Highest-margin profit engine diversifying beyond device upgrades.",
      caveat: "Licensing agreements (e.g., default search deals) face regulatory risk.",
      companyObservedValue: "$109.2B (+13.5% YoY)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["apple-10k-2025"],
    },
    {
      term: "Exact iPhone Unit Volume & App Store Margin",
      shortLabel: "Discontinued disclosures",
      plainDefinition: "Exact annual unit sales by model and standalone App Store operating margin.",
      formula: "Not publicly reported",
      workedExample: "Illustrative only: Apple prioritizes revenue and installed base over unit counts.",
      decisionUse: "Would separate price increases (ASP) from shipment growth.",
      caveat: "Not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The ecosystem king: hardware + silicon + Services",
      lead: "Apple earns $416.2B a year selling products people touch hundreds of times daily — backed by a $109.2B recurring Services layer.",
      paragraphs: [
        {
          text: "No consumer brand matches Apple's combination of premium hardware pricing power, custom silicon integration, and sticky cross-device convenience.",
          citeIds: ["apple-10k-2025"],
          kind: "disclosed",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "A California garage, near-death, and historic rebirth",
      lead: "Founded in 1976 by Steve Jobs, Steve Wozniak, and Ronald Wayne, Apple invented mainstream PCs, nearly ran out of cash in 1997, then reinvented music, phones, and chips.",
      paragraphs: [
        {
          text: "Jobs' obsessive focus on end-to-end control — hardware + software + retail — became Apple's enduring product DNA.",
          citeIds: ["wiki-apple"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Half a century from Apple II to $112B net income",
      lead: "Under CEO Tim Cook since 2011, Apple scaled supply-chain mastery, Wearables, Apple Silicon, and Services past $100B annually.",
      paragraphs: [
        {
          text: "FY25 (ended Sept 27, 2025) delivered $416.2B total net sales and $112.0B net income.",
          citeIds: ["apple-10k-2025"],
          kind: "disclosed",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "The 'it just works' continuity advantage",
      lead: "AirDrop, iMessage, Handoff, Apple Watch unlock, and iCloud turn individual gadgets into a single cohesive family.",
      paragraphs: [
        {
          text: "Every extra Apple device makes leaving the ecosystem noticeably harder — driving extraordinary retention without loud ads.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Why $109.2B in Services matters so much",
      lead: "Services carry far higher gross margins than physical aluminum-and-glass hardware, pushing FY25 net income to $112.0B (~26.9% net margin).",
      paragraphs: [
        {
          text: "FY25 Mac growth (+12.4%) and Services growth (+13.5%) offset softer Wearables (−3.6%).",
          citeIds: ["apple-10k-2025"],
          kind: "disclosed",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Discipline: saying no to 99 ideas",
      lead: "Apple rarely arrives first in a category — it arrives when silicon, UX, and supply chains can deliver a polished mass product.",
      paragraphs: [
        {
          text: "Owning custom silicon gives Apple unmatched efficiency while shifting geopolitical risk toward advanced Asian foundries.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Privacy, polish, and cohesive defaults",
      lead: "Apple treats privacy and hardware/software harmony as premium differentiators customers gladly pay extra to own.",
      paragraphs: [
        {
          text: "Its toughest challenge is shipping transformative AI experiences without compromising its reputation for simplicity and on-device privacy.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Walled-garden scrutiny and supply-chain geopolitics",
      lead: "The very integration customers love draws fierce antitrust scrutiny from regulators demanding open sideloading and alternative payments.",
      paragraphs: [
        {
          text: "EU Digital Markets Act compliance and U.S. DOJ litigation remain central ongoing risks to Services margins.",
          citeIds: ["apple-10k-2025"],
          kind: "reporting",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Unmatched cash flow facing the AI hardware wave",
      lead: "Whether Apple turns Apple Intelligence into a major upgrade super-cycle while defending Services licensing revenue remains the decade's big watch item.",
      paragraphs: [
        {
          text: "Exact iPhone shipment counts and App Store-only margins remain undisclosed.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Customer & developer perspectives (contextualized)",
    note: "General themes observed globally — qualitative context, not formal polling.",
    items: [
      {
        role: "Everyday User",
        dateContext: "2025–2026",
        summary: "Users praise Apple Silicon battery life, longevity, and seamless ecosystem continuity while critiquing repair/upgrade pricing.",
        citeIds: ["apple-10k-2025"],
      },
      {
        role: "App Developer",
        dateContext: "2024–2026",
        summary: "Developers value iOS revenue monetization per user while debating App Store commissions and review rules.",
        citeIds: ["apple-10k-2025"],
      },
      {
        role: "Enterprise Buyer",
        dateContext: "2025–2026",
        summary: "Modern tech firms increasingly offer MacBook Air/Pro defaults for developer productivity and security.",
        citeIds: ["apple-10k-2025"],
      },
    ],
  },
  sources: [
    {
      id: "apple-10k-2025",
      title: "Apple Inc. FY2025 Form 10-K (ended September 27, 2025)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=320193",
      publishedDate: "2025-10",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Primary source for FY24–FY25 Net Sales ($391.0B / $416.2B), iPhone ($209.6B), Services ($109.2B), Mac, iPad, Wearables, and Net Income ($112.0B).",
    },
    {
      id: "wiki-apple",
      title: "Apple Inc. — Founding, iPhone, Apple Silicon & history",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Apple_Inc.",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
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
      asset: "Ecosystem flow, money flow & FY24–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
