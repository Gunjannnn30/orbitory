import type { CompanyBook } from "../types";

export const lyftBook: CompanyBook = {
  slug: "lyft",
  name: "Lyft",
  editionNumber: "Story 02",
  subtitle:
    "From college carpooling (Zimride) to North America's #2 rideshare — and its 2025 European leap via FreeNow",
  parentRelationship:
    "Independent publicly listed company: Lyft, Inc. (NASDAQ: LYFT; IPO March 29, 2019). Acquired European taxi & multi-mobility app FreeNow from BMW Group and Mercedes-Benz Mobility (completed July 31, 2025, ~€175M cash).",
  currentStatus:
    "Publicly listed (NASDAQ: LYFT) · First full-year GAAP profit in FY24 ($22.8M); $18.5B Gross Bookings in FY25",
  founded: "2007 (as Zimride); Lyft rideshare launched May 2012 in San Francisco",
  founders: ["Logan Green", "John Zimmer"],
  headquarters: "San Francisco, California, United States",
  geographies:
    "United States and Canada, plus 9 European countries (150+ cities) following the July 2025 acquisition of FreeNow (UK, Germany, Spain, Italy, France, Ireland, Greece, Poland, Austria).",
  primaryOffering:
    "Passenger ride-hailing, Lyft Pink membership, airport reservations, Women+ Connect, North American bike/scooter fleets (Bay Wheels, Citi Bike operator), and FreeNow European taxi/mobility.",
  oneMinuteSummary:
    "Lyft started as Zimride, a long-distance college carpooling board founded by Logan Green and John Zimmer in 2007, before pivoting in 2012 into pink-mustache peer-to-peer rides inside San Francisco. Always the smaller, focused challenger to Uber without a food-delivery arm, Lyft reset under CEO David Risher in 2023, achieved its first full-year GAAP net profit in FY24 ($22.8M), crossed $18.5B Gross Bookings in FY25, and went global for the first time by acquiring FreeNow in July 2025.",
  readingTimeMinutes: 13,
  visual: {
    orbitIndex: 2,
    orbitRadius: 14.2,
    planetSize: 1.38,
    orbitSpeed: 0.035,
    startAngle: 1.85,
    color: "#ff00bf",
    secondaryColor: "#701a75",
    tagline: "North America's focused #2 challenger that finally crossed into Europe via FreeNow.",
    regionLabel: "North America & Europe",
    foundingYear: 2012,
    parentNote: "Acquired FreeNow (Jul 2025)",
  },
  flowDiagram: {
    title: "How Lyft's focused rideshare & FreeNow taxi network operate",
    caption: "Orbitory-created original diagram of Lyft's pure-play mobility marketplace.",
    nodes: [
      {
        role: "Customer",
        summary: "Riders across U.S./Canada cities plus European travelers roaming onto FreeNow.",
        steps: [
          "Chooses ride tier (Standard, Extra Comfort, Black, Priority Pickup, or Women+ Connect)",
          "Optionally uses Lyft Pink benefits or integrated bikeshare docks",
          "Views upfront fare and Price Lock commute predictability",
        ],
      },
      {
        role: "Platform",
        summary: "Focuses exclusively on mobility dispatch, insurance, and retention without food delivery.",
        steps: [
          "Optimizes ETAs and driver matching in core urban and airport corridors",
          "Runs Lyft Media in-app ads and corporate commute partnerships",
          "Connects North American Lyft accounts with FreeNow across 150+ European cities",
        ],
      },
      {
        role: "Merchant",
        summary: "City transit partners, bike-share sponsors, advertisers, and European taxi fleets.",
        steps: [
          "Municipalities partner with Lyft Urban Solutions on bikeshare docks",
          "Advertisers buy contextual commute placements via Lyft Media",
          "Licensed European taxi operators receive bookings via FreeNow",
        ],
      },
      {
        role: "Courier",
        summary: "Drivers earning via Lyft's earnings commitment (70% weekly share after external fees).",
        steps: [
          "Sees upfront earnings details and driver destination filters",
          "Protected by Lyft's 70% weekly driver-earnings commitment policy",
          "Collects payout + 100% of rider tips",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Lyft's mobility marketplace",
    caption: "Orbitory-created original diagram comparing Gross Bookings, revenue, and driver/insurance flows.",
    steps: [
      {
        actor: "Rider",
        action: "Pays trip fare",
        detail: "Upfront fare + taxes/tolls + airport/regulatory fees + optional tip.",
      },
      {
        actor: "Lyft, Inc.",
        action: "Recognizes platform revenue",
        detail: "In FY25, Lyft recorded $6.32B in revenue on $18.5B in Gross Bookings (revenue net of driver incentives and $168M in legal/tax/regulatory reserve impacts).",
      },
      {
        actor: "Drivers",
        action: "Receive fare share & tips",
        detail: "Trip earnings backed by Lyft's 70% weekly earnings commitment (after external fees) plus 100% of passenger tips.",
      },
      {
        actor: "Insurance & Transit",
        action: "Receive statutory pass-throughs",
        detail: "Commercial auto liability insurance reserves, city surcharges, and airport fees.",
      },
    ],
    definitionsNote:
      "Note: FY25 GAAP Net Income ($2.84B) included a large one-time non-cash tax valuation allowance release — always read Adjusted EBITDA ($528.8M) and Free Cash Flow ($1.12B) alongside GAAP net income to judge core operating profitability.",
  },
  timeline: [
    {
      date: "2007",
      title: "Zimride founded for college carpooling",
      summary: "Logan Green and John Zimmer launched Zimride to match students sharing long-distance road trips.",
      category: "Origin",
      citeIds: ["wiki-lyft"],
    },
    {
      date: "2012-05",
      title: "Lyft short-distance rideshare launches in San Francisco",
      summary: "Introduced friendly, community-oriented peer rides marked by iconic pink car mustaches.",
      category: "Product",
      citeIds: ["wiki-lyft"],
    },
    {
      date: "2019-03",
      title: "IPO on Nasdaq ahead of Uber",
      summary: "Listed March 29, 2019 under ticker LYFT, beating rival Uber to the public market by six weeks.",
      category: "Funding & Listing",
      citeIds: ["lyft-sec-filings", "wiki-lyft"],
    },
    {
      date: "2023-04",
      title: "David Risher succeeds founders as CEO",
      summary: "Former Amazon executive David Risher took over to cut costs, sharpen pricing competitiveness, and improve rider/driver reliability.",
      category: "Market",
      citeIds: ["lyft-sec-filings", "wiki-lyft"],
    },
    {
      date: "2024",
      title: "First full year of GAAP profitability",
      summary: "FY24 delivered $16.1B Gross Bookings, $5.79B revenue, 828M rides, and $22.8M GAAP net income.",
      category: "Market",
      citeIds: ["lyft-sec-filings"],
    },
    {
      date: "2025-07",
      title: "Completed FreeNow acquisition (€175M cash)",
      summary: "Closed July 31, 2025 from BMW Group & Mercedes-Benz Mobility, expanding into 9 European countries and 150+ cities.",
      category: "Acquisition",
      citeIds: ["lyft-sec-filings", "wiki-lyft"],
    },
    {
      date: "2025",
      title: "FY25 reaches $18.5B GB, 945.5M rides & $528.8M Adj. EBITDA",
      summary: "Active annual riders hit 51.3M and Free Cash Flow reached $1.12B; GAAP net income of $2.84B reflected a non-cash deferred tax valuation release.",
      category: "Market",
      citeIds: ["lyft-sec-filings"],
    },
  ],
  growthSeries: {
    title: "Lyft Gross Bookings & Revenue (FY23–FY25)",
    subtitle: "Disclosed annual SEC Form 10-K figures · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Calendar years ending December 31 from Lyft, Inc. SEC Form 10-K disclosures.",
    sourceNote: "Lyft, Inc. SEC Form 10-K / EDGAR filings (FY23–FY25).",
    citeIds: ["lyft-sec-filings"],
    primaryLabel: "Gross Bookings ($B)",
    primaryPoints: [
      { period: "FY23", value: 13.8 },
      { period: "FY24", value: 16.1 },
      { period: "FY25", value: 18.5 },
    ],
    secondaryLabel: "Revenue ($B)",
    secondaryPoints: [
      { period: "FY23", value: 4.4 },
      { period: "FY24", value: 5.79 },
      { period: "FY25", value: 6.32 },
    ],
    caveat: "FY25 revenue includes a $168M net adjustment from legal, tax, and regulatory reserve changes and settlements.",
  },
  strategicBets: [
    {
      title: "Pure-play mobility focus (no food delivery)",
      when: "2015–present",
      bet: "Refuse to build a food-delivery marketplace like Uber Eats and focus strictly on moving people.",
      whyItMadeSense:
        "Competing head-to-head against Uber on both rides and food would have doubled cash burn with weaker scale.",
      outcome:
        "Cleaner cost structure and sharp operational turnaround in FY24–FY25, though without Uber's cross-platform super-app LTV.",
      tradeoff:
        "Less driver utilization smoothing between commute peaks and meal hours compared with Uber.",
      analysisLabel: "Mixed outcome",
      citeIds: ["lyft-sec-filings"],
    },
    {
      title: "Price Lock, Women+ Connect & driver earnings trust",
      when: "2023–2025",
      bet: "Differentiate on rider predictability and driver fairness rather than deep discount wars.",
      whyItMadeSense:
        "As the #2 app, matching ETAs and earning trust converts price-sensitive commuters without destroying margins.",
      outcome:
        "Rides climbed from 828M (FY24) to 945.5M (FY25) and annual active riders reached 51.3M.",
      tradeoff:
        "Features like Price Lock and earnings guarantees can be quickly copied by larger rivals.",
      analysisLabel: "Observed outcome",
      citeIds: ["lyft-sec-filings"],
    },
    {
      title: "Going international with FreeNow (€175M)",
      when: "2025",
      bet: "Acquire BMW/Mercedes' European taxi app rather than building European supply from scratch.",
      whyItMadeSense:
        "At ~€175M for ~€1B in annualized Gross Bookings, FreeNow offered instant access to 150+ regulated European cities.",
      outcome:
        "Closed July 31, 2025, enabling cross-Atlantic roaming between Lyft and FreeNow.",
      tradeoff:
        "Integration risk and intense European competition against Uber and Bolt.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["lyft-sec-filings", "wiki-lyft"],
    },
  ],
  criticisms: [
    {
      theme: "Structural scale gap vs. Uber",
      period: "Ongoing",
      summary:
        "Lyft's $18.5B FY25 Gross Bookings are roughly one-fifth of Uber's Mobility segment ($97.5B), creating persistent disadvantages in marketing efficiency and driver supply density in smaller cities.",
      companyResponse:
        "Lyft emphasizes disciplined North American execution, product differentiation, and capital-efficient European expansion via FreeNow.",
      citeIds: ["lyft-sec-filings", "uber-10k-2025"],
    },
    {
      theme: "Insurance reserve volatility & gig-worker rules",
      period: "Ongoing",
      summary:
        "Auto insurance liabilities and state-level driver-minimum-pay laws (e.g., NYC, Massachusetts) create recurring reserve swings that depress GAAP revenue.",
      companyResponse:
        "Lyft publishes detailed risk disclosures and advocates balanced legislative frameworks similar to Prop 22.",
      citeIds: ["lyft-sec-filings"],
    },
  ],
  metricsChapter: [
    {
      term: "Gross Bookings",
      shortLabel: "Total rider spend",
      plainDefinition: "Total amount invoiced to riders across rides and bikeshare (excluding tips).",
      formula: "Sum of trip fares + regulatory/airport fees + bike/scooter rentals (excl. tips)",
      workedExample: "Illustrative: 945.5M rides × ~$19.57 average booking ≈ $18.5B.",
      decisionUse: "Measures overall consumer demand across the platform.",
      caveat: "Not revenue — most of the fare goes to drivers and insurance.",
      companyObservedValue: "$18.5B (+15% YoY)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["lyft-sec-filings"],
    },
    {
      term: "Active Riders (Annual)",
      shortLabel: "Unique paying riders",
      plainDefinition: "Unique riders who take at least one ride during the 12-month period.",
      formula: "Distinct rider accounts with >= 1 completed ride in FY",
      workedExample: "Illustrative: 51.3M annual riders averaging ~18.4 rides/year = ~945M rides.",
      decisionUse: "Tracks top-of-funnel reach and brand relevance.",
      caveat: "Quarterly Active Riders (29.2M in Q4 2025) cannot be summed across four quarters.",
      companyObservedValue: "51.3 million annual (29.2M in Q4 2025)",
      companyObservedPeriod: "FY2025",
      valueStatus: "Disclosed",
      citeIds: ["lyft-sec-filings"],
    },
    {
      term: "Adjusted EBITDA & Free Cash Flow",
      shortLabel: "Cash profitability",
      plainDefinition: "Operating earnings before non-cash charges, stock comp, and one-off reserves, plus actual cash left after capex.",
      formula: "FCF = Operating Cash Flow − Capital Expenditures",
      workedExample: "Illustrative: Always pair FCF with GAAP net income when non-cash tax credits appear.",
      decisionUse: "Cleanest indicator of Lyft's underlying earnings power in FY25.",
      caveat: "Do not mistake FY25's $2.84B GAAP net income (tax valuation release) for recurring cash profit.",
      companyObservedValue: "$528.8M Adj. EBITDA; $1.12B FCF",
      companyObservedPeriod: "FY2025",
      valueStatus: "Disclosed",
      citeIds: ["lyft-sec-filings"],
    },
    {
      term: "Rider CAC & Driver Churn",
      shortLabel: "Internal retention",
      plainDefinition: "Cost to acquire one new rider and monthly turnover of active drivers.",
      formula: "CAC = Acquisition spend ÷ New riders",
      workedExample: "Illustrative only: Lowering driver churn improves ETAs faster than discounting fares.",
      decisionUse: "Guides incentive allocation between riders and drivers.",
      caveat: "Not broken out publicly in Lyft's SEC filings.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The focused challenger that kept Uber honest",
      lead: "Without food delivery or freight, Lyft built a $18.5B North American mobility business — and in 2025 stepped into Europe with FreeNow.",
      paragraphs: [
        {
          text: "For product managers, Lyft is a fascinating counter-case to Uber: what happens when a #2 marketplace chooses simplicity, pure-play mobility, and price/trust differentiation instead of super-app breadth?",
          kind: "analysis",
        },
        {
          text: "Under CEO David Risher, Lyft swung to its first full-year GAAP net profit in FY24 ($22.8M) and followed with 945.5 million rides, $528.8M Adjusted EBITDA, and $1.12B in Free Cash Flow in FY25.",
          citeIds: ["lyft-sec-filings"],
          kind: "disclosed",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "From campus carpooling boards to pink mustaches",
      lead: "Before Lyft existed, Logan Green and John Zimmer built Zimride to help college students share long-distance rides.",
      paragraphs: [
        {
          text: "Watching Uber succeed with short urban trips, the duo pivoted in May 2012 to peer-to-peer city rides under the name Lyft — leaning into warm community branding (riders sat in the front seat) and fuzzy pink dashboard mustaches to differentiate from Uber's sleek black cars.",
          citeIds: ["wiki-lyft"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "IPO sprint, turnaround, and European expansion",
      lead: "Lyft beat Uber to Wall Street in March 2019, weathered pandemic lows, reset leadership in 2023, and acquired FreeNow in July 2025.",
      paragraphs: [
        {
          text: "The 2023 leadership handoff from co-founders to board member David Risher marked a decisive operational shift toward cost discipline, competitive ETAs, and transparent driver pay commitments.",
          citeIds: ["lyft-sec-filings", "wiki-lyft"],
          kind: "reporting",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Predictable commutes and cross-Atlantic roaming",
      lead: "Instead of adding takeout menus, Lyft doubled down on rider trust features and bikeshare integration.",
      paragraphs: [
        {
          text: "Features like Women+ Connect (matching women and nonbinary riders/drivers), Price Lock (capping daily commute fares), and FreeNow roaming turn everyday transit reliability into a retention wedge.",
          citeIds: ["lyft-sec-filings"],
          kind: "disclosed",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Reading Lyft's revenue and one-time FY25 tax boost carefully",
      lead: "Always separate recurring cash flow from non-cash accounting items.",
      paragraphs: [
        {
          text: "In FY25, Lyft's $2.84B GAAP net income was heavily lifted by releasing a deferred tax asset valuation allowance — a positive signal of expected profitability, but not $2.84B of annual ride profit. Adjusted EBITDA ($528.8M) and Free Cash Flow ($1.12B) better reflect ongoing operations.",
          citeIds: ["lyft-sec-filings"],
          kind: "disclosed",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Focused execution vs. super-app scale",
      lead: "Choosing what NOT to build kept Lyft alive — and FreeNow finally reopened geographic growth.",
      paragraphs: [
        {
          text: "Acquiring FreeNow for roughly €175M gave Lyft a capital-light beachhead across 9 European countries without burning billions on rider acquisition promos.",
          citeIds: ["lyft-sec-filings"],
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "How a #2 marketplace wins repeat riders",
      lead: "When riders have both Uber and Lyft installed, every extra second of wait time or $2 fare gap flips the order.",
      paragraphs: [
        {
          text: "Lyft's strongest PM insight after 2023 was eliminating 'regret moments': unpredictable commute surges (Price Lock), driver cancellation frustration, and opacity around how fares split with drivers.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Scale disadvantages and insurance reserve risk",
      lead: "Operating largely inside two mature countries leaves Lyft exposed to U.S. auto-insurance and state-law volatility.",
      paragraphs: [
        {
          text: "Lyft's FY25 revenue reflected $168M in net impacts from legal, tax, and regulatory reserve adjustments, highlighting the ongoing cost of operating regulated passenger fleets across U.S. states.",
          citeIds: ["lyft-sec-filings"],
          kind: "disclosed",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Profitable, globalizing, and preparing for autonomous partnerships",
      lead: "Can Lyft turn FreeNow's European taxi footprint into durable growth against Uber and Bolt?",
      paragraphs: [
        {
          text: "With $1.12B in FY25 Free Cash Flow and FreeNow integrated across 150+ European cities, Lyft enters 2026 on stronger footing than at any point since its 2019 IPO — though autonomous fleet economics remain an industry-wide unknown.",
          citeIds: ["lyft-sec-filings"],
          kind: "analysis",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Rider & driver perspectives (contextualized)",
    note: "Recurring themes from public driver/rider discussions — anecdotal context, not statistical surveys.",
    items: [
      {
        role: "Customer",
        dateContext: "2024–2025",
        summary: "Price-comparing riders frequently toggle between Uber and Lyft, praising Price Lock and Women+ Connect when available.",
        citeIds: ["wiki-lyft"],
      },
      {
        role: "Courier / Rider",
        dateContext: "2024–2025",
        summary: "Drivers note that Lyft's 70% weekly earnings commitment improved transparency, though many still dual-app with Uber to maximize hourly utilization.",
        citeIds: ["lyft-sec-filings"],
      },
      {
        role: "Merchant / Restaurant",
        dateContext: "2025",
        summary: "Licensed European taxi partners view FreeNow integration as a bridge to high-spending North American travelers.",
        citeIds: ["lyft-sec-filings"],
      },
    ],
  },
  sources: [
    {
      id: "lyft-sec-filings",
      title: "Lyft, Inc. SEC Filings & Form 10-K (EDGAR / Investor Relations)",
      publisher: "Lyft, Inc. / U.S. SEC",
      url: "https://investor.lyft.com/financials/sec-filings/default.aspx",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Primary source for FY23–FY25 Gross Bookings, Revenue, rides, active riders, Adjusted EBITDA, FCF, GAAP net income, and FreeNow acquisition terms.",
    },
    {
      id: "lyft-sec-edgar",
      title: "Lyft, Inc. EDGAR Company Filings (CIK 0001759509)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1759509",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
    },
    {
      id: "uber-10k-2025",
      title: "Uber Technologies, Inc. FY2025 Form 10-K (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1543151",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Referenced solely for scale comparison of Uber Mobility Gross Bookings ($97.5B) vs. Lyft ($18.5B).",
    },
    {
      id: "wiki-lyft",
      title: "Lyft — Founding, IPO & FreeNow overview",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Lyft",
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
      asset: "Marketplace flow, money flow & FY23–FY25 growth chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
