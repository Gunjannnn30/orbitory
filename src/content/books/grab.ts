import type { CompanyBook } from "../types";

export const grabBook: CompanyBook = {
  slug: "grab",
  name: "Grab",
  editionNumber: "Story 03",
  subtitle:
    "From a Harvard Business School taxi-safety project in Malaysia to Southeast Asia's everyday super-app",
  parentRelationship:
    "Independent publicly listed company: Grab Holdings Limited (NASDAQ: GRAB; listed December 2, 2021 via SPAC merger with Altimeter Growth Corp.). Uber holds a minority equity stake stemming from the March 2018 Southeast Asia transaction.",
  currentStatus:
    "Publicly listed (NASDAQ: GRAB) · $3.37B group revenue, $1.22B Mobility revenue, and $500M Adjusted EBITDA in FY25",
  founded: "June 2012 in Kuala Lumpur, Malaysia (as MyTeksi); HQ relocated to Singapore in 2014",
  founders: ["Anthony Tan", "Tan Hooi Ling"],
  headquarters: "Singapore",
  geographies:
    "8 Southeast Asian countries (700+ cities): Singapore, Malaysia, Indonesia, Thailand, Vietnam, Philippines, Cambodia, and Myanmar.",
  primaryOffering:
    "Everyday super-app spanning Mobility (cars, motorbikes, taxis, airport pickups), Deliveries (GrabFood, GrabMart, GrabExpress), GrabMaps enterprise mapping, and Digital Financial Services (GrabPay, GXS Bank in Singapore, GXBank in Malaysia, Superbank in Indonesia, lending, and insurance).",
  oneMinuteSummary:
    "Born in 2012 as MyTeksi when Harvard Business School classmates Anthony Tan and Tan Hooi Ling wanted safer taxi rides in Malaysia, Grab relocated its headquarters to Singapore, localized fiercely across cash-heavy, motorbike-filled Southeast Asian cities, built proprietary alley-level mapping (GrabMaps), acquired Uber's regional operations in March 2018 (drawing a landmark Singapore antitrust ruling), and listed on Nasdaq via a historic SPAC merger in December 2021. After slashing post-SPAC subsidies, Grab turned Group Adjusted EBITDA from −$793M (FY22) and −$22M (FY23) to +$500M (FY25) on $3.37B group revenue and over 50 million Monthly Transacting Users.",
  readingTimeMinutes: 28,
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
        summary: "Over 50M Monthly Transacting Users moving between cashless rides, food, and digital banking.",
        steps: [
          "Summons car (GrabCar), motorbike (GrabBike), taxi, or airport transfer in one app",
          "Pays via cash (crucial early wedge), GrabPay wallet, cards, or GrabUnlimited savings",
          "Cross-uses GrabFood, GrabMart, and GXS/GXBank/Superbank digital savings accounts",
        ],
      },
      {
        role: "Platform",
        summary: "Deeply localized pricing, proprietary GrabMaps telemetry, and live credit underwriting across 8 nations.",
        steps: [
          "Routes via GrabMaps built from millions of driver GPS traces covering narrow alleys",
          "Matches multi-modal fleets (2-wheel + 4-wheel) for gridlock-heavy Asian megacities",
          "Scores credit risk for driver and merchant micro-loans using real-time earnings data",
        ],
      },
      {
        role: "Merchant",
        summary: "Local restaurants, hawker stalls, convenience stores, grocers, and retail shops.",
        steps: [
          "Receives GrabFood/GrabMart orders and in-store GrabPay wallet transactions",
          "Buys sponsored search and discovery ads inside Grab's high-frequency feed",
          "Accesses working-capital financing and insurance through GrabFin",
        ],
      },
      {
        role: "Courier",
        summary: "Driver- and delivery-partners across motorbike and passenger-car fleets.",
        steps: [
          "Switches fluidly between GrabCar/GrabBike rides, food orders, and parcel deliveries",
          "Uses instant cash-out, fuel rebates, and GrabFin vehicle financing/insurance",
          "Collects trip payouts, peak incentives, and customer tips",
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
        detail: "Upfront ride fare or food/mart order plus platform/small-order fees (cash or GrabPay/card).",
      },
      {
        actor: "Grab Holdings",
        action: "Recognizes group net revenue",
        detail: "FY25 group revenue reached $3,370M (including $1,219M Mobility revenue on $7.9B Mobility GMV, net of certain partner and consumer incentives).",
      },
      {
        actor: "Driver / Merchant",
        action: "Receives net payout",
        detail: "Fare or food basket minus agreed platform commission and any promo co-funding, plus tips.",
      },
      {
        actor: "Digital Banks & GrabFin",
        action: "Earn interest & fee income",
        detail: "GXS Bank (Singapore), GXBank (Malaysia), Superbank (Indonesia), driver cash advances, and merchant loans add higher-margin revenue atop Mobility.",
      },
    ],
    definitionsNote:
      "Crucial accounting distinction: Grab reports under IFRS in USD on SEC Form 20-F and subtracts certain consumer and driver incentives directly from revenue (contra-revenue). That is why Grab's FY25 Mobility revenue ($1,219M) equals ~15.4% of Mobility GMV ($7.9B) — NOT directly comparable to Uber's ~30.4% principal-adjusted headline ratio.",
  },
  timeline: [
    {
      date: "2012-06",
      title: "MyTeksi launches in Kuala Lumpur, Malaysia",
      summary:
        "Anthony Tan and Tan Hooi Ling launched MyTeksi after placing runner-up in Harvard Business School's 2011 New Venture Competition, prioritizing passenger taxi safety with driver ID verification and live GPS tracking.",
      category: "Origin",
      citeIds: ["grab-about", "wiki-grab"],
    },
    {
      date: "2013–2014",
      title: "Regional push & HQ relocation to Singapore",
      summary:
        "Expanded into the Philippines, Singapore, Thailand, Vietnam, and Indonesia as GrabTaxi; moved corporate headquarters to Singapore in 2014 to attract regional talent, global investors, and regulatory stability.",
      category: "Market",
      citeIds: ["grab-about", "wiki-grab"],
    },
    {
      date: "2014-11",
      title: "Launched GrabBike & cash-payment wedges",
      summary:
        "Introduced motorbike taxis (starting in Ho Chi Minh City) and embraced cash fares — breaking away from Silicon Valley's credit-card sedan template to serve gridlocked, underbanked Southeast Asian cities.",
      category: "Product",
      citeIds: ["wiki-grab", "grab-about"],
    },
    {
      date: "2016-01",
      title: "Rebranded as Grab",
      summary:
        "Dropped 'Taxi' to unify cars, motorbikes, taxis, parcel delivery, and digital wallets under one regional super-app identity.",
      category: "Product",
      citeIds: ["grab-about", "wiki-grab"],
    },
    {
      date: "2018-03",
      title: "Acquired Uber's Southeast Asia operations",
      summary:
        "Uber exited 8 Southeast Asian countries in exchange for a 27.5% equity stake in Grab, consolidating ride-hailing and food delivery — ending a punishing regional subsidy war.",
      category: "Acquisition",
      citeIds: ["wiki-grab", "cccs-grab-uber"],
    },
    {
      date: "2018-09",
      title: "Singapore CCCS antitrust ruling & S$13M combined fines",
      summary:
        "Singapore's Competition and Consumer Commission ruled the Grab-Uber deal substantially lessened competition, fining Grab ~S$6.42M and Uber ~S$6.58M while banning driver exclusivity and requiring open-market remedies (upheld on appeal in January 2021).",
      category: "Regulation & Labor",
      citeIds: ["cccs-grab-uber"],
    },
    {
      date: "2021-12",
      title: "Nasdaq listing via Altimeter SPAC",
      summary:
        "Grab Holdings Limited debuted December 2, 2021 under ticker GRAB via a record-scale SPAC merger with Altimeter Growth Corp. — briefly valuing the company near $40B before 2022's tech sell-off.",
      category: "Funding & Listing",
      citeIds: ["grab-20f-2025", "wiki-grab"],
    },
    {
      date: "2022-06",
      title: "GrabMaps launched as enterprise service",
      summary:
        "Commercialized Grab's in-house mapping stack built from millions of driver GPS traces — freeing Grab from hefty third-party map licensing fees and pinpointing narrow alleys across Southeast Asia.",
      category: "Product",
      citeIds: ["grab-about", "grab-20f-2025"],
    },
    {
      date: "2022-09",
      title: "GXS Bank launches in Singapore",
      summary:
        "Grab's digital full-bank joint venture with Singtel opened to Singapore consumers and micro-businesses — marking Grab's formal transition from e-wallet to regulated deposit-taking bank.",
      category: "Product",
      citeIds: ["grab-about", "grab-20f-2025"],
    },
    {
      date: "2023-09",
      title: "GXBank launches in Malaysia",
      summary:
        "Malaysia's pioneering digital bank (subsidiary of GXS Bank alongside local consortium partners) began operations, expanding Grab's low-cost deposit funding across its founding home market.",
      category: "Market",
      citeIds: ["grab-about", "grab-20f-2025"],
    },
    {
      date: "2024",
      title: "Superbank Indonesia launch & swing to +$313M Adj. EBITDA",
      summary:
        "Superbank rolled out its consumer banking app in Indonesia (June 2024). Cutting subsidies lifted Group Adjusted EBITDA from −$793M (FY22) and −$22M (FY23) to +$313M (FY24) on $2,797M revenue.",
      category: "Market",
      citeIds: ["grab-20f-2025", "grab-about"],
    },
    {
      date: "2025",
      title: "FY25 hits $3.37B revenue, $500M Adj. EBITDA & 50M+ MTUs",
      summary:
        "Mobility revenue grew 16% YoY to $1,219M on $7.9B Mobility GMV (+19% YoY), while group revenue reached $3,370M and Group Adjusted EBITDA climbed 60% to $500M — cementing Grab's profitable super-app turnaround.",
      category: "Market",
      citeIds: ["grab-20f-2025"],
    },
  ],
  growthSeries: {
    title: "Grab Group Revenue & Mobility Revenue (FY21–FY25)",
    subtitle: "Disclosed annual SEC Form 20-F figures · USD million",
    currency: "USD million",
    unit: "million",
    periodNote: "Calendar years ending December 31 from Grab Holdings Limited SEC Form 20-F filings.",
    sourceNote: "Grab Holdings Limited SEC Form 20-F (FY21–FY25).",
    citeIds: ["grab-20f-2025", "grab-20f-2024"],
    primaryLabel: "Group Revenue ($M)",
    primaryPoints: [
      { period: "FY21", value: 675 },
      { period: "FY22", value: 1433 },
      { period: "FY23", value: 2359 },
      { period: "FY24", value: 2797 },
      { period: "FY25", value: 3370 },
    ],
    secondaryLabel: "Mobility Revenue ($M)",
    secondaryPoints: [
      { period: "FY21", value: 456 },
      { period: "FY22", value: 639 },
      { period: "FY23", value: 871 },
      { period: "FY24", value: 1047 },
      { period: "FY25", value: 1219 },
    ],
    caveat:
      "Grab's five-year profitability swing is dramatic even beyond top-line growth: Group Adjusted EBITDA shifted from −$771M (FY21) and −$793M (FY22) to −$22M (FY23), +$313M (FY24), and +$500M (FY25). Group Revenue combines Mobility, Deliveries, and Financial Services.",
  },
  strategicBets: [
    {
      title: "Hyper-localization: cash, motorbikes & GrabMaps",
      when: "2014–2022",
      bet: "Engineer products specifically for Southeast Asian streets rather than cloning San Francisco's credit-card sedan experience.",
      whyItMadeSense:
        "Most regional riders were cash-first or unbanked, megacity gridlock made motorbikes three times faster than sedans, and Western maps missed countless alleys, side streets, and informal pickup landmarks.",
      outcome:
        "Unlocked mass adoption Uber struggled to match — paving the way for Uber's March 2018 regional exit and turning GrabMaps into an internal cost saver and enterprise product.",
      tradeoff:
        "Higher localization overhead across 8 distinct languages, currencies, traffic norms, and regulatory regimes.",
      analysisLabel: "Observed outcome",
      citeIds: ["grab-about", "wiki-grab"],
    },
    {
      title: "Acquiring Uber's Southeast Asia business",
      when: "2018",
      bet: "Buy out Uber's regional operations for a 27.5% stake rather than continuing a multi-billion-dollar subsidy battle.",
      whyItMadeSense:
        "Eliminated a deep-pocketed global rival competing for the exact same riders and drivers across 8 countries.",
      outcome:
        "Consolidated market leadership across Singapore, Malaysia, Thailand, Vietnam, and the Philippines — anchoring long-term Mobility profitability.",
      tradeoff:
        "Triggered Singapore's landmark CCCS infringement ruling, S$13M combined fines, and ongoing behavioral restrictions on exclusivity.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-grab", "cccs-grab-uber"],
    },
    {
      title: "Super-app bundling: Mobility + Deliveries + Financial Services",
      when: "2018–present",
      bet: "Use daily ride and meal frequency to feed digital wallets (GrabPay), driver/merchant lending (GrabFin), and licensed digital banks (GXS, GXBank, Superbank).",
      whyItMadeSense:
        "Millions of Southeast Asian drivers and hawker merchants lacked traditional bank histories or credit cards, yet Grab observed their daily cash earnings live inside its database.",
      outcome:
        "Lifted Monthly Transacting Users past 50M in FY25 while diversifying revenue beyond pure transport commissions.",
      tradeoff:
        "Credit underwriting, deposit regulation, and capital reserves introduce fundamentally different risks than asset-light ride software.",
      analysisLabel: "Mixed outcome",
      citeIds: ["grab-20f-2025", "grab-about"],
    },
    {
      title: "Post-SPAC incentive diet & profitable discipline",
      when: "2022–2025",
      bet: "Slash aggressive rider promo codes and driver bonuses once public markets abandoned cash-burning GMV growth.",
      whyItMadeSense:
        "After dropping sharply from its ~$40B SPAC debut, Grab needed undeniable cash flow and Adjusted EBITDA to prove the super-app thesis.",
      outcome:
        "Swung Group Adjusted EBITDA by +$1.29B in just three years — from −$793M (FY22) to +$500M (FY25) — while growing group revenue 135%.",
      tradeoff:
        "Higher consumer checkout prices and fewer deep promos opened room for price-aggressive challengers like GoTo, inDrive, and emerging entrants.",
      analysisLabel: "Observed outcome",
      citeIds: ["grab-20f-2025"],
    },
    {
      title: "Affordable mass-market tiers (Saver rides & Shared)",
      when: "2023–2025",
      bet: "Introduce lower-priced Saver delivery/ride options alongside premium tiers to defend everyday frequency without returning to heavy subsidies.",
      whyItMadeSense:
        "Price-sensitive consumers in Indonesia, Vietnam, and the Philippines willingly wait 5–10 extra minutes if the fare drops meaningfully.",
      outcome:
        "Expanded addressable trip frequency and kept Monthly Transacting Users climbing past 50M while protecting EBITDA margins.",
      tradeoff:
        "Lower average ticket values per trip require tight batching and utilization discipline to keep drivers earning well.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["grab-20f-2025"],
    },
  ],
  criticisms: [
    {
      theme: "Antitrust scrutiny & post-2018 market concentration",
      period: "Both",
      summary:
        "Following the 2018 acquisition of Uber's regional operations, Singapore's CCCS ruled the merger substantially lessened competition — issuing ~S$6.42M in fines to Grab and ~S$6.58M to Uber (upheld on appeal in January 2021). Regulators in Malaysia, the Philippines, and Indonesia also closely monitor fares, commissions, and exclusivity.",
      companyResponse:
        "Grab abides by CCCS remedies banning driver exclusivity, emphasizes open competition against GoTo, ComfortDelGro, Tada, and inDrive, and points to ongoing affordability investments like Saver tiers.",
      citeIds: ["cccs-grab-uber", "wiki-grab"],
    },
    {
      theme: "Driver & merchant commission squeeze",
      period: "Ongoing",
      summary:
        "Small restaurants, hawker stalls, and full-time driver-partners frequently criticize combined platform commissions, fuel/maintenance burdens, and fewer bonus incentives compared with the pre-2022 growth boom.",
      companyResponse:
        "Grab highlights transparent fee breakdowns, driver safety/insurance protections, flexible cross-vertical switching (rides + food), and GrabFin micro-financing options.",
      citeIds: ["grab-20f-2025", "wiki-grab"],
    },
    {
      theme: "Post-SPAC valuation collapse",
      period: "Historic",
      summary:
        "Debuting on Nasdaq via SPAC in December 2021 near a $40B implied equity value, Grab tumbled steeply during 2022's rising-rate sell-off as investors punished wide operating losses and heavy stock-based compensation.",
      companyResponse:
        "Management pivoted decisively toward unit-economics discipline, trimming incentives, controlling overhead, and reporting $500M Adjusted EBITDA in FY25.",
      citeIds: ["grab-20f-2025"],
    },
    {
      theme: "Multi-vertical complexity & digital bank execution risk",
      period: "Ongoing",
      summary:
        "Operating licensed digital banks across three separate central banks (Singapore, Malaysia, Indonesia) alongside ride-hailing and food delivery stretches executive focus and exposes Grab to credit-cycle defaults.",
      companyResponse:
        "Grab partners with established local heavyweights (such as Singtel in GXS Bank), scales lending conservatively using verified ecosystem data, and discloses banking metrics separately in Form 20-F.",
      citeIds: ["grab-20f-2025", "grab-about"],
    },
  ],
  metricsChapter: [
    {
      term: "Mobility GMV",
      shortLabel: "Gross ride value",
      plainDefinition:
        "Total dollar value of completed Mobility rides across all 8 countries, including base fares, tolls, and surcharges.",
      formula: "Sum of completed ride fares and surcharges",
      workedExample:
        "Illustrative: $7.9B annual GMV ÷ 12 months ≈ $658M average monthly passenger ride volume across Southeast Asia.",
      decisionUse:
        "Tracks underlying consumer mobility demand and regional travel recovery independent of incentive accounting.",
      caveat:
        "Much larger than Mobility revenue ($1,219M) because the bulk of passenger fares flow directly to drivers.",
      companyObservedValue: "$7.9B (+19% YoY)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["grab-20f-2025"],
    },
    {
      term: "Mobility Revenue & Net Take Ratio",
      shortLabel: "Segment net revenue",
      plainDefinition:
        "Recognized Mobility revenue after subtracting certain consumer and partner incentives classified as contra-revenue under IFRS.",
      formula: "Mobility Revenue ÷ Mobility GMV × 100",
      workedExample:
        "Illustrative: $1,219M ÷ $7,900M ≈ 15.4% net revenue-to-GMV ratio.",
      decisionUse:
        "Shows net monetization strength after subsidy spend — especially powerful to track post-SPAC incentive discipline.",
      caveat:
        "Not apples-to-apples with Uber's ~30.4% headline Mobility ratio because Uber includes certain UK principal pass-throughs and records many incentives differently.",
      companyObservedValue: "$1,219M (+16% YoY; ~15.4% of GMV)",
      companyObservedPeriod: "FY2025 (calculated from Form 20-F)",
      valueStatus: "Calculated",
      citeIds: ["grab-20f-2025"],
    },
    {
      term: "Group Revenue (All Segments)",
      shortLabel: "Consolidated top line",
      plainDefinition:
        "Total IFRS revenue combining Mobility, Deliveries (GrabFood/GrabMart), and Financial Services.",
      formula: "Mobility Revenue + Deliveries Revenue + Financial Services Revenue",
      workedExample:
        "Illustrative: Mobility ($1,219M) accounts for roughly 36% of FY25's $3,370M total group revenue.",
      decisionUse:
        "Captures how successfully Grab turns a core ride-hailing audience into multi-vertical revenue streams.",
      caveat:
        "Mixes marketplace commission fees with banking interest income and direct retail/mart flows.",
      companyObservedValue: "$3,370M (up 5× from $675M in FY21)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["grab-20f-2025", "grab-20f-2024"],
    },
    {
      term: "Monthly Transacting Users (MTUs)",
      shortLabel: "Active monthly users",
      plainDefinition:
        "Average count of distinct users completing at least one paid transaction across Mobility, Deliveries, or Financial Services during a month.",
      formula: "Avg monthly distinct paying accounts across super-app",
      workedExample:
        "Illustrative: Reaching 50M+ MTUs signals Grab touches a meaningful share of urban households across Southeast Asia every single month.",
      decisionUse:
        "Core measure of super-app habit strength and cross-vertical audience reach.",
      caveat:
        "Blends ride, food, and digital-banking users together — does not isolate Mobility-only riders.",
      companyObservedValue: "50M+ MTUs (FY25 milestone)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["grab-20f-2025"],
    },
    {
      term: "Group Adjusted EBITDA",
      shortLabel: "Operating cash proxy",
      plainDefinition:
        "Consolidated earnings before interest, taxes, depreciation, amortization, stock-based compensation, and non-recurring items.",
      formula: "Non-GAAP reconciliation published in SEC Form 20-F",
      workedExample:
        "Illustrative: Swinging from −$793M (FY22) to +$500M (FY25) represents a $1.29B annual turnaround.",
      decisionUse:
        "Primary benchmark proving Grab's post-SPAC pivot to sustainable self-funding growth.",
      caveat:
        "Excludes stock-based compensation expense; always read alongside statutory net income/loss and cash flow.",
      companyObservedValue: "$500M (FY24: $313M; FY23: −$22M; FY22: −$793M)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["grab-20f-2025", "grab-20f-2024"],
    },
    {
      term: "Digital Bank Deposit & Loan Credit Quality",
      shortLabel: "Banking risk lens",
      plainDefinition:
        "Customer deposits held inside GXS/GXBank/Superbank alongside loan portfolio delinquency and provisioning rates.",
      formula: "Non-performing loans ÷ Total loans disbursed × 100",
      workedExample:
        "Illustrative: Even a small jump in borrower defaults can erase several quarters of net interest income if underwriting loosens.",
      decisionUse:
        "Crucial health check as Financial Services grows from side product into regulated banking business.",
      caveat:
        "Country-by-country loan cohort loss curves are not published in granular detail.",
      valueStatus: "Not disclosed",
    },
    {
      term: "Cross-Sell Rate (Mobility → Food/Bank)",
      shortLabel: "Super-app synergy KPI",
      plainDefinition:
        "Percentage of riders who also order GrabFood or hold an active GXS/GXBank/Superbank account within 90 days.",
      formula: "Multi-vertical active users ÷ Total active users × 100",
      workedExample:
        "Illustrative only: Users active in 2+ verticals typically retain longer and justify lower blended marketing spend.",
      decisionUse:
        "Directly tests whether the 'everyday super-app' thesis produces compounding retention rather than clutter.",
      caveat:
        "Grab shares qualitative multi-vertical highlights but does not disclose exact 90-day transition tables.",
      valueStatus: "Not disclosed",
    },
    {
      term: "Country-Level CAC & Driver Churn",
      shortLabel: "Private unit economics",
      plainDefinition:
        "Cost to acquire one new rider or driver and monthly attrition rates inside each individual Southeast Asian market.",
      formula: "CAC = Country acquisition spend ÷ New users",
      workedExample:
        "Illustrative only: Acquiring a rider in Singapore (high fare, high income) looks totally different from Ho Chi Minh City (high-frequency motorbikes).",
      decisionUse:
        "Steers capital allocation between high-margin mature hubs and high-growth emerging cities.",
      caveat:
        "Grab reports consolidated regional segments and does not publish per-country CAC, LTV, or driver churn.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The everyday super-app that out-localized Uber",
      lead: "Across Singapore, Kuala Lumpur, Jakarta, Bangkok, Manila, and Ho Chi Minh City, a single green icon unites rides, dinner, groceries, parcels, and regulated digital banking.",
      paragraphs: [
        {
          text: "American tech folklore often assumes Silicon Valley apps win globally by default. Grab is one of the sharpest refutations of that myth. Starting in 2012 as a modest Malaysian taxi-safety app called MyTeksi, Grab confronted Uber head-on across eight wildly diverse Southeast Asian countries — and won by understanding cash habits, motorbike traffic, monsoon rains, and unmarked alleyways far better than a headquarters ten thousand miles away.",
          citeIds: ["grab-about", "wiki-grab"],
          kind: "reporting",
        },
        {
          text: "After acquiring Uber's Southeast Asia business in March 2018 and enduring a bruising post-SPAC stock drop in 2022, Grab pulled off a disciplined turnaround. In FY25, Grab Holdings Limited (NASDAQ: GRAB) posted $3,370M in group revenue (including $1,219M in Mobility revenue on $7.9B Mobility GMV), $500M in Group Adjusted EBITDA, and more than 50 million Monthly Transacting Users.",
          citeIds: ["grab-20f-2025"],
          kind: "disclosed",
        },
        {
          text: "What makes Grab genuinely fascinating for beginners studying marketplaces is its evolution from single-use ride app into an economic operating system: daily passenger trips anchor food delivery habits, which generate real-time transaction histories that power digital banking and micro-loans for underbanked drivers and hawker stalls.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: super-app cross-sell",
          body: "In Western markets, apps specialize (Uber for rides, Chase for banking, DoorDash for food). A super-app stacks multiple daily habits inside one home screen — acquiring the user once on a high-frequency need like commuting, then cross-selling food delivery and banking at far lower marketing cost.",
          kind: "analysis",
        },
        {
          title: "Eight markets, eight realities",
          body: "Singapore is wealthy, dense, and nearly cashless; Indonesia spans thousands of islands driven by motorbikes and fierce GoTo rivalry; Vietnam, Thailand, and the Philippines each carry distinct languages, payment habits, and transport rules.",
          kind: "analysis",
          citeIds: ["grab-about"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Fixing a taxi-safety problem in Kuala Lumpur",
      lead: "A visiting classmate's story about feeling unsafe in Malaysian taxis sparked a Harvard Business School project that reshaped regional transit.",
      paragraphs: [
        {
          text: "In 2011, Anthony Tan — scion of the family behind Malaysia's Tan Chong Motor conglomerate — heard a friend recount how frightening it felt taking taxis alone in Kuala Lumpur, where drivers routinely refused meters or ignored routes. Teaming up with Harvard Business School classmate Tan Hooi Ling, he drafted a mobile taxi-dispatch plan emphasizing passenger safety: verified driver IDs, live GPS tracking, and a 'Share My Ride' button.",
          citeIds: ["grab-about", "wiki-grab"],
          kind: "reporting",
        },
        {
          text: "Their pitch finished runner-up in Harvard's 2011 New Venture Competition, winning a $25,000 grant. Returning home, they launched MyTeksi in June 2012 inside Kuala Lumpur. Rather than positioning the app as a hostile disruptor bent on destroying taxi fleets, Tan initially stood in taxi queues and gas stations signing up frustrated cabbies himself — pitching MyTeksi as a tool to fill empty return trips and boost daily take-home pay.",
          citeIds: ["grab-about", "wiki-grab"],
          kind: "reporting",
        },
        {
          text: "Rapid expansion followed into the Philippines, Singapore, Thailand, Vietnam, and Indonesia. In 2014, Grab relocated its corporate headquarters to Singapore — gaining access to global institutional capital, multilingual engineering talent, and stable corporate governance. In January 2016, MyTeksi/GrabTaxi unified under a single word: Grab.",
          citeIds: ["grab-about", "wiki-grab"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Trust as the original product wedge",
          body: "In San Francisco, Uber's initial magic was saving time and feeling luxurious. In Kuala Lumpur, Grab's founding wedge was physical safety — proving the same mobile-dispatch technology solves completely different core jobs depending on local urban reality.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Outlasting Uber, facing antitrust, and reinventing after the SPAC",
      lead: "Grab's journey mirrors the entire arc of Southeast Asian internet history: hyper-subsidized land grab, consolidation, boom-era listing, and profitable discipline.",
      paragraphs: [
        {
          text: "From 2014 through early 2018, Southeast Asia became a fierce three-way subsidy battleground pitting Grab, Uber, and Indonesia's homegrown motorcycle giant Gojek (later GoTo). Riders enjoyed astonishingly cheap trips and meals while venture backers — including SoftBank, Didi Chuxing, and Toyota — poured billions into marketing budgets. Grab pressed its localization edge relentlessly: embracing cash fares for unbanked passengers and scaling GrabBike across gridlocked Jakarta, Bangkok, and Ho Chi Minh City.",
          citeIds: ["wiki-grab", "grab-about"],
          kind: "reporting",
        },
        {
          text: "The decisive turning point arrived in March 2018 when Uber retreated — selling its Southeast Asian ride-hailing and Uber Eats operations to Grab in exchange for a 27.5% equity stake. Consolidation eased cash burn, yet instantly drew fierce antitrust pushback. In September 2018, Singapore's Competition and Consumer Commission (CCCS) ruled the deal substantially lessened competition, levying ~S$6.42M in fines on Grab and ~S$6.58M on Uber while banning driver exclusivity clauses (fines upheld on appeal in January 2021).",
          citeIds: ["cccs-grab-uber", "wiki-grab"],
          kind: "reporting",
        },
        {
          text: "On December 2, 2021, Grab completed a historic Nasdaq listing via a SPAC merger with Altimeter Growth Corp., debuting near a $40B valuation. Months later, surging interest rates hammered unprofitable growth stocks worldwide. Grab responded by slashing consumer promo codes and driver bonuses, launching GrabMaps commercially in June 2022 to cut third-party software costs, and opening licensed digital banks — GXS Bank in Singapore (September 2022), GXBank in Malaysia (September 2023), and Superbank in Indonesia (2024).",
          citeIds: ["grab-20f-2025", "grab-about"],
          kind: "disclosed",
        },
        {
          text: "The financial pivot stunned skeptics. Between FY22 and FY25, Grab's group revenue more than doubled from $1,433M to $3,370M while Group Adjusted EBITDA surged from −$793M (FY22) and −$22M (FY23) to +$313M (FY24) and +$500M (FY25) — proving a Southeast Asian super-app can scale profitably without endless venture subsidies.",
          citeIds: ["grab-20f-2025", "grab-20f-2024"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Landmark antitrust ruling: CCCS (2018)",
          body: "Unlike U.S. mergers reviewed pre-closing, Grab and Uber closed their deal before notifying Singapore regulators. The CCCS response set a tough ASEAN precedent: post-merger fines, open-driver mandates, and tighter merger-control scrutiny across regional digital platforms.",
          kind: "reporting",
          citeIds: ["cccs-grab-uber"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Engineered for gridlock, cash, alleys, and two wheels",
      lead: "Winning Southeast Asia meant rewriting every Western assumption inside ride-hailing software.",
      paragraphs: [
        {
          text: "Traffic in Jakarta, Manila, and Bangkok routinely crawls at walking pace during rush hour. A sedan trapped in standstill gridlock destroys driver hourly income and ruins rider ETAs. GrabBike and GrabFood's dense motorbike fleets slip cleanly down side lanes, turning a 50-minute car commute into a 15-minute hop at a fraction of the fare — while sharing the exact same two-wheel fleet between commuters and hot lunches.",
          citeIds: ["grab-about"],
          kind: "analysis",
        },
        {
          text: "Payment reality demanded equal humility. When Grab expanded rapidly in the mid-2010s, most Southeast Asian consumers lacked credit cards. Allowing cash fares dramatically widened top-of-funnel demand — and later served as the on-ramp converting cash riders into GrabPay wallet users and digital banking depositors.",
          citeIds: ["grab-about"],
          kind: "analysis",
        },
        {
          text: "Perhaps Grab's most underrated engineering moat is GrabMaps, launched externally in June 2022. Standard global satellite maps frequently missed newly built housing estates, unmarked kampungs, pedestrian shortcuts, and exact mall entrances. Grab equipped its own driver fleet to gather hyper-local street imagery and GPS telemetry, building maps accurate enough to cut third-party mapping costs drastically while shrinking pickup confusion.",
          citeIds: ["grab-about", "grab-20f-2025"],
          kind: "reporting",
        },
        {
          text: "Wrapping these utilities together are GrabUnlimited subscriptions, Saver affordable tiers (matching price-sensitive riders with slightly longer pickup windows), and embedded digital banks (GXS, GXBank, Superbank) that turn everyday spare change and driver earnings into interest-bearing deposits and micro-loans.",
          citeIds: ["grab-20f-2025", "grab-about"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Hyper-localization beyond translation",
          body: "True localization isn't translating English buttons into Thai or Bahasa. It is redesigning core flows around cash change, landmark-based pickup pins ('near the blue awning'), motorbike helmets, and instant driver micro-loans.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Why Mobility anchors the super-app P&L",
      lead: "Mobility generates Grab's strongest recurring segment margins — quietly funding habit growth across Deliveries and emerging Digital Banking.",
      paragraphs: [
        {
          text: "Trace Grab's five-year revenue arc (FY21–FY25) from SEC Form 20-F filings: total group revenue rose nearly fivefold from $675M in FY21 to $3,370M in FY25. Core Mobility revenue grew steadily every single year — $456M (FY21), $639M (FY22), $871M (FY23), $1,047M (FY24), and $1,219M (FY25) — propelled by $7.9B in FY25 Mobility GMV (+19% YoY).",
          citeIds: ["grab-20f-2025", "grab-20f-2024"],
          kind: "disclosed",
        },
        {
          text: "Notice an essential accounting detail before comparing Grab against Uber or Lyft. Under IFRS, Grab deducts many consumer discounts and partner incentives directly from revenue (contra-revenue). Thus FY25 Mobility revenue ($1,219M) equals roughly 15.4% of Mobility GMV ($7.9B) — half of Uber's ~30.4% headline Mobility ratio, even though Grab's underlying Mobility segment is highly profitable. Never compare raw take-rate percentages blindly across GAAP/IFRS reporting styles.",
          citeIds: ["grab-20f-2025"],
          kind: "disclosed",
        },
        {
          text: "Super-app economics work like a relay race. Mobility attracts commuters reliably with high-margin fares and airport demand; GrabFood and GrabMart capture evening and weekend spend using the exact same rider/driver pool; GrabAds layers high-margin sponsored placements on top of search feeds; and Digital Financial Services captures interest spread on loans and deposits grounded in verified live income streams.",
          citeIds: ["grab-20f-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: contra-revenue incentives",
          body: "When a platform gives a rider a $2 discount code or pays a driver a $3 bonus, accounting rules sometimes subtract that money directly from revenue (contra-revenue) rather than listing it under marketing expense. Lowering subsidies therefore lifts net revenue AND profit simultaneously.",
          kind: "analysis",
        },
        {
          title: "The $1.29B Adjusted EBITDA swing",
          body: "FY21: −$771M · FY22: −$793M · FY23: −$22M · FY24: +$313M · FY25: +$500M. Few post-2021 SPAC listings achieved a cleaner multi-year swing into durable cash-generating operations.",
          kind: "disclosed",
          citeIds: ["grab-20f-2025", "grab-20f-2024"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Data-driven lending, local moats, and defending against GoTo",
      lead: "Building one app across rides, meals, and regulated banking unlocks rare retention — alongside multi-industry risk.",
      paragraphs: [
        {
          text: "Grab's deepest strategic wager is that transaction data equals credit collateral. Traditional Southeast Asian banks historically ignored motorbike couriers, gig drivers, and tiny cash-only hawker stalls because they lacked payslips or credit histories. Because Grab watches every trip completed and every bowl of noodles sold inside its platform, GrabFin and its digital banks can underwrite small working-capital loans and automatically repay fractions from daily earnings.",
          citeIds: ["grab-20f-2025", "grab-about"],
          kind: "analysis",
        },
        {
          text: "At the same time, Grab faces fierce, persistent competition across its largest country — Indonesia — where GoTo (Gojek + Tokopedia) fights furiously on affordability and local loyalty, alongside nimble low-commission challengers like inDrive and ComfortDelGro's Zig. Rather than returning to reckless cash burn, Grab leans on product segmentation: Saver tiers for budget-conscious daily riders, Priority/Executive tiers for tourists and business travelers, and GrabUnlimited cross-vertical loyalty.",
          citeIds: ["grab-20f-2025"],
          kind: "analysis",
        },
        {
          text: "Owning GrabMaps adds quiet strategic leverage too. Lower per-request routing costs improve unit economics on every single ride and delivery — compounding across hundreds of millions of annual transactions.",
          citeIds: ["grab-about"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Super-app moat vs. banking risk",
          body: "Software marketplaces scale with low balance-sheet risk; lending scales by risking depositor and shareholder capital. Grab's long-term upside depends heavily on keeping loan defaults tightly controlled as credit portfolios grow.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Super-app power vs. home-screen clutter",
      lead: "Every new service tile fights for precious pixels against a soaked commuter trying to summon a car in fifteen seconds.",
      paragraphs: [
        {
          text: "A super-app creates a classic Product Management paradox. Adding insurance, hotel bookings, grocery packs, loans, and loyalty games promises higher lifetime value (LTV) — yet cramming too many icons onto the home screen slows down the core 1-tap ride job. Grab's best PM discipline centers on progressive disclosure: keep Transport and Food giant and effortless at the top, while surfacing lending, savings, or bill pay contextually right after a completed shift or payout.",
          kind: "analysis",
        },
        {
          text: "Multi-modal routing is another subtle triumph. Across Bangkok or Jakarta, the app must estimate whether a motorbike weaving through traffic beats a sedan in heavy rain — and switch recommendations dynamically as weather shifts. During tropical downpours, driver supply dries up while rider requests explode, forcing instant balancing of surge pricing, rain incentives, and ETA expectations.",
          kind: "analysis",
        },
        {
          text: "Finally, Saver tiers showcase smart behavioral segmentation. Instead of slashing prices globally (wrecking margins on time-sensitive corporate airport rides), Grab asks budget-minded students and commuters to trade a few minutes of patience for a lower fare — smoothing peak fleet utilization while defending market share against low-cost rivals.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: price discrimination via time",
          body: "Charging business travelers more for instant pickup while offering budget riders a cheaper 'Saver' option with a 5–10 minute flexible window maximizes both fleet utilization and total profit — without relying on blunt subsidies.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Market concentration, platform fees, and post-SPAC expectations",
      lead: "Leading eight diverse Asian markets attracts intense scrutiny from antitrust watchdogs, small merchants, and gig-worker groups alike.",
      paragraphs: [
        {
          text: "Grab's dominance following the 2018 Uber exit forever changed Southeast Asian digital antitrust enforcement. Singapore's CCCS ruling — concluding the merger substantially lessened competition and imposing S$13M in combined fines plus binding remedies — signaled clearly that regional watchdogs would no longer sit back while dominant apps consolidated.",
          citeIds: ["cccs-grab-uber"],
          kind: "reporting",
        },
        {
          text: "On the street, driver-partners and small food merchants continually navigate the tension between digital reach and platform fees. When Grab pulled back heavy subsidies after 2021 to achieve profitability, riders noticed higher peak fares, merchants faced ad-spend competition to stay visible, and drivers voiced frustration over fuel costs and commission structures.",
          citeIds: ["wiki-grab", "grab-20f-2025"],
          kind: "reporting",
        },
        {
          text: "Investors also watched Grab's post-SPAC valuation reset critically. Falling sharply from its 2021 debut valuation underlined the hazards of boom-era projections, though disciplined execution across FY23–FY25 rebuilt credibility substantially.",
          citeIds: ["grab-20f-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Balancing three stakeholders",
          body: "In a profitable post-subsidy super-app, every extra dollar of margin comes from some blend of slightly higher rider fees, merchant commissions/ads, driver take rates, or banking spread. Managing perceived fairness across all three groups defines Grab's civic license to operate.",
          kind: "analysis",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Scaling profitable digital banks atop urban mobility",
      lead: "With $3.37B revenue, $500M Adjusted EBITDA, and 50M+ Monthly Transacting Users, Grab exits FY25 financially stronger than at any point in its history.",
      paragraphs: [
        {
          text: "Having survived the brutal SPAC reset and proved sustainable profitability across FY24–FY25, Grab now pivots to its next growth chapter: turning regulated digital banks (GXS Bank in Singapore, GXBank in Malaysia, and Superbank in Indonesia) into durable profit centers alongside steady double-digit growth in Mobility and Deliveries.",
          citeIds: ["grab-20f-2025", "grab-about"],
          kind: "disclosed",
        },
        {
          text: "Key strategic variables loom ahead in 2026 and beyond: defending Indonesian share against GoTo and low-commission challengers, scaling tourism/airport mobility as Asian travel keeps booming, capturing high-margin advertising spend inside GrabFood/GrabMart, and cautiously piloting autonomous-vehicle collaborations in tightly regulated hubs like Singapore.",
          citeIds: ["grab-20f-2025"],
          kind: "analysis",
        },
        {
          text: "What remains unknown publicly: exact country-by-country EBITDA and market share breakdowns, granular CAC/LTV payback across 2-wheel vs. 4-wheel cohorts, monthly driver churn rates, and long-cycle credit default performance across newly onboarded micro-lending cohorts.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "What to watch in Grab's next Form 20-F",
          body: "Track three numbers together: Mobility GMV growth (demand health), Group Adjusted EBITDA margin (subsidy discipline), and Financial Services loan growth alongside credit-loss provisions (banking durability).",
          kind: "analysis",
          citeIds: ["grab-20f-2025"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Stakeholder perspectives (contextualized)",
    note: "Recurring themes reported across Southeast Asian markets — qualitative context, not formal polling.",
    items: [
      {
        role: "Rider / Customer",
        dateContext: "2024–2025",
        summary:
          "Commuters and regional travelers love using one reliable app with familiar pricing across Singapore, Bangkok, Kuala Lumpur, and Manila, while noting fewer deep promo codes and steeper peak-hour surcharges than pre-2022.",
        citeIds: ["grab-about"],
      },
      {
        role: "Driver / Partner",
        dateContext: "2023–2025",
        summary:
          "Full-time drivers value continuous cross-vertical earning opportunities (switching between rides, parcels, and GrabFood) and GrabFin access, while raising recurring concerns over fuel expenses, platform commissions, and competing apps.",
        citeIds: ["wiki-grab", "grab-20f-2025"],
      },
      {
        role: "City / Regulator",
        dateContext: "2018–2025",
        summary:
          "ASEAN regulators balance Grab's positive digital-inclusion and banking reach against strict antitrust scrutiny (exemplified by Singapore's CCCS remedies) and driver social-protection debates.",
        citeIds: ["cccs-grab-uber"],
      },
      {
        role: "Merchant / Restaurant",
        dateContext: "2024–2025",
        summary:
          "Independent hawkers and restaurant chains rely on GrabFood for incremental digital volume and GrabFin cash-flow advances, while balancing commission rates and in-app advertising spend to stay visible.",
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
      note: "Primary source for FY25 group revenue ($3,370M), Mobility revenue ($1,219M), Mobility GMV ($7.9B), Adjusted EBITDA ($500M), and 50M+ MTUs.",
    },
    {
      id: "grab-20f-2024",
      title: "Grab Holdings Limited Historical Form 20-F Filings (FY21–FY24)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1855612",
      publishedDate: "2025-03-14",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Documents FY21–FY24 revenue ($675M / $1,433M / $2,359M / $2,797M), Mobility revenue ($456M / $639M / $871M / $1,047M), and Adjusted EBITDA turnaround.",
    },
    {
      id: "grab-about",
      title: "About Grab — Mission, GrabMaps, Digital Banks & Footprint",
      publisher: "Grab Holdings Limited",
      url: "https://www.grab.com/sg/about/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Official company site",
    },
    {
      id: "cccs-grab-uber",
      title: "CCCS Decision & Appeal Outcome on Grab–Uber Merger",
      publisher: "Competition and Consumer Commission of Singapore",
      url: "https://www.cccs.gov.sg/",
      publishedDate: "2018-09-24",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
      note: "Infringement decision fining Grab ~S$6.42M and Uber ~S$6.58M; upheld by Competition Appeal Board in January 2021.",
    },
    {
      id: "wiki-grab",
      title: "Grab (company) — History, MyTeksi & Uber SEA transaction",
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
      asset: "Marketplace flow, money flow & FY21–FY25 growth chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
