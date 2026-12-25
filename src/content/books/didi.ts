import type { CompanyBook } from "../types";

export const didiBook: CompanyBook = {
  slug: "didi",
  name: "DiDi",
  editionNumber: "Story 04",
  subtitle:
    "The giant that defeated Uber in China, survived a landmark cybersecurity crackdown, and scaled past 18 billion yearly trips",
  parentRelationship:
    "Publicly traded OTC (Cayman Islands holding company using a VIE — Variable Interest Entity — contractual structure for mainland China operations): DiDi Global Inc. (OTC: DIDIY). Voluntarily delisted ADSs from the NYSE in June 2022 following China's 2021 cybersecurity review.",
  currentStatus:
    "Trading OTC (DIDIY) · RMB 226.7B revenue and RMB 1.0B net profit in FY25; 18.24B core platform transactions",
  founded: "June 2012 in Beijing, China (as Didi Dache)",
  founders: ["Cheng Wei", "Zhang Bo", "Wu Rui"],
  headquarters: "Beijing, China",
  geographies:
    "China (core China Mobility segment across 400+ cities), plus International operations across Latin America (including 99 in Brazil, Mexico, Chile, Colombia, Peru), Japan, Australia, and select other markets.",
  primaryOffering:
    "China Mobility (Express, Premier, Taxi, Hitch carpooling, bike/e-bike sharing, Xiaoju auto & EV charging solutions), International ride-hailing & food delivery (99 / DiDi Food), and autonomous-driving R&D.",
  oneMinuteSummary:
    "Founded by ex-Alibaba manager Cheng Wei in June 2012 as a Beijing taxi-hailing app, DiDi survived brutal mobile-payment subsidy wars backed by Tencent, merged with Alibaba-backed rival Kuaidi Dache (2015), absorbed Uber China (2016), expanded into Brazil by acquiring 99 (2018), and rebuilt passenger safety from the ground up after the tragic 2018 Hitch incidents. Days after its June 2021 NYSE IPO, Chinese regulators launched a cybersecurity review ending in an 18-month app-store freeze, NYSE delisting (June 2022), and an RMB 8.026B fine. Now trading OTC as DIDIY, DiDi quietly roared back to RMB 226.7B in FY25 revenue and 18.24B annual core platform transactions — roughly 50 million trips every single day.",
  readingTimeMinutes: 29,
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
        summary: "Hundreds of millions of riders across 400+ Chinese cities plus Latin America and Asia-Pacific.",
        steps: [
          "Books taxi, Express, Premier, Hitch carpool, or shared e-bike via standalone app or WeChat/Alipay mini-programs",
          "Pays seamlessly via WeChat Pay, Alipay, or local cards/cash in Latin America",
          "Uses integrated identity checks, SOS button, and opt-in in-trip audio protection",
        ],
      },
      {
        role: "Platform",
        summary: "Ultra-high-throughput dispatch powering 18.24B annual core platform transactions (~50M trips/day in FY25).",
        steps: [
          "Balances tens of millions of daily rides across dense Tier 1–4 Chinese metropolitan grids",
          "Competes inside multi-app map aggregators (like Amap/AutoNavi) while operating own fleet channels",
          "Runs autonomous-driving pilots and EV charging / maintenance coordination (Xiaoju)",
        ],
      },
      {
        role: "Merchant",
        summary: "Fleet leasing firms, EV charging networks, third-party ride providers, and LatAm restaurants.",
        steps: [
          "Xiaoju auto-solutions ecosystem connects EV leasing, repairs, insurance, and fast chargers",
          "Licensed fleet partners supply compliant vehicles and overflow capacity in Chinese cities",
          "Local restaurants sell meals via DiDi Food / 99Food across select international markets",
        ],
      },
      {
        role: "Courier",
        summary: "Millions of full- and part-time EV drivers, licensed taxi drivers, and LatAm couriers.",
        steps: [
          "Completes passenger trips primarily in low-operating-cost electric sedans inside China",
          "Guided by mandatory facial verification, fatigue-driving limits, and trip safety monitoring",
          "Receives payouts tied to distance, duration, peak incentives, and city rules",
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
        detail: "Base fare + distance/time + tolls/surcharges via WeChat Pay, Alipay, or local cards/cash.",
      },
      {
        actor: "DiDi Global Inc.",
        action: "Recognizes gross/net revenue (IFRS)",
        detail: "In FY25, total revenue hit RMB 226.7B (China Mobility: RMB 201.9B; International: RMB 14.95B; Other Initiatives: RMB 9.84B).",
      },
      {
        actor: "Drivers & Fleet Partners",
        action: "Receive fulfillment payouts",
        detail: "Most of every trip fare flows to drivers; because DiDi acts largely as principal on China Mobility rides, driver payouts sit inside cost of revenues.",
      },
      {
        actor: "EV & Autonomy Ecosystem",
        action: "Powers electrification & R&D",
        detail: "Xiaoju EV charging, vehicle leasing, shared bikes/e-bikes, and ongoing robotaxi development inside Other Initiatives.",
      },
    ],
    definitionsNote:
      "Crucial accounting warning: DiDi reports under IFRS in Chinese Yuan (RMB) and records many China Mobility fares on a gross (principal) basis — putting driver payments INSIDE revenue and cost of revenue. Never compare RMB 226.7B headline revenue directly against Uber's or Grab's net-commission revenue ratios without adjusting for accounting basis and currency.",
  },
  timeline: [
    {
      date: "2012-06",
      title: "Didi Dache founded in Beijing",
      summary:
        "Former Alibaba manager Cheng Wei left his corporate role in Beijing to launch Didi Dache — connecting smartphone riders with licensed taxis stuck in brutal winter gridlock.",
      category: "Origin",
      citeIds: ["wiki-didi"],
    },
    {
      date: "2014",
      title: "The WeChat Pay vs. Alipay subsidy war",
      summary:
        "Tencent backed Didi Dache inside WeChat while Alibaba backed rival Kuaidi Dache inside Alipay — turning everyday taxi rides into China's decisive mobile-payment battleground, with billions spent subsidizing both riders and drivers.",
      category: "Market",
      citeIds: ["wiki-didi"],
    },
    {
      date: "2015-02",
      title: "Merged with Kuaidi Dache",
      summary:
        "Recognizing endless subsidies benefited neither investor camp, Didi and Kuaidi merged in February 2015 to form DiDi Chuxing — uniting China's two largest taxi and private-car apps.",
      category: "Acquisition",
      citeIds: ["wiki-didi"],
    },
    {
      date: "2016-08",
      title: "Acquired Uber China",
      summary:
        "After a bruising year-long price war where Uber reportedly burned over $1B annually, Uber exited mainland China by selling Uber China to DiDi in exchange for a minority equity stake.",
      category: "Acquisition",
      citeIds: ["wiki-didi"],
    },
    {
      date: "2017",
      title: "Strategic global stakes (including Taxify/Bolt)",
      summary:
        "Fresh off consolidating China, DiDi invested strategically in overseas challengers — including Estonia's Taxify (later Bolt) — exporting capital and dispatch know-how globally.",
      category: "Market",
      citeIds: ["wiki-didi", "wiki-bolt"],
    },
    {
      date: "2018-01",
      title: "Acquired Brazil's 99 (first major overseas buyout)",
      summary:
        "Purchased control of leading Brazilian ride-hailing app 99, establishing the launchpad for DiDi's massive Latin American expansion into Mexico, Chile, Colombia, and Peru.",
      category: "Acquisition",
      citeIds: ["wiki-didi"],
    },
    {
      date: "2018-05–08",
      title: "Hitch passenger murders & safety overhaul",
      summary:
        "Two separate fatal assaults of female passengers using DiDi's Hitch carpooling service sparked nationwide outrage and regulatory intervention. DiDi suspended Hitch indefinitely and poured billions into identity checks, SOS alerts, and opt-in audio recording.",
      category: "Crisis & Exit",
      citeIds: ["wiki-didi"],
    },
    {
      date: "2018-07",
      title: "Amap (AutoNavi) launches ride-hailing aggregator",
      summary:
        "Alibaba's mapping giant Amap introduced an aggregator model letting users price-compare dozens of ride providers in one map screen — sparking a lasting structural threat to DiDi's exclusive app habit.",
      category: "Market",
      citeIds: ["wiki-didi"],
    },
    {
      date: "2021-06",
      title: "NYSE IPO ($4.4B) & immediate CAC cybersecurity review",
      summary:
        "DiDi raised ~$4.4B on the New York Stock Exchange on June 30, 2021. Days later, China's Cyberspace Administration (CAC) launched a national cybersecurity probe, removed DiDi apps from Chinese app stores, and halted new user signups.",
      category: "Crisis & Exit",
      citeIds: ["scmp-didi-fine", "wiki-didi"],
    },
    {
      date: "2022-06–07",
      title: "NYSE delisting & RMB 8.026B cybersecurity fine",
      summary:
        "Voluntarily delisted ADSs from the NYSE in June 2022 (moving to OTC trading as DIDIY); in July 2022, CAC imposed a landmark RMB 8.026B (~$1.2B) penalty for data-security violations.",
      category: "Regulation & Labor",
      citeIds: ["scmp-didi-fine", "didi-20f-2025"],
    },
    {
      date: "2023–2024",
      title: "App restoration, IFRS shift & return to profit",
      summary:
        "New-user registrations resumed in early 2023 after regulatory remediation. Revenue rebounded from RMB 140.8B (FY22) to RMB 192.4B (FY23) and RMB 206.8B (FY24, RMB 1,275M net profit); DiDi also transitioned reporting from U.S. GAAP to IFRS.",
      category: "Market",
      citeIds: ["didi-20f-2025"],
    },
    {
      date: "2025",
      title: "FY25 reaches RMB 226.7B revenue & 18.24B transactions",
      summary:
        "China Mobility hit RMB 201.9B (13.74B transactions) while International surged to RMB 14.95B (4.51B transactions). DiDi remained net profitable (RMB 1,005M) while investing aggressively across Latin America.",
      category: "Market",
      citeIds: ["didi-20f-2025"],
    },
  ],
  growthSeries: {
    title: "DiDi Global Total Revenue & China Mobility (FY21–FY25)",
    subtitle: "Disclosed annual SEC Form 20-F figures · RMB billion",
    currency: "RMB billion",
    unit: "billion",
    periodNote:
      "Calendar years ending December 31 from DiDi Global Inc. Form 20-F filings (FY22 dip reflects pandemic lockdowns + app-store signup freeze).",
    sourceNote: "DiDi Global Inc. SEC Form 20-F filings (FY21–FY25).",
    citeIds: ["didi-20f-2025"],
    primaryLabel: "Total Revenue (RMB B)",
    primaryPoints: [
      { period: "FY21", value: 173.8 },
      { period: "FY22", value: 140.8 },
      { period: "FY23", value: 192.4 },
      { period: "FY24", value: 206.8 },
      { period: "FY25", value: 226.7 },
    ],
    secondaryLabel: "China Mobility Revenue (RMB B)",
    secondaryPoints: [
      { period: "FY21", value: 160.5 },
      { period: "FY22", value: 125.9 },
      { period: "FY23", value: 175.0 },
      { period: "FY24", value: 185.7 },
      { period: "FY25", value: 201.9 },
    ],
    caveat:
      "DiDi recognizes many China Mobility trips on a gross (principal) basis in RMB — do NOT compare RMB 226.7B directly with Uber's net revenue or USD charts. Notice also the transition from U.S. GAAP to IFRS starting with recent Form 20-F filings.",
  },
  strategicBets: [
    {
      title: "Consolidating China via mergers (Kuaidi & Uber China)",
      when: "2015–2016",
      bet: "Merge with top domestic rival Kuaidi and absorb Uber China instead of bleeding indefinitely in three-way price wars.",
      whyItMadeSense:
        "All three platforms subsidized the exact same urban passengers and drivers; consolidation unlocked massive dispatch density and lowered deadhead miles across 400+ Chinese cities.",
      outcome:
        "Built the undisputed Chinese mobility leader processing 13.74B domestic core transactions in FY25 (nearly 38 million China trips every day).",
      tradeoff:
        "Dominant market share invited intense antitrust scrutiny, safety accountability, and strategic pushback from rivals building aggregator platforms.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-didi", "didi-20f-2025"],
    },
    {
      title: "Mini-program ubiquity inside WeChat & Alipay",
      when: "2014–present",
      bet: "Live directly inside China's billion-user super-apps as lightweight mini-programs alongside DiDi's standalone app.",
      whyItMadeSense:
        "Eliminates download friction and lowers customer acquisition cost (CAC) across Tier 3–4 cities where users live inside WeChat.",
      outcome:
        "Turned urban ride-hailing into a zero-friction daily habit embedded inside China's digital payments infrastructure.",
      tradeoff:
        "Shared distribution reduces exclusive control of the top-of-funnel screen — leaving room for map aggregators like Amap to intercept intent.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-didi", "didi-20f-2025"],
    },
    {
      title: "International expansion into Latin America (99 in Brazil & Mexico)",
      when: "2018–present",
      bet: "Reinvest domestic scale into emerging markets led by Brazil (acquired 99 in 2018), Mexico, and broader Latin America.",
      whyItMadeSense:
        "Reduces single-country regulatory concentration while exporting high-density dispatch, safety engineering, and pricing algorithms.",
      outcome:
        "International revenue reached RMB 14.95B in FY25 across 4.51B annual transactions — creating a genuine second growth engine.",
      tradeoff:
        "Heavy expansion subsidies and fierce duels against Uber and iFood weighed on consolidated FY25 operating income.",
      analysisLabel: "Mixed outcome",
      citeIds: ["wiki-didi", "didi-20f-2025"],
    },
    {
      title: "Electrification & Xiaoju auto ecosystem",
      when: "2018–present",
      bet: "Build integrated EV charging, vehicle leasing, maintenance, and financing services directly inside the mobility platform.",
      whyItMadeSense:
        "China's global EV manufacturing lead slashes per-kilometer energy cost compared with gasoline sedans — boosting net driver earnings without raising passenger fares.",
      outcome:
        "Anchored one of the world's largest electric ride-hailing fleets and grew Other Initiatives to RMB 9.84B in FY25.",
      tradeoff:
        "Asset-heavy infrastructure coordination carries lower margins and slower payback than pure software dispatch.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["didi-20f-2025"],
    },
    {
      title: "Rebuilding safety as core product architecture",
      when: "2018–present",
      bet: "Overhaul Hitch and core rides with mandatory facial verification, trip audio protection, fatigue checks, and 24/7 crisis response after the 2018 murders.",
      whyItMadeSense:
        "Trust is binary in physical transport: losing public confidence in passenger safety destroys both regulatory license and rider demand overnight.",
      outcome:
        "Restored public standing and allowed Hitch to return under far stricter operational safeguards.",
      tradeoff:
        "Added onboarding friction, privacy debates around continuous audio logging, and billions in ongoing compliance staffing.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-didi"],
    },
  ],
  criticisms: [
    {
      theme: "2021 cybersecurity crisis, app freeze & RMB 8.026B fine",
      period: "Historic",
      summary:
        "Proceeding with its June 2021 NYSE IPO amid unresolved Chinese data-security concerns triggered an immediate CAC investigation, an ~18-month freeze on new domestic users, voluntary NYSE delisting in June 2022, and a massive RMB 8.026B (~$1.2B) penalty in July 2022.",
      companyResponse:
        "DiDi paid the penalty in full, paused aggressive public-market ambitions, overhauled internal data-governance systems under regulatory guidance, and restored normal domestic operations in 2023.",
      citeIds: ["scmp-didi-fine", "didi-20f-2025"],
    },
    {
      theme: "2018 Hitch passenger safety tragedies",
      period: "Historic",
      summary:
        "Two brutal murders of female passengers by Hitch drivers in May and August 2018 exposed catastrophic lapses in customer-support escalation and driver vetting — forcing a nationwide suspension of Hitch and sweeping executive accountability.",
      companyResponse:
        "DiDi publicly apologized, rebuilt emergency-escalation protocols with police integration, deployed mandatory facial checks, and embedded opt-in in-trip audio recording and safety toolkits across core rides.",
      citeIds: ["wiki-didi"],
    },
    {
      theme: "Aggregator competition (Amap/AutoNavi) & driver-margin squeeze",
      period: "Ongoing",
      summary:
        "Multi-provider aggregators like Alibaba's Amap let Chinese riders compare prices across dozens of small fleets inside one map screen — intensifying fare wars and pressuring net earnings for full-time drivers.",
      companyResponse:
        "DiDi invests heavily in dispatch efficiency, EV cost savings via Xiaoju charging, and transparent driver-commission caps to retain loyal fleets.",
      citeIds: ["didi-20f-2025", "wiki-didi"],
    },
    {
      theme: "Cayman VIE structure & OTC liquidity limits",
      period: "Ongoing",
      summary:
        "International investors buying OTC: DIDIY do not own direct equity shares inside mainland Chinese operating entities; instead, they own shares in a Cayman Islands holding company linked by contractual Variable Interest Entity (VIE) agreements — alongside lower OTC liquidity than major stock exchanges.",
      companyResponse:
        "DiDi details VIE legal risks, regulatory uncertainties, and shareholder rights thoroughly inside its annual SEC Form 20-F disclosures.",
      citeIds: ["didi-20f-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "Core Platform Transactions",
      shortLabel: "Annual trip/order count",
      plainDefinition:
        "Total completed rides and core platform orders combined across China Mobility and International segments.",
      formula: "China Mobility transactions + International transactions",
      workedExample:
        "Illustrative: 18.24B annual trips ÷ 365 days ≈ 50.0 million completed rides and orders EVERY single day.",
      decisionUse:
        "Cleanest apples-to-apples measure of real physical usage — immune to RMB exchange rates and gross-vs-net revenue rules.",
      caveat:
        "Combines shorter domestic rides with international mobility and food-delivery transactions.",
      companyObservedValue: "18.24B (13.74B China; 4.51B International)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["didi-20f-2025"],
    },
    {
      term: "Total Revenues (Principal Basis, RMB)",
      shortLabel: "IFRS top line",
      plainDefinition:
        "Consolidated revenue in Chinese Yuan across China Mobility, International, and Other Initiatives.",
      formula: "China Mobility + International + Other Initiatives",
      workedExample:
        "Illustrative: 201.9 + 14.95 + 9.84 ≈ RMB 226.7B in FY25.",
      decisionUse:
        "Tracks year-over-year scale recovery cleanly on a consistent accounting basis.",
      caveat:
        "Because DiDi records many China Mobility fares on a gross (principal) basis, RMB 226.7B is NOT directly comparable to Uber's or Grab's net-fee revenue.",
      companyObservedValue: "RMB 226,701M (+9.6% YoY)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["didi-20f-2025"],
    },
    {
      term: "China Mobility Segment Revenue",
      shortLabel: "Domestic core engine",
      plainDefinition:
        "Revenue from mainland China ride-hailing, chauffeur, taxi, and Hitch operations.",
      formula: "Standalone China Mobility segment disclosed in Form 20-F",
      workedExample:
        "Illustrative: RMB 201.9B ÷ RMB 226.7B ≈ 89.1% of DiDi's entire consolidated revenue.",
      decisionUse:
        "Shows just how heavily DiDi still relies on domestic Chinese commuting despite rapid LatAm growth.",
      caveat:
        "Gross-basis recognition puts substantial driver payouts inside both revenue and cost of revenue.",
      companyObservedValue: "RMB 201.9B (FY24: RMB 185.7B; FY21: RMB 160.5B)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["didi-20f-2025"],
    },
    {
      term: "International Segment Revenue",
      shortLabel: "Global diversification",
      plainDefinition:
        "Revenue generated outside China — primarily Latin America (99 in Brazil, Mexico, etc.), Japan, and Australia.",
      formula: "International mobility + international food delivery revenue",
      workedExample:
        "Illustrative: Growing to RMB 14.95B (~6.6% of group revenue) on 4.51B annual transactions.",
      decisionUse:
        "Tracks DiDi's success building a second growth pillar insulated from Chinese domestic regulation.",
      caveat:
        "Growth came alongside elevated investment spend weighing on FY25 operating profit.",
      companyObservedValue: "RMB 14.95B (4.51B transactions)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["didi-20f-2025"],
    },
    {
      term: "Net Income (Profit for the Year)",
      shortLabel: "Bottom-line profit",
      plainDefinition:
        "Consolidated profit after fulfillment costs, operating expenses, investment gains/losses, and taxes.",
      formula: "Revenues − Cost of revenues − Operating expenses +/− Other/tax items",
      workedExample:
        "Illustrative: RMB 1,005M ÷ RMB 226,701M ≈ 0.44% thin consolidated net margin.",
      decisionUse:
        "Confirms DiDi stayed net profitable while reinvesting heavily in international expansion.",
      caveat:
        "Non-operating and investment items can swing bottom-line net profit sharply from operating income.",
      companyObservedValue: "RMB 1,005M (FY24: RMB 1,275M)",
      companyObservedPeriod: "FY2025 (Form 20-F)",
      valueStatus: "Disclosed",
      citeIds: ["didi-20f-2025"],
    },
    {
      term: "VIE Ownership Structure Exposure",
      shortLabel: "Legal structure metric",
      plainDefinition:
        "A Variable Interest Entity (VIE) lets a foreign-listed Cayman Islands company consolidate revenues from restricted Chinese internet licenses via contracts rather than direct share ownership.",
      formula: "Qualitative legal structure (no numerical ratio)",
      workedExample:
        "Illustrative: Buying DIDIY OTC shares gives contractual economic exposure, NOT direct legal title to mainland Chinese operating subsidiaries.",
      decisionUse:
        "Essential governance check before analyzing any U.S./OTC-traded Chinese tech platform.",
      caveat:
        "Carries ongoing sovereign regulatory and cross-border legal uncertainty.",
      valueStatus: "Not disclosed",
    },
    {
      term: "EV Fleet Share & Charging Utilization",
      shortLabel: "Energy-cost advantage",
      plainDefinition:
        "Share of domestic kilometers driven by battery-electric vehicles versus gasoline cars, plus daily usage of Xiaoju fast chargers.",
      formula: "EV trip km ÷ Total China Mobility km × 100",
      workedExample:
        "Illustrative: Electric sedans cut driver fuel bills meaningfully, supporting lower fares inside aggregator comparisons.",
      decisionUse:
        "Tracks long-term cost resilience across China's hyper-competitive urban fleet market.",
      caveat:
        "Exact audited EV kilometer share across all 400+ cities is not published quarterly.",
      valueStatus: "Not disclosed",
    },
    {
      term: "City-Level CAC, Take Rate & Driver Churn",
      shortLabel: "Private unit economics",
      plainDefinition:
        "Per-city user acquisition cost, net margin after driver payouts, and monthly driver turnover.",
      formula: "CAC = Acquisition spend ÷ New riders",
      workedExample:
        "Illustrative only: Mini-programs inside WeChat/Alipay lower cold-start acquisition cost dramatically compared with standalone app-store ads.",
      decisionUse:
        "Guides local incentive wars against Amap aggregators and Meituan.",
      caveat:
        "Not broken out publicly by city in DiDi's Form 20-F filings.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The sheer-scale champion of global ride-hailing",
      lead: "With 18.24 billion annual core transactions in FY25, DiDi handles roughly 50 million trips every single day — surpassing Uber's entire global trip count while trading quietly over-the-counter as DIDIY.",
      paragraphs: [
        {
          text: "Ask most Western observers to name the world's largest ride-hailing company by daily trips, and they immediately say Uber. Yet look at FY25 transaction disclosures: Uber completed 13.6 billion combined Mobility and Delivery trips globally, whereas DiDi Global completed 18.24 billion core platform transactions — 13.74 billion inside mainland China alone plus 4.51 billion internationally across Latin America and Asia-Pacific.",
          citeIds: ["didi-20f-2025", "uber-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "That staggering scale makes DiDi indispensable to study — both for how it defeated Uber in China during the mid-2010s and for what followed. Days after its June 2021 NYSE debut, Chinese regulators froze new domestic signups in a landmark cybersecurity crackdown that forced DiDi off Wall Street and slapped it with an RMB 8.026B (~$1.2B) penalty. Surviving that shock — and emerging profitable at RMB 226.7B in FY25 revenue — is one of the most dramatic resilience arcs in modern tech history.",
          citeIds: ["scmp-didi-fine", "didi-20f-2025"],
          kind: "reporting",
        },
        {
          text: "For beginners, DiDi also teaches two critical literacy lessons that never show up in glossy product demos: why gross (principal) accounting inflates headline revenue compared with net-fee peers, and what owning shares inside a Cayman Islands VIE structure really means.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: Principal vs. Agent revenue",
          body: "In China Mobility, DiDi largely records the full passenger fare as revenue (principal basis) and subtracts driver pay inside cost of revenue. That makes DiDi's RMB 226.7B top line look massive relative to its RMB 1.0B net profit — always compare trip volume and margins, never raw top-line totals across accounting styles.",
          kind: "analysis",
          citeIds: ["didi-20f-2025"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Winter gridlock in Beijing and the mobile-payment war",
      lead: "Cheng Wei left Alibaba in 2012 to help Beijing commuters catch warm taxis without freezing on the curb — unintentionally sparking China's fiercest tech proxy war.",
      paragraphs: [
        {
          text: "Before DiDi, Cheng Wei spent eight years rising through Alibaba's sales and Alipay ranks. Watching urban professionals stand helplessly in Beijing's biting winter trying to wave down occupied taxis, he quit in June 2012 to launch Didi Dache ('beep-beep hail a cab') — pitching licensed taxi drivers on extra fares while letting passengers dispatch cabs with voice notes and smartphone pins.",
          citeIds: ["wiki-didi"],
          kind: "reporting",
        },
        {
          text: "What began as a humble local taxi utility soon exploded into a clash of titans. Rival Kuaidi Dache secured backing from Alibaba (integrating Alipay), while DiDi won backing from Tencent (embedding inside WeChat). Throughout 2014, both apps poured hundreds of millions into cash subsidies: riders sometimes paid practically nothing for short rides, and drivers earned bonuses simply for switching the app on. In reality, Tencent and Alibaba were using taxi fares to force hundreds of millions of Chinese citizens to link bank cards to WeChat Pay and Alipay for the first time.",
          citeIds: ["wiki-didi"],
          kind: "reporting",
        },
        {
          text: "Exhausted by unsustainable burn, Cheng Wei and Kuaidi merged in February 2015 to form DiDi Chuxing — uniting the country's two domestic heavyweights just in time to face an even wealthier invader: Travis Kalanick's Uber.",
          citeIds: ["wiki-didi"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Strategic insight: subsidized distribution",
          body: "Didi Dache wasn't just fighting over taxi rides in 2014 — it was the trojan horse for China's mobile-payments revolution. Once riders linked bank accounts inside WeChat to save a few yuan on a cab, they stayed for groceries, bills, and New Year red packets.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Defeating Uber, surviving 2018 & 2021, and rebuilding quietly",
      lead: "Few corporations have absorbed a safety crisis, an 18-month user freeze, an NYSE delisting, and a $1.2B fine — and emerged bigger than ever.",
      paragraphs: [
        {
          text: "The 2015–2016 battle between DiDi and Uber China entered venture-capital legend. Both sides deployed massive driver guarantees and rider coupons across dozens of megacities until Uber's leadership concluded domestic momentum favored DiDi. In August 2016, Uber sold Uber China to DiDi for a minority stake — crowning DiDi China's undisputed ride-hailing champion. Soon after, DiDi began exporting capital abroad, backing global challengers including Estonia's Taxify (later Bolt) in 2017 and acquiring Brazil's #1 rival 99 in January 2018.",
          citeIds: ["wiki-didi", "wiki-bolt"],
          kind: "reporting",
        },
        {
          text: "Success turned to crisis in 2018. In May and August, two female passengers using DiDi's Hitch carpooling service were murdered by their drivers. Public fury forced DiDi to suspend Hitch indefinitely, halt aggressive expansion, and invest billions rebuilding safety verification, police links, and in-trip audio protection. The exact same summer (July 2018), Alibaba's map giant Amap launched a multi-provider ride aggregator — chipping away at DiDi's exclusive app habit.",
          citeIds: ["wiki-didi"],
          kind: "reporting",
        },
        {
          text: "Then came the defining shock of 2021. On June 30, 2021, DiDi raised ~$4.4B in a blockbuster New York Stock Exchange IPO. Days later, China's Cyberspace Administration (CAC) launched a national cybersecurity review, removed DiDi's apps from Chinese app stores, and blocked new user registrations for over a year and a half. In June 2022, DiDi voluntarily delisted from the NYSE (shifting to OTC: DIDIY); one month later, CAC levied a landmark RMB 8.026B (~$1.2B) fine for data-security violations.",
          citeIds: ["scmp-didi-fine", "didi-20f-2025"],
          kind: "reporting",
        },
        {
          text: "Many predicted permanent decline. Instead, after complying fully and reopening registrations in early 2023, DiDi staged a quiet operational comeback: total revenue rebounded from RMB 140.8B (FY22) to RMB 192.4B (FY23), RMB 206.8B (FY24, RMB 1,275M net profit), and RMB 226.7B (FY25, RMB 1,005M net profit) across 18.24 billion annual transactions.",
          citeIds: ["didi-20f-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Turning point: the 2021 data-sovereignty wake-up call",
          body: "Ride-hailing apps collect real-time GPS traces of millions of citizens, government districts, and transport arteries. DiDi's 2021 cybersecurity crisis taught global investors that location-data platforms are regulated more like critical national infrastructure than ordinary consumer software.",
          kind: "analysis",
          citeIds: ["scmp-didi-fine"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Extreme throughput inside super-app ecosystems",
      lead: "Handling 50 million trips a day requires industrial-grade dispatch reliability, embedded mini-programs, and ubiquitous electric vehicles.",
      paragraphs: [
        {
          text: "In China, riders rarely think of DiDi purely as a standalone icon. Millions book rides effortlessly through embedded mini-programs inside WeChat and Alipay — choosing among metered taxis, budget Express sedans, Premier executive cars, Hitch intercity carpools, or bright shared bikes and e-bikes for the final kilometer from a subway exit.",
          citeIds: ["didi-20f-2025", "wiki-didi"],
          kind: "analysis",
        },
        {
          text: "What truly distinguishes China's street experience from North America or Europe is electrification. Backed by China's world-leading EV supply chain, DiDi's fleet skews heavily toward affordable electric sedans supported by Xiaoju — DiDi's integrated auto-solutions platform bundling vehicle leasing, insurance, maintenance, and fast-charging station discounts.",
          citeIds: ["didi-20f-2025"],
          kind: "analysis",
        },
        {
          text: "Safety tools forged in the aftermath of 2018 now anchor every trip: mandatory facial-recognition checks preventing unverified account sharing, fatigue-driving locks limiting continuous online hours, instant one-tap police SOS routing, and opt-in in-trip audio protection.",
          citeIds: ["wiki-didi"],
          kind: "reporting",
        },
        {
          text: "Overseas, DiDi operates localized consumer apps under the 99 brand in Brazil and the DiDi brand across Mexico, Chile, Colombia, Peru, Japan, and Australia — pairing passenger rides with DiDi Food / 99Food delivery to boost driver earnings and rider frequency.",
          citeIds: ["didi-20f-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: ride-hailing aggregators",
          body: "Instead of owning driver supply, an aggregator like Alibaba's Amap (AutoNavi) puts dozens of smaller ride apps inside one navigation screen. Riders enter a destination once, tick boxes for the cheapest five fleets simultaneously, and let whichever car accepts first take the fare — squeezing brand loyalty and margins.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Why RMB 226.7B yields RMB 1.0B in net profit",
      lead: "Understanding DiDi's financial statements demands stripping away principal-accounting distortion and separating mature China cash flow from Latin American investments.",
      paragraphs: [
        {
          text: "Across FY21 to FY25, DiDi's total revenue swung from RMB 173.8B (FY21) down to RMB 140.8B (FY22, hit by pandemic lockdowns and the app-store freeze), before surging steadily to RMB 192.4B (FY23), RMB 206.8B (FY24), and RMB 226.7B (FY25). China Mobility contributed RMB 201.9B (~89.1%), International reached RMB 14.95B (~6.6%), and Other Initiatives added RMB 9.84B (~4.3%).",
          citeIds: ["didi-20f-2025"],
          kind: "disclosed",
        },
        {
          text: "Notice how razor-thin FY25 net income looks next to headline revenue: RMB 1,005M on RMB 226.7B (~0.44%). First, remember gross (principal) accounting: if DiDi collects a RMB 25 ride fare and hands RMB 19 to the driver, DiDi often records the full RMB 25 as revenue rather than just its RMB 6 platform cut. Second, aggressive international expansion in Latin America and autonomous-driving R&D absorb billions that would otherwise drop straight to the bottom line.",
          citeIds: ["didi-20f-2025"],
          kind: "analysis",
        },
        {
          text: "That is why comparing raw revenue across Uber ($52.0B), Grab ($3.37B), and DiDi (RMB 226.7B) misleads beginners instantly. Compare trip scale, segment contribution, and underlying energy/labor cost instead: at 18.24 billion core platform transactions, DiDi's physical footprint remains unmatched globally.",
          citeIds: ["didi-20f-2025", "uber-10k-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: China Mobility vs. International",
          body: "China Mobility operates as a mature, lower-growth cash engine competing intensely on price against Amap aggregators; International (Brazil's 99, Mexico, etc.) operates as a high-growth investment pillar expanding faster than China — mirroring how Amazon Web Services or Uber Eats balanced core segments.",
          kind: "analysis",
          citeIds: ["didi-20f-2025"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Defending China while building a second global engine",
      lead: "Locked inside fierce domestic aggregator competition, DiDi bets simultaneously on EV cost leadership, robotaxis, and Latin American scale.",
      paragraphs: [
        {
          text: "DiDi's domestic moat rests on unmatched liquidity and EV infrastructure. Even when riders check prices inside Amap or Meituan, DiDi's density delivers faster pickups across Tier 1 through Tier 4 Chinese cities, while Xiaoju lowers daily charging and leasing costs for full-time drivers.",
          citeIds: ["didi-20f-2025"],
          kind: "analysis",
        },
        {
          text: "Internationally, 99 in Brazil and DiDi in Mexico provide crucial diversification outside China — replicating Uber's exact playbook in reverse. Rather than trying to crack San Francisco or London head-on, DiDi targets fast-growing, mobile-first Latin American megacities where its dispatch engineering, safety tooling, and price competitiveness challenge Uber directly.",
          citeIds: ["wiki-didi", "didi-20f-2025"],
          kind: "analysis",
        },
        {
          text: "Meanwhile, DiDi continues funding autonomous-driving R&D internally alongside Chinese EV manufacturers — betting that dense domestic mapping and fleet-ops data will eventually position DiDi at the center of China's commercial robotaxi networks.",
          citeIds: ["didi-20f-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Reverse disruption in Latin America",
          body: "Uber exited China to DiDi in 2016 — yet DiDi didn't stop competing with Uber. By buying Brazil's 99 and expanding aggressively across Mexico, DiDi turned Latin America into the enduring global rematch between the world's two largest ride-hailing platforms.",
          kind: "analysis",
          citeIds: ["wiki-didi"],
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Designing trust, throughput, and fairness at 50M trips a day",
      lead: "At DiDi's immense scale, a 0.1% bug or safety failure affects tens of thousands of people before lunch.",
      paragraphs: [
        {
          text: "DiDi's PM history divides cleanly into pre-2018 and post-2018. Before 2018, growth metrics dominated — Hitch even leaned lightly into social profiles that inadvertently worsened passenger vulnerability. After the tragic 2018 incidents, safety evolved from a secondary policy tab into hard-coded architectural gates: facial liveness scans before shifts, automatic route-deviation checks, one-tap police links, and strict background verification.",
          citeIds: ["wiki-didi"],
          kind: "reporting",
        },
        {
          text: "Second, DiDi illustrates the brutal power of aggregation platforms over consumer habit. In China, Amap (a mapping app users already open daily for directions) commoditized basic ride-hailing by turning fleets into interchangeable price tiles. To defend repeat direct opens, DiDi invests in predictable comfort tiers, reliable EV cabins, corporate travel accounts, and seamless WeChat/Alipay convenience.",
          kind: "analysis",
        },
        {
          text: "Third, China's dense megacities showcase algorithmic batching at extreme density. Pairing riders along multi-lane elevated expressways, guiding passengers cleanly to numbered mall pickup bays (preventing curb gridlock), and balancing driver shift fatigue require continuous human-factors design alongside raw ETA math.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "PM lesson: safety is never 'post-MVP'",
          body: "In physical marketplaces where strangers enter moving vehicles, safety failures compound exponentially across public trust and regulatory license. Hard-coding verification and rapid escalation protects users — and preserves the business's very right to exist.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Sovereign data law, safety reckoning, and VIE governance risk",
      lead: "DiDi's story shows that legal and sovereign license to operate sits directly on the critical path of global tech platforms.",
      paragraphs: [
        {
          text: "No case study highlights geopolitical and regulatory risk as vividly as DiDi's June 2021 NYSE IPO and subsequent RMB 8.026B CAC penalty. Removing an app from domestic stores for 18 months wiped tens of billions in market value overnight — underscoring how real-time civilian location data is treated as a matter of national security.",
          citeIds: ["scmp-didi-fine"],
          kind: "reporting",
        },
        {
          text: "Domestically, drivers continue pushing back against intensifying fare pressure created by aggregator price wars and rising licensed EV fleet saturation across major Chinese cities, where long hours are often needed to hit historic income targets.",
          citeIds: ["didi-20f-2025"],
          kind: "analysis",
        },
        {
          text: "For international public investors, DiDi's Cayman Islands VIE structure and OTC listing (DIDIY) create persistent valuation discounts — reflecting both lower trading liquidity and legal separation between foreign shareholders and mainland Chinese operating licenses.",
          citeIds: ["didi-20f-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: Variable Interest Entity (VIE)",
          body: "China restricts direct foreign ownership of certain internet and mapping licenses. Many Chinese tech giants therefore list an offshore Cayman Islands shell company that earns profits via contracts with domestic operating firms. It enabled decades of U.S. IPOs — but carries unique legal and delisting risks.",
          kind: "analysis",
          citeIds: ["didi-20f-2025"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Profitable, resilient, massive — and still waiting on Hong Kong",
      lead: "Entering 2026, DiDi runs the world's largest ride-hailing trip engine quietly outside major stock exchanges.",
      paragraphs: [
        {
          text: "Few analysts in mid-2022 predicted DiDi would emerge from NYSE delisting and an RMB 8.026B penalty processing 18.24 billion annual transactions and generating RMB 226.7B in FY25 revenue. Its domestic China Mobility core remains remarkably durable (RMB 201.9B), while International (4.51B annual transactions) delivers fast-compounding growth across Latin America.",
          citeIds: ["didi-20f-2025", "scmp-didi-fine"],
          kind: "disclosed",
        },
        {
          text: "The overarching capital-markets question remains whether — and when — DiDi pursues a formal Hong Kong Stock Exchange relisting to exit OTC trading, unlock institutional liquidity, and crystallize the value of its EV, robotaxi, and international businesses.",
          kind: "analysis",
        },
        {
          text: "What remains unknown publicly: exact timing of any Hong Kong relisting, standalone profitability of Brazil (99) vs. Mexico, city-by-city EV fleet utilization and driver net hourly take-home, and exact CAC/LTV economics across WeChat mini-programs versus Amap aggregator traffic.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Why DiDi still matters to every PM globally",
          body: "From EV charging integration (Xiaoju) to super-app mini-programs, aggregator defense, and extreme-scale safety design, China's mobility market routinely previews operational challenges Western cities confront five years later.",
          kind: "analysis",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Stakeholder perspectives (contextualized)",
    note: "General themes observed across China and Latin America — qualitative context, not formal polling.",
    items: [
      {
        role: "Rider / Customer",
        dateContext: "2023–2025",
        summary:
          "Chinese riders praise ultra-fast ETAs, quiet modern electric vehicles, and convenient pickup bay pins, while frequently price-shopping across Amap and competing fleets inside one screen.",
        citeIds: ["wiki-didi"],
      },
      {
        role: "Driver / Partner",
        dateContext: "2023–2025",
        summary:
          "Full-time drivers note electric cars sharply cut daily energy costs via Xiaoju charging, while heavier vehicle supply and aggregator price competition keep per-trip margins tight.",
        citeIds: ["didi-20f-2025"],
      },
      {
        role: "City / Regulator",
        dateContext: "2021–2025",
        summary:
          "Chinese regulators enforce strict vehicle/driver licensing, safety reporting, and sovereign data-protection standards — exemplified by the 2021–2022 cybersecurity remediation.",
        citeIds: ["scmp-didi-fine"],
      },
      {
        role: "Merchant / Fleet Partner",
        dateContext: "2024–2025",
        summary:
          "In Brazil (99) and Mexico, local restaurants and fleet operators view DiDi as an essential price and demand challenger counterbalancing Uber and iFood.",
        citeIds: ["didi-20f-2025"],
      },
    ],
  },
  sources: [
    {
      id: "didi-20f-2025",
      title: "DiDi Global Inc. SEC Form 20-F Filings & Annual Results (FY21–FY25)",
      publisher: "U.S. SEC / DiDi Global Inc.",
      url: "https://www.sec.gov/edgar/browse/?CIK=1854545",
      publishedDate: "2026-04",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Primary source for FY21–FY25 revenues (RMB 173.8B / 140.8B / 192.4B / 206.8B / 226.7B), China Mobility (RMB 160.5B / 125.9B / 175.0B / 185.7B / 201.9B), International, net profit, and 18.24B transactions.",
    },
    {
      id: "scmp-didi-fine",
      title: "China fines DiDi Global RMB 8.026B for cybersecurity violations",
      publisher: "South China Morning Post",
      url: "https://www.scmp.com/",
      publishedDate: "2022-07-21",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
      note: "Documented CAC penalty following the 2021 cybersecurity review and June 2022 NYSE delisting.",
    },
    {
      id: "uber-10k-2025",
      title: "Uber Technologies, Inc. FY2025 Form 10-K (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1543151",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Referenced solely for global annual trip comparison (Uber 13.6B vs. DiDi 18.24B core transactions).",
    },
    {
      id: "wiki-didi",
      title: "DiDi — Corporate history, Kuaidi, Uber China, 99 & Hitch overview",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/DiDi",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Encyclopedia overview",
    },
    {
      id: "wiki-bolt",
      title: "Bolt (company) — 2017 DiDi strategic investment overview",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Bolt_(company)",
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
