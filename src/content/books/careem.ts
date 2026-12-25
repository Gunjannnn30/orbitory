import type { CompanyBook } from "../types";

export const careemBook: CompanyBook = {
  slug: "careem",
  name: "Careem",
  editionNumber: "Story 10",
  siblingBookSlug: "uber",
  siblingBookNote:
    "Uber acquired Careem in 2019–2020 and retained Careem's ride-hailing unit while spinning out the Super App JV with e& in 2023. Read Uber's parent story in this system.",
  subtitle:
    "From Dubai's first homegrown tech unicorn to a historic $3.1B Uber exit — and an extraordinary two-company Super App ownership twist",
  parentRelationship:
    "Dual-entity corporate structure operating under one unified consumer app brand: (1) **Careem Rides** (core ride-hailing) remained **100% wholly owned by Uber Technologies, Inc. (NYSE: UBER)** following Uber's $3.1B acquisition (announced March 2019; closed January 2020). (2) **Careem Technologies Holding Ltd.** (the Super App covering food delivery, Quik groceries, Careem Pay, and partner services) was spun out in 2023 when UAE telecom giant **e& (Emirates Telecommunications Group)** invested **$400M for a 50.03% majority stake**. In June–July 2026, e& sold a **12.50% stake back to Uber for $100M cash**, reducing e&'s ownership to **37.53%** and restoring Uber's majority holding (~62%+) in Careem Technologies (with reciprocal 2031–2032 put/call options).",
  currentStatus:
    "Split JV / Subsidiary (Uber majority in both Rides [100%] & Super App [~62%+]; e& holds 37.53% of Super App since Jul 2026)",
  founded: "July 2012 in Dubai, United Arab Emirates",
  founders: ["Mudassir Sheikha", "Magnus Olsson", "Abdulla Elyas (joined 2015 via Enwani acquisition)"],
  headquarters: "Dubai, United Arab Emirates",
  geographies:
    "Core Middle East, North Africa & South Asia (MENASA) hubs spanning UAE (Dubai, Abu Dhabi), Saudi Arabia, Jordan (Amman), Egypt, Pakistan, Qatar, Kuwait, Bahrain, Morocco, and Iraq — historically active across 70–100+ cities across the region.",
  primaryOffering:
    "One unified 'Everything App' pairing Careem Rides (Hala Taxi, Comfort, Executive, Bike, City-to-City) with Careem Food, Quik ultra-fast grocery delivery, Careem Pay (digital wallet, international remittances, bill pay), DineOut, home cleaning/laundry partners, and the sticky Careem Plus membership (~50% UAE MAU penetration).",
  oneMinuteSummary:
    "Careem started in July 2012 when former McKinsey consultants Mudassir Sheikha and Magnus Olsson quit corporate life to solve unreliable corporate car service in Dubai — later joined by Saudi entrepreneur Abdulla Elyas in 2015. By localizing fiercely for MENASA realities (street-address gaps via pins, cash collections, Arabic support, women-friendly features, and licensed Dubai Hala Taxi partnerships), Careem became the region's first tech unicorn and held its ground against Uber. In March 2019, Uber struck a landmark $3.1B acquisition ($1.4B cash + $1.7B convertible notes; closed January 2020) — preserving Careem's independent brand and leadership. In December 2023, Careem split into two sister entities so telecom giant e& could invest $400M for a 50.03% stake in Careem Technologies (the Super App: Food, Quik, Pay, Plus) while Uber retained 100% of Careem Rides. Anchored by Careem Plus (~50% MAU penetration in the UAE) and break-even food hubs in Dubai and Amman, Careem Technologies kept scaling rapidly — until June–July 2026, when e& sold 12.50% back to Uber for $100M cash (trimming e& to 37.53% and restoring Uber's majority control across the Super App too).",
  readingTimeMinutes: 29,
  visual: {
    orbitIndex: 10,
    orbitRadius: 45.2,
    planetSize: 1.38,
    orbitSpeed: 0.010,
    startAngle: 5.65,
    color: "#10b981",
    secondaryColor: "#065f46",
    tagline: "MENASA's pioneering unicorn, $3.1B Uber acquisition, and evolving e& Super App JV.",
    regionLabel: "MENASA (Dubai HQ · 10+ countries)",
    foundingYear: 2012,
    parentNote: "Uber (Rides 100% & Super App ~62%+) · e& (37.53%)",
  },
  flowDiagram: {
    title: "How Careem seamlessly unites Uber-owned Rides with the e&/Uber Super App",
    caption:
      "Orbitory-created original diagram illustrating one unified consumer app powered by two legal entities behind the scenes.",
    nodes: [
      {
        role: "Customer",
        summary: "Residents and travelers in Dubai, Riyadh, Amman, Cairo, and Karachi using one Everything App.",
        steps: [
          "Subscribes to Careem Plus (~AED 19–20/mo or ~$5) for free food/grocery delivery and ride cashback",
          "Hails a Hala Taxi or Careem Comfort car, orders dinner/Quik groceries, or remits money home via Careem Pay",
          "Experiences one unified wallet, map pin, and login across every service seamlessly",
        ],
      },
      {
        role: "Platform",
        summary: "Careem Rides (100% Uber) and Careem Technologies (Uber majority + e& 37.53%) share front-end real estate.",
        steps: [
          "Careem Rides dispatches licensed taxis, limos, and private cars across 90M+ annual rides",
          "Careem Technologies routes Food, 15-minute Quik dark-store groceries, and third-party partner services",
          "Careem Pay handles card-to-card remittances, bill payments, and seamless cross-vertical checkout",
        ],
      },
      {
        role: "Merchant",
        summary: "Restaurants, dark stores, municipal taxi authorities (e.g., Dubai RTA Hala), and home-service partners.",
        steps: [
          "Dubai's Roads & Transport Authority (RTA) integrates licensed Hala Taxis straight into Careem",
          "Local restaurants, DineOut venues, and Quik fulfillment centers serve hungry Careem Plus subscribers",
          "Partner services (cleaning, laundry, pharmacy, bike rental) plug in asset-light via mini-apps",
        ],
      },
      {
        role: "Courier",
        summary: "Careem 'Captains' driving taxis/sedans (Rides) or motorbikes delivering meals and groceries (Super App).",
        steps: [
          "Referred to proudly as 'Captains' since Careem's founding — driving cars, taxis, or delivery bikes",
          "Accepts cash or digital card trips with localized Arabic/English support and route guidance",
          "Earns trip fares, delivery fees, bonuses, and tips across high-density Gulf and Levant hubs",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Careem's dual-entity architecture",
    caption:
      "Orbitory-created original diagram separating Uber's Careem Rides entity from Careem Technologies (Super App JV).",
    steps: [
      {
        actor: "Customer",
        action: "Pays rides, meals, subscriptions & remittances",
        detail:
          "Ride fares (settled to Careem Rides) alongside Food/Quik baskets, Careem Plus monthly subscriptions (~$5/mo), and FX remittance fees (settled to Careem Technologies).",
      },
      {
        actor: "Careem Rides (100% Uber)",
        action: "Captures mobility take rate",
        detail:
          "Retains ride-hailing commissions and booking fees (consolidated straight into Uber's Mobility segment), paying net earnings to Captains and Hala Taxi fleet operators.",
      },
      {
        actor: "Careem Technologies (Super App)",
        action: "Monetizes multi-vertical commerce & fintech",
        detail:
          "Generates merchant commissions, delivery fees, ads, remittances, and Careem Plus subscriptions. Subsequent H1 public disclosures cited ~AED 884M (~$241M, +20% YoY) revenue while investing heavily for growth.",
      },
      {
        actor: "Corporate Parents (Uber & e&)",
        action: "Hold split equity & 2031–32 options",
        detail:
          "Dec 2023: e& invested $400M for 50.03% of Careem Technologies. Jun–Jul 2026: e& sold 12.50% back to Uber for $100M cash (implying an $800M valuation on the slice), leaving e& at 37.53% and Uber in majority control with reciprocal 2031–2032 put/call options.",
      },
    ],
    definitionsNote:
      "Crucial ownership precision: Careem is NOT a standalone public company. Careem Rides financials are folded inside Uber's NYSE: UBER Mobility disclosures; Careem Technologies metrics appear selectively inside e& annual reports and corporate press updates — full annual consolidated Careem P&L is not publicly disclosed.",
  },
  timeline: [
    {
      date: "2012-07",
      title: "Mudassir Sheikha and Magnus Olsson found Careem in Dubai",
      summary:
        "Two former McKinsey consultants launched Careem in Dubai initially as a reliable corporate chauffeur-booking website before pivoting swiftly into on-demand mobile ride-hailing across the Middle East.",
      category: "Origin",
      citeIds: ["wiki-careem", "careem-about"],
    },
    {
      date: "2013–2014",
      title: "Regional expansion into Saudi Arabia, Qatar, and Jordan",
      summary:
        "Tailoring dispatch for Gulf cities lacking standardized street addresses via map pins and WhatsApp-friendly customer care, Careem expanded aggressively into Riyadh, Jeddah, Doha, and Amman — outpacing slower early entrants.",
      category: "Market",
      citeIds: ["wiki-careem", "arageek-careem"],
    },
    {
      date: "2015",
      title: "Acquires Enwani; Abdulla Elyas becomes third co-founder",
      summary:
        "Careem bought Saudi location-addressing startup Enwani to tackle complex street mapping inside the Kingdom, welcoming Enwani founder Abdulla Elyas as Careem's third co-founder.",
      category: "Acquisition",
      citeIds: ["wiki-careem", "wamda-enwani"],
    },
    {
      date: "2016",
      title: "Rakuten & STC back Careem; MENASA's first unicorn",
      summary:
        "Major strategic investments from Rakuten, STC, and later DiDi lifted Careem past a $1B valuation — making it the Middle East's first celebrated homegrown tech unicorn and inspiring a generation of regional founders.",
      category: "Funding & Listing",
      citeIds: ["arageek-careem", "careem-about"],
    },
    {
      date: "2019-03",
      title: "Uber agrees to acquire Careem for $3.1 billion",
      summary:
        "In the Middle East's largest tech exit ever at the time, Uber agreed to buy Careem for $3.1B — structured as $1.4B cash plus $1.7B in convertible notes — pledging to keep Careem's independent brand, app, and leadership intact.",
      category: "Acquisition",
      citeIds: ["careem-about", "arageek-careem", "wiki-careem"],
    },
    {
      date: "2019–2020",
      title: "Hala Taxi JV launches in Dubai; Uber acquisition closes Jan 2020",
      summary:
        "Careem partnered with Dubai's Roads & Transport Authority (RTA) to launch Hala e-hailing for public taxis, and Uber officially closed its $3.1B acquisition in January 2020 following multi-country antitrust reviews.",
      category: "Acquisition",
      citeIds: ["careem-about", "wiki-careem"],
    },
    {
      date: "2020–2022",
      title: "Pivots from rides into the Careem 'Everything App'",
      summary:
        "During and after COVID-19, Mudassir Sheikha reorganized Careem around a multi-vertical Super App uniting Food delivery, Quik ultra-fast groceries, Careem Pay digital wallet/remittances, Careem Plus subscription, and partner services.",
      category: "Product",
      citeIds: ["appscrip-careem", "substack-careem"],
    },
    {
      date: "2023-12",
      title: "e& invests $400M for 50.03% stake in Careem Super App spinout",
      summary:
        "Restructuring Careem into two legal sisters, UAE telecom giant e& (formerly Etisalat) completed a $400M cash investment taking 50.03% majority control of Careem Technologies (the Super App), while Uber kept 100% of Careem Rides.",
      category: "Funding & Listing",
      citeIds: ["eand-careem-400m", "phocuswire-careem", "lucidity-careem"],
    },
    {
      date: "2024",
      title: "Careem Plus hits ~50% UAE MAU; Food breaks even in Dubai & Amman",
      summary:
        "Backed by e&'s ecosystem and telecom distribution, Careem Technologies reported surging GTV momentum (~92% YoY cited in performance cycles), Careem Plus reached ~50% penetration among UAE monthly active users, and Food hit standalone breakeven in Dubai and Amman.",
      category: "Product",
      citeIds: ["xtrafood-careem", "substack-careem", "appscrip-careem"],
    },
    {
      date: "2026-06",
      title: "e& sells 12.50% of Careem Technologies back to Uber for $100M",
      summary:
        "Signed in June 2026 (completed July 2026), e& divested a 12.50% stake in Careem Technologies to Uber for $100M cash — lowering e&'s holding from 50.03% to 37.53%, restoring Uber's majority stake (~62%+), and setting reciprocal 2031–2032 put/call options.",
      category: "Acquisition",
      citeIds: ["eand-careem-125pct", "forbesme-careem-2026", "multiples-careem"],
    },
  ],
  growthSeries: {
    title: "Careem landmark corporate valuations & disclosed stake values (USD million)",
    subtitle:
      "Because Careem is privately consolidated under Uber and e& without an unbroken multi-year public revenue series, this chart tracks verified transaction-implied headline valuations across Careem's three landmark corporate deals.",
    currency: "USD million",
    unit: "million",
    periodNote: "Selected landmark equity transactions (2019–2026)",
    sourceNote: "Uber/Careem 2019–2020 acquisition terms, e& Dec 2023 ($400M for 50.03%), and e& Jun 2026 ($100M for 12.50%).",
    citeIds: ["careem-about", "eand-careem-400m", "eand-careem-125pct"],
    primaryLabel: "Implied 100% Equity Value ($ million)",
    primaryPoints: [
      { period: "2019 (Full Co.)", value: 3100 },
      { period: "2023 (Super App JV)", value: 800 },
      { period: "2026 (Super App Slice)", value: 800 },
    ],
    caveat:
      "Crucial apple-to-oranges distinction: The 2019 $3.1B bar covers ALL of Careem (including its core ride-hailing business). The 2023 and 2026 ~$800M implied figures cover ONLY Careem Technologies (the Super App spinout — excluding 100% Uber-owned Careem Rides). Both $400M for 50.03% (2023) and $100M for 12.50% (2026) imply ~$800M flat equity valuation on the Super App unit while it invested for growth.",
  },
  strategicBets: [
    {
      title: "Hyper-localizing MENASA (pins, cash, Arabic care & 'Captains')",
      when: "2012–2018",
      bet: "Out-empathize Silicon Valley by replacing 'drivers' with respectful 'Captains,' acquiring Enwani to solve missing Saudi street addresses, accepting cash early, and staffing local Arabic/Urdu call centers.",
      whyItMadeSense:
        "Gulf and Levant consumers expected warm hospitality, reliable pin-drop navigation without numbered buildings, and flexible cash/card support — traits global templates routinely mishandled.",
      outcome:
        "Made Careem the region's most trusted local tech brand and built sufficient defensibility in Saudi Arabia, UAE, Jordan, and Pakistan to force a $3.1B buyout from Uber.",
      tradeoff:
        "Localized operations across 10+ fragmented regulatory regimes and currencies added higher overhead than a uniform single-region playbook.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-careem", "wamda-enwani", "careem-about"],
    },
    {
      title: "Partnering with public taxis via Dubai RTA's Hala joint venture",
      when: "2019–Present",
      bet: "Instead of fighting Dubai's heavily regulated municipal taxi fleet, integrate every licensed public taxi directly into the Careem app as 'Hala Taxi.'",
      whyItMadeSense:
        "Dubai strictly limits private ride-hailing price competition against government-backed cabs. Embracing public taxis unlocked immediate thousands-car liquidity with guaranteed municipal goodwill.",
      outcome:
        "Turned Hala into Dubai's fastest, most reliable default hail option — anchoring Careem's ride-hailing dominance even after Uber's acquisition.",
      tradeoff:
        "Shares economics with municipal transit authorities and operates under regulated meter/fare frameworks.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-careem", "arageek-careem"],
    },
    {
      title: "Selling to Uber ($3.1B) while preserving independent brand & autonomy",
      when: "2019–2020",
      bet: "Accept Uber's $3.1B offer ($1.4B cash + $1.7B convertible notes) rather than burning hundreds of millions more in a protracted regional subsidy war.",
      whyItMadeSense:
        "Delivered a historic return for Middle Eastern founders and VCs while sparing Uber from endless attrition across Saudi Arabia, Egypt, and Pakistan.",
      outcome:
        "Careem avoided being absorbed and erased — keeping its green branding, Dubai headquarters, and Mudassir Sheikha's leadership to launch an entire second act as a Super App.",
      tradeoff:
        "Surrendered standalone independence and tied Careem Rides' capital allocation to Uber's global Wall Street profitability targets.",
      analysisLabel: "Observed outcome",
      citeIds: ["careem-about", "arageek-careem"],
    },
    {
      title: "Spinning out the Super App JV with e& ($400M) — then rebalancing to Uber (2026)",
      when: "2023–2026",
      bet: "Carve non-ride verticals into Careem Technologies so telecom operator e& could bankroll aggressive Super App growth ($400M for 50.03%), while Uber stayed focused on profitable mobility.",
      whyItMadeSense:
        "Uber didn't want Middle East grocery and remittance losses weighing on its 2023–2024 S&P 500 push; e& desperately wanted a fast-growing digital consumer app ecosystem to move beyond legacy telecom pipes.",
      outcome:
        "Funded rapid scaling of Careem Food, Quik, Careem Pay, and Careem Plus (~50% UAE MAU). In June–July 2026, e& trimmed back to 37.53% via a $100M sale to Uber — implying flat ~$800M valuation on the slice while restoring Uber's unified majority control.",
      tradeoff:
        "Flat implied valuation between December 2023 and June 2026 underscored how fiercely expensive Middle East food, grocery, and fintech competition remains against Talabat, Deliveroo, and Noon.",
      analysisLabel: "Mixed outcome",
      citeIds: ["eand-careem-400m", "eand-careem-125pct", "tbreak-careem", "forbesme-careem-2026"],
    },
  ],
  criticisms: [
    {
      theme: "Fierce Super App cash burn & flat 2023→2026 implied equity mark",
      period: "Ongoing",
      summary:
        "While Careem Plus gained impressive UAE traction and food hubs like Dubai and Amman reached breakeven, Careem Technologies continued running growth-focused operating losses against deeply funded regional rivals (Talabat, Noon Food/Minutes, Deliveroo, Keeta). e&'s June 2026 $100M sale of a 12.50% slice implied roughly the same ~$800M valuation paid in December 2023.",
      companyResponse:
        "Careem highlights surging GTV growth, 20%+ reported H1 Super App revenue gains (~AED 884M), rapid Careem Pay adoption, and renewed platform synergies under Uber's restored majority ownership.",
      citeIds: ["eand-careem-125pct", "tbreak-careem", "xtrafood-careem"],
    },
    {
      theme: "Antitrust scrutiny & reduced mobility rivalry post-Uber merger",
      period: "Both",
      summary:
        "Regulators in Egypt, Jordan, Pakistan, and Saudi Arabia initially delayed closing Uber's $3.1B acquisition out of concern that combining the #1 and #2 regional apps would curb fare competition and hurt drivers — imposing multi-year price-cap, data-separation, and antitrust remedies.",
      companyResponse:
        "Uber and Careem complied with all regional antitrust commitments while arguing that combined innovation unlocked Hala Taxi partnerships and accelerated regional startup investment; meanwhile, aggressive new entrants like inDrive, Bolt, and Yango intensified competition anyway.",
      citeIds: ["careem-about", "wiki-careem"],
    },
    {
      theme: "Captain earnings volatility & Gulf courier labor scrutiny",
      period: "Both",
      summary:
        "Across lower-income MENASA markets (Egypt, Pakistan, Jordan) and high-cost Gulf cities (Dubai, Riyadh), ride Captains and motorbike delivery riders periodically voiced complaints over rising fuel costs, heat-stress conditions, dynamic commission structures, and third-party fleet agency deductions.",
      companyResponse:
        "Careem emphasizes transparent earnings tools, Captain welfare programs, safety features, and heat-safety rest initiatives across Gulf summer months.",
      citeIds: ["wiki-careem"],
    },
    {
      theme: "Opaque standalone financial disclosures under Uber & e&",
      period: "Ongoing",
      summary:
        "Because Careem Rides is folded inside Uber's consolidated Mobility numbers and Careem Technologies is partially disclosed through e& updates, external analysts lack full audited annual net income, churn, and vertical-by-vertical margin visibility.",
      companyResponse:
        "Selective operational milestones (e.g., 90M+ annual ride trips, UAE Careem Plus penetration, GTV growth rates, and occasional H1 revenue figures) are disclosed periodically through parent corporate updates.",
      citeIds: ["arageek-careem", "tbreak-careem", "eand-careem-125pct"],
    },
  ],
  metricsChapter: [
    {
      term: "2019–2020 Uber Acquisition Price",
      shortLabel: "Uber Exit",
      plainDefinition:
        "Total purchase consideration paid by Uber Technologies to acquire Careem (structured as cash + convertible notes).",
      formula: "$1.4B Cash + $1.7B Convertible Notes = $3.1B Total Consideration",
      workedExample:
        "Illustrative: Landmark MENASA tech exit establishing Dubai as a serious venture-return ecosystem.",
      decisionUse:
        "Historical anchor valuation covering 100% of Careem (Rides + nascent adjacent verticals).",
      caveat:
        "Reflects peak 2019 private-mobility acquisition multiples prior to COVID-19 and the 2023 Super App spinout.",
      companyObservedValue: "$3.1 billion (announced Mar 2019; closed Jan 2020)",
      companyObservedPeriod: "2019–2020",
      valueStatus: "Disclosed",
      citeIds: ["careem-about", "arageek-careem"],
    },
    {
      term: "Super App Ownership Split (Post-Jul 2026)",
      shortLabel: "Ownership",
      plainDefinition:
        "Current equity split across Careem Technologies Holding Ltd. (Super App) following e&'s 12.50% partial divestment to Uber.",
      formula: "e&: 50.03% (Dec 2023) − 12.50% (Jun/Jul 2026) = 37.53% (Uber majority ~62%+)",
      workedExample:
        "Illustrative: Reciprocal put (e&) and call (Uber) options exercisable Dec 1, 2031 – Jan 31, 2032 frame a structured long-term exit window.",
      decisionUse:
        "Clarifies who controls capital allocation and strategic integration across Careem's Super App.",
      caveat:
        "Distinct from Careem Rides, which Uber has continuously owned 100% since January 2020.",
      companyObservedValue: "Uber ~62%+ · e& 37.53% (Rides: Uber 100%)",
      companyObservedPeriod: "July 2026",
      valueStatus: "Disclosed",
      citeIds: ["eand-careem-125pct", "multiples-careem"],
    },
    {
      term: "Super App Slice Implied Valuation",
      shortLabel: "JV Valuation",
      plainDefinition:
        "Implied 100% equity valuation of Careem Technologies based on e&'s 2023 entry and 2026 partial exit prices.",
      formula: "$400M ÷ 0.5003 ≈ $800M (2023) · $100M ÷ 0.1250 = $800M (2026)",
      workedExample:
        "Illustrative: Flat valuation across 2.5 years signals investors demanded proof of sustainable profitability in Food/Quik before paying higher multiples.",
      decisionUse:
        "Tracks real private-money pricing of MENASA's Super App vertical separately from Rides.",
      caveat:
        "Excludes 100% Uber-owned Careem Rides completely.",
      companyObservedValue: "~$800 million (both Dec 2023 & Jun 2026 deals)",
      companyObservedPeriod: "2023 & 2026",
      valueStatus: "Calculated",
      citeIds: ["eand-careem-400m", "eand-careem-125pct"],
    },
    {
      term: "Careem Plus UAE MAU Penetration",
      shortLabel: "Plus Adoption",
      plainDefinition:
        "Share of Careem's UAE monthly active users subscribing to the ~$5/mo (AED 19–20) Careem Plus membership.",
      formula: "Active Careem Plus Subscribers ÷ Total UAE Monthly Active Users",
      workedExample:
        "Illustrative: Reaching ~50% penetration means every second active user in Careem's flagship city locks into multi-vertical loyalty across Rides, Food, and Quik.",
      decisionUse:
        "Best single metric demonstrating whether Careem's Super App glue actually changes consumer habit.",
      caveat:
        "UAE (Dubai/Abu Dhabi) penetration is dramatically higher than lower-ARPU markets like Egypt or Pakistan.",
      companyObservedValue: "~50% of UAE MAUs",
      companyObservedPeriod: "Late 2024–2025",
      valueStatus: "Disclosed",
      citeIds: ["substack-careem"],
    },
    {
      term: "Annual Careem Rides Volume",
      shortLabel: "Rides Volume",
      plainDefinition:
        "Number of completed passenger trips across Careem Rides & Hala Taxi annually.",
      formula: "Sum of Completed Mobility Trips per Operational Year",
      workedExample:
        "Illustrative: 90M+ annual trips underscores durable regional mobility scale supporting the Super App funnel.",
      decisionUse:
        "Quantifies top-of-funnel mobility traffic feeding Food, Quik, and Careem Pay cross-sell.",
      caveat:
        "Annual totals reported periodically rather than every single quarter by Uber.",
      companyObservedValue: "90M+ annual trips (disclosed milestone)",
      companyObservedPeriod: "Recent operational year",
      valueStatus: "Disclosed",
      citeIds: ["arageek-careem"],
    },
    {
      term: "Careem Technologies H1 Disclosed Revenue",
      shortLabel: "H1 Revenue",
      plainDefinition:
        "Interim half-year revenue selectively disclosed for the Careem Technologies Super App entity (Food, Quik, Pay, Plus).",
      formula: "Commissions + Delivery Fees + Subscriptions + Fintech/Remittance Fees",
      workedExample:
        "Illustrative: ~AED 884M (~$241M) in H1 (+20% YoY) implies ~$480M+ annualized run-rate revenue excluding Careem Rides.",
      decisionUse:
        "Provides rare hard-dollar scale proof for the non-ride Super App franchise.",
      caveat:
        "Operating losses persisted during expansion; full annual audited consolidated profit is not publicly disclosed.",
      companyObservedValue: "~$241M (AED 884M, +20% YoY — subsequent H1 disclosure)",
      companyObservedPeriod: "Subsequent H1 reporting",
      valueStatus: "Disclosed",
      citeIds: ["tbreak-careem"],
    },
    {
      term: "Standalone Full-Year Careem Net Income",
      shortLabel: "Annual Profit",
      plainDefinition:
        "Combined annual GAAP net profit across both Careem Rides and Careem Technologies.",
      formula: "Combined Revenue − Total Mobility, Delivery, Fintech & Corporate Expenses",
      workedExample:
        "Illustrative: Uber and e& report consolidated segment totals rather than publishing full audited standalone Careem P&L statements.",
      decisionUse:
        "Would allow apples-to-apples comparison against GoTo or Grab.",
      caveat:
        "Not publicly disclosed as a combined standalone annual statement.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Subsidiary/JV reporting",
      valueStatus: "Not disclosed",
      citeIds: ["tbreak-careem"],
    },
    {
      term: "Careem Technologies GTV Growth",
      shortLabel: "GTV Growth",
      plainDefinition:
        "Year-over-year percentage increase in Gross Transaction Value across Food, Quik groceries, Careem Pay, and partner services.",
      formula: "(Current Period GTV − Prior Period GTV) ÷ Prior Period GTV",
      workedExample:
        "Illustrative: Near-doubling GTV (~92% YoY cited in performance cycles) highlights rapid non-ride adoption in Gulf/Levant hubs.",
      decisionUse:
        "Captures multi-vertical velocity beyond core ride-hailing.",
      caveat:
        "Careem Pay wallet/remittance transfers inflate GTV relative to lower-ticket food/grocery margins.",
      companyObservedValue: "~92% YoY cited in e& performance cycle",
      companyObservedPeriod: "2024 cycle",
      valueStatus: "Disclosed",
      citeIds: ["xtrafood-careem"],
    },
  ],
  chapters: {
    intro: {
      id: "intro",
      number: "01",
      title: "The Middle East's First Unicorn — and Tech's Strangest Two-Parent Family",
      eyebrow: "Executive Summary",
      lead: "Careem proved Dubai could birth a world-class consumer tech champion, pulled off a landmark $3.1 billion exit to Uber — and then invented one of the most fascinating split-ownership Super App experiments on earth.",
      paragraphs: [
        {
          text: "Before Careem launched in July 2012, global investors routinely treated the Middle East, North Africa, and Pakistan (MENASA) as an importer of Western apps rather than a cradle of original champions. Two former McKinsey consultants — Mudassir Sheikha and Magnus Olsson, later joined by Saudi founder Abdulla Elyas — shattered that assumption completely. Turning polite 'Captains,' street-pin navigation, cash readiness, and Arabic warmth into a fierce cultural moat, Careem became the region's first tech unicorn and held its own across Riyadh, Dubai, Amman, Cairo, and Karachi.",
          kind: "reporting",
          citeIds: ["wiki-careem", "careem-about"],
        },
        {
          text: "Its corporate journey reads like a Harvard Business School case study in strategic pragmatism. In March 2019, Uber acquired Careem for **$3.1 billion** ($1.4B cash + $1.7B convertible notes; closed January 2020) — yet unusually preserved Careem's independent app, green brand, and Dubai headquarters. In December 2023, UAE telecom giant **e&** (formerly Etisalat) invested **$400 million for a 50.03% majority stake** in the spun-out Super App (**Careem Technologies**: Food, Quik, Pay, Plus), while Uber kept **100% of Careem Rides**.",
          kind: "disclosed",
          citeIds: ["careem-about", "eand-careem-400m", "phocuswire-careem"],
        },
        {
          text: "Then came a remarkable 2026 twist: in **June–July 2026**, e& sold a **12.50% stake back to Uber for $100 million cash**, reducing e& to **37.53%** and restoring Uber's majority control across Careem Technologies too — paired with reciprocal 2031–2032 put/call options. This dossier unpacks how one unified green app thrived across two different balance sheets while fighting Talabat, Deliveroo, Noon, and inDrive.",
          kind: "disclosed",
          citeIds: ["eand-careem-125pct", "multiples-careem", "forbesme-careem-2026"],
        },
      ],
      callouts: [
        {
          title: "Ownership precision (as of late 2026)",
          body: "Careem Rides = 100% Uber Technologies (since Jan 2020). Careem Technologies (Super App) = Uber majority (~62%+) and e& (37.53%) after e&'s June–July 2026 $100M sale of 12.50% back to Uber.",
          kind: "disclosed",
          citeIds: ["eand-careem-125pct", "multiples-careem"],
        },
        {
          title: "Read parent Uber alongside this story",
          body: "Careem Rides operates directly inside Uber's global Mobility portfolio. See Story 01 (Uber) in this system for full NYSE: UBER context.",
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      title: "Two Consultants, Missing Street Addresses, and Respecting 'Captains'",
      eyebrow: "Origin Story · 2012–2016",
      lead: "Careem didn't beat Uber in Dubai with deeper pockets — it won by understanding that Gulf cities do not operate like San Francisco.",
      paragraphs: [
        {
          text: "In July 2012, Mudassir Sheikha (returning from Silicon Valley tech stints and McKinsey) and Magnus Olsson (recovering from a serious medical scare that sparked his desire to build something meaningful) founded Careem in Dubai. Starting humbly as a corporate website scheduling chauffeur pickups for management consultants rushing to Dubai International Airport, they quickly pivoted into real-time mobile ride-hailing as regional smartphone penetration soared.",
          kind: "reporting",
          citeIds: ["wiki-careem", "arageek-careem"],
        },
        {
          text: "Every single cultural nuance became a competitive weapon. In Riyadh and Jeddah, formal street numbers and postal codes barely existed — so Careem acquired Saudi addressing startup **Enwani** in 2015, bringing founder **Abdulla Elyas** aboard as third co-founder, and let riders drop intuitive visual map pins plus 'Where am I?' sharing. Drivers were never dismissed as gig workers; Careem christened them **'Captains,'** investing in Arabic call-center empathy, women-friendly safety norms, and cash payments long before Western rivals accepted them.",
          kind: "reporting",
          citeIds: ["wiki-careem", "wamda-enwani"],
        },
        {
          text: "By 2016, backed by Rakuten, Saudi Telecom Company (STC), and later DiDi, Careem crossed a $1 billion valuation — cementing its place as MENASA's first tech unicorn and inspiring a wave of regional startup talent, affectionately nicknamed the 'Careem Mafia,' who went on to found dozens of Middle Eastern startups.",
          kind: "reporting",
          citeIds: ["arageek-careem", "careem-about"],
        },
      ],
      callouts: [
        {
          title: "The power of naming",
          body: "Calling drivers 'Captains' sounded sentimental to outsiders — inside MENASA, it signaled dignity, hospitality, and partnership across fiercely proud local workforces.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      title: "The $3.1B Exit, the Super App Split, and Uber's 2026 Rebalancing",
      eyebrow: "Corporate History · 2017–2026",
      lead: "Unlike almost every regional Uber rival that got absorbed and erased, Careem used its Uber acquisition as a launchpad for an ambitious second life.",
      paragraphs: [
        {
          text: "As Uber and Careem battled fiercely across Dubai, Riyadh, Cairo, and Lahore throughout 2017–2018, subsidy burn soared. In **March 2019**, Uber surprised global markets by agreeing to acquire Careem outright for **$3.1 billion** ($1.4B cash + $1.7B convertible notes). After months of multi-country antitrust reviews across Egypt, Jordan, Pakistan, and Saudi Arabia, the transaction officially closed in **January 2020** — making Careem a wholly owned Uber subsidiary that remarkably kept its independent brand, app, and Dubai leadership team.",
          kind: "disclosed",
          citeIds: ["careem-about", "arageek-careem", "wiki-careem"],
        },
        {
          text: "Even before the ink dried, Careem partnered with Dubai's Roads & Transport Authority (RTA) to launch **Hala Taxi**, bringing licensed city cabs onto the app. Then COVID-19 accelerated Mudassir Sheikha's grander vision: transforming Careem from a car button into MENASA's **'Everything App'** spanning Careem Food, 15-minute Quik groceries, Careem Pay digital wallet and international remittances, DineOut discounts, and partner home services.",
          kind: "reporting",
          citeIds: ["wiki-careem", "appscrip-careem"],
        },
        {
          text: "In **December 2023**, realizing that Super App expansion required hundreds of millions in fresh capital that Wall Street-focused Uber preferred not to fund solo, Careem executed a sleek legal split. Core ride-hailing (**Careem Rides**) stayed **100% inside Uber**; non-ride verticals spun into **Careem Technologies Holding Ltd.**, where UAE telecom heavyweight **e&** invested **$400 million for a 50.03% majority stake**. Backed by that war chest, Careem Plus surged toward ~50% UAE MAU penetration and food operations in Dubai and Amman reached standalone breakeven.",
          kind: "disclosed",
          citeIds: ["eand-careem-400m", "phocuswire-careem", "substack-careem", "xtrafood-careem"],
        },
        {
          text: "In **June–July 2026**, the ownership pendulum swung gently back toward Uber. Re-focusing capital allocation on core telecom operations, e& sold a **12.50% stake in Careem Technologies back to Uber for $100 million cash** — reducing e&'s ownership to **37.53%**, restoring Uber's majority stake (~62%+), and framing reciprocal put/call options exercisable between December 2031 and January 2032.",
          kind: "disclosed",
          citeIds: ["eand-careem-125pct", "forbesme-careem-2026", "multiples-careem"],
        },
      ],
      callouts: [
        {
          title: "Consistent ~$800M Super App anchor",
          body: "e& entered in Dec 2023 at $400M for 50.03% (~$800M implied) and trimmed 12.50% in Jun 2026 for $100M ($800M implied) — reflecting solid growth paired with tough regional food/grocery competition.",
          kind: "analysis",
          citeIds: ["eand-careem-400m", "eand-careem-125pct"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      title: "Careem Plus: The ~$5 Subscription Glue Holding Everything Together",
      eyebrow: "Product & Super App Design",
      lead: "A single seamless green app disguises two distinct corporate owners behind the scenes — united by one irresistible monthly membership.",
      paragraphs: [
        {
          text: "Open Careem in Dubai today and the home screen feels effortlessly cohesive: Hala Taxi and private sedans sit right beside Food, 15-minute Quik groceries, Careem Pay international transfers, DineOut restaurant bills, bike rentals, and home-cleaning bookings. Customers never perceive any legal seam between Uber's 100%-owned Rides backend and Careem Technologies' Super App stack.",
          kind: "analysis",
        },
        {
          text: "The engine driving cross-vertical magic is **Careem Plus**. Priced remarkably accessibly around AED 19–20 (~$5) per month, it bundles unlimited free delivery on Food and Quik groceries, instant cashback on Rides, and deep DineOut restaurant discounts. Subscribers save multiples of their monthly fee, which helped push Careem Plus toward roughly **50% penetration among Monthly Active Users in the UAE** — one of the highest subscription attachment rates of any super-app globally.",
          kind: "reporting",
          citeIds: ["substack-careem", "appscrip-careem", "xtrafood-careem"],
        },
        {
          text: "Careem Pay fills another uniquely regional wedge. Millions of expatriates working in Dubai, Abu Dhabi, and Doha wire salaries home every month to India, Pakistan, the Philippines, Egypt, and the UK. Embedding fast, transparent low-fee international remittances directly inside the same app you already trust for morning taxis creates extraordinarily sticky recurring wallet engagement.",
          kind: "reporting",
          citeIds: ["appscrip-careem"],
        },
      ],
      callouts: [
        {
          title: "Asset-light partner tiles",
          body: "Instead of employing full-time maids or laundry workers on Careem's own payroll, Careem embeds vetted local specialists as marketplace tiles — widening utility without bloating fixed labor risk.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      title: "Two Balance Sheets, Selective Transparency, and Real Trade-Offs",
      eyebrow: "Business Model & Unit Economics",
      lead: "Careem's split structure shines a rare spotlight on the economics separating mature ride-hailing from capital-hungry food, grocery, and fintech expansion.",
      paragraphs: [
        {
          text: "On the **Careem Rides** side (100% Uber), unit economics resemble mature regional mobility: steady ride-hailing commissions across **90M+ annual trips**, reinforced by Dubai's asset-light Hala Taxi integration. Uber consolidates those profits silently inside NYSE: UBER Mobility, shielding Careem from needing separate venture funding to operate cars.",
          kind: "reporting",
          citeIds: ["arageek-careem", "wiki-careem"],
        },
        {
          text: "On the **Careem Technologies** side (Super App: Uber majority + e& 37.53%), revenue flows from restaurant commissions, Quik grocery basket margins, Careem Pay FX/remittance spreads, ads, and Careem Plus subscriptions. Public updates via e& and reporting highlight dramatic top-line momentum — including ~92% GTV growth cited in performance cycles, standalone food breakeven in Dubai and Amman, and subsequent H1 revenue around **AED 884M (~$241M, +20% YoY)** — alongside continued growth-focused operating losses.",
          kind: "disclosed",
          citeIds: ["xtrafood-careem", "tbreak-careem", "appscrip-careem"],
        },
        {
          text: "Read e&'s June 2026 stake sale carefully as a valuation signal. Selling 12.50% back to Uber for $100M cash implied an **$800M equity valuation** — essentially flat with December 2023's $400M for 50.03%. That flat mark reflects both e&'s desire to trim non-core capex and the brutally competitive reality of Middle East food and instant grocery delivery, where Talabat (Delivery Hero), Deliveroo, Noon, and aggressive entrants fight relentlessly over Gulf wallets.",
          kind: "analysis",
          citeIds: ["eand-careem-400m", "eand-careem-125pct"],
        },
      ],
      callouts: [
        {
          title: "Disclosure note",
          body: "Full standalone annual audited profit/loss statements for combined Careem (Rides + Super App) are NOT publicly disclosed; figures rely on Uber/e& disclosures and corporate press updates.",
          kind: "unknown",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      title: "Why Uber Came Back for Control — and What Comes Next",
      eyebrow: "Strategy & Competition",
      lead: "Restoring Uber's majority stake across Careem Technologies reunites global Uber One/Delivery expertise with MENASA's sharpest local brand.",
      paragraphs: [
        {
          text: "From 2024 to early 2026, Careem's dual-ownership split looked clever — yet dual parents inevitably carry slightly different clocks. Telecom giant e& wanted consumer-ecosystem reach without endless food-delivery capital calls; Uber, meanwhile, transformed into a cash-gushing global titan comfortable integrating Careem's Super App capabilities more deeply alongside Uber's global engineering and advertising playbooks.",
          kind: "analysis",
          citeIds: ["eand-careem-125pct", "forbesme-careem-2026"],
        },
        {
          text: "Competitively, Careem faces its fiercest multi-front squeeze ever. In **ride-hailing**, low-commission challengers inDrive, Yango, and Bolt eat into price-sensitive Cairo, Karachi, and Gulf niches. In **food & quick-commerce**, publicly listed Talabat commands towering regional scale while Noon Minutes and Meituan's Keeta push aggressively into Gulf metros with deep pockets and ultra-fast delivery promises.",
          kind: "analysis",
        },
        {
          text: "Crucially, the June 2026 agreement did NOT push e& completely out the door — keeping 37.53% alongside reciprocal **2031–2032 put/call options** ensures both regional telecom distribution and Uber's global firepower stay aligned around scaling Careem through the end of the decade.",
          kind: "disclosed",
          citeIds: ["eand-careem-125pct"],
        },
      ],
      callouts: [
        {
          title: "2031–2032 strategic horizon",
          body: "Reciprocal put (e&) and call (Uber) options exercisable December 1, 2031 to January 31, 2032 provide a structured long-term path for eventual consolidation or IPO readiness.",
          kind: "disclosed",
          citeIds: ["eand-careem-125pct"],
        },
      ],
    },
    pmAnalysis: {
      id: "pmAnalysis",
      number: "08",
      title: "Product Lessons from Dubai's Everything App",
      eyebrow: "Product Management Analysis",
      lead: "Careem shows how municipal partnerships, cultural empathy, and an aggressively priced membership can defend a regional crown against much larger global rivals.",
      paragraphs: [
        {
          text: "Lesson one: **befriend the municipal taxi fleet when regulation blocks disruption**. Hala Taxi turned Dubai's most powerful potential antagonist (the RTA) into Careem's strongest supply moat — instant fleet scale with zero regulatory warfare.",
          kind: "analysis",
        },
        {
          text: "Lesson two: **price loyalty memberships low enough to become a no-brainer**. At roughly ~$5/month (AED 19–20), Careem Plus breaks even after just one or two food orders, converting casual riders into fiercely sticky multi-vertical members.",
          kind: "analysis",
          citeIds: ["substack-careem"],
        },
        {
          text: "Lesson three: **own the cross-border expat job-to-be-done**. Layering Careem Pay remittances into a ride-hailing app acknowledges the literal economic heartbeat of Gulf cities — millions of workers regularly wiring earnings across borders.",
          kind: "analysis",
        },
        {
          text: "Lesson four: **hide organizational complexity completely from the user**. Even with two separate legal holding companies owning Rides and Super App behind the curtain, Careem kept one single green app icon, one login, and one unified customer-care narrative.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Conway's Law defeated",
          body: "Most split joint ventures fracture into clunky separate apps. Careem successfully kept a seamless single front door across both Uber-owned Rides and the e&/Uber Super App.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      title: "Antitrust Remedies, Intense Rival Spend, and Driver Pressures",
      eyebrow: "Criticism & Controversies",
      lead: "Celebrating MENASA's pioneering unicorn also requires honest scrutiny of market concentration, regional food-war economics, and Captain livelihoods.",
      paragraphs: [
        {
          text: "Uber's $3.1B buyout of Careem triggered unprecedented regional antitrust debates. Competition watchdogs in Egypt, Jordan, Pakistan, and Saudi Arabia feared fusing the region's two largest ride apps would stifle competition, imposing binding fare caps, data firewalls, and licensing obligations to protect riders and drivers from duopoly pricing power.",
          kind: "reporting",
          citeIds: ["careem-about", "wiki-careem"],
        },
        {
          text: "Meanwhile, the post-2023 Super App split proved far tougher financially than slide decks promised. Defending food delivery and 15-minute Quik dark stores against Talabat, Noon, Deliveroo, and Keeta consumed steep marketing dollars — explaining why e& trimmed its stake at a flat implied ~$800M valuation in June 2026.",
          kind: "analysis",
          citeIds: ["eand-careem-125pct", "tbreak-careem"],
        },
        {
          text: "Finally, Captains and third-party delivery riders across both lower-income Levant/South Asian cities and high-heat Gulf hubs continue highlighting thin net earnings after fuel, leasing fees, and extreme summer conditions — keeping gig-worker welfare firmly on municipal agendas across the region.",
          kind: "reporting",
          citeIds: ["wiki-careem"],
        },
      ],
      callouts: [
        {
          title: "Careem's perspective",
          body: "Careem cites full compliance with regional antitrust rules, new tech talent spawned across MENASA, heat-safety Captain initiatives, and Dubai/Amman food units achieving standalone breakeven.",
          kind: "disclosed",
          citeIds: ["xtrafood-careem", "careem-about"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      title: "Reunited Majority Under Uber, Anchored in the Gulf",
      eyebrow: "Present Status & Outlook",
      lead: "Closing 2026, Careem enters its next chapter with Uber holding majority stakes in both Rides and the Super App — flanked by e&'s strategic 37.53% telecom partnership.",
      paragraphs: [
        {
          text: "Following the completion of e&'s $100 million sale of a 12.50% stake to Uber in July 2026, Careem's dual-entity architecture enjoys clearer unified leadership than at any point since 2023. Uber holds 100% of Careem Rides and majority control (~62%+) of Careem Technologies, while e& retains 37.53% and long-dated 2031–2032 put/call alignment.",
          kind: "disclosed",
          citeIds: ["eand-careem-125pct", "multiples-careem"],
        },
        {
          text: "Heading into 2027, three battlegrounds decide whether Careem breaks out past its ~$800M Super App mark: converting ~50% UAE Careem Plus habit into consistent group-wide profit; defending Gulf food and instant-grocery share against Talabat, Noon, and aggressive Keeta expansion; and scaling Careem Pay remittances responsibly across regulated MENASA corridors.",
          kind: "analysis",
          citeIds: ["substack-careem", "eand-careem-125pct"],
        },
        {
          text: "Even before those future chapters unfold, Careem's legacy is immutable. It turned Dubai into a proven launchpad for billion-dollar software companies, trained a generation of regional founders, and showed the world that thoughtful localization can turn even the fiercest global rival into a respectful long-term partner.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Key unknowns heading into 2027",
          body: "Audited full-year profitability across Careem Technologies, exact Uber/Careem Pay integration roadmaps post-July 2026, and competitive impact from Keeta/Talabat/inDrive across core hubs remain open questions.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "How MENASA commuters, Captains, founders, and corporate parents view Careem",
    note: "Synthesized recurring stakeholder perspectives reflecting public announcements, regional tech reporting, and everyday customer usage.",
    items: [
      {
        role: "Dubai / Riyadh everyday resident",
        dateContext: "2023–2026",
        summary:
          "Many Gulf residents call Careem Plus one of the best-value subscriptions on their phones — praising Hala Taxi speed, Quik 15-minute groceries, and seamless multi-service convenience inside one clean app.",
        citeIds: ["substack-careem", "appscrip-careem"],
      },
      {
        role: "Careem Captain (driver / rider)",
        dateContext: "2021–2026",
        summary:
          "Captains appreciate Careem's brand familiarity and consistent ride/delivery demand across major Gulf hubs, while navigating rising living costs, extreme summer heat, and fee competition from newer apps like inDrive and Yango.",
        citeIds: ["wiki-careem"],
      },
      {
        role: "MENASA startup founder",
        dateContext: "2019–2026",
        summary:
          "Founders across Dubai, Riyadh, Amman, and Cairo credit Careem's $3.1B exit and prolific 'Careem Mafia' alumni network with proving global-scale software exits are genuinely achievable in the Middle East.",
        citeIds: ["careem-about", "arageek-careem"],
      },
      {
        role: "Corporate parents (Uber & e&)",
        dateContext: "2023–2026",
        summary:
          "e& monetized 12.50% back to Uber for $100M cash in June–July 2026 to sharpen core telecom focus, while Uber restored unified majority control paired with structured 2031–2032 option alignment.",
        citeIds: ["eand-careem-125pct", "forbesme-careem-2026"],
      },
    ],
  },
  sources: [
    {
      id: "eand-careem-125pct",
      title: "e& signs & completes agreement to sell 12.50% stake in Careem Technologies to Uber for $100M",
      publisher: "e& (Emirates Telecommunications Group)",
      url: "https://www.eand.com/",
      publishedDate: "2026-06",
      accessedDate: "2026-12-26",
      type: "Official company release",
      note: "Reduces e& stake from 50.03% to 37.53%; reciprocal put/call options exercisable Dec 1, 2031 – Jan 31, 2032.",
    },
    {
      id: "eand-careem-400m",
      title: "e& completes $400 million investment for 50.03% majority stake in Careem Super App",
      publisher: "e& Newsroom",
      url: "https://www.eand.com/en/news.html",
      publishedDate: "2023-12",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "careem-about",
      title: "Careem official company overview & Uber acquisition milestones",
      publisher: "Careem",
      url: "https://www.careem.com/",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Official company site",
    },
    {
      id: "forbesme-careem-2026",
      title: "e& sells 12.5% Careem Technologies stake back to Uber for $100M",
      publisher: "Forbes Middle East",
      url: "https://www.forbesmiddleeast.com/",
      publishedDate: "2026-06",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "multiples-careem",
      title: "Careem Technologies ownership split & Uber majority overview (2026)",
      publisher: "Multiples.vc",
      url: "https://multiples.vc/",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "phocuswire-careem",
      title: "e& acquires majority stake in Careem Super App while Uber retains Careem Rides",
      publisher: "PhocusWire",
      url: "https://www.phocuswire.com/",
      publishedDate: "2023-12",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "tbreak-careem",
      title: "Careem Technologies H1 revenue disclosure (~AED 884M / $241M, +20% YoY)",
      publisher: "tbreak",
      url: "https://tbreak.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "xtrafood-careem",
      title: "Careem Super App GTV momentum & Dubai/Amman food breakeven",
      publisher: "Xtra Food Magazine",
      url: "https://xtrafoodmagazine.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "substack-careem",
      title: "Careem Plus ~50% UAE MAU penetration analysis",
      publisher: "MENA Tech Commentary",
      url: "https://substack.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "appscrip-careem",
      title: "Careem Super App verticals, Careem Pay & Careem Plus business model",
      publisher: "Appscrip",
      url: "https://appscrip.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "arageek-careem",
      title: "Careem corporate timeline, 90M+ annual trips & Uber $3.1B deal",
      publisher: "Arageek",
      url: "https://www.arageek.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "wamda-enwani",
      title: "Careem acquires Saudi addressing startup Enwani",
      publisher: "Wamda",
      url: "https://www.wamda.com/",
      publishedDate: "2015",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "lucidity-careem",
      title: "e& $400M Super App spinout structure & strategic rationale",
      publisher: "Lucidity Insights",
      url: "https://lucidityinsights.com/",
      publishedDate: "2024",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "wiki-careem",
      title: "Careem — Corporate history & MENASA Super App overview",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Careem",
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
      asset: "Marketplace flow, money flow & 2019–2026 deal-valuation chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited Uber & e& disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
