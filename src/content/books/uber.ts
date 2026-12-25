import type { CompanyBook } from "../types";

export const uberBook: CompanyBook = {
  slug: "uber",
  name: "Uber",
  editionNumber: "Story 01",
  siblingBookSlug: "uber-eats",
  siblingBookNote:
    "Looking specifically for Uber's food, grocery, and convenience business? Read its separate Delivery segment dossier: Uber Eats in Food Delivery & Local Commerce.",
  subtitle:
    "From a snowy Paris taxi pain point to a $193B Gross Bookings global mobility and delivery platform",
  parentRelationship:
    "Independent publicly listed parent company: Uber Technologies, Inc. (NYSE: UBER; IPO May 10, 2019). This profile focuses on Uber's core ride-hailing (Mobility) segment — distinct from the Uber Eats (Delivery) story in the Food Delivery & Local Commerce system, though both share one wallet, identity graph, and Uber One membership.",
  currentStatus:
    "Publicly listed (NYSE: UBER) · Profitable across Mobility and Delivery; $193.5B FY25 total Gross Bookings",
  founded: "March 2009 (as UberCab in San Francisco); app launched May 2010",
  founders: ["Garrett Camp", "Travis Kalanick"],
  headquarters: "San Francisco, California, United States",
  geographies:
    "70+ countries worldwide across North America, Europe, Latin America, Australia/NZ, South Asia, and parts of Africa/Middle East. Exited China (2016 to DiDi), Russia/CIS (2017–2023 JV), Southeast Asia (2018 to Grab), and India food delivery (2020 to Zomato).",
  primaryOffering:
    "On-demand passenger ride-hailing (UberX, Comfort, Black, Share, Moto, Auto, Taxi), airport reservations, Uber for Business, and cross-platform Uber One membership — alongside the separate Delivery (Uber Eats) and Freight segments.",
  oneMinuteSummary:
    "Uber began in 2009 when Garrett Camp and Travis Kalanick imagined pressing a button to summon a black car in San Francisco. Scaling aggressively city by city with dynamic surge pricing and independent drivers, Uber reshaped urban transit, survived costly international wars by trading exits for equity stakes in DiDi, Grab, and Zomato, listed in May 2019, and turned Mobility into a high-margin global engine generating $97.5B in Gross Bookings and $7.9B in Adjusted EBITDA in FY25.",
  readingTimeMinutes: 15,
  visual: {
    orbitIndex: 1,
    orbitRadius: 9.2,
    planetSize: 1.58,
    orbitSpeed: 0.044,
    startAngle: 0.55,
    color: "#e2e8f0",
    secondaryColor: "#334155",
    ring: true,
    ringColor: "#94a3b8",
    tagline: "The black-car button that rewired global ride-hailing and spun off Uber Eats.",
    regionLabel: "Global (70+ countries)",
    foundingYear: 2009,
    parentNote: "Parent company (NYSE: UBER) · Mobility focus",
  },
  flowDiagram: {
    title: "How Uber matches a rider, a driver, and dynamic pricing in seconds",
    caption:
      "Orbitory-created original diagram of Uber's core Mobility marketplace (separate from the Uber Eats Delivery segment).",
    nodes: [
      {
        role: "Customer",
        summary: "Opens the app seeking reliable, cashless point-to-point transport.",
        steps: [
          "Enters destination and compares upfront fare estimates (UberX, Share, Black, Auto/Taxi)",
          "Confirms pickup pin and watches matched car ETA in real time",
          "Pays automatically, rates driver, and optionally tips or adds Uber One savings",
        ],
      },
      {
        role: "Platform",
        summary: "Uber's dispatch, routing, and upfront-pricing engine balances city supply and demand.",
        steps: [
          "Predicts local demand spikes and adjusts surge pricing dynamically",
          "Matches rider to optimal nearby driver considering ETA, route, and safety checks",
          "Processes payment, insurance coverage, fraud checks, and Uber One benefits",
        ],
      },
      {
        role: "Merchant",
        summary: "Fleet partners, taxi operators, corporate travel managers, and advertisers.",
        steps: [
          "Local taxi fleets plug into Uber's demand pool via Uber Taxi integrations",
          "Enterprises manage employee travel budgets inside Uber for Business",
          "Brands place journey-based ads inside the Mobility app surface",
        ],
      },
      {
        role: "Courier",
        summary: "Independent drivers (cars, taxis, motorbikes, or EVs) earning per trip.",
        steps: [
          "Chooses when and where to go online; can toggle Mobility or Delivery in many cities",
          "Views upfront fare/distance estimate before accepting a ride request",
          "Receives trip payout, incentives/quests, and 100% of passenger tips",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Uber's Mobility segment",
    caption:
      "Orbitory-created original diagram separating passenger Gross Bookings from Uber's recognized Mobility revenue.",
    steps: [
      {
        actor: "Rider",
        action: "Pays total fare",
        detail:
          "Base fare + distance/time/upfront estimate + dynamic surge + booking/regulatory fees + tolls/taxes + optional tip.",
      },
      {
        actor: "Uber (Mobility segment)",
        action: "Retains service fee & take rate",
        detail:
          "In FY25, Uber generated $29.7B Mobility Revenue on $97.5B Mobility Gross Bookings (~30.4% implied headline ratio, boosted by pass-through insurance/regulatory fees under principal accounting in certain markets).",
      },
      {
        actor: "Driver / Partner",
        action: "Receives net trip earnings",
        detail:
          "Rider payment minus Uber's service fee, commercial auto insurance allocation, and statutory local taxes/fees, plus 100% of tips.",
      },
      {
        actor: "Insurers & Regulators",
        action: "Receive mandated coverage & fees",
        detail:
          "Commercial ride-share liability insurance, airport pickup surcharges, congestion fees, and local transit assessments.",
      },
    ],
    definitionsNote:
      "Crucial distinction: Total company Gross Bookings ($193.5B in FY25) combine Mobility ($97.5B), Delivery/Uber Eats (covered in its own story), and Freight. Do not confuse Mobility Gross Bookings with Uber's total GAAP Revenue ($52.0B in FY25).",
  },
  timeline: [
    {
      date: "2009-03",
      title: "Founded as UberCab in San Francisco",
      summary:
        "Garrett Camp and Travis Kalanick formed UberCab after struggling to hail taxis in Paris and San Francisco; beta testing began with three black town cars in May 2010.",
      category: "Origin",
      citeIds: ["wiki-uber", "uber-offerings"],
    },
    {
      date: "2010-10",
      title: "Shortened name to Uber after regulatory notice",
      summary:
        "San Francisco regulators issued a cease-and-desist objecting to the word 'Cab'; the company dropped 'Cab' and kept rolling out.",
      category: "Regulation & Labor",
      citeIds: ["wiki-uber"],
    },
    {
      date: "2012-07",
      title: "Launched UberX (lower-cost peer rides)",
      summary:
        "Expanding beyond black limousines into everyday cars unlocked massive driver supply, lower fares, and hyperlocal network density.",
      category: "Product",
      citeIds: ["wiki-uber", "uber-offerings"],
    },
    {
      date: "2016–2018",
      title: "Strategic exits in China & Southeast Asia",
      summary:
        "Sold Uber China to DiDi (Aug 2016) and Southeast Asia operations to Grab (Mar 2018) in exchange for equity stakes, ending destructive subsidy wars.",
      category: "Crisis & Exit",
      citeIds: ["wiki-uber", "wiki-didi", "wiki-grab"],
    },
    {
      date: "2019-05",
      title: "IPO on NYSE ($45/share)",
      summary:
        "Uber Technologies, Inc. listed on May 10, 2019 under ticker UBER, one of the largest U.S. tech IPOs of the decade.",
      category: "Funding & Listing",
      citeIds: ["uber-10k-2025", "wiki-uber"],
    },
    {
      date: "2020-11",
      title: "California Prop 22 passed",
      summary:
        "Voters approved a ballot measure preserving independent-contractor status for app drivers with minimum-earnings floors and healthcare stipends (later upheld by the California Supreme Court in 2024).",
      category: "Regulation & Labor",
      citeIds: ["wiki-uber", "harvard-law-uber"],
    },
    {
      date: "2021-02",
      title: "UK Supreme Court ruling: Uber BV v Aslam",
      summary:
        "Unanimously ruled on February 19, 2021 that UK Uber drivers are 'workers' entitled to minimum wage, holiday pay, and rest breaks — a landmark European gig-work precedent.",
      category: "Regulation & Labor",
      citeIds: ["uksc-aslam-2021"],
    },
    {
      date: "2024–2025",
      title: "Mobility hits $97.5B Gross Bookings & $7.9B Adj. EBITDA",
      summary:
        "FY25 SEC Form 10-K showed 13.6B total company trips (+20% YoY), $193.5B total Gross Bookings, $52.02B total revenue, and $8.73B consolidated Adjusted EBITDA.",
      category: "Market",
      citeIds: ["uber-10k-2025"],
    },
  ],
  growthSeries: {
    title: "Uber Mobility Gross Bookings & Revenue (FY23–FY25)",
    subtitle: "Disclosed annual SEC Form 10-K segment figures · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote:
      "Calendar years ending December 31 from Uber Technologies, Inc. Form 10-K filings (Mobility segment only — excludes Uber Eats/Delivery and Freight).",
    sourceNote: "Uber Technologies, Inc. SEC Form 10-K (FY24 and FY25).",
    citeIds: ["uber-10k-2025"],
    primaryLabel: "Mobility Gross Bookings ($B)",
    primaryPoints: [
      { period: "FY23", value: 68.8 },
      { period: "FY24", value: 83.0 },
      { period: "FY25", value: 97.5 },
    ],
    secondaryLabel: "Mobility Revenue ($B)",
    secondaryPoints: [
      { period: "FY23", value: 19.8 },
      { period: "FY24", value: 25.1 },
      { period: "FY25", value: 29.7 },
    ],
    caveat:
      "FY23–FY25 Mobility Revenue/Gross Bookings ratio hovers near ~29%–30% partly because Uber acts as principal for certain insurance/tax pass-throughs (especially in the UK) rather than keeping 30% as pure net margin.",
  },
  strategicBets: [
    {
      title: "UberX: from luxury black cars to everyday supply",
      when: "2012",
      bet: "Open the marketplace to ordinary drivers using their own vehicles instead of only licensed limos.",
      whyItMadeSense:
        "Black cars solved reliability for wealthy riders, but supply density was too thin to cut wait times across whole cities.",
      outcome:
        "Massively expanded driver supply, cut ETAs, and turned Uber from a niche car service into a mass-market daily habit.",
      tradeoff:
        "Triggered intense conflicts with licensed taxi industries, insurance complexity, and global regulatory scrutiny.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-uber", "uber-offerings"],
    },
    {
      title: "Trading losing regional wars for equity",
      when: "2016–2020",
      bet: "Sell China (DiDi), Southeast Asia (Grab), and India food delivery (Zomato) operations rather than burning endless cash.",
      whyItMadeSense:
        "Local rivals matched Uber's subsidies and navigated domestic regulation more effectively.",
      outcome:
        "Cleared the path to durable company-wide profitability while keeping upside via minority equity stakes.",
      tradeoff:
        "Ceded direct operational control over the world's largest emerging-market populations.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-uber", "wiki-didi", "wiki-grab"],
    },
    {
      title: "One super-platform: Mobility + Delivery + Uber One",
      when: "2019–present",
      bet: "Cross-sell riders into food/grocery delivery (Uber Eats) and tie both together with Uber One.",
      whyItMadeSense:
        "Acquiring a rider once and monetizing them on both commutes and dinner dramatically improves LTV/CAC and driver utilization.",
      outcome:
        "Helped lift total trips to 13.6B in FY25 with $193.5B total Gross Bookings and $8.73B consolidated Adjusted EBITDA.",
      tradeoff:
        "Complex multi-segment operations and ongoing balancing of subsidies across two distinct marketplaces.",
      analysisLabel: "Observed outcome",
      citeIds: ["uber-10k-2025", "uber-offerings"],
    },
    {
      title: "Autonomous vehicle partnerships (not going it alone)",
      when: "2020–present",
      bet: "Divest internal self-driving R&D (ATG) and partner with AV leaders to deploy robotaxis on Uber's demand network.",
      whyItMadeSense:
        "Building safe Level 4 autonomy burned billions yearly; owning the customer demand graph is capital-light.",
      outcome:
        "Reduced cash burn materially while positioning Uber as an aggregation layer for emerging autonomous fleets.",
      tradeoff:
        "Risk that top AV providers eventually build direct consumer apps and bypass Uber's take rate.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["uber-10k-2025", "uber-offerings"],
    },
  ],
  criticisms: [
    {
      theme: "Driver classification & pay transparency",
      period: "Both",
      summary:
        "Courts and regulators worldwide have challenged Uber's independent-contractor model — culminating in the UK Supreme Court's 2021 Uber BV v Aslam ruling granting 'worker' status, contrasted with California's Prop 22 ballot exemption.",
      companyResponse:
        "Uber advocates flexible earnings models with portable benefits and supports location-specific floors such as Prop 22 and UK worker-status holiday/pension protections.",
      citeIds: ["uksc-aslam-2021", "harvard-law-uber"],
    },
    {
      theme: "Commercial insurance inflation & passenger fares",
      period: "Ongoing",
      summary:
        "Rising U.S. auto-insurance costs have pushed up passenger fares and widened the visible gap between what riders pay and what drivers take home.",
      companyResponse:
        "Uber discloses insurance cost pressures in SEC risk factors and promotes safety tech and policy reform to curb claim costs.",
      citeIds: ["uber-10k-2025"],
    },
    {
      theme: "Historic governance & 'greyball' controversies",
      period: "Historic",
      summary:
        "Prior to its 2017 leadership reset, Uber faced widespread criticism for aggressive regulatory defiance, workplace culture failures, and competitive tactics.",
      companyResponse:
        "Under CEO Dara Khosrowshahi (appointed 2017), Uber overhauled governance, adopted cooperative city/taxi partnerships, and settled historic probes.",
      citeIds: ["wiki-uber"],
    },
  ],
  metricsChapter: [
    {
      term: "Mobility Gross Bookings",
      shortLabel: "Gross fare volume",
      plainDefinition:
        "Total dollar value riders pay for Mobility trips (including taxes, tolls, and fees), excluding tips.",
      formula: "Sum of completed trip fares + booking/regulatory fees + tolls (excl. tips)",
      workedExample:
        "Illustrative: If 1 million rides average $18.00 each, Mobility Gross Bookings equal $18.0 million.",
      decisionUse:
        "Measures true city-level demand scale before accounting classification changes.",
      caveat:
        "Gross Bookings are NOT Uber's revenue — the majority flows through to drivers, insurers, and regulators.",
      companyObservedValue: "$97.5B (Mobility segment); $193.5B total company",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["uber-10k-2025"],
    },
    {
      term: "Mobility Revenue & Implied Take Rate",
      shortLabel: "Segment revenue share",
      plainDefinition:
        "Revenue Uber recognizes from Mobility rides divided by Mobility Gross Bookings.",
      formula: "Mobility Revenue ÷ Mobility Gross Bookings × 100",
      workedExample:
        "Illustrative: $29.7B ÷ $97.5B ≈ 30.5% headline ratio (note pass-through effects).",
      decisionUse:
        "Tracks pricing power, advertising uplift, and accounting structure over time.",
      caveat:
        "Not pure profit margin: principal accounting in markets like the UK records certain pass-through costs in both revenue and cost of revenue.",
      companyObservedValue: "$29.7B Mobility Revenue (~30.4% of Mobility GB)",
      companyObservedPeriod: "FY2025 (calculated from 10-K)",
      valueStatus: "Calculated",
      citeIds: ["uber-10k-2025"],
    },
    {
      term: "Total Completed Trips",
      shortLabel: "Platform activity",
      plainDefinition:
        "Combined count of completed passenger rides and deliveries across Uber's platform.",
      formula: "Count of completed Mobility + Delivery trips",
      workedExample:
        "Illustrative: 13.6B annual trips ≈ 37 million completed rides/deliveries per day.",
      decisionUse:
        "Shows underlying real-world usage frequency without currency or price inflation distortion.",
      caveat:
        "Combines both Mobility and Delivery trips in Uber's headline annual metric.",
      companyObservedValue: "13.6 billion (+20% YoY)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["uber-10k-2025"],
    },
    {
      term: "Mobility Segment Adjusted EBITDA",
      shortLabel: "Core operating cash proxy",
      plainDefinition:
        "Segment operating earnings before interest, taxes, depreciation, stock-based compensation, and corporate overhead.",
      formula: "Segment Revenue − Direct trip/driver/insurance/ops costs (non-GAAP)",
      workedExample:
        "Illustrative: $7.9B ÷ $97.5B = 8.1% of Mobility Gross Bookings.",
      decisionUse:
        "Shows how much cash the core ride-hailing engine generates to fund growth or buybacks.",
      caveat:
        "Excludes stock-based compensation and unallocated corporate R&D/G&A.",
      companyObservedValue: "$7.90B (Mobility); $8.73B consolidated",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["uber-10k-2025"],
    },
    {
      term: "City-Level CAC, LTV & Driver Churn",
      shortLabel: "Private unit economics",
      plainDefinition:
        "Exact cost to acquire a rider/driver, lifetime contribution per rider, and monthly driver retention rate.",
      formula: "CAC = Sales & marketing ÷ New riders; LTV = Contribution margin × Avg trips/life",
      workedExample:
        "Illustrative only: If a rider costs $22 to acquire and generates $5.50 contribution/month, payback takes ~4 months.",
      decisionUse:
        "Determines when city launch subsidies pay back.",
      caveat:
        "Uber does not publicly break out city-level CAC, LTV, or monthly driver churn rates.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The parent company behind the global ride-hailing button",
      lead: "Open the Uber app and you are using the Mobility segment of Uber Technologies, Inc. (NYSE: UBER) — the same public company that operates Uber Eats in our Food Delivery & Local Commerce system.",
      paragraphs: [
        {
          text: "Orbitory keeps Uber (core ride-hailing) and Uber Eats (food/grocery delivery) as two distinct company stories inside their respective solar systems so beginners can study passenger transport economics separately from restaurant logistics — while always making clear both live inside one parent company.",
          kind: "analysis",
        },
        {
          text: "In FY25, Uber Technologies generated $193.5 billion in total Gross Bookings across 13.6 billion trips, $52.02 billion in revenue, and $8.73 billion in consolidated Adjusted EBITDA — with core Mobility contributing $97.5 billion in Gross Bookings and $7.90 billion in segment Adjusted EBITDA.",
          citeIds: ["uber-10k-2025"],
          kind: "disclosed",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Stranded in Paris with a simple frustration",
      lead: "In winter 2008–2009, entrepreneurs Garrett Camp and Travis Kalanick struggled to find a cab in Paris — sparking the idea for a tap-a-button black car service.",
      paragraphs: [
        {
          text: "Initially called UberCab (founded March 2009 in San Francisco), the earliest product beta-tested in May 2010 using just three luxury black cars. GPS smartphones solved the two hardest parts of street hailing: knowing exactly where the rider stood and eliminating cash friction at drop-off.",
          citeIds: ["wiki-uber", "uber-offerings"],
          kind: "reporting",
        },
        {
          text: "When San Francisco regulators objected to the word 'Cab' in late 2010, the team dropped it to become Uber. The decisive unlock came in 2012 with UberX — inviting ordinary drivers in everyday sedans onto the platform.",
          citeIds: ["wiki-uber"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Subsidy wars, strategic retreats, and profitable scale",
      lead: "Uber's first decade prioritized speed at any cost; its second turned global scale into disciplined cash flow.",
      paragraphs: [
        {
          text: "Between 2014 and 2018, Uber waged expensive battles against local champions from Beijing to Singapore before swapping losing operations for equity stakes in DiDi (2016) and Grab (2018). After listing on the NYSE on May 10, 2019 at $45 per share, Uber pivoted hard toward profitability, asset-light AV partnerships, and cross-selling Uber Eats.",
          citeIds: ["uber-10k-2025", "wiki-uber"],
          kind: "reporting",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "A two-sided dispatch engine with multi-tier products",
      lead: "Uber's core product challenge is keeping rider wait times under five minutes while keeping drivers busy enough to stay online.",
      paragraphs: [
        {
          text: "Modern Uber Mobility spans budget options (UberX, Share, Moto, Auto), comfort tiers (Comfort, Black, Reserve), local taxi integrations (Uber Taxi), and enterprise travel (Uber for Business). Upfront pricing hides complex matching math behind a single confirmed fare.",
          citeIds: ["uber-offerings"],
          kind: "disclosed",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Why $97.5B in rides yields $29.7B in revenue",
      lead: "Ride-hailing is a high-frequency, low-net-margin physical marketplace where insurance and driver pay dominate every fare.",
      paragraphs: [
        {
          text: "Gross Bookings capture the full fare a rider pays (excluding tips). Under GAAP, Uber recognizes its service fee as revenue — except in certain jurisdictions like the UK where principal accounting includes pass-through costs such as taxes or insurance inside both revenue and cost of revenue.",
          citeIds: ["uber-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "That distinction matters for beginners: a ~30% headline revenue-to-Gross-Bookings ratio does NOT mean Uber pockets 30% profit on every ride. Actual segment Adjusted EBITDA in FY25 was $7.90B — roughly 8.1% of Mobility Gross Bookings.",
          citeIds: ["uber-10k-2025"],
          kind: "analysis",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Four bets that turned cash burn into a compounding platform",
      lead: "Each major pivot traded short-term control or purity for liquidity, density, and capital efficiency.",
      paragraphs: [
        {
          text: "Uber's enduring moat is multi-product liquidity: drivers toggle between rides and food delivery to smooth dead hours, while riders accumulate habits across commutes, airports, and dinner under Uber One.",
          citeIds: ["uber-10k-2025"],
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Managing a live physical marketplace measured in seconds",
      lead: "In ride-hailing, UX is ETA: every extra minute of pickup delay or cancelled trip breaks trust on both sides.",
      paragraphs: [
        {
          text: "Customer job: 'Get me somewhere safely, predictably, and without haggling.' Core flywheel: more riders → shorter idle gaps for drivers → higher driver hourly earnings → more drivers online → lower ETAs and prices → even more riders.",
          kind: "analysis",
        },
        {
          text: "The hardest PM trade-off is dynamic surge pricing: economically, higher fares pull drivers into busy zones and clear queues; psychologically, sudden spikes feel unfair during rainstorms or emergencies.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Labor classification, insurance inflation, and urban congestion",
      lead: "No modern consumer app has reshaped labor law and municipal transport rules as visibly as Uber.",
      paragraphs: [
        {
          text: "The contrast between the UK Supreme Court's 2021 Uber BV v Aslam decision (drivers are 'workers' entitled to minimum wage and holiday pay) and California's Prop 22 ballot measure shows how the same business model faces sharply different legal outcomes across democracies.",
          citeIds: ["uksc-aslam-2021", "harvard-law-uber"],
          kind: "reporting",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "What comes next: autonomous fleets and super-platform depth",
      lead: "Entering 2026, Uber is the profitable global benchmark for multi-modal urban mobility — yet autonomy remains its biggest strategic unknown.",
      paragraphs: [
        {
          text: "The key open question for the next decade is whether Uber remains the indispensable demand aggregator for robotaxis or whether autonomous vehicle operators eventually capture direct rider relationships themselves.",
          kind: "analysis",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Rider & driver perspectives (contextualized)",
    note: "Summarized recurring themes from public regulatory records, driver advocacy, and consumer feedback — not statistical averages.",
    items: [
      {
        role: "Customer",
        dateContext: "2024–2025",
        summary:
          "Riders praise upfront fare certainty, airport pickup ease, and safety pins, while frequently criticizing sharp weather surges and occasional driver cancellations.",
        citeIds: ["uber-offerings"],
      },
      {
        role: "Courier / Rider",
        dateContext: "2021–2025",
        summary:
          "Drivers value schedule flexibility and the ability to switch between rides and Eats, while raising concerns over net earnings after fuel, insurance, and maintenance.",
        citeIds: ["uksc-aslam-2021", "harvard-law-uber"],
      },
      {
        role: "Merchant / Restaurant",
        dateContext: "2024–2025",
        summary:
          "Corporate travel teams and local taxi fleets increasingly treat Uber as an incremental demand channel rather than a pure competitor.",
        citeIds: ["uber-offerings"],
      },
    ],
  },
  sources: [
    {
      id: "uber-10k-2025",
      title: "Uber Technologies, Inc. FY2025 Form 10-K (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1543151",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Primary source for FY25 total Gross Bookings ($193.5B), Mobility GB ($97.5B), Mobility Revenue ($29.7B), Trips (13.6B), and Adjusted EBITDA.",
    },
    {
      id: "uber-offerings",
      title: "Uber Offerings — Rides, Eats & Business Overview",
      publisher: "Uber Technologies, Inc.",
      url: "https://www.uber.com/us/en/about/uber-offerings/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Official company site",
    },
    {
      id: "uksc-aslam-2021",
      title: "Uber BV and others v Aslam and others [2021] UKSC 5",
      publisher: "Supreme Court of the United Kingdom",
      url: "https://www.supremecourt.uk/cases/uksc-2019-0029",
      publishedDate: "2021-02-19",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
    },
    {
      id: "harvard-law-uber",
      title: "Gig Worker Classification — Prop 22 & Uber BV v Aslam",
      publisher: "Harvard Law Review",
      url: "https://harvardlawreview.org/",
      publishedDate: "2021–2024",
      accessedDate: "2026-12-25",
      type: "Academic case study",
      note: "Referenced for comparative U.S./UK legal context.",
    },
    {
      id: "wiki-uber",
      title: "Uber — Corporate history overview",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Uber",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Encyclopedia overview",
      note: "Used solely to orient founding/timeline dates; financials verified via SEC filings.",
    },
    {
      id: "wiki-didi",
      title: "DiDi — Uber China transaction overview",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/DiDi",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Encyclopedia overview",
    },
    {
      id: "wiki-grab",
      title: "Grab — Southeast Asia acquisition overview",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Grab_(company)",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Encyclopedia overview",
    },
  ],
  imageCredits: [
    {
      asset: "3D planetary sphere & orbital ring",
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
