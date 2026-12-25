import type { CompanyBook } from "../types";

export const didiBook: CompanyBook = {
  slug: "didi",
  name: "DiDi",
  editionNumber: "Story 04",
  subtitle:
    "The giant that defeated Uber in China, survived a landmark cybersecurity crackdown, and scaled past 18 billion yearly trips",
  parentRelationship:
    "Publicly traded OTC (Cayman Islands holding company using VIE structure for mainland China operations): DiDi Global Inc. (OTC: DIDIY). Voluntarily delisted ADSs from the NYSE in June 2022 following China's 2021 cybersecurity review.",
  currentStatus:
    "Trading OTC (DIDIY) · RMB 226.7B revenue and RMB 1.0B net profit in FY25; 18.24B core platform transactions",
  founded: "June 2012 in Beijing, China (as Didi Dache)",
  founders: ["Cheng Wei", "Zhang Bo", "Wu Rui"],
  headquarters: "Beijing, China",
  geographies:
    "China (core China Mobility segment across 400+ cities), plus International operations across Latin America (including 99 in Brazil and Mexico), Japan, Australia, and other markets.",
  primaryOffering:
    "China Mobility (express, premier, taxi, hitch, bike/e-bike sharing, auto solutions), International mobility & food delivery (99 / DiDi Food), and autonomous-driving / energy initiatives.",
  oneMinuteSummary:
    "Founded by Cheng Wei in 2012 as a taxi-hailing app in Beijing, DiDi merged with rival Kuaidi Dache (2015) and absorbed Uber China (2016) to dominate the world's largest ride-hailing market. Days after its June 2021 NYSE IPO, Chinese regulators launched a cybersecurity review culminating in an RMB 8.026B fine and NYSE delisting in June 2022. Now trading OTC as DIDIY, DiDi quietly rebuilt into a profitable 18.24B-transaction powerhouse generating RMB 226.7B in FY25 revenue.",
  readingTimeMinutes: 14,
  visual: {
    orbitIndex: 4,
    orbitRadius: 24.0,
    planetSize: 1.54,
    orbitSpeed: 0.021,
    startAngle: 4.35,
    color: "#ff7a18",
    secondaryColor: "#7c2d12",
    tagline: "China's mobility colossus — forged in subsidy wars, tested by regulation, rebuilt at scale.",
    regionLabel: "China & Latin America",
    foundingYear: 2012,
    parentNote: "OTC: DIDIY (delisted NYSE Jun 2022)",
  },
  flowDiagram: {
    title: "How DiDi coordinates China's massive urban transit & international 99 network",
    caption: "Orbitory-created original diagram of DiDi's multi-modal mobility ecosystem.",
    nodes: [
      {
        role: "Customer",
        summary: "Hundreds of millions of riders across China and Latin America.",
        steps: [
          "Books taxi, Express, Premier, carpool/Hitch, or shared e-bike inside one app or mini-program",
          "Pays instantly through Alipay, WeChat Pay, or local cards in LatAm",
          "Accesses EV/safety tools and SOS trip-recording features",
        ],
      },
      {
        role: "Platform",
        summary: "High-throughput dispatch serving 18.24 billion annual core platform transactions (FY25).",
        steps: [
          "Handles tens of millions of daily rides across dense Tier 1–4 Chinese cities",
          "Routes riders across both first-party fleets and aggregated third-party ride partners",
          "Runs autonomous-driving pilot operations and EV charging networks (Xiaoju)",
        ],
      },
      {
        role: "Merchant",
        summary: "Fleet operators, leasing partners, EV charging stations, and LatAm restaurants.",
        steps: [
          "Auto-solutions arm supports vehicle leasing, maintenance, and EV charging",
          "Partner ride-hailing providers feed overflow demand inside China",
          "Restaurants participate in DiDi Food across select LatAm/Japan markets",
        ],
      },
      {
        role: "Courier",
        summary: "Millions of full- and part-time drivers and licensed taxi partners.",
        steps: [
          "Completes passenger trips across standard, premier, or EV fleets",
          "Uses integrated safety verification and fatigue-driving alerts",
          "Receives payouts tied to distance, time, and city incentives",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside DiDi Global",
    caption: "Orbitory-created original diagram distinguishing China Mobility, International, and Other Initiatives (RMB).",
    steps: [
      {
        actor: "Rider",
        action: "Pays fare in RMB / local currency",
        detail: "Base fare + distance/time + tolls/surcharges via WeChat Pay, Alipay, or local cards.",
      },
      {
        actor: "DiDi Global Inc.",
        action: "Recognizes gross/net revenue",
        detail: "In FY25, total revenue hit RMB 226.7B (China Mobility: RMB 201.9B; International: RMB 14.9B; Other Initiatives: RMB 9.8B).",
      },
      {
        actor: "Drivers & Fleet Partners",
        action: "Receive fulfillment earnings",
        detail: "Majority of trip fare flows to drivers; DiDi's principal-model accounting records substantial driver payments inside cost of revenues.",
      },
      {
        actor: "EV & Infrastructure",
        action: "Supports fleet electrification",
        detail: "Charging, leasing, maintenance, and autonomous-driving R&D reinvestments inside Other Initiatives.",
      },
    ],
    definitionsNote:
      "Crucial accounting caveat: DiDi reports under IFRS in Chinese Yuan (RMB) and recognizes China Mobility ride-hailing fares largely on a gross (principal) basis — so its RMB 226.7B headline revenue is NOT directly comparable to Uber's or Grab's net-fee revenue ratios.",
  },
  timeline: [
    {
      date: "2012-06",
      title: "Didi Dache founded in Beijing",
      summary: "Ex-Alibaba manager Cheng Wei launched Didi Dache to connect smartphone users with licensed Beijing taxis.",
      category: "Origin",
      citeIds: ["wiki-didi"],
    },
    {
      date: "2015-02",
      title: "Merged with Kuaidi Dache",
      summary: "After brutal subsidy battles backed by Tencent and Alibaba, rivals merged to create DiDi Chuxing.",
      category: "Acquisition",
      citeIds: ["wiki-didi"],
    },
    {
      date: "2016-08",
      title: "Acquired Uber China",
      summary: "Uber exited China in exchange for a minority stake in DiDi, cementing DiDi's domestic market leadership.",
      category: "Acquisition",
      citeIds: ["wiki-didi"],
    },
    {
      date: "2021-06",
      title: "NYSE IPO ($4.4B) & immediate cybersecurity probe",
      summary: "Listed June 30, 2021 on NYSE; days later, China's Cyberspace Administration (CAC) launched a cybersecurity review and halted new user signups.",
      category: "Funding & Listing",
      citeIds: ["wiki-didi", "scmp-didi-fine"],
    },
    {
      date: "2022-06",
      title: "Delisted from NYSE; moved to OTC (DIDIY)",
      summary: "Voluntarily delisted ADSs from the New York Stock Exchange in June 2022; followed in July 2022 by an RMB 8.026B (~$1.2B) CAC data-security fine.",
      category: "Regulation & Labor",
      citeIds: ["scmp-didi-fine", "didi-20f-2025"],
    },
    {
      date: "2023–2024",
      title: "Apps restored & return to annual profit",
      summary: "Following remediation, app-store registrations reopened in early 2023. FY24 revenue hit RMB 206.8B with RMB 1,275M net profit.",
      category: "Market",
      citeIds: ["didi-20f-2025"],
    },
    {
      date: "2025",
      title: "FY25 hits RMB 226.7B revenue & 18.24B transactions",
      summary: "China Mobility delivered RMB 201.9B (+8.7% YoY) and International surged 35% to RMB 14.9B; net profit was RMB 1,005M amid heavy international investment.",
      category: "Market",
      citeIds: ["didi-20f-2025"],
    },
  ],
  growthSeries: {
    title: "DiDi Global Total Revenue & China Mobility (FY23–FY25)",
    subtitle: "Disclosed annual Form 20-F figures · RMB billion",
    currency: "RMB billion",
    unit: "billion",
    periodNote: "Calendar years ending December 31 from DiDi Global Inc. Form 20-F disclosures.",
    sourceNote: "DiDi Global Inc. SEC Form 20-F (FY23–FY25).",
    citeIds: ["didi-20f-2025"],
    primaryLabel: "Total Revenue (RMB B)",
    primaryPoints: [
      { period: "FY23", value: 192.4 },
      { period: "FY24", value: 206.8 },
      { period: "FY25", value: 226.7 },
    ],
    secondaryLabel: "China Mobility Revenue (RMB B)",
    secondaryPoints: [
      { period: "FY23", value: 175.0 },
      { period: "FY24", value: 185.7 },
      { period: "FY25", value: 201.9 },
    ],
    caveat: "DiDi recognizes many China Mobility trips on a gross (principal) basis in RMB — do NOT compare RMB 226.7B directly with Uber's net revenue or USD bars.",
  },
  strategicBets: [
    {
      title: "Winning China via mergers (Kuaidi & Uber China)",
      when: "2015–2016",
      bet: "Merge with top domestic rival and outlast Uber locally rather than fighting forever.",
      whyItMadeSense:
        "Three-way subsidy wars burned billions per year across the exact same drivers and riders.",
      outcome:
        "Created the undisputed Chinese leader powering 13.7B+ annual domestic core transactions in FY25.",
      tradeoff:
        "Invoked intense domestic antitrust and regulatory scrutiny over data and pricing power.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-didi", "didi-20f-2025"],
    },
    {
      title: "Latin America & global diversification (99 in Brazil)",
      when: "2018–present",
      bet: "Invest profits from China into Brazil (99), Mexico, and other growth markets.",
      whyItMadeSense:
        "Reduces dependence on China while exporting high-density dispatch and safety engineering.",
      outcome:
        "International revenue nearly doubled from RMB 7.8B (FY23) to RMB 14.9B (FY25, 4.5B transactions).",
      tradeoff:
        "Heavy international expansion investment weighed on FY25 operating income (~RMB 3.6B operating loss reported).",
      analysisLabel: "Mixed outcome",
      citeIds: ["didi-20f-2025"],
    },
    {
      title: "EV infrastructure & autonomous driving",
      when: "2018–present",
      bet: "Integrate EV leasing, charging (Xiaoju), and robotaxi R&D directly inside the mobility network.",
      whyItMadeSense:
        "China leads global EV adoption, lowering per-kilometer driver energy cost.",
      outcome:
        "Built one of China's largest EV ride-hailing fleets while funding ongoing autonomy pilots.",
      tradeoff:
        "Capital-intensive R&D competing against well-funded domestic tech giants.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["didi-20f-2025"],
    },
  ],
  criticisms: [
    {
      theme: "2021 cybersecurity crisis & RMB 8.026B fine",
      period: "Historic",
      summary:
        "Proceeding with its June 2021 NYSE IPO amid Beijing data-security concerns triggered a 1.5-year new-user ban, NYSE delisting (June 2022), and an RMB 8.026B (~$1.2B) penalty from the CAC.",
      companyResponse:
        "DiDi paid the penalty, overhauled data-security governance, complied with regulatory remediation, and resumed normal domestic operations in 2023.",
      citeIds: ["scmp-didi-fine", "didi-20f-2025"],
    },
    {
      theme: "Passenger safety incidents (2018) & regulatory oversight",
      period: "Historic",
      summary:
        "High-profile 2018 safety incidents in its Hitch carpooling service forced a temporary shutdown and comprehensive safety overhaul.",
      companyResponse:
        "Rebuilt Hitch and core rides with mandatory identity checks, in-trip audio recording options, and 24/7 safety teams.",
      citeIds: ["wiki-didi"],
    },
    {
      theme: "Domestic aggregation competition & VIE structure",
      period: "Ongoing",
      summary:
        "Aggregators like AutoNavi (Amap) and Meituan chip away at exclusive rider habits, while foreign OTC (DIDIY) shareholders own shares in a Cayman holding company using a VIE structure rather than direct domestic equity.",
      companyResponse:
        "DiDi discloses VIE risks extensively in its annual SEC Form 20-F filings.",
      citeIds: ["didi-20f-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "Core Platform Transactions",
      shortLabel: "Annual trip/order count",
      plainDefinition: "Total completed rides and core transactions across China Mobility and International.",
      formula: "China Mobility transactions + International transactions",
      workedExample: "Illustrative: 18.24B yearly transactions ≈ 50 million trips every single day.",
      decisionUse: "Purest measure of physical urban demand independent of currency or accounting basis.",
      caveat: "Combines both short China rides and international mobility/food trips.",
      companyObservedValue: "18.24 billion (13.74B China; 4.51B International)",
      companyObservedPeriod: "FY2025",
      valueStatus: "Disclosed",
      citeIds: ["didi-20f-2025"],
    },
    {
      term: "Total Revenues (Principal Basis)",
      shortLabel: "IFRS top line (RMB)",
      plainDefinition: "Recognized revenue in Chinese Yuan across China Mobility, International, and Other Initiatives.",
      formula: "China Mobility + International + Other Initiatives",
      workedExample: "Illustrative: 201.9 + 14.9 + 9.8 ≈ RMB 226.7B.",
      decisionUse: "Tracks growth across segments year-over-year on the same accounting rule.",
      caveat: "Do NOT compare raw RMB revenue directly against Uber/Lyft/Grab net-take-rate revenue.",
      companyObservedValue: "RMB 226,701 million (+9.6% YoY)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["didi-20f-2025"],
    },
    {
      term: "Net Income (Profit for the Year)",
      shortLabel: "Bottom-line profit",
      plainDefinition: "Consolidated net profit after operating costs, investments, taxes, and other items.",
      formula: "Revenues − Cost of revenues − Operating expenses +/− Other/tax items",
      workedExample: "Illustrative: RMB 1,005M on RMB 226.7B revenue ≈ 0.44% net margin.",
      decisionUse: "Shows DiDi remains net profitable while investing heavily in international markets.",
      caveat: "Non-operating income/tax items lifted net profit above operating income in FY25.",
      companyObservedValue: "RMB 1,005 million (FY24: RMB 1,275M)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["didi-20f-2025"],
    },
    {
      term: "City-Level Driver Earnings & CAC",
      shortLabel: "Private unit economics",
      plainDefinition: "Exact acquisition cost per rider and net hourly earnings per city.",
      formula: "CAC = Acquisition spend ÷ New riders",
      workedExample: "Illustrative only: Super-app mini-programs (WeChat/Alipay) lower cold-start acquisition cost.",
      decisionUse: "Guides promotional budgets against domestic aggregators.",
      caveat: "Not publicly broken out by city in DiDi's filings.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The sheer-scale champion of global ride-hailing",
      lead: "With 18.24 billion annual core transactions in FY25, DiDi handles more trips than Uber's entire global platform — yet trades quietly over-the-counter as DIDIY.",
      paragraphs: [
        {
          text: "Founded in Beijing in 2012, DiDi beat both domestic rival Kuaidi and Uber China to dominate Chinese urban transit. Its post-2021 cybersecurity crisis remains one of the most consequential regulatory case studies in modern tech history.",
          citeIds: ["wiki-didi", "scmp-didi-fine"],
          kind: "reporting",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Taxi hailing in Beijing's winter gridlock",
      lead: "Cheng Wei left Alibaba in 2012 to launch Didi Dache — starting with licensed Beijing taxis before expanding to private cars.",
      paragraphs: [
        {
          text: "By integrating with WeChat Pay (Tencent backing) while rival Kuaidi paired with Alipay (Alibaba backing), the two apps turned city commuting into China's decisive mobile-payments battleground.",
          citeIds: ["wiki-didi"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Consolidation, delisting, and quiet recovery",
      lead: "Few companies have endured a forced app-store freeze and an $1.2B fine — and emerged processing 50 million trips a day.",
      paragraphs: [
        {
          text: "Following its June 2022 NYSE delisting and July 2022 CAC settlement, DiDi rebuilt steady growth across China Mobility (RMB 201.9B in FY25) and accelerated International expansion (RMB 14.9B, +35% YoY).",
          citeIds: ["didi-20f-2025", "scmp-didi-fine"],
          kind: "disclosed",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Extreme throughput inside super-app ecosystems",
      lead: "DiDi operates both its standalone app and lightweight mini-programs embedded inside WeChat and Alipay.",
      paragraphs: [
        {
          text: "In China, riders seamlessly move between taxis, Express cars, Premier fleets, Hitch carpooling, and e-bikes; in Latin America, the 99 and DiDi brands localize both ride-hailing and food delivery.",
          citeIds: ["didi-20f-2025"],
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Reading DiDi's gross revenue accurately",
      lead: "Principal accounting makes DiDi's top line look huge relative to Uber — always compare trips and margins, not raw revenue.",
      paragraphs: [
        {
          text: "In FY25, DiDi earned RMB 1,005M in net profit on RMB 226.7B in revenue while absorbing international growth investments.",
          citeIds: ["didi-20f-2025"],
          kind: "disclosed",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Defending China while building a second engine abroad",
      lead: "International markets (4.5B annual transactions in FY25) give DiDi growth outside a mature domestic market.",
      paragraphs: [
        {
          text: "Paired with EV charging infrastructure and autonomous driving R&D, DiDi is positioning its fleet for lower long-run per-kilometer costs.",
          citeIds: ["didi-20f-2025"],
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Designing trust and dispatch at 50M trips a day",
      lead: "At DiDi's scale, small safety or dispatch improvements touch millions of daily commutes.",
      paragraphs: [
        {
          text: "After its 2018 safety crisis, DiDi turned safety features (driver verification, real-time audio protection, fatigue alerts) into non-negotiable core infrastructure rather than optional add-ons.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Sovereign data law, safety accountability, and VIE risk",
      lead: "DiDi's story underscores that regulatory license is a core product constraint — especially for location-data platforms.",
      paragraphs: [
        {
          text: "Because ride-hailing platforms map millions of real-time civilian journeys, national data-security agencies treat them as critical infrastructure.",
          citeIds: ["scmp-didi-fine"],
          kind: "analysis",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Profitable, resilient, and still OTC",
      lead: "Whether and when DiDi pursues a Hong Kong relisting remains an open market question.",
      paragraphs: [
        {
          text: "Entering 2026, DiDi operates quietly at unmatched transaction scale (18.24B annual core trips) while balancing domestic aggregator competition against profitable international expansion.",
          citeIds: ["didi-20f-2025"],
          kind: "analysis",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Rider & driver perspectives (contextualized)",
    note: "General themes observed across China and Latin America — anecdotal context, not statistical surveys.",
    items: [
      {
        role: "Customer",
        dateContext: "2023–2025",
        summary: "Chinese riders appreciate ultra-fast ETAs and wide EV fleets, frequently comparing prices inside multi-provider map aggregators.",
        citeIds: ["wiki-didi"],
      },
      {
        role: "Courier / Rider",
        dateContext: "2023–2025",
        summary: "Drivers note electric vehicles cut daily energy bills, while tighter domestic fare competition keeps per-trip margins competitive.",
        citeIds: ["didi-20f-2025"],
      },
      {
        role: "Merchant / Restaurant",
        dateContext: "2024–2025",
        summary: "In Brazil and Mexico, local restaurants and fleets view DiDi/99 as a crucial price challenger to Uber and iFood.",
        citeIds: ["didi-20f-2025"],
      },
    ],
  },
  sources: [
    {
      id: "didi-20f-2025",
      title: "DiDi Global Inc. FY2025 Form 20-F & Annual Results",
      publisher: "U.S. SEC / DiDi Global Inc.",
      url: "https://www.sec.gov/edgar/browse/?CIK=1854545",
      publishedDate: "2026-04",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Primary source for FY23–FY25 revenues (RMB 192.4B / 206.8B / 226.7B), segment breakdown, net income, and 18.24B core platform transactions.",
    },
    {
      id: "scmp-didi-fine",
      title: "China fines Didi Global 8.026 billion yuan for cybersecurity violations",
      publisher: "South China Morning Post",
      url: "https://www.scmp.com/",
      publishedDate: "2022-07-21",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
      note: "Documented CAC penalty following the 2021 cybersecurity review and June 2022 NYSE delisting.",
    },
    {
      id: "wiki-didi",
      title: "DiDi — Corporate history, Kuaidi & Uber China mergers",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/DiDi",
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
