import type { CompanyBook } from "../types";

export const grabBook: CompanyBook = {
  slug: "grab",
  name: "Grab",
  editionNumber: "Book III",
  subtitle:
    "From a Harvard Business School taxi-safety project in Malaysia to Southeast Asia's everyday super-app",
  parentRelationship:
    "Independent publicly listed company: Grab Holdings Limited (NASDAQ: GRAB; listed December 2, 2021 via SPAC merger with Altimeter Growth Corp.). Uber holds a minority equity stake from the March 2018 Southeast Asia transaction.",
  currentStatus:
    "Publicly listed (NASDAQ: GRAB) · $3.37B revenue and $500M Adjusted EBITDA in FY25",
  founded: "June 2012 in Kuala Lumpur, Malaysia (as MyTeksi); HQ relocated to Singapore in 2014",
  founders: ["Anthony Tan", "Tan Hooi Ling"],
  headquarters: "Singapore",
  geographies:
    "8 Southeast Asian countries (700+ cities): Singapore, Malaysia, Indonesia, Thailand, Vietnam, Philippines, Cambodia, and Myanmar.",
  primaryOffering:
    "Everyday super-app spanning Mobility (cars, motorbikes, taxis), Deliveries (GrabFood, GrabMart), and Digital Financial Services (GrabPay, GXS/GXBank digital banks, lending, insurance).",
  oneMinuteSummary:
    "Born in 2012 as MyTeksi when Harvard classmates Anthony Tan and Tan Hooi Ling wanted safer taxi rides in Malaysia, Grab moved its headquarters to Singapore, localized fiercely across cash-heavy Southeast Asian cities, acquired Uber's regional operations in March 2018, and listed on Nasdaq via a landmark SPAC in December 2021. By FY25, Grab reached $3.37B in group revenue ($1.22B Mobility revenue), $500M Adjusted EBITDA, and over 50 million Monthly Transacting Users.",
  readingTimeMinutes: 14,
  visual: {
    orbitIndex: 3,
    orbitRadius: 19.2,
    planetSize: 1.48,
    orbitSpeed: 0.027,
    startAngle: 3.15,
    color: "#00b14f",
    secondaryColor: "#065f46",
    tagline: "Southeast Asia's hyper-local super-app uniting rides, food, and digital banking.",
    regionLabel: "Southeast Asia (8 countries)",
    foundingYear: 2012,
    parentNote: "Public (NASDAQ: GRAB) · Uber minority stake",
  },
  flowDiagram: {
    title: "How Grab ties Mobility, Deliveries, and Digital Banking into one flywheel",
    caption: "Orbitory-created original diagram of Grab's Southeast Asian super-app architecture.",
    nodes: [
      {
        role: "Customer",
        summary: "Over 50M Monthly Transacting Users moving between cashless rides, food, and wallets.",
        steps: [
          "Books car, motorbike (GrabBike), taxi, or airport ride in one app",
          "Pays via cash (early wedge), GrabPay wallet, cards, or GrabUnlimited perks",
          "Cross-uses GrabFood, GrabMart, and GXS/GXBank digital savings",
        ],
      },
      {
        role: "Platform",
        summary: "Deeply localized pricing, mapping (GrabMaps), and lending across 8 diverse countries.",
        steps: [
          "Uses proprietary GrabMaps built from driver telemetry for dense alleys/lanes",
          "Matches multi-modal fleets (cars + motorbikes) for peak traffic efficiency",
          "Scores credit risk for driver/merchant micro-loans using transaction data",
        ],
      },
      {
        role: "Merchant",
        summary: "Local restaurants, hawker stalls, grocers, and retail shops.",
        steps: [
          "Accepts food/mart orders and digital wallet payments",
          "Buys sponsored ads inside Grab's high-frequency discovery feed",
          "Accesses working-capital financing via GrabFin",
        ],
      },
      {
        role: "Courier",
        summary: "Driver- and delivery-partners across 2-wheel and 4-wheel fleets.",
        steps: [
          "Switches seamlessly between GrabCar/GrabBike rides and food/parcel orders",
          "Uses cash-friendly payout options and GrabFin vehicle financing/insurance",
          "Receives trip payouts, incentives, and customer tips",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom across Grab's super-app",
    caption: "Orbitory-created original diagram highlighting Grab's Mobility + Deliveries + Financial Services mix.",
    steps: [
      {
        actor: "Rider / Consumer",
        action: "Pays fare or basket",
        detail: "Upfront fare or food order + small fees (cash or GrabPay/card).",
      },
      {
        actor: "Grab Holdings",
        action: "Recognizes group revenue",
        detail: "FY25 group revenue hit $3,370M (of which Mobility revenue was $1,219M on $7.9B Mobility GMV).",
      },
      {
        actor: "Driver / Merchant",
        action: "Receives net payout",
        detail: "Fare/order value minus agreed platform commission and any promo co-funding, plus tips.",
      },
      {
        actor: "Digital Banks & Lending",
        action: "Generate interest & fee income",
        detail: "Driver cash advances, merchant loans, and digital bank deposits add higher-margin revenue atop Mobility.",
      },
    ],
    definitionsNote:
      "Note: Grab reports under IFRS in USD on SEC Form 20-F. Unlike pure-play Lyft, Grab's group revenue ($3.37B in FY25) mixes Mobility ($1.22B), Deliveries, and Financial Services.",
  },
  timeline: [
    {
      date: "2012-06",
      title: "MyTeksi launches in Malaysia",
      summary: "Anthony Tan and Tan Hooi Ling built MyTeksi after placing runner-up in Harvard Business School's New Venture Competition, prioritizing passenger taxi safety.",
      category: "Origin",
      citeIds: ["grab-about", "wiki-grab"],
    },
    {
      date: "2014–2016",
      title: "HQ moves to Singapore; rebrands as Grab",
      summary: "Expanded rapidly into motorbike hailing (GrabBike), cash acceptance, and regional markets across Southeast Asia.",
      category: "Market",
      citeIds: ["grab-about", "wiki-grab"],
    },
    {
      date: "2018-03",
      title: "Acquired Uber's Southeast Asia operations",
      summary: "Uber exited Southeast Asia in exchange for a minority equity stake in Grab, consolidating regional ride-hailing and food delivery.",
      category: "Acquisition",
      citeIds: ["wiki-grab"],
    },
    {
      date: "2021-12",
      title: "Nasdaq listing via Altimeter SPAC",
      summary: "Grab Holdings Limited listed on December 2, 2021 under ticker GRAB in one of history's largest SPAC mergers.",
      category: "Funding & Listing",
      citeIds: ["grab-20f-2025", "wiki-grab"],
    },
    {
      date: "2023–2024",
      title: "Sharp swing to positive Adjusted EBITDA",
      summary: "Reduced consumer/driver incentives, turning Group Adjusted EBITDA from −$22M (FY23) to +$313M (FY24) on $2,797M revenue.",
      category: "Market",
      citeIds: ["grab-20f-2025"],
    },
    {
      date: "2025",
      title: "FY25 hits $3.37B revenue, $500M Adj. EBITDA & 50M+ MTUs",
      summary: "Mobility revenue rose 16% YoY to $1,219M on $7.9B Mobility GMV, alongside Grab's first full-year net profit milestone.",
      category: "Market",
      citeIds: ["grab-20f-2025"],
    },
  ],
  growthSeries: {
    title: "Grab Group Revenue & Adjusted EBITDA (FY23–FY25)",
    subtitle: "Disclosed annual SEC Form 20-F figures · USD million",
    currency: "USD million",
    unit: "million",
    periodNote: "Calendar years ending December 31 from Grab Holdings Limited Form 20-F (filed March 6, 2026).",
    sourceNote: "Grab Holdings Limited SEC Form 20-F (FY25).",
    citeIds: ["grab-20f-2025"],
    primaryLabel: "Group Revenue ($M)",
    primaryPoints: [
      { period: "FY23", value: 2359 },
      { period: "FY24", value: 2797 },
      { period: "FY25", value: 3370 },
    ],
    secondaryLabel: "Group Adj. EBITDA ($M; FY23 was −$22M, floored at 0)",
    secondaryPoints: [
      { period: "FY23", value: 0 },
      { period: "FY24", value: 313 },
      { period: "FY25", value: 500 },
    ],
    caveat: "Chart scale starts at zero, so FY23's negative Adjusted EBITDA (−$22M) is shown at 0 with exact value noted in the label. Group Revenue combines Mobility ($1,219M in FY25), Deliveries, and Financial Services.",
  },
  strategicBets: [
    {
      title: "Hyper-localization: cash + motorbikes + GrabMaps",
      when: "2014–2022",
      bet: "Build specifically for Southeast Asian streets rather than copying San Francisco's credit-card sedan model.",
      whyItMadeSense:
        "Most regional riders lacked credit cards, traffic favored motorbikes, and standard maps missed narrow alleys.",
      outcome:
        "Unlocked mass adoption Uber struggled to match, paving the way for the 2018 regional consolidation.",
      tradeoff:
        "Higher operational complexity supporting 8 currencies, languages, and regulatory regimes.",
      analysisLabel: "Observed outcome",
      citeIds: ["grab-about", "wiki-grab"],
    },
    {
      title: "Super-app bundling with Digital Financial Services",
      when: "2018–present",
      bet: "Turn daily trip and meal habits into digital wallets, micro-loans, and licensed digital banks.",
      whyItMadeSense:
        "Underbanked drivers and merchants lacked traditional credit scores, yet Grab observed their daily earnings live.",
      outcome:
        "Expanded revenue per user and supported Grab's pivot to $500M Adjusted EBITDA in FY25.",
      tradeoff:
        "Credit underwriting and banking regulation carry fundamentally different risks than software dispatch.",
      analysisLabel: "Mixed outcome",
      citeIds: ["grab-20f-2025"],
    },
    {
      title: "Disciplined incentive pull-back post-SPAC",
      when: "2022–2025",
      bet: "Cut heavy consumer discounts and driver bonuses to prove durable profitability.",
      whyItMadeSense:
        "Public markets stopped rewarding cash-burning GMV growth after 2021.",
      outcome:
        "Swung Group Adjusted EBITDA by +$522M between FY23 (−$22M) and FY25 (+$500M) while growing revenue 43%.",
      tradeoff:
        "Invited renewed price competition from GoTo, inDrive, and emerging regional challengers.",
      analysisLabel: "Observed outcome",
      citeIds: ["grab-20f-2025"],
    },
  ],
  criticisms: [
    {
      theme: "Commission fees & driver/merchant squeeze",
      period: "Ongoing",
      summary:
        "Following the 2018 Uber exit, regulators and drivers in Singapore, Indonesia, and Malaysia raised antitrust and commission concerns regarding reduced fare competition.",
      companyResponse:
        "Grab emphasizes safety investments, driver welfare programs, transparent commission policies, and active competition from local rivals such as GoTo and ComfortDelGro.",
      citeIds: ["wiki-grab", "grab-20f-2025"],
    },
    {
      theme: "Post-SPAC valuation drawdown",
      period: "Historic",
      summary:
        "Grab's 2021 SPAC debut (~$40B implied equity value) fell sharply during 2022's tech sell-off before recovering operationally in 2024–2025.",
      companyResponse:
        "Management shifted communication squarely toward profitable growth, Adjusted EBITDA, and free cash flow generation.",
      citeIds: ["grab-20f-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "Mobility GMV",
      shortLabel: "Gross ride value",
      plainDefinition: "Total dollar value of completed Mobility rides including fares, tolls, and fees.",
      formula: "Sum of completed ride fares and surcharges",
      workedExample: "Illustrative: $7.9B GMV across 8 countries = ~$658M average monthly ride volume.",
      decisionUse: "Measures underlying regional passenger demand.",
      caveat: "Higher than Mobility revenue ($1.22B) because most fares flow to drivers.",
      companyObservedValue: "$7.9B (+19% YoY)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["grab-20f-2025"],
    },
    {
      term: "Mobility Revenue",
      shortLabel: "Segment net revenue",
      plainDefinition: "Grab's recognized revenue from rides net of certain partner/consumer incentives.",
      formula: "Commissions + fees − contra-revenue incentives",
      workedExample: "Illustrative: $1.22B ÷ $7.9B ≈ 15.4% net segment revenue ratio.",
      decisionUse: "Tracks net monetization strength after subsidy spend.",
      caveat: "Not directly comparable to Uber's ~30% headline ratio due to principal/insurance accounting differences.",
      companyObservedValue: "$1,219M (+16% YoY)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["grab-20f-2025"],
    },
    {
      term: "Monthly Transacting Users (MTUs)",
      shortLabel: "Active monthly users",
      plainDefinition: "Average number of unique users completing at least one paid transaction in a month.",
      formula: "Avg monthly distinct transacting accounts across Mobility/Deliveries/Finance",
      workedExample: "Illustrative: 50M+ MTUs signals massive cross-sell reach inside Southeast Asia.",
      decisionUse: "Tracks super-app audience breadth and habit frequency.",
      caveat: "Blends ride, food, and financial users rather than Mobility-only riders.",
      companyObservedValue: "50M+ MTUs (FY25 milestone)",
      companyObservedPeriod: "FY2025",
      valueStatus: "Disclosed",
      citeIds: ["grab-20f-2025"],
    },
    {
      term: "Group Adjusted EBITDA",
      shortLabel: "Operating cash proxy",
      plainDefinition: "Consolidated earnings before interest, taxes, depreciation, stock-based compensation, and non-recurring items.",
      formula: "Non-GAAP reconciliation disclosed in Form 20-F",
      workedExample: "Illustrative: Swing from −$22M (FY23) to $500M (FY25) demonstrates operating leverage.",
      decisionUse: "Core benchmark for Grab's profitability turnaround.",
      caveat: "Excludes stock-based compensation expense.",
      companyObservedValue: "$500M (up from $313M in FY24, −$22M in FY23)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["grab-20f-2025"],
    },
    {
      term: "Country-Level CAC & Driver Churn",
      shortLabel: "Private unit economics",
      plainDefinition: "Per-country user acquisition cost and driver attrition rates.",
      formula: "CAC = Country acquisition spend ÷ New users",
      workedExample: "Illustrative only: Super-app cross-sell lowers effective CAC for new verticals.",
      decisionUse: "Internal capital allocation across 8 Southeast Asian markets.",
      caveat: "Not publicly broken out by country in Grab's SEC filings.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The everyday super-app that out-localized Uber",
      lead: "Across Singapore, Jakarta, Bangkok, Manila, and Kuala Lumpur, Grab turns a single smartphone icon into rides, dinner, groceries, and banking.",
      paragraphs: [
        {
          text: "Founded in 2012 as MyTeksi to make Malaysian taxis safer, Grab defeated Uber locally through hyper-localized features — cash payments, motorbike hailing, and proprietary alley-level maps — before acquiring Uber's Southeast Asia operations in 2018.",
          citeIds: ["grab-about", "wiki-grab"],
          kind: "reporting",
        },
        {
          text: "In FY25, Grab Holdings Limited (NASDAQ: GRAB) posted $3,370M in revenue, $1,219M in Mobility revenue, and $500M in Adjusted EBITDA.",
          citeIds: ["grab-20f-2025"],
          kind: "disclosed",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Fixing a taxi-safety problem in Kuala Lumpur",
      lead: "After hearing a friend describe feeling unsafe in Malaysian taxis, Anthony Tan partnered with Harvard classmate Tan Hooi Ling to draft a mobile taxi-dispatch plan.",
      paragraphs: [
        {
          text: "Launched in June 2012 as MyTeksi, the app added driver identification, live GPS trip sharing, and transparent fares — winning early trust from both passengers and local cab drivers.",
          citeIds: ["grab-about", "wiki-grab"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Regional consolidation, SPAC boom, and profit discipline",
      lead: "Grab's journey mirrors Southeast Asia's digital rise — from scrappy taxi app to $3.4B profitable public platform.",
      paragraphs: [
        {
          text: "After acquiring Uber's regional arm in March 2018 and listing via SPAC in December 2021, Grab spent 2022–2025 trimming subsidies and lifting Adjusted EBITDA from −$22M (FY23) to +$500M (FY25).",
          citeIds: ["grab-20f-2025", "wiki-grab"],
          kind: "disclosed",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Designed for dense alleys, cash, and two wheels",
      lead: "Grab won by respecting local urban reality rather than forcing a U.S. template.",
      paragraphs: [
        {
          text: "Motorbike taxis weave past gridlock in Jakarta and Ho Chi Minh City; cash acceptance onboarded unbanked riders; and GrabMaps uses driver GPS traces to map pickup spots conventional satellites miss.",
          citeIds: ["grab-about"],
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Why Mobility funds the super-app flywheel",
      lead: "Mobility is Grab's highest-margin cash generator, helping fund growth across Deliveries and Digital Banking.",
      paragraphs: [
        {
          text: "With $7.9B in FY25 Mobility GMV and $1,219M in Mobility revenue (+16% YoY), Grab demonstrates how core urban transport anchors customer habit for lower-margin food and emerging financial products.",
          citeIds: ["grab-20f-2025"],
          kind: "disclosed",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Hyper-localization and the super-app gamble",
      lead: "Building one app for rides, food, and banking creates immense retention — alongside multi-industry complexity.",
      paragraphs: [
        {
          text: "Grab's advantage over single-vertical rivals is cross-sell density: every trip deepens user data, lowers effective marketing cost, and feeds credit underwriting for drivers and merchants.",
          citeIds: ["grab-20f-2025"],
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Super-app simplicity vs. clutter",
      lead: "Every new tile on Grab's home screen fights for attention against a rider who just needs a car in 30 seconds.",
      paragraphs: [
        {
          text: "The core PM challenge of a super-app is progressive disclosure: keep the 1-tap ride and lunch flows instant while surfacing loans, insurance, and subscriptions only at high-intent moments.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Market concentration and earnings pressure",
      lead: "Dominance across Southeast Asia brings heightened regulatory oversight.",
      paragraphs: [
        {
          text: "Competition regulators in Singapore, Malaysia, and Indonesia scrutinized Grab's 2018 Uber merger closely, imposing fare/exclusivity commitments to protect riders and drivers.",
          citeIds: ["wiki-grab"],
          kind: "reporting",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Scaling profitable banking atop urban mobility",
      lead: "Can Grab sustain margin expansion while defending against GoTo, inDrive, and aggressive regional entrants?",
      paragraphs: [
        {
          text: "Grab exits FY25 financially stronger than ever ($3.37B revenue, $500M Adjusted EBITDA, 50M+ MTUs), with digital banking profitability and competitive pricing remaining key variables to watch.",
          citeIds: ["grab-20f-2025"],
          kind: "analysis",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Rider, driver & merchant perspectives (contextualized)",
    note: "Recurring themes reported in Southeast Asian markets — illustrative context, not formal polling.",
    items: [
      {
        role: "Customer",
        dateContext: "2024–2025",
        summary: "Travelers and commuters value one-app convenience across borders, while sensitive to peak-hour surcharges and fewer deep promo codes than pre-2022.",
        citeIds: ["grab-about"],
      },
      {
        role: "Courier / Rider",
        dateContext: "2023–2025",
        summary: "Full-time partners appreciate steady cross-vertical orders (rides + food), while raising ongoing concerns over fuel expenses and commission rates.",
        citeIds: ["wiki-grab"],
      },
      {
        role: "Merchant / Restaurant",
        dateContext: "2024–2025",
        summary: "Small eateries gain digital discovery and GrabFin cashflow options, while balancing platform fees and ad spend.",
        citeIds: ["grab-20f-2025"],
      },
    ],
  },
  sources: [
    {
      id: "grab-20f-2025",
      title: "Grab Holdings Limited FY2025 Form 20-F (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1855612",
      publishedDate: "2026-03-06",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Primary source for FY23–FY25 Revenue ($2,359M / $2,797M / $3,370M), Mobility Revenue ($1,219M), Adjusted EBITDA (−$22M / $313M / $500M), and MTUs.",
    },
    {
      id: "grab-about",
      title: "About Grab — Mission & Regional Footprint",
      publisher: "Grab Holdings Limited",
      url: "https://www.grab.com/sg/about/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Official company site",
    },
    {
      id: "wiki-grab",
      title: "Grab (company) — History & Uber SEA transaction",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Grab_(company)",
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
