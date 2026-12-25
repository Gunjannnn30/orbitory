import type { CompanyBook } from "../types";

export const uberBook: CompanyBook = {
  slug: "uber",
  name: "Uber",
  editionNumber: "Story 01",
  siblingBookSlug: "uber-eats",
  siblingBookNote:
    "Looking specifically for Uber's food, grocery, and convenience business? Read its separate Delivery segment dossier: Uber Eats in Food Delivery & Local Commerce.",
  subtitle:
    "From a snowy Paris taxi pain point to a $193.5B Gross Bookings global mobility and delivery platform",
  parentRelationship:
    "Independent publicly listed parent company: Uber Technologies, Inc. (NYSE: UBER; IPO May 10, 2019; joined S&P 500 on December 18, 2023). This profile focuses on Uber's core ride-hailing (Mobility) segment — distinct from the Uber Eats (Delivery) story in the Food Delivery & Local Commerce system, though both share one wallet, identity graph, and Uber One membership.",
  currentStatus:
    "Publicly listed (NYSE: UBER) · Profitable across Mobility and Delivery; $193.5B FY25 total Gross Bookings",
  founded: "March 2009 (as UberCab in San Francisco); app launched May 2010",
  founders: ["Garrett Camp", "Travis Kalanick"],
  headquarters: "San Francisco, California, United States",
  geographies:
    "70+ countries worldwide across North America, Europe, Latin America, Australia/NZ, South Asia, Middle East (including Careem subsidiary), and parts of Africa. Exited China (2016 to DiDi), Russia/CIS (2017–2023 JV), Southeast Asia (2018 to Grab), and India food delivery (2020 to Zomato).",
  primaryOffering:
    "On-demand passenger ride-hailing (UberX, Comfort, Black, Share, Moto, Auto, Taxi), airport reservations, Uber for Business, Waymo autonomous dispatch partnerships, and cross-platform Uber One membership — alongside the separate Delivery (Uber Eats) and Freight segments.",
  oneMinuteSummary:
    "Uber began in 2009 when Garrett Camp and Travis Kalanick imagined pressing a button to summon a black car in San Francisco. Scaling aggressively city by city with dynamic surge pricing and everyday peer drivers via UberX, Uber reshaped urban transit, survived costly international subsidy wars by trading exits for equity stakes in DiDi, Grab, and Zomato, reset leadership in 2017 under Dara Khosrowshahi, listed in May 2019, posted its first full-year GAAP operating profit in 2023, joined the S&P 500, and turned Mobility into a global profit engine generating $97.5B in Gross Bookings and $7.90B in Adjusted EBITDA in FY25.",
  readingTimeMinutes: 30,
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
          "Enters destination and compares upfront fare estimates (UberX, Share, Comfort, Black, Auto/Taxi)",
          "Confirms pickup pin and watches matched vehicle ETA in real time on a live map",
          "Pays automatically, rates driver, and optionally tips or applies Uber One savings",
        ],
      },
      {
        role: "Platform",
        summary: "Uber's dispatch, routing, and upfront-pricing engine balances city supply and demand.",
        steps: [
          "Predicts local demand spikes and adjusts surge pricing dynamically in real time",
          "Matches rider to optimal nearby driver considering ETA, traffic, deadhead miles, and safety checks",
          "Processes payment, commercial insurance coverage, fraud checks, and Uber One cross-sell",
        ],
      },
      {
        role: "Merchant",
        summary: "Fleet partners, taxi operators, corporate travel managers, and advertisers.",
        steps: [
          "Local taxi fleets plug into Uber's demand pool via Uber Taxi integrations",
          "Enterprises manage employee travel budgets and receipts inside Uber for Business",
          "Brands place journey-based ads inside the Mobility app surface",
        ],
      },
      {
        role: "Courier",
        summary: "Independent drivers (cars, taxis, motorbikes, auto-rickshaws, or EVs) earning per trip.",
        steps: [
          "Chooses when and where to go online; can toggle Mobility or Delivery in many cities",
          "Views upfront fare/distance estimate before accepting or declining a ride request",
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
      "Crucial distinction: Total company Gross Bookings ($193.5B in FY25) combine Mobility ($97.5B), Delivery/Uber Eats (covered in its own story), and Freight. Do not confuse Mobility Gross Bookings with Uber's total GAAP Revenue ($52.02B in FY25) — or assume a 30% headline Mobility ratio equals net profit margin.",
  },
  timeline: [
    {
      date: "2009-03",
      title: "Founded as UberCab in San Francisco",
      summary:
        "Garrett Camp and Travis Kalanick formed UberCab after struggling to hail a taxi in snowy Paris in late 2008; Ryan Graves was hired as first CEO in early 2010, and beta testing launched with three black town cars in May 2010.",
      category: "Origin",
      citeIds: ["wiki-uber", "uber-offerings"],
    },
    {
      date: "2010-10",
      title: "Shortened name to Uber after regulatory notice",
      summary:
        "San Francisco Municipal Transportation Agency and California regulators issued a cease-and-desist objecting to the word 'Cab'; the team dropped 'Cab', bought uber.com, and kept rolling out across the city.",
      category: "Regulation & Labor",
      citeIds: ["wiki-uber"],
    },
    {
      date: "2012-07",
      title: "Launched UberX (lower-cost peer rides)",
      summary:
        "Expanding beyond licensed black limousines into everyday drivers' sedans unlocked massive supply density, lower fares, faster ETAs, and global mass-market adoption.",
      category: "Product",
      citeIds: ["wiki-uber", "uber-offerings"],
    },
    {
      date: "2016-08",
      title: "Sold Uber China to DiDi; acquired Otto",
      summary:
        "Within the same month, Uber ended its billion-dollar-a-year Chinese price war by taking a minority equity stake in DiDi, and acquired autonomous-trucking startup Otto for roughly $680M — a deal that later sparked Waymo's trade-secret lawsuit.",
      category: "Acquisition",
      citeIds: ["wiki-uber", "wiki-didi", "guardian-otto-waymo"],
    },
    {
      date: "2017-02",
      title: "Cultural crisis, Greyball disclosure, and Waymo lawsuit",
      summary:
        "Former engineer Susan Fowler published a viral essay exposing workplace harassment; weeks later, Waymo sued over stolen LiDAR files and reporting exposed 'Greyball,' a secret tool used to evade regulators.",
      category: "Crisis & Exit",
      citeIds: ["bi-fowler-uber", "guardian-otto-waymo", "wiki-uber"],
    },
    {
      date: "2017-08",
      title: "Dara Khosrowshahi appointed CEO",
      summary:
        "After Travis Kalanick resigned under investor pressure in June 2017, Expedia CEO Dara Khosrowshahi took charge to overhaul governance, settle legal crises, mend city relationships, and prepare Uber for public markets.",
      category: "Crisis & Exit",
      citeIds: ["bi-fowler-uber", "wiki-uber"],
    },
    {
      date: "2018-03",
      title: "Fatal Tempe AV crash & Grab SEA exit",
      summary:
        "Days before announcing the sale of its Southeast Asian operations to Grab for a 27.5% equity stake, an Uber self-driving test vehicle struck and killed pedestrian Elaine Herzberg in Tempe, Arizona — halting autonomous road tests nationwide.",
      category: "Crisis & Exit",
      citeIds: ["wiki-uber", "wiki-grab", "cccs-grab-uber"],
    },
    {
      date: "2019-03",
      title: "Agreed to acquire Careem for $3.1B",
      summary:
        "Rather than fighting another protracted regional war across the Middle East, Uber agreed to buy Dubai-based rival Careem for $3.1B, keeping Careem operating as an independent regional brand.",
      category: "Acquisition",
      citeIds: ["uber-careem-2019"],
    },
    {
      date: "2019-05",
      title: "IPO on NYSE ($45/share)",
      summary:
        "Uber Technologies, Inc. listed on May 10, 2019 under ticker UBER in one of the largest U.S. tech IPOs of the decade — closing below its IPO price on day one amid investor skepticism over cash burn.",
      category: "Funding & Listing",
      citeIds: ["uber-10k-2025", "wiki-uber"],
    },
    {
      date: "2020-11",
      title: "California Prop 22 passed; ATG divested to Aurora (Dec 2020)",
      summary:
        "California voters approved Prop 22 preserving independent-contractor status with earnings floors and stipends (upheld by the California Supreme Court in 2024). Weeks later, Uber sold its loss-making ATG self-driving unit to Aurora while investing $400M for equity.",
      category: "Regulation & Labor",
      citeIds: ["harvard-law-uber", "wiki-uber"],
    },
    {
      date: "2021-02",
      title: "UK Supreme Court ruling: Uber BV v Aslam",
      summary:
        "Unanimously ruled on February 19, 2021 that UK Uber drivers are 'workers' entitled to minimum wage, holiday pay, and pensions — reshaping European gig-economy law and prompting Uber to recognize principal accounting in the UK.",
      category: "Regulation & Labor",
      citeIds: ["uksc-aslam-2021"],
    },
    {
      date: "2023-12",
      title: "First full-year GAAP operating profit & S&P 500 entry",
      summary:
        "Uber posted its first annual operating profit ($1.11B) and $1.89B net income for FY23, qualifying it to join the S&P 500 index on December 18, 2023.",
      category: "Funding & Listing",
      citeIds: ["uber-10k-2025", "uber-sp500-2023"],
    },
    {
      date: "2024–2025",
      title: "Waymo Austin & Atlanta partnership; Mobility reaches $97.5B GB",
      summary:
        "Uber and Waymo expanded their partnership to offer autonomous robotaxis exclusively via the Uber app in Austin and Atlanta. In FY25, Uber delivered 13.6B total trips (+20% YoY), $193.5B total Gross Bookings, $52.02B revenue, $7.90B Mobility Adj. EBITDA, and $8.73B consolidated Adj. EBITDA.",
      category: "Market",
      citeIds: ["uber-10k-2025", "waymo-uber-2024"],
    },
  ],
  growthSeries: {
    title: "Uber Mobility Gross Bookings & Revenue (FY21–FY25)",
    subtitle: "Disclosed annual SEC Form 10-K segment figures · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote:
      "Calendar years ending December 31 from Uber Technologies, Inc. Form 10-K filings (Mobility segment only — excludes Uber Eats/Delivery and Freight).",
    sourceNote: "Uber Technologies, Inc. SEC Form 10-K filings (FY21–FY25).",
    citeIds: ["uber-10k-2025"],
    primaryLabel: "Mobility Gross Bookings ($B)",
    primaryPoints: [
      { period: "FY21", value: 36.6 },
      { period: "FY22", value: 52.6 },
      { period: "FY23", value: 68.8 },
      { period: "FY24", value: 83.0 },
      { period: "FY25", value: 97.5 },
    ],
    secondaryLabel: "Mobility Revenue ($B)",
    secondaryPoints: [
      { period: "FY21", value: 6.95 },
      { period: "FY22", value: 14.03 },
      { period: "FY23", value: 19.8 },
      { period: "FY24", value: 25.1 },
      { period: "FY25", value: 29.7 },
    ],
    caveat:
      "FY22–FY25 Mobility Revenue jumped faster than Gross Bookings partly because Uber adopted principal accounting for certain UK trips and pass-through insurance/tax items after the 2021 UK worker-status model shift. Do NOT read ~30% headline Revenue/Gross Bookings as pure profit margin; FY25 Mobility Adjusted EBITDA was $7.90B (~8.1% of Mobility GB).",
  },
  strategicBets: [
    {
      title: "UberX: from luxury black cars to everyday supply",
      when: "2012",
      bet: "Open the marketplace to ordinary drivers using their own vehicles instead of only licensed commercial limos.",
      whyItMadeSense:
        "Black cars solved reliability for affluent riders, but supply density was far too thin to cut wait times under five minutes across whole metropolitan areas.",
      outcome:
        "Unleashed explosive two-sided liquidity, slashed average fares and ETAs, and transformed Uber from a niche town-car utility into a daily global habit across 70+ countries.",
      tradeoff:
        "Ignited fierce wars with licensed taxi unions, forced Uber to invent commercial rideshare insurance frameworks from scratch, and triggered global regulatory confrontation.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-uber", "uber-offerings"],
    },
    {
      title: "Trading losing regional wars for minority equity",
      when: "2016–2020",
      bet: "Sell China (DiDi, 2016), Southeast Asia (Grab, 2018), and India food delivery (Zomato, 2020) operations rather than funding endless subsidy duels.",
      whyItMadeSense:
        "Well-capitalized local champions matched Uber's discounts dollar-for-dollar while navigating domestic languages, cash habits, and regulators far more smoothly.",
      outcome:
        "Stopped billions in annual cash burn, cleared the path to GAAP operating profitability by 2023, and preserved billions in balance-sheet upside through equity stakes.",
      tradeoff:
        "Ceded direct operational control over the world's fastest-growing emerging-market consumer populations — and triggered antitrust penalties such as Singapore's CCCS fine.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-uber", "wiki-didi", "wiki-grab", "cccs-grab-uber"],
    },
    {
      title: "Buying Careem instead of bleeding in the Middle East",
      when: "2019",
      bet: "Acquire Dubai-based rival Careem for $3.1B rather than fighting an indefinite regional price war across MENA.",
      whyItMadeSense:
        "Careem possessed strong local trust, regional payment integrations, and regulatory ties across cities from Dubai to Cairo and Karachi.",
      outcome:
        "Consolidated Uber's leadership across the Middle East while keeping Careem's localized brand and later enabling its regional super-app spin-out partnership.",
      tradeoff:
        "High upfront purchase price ($3.1B) and complex post-merger regulatory remedies in markets like Egypt and Jordan.",
      analysisLabel: "Observed outcome",
      citeIds: ["uber-careem-2019"],
    },
    {
      title: "One super-platform: Mobility + Delivery + Uber One",
      when: "2019–present",
      bet: "Cross-sell riders into food and grocery delivery (Uber Eats) and bind both habits together with the Uber One subscription membership.",
      whyItMadeSense:
        "Acquiring a customer once and monetizing both airport rides and Friday-night dinners slashes blended customer acquisition cost and smooths driver idle hours between commute peaks and meal rushes.",
      outcome:
        "Helped lift total platform trips to 13.6B in FY25 ($193.5B total Gross Bookings, $8.73B consolidated Adjusted EBITDA) — creating an unmatched advantage over pure-play rivals like Lyft.",
      tradeoff:
        "Higher operational complexity managing restaurant logistics alongside passenger safety, plus ongoing tension over how to allocate membership discounts between segments.",
      analysisLabel: "Observed outcome",
      citeIds: ["uber-10k-2025", "uber-offerings"],
    },
    {
      title: "Taxi partnerships: turning rivals into supply",
      when: "2022–present",
      bet: "Onboard licensed traditional yellow cabs and local taxi fleets directly onto the Uber app across New York, London, Tokyo, and European capitals.",
      whyItMadeSense:
        "In tightly capped or unionized cities, adding existing regulated cabs expands peak-hour vehicle supply without waiting for new private-hire licenses.",
      outcome:
        "Defused years of political hostility with municipal regulators while unlocking high-demand transit corridors where private-hire cars were restricted.",
      tradeoff:
        "Lower per-trip take rates on metered taxi fares and delicate user-experience integration between regulated taxi pricing and upfront UberX estimates.",
      analysisLabel: "Observed outcome",
      citeIds: ["uber-offerings", "uber-10k-2025"],
    },
    {
      title: "Autonomous vehicle aggregation (partner, don't build alone)",
      when: "2020–present",
      bet: "Divest internal self-driving R&D (ATG to Aurora, Dec 2020) and partner with leaders like Waymo to dispatch robotaxis through Uber's demand graph.",
      whyItMadeSense:
        "Building Level 4 autonomy consumed hundreds of millions annually and exposed Uber to severe legal and safety liability; aggregating fleets keeps Uber capital-light.",
      outcome:
        "Cut R&D cash burn immediately and positioned Uber to host Waymo rides exclusively on its app in Austin and Atlanta alongside additional global AV partnerships.",
      tradeoff:
        "Long-term platform risk: if robotaxi operators achieve huge consumer scale, they could bypass Uber's app and capture direct rider relationships and full fare economics.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["uber-10k-2025", "waymo-uber-2024"],
    },
  ],
  criticisms: [
    {
      theme: "Driver classification, pay transparency & the UK ruling",
      period: "Both",
      summary:
        "Courts and labor agencies worldwide have challenged Uber's independent-contractor model. On February 19, 2021, the UK Supreme Court unanimously ruled in Uber BV v Aslam that drivers are 'workers' entitled to minimum wage, paid holidays, and pensions — directly contrasting with California's voter-approved Prop 22 exemption (later upheld in 2024) and similar state compromises.",
      companyResponse:
        "Uber argues most drivers prioritize schedule flexibility over fixed shifts, and advocates 'independent-work-plus' frameworks combining flexibility with minimum-earnings floors, healthcare stipends, and statutory holiday/pension protections where legally required.",
      citeIds: ["uksc-aslam-2021", "harvard-law-uber"],
    },
    {
      theme: "Commercial auto-insurance inflation & fare gap",
      period: "Ongoing",
      summary:
        "Sharp increases in U.S. commercial auto-insurance premiums and accident settlements have forced higher passenger fares, visibly widening the gap between what riders pay at checkout and what drivers take home after pass-through fees.",
      companyResponse:
        "Uber highlights insurance inflation prominently in SEC Form 10-K risk factors, invests in telematics-based safe-driving scoring, and lobbies state legislatures for tort and commercial-coverage reforms.",
      citeIds: ["uber-10k-2025"],
    },
    {
      theme: "Historic governance, workplace culture & 'Greyball'",
      period: "Historic",
      summary:
        "Before its 2017 leadership reset, Uber faced intense criticism for aggressive 'move fast and ignore rules' expansion tactics, Susan Fowler's revelations of systemic harassment and broken HR oversight, and the discovery of Greyball software used to mislead city inspectors in restricted markets.",
      companyResponse:
        "Following the 2017 Holder investigation and Dara Khosrowshahi's appointment, Uber replaced its leadership team, banned Greyball-style regulatory evasion, instituted mandatory compliance reviews, and built cooperative city-data agreements.",
      citeIds: ["bi-fowler-uber", "wiki-uber"],
    },
    {
      theme: "Otto trade-secret lawsuit & 2018 fatal Tempe crash",
      period: "Historic",
      summary:
        "Uber's $680M Otto acquisition led to Waymo's landmark 2017 lawsuit over stolen LiDAR files (settled in February 2018 for ~$244M in Uber equity). One month later, an Uber autonomous test SUV struck and killed pedestrian Elaine Herzberg in Tempe, Arizona — the first recorded pedestrian fatality involving a self-driving test car.",
      companyResponse:
        "Uber suspended road testing, settled civil claims, overhauled safety oversight, and ultimately exited in-house Level 4 vehicle development by divesting ATG to Aurora in December 2020.",
      citeIds: ["guardian-otto-waymo", "wiki-uber"],
    },
    {
      theme: "Urban congestion & surge-pricing backlash",
      period: "Ongoing",
      summary:
        "Transit researchers and municipal planners argue that abundant low-cost rideshare vehicles can pull some riders off public buses and trains, worsening downtown curb congestion and prompting congestion surcharges in cities like New York and London. Riders also criticize sharp surge spikes during storms or transit outages.",
      companyResponse:
        "Uber promotes pooled trips (UberX Share), EV adoption incentives, transit-app integrations for first-/last-mile rail connections, and voluntary surge caps during declared emergencies.",
      citeIds: ["uber-10k-2025", "uber-offerings"],
    },
  ],
  metricsChapter: [
    {
      term: "Mobility Gross Bookings",
      shortLabel: "Gross fare volume",
      plainDefinition:
        "Total dollar value riders pay for completed Mobility trips (including base fares, surge, tolls, and regulatory/booking fees), excluding optional driver tips.",
      formula: "Sum of completed trip fares + booking/regulatory fees + tolls (excl. tips)",
      workedExample:
        "Illustrative: If 1 million rides average $18.50 each, Mobility Gross Bookings equal $18.5 million.",
      decisionUse:
        "Measures true real-world passenger demand and market share before accounting classification shifts.",
      caveat:
        "Gross Bookings are NOT Uber's revenue — roughly 70% or more flows out to drivers, insurers, tolls, and local taxes.",
      companyObservedValue: "$97.5B (Mobility segment); $193.5B total company",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["uber-10k-2025"],
    },
    {
      term: "Mobility Revenue & Implied Take Rate",
      shortLabel: "Segment revenue share",
      plainDefinition:
        "Revenue Uber recognizes from Mobility trips divided by Mobility Gross Bookings — often called the headline take rate.",
      formula: "Mobility Revenue ÷ Mobility Gross Bookings × 100",
      workedExample:
        "Illustrative: $29.7B ÷ $97.5B ≈ 30.5% headline ratio (note pass-through effects).",
      decisionUse:
        "Tracks pricing power, advertising uplift, and accounting structure shifts across years.",
      caveat:
        "Not pure profit margin: principal accounting in markets like the UK records certain pass-through insurance and tax costs inside both revenue and cost of revenue.",
      companyObservedValue: "$29.7B Mobility Revenue (~30.4% of Mobility GB)",
      companyObservedPeriod: "FY2025 (calculated from 10-K)",
      valueStatus: "Calculated",
      citeIds: ["uber-10k-2025"],
    },
    {
      term: "Total Completed Trips",
      shortLabel: "Platform activity",
      plainDefinition:
        "Combined annual count of completed passenger rides and food/grocery deliveries across Uber's global platform.",
      formula: "Count of completed Mobility + Delivery trips",
      workedExample:
        "Illustrative: 13.6B annual trips ÷ 365 days ≈ 37.3 million completed rides and deliveries every single day.",
      decisionUse:
        "Reveals real physical usage volume unaffected by foreign-exchange swings or fare inflation.",
      caveat:
        "Combines both Mobility and Delivery trips in Uber's headline annual disclosure rather than Mobility alone.",
      companyObservedValue: "13.6 billion (+20% YoY)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["uber-10k-2025"],
    },
    {
      term: "Mobility Segment Adjusted EBITDA",
      shortLabel: "Core operating cash proxy",
      plainDefinition:
        "Segment operating earnings before interest, taxes, depreciation, stock-based compensation, and unallocated corporate overhead.",
      formula: "Segment Revenue − Direct trip, insurance, support & marketing costs (non-GAAP)",
      workedExample:
        "Illustrative: $7.90B ÷ $97.5B ≈ 8.1% of Mobility Gross Bookings.",
      decisionUse:
        "Best proxy for how much recurring cash the core ride-hailing engine produces to fund new bets and share buybacks.",
      caveat:
        "Excludes stock-based compensation and unallocated corporate R&D/G&A; always cross-check consolidated GAAP operating income.",
      companyObservedValue: "$7.90B (Mobility); $8.73B consolidated",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["uber-10k-2025"],
    },
    {
      term: "Consolidated Revenue & Trip Take-Rate Mix",
      shortLabel: "Parent-level scale",
      plainDefinition:
        "Combined GAAP revenue across Mobility, Delivery (Uber Eats), and Freight for Uber Technologies, Inc.",
      formula: "Mobility Revenue + Delivery Revenue + Freight Revenue",
      workedExample:
        "Illustrative: $29.7B Mobility contributes roughly 57% of Uber's $52.02B total FY25 revenue.",
      decisionUse:
        "Reminds readers how Mobility anchors the consolidated parent balance sheet alongside Uber Eats.",
      caveat:
        "Freight operates under thin brokerage margins and different revenue recognition than Mobility.",
      companyObservedValue: "$52.02B total revenue",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["uber-10k-2025"],
    },
    {
      term: "Driver Utilization & Deadhead Miles",
      shortLabel: "Marketplace efficiency",
      plainDefinition:
        "Utilization is the share of a driver's online time spent carrying a paying passenger (vs. waiting or driving empty). Empty miles between drop-off and next pickup are called deadhead miles.",
      formula: "Utilization = Engaged driving minutes ÷ Total online minutes × 100",
      workedExample:
        "Illustrative: Lifting utilization from 50% to 62% lets drivers earn more per hour even at identical per-mile rider fares.",
      decisionUse:
        "The single most important operational lever for lowering fares and boosting driver hourly income simultaneously.",
      caveat:
        "Uber does not disclose a single global utilization percentage or deadhead-mile figure across all 70+ countries.",
      valueStatus: "Not disclosed",
    },
    {
      term: "Average Pickup ETA & Cancellation Rate",
      shortLabel: "Reliability KPI",
      plainDefinition:
        "Average minutes between rider request confirmation and vehicle arrival, plus the share of matched trips cancelled before pickup.",
      formula: "Cancellation Rate = Cancelled matched trips ÷ Total matched trips × 100",
      workedExample:
        "Illustrative: When ETA jumps from 4 minutes to 9 minutes during a rainstorm, rider abandonment spikes sharply.",
      decisionUse:
        "Core product-health metric watched live in city ops centers alongside surge multipliers.",
      caveat:
        "Tracked internally in real time per city/zone; Uber does not publish standardized quarterly global ETA tables.",
      valueStatus: "Not disclosed",
    },
    {
      term: "City-Level CAC, LTV & Driver Churn",
      shortLabel: "Private unit economics",
      plainDefinition:
        "Exact cost to acquire a new rider or driver (CAC), lifetime contribution margin per rider (LTV), and monthly driver retention/churn.",
      formula: "CAC = Acquisition spend ÷ New riders; LTV = Contribution margin × Avg trips/life",
      workedExample:
        "Illustrative only: If a rider costs $22 to acquire and generates $5.50 monthly contribution margin, payback takes ~4 months.",
      decisionUse:
        "Governs city launch subsidies, referral bonuses, and Uber One discount budgets.",
      caveat:
        "Uber does not publicly break out city-level CAC, LTV, or monthly driver churn rates in SEC filings.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The parent company behind the global ride-hailing button",
      lead: "Open the Uber app and you are using the Mobility segment of Uber Technologies, Inc. (NYSE: UBER) — the same S&P 500 parent company that operates Uber Eats in our Food Delivery & Local Commerce system.",
      paragraphs: [
        {
          text: "Few software products in modern history have reshaped the physical rhythm of cities as visibly as Uber. Before smartphones married GPS antennas, mobile data, and stored credit cards, hailing a ride meant stepping off a curb in the rain, waving blindly at passing yellow cabs, hoping the driver took credit cards, and guessing how long the detour would take. Uber collapsed that friction into a single tap and a moving map icon — inventing the modern on-demand marketplace blueprint later copied across food delivery, groceries, logistics, and home services.",
          kind: "analysis",
        },
        {
          text: "Orbitory keeps Uber (core ride-hailing) and Uber Eats (food and grocery delivery) as two distinct company stories inside their respective solar systems so beginners can examine passenger-transport economics separately from restaurant logistics. Yet in real life both segments reinforce one another inside a single parent balance sheet, identity graph, payment wallet, and Uber One subscription tier.",
          kind: "analysis",
        },
        {
          text: "In FY25, Uber Technologies generated $193.5 billion in total Gross Bookings across 13.6 billion completed trips, $52.02 billion in consolidated GAAP revenue, and $8.73 billion in consolidated Adjusted EBITDA. Within that engine, core Mobility delivered $97.5 billion in Gross Bookings, $29.7 billion in segment revenue, and $7.90 billion in segment Adjusted EBITDA — proving that ride-hailing evolved from a subsidized venture experiment into a durable global cash generator.",
          citeIds: ["uber-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Reading Uber's story properly requires holding two truths at once. On one hand, it is a masterclass in two-sided marketplace liquidity, dynamic pricing, and strategic discipline under Dara Khosrowshahi. On the other, it is a cautionary tale about how unchecked growth-at-all-costs sparks cultural collapse, regulatory backlash, labor-law transformation, and multi-billion-dollar legal reckonings.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: Gross Bookings vs. Revenue",
          body: "In a ride-hailing marketplace, Gross Bookings is the total fare riders pay (excluding tips) — like the total cash passing through a mall's registers. Revenue is only Uber's recognized cut (plus certain statutory pass-throughs like UK insurance/taxes). Always separate the two before judging platform size or margin.",
          kind: "analysis",
          citeIds: ["uber-10k-2025"],
        },
        {
          title: "Reading tip: Mobility vs. Delivery",
          body: "Want the full story of restaurant commissions, grocery dark stores, and Uber's $2.65B Postmates deal? Follow the link at the top of this dossier to the companion Uber Eats story in System I (Food Delivery & Local Commerce).",
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Stranded in snowy Paris with a simple frustration",
      lead: "In winter 2008–2009, entrepreneurs Garrett Camp and Travis Kalanick struggled to hail a cab in Paris — sparking the idea that pressing a button on a smartphone should summon a private car.",
      paragraphs: [
        {
          text: "Both founders arrived with battle scars from earlier startups. Garrett Camp had co-founded web-discovery service StumbleUpon (sold to eBay in 2007), while Travis Kalanick had built peer-to-peer file-sharing network Red Swoosh (sold to Akamai in 2007). In San Francisco — a city notorious for chronic taxi shortages, broken phone dispatchers, and unreliable pickups — Camp kept obsessing over a fractional-ownership black-car app he nicknamed UberCab.",
          citeIds: ["wiki-uber"],
          kind: "reporting",
        },
        {
          text: "Formed in March 2009, UberCab recruited Ryan Graves as its first CEO in early 2010 after Graves responded to a Kalanick tweet seeking a product manager. When beta testing officially opened in San Francisco in May 2010 with just three black town cars, the magic lay in what smartphones quietly removed: riders knew exact arrival times via GPS, drivers knew the pickup address without phone-operator errors, and saved credit cards eliminated awkward cash payment at drop-off.",
          citeIds: ["wiki-uber", "uber-offerings"],
          kind: "reporting",
        },
        {
          text: "Success brought friction almost immediately. In October 2010, San Francisco transit regulators and California authorities issued a cease-and-desist objecting to the word 'Cab,' arguing UberCab operated an unlicensed taxi dispatch service. Rather than stalling, the team calmly dropped 'Cab,' secured uber.com, and rebranded as Uber — setting the tone for years of aggressive city-by-city launches.",
          citeIds: ["wiki-uber"],
          kind: "reporting",
        },
        {
          text: "The decisive product breakthrough arrived in July 2012 with UberX. Licensed black limousines were stylish but expensive and scarce; inviting everyday drivers to earn money using their own reliable sedans flooded cities with supply. More cars lowered pickup wait times, lower wait times drove down fares through higher utilization, and Uber crossed the chasm from executive perk to mass-market urban utility.",
          citeIds: ["wiki-uber", "uber-offerings"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Why UberX changed everything",
          body: "Black cars solved reliability for wealthy riders, yet citywide wait times stay high when only licensed limos participate. UberX turned ordinary parked cars into elastic urban supply — unlocking the density flywheel that made ride-hailing ubiquitous.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Subsidy wars, the 2017 meltdown, and the road to the S&P 500",
      lead: "Uber's first decade was defined by breakneck conquest and existential crises; its second transformed global scale into disciplined cash flow.",
      paragraphs: [
        {
          text: "Between 2013 and 2016, flush with billions from venture backers including Benchmark and SoftBank later on, Uber fought simultaneous subsidy wars across five continents. In China alone, battling DiDi and Alibaba-backed Kuaidi burned over a billion dollars a year. Recognizing that local incumbents could match every discount and navigate Beijing regulators far more effectively, Uber traded Uber China to DiDi in August 2016 for a minority equity stake — establishing a retreat-for-equity strategy it repeated in Southeast Asia (sold to Grab in March 2018) and India food delivery (sold to Zomato in January 2020).",
          citeIds: ["wiki-uber", "wiki-didi", "wiki-grab"],
          kind: "reporting",
        },
        {
          text: "The breakneck culture imploded in 2017. In February, former engineer Susan Fowler published a searing blog post detailing widespread sexual harassment and HR indifference. Weeks later, Alphabet's Waymo sued Uber over stolen LiDAR files tied to Uber's $680M acquisition of Otto, and investigative reporting exposed 'Greyball,' a secret tool deployed to evade city regulators. Under mounting board pressure, Kalanick resigned in June 2017, and former Expedia chief Dara Khosrowshahi stepped in that August to rebuild trust, governance, and compliance from the ground up.",
          citeIds: ["bi-fowler-uber", "guardian-otto-waymo", "wiki-uber"],
          kind: "reporting",
        },
        {
          text: "Crisis lingered into 2018. In February, Uber settled Waymo's trade-secret suit for roughly $244M in equity. Just weeks later, on March 18, 2018, an Uber autonomous test SUV struck and killed pedestrian Elaine Herzberg in Tempe, Arizona — forcing a nationwide halt to self-driving tests. Yet core operations steadied: in March 2019, Uber agreed to buy Middle Eastern rival Careem for $3.1B, and on May 10, 2019, Uber Technologies listed on the New York Stock Exchange at $45 per share in one of the decade's highest-profile IPOs.",
          citeIds: ["guardian-otto-waymo", "uber-careem-2019", "uber-10k-2025"],
          kind: "reporting",
        },
        {
          text: "COVID-19 tested Uber's architecture like nothing before. When global Mobility ridership collapsed in spring 2020, Uber Eats surged — cushioning cash flow while Uber slashed fixed costs and sold its loss-making ATG autonomous division to Aurora in December 2020. As post-pandemic travel roared back alongside Uber One cross-sell, Uber crossed its historic turning point: FY23 delivered its first full-year GAAP operating profit ($1.11B), earning admission to the S&P 500 on December 18, 2023. By FY25, Mobility alone nearly hit $100B in annual Gross Bookings.",
          citeIds: ["uber-10k-2025", "uber-sp500-2023"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Turning point: trading pride for profit",
          body: "Exiting China (DiDi), Southeast Asia (Grab), and internal autonomy (ATG to Aurora) looked like retreats in the headlines. In financial reality, shedding multi-billion-dollar cash sinks let Uber compound cash flow in core markets and reach the S&P 500 in 2023.",
          kind: "analysis",
          citeIds: ["wiki-didi", "wiki-grab", "uber-sp500-2023"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "A real-time dispatch engine masked behind one button",
      lead: "Every tap hides millions of live routing calculations keeping rider wait times low while keeping drivers busy enough to earn a living.",
      paragraphs: [
        {
          text: "Modern Uber Mobility is no longer a single product — it is a finely tiered ladder tuned to different budgets and urban realities. Economy tiers include UberX, UberX Share (pooled rides splitting fares across compatible routes), Uber Auto (three-wheelers in South Asia), and Uber Moto (motorbikes weaving through congested Latin American, African, and Asian traffic). Premium and planning tiers include Comfort, Black, XL for groups, and Uber Reserve for guaranteed airport pickups booked days ahead.",
          citeIds: ["uber-offerings"],
          kind: "disclosed",
        },
        {
          text: "Crucially, Uber increasingly treats former rivals as supply partners. Through Uber Taxi integrations in cities like New York, London, and Tokyo, traditional licensed cabs accept Uber app dispatches alongside street hails. On the demand side, Uber for Business lets corporate finance teams set spending caps, automate expensing, and consolidate employee ground travel into one audited dashboard — lifting high-margin weekday airport and office trips.",
          citeIds: ["uber-offerings", "uber-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Under the hood, three technical engines drive the experience. First, upfront pricing quotes a guaranteed fare before the rider taps Confirm, using machine learning to forecast route duration, traffic, and local supply tightness. Second, batched matching delays certain driver assignments by a few seconds so the system can pair multiple nearby riders and drivers globally rather than grabbing the single closest car — shrinking deadhead miles (empty travel before pickup) across the whole city. Third, live safety features — PIN verification, Share My Trip, RideCheck crash/stop anomaly detection, and in-app emergency audio recording — address the fundamental trust anxiety of entering a stranger's vehicle.",
          kind: "analysis",
        },
        {
          text: "And in 2024–2025, Uber added a new vehicle type altogether: driverless fleets. Through its expanded partnership with Alphabet's Waymo, riders in Austin and Atlanta can request fully electric autonomous Jaguar I-PACE robotaxis directly — and exclusively — inside the Uber app, while Uber handles local depot operations, cleaning, and charging logistics.",
          citeIds: ["waymo-uber-2024"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: deadhead miles & utilization",
          body: "Deadhead miles are unpaid kilometers a driver travels empty while hunting for the next passenger or driving to a pickup pin. Higher marketplace density shrinks deadhead miles, raising driver hourly earnings while letting riders enjoy lower fares — the hidden secret of ride-hailing efficiency.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Why $97.5B in rides yields $29.7B in revenue — and $7.9B in profit",
      lead: "Ride-hailing is a high-frequency, thin-net-margin physical marketplace where driver payouts and commercial auto insurance dominate every dollar spent.",
      paragraphs: [
        {
          text: "Follow a single $20 UberX trip to see the economics clearly. The rider pays $20 (excluding any tip, 100% of which goes directly to the driver). Out of that $20, local airport fees, tolls, sales taxes, and municipal transit assessments come off the top. Commercial auto-liability insurance — protecting both passengers and third parties while the car is engaged — takes another hefty slice, particularly in litigious U.S. states. The largest share flows to the driver for time, distance, and vehicle upkeep, leaving Uber with a net service fee to cover dispatch servers, payment processing, customer support, safety checks, marketing, and engineering.",
          kind: "analysis",
        },
        {
          text: "Accounting rules complicate headline comparisons — a trap that trips up many beginners. Generally, Uber acts as an agent connecting riders and drivers, recording only its service fee as revenue. However, in certain jurisdictions such as the UK (following the 2021 worker-status transition), Uber operates as principal for regulatory and VAT purposes — meaning pass-through items like driver costs, taxes, or insurance flow into both revenue and cost of revenue.",
          citeIds: ["uber-10k-2025", "uksc-aslam-2021"],
          kind: "disclosed",
        },
        {
          text: "That is why Uber's FY25 Mobility Revenue of $29.7B divided by $97.5B of Mobility Gross Bookings produces an eye-popping ~30.4% ratio — yet Uber does NOT pocket 30 cents of profit on every fare dollar. Stripping out insurance, pass-through costs, support, and local marketing leaves Mobility Segment Adjusted EBITDA of $7.90B, or roughly 8.1% of Mobility Gross Bookings. Still, an 8% cash-flow margin on nearly $100 billion of annual volume is extraordinarily powerful compared with traditional asset-heavy transit operators.",
          citeIds: ["uber-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Increasingly, higher-margin revenue layers sit cleanly on top of ride volume: Uber One memberships stabilize repeat frequency, journey-based ads inside the app monetize captive rider attention during the wait and ride, and corporate Uber for Business trips carry lower promotional discounting than leisure nights out.",
          citeIds: ["uber-10k-2025", "uber-offerings"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Principal vs. Agent accounting warning",
          body: "Never compare Uber's ~30.4% Mobility revenue/Gross Bookings ratio blindly against Grab's ~15.4% net ratio or DiDi's gross-basis RMB revenue. Different legal structures put vastly different pass-through costs inside the numerator. Compare operating profit or Adjusted EBITDA per trip/booking instead.",
          kind: "analysis",
          citeIds: ["uber-10k-2025"],
        },
        {
          title: "Five-year Mobility scale trajectory (FY21–FY25)",
          body: "Mobility Gross Bookings expanded 2.7× from $36.6B (FY21) to $97.5B (FY25), while Mobility Adjusted EBITDA jumped nearly 5× from $1.60B (FY21) to $7.90B (FY25) — demonstrating powerful operating leverage once post-pandemic fixed costs stabilized.",
          kind: "disclosed",
          citeIds: ["uber-10k-2025"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Six bets that turned burning cash into a compounding moat",
      lead: "Every enduring advantage Uber enjoys today emerged from a hard, often controversial trade-off between purity, control, and capital efficiency.",
      paragraphs: [
        {
          text: "In classic Silicon Valley folklore, Uber simply out-spent competitors into submission. The reality is subtler: Uber won because it paired ruthless early execution (UberX liquidity) with late-stage pragmatism — exiting unwinnable wars in China, Southeast Asia, and India food delivery while buying Careem in the Middle East and Postmates in U.S. delivery to lock in regional density.",
          citeIds: ["wiki-uber", "uber-careem-2019", "wiki-didi", "wiki-grab"],
          kind: "analysis",
        },
        {
          text: "Its single greatest structural advantage over pure-play mobility rivals like Lyft or traditional taxis is the multi-product super-platform. Drivers in the same city can toggle seamlessly between passenger trips during rush hour and Uber Eats meal drop-offs during lunchtime and dinner dips — earning more steady income per hour while staying loyal to one app. On the demand side, riders acquired for a weekend airport ride convert naturally into Tuesday dinner orders inside Uber One, driving down blended acquisition cost.",
          citeIds: ["uber-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Even Uber's approach to autonomous vehicles reflects hard-earned humility. Rather than insisting on owning every sensor, car, and software stack — the expensive, tragedy-marked path that ended with divesting ATG in 2020 — Uber now pitches itself as the indispensable demand-aggregation and fleet-operations layer for multiple robotaxi makers simultaneously, capturing high-utilization hours while partners shoulder vehicle R&D.",
          citeIds: ["waymo-uber-2024", "uber-10k-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Strategic moat check: multi-homing",
          body: "Nothing stops a rider or driver from installing both Uber and Lyft (or Bolt) for free — a classic marketplace weakness called 'multi-homing.' Uber counters multi-homing with deeper supply density (shorter ETAs in suburban zones), corporate accounts, and Uber One membership lock-in.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Managing a live physical marketplace measured in seconds",
      lead: "In ride-hailing, UX is ETA: every extra minute of pickup delay or surprise fare jump breaks hard-won trust on both sides of the screen.",
      paragraphs: [
        {
          text: "Start with the core Jobs to Be Done. For riders, the job is rarely 'buy a car trip' — it is 'get me to my flight, meeting, or home safely, predictably, and without haggling.' For drivers, the job is 'convert my idle hours and vehicle into flexible, dependable net income with zero boss looking over my shoulder.' A PM who optimizes only for lower rider fares starves driver supply within hours; a PM who overpays incentives destroys unit margins.",
          kind: "analysis",
        },
        {
          text: "That creates Uber's famous two-sided flywheel: more riders in a neighborhood shorten empty gaps between trips → drivers earn higher net income per online hour → more drivers log onto the app → average pickup ETAs drop and prices stabilize → still more riders open Uber first instead of driving or checking rival apps. Notice how fragile the loop is locally: global scale in London does nothing to fix a 15-minute wait in a mid-sized Texas suburb.",
          kind: "analysis",
        },
        {
          text: "Dynamic surge pricing remains one of the most illuminating PM trade-offs in modern software. Economically, raising fares during concerts or thunderstorms balances supply and demand instantly — tempting off-duty drivers onto wet roads while allocating scarce seats to riders who value them most. Psychologically, however, sudden '3.2×' multipliers feel exploitative. Uber's evolution from raw multiplier pop-ups to smooth upfront fares, price alerts, and Reserve bookings shows how product design softens economic truth without breaking market clearing.",
          kind: "analysis",
        },
        {
          text: "Equally thorny is driver cancellation friction. When drivers see upfront trip details before accepting, low-margin short trips or awkward traffic drop-offs can get declined repeatedly, frustrating riders watching cars appear and vanish. Product teams constantly tune upfront earnings clarity, batching algorithms, quest bonuses, and acceptance-rate nudges to protect both driver autonomy and rider reliability.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: dynamic surge pricing",
          body: "Surge pricing temporarily lifts fares inside a specific neighborhood whenever active rider requests outpace nearby available cars. Without it, everyone waits indefinitely or gets 'no cars available' errors; with it, idle drivers reposition toward the busy zone until ETAs normalize.",
          kind: "analysis",
        },
        {
          title: "Key PM metric pairing",
          body: "Never track conversion rate alone in a physical marketplace. Pair checkout conversion with post-match cancellation rate, average pickup ETA, and net driver earnings per engaged hour — otherwise aggressive promotions simply create phantom demand cars cannot fulfill.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Labor law, insurance inflation, and the price of rapid disruption",
      lead: "No consumer app of the smartphone era has forced courts, city halls, and voters to rewrite labor and transport rules as visibly as Uber.",
      paragraphs: [
        {
          text: "At the center of the global debate sits one question: are drivers independent micro-entrepreneurs choosing when to work, or workers economically dependent on an app's pricing algorithm? Two democracies delivered strikingly different answers. In November 2020, California voters passed Proposition 22 (upheld by the state Supreme Court in 2024), preserving contractor flexibility paired with minimum-earnings guarantees and healthcare stipends. Months later, in February 2021, the UK Supreme Court unanimously ruled in Uber BV v Aslam that British drivers are 'workers' entitled to minimum wage, paid holiday, and pensions.",
          citeIds: ["uksc-aslam-2021", "harvard-law-uber"],
          kind: "reporting",
        },
        {
          text: "In recent years, U.S. regulatory pressure shifted toward commercial auto insurance and fare transparency. Because Uber carries high-limit liability coverage while drivers are en route or carrying passengers, rising repair costs and bodily-injury jury verdicts pushed insurance expenses dramatically higher — inflating checkout prices for riders and sharpening driver complaints over the spread between rider fares and driver payouts.",
          citeIds: ["uber-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Historically, Uber also earned lasting scrutiny for its pre-2017 era: Susan Fowler's cultural exposé, Greyball regulatory evasion, Waymo's Otto IP settlement, and the 2018 fatal autonomous crash in Tempe. Critics note that Uber's current compliance posture grew only after courts, journalists, and public-market investors made ignoring norms financially untenable.",
          citeIds: ["bi-fowler-uber", "guardian-otto-waymo", "wiki-uber"],
          kind: "reporting",
        },
        {
          text: "Meanwhile, city planners continue to weigh Uber's undeniable convenience — fewer drunk-driving nights and seamless off-peak transit access — against curb congestion, lost public-transit ridership in certain corridors, and deadhead vehicle emissions.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Landmark case: Uber BV v Aslam (2021)",
          body: "In a unanimous ruling, the UK Supreme Court emphasized that Uber set fares, dictated contract terms, penalized refusals, and restricted communication — concluding drivers cannot realistically negotiate independently like traditional self-employed businesses.",
          kind: "reporting",
          citeIds: ["uksc-aslam-2021"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "What comes next: autonomous fleets and super-platform depth",
      lead: "Entering 2026, Uber stands as the profitable global benchmark for multi-modal urban mobility — yet autonomy remains its biggest strategic unknown.",
      paragraphs: [
        {
          text: "Financially, Uber has completed one of the most dramatic turnarounds in modern tech history. From losing billions annually around its 2019 IPO, Uber closed FY25 generating $193.5B in total Gross Bookings, $52.02B in revenue, and $8.73B in consolidated Adjusted EBITDA across 13.6 billion yearly trips — comfortably anchored inside the S&P 500 with dominant Mobility positions in North America, Latin America, Europe, and Australia.",
          citeIds: ["uber-10k-2025", "uber-sp500-2023"],
          kind: "disclosed",
        },
        {
          text: "Three strategic frontiers define Uber's next decade. First, autonomous vehicles: Waymo's exclusive Austin and Atlanta deployments on the Uber app show how high-utilization demand aggregation can complement robotaxi makers. Yet the long-run split of economics — and whether AV leaders eventually favor their own standalone apps over Uber — remains fiercely uncertain.",
          citeIds: ["waymo-uber-2024"],
          kind: "analysis",
        },
        {
          text: "Second, everyday frequency beyond urban airports: expanding Uber One, pooled/budget options, Uber Taxi partnerships, teenage/senior accounts, and suburban penetration while protecting Mobility margins against rising commercial auto-insurance inflation. Third, navigating intensified global rivalry — including Lyft's 2025 European leap via FreeNow and Bolt's low-commission profitability push across Europe and Africa.",
          citeIds: ["uber-10k-2025", "uber-offerings"],
          kind: "analysis",
        },
        {
          text: "What remains unknown publicly: exact city-by-city Adjusted EBITDA margins, driver churn rates, granular CAC/LTV payback curves across Mobility vs. Delivery, and the eventual per-mile economics of scaled Level 4 autonomous fleets once depot, cleaning, sensor depreciation, and insurance costs mature.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "The billion-dollar autonomy question",
          body: "In a robotaxi world, there is no human driver taking ~60%–70% of the fare — vehicle owners and software stacks replace labor costs. Does Uber capture a steady marketplace fee like Booking.com does for hotels, or do robotaxi fleets go direct-to-consumer and compress Uber's moat?",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Stakeholder perspectives (contextualized)",
    note: "Recurring themes summarized from public regulatory records, driver advocacy, corporate partnerships, and consumer feedback — qualitative context, not statistical surveys.",
    items: [
      {
        role: "Rider / Customer",
        dateContext: "2024–2025",
        summary:
          "Riders consistently praise upfront fare certainty, reliable airport pickups, safety PINs, and Uber One convenience across trips and meals, while criticizing sharp rain/event surges, occasional driver cancellations, and steady post-2021 fare inflation.",
        citeIds: ["uber-offerings"],
      },
      {
        role: "Driver / Partner",
        dateContext: "2021–2025",
        summary:
          "Drivers value true schedule autonomy and the ability to toggle between rides and Uber Eats during slow hours, while raising persistent concerns over rising fuel and commercial insurance costs, account deactivations, and the share of each rider fare retained by the platform.",
        citeIds: ["uksc-aslam-2021", "harvard-law-uber"],
      },
      {
        role: "City / Regulator",
        dateContext: "2021–2025",
        summary:
          "Municipal transit agencies balance Uber's expanded late-night access and EV transition commitments against downtown curb congestion, airport fee collection, accessibility mandates, and minimum-earnings laws in cities like New York and London.",
        citeIds: ["uksc-aslam-2021", "uber-10k-2025"],
      },
      {
        role: "Merchant / Fleet Partner",
        dateContext: "2024–2025",
        summary:
          "Licensed taxi fleets, commercial rental partners, and corporate travel managers increasingly treat Uber as a vital incremental demand and expense-automation channel rather than purely a hostile disruptor.",
        citeIds: ["uber-offerings", "uber-10k-2025"],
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
      note: "Primary source for FY21–FY25 Mobility GB/Revenue/Adj. EBITDA, FY25 total Gross Bookings ($193.5B), total Revenue ($52.02B), Trips (13.6B), and consolidated Adj. EBITDA ($8.73B).",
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
      id: "uber-careem-2019",
      title: "Uber to Acquire Careem for $3.1 Billion",
      publisher: "Uber Newsroom",
      url: "https://www.uber.com/newsroom/uber-careem-acquisition/",
      publishedDate: "2019-03-26",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "waymo-uber-2024",
      title: "Waymo and Uber expand partnership to Austin and Atlanta",
      publisher: "Waymo",
      url: "https://waymo.com/blog/2024/09/waymo-and-uber-expand-partnership",
      publishedDate: "2024-09-13",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "uber-sp500-2023",
      title: "Uber Technologies to Join the S&P 500 (December 2023)",
      publisher: "Proactive Investors / S&P Dow Jones Indices coverage",
      url: "https://www.proactiveinvestors.co.uk/companies/news/1034978/uber-shares-jump-as-ride-hailing-giant-set-to-join-s-p-500-1034978.html",
      publishedDate: "2023-12-04",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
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
      id: "bi-fowler-uber",
      title: "Susan Fowler's Uber blog post, Holder investigation & Kalanick exit",
      publisher: "Business Insider",
      url: "https://www.businessinsider.com/uber-susan-fowler-investigation-eric-holder-2017-6",
      publishedDate: "2017-06",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "guardian-otto-waymo",
      title: "Uber acquires Otto & settles Waymo self-driving trade-secret suit",
      publisher: "The Guardian",
      url: "https://www.theguardian.com/technology/2018/feb/09/uber-waymo-lawsuit-settlement-driverless-cars",
      publishedDate: "2018-02-09",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "cccs-grab-uber",
      title: "CCCS Infringement Decision on Grab-Uber Southeast Asia Merger",
      publisher: "Competition and Consumer Commission of Singapore",
      url: "https://www.cccs.gov.sg/media-and-consultation/newsroom/media-releases/grab-uber-id-24-sep-18",
      publishedDate: "2018-09-24",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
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
      asset: "Marketplace flow, money flow & FY21–FY25 growth chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
