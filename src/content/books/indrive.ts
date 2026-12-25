import type { CompanyBook } from "../types";

export const indriveBook: CompanyBook = {
  slug: "indrive",
  name: "inDrive",
  editionNumber: "Story 09",
  subtitle:
    "How a −45°C Siberian taxi boycott became the world's #2 most-downloaded ride-hailing app by killing black-box surge pricing",
  parentRelationship:
    "Independent privately held company: inDrive (originally founded as inDriver in Yakutsk, Russia in 2012–2013; now headquartered in Mountain View, California, United States, having shifted corporate/operational hubs internationally including major operations in Kazakhstan and Cyprus). Key institutional backers include Insight Partners, General Catalyst ($300M cumulative hybrid financing facility across 2023–2024), and LETA Capital. Valued at $1.23B in its 2021 Series C round; preparing for a prospective U.S. IPO.",
  currentStatus:
    "Private · Profitable · FY25 preliminary Gross Bookings $6.4B (+30% YoY) & revenue $601.6M (+31% YoY) · ~47–48 countries",
  founded: "January 2012 (grassroots social-media group in Yakutsk); formally incorporated June 24, 2013 as inDriver; rebranded inDrive in 2022",
  founders: ["Arsen Tomsky"],
  headquarters: "Mountain View, California, United States",
  geographies:
    "47–48 countries and 1,200+ cities across Latin America (Mexico, Colombia, Peru, Brazil, Chile), South & Southeast Asia (Pakistan, India, Indonesia, Nepal, Philippines), MENA & Africa (Egypt, Morocco, South Africa, Nigeria), Central Asia (Kazakhstan), and selective expansion corridors including Miami/U.S. pilots.",
  primaryOffering:
    "Peer-to-peer 'name-your-own-fare' passenger ride-hailing (City rides, Comfort, Intercity city-to-city rides), courier delivery, freight trucking (inDrive.Freight), local services/handyman marketplace, and nascent financial services (inDrive.Money) — all centered around transparent human negotiation rather than algorithmic surge multipliers.",
  oneMinuteSummary:
    "When temperatures plunged to −45°C in Yakutsk, Siberia during January 2012, local taxi dispatchers abruptly doubled fares across the frozen city. Outraged residents rebelled by creating a social-media group to offer rides directly at fair, agreed-upon prices. Entrepreneur Arsen Tomsky spotted an enduring global truth: algorithmic black-box pricing breeds resentment on both sides of the car window. Turning that grassroots boycott into inDriver (founded June 2013; rebranded inDrive in 2022) and relocating global headquarters to Mountain View, California, Tomsky expanded profitably without burning billions on U.S.-style marketing wars — targeting mid-tier emerging cities across Latin America, Pakistan, Egypt, Kazakhstan, and India where riders and drivers fiercely value price negotiation and ultra-low commissions. By 2024–2025, Sensor Tower ranked inDrive the #2 most-downloaded ride-hailing app globally behind only Uber, surpassing 400M cumulative downloads and 5B+ cumulative transactions. Preliminary FY25 disclosures revealed $6.4B in Gross Bookings (+30% YoY), $601.6M in revenue (+31% YoY), and positive teens-level EBITDA profitability — putting one of mobility's most unlikely underdogs on the doorstep of a prospective U.S. IPO.",
  readingTimeMinutes: 28,
  visual: {
    orbitIndex: 9,
    orbitRadius: 41.6,
    planetSize: 1.36,
    orbitSpeed: 0.012,
    startAngle: 4.50,
    color: "#a3e635",
    secondaryColor: "#365314",
    tagline: "Born from a −45°C Siberian protest, now the #2 most-downloaded ride-hail app worldwide.",
    regionLabel: "Global (47+ countries, emerging focus)",
    foundingYear: 2012,
    parentNote: "Private · HQ Mountain View, CA · P2P bid model",
  },
  flowDiagram: {
    title: "How inDrive's peer-to-peer fare negotiation replaces black-box surge pricing",
    caption:
      "Orbitory-created original diagram of inDrive's bidirectional offer-and-accept marketplace.",
    nodes: [
      {
        role: "Customer",
        summary: "Price-conscious riders across emerging-market cities who propose their own trip fare.",
        steps: [
          "Enters pickup, destination, and personally proposed fare (guided by a suggested range)",
          "Receives live counter-offers from multiple nearby drivers showing car model, rating, and ETA",
          "Picks the exact driver and price they prefer — paying via cash or local instant transfer",
        ],
      },
      {
        role: "Platform",
        summary: "inDrive acts as a lightweight transparent bulletin board rather than a pricing tyrant.",
        steps: [
          "Broadcasts rider's fare request simultaneously to nearby drivers within radius",
          "Displays competing bids neutrally without hidden algorithmic surge multipliers",
          "Charges drivers an unusually low commission (often ~5%–10% vs. 20%–30% at legacy rivals)",
        ],
      },
      {
        role: "Merchant",
        summary: "Small shippers, freight haulers, intercity shuttle drivers, and local service pros.",
        steps: [
          "Small businesses post on-demand courier or heavy cargo loads via inDrive.Freight",
          "Intercity travelers and drivers negotiate direct city-to-city seats across long highways",
          "Skilled tradespeople bid transparently for home repair and local errand gigs",
        ],
      },
      {
        role: "Courier",
        summary: "Independent drivers who reject or counter low fares freely without acceptance penalties.",
        steps: [
          "Sees exact destination, distance, rider rating, and offered fare upfront before responding",
          "Accepts immediately or sends a single higher counter-offer matching fuel/traffic reality",
          "Keeps ~90%+ of agreed fares (often paid directly in cash, settling platform balance separately)",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside inDrive's low-commission marketplace",
    caption:
      "Orbitory-created original diagram illustrating why $6.4B in Gross Bookings yields $601.6M in revenue (~9.4% implied headline ratio).",
    steps: [
      {
        actor: "Rider",
        action: "Pays negotiated fare",
        detail:
          "Exact peer-agreed trip price — settled directly via cash, QR transfer, or wallet in cash-heavy emerging markets. Zero hidden algorithmic surge surcharge.",
      },
      {
        actor: "Driver / Partner",
        action: "Retains ~90%+ of fare",
        detail:
          "Because inDrive keeps commissions lean (typically single-digit to low-double-digit percentages depending on city), drivers keep markedly more take-home cash per kilometer than on high-commission incumbents.",
      },
      {
        actor: "inDrive Platform",
        action: "Recognizes lean take rate (~9.4% FY25)",
        detail:
          "In preliminary FY25 results, inDrive generated $601.6M in revenue on $6.4B in Gross Bookings (~9.4% implied ratio), relying on lean engineering, organic word-of-mouth, and minimal promo burn to stay profitable.",
      },
      {
        actor: "Growth Financing Partners",
        action: "Fund expansion via hybrid capital",
        detail:
          "Instead of heavy equity dilution, inDrive used General Catalyst's expanded $300M hybrid financing facility (2023–2024) to fund global city launches and marketing repaid from operating cash flows.",
      },
    ],
    definitionsNote:
      "Transparency caveat: Because inDrive is privately held, historical FY22–FY23 full audited financial statements, country-level profit margins, and cash balances are not publicly filed with the SEC. Preliminary FY25 figures ($6.4B Gross Bookings; $601.6M revenue; positive teens EBITDA margin) come directly from inDrive's official 2025 corporate update and press reporting.",
  },
  timeline: [
    {
      date: "2012-01",
      title: "−45°C Yakutsk taxi boycott sparks social-media rides group",
      summary:
        "During an extreme Siberian cold snap when local taxi companies colluded to double fares, students in Yakutsk launched a social-media group ('Independent Drivers') where passengers proposed fares and drivers volunteered directly.",
      category: "Origin",
      citeIds: ["wiki-indrive", "indrive-home", "stanford-indrive"],
    },
    {
      date: "2013-06",
      title: "Arsen Tomsky incorporates inDriver",
      summary:
        "Seeing the grassroots community swell past tens of thousands of members, local internet entrepreneur Arsen Tomsky officially launched the inDriver mobile app on June 24, 2013 to formalize direct peer-to-peer fare negotiation.",
      category: "Origin",
      citeIds: ["wiki-indrive"],
    },
    {
      date: "2014–2017",
      title: "Expands across Russia, Kazakhstan, and CIS mid-tier cities",
      summary:
        "Targeting underserved secondary cities overlooked by capital-intensive incumbents, inDriver expanded swiftly across Siberia, Central Asia, and notably Kazakhstan — proving word-of-mouth beat expensive billboard blitzes.",
      category: "Market",
      citeIds: ["wiki-indrive", "tadviser-indrive"],
    },
    {
      date: "2018–2019",
      title: "Breaks out into Latin America, Africa, and South Asia",
      summary:
        "Bypassing hyper-expensive New York and London, inDriver swept into Mexico, Colombia, Peru, Egypt, Pakistan, and India — winning price-sensitive commuters tired of erratic surge pricing and driver-unfriendly commissions.",
      category: "Market",
      citeIds: ["wiki-indrive"],
    },
    {
      date: "2021-09",
      title: "$150M Series C crowns inDrive a $1.23B unicorn",
      summary:
        "Insight Partners led a $150M round alongside General Catalyst and LETA Capital, valuing the company at $1.23B and fueling accelerated expansion into new verticals like intercity travel and freight.",
      category: "Funding & Listing",
      citeIds: ["tadviser-indrive"],
    },
    {
      date: "2022",
      title: "Rebrands as inDrive & shifts global HQ to Mountain View",
      summary:
        "Separating structurally from its historical Russian origins amid geopolitical upheaval, the company officially rebranded from inDriver to inDrive ('Inner Drive') and anchored corporate headquarters in Mountain View, California.",
      category: "Crisis & Exit",
      citeIds: ["wiki-indrive", "raem-indrive"],
    },
    {
      date: "2023-02",
      title: "Secures $150M hybrid financing from General Catalyst",
      summary:
        "Avoiding down-round venture dilution during the 2023 tech freeze, inDrive closed a novel $150M non-dilutive hybrid financing instrument from General Catalyst to supercharge market launches.",
      category: "Funding & Listing",
      citeIds: ["indrive-gc", "itbrief-indrive"],
    },
    {
      date: "2024-03",
      title: "General Catalyst expands facility to $300M total",
      summary:
        "Following strong 2023 growth (reported 54% net revenue rise), General Catalyst doubled its financing commitment with an additional $150M tranche — bringing total hybrid capacity to $300M.",
      category: "Funding & Listing",
      citeIds: ["indrive-gc", "raem-indrive", "tfn-indrive"],
    },
    {
      date: "2024-12",
      title: "Crosses 5B+ cumulative transactions; #2 most-downloaded globally",
      summary:
        "Sensor Tower data confirmed inDrive held its #2 global ride-hailing download rank for the third consecutive year (trailing only Uber) across ~48 countries, while surpassing 5 billion cumulative completed deals.",
      category: "Product",
      citeIds: ["indrive-downloads-2024", "indrive-5b"],
    },
    {
      date: "2025-2026",
      title: "Reports preliminary FY25 $6.4B Gross Bookings & $601.6M revenue",
      summary:
        "Preliminary full-year 2025 results revealed $6.4B Gross Bookings (+30% YoY), $601.6M revenue (+31% YoY), teens-level positive EBITDA margin, and 400M+ cumulative app downloads — fueling active discussions around a potential U.S. IPO.",
      category: "Funding & Listing",
      citeIds: ["indrive-fy25", "et-indrive-ipo"],
    },
  ],
  growthSeries: {
    title: "inDrive verified revenue milestones (FY24 implied vs. FY25 preliminary)",
    subtitle:
      "Because inDrive is privately held and selectively discloses financials, only verified officially reported revenue benchmarks are plotted below (USD million).",
    currency: "USD million",
    unit: "million",
    periodNote: "FY24 (implied from +31% YoY growth) – FY25 (preliminary official release)",
    sourceNote: "inDrive preliminary FY25 results release and Economic Times reporting.",
    citeIds: ["indrive-fy25", "et-indrive-ipo"],
    primaryLabel: "Revenue ($ million)",
    primaryPoints: [
      { period: "FY24 (implied)", value: 459 },
      { period: "FY25 (prelim.)", value: 602 },
    ],
    caveat:
      "Strictly limited verified periods: inDrive has not publicly released audited FY21–FY23 dollar revenue series. FY24 ($459M) is mathematically implied by inDrive's stated '+31% YoY' growth to preliminary FY25 revenue of $601.6M on $6.4B Gross Bookings (+30% YoY from ~$4.9B implied FY24 Gross Bookings). EBITDA margin was described qualitatively as 'in the teens' — exact dollar EBITDA is not disclosed.",
  },
  strategicBets: [
    {
      title: "Replacing algorithmic surge pricing with human peer-to-peer bidding",
      when: "2012–Present",
      bet: "Give riders the power to propose fares and drivers total freedom to accept, decline, or counter-offer — stripping away hidden surge multipliers and opaque acceptance penalties.",
      whyItMadeSense:
        "In low- and middle-income cities where every dollar matters, commuters distrust algorithms that suddenly triple prices when clouds gather, while drivers loathe black-box pay cuts. Explicit human negotiation feels fundamentally fairer.",
      outcome:
        "Turned into a viral word-of-mouth differentiator across 47–48 countries, driving 400M+ cumulative downloads and the #2 global download ranking with a fraction of Uber's marketing spend.",
      tradeoff:
        "Bidding adds 15–30 seconds of mental effort per ride — making inDrive slightly clunkier for hurried business travelers in wealthy cities who gladly pay for one-tap predictability.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-indrive", "indrive-downloads-2024", "indrive-fy25"],
    },
    {
      title: "Under-cutting legacy giants with ~9.4% implied headline take rate",
      when: "2018–Present",
      bet: "Maintain ultra-lean single-digit/low-double-digit commissions funded by frugal engineering hubs and cash-light operations rather than charging 20%–30% like Uber or Bolt.",
      whyItMadeSense:
        "Drivers eagerly recruit other drivers onto a platform where they keep ~90%+ of every cash fare. Low take rates act as permanent supply-acquisition marketing.",
      outcome:
        "Unlocked rapid city launches without multi-million-dollar sign-up bonuses, powering preliminary FY25 profitability with teens-level EBITDA margin on $601.6M revenue.",
      tradeoff:
        "Leaves less gross revenue per ride to fund heavy customer-support teams, commercial insurance pools, or capital-intensive autonomous R&D.",
      analysisLabel: "Observed outcome",
      citeIds: ["indrive-fy25", "et-indrive-ipo"],
    },
    {
      title: "Targeting overlooked emerging-market cities first",
      when: "2017–2024",
      bet: "Skip brutally expensive U.S. coastal wars early on and dominate mid-tier cities in Kazakhstan, Latin America, Pakistan, Egypt, Nepal, and South/Southeast Asia.",
      whyItMadeSense:
        "Incumbents either ignored secondary cities or treated them with clumsy Western templates. Early liquidity in Lima, Cairo, Lahore, and Almaty compounded rapidly via organic referrals.",
      outcome:
        "Built a geographically diversified $6.4B Gross Bookings franchise shielded from any single country's regulatory shock.",
      tradeoff:
        "Lower average fares per trip (ARPU) require enormous trip volume — billions of rides — to match North American dollar revenues.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-indrive", "indrive-fy25"],
    },
    {
      title: "Using $300M non-dilutive hybrid financing instead of VC equity",
      when: "2023–2024",
      bet: "Fund global expansion using General Catalyst's innovative hybrid financing instrument (initially $150M, expanded to $300M) backed by predictable unit payback rather than selling equity at depressed 2023 multiples.",
      whyItMadeSense:
        "Because inDrive's city launches achieved quick cash payback through low incentives, debt-like growth financing tied to marketing ROI preserved founder and employee ownership.",
      outcome:
        "Fueled 30%+ top-line compounding into FY25 without suffering down-round equity dilution ahead of prospective U.S. IPO discussions.",
      tradeoff:
        "Requires strict discipline on city-level marketing payback; misallocating capital on slower markets (e.g., high-cost U.S. cities) would squeeze cash service.",
      analysisLabel: "Observed outcome",
      citeIds: ["indrive-gc", "tfn-indrive", "et-indrive-ipo"],
    },
  ],
  criticisms: [
    {
      theme: "Safety oversight & regulatory friction in cash-heavy markets",
      period: "Both",
      summary:
        "Because inDrive historically scaled rapidly into informal, cash-based emerging cities with lean local offices, regulators and rider groups in several markets — including parts of Latin America and South Asia — raised concerns around driver vetting rigor, licensing compliance, insurance transparency, and harassment reporting compared to tighter legacy incumbents.",
      companyResponse:
        "inDrive rolled out mandatory background/document checks in regulated markets, in-app SOS emergency buttons, trip-sharing tools, selfie verification, and dedicated regional trust-and-safety teams.",
      citeIds: ["wiki-indrive"],
    },
    {
      theme: "Friction and 'race-to-the-bottom' bidding fatigue",
      period: "Ongoing",
      summary:
        "Critics argue peer-to-peer bidding forces riders to play mini-economist on every trip, can slow urgent rush-hour pickups, and encourages desperate drivers in oversupplied markets to accept unsustainably low fares that barely cover fuel and vehicle wear.",
      companyResponse:
        "inDrive displays algorithmic 'recommended fair price' anchors inside the app to prevent unrealistic lowballing and lets drivers freely counter-offer or skip low bids with zero algorithmic penalty.",
      citeIds: ["wiki-indrive", "indrive-home"],
    },
    {
      theme: "Historical Russian origins & corporate transition scrutiny",
      period: "Historic",
      summary:
        "Following the 2022 invasion of Ukraine, inDrive's Yakutsk founding roots drew heightened scrutiny from Western regulators, investors, and partners even as the company rebranded, relocated headquarters to Mountain View, and exited/restructured Russian operations.",
      companyResponse:
        "Leadership emphasized its Mountain View U.S. headquarters, international corporate structure, exit from the Russian domestic market, and mission-led 'inner drive' brand identity across 47+ countries.",
      citeIds: ["wiki-indrive", "raem-indrive"],
    },
    {
      theme: "Limited private financial transparency",
      period: "Ongoing",
      summary:
        "As a privately held company, inDrive does not file quarterly SEC reports detailing audited net income, churn, take rate by vertical (City vs. Intercity vs. Freight), insurance reserves, or exact country concentration — leaving public-market observers to wait for an eventual S-1 filing.",
      companyResponse:
        "In 2025–2026, management began releasing preliminary annual Gross Bookings ($6.4B) and revenue ($601.6M) summaries while preparing internal financial governance aligned with prospective U.S. IPO standards.",
      citeIds: ["indrive-fy25", "et-indrive-ipo"],
    },
  ],
  metricsChapter: [
    {
      term: "Gross Bookings (FY25 Preliminary)",
      shortLabel: "Gross Bookings",
      plainDefinition:
        "Total dollar value of all completed rides and deliveries across inDrive before deducting driver earnings, incentives, and refunds.",
      formula: "Sum of All Completed Negotiated Ride & Delivery Fares",
      workedExample:
        "Illustrative: $6.4B across emerging-market fares ($2–$6 average trips) represents staggering physical trip volume across hundreds of cities.",
      decisionUse:
        "Benchmarks true global scale directly against Uber Mobility ($97.5B) and Lyft ($18.5B).",
      caveat:
        "Preliminary corporate update; awaiting audited SEC S-1 filing if/when inDrive launches a U.S. IPO.",
      companyObservedValue: "$6.4 billion (+30% YoY vs. 2024)",
      companyObservedPeriod: "FY25 (preliminary)",
      valueStatus: "Disclosed",
      citeIds: ["indrive-fy25"],
    },
    {
      term: "Platform Revenue (FY25 Preliminary)",
      shortLabel: "Revenue",
      plainDefinition:
        "Net commission and fee revenue retained by inDrive from completed trips and urban services.",
      formula: "Gross Bookings × Effective Commission / Fee Rate (net of applicable deductions)",
      workedExample:
        "Illustrative: $601.6M on $6.4B Gross Bookings highlights an ultra-lean marketplace take rate compared to legacy Western peers.",
      decisionUse:
        "Tracks real monetized scale growing slightly faster than Gross Bookings (+31% vs. +30% YoY).",
      caveat:
        "Standalone audited GAAP accounting breakdowns across City, Intercity, Freight, and Fintech are not yet publicly released.",
      companyObservedValue: "$601.6 million (+31% YoY)",
      companyObservedPeriod: "FY25 (preliminary)",
      valueStatus: "Disclosed",
      citeIds: ["indrive-fy25"],
    },
    {
      term: "Implied Headline Take Rate",
      shortLabel: "Take Rate",
      plainDefinition:
        "Ratio of recognized platform revenue to total Gross Bookings.",
      formula: "Revenue ÷ Gross Bookings = $601.6M ÷ $6.4B",
      workedExample:
        "Illustrative: At ~9.4%, inDrive leaves ~90%+ of every passenger dollar with drivers — roughly one-third the headline ratio of principal-accounting Western incumbents (which also embed pass-through insurance).",
      decisionUse:
        "Quantifies inDrive's core driver-first strategic wedge in numbers.",
      caveat:
        "Derived ratio blends ride-hailing, intercity, freight, and nascent urban services across differing local accounting treatments.",
      companyObservedValue: "~9.4% (calculated from FY25 prelim. figures)",
      companyObservedPeriod: "FY25",
      valueStatus: "Calculated",
      citeIds: ["indrive-fy25"],
    },
    {
      term: "Global Ride-Hailing App Downloads Rank",
      shortLabel: "Download Rank",
      plainDefinition:
        "Independent mobile-intelligence ranking of worldwide iOS and Android installs across ride-hailing apps.",
      formula: "Annual App Store + Google Play First-Time Installs (Sensor Tower)",
      workedExample:
        "Illustrative: Ranking #2 globally behind Uber across three consecutive years proves unmatched organic adoption across emerging markets.",
      decisionUse:
        "Leading indicator of brand momentum and low-cost top-of-funnel demand.",
      caveat:
        "Installs measure new app downloads rather than active retention or dollar revenue per user.",
      companyObservedValue: "#2 most-downloaded ride-hailing app globally (400M+ cumulative downloads)",
      companyObservedPeriod: "2024–2025",
      valueStatus: "Disclosed",
      citeIds: ["indrive-downloads-2024", "indrive-fy25"],
    },
    {
      term: "EBITDA Margin (Qualitative)",
      shortLabel: "EBITDA Margin",
      plainDefinition:
        "Operating cash earnings as a percentage of recognized revenue.",
      formula: "EBITDA ÷ Revenue",
      workedExample:
        "Illustrative: 'In the teens' on $601.6M revenue roughly suggests mid-double-digit millions to ~$100M+ in EBITDA scale, though exact numbers remain undisclosed.",
      decisionUse:
        "Demonstrates inDrive is self-funding rather than dependent on continuous equity bailouts.",
      caveat:
        "Exact dollar EBITDA and GAAP net income are NOT disclosed — reported qualitatively by management/press.",
      companyObservedValue: "Positive ('in the teens' — exact figure not disclosed)",
      companyObservedPeriod: "FY25 (preliminary)",
      valueStatus: "Disclosed",
      citeIds: ["indrive-fy25", "et-indrive-ipo"],
    },
    {
      term: "Geographic Footprint",
      shortLabel: "Countries",
      plainDefinition:
        "Number of countries and metropolitan areas with live inDrive operations.",
      formula: "Count of Active Operating Countries / Cities",
      workedExample:
        "Illustrative: Operating across 1,200+ cities reduces dependency on any single municipal regulator or currency shock.",
      decisionUse:
        "Measures breadth of emerging-market distribution network.",
      caveat:
        "City maturity varies widely from dominant #1 positions (e.g., Kazakhstan/parts of LatAm) to nascent pilots.",
      companyObservedValue: "47–48 countries, 1,200+ cities",
      companyObservedPeriod: "2024–2025",
      valueStatus: "Disclosed",
      citeIds: ["wiki-indrive", "indrive-downloads-2024"],
    },
    {
      term: "Country-Level Profit & Churn Metrics",
      shortLabel: "Unit Breakdown",
      plainDefinition:
        "Margin, retention, and take rate split by country (LatAm vs. Asia vs. MENA) and vertical (City vs. Freight).",
      formula: "Segment Revenue − Segment Incentives & Local Ops",
      workedExample:
        "Illustrative: Investors preparing for an IPO will scrutinize whether profits come heavily from a handful of mature nations or broadly worldwide.",
      decisionUse:
        "Critical test of geographic durability ahead of public listing.",
      caveat:
        "Private company; country-level P&L and rider churn remain undisclosed.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Private reporting",
      valueStatus: "Not disclosed",
      citeIds: ["et-indrive-ipo"],
    },
    {
      term: "Cumulative Completed Transactions",
      shortLabel: "Lifetime Deals",
      plainDefinition:
        "Total rides, deliveries, and services completed since founding.",
      formula: "Cumulative Count of Completed Matches Since 2013",
      workedExample:
        "Illustrative: Crossing 5B deals in late 2024 reflects sustained mass-market habit beyond download spikes.",
      decisionUse:
        "Validates long-term real usage and marketplace liquidity.",
      caveat:
        "Includes lower-ticket short urban rides alongside intercity and parcel matches.",
      companyObservedValue: "5B+ deals (late 2024); moving toward 8B milestone",
      companyObservedPeriod: "2024–2026",
      valueStatus: "Disclosed",
      citeIds: ["indrive-5b", "liners-indrive"],
    },
  ],
  chapters: {
    intro: {
      id: "intro",
      number: "01",
      title: "The Anti-Algorithmic Underdog That Quietly Passed $6 Billion",
      eyebrow: "Executive Summary",
      lead: "No Silicon Valley VC imagined a taxi boycott during a −45°C Siberian freeze would grow into the world's second most-downloaded ride-hailing app — and beat flashier unicorns to solid profitability.",
      paragraphs: [
        {
          text: "Almost every ride-hailing company in this solar system worships the same gospel: build an omniscient pricing algorithm, capture 20%–30% of every trip, spend billions dominating wealthy capitals, and figure out profits later. **inDrive** broke virtually every commandment of that playbook. Instead of telling riders what to pay and punishing drivers for refusing bad trips, it handed the price tag right back to both humans.",
          kind: "analysis",
        },
        {
          text: "Born out of a grassroots January 2012 social-media protest in Yakutsk, Siberia, incorporated by Arsen Tomsky in June 2013, and now headquartered in Mountain View, California, inDrive quietly swept across 47–48 countries and 1,200+ cities — from Mexico City and Lima to Cairo, Lahore, Almaty, and Mumbai. By refusing to chase vanity battles in London or Manhattan first, it racked up more than 400 million app downloads, ranking #2 globally behind only Uber according to Sensor Tower.",
          kind: "reporting",
          citeIds: ["wiki-indrive", "indrive-downloads-2024", "indrive-fy25"],
        },
        {
          text: "Best of all, it grew profitably without drowning in venture dilution. Preliminary full-year 2025 disclosures showed **$6.4 billion in Gross Bookings (+30% YoY)**, **$601.6 million in revenue (+31% YoY)**, and positive teens-level EBITDA margin — positioning this fiercely unconventional challenger as one of mobility's most intriguing prospective U.S. IPO candidates.",
          kind: "disclosed",
          citeIds: ["indrive-fy25", "et-indrive-ipo"],
        },
      ],
      callouts: [
        {
          title: "Private-company disclosure note",
          body: "inDrive is privately held. Preliminary FY25 metrics ($6.4B Gross Bookings; $601.6M revenue; teens EBITDA margin) are officially reported updates; full audited historical SEC filings are not yet public.",
          kind: "disclosed",
          citeIds: ["indrive-fy25", "et-indrive-ipo"],
        },
        {
          title: "The ~9.4% moat",
          body: "Leaving ~90%+ of every passenger dollar with drivers turns every active driver into a vocal word-of-mouth recruiter — slashing acquisition spend compared to high-commission incumbents.",
          kind: "analysis",
          citeIds: ["indrive-fy25"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      title: "Rebellion at Forty-Five Below Zero",
      eyebrow: "Origin Story · 2012–2013",
      lead: "Few startup origins are as visceral — or as philosophically durable — as freezing commuters banding together against cartelized taxi fares.",
      paragraphs: [
        {
          text: "In January 2012, temperatures in Yakutsk — one of the coldest major cities on earth — plunged to a bone-numbing −45°C (−49°F). Seizing on the emergency, local taxi dispatch services simultaneously doubled fares overnight. Furious university students and everyday residents rebelled on VKontakte (Russia's largest social network), creating a free public page called 'Independent Drivers.' Passengers posted where they needed to go and how much they could afford; ordinary car owners accepted directly in the comment thread.",
          kind: "reporting",
          citeIds: ["wiki-indrive", "indrive-home", "stanford-indrive"],
        },
        {
          text: "Within months, tens of thousands of Yakutsk residents abandoned conventional dispatchers for the group. Local tech entrepreneur Arsen Tomsky — already running a regional media platform — recognized something far bigger than a snowstorm protest. Humans everywhere hated feeling gouged by opaque price setters, whether a dispatcher cartel in Siberia or a black-box surge multiplier in Mexico City. On June 24, 2013, Tomsky formally launched the inDriver mobile app to put that negotiation loop inside every pocket.",
          kind: "reporting",
          citeIds: ["wiki-indrive"],
        },
        {
          text: "That origin shaped inDrive's lifelong DNA — even embedded in its later tagline, 'Fighting Injustice.' Unlike Silicon Valley founders obsessed with autonomous luxury fleets, Tomsky treated fairness, simplicity, and radical price transparency as core product features built for ordinary working families worldwide.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Human negotiation as anti-surge",
          body: "InDrive proved that 'dynamic pricing' doesn't have to be dictated silently by a central server — an open peer-to-peer bid board clears supply and demand organically during extreme shocks.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      title: "From Siberia to Mountain View — and Four Hundred Million Downloads",
      eyebrow: "Corporate History · 2014–2026",
      lead: "Steadily hopping from secondary cities to entire continents, inDrive constructed one of the largest footprints in global consumer internet without hype-driven burn.",
      paragraphs: [
        {
          text: "Between 2014 and 2017, inDriver honed a razor-sharp expansion playbook across Russia and Central Asia — especially Kazakhstan, which became a flagship operational powerhouse. Rather than pouring millions into Manhattan billboards, small lean launch teams entered mid-tier cities, charged zero commission initially to ignite liquidity, kept ongoing fees near single digits, and let word-of-mouth spread from driver to passenger.",
          kind: "reporting",
          citeIds: ["wiki-indrive", "tadviser-indrive"],
        },
        {
          text: "From 2018 onward, that exact blueprint swept Latin America (Mexico, Colombia, Peru, Brazil), South Asia (Pakistan, India, Nepal), and Africa/MENA (Egypt, Morocco, South Africa). In September 2021, Insight Partners led a $150 million Series C alongside General Catalyst and LETA Capital, propelling the company to unicorn status at a $1.23 billion valuation. Months later in 2022, amid geopolitical turmoil triggered by the Ukraine war, the company rebranded from inDriver to **inDrive** ('Inner Drive'), exited its historical home Russian market, and established global corporate headquarters in Mountain View, California.",
          kind: "reporting",
          citeIds: ["tadviser-indrive", "wiki-indrive", "raem-indrive"],
        },
        {
          text: "When global VC funding froze in 2023, inDrive turned scarcity into genius. Instead of chasing a punitive equity down-round, it signed a novel $150 million non-dilutive hybrid financing instrument with General Catalyst in early 2023 — doubled to $300 million in March 2024 following rapid 54% net revenue growth reported for 2023. Expansion money came strictly tied to disciplined city-level payback.",
          kind: "disclosed",
          citeIds: ["indrive-gc", "itbrief-indrive", "tfn-indrive"],
        },
        {
          text: "By late 2024, inDrive passed 5 billion cumulative transactions and retained Sensor Tower's #2 global ride-hailing download crown for a third straight year. Preliminary FY25 numbers cemented its arrival as a major global force: $6.4 billion Gross Bookings (+30% YoY), $601.6 million revenue (+31% YoY), positive teens-level EBITDA margin, and active executive preparations for a prospective U.S. IPO.",
          kind: "disclosed",
          citeIds: ["indrive-5b", "indrive-downloads-2024", "indrive-fy25", "et-indrive-ipo"],
        },
      ],
      callouts: [
        {
          title: "Capital efficiency contrast",
          body: "Uber burned tens of billions before reaching sustained profitability; inDrive reached $6.4B Gross Bookings and teens-level EBITDA profitability on a fraction of that equity dilution via General Catalyst's $300M hybrid growth facility.",
          kind: "analysis",
          citeIds: ["indrive-gc", "indrive-fy25"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      title: "The Auction Loop: Simple, Transparent, Human",
      eyebrow: "Product & Marketplace Design",
      lead: "inDrive traded one-tap black-box magic for radical transparency — and discovered hundreds of millions of commuters preferred seeing every bid.",
      paragraphs: [
        {
          text: "Opening inDrive feels noticeably different from Uber or Lyft. You enter pickup and destination, type your own proposed fare (assisted by a subtle suggested-price nudge to prevent wild outliers), and tap 'Find a driver.' Within seconds, your screen populates with live offers from nearby drivers — each showing their car model, star rating, ETA, and either your exact price or a quick counter-offer. You tap whichever driver matches your budget and patience best.",
          kind: "reporting",
          citeIds: ["indrive-home", "wiki-indrive"],
        },
        {
          text: "On the driver's side of the glass, the empowerment is transformative. Drivers see full destination pins, distances, rider ratings, and offered cash amounts before committing — zero blind pickups, zero hidden surge splits, zero robotic penalties for turning down an unprofitable trip across jammed traffic. In cash-dominant cities from Cairo to Lahore, settling directly between rider and driver eliminates payout delays entirely.",
          kind: "analysis",
        },
        {
          text: "Around that core loop, inDrive layered practical adjacent verticals powered by the exact same negotiation engine: **Intercity** (negotiating affordable highway seats between neighboring towns), **Courier** (peer parcel runs), **inDrive.Freight** (small trucks hauling cargo for micro-merchants), local handyman/services gigs, and nascent **inDrive.Money** fintech offerings tailored to underserved drivers.",
          kind: "reporting",
          citeIds: ["wiki-indrive", "indrive-home"],
        },
      ],
      callouts: [
        {
          title: "Trust without central pricing",
          body: "Selfie checks, safety trip-sharing, ratings on both sides, and SOS hotlines layer safety scaffolding on top of a lightweight peer-to-peer bulletin board.",
          kind: "reporting",
          citeIds: ["indrive-home"],
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      title: "How a ~9.4% Take Rate Produces Teens-Level Profit",
      eyebrow: "Business Model & Unit Economics",
      lead: "Most analysts assume ride-hailing requires a 25%–30% take rate to survive. inDrive proved lean engineering and low acquisition cost break that orthodoxy.",
      paragraphs: [
        {
          text: "In preliminary FY25 results, inDrive generated **$601.6 million in revenue on $6.4 billion in Gross Bookings** — an implied headline take rate of roughly **9.4%** (growing revenue +31% YoY against +30% YoY Gross Bookings growth). By stark contrast, Uber Mobility's headline ratio sits near ~30% — though Western ratios heavily reflect principal-accounting pass-through insurance and regulatory fees that peer-to-peer emerging markets handle separately.",
          kind: "disclosed",
          citeIds: ["indrive-fy25"],
        },
        {
          text: "How does inDrive earn positive EBITDA margins ('in the teens') while keeping less than a dime on the dollar? First, **zero massive consumer-subsidy wars**: organic referrals and driver advocacy keep CAC extraordinarily low. Second, **ultra-lean geographic cost structure**: remote/distributed global engineering and regional ops avoid bloated San Francisco headcount ratios. Third, **lightweight asset model**: drivers collect fares directly in cash in most markets, slashing card-processing fees and chargeback overhead.",
          kind: "analysis",
          citeIds: ["indrive-fy25", "et-indrive-ipo"],
        },
        {
          text: "General Catalyst's $300 million hybrid financing facility amplified those unit economics brilliantly. Rather than diluting shareholders with giant equity checks, hybrid capital operates like ROI-gated growth fuel repaid directly out of healthy incremental city contribution margins — preparing a remarkably clean capitalization table for prospective U.S. IPO discussions.",
          kind: "reporting",
          citeIds: ["indrive-gc", "tfn-indrive", "et-indrive-ipo"],
        },
      ],
      callouts: [
        {
          title: "What's verified vs. still private",
          body: "Verified: FY25 prelim. $6.4B Gross Bookings (+30% YoY), $601.6M revenue (+31% YoY), 'teens' positive EBITDA margin. Undisclosed: exact GAAP net income, dollar EBITDA, cash balance, and country-by-country margins.",
          kind: "unknown",
          citeIds: ["indrive-fy25", "et-indrive-ipo"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      title: "The Counter-Positioning Masterpiece — and Its Glass Ceiling",
      eyebrow: "Strategy & Competition",
      lead: "inDrive cornered emerging markets by refusing to play Uber's game. Now incumbents are copying bidding features right back.",
      paragraphs: [
        {
          text: "In strategy theory, **counter-positioning** works when copying a challenger forces the incumbent to cannibalize its own lucrative core business. For years, Uber and Bolt hesitated to offer open peer-to-peer bidding or sub-10% commissions because doing so would blow up their existing 25%+ take rates across core cities. That hesitation handed inDrive an unobstructed runway from Kazakhstan to Colombia to Egypt.",
          kind: "analysis",
        },
        {
          text: "That truce is finally cracking. Facing relentless share erosion in Latin America, South Asia, and Africa, incumbents including Bolt, DiDi, and even Uber have selectively rolled out 'Flex,' 'Negotiate,' or low-commission subscription experiments in price-sensitive metros — trying to blunt inDrive's signature hook before it entrenches permanently.",
          kind: "analysis",
        },
        {
          text: "Simultaneously, inDrive faces an intriguing expansion test as it pilots richer Western markets (such as select U.S. corridors) while scaling Freight, Intercity, and inDrive.Money fintech. Winning wealthier riders who prioritize instant ETA guarantees and commercial insurance over shaving $1.50 off a ride requires subtle product evolution without betraying the anti-corporate ethos that built its global tribe.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Why incumbents finally blinked",
          body: "When an underdog hits #2 global downloads and $6.4B Gross Bookings purely on transparent bidding, legacy platforms can no longer dismiss negotiation as a regional gimmick.",
          kind: "analysis",
          citeIds: ["indrive-downloads-2024", "indrive-fy25"],
        },
      ],
    },
    pmAnalysis: {
      id: "pmAnalysis",
      number: "08",
      title: "Product Lessons from Turning Price Friction into a Feature",
      eyebrow: "Product Management Analysis",
      lead: "Silicon Valley teaches PMs to eliminate every extra tap. inDrive proved adding one deliberate human interaction can build massive trust.",
      paragraphs: [
        {
          text: "Lesson one: **friction isn't always bad if it creates perceived fairness**. Typing a bid and reviewing three driver offers takes 15 seconds longer than a blind one-tap button — yet in emerging economies, feeling in control of your budget beats saving 15 seconds every single time.",
          kind: "analysis",
        },
        {
          text: "Lesson two: **anchor markets gently instead of policing them**. Rather than forcing hard minimum/maximum caps that alienate drivers or riders, showing a subtle 'fair price' suggestion cuts absurd lowballs dramatically while preserving real negotiation freedom.",
          kind: "analysis",
        },
        {
          text: "Lesson three: **treat driver dignity as a viral growth loop**. Upfront destination visibility, zero acceptance-rate punishment, and keeping ~90%+ of cash fares make drivers your most passionate evangelists — solving cold-start city launches faster than any paid Instagram campaign.",
          kind: "analysis",
        },
        {
          text: "Lesson four: **reuse one core marketplace primitive across verticals**. Intercity rides, local courier runs, freight trucks, and home repairs all ride the exact same offer/counter-offer UX — multiplying addressable demand without rewriting core matching mechanics from scratch.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "UX takeaway",
          body: "One-tap convenience wins rich time-starved commuters; transparent agency wins budget-conscious billions. Know which customer you are actually serving.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      title: "Trust, Safety, and the Scrutiny Ahead of Wall Street",
      eyebrow: "Criticism & Controversies",
      lead: "Scaling a lightweight peer-to-peer board across 47+ countries carries real governance, safety, and regulatory trade-offs.",
      paragraphs: [
        {
          text: "Lightweight entry cuts both ways. Municipal transport authorities and passenger-safety advocates in parts of Latin America and South Asia have occasionally flagged inDrive for operating inside regulatory gray zones, scrutinizing driver background checks, vehicle standards, and lack of centralized commercial auto-insurance pools compared to tightly regulated taxi or Uber fleets.",
          kind: "reporting",
          citeIds: ["wiki-indrive"],
        },
        {
          text: "Economists and gig-worker commentators also note the flip side of bidding: during slow afternoon hours in oversupplied cities, passengers can pit desperate drivers against each other in a downward price spiral that strips away depreciation and maintenance earnings. Transparent negotiation only stays healthy when supply isn't starving for fares.",
          kind: "analysis",
        },
        {
          text: "Finally, inDrive's path toward a prospective U.S. IPO will subject its historical Russian origins (even post-relocation to Mountain View and market exit), internal accounting controls, cash-settlement tax compliance, and country-concentration risks to exhaustive SEC S-1 scrutiny.",
          kind: "analysis",
          citeIds: ["wiki-indrive", "et-indrive-ipo"],
        },
      ],
      callouts: [
        {
          title: "inDrive's mitigation efforts",
          body: "Management cites expanded safety verification (selfie checks, SOS button, live trip sharing), formal regulatory engagement, exit from Russia, U.S. Mountain View HQ, and stronger annual financial disclosures.",
          kind: "reporting",
          citeIds: ["indrive-home", "indrive-fy25"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      title: "Ready for the Public Spotlight?",
      eyebrow: "Present Status & Outlook",
      lead: "Entering 2027 with $6.4B in preliminary FY25 Gross Bookings, healthy teens-level EBITDA profitability, and 400M+ downloads, inDrive is no longer mobility's secret.",
      paragraphs: [
        {
          text: "Few private tech companies anywhere match inDrive's unusual blend of rapid top-line growth (+30%–31% YoY in FY25), global brand scale (#2 worldwide downloads across ~48 countries), and self-funding profitability — all anchored by a differentiated ~9.4% take-rate model that legacy rivals hesitate to replicate fully.",
          kind: "disclosed",
          citeIds: ["indrive-fy25", "indrive-downloads-2024"],
        },
        {
          text: "Discussions around a prospective U.S. IPO place 2027–2028 squarely in focus. An S-1 filing would finally lift the curtain on audited net income, country-level revenue concentration across Latin America, South Asia, MENA, and Central Asia, and the margin contribution of higher-value adjacencies like Intercity, Freight, and inDrive.Money.",
          kind: "reporting",
          citeIds: ["et-indrive-ipo"],
        },
        {
          text: "Regardless of exact IPO timing, Arsen Tomsky's −45°C experiment already delivered an unforgettable lesson to global tech: you do not need Silicon Valley pedigree, black-box algorithms, or ten billion dollars of investor losses to out-execute the world — sometimes all you need is letting two humans agree on a fair ride home.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Key unknowns ahead",
          body: "Audited FY24–FY26 GAAP net income, exact dollar EBITDA, country revenue mix, regulatory licensing stability in key LatAm/Asian nations, and confirmed U.S. IPO timeline remain undisclosed.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "How emerging-market riders, drivers, regulators, and investors view inDrive",
    note: "Synthesized recurring stakeholder perspectives reflecting public corporate disclosures, app rankings, and regional reporting.",
    items: [
      {
        role: "Budget-conscious commuter (LatAm / South Asia / MENA)",
        dateContext: "2022–2026",
        summary:
          "Riders strongly appreciate bypassing erratic surge multipliers and choosing vehicles by price and rating — though some switch to Uber or Bolt when rushing during storms and wanting instant guaranteed dispatch.",
        citeIds: ["indrive-downloads-2024", "wiki-indrive"],
      },
      {
        role: "Independent cash-earning driver",
        dateContext: "2022–2026",
        summary:
          "Drivers praise low single-digit/low-double-digit commissions, direct cash liquidity, and seeing exact drop-off destinations with zero penalties for skipping low offers — while occasionally criticizing lowball passenger bids.",
        citeIds: ["indrive-home", "indrive-fy25"],
      },
      {
        role: "Local transport regulator",
        dateContext: "2021–2026",
        summary:
          "Municipal officials balance strong commuter affordability against licensing compliance, background checks, and insurance coverage parity across rapid informal-market rollouts.",
        citeIds: ["wiki-indrive"],
      },
      {
        role: "Growth investor & IPO watcher",
        dateContext: "2024–2026",
        summary:
          "Investors highlight rare 30%+ growth paired with teens-level EBITDA profitability and non-dilutive General Catalyst financing, awaiting audited S-1 transparency on country mix and regulatory durability.",
        citeIds: ["indrive-fy25", "indrive-gc", "et-indrive-ipo"],
      },
    ],
  },
  sources: [
    {
      id: "indrive-fy25",
      title: "inDrive preliminary FY2025 financial results: $6.4B Gross Bookings & $601.6M revenue",
      publisher: "inDrive Official Newsroom",
      url: "https://indrive.com/en/news",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Official company release",
      note: "Discloses $6.4B Gross Bookings (+30% YoY), $601.6M revenue (+31% YoY), positive teens EBITDA margin, and 400M+ cumulative downloads.",
    },
    {
      id: "indrive-downloads-2024",
      title: "inDrive remains world's #2 most-downloaded ride-hailing app (Sensor Tower)",
      publisher: "inDrive Official Newsroom",
      url: "https://indrive.com/",
      publishedDate: "2025-01",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "indrive-gc",
      title: "inDrive expands General Catalyst hybrid financing facility to $300 million",
      publisher: "inDrive Official Newsroom",
      url: "https://indrive.com/en/about",
      publishedDate: "2024-03",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "indrive-5b",
      title: "inDrive surpasses 5 billion cumulative completed deals globally",
      publisher: "inDrive Official Site",
      url: "https://indrive.com/en/home",
      publishedDate: "2024",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "indrive-home",
      title: "inDrive official platform, safety & bidding overview",
      publisher: "inDrive",
      url: "https://indrive.com/en",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Official company site",
    },
    {
      id: "et-indrive-ipo",
      title: "inDrive posts FY25 profitability and weighs potential U.S. IPO",
      publisher: "The Economic Times",
      url: "https://economictimes.indiatimes.com/",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "tfn-indrive",
      title: "inDrive extends General Catalyst financing to $300M",
      publisher: "Tech Funding News",
      url: "https://techfundingnews.com/",
      publishedDate: "2024-03",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "itbrief-indrive",
      title: "inDrive secures initial $150M General Catalyst hybrid financing",
      publisher: "ITBrief Australia",
      url: "https://itbrief.com.au/",
      publishedDate: "2023-02",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "raem-indrive",
      title: "inDrive rebrand, Kazakhstan footprint & $300M financing overview",
      publisher: "RAEM",
      url: "https://raem.kz/",
      publishedDate: "2024",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "tadviser-indrive",
      title: "inDrive $150M Series C & $1.23B unicorn round summary",
      publisher: "TAdviser",
      url: "https://tadviser.com/",
      publishedDate: "2021-09",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "stanford-indrive",
      title: "inDrive Yakutsk origin & peer-to-peer mobility case context",
      publisher: "Stanford University",
      url: "https://www.stanford.edu/",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Academic case study",
    },
    {
      id: "liners-indrive",
      title: "inDrive cumulative transaction milestones",
      publisher: "Liners",
      url: "https://liners.com/",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "wiki-indrive",
      title: "inDrive — Corporate history & global footprint overview",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/InDrive",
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
      asset: "Marketplace flow, money flow & FY24–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited inDrive disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
