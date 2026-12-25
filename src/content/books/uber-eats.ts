import type { CompanyBook } from "../types";

export const uberEatsBook: CompanyBook = {
  slug: "uber-eats",
  name: "Uber Eats",
  editionNumber: "Story 04",
  siblingBookSlug: "uber",
  siblingBookNote:
    "Looking for Uber's core ride-hailing (Mobility) story? Read the parent company dossier: Uber in Ride-Hailing & Urban Mobility.",
  subtitle: "How a Santa Monica lunch experiment grew into Uber's $90.9B Delivery pillar",
  parentRelationship:
    "Product and operating segment ('Delivery') inside Uber Technologies, Inc. (NYSE: UBER) — NOT a separate standalone public company. Uber reports Uber Eats alongside grocery, alcohol, convenience, and Uber Direct inside its consolidated Delivery segment.",
  currentStatus: "Active global product inside publicly listed Uber Technologies, Inc. (NYSE: UBER)",
  founded: "August 26, 2014 (as UberFRESH pilot in Santa Monica, Los Angeles); standalone app December 2015",
  founders: ["Developed inside Uber Technologies, Inc. (led by Jason Droege / Uber Everything team)"],
  headquarters: "San Francisco, California, United States (parent: Uber Technologies, Inc.)",
  geographies:
    "Global — North America, Europe, Latin America, Australia, Japan, Taiwan, South Africa, and additional markets. Exited India in January 2020 (sold to Zomato for a 9.99% equity stake).",
  primaryOffering:
    "Food, grocery, alcohol, and convenience delivery marketplace powered by Uber's shared global mobility-and-delivery courier pool, Uber Direct white-label retail fulfillment, and cross-platform Uber One membership.",
  oneMinuteSummary:
    "Uber Eats began on August 26, 2014 as UberFRESH — a tiny midday button inside the main Uber ride-hailing app offering $12 prix-fixe lunch boxes delivered curbside in Santa Monica. Rebranded UberEats and launched as a standalone app in Toronto in December 2015, it leveraged Uber's existing global driver pool, pruned losing markets like India (sold to Zomato in January 2020 for a 9.99% stake), acquired Postmates ($2.65B, December 2020), Cornershop, and Drizly ($1.1B, later consolidated into Uber Eats in March 2024), unified rides and delivery under Uber One (November 2021), and scaled to $90.86B in FY25 Delivery Gross Bookings, $17.25B in revenue, and $3.57B in segment Adjusted EBITDA.",
  readingTimeMinutes: 26,
  visual: {
    orbitIndex: 4,
    orbitRadius: 23.8,
    planetSize: 1.44,
    orbitSpeed: 0.022,
    startAngle: 4.15,
    color: "#06c167",
    secondaryColor: "#044f2a",
    tagline: "A ride-hailing side experiment turned into Uber's global multi-modal delivery engine.",
    regionLabel: "Global (parent: Uber)",
    foundingYear: 2014,
    parentNote: "Product inside Uber (NYSE: UBER)",
  },
  flowDiagram: {
    title: "How Uber Eats shares drivers, identity, and Uber One with Uber rides",
    caption:
      "Orbitory-created original diagram highlighting the parent-platform flywheel inside Uber Technologies, Inc.",
    nodes: [
      {
        role: "Customer",
        summary: "Moves seamlessly between Uber rides and Uber Eats using one account, wallet, and loyalty tier.",
        steps: [
          "Discovers Uber Eats via standalone app OR the cross-promoted Eats tab inside the main Uber app",
          "Uses Uber One membership for discounts and waived delivery fees across both Mobility and Delivery",
          "Tracks courier arrival live on Uber's shared map stack and adds optional tip or rating",
        ],
      },
      {
        role: "Platform",
        summary: "Uber's unified dispatch graph balances passengers, hot meals, groceries, and parcels simultaneously.",
        steps: [
          "Smooths ride-hail troughs (midday/dinner dips) by routing available earners to delivery trips",
          "Runs sponsored-listing advertising and Uber Direct white-label retail dispatch APIs",
          "Optimizes bundled cross-vertical promotions between Mobility and Delivery segments",
        ],
      },
      {
        role: "Merchant",
        summary: "Over 1 million active merchants globally across restaurants, grocers, alcohol, and convenience.",
        steps: [
          "Manages menus, prep estimates, and photos inside Uber Eats Manager",
          "Buys sponsored search placements and promotions to win high-intent dinner traffic",
          "Optionally integrates Uber Direct to fulfill orders placed on its own website or app",
        ],
      },
      {
        role: "Courier",
        summary: "Flexible earners delivering food and groceries — and optionally toggling into passenger rides.",
        steps: [
          "Chooses delivery-only, passenger rides, or both depending on vehicle and city rules",
          "Reviews upfront trip details, route distance, and estimated payout before accepting",
          "Completes handover with photo confirmation and receives trip pay + 100% of tips",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Uber's Delivery segment",
    caption:
      "Orbitory-created original conceptual diagram illustrating Uber Eats marketplace revenue, advertising, and Uber One economics.",
    steps: [
      {
        actor: "Customer",
        action: "Pays checkout total",
        detail:
          "Food or grocery basket + service fee + delivery fee (often waived for eligible Uber One orders) + taxes + optional courier tip.",
      },
      {
        actor: "Uber (Delivery segment)",
        action: "Retains segment revenue",
        detail:
          "Merchant service fees, customer fees, advertising revenue, Uber Direct fees, and allocated Uber One subscription revenue — net of certain contra-revenue promos.",
      },
      {
        actor: "Merchant",
        action: "Receives net food payout",
        detail:
          "Order subtotal minus contracted marketplace service fee, applicable taxes, co-funded promotions, and optional ad spend.",
      },
      {
        actor: "Courier / Driver",
        action: "Receives fulfillment pay",
        detail:
          "Trip earnings + promotional quests + 100% of customer tips (subject to local minimum-earnings rules in markets such as California Prop 22 or NYC).",
      },
    ],
    definitionsNote:
      "Note: Because Uber Eats is a segment inside Uber Technologies, Inc. (not a standalone company), Uber discloses Delivery Gross Bookings ($90.86B in FY25), Delivery Revenue ($17.25B in FY25), and Delivery Adjusted EBITDA ($3.57B in FY25) separately — while GAAP net income is reported only on a consolidated basis across Mobility + Delivery + Freight.",
  },
  timeline: [
    {
      date: "2014-08-26",
      title: "UberFRESH lunch pilot launches in Santa Monica",
      summary:
        "Uber launched an opt-in midday toggle inside the main ride-hailing app offering curated ~$12 lunch boxes delivered curbside in minutes across Santa Monica, Los Angeles — testing whether idle drivers could fulfill food.",
      category: "Origin",
      citeIds: ["uber-fresh-blog", "techcrunch-uberfresh"],
    },
    {
      date: "2015-04",
      title: "Rebranded UberEATS & expanded to major cities",
      summary:
        "Renamed UberFRESH to UberEATS and expanded curated daily lunch drops to New York, Chicago, Barcelona, and Toronto under Jason Droege's 'Uber Everything' team.",
      category: "Product",
      citeIds: ["uber-fresh-blog", "wiki-ubereats"],
    },
    {
      date: "2015-12",
      title: "First standalone UberEats app debuts in Toronto",
      summary:
        "Broke out of the ride-hailing app as a dedicated full-selection restaurant marketplace app in Toronto, Canada — establishing the global product blueprint rolled out across six continents.",
      category: "Product",
      citeIds: ["uber-fresh-blog", "wiki-ubereats"],
    },
    {
      date: "2017-08",
      title: "Dara Khosrowshahi becomes Uber CEO",
      summary:
        "Following leadership upheaval at Uber, former Expedia CEO Dara Khosrowshahi took over — soon steering Uber Eats from pure land-grab growth toward disciplined market prioritization and profitability.",
      category: "Market",
      citeIds: ["uber-10k-2025", "wiki-ubereats"],
    },
    {
      date: "2019-05",
      title: "Uber Technologies, Inc. IPO (NYSE: UBER)",
      summary:
        "Uber listed publicly on the New York Stock Exchange, bringing Uber Eats' explosive top-line growth and steep early operating losses under quarterly public-market scrutiny.",
      category: "Funding & Listing",
      citeIds: ["uber-10k-2025"],
    },
    {
      date: "2020-01-21",
      title: "Exited India; took 9.99% stake in Zomato",
      summary:
        "Sold its loss-making Indian food-delivery business to Zomato in an all-stock deal giving Uber a 9.99% ownership stake — ending an expensive subsidy battle to concentrate capital on #1/#2 markets.",
      category: "Crisis & Exit",
      citeIds: ["uber-zomato-2020"],
    },
    {
      date: "2020-12-01",
      title: "Completed $2.65B Postmates acquisition",
      summary:
        "Closed the all-stock acquisition of Postmates (announced July 2020), bolstering Western U.S. density — particularly in Los Angeles and the American Southwest — alongside non-food delivery capabilities.",
      category: "Acquisition",
      citeIds: ["uber-postmates-2020"],
    },
    {
      date: "2021-02-19",
      title: "UK Supreme Court rules in Uber BV v. Aslam",
      summary:
        "Landmark unanimous ruling held that UK Uber ride-hailing drivers qualified as 'workers' entitled to minimum wage and holiday pay — setting a major global precedent across app-based work.",
      category: "Regulation & Labor",
      citeIds: ["uksc-uber-aslam"],
    },
    {
      date: "2021",
      title: "Cornershop & Drizly ($1.1B) expand grocery and alcohol",
      summary:
        "Completed full control of Latin American grocery platform Cornershop and acquired U.S. alcohol marketplace Drizly (~$1.1B), broadening Uber Eats beyond prepared restaurant meals.",
      category: "Acquisition",
      citeIds: ["uber-drizly-2021", "uber-10k-2025"],
    },
    {
      date: "2021-11-17",
      title: "Uber One cross-platform membership launches",
      summary:
        "Unified legacy Uber Pass and Eats Pass into Uber One ($9.99/month initially in the U.S.), bundling ride discounts and $0 delivery fees to turn Mobility riders into frequent Delivery buyers.",
      category: "Product",
      citeIds: ["uber-one-2021"],
    },
    {
      date: "2022",
      title: "First full year of positive Delivery Adj. EBITDA ($551M)",
      summary:
        "Swung from a $(348)M Delivery Adjusted EBITDA loss in FY21 to +$551M positive in FY22 on $10.90B segment revenue, while expanding past 1 million active merchants globally.",
      category: "Market",
      citeIds: ["uber-1m-merchants", "uber-10k-2025"],
    },
    {
      date: "2024-03",
      title: "Drizly standalone app shut down & folded into Uber Eats",
      summary:
        "After announcing the wind-down in January 2024, Uber shuttered the standalone Drizly app to simplify tech overhead and funnel alcohol buyers directly inside the main Uber Eats storefront.",
      category: "Crisis & Exit",
      citeIds: ["uber-drizly-shutdown"],
    },
    {
      date: "2024",
      title: "Delivery segment hits $13.75B revenue & $2.47B Adj. EBITDA",
      summary:
        "Delivered $74.61B in Delivery Gross Bookings while advertising revenue inside Delivery jumped $461M YoY — lifting segment Adjusted EBITDA sharply over FY23 ($1,510M).",
      category: "Market",
      citeIds: ["uber-10k-2024"],
    },
    {
      date: "2025-12",
      title: "FY25 Delivery reaches $90.86B Gross Bookings & $3.57B Adj. EBITDA",
      summary:
        "Full-year Delivery Gross Bookings reached $90.86B (Q4 2025 alone hit $25.43B, crossing a $100B+ annualized run-rate), with FY25 Delivery revenue of $17.25B (+25% YoY) and segment Adjusted EBITDA of $3.57B.",
      category: "Market",
      citeIds: ["uber-10k-2025", "uber-q4-2025"],
    },
  ],
  growthSeries: {
    title: "Uber Delivery segment revenue & Adjusted EBITDA (FY21–FY25)",
    subtitle: "Calendar fiscal years ending December 31 · All figures in USD million",
    currency: "USD million",
    unit: "million",
    periodNote:
      "Audited annual Delivery segment disclosures from Uber Technologies, Inc. Form 10-K filings (FY21–FY25). Reflects Uber Eats, grocery, convenience, alcohol, advertising, and Uber Direct combined.",
    sourceNote: "Uber Technologies, Inc. Form 10-K filings (FY23, FY24, FY25) & Q4 2025 Earnings Release.",
    citeIds: ["uber-10k-2024", "uber-10k-2025", "uber-q4-2025"],
    primaryLabel: "Delivery Gross Bookings ($M)",
    primaryPoints: [
      { period: "2021", value: 51650 },
      { period: "2022", value: 55790 },
      { period: "2023", value: 63730 },
      { period: "2024", value: 74610 },
      { period: "2025", value: 90860 },
    ],
    secondaryLabel: "Delivery Revenue ($M)",
    secondaryPoints: [
      { period: "2021", value: 8362 },
      { period: "2022", value: 10901 },
      { period: "2023", value: 12204 },
      { period: "2024", value: 13750 },
      { period: "2025", value: 17248 },
    ],
    caveat:
      "Over the same five-year span, Delivery segment Adjusted EBITDA flipped from $(348)M (2021) → +$551M (2022) → +$1,510M (2023) → +$2,470M (2024) → +$3,572M (2025), while Gross Bookings crossed a $100B+ annualized run-rate in Q4 2025 ($25.43B quarterly). Remember: Delivery Adjusted EBITDA excludes unallocated corporate overhead, stock-based compensation, and taxes; FY23/FY24 figures vary by ~$4M–$30M across rounded summary narratives.",
  },
  strategicBets: [
    {
      title: "Launch UberFRESH inside the main ride-hail app before spinning out",
      when: "2014–2016",
      bet: "Use a tiny curated lunch button inside the existing Uber app to validate delivery demand with zero cold-start acquisition cost, then spin out a dedicated Uber Eats app.",
      whyItMadeSense:
        "Solving the cold start — matching idle drivers and hungry diners simultaneously — destroys most delivery startups. Uber already had drivers waiting between morning commutes and evening bar rushes.",
      outcome:
        "Turned an internal experiment into a global multi-continental marketplace faster than any standalone food startup could expand organically.",
      tradeoff:
        "Early product design borrowed ride-hailing mental models (point A to point B) rather than rich visual food discovery, requiring years of UX rebuilding.",
      analysisLabel: "Observed outcome",
      citeIds: ["uber-fresh-blog", "uber-1m-merchants"],
    },
    {
      title: "Unsentimental exits from losing markets (India → Zomato stake)",
      when: "January 2020",
      bet: "Stop fighting Zomato and Swiggy for third place in India and sell local operations to Zomato for a 9.99% equity stake — part of a wider global pruning of #3 countries.",
      whyItMadeSense:
        "Hyper-local delivery rewards dense #1 and #2 leaders while punishing #3 challengers with endless cash burn. Trading operating losses for equity captured upside without draining headquarters focus.",
      outcome:
        "Protected capital and leadership bandwidth, directly accelerating Uber Delivery's swing from $(348)M Adjusted EBITDA (FY21) to +$3.57B (FY25).",
      tradeoff:
        "Surrendered direct operating control inside one of the world's largest, fastest-urbanizing food-delivery markets.",
      analysisLabel: "Observed outcome",
      citeIds: ["uber-zomato-2020", "uber-10k-2025"],
    },
    {
      title: "Consolidate U.S. density & verticals — then prune duplicate apps",
      when: "2020–2024",
      bet: "Acquire Postmates ($2.65B, 2020), Cornershop, and Drizly ($1.1B, 2021) to buy scale in food, grocery, and alcohol — then sunset standalone Drizly (March 2024) and fold selection directly into Uber Eats.",
      whyItMadeSense:
        "Postmates strengthened Los Angeles and Southwest density where DoorDash pressed hard, while Drizly and Cornershop jumped years ahead on liquor-store compliance and supermarket cataloging.",
      outcome:
        "Consolidated consumer traffic, courier pools, and ad inventory inside one higher-frequency storefront rather than maintaining fragmented apps.",
      tradeoff:
        "Writing down or retiring standalone brands carries real M&A risk and forfeits specialized niche SEO or brand affection (as seen with Drizly loyalists).",
      analysisLabel: "Mixed outcome",
      citeIds: ["uber-postmates-2020", "uber-drizly-2021", "uber-drizly-shutdown"],
    },
    {
      title: "Cross-sell Mobility & Delivery through Uber One",
      when: "November 2021 onward",
      bet: "Merge Uber Pass and Eats Pass into a single Uber One subscription spanning both rides and deliveries inside one wallet.",
      whyItMadeSense:
        "A business traveler taking an airport Uber ride already trusts Uber's card-on-file and support — turning that rider into a Friday-night Eats diner slashes blended CAC compared with paid social ads.",
      outcome:
        "Lifted multi-product engagement, boosted order frequency, and helped propel Delivery segment Adjusted EBITDA to $3.57B in FY25.",
      tradeoff:
        "Cross-platform discounts and bundled perks complicate segment attribution, making standalone Uber Eats economics harder for external analysts to isolate.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["uber-one-2021", "uber-10k-2025"],
    },
    {
      title: "Layer high-margin ads & Uber Direct white-label fulfillment",
      when: "2021 onward",
      bet: "Sell sponsored listings to restaurants and CPG brands inside Uber Eats search, and rent Uber's courier network to retailers via Uber Direct API.",
      whyItMadeSense:
        "Pure meal delivery lives on thin fulfillment margins; advertising dollars placed directly near checkout drop disproportionately to segment profit, while Uber Direct boosts courier utilization during off-peak retail hours.",
      outcome:
        "Delivery advertising expanded sharply (including a $461M YoY jump disclosed inside FY24), turning Uber Eats into a major cash generator alongside Mobility.",
      tradeoff:
        "Overloading search feeds with paid placements risks hurting organic restaurant discovery and irritating diners looking for the closest, best-rated local option.",
      analysisLabel: "Observed outcome",
      citeIds: ["uber-10k-2024", "uber-10k-2025"],
    },
  ],
  criticisms: [
    {
      theme: "Worker classification & historic UK Supreme Court ruling",
      period: "Both",
      summary:
        "Uber's gig-worker model drew some of the earliest and highest-profile labor challenges in modern tech. In *Uber BV v. Aslam* (February 19, 2021), the UK Supreme Court unanimously ruled that Uber ride-hailing drivers qualified as 'workers' entitled to minimum wage, holiday pay, and rest breaks — reshaping expectations across global gig platforms including delivery.",
      companyResponse:
        "Uber introduced worker protections and minimum-earnings guarantees in the UK, alongside portable-benefit frameworks such as California's Proposition 22, while continuing to advocate flexible independent earning globally.",
      citeIds: ["uksc-uber-aslam"],
    },
    {
      theme: "Tip-baiting, upfront fare opacity & courier pay debates",
      period: "Ongoing",
      summary:
        "Delivery couriers across North America and Europe regularly debate low base trip offers, shifting algorithm multipliers, fuel/vehicle expenses, and 'tip-baiting' (rare cases where customers reduce a pre-order tip after drop-off).",
      companyResponse:
        "Uber publishes upfront offer details (pickup, drop-off zone, estimated earnings) and notes drivers retain flexibility to decline trips or switch dynamically between rides and deliveries.",
      citeIds: ["uber-10k-2025"],
    },
    {
      theme: "Merchant commissions, ad bidding & stacked checkout fees",
      period: "Ongoing",
      summary:
        "Independent restaurants and consumer advocates point to steep marketplace commission tiers, rising 'pay-to-play' sponsored ad costs to stay visible, and service/delivery fees that inflate checkout totals well above dine-in menu prices — issues echoed by municipal fee caps and FTC scrutiny.",
      companyResponse:
        "Uber offers tiered merchant plans, direct white-label fulfillment via Uber Direct, upfront fee breakdowns at checkout, and Uber One fee waivers on eligible baskets.",
      citeIds: ["ftc-delivery-fees", "uber-10k-2024"],
    },
    {
      theme: "Acquisition write-downs & niche app shutdowns",
      period: "Historic",
      summary:
        "Retiring acquired standalone apps such as Drizly (March 2024) and sunsetting Cornershop's standalone branding drew criticism from merchants and shoppers who preferred specialized liquor or grocery interfaces — underscoring the integration risks of roll-up M&A.",
      companyResponse:
        "Uber argued consolidating all local delivery inside the core Uber Eats app streamlined operations, expanded reach to Uber's massive customer base, and reduced duplicate engineering overhead.",
      citeIds: ["uber-drizly-shutdown"],
    },
  ],
  metricsChapter: [
    {
      term: "Delivery Gross Bookings",
      shortLabel: "Gross Bookings",
      plainDefinition:
        "Total dollar value of completed Delivery orders — meals, groceries, alcohol, convenience items, taxes, fees, and courier tips — processed across Uber's Delivery segment.",
      formula: "Sum of completed Delivery checkout totals (before merchant/courier payouts)",
      workedExample:
        "Illustrative: $25.43B in Q4 2025 × 4 ≈ $101.7B annualized run-rate (remembering Q4 includes holiday seasonality — not an audited full year).",
      decisionUse:
        "Cleanest measure of true underlying consumer order volume before FX or promotional contra-revenue adjustments.",
      caveat:
        "Includes food/goods value, taxes, and tips that never count as Uber revenue; never confuse Gross Bookings with Revenue.",
      companyObservedValue: "$90.86B (FY24: $74.61B; FY23: $63.73B; FY22: $55.79B; FY21: $51.65B)",
      companyObservedPeriod: "FY21–FY25",
      valueStatus: "Disclosed",
      citeIds: ["uber-10k-2025", "uber-q4-2025"],
    },
    {
      term: "Delivery Segment Revenue",
      shortLabel: "Segment rev.",
      plainDefinition:
        "Revenue recognized by Uber's Delivery segment — merchant commissions, consumer fees, Uber Direct fees, ads, and allocated Uber One subscription fees — net of certain consumer incentives.",
      formula: "Reported Delivery segment revenue per GAAP (net of contra-revenue promos)",
      workedExample:
        "Illustrative: When a discount counts as contra-revenue, reported revenue drops even if total completed orders rise.",
      decisionUse:
        "Measures Uber Eats' monetization scale side by side with Uber's Mobility (ride-hailing) segment.",
      caveat:
        "Accounting classifications shift over time (for example, FY24 reflected a $713M contra-revenue headwind on headline growth in certain markets).",
      companyObservedValue: "$17,248M (FY24: $13,750M; FY23: $12,204M; FY22: $10,901M; FY21: $8,362M)",
      companyObservedPeriod: "FY21–FY25",
      valueStatus: "Disclosed",
      citeIds: ["uber-10k-2024", "uber-10k-2025"],
    },
    {
      term: "Implied Delivery Revenue Margin (Take Rate)",
      shortLabel: "Take rate",
      plainDefinition:
        "Delivery Revenue divided by Delivery Gross Bookings, approximating the cents Uber captures per dollar ordered.",
      formula: "(Delivery Revenue ÷ Delivery Gross Bookings) × 100",
      workedExample:
        "Illustrative: $17,248M ÷ $90,860M × 100 ≈ 19.0% implied segment revenue margin (rounded).",
      decisionUse:
        "Shows how growing ads, grocery, and promotional discipline lift unit monetization over time.",
      caveat:
        "Differs in definition from DoorDash's Marketplace GOV take rate because of Uber's country mix, Uber Direct share, and contra-revenue accounting.",
      companyObservedValue: "~19.0% in FY25 (~18.4% in FY24; ~19.1% in FY23; ~16.2% in FY21)",
      companyObservedPeriod: "FY21–FY25",
      valueStatus: "Calculated",
      citeIds: ["uber-10k-2024", "uber-10k-2025"],
    },
    {
      term: "Delivery Segment Adjusted EBITDA",
      shortLabel: "Adj. EBITDA",
      plainDefinition:
        "Management's measure of Delivery operating cash profitability before unallocated corporate overhead, taxes, depreciation, amortization, and stock-based compensation.",
      formula: "Segment revenue − direct fulfillment, support, segment marketing & segment R&D",
      workedExample:
        "Illustrative: $3,572M on $17,248M Delivery revenue ≈ 20.7% segment Adjusted EBITDA margin.",
      decisionUse:
        "Proves Delivery evolved from a cash-burning subsidiary into a multi-billion-dollar profit engine.",
      caveat:
        "Does NOT include corporate shared overhead or ESOP dilution — standalone GAAP net income for Uber Eats does not exist publicly.",
      companyObservedValue: "$3,572M (FY24: $2,470M; FY23: $1,510M; FY22: $551M; FY21: $(348)M)",
      companyObservedPeriod: "FY21–FY25",
      valueStatus: "Disclosed",
      citeIds: ["uber-10k-2024", "uber-10k-2025"],
    },
    {
      term: "Delivery Adjusted EBITDA % of Gross Bookings",
      shortLabel: "EBITDA / GB",
      plainDefinition:
        "Segment Adjusted EBITDA divided by total Delivery Gross Bookings — a standard investor lens for comparing profitability efficiency across delivery platforms.",
      formula: "(Delivery Adj. EBITDA ÷ Delivery Gross Bookings) × 100",
      workedExample:
        "Illustrative: $3.57B ÷ $90.86B × 100 ≈ 3.9% of Gross Bookings (up from −0.7% in FY21).",
      decisionUse:
        "Enables apples-to-apples trend tracking even as basket sizes and inflation shift.",
      caveat:
        "Unallocated corporate costs are excluded from Uber's segment margin, unlike standalone public peers such as DoorDash.",
      companyObservedValue: "~3.9% of GB in FY25 (~3.3% FY24; ~2.4% FY23; ~−0.7% FY21)",
      companyObservedPeriod: "FY21–FY25",
      valueStatus: "Calculated",
      citeIds: ["uber-10k-2025"],
    },
    {
      term: "Active Merchant Footprint",
      shortLabel: "Merchants",
      plainDefinition:
        "Total active restaurant, grocery, alcohol, and retail partner storefronts live on Uber Eats globally.",
      formula: "Count of active merchant locations accepting orders",
      workedExample:
        "Illustrative: Greater merchant selection increases search conversion and reduces 'nothing looks good tonight' app exits.",
      decisionUse:
        "Measures breadth of supply moat across both local independents and global chains.",
      caveat:
        "Periodic disclosures round to major milestones (e.g., 1 million+ merchants) rather than exact quarterly counts.",
      companyObservedValue: "1 million+ active merchants globally",
      companyObservedPeriod: "Milestone disclosure",
      valueStatus: "Disclosed",
      citeIds: ["uber-1m-merchants"],
    },
    {
      term: "Standalone GAAP Net Income & Eats-only CAC/LTV",
      shortLabel: "Internal / N/A",
      plainDefinition:
        "Uber Eats-only net profit (after corporate costs and taxes), Eats-only customer acquisition cost, cohort churn, and food vs. grocery Gross Bookings split.",
      formula: "Not publicly reported separately from Uber Technologies, Inc.",
      workedExample:
        "Illustrative: Cross-selling an existing airport rider lowers Uber Eats CAC dramatically compared with running paid ads from scratch.",
      decisionUse:
        "Reminds analysts never to invent standalone P&L figures for a segment inside a multi-product parent company.",
      caveat:
        "NOT disclosed publicly — Uber reports consolidated GAAP net income across Mobility, Delivery, and Freight combined.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "A giant product inside Uber — not a standalone company",
      lead: "Uber Eats is the global food, grocery, and convenience delivery pillar of Uber Technologies, Inc. (NYSE: UBER), reported inside Uber's 'Delivery' segment.",
      paragraphs: [
        {
          text: "Understanding that parent-product boundary is the very first rule when analyzing Uber Eats. Unlike DoorDash or Zomato/Eternal, Uber Eats does not file its own annual report, employ a completely separate fleet, or advertise to strangers from a blank slate. It lives inside Uber Technologies, Inc. — sharing identity, payment cards, maps, fraud models, customer support, driver supply, and Uber One membership with the world's largest ride-hailing network.",
          citeIds: ["uber-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "That symbiosis explains how a side experiment launched inside one beach city in 2014 outgrew almost every standalone delivery startup across Europe, Japan, Australia, Latin America, and North America. While rivals burned billions trying to recruit both drivers and diners simultaneously from zero, Uber simply asked existing passengers to tap one more button and existing drivers to take lunch deliveries between commutes.",
          kind: "analysis",
        },
        {
          text: "By FY25, Uber's Delivery segment had grown into a staggering standalone-scale business in its own right: $90.86 billion in annual Gross Bookings (crossing a $100B+ annualized run-rate in Q4 2025 alone), $17.25 billion in segment revenue, and $3.57 billion in segment Adjusted EBITDA — rivaling Mobility as one of Uber's twin engines of cash flow.",
          citeIds: ["uber-10k-2025", "uber-q4-2025"],
          kind: "disclosed",
        },
        {
          text: "Read this story alongside Uber's Mobility dossier to see the complete picture: Uber Eats is one of the clearest modern case studies of turning an adjacent habit into a multi-billion-dollar second act inside an established platform.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Sibling story: Uber (Mobility)",
          body: "Want to explore Uber's founding ride-hailing battles, surge pricing, and autonomous-vehicle bets? Switch over to the companion parent dossier: Uber in Ride-Hailing & Urban Mobility.",
          kind: "analysis",
        },
        {
          title: "Important reading rule: Segment vs. standalone",
          body: "Uber reports Delivery Gross Bookings, Revenue, and Adjusted EBITDA separately in its SEC Form 10-K — NOT standalone Delivery GAAP net income. Always keep corporate shared costs in mind when comparing Uber Delivery directly against DoorDash.",
          kind: "disclosed",
          citeIds: ["uber-10k-2025"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "UberFRESH: $12 curbside lunches in Santa Monica",
      lead: "On August 26, 2014, Uber flipped on a tiny lunchtime button inside its Los Angeles ride-hailing app — and accidentally sparked its second global empire.",
      paragraphs: [
        {
          text: "The experiment started under a quiet internal group called 'Uber Everything,' led by executive Jason Droege. Uber executives noticed an obvious inefficiency in their core taxi business: drivers surged with demand during morning airport runs and Friday night bar crowds, then sat idling unpaid between noon and 2 p.m. What if those cars carried lunch instead of passengers?",
          citeIds: ["techcrunch-uberfresh", "wiki-ubereats"],
          kind: "reporting",
        },
        {
          text: "Rather than spending a year signing 5,000 restaurants and building a giant menu app, the team launched UberFRESH in Santa Monica with radical simplicity. Riders simply toggled a small icon inside the existing Uber app during lunch hours, picked from a tiny daily rotating prix-fixe menu (roughly $12 per boxed meal from popular local kitchens), and walked out to the curb when the car pulled up minutes later.",
          citeIds: ["uber-fresh-blog", "techcrunch-uberfresh"],
          kind: "disclosed",
        },
        {
          text: "Pre-positioned meals kept inside nearby cars produced astonishing delivery times — often under 10 minutes — creating instant word of mouth across Westside LA offices. Within months, Uber expanded the pilot to New York, Chicago, Barcelona, and Toronto, soon dropping the UberFRESH name in favor of UberEATS (later stylized Uber Eats).",
          citeIds: ["uber-fresh-blog", "wiki-ubereats"],
          kind: "disclosed",
        },
        {
          text: "Yet curated daily menus hit a hard ceiling: diners eventually wanted pad thai from *their* favorite neighborhood spot, not two pre-selected boxes. In December 2015, Uber made the crucial leap — launching its first full-selection, on-demand standalone UberEats app in Toronto, Canada, opening the door to every cuisine and restaurant in the city.",
          citeIds: ["uber-fresh-blog", "wiki-ubereats"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Beginner PM concept: Piggybacking distribution",
          body: "Launching UberFRESH inside an app already opened millions of times a week eliminated early user-acquisition spend and validated consumer willingness to pay for rapid food drop-offs before investing in a standalone product.",
          kind: "analysis",
        },
        {
          title: "Curated pilot → full marketplace",
          body: "Pre-loaded lunch boxes solved speed immediately, proving logistics magic in Santa Monica. Moving to a standalone on-demand app in Toronto (December 2015) unlocked broad selection, dinner demand, and global scale.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography",
      title: "Global blitz, unsentimental exits, and crossing $90B in annual bookings",
      lead: "Uber Eats grew through two sharply contrasting eras: breathless global land-grabbing under Travis Kalanick, followed by ruthless capital discipline and vertical consolidation under Dara Khosrowshahi.",
      paragraphs: [
        {
          text: "Between 2016 and 2019, Uber Eats replicated Uber's iconic city-launch playbook across Tokyo, London, Paris, Sydney, Mexico City, São Paulo, and Mumbai — frequently becoming the first modern delivery marketplace to win major markets like Japan and Australia. Yet aggressive subsidy wars drained billions of dollars in operating losses, especially in fiercely contested markets like India.",
          citeIds: ["uber-10k-2025", "uber-zomato-2020"],
          kind: "reporting",
        },
        {
          text: "After Dara Khosrowshahi became CEO in August 2017 and steered Uber through its May 2019 IPO, management stopped chasing flag-planting vanity metrics. The turning point arrived on January 21, 2020: Uber sold its unprofitable Indian food-delivery business to Zomato in exchange for a 9.99% equity stake — exiting a brutal three-way price war just two months before COVID-19 reshaped global dining.",
          citeIds: ["uber-zomato-2020"],
          kind: "disclosed",
        },
        {
          text: "In North America and Latin America, Uber doubled down through strategic M&A. On December 1, 2020, Uber completed its $2.65 billion all-stock acquisition of Postmates, boosting density across Los Angeles and the American Southwest. In 2021, Uber consolidated full ownership of grocery startup Cornershop and bought U.S. alcohol marketplace Drizly for $1.1 billion — then launched Uber One on November 17, 2021 to fuse rides and deliveries under one paid subscription.",
          citeIds: ["uber-postmates-2020", "uber-drizly-2021", "uber-one-2021"],
          kind: "disclosed",
        },
        {
          text: "Post-pandemic discipline paid off dramatically. Delivery swung from a $(348) million Adjusted EBITDA loss in FY21 to +$551 million in FY22, $1.51 billion in FY23, and $2.47 billion in FY24 — even as Uber pruned redundant apps by shutting down standalone Drizly in March 2024 to funnel alcohol buyers directly into Uber Eats.",
          citeIds: ["uber-drizly-shutdown", "uber-10k-2024", "uber-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "By full-year FY25, Uber Delivery recorded $90.86 billion in Gross Bookings, $17.25 billion in revenue (+25% YoY), and $3.57 billion in Adjusted EBITDA — with Q4 2025 alone delivering $25.43 billion in Gross Bookings (+26% YoY), surpassing a $100 billion annualized run-rate inside Uber Technologies, Inc.'s $193 billion consolidated platform.",
          citeIds: ["uber-10k-2025", "uber-q4-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Strategic contrast: Exit India, buy Postmates",
          body: "In one single year (2020), Uber simultaneously walked away from #3 status in India (taking 9.99% of Zomato) and spent $2.65B buying Postmates to fortify North America. Disciplined capital allocation beats chasing every map pin.",
          kind: "analysis",
          citeIds: ["uber-zomato-2020", "uber-postmates-2020"],
        },
        {
          title: "Why Uber shut down Drizly after spending $1.1B",
          body: "Closing Drizly in March 2024 acknowledged a hard platform truth: consumers prefer one unified app for beer, tacos, and toothpaste over juggling single-category apps. Folding alcohol selection inside Uber Eats cut duplicate engineering and marketing costs.",
          kind: "reporting",
          citeIds: ["uber-drizly-shutdown"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Shared global supply meets purpose-built commerce UX",
      lead: "Uber Eats struggled early when it behaved like a taxi app for burritos. It broke out when it married Uber's shared courier engine to rich food, grocery, and retail browsing.",
      paragraphs: [
        {
          text: "Moving a passenger and moving a hot pizza look identical on a map — pickup pin to drop-off pin — yet feel completely different to users. Riders open Uber knowing where they want to go; diners open Uber Eats hungry and indecisive. Rebuilding the home feed around appetizing dish photography, cuisine carousels, dietary filters, estimated prep times, and personalized reordering transformed browse-to-checkout conversion.",
          kind: "analysis",
        },
        {
          text: "Supply scale unlocked a second layer of product complexity. Crossing 1 million active merchants globally meant supporting street-food stalls in Tokyo, independent bistros in Paris, national fast-food chains in Texas, and sprawling supermarkets requiring aisle-level inventory, barcode scanning, and real-time replacement chats for out-of-stock produce.",
          citeIds: ["uber-1m-merchants", "uber-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Behind the consumer screen sits Uber's most underrated asset: a unified multi-modal dispatch graph. In cities where drivers handle both passengers and parcels, algorithms balance demand spikes across time of day and weather. Add Uber Direct — letting pharmacies, florists, and retail chains rent Uber couriers directly from their own checkout pages via API — and every merchant order deepens route density across the same courier pool.",
          citeIds: ["uber-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Finally, cross-promotion inside the flagship Uber app quietly feeds zero-cost demand into Uber Eats every day. A rider landing at Heathrow or waiting for a concert Uber sees dinner prompts and Uber One savings right beside their ride ETA — turning one mobile wallet into a complete urban logistics habit.",
          citeIds: ["uber-one-2021"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner PM concept: Cross-side utilization",
          body: "Ride-hailing peaks during rush hours and late-night weekends; food delivery surges at lunch and early dinner. Sharing flexible earners across both curves smooths driver hourly income while cutting platform idle time.",
          kind: "analysis",
        },
        {
          title: "Uber Direct vs. Marketplace",
          body: "When a diner searches Uber Eats, Uber owns customer discovery and charges a full marketplace fee. When a shopper orders straight from a retailer's website powered by Uber Direct, Uber acts solely as the invisible fulfillment engine.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & business model",
      title: "Why advertising and Uber One transformed Delivery margins",
      lead: "Pure point-to-point food transport barely breaks even. Adding cross-platform memberships and high-margin checkout advertising turned Delivery into a $3.57B Adjusted EBITDA engine.",
      paragraphs: [
        {
          text: "Uber's five-year Delivery financial curve from FY21 through FY25 captures one of the sharpest margin turnarounds in modern consumer tech. Annual Gross Bookings rose 76% from $51.65 billion (FY21) to $90.86 billion (FY25). Over that same stretch, Delivery revenue more than doubled from $8.36 billion to $17.25 billion — while segment Adjusted EBITDA swung by an extraordinary $3.92 billion, from a $(348) million loss to +$3.57 billion profit.",
          citeIds: ["uber-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Three levers powered that swing. First, pruning money-losing #3 markets stopped draining billions in unsustainable consumer subsidies. Second, Uber One lifted repeat order frequency and retention while trimming wasted paid-acquisition spend. Third, advertising scaled rapidly — restaurants and CPG brands happily pay for sponsored search slots right above the buy button, generating high-margin dollars with virtually zero extra delivery cost (for example, Delivery ads grew $461M YoY in FY24 alone).",
          citeIds: ["uber-10k-2024", "uber-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Watch out for an important accounting nuance when reading Uber's Delivery take rate (~19.0% in FY25 vs. DoorDash's ~13.4% implied Marketplace ratio). Differences in country contracts, merchant-direct business models, and whether specific consumer promotions are treated as 'contra-revenue' (reducing revenue directly) versus marketing expense shift headline ratios dramatically. In FY24, for example, Uber noted a $713M contra-revenue headwind affecting reported Delivery revenue growth.",
          citeIds: ["uber-10k-2024"],
          kind: "disclosed",
        },
        {
          text: "And always keep the segment boundary sharp: Delivery Adjusted EBITDA ($3.57B in FY25) excludes unallocated corporate R&D, legal, executive overhead, stock-based compensation, and income taxes — which sit inside Uber's consolidated P&L rather than inside Delivery alone.",
          citeIds: ["uber-10k-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Beginner finance tip: What is contra-revenue?",
          body: "Instead of recording a $5 coupon as a marketing expense, accounting rules sometimes require platforms to subtract that $5 directly from revenue. Reported revenue looks lower — even when real customer orders and cash margin improve.",
          kind: "analysis",
        },
        {
          title: "Run-rate warning (Q4 vs. full year)",
          body: "Q4 2025 Delivery Gross Bookings reached $25.43B — roughly $101.7B annualized. Always label run-rates clearly and never mix one holiday-heavy quarter directly into audited annual bar charts ($90.86B full-year FY25).",
          kind: "disclosed",
          citeIds: ["uber-10k-2025", "uber-q4-2025"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets",
      title: "Shared fleets, ruthless pruning, and multi-vertical lock-in",
      lead: "Uber Eats beat most local startups not by out-coding them on menu screens, but by wielding structural advantages only a global mobility platform possesses.",
      paragraphs: [
        {
          text: "Every major chapter of Uber Eats' strategy reflects leverage: leverage existing driver supply to skip the cold start; leverage existing rider trust to cross-sell meals through Uber One; and leverage global balance-sheet strength to acquire Postmates, Cornershop, and Drizly when organic entry moved too slowly.",
          citeIds: ["uber-postmates-2020", "uber-one-2021"],
          kind: "analysis",
        },
        {
          text: "Just as important was knowing what to stop doing. Leaving India in 2020 (retaining 9.99% of Zomato) and shutting down standalone Drizly in 2024 showed rare executive humility: refusing to defend sunk costs once market structure or consumer behavior pointed another way.",
          citeIds: ["uber-zomato-2020", "uber-drizly-shutdown"],
          kind: "disclosed",
        },
        {
          text: "Looking globally against a newly enlarged DoorDash (now owning both Wolt and Deliveroo as of October 2, 2025), Uber's primary trump card remains multi-product breadth: a single rider account moving effortlessly across London taxis, Tokyo lunches, and São Paulo grocery orders.",
          kind: "analysis",
        },
        {
          text: "Review the five core bets below to examine the rationale, observed outcomes, and persistent trade-offs behind Uber Eats' transformation into a $90B+ global pillar.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "The rarest moat in tech: Cross-vertical habit",
          body: "DoorDash owns local commerce deeply; Uber owns BOTH local movement and local commerce. Converting frequent commuters into weekly grocery shoppers lets Uber spread marketing costs across far more annual transactions per user.",
          kind: "analysis",
        },
        {
          title: "Geographic balance vs. #1 U.S. share",
          body: "DoorDash leads inside the United States, whereas Uber Eats enjoys broader organic global balance across Japan, Australia, Latin America, and key European markets — making their post-2025 rivalry truly worldwide.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Solving the cold-start problem by piggybacking on an existing habit",
      lead: "Orbitory analysis: what PMs can learn from launching a trillion-dollar-adjacent marketplace inside a sibling app.",
      paragraphs: [
        {
          text: "Most marketplaces spend five agonizing years solving the chicken-and-egg problem: diners leave because there are no drivers, and drivers leave because there are no diners. Uber Eats bypassed half of that battle on day one by borrowing Uber's active driver fleet and millions of saved credit cards — compressing cold-start timelines from years to months.",
          kind: "analysis",
        },
        {
          text: "Yet piggybacking brings a sneaky trap: 'inherited mental models.' Because Uber's earliest PMs and engineers thought in terms of passenger trips (get someone picked up as fast as possible), early Eats lacked browsing joy, dietary personalization, and merchant prep-time empathy. The moment Uber gave Eats a dedicated standalone app and merchant-facing tooling (Uber Eats Manager), growth exploded.",
          kind: "analysis",
        },
        {
          text: "Uber One illustrates the power of bundle architecture. Individually, ride discounts and $0 delivery fees attract price-sensitive switchers. Bundled together inside one monthly subscription, switching to a rival delivery app suddenly means giving up savings on next week's airport Uber too — raising psychological switching costs across both habits simultaneously.",
          kind: "analysis",
        },
        {
          text: "The sharpest ongoing product challenge is feed integrity. As sponsored restaurant ads become a massive profit engine, product teams must constantly guard organic ranking quality: pack too many ads at the top of search and tired diners abandon the app altogether, shrinking the very demand advertisers pay to reach.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner PM concept: Super-app vs. unbundled apps",
          body: "Notice Uber's clever hybrid strategy: keep Uber Eats as a rich standalone app for intentional meal browsing, while embedding a prominent Eats tab inside the main Uber ride app for spontaneous cross-selling. You get the focus of unbundling plus the reach of a super-app.",
          kind: "analysis",
        },
        {
          title: "Beware the 'ad-load cliff'",
          body: "Ads are high margin, which tempts marketplaces to stuff more sponsored slots into the first screen. Sustainable marketplace PMs cap ad load using long-term retention experiments, not just short-term quarterly ad revenue.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & challenges",
      title: "Global labor precedents, fee friction, and platform power",
      lead: "Operating both ride-hailing and food delivery across six continents makes Uber one of the most closely litigated companies in the modern gig economy.",
      paragraphs: [
        {
          text: "The defining legal milestone landed on February 19, 2021, when the UK Supreme Court unanimously ruled in *Uber BV v. Aslam* that Uber ride-hailing drivers qualified as 'workers' entitled to minimum wage, holiday pay, and rest protections — rather than pure independent contractors. Even though the ruling addressed ride-hailing rather than Deliveroo's distinct courier contracts, it sent shockwaves through labor law and ESG scrutiny worldwide.",
          citeIds: ["uksc-uber-aslam"],
          kind: "reporting",
        },
        {
          text: "Inside Delivery specifically, couriers frequently raise concerns about unpredictable base trip pay, fuel and vehicle wear, algorithmic transparency, and occasional 'tip-baiting' where customers edit tips downward after delivery. Across California (Prop 22), New York City, Seattle, and the European Union, regulators have pushed for minimum active-hour pay rules and clearer earnings disclosures.",
          citeIds: ["uber-10k-2025"],
          kind: "reporting",
        },
        {
          text: "Restaurants and diners voice parallel frustrations. Independent dining owners cite high commission tiers and rising sponsored-ad spending required just to remain visible in crowded search results, while consumers point to stacked service fees and higher delivery menu prices — prompting fee-cap debates and FTC attention to online pricing disclosures.",
          citeIds: ["ftc-delivery-fees", "uber-10k-2024"],
          kind: "reporting",
        },
        {
          text: "Finally, portfolio churn carries reputational friction. While exiting India (2020) and closing Drizly (2024) made strong financial sense for shareholders, abrupt consolidations leave local couriers, liquor retailers, and loyal niche shoppers adjusting to fewer independent competitors.",
          citeIds: ["uber-zomato-2020", "uber-drizly-shutdown"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Critical legal distinction: Uber vs. Deliveroo in the UK",
          body: "In February 2021 (*Uber BV v. Aslam*), the UK Supreme Court ruled Uber ride-hailing drivers were 'workers'. In November 2023 (*IWGB v. CAC / Deliveroo*), it ruled Deliveroo riders were NOT in an employment relationship for compulsory collective bargaining because of their unfettered right to appoint substitutes.",
          kind: "reporting",
          citeIds: ["uksc-uber-aslam"],
        },
        {
          title: "Transparency shapes brand trust",
          body: "Upfront trip previews for couriers and clear fee totals at checkout are no longer nice-to-have UX polish — they are core regulatory battlegrounds across the U.S., UK, and EU.",
          kind: "analysis",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "What happened next",
      title: "A $90B+ global pillar facing a newly enlarged DoorDash",
      lead: "Entering 2026, Uber Eats stands alongside Mobility as a co-equal profit engine inside Uber Technologies, Inc. — locked in an epic worldwide race against DoorDash + Wolt + Deliveroo.",
      paragraphs: [
        {
          text: "Uber Technologies, Inc. closed FY25 reporting roughly $193 billion in consolidated Gross Bookings, $52 billion in total revenue, and $8.7 billion in consolidated Adjusted EBITDA. Within that empire, Delivery alone contributed $90.86 billion in Gross Bookings, $17.25 billion in revenue, and $3.57 billion in segment Adjusted EBITDA — crossing a $100B+ annualized Delivery Gross Bookings run-rate during Q4 2025 ($25.43B).",
          citeIds: ["uber-10k-2025", "uber-q4-2025"],
          kind: "disclosed",
        },
        {
          text: "DoorDash's October 2, 2025 acquisition of Deliveroo sharpened the global battlefield overnight. Where Uber Eats once competed against fragmented European locals, it now faces a single well-capitalized global rival pairing North American dominance (DoorDash) with Northern/Central European strength (Wolt) and UK/EMEA loyalty (Deliveroo). Expect fierce competition over grocery assortment, membership bundles, merchant exclusivity, and autonomous sidewalk/drone delivery pilots.",
          citeIds: ["uber-q4-2025"],
          kind: "analysis",
        },
        {
          text: "Uber's biggest advantage remains optionality: as autonomous vehicle fleets gradually roll into Mobility, Uber's unified network can experiment with autonomous delivery pods, bike couriers, and traditional cars inside the exact same demand-and-routing layer.",
          kind: "analysis",
        },
        {
          text: "What remains unknown publicly: standalone Delivery-only GAAP net income (after unallocated corporate overhead and SBC), exact Uber One churn by market, Eats-only customer acquisition cost, and the precise split between prepared food versus grocery/retail Gross Bookings.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Snapshot entering 2026 (Delivery segment)",
          body: "Parent: Uber Technologies, Inc. (NYSE: UBER) · FY25 Delivery Gross Bookings: $90.86B (Q4 run-rate >$100B) · Delivery Revenue: $17.25B · Delivery Adj. EBITDA: $3.57B · Active merchants: 1M+.",
          kind: "disclosed",
          citeIds: ["uber-10k-2025", "uber-q4-2025"],
        },
        {
          title: "Continue exploring the Uber ecosystem",
          body: "For the origin story of UberCab, global regulatory battles, surge pricing, and Mobility economics, read Uber's companion dossier in Ride-Hailing & Urban Mobility.",
          kind: "analysis",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Community, worker, merchant & investor perspectives",
    note: "Compiled from public legal cases, earnings commentary, and policy debates — qualitative themes are not statistical averages.",
    items: [
      {
        role: "Courier / Rider",
        dateContext: "2021–2025 labor & app debates",
        summary:
          "Multi-modal earners value the ability to toggle seamlessly between passenger rides and meal drop-offs during off-peak hours, while criticizing low base delivery fares, tip-baiting risk, and algorithm opacity.",
        citeIds: ["uksc-uber-aslam", "uber-10k-2025"],
      },
      {
        role: "Merchant / Restaurant",
        dateContext: "Ongoing fee & visibility debates",
        summary:
          "Restaurants praise Uber Eats' tourist discovery across global cities and Uber Direct's white-label API, yet raise persistent concerns about commission pressure and rising sponsored-ad costs needed to hold top search positions.",
        citeIds: ["uber-10k-2024", "ftc-delivery-fees"],
      },
      {
        role: "Customer",
        dateContext: "Ongoing Uber One & checkout feedback",
        summary:
          "Uber One members highlight savings across both airport rides and weekly takeout, while occasional non-subscribers cite stacked service fees, menu markups, and frustration over niche standalone apps like Drizly being folded away.",
        citeIds: ["uber-one-2021", "uber-drizly-shutdown", "ftc-delivery-fees"],
      },
      {
        role: "Investor / Analyst",
        dateContext: "FY24–FY25 earnings & competition",
        summary:
          "Wall Street applauds Delivery's remarkable turnaround to $3.57B Adjusted EBITDA and surging ad revenue, while closely tracking how Uber Eats defends share against the newly combined DoorDash + Wolt + Deliveroo group.",
        citeIds: ["uber-10k-2025", "uber-q4-2025"],
      },
    ],
  },
  sources: [
    {
      id: "uber-fresh-blog",
      title: "UberFRESH is now UberEATS",
      publisher: "Uber Newsroom",
      url: "https://www.uber.com/us/en/newsroom/uberfresh-is-now-ubereats/",
      publishedDate: "2015",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "uber-1m-merchants",
      title: "Celebrating 1 Million Merchants on Uber Eats",
      publisher: "Uber Newsroom",
      url: "https://www.uber.com/us/en/newsroom/1-million-merchants/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "uber-postmates-2020",
      title: "Uber Completes Acquisition of Postmates",
      publisher: "Uber Newsroom",
      url: "https://www.uber.com/newsroom/",
      publishedDate: "2020-12-01",
      accessedDate: "2026-12-25",
      type: "Official company release",
      note: "$2.65B all-stock transaction announced July 2020, closed December 1, 2020.",
    },
    {
      id: "uber-zomato-2020",
      title: "Uber sells Indian food delivery business to Zomato",
      publisher: "Uber Newsroom",
      url: "https://www.uber.com/en-IN/newsroom/",
      publishedDate: "2020-01-21",
      accessedDate: "2026-12-25",
      type: "Official company release",
      note: "All-stock deal giving Uber a 9.99% equity stake in Zomato.",
    },
    {
      id: "uber-drizly-2021",
      title: "Uber Completes Acquisition of Drizly (~$1.1B)",
      publisher: "Uber Newsroom",
      url: "https://www.uber.com/newsroom/",
      publishedDate: "2021-10-13",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "uber-drizly-shutdown",
      title: "Uber shutters standalone Drizly app, folding alcohol delivery into Uber Eats",
      publisher: "Fortune / Tech reporting",
      url: "https://fortune.com/",
      publishedDate: "2024-03",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
      note: "Announced January 2024; standalone Drizly app shut down March 2024.",
    },
    {
      id: "uber-one-2021",
      title: "Introducing Uber One: Cross-platform membership across rides and delivery",
      publisher: "Uber Newsroom",
      url: "https://www.uber.com/newsroom/",
      publishedDate: "2021-11-17",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "uber-10k-2024",
      title: "Uber Technologies, Inc. Annual Report (Form 10-K) FY 2024",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/",
      publishedDate: "2025-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "FY24 Delivery Revenue ($13,750M), FY23 ($12,204M), advertising YoY jump (+$461M), contra-revenue disclosures.",
    },
    {
      id: "uber-10k-2025",
      title: "Uber Technologies, Inc. Annual Report (Form 10-K) FY 2025",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Five-year Delivery segment series (FY21–FY25): Gross Bookings ($51.65B→$90.86B), Revenue ($8,362M→$17,248M), Adj. EBITDA ($(348)M→$3,572M).",
    },
    {
      id: "uber-q4-2025",
      title: "Uber Announces Results for Fourth Quarter and Full Year 2025",
      publisher: "Uber Investor Relations",
      url: "https://investor.uber.com/",
      publishedDate: "2026-02-04",
      accessedDate: "2026-12-25",
      type: "Official company release",
      note: "Q4 2025 Delivery Gross Bookings ($25.43B, +26% YoY), Delivery Revenue ($4.89B), FY25 total Uber Gross Bookings ($193B), revenue ($52B), Adj. EBITDA ($8.7B).",
    },
    {
      id: "uksc-uber-aslam",
      title: "Uber BV and others v Aslam and others [2021] UKSC 5",
      publisher: "Supreme Court of the United Kingdom",
      url: "https://www.supremecourt.uk/",
      publishedDate: "2021-02-19",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
      note: "Landmark UK ruling classifying Uber ride-hailing drivers as 'workers' (distinct from Deliveroo's Nov 2023 IWGB ruling).",
    },
    {
      id: "techcrunch-uberfresh",
      title: "Uber's lunch delivery pilot UberFRESH coverage",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/",
      publishedDate: "2014-08",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "ftc-delivery-fees",
      title: "Federal Trade Commission scrutiny of online fees & gig earnings disclosures",
      publisher: "Federal Trade Commission (FTC)",
      url: "https://www.ftc.gov/",
      publishedDate: "2024–2025",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
    },
    {
      id: "wiki-ubereats",
      title: "Uber Eats (orientation reference only)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Uber_Eats",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Encyclopedia overview",
    },
  ],
  imageCredits: [
    {
      asset: "3D planetary sphere, atmosphere shader, and orbital path",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Procedural Three.js canvas geometry — no external hotlinked imagery.",
    },
    {
      asset: "Shared-supply flow, money flow, and FY21–FY25 Delivery segment chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams rendered from SEC Form 10-K disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
