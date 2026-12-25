import type { CompanyBook } from "../types";

export const lyftBook: CompanyBook = {
  slug: "lyft",
  name: "Lyft",
  editionNumber: "Story 02",
  subtitle:
    "From college carpooling (Zimride) to North America's #2 rideshare — and its 2025 European leap via FreeNow",
  parentRelationship:
    "Independent publicly listed company: Lyft, Inc. (NASDAQ: LYFT; IPO March 29, 2019). Acquired European taxi & multi-mobility app FreeNow from BMW Group and Mercedes-Benz Mobility (announced April 16, 2025; completed July 31, 2025 for ~€175M cash).",
  currentStatus:
    "Publicly listed (NASDAQ: LYFT) · First full-year GAAP profit in FY24 ($22.8M); $18.5B Gross Bookings & $1.12B FCF in FY25",
  founded: "2007 (as Zimride); Lyft rideshare launched May 2012 in San Francisco",
  founders: ["Logan Green", "John Zimmer"],
  headquarters: "San Francisco, California, United States",
  geographies:
    "United States and Canada, plus 9 European countries (150+ cities) following the July 2025 acquisition of FreeNow (UK, Germany, Spain, Italy, France, Ireland, Greece, Poland, Austria).",
  primaryOffering:
    "Passenger ride-hailing, Lyft Pink membership, Price Lock commute caps, Women+ Connect, airport reservations, North American bike/scooter fleets (Motivate: Citi Bike, Bay Wheels, Divvy), Lyft Media ads, and FreeNow European taxi/mobility.",
  oneMinuteSummary:
    "Lyft started as Zimride, a long-distance college carpooling board founded by Logan Green and John Zimmer in 2007, before pivoting in May 2012 into friendly, pink-mustache peer rides in San Francisco. Always the smaller, pure-play challenger to Uber without a food-delivery arm, Lyft beat Uber to Wall Street in March 2019, bought North America's largest bikeshare operator (Motivate), navigated years of steep losses and regulatory battles, reset under CEO David Risher in April 2023, achieved its first full-year GAAP net profit in FY24 ($22.8M), reached $18.5B Gross Bookings and $1.12B Free Cash Flow in FY25, and went international for the first time by acquiring FreeNow in July 2025.",
  readingTimeMinutes: 27,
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
          "Locks daily commute fares with Price Lock or rides Citi Bike / Bay Wheels docks",
          "Views upfront fare and roams onto FreeNow across 150+ European cities",
        ],
      },
      {
        role: "Platform",
        summary: "Focuses exclusively on mobility dispatch, insurance, trust features, and media monetization.",
        steps: [
          "Optimizes ETAs, upfront pay transparency, and driver matching in urban/airport corridors",
          "Runs Lyft Media in-app ads and corporate commute partnerships",
          "Links North American Lyft accounts with licensed European taxi supply via FreeNow",
        ],
      },
      {
        role: "Merchant",
        summary: "City transit partners, bikeshare sponsors, advertisers, and European taxi fleets.",
        steps: [
          "Municipalities partner with Lyft Urban Solutions (Motivate) on docked bikeshare",
          "Brands place contextual commute and airport placements via Lyft Media",
          "Licensed European taxi operators receive incremental bookings via FreeNow",
        ],
      },
      {
        role: "Courier",
        summary: "Drivers protected by Lyft's 70% weekly earnings commitment (after external fees).",
        steps: [
          "Views upfront earnings estimate and optional Women+ Connect or destination filters",
          "Covered by Lyft's 70% weekly earnings guarantee after taxes, tolls, and insurance fees",
          "Collects trip payout plus 100% of rider tips",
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
        detail: "Upfront fare + taxes/tolls + airport/regulatory fees + optional Price Lock/Pink fees + optional tip.",
      },
      {
        actor: "Lyft, Inc.",
        action: "Recognizes platform revenue",
        detail: "In FY25, Lyft recorded $6.32B in revenue on $18.5B in Gross Bookings (net of driver incentives and $168M in legal, tax, and regulatory reserve adjustments).",
      },
      {
        actor: "Drivers",
        action: "Receive fare share & tips",
        detail: "Trip earnings backed by Lyft's 70% weekly earnings commitment (after external fees) plus 100% of passenger tips.",
      },
      {
        actor: "Insurance & Transit",
        action: "Receive statutory pass-throughs",
        detail: "Commercial auto-liability insurance reserves, city surcharges, airport fees, and bikeshare municipal revenue shares.",
      },
    ],
    definitionsNote:
      "Crucial accounting caveat: FY25 GAAP Net Income ($2.84B) was massively boosted by a one-time non-cash deferred tax asset valuation allowance release — always inspect Adjusted EBITDA ($528.8M) and Free Cash Flow ($1.12B) alongside GAAP net income to evaluate recurring ride profit.",
  },
  timeline: [
    {
      date: "2007",
      title: "Zimride founded for college carpooling",
      summary:
        "Logan Green (inspired by Zimbabwe's shared minibus taxis) and John Zimmer launched Zimride at Cornell/UCSB to connect college students sharing long-distance road trips.",
      category: "Origin",
      citeIds: ["wiki-lyft"],
    },
    {
      date: "2012-05",
      title: "Lyft short-distance rideshare launches in San Francisco",
      summary:
        "Watching Uber thrive with urban trips, Zimride launched Lyft as a friendly peer-to-peer rideshare featuring front-seat rides, fist bumps, and iconic fuzzy pink car mustaches.",
      category: "Product",
      citeIds: ["wiki-lyft"],
    },
    {
      date: "2013-07",
      title: "Sold Zimride to Enterprise Holdings",
      summary:
        "Divested the original campus carpooling business to focus all engineering, capital, and brand energy on on-demand urban ride-hailing.",
      category: "Crisis & Exit",
      citeIds: ["wiki-lyft"],
    },
    {
      date: "2018-11",
      title: "Acquired Motivate (Citi Bike operator) for ~$250M",
      summary:
        "Closed the purchase of North America's largest bikeshare operator — adding NYC's Citi Bike, Chicago's Divvy, and Bay Area docks to Lyft's multi-modal transit platform.",
      category: "Acquisition",
      citeIds: ["nyc-citibike-lyft", "wiki-lyft"],
    },
    {
      date: "2018-12",
      title: "NYC TLC passes landmark driver minimum-pay rule",
      summary:
        "New York City's Taxi and Limousine Commission enacted the first minimum-pay formula for app-based drivers in the U.S., reshaping platform unit economics inside the nation's largest transit market.",
      category: "Regulation & Labor",
      citeIds: ["wiki-lyft", "lyft-sec-filings"],
    },
    {
      date: "2019-03",
      title: "IPO on Nasdaq ahead of Uber",
      summary:
        "Listed March 29, 2019 under ticker LYFT at $72 per share, beating Uber to public markets by six weeks before entering a grueling multi-year share slide amid steep losses.",
      category: "Funding & Listing",
      citeIds: ["lyft-sec-filings", "wiki-lyft"],
    },
    {
      date: "2020-11",
      title: "California Prop 22 enacted",
      summary:
        "Co-funded with Uber and DoorDash to preserve independent-contractor flexibility with minimum earnings floors and healthcare stipends (upheld by the California Supreme Court in 2024).",
      category: "Regulation & Labor",
      citeIds: ["lyft-sec-filings", "wiki-lyft"],
    },
    {
      date: "2023-04",
      title: "David Risher succeeds founders as CEO",
      summary:
        "Former Amazon retail executive and Worldreader CEO David Risher replaced co-founders Logan Green and John Zimmer, cutting corporate headcount, matching Uber's pickup ETAs, and refocusing sharply on rider and driver obsession.",
      category: "Market",
      citeIds: ["lyft-sec-filings", "lyft-women-connect"],
    },
    {
      date: "2023-09",
      title: "Women+ Connect launches across U.S. markets",
      summary:
        "Introduced an opt-in matching preference prioritizing women and nonbinary drivers and riders — quickly becoming one of Lyft's most-loved trust differentiators.",
      category: "Product",
      citeIds: ["lyft-women-connect"],
    },
    {
      date: "2024-06",
      title: "Massachusetts AG settlement ($32.50/hr engaged-time floor)",
      summary:
        "Lyft agreed to a $27M settlement and landmark state compromise guaranteeing $32.50/hour engaged-time minimum pay, paid sick leave, and benefits while keeping drivers independent.",
      category: "Regulation & Labor",
      citeIds: ["lyft-mass-2024"],
    },
    {
      date: "2024-09",
      title: "Price Lock rolled out; first full-year GAAP net profit",
      summary:
        "Launched subscription-based Price Lock ($2.99/month) to cap recurring commute fares against surge spikes; FY24 closed with $16.1B Gross Bookings, $5.79B revenue, 828M rides, and $22.8M GAAP net income.",
      category: "Market",
      citeIds: ["lyft-sec-filings"],
    },
    {
      date: "2025-07",
      title: "Completed FreeNow acquisition (€175M cash)",
      summary:
        "Announced April 16, 2025 and closed July 31, 2025 from BMW Group & Mercedes-Benz Mobility — instantly expanding Lyft into 9 European countries, 150+ cities, and ~€1B in annualized Gross Bookings.",
      category: "Acquisition",
      citeIds: ["lyft-freenow-close", "lyft-sec-filings"],
    },
    {
      date: "2025-12",
      title: "FY25 reaches $18.5B GB, 945.5M rides & $1.12B FCF",
      summary:
        "Annual active riders hit 51.3M, Adjusted EBITDA rose to $528.8M, and Free Cash Flow reached $1.12B; headline GAAP net income of $2.84B included a one-time non-cash deferred tax valuation allowance release.",
      category: "Market",
      citeIds: ["lyft-sec-filings"],
    },
  ],
  growthSeries: {
    title: "Lyft Gross Bookings & Revenue (FY21–FY25)",
    subtitle: "Disclosed annual SEC Form 10-K figures · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Calendar years ending December 31 from Lyft, Inc. SEC Form 10-K disclosures.",
    sourceNote: "Lyft, Inc. SEC Form 10-K / EDGAR filings (FY21–FY25).",
    citeIds: ["lyft-sec-filings", "lyft-sec-edgar"],
    primaryLabel: "Gross Bookings ($B)",
    primaryPoints: [
      { period: "FY21", value: 9.75 },
      { period: "FY22", value: 12.06 },
      { period: "FY23", value: 13.8 },
      { period: "FY24", value: 16.1 },
      { period: "FY25", value: 18.5 },
    ],
    secondaryLabel: "Revenue ($B)",
    secondaryPoints: [
      { period: "FY21", value: 3.21 },
      { period: "FY22", value: 4.10 },
      { period: "FY23", value: 4.40 },
      { period: "FY24", value: 5.79 },
      { period: "FY25", value: 6.32 },
    ],
    caveat:
      "FY25 revenue includes a $168M net adjustment from legal, tax, and regulatory reserve changes and settlements. FY25 GAAP net income ($2.84B) included a large non-cash tax valuation allowance release — compare Adjusted EBITDA ($528.8M) and Free Cash Flow ($1.12B) for ongoing cash profitability.",
  },
  strategicBets: [
    {
      title: "Pure-play mobility focus (no food delivery)",
      when: "2015–present",
      bet: "Refuse to launch a restaurant-delivery marketplace like Uber Eats and concentrate strictly on moving people.",
      whyItMadeSense:
        "Fighting Uber and DoorDash simultaneously in food delivery would have doubled cash burn with weaker merchant liquidity and thinner unit margins.",
      outcome:
        "Enabled a lean, laser-focused operational turnaround under David Risher — delivering FY24 GAAP profitability ($22.8M) and $1.12B FY25 Free Cash Flow.",
      tradeoff:
        "Sacrifices Uber's cross-platform super-app LTV and leaves Lyft unable to shift drivers seamlessly between commute peaks and meal hours.",
      analysisLabel: "Mixed outcome",
      citeIds: ["lyft-sec-filings"],
    },
    {
      title: "Docked bikeshare & multi-modal transit (Motivate)",
      when: "2018–present",
      bet: "Acquire Motivate (~$250M) to operate iconic municipal bike fleets including Citi Bike in New York, Divvy in Chicago, and Bay Wheels in San Francisco.",
      whyItMadeSense:
        "Short downtown hops are often faster by bike than by car during gridlock — putting Lyft's logo on tens of thousands of daily commuter trips.",
      outcome:
        "Embedded Lyft deeply inside city transit infrastructure and created recurring municipal partnerships and sponsorship revenue.",
      tradeoff:
        "Physical bikes, docks, battery swaps, and vandalism repairs require heavy ongoing capital and operational maintenance compared with pure software dispatch.",
      analysisLabel: "Mixed outcome",
      citeIds: ["nyc-citibike-lyft", "lyft-sec-filings"],
    },
    {
      title: "Price Lock, Women+ Connect & the 70% earnings commitment",
      when: "2023–2025",
      bet: "Differentiate on emotional trust, predictable commute fares, and transparent driver pay rather than unsustainable coupon wars.",
      whyItMadeSense:
        "As the #2 app on nearly every American's phone, eliminating 'regret moments' (surprise surges, awkward safety anxiety, opaque pay) converts undecided riders and loyal drivers.",
      outcome:
        "Total rides surged from 828M (FY24) to 945.5M (FY25), annual active riders reached 51.3M, and rider/driver preference metrics stabilized strongly.",
      tradeoff:
        "Successful trust features and subscription price caps can be copied quickly by larger rivals, and Price Lock carries margin risk if surge spreads widen sharply.",
      analysisLabel: "Observed outcome",
      citeIds: ["lyft-women-connect", "lyft-sec-filings"],
    },
    {
      title: "Lyft Media: high-margin advertising inside the commute",
      when: "2023–present",
      bet: "Monetize captive waiting and trip-tracking screens (plus bike docks and rooftop tablets) via brand advertising.",
      whyItMadeSense:
        "Unlike a passenger fare, where most dollars go to drivers and insurers, ad revenue flows through at software-like gross margins.",
      outcome:
        "Scaled into a meaningful incremental profit contributor that helps offset commercial auto-insurance inflation.",
      tradeoff:
        "Over-advertising inside a time-sensitive pickup screen risks cluttering core UX and slowing trip booking.",
      analysisLabel: "Observed outcome",
      citeIds: ["lyft-sec-filings"],
    },
    {
      title: "Going international with FreeNow (€175M cash)",
      when: "2025",
      bet: "Buy BMW and Mercedes-Benz's European taxi/mobility app instead of building European driver supply from zero.",
      whyItMadeSense:
        "For roughly €175M cash, Lyft acquired ~€1B in annualized Gross Bookings across 9 European countries and 150+ regulated cities — roughly doubling its addressable market.",
      outcome:
        "Closed July 31, 2025, enabling seamless cross-Atlantic roaming for North American Lyft travelers visiting Europe and European FreeNow riders landing in the U.S.",
      tradeoff:
        "Exposes Lyft to complex multi-country integration risk and fierce European battles against entrenched leaders Uber and Bolt.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["lyft-freenow-close", "lyft-sec-filings"],
    },
  ],
  criticisms: [
    {
      theme: "Structural scale gap vs. Uber",
      period: "Ongoing",
      summary:
        "Lyft's $18.5B FY25 Gross Bookings are less than one-fifth of Uber's Mobility segment ($97.5B) and under one-tenth of Uber's consolidated platform ($193.5B). Smaller scale translates into thinner driver density in mid-sized suburbs and higher marketing costs per acquired rider.",
      companyResponse:
        "Lyft focuses on sharp execution in high-density North American corridors, differentiated features like Women+ Connect and Price Lock, and capital-efficient international growth through FreeNow.",
      citeIds: ["lyft-sec-filings", "uber-10k-2025"],
    },
    {
      theme: "Insurance reserve volatility & state labor settlements",
      period: "Ongoing",
      summary:
        "Auto-insurance reserve adjustments and state-level minimum-pay or historical misclassification disputes create unpredictable accounting hits — exemplified by the $27M Massachusetts settlement in 2024 and $168M in net legal/tax/regulatory reserve adjustments impacting FY25 revenue.",
      companyResponse:
        "Lyft provides detailed insurance-reserve sensitivity disclosures in SEC filings, partners on telematics safety initiatives, and backs state-level compromises combining contractor flexibility with benefits.",
      citeIds: ["lyft-sec-filings", "lyft-mass-2024"],
    },
    {
      theme: "Historical profitability slump & 2023 restructuring",
      period: "Historic",
      summary:
        "Following its March 2019 IPO at $72 per share, Lyft shed over 80% of its market value at pandemic-recovery lows amid persistent GAAP losses, prompting painful corporate layoffs and a complete executive reset in 2023.",
      companyResponse:
        "Management cut overhead decisively, pivoted toward cash-flow discipline, and delivered FY24 GAAP net profit ($22.8M) and $1.12B FY25 Free Cash Flow.",
      citeIds: ["lyft-sec-filings", "wiki-lyft"],
    },
    {
      theme: "Price Lock caps & driver-earnings perception",
      period: "Both",
      summary:
        "Drivers frequently scrutinize the gap between passenger checkout fares and net payouts after insurance and external fees, questioning whether headline '70% earnings commitments' reflect true total-fare share before fees.",
      companyResponse:
        "Lyft publishes weekly earnings breakdowns showing exact passenger payments, external fees, Lyft fees, and automatic top-up adjustments whenever drivers fall below 70% after external fees.",
      citeIds: ["lyft-sec-filings"],
    },
  ],
  metricsChapter: [
    {
      term: "Gross Bookings",
      shortLabel: "Total rider spend",
      plainDefinition:
        "Total amount invoiced to riders across ride-hailing, bikeshare/scooters, and FreeNow (excluding optional driver tips).",
      formula: "Sum of trip fares + regulatory/airport fees + bike/scooter rentals (excl. tips)",
      workedExample:
        "Illustrative: 945.5M rides × ~$19.57 average booking ≈ $18.5B total annual Gross Bookings.",
      decisionUse:
        "Measures total consumer demand flowing through Lyft's marketplace.",
      caveat:
        "Not revenue — most of every fare passes through to drivers, commercial auto insurance, tolls, and transit taxes.",
      companyObservedValue: "$18.5B (+15% YoY)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["lyft-sec-filings"],
    },
    {
      term: "Revenue & Implied Take Rate",
      shortLabel: "Net platform share",
      plainDefinition:
        "Total GAAP revenue recognized by Lyft divided by Gross Bookings (reflects revenue net of driver incentives and certain reserve adjustments).",
      formula: "Revenue ÷ Gross Bookings × 100",
      workedExample:
        "Illustrative: $6.32B ÷ $18.5B ≈ 34.2% headline ratio (includes bikeshare rentals and Lyft Media ads, not purely ride take rate).",
      decisionUse:
        "Tracks pricing power, ad revenue uplift, and reserve drag across fiscal years.",
      caveat:
        "Includes $168M net negative adjustment from legal/tax/regulatory reserves in FY25 and mixes marketplace commissions with direct bikeshare revenues.",
      companyObservedValue: "$6.32B (~34.2% of GB)",
      companyObservedPeriod: "FY2025 (calculated from 10-K)",
      valueStatus: "Calculated",
      citeIds: ["lyft-sec-filings"],
    },
    {
      term: "Total Rides",
      shortLabel: "Annual trip count",
      plainDefinition:
        "Total completed rideshare trips and bike/scooter rentals recorded across the fiscal year.",
      formula: "Count of completed rideshare + micromobility trips",
      workedExample:
        "Illustrative: 945.5M annual rides ≈ 2.59 million completed trips per day.",
      decisionUse:
        "Purest indicator of real-world consumer habit independent of fare inflation or insurance reserve noise.",
      caveat:
        "Includes lower-ticket docked bikeshare rides alongside full passenger car trips.",
      companyObservedValue: "945.5 million (up from 828M in FY24)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["lyft-sec-filings"],
    },
    {
      term: "Active Riders (Annual & Quarterly)",
      shortLabel: "Unique paying riders",
      plainDefinition:
        "Distinct rider accounts completing at least one paid ride or rental during the measurement window.",
      formula: "Distinct rider accounts with >= 1 completed ride in period",
      workedExample:
        "Illustrative: 51.3M annual riders averaging ~18.4 rides/year produces ~945M annual trips.",
      decisionUse:
        "Tracks top-of-funnel reach, brand health, and repeat frequency.",
      caveat:
        "Quarterly Active Riders (29.2M in Q4 2025) cannot be summed across four quarters because commuters ride in multiple quarters.",
      companyObservedValue: "51.3M annual (29.2M in Q4 2025)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["lyft-sec-filings"],
    },
    {
      term: "Adjusted EBITDA & Free Cash Flow",
      shortLabel: "Core cash profitability",
      plainDefinition:
        "Adjusted EBITDA excludes stock-based compensation, non-cash charges, and one-off items; Free Cash Flow equals cash generated by operations minus capital expenditures.",
      formula: "FCF = Operating Cash Flow − Capital Expenditures",
      workedExample:
        "Illustrative: Always read FCF ($1.12B) alongside GAAP net income when non-cash tax credits appear.",
      decisionUse:
        "Cleanest indicator of Lyft's recurring cash-generating power after its 2023–2025 turnaround.",
      caveat:
        "Do NOT mistake FY25's $2.84B GAAP net income (heavily lifted by a one-time deferred tax valuation release) for recurring annual ride profit.",
      companyObservedValue: "$528.8M Adj. EBITDA; $1.12B FCF",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["lyft-sec-filings"],
    },
    {
      term: "Insurance Reserves",
      shortLabel: "Liability cushion",
      plainDefinition:
        "Money set aside on the balance sheet to cover estimated payouts from past and pending auto accidents involving active rides.",
      formula: "Actuarial estimate of unpaid claims + legal defense costs",
      workedExample:
        "Illustrative: If old accident claims settle 15% higher than estimated, the company must top up reserves immediately — lowering current-quarter profit.",
      decisionUse:
        "Essential line item for judging earnings quality across U.S. rideshare operators.",
      caveat:
        "Detailed claim-severity assumptions per state are proprietary actuarial judgments not fully exposed to retail investors.",
      valueStatus: "Not disclosed",
    },
    {
      term: "Average Pickup ETA & Price-Gap Parity",
      shortLabel: "Competitive switching KPI",
      plainDefinition:
        "How closely Lyft's fare and pickup wait time match Uber's in the same neighborhood at the exact same minute.",
      formula: "Lyft ETA − Uber ETA (seconds); Lyft Fare − Uber Fare ($)",
      workedExample:
        "Illustrative: When a rider checks both apps, being $1 cheaper with an identical 4-minute wait wins the booking.",
      decisionUse:
        "Crucial operational pulse for winning 'multi-homing' riders who keep both apps installed.",
      caveat:
        "Not published in SEC filings; tracked continuously via internal city benchmarking.",
      valueStatus: "Not disclosed",
    },
    {
      term: "Rider CAC, LTV & Driver Churn",
      shortLabel: "Internal retention",
      plainDefinition:
        "Cost to acquire one new rider or driver, lifetime contribution margin per cohort, and monthly driver turnover.",
      formula: "CAC = Acquisition spend ÷ New riders; LTV = Contribution × Retained months",
      workedExample:
        "Illustrative only: Cutting monthly driver churn raises supply density faster than short-term rider coupon blasts.",
      decisionUse:
        "Steers promotional budgets between driver quests, Price Lock discounts, and Lyft Pink perks.",
      caveat:
        "Exact city-level CAC, LTV, and monthly driver churn are not broken out publicly in Lyft's SEC filings.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The focused challenger that kept Uber honest",
      lead: "Without food delivery, freight, or global megafunds, Lyft built an $18.5B North American mobility engine — and in 2025 crossed the Atlantic via FreeNow.",
      paragraphs: [
        {
          text: "For product managers and business students, Lyft is the single best counter-case to Uber's super-app empire. When an incumbent dominates both rides and dinner delivery across 70 countries, how does a smaller #2 marketplace survive, stay relevant on tens of millions of home screens, and generate over a billion dollars in annual free cash flow? Lyft's answer blends ruthless focus, human trust features, and knowing exactly what NOT to build.",
          kind: "analysis",
        },
        {
          text: "For years, skeptics predicted Lyft would inevitably get crushed by Uber's scale advantage — or swallowed in an acquisition. Instead, after a turbulent post-IPO slide, Lyft appointed former Amazon executive David Risher as CEO in April 2023. Stripping out bloated overhead and obsession-testing every rider and driver pain point produced Lyft's first full-year GAAP net profit in FY24 ($22.8M), followed in FY25 by 945.5 million rides, $18.5B in Gross Bookings, $528.8M in Adjusted EBITDA, and $1.12B in Free Cash Flow.",
          citeIds: ["lyft-sec-filings"],
          kind: "disclosed",
        },
        {
          text: "Then came the boldest geographic swing in company history. On July 31, 2025, Lyft completed its ~€175M cash acquisition of FreeNow from BMW Group and Mercedes-Benz Mobility — instantly planting Lyft's flag across 9 European countries and more than 150 cities.",
          citeIds: ["lyft-freenow-close", "lyft-sec-filings"],
          kind: "disclosed",
        },
        {
          text: "Reading Lyft accurately requires keeping one accounting trap front and center: headline FY25 GAAP net income hit $2.84B largely because of a one-time non-cash tax accounting adjustment, not $2.84B of sudden ride profits. This profile separates genuine operating momentum from accounting noise at every step.",
          citeIds: ["lyft-sec-filings"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Why #2 marketplaces matter",
          body: "In winner-take-most ride-hailing, even a strong #2 performs a massive civic function: keeping the leader's prices, take rates, and driver incentives competitive. Whenever Lyft matches Uber's ETA and price inside a city, both riders and drivers win.",
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "From campus carpooling boards to fuzzy pink mustaches",
      lead: "Before Lyft existed, Logan Green and John Zimmer built Zimride to help American college students share long-distance highway drives.",
      paragraphs: [
        {
          text: "The spark began far from Silicon Valley. While visiting Zimbabwe on a college trip, Logan Green marveled at how locals filled every seat of shared minibus taxis — squeezing maximum utility from scarce vehicles. Back in California, he teamed up with Cornell graduate John Zimmer in 2007 to launch Zimride, a Facebook-linked carpooling board pairing students heading home for Thanksgiving or skiing weekends.",
          citeIds: ["wiki-lyft"],
          kind: "reporting",
        },
        {
          text: "By 2011–2012, Zimride was useful for occasional four-hour road trips, yet smartphone GPS enabled something far more frequent: five-minute rides inside the city. Watching Uber expand from luxury black limos, Green and Zimmer launched Lyft in San Francisco in May 2012 as an intentionally warm antidote to Uber's sleek, corporate aura. Drivers strapped giant fuzzy pink mustaches to their front grilles, greeted riders with fist bumps, and invited passengers into the front seat like friends.",
          citeIds: ["wiki-lyft"],
          kind: "reporting",
        },
        {
          text: "In July 2013, the founders sold Zimride to Enterprise Holdings so the entire team could bet everything on urban peer-to-peer rides. As Lyft grew nationally, the front-seat fist bump faded into a more polished purple aesthetic — yet its brand DNA of friendlier, community-minded mobility never completely disappeared.",
          citeIds: ["wiki-lyft"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Positioning against an early giant",
          body: "When Uber stood for 'everyone's private driver' in sharp black suits, Lyft intentionally stood for 'your friend with a car.' Contrasting identity helped Lyft recruit early drivers and loyal urban riders without outspending Uber dollar for dollar.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "IPO sprint, turnaround battle, and the European bridge",
      lead: "Lyft beat Uber to Nasdaq in March 2019, weathered years of bruising losses, reset leadership in 2023, and stepped onto a new continent in July 2025.",
      paragraphs: [
        {
          text: "Backed heavily by investors including General Motors and Rakuten, Lyft expanded rapidly across the U.S. and Canada through the mid-2010s — even capturing a meaningful share spike whenever Uber stumbled through its 2017 PR scandals. In November 2018, Lyft acquired Motivate for roughly $250M, becoming North America's dominant docked bikeshare operator overnight (running New York's Citi Bike, Chicago's Divvy, and Bay Wheels).",
          citeIds: ["nyc-citibike-lyft", "wiki-lyft"],
          kind: "reporting",
        },
        {
          text: "On March 29, 2019, Lyft raced onto Nasdaq at $72 per share — beating Uber to Wall Street by six weeks. Then reality hit hard. Public investors grew unforgiving of billion-dollar annual losses, the COVID-19 pandemic decimated commuter volume (with no Uber Eats business to cushion the drop), and driver shortages spiked fares in 2021–2022. By early 2023, Lyft's stock sat more than 80% below its IPO price.",
          citeIds: ["lyft-sec-filings", "wiki-lyft"],
          kind: "reporting",
        },
        {
          text: "In April 2023, co-founders Green and Zimmer stepped aside from day-to-day control, handing the CEO chair to board member David Risher (a former early Amazon executive). Risher cut corporate expenses sharply, ended vanity projects, committed to matching Uber's prices and ETAs, and rolled out high-empathy features like Women+ Connect (September 2023) and Price Lock (2024). The turnaround worked: FY24 delivered Lyft's first full-year GAAP net income ($22.8M) on $16.1B in Gross Bookings.",
          citeIds: ["lyft-sec-filings", "lyft-women-connect"],
          kind: "disclosed",
        },
        {
          text: "Rather than resting on North American stability, Risher struck abroad in 2025. On April 16, 2025, Lyft agreed to acquire FreeNow from BMW Group and Mercedes-Benz Mobility for roughly €175M in cash — closing July 31, 2025. Overnight, a company once boxed into two North American nations stepped into 9 European countries and 150+ cities.",
          citeIds: ["lyft-freenow-close", "lyft-sec-filings"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "What a turnaround looks like in filings",
          body: "Between FY23 and FY25, Lyft expanded Gross Bookings 34% ($13.8B → $18.5B), boosted annual rides to 945.5M, flipped from a $340.3M GAAP net loss (FY23) to GAAP profitability (FY24), and generated $1.12B in FY25 Free Cash Flow.",
          kind: "disclosed",
          citeIds: ["lyft-sec-filings"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Predictable commutes, bikes, and cross-Atlantic roaming",
      lead: "Instead of stuffing takeout menus onto the home screen, Lyft doubled down on commute certainty, safety comfort, and multi-modal transit.",
      paragraphs: [
        {
          text: "Open Lyft today and the app reflects pure-play mobility focus: Standard, Extra Comfort, Black, XL, Priority Pickup (for rushing to catch flights), and Lyft Pink membership perks. Alongside four-wheel rides sit tens of thousands of classic pedal and electric bikes at Citi Bike, Bay Wheels, and Divvy docks — making short downtown journeys seamless inside a single interface.",
          citeIds: ["lyft-sec-filings", "nyc-citibike-lyft"],
          kind: "disclosed",
        },
        {
          text: "Two signature post-2023 products turned everyday anxieties into loyal repeat habits. Women+ Connect lets women and nonbinary drivers and riders indicate a preference to match with each other whenever available — meaningfully raising driver onboarding and rider comfort. Price Lock tackles surge-pricing rage directly: for a small monthly fee (launched around $2.99/month), commuters cap their regular home-to-office route price even when rain or rush hour spikes fares elsewhere.",
          citeIds: ["lyft-women-connect"],
          kind: "reporting",
        },
        {
          text: "On the driver side, Lyft introduced its 70% weekly earnings commitment — promising that drivers take home at least 70% of rider payments each week after external fees (taxes, tolls, commercial auto insurance), with automatic payouts if a week falls short. In parallel, Lyft Media monetizes in-app waiting screens, bike docks, and rooftop displays with contextual travel and brand ads.",
          citeIds: ["lyft-sec-filings"],
          kind: "disclosed",
        },
        {
          text: "Finally, integrating FreeNow in late 2025 unlocked cross-Atlantic roaming: North American travelers landing in London, Berlin, Madrid, Rome, or Dublin can hail licensed European taxis directly through linked Lyft/FreeNow ecosystems without hunting for unfamiliar local apps.",
          citeIds: ["lyft-freenow-close"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: 'regret-moment' design",
          body: "Commuters remember the one morning a $14 ride suddenly cost $48 — and switch apps out of anger. Price Lock doesn't eliminate dynamic pricing across the city; it converts unpredictable emotional shocks into a tiny, calm subscription.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Reading Lyft's revenue, insurance reserves, and FY25 tax boost",
      lead: "A healthy rideshare income statement still requires careful detective work — especially when insurance reserves and one-time tax credits move the headline.",
      paragraphs: [
        {
          text: "Across FY21 to FY25, Lyft nearly doubled Gross Bookings from $9.75B to $18.5B while growing GAAP revenue from $3.21B to $6.32B. Most of every dollar spent by passengers still leaves immediately: driver earnings, tolls, airport access fees, state transit taxes, and commercial auto-liability insurance reserves absorb the bulk of Gross Bookings before Lyft funds dispatch infrastructure and R&D.",
          citeIds: ["lyft-sec-filings", "lyft-sec-edgar"],
          kind: "disclosed",
        },
        {
          text: "One line item dominates U.S. rideshare volatility: commercial auto-insurance reserves. Whenever past accidents settle higher than actuarial forecasts, Lyft must bolster reserves inside the current period — directly crimping revenue or cost of revenue. In FY25 alone, Lyft's revenue absorbed $168M in net impacts from legal, tax, and regulatory reserve adjustments and settlements.",
          citeIds: ["lyft-sec-filings"],
          kind: "disclosed",
        },
        {
          text: "Just as important is decoding FY25's eye-popping $2.84B GAAP net income. Did Lyft suddenly earn a 45% net profit margin on city car rides? No. Accounting rules required Lyft to release a large deferred tax asset valuation allowance once management concluded future taxable profits were reliably achievable — creating a huge one-time non-cash boost. Recurring operational strength is far better measured by FY25 Adjusted EBITDA ($528.8M) and Free Cash Flow ($1.12B).",
          citeIds: ["lyft-sec-filings"],
          kind: "disclosed",
        },
        {
          text: "Also note why Lyft's FreeNow acquisition (~€175M cash for ~€1B annualized Gross Bookings) drew investor applause: buying a mature taxi-network operator in Europe delivered instant Gross Bookings scale at less than 0.2× annualized bookings — a fraction of what cold-start promo wars would have cost.",
          citeIds: ["lyft-freenow-close", "lyft-sec-filings"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: tax valuation allowance release",
          body: "Companies accumulate tax losses during unprofitable years, which can lower future tax bills. When a firm becomes consistently profitable, accounting rules let it recognize those future tax savings all at once as a giant non-cash income boost. Great signal — but never confuse it with annual cash earned from selling rides.",
          kind: "analysis",
        },
        {
          title: "Beginner concept: Free Cash Flow (FCF)",
          body: "Free Cash Flow measures real cash entering a company's bank account from operations after paying for physical equipment and software capital spending. In FY25, Lyft generated $1.12B in FCF — proving the underlying turnaround creates genuine liquidity.",
          kind: "disclosed",
          citeIds: ["lyft-sec-filings"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Choosing simplicity over super-app sprawl",
      lead: "Refusing to fight Uber everywhere kept Lyft alive — and disciplined cash flow finally reopened geographic expansion.",
      paragraphs: [
        {
          text: "Saying no is the hardest job in corporate strategy. Between 2016 and 2021, virtually every rival — Uber, Grab, DiDi, Bolt — bolted food delivery onto its ride-hailing app. Lyft stayed pure-play mobility. That decision looked risky during COVID lockdowns when Uber Eats saved Uber's quarter, yet it spared Lyft from losing billions trying to out-run DoorDash and Uber Eats simultaneously.",
          kind: "analysis",
        },
        {
          text: "Instead, Lyft channeled product energy into adjacent mobility formats and monetization layers: Motivate bikeshare (physical brand presence on NYC corners), Lyft Media (high-margin digital ads), Women+ Connect (safety/trust wedge), and Price Lock (commuter habit lock-in).",
          citeIds: ["nyc-citibike-lyft", "lyft-women-connect", "lyft-sec-filings"],
          kind: "analysis",
        },
        {
          text: "With FreeNow in July 2025, Lyft flipped a decade-old narrative. Rather than remaining permanently trapped inside North America, it acquired an established European licensed-taxi network from two German automakers exiting non-core consumer apps — immediately setting up a fascinating three-way European mobility race against Uber and Bolt.",
          citeIds: ["lyft-freenow-close", "lyft-sec-filings"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Why FreeNow differs from UberX",
          body: "FreeNow grew up connecting licensed European taxis rather than unlicensed peer drivers. That regulatory alignment simplifies compliance inside strict European capitals like Munich, Dublin, and Milan — though taxi supply elasticity differs from part-time gig cars during storms.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "How a #2 marketplace wins multi-homing riders",
      lead: "When nearly every commuter keeps both Uber and Lyft installed, victory comes down to eliminating tiny frictions across millions of daily comparisons.",
      paragraphs: [
        {
          text: "In software with high switching costs (like Slack or Salesforce), #2 players struggle to pry customers away. Ride-hailing is the opposite: 'multi-homing' takes two seconds. Riders tap Uber, check $22 and 4 minutes; tap Lyft, check $19 and 5 minutes; and press Confirm on whichever feels fairer right now. That means Lyft's product survival rests first on price and ETA parity in core neighborhoods.",
          kind: "analysis",
        },
        {
          text: "Once parity is achieved, trust breaks the tie. Lyft's post-2023 product roadmap reads like a masterclass in targeting 'regret moments': Women+ Connect removes social anxiety on late-night rides; Price Lock removes anger over sudden commute surges; the 70% weekly earnings commitment removes driver suspicion that the app skims unfairly. None of these require inventing self-driving hardware — yet each sharpens retention on both sides of the marketplace.",
          citeIds: ["lyft-women-connect", "lyft-sec-filings"],
          kind: "analysis",
        },
        {
          text: "The toughest ongoing PM trade-off involves balancing driver loyalty against rider affordability. Drivers who dual-app choose whichever ping pays more per mile; riders choose whichever button charges less. Funding Price Lock discounts or higher earnings guarantees can delight one side while squeezing contribution margin unless Lyft Media ads and route-matching efficiency quietly pay the bill.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "PM takeaway: dual-app reality",
          body: "Always design gig-marketplace features assuming power users run your competitor side by side on the exact same phone screen. Transparency, faster confirmation UX, and predictable payouts win quiet repeat loyalty over flashy one-time promo codes.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Scale gaps, labor settlements, and auto-insurance drag",
      lead: "Operating heavily in mature North American cities exposes Lyft directly to state-by-state labor laws, litigation, and insurance inflation.",
      paragraphs: [
        {
          text: "Unlike Uber's 70-country footprint that cushions shocks in any single jurisdiction, Lyft historically generated nearly 100% of its revenue in the United States and Canada. That geographic concentration meant every municipal rule — from New York City's TLC minimum-pay rates (2018) to California's Prop 22 battle (2020–2024) and Massachusetts' June 2024 settlement ($32.50/hour engaged-time minimum pay plus benefits and a $27M penalty) — struck straight at Lyft's core P&L.",
          citeIds: ["lyft-mass-2024", "lyft-sec-filings"],
          kind: "reporting",
        },
        {
          text: "Drivers also continue questioning platform fee transparency. While Lyft's 70% weekly earnings commitment sets a clearer baseline than prior years, critics point out that 'external fees' (commercial auto insurance, regulatory charges, taxes) are deducted first — meaning a driver's net share of the rider's total checkout fare is materially lower than 70%.",
          citeIds: ["lyft-sec-filings"],
          kind: "reporting",
        },
        {
          text: "Finally, Wall Street analysts keep circling the structural scale gap: at $18.5B in FY25 Gross Bookings versus Uber Mobility's $97.5B (plus Uber Eats), Lyft has less margin for strategic error if an aggressive fare war or rapid autonomous-vehicle rollout reshapes U.S. pricing.",
          citeIds: ["lyft-sec-filings", "uber-10k-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Landmark compromise: Massachusetts 2024",
          body: "In June 2024, both Uber and Lyft settled with the Massachusetts Attorney General — establishing a $32.50/hour engaged-time pay floor, paid sick leave, and portable benefits while keeping drivers classified as independent contractors rather than W-2 employees.",
          kind: "reporting",
          citeIds: ["lyft-mass-2024"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Profitable, trans-Atlantic, and fighting for the autonomous future",
      lead: "Entering 2026, Lyft stands on firmer financial footing than at any moment since its 2019 IPO — yet integration and autonomy loom ahead.",
      paragraphs: [
        {
          text: "FY25 proved Lyft's turnaround was no fluke: $18.5B Gross Bookings (+15% YoY), 945.5M rides, 51.3M annual active riders, $528.8M Adjusted EBITDA, and $1.12B Free Cash Flow. With cash generation humming and FreeNow integrated across 9 European countries, Lyft now has real geographic optionality it lacked for its first thirteen years.",
          citeIds: ["lyft-sec-filings", "lyft-freenow-close"],
          kind: "disclosed",
        },
        {
          text: "The immediate test is execution in Europe. Turning FreeNow into a fast-growing, profitable growth engine requires winning riders and taxi fleets against Uber's scale and Bolt's ultra-frugal Estonian operating model — while managing cross-border tech integration without distracting the core U.S. business.",
          citeIds: ["lyft-freenow-close"],
          kind: "analysis",
        },
        {
          text: "Longer term, autonomous vehicles loom over Lyft just as sharply as over Uber. Because Lyft lacks a massive food-delivery network or internal self-driving car program, securing favorable fleet partnerships with AV developers will be critical to ensure robotaxis don't bypass the #2 rideshare app entirely.",
          kind: "analysis",
        },
        {
          text: "What remains unknown publicly: exact city-level market share splits against Uber, monthly driver churn rates, Price Lock subscriber counts and unit margins, standalone post-close FreeNow EBITDA contribution, and granular rider CAC/LTV curves.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Open question: Europe's three-way battle",
          body: "With Lyft acquiring FreeNow in 2025, Europe's ride-hailing map now pits Uber (global super-app), Bolt (low-cost multi-modal challenger), and Lyft/FreeNow (licensed taxi + trans-Atlantic roaming) directly against one another.",
          kind: "analysis",
          citeIds: ["lyft-freenow-close"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Stakeholder perspectives (contextualized)",
    note: "Recurring themes from public driver/rider discussions, municipal announcements, and regulatory records — qualitative context, not formal polling.",
    items: [
      {
        role: "Rider / Customer",
        dateContext: "2024–2025",
        summary:
          "Price-comparing commuters frequently toggle between Uber and Lyft, praising Price Lock predictability, Women+ Connect comfort, and Citi Bike integration when traveling inside dense cities.",
        citeIds: ["lyft-women-connect", "wiki-lyft"],
      },
      {
        role: "Driver / Partner",
        dateContext: "2024–2025",
        summary:
          "Many drivers say Lyft's 70% weekly earnings commitment improved pay transparency and trust, though dual-apping with Uber remains common to keep hourly utilization high during slow windows.",
        citeIds: ["lyft-sec-filings"],
      },
      {
        role: "City / Regulator",
        dateContext: "2024–2025",
        summary:
          "U.S. cities value Lyft's docked bikeshare systems for easing short-trip car traffic, while state attorneys general continue enforcing minimum-pay floors, leave benefits, and historical classification settlements.",
        citeIds: ["nyc-citibike-lyft", "lyft-mass-2024"],
      },
      {
        role: "Merchant / Fleet Partner",
        dateContext: "2025",
        summary:
          "Licensed European taxi operators partnered with FreeNow view the Lyft acquisition as a welcome bridge connecting local taxi fleets with high-spending North American travelers.",
        citeIds: ["lyft-freenow-close", "lyft-sec-filings"],
      },
    ],
  },
  sources: [
    {
      id: "lyft-sec-filings",
      title: "Lyft, Inc. SEC Filings & Form 10-K (Investor Relations)",
      publisher: "Lyft, Inc. / U.S. SEC",
      url: "https://investor.lyft.com/financials/sec-filings/default.aspx",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Primary source for FY21–FY25 Gross Bookings, Revenue, rides, active riders, FY24 GAAP net income ($22.8M), FY25 Adjusted EBITDA ($528.8M), FCF ($1.12B), and GAAP net income tax release.",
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
      id: "lyft-freenow-close",
      title: "Lyft Completes Acquisition of FREENOW",
      publisher: "Lyft, Inc.",
      url: "https://www.lyft.com/blog/posts/lyft-completes-acquisition-of-freenow",
      publishedDate: "2025-07-31",
      accessedDate: "2026-12-25",
      type: "Official company release",
      note: "Documents July 31, 2025 completion of €175M acquisition across 9 European countries and 150+ cities.",
    },
    {
      id: "lyft-women-connect",
      title: "Lyft Women+ Connect Feature & CEO David Risher Rollout",
      publisher: "Lyft, Inc.",
      url: "https://www.lyft.com/women-plus-connect",
      publishedDate: "2023–2024",
      accessedDate: "2026-12-25",
      type: "Official company site",
    },
    {
      id: "lyft-mass-2024",
      title: "Lyft Reaches Historic Agreement with Massachusetts Attorney General",
      publisher: "Lyft, Inc.",
      url: "https://www.lyft.com/blog/posts/massachusetts-attorney-general-agreement",
      publishedDate: "2024-06-27",
      accessedDate: "2026-12-25",
      type: "Official company release",
      note: "Sets $32.50/hr engaged-time earnings floor, paid sick leave, and $27M settlement fund.",
    },
    {
      id: "nyc-citibike-lyft",
      title: "Lyft acquires Motivate / Citi Bike expansion commitment",
      publisher: "City of New York / NYC.gov",
      url: "https://www.nyc.gov/office-of-the-mayor/news/579-18/mayor-de-blasio-lyft-announce-100-million-investment-expand-citi-bike",
      publishedDate: "2018-11-29",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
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
      title: "Lyft — Founding, Zimride, IPO & FreeNow overview",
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
      asset: "Marketplace flow, money flow & FY21–FY25 growth chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
