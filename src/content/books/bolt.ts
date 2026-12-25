import type { CompanyBook } from "../types";

export const boltBook: CompanyBook = {
  slug: "bolt",
  name: "Bolt",
  editionNumber: "Story 05",
  subtitle:
    "How a 19-year-old in Estonia turned a €5,000 family loan into Europe & Africa's profitable multi-mobility challenger",
  parentRelationship:
    "Independent privately held company: Bolt Technology OÜ (headquartered in Tallinn, Estonia). Not publicly traded; active IPO preparations were put on hold as Bolt reached its first full-year net profit in 2025.",
  currentStatus:
    "Private (Bolt Technology OÜ) · First full-year net profit in FY25 (€0.9M) on €2.27B revenue",
  founded: "August 2013 in Tallinn, Estonia (as Taxify; rebranded Bolt in March 2019)",
  founders: ["Markus Villig", "Martin Villig", "Oliver Leisalu"],
  headquarters: "Tallinn, Estonia",
  geographies:
    "50+ countries and 850+ cities across Europe, Africa, parts of Asia (e.g., Taiwan), and newer launches including Canada and New Zealand.",
  primaryOffering:
    "Ride-hailing (cars & taxis), Bolt Food & Bolt Market (food/grocery delivery), Bolt Drive (car-sharing), and shared e-scooters/e-bikes.",
  oneMinuteSummary:
    "Started in August 2013 by 19-year-old Markus Villig with a €5,000 loan from his parents in Tallinn, Estonia, Taxify focused relentlessly on frugal execution, lower driver commissions, and underserved European and African cities. Rebranded as Bolt in 2019, it grew into a multi-modal super-app serving 200M+ customers across 50+ countries, hit €2.27B in FY25 revenue, acquired Danish EV taxi operator Viggo, and posted its first-ever full-year net profit (~€0.9M) in 2025.",
  readingTimeMinutes: 13,
  visual: {
    orbitIndex: 5,
    orbitRadius: 28.8,
    planetSize: 1.4,
    orbitSpeed: 0.017,
    startAngle: 5.55,
    color: "#34d186",
    secondaryColor: "#14532d",
    tagline: "Tallinn's ultra-frugal challenger taking on Uber across Europe and Africa.",
    regionLabel: "Europe & Africa (50+ countries)",
    foundingYear: 2013,
    parentNote: "Private company (Estonia)",
  },
  flowDiagram: {
    title: "How Bolt combines ride-hailing, micromobility, car-sharing, and food delivery",
    caption: "Orbitory-created original diagram of Bolt's capital-efficient European/African mobility stack.",
    nodes: [
      {
        role: "Customer",
        summary: "200M+ registered customers across 50+ countries using one urban transport app.",
        steps: [
          "Switches between affordable rides, e-scooters, e-bikes, and Bolt Drive car-sharing",
          "Orders groceries or takeout via Bolt Food / Bolt Market in supported cities",
          "Benefits from lower-commission competitive pricing in Europe & Africa",
        ],
      },
      {
        role: "Platform",
        summary: "Lean Tallinn-engineered platform built for low overhead and rapid city launches.",
        steps: [
          "Shares customer accounts and payment rails across 4 mobility/delivery verticals",
          "Maintains lower commission structures than larger incumbents to win drivers",
          "Begins autonomous-vehicle partnerships (e.g., Pony.ai) for future European robotaxis",
        ],
      },
      {
        role: "Merchant",
        summary: "EV taxi fleets (including acquired Viggo), restaurants, and local grocers.",
        steps: [
          "Partner fleets supply licensed EVs and drivers across regulated EU markets",
          "Restaurants fulfill orders through Bolt Food",
          "Bolt acquires/operates micromobility fleets where city permits allow",
        ],
      },
      {
        role: "Courier",
        summary: "4.5M+ drivers, couriers, and partners globally.",
        steps: [
          "Chooses ride-hailing, taxi dispatch, or food delivery",
          "Retains a higher percentage of fares in markets where Bolt undercuts Uber's fee",
          "Accepts cash or card rides depending on local country norms",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Bolt Technology OÜ",
    caption: "Orbitory-created original diagram based on Bolt's audited Estonian annual reports (EUR).",
    steps: [
      {
        actor: "Rider / Customer",
        action: "Pays trip, rental, or order fee",
        detail: "Ride fare, per-minute scooter/Bolt Drive rental, or Bolt Food basket.",
      },
      {
        actor: "Bolt Technology OÜ",
        action: "Retains platform revenue (~€2.27B FY25)",
        detail: "Ride-hailing accounts for ~81%–82% of revenue, food/grocery delivery ~11%, and shared rentals (scooters/bikes/car-sharing) ~8%.",
      },
      {
        actor: "Drivers & Couriers",
        action: "Receive fare earnings",
        detail: "Ride fare minus Bolt's commission (historically marketed as lower than rivals in key EU/African markets).",
      },
      {
        actor: "Fleet Hardware & Ops",
        action: "Funds scooters, cars & R&D",
        detail: "Maintenance/depreciation of shared e-scooters/Bolt Drive vehicles plus AI & autonomous partnership investments.",
      },
    ],
    definitionsNote:
      "Note: Because Bolt is a private Estonian company, it files statutory annual reports in Tallinn (in EUR) rather than quarterly U.S. SEC 10-Q/10-K filings. Metrics like Gross Bookings and city-level margins are not routinely broken out publicly.",
  },
  timeline: [
    {
      date: "2013-08",
      title: "Taxify founded in Tallinn with a €5,000 loan",
      summary: "19-year-old Markus Villig skipped university to build Taxify, personally signing up Tallinn taxi drivers on the street.",
      category: "Origin",
      citeIds: ["bolt-company", "wiki-bolt"],
    },
    {
      date: "2016–2018",
      title: "Fast expansion into Africa & Central/Eastern Europe",
      summary: "Entered South Africa, Kenya, Nigeria, and Eastern European cities overlooked by well-funded U.S. rivals.",
      category: "Market",
      citeIds: ["wiki-bolt"],
    },
    {
      date: "2019-03",
      title: "Rebranded from Taxify to Bolt",
      summary: "Adopted the Bolt name to signal expansion beyond taxis into e-scooters, food delivery (Bolt Food), and car-sharing (Bolt Drive).",
      category: "Product",
      citeIds: ["bolt-company", "wiki-bolt"],
    },
    {
      date: "2022–2024",
      title: "Revenue climbs from €1.24B to €1.99B",
      summary: "Scales across 50+ countries while trimming net losses dramatically (FY24 net loss ~€102.6M).",
      category: "Market",
      citeIds: ["err-bolt-2025", "wiki-bolt"],
    },
    {
      date: "2025",
      title: "First full-year net profit & Viggo acquisition",
      summary: "FY25 revenue grew 14% to €2.27B with €19.5M operating profit and ~€0.9M net profit; acquired Danish electric taxi operator Viggo and expanded into Canada, NZ, Taiwan, and Greece.",
      category: "Market",
      citeIds: ["err-bolt-2025"],
    },
    {
      date: "2025–2026",
      title: "IPO placed on hold; AV partnerships announced",
      summary: "CEO Markus Villig paused active IPO preparations while announcing autonomous-vehicle partnerships (including Pony.ai) targeting European robotaxis.",
      category: "Product",
      citeIds: ["bolt-company", "err-bolt-2025"],
    },
  ],
  growthSeries: {
    title: "Bolt Technology OÜ Annual Revenue (FY22–FY25)",
    subtitle: "Reported annual statutory figures · EUR billion",
    currency: "EUR billion",
    unit: "billion",
    periodNote: "Calendar years ending December 31 from Bolt's Estonian annual reports and ERR reporting.",
    sourceNote: "Bolt Technology OÜ annual report coverage via ERR News (public broadcaster of Estonia).",
    citeIds: ["err-bolt-2025", "wiki-bolt"],
    primaryLabel: "Annual Revenue (€B)",
    primaryPoints: [
      { period: "FY22", value: 1.24 },
      { period: "FY23", value: 1.70 },
      { period: "FY24", value: 1.99 },
      { period: "FY25", value: 2.27 },
    ],
    caveat: "Private-company audited totals in EUR. FY25 marked Bolt's first full-year net profit (~€0.9M) vs. a ~€102.6M net loss in FY24. Gross Bookings are not publicly disclosed.",
  },
  strategicBets: [
    {
      title: "Extreme frugality as a structural moat",
      when: "2013–present",
      bet: "Build with a fraction of Uber's funding and pass operating efficiency back as lower driver commissions and rider fares.",
      whyItMadeSense:
        "Operating out of Tallinn gave Bolt dramatically lower engineering and HQ burn than San Francisco rivals.",
      outcome:
        "Achieved €2.27B FY25 revenue and profitability without raising tens of billions in venture capital.",
      tradeoff:
        "Smaller marketing budgets make cracking mature Western markets like London and Paris harder.",
      analysisLabel: "Observed outcome",
      citeIds: ["bolt-company", "err-bolt-2025"],
    },
    {
      title: "Winning overlooked Africa & Eastern Europe first",
      when: "2016–2022",
      bet: "Launch aggressively in markets where Uber either under-invested or exited.",
      whyItMadeSense:
        "High urban demand paired with lower customer acquisition cost yielded faster path to leadership.",
      outcome:
        "Bolt became a household brand across 50+ countries and 850+ cities.",
      tradeoff:
        "Emerging-market currencies, cash handling, and safety challenges require constant local management.",
      analysisLabel: "Observed outcome",
      citeIds: ["bolt-company", "wiki-bolt"],
    },
    {
      title: "Multi-modal European mobility (scooters + Bolt Drive + Food)",
      when: "2019–present",
      bet: "Bundle cars, e-scooters, car-sharing, and delivery so citizens can ditch private car ownership.",
      whyItMadeSense:
        "Short urban hops convert naturally into scooter/car-share trips inside the same app.",
      outcome:
        "Diversified ~19% of FY25 revenue outside ride-hailing (~11% food/grocery, ~8% shared rentals).",
      tradeoff:
        "Physical hardware (scooters & shared cars) ties up capital and requires city permit renewals.",
      analysisLabel: "Mixed outcome",
      citeIds: ["err-bolt-2025"],
    },
  ],
  criticisms: [
    {
      theme: "Safety scrutiny in high-growth African markets",
      period: "Ongoing",
      summary:
        "Drivers and riders in South Africa, Kenya, and Nigeria have raised recurring safety concerns, prompting protests and regulatory reviews.",
      companyResponse:
        "Bolt rolled out rider verification, trip audio recording, SOS buttons, and stricter driver onboarding requirements.",
      citeIds: ["wiki-bolt"],
    },
    {
      theme: "Private disclosure limits & delayed IPO",
      period: "Ongoing",
      summary:
        "Unlike NYSE/Nasdaq peers Uber, Lyft, and Grab, Bolt's private status means investors and readers see less granular quarterly data (no routine Gross Bookings or segment EBITDA).",
      companyResponse:
        "Bolt files audited statutory annual reports in Estonia and keeps IPO timing flexible while focusing on profitable growth.",
      citeIds: ["err-bolt-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "Annual Revenue (EUR)",
      shortLabel: "Audited top line",
      plainDefinition: "Total revenue recognized across ride-hailing, food/grocery delivery, and micromobility rentals.",
      formula: "Ride commissions + Delivery fees + Scooter/Bolt Drive rental revenue",
      workedExample: "Illustrative: €2.27B FY25 (+14% YoY) from €1.99B FY24.",
      decisionUse: "Primary public indicator of Bolt's growth as a private company.",
      caveat: "Mixes marketplace fees (rides/food) with direct rental revenue (scooters/cars).",
      companyObservedValue: "€2.27 billion (+14% YoY)",
      companyObservedPeriod: "FY2025 (Estonian annual report)",
      valueStatus: "Disclosed",
      citeIds: ["err-bolt-2025"],
    },
    {
      term: "Net Profit / Operating Profit",
      shortLabel: "Profitability milestone",
      plainDefinition: "Operating earnings before financing/tax, and bottom-line profit after all costs.",
      formula: "Revenue − Operating costs = Operating profit",
      workedExample: "Illustrative: €19.5M operating profit on €2.27B revenue ≈ 0.86% operating margin.",
      decisionUse: "Proves Bolt crossed breakeven cleanly without relying on constant venture rounds.",
      caveat: "Razor-thin net profit (€0.9M) leaves limited cushion against aggressive price wars.",
      companyObservedValue: "€19.5M operating profit; ~€0.9M net profit",
      companyObservedPeriod: "FY2025",
      valueStatus: "Disclosed",
      citeIds: ["err-bolt-2025"],
    },
    {
      term: "Global Customers & Partners",
      shortLabel: "Network scale",
      plainDefinition: "Cumulative customers and registered driver/courier/merchant partners.",
      formula: "Total registered accounts across 50+ countries",
      workedExample: "Illustrative: 200M+ customers and 4.5M+ partners.",
      decisionUse: "Shows footprint breadth across Europe and Africa.",
      caveat: "Cumulative registered totals are larger than active monthly users (MTUs are not disclosed).",
      companyObservedValue: "200M+ customers; 4.5M+ partners",
      companyObservedPeriod: "2025–2026 (official site)",
      valueStatus: "Disclosed",
      citeIds: ["bolt-company"],
    },
    {
      term: "Gross Bookings, MTUs & City Take Rates",
      shortLabel: "Private company unknowns",
      plainDefinition: "Total rider spend before commissions, active monthly transacting users, and per-city margins.",
      formula: "Not publicly reported",
      workedExample: "Illustrative only: If Uber's take rate is 25% and Bolt's is 15%, Bolt needs higher trip volume to match revenue.",
      decisionUse: "Would allow direct apples-to-apples comparison against Uber and Lyft.",
      caveat: "Because Bolt is private, these metrics are not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "Europe's frugal answer to Silicon Valley ride-hailing",
      lead: "Built out of Tallinn, Estonia with a €5,000 family loan, Bolt reached 50+ countries, €2.27B in FY25 revenue, and its first full-year net profit in 2025.",
      paragraphs: [
        {
          text: "While rivals raised tens of billions to fight globally, Bolt proved disciplined unit economics and overlooked European/African cities could create a profitable multi-modal challenger to Uber.",
          citeIds: ["bolt-company", "err-bolt-2025"],
          kind: "reporting",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "A 19-year-old walking Tallinn streets to recruit taxis",
      lead: "In 2013, Markus Villig borrowed €5,000 from his parents, hired engineers, and personally signed up Tallinn's first 50 taxi drivers.",
      paragraphs: [
        {
          text: "Originally named Taxify, the startup kept HQ lean in Estonia while competing fiercely on lower commissions and faster app performance — later rebranding to Bolt in March 2019.",
          citeIds: ["bolt-company", "wiki-bolt"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "From Taxify to €2.27B profitable mobility group",
      lead: "Every phase emphasized doing more with less capital.",
      paragraphs: [
        {
          text: "FY25 capped a remarkable turnaround: revenue rose 14% to €2.27B, operating profit hit €19.5M, net profit turned positive (~€0.9M), and Bolt expanded into Denmark (Viggo acquisition), Canada, New Zealand, Taiwan, and Greece.",
          citeIds: ["err-bolt-2025"],
          kind: "disclosed",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "One app built to replace the private car",
      lead: "Bolt blends ride-hailing (~81%–82% of revenue), food/grocery delivery (~11%), and shared scooters/bikes/car-sharing (~8%).",
      paragraphs: [
        {
          text: "This multi-modal mix aligns tightly with European city centers pushing to reduce private car ownership and expand EV fleets.",
          citeIds: ["bolt-company", "err-bolt-2025"],
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Crossing breakeven with lower fees",
      lead: "How does a challenger undercut Uber and still earn €19.5M operating profit?",
      paragraphs: [
        {
          text: "Bolt's edge is structural cost discipline: lean Tallinn engineering, selective expansion, and disciplined scooter/car-share utilization turned a €102.6M FY24 loss into a slim FY25 profit.",
          citeIds: ["err-bolt-2025"],
          kind: "analysis",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Private flexibility and early AV alliances",
      lead: "Holding off on an IPO gives Bolt room to invest in AI and autonomous-vehicle partnerships without quarterly earnings pressure.",
      paragraphs: [
        {
          text: "Collaborations with autonomous-tech partners like Pony.ai signal Bolt's intent to stay relevant as European cities slowly pilot robotaxis.",
          citeIds: ["err-bolt-2025"],
          kind: "reporting",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Frugal marketplaces: winning on price + speed",
      lead: "Bolt shows you don't need to invent a brand-new product category to build a billion-euro company.",
      paragraphs: [
        {
          text: "By entering underserved markets early, running ultra-lean overhead, and giving drivers slightly better economics than incumbents, Bolt turns small per-trip advantages into compounding city supply.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Safety, scooter regulation, and private-company opacity",
      lead: "Operating across 50+ countries means balancing EU labor directives against emerging-market safety risks.",
      paragraphs: [
        {
          text: "Bolt has faced safety scrutiny in African markets alongside European city restrictions on e-scooter parking and fleet caps.",
          citeIds: ["wiki-bolt"],
          kind: "reporting",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Profitable, private, and expanding beyond Europe",
      lead: "With Lyft acquiring FreeNow in 2025, European ride-hailing is now a fierce three-way contest: Uber, Bolt, and Lyft/FreeNow.",
      paragraphs: [
        {
          text: "Bolt's biggest open questions are whether it can defend thin profit margins in Europe, deepen African safety/trust, and pick the right moment for a future public listing.",
          citeIds: ["err-bolt-2025"],
          kind: "analysis",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Rider & driver perspectives (contextualized)",
    note: "General themes observed across European & African markets — anecdotal context, not formal polling.",
    items: [
      {
        role: "Customer",
        dateContext: "2024–2025",
        summary: "Urban riders praise Bolt for beating Uber prices in many European cities and offering quick scooter hops for short trips.",
        citeIds: ["bolt-company"],
      },
      {
        role: "Courier / Rider",
        dateContext: "2024–2025",
        summary: "Many drivers appreciate lower commission tiers in select markets, while calling for strong safety enforcement and stable net fares.",
        citeIds: ["wiki-bolt"],
      },
      {
        role: "Merchant / Restaurant",
        dateContext: "2024–2025",
        summary: "Independent European restaurants treat Bolt Food as an incremental delivery channel alongside Wolt/Deliveroo/Uber Eats.",
        citeIds: ["bolt-company"],
      },
    ],
  },
  sources: [
    {
      id: "err-bolt-2025",
      title: "Bolt posts first-ever net profit (FY2025 annual report)",
      publisher: "ERR News (Estonian Public Broadcasting)",
      url: "https://news.err.ee/1609731921/bolt-posts-first-ever-net-profit",
      publishedDate: "2026",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
      note: "Reports Bolt's FY25 €2.27B revenue, €19.5M operating profit, first full-year net profit, Viggo acquisition, and expansion markets.",
    },
    {
      id: "bolt-company",
      title: "Bolt — Company Overview & Global Footprint",
      publisher: "Bolt Technology OÜ",
      url: "https://bolt.eu/en/company/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Official company site",
      note: "Official mission, 200M+ customers, 4.5M+ partners, and 50+ country coverage.",
    },
    {
      id: "wiki-bolt",
      title: "Bolt (company) — Taxify origin, rebrand & historical financials",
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
      asset: "Marketplace flow, money flow & FY22–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited annual reports.",
    },
  ],
  lastVerified: "2026-12-25",
};
