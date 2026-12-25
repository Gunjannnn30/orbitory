import type { CompanyBook } from "../types";

export const gojekBook: CompanyBook = {
  slug: "gojek",
  name: "Gojek",
  editionNumber: "Story 08",
  subtitle:
    "From a 20-driver Jakarta motorbike call center to Indonesia's super-app anchor — and GoTo's hard-won profitability turnaround",
  parentRelationship:
    "Core On-Demand Services (ODS) operating pillar of PT GoTo Gojek Tokopedia Tbk (IDX: GOTO), formed via the May 2021 merger of Gojek and Indonesian e-commerce leader Tokopedia (listed on IDX in April 2022). Following the landmark 2024 strategic transaction in which TikTok acquired a 75.01% controlling stake in Tokopedia (GoTo retains 24.99% plus ongoing e-commerce service fees), GoTo's consolidated operating engine centers on Gojek (On-Demand Services) and GoPay / GoTo Financial (Fintech).",
  currentStatus:
    "Publicly listed parent (IDX: GOTO) · FY25 net revenue IDR 18.32T (+15% YoY) · Record FY25 Adjusted EBITDA IDR 2.0T (ODS IDR 1.4T)",
  founded: "2010 (Jakarta call center for ojek motorbike taxis); consumer mobile app launched January 2015",
  founders: ["Nadiem Makarim", "Michaelangelo Moran (later joined by Kevin Aluwi)"],
  headquarters: "Jakarta, Indonesia",
  geographies:
    "Indonesia (overwhelming core market across dozens of cities) and Singapore (regional ride-hailing hub). Previously expanded into Thailand (exited to AirAsia 2021) and Vietnam (exited September 2024) to sharpen capital discipline on Indonesia and Singapore.",
  primaryOffering:
    "Multi-service super-app uniting GoRide (two-wheel ojek taxis), GoCar (four-wheel rides), GoFood (food delivery), GoSend/GoBox (instant parcel & freight couriers), GoMart/GoShop (local errands), and tight integration with GoPay digital wallet, QRIS payments, and GoTo Financial consumer lending.",
  oneMinuteSummary:
    "Gojek began in 2010 when Harvard MBA Nadiem Makarim grew exasperated watching Jakarta's indispensable ojek motorbike riders spend hours playing cards on street corners waiting for random fares. Starting as a modest 20-rider phone call center, Gojek exploded after its January 2015 mobile app launch — turning informal green-jacketed motorcyclists into Indonesia's urban logistics backbone carrying passengers, steaming satay, medicine, parcels, and cash. By solving Jakarta's gridlock and cash economy through GoPay (launched 2016), Gojek pioneered Southeast Asia's super-app blueprint, merged with e-commerce giant Tokopedia in May 2021 to create GoTo, and listed on the Indonesia Stock Exchange in April 2022. When capital markets punished multi-vertical cash burn, GoTo pulled off a bold 2024 restructuring: selling a 75.01% controlling stake in Tokopedia to TikTok while keeping 24.99% and passive e-commerce service fees. Unburdened by e-commerce subsidies, GoTo posted IDR 18.32 trillion net revenue, a beat-guidance IDR 2.0 trillion Adjusted EBITDA, and IDR 966 billion adjusted free cash flow in FY25 — led by Gojek's record IDR 1.4 trillion On-Demand Services Adjusted EBITDA.",
  readingTimeMinutes: 30,
  visual: {
    orbitIndex: 8,
    orbitRadius: 38.0,
    planetSize: 1.44,
    orbitSpeed: 0.013,
    startAngle: 3.25,
    color: "#22c55e",
    secondaryColor: "#14532d",
    tagline: "The Jakarta ojek call center that invented Southeast Asia's everyday super-app.",
    regionLabel: "Indonesia & Singapore (IDX: GOTO)",
    foundingYear: 2010,
    parentNote: "PT GoTo Gojek Tokopedia Tbk (IDX: GOTO)",
  },
  flowDiagram: {
    title: "How Gojek turns green-jacketed fleets into an everyday urban super-app",
    caption:
      "Orbitory-created original diagram of GoTo's On-Demand Services (Gojek) and Fintech (GoPay) flywheel.",
    nodes: [
      {
        role: "Customer",
        summary: "Indonesian commuters, families, and office workers ordering rides, meals, and errands daily.",
        steps: [
          "Opens Gojek (or standalone GoPay app) to summon a GoRide motorbike, GoCar, GoFood meal, or GoSend courier",
          "Pays instantly via GoPay wallet balance, QRIS, cash, or GoPayLater credit line",
          "Earns loyalty points and uses Gojek Hemat affordable tiers during off-peak commuting",
        ],
      },
      {
        role: "Platform",
        summary: "GoTo's dispatch, dynamic pricing, payments, and risk-underwriting stack across ODS and Fintech.",
        steps: [
          "Batches ride-hailing, food, and parcel demand to keep driver utilization dense across Jakarta traffic",
          "Routes instant cashless payments, bill-pay, and merchant QR settlements through GoPay",
          "Uses high-frequency transaction data to underwrite micro-loans and GoPayLater credit responsibly",
        ],
      },
      {
        role: "Merchant",
        summary: "Hundreds of thousands of street-food stalls (warungs), restaurants, pharmacies, and MSMEs.",
        steps: [
          "Street vendors and restaurant chains accept GoFood orders and digital QRIS payouts",
          "Small merchants dispatch same-hour e-commerce parcels via GoSend without owning vans",
          "TikTok Shop–Tokopedia ecosystem routes fintech and logistics volume back across GoTo rails",
        ],
      },
      {
        role: "Courier",
        summary: "Iconic green-jacketed ojek motorbike riders and car drivers powering multi-mode fulfillment.",
        steps: [
          "Switches fluidly between carrying commuters (GoRide), food (GoFood), and parcels (GoSend) in one shift",
          "Collects cash tips, net trip fares, and instant digital GoPay wallet payouts",
          "Reduces idle street-corner waiting time across peak and off-peak Jakarta hours",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside GoTo (Gojek ODS + GoPay Fintech + Tokopedia Fees)",
    caption:
      "Orbitory-created original diagram reflecting GoTo's streamlined post-2024 TikTok–Tokopedia structure.",
    steps: [
      {
        actor: "Rider / Eater",
        action: "Pays fare, meal, or fee",
        detail:
          "Trip fare + delivery/service fee + optional GoFood merchant order value + tolls/tips, paid largely via GoPay, QRIS, or cash.",
      },
      {
        actor: "GoTo (IDX: GOTO)",
        action: "Recognizes net revenue & fees",
        detail:
          "In FY25, GoTo generated IDR 18.32T net revenue across On-Demand Services (Gojek mobility + food), Fintech (GoPay payments + consumer lending), plus IDR 820B in ongoing e-commerce service fees from TikTok Shop–Tokopedia.",
      },
      {
        actor: "Drivers & Merchants",
        action: "Receive payouts",
        detail:
          "Drivers keep net ride/delivery earnings and tips; warungs and restaurants receive meal order settlements minus GoFood commissions and ad/promo participations.",
      },
      {
        actor: "TikTok Shop–Tokopedia Associate",
        action: "Remits e-commerce service fee",
        detail:
          "Following TikTok's acquisition of 75.01% of Tokopedia in early 2024, GoTo deconsolidated heavy e-commerce cash burn while retaining 24.99% equity ownership and recurring platform service fees.",
      },
    ],
    definitionsNote:
      "Critical accounting shift: Tokopedia's financials were deconsolidated in 2024 after TikTok took a 75.01% stake. Comparing GoTo's FY22–FY23 revenues directly against FY24–FY25 revenues without accounting for Tokopedia deconsolidation obscures how powerfully Gojek and GoPay grew underneath.",
  },
  timeline: [
    {
      date: "2010",
      title: "Nadiem Makarim starts Gojek call center with 20 ojek drivers",
      summary:
        "Having regularly relied on informal motorbike taxis (ojeks) to slice through Jakarta's notorious gridlock, Nadiem Makarim launched Gojek as a manual phone-dispatch service connecting riders with 20 vetted green-jacketed drivers.",
      category: "Origin",
      citeIds: ["wiki-gojek"],
    },
    {
      date: "2015-01",
      title: "Gojek mobile app triggers explosive nationwide adoption",
      summary:
        "Backed by Northstar Group, Gojek launched Android and iOS apps bundling GoRide, GoSend, and GoShop — and added GoFood months later — igniting iconic lines of green jackets across Jakarta streets.",
      category: "Product",
      citeIds: ["wiki-gojek"],
    },
    {
      date: "2016",
      title: "GoPay digital wallet launches & unicorn status achieved",
      summary:
        "Recognizing that cash-on-delivery created friction across unbanked Indonesia, Gojek launched GoPay in 2016 and raised a $550M round, becoming Indonesia's first unicorn startup.",
      category: "Product",
      citeIds: ["wiki-gojek"],
    },
    {
      date: "2018",
      title: "Uber exits Southeast Asia; Gojek expands regionally",
      summary:
        "After Uber sold its Southeast Asian operations to arch-rival Grab in March 2018, Gojek received massive backing from Google, Tencent, JD.com, and Astra, pushing into Vietnam, Thailand, and Singapore to counter Grab.",
      category: "Market",
      citeIds: ["wiki-gojek"],
    },
    {
      date: "2019-10",
      title: "Founder Nadiem Makarim joins Indonesian Cabinet",
      summary:
        "Stepping down as CEO to become Indonesia's Minister of Education, Culture, Research, and Technology, Makarim handed leadership to co-CEOs Kevin Aluwi and Andre Soelistyo.",
      category: "Origin",
      citeIds: ["wiki-gojek"],
    },
    {
      date: "2021-05",
      title: "Landmark Gojek + Tokopedia merger creates GoTo",
      summary:
        "Two of Indonesia's fiercest tech titans — Gojek (on-demand + GoPay) and Tokopedia (e-commerce) — merged in May 2021 to form PT GoTo Gojek Tokopedia Tbk, creating a unified archipelagic internet champion.",
      category: "Acquisition",
      citeIds: ["wiki-gojek", "quartr-goto"],
    },
    {
      date: "2022-04",
      title: "Lists on the Indonesia Stock Exchange (IDX: GOTO)",
      summary:
        "GoTo completed a blockbuster domestic IPO in April 2022 at IDR 338 per share, quickly confronting brutal global rate hikes that forced a dramatic pivot from subsidy growth to cost discipline.",
      category: "Funding & Listing",
      citeIds: ["idx-goto", "kr-asia-goto-fy22"],
    },
    {
      date: "2023-06",
      title: "Patrick Walujo becomes CEO to lead turnaround",
      summary:
        "Northstar co-founder and early Gojek backer Patrick Walujo took the helm as Group CEO, initiating sweeping layoffs, tighter subsidy caps, and strategic portfolio streamlining.",
      category: "Origin",
      citeIds: ["fintechnews-goto-ceo"],
    },
    {
      date: "2024-01",
      title: "TikTok acquires 75.01% controlling stake in Tokopedia",
      summary:
        "Following Indonesian regulations banning social-media apps from running direct e-commerce transactions, GoTo finalized a transformative deal transferring 75.01% of Tokopedia to TikTok while retaining 24.99% equity plus ongoing service fees.",
      category: "Acquisition",
      citeIds: ["quartr-goto", "businesstimes-goto-fy24"],
    },
    {
      date: "2024-09",
      title: "Exits Vietnam; achieves first full-year Adjusted EBITDA profit",
      summary:
        "Shuttering sub-scale Vietnam operations (after selling Thailand in 2021) to focus tightly on Indonesia and Singapore, GoTo closed FY24 with IDR 15.89T net revenue and full-year positive Adjusted EBITDA of IDR 386B (Q4: IDR 399B).",
      category: "Crisis & Exit",
      citeIds: ["goto-fy24-release", "idnfin-goto-fy24"],
    },
    {
      date: "2025-2026",
      title: "Leadership transition to Hans Patuwo & record FY25 profits",
      summary:
        "On March 11, 2026, GoTo reported FY25 net revenue of IDR 18.32T (+15% YoY), beat-guidance Adjusted EBITDA of IDR 2.0T (ODS IDR 1.4T, Fintech IDR 497B), IDR 820B e-commerce fees, and positive adjusted FCF of IDR 966B as Hans Patuwo stepped up into Group CEO leadership.",
      category: "Funding & Listing",
      citeIds: ["goto-fy25-release", "jakartaglobe-goto-fy25", "jakartaglobe-goto-ceo"],
    },
  ],
  growthSeries: {
    title: "PT GoTo Gojek Tokopedia Tbk (IDX: GOTO) net revenue (FY22–FY25)",
    subtitle:
      "Audited annual net revenue in IDR trillion — showing resilient growth even after Tokopedia e-commerce deconsolidation in early 2024.",
    currency: "IDR trillion",
    unit: "trillion",
    periodNote: "FY22–FY25 (calendar fiscal years ended December 31)",
    sourceNote: "GoTo official FY24–FY25 earnings releases and StockAnalysis/IDX historical statements.",
    citeIds: ["stockanalysis-goto", "goto-fy24-release", "goto-fy25-release", "idnfin-goto-fy24"],
    primaryLabel: "Net Revenue (IDR trillion)",
    primaryPoints: [
      { period: "FY22", value: 11.35 },
      { period: "FY23", value: 14.79 },
      { period: "FY24", value: 15.89 },
      { period: "FY25", value: 18.32 },
    ],
    caveat:
      "Important comparability note: FY24 and FY25 reflect the post-deconsolidation structure after TikTok acquired 75.01% of Tokopedia in early 2024 (GoTo keeps 24.99% plus passive e-commerce service fees). Meanwhile, Adjusted EBITDA swung dramatically positive from deep losses in FY22–FY23 to IDR 0.386T (FY24) and IDR 2.0T (FY25).",
  },
  strategicBets: [
    {
      title: "Building a multi-service super-app around two-wheel ojeks",
      when: "2015–2017",
      bet: "Turn idle urban motorbike drivers into multi-purpose couriers hauling passengers, hot meals, groceries, documents, and cash errands on a single Android app.",
      whyItMadeSense:
        "Jakarta traffic makes four-wheel taxis painfully slow while motorbikes weave through alleys effortlessly. Stacking food and parcel jobs onto commute fleets drove dramatically higher driver earnings per active hour.",
      outcome:
        "Created one of the world's highest-frequency consumer super-apps and deep cultural affection across Indonesia's archipelago, making Gojek far stickier than pure single-mode cab apps.",
      tradeoff:
        "Managing dozens of non-core lifestyle verticals (massages, movie tickets, cleaning) eventually bloated headcount and obscured focus until post-2021 pruning.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-gojek"],
    },
    {
      title: "Launching GoPay to digitize an unbanked cash archipelago",
      when: "2016–Present",
      bet: "Embed a proprietary digital wallet directly inside Gojek rides and GoFood orders — turning millions of green-jacketed drivers into mobile human ATMs.",
      whyItMadeSense:
        "Most Indonesian riders and small street stalls lacked credit cards or checking accounts. Owning the wallet lowered transaction friction, slashed cash-handling leakage, and opened high-margin financial-services revenue.",
      outcome:
        "GoPay matured into a standalone national fintech pillar; in FY25 GoTo Financial / Fintech achieved a record IDR 497B Adjusted EBITDA fueled by payments and rapid consumer lending growth.",
      tradeoff:
        "Intense wallet-cashback wars against OVO, Dana, and ShopeePay consumed hundreds of millions in subsidies before rationalizing.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-gojek", "goto-fy25-release"],
    },
    {
      title: "Merging with Tokopedia (2021) — then ceding 75.01% to TikTok (2024)",
      when: "2021–2024",
      bet: "Unite Indonesia's #1 on-demand app with its homegrown e-commerce titan; then, when capital tightened and Shopee/TikTok Shop intensified cash burn, hand operational control of Tokopedia to TikTok.",
      whyItMadeSense:
        "The initial merger created unrivaled domestic scale and cross-ecosystem data ahead of the 2022 IDX IPO. Selling 75.01% to TikTok converted a relentless cash drain into a passive 24.99% equity stake plus steady recurring service fees.",
      outcome:
        "Deconsolidation immediately liberated GoTo's balance sheet, enabling positive Adjusted EBITDA of IDR 386B in FY24 and IDR 2.0T in FY25 alongside IDR 820B in annual e-commerce service fees.",
      tradeoff:
        "Diluted GoTo's direct control over Indonesian online retail while exposing its minority associate stake to fierce competition between TikTok Shop and Sea Limited's Shopee.",
      analysisLabel: "Mixed outcome",
      citeIds: ["quartr-goto", "goto-fy25-release", "businesstimes-goto-fy24"],
    },
    {
      title: "Retreating from Thailand and Vietnam to fortify Indonesia & Singapore",
      when: "2021–2024",
      bet: "Exit smaller, subsidy-hungry Southeast Asian markets (Thailand in 2021; Vietnam in September 2024) rather than fighting Grab and Xanh SM everywhere simultaneously.",
      whyItMadeSense:
        "In multi-sided mobility, #2 or #3 share in a peripheral market burns disproportionate cash without generating defensible profits.",
      outcome:
        "Concentrated capital and product focus squarely on Indonesia's 280-million-person home market and high-ARPU Singapore, accelerating Gojek's ODS Adjusted EBITDA up 105% YoY to IDR 1.4T in FY25.",
      tradeoff:
        "Conceded pan-ASEAN scale supremacy to Singapore-listed rival Grab.",
      analysisLabel: "Observed outcome",
      citeIds: ["goto-fy25-release", "wiki-gojek"],
    },
  ],
  criticisms: [
    {
      theme: "Post-IPO share slump & massive historical goodwill impairments",
      period: "Both",
      summary:
        "Following its April 2022 IDX debut at IDR 338/share, GoTo shares tumbled sharply during the global growth-tech selloff, and FY23 statutory results showed headline losses exceeding IDR 90 trillion — heavily inflated by non-cash goodwill impairments tied to past acquisitions including Tokopedia.",
      companyResponse:
        "Management executed aggressive restructuring, exited sub-scale markets, partnered Tokopedia with TikTok, and pointed to FY25's IDR 2.0T Adjusted EBITDA and IDR 966B adjusted free cash flow as proof of structural turnaround.",
      citeIds: ["stockanalysis-goto", "goto-fy25-release"],
    },
    {
      theme: "Gig-worker income pressures & motorcycle safety debates",
      period: "Both",
      summary:
        "Indonesian ojek driver associations have staged recurring rallies protesting low per-kilometer tariffs, shifting algorithmic bonus structures, commission deductions, and lack of formal employee benefits — alongside public-safety concerns over long driver shifts in chaotic urban traffic.",
      companyResponse:
        "GoTo maintains that platform flexibility supports millions of livelihoods, collaborates with Indonesia's Ministry of Transportation on regulated tariff floors, and provides safety features, insurance partnerships, and affordable EV/rental initiatives.",
      citeIds: ["wiki-gojek"],
    },
    {
      theme: "Dependence on consumer lending & credit-risk cycles",
      period: "Ongoing",
      summary:
        "As Fintech profit grows increasingly reliant on consumer micro-loans and GoPayLater credit balances rather than payment processing alone, analysts monitor Indonesian household default trends, regulatory caps on digital-lending interest rates, and underwriting discipline closely.",
      companyResponse:
        "GoTo highlights its proprietary high-frequency ecosystem data (rides, food, e-commerce) as a superior risk-scoring edge alongside disciplined provisioning and partnerships with licensed banks.",
      citeIds: ["goto-fy25-release"],
    },
    {
      theme: "Relentless competition from Grab, ShopeeFood, and TikTok dynamics",
      period: "Ongoing",
      summary:
        "Even with Tokopedia partnered to TikTok, Gojek confronts fiercely funded rival Grab across both Indonesia and Singapore, ShopeeFood in meal delivery, and rising discount pressure from new entrants — forcing GoTo to balance affordable Hemat tiers with margin expansion.",
      companyResponse:
        "GoTo stresses product segmentation (budget Hemat alongside standard/comfort tiers), GoPay standalone app distribution, and deep hyper-local merchant relationships built over fifteen years.",
      citeIds: ["goto-fy25-release", "businesstimes-goto-fy24"],
    },
  ],
  metricsChapter: [
    {
      term: "Group Net Revenue",
      shortLabel: "FY25 Revenue",
      plainDefinition:
        "Total recognized net revenue across On-Demand Services (Gojek), Financial Technology (GoPay/lending), and e-commerce service fees — net of eligible customer promotions/incentives.",
      formula: "ODS Revenue + Fintech Revenue + E-Commerce Service Fees − Promotional Contra-Revenue",
      workedExample:
        "Illustrative: Reducing blank consumer vouchers boosts net revenue directly even if gross order values rise modestly.",
      decisionUse:
        "Tracks real top-line monetization power across GoTo's streamlined post-Tokopedia ecosystem.",
      caveat:
        "Tokopedia deconsolidation in early 2024 structurally shifted how historical FY22–FY23 comparisons line up.",
      companyObservedValue: "IDR 18.32 trillion (+15.3% YoY vs. IDR 15.89T FY24)",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["goto-fy25-release", "jakartaglobe-goto-fy25"],
    },
    {
      term: "Group Adjusted EBITDA",
      shortLabel: "Adj EBITDA",
      plainDefinition:
        "Core operating earnings measure adding back depreciation, amortization, share-based compensation, non-cash impairments, and selected one-off items.",
      formula: "Operating Income/Loss + D&A + SBC + Non-Recurring/Impairment Adjustments",
      workedExample:
        "Illustrative: Swinging from deep negative margins in FY22 to IDR 2.0T positive in FY25 proved GoTo could operate without perpetual investor subsidies.",
      decisionUse:
        "Primary guidance metric tracked by GoTo management and IDX equity analysts.",
      caveat:
        "Excludes stock-based compensation and financing costs; always inspect adjusted FCF and GAAP net income alongside it.",
      companyObservedValue: "IDR 2.0 trillion (beat Rp1.8–1.9T guidance; vs. IDR 386B FY24)",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["goto-fy25-release", "goto-fy24-release"],
    },
    {
      term: "On-Demand Services (Gojek) Adjusted EBITDA",
      shortLabel: "ODS EBITDA",
      plainDefinition:
        "Standalone recurring cash earnings generated specifically by Gojek's mobility (GoRide/GoCar), food (GoFood), and parcel logistics unit.",
      formula: "Gojek Segment Contribution Margin − Allocated ODS Operating & Tech Overhead",
      workedExample:
        "Illustrative: More than doubling ODS Adjusted EBITDA in a single year demonstrates strong operating leverage from tighter subsidies and Hemat segmentation.",
      decisionUse:
        "Isolates Gojek's core competitive strength apart from fintech lending and e-commerce fees.",
      caveat:
        "Shared corporate G&A and platform engineering allocations differ slightly from standalone private peers.",
      companyObservedValue: "IDR 1.4 trillion (+105% YoY)",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["goto-fy25-release"],
    },
    {
      term: "Financial Technology (GoPay) Adjusted EBITDA",
      shortLabel: "Fintech EBITDA",
      plainDefinition:
        "Recurring earnings contribution from GoPay payments, digital banking links, and consumer lending products.",
      formula: "Fintech Net Revenue − Credit Loss Provisions − Operating/Funding Costs",
      workedExample:
        "Illustrative: High-frequency mobility payments feed low-CAC borrowers into higher-margin installment lending.",
      decisionUse:
        "Shows whether GoPay truly monetizes the Gojek super-app audience rather than merely acting as a payment cost center.",
      caveat:
        "Lending profitability depends heavily on macroeconomic credit cycles and delinquency provisions.",
      companyObservedValue: "IDR 497 billion",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["goto-fy25-release"],
    },
    {
      term: "E-Commerce Service Fee (TikTok–Tokopedia)",
      shortLabel: "E-Comm Fees",
      plainDefinition:
        "Passive recurring service fee paid by the TikTok-controlled Tokopedia joint venture to GoTo based on platform activity.",
      formula: "Contractual Fee Share × Eligible TikTok Shop–Tokopedia GMV",
      workedExample:
        "Illustrative: High-margin fee stream requiring near-zero ongoing GoTo e-commerce subsidy spend.",
      decisionUse:
        "Quantifies the durable commercial dividend captured from the 2024 Tokopedia restructuring.",
      caveat:
        "Fee trajectory depends on TikTok Shop–Tokopedia's domestic market share and regulatory stability in Indonesia.",
      companyObservedValue: "IDR 820 billion",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["goto-fy25-release"],
    },
    {
      term: "Adjusted Free Cash Flow",
      shortLabel: "Adj FCF",
      plainDefinition:
        "Cash generated by recurring operations after capital expenditures and working-capital shifts.",
      formula: "Operating Cash Flow − CapEx (adjusted for designated non-core items)",
      workedExample:
        "Illustrative: Turning positive removes existential dilution risk and enables share buybacks or debt reduction.",
      decisionUse:
        "Ultimate reality check confirming Adjusted EBITDA translates into actual bankable cash.",
      caveat:
        "Working-capital swings in consumer lending origination must be monitored quarter to quarter.",
      companyObservedValue: "IDR 966 billion",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["goto-fy25-release"],
    },
    {
      term: "City-Level GoRide vs. GrabBike Share",
      shortLabel: "Ojek Share",
      plainDefinition:
        "Percentage of completed two-wheel ride-hailing trips by Indonesian metro area.",
      formula: "Gojek Completed Trips ÷ Total Market Completed Trips",
      workedExample:
        "Illustrative: Independent panels suggest a fiercely contested two-horse market with Grab across major Java cities.",
      decisionUse:
        "Tracks driver density and rider habit strength in core urban battlegrounds.",
      caveat:
        "GoTo does not audit or publish exact city-by-city market share percentages.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Competitive metric",
      valueStatus: "Not disclosed",
      citeIds: ["goto-fy25-release"],
    },
    {
      term: "FY25 Q4 Run-Rate Adjusted EBITDA",
      shortLabel: "Q4 25 EBITDA",
      plainDefinition:
        "Peak quarterly recurring earnings achieved during the final quarter of FY25.",
      formula: "Q4 2025 Group Adjusted EBITDA",
      workedExample:
        "Illustrative: IDR 672B in Q4 alone annualizes to nearly ~IDR 2.69T before seasonal variance.",
      decisionUse:
        "Indicates exit momentum heading into FY26.",
      caveat:
        "Q4 often reflects holiday travel and dining seasonality across Indonesian metros.",
      companyObservedValue: "IDR 672 billion (all-time quarterly high)",
      companyObservedPeriod: "Q4 2025",
      valueStatus: "Disclosed",
      citeIds: ["goto-fy25-release"],
    },
  ],
  chapters: {
    intro: {
      id: "intro",
      number: "01",
      title: "Green Jackets, Gridlock, and Southeast Asia's Profitable Super-App",
      eyebrow: "Executive Summary",
      lead: "Born from twenty motorbike riders huddled beside Jakarta's traffic jams, Gojek built one of the world's most beloved daily utility apps — and then survived a brutal post-IPO reckoning to emerge leaner, smarter, and solidly cash-generative.",
      paragraphs: [
        {
          text: "If you have ever stood beneath a humid Jakarta overpass at 5:30 p.m., watching rivers of red brake lights stretch to the horizon, you instantly understand why Gojek happened. Cars crawl; two-wheel ojeks dance. When founder Nadiem Makarim digitized those informal neighborhood motorcyclists in 2015, he did far more than copy Uber onto a smaller chassis — he built Indonesia's de facto operating system for urban movement, street food, same-hour deliveries, and cashless payments.",
          kind: "reporting",
          citeIds: ["wiki-gojek"],
        },
        {
          text: "Today, Gojek operates as the flagship On-Demand Services pillar of **PT GoTo Gojek Tokopedia Tbk (IDX: GOTO)**, the public Indonesian conglomerate formed by the historic May 2021 merger of Gojek and e-commerce pioneer Tokopedia. Following a bruising 2022–2023 stock drawdown triggered by heavy subsidies and rising interest rates, GoTo executed one of emerging-market tech's sharpest pivots: selling a 75.01% controlling stake in Tokopedia to TikTok in early 2024 while retaining 24.99% equity, passive e-commerce service fees, and full control over Gojek and GoPay.",
          kind: "disclosed",
          citeIds: ["quartr-goto", "idx-goto", "goto-fy25-release"],
        },
        {
          text: "The payoff stunned skeptics. In March 2026, GoTo reported FY25 net revenue of IDR 18.32 trillion (+15.3% YoY), beat-guidance Adjusted EBITDA of IDR 2.0 trillion (with Gojek's On-Demand Services alone generating a record IDR 1.4 trillion, up 105% YoY), GoPay/Fintech Adjusted EBITDA of IDR 497 billion, IDR 820 billion in TikTok–Tokopedia e-commerce service fees, and positive adjusted free cash flow of IDR 966 billion. This monograph explores how Gojek built that moat — and what risks still shadow its next decade.",
          kind: "disclosed",
          citeIds: ["goto-fy25-release", "jakartaglobe-goto-fy25"],
        },
      ],
      callouts: [
        {
          title: "GoTo corporate structure after 2024",
          body: "PT GoTo Gojek Tokopedia Tbk (IDX: GOTO) owns 100% of Gojek (On-Demand Services) and core GoPay/Fintech units, plus a 24.99% minority stake in TikTok Shop–Tokopedia (75.01% controlled by TikTok).",
          kind: "disclosed",
          citeIds: ["quartr-goto"],
        },
        {
          title: "Why Gojek stands apart globally",
          body: "Western mobility apps chased higher-income sedan rides and struggled with unit margins. Gojek stacked high-frequency motorbike rides, cheap meals, errands, and wallet lending onto one hyper-local archipelagic network.",
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      title: "Twenty Drivers and a Phone Line in South Jakarta",
      eyebrow: "Origin Story · 2010–2015",
      lead: "Before algorithms and smartphones swept Indonesia, Gojek solved an intensely human problem with notebooks, flip phones, and empathy for ojek riders.",
      paragraphs: [
        {
          text: "In 2010, Nadiem Makarim — a young Indonesian management consultant returning from Harvard Business School — relied daily on Jakarta's informal motorbike taxis (ojeks) to dodge brutal rush-hour congestion. Chatting with his regular drivers, Makarim noticed a baffling economic waste: riders spent nearly three-quarters of their day idle, sipping coffee or playing cards at street-corner pangkalan stands waiting for walk-up fares, only to haggle fiercely over unstandardized prices whenever a commuter approached.",
          kind: "reporting",
          citeIds: ["wiki-gojek"],
        },
        {
          text: "Launching Gojek with just 20 ojek drivers and a humble Jakarta call center, Makarim spent four unglamorous years learning the messy reality of urban dispatch — testing courier errands for small boutiques, office documents, and grocery pickups alongside passenger rides. For years, growth remained modest because Indonesia still lacked widespread cheap Android phones and reliable mobile data.",
          kind: "reporting",
          citeIds: ["wiki-gojek"],
        },
        {
          text: "Everything detonated in January 2015. Armed with early backing led by Northstar Group, Gojek launched its first consumer mobile app with transparent per-kilometer fares, instantly onboarding thousands of drivers wearing unmistakable bright green jackets and helmets. Within months, adding GoFood unlocked explosive lunch- and dinner-hour demand from Jakarta's sprawling street-stall (warung) economy — transforming a clever taxi broker into a cultural phenomenon reshaping daily Indonesian life.",
          kind: "reporting",
          citeIds: ["wiki-gojek"],
        },
      ],
      callouts: [
        {
          title: "Solving deadhead time first",
          body: "Gojek's original insight wasn't 'cheaper rides' — it was rescuing hours of unpaid idle time from Indonesia's informal motorbike workforce by pooling rides, food, and parcel errands into one queue.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      title: "War with Grab, Mega-Merger, IPO Hangover, and the TikTok Pivot",
      eyebrow: "Corporate History · 2016–2026",
      lead: "Few public tech companies have ever executed a structural reboot as decisive as GoTo's 2023–2025 transformation.",
      paragraphs: [
        {
          text: "Between 2016 and 2019, Gojek scaled at breakneck velocity. Launching GoPay in 2016 solved cash friction across largely unbanked neighborhoods and earned Indonesia's first unicorn valuation. When Uber surrendered Southeast Asia to Grab in March 2018, Gojek rallied global giants — Google, Tencent, JD.com, and Indonesian conglomerate Astra — pushing aggressively into Vietnam, Thailand, and Singapore. In October 2019, Nadiem Makarim departed to join President Joko Widodo's Cabinet as Minister of Education, passing day-to-day leadership to co-CEOs Kevin Aluwi and Andre Soelistyo.",
          kind: "reporting",
          citeIds: ["wiki-gojek"],
        },
        {
          text: "In May 2021, facing escalating regional competition from Sea Limited's Shopee and Nasdaq-bound Grab, Gojek merged with Tokopedia — Indonesia's cherished homegrown e-commerce marketplace — to create PT GoTo Gojek Tokopedia Tbk. GoTo debuted on the Indonesia Stock Exchange (IDX: GOTO) in April 2022 right as surging global interest rates slammed the door on subsidized tech growth. Shares sank steeply below the IDR 338 IPO price as public investors balked at massive cash burn across three fiercely competitive verticals simultaneously.",
          kind: "reporting",
          citeIds: ["wiki-gojek", "idx-goto", "kr-asia-goto-fy22"],
        },
        {
          text: "Enter Patrick Walujo as Group CEO in mid-2023. Rejecting 'growth at any cost,' Walujo cut overlapping layers, tightened consumer promos, shuttered sub-scale Vietnam operations in September 2024 (Thailand had already been sold in 2021), and orchestrated GoTo's defining masterstroke: selling a 75.01% controlling stake in Tokopedia to TikTok in early 2024 after Indonesian regulators restricted direct social-media shopping. GoTo kept 24.99% equity, deconsolidated e-commerce losses, and locked in recurring service fees.",
          kind: "disclosed",
          citeIds: ["fintechnews-goto-ceo", "quartr-goto", "businesstimes-goto-fy24"],
        },
        {
          text: "The turnaround arrived faster than nearly anyone predicted. FY24 closed with IDR 15.89 trillion net revenue and GoTo's first full-year positive Adjusted EBITDA (IDR 386 billion, capped by Q4's IDR 399 billion). In March 2026 — coinciding with COO/President Hans Patuwo transitioning into Group CEO leadership — GoTo posted FY25 net revenue of IDR 18.32 trillion (+15.3% YoY), record full-year Adjusted EBITDA of IDR 2.0 trillion (Q4: IDR 672 billion), IDR 820 billion in e-commerce fees, and positive adjusted free cash flow of IDR 966 billion.",
          kind: "disclosed",
          citeIds: ["goto-fy24-release", "goto-fy25-release", "jakartaglobe-goto-fy25", "jakartaglobe-goto-ceo"],
        },
      ],
      callouts: [
        {
          title: "Leadership relay",
          body: "Nadiem Makarim (founder, 2010–2019) → Kevin Aluwi & Andre Soelistyo (merger & IPO) → Patrick Walujo (turnaround & TikTok deal, 2023–2025) → Hans Patuwo (scaling profitable ODS/Fintech era).",
          kind: "reporting",
          citeIds: ["wiki-gojek", "fintechnews-goto-ceo", "jakartaglobe-goto-ceo"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      title: "One App, Three Daily Habits: Ride, Eat, Pay",
      eyebrow: "Product & Ecosystem",
      lead: "While Western apps fought over occasional airport trips, Gojek wired itself into breakfast, commuting, parcel drops, and bill pay.",
      paragraphs: [
        {
          text: "Gojek's product brilliance rests on **multi-sided asset reuse**. A single driver wearing a green jacket and carrying a thermal delivery bag earns continuously from dawn to midnight: taking a student to university via GoRide at 7:30 a.m., ferrying office documents via GoSend at 10:30 a.m., picking up nasi goreng via GoFood at 12:45 p.m., and dropping commuters back home at 6:00 p.m. Every added service raises driver utilization and reduces customer-acquisition cost across the entire platform.",
          kind: "analysis",
        },
        {
          text: "Over 2023–2025, GoTo sharpened product segmentation to widen its funnel without torching margins. Affordable 'Hemat' tiers (GoRide Hemat, GoFood Hemat) captured highly price-sensitive Indonesian commuters and suburban families via batched routes and lean commissions, while standard and comfort tiers served urban professionals and corporate accounts in Jakarta and Singapore. That barbell strategy protected volume against budget entrants while letting average margins climb.",
          kind: "reporting",
          citeIds: ["goto-fy25-release"],
        },
        {
          text: "Meanwhile, GoPay graduated from an embedded checkout button into its own lightweight standalone app, reaching millions of Indonesian consumers who might not hail a ride every day but urgently want instant QRIS merchant payments, cheap bank transfers, utility bill pay, and transparent GoPayLater credit limits. Keeping GoPay both inside Gojek and standalone maximized total ecosystem reach while preserving seamless single-account identity.",
          kind: "reporting",
          citeIds: ["goto-fy25-release", "wiki-gojek"],
        },
        {
          text: "Gojek's merchant tooling also transformed small Indonesian commerce. Hundreds of thousands of informal warungs and neighborhood bakeries gained digital storefronts, instant courier dispatch via GoSend, and verifiable transaction histories — helping micro-entrepreneurs qualify for formal working capital previously unreachable without collateral.",
          kind: "reporting",
          citeIds: ["wiki-gojek"],
        },
      ],
      callouts: [
        {
          title: "Signature innovation: the Hemat barbell",
          body: "Instead of cutting headline prices for everyone via unsustainable vouchers, Gojek separated ultra-budget batched options ('Hemat') from premium/instant options — expanding active users while lifting unit profits.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      title: "How Shedding E-Commerce Losses Revealed a Profit Engine",
      eyebrow: "Business Model & Unit Economics",
      lead: "For years, Tokopedia's brutal parcel-subsidy wars masked just how resilient Gojek and GoPay could become once disciplined.",
      paragraphs: [
        {
          text: "Post-2024 GoTo operates on three crisp, mutually reinforcing cash pillars. First, **On-Demand Services (Gojek)** captures ride/delivery commissions, consumer platform fees, and restaurant advertising/promotions — generating a record IDR 1.4 trillion in FY25 Adjusted EBITDA (+105% YoY). Second, **Financial Technology (GoPay / GoTo Financial)** monetizes payment interchange, digital transfers, and rapidly scaling consumer credit — delivering IDR 497 billion in FY25 Adjusted EBITDA. Third, **E-Commerce Service Fees** collected passively from TikTok Shop–Tokopedia contributed IDR 820 billion directly toward FY25 bottom-line leverage.",
          kind: "disclosed",
          citeIds: ["goto-fy25-release"],
        },
        {
          text: "Look at the four-year net revenue progression: IDR 11.35 trillion (FY22) → IDR 14.79 trillion (FY23) → IDR 15.89 trillion (FY24, post-Tokopedia deconsolidation) → IDR 18.32 trillion (FY25, +15.3% YoY). Far more telling was the profitability inflection underneath: GoTo flipped from massive historic losses to positive Adjusted EBITDA of IDR 386 billion in FY24 and IDR 2.0 trillion in FY25 — punctuated by an all-time quarterly high of IDR 672 billion in Q4 2025 and positive full-year adjusted free cash flow of IDR 966 billion.",
          kind: "disclosed",
          citeIds: ["stockanalysis-goto", "goto-fy24-release", "goto-fy25-release", "jakartaglobe-goto-fy25"],
        },
        {
          text: "Notice the critical financial trade-off emerging inside GoPay's growth: lending carries credit risk. As consumer loan portfolios scale rapidly across Indonesian households, recurring fintech margins depend not merely on loan origination volume, but on disciplined underwriting, manageable non-performing loan ratios, and compliance with evolving OJK regulatory rate caps. Using real-world ride and meal behavioral frequency gives GoTo an informational edge — yet macroeconomic downturns test every credit model.",
          kind: "analysis",
          citeIds: ["goto-fy25-release"],
        },
      ],
      callouts: [
        {
          title: "FY25 headline scorecard (IDX: GOTO)",
          body: "Net revenue: IDR 18.32T · Adjusted EBITDA: IDR 2.0T (Q4: IDR 672B) · ODS (Gojek): IDR 1.4T · Fintech (GoPay): IDR 497B · E-commerce fees: IDR 820B · Adjusted FCF: IDR 966B.",
          kind: "disclosed",
          citeIds: ["goto-fy25-release", "jakartaglobe-goto-fy25"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      title: "Why Knowing When to Retreat Saved the Kingdom",
      eyebrow: "Strategy & Competition",
      lead: "Comparing Gojek with Ola reveals an extraordinary divergence: both fought global giants fiercely, yet GoTo relentlessly pruned weak flanks before debt could overwhelm the core.",
      paragraphs: [
        {
          text: "Southeast Asia's mobility chessboard pits GoTo squarely against Singapore-based Grab (NASDAQ: GRAB), a larger pan-ASEAN operator commanding stronger market positions in Malaysia, Thailand, Vietnam, and the Philippines. Rather than bleeding cash indefinitely chasing #2 status across six nations, GoTo made two humbling yet brilliant retreats: exiting Thailand in 2021 and Vietnam in September 2024 to concentrate 100% of operational energy on Indonesia (Southeast Asia's largest economy) and Singapore.",
          kind: "reporting",
          citeIds: ["wiki-gojek", "goto-fy25-release"],
        },
        {
          text: "The 2024 TikTok–Tokopedia transaction followed the exact same strategic maturity. Fighting both Shopee and ByteDance's deep pockets in Indonesian e-commerce risked draining GoTo's cash balance to zero. By handing 75.01% control to TikTok while locking in 24.99% equity, ongoing fee income (IDR 820 billion in FY25), and privileged GoPay/logistics ecosystem hooks, GoTo turned a mortal competitor into a major commercial partner.",
          kind: "analysis",
          citeIds: ["quartr-goto", "goto-fy25-release"],
        },
        {
          text: "Going forward, GoTo's strategic debate centers on defense vs. independence. Rumors periodically surface across regional press about potential broader consolidation between Grab and GoTo — yet GoTo's standalone FY25 cash generation (IDR 966B adjusted FCF) dramatically strengthens management's hand to stand alone, compound GoPay lending, and defend Indonesia on its own terms.",
          kind: "analysis",
          citeIds: ["goto-fy25-release"],
        },
      ],
      callouts: [
        {
          title: "Strategic discipline beats vanity flags",
          body: "Planting flags in five countries looks exciting in pitch decks; dominating your 280-million-person home market profitably keeps you sovereign in public markets.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pmAnalysis",
      number: "08",
      title: "Product Lessons from Jakarta's Everyday Super-App",
      eyebrow: "Product Management Analysis",
      lead: "Gojek proves that true super-apps aren't built by cramming random icons onto one home screen — they emerge from reusing one physical fleet and one trusted wallet across daily habits.",
      paragraphs: [
        {
          text: "Lesson one: **build a wallet only when you own high-frequency habits first**. GoPay didn't succeed because of shiny UI; it succeeded because millions of riders already used Gojek twice a day to cross Jakarta and buy lunch. Habit frequency solved wallet cold-start effortlessly.",
          kind: "analysis",
        },
        {
          text: "Lesson two: **segment price tiers instead of spraying blanket coupons**. Blanket promo codes subsidize rich commuters who would gladly pay full price. Introducing structured 'Hemat' budget products lets cost-sensitive users opt into slight wait/batching trade-offs while protecting peak margin integrity.",
          kind: "analysis",
        },
        {
          text: "Lesson three: **prune feature sprawl ruthlessly when markets tighten**. In 2018, Gojek famously bundled everything from beauty therapists to house cleaning inside 'GoLife.' Closing low-frequency side apps kept engineering quality high on the core trio that actually drives profit: rides, food, and fintech.",
          kind: "analysis",
        },
        {
          text: "Lesson four: **let ecosystems breathe via focused companion apps**. Spinning GoPay into a standalone lightweight app alongside its deep Gojek integration unlocked non-rider financial customers across Indonesia without bloating the primary dispatch interface.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "The true super-app test",
          body: "Does adding Service B meaningfully increase retention or driver utilization for Service A? GoRide + GoFood + GoSend + GoPay passed decisively; random lifestyle experiments didn't.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      title: "IPO Pain, Driver Protests, and Fintech Credit Cycles",
      eyebrow: "Criticism & Controversies",
      lead: "GoTo's impressive 2025 earnings rebound arrived only after painful losses for early public investors and ongoing scrutiny of Indonesia's gig economy.",
      paragraphs: [
        {
          text: "Retail and institutional investors who bought GoTo's April 2022 IDX IPO at IDR 338/share endured steep equity losses as global rates rose and FY23 statutory accounting absorbed colossal non-cash goodwill impairments on past acquisitions. Critics argued GoTo came to market priced for peak-era perfection while still deep inside subsidy warfare.",
          kind: "reporting",
          citeIds: ["stockanalysis-goto", "idx-goto"],
        },
        {
          text: "On Jakarta's streets, ojek driver associations have repeatedly demonstrated over falling per-trip payouts, shifting algorithmic incentives, platform fee deductions, and classification as independent partners lacking formal health or pension guarantees. Balancing affordable fares for Indonesian commuters against dignified daily incomes for millions of green-jacketed riders remains an unresolved political tightrope.",
          kind: "reporting",
          citeIds: ["wiki-gojek"],
        },
        {
          text: "Finally, analysts scrutinize GoTo's accelerating shift into consumer lending via GoPayLater and cash loans. Credit-driven profits look wonderfully clean during benign macro periods, but require conservative provisioning and strict regulatory compliance to avoid sharp write-off spikes if Indonesian consumer stress increases.",
          kind: "analysis",
          citeIds: ["goto-fy25-release"],
        },
      ],
      callouts: [
        {
          title: "Management's response on profitability & drivers",
          body: "GoTo points to full-year positive Adjusted EBITDA (IDR 2.0T), adjusted FCF (IDR 966B), ongoing EV/rental cost-savings programs for drivers, and compliance with Ministry of Transportation tariff rules.",
          kind: "disclosed",
          citeIds: ["goto-fy25-release"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      title: "Self-Funding Champion Entering a New Leadership Era",
      eyebrow: "Present Status & Outlook",
      lead: "Entering 2027, Gojek and parent GoTo have crossed the rarest bridge in emerging-market tech: graduating from cash-burning story stock to self-funding profitable operator.",
      paragraphs: [
        {
          text: "With FY25 delivering IDR 18.32 trillion net revenue, a record IDR 2.0 trillion Adjusted EBITDA, and IDR 966 billion in adjusted free cash flow, GoTo no longer relies on venture bailouts to defend Indonesia. Under incoming leadership transitioning from Patrick Walujo to Hans Patuwo, management enters its next phase with both a fortified balance sheet and cleaner corporate structure.",
          kind: "disclosed",
          citeIds: ["goto-fy25-release", "jakartaglobe-goto-ceo"],
        },
        {
          text: "Three strategic questions define Gojek's trajectory through 2027–2030: can GoPay scale consumer credit safely while maintaining low delinquency rates; can Gojek widen its Indonesian lead over Grab and ShopeeFood without re-igniting destructive promo wars; and what long-term value will GoTo's 24.99% minority stake in TikTok Shop–Tokopedia yield inside a rapidly shifting Southeast Asian e-commerce landscape?",
          kind: "analysis",
          citeIds: ["goto-fy25-release", "quartr-goto"],
        },
        {
          text: "Whatever unfolds in IDX share trading or boardroom negotiations, Gojek's place in global mobility history is already secure. Starting with twenty phones in Jakarta gridlock, it proved that emerging-market super-apps do not merely imitate Silicon Valley — when grounded in local street reality, they invent an entirely different, deeper way for cities to move, eat, and transact.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Key unknowns heading into 2027",
          body: "Audited FY26 net revenue/EBITDA durability, credit-loss ratios inside GoPay's growing consumer loan portfolio, and any potential M&A or strategic alignment moves with regional peer Grab remain open questions.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "How Indonesian commuters, ojek drivers, merchants, and IDX investors view Gojek",
    note: "Synthesized recurring stakeholder perspectives reflecting public filings, Indonesian news coverage, and daily urban usage.",
    items: [
      {
        role: "Daily Jakarta commuter",
        dateContext: "2023–2026",
        summary:
          "Many Indonesians regard Gojek and GoPay as indispensable daily utilities — comparing Hemat prices against Grab side by side while praising GoFood speed and QRIS convenience across nearly every neighborhood stall.",
        citeIds: ["wiki-gojek", "goto-fy25-release"],
      },
      {
        role: "Green-jacketed ojek driver-partner",
        dateContext: "2022–2026",
        summary:
          "Drivers value the steady stream of combined ride, meal, and parcel gigs plus instant GoPay payouts, yet continue voicing frustration over rising fuel/maintenance expenses, competitive tariff floors, and algorithmic bonus shifts.",
        citeIds: ["wiki-gojek"],
      },
      {
        role: "Local restaurant / warung owner",
        dateContext: "2023–2026",
        summary:
          "Small food merchants rely heavily on GoFood traffic and QRIS cashless settlements to reach office workers, while carefully weighing platform commission rates and paid ad visibility against thin meal margins.",
        citeIds: ["wiki-gojek"],
      },
      {
        role: "IDX public-market analyst",
        dateContext: "2024–2026",
        summary:
          "Analysts applauded the TikTok–Tokopedia deal and FY25's IDR 2.0T Adjusted EBITDA beat as pivotal turnaround proof, while watching Fintech lending credit quality and ongoing Grab rivalry closely.",
        citeIds: ["goto-fy25-release", "jakartaglobe-goto-fy25"],
      },
    ],
  },
  sources: [
    {
      id: "goto-fy25-release",
      title: "GoTo Reports Full-Year 2025 Financial Results — Record Rp2 Trillion Adjusted EBITDA",
      publisher: "PT GoTo Gojek Tokopedia Tbk Newsroom",
      url: "https://www.gotocompany.com/news",
      publishedDate: "2026-03-11",
      accessedDate: "2026-12-26",
      type: "Official company release",
      note: "Reports FY25 Adjusted EBITDA Rp2T (Q4 Rp672B), ODS Rp1.4T (+105% YoY), Fintech Rp497B, e-commerce fees Rp820B, adjusted FCF Rp966B.",
    },
    {
      id: "goto-fy24-release",
      title: "GoTo Full-Year 2024 Financial Results — Rp386B Positive Adjusted EBITDA",
      publisher: "PT GoTo Gojek Tokopedia Tbk Newsroom",
      url: "https://www.gotocompany.com/",
      publishedDate: "2025-03",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "jakartaglobe-goto-fy25",
      title: "GoTo FY2025 net revenue rises 15.27% to Rp18.32 trillion",
      publisher: "Jakarta Globe",
      url: "https://jakartaglobe.id/",
      publishedDate: "2026-03",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "jakartaglobe-goto-ceo",
      title: "GoTo leadership transition from Patrick Walujo to Hans Patuwo",
      publisher: "Jakarta Globe",
      url: "https://jakartaglobe.id/business",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "quartr-goto",
      title: "GoTo–TikTok Shop 75.01% Tokopedia acquisition overview",
      publisher: "Quartr",
      url: "https://quartr.com/",
      publishedDate: "2024",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "idx-goto",
      title: "PT GoTo Gojek Tokopedia Tbk (GOTO) — Indonesia Stock Exchange profile",
      publisher: "Indonesia Stock Exchange (IDX)",
      url: "https://www.idx.co.id/",
      publishedDate: "2024–2026",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
    },
    {
      id: "stockanalysis-goto",
      title: "IDX: GOTO Annual Revenue History (FY21–FY25)",
      publisher: "StockAnalysis",
      url: "https://stockanalysis.com/",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "idnfin-goto-fy24",
      title: "GoTo FY2024 net revenue reaches Rp15.89 trillion",
      publisher: "IDN Financials",
      url: "https://www.idnfinancials.com/",
      publishedDate: "2025-03",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "businesstimes-goto-fy24",
      title: "GoTo narrows losses sharply post-Tokopedia deconsolidation",
      publisher: "The Business Times",
      url: "https://www.businesstimes.com.sg/",
      publishedDate: "2025-03",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "kr-asia-goto-fy22",
      title: "GoTo FY2022 full-year revenue reaches IDR 11.35 trillion",
      publisher: "KrASIA",
      url: "https://kr-asia.com/",
      publishedDate: "2023-03",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "fintechnews-goto-ceo",
      title: "GoTo appoints Patrick Walujo as CEO",
      publisher: "Fintech News Indonesia",
      url: "https://fintechnews.id/",
      publishedDate: "2023-06",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "wiki-gojek",
      title: "Gojek — Corporate history & super-app overview",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Gojek",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
  ],
  imageCredits: [
    {
      asset: "3D planetary sphere & orbital parameters",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Procedural Three.js canvas geometry — no external hotlinked imagery.",
    },
    {
      asset: "Marketplace flow, money flow & FY22–FY25 net revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited IDX/GoTo disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
