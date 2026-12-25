import type { CompanyBook } from "../types";

export const doordashBook: CompanyBook = {
  slug: "doordash",
  name: "DoorDash",
  editionNumber: "Story 03",
  subtitle: "From a Stanford class project in Palo Alto to the world's largest local-commerce marketplace group",
  parentRelationship:
    "Independent publicly listed parent company: DoorDash, Inc. (NASDAQ: DASH; listed on NYSE December 9, 2020, transferred to Nasdaq September 27, 2023). Parent of Wolt (acquired May 2022) and Deliveroo (acquisition completed October 2, 2025).",
  currentStatus: "Publicly listed (NASDAQ: DASH) · GAAP profitable in FY24 ($123M) and FY25 ($935M)",
  founded: "January 2013 (as Palo Alto Delivery; renamed DoorDash in June 2013)",
  founders: ["Tony Xu", "Stanley Tang", "Andy Fang", "Evan Moore"],
  headquarters: "San Francisco, California, United States",
  geographies:
    "United States, Canada, Australia, New Zealand, plus Europe, Middle East, and Asia-Pacific markets through Wolt (acquired May 2022) and Deliveroo (closed October 2, 2025) — roughly 40 countries combined post-2025.",
  primaryOffering:
    "Local commerce marketplace connecting consumers, restaurants, grocers, and retailers with independent 'Dashers', plus DoorDash Drive (white-label delivery API), Storefront (direct merchant ordering), and DashPass / Wolt+ / Deliveroo Plus memberships.",
  oneMinuteSummary:
    "DoorDash started in early 2013 when four Stanford students interviewed Palo Alto small-business owners, put PDF menus onto a static webpage in a single afternoon, and personally delivered macaroons and Thai food after class. By conquering neglected suburban North American markets first, building merchant logistics software (Drive & Storefront), launching DashPass in 2018, acquiring Caviar (2019), listing in December 2020, and acquiring Wolt (2022) and Deliveroo (completed October 2, 2025), DoorDash crossed $102 billion in Marketplace GOV and $935 million in GAAP net income in FY25.",
  readingTimeMinutes: 27,
  visual: {
    orbitIndex: 3,
    orbitRadius: 19.0,
    planetSize: 1.56,
    orbitSpeed: 0.028,
    startAngle: 2.95,
    color: "#ff3008",
    secondaryColor: "#7a1604",
    ring: true,
    ringColor: "#ff9b85",
    tagline: "Suburban logistics mastery that scaled into Wolt, Deliveroo, and $102B GOV.",
    regionLabel: "Global (~40 countries)",
    foundingYear: 2013,
    parentNote: "Owns Wolt & Deliveroo (Oct 2025)",
  },
  flowDiagram: {
    title: "How DoorDash connects Marketplace orders and white-label Drive deliveries",
    caption:
      "Orbitory-created original diagram summarizing DoorDash's three-sided marketplace workflow plus merchant-direct logistics.",
    nodes: [
      {
        role: "Customer",
        summary: "Orders meals, groceries, convenience goods, pharmacy items, and local retail via app or web.",
        steps: [
          "Browses personalized feed or uses DashPass for $0 delivery fees on eligible orders",
          "Pays item subtotal + service/delivery fees + taxes + optional Dasher tip",
          "Tracks live courier route, approves grocery substitutions, and gets photo drop-off proof",
        ],
      },
      {
        role: "Platform",
        summary: "Coordinates dispatch algorithms, fraud detection, merchant software, subscriptions, and ads.",
        steps: [
          "Matches orders to optimal Dashers using prep-time prediction and route batching",
          "Powers direct merchant ordering (Storefront) and third-party dispatch (Drive API)",
          "Runs sponsored listings and promotions marketplace for restaurants and CPG brands",
        ],
      },
      {
        role: "Merchant",
        summary: "Independent restaurants, national chains, grocers, convenience stores, and local retailers.",
        steps: [
          "Receives ticket via tablet or POS integration (or injects direct orders via Drive API)",
          "Prepares and seals bags; updates out-of-stock grocery replacements in real time",
          "Selects tiered Marketplace commission plans or direct commission-free Storefront",
        ],
      },
      {
        role: "Courier",
        summary: "Independent 'Dashers' using cars, e-bikes, or scooters for flexible on-demand fulfillment.",
        steps: [
          "Reviews upfront offer, estimated mileage, and drop-off zone before accepting",
          "Picks up sealed order (or shops store aisles during Shop & Deliver grocery trips)",
          "Completes handover with photo confirmation and receives base pay + promos + 100% of tips",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside a DoorDash order",
    caption:
      "Orbitory-created original conceptual diagram. Exact commissions vary by merchant tier, contract size, and local fee-cap regulations.",
    steps: [
      {
        actor: "Customer",
        action: "Pays checkout total",
        detail:
          "Menu or grocery subtotal + service fee + delivery fee (often waived via DashPass) + taxes + optional Dasher tip.",
      },
      {
        actor: "DoorDash (Platform)",
        action: "Recognizes net revenue",
        detail:
          "Merchant commission or Drive fulfillment fee + consumer fees + DashPass subscription revenue + advertising/promotions revenue (net of certain consumer discounts).",
      },
      {
        actor: "Merchant",
        action: "Receives net payout",
        detail:
          "Item subtotal minus contracted commission tier, merchant-funded promotions, and optional sponsored ad spend.",
      },
      {
        actor: "Dasher (Courier)",
        action: "Receives fulfillment pay",
        detail:
          "Base pay + peak-pay promotions + 100% of customer tips (subject to statutory minimum earnings floors in California Prop 22, NYC, and Seattle).",
      },
    ],
    definitionsNote:
      "Note: DoorDash's Marketplace GOV ($102.0B in FY25) measures the total dollar value of orders completed on its marketplaces — including food/goods, taxes, Dasher tips, and fees. Reported Revenue ($13.7B in FY25) is net of payouts to merchants and Dashers (agent accounting), though it also includes Drive white-label fees and advertising.",
  },
  timeline: [
    {
      date: "2013-01",
      title: "Palo Alto Delivery MVP launches",
      summary:
        "Stanford students Tony Xu, Stanley Tang, Andy Fang, and Evan Moore interviewed local small-business owners, heard a bakery owner's frustration over turned-down catering orders, launched paloaltodelivery.com with PDF menus and a Google Voice number, and delivered orders themselves.",
      category: "Origin",
      citeIds: ["dash-sec-edgar", "wiki-doordash"],
    },
    {
      date: "2013-06",
      title: "Incorporated, renamed DoorDash, entered Y Combinator",
      summary:
        "Accepted into Y Combinator's Summer 2013 batch, the founders formally rebranded Palo Alto Delivery as DoorDash as suburban Bay Area orders grew rapidly.",
      category: "Origin",
      citeIds: ["wiki-doordash"],
    },
    {
      date: "2014-05",
      title: "Series A backed by Sequoia Capital",
      summary:
        "Sequoia Capital led DoorDash's early institutional financing, backing its bet on building courier logistics for suburban markets ignored by urban incumbents like Seamless and Grubhub.",
      category: "Funding & Listing",
      citeIds: ["wiki-doordash", "dash-sec-edgar"],
    },
    {
      date: "2016",
      title: "DoorDash Drive launches white-label logistics",
      summary:
        "Expanded beyond the consumer app by letting restaurants and retailers rent DoorDash's courier fleet via API for orders placed on their own websites and apps.",
      category: "Product",
      citeIds: ["dash-sec-edgar"],
    },
    {
      date: "2018-08",
      title: "DashPass subscription introduced",
      summary:
        "Launched its monthly membership offering $0 delivery fees and reduced service fees on eligible orders, turning occasional weekend takeout into a habitual weekly purchase.",
      category: "Product",
      citeIds: ["dash-sec-edgar"],
    },
    {
      date: "2019-07",
      title: "Tipping-model overhaul after backlash",
      summary:
        "Following intense worker and press criticism over its 2017–2019 'guaranteed pay' formula (where customer tips offset base pay), DoorDash committed to changing the model so tips sit strictly on top of base pay.",
      category: "Regulation & Labor",
      citeIds: ["dash-ny-ag-2025", "dash-dc-ag-2020"],
    },
    {
      date: "2019-10",
      title: "Completed $410M Caviar acquisition",
      summary:
        "Acquired upscale urban delivery marketplace Caviar from Square, Inc. (now Block) for $410 million in cash and stock, bolstering DoorDash's presence in dense metropolitan neighborhoods and premium restaurants.",
      category: "Acquisition",
      citeIds: ["square-caviar-2019", "dash-sec-edgar"],
    },
    {
      date: "2020-11",
      title: "California Prop 22 & D.C. AG settlement",
      summary:
        "California voters passed Proposition 22 (effective December 2020), preserving independent-contractor status with active-time pay floors and stipends. The same month, DoorDash settled with the Washington, D.C. Attorney General for $2.5 million over historical tip disclosures.",
      category: "Regulation & Labor",
      citeIds: ["dash-dc-ag-2020", "dash-prop22"],
    },
    {
      date: "2020-12-09",
      title: "NYSE IPO priced at $102 per share",
      summary:
        "Went public on the New York Stock Exchange (ticker: DASH) at $102 per share amid pandemic-accelerated demand for local delivery, later transferring its listing to Nasdaq on September 27, 2023.",
      category: "Funding & Listing",
      citeIds: ["dash-ipo-2020", "dash-sec-edgar"],
    },
    {
      date: "2022-05-31",
      title: "Completed Wolt acquisition",
      summary:
        "Closed its all-stock acquisition of Finnish delivery operator Wolt (originally announced at roughly €7 billion), establishing immediate operations across more than 20 European and Asian countries.",
      category: "Acquisition",
      citeIds: ["dash-wolt-2022", "dash-sec-edgar"],
    },
    {
      date: "2023-12-04",
      title: "New York City minimum pay rule takes effect",
      summary:
        "NYC implemented a landmark active-time minimum pay standard for app-based food delivery workers, reshaping checkout fees, scheduling, and tipping UX across the largest U.S. metro.",
      category: "Regulation & Labor",
      citeIds: ["dash-nyc-pay"],
    },
    {
      date: "2024",
      title: "First full-year GAAP net profit ($123M)",
      summary:
        "Delivered roughly 2.6 billion total orders, $80.2 billion Marketplace GOV, $10.72 billion revenue, $1.9 billion Adjusted EBITDA, and its first full year of positive GAAP net income ($123 million).",
      category: "Funding & Listing",
      citeIds: ["dash-10k-2024"],
    },
    {
      date: "2025-02",
      title: "$16.75M New York Attorney General tip settlement",
      summary:
        "Agreed to pay $16.75 million to resolve an NY AG investigation into the historical 2017–2019 guaranteed-pay tipping model, funding restitution for more than 60,000 New York delivery workers.",
      category: "Regulation & Labor",
      citeIds: ["dash-ny-ag-2025"],
    },
    {
      date: "2025-05-06",
      title: "Agreed to acquire Deliveroo (~£2.9B equity value)",
      summary:
        "Announced a recommended all-cash offer of 180 pence per share to buy UK-based Deliveroo via a court-sanctioned UK scheme of arrangement.",
      category: "Acquisition",
      citeIds: ["dash-deliveroo-announce"],
    },
    {
      date: "2025-10-02",
      title: "Completed Deliveroo acquisition & hit $102B FY25 GOV",
      summary:
        "Formally closed Deliveroo on October 2, 2025 (reported on SEC Form 8-K), ending Deliveroo's LSE listing. DoorDash closed FY25 at 3.2 billion orders, $102.0B GOV, $13.7B revenue, $2.8B Adj. EBITDA, $935M GAAP net income, and 35M+ global members.",
      category: "Acquisition",
      citeIds: ["dash-8k-2025", "dash-deliveroo-close", "dash-10k-2025"],
    },
  ],
  growthSeries: {
    title: "DoorDash Marketplace GOV & revenue (FY21–FY25)",
    subtitle: "Calendar fiscal years ending December 31 · All figures in USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote:
      "FY21 through FY25 (includes Wolt from May 31, 2022 onward and Deliveroo following its October 2, 2025 close).",
    sourceNote: "DoorDash, Inc. Form 10-K filings (FY22, FY23, FY24, FY25) filed with the U.S. SEC.",
    citeIds: ["dash-10k-2023", "dash-10k-2024", "dash-10k-2025"],
    primaryLabel: "Marketplace GOV ($B)",
    primaryPoints: [
      { period: "2021", value: 41.9 },
      { period: "2022", value: 53.4 },
      { period: "2023", value: 66.8 },
      { period: "2024", value: 80.2 },
      { period: "2025", value: 102.0 },
    ],
    secondaryLabel: "Revenue ($B)",
    secondaryPoints: [
      { period: "2021", value: 4.89 },
      { period: "2022", value: 6.58 },
      { period: "2023", value: 8.64 },
      { period: "2024", value: 10.72 },
      { period: "2025", value: 13.7 },
    ],
    caveat:
      "Important comparability note: FY22 consolidates Wolt after May 31, 2022, and FY25 consolidates Deliveroo after October 2, 2025. Total Orders climbed from ~1.39B (2021) → ~1.74B (2022) → ~2.16B (2023) → ~2.6B (2024) → 3.2B (2025), while GAAP net income swung to +$123M (2024) and +$935M (2025). FY24 comparative GOV is cited as $80.2B in DoorDash's FY24 10-K (rounded to $80.4B in some post-reclassification summaries).",
  },
  strategicBets: [
    {
      title: "Win suburban America before fighting over Manhattan",
      when: "2013–2019",
      bet: "Ignore crowded, fiercely contested downtown cores first and build reliable car-based delivery liquidity across lower-density suburbs.",
      whyItMadeSense:
        "Incumbents like Seamless and Grubhub clustered around dense apartment towers where diners walked or biked; suburban families ordered larger group meals, drove home tired from work, had easy restaurant parking, and had almost no third-party delivery options.",
      outcome:
        "Built a deep national footprint quietly before rivals reacted, transforming DoorDash from an underdog into the clear #1 U.S. food-delivery marketplace ahead of Uber Eats and Grubhub.",
      tradeoff:
        "Longer driving distances per drop lowered courier drops per hour unless dispatch routing, batching, and prep-time prediction software were exceptionally sharp.",
      analysisLabel: "Observed outcome",
      citeIds: ["dash-sec-edgar", "wiki-doordash"],
    },
    {
      title: "Become merchant logistics infrastructure (Drive & Storefront)",
      when: "2016 onward",
      bet: "Allow restaurants and retailers to keep customer relationships on their own branded websites and apps while renting DoorDash's Dasher fleet through API.",
      whyItMadeSense:
        "National fast-casual chains feared surrendering repeat-customer data and paying full marketplace discovery commissions to third-party apps. Offering white-label fulfillment kept those high-volume orders inside DoorDash's dispatch pool anyway.",
      outcome:
        "Increased courier utilization during off-peak hours, deepened enterprise contracts, and positioned DoorDash as an operating system for local commerce rather than just a consumer directory.",
      tradeoff:
        "Drive fulfillment earns a substantially lower fee per order than Marketplace orders where DoorDash drives consumer discovery, and shifts brand visibility back to the merchant.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["dash-sec-edgar"],
    },
    {
      title: "Turn frequency into habit with DashPass",
      when: "August 2018 onward",
      bet: "Trade per-order delivery-fee revenue for a predictable monthly subscription ($0 delivery fees and lower service fees on eligible baskets).",
      whyItMadeSense:
        "Acquisition marketing in local delivery is brutally expensive; recurring subscribers stop price-comparing across rival apps every Friday night and naturally test grocery and convenience categories.",
      outcome:
        "Combined memberships across DashPass, Wolt+, and Deliveroo Plus crossed 35 million paying subscribers by year-end FY25, anchoring DoorDash's retention and high-margin advertising business.",
      tradeoff:
        "Heavy users who order dozens of times monthly compress per-order delivery-fee margin unless basket sizes, merchant ads, and route batching offset the waiver.",
      analysisLabel: "Observed outcome",
      citeIds: ["dash-sec-edgar", "dash-10k-2025"],
    },
    {
      title: "Expand beyond restaurant dinner into grocery, retail, and convenience",
      when: "2020 onward",
      bet: "Reinvest cash generated by restaurant delivery into Shop & Deliver grocery fulfillment, convenience stores, pharmacies, pet supplies, and general retail.",
      whyItMadeSense:
        "If DoorDash owns the household's Tuesday-night grocery top-up and Sunday pharmacy run alongside Friday takeout, customer lifetime value rises while courier idle time between lunch and dinner drops.",
      outcome:
        "Broadened DoorDash's addressable market far beyond prepared meals and helped push FY25 Marketplace GOV past $102 billion without relying solely on U.S. restaurant growth.",
      tradeoff:
        "In-store aisle picking is far slower and more error-prone than handing over a sealed restaurant bag; out-of-stock substitutions, chilled-item handling, and heavy baskets squeeze fulfillment margins.",
      analysisLabel: "Mixed outcome",
      citeIds: ["dash-10k-2024", "dash-10k-2025"],
    },
    {
      title: "Buy best-in-class regional champions (Caviar, Wolt & Deliveroo)",
      when: "2019, 2022 & 2025",
      bet: "Rather than burning billions building greenfield brands across Europe and urban centers, acquire trusted operators — Caviar ($410M, 2019), Wolt (~€7B announced, 2022), and Deliveroo (~£2.9B cash, closed October 2, 2025).",
      whyItMadeSense:
        "Food delivery is hyper-local: consumer trust, merchant contracts, and labor compliance take years to build in Helsinki, London, or Paris. Buying #1 or strong #2 brands compresses a decade of cold-start risk.",
      outcome:
        "Forged a transcontinental commerce group spanning roughly 40 countries and 3.2 billion annual orders by end of FY25, giving DoorDash genuine global parity against Uber Eats.",
      tradeoff:
        "Heavy capital outlay, multi-brand tech integration complexity, and exposure to diverse European regulatory frameworks — with Deliveroo's post-close standalone margins still unproven publicly.",
      analysisLabel: "Mixed outcome",
      citeIds: ["square-caviar-2019", "dash-wolt-2022", "dash-8k-2025", "dash-10k-2025"],
    },
  ],
  criticisms: [
    {
      theme: "Tip-subsidy pay model & regulatory settlements",
      period: "Historic",
      summary:
        "Between 2017 and September 2019, DoorDash used a 'guaranteed pay' formula in which customer tips reduced the amount DoorDash itself had to pay toward a Dasher's promised minimum payout. After intense public and courier backlash in 2019, DoorDash overhauled the model — yet state enforcers continued pursuing historical claims, culminating in a $2.5 million D.C. Attorney General settlement (November 2020) and a $16.75 million New York Attorney General settlement (February 2025) returning unpaid tips to more than 60,000 New York workers.",
      companyResponse:
        "DoorDash eliminated the old tip-subsidy formula in 2019 so 100% of customer tips are added on top of base pay, and publishes updated upfront earnings disclosures before Dashers accept offers.",
      citeIds: ["dash-dc-ag-2020", "dash-ny-ag-2025"],
    },
    {
      theme: "Gig-worker classification & minimum-pay mandates",
      period: "Ongoing",
      summary:
        "Labor advocates, city councils, and state legislatures have repeatedly argued that independent-contractor status denies full-time couriers stable wages, paid sick leave, and traditional worker protections. Battles culminated in California's Proposition 22 (2020) and New York City's landmark active-time minimum pay rule (effective December 2023), forcing platforms to rework tip prompts, Dasher scheduling windows, and consumer regulatory fees.",
      companyResponse:
        "DoorDash maintains that the vast majority of Dashers dash part-time alongside other jobs or school and value choosing when and where to log in — supporting portable benefits models like Prop 22 over rigid shift employment.",
      citeIds: ["dash-prop22", "dash-nyc-pay", "dash-sec-edgar"],
    },
    {
      theme: "Restaurant commission caps & margin compression",
      period: "Both",
      summary:
        "Independent restaurants argue that high marketplace commissions (historically up to 30% for top marketing tiers) erode already razor-thin dining margins, while also raising frustration over limited access to end-customer contact data. Several U.S. cities enacted temporary pandemic caps — and some made caps permanent — pushing platforms into legal challenges and tiered pricing structures.",
      companyResponse:
        "DoorDash introduced tiered Marketplace plans (Basic, Plus, Premier) plus lower-cost Storefront direct ordering so merchants can trade lower visibility for lower fees, arguing delivery drives incremental demand rather than pure cannibalization.",
      citeIds: ["dash-sec-edgar"],
    },
    {
      theme: "Stacked checkout fees, menu markups & FTC scrutiny",
      period: "Ongoing",
      summary:
        "Consumers without DashPass regularly complain about the gap between advertised menu prices and final checkout totals once delivery fees, service fees, regulatory response fees, taxes, and tips stack up — a broader online-commerce issue highlighted by Federal Trade Commission scrutiny of fee transparency and gig-worker earnings claims.",
      companyResponse:
        "DoorDash displays itemized fee breakdowns before checkout, labels menu prices set by merchants, and promotes DashPass as a predictable way to waive eligible delivery fees.",
      citeIds: ["ftc-delivery-fees", "dash-sec-edgar"],
    },
    {
      theme: "Order defects, restaurant onboarding & customer-support friction",
      period: "Historic",
      summary:
        "During its rapid land-grab years, DoorDash was criticized for listing certain restaurants without formal partnerships ('non-partnered menus') to expand selection quickly — sometimes leading to outdated prices or frustrated kitchens. Later scaling pains surfaced around automated refund limits, account deactivations, and courier support response times.",
      companyResponse:
        "DoorDash shifted heavily toward direct POS-integrated partnerships, added photo-proof drop-off confirmation, and invested in automated dispute resolution and Dasher appeals workflows.",
      citeIds: ["dash-sec-edgar", "wiki-doordash"],
    },
  ],
  metricsChapter: [
    {
      term: "Marketplace GOV (Gross Order Value)",
      shortLabel: "GOV",
      plainDefinition:
        "Total dollar value of all completed orders placed on DoorDash, Wolt, and (post-October 2, 2025) Deliveroo marketplaces — including item prices, taxes, Dasher tips, and consumer fees.",
      formula: "Sum of completed marketplace checkout totals across the reporting period",
      workedExample:
        "Illustrative: 100 completed orders with an average total checkout of $32 equals $3,200 in Marketplace GOV.",
      decisionUse:
        "Primary top-line barometer of consumer demand across geographies, restaurant tiers, and new grocery/retail verticals.",
      caveat:
        "GOV includes taxes and Dasher tips that pass straight through to governments and couriers — never confuse GOV with DoorDash's own revenue.",
      companyObservedValue: "$102.0B (FY24: $80.2B; FY23: $66.8B; FY22: $53.4B; FY21: $41.9B)",
      companyObservedPeriod: "FY21–FY25",
      valueStatus: "Disclosed",
      citeIds: ["dash-10k-2023", "dash-10k-2024", "dash-10k-2025"],
    },
    {
      term: "Total Orders",
      shortLabel: "Orders",
      plainDefinition:
        "Count of all completed consumer deliveries and pickups fulfilled across DoorDash's marketplaces during the fiscal year.",
      formula: "Sum of completed order transactions in period",
      workedExample:
        "Illustrative: $102.0B GOV ÷ 3.2B orders ≈ $31.88 implied average order value (rounded approximation).",
      decisionUse:
        "Separates genuine habit and volume growth from menu-price inflation or larger grocery baskets.",
      caveat:
        "Blends a $14 weekday lunch salad with a $95 family grocery haul, and jumps inorganically when Wolt (2022) and Deliveroo (2025) consolidate.",
      companyObservedValue: "3.2B orders (FY24: ~2.6B; FY23: ~2.16B; FY22: ~1.74B; FY21: ~1.39B)",
      companyObservedPeriod: "FY21–FY25",
      valueStatus: "Disclosed",
      citeIds: ["dash-10k-2023", "dash-10k-2024", "dash-10k-2025"],
    },
    {
      term: "Revenue",
      shortLabel: "Revenue",
      plainDefinition:
        "DoorDash's recognized net top line after paying merchants and Dashers — capturing commissions, consumer fees, DashPass subscriptions, Drive white-label fees, and advertising.",
      formula: "Reported GAAP revenue net of certain consumer promo contra-revenue",
      workedExample:
        "Illustrative: On a $32 order, if DoorDash earns $4.30 across merchant commission, consumer fees, and ad attribution, revenue is $4.30 — not $32.",
      decisionUse:
        "Measures true economic monetization before operating overhead, R&D, and stock-based compensation.",
      caveat:
        "Includes non-marketplace Drive and ad dollars, so dividing revenue by Marketplace GOV gives an approximate blended ratio — not a pure restaurant commission rate.",
      companyObservedValue: "$13.7B (FY24: $10.72B; FY23: $8.64B; FY22: $6.58B; FY21: $4.89B)",
      companyObservedPeriod: "FY21–FY25",
      valueStatus: "Disclosed",
      citeIds: ["dash-10k-2023", "dash-10k-2024", "dash-10k-2025"],
    },
    {
      term: "Net Revenue Margin (Implied Take Rate)",
      shortLabel: "Take rate",
      plainDefinition:
        "Total GAAP revenue expressed as a percentage of Marketplace GOV, showing roughly how many cents DoorDash retains per dollar flowing through the marketplace.",
      formula: "(Revenue ÷ Marketplace GOV) × 100",
      workedExample:
        "Illustrative: $13.7B ÷ $102.0B × 100 ≈ 13.4% implied net revenue margin (rounded).",
      decisionUse:
        "Tracks pricing power, advertising expansion, and promotional efficiency over time.",
      caveat:
        "Because Revenue includes Drive white-label orders (excluded from Marketplace GOV), this calculated ratio slightly overstates the pure marketplace take rate.",
      companyObservedValue: "~13.4% in FY25 (~13.4% in FY24; ~12.9% in FY23; ~11.7% in FY21)",
      companyObservedPeriod: "FY21–FY25",
      valueStatus: "Calculated",
      citeIds: ["dash-10k-2023", "dash-10k-2024", "dash-10k-2025"],
    },
    {
      term: "Adjusted EBITDA",
      shortLabel: "Adj. EBITDA",
      plainDefinition:
        "Management's non-GAAP proxy for core operating cash generation before taxes, interest, depreciation, amortization, and stock-based compensation (SBC).",
      formula: "GAAP operating income + D&A + SBC + acquisition/restructuring adjustments",
      workedExample:
        "Illustrative: $2.8B Adjusted EBITDA on $102.0B GOV ≈ 2.7% margin on total order volume.",
      decisionUse:
        "Shows operating leverage across routing efficiency, ad growth, and fixed engineering overhead.",
      caveat:
        "Excludes stock-based compensation, which dilutes existing shareholders — always read alongside GAAP net income.",
      companyObservedValue: "$2.8B (~2.7% of GOV; FY24: $1.9B)",
      companyObservedPeriod: "FY24–FY25",
      valueStatus: "Disclosed",
      citeIds: ["dash-10k-2024", "dash-10k-2025"],
    },
    {
      term: "GAAP Net Income",
      shortLabel: "Net income",
      plainDefinition:
        "Bottom-line statutory profit attributable to common stockholders after every expense — including real stock-based compensation, taxes, and amortization.",
      formula: "Revenue − all cost of revenue, ops, marketing, R&D, G&A, SBC, and taxes",
      workedExample:
        "Illustrative: Moving from $123M (FY24) to $935M (FY25) represents a $812M annual earnings surge on $2.98B of incremental revenue.",
      decisionUse:
        "The definitive test of whether a marketplace delivers sustainable shareholder earnings, not just adjusted metrics.",
      caveat:
        "One-time acquisition costs or tax items can temporarily shift net income in deal-heavy years like 2025.",
      companyObservedValue: "$935M (FY24: $123M — first full-year GAAP profit)",
      companyObservedPeriod: "FY24–FY25",
      valueStatus: "Disclosed",
      citeIds: ["dash-10k-2024", "dash-10k-2025"],
    },
    {
      term: "Global Membership Subscribers",
      shortLabel: "Memberships",
      plainDefinition:
        "Total active subscribers across DashPass, Wolt+, and Deliveroo Plus who pay recurring fees (or hold partner-bundled plans) for reduced delivery fees and member perks.",
      formula: "Active member accounts reported at period end",
      workedExample:
        "Illustrative: If a member raises ordering frequency from 1.5× to 4× per month, annual gross profit rises sharply even with $0 delivery fees.",
      decisionUse:
        "Strongest public proxy for repeat-habit retention and defensibility against multi-apping.",
      caveat:
        "Includes bundled partner memberships and promotional trials depending on country-level disclosures.",
      companyObservedValue: "35 million+ members globally",
      companyObservedPeriod: "Year-end FY25",
      valueStatus: "Disclosed",
      citeIds: ["dash-10k-2025"],
    },
    {
      term: "CAC, LTV, Churn & Defect Rates",
      shortLabel: "Internal ops",
      plainDefinition:
        "Exact customer acquisition cost (CAC), lifetime contribution (LTV), monthly DashPass churn, on-time arrival %, and missing-item refund rates.",
      formula: "Tracked internally — not broken out in SEC Form 10-K filings",
      workedExample:
        "Illustrative: Cutting missing-entree refunds from 2.0% to 1.2% of orders directly protects thin per-order contribution dollars.",
      decisionUse:
        "Core daily PM levers for marketplace trust, support-cost control, and payback discipline.",
      caveat:
        "DoorDash does NOT publicly disclose exact CAC, LTV, cohort churn, or order-defect percentages.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The suburban logistics engine behind a global commerce group",
      lead: "DoorDash is the largest local-commerce marketplace in the United States — and, after acquiring Wolt (2022) and Deliveroo (October 2, 2025), a transcontinental group spanning roughly 40 countries and $102 billion in annual Marketplace GOV.",
      paragraphs: [
        {
          text: "Most technology giants are born in the densest city centers and spend years struggling to make their economics work in the suburbs. DoorDash flipped that script completely. Starting in quiet Palo Alto neighborhoods in 2013, it mastered car-based suburban logistics across thousands of American towns where parking was easy, family baskets were big, and incumbent delivery apps barely bothered to show up.",
          citeIds: ["dash-sec-edgar", "wiki-doordash"],
          kind: "reporting",
        },
        {
          text: "Over twelve years, that operational core evolved into something much broader than a dinner-delivery app. Today DoorDash operates a three-sided consumer marketplace for food, groceries, convenience stores, pharmacies, and retail — alongside Drive (white-label delivery infrastructure for brands running their own websites), Storefront (commission-free direct ordering tools), DashPass subscriptions, and a fast-growing advertising network.",
          citeIds: ["dash-sec-edgar", "dash-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Unlike pure software products that copy code globally with zero marginal effort, a local-commerce platform must coordinate millions of unpredictable physical moments every single day: kitchen prep delays, Friday rainstorms, grocery aisle substitutions, traffic jams, and strict city labor laws. DoorDash's true advantage is not a flashy interface — it is relentlessly reliable real-world execution.",
          kind: "analysis",
        },
        {
          text: "Following two landmark European acquisitions — Finland's Wolt in May 2022 and Britain's Deliveroo on October 2, 2025 — DoorDash crossed into unmistakable global scale and durable GAAP profitability: 3.2 billion annual orders, $13.7 billion in revenue, $2.8 billion in Adjusted EBITDA, $935 million in GAAP net income, and more than 35 million membership subscribers by year-end FY25.",
          citeIds: ["dash-wolt-2022", "dash-8k-2025", "dash-10k-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: What is a three-sided marketplace?",
          body: "Unlike an e-commerce store that simply buys goods and ships them to you, DoorDash balances three distinct groups simultaneously in real time: hungry customers, independent merchants preparing perishable items, and flexible couriers ('Dashers') carrying orders door to door.",
          kind: "analysis",
        },
        {
          title: "Key corporate note: NASDAQ: DASH parent group",
          body: "DoorDash listed on the NYSE on December 9, 2020 and transferred its ticker (DASH) to Nasdaq on September 27, 2023. Its consolidated SEC filings now include Wolt (since May 31, 2022) and Deliveroo (since October 2, 2025).",
          kind: "disclosed",
          citeIds: ["dash-ipo-2020", "dash-8k-2025"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "One afternoon, a stack of turned-down orders, and a box of macaroons",
      lead: "In January 2013, four Stanford University students set out to understand what small local business owners actually struggled with — and accidentally discovered a delivery gap hiding in plain sight.",
      paragraphs: [
        {
          text: "Tony Xu, Stanley Tang, Andy Fang, and Evan Moore were not restaurant insiders pitching a slick Silicon Valley deck. They spent weeks knocking on doors along Palo Alto's University Avenue with clipboards, simply asking merchants about their biggest daily headaches. The defining moment happened inside a small bakery called Chloe's Cafe, where the owner pulled out a thick stack of catering and delivery slips she had to reject every week solely because she had no driver.",
          citeIds: ["wiki-doordash", "dash-sec-edgar"],
          kind: "reporting",
        },
        {
          text: "Instead of spending six months coding a mobile app nobody might use, the students tested demand that very afternoon. They slapped PDF menus from local Palo Alto spots onto a bare-bones static webpage named paloaltodelivery.com, wired up a Google Voice phone number, and printed flyers. Their very first order — a box of macaroons and pad thai — arrived within hours, and Tony Xu personally drove the car to deliver it after class.",
          citeIds: ["wiki-doordash"],
          kind: "reporting",
        },
        {
          text: "Tony Xu's personal background shaped the company's unusually grounded culture. Growing up after immigrating to the United States from China, Xu washed dishes alongside his mother in a local Chinese restaurant to help support his family. That memory bred genuine empathy for independent restaurant operators juggling thin margins and chaotic dinner rushes — alongside a founder obsession with rolling up sleeves and watching deliveries happen on the street.",
          citeIds: ["wiki-doordash"],
          kind: "reporting",
        },
        {
          text: "By June 2013, organic student and family demand overwhelmed their makeshift phone line. The team entered Y Combinator's Summer 2013 batch, formally incorporated, and renamed the venture DoorDash. In those earliest months they operated like a tiny dispatch desk — personally texting drivers via Find My Friends on iPhones, fixing late pickups manually, and learning firsthand why suburban delivery behaved completely differently from Manhattan bike-courier routes.",
          citeIds: ["wiki-doordash", "dash-sec-edgar"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Beginner PM concept: Concierge MVP",
          body: "A Concierge Minimum Viable Product (MVP) delivers the core customer promise manually behind a tiny prototype before writing complex software. Palo Alto Delivery proved real customers would pay for local delivery using static PDFs, a personal phone number, and the founders' own cars.",
          kind: "analysis",
        },
        {
          title: "Why 'do things that don't scale' mattered",
          body: "Driving orders themselves exposed invisible operational friction immediately: parking headaches, unready kitchen bags, wrong addresses, and tip confusion. Those lessons informed DoorDash's driver app and dispatch logic far better than any spreadsheet forecast could.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography",
      title: "From Palo Alto underdog to $102 billion in annual orders",
      lead: "When DoorDash entered the race in 2013, Grubhub, Seamless, and Postmates already had years of head start. Within a decade, DoorDash passed them all — and bought two of the world's finest regional operators.",
      paragraphs: [
        {
          text: "Early venture investors initially questioned whether food delivery could ever escape dense downtown cores. Sequoia Capital backed DoorDash's Series A in 2014 anyway, giving the company fuel to execute its counterintuitive suburban expansion playbook. By prioritizing strip-mall favorites, national chains, and family homes from California to Texas and Ohio, DoorDash built liquidity in thousands of ZIP codes where competitors had barely planted a flag.",
          citeIds: ["dash-sec-edgar", "wiki-doordash"],
          kind: "reporting",
        },
        {
          text: "Two product milestones separated DoorDash from pure lead-generation rivals between 2016 and 2018. First, DoorDash Drive (2016) let chains outsource last-mile delivery from their own websites via API, pulling huge enterprise volume into DoorDash's courier pool. Second, DashPass (August 2018) turned unpredictable weekend treats into a recurring monthly subscription habit. Meanwhile, the company endured intense scrutiny in 2019 over its historical tip-subsidy pay model — forcing a high-profile overhaul so customer tips sat strictly on top of base pay.",
          citeIds: ["dash-sec-edgar", "dash-ny-ag-2025", "dash-dc-ag-2020"],
          kind: "disclosed",
        },
        {
          text: "In October 2019, DoorDash acquired upscale urban rival Caviar from Square (now Block) for $410 million in cash and stock, filling key gaps in premium downtown dining just before COVID-19 transformed home delivery into essential infrastructure. On November 3, 2020, California voters passed Proposition 22, preserving independent-contractor flexibility with earnings floors. Weeks later, on December 9, 2020, DoorDash listed on the NYSE at $102 per share — a blockbuster pandemic debut that armed its balance sheet for global scale.",
          citeIds: ["square-caviar-2019", "dash-prop22", "dash-ipo-2020"],
          kind: "disclosed",
        },
        {
          text: "Many analysts predicted delivery demand would collapse once dining rooms reopened in 2022–2023. Instead, DoorDash pushed aggressively into groceries and retail while acquiring Finnish platform Wolt (completed May 31, 2022, originally announced around €7 billion all-stock) to win more than 20 European and Asian countries. Transferring its stock listing from NYSE to Nasdaq on September 27, 2023, DoorDash hit full-year GAAP net profitability in FY24 ($123 million on $80.2 billion GOV).",
          citeIds: ["dash-wolt-2022", "dash-10k-2024", "dash-sec-edgar"],
          kind: "disclosed",
        },
        {
          text: "Its crowning international chapter arrived in 2025. On May 6, 2025, DoorDash announced a recommended all-cash offer of 180 pence per share (~£2.9 billion equity value) to acquire UK-based Deliveroo via a court-sanctioned scheme of arrangement. The acquisition formally closed on October 2, 2025, ending Deliveroo's London Stock Exchange listing and propelling DoorDash's combined FY25 finish to $102.0 billion in Marketplace GOV, 3.2 billion orders, $13.7 billion in revenue, and $935 million in GAAP net income.",
          citeIds: ["dash-deliveroo-announce", "dash-8k-2025", "dash-10k-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Turning point: Pandemic habit retention",
          body: "Lockdowns brought millions of first-time suburban families onto DoorDash in 2020. The surprise was what happened after restaurants reopened: Marketplace GOV nearly doubled again from $41.9B in FY21 to $80.2B in FY24 — proving convenience became a permanent household habit.",
          kind: "disclosed",
          citeIds: ["dash-10k-2023", "dash-10k-2024"],
        },
        {
          title: "From NYSE to Nasdaq & global M&A",
          body: "Buying Wolt (2022) and Deliveroo (October 2, 2025) turned a largely North American champion into a ~40-country federation — preserving beloved regional brands rather than forcing one generic app across Helsinki, London, and Dallas.",
          kind: "disclosed",
          citeIds: ["dash-wolt-2022", "dash-8k-2025"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Three interlocking products powered by one dispatch brain",
      lead: "Open DoorDash as a diner and you see burgers and grocery aisles. Underneath sits an industrial-grade logistics engine coordinating millions of moving parts across consumers, merchants, and couriers.",
      paragraphs: [
        {
          text: "On the consumer side, DoorDash optimizes for three emotions: selection, speed, and zero surprises. Machine-learning ranking balances personal cuisine tastes against live kitchen load so a slammed burger joint is not flooded with orders it cannot cook on time. DashPass overlays that feed with predictable $0 delivery fees, gradually nudging Friday-night diners to try weekday lunches, coffee runs, flowers, pet food, and late-night convenience restocks inside the same wallet.",
          citeIds: ["dash-sec-edgar", "dash-10k-2025"],
          kind: "analysis",
        },
        {
          text: "On the merchant side, DoorDash acts like a modular toolkit rather than a single take-it-or-leave-it tollbooth. Smaller shops plug into the Marketplace app via tablets or direct POS integrations, choosing between Basic, Plus, and Premier commission tiers. Enterprise chains can run their own mobile app or website and rent DoorDash Drive behind the scenes for fulfillment, or spin up Storefront for commission-free direct web ordering.",
          citeIds: ["dash-sec-edgar"],
          kind: "disclosed",
        },
        {
          text: "Expanding into groceries and retail demanded an entirely different operational workflow called Shop & Deliver. Unlike a sealed takeout bag waiting on a restaurant shelf, a grocery Dasher must walk supermarket aisles, locate variable-weight produce, check expiration dates, scan barcodes, message customers about out-of-stock swaps, and pay using a company card. Building reliable aisle-mapping and AI-assisted substitution flows quietly transformed grocery from a novelty into a massive second pillar.",
          citeIds: ["dash-10k-2024", "dash-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Tying everything together is DoorDash's real-time dispatch algorithm. Every second, it decides whether to pair two compatible orders headed down the same suburban boulevard ('batching'), how long to wait before dispatching a car so the Dasher arrives right as food leaves the fryer, and what base payout keeps drivers accepting trips in freezing rain. Add sponsored search ads for both restaurants and packaged-goods brands, and one network feeds four distinct monetization streams.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner PM concept: Order batching",
          body: "Batching assigns two nearby pickups heading in the same direction to one driver. Done well, it cuts cost per order dramatically and lifts Dasher hourly earnings. Done carelessly, the first customer's fries turn cold while the second order gets picked up.",
          kind: "analysis",
        },
        {
          title: "Why Drive orders help regular Marketplace users",
          body: "Every direct order injected through DoorDash Drive thickens total order density inside a neighborhood. Denser order maps mean shorter empty drives between deliveries, keeping Dashers busy during slow Tuesday afternoons.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & business model",
      title: "Turning a 13% take rate into nearly $1 billion of GAAP profit",
      lead: "Local delivery operates on razor-thin margins per trip — which means tiny improvements in routing efficiency, advertising attach rates, and subscriber frequency create extraordinary bottom-line leverage.",
      paragraphs: [
        {
          text: "Every newcomer to marketplace finance must distinguish between Marketplace GOV and Revenue. When a family spends $50 on tacos (including tax and tip), DoorDash records $50 of Marketplace GOV — a demand barometer. Most of that cash immediately flows to the restaurant for the food, the Dasher for delivery plus 100% of the tip, and the government for sales tax. DoorDash recognizes only its net slice as revenue: merchant commissions, customer fees, DashPass fees, Drive fees, and ads.",
          citeIds: ["dash-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "In FY25, DoorDash converted $102.0 billion of Marketplace GOV into $13.7 billion of revenue — an implied net revenue ratio near 13.4%. Notice how stable yet powerful that model is: compared with FY21 ($41.9B GOV, $4.89B revenue, ~11.7% ratio), DoorDash added nearly 1.7 percentage points of monetization intensity even while defending competitive pricing, largely thanks to higher-margin sponsored listings, grocery scale, and disciplined promotional spending.",
          citeIds: ["dash-10k-2023", "dash-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Below the revenue line, fixed-cost leverage tells the profitability story. Engineering, corporate overhead, and brand marketing do not need to double just because order volume doubles. As orders scaled from roughly 1.39 billion (FY21) to 3.2 billion (FY25), DoorDash crossed into full-year GAAP net income in FY24 ($123 million on $1.9B Adjusted EBITDA) and exploded to $935 million in GAAP net income on $2.8 billion in Adjusted EBITDA in FY25.",
          citeIds: ["dash-10k-2024", "dash-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Advertising acts as pure economic rocket fuel inside mature delivery marketplaces. Because a delivery app sits inches away from the checkout button, restaurants and consumer packaged-goods (CPG) brands happily bid for top search placement and sponsored grocery carousels — carrying far higher incremental gross margins than hauling a heavy bag of groceries across three suburban miles.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Principal vs. agent accounting check",
          body: "DoorDash acts mainly as an 'agent' on Marketplace orders, recording only its fee slice as revenue rather than the full food subtotal. Always compare DoorDash's ~13% revenue-to-GOV ratio against net peers (like Uber Delivery), not wholesale inventory businesses.",
          kind: "analysis",
        },
        {
          title: "Watch the gap: Adj. EBITDA vs. GAAP Net Income",
          body: "In FY25, DoorDash reported $2.8B in Adjusted EBITDA versus $935M in GAAP net income — a ~$1.9B difference largely reflecting non-cash stock-based compensation (SBC), depreciation, amortization of acquired intangibles, and taxes. Real profitability means clearing BOTH bars.",
          kind: "disclosed",
          citeIds: ["dash-10k-2025"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets",
      title: "Suburbs, logistics APIs, subscriptions, and regional M&A",
      lead: "DoorDash's dominance was never an accident of spending the most on TV commercials. It came from five deliberate, interconnected bets that competitors struggled to copy together.",
      paragraphs: [
        {
          text: "First came geographic inversion: choosing neglected suburbs where Unit Economics and competitive headroom looked better than glamorous Manhattan skyscrapers. Next came merchant alignment via Drive and Storefront, which neutralized big chains' fear of losing direct customer access. Third came DashPass, locking in ordering habit across categories.",
          citeIds: ["dash-sec-edgar"],
          kind: "analysis",
        },
        {
          text: "Once U.S. restaurant leadership felt secure, DoorDash made two capital-intensive expansion bets: diversifying vertically into grocery and retail ('local commerce, not just food'), and diversifying horizontally into Europe, the Middle East, and Asia-Pacific by purchasing Wolt and Deliveroo rather than starting from zero.",
          citeIds: ["dash-wolt-2022", "dash-8k-2025", "dash-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Every single bet carried a real, measurable trade-off: longer suburban miles, lower Drive take rates, slower grocery picking, heavy stock-based compensation, and multi-billion-dollar M&A integration risks. Studying both the upside and the cost reveals how durable marketplace strategies are actually built.",
          kind: "analysis",
        },
        {
          text: "Use the structured bet breakdown below to weigh why each decision looked smart at the time, what evidence actually arrived, and which tensions remain unresolved heading into the late 2020s.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Why buying Wolt & Deliveroo beat greenfield launches",
          body: "In hyper-local delivery, brand equity and merchant density do not cross borders automatically. Starting cold in London or Helsinki burns hundreds of millions against entrenched local habits; buying profitable or high-trust leaders accelerates scale by years.",
          kind: "analysis",
        },
        {
          title: "Integration risk is the silent killer of M&A",
          body: "DoorDash now oversees three distinct product cultures (DoorDash, Wolt, Deliveroo). Pushing shared dispatch infrastructure and membership economics without breaking local product craft will define its next five years.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Why boring reliability crushes flashy features in physical marketplaces",
      lead: "Orbitory analysis: what every aspiring product manager can learn from DoorDash's decade-long focus on invisible operational craft.",
      paragraphs: [
        {
          text: "Ask a casual user why they opened DoorDash instead of a rival app and they rarely mention an AI recipe widget. They remember whether the last three orders arrived warm, intact, and close to the promised ETA. In high-frequency physical marketplaces, defect reduction — shaving 4 minutes off restaurant wait time or preventing a missing soda — compounds retention far faster than cosmetic redesigns.",
          kind: "analysis",
        },
        {
          text: "DoorDash also excelled at managing the 'three-sided seesaw.' Favoring only consumers with endless $0 fees bankrupts unit economics and starves Dashers. Favoring only high restaurant commissions pushes kitchens to raise online menu prices, which drives consumers away. Great marketplace PMs treat checkout transparency, merchant POS reliability, and Dasher hourly earnings as one balanced ecosystem rather than competing silos.",
          kind: "analysis",
        },
        {
          text: "The evolution of Shop & Deliver highlights another classic PM lesson: copying a working UI onto a new vertical fails. Restaurant ordering assumes a meal takes 20 minutes to cook and lands in one sealed bag; grocery ordering requires aisle-level inventory confidence, real-time messaging when organic strawberries sell out, and automated weight/price reconciliation. DoorDash won traction by rebuilding the fulfillment loop specifically for retail.",
          kind: "analysis",
        },
        {
          text: "Finally, DoorDash demonstrates the quiet discipline of metrics hygiene. Tracking GOV alone invites destructive discounting; tracking Adjusted EBITDA alone hides ESOP dilution. Combining order frequency, DashPass penetration, contribution margin per drop, and defect rates aligns teams around durable habits that survive both recessions and labor-law shifts.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner PM concept: Cold-start problem",
          body: "Marketplaces fail when they have buyers without sellers or sellers without drivers. DoorDash solved its cold start neighborhood by neighborhood — saturating Palo Alto before moving north up the Peninsula — rather than launching thinly across twenty states at once.",
          kind: "analysis",
        },
        {
          title: "Beginner PM concept: Multi-homing",
          body: "When users, drivers, and restaurants simultaneously install DoorDash AND Uber Eats on their phones, loyalty is fragile. DashPass, Drive integration, and superior local ETA reliability are all defenses designed to reduce multi-homing.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & challenges",
      title: "Tipping lawsuits, labor laws, and the fee-transparency squeeze",
      lead: "Rapid scale turned DoorDash from a beloved Stanford startup into a political and regulatory lightning rod across both North America and Europe.",
      paragraphs: [
        {
          text: "Nothing scarred DoorDash's public trust more sharply than its 2017–2019 'guaranteed pay' tipping policy. When customers learned a generous $5 tip could reduce DoorDash's own base payout rather than increasing the driver's total take-home pay, outrage forced a swift policy overhaul in 2019. Legal consequences lasted years longer: Washington, D.C. secured a $2.5 million settlement in November 2020, and in February 2025 the New York Attorney General reached a $16.75 million settlement returning unpaid tips to more than 60,000 New York Dashers.",
          citeIds: ["dash-dc-ag-2020", "dash-ny-ag-2025"],
          kind: "reporting",
        },
        {
          text: "The deeper structural conflict revolves around gig-worker classification. California's Proposition 22 (passed November 2020) carved out a third path — keeping Dashers as independent contractors while adding active-time minimum pay floors, mileage reimbursements, and healthcare stipends. New York City pushed harder in December 2023 with strict minimum hourly pay standards, forcing platforms to alter checkout tip placement, limit unscheduled driver logins, and add regulatory response fees.",
          citeIds: ["dash-prop22", "dash-nyc-pay", "dash-sec-edgar"],
          kind: "reporting",
        },
        {
          text: "Restaurants and consumers add two more edges to the policy triangle. Independent dining owners repeatedly protest high top-tier marketplace commissions, chargebacks for missing items, and customer-data limits — driving municipal fee-cap ordinances during and after the pandemic. Meanwhile, non-subscriber diners and regulators like the FTC increasingly scrutinize stacked service fees, online menu markups, and opaque pricing disclosures.",
          citeIds: ["ftc-delivery-fees", "dash-sec-edgar"],
          kind: "reporting",
        },
        {
          text: "DoorDash's integration of Wolt and Deliveroo widens that regulatory map even further: European Union platform-work directives, UK employment-law litigation, and national competition authorities now sit alongside U.S. city councils. How DoorDash balances flexible work, merchant viability, and affordable checkout prices will shape both its UX and its margins for years.",
          citeIds: ["dash-8k-2025", "dash-sec-edgar"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "How law directly reshapes product UX",
          body: "After NYC enacted minimum delivery pay rules in December 2023, platforms shifted tip prompts to post-checkout and added explicit regulatory fees. Regulatory mandates do not stay inside legal briefs — they show up directly on checkout screens.",
          kind: "reporting",
          citeIds: ["dash-nyc-pay"],
        },
        {
          title: "Important distinction: Historic vs. ongoing pay model",
          body: "The 2020 D.C. AG ($2.5M) and 2025 NY AG ($16.75M) settlements resolved DoorDash's discontinued 2017–2019 tip-subsidy formula — distinct from ongoing debates over base pay, mileage costs, and minimum-earnings laws today.",
          kind: "reporting",
          citeIds: ["dash-dc-ag-2020", "dash-ny-ag-2025"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "What happened next",
      title: "The global benchmark for profitable local commerce",
      lead: "Entering 2026, DoorDash leads a multi-brand transcontinental portfolio spanning roughly 40 countries — going toe to toe with Uber Eats worldwide while expanding beyond dinner into everyday retail.",
      paragraphs: [
        {
          text: "DoorDash's transformation since January 2013 is startling in scale. What began as PDF menus pasted onto a college webpage ended FY25 processing 3.2 billion annual orders, $102.0 billion in Marketplace GOV, $13.7 billion in revenue, $2.8 billion in Adjusted EBITDA, and $935 million in GAAP net income — backed by more than 35 million paying members across DashPass, Wolt+, and Deliveroo Plus.",
          citeIds: ["dash-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "With Deliveroo formally closed on October 2, 2025, DoorDash's strategic rivalry with Uber Eats enters a sharper global phase. Both giants now pair restaurant delivery with fast-growing grocery/convenience businesses, high-margin sponsored advertising, white-label retail APIs (Drive vs. Uber Direct), and paid memberships — fighting for the default everyday commerce icon on consumers' home screens across North America, Europe, and parts of Asia-Pacific.",
          citeIds: ["dash-8k-2025", "dash-10k-2025"],
          kind: "analysis",
        },
        {
          text: "The toughest execution tests still lie ahead: seamlessly integrating Deliveroo and Wolt tech stacks without losing beloved regional craft; scaling grocery and general retail into reliably profitable standalone verticals; adapting to evolving European and U.S. labor standards; and sustaining double-digit growth off a $100B+ base.",
          kind: "analysis",
        },
        {
          text: "What remains unknown publicly: exact standalone post-acquisition margin targets for Deliveroo, country-by-country DashPass/Wolt+ churn cohorts, exact order-defect and refund percentages, and store-level profitability of non-restaurant Shop & Deliver categories.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Snapshot entering 2026",
          body: "NASDAQ: DASH · ~40 countries combined (DoorDash + Wolt + Deliveroo) · FY25 Marketplace GOV: $102.0B · Orders: 3.2B · Revenue: $13.7B · GAAP Net Income: $935M · Memberships: 35M+.",
          kind: "disclosed",
          citeIds: ["dash-10k-2025"],
        },
        {
          title: "Why DoorDash's story stays open-ended",
          body: "Unlike pure software monopolies, local delivery stays contestable every single day — through grocery giants, autonomous delivery experiments, regulatory mandates, and Uber Eats' cross-platform ride-hailing flywheel.",
          kind: "analysis",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Community, worker, merchant & investor perspectives",
    note: "Synthesized from public regulatory filings, AG settlements, and labor/merchant reporting — qualitative perspectives are not statistical averages.",
    items: [
      {
        role: "Courier / Rider",
        dateContext: "2019–2025 worker & settlement debates",
        summary:
          "Many Dashers praise the ability to log in around school, caregiving, or full-time jobs, while vocal driver advocates flag low base offers in suburban zones, fuel and vehicle depreciation, tipping volatility, and friction around automated account deactivations.",
        citeIds: ["dash-ny-ag-2025", "dash-nyc-pay", "dash-prop22"],
      },
      {
        role: "Merchant / Restaurant",
        dateContext: "2020–2025 commission & fee-cap debates",
        summary:
          "Independent restaurants value incremental order reach and white-label Drive fulfillment, yet regularly push back on high marketplace marketing tiers, refund chargebacks for disputed missing items, and limited ownership of customer email/order relationships.",
        citeIds: ["dash-sec-edgar"],
      },
      {
        role: "Customer",
        dateContext: "Ongoing checkout & subscription feedback",
        summary:
          "DashPass members frequently highlight time savings, fast ETA accuracy, and bundled grocery convenience; non-subscribers routinely criticize stacked delivery/service fees, elevated menu prices, and occasional cold or incomplete orders.",
        citeIds: ["ftc-delivery-fees"],
      },
      {
        role: "Investor / Analyst",
        dateContext: "FY24–FY25 profitability & M&A scrutiny",
        summary:
          "Public-market analysts applaud DoorDash's swing to $935M GAAP net income and disciplined U.S. execution, while closely watching stock-based compensation levels, grocery margins, and execution risk across the Wolt and Deliveroo integrations.",
        citeIds: ["dash-10k-2025", "dash-8k-2025"],
      },
    ],
  },
  sources: [
    {
      id: "dash-sec-edgar",
      title: "DoorDash, Inc. SEC EDGAR Filings Archive (CIK 0001792789)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1792789",
      publishedDate: "2020–2026",
      accessedDate: "2026-12-25",
      type: "SEC filing",
    },
    {
      id: "dash-8k-2025",
      title: "DoorDash Form 8-K — Acquisition of Deliveroo plc",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/Archives/edgar/data/1792789/000114036125037039/ef20056500_8k.htm",
      publishedDate: "2025-10-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Official closing disclosure for the Deliveroo acquisition (180p/share scheme of arrangement).",
    },
    {
      id: "dash-deliveroo-announce",
      title: "DoorDash Announces Agreement to Acquire Deliveroo",
      publisher: "DoorDash Investor Relations",
      url: "https://ir.doordash.com/news/news-details/2025/DoorDash-Announces-Agreement-to-Acquire-Deliveroo/default.aspx",
      publishedDate: "2025-05-06",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "dash-deliveroo-close",
      title: "DoorDash Completes Acquisition of Deliveroo (October 2, 2025)",
      publisher: "Business Wire / DoorDash",
      url: "https://ir.doordash.com/",
      publishedDate: "2025-10-02",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "dash-10k-2025",
      title: "DoorDash Annual Report (Form 10-K) for Fiscal Year 2025",
      publisher: "U.S. SEC / DoorDash Investor Relations",
      url: "https://www.sec.gov/edgar/browse/?CIK=1792789",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "FY25 Marketplace GOV ($102B), revenue ($13.7B), orders (3.2B), Adj. EBITDA ($2.8B), GAAP net income ($935M), 35M+ members.",
    },
    {
      id: "dash-10k-2024",
      title: "DoorDash Annual Report (Form 10-K) for Fiscal Year 2024",
      publisher: "U.S. SEC / DoorDash Investor Relations",
      url: "https://www.sec.gov/edgar/browse/?CIK=1792789",
      publishedDate: "2025-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "FY24 Marketplace GOV ($80.2B), revenue ($10.72B), Adj. EBITDA ($1.9B), GAAP net income ($123M).",
    },
    {
      id: "dash-10k-2023",
      title: "DoorDash Annual Report (Form 10-K) for Fiscal Year 2023",
      publisher: "U.S. SEC / DoorDash Investor Relations",
      url: "https://www.sec.gov/edgar/browse/?CIK=1792789",
      publishedDate: "2024-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Comparative FY21, FY22, and FY23 Marketplace GOV, revenue, orders, and Adj. EBITDA.",
    },
    {
      id: "dash-ipo-2020",
      title: "DoorDash Announces Pricing of Initial Public Offering ($102/share)",
      publisher: "DoorDash Investor Relations",
      url: "https://ir.doordash.com/",
      publishedDate: "2020-12-08",
      accessedDate: "2026-12-25",
      type: "Official company release",
      note: "NYSE debut December 9, 2020 under ticker DASH; later transferred to Nasdaq September 27, 2023.",
    },
    {
      id: "square-caviar-2019",
      title: "Square Completes Sale of Caviar to DoorDash ($410M)",
      publisher: "Block / Square Investor Relations",
      url: "https://squareup.com/",
      publishedDate: "2019-10-31",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "dash-wolt-2022",
      title: "DoorDash Completes Acquisition of Wolt",
      publisher: "DoorDash Newsroom",
      url: "https://about.doordash.com/",
      publishedDate: "2022-05-31",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "dash-dc-ag-2020",
      title: "AG Racine Announces $2.5M Settlement with DoorDash Over Tipping Practices",
      publisher: "Office of the Attorney General for the District of Columbia",
      url: "https://oag.dc.gov/",
      publishedDate: "2020-11-24",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
      note: "Resolved 2017–2019 tip-subsidy model claims; $1.5M directed to D.C. workers.",
    },
    {
      id: "dash-ny-ag-2025",
      title: "Attorney General James Secures $16.75 Million from DoorDash for Shortchanging Delivery Workers",
      publisher: "New York State Office of the Attorney General",
      url: "https://ag.ny.gov/",
      publishedDate: "2025-02-24",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
      note: "Restitution for 60,000+ NY workers affected by the discontinued 2017–2019 guaranteed-pay tipping formula.",
    },
    {
      id: "dash-prop22",
      title: "Proposition 22 Earnings Guarantee & Dasher Disclosures",
      publisher: "DoorDash Dasher Support",
      url: "https://help.doordash.com/dashers/s/article/California-Prop-22",
      publishedDate: "2020–2025",
      accessedDate: "2026-12-25",
      type: "Official company site",
    },
    {
      id: "dash-nyc-pay",
      title: "New York City Delivery Worker Minimum Pay Rate Rules",
      publisher: "DoorDash Dasher Support / NYC DCWP",
      url: "https://www.nyc.gov/site/dca/workers/workersrights/Delivery-Workers.page",
      publishedDate: "2023-12-04",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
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
      id: "wiki-doordash",
      title: "DoorDash (orientation reference only)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/DoorDash",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Encyclopedia overview",
    },
  ],
  imageCredits: [
    {
      asset: "3D planetary sphere, orbital ring, and atmosphere shader",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Procedural Three.js canvas geometry — no external hotlinked imagery.",
    },
    {
      asset: "Marketplace/Drive flow, money flow, and FY21–FY25 growth chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams rendered from SEC Form 10-K disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
