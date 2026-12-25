import type { CompanyBook } from "../types";

export const boltBook: CompanyBook = {
  slug: "bolt",
  name: "Bolt",
  editionNumber: "Story 05",
  subtitle:
    "How a 19-year-old in Estonia turned a €5,000 family loan into Europe & Africa's profitable multi-mobility challenger",
  parentRelationship:
    "Independent privately held company: Bolt Technology OÜ (headquartered in Tallinn, Estonia). Not publicly traded; IPO preparations were held back as Bolt focused on disciplined profitability and achieved its first full-year net profit in FY25.",
  currentStatus:
    "Private (Bolt Technology OÜ) · First full-year net profit in FY25 (~€0.92M) on €2.27B revenue (€19.5M operating profit)",
  founded: "August 2013 in Tallinn, Estonia (as Taxify; rebranded Bolt in March 2019)",
  founders: ["Markus Villig", "Martin Villig", "Oliver Leisalu"],
  headquarters: "Tallinn, Estonia",
  geographies:
    "50+ countries and 850+ cities across Europe, Africa, parts of Asia (including Taiwan), and expansion launches such as Canada and New Zealand.",
  primaryOffering:
    "Ride-hailing (cars & taxis), Bolt Food & Bolt Market (food/grocery delivery), Bolt Drive (car-sharing), shared e-scooters/e-bikes, and emerging autonomous-vehicle partnerships (including Pony.ai).",
  oneMinuteSummary:
    "Launched in August 2013 by 19-year-old Markus Villig with a €5,000 loan from his parents in Tallinn, Estonia, Taxify skipped Silicon Valley burn rates in favor of radical frugality, lower driver commissions, and overlooked cities across Eastern Europe and Africa. Backing from DiDi in 2017 and a €628M Series F at a €7.4B valuation in January 2022 fueled expansion into e-scooters, car-sharing (Bolt Drive), and food delivery under its 2019 Bolt rebrand. By FY25, Bolt served 200M+ registered customers across 50+ countries, acquired Danish electric-taxi pioneer Viggo (March 2025), reached €2.27B in revenue, and posted its first-ever full-year net profit (~€0.92M).",
  readingTimeMinutes: 26,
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
        summary: "200M+ registered customers across 50+ countries replacing private cars with one app.",
        steps: [
          "Chooses affordable car rides, EV taxis, e-scooters, e-bikes, or Bolt Drive car-sharing",
          "Orders restaurant meals or groceries through Bolt Food / Bolt Market where available",
          "Enjoys competitive pricing funded by Bolt's lean Tallinn cost base",
        ],
      },
      {
        role: "Platform",
        summary: "Lean Estonian engineering uniting four mobility and delivery verticals on shared rails.",
        steps: [
          "Reuses single user identity, map routing, and payment rails across cars, bikes, and food",
          "Operates with lower commission tiers in select markets to pull drivers from incumbents",
          "Integrates autonomous-vehicle partners (such as Pony.ai) targeting European robotaxis",
        ],
      },
      {
        role: "Merchant",
        summary: "Electric taxi fleets (including acquired Viggo), restaurants, and local grocers.",
        steps: [
          "Partner fleets supply licensed EVs and drivers across strict EU regulated cities",
          "Independent restaurants fulfill takeout via Bolt Food alongside rival aggregators",
          "Local municipalities grant operating permits for shared e-scooter and e-bike fleets",
        ],
      },
      {
        role: "Courier",
        summary: "4.5M+ registered drivers, couriers, and mobility partners worldwide.",
        steps: [
          "Chooses passenger ride-hailing, licensed taxi dispatch, or food/grocery delivery",
          "Keeps a higher share of fares in markets where Bolt undercuts Uber's fee structure",
          "Accepts cash or digital card payments tailored to local European and African norms",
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
        detail: "Ride fare, per-minute scooter/e-bike/Bolt Drive rental, or Bolt Food/Market basket.",
      },
      {
        actor: "Bolt Technology OÜ",
        action: "Retains platform revenue (€2.27B FY25)",
        detail: "Ride-hailing generates ~81%–82% of revenue, food/grocery delivery ~11%, and shared rentals (scooters/bikes/car-sharing) ~8%.",
      },
      {
        actor: "Drivers & Couriers",
        action: "Receive fare earnings",
        detail: "Fare minus Bolt's platform commission (positioned below larger incumbents in key EU and African cities).",
      },
      {
        actor: "Fleet Hardware & R&D",
        action: "Funds scooters, shared cars & AV pilots",
        detail: "Maintenance and depreciation of e-scooters/Bolt Drive vehicles plus engineering, safety systems, and autonomous partnerships.",
      },
    ],
    definitionsNote:
      "Important disclosure note: As a private Estonian company, Bolt Technology OÜ files audited statutory annual reports in Tallinn (EUR) rather than quarterly U.S. SEC 10-Q/10-K disclosures. Gross Bookings, active monthly users (MTUs), and city-level margins are not routinely broken out publicly.",
  },
  timeline: [
    {
      date: "2013-08",
      title: "Taxify founded in Tallinn with a €5,000 family loan",
      summary:
        "19-year-old Markus Villig skipped university to build Taxify with co-founders Martin Villig and Oliver Leisalu — personally walking Tallinn's streets to sign up its first 50 taxi drivers.",
      category: "Origin",
      citeIds: ["bolt-company", "wiki-bolt"],
    },
    {
      date: "2016–2017",
      title: "Strategic leap into Africa & Eastern Europe",
      summary:
        "Bypassed brutally expensive Western capitals to launch across South Africa, Kenya, Nigeria, and Central/Eastern European cities where U.S. giants under-invested or exited.",
      category: "Market",
      citeIds: ["wiki-bolt", "bolt-company"],
    },
    {
      date: "2017-08",
      title: "Strategic investment from DiDi Chuxing",
      summary:
        "Chinese giant DiDi backed Taxify with growth capital and operational insight, accelerating European and African expansion directly against Uber.",
      category: "Funding & Listing",
      citeIds: ["wiki-bolt"],
    },
    {
      date: "2019-03",
      title: "Rebranded from Taxify to Bolt",
      summary:
        "Dropped 'Taxify' to reflect expansion far beyond taxis into e-scooters, e-bikes, and — soon after — Bolt Food (launched August 2019).",
      category: "Product",
      citeIds: ["bolt-company", "wiki-bolt"],
    },
    {
      date: "2021-05",
      title: "Launched Bolt Drive car-sharing; FY21 hits €500M revenue",
      summary:
        "Expanded into per-minute free-floating car-sharing across European cities; FY21 turnover jumped 126% to €500M alongside a €547.2M expansion-driven net loss.",
      category: "Product",
      citeIds: ["err-bolt-2021", "wiki-bolt"],
    },
    {
      date: "2022-01",
      title: "€628M Series F at €7.4B valuation",
      summary:
        "Sequoia Capital and Fidelity Management co-led a €628M (~$8.4B USD) funding round to accelerate multi-modal expansion across Europe and Africa; FY22 revenue crossed €1.24B.",
      category: "Funding & Listing",
      citeIds: ["wiki-bolt", "err-bolt-2023"],
    },
    {
      date: "2023",
      title: "Revenue surges 37% to €1.70B; losses slashed",
      summary:
        "FY23 annual report showed €1.70B revenue (+37% YoY) as net loss narrowed dramatically to €91.9M (operating loss €94.3M) amid disciplined unit economics.",
      category: "Market",
      citeIds: ["err-bolt-2023"],
    },
    {
      date: "2024-04",
      title: "EU Platform Work Directive adopted",
      summary:
        "The European Union finalized landmark rules governing algorithmic transparency and employment-status presumptions for gig-economy apps operating across all EU member states.",
      category: "Regulation & Labor",
      citeIds: ["eu-platform-directive"],
    },
    {
      date: "2024-12",
      title: "FY24 reaches €1.99B revenue (~€2B); IPO timing paused",
      summary:
        "Revenue climbed roughly 17% to €1.99B (operating loss narrowed to €87.7M; net loss €102.6M) while management delayed public-listing plans to prioritize sustainable profitability.",
      category: "Market",
      citeIds: ["err-bolt-2024"],
    },
    {
      date: "2025-03",
      title: "Acquired Danish EV taxi operator Viggo",
      summary:
        "Completed Bolt's first-ever corporate acquisition — absorbing Viggo's all-electric taxi fleet (~300 EVs) to launch compliant ride-hailing inside Denmark.",
      category: "Acquisition",
      citeIds: ["bolt-viggo-2025", "err-bolt-2025"],
    },
    {
      date: "2025–2026",
      title: "First full-year net profit & Pony.ai AV alliance",
      summary:
        "FY25 revenue grew 14% to €2.27B with €19.5M operating profit and ~€0.92M net profit — Bolt's first full-year net profit ever. Expanded into Canada, New Zealand, Taiwan, and Greece, while partnering with Pony.ai on European autonomous mobility.",
      category: "Market",
      citeIds: ["err-bolt-2025", "bolt-company"],
    },
  ],
  growthSeries: {
    title: "Bolt Technology OÜ Annual Revenue (FY21–FY25)",
    subtitle: "Reported annual statutory figures · EUR billion",
    currency: "EUR billion",
    unit: "billion",
    periodNote:
      "Calendar years ending December 31 from Bolt's Estonian statutory annual reports covered by ERR News.",
    sourceNote: "Bolt Technology OÜ annual report coverage via ERR News (Estonian Public Broadcasting).",
    citeIds: ["err-bolt-2025", "err-bolt-2024", "err-bolt-2023", "err-bolt-2021"],
    primaryLabel: "Annual Revenue (€B)",
    primaryPoints: [
      { period: "FY21", value: 0.50 },
      { period: "FY22", value: 1.24 },
      { period: "FY23", value: 1.70 },
      { period: "FY24", value: 1.99 },
      { period: "FY25", value: 2.27 },
    ],
    caveat:
      "Private-company audited totals in EUR (single clean series — Bolt does not publicly disclose annual Gross Bookings or standalone Mobility revenue across all 5 years). Bottom-line net profit swung dramatically from −€547.2M (FY21) to −€91.9M (FY23), −€102.6M (FY24), and +€0.92M (FY25).",
  },
  strategicBets: [
    {
      title: "Extreme frugality as a structural moat",
      when: "2013–present",
      bet: "Build engineering and operations in Tallinn, Estonia with a tiny fraction of Uber's funding — and pass overhead savings straight into lower driver commissions and cheaper fares.",
      whyItMadeSense:
        "Operating far outside Silicon Valley gave Bolt structurally lower salaries, office costs, and burn rates — turning a challenger advantage into durable price competitiveness.",
      outcome:
        "Scaled revenue 4.5× from €0.50B (FY21) to €2.27B (FY25) and crossed into full-year profitability (~€0.92M net profit; €19.5M operating profit) without raising tens of billions.",
      tradeoff:
        "Thinner marketing budgets make dislodging Uber inside mature, high-cost Western capitals like London and Paris slower and harder.",
      analysisLabel: "Observed outcome",
      citeIds: ["bolt-company", "err-bolt-2025"],
    },
    {
      title: "Conquering overlooked Africa & Eastern Europe first",
      when: "2016–2022",
      bet: "Enter South Africa, Kenya, Nigeria, Poland, Romania, and the Baltics aggressively before wealthy U.S. incumbents locked them down.",
      whyItMadeSense:
        "Rapidly growing urban populations paired with lower customer-acquisition costs delivered faster category leadership than burning cash in New York or San Francisco.",
      outcome:
        "Established Bolt as an everyday brand spanning 50+ countries, 850+ cities, and 200M+ registered customers.",
      tradeoff:
        "Emerging-market currency volatility, cash handling, and acute personal-safety risks demand intensive local operations.",
      analysisLabel: "Observed outcome",
      citeIds: ["bolt-company", "wiki-bolt"],
    },
    {
      title: "Multi-modal European stack (scooters + Bolt Drive + Food)",
      when: "2019–present",
      bet: "Combine ride-hailing (~81%–82% of revenue) with food/grocery delivery (~11%) and shared scooters, e-bikes, and car-sharing (~8%) inside one app.",
      whyItMadeSense:
        "Dense European city centers restrict private cars and encourage short micromobility trips that naturally cross-sell into longer Bolt rides and Bolt Drive rentals.",
      outcome:
        "Diversified ~19% of FY25 revenue outside ride-hailing and strengthened city-level sustainability credentials.",
      tradeoff:
        "Physical hardware (scooters, e-bikes, shared cars) ties up capital, suffers vandalism/depreciation, and depends on fluctuating municipal permit auctions.",
      analysisLabel: "Mixed outcome",
      citeIds: ["err-bolt-2025", "bolt-company"],
    },
    {
      title: "Targeted EV M&A: acquiring Denmark's Viggo",
      when: "2025",
      bet: "Make Bolt's first-ever corporate acquisition by purchasing Danish electric-taxi operator Viggo (~300 EVs) instead of fighting strict Nordic licensing from scratch.",
      whyItMadeSense:
        "Regulated Nordic cities reward compliant, zero-emission fleets; buying Viggo gave Bolt immediate licenses, local brand equity, and electric supply.",
      outcome:
        "Enabled rapid, compliant entry into Denmark while aligning directly with European city decarbonization goals.",
      tradeoff:
        "Integration risk and higher fixed expectations compared with asset-light pure-marketplace expansion.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["bolt-viggo-2025", "err-bolt-2025"],
    },
    {
      title: "Early autonomous partnerships (Pony.ai) & holding off on IPO",
      when: "2025–2026",
      bet: "Delay an immediate public listing while partnering with autonomous-driving leader Pony.ai to explore European robotaxis.",
      whyItMadeSense:
        "Staying private avoids short-term quarterly stock swings while preserving strategic freedom to invest selectively in AI, global expansion (Canada, NZ, Taiwan), and AV pilots.",
      outcome:
        "Reached breakeven cleanly while keeping strategic options wide open — including potential future IPO timing when public markets reward European mobility.",
      tradeoff:
        "Less public capital-market currency for large defensive acquisitions compared with NYSE/Nasdaq-listed Uber and Lyft/FreeNow.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["err-bolt-2025", "bolt-company"],
    },
  ],
  criticisms: [
    {
      theme: "Safety scrutiny in high-growth African markets",
      period: "Ongoing",
      summary:
        "Drivers and riders in South Africa, Kenya, and Nigeria have raised recurring concerns over violent crimes, hijacking risks, and verification gaps — prompting driver protests, safety strikes, and local regulatory warnings.",
      companyResponse:
        "Bolt rolled out rider identity verification, trip audio recording, SOS emergency buttons linked to private response teams, stricter driver onboarding checks, and dedicated regional safety hubs.",
      citeIds: ["wiki-bolt", "bolt-company"],
    },
    {
      theme: "Thin profit cushion vs. giant rivals",
      period: "Ongoing",
      summary:
        "While reaching net profitability in FY25 is a historic milestone, ~€0.92M net profit on €2.27B revenue (~0.04% net margin) and €19.5M operating profit (~0.86%) leave modest buffer if Uber or newly Lyft-backed FreeNow launch an aggressive European fare war.",
      companyResponse:
        "Bolt emphasizes its lean cost base, rapid revenue growth (+14% YoY), diversified multi-modal footprint, and substantial existing balance-sheet reserves.",
      citeIds: ["err-bolt-2025"],
    },
    {
      theme: "EU Platform Work Directive & municipal scooter caps",
      period: "Ongoing",
      summary:
        "Europe's 2024 Platform Work Directive introduces stricter algorithmic transparency and potential worker-status presumptions, while major cities (such as Paris banning rental e-scooters in 2023) periodically shrink micromobility fleets.",
      companyResponse:
        "Bolt engages constructively with EU member states during national transposition, supports portable benefits preserving driver flexibility, and adapts scooter fleets to city parking rules.",
      citeIds: ["eu-platform-directive", "bolt-company"],
    },
    {
      theme: "Private-company disclosure limits",
      period: "Ongoing",
      summary:
        "Because Bolt remains privately held in Estonia, external analysts cannot examine quarterly Gross Bookings, segment Adjusted EBITDA, active monthly transacting users, or country-level margins like they can for Uber, Lyft, Grab, or DiDi.",
      companyResponse:
        "Bolt publishes audited annual statutory reports in Estonia and keeps public-market readiness flexible without committing to a premature IPO deadline.",
      citeIds: ["err-bolt-2025", "err-bolt-2024"],
    },
  ],
  metricsChapter: [
    {
      term: "Annual Revenue (EUR)",
      shortLabel: "Audited top line",
      plainDefinition:
        "Total consolidated revenue recognized across ride-hailing, food/grocery delivery, and shared scooter/e-bike/Bolt Drive rentals.",
      formula: "Ride commissions + Delivery fees + Micromobility/Car-share rental revenue",
      workedExample:
        "Illustrative: Rising from €0.50B (FY21) to €2.27B (FY25) represents a 4.5× four-year expansion.",
      decisionUse:
        "Primary public scoreboard tracking Bolt's real scale as a private European company.",
      caveat:
        "Mixes net marketplace commission fees (rides/food) with direct rental turnover (scooters/Bolt Drive).",
      companyObservedValue: "€2.27 billion (+14% YoY)",
      companyObservedPeriod: "FY2025 (Estonian annual report)",
      valueStatus: "Disclosed",
      citeIds: ["err-bolt-2025"],
    },
    {
      term: "Operating Profit & Net Profit",
      shortLabel: "Profitability milestone",
      plainDefinition:
        "Operating profit measures earnings before financing costs and taxes; net profit is the final bottom line after all expenses.",
      formula: "Revenue − Operating costs = Operating profit",
      workedExample:
        "Illustrative: €19.5M operating profit ÷ €2,270M revenue ≈ 0.86% operating margin.",
      decisionUse:
        "Proves Bolt transitioned out of venture-funded losses into self-sustaining operations.",
      caveat:
        "~€0.92M FY25 net profit (~0.04% net margin) leaves limited cushion against macro shocks or aggressive price wars.",
      companyObservedValue: "€19.5M operating; ~€0.92M net profit (FY24: −€102.6M net)",
      companyObservedPeriod: "FY2025 (Estonian annual report)",
      valueStatus: "Disclosed",
      citeIds: ["err-bolt-2025", "err-bolt-2024"],
    },
    {
      term: "Revenue Mix by Vertical",
      shortLabel: "Super-app diversification",
      plainDefinition:
        "Percentage of annual revenue contributed by ride-hailing versus food/grocery delivery and shared rentals.",
      formula: "Segment revenue ÷ Total annual revenue × 100",
      workedExample:
        "Illustrative: ~81%–82% rides, ~11% food/grocery, ~8% shared scooters/bikes/car-sharing.",
      decisionUse:
        "Shows ride-hailing still finances Bolt's broader European multi-modal vision.",
      caveat:
        "Reported as approximate annual shares rather than detailed quarterly segment P&Ls.",
      companyObservedValue: "~81%–82% rides · ~11% delivery · ~8% rentals",
      companyObservedPeriod: "FY2025 (annual report coverage)",
      valueStatus: "Calculated",
      citeIds: ["err-bolt-2025"],
    },
    {
      term: "Global Registered Customers & Partners",
      shortLabel: "Network footprint",
      plainDefinition:
        "Cumulative registered riders/customers and driver, courier, and merchant partners across 50+ countries.",
      formula: "Cumulative accounts across Bolt's global markets",
      workedExample:
        "Illustrative: 200M+ customers across 850+ cities underscores wide brand awareness from Tallinn to Cape Town.",
      decisionUse:
        "Quick gauge of geographic reach and multi-country brand footprint.",
      caveat:
        "Cumulative registered totals are ALWAYS larger than active monthly transacting users (MTUs are undisclosed).",
      companyObservedValue: "200M+ customers; 4.5M+ partners",
      companyObservedPeriod: "2025–2026 (official site)",
      valueStatus: "Disclosed",
      citeIds: ["bolt-company"],
    },
    {
      term: "Last Disclosed Private Valuation",
      shortLabel: "Venture benchmark",
      plainDefinition:
        "Equity valuation set during Bolt's last major disclosed venture round (Series F, January 2022).",
      formula: "Primary round post-money valuation",
      workedExample:
        "Illustrative: €7.4B valuation ÷ €2.27B FY25 revenue ≈ 3.3× trailing FY25 revenue (note: secondary market prices fluctuate privately).",
      decisionUse:
        "Contextualizes Bolt's capital efficiency compared with much higher venture totals burned by peers.",
      caveat:
        "January 2022 primary round reflects boom-era pricing; real-time private valuation is not publicly marked daily.",
      companyObservedValue: "€7.4B (Series F, €628M raised)",
      companyObservedPeriod: "January 2022",
      valueStatus: "Disclosed",
      citeIds: ["wiki-bolt"],
    },
    {
      term: "Scooter & Bolt Drive Utilization",
      shortLabel: "Hardware unit economics",
      plainDefinition:
        "Average paid rides per day per shared e-scooter, e-bike, or car-sharing vehicle — plus physical vehicle lifespan before retirement.",
      formula: "Trips per vehicle per day × Avg net fare − Charging/repair/depreciation cost",
      workedExample:
        "Illustrative: In sunny summer months utilization spikes profitably; in icy Northern European winters idle hardware loses money unless repositioned.",
      decisionUse:
        "Determines whether micromobility adds profit or drags down ride-hailing earnings.",
      caveat:
        "Bolt does not publish per-scooter rides/day or Bolt Drive fleet utilization rates.",
      valueStatus: "Not disclosed",
    },
    {
      term: "Gross Bookings & Take Rate",
      shortLabel: "Private marketplace core",
      plainDefinition:
        "Total passenger fare volume before commissions, and exact net take rate by European vs. African market.",
      formula: "Platform Revenue ÷ Gross Bookings × 100",
      workedExample:
        "Illustrative only: If Uber charges 25% commission in a city and Bolt charges 15%, Bolt needs substantially more trip density to match dollar contribution.",
      decisionUse:
        "Essential for apples-to-apples unit-economics comparisons against Uber, Lyft, and Grab.",
      caveat:
        "Not routinely broken out publicly inside Bolt's statutory Estonian filings.",
      valueStatus: "Not disclosed",
    },
    {
      term: "MTUs, CAC, LTV & Driver Churn",
      shortLabel: "Private retention metrics",
      plainDefinition:
        "Active monthly transacting users, acquisition cost per rider/driver, lifetime contribution margin, and monthly driver turnover.",
      formula: "Not publicly reported",
      workedExample:
        "Illustrative only: High driver retention inside lower-commission cities compounds ETA advantages organically without promo wars.",
      decisionUse:
        "Drives internal budget splits between Europe, Africa, and new launches like Canada and Taiwan.",
      caveat:
        "Fully undisclosed because Bolt operates as a private company.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "Europe's frugal answer to Silicon Valley ride-hailing",
      lead: "Launched in Tallinn, Estonia with a €5,000 family loan, Bolt reached 50+ countries, €2.27B in FY25 revenue, and its first-ever full-year net profit in 2025.",
      paragraphs: [
        {
          text: "Everyone knows the Silicon Valley legend of raising billions in venture capital to out-spend rivals into submission. Bolt tells the opposite — and arguably more instructive — story. Built in Estonia (a Baltic nation of barely 1.3 million people), Bolt proved that disciplined cost structure, lower driver commissions, and targeting cities ignored by giants can build a profitable multi-modal powerhouse serving over 200 million registered customers.",
          citeIds: ["bolt-company", "err-bolt-2025"],
          kind: "reporting",
        },
        {
          text: "In FY25, Bolt posted €2.27B in annual revenue (+14% YoY), €19.5M in operating profit, and ~€0.92M in net profit — flipping decisively from a €102.6M loss in FY24 and a €547.2M expansion-era loss back in FY21. Along the way it made its first-ever acquisition (Danish EV taxi leader Viggo), entered Canada, New Zealand, Taiwan, and Greece, and signed autonomous-vehicle partnerships including Pony.ai.",
          citeIds: ["err-bolt-2025", "err-bolt-2024", "err-bolt-2021", "bolt-viggo-2025"],
          kind: "disclosed",
        },
        {
          text: "For beginners studying System II, Bolt completes the global picture. Alongside Uber's global super-platform, Lyft's North American turnaround, Grab's Southeast Asian ecosystem, and DiDi's Chinese colossus, Bolt proves Europe and Africa reward extreme operational efficiency — even as Lyft's 2025 FreeNow buyout ignites an exciting three-way European contest.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Private vs. Public transparency",
          body: "Unlike NYSE/Nasdaq peers Uber, Lyft, and Grab, Bolt is privately held (Bolt Technology OÜ). We know audited annual EUR revenue and profit from Tallinn filings — but NOT quarterly Gross Bookings, MTUs, or city-level margins. Orbitory flags those gaps explicitly rather than guessing.",
          kind: "unknown",
          citeIds: ["err-bolt-2025"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "A 19-year-old walking Tallinn streets to recruit taxis",
      lead: "With a €5,000 loan from his parents instead of a university degree, Markus Villig hit Tallinn's curbs to sign up 50 taxi drivers himself.",
      paragraphs: [
        {
          text: "In 2013, taxi dispatch in Tallinn, Estonia remained frustratingly fragmented — callers dialed separate landline numbers hoping a cab answered. At just 19 years old, Markus Villig convinced his parents to lend him €5,000 originally intended for university tuition. Joining forces with his older brother Martin (an early Skype employee) and developer Oliver Leisalu, Markus hired a freelance coder and personally knocked on cab windows across Tallinn until 50 drivers agreed to join Taxify.",
          citeIds: ["bolt-company", "wiki-bolt"],
          kind: "reporting",
        },
        {
          text: "That scrappy beginning baked permanent DNA into the company. Lacking Silicon Valley megafunds, Taxify obsessed over every euro: running lean software engineering out of Tallinn, focusing on simple fast-loading Android apps suited to mid-tier phones, and pitching drivers on materially lower platform commissions than Uber.",
          citeIds: ["bolt-company", "wiki-bolt"],
          kind: "reporting",
        },
        {
          text: "Strategic momentum accelerated in August 2017 when Chinese titan DiDi Chuxing invested in Taxify — injecting capital and hard-won competitive tactics just as Uber prepared to retreat from several emerging fronts. In March 2019, Taxify rebranded as Bolt, shedding the word 'Taxi' to claim ownership over urban mobility broadly.",
          citeIds: ["wiki-bolt", "bolt-company"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: 'come-from-behind' commission wedge",
          body: "When an incumbent controls a city at a 25% commission, a lean challenger entering at ~15% gives drivers an instant raise for the exact same trip. Lower overhead in Tallinn let Bolt turn that wedge into durable driver loyalty without burning billions forever.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "From Taxify to €2.27B profitable mobility group",
      lead: "Every chapter paired bold geographic leaps across overlooked markets with disciplined belt-tightening when capital tightened.",
      paragraphs: [
        {
          text: "Between 2016 and 2019, Bolt bypassed expensive battles in San Francisco or Tokyo and planted deep roots in places larger rivals undervalued: South Africa, Kenya, Nigeria, Poland, Romania, and the Baltics. Lower customer-acquisition costs let Bolt claim #1 or strong #2 positions quickly, building the cash-generating foundation needed to compete later inside Western European capitals.",
          citeIds: ["wiki-bolt", "bolt-company"],
          kind: "reporting",
        },
        {
          text: "Following its March 2019 rebrand, Bolt stacked adjacent verticals rapidly: Bolt Food (August 2019), shared e-scooters and e-bikes, Bolt Market dark-store groceries, and Bolt Drive car-sharing (May 2021). Venture enthusiasm peaked in January 2022 when Sequoia Capital and Fidelity co-led a €628M Series F at a €7.4B valuation — right as FY21 revenue surged 126% to €500M (alongside a €547.2M growth-investment net loss).",
          citeIds: ["err-bolt-2021", "wiki-bolt"],
          kind: "reporting",
        },
        {
          text: "Then came the post-2022 profitability crunch. Instead of chasing endless growth losses, Bolt tightened promos, optimized scooter fleets, and scaled revenue from €1.24B (FY22) to €1.70B (FY23, net loss €91.9M) and €1.99B (FY24, net loss €102.6M). In March 2025, Bolt executed its first-ever corporate acquisition — buying Danish electric-taxi operator Viggo (~300 EVs) to unlock Denmark cleanly.",
          citeIds: ["err-bolt-2023", "err-bolt-2024", "bolt-viggo-2025"],
          kind: "reporting",
        },
        {
          text: "FY25 delivered the headline milestone: revenue grew 14% to €2.27B, operating profit turned positive at €19.5M, and bottom-line net profit hit ~€0.92M — Bolt's first full-year net profit since its 2013 founding.",
          citeIds: ["err-bolt-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Five-year profitability arc (FY21–FY25)",
          body: "FY21: €0.50B rev / −€547.2M net · FY22: €1.24B rev · FY23: €1.70B rev / −€91.9M net · FY24: €1.99B rev / −€102.6M net · FY25: €2.27B rev / +€0.92M net (+€19.5M operating profit).",
          kind: "disclosed",
          citeIds: ["err-bolt-2021", "err-bolt-2023", "err-bolt-2024", "err-bolt-2025"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "One app built to replace the private car",
      lead: "Unlike North American suburbs designed around driveways, dense European city centers reward swapping one parked car for four seamlessly linked transport modes.",
      paragraphs: [
        {
          text: "Bolt's revenue mix tells the story clearly: ride-hailing generates ~81%–82% of FY25 turnover, food and grocery delivery (Bolt Food and Bolt Market) contributes ~11%, and shared rentals (e-scooters, e-bikes, and Bolt Drive car-sharing) provide ~8%.",
          citeIds: ["err-bolt-2025"],
          kind: "disclosed",
        },
        {
          text: "For an urban resident in Tallinn, Warsaw, or Lisbon, the product promise is cohesive: take an e-scooter five minutes to the train station on a sunny Tuesday, grab a Bolt Drive hatchback for an IKEA weekend run, order Friday takeout via Bolt Food, and hail a ride home late Saturday night — all inside one wallet and verified account.",
          citeIds: ["bolt-company"],
          kind: "analysis",
        },
        {
          text: "Across Africa (Nigeria, Kenya, South Africa, Ghana, and beyond), product design adapts sharply: cash-payment support, low-bandwidth app reliability, boda-boda/motorbike tiers where permitted, and beefed-up safety tools including rider verification, trip audio recording, and emergency SOS dispatch.",
          citeIds: ["bolt-company", "wiki-bolt"],
          kind: "reporting",
        },
        {
          text: "Adding Denmark's Viggo electric-taxi fleet in 2025 plus announcing autonomous partnerships with Pony.ai signal Bolt's next product push: electrifying European city rides while preparing software rails for driverless pods.",
          citeIds: ["bolt-viggo-2025", "err-bolt-2025"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Beginner concept: asset-light vs. asset-heavy",
          body: "Pure ride-hailing is asset-light — drivers buy, fuel, and maintain their own cars. Shared e-scooters and Bolt Drive car-sharing are asset-heavy — Bolt must buy, charge, repair, and depreciate hardware itself. Balancing both inside one P&L demands sharp fleet utilization.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Crossing breakeven while charging lower fees",
      lead: "How does a challenger undercut Silicon Valley's giant on price and still turn €19.5M in operating profit?",
      paragraphs: [
        {
          text: "Start with overhead discipline. Every percentage point saved on Tallinn engineering, corporate offices, and bloated marketing campaigns flows directly into unit economics — allowing Bolt to charge lower commissions than Uber in select markets while keeping city contribution margins positive.",
          citeIds: ["bolt-company", "err-bolt-2025"],
          kind: "analysis",
        },
        {
          text: "Second, watch operating leverage kick in as top-line scale grows. Between FY21 and FY25, Bolt multiplied revenue 4.5× (€0.50B → €2.27B) while fixed platform software expenses grew far slower — turning a massive −€547.2M FY21 loss into €19.5M operating profit and ~€0.92M net profit in FY25.",
          citeIds: ["err-bolt-2021", "err-bolt-2025"],
          kind: "disclosed",
        },
        {
          text: "Still, beginners should respect how razor-thin €0.92M net profit (~0.04% net margin) really is. Because Bolt reports statutory revenue without publishing Gross Bookings, external readers cannot verify exact per-country margins — and the company operates with a much thinner profit buffer than Uber's $7.90B Mobility Adjusted EBITDA.",
          citeIds: ["err-bolt-2025", "uber-10k-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Scale check: Bolt vs. Uber & Lyft",
          body: "In FY25, Bolt's €2.27B revenue is roughly one-twelfth of Uber's Mobility revenue ($29.7B) and under half of Lyft's revenue ($6.32B) — yet Bolt achieved global reach across 50+ countries at a fraction of their historical venture burn.",
          kind: "analysis",
          citeIds: ["err-bolt-2025", "uber-10k-2025", "lyft-sec-filings"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Private flexibility, green fleets, and Europe's three-way race",
      lead: "Staying private lets Bolt play a patient game — defending price leadership while selectively entering new continents.",
      paragraphs: [
        {
          text: "Pausing IPO preparations during 2024–2025 gave CEO Markus Villig enviable flexibility. Free from quarterly Wall Street calls demanding instant margin spikes, Bolt funded new-market launches in Canada, New Zealand, Taiwan, and Greece, absorbed Denmark's Viggo electric taxi fleet, and forged autonomous partnerships with Pony.ai.",
          citeIds: ["err-bolt-2025", "bolt-viggo-2025"],
          kind: "reporting",
        },
        {
          text: "Yet the European competitive board shifted dramatically in July 2025 when Lyft completed its €175M acquisition of FreeNow. Where Europe was once largely a two-horse sprint between Uber and Bolt, it is now a fierce three-way battle: Uber (global super-app), Bolt (low-cost multi-modal challenger), and Lyft/FreeNow (regulated taxi network linked to North American travelers).",
          citeIds: ["lyft-freenow-close", "err-bolt-2025"],
          kind: "analysis",
        },
        {
          text: "Bolt's cleanest defense remains compounding habit inside cities where it already leads: tightening scooter-to-ride transfers, expanding Bolt Food density selectively, and deepening electric-fleet supply to comply smoothly with stricter EU emissions rules.",
          citeIds: ["bolt-company", "err-bolt-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Strategic superpower: picking battles",
          body: "Unlike Uber's early urge to dominate every city on Earth simultaneously, Bolt mastered saying 'wait' — winning Tallinn, Warsaw, Lagos, and Nairobi thoroughly before slowly entering expensive Western hubs like London or Toronto.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Frugal marketplaces: winning on price + speed",
      lead: "Bolt proves you don't need to invent a brand-new product category to build a multi-billion-euro platform.",
      paragraphs: [
        {
          text: "Uber invented the category; Bolt refined the copycat-challenger formula into an art form. Start with one simple realization: both riders and drivers in price-sensitive cities care deeply about every 5%–10% difference in net fare. By stripping away unnecessary corporate bloat, Bolt converts tiny cost advantages into better driver pay and cheaper rider trips — pulling both sides of the marketplace organically.",
          kind: "analysis",
        },
        {
          text: "Multi-modal cross-sell is the second PM lever. Once a commuter installs Bolt for weekend rides, showing nearby parked e-scooters for a 900-meter walk turns an occasional app into a daily utility — lifting retention without paying Google or Meta twice for the same user.",
          kind: "analysis",
        },
        {
          text: "The sharpest PM challenge lies in trust asymmetry across regions. A feature suite sufficient for safe suburban rides in Tallinn fails under severe violent-crime risks in parts of South Africa or Kenya. Investing early in local safety verification, live audio safeguards, and trusted emergency response is essential product work, not just PR.",
          citeIds: ["wiki-bolt"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "PM takeaway: fast-follower execution",
          body: "Being second doesn't doom a marketplace if you learn from the pioneer's costly mistakes, enter underserved regions first, and protect a structurally lower cost base.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "African safety scrutiny, EU rules, and private-company opacity",
      lead: "Operating across 50+ countries forces Bolt to juggle very different challenges — from physical safety in Africa to algorithmic labor laws in Brussels.",
      paragraphs: [
        {
          text: "Bolt's most serious recurring criticism centers on passenger and driver safety across South Africa, Kenya, and Nigeria. Driver protests and viral safety incidents pushed local regulators to demand tougher identity verification, SOS escalation, and fairer trip pricing — prompting Bolt to deploy rider verification, audio recording, and rapid-response partnerships.",
          citeIds: ["wiki-bolt", "bolt-company"],
          kind: "reporting",
        },
        {
          text: "In Europe, the April 2024 EU Platform Work Directive raises compliance stakes for every gig-economy platform — tightening transparency around algorithmic dispatching and deactivations while expanding rebuttable presumptions of employment where platforms exert heavy control.",
          citeIds: ["eu-platform-directive"],
          kind: "reporting",
        },
        {
          text: "Finally, Bolt's private status limits transparency for students and analysts alike. Until Bolt chooses to list publicly, key benchmarks like Gross Bookings, active monthly riders, and country-level margins stay safely behind Tallinn doors.",
          citeIds: ["err-bolt-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "What the 2024 EU Platform Work Directive changes",
          body: "EU member states gained rules requiring platforms to explain automated matching/pricing decisions, guarantee human review of account deactivations, and evaluate worker status objectively — pushing ride-hailing closer to transparent cooperative standards across Europe.",
          kind: "reporting",
          citeIds: ["eu-platform-directive"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Profitable, private, and stepping onto new continents",
      lead: "Entering 2026, Bolt has proved its frugal model works — now comes the test of defending margins against Uber and Lyft/FreeNow while scaling safely.",
      paragraphs: [
        {
          text: "Twelve years after Markus Villig borrowed €5,000 in Tallinn, Bolt closes FY25 generating €2.27B in revenue, €19.5M operating profit, and its first-ever net profit (~€0.92M) across 50+ countries and 850+ cities — with no forced need for emergency venture rescue rounds.",
          citeIds: ["err-bolt-2025", "bolt-company"],
          kind: "disclosed",
        },
        {
          text: "Three big questions will shape Bolt's next five years: can it widen razor-thin profit margins while fighting Uber and Lyft-backed FreeNow across Europe? Can it earn enduring safety trust across fast-growing African megacities? And when — if ever — will Markus Villig take Europe's homegrown mobility champion public?",
          citeIds: ["err-bolt-2025", "lyft-freenow-close"],
          kind: "analysis",
        },
        {
          text: "What remains unknown publicly: exact Gross Bookings, active monthly transacting users (MTUs), country-by-country EBITDA, scooter/Bolt Drive utilization curves, exact driver churn rates, and timeline for any future IPO.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Watch the Tallinn annual report each year",
          body: "Because Bolt is privately held in Estonia, its audited statutory annual report (covered annually by Estonian public broadcaster ERR) offers the cleanest verified window into revenue growth, vertical mix, and operating margins.",
          kind: "analysis",
          citeIds: ["err-bolt-2025"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Stakeholder perspectives (contextualized)",
    note: "General themes observed across European and African markets — qualitative context, not formal polling.",
    items: [
      {
        role: "Rider / Customer",
        dateContext: "2024–2025",
        summary:
          "Urban commuters praise Bolt for frequently beating Uber fares across Central/Eastern Europe and offering quick scooter hops for short trips — while expecting reliable pickup cars during bad weather.",
        citeIds: ["bolt-company"],
      },
      {
        role: "Driver / Partner",
        dateContext: "2024–2025",
        summary:
          "Drivers across Europe and Africa appreciate lower commission tiers where available, while calling consistently for stronger personal-safety protections, verified rider IDs, and sustainable net fares.",
        citeIds: ["wiki-bolt", "bolt-company"],
      },
      {
        role: "City / Regulator",
        dateContext: "2024–2025",
        summary:
          "European municipalities balance Bolt's EV fleets and car-replacement goals against e-scooter parking enforcement and implementation of the 2024 EU Platform Work Directive.",
        citeIds: ["eu-platform-directive", "bolt-viggo-2025"],
      },
      {
        role: "Merchant / Restaurant",
        dateContext: "2024–2025",
        summary:
          "Independent European restaurants use Bolt Food as a welcome incremental delivery channel alongside Wolt, Deliveroo, and Uber Eats — keeping commission negotiations competitive.",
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
      note: "Primary source for FY25 €2.27B revenue, €19.5M operating profit, ~€0.92M net profit, revenue mix, Viggo acquisition, Pony.ai partnership, and expansion markets.",
    },
    {
      id: "err-bolt-2024",
      title: "Bolt FY2024 annual report coverage (~€2B revenue, €102.6M loss)",
      publisher: "ERR News (Estonian Public Broadcasting)",
      url: "https://news.err.ee/",
      publishedDate: "2025",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
      note: "Reported FY24 revenue (€1.99B), operating loss (€87.7M), net loss (€102.6M), and paused IPO timing.",
    },
    {
      id: "err-bolt-2023",
      title: "Bolt FY2023 annual report coverage (€1.7B revenue, €91.9M loss)",
      publisher: "ERR News (Estonian Public Broadcasting)",
      url: "https://news.err.ee/",
      publishedDate: "2024",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
      note: "Reported FY23 revenue (€1.70B, +37% YoY) vs. FY22 (€1.24B) and narrowed losses.",
    },
    {
      id: "err-bolt-2021",
      title: "Bolt FY2021 annual report coverage (€500M revenue, €547.2M loss)",
      publisher: "ERR News (Estonian Public Broadcasting)",
      url: "https://news.err.ee/",
      publishedDate: "2022",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "bolt-company",
      title: "Bolt — Company Overview & Global Footprint",
      publisher: "Bolt Technology OÜ",
      url: "https://bolt.eu/en/company/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Official company site",
      note: "Official mission, 200M+ registered customers, 4.5M+ partners, and 50+ country coverage.",
    },
    {
      id: "bolt-viggo-2025",
      title: "Bolt completes acquisition of Danish EV taxi operator Viggo",
      publisher: "Bolt Technology OÜ",
      url: "https://bolt.eu/",
      publishedDate: "2025-03",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "eu-platform-directive",
      title: "EU Platform Work Directive — Council adoption summary",
      publisher: "European Commission / Council of the EU",
      url: "https://employment-social-affairs.ec.europa.eu/",
      publishedDate: "2024-04",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
    },
    {
      id: "uber-10k-2025",
      title: "Uber Technologies, Inc. FY2025 Form 10-K (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1543151",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Referenced solely for FY25 scale comparison (Uber Mobility $29.7B rev / $7.90B Adj. EBITDA).",
    },
    {
      id: "lyft-sec-filings",
      title: "Lyft, Inc. SEC Filings & Form 10-K (FY2025)",
      publisher: "Lyft, Inc. / U.S. SEC",
      url: "https://investor.lyft.com/financials/sec-filings/default.aspx",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Referenced solely for FY25 scale comparison (Lyft $6.32B revenue).",
    },
    {
      id: "lyft-freenow-close",
      title: "Lyft Completes Acquisition of FREENOW",
      publisher: "Lyft, Inc.",
      url: "https://www.lyft.com/blog",
      publishedDate: "2025-07-31",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "wiki-bolt",
      title: "Bolt (company) — Taxify origin, DiDi investment, Series F & rebrand",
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
      asset: "Marketplace flow, money flow & FY21–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited annual reports.",
    },
  ],
  lastVerified: "2026-12-25",
};
