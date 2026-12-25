import type { CompanyBook } from "../types";

export const zeptoBook: CompanyBook = {
  slug: "zepto",
  name: "Zepto",
  editionNumber: "Story 10",
  subtitle:
    "How two Stanford dropouts scrapped Kiranakart, bet everything on dark stores, and turned India's 10-minute delivery promise into a $7B quick-commerce rocket",
  parentRelationship:
    "Private Indian company (Kiranakart Technologies Private Limited, transitioning corporate domicile from Singapore to India via January 2025 NCLT-approved reverse flip toward Zepto Limited ahead of Indian public listing plans). Founded by Aadit Palicha (CEO) and Kaivalya Vohra (CTO).",
  currentStatus:
    "Private pre-IPO Indian quick-commerce leader · Valued at $7B (Oct 2025 Series H led by CalPERS) · FY25 restated DRHP operating revenue ₹11,109.9 crore (~$1.3B) · net loss ₹3,367.3 crore · 1,000+ dark stores",
  founded:
    "2020 (as Kiranakart in Mumbai); pivoted and rebranded as Zepto in 2021",
  founders: ["Aadit Palicha", "Kaivalya Vohra"],
  headquarters: "Mumbai, Maharashtra, India",
  geographies:
    "India — operating 1,000+ micro-warehouse dark stores across 80+ Indian cities, including Mumbai, Bengaluru, Delhi NCR, Hyderabad, Chennai, Pune, Kolkata, and rapidly expanding Tier-2 urban markets.",
  primaryOffering:
    "10-minute quick-commerce mobile app fulfilling groceries, fresh produce, electronics, beauty, apparel, home essentials, festive goods, and ready-to-eat snacks/beverages via Zepto Café from company-operated hyper-local dark stores.",
  oneMinuteSummary:
    "Zepto began in 2020 when childhood friends Aadit Palicha and Kaivalya Vohra dropped out of Stanford during COVID-19 to launch Kiranakart—a neighborhood kirana-store delivery service in Mumbai. Discovering that third-party shops couldn't guarantee fast, accurate picks, they scrapped the model in 2021, built inventory-led micro-warehouses ('dark stores'), and launched Zepto with a radical 10-minute promise. Riding India's dense apartment clusters, UPI rails, and low-cost two-wheeler riders, Zepto raced past Blinkit (Eternal) and Swiggy Instamart to scale restated Ind-AS operating revenue from ₹2,024 crore (FY23) to ₹4,454.5 crore (FY24) and ₹11,109.9 crore (FY25)—while absorbing ₹3,367.3 crore in FY25 net losses to build 1,000+ dark stores. After completing a January 2025 Singapore-to-India reverse flip, hitting a $7B private valuation (October 2025), and navigating a mid-2025 Dharavi food-safety license suspension, Zepto moved toward an Indian IPO via SEBI confidential DRHP filings.",
  readingTimeMinutes: 26,
  visual: {
    orbitIndex: 10,
    orbitRadius: 45.2,
    planetSize: 1.34,
    orbitSpeed: 0.010,
    startAngle: 5.75,
    color: "#8b5cf6",
    secondaryColor: "#4c1d95",
    tagline:
      "India's pure-play 10-minute dark-store challenger racing Blinkit and Instamart toward IPO.",
    regionLabel: "India (80+ cities)",
    foundingYear: 2021,
    parentNote: "Private · $7B valuation (Oct 2025)",
  },
  flowDiagram: {
    title: "How Zepto hits 10-minute delivery inside a hyper-local dark store",
    caption:
      "Orbitory-created original diagram showing the tight choreography between Zepto's consumer app, dark-store picker racks, inventory replenishment, and two-wheeler riders.",
    nodes: [
      {
        role: "Customer",
        summary: "Orders forgotten milk, dinner ingredients, phone chargers, or Zepto Café iced coffee in seconds.",
        steps: [
          "Opens Zepto app matched automatically to the single dark store within ~2–3 km",
          "Pays instantly via UPI, cards, wallet, or Zepto Pass / Cash-free rewards",
          "Watches real-time countdown spanning packing confirmation (~2 min) and short scooter hop",
        ],
      },
      {
        role: "Platform & ERP",
        summary: "Demand-forecasting software predicts hyper-local SKU stock and sequences warehouse slotting.",
        steps: [
          "Places top-velocity SKUs (milk, onions, eggs, bread) closest to packing counters",
          "Splits picking tasks by temperature zone (ambient, chilled, frozen, fresh produce)",
          "Triggers overnight replenishment trucks from city mother-hubs to micro-warehouses",
        ],
      },
      {
        role: "Dark Store",
        summary: "Unbranded 2,500–4,000 sq ft neighborhood fulfillment hubs closed to walk-in foot traffic.",
        steps: [
          "Store pickers scan shelf barcodes with handhelds to assemble orders in ~60–120 seconds",
          "Packs bags, attaches sealed order tags, and hands directly to waiting fleet bay",
          "Co-locates compact Zepto Café stations for 10-minute coffee, samosas, and snacks",
        ],
      },
      {
        role: "Rider Fleet",
        summary: "Dedicated electric scooters and motorcycles stationed immediately outside each dark store.",
        steps: [
          "Zero pickup-wait waste: bags are ready as riders cycle back inside a tight ~2 km radius",
          "Completes ultra-short urban apartment drops even during heavy monsoon/traffic peaks",
          "Earns per-order delivery payouts plus peak, rain, and weekly-target incentives",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Zepto's inventory-led quick-commerce engine",
    caption:
      "Orbitory-created original conceptual diagram. Unlike asset-light restaurant marketplaces, Zepto buys inventory upstream as a retailer/supply-chain operator and monetizes both retail product margins and FMCG advertising.",
    steps: [
      {
        actor: "Customer",
        action: "Pays basket + micro-fees",
        detail:
          "Product MRP/discounted price + small-cart fee / handling fee + delivery fee (often waived on promos or pass) − coupons.",
      },
      {
        actor: "Zepto (Platform & Retail)",
        action: "Captures product margin + ads + fees",
        detail:
          "Spread between wholesale procurement and retail sale price, plus FMCG/D2C brand ad slots (sponsored search, sampling), handling fees, and Zepto Café margins.",
      },
      {
        actor: "FMCG Brands & Suppliers",
        action: "Supply inventory & buy visibility",
        detail:
          "Deliver bulk stock to city mother-hubs and pay Zepto high-margin slotting/ad fees to feature new snacks, beverages, and beauty launches.",
      },
      {
        actor: "Store Pickers & Riders",
        action: "Receive fulfillment pay",
        detail:
          "Fixed/incentive wages for warehouse pickers and store staff; variable per-order + distance/weather payouts for independent delivery riders.",
      },
    ],
    definitionsNote:
      "Note: Because Zepto operates an inventory-led/principal-heavy quick-commerce supply chain (restated under Ind AS inside its IPO DRHP filings), operating revenue (₹11,109.9 crore in FY25) cannot be compared naively to net-commission marketplaces like DoorDash or early Zomato. Earlier statutory MCA filings listed FY25 total sales/income at ₹9,668.8 crore prior to Ind-AS DRHP restatement.",
  },
  timeline: [
    {
      date: "2020",
      title: "Stanford dropouts launch Kiranakart in Mumbai",
      summary:
        "During COVID-19 lockdowns, childhood friends Aadit Palicha and Kaivalya Vohra (then teenagers leaving Stanford University) launched Kiranakart, partnering with local neighborhood kirana stores to deliver groceries within 45 minutes.",
      category: "Origin",
      citeIds: ["wiki-zepto", "altius-zepto"],
    },
    {
      date: "2021",
      title: "Pivot to Zepto & inventory-led dark stores",
      summary:
        "Finding local kirana inventory feeds unreliable and slow, the founders scrapped Kiranakart in mid-2021, rebranded as Zepto, leased dedicated micro-warehouses in Mumbai and Bengaluru, and promised 10-minute delivery.",
      category: "Product",
      citeIds: ["wiki-zepto", "multiples-zepto"],
    },
    {
      date: "2022–2023",
      title: "FY23 breakout revenue hits ₹2,024 crore",
      summary:
        "While Western instant-grocery startups (Gorillas, Getir, Gopuff) retrenched sharply, Zepto rode dense Indian apartments, UPI payments, and frugal labor economics to ₹2,024 crore operating revenue in FY23 (net loss ~₹1,272 crore).",
      category: "Market",
      citeIds: ["bs-zepto-fy23", "altius-zepto"],
    },
    {
      date: "2023-08",
      title: "Unicorn status at $1.4B valuation",
      summary:
        "Closed a landmark $200M Series E led by StepStone Group, becoming India's first unicorn of 2023 and proving investor conviction in Indian quick commerce despite global funding winters.",
      category: "Funding & Listing",
      citeIds: ["livemint-zepto-val"],
    },
    {
      date: "2024-06",
      title: "$665M fundraise lifts valuation to $3.6B",
      summary:
        "Secured one of India's largest late-stage tech rounds of 2024 from investors including DST Global, Glade Brook, Lightspeed, and Nexus Venture Partners to double dark-store density against Blinkit and Swiggy Instamart.",
      category: "Funding & Listing",
      citeIds: ["livemint-zepto-val"],
    },
    {
      date: "2024-08",
      title: "Follow-on round lifts valuation to $5B",
      summary:
        "Rapidly raised another $340M from domestic and global backers—including General Catalyst and Dragon Fund—hitting a $5B valuation alongside expanding Zepto Café and non-grocery categories.",
      category: "Funding & Listing",
      citeIds: ["vccircle-zepto-5b", "fe-zepto-5b"],
    },
    {
      date: "2025-01",
      title: "Completes 'reverse flip' from Singapore to India",
      summary:
        "Received Singapore judicial and India NCLT approval to merge Singapore parent Kiranakart Pte Ltd back into its Indian operating entity, aligning governance and shareholding natively ahead of an Indian stock-market debut.",
      category: "Funding & Listing",
      citeIds: ["legal500-zepto-flip", "et-zepto-flip"],
    },
    {
      date: "2025-03",
      title: "FY25 revenue more than doubles to ₹11,109.9 crore (DRHP)",
      summary:
        "Restated Ind-AS DRHP disclosures later revealed FY25 operating revenue surged 149% YoY from ₹4,454.5 crore (FY24) to ₹11,109.9 crore, while net losses widened sharply to ₹3,367.3 crore amid intense dark-store buildouts and discounting.",
      category: "Funding & Listing",
      citeIds: ["bs-zepto-drhp", "et-zepto-loss"],
    },
    {
      date: "2025-05/06",
      title: "Maharashtra FDA briefly suspends Dharavi dark store license",
      summary:
        "Food-safety inspectors flagged fungal packaging, expired goods mixed with fresh stock, drainage issues, and cold-chain lapses at a Dharavi (Mumbai) dark store—triggering a license suspension revoked in mid-June 2025 after corrective audits.",
      category: "Regulation & Labor",
      citeIds: ["ndtv-zepto-fda", "fe-zepto-fda"],
    },
    {
      date: "2025-10",
      title: "Series H led by CalPERS values Zepto at $7B",
      summary:
        "Reaching roughly $2.3B–$2.4B in cumulative funding, Zepto secured a landmark private round valuing the company at $7B while expanding past 1,000 operational dark stores across 80+ cities.",
      category: "Funding & Listing",
      citeIds: ["valueforstartups-zepto", "rupeia-zepto"],
    },
    {
      date: "2025–2026",
      title: "Confidential SEBI DRHP pre-filing & public UDRHP path",
      summary:
        "Following its reverse flip, Zepto used SEBI's confidential pre-filing route before advancing an Updated DRHP (UDRHP) documenting massive revenue scale alongside continued cash burn toward public markets.",
      category: "Funding & Listing",
      citeIds: ["sebi-zepto", "caclub-zepto-drhp", "bs-zepto-drhp"],
    },
  ],
  growthSeries: {
    title: "Zepto annual operating revenue trajectory (FY23–FY25)",
    subtitle:
      "Restated Ind-AS / reported operating revenue in INR crore (Indian fiscal years ending March 31).",
    currency: "INR crore",
    unit: "crore",
    periodNote: "FY23–FY25 (fiscal years ended March 31)",
    sourceNote: "Zepto / Kiranakart Technologies statutory filings & restated Ind-AS DRHP disclosures.",
    citeIds: ["bs-zepto-drhp", "bs-zepto-fy23", "fe-zepto-mca"],
    primaryLabel: "Operating Revenue (INR crore)",
    primaryPoints: [
      { period: "FY23", value: 2024 },
      { period: "FY24", value: 4454.5 },
      { period: "FY25", value: 11109.9 },
    ],
    caveat:
      "All figures represent Indian fiscal years ending March 31 (strictly non-negative revenue series). Note accounting basis transition: initial audited FY25 MCA filings cited ~₹9,668.8 crore total sales/income, whereas restated Ind-AS IPO DRHP filings codified FY25 operating revenue at ₹11,109.9 crore (and FY24 at ₹4,454.5 crore). Net losses are excluded from the bar chart because Zepto remained deeply unprofitable: ~₹1,272 crore loss (FY23), ~₹1,248 crore (FY24), and ₹3,367.3 crore (FY25). Subsequent FY26 UDRHP disclosures reported continued hyper-growth alongside wider losses (₹22,623.6 crore revenue / ₹5,905.2 crore loss).",
  },
  strategicBets: [
    {
      title: "Scrapping Kiranakart to own dark-store inventory",
      when: "2021",
      bet: "Abandon partner kirana stores entirely and build leased, software-slotted neighborhood dark stores under Zepto's operational control.",
      whyItMadeSense:
        "Partner shops lacked live inventory APIs, causing high out-of-stock rates and slow 30-to-45-minute handovers. Owning the shelf let Zepto pick bags in under 2 minutes.",
      outcome:
        "Unlocked genuine 10-minute reliability—catalyzing India's quick-commerce explosion and driving revenue from zero to ₹11,109.9 crore in FY25.",
      tradeoff:
        "Heavy fixed leases, cold-chain upkeep, inventory spoilage risk, and strict FSSAI/FDA food-safety compliance liability at every single dark store.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-zepto", "bs-zepto-drhp", "ndtv-zepto-fda"],
    },
    {
      title: "Staying pure-play quick commerce vs. super-app giants",
      when: "2021–2025",
      bet: "Focus 100% of capital, leadership, and brand identity on instant delivery rather than funding restaurant food delivery or dining-out verticals like Eternal (Zomato/Blinkit) or Swiggy (Instamart).",
      whyItMadeSense:
        "Single-product clarity attracted global growth investors eager for a pure-play bet on India's fast-growing grocery and general-merchandise shift without legacy food-delivery drag.",
      outcome:
        "Helped raise ~$2.3B–$2.4B rapidly and scaled Zepto to a $7B private valuation by October 2025 while crossing 1,000 dark stores.",
      tradeoff:
        "No profitable restaurant-delivery cash cow to cross-subsidize aggressive price wars—leaving Zepto dependent on external equity funding during ₹3,367 crore annual loss cycles.",
      analysisLabel: "Mixed outcome",
      citeIds: ["et-zepto-loss", "valueforstartups-zepto", "rupeia-zepto"],
    },
    {
      title: "Expanding into high-margin non-grocery SKUs & Zepto Café",
      when: "2023–2025",
      bet: "Transform grocery dark stores into all-purpose urban mini-malls carrying beauty, electronics, festive gifts, apparel, and freshly prepared 10-minute snacks/beverages via Zepto Café.",
      whyItMadeSense:
        "Staple milk and onions bring daily frequency but razor-thin margins; beauty products, USB chargers, and brewed coffee deliver substantially higher gross margin per dropped bag.",
      outcome:
        "Dramatically lifted average order values and turned Zepto into a lifestyle convenience habit beyond weekly produce.",
      tradeoff:
        "Higher SKU complexity strains tiny 3,000 sq ft store footprints, increases wastage in café perishables, and complicates food-safety inspections.",
      analysisLabel: "Mixed outcome",
      citeIds: ["altius-zepto", "ndtv-zepto-fda"],
    },
    {
      title: "Executing the Singapore-to-India reverse flip",
      when: "2024–2025",
      bet: "Domicile the holding company back from Singapore to India via NCLT-approved amalgamation ahead of a domestic IPO.",
      whyItMadeSense:
        "Indian public equity markets awarded rich multiples to Zomato/Eternal and Swiggy; listing domestically unlocks retail-investor demand and native brand alignment.",
      outcome:
        "Completed cleanly in January 2025, enabling confidential SEBI DRHP pre-filing and subsequent public UDRHP progression.",
      tradeoff:
        "Cross-border tax/legal structuring costs and intense public-market scrutiny over wide FY25–FY26 cash burn.",
      analysisLabel: "Observed outcome",
      citeIds: ["legal500-zepto-flip", "et-zepto-flip", "sebi-zepto"],
    },
  ],
  criticisms: [
    {
      theme: "Explosive cash burn & widening FY25 losses (₹3,367.3 crore)",
      period: "Ongoing",
      summary:
        "Despite astonishing top-line expansion (₹11,109.9 crore restated FY25 revenue), Zepto's net losses nearly tripled to ₹3,367.3 crore in FY25 (and widened further in subsequent FY26 UDRHP disclosures) as dark-store buildouts, discounting, customer acquisition, and competition against Eternal's Blinkit and Swiggy Instamart intensified.",
      companyResponse:
        "Management emphasizes that mature dark stores reach contribution-margin break-even swiftly and argues rapid store expansion locks in prime Indian neighborhoods before competitors.",
      citeIds: ["et-zepto-loss", "bs-zepto-drhp"],
    },
    {
      theme: "Dark-store hygiene & Maharashtra FDA suspension (Dharavi, 2025)",
      period: "Historic",
      summary:
        "In late May / early June 2025, Maharashtra FDA inspectors suspended the license of Zepto's Dharavi (Mumbai) dark store after discovering fungal growth on packaging, expired stock mixed beside fresh goods, drainage flaws, and inadequate cold-chain controls—igniting nationwide scrutiny over rapid dark-store hygiene.",
      companyResponse:
        "Zepto launched an internal compliance audit, completed corrective repairs and water-quality checks, and received full FDA revocation of the suspension by mid-June 2025 to resume operations.",
      citeIds: ["ndtv-zepto-fda", "fe-zepto-fda"],
    },
    {
      theme: "10-minute delivery pressure on gig riders and street safety",
      period: "Ongoing",
      summary:
        "Indian labor unions, urban commuters, and policymakers repeatedly criticize the psychological pressure of '10-minute delivery' branding, arguing countdown promises push two-wheeler riders into risky traffic maneuvers during monsoons and extreme heatwaves.",
      companyResponse:
        "Founders argue delivery speed comes from short ~2 km dark-store radii and ~60-second warehouse packing rather than asking riders to speed, and state riders operate under safety guidelines and accidental-insurance programs.",
      citeIds: ["wiki-zepto", "altius-zepto"],
    },
    {
      theme: "Impact on traditional kirana stores & fee transparency ('dark patterns')",
      period: "Ongoing",
      summary:
        "Independent grocery associations accuse VC-subsidized quick-commerce platforms of predatory discounting that erodes neighborhood kirana livelihoods, while social-media consumers frequently debate variable handling fees, free-cash coupon conditions, and rain-surge pricing.",
      companyResponse:
        "Zepto points to job creation across tens of thousands of dark-store pickers and riders, expanded direct access for emerging Indian D2C brands, and ongoing UI updates clarifying checkout fees.",
      citeIds: ["wiki-zepto", "bs-zepto-drhp"],
    },
  ],
  metricsChapter: [
    {
      term: "Restated Operating Revenue (Ind AS)",
      shortLabel: "Operating Rev",
      plainDefinition:
        "Consolidated annual revenue from operations restated under Ind AS for Zepto's IPO DRHP filings (Indian fiscal year ending March 31).",
      formula: "Merchandise Sales + Delivery/Handling Fees + Brand Advertising + Zepto Café",
      workedExample:
        "Illustrative: Grew from ₹2,024 crore (FY23) → ₹4,454.5 crore (FY24) → ₹11,109.9 crore (FY25), roughly 2.5x YoY.",
      decisionUse:
        "Primary top-line scale benchmark ahead of Zepto's Indian public listing.",
      caveat:
        "Restated Ind-AS DRHP revenue differs from earlier statutory MCA sales figures (₹9,668.8 crore for FY25) due to reclassification adjustments.",
      companyObservedValue: "₹11,109.9 crore",
      companyObservedPeriod: "FY25 (year ended Mar 31, 2025; DRHP)",
      valueStatus: "Disclosed",
      citeIds: ["bs-zepto-drhp", "fe-zepto-mca"],
    },
    {
      term: "Annual Net Loss",
      shortLabel: "Net Loss",
      plainDefinition:
        "Statutory bottom-line loss after cost of goods sold, dark-store leases, rider incentives, advertising, and corporate overhead.",
      formula: "Total Income − Cost of Materials/Stock − Fulfillment − Employee & Marketing Costs − D&A",
      workedExample:
        "Illustrative: FY25 net loss reached ₹3,367.3 crore (~30% of restated operating revenue), reflecting aggressive store-expansion investment.",
      decisionUse:
        "Tracks cash-burn intensity during India's three-way quick-commerce land grab.",
      caveat:
        "Early-stage new-city dark stores heavily depress consolidated net margin until order density matures.",
      companyObservedValue: "₹3,367.3 crore loss",
      companyObservedPeriod: "FY25 (FY24: ~₹1,248 crore loss)",
      valueStatus: "Disclosed",
      citeIds: ["et-zepto-loss", "bs-zepto-fy23"],
    },
    {
      term: "Dark Store Network Count",
      shortLabel: "Dark Stores",
      plainDefinition:
        "Number of operational hyper-local micro-warehouses across Indian cities powering 10-minute dispatch.",
      formula: "Count of active fulfillment hubs open to live app orders",
      workedExample:
        "Illustrative: Expanded from a few dozen Mumbai/Bengaluru pilot hubs (2021) past 1,000+ stores across 80+ cities (2025–2026).",
      decisionUse:
        "Measures physical moat and catchment density against Blinkit and Swiggy Instamart.",
      caveat:
        "Store counts alone ignore throughput variance between mature metro hubs and newly opened Tier-2 dark stores.",
      companyObservedValue: "1,000+ stores (80+ cities)",
      companyObservedPeriod: "Late 2025 / early 2026 scale",
      valueStatus: "Disclosed",
      citeIds: ["valueforstartups-zepto", "rupeia-zepto"],
    },
    {
      term: "Private Valuation & Cumulative Funding",
      shortLabel: "Valuation",
      plainDefinition:
        "Implied post-money equity valuation from Zepto's latest disclosed venture round and total capital raised since inception.",
      formula: "Share price at latest round × Fully diluted share count",
      workedExample:
        "Illustrative: Climbed $1.4B (Aug 2023) → $3.6B (Jun 2024) → $5.0B (Aug 2024) → $7.0B (Oct 2025 Series H).",
      decisionUse:
        "Signals institutional appetite and dry powder available to fund losses against listed rivals.",
      caveat:
        "Private mark-to-market rounds differ from public-market liquidity and IPO price discovery.",
      companyObservedValue: "$7.0B ($2.3B–$2.4B raised)",
      companyObservedPeriod: "October 2025 Series H (CalPERS-led)",
      valueStatus: "Disclosed",
      citeIds: ["valueforstartups-zepto", "rupeia-zepto"],
    },
    {
      term: "Loss-to-Revenue Ratio",
      shortLabel: "Loss % Rev",
      plainDefinition:
        "Net loss divided by operating revenue—measuring whether unit efficiency improves or worsens as top-line scales.",
      formula: "(Net Loss / Operating Revenue) × 100",
      workedExample:
        "Illustrative: FY23 ~₹1,272 / ₹2,024 ≈ 62.8% → FY24 ~₹1,248 / ₹4,454.5 ≈ 28.0% → FY25 ₹3,367.3 / ₹11,109.9 ≈ 30.3%.",
      decisionUse:
        "Separates real operating leverage from pure top-line vanity scaling.",
      caveat:
        "Competitive discounting spikes (like late FY25) can reverse years of gradual improvement temporarily.",
      companyObservedValue: "~30.3%",
      companyObservedPeriod: "FY25 (calculated from DRHP loss & rev)",
      valueStatus: "Calculated",
      citeIds: ["bs-zepto-drhp", "et-zepto-loss"],
    },
    {
      term: "Average Dark-Store Payback Period",
      shortLabel: "Store Payback",
      plainDefinition:
        "Months required for a newly launched micro-warehouse to recover fit-out capex and launch subsidies through contribution profit.",
      formula: "Initial Store CapEx / Monthly Store Contribution Profit",
      workedExample:
        "Illustrative: High-density Mumbai/Bengaluru hubs recover upfront buildout far faster than smaller Tier-2 expansions.",
      decisionUse:
        "Determines capital efficiency of every additional 100 dark stores.",
      caveat:
        "Exact city-tier payback schedules and mature-store EBITDA remain undisclosed outside selective commentary.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Internal unit-economics metric",
      valueStatus: "Not disclosed",
      citeIds: ["bs-zepto-drhp"],
    },
    {
      term: "Standalone Ad-Revenue Share",
      shortLabel: "Ad Share",
      plainDefinition:
        "Percentage of revenue derived from FMCG and D2C brands paying for sponsored search, banner slots, and in-bag sampling.",
      formula: "(Brand Advertising Revenue / Operating Revenue) × 100",
      workedExample:
        "Illustrative: Ad margins typically carry >70% gross margin and are pivotal to offsetting grocery fulfillment expenses.",
      decisionUse:
        "Gauges Zepto's retail-media maturity compared with Eternal's Blinkit and Instacart's Carrot Ads.",
      caveat:
        "Granular standalone ad-margin P&L is not uniformly split in pre-IPO summaries.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Pre-IPO disclosure boundary",
      valueStatus: "Not disclosed",
      citeIds: ["bs-zepto-drhp"],
    },
  ],
  chapters: {
    intro: {
      id: "intro",
      number: "01",
      title: "Why Ten-Minute Groceries Failed in New York and Exploded in Mumbai",
      eyebrow: "Opening Portrait",
      lead: "While Western instant-grocery darling startups like Gorillas and Getir burned billions and vanished, two Stanford dropouts turned Mumbai's density into a $7 billion juggernaut.",
      paragraphs: [
        {
          text: "Around 2021, Silicon Valley and Berlin poured billions into 10-minute dark-store apps—only to watch nearly every Western entrant implode once interest rates rose. The math refused to cooperate in low-density suburbs with expensive real estate and $20/hour courier wages. India flipped every variable on its head: towering apartment density, ubiquitous two-wheeler riders, instant zero-fee UPI payments, and small fragmented kirana supply chains waiting to be digitized.",
          kind: "analysis",
        },
        {
          text: "Nobody capitalized on that structural opening faster than Zepto. Founded by childhood friends Aadit Palicha and Kaivalya Vohra after scrapping their initial kirana-partner app (Kiranakart), Zepto scaled restated operating revenue from ₹2,024 crore in FY23 to ₹4,454.5 crore in FY24 and ₹11,109.9 crore in FY25—crossing 1,000 dark stores across 80+ Indian cities and reaching a $7 billion private valuation by October 2025.",
          citeIds: ["bs-zepto-drhp", "valueforstartups-zepto", "rupeia-zepto"],
          kind: "disclosed",
        },
        {
          text: "Yet hyperscale came at a ferocious price. Zepto absorbed ₹3,367.3 crore in FY25 net losses fighting two well-capitalized public titans—Eternal's Blinkit and Swiggy Instamart—while managing dark-store food-safety scrutiny and executing a complex Singapore-to-India reverse flip toward SEBI IPO filings. This monograph examines how Zepto rewired Indian urban convenience—and whether its pure-play model can reach durable profitability before public markets lose patience.",
          citeIds: ["et-zepto-loss", "legal500-zepto-flip", "ndtv-zepto-fda"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Accounting Basis Note",
          body: "Early FY25 MCA filings cited ~₹9,668.8 crore total sales/income. Subsequent restated Ind-AS DRHP disclosures codified FY25 operating revenue at ₹11,109.9 crore (FY24: ₹4,454.5 crore; FY23 baseline: ₹2,024 crore).",
          kind: "disclosed",
          citeIds: ["bs-zepto-drhp", "fe-zepto-mca"],
        },
        {
          title: "Pure-Play vs. Super-App",
          body: "Unlike Blinkit (backed by Zomato/Eternal's food cash flow) or Instamart (inside Swiggy), Zepto operates strictly as a dedicated quick-commerce specialist—faster to pitch, harder to self-fund.",
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      title: "Two Teenagers, a Pandemic, and a Scrapped Prototype",
      eyebrow: "Founding Story",
      lead: "Zepto's real origin wasn't an effortless flash of genius—it was the willingness to throw away a working startup in 2021 when the data proved partner shops were too slow.",
      paragraphs: [
        {
          text: "Aadit Palicha and Kaivalya Vohra grew up together in Mumbai and headed to Stanford University to study computer science—only to be sent home when COVID-19 shuttered campuses in 2020. Watching elderly neighbors struggle to buy groceries during strict lockdowns, the pair skipped returning to California and launched Kiranakart: an app connecting households to existing neighborhood kirana stores for 45-minute delivery.",
          citeIds: ["wiki-zepto", "altius-zepto"],
          kind: "reporting",
        },
        {
          text: "Within months, operational reality exposed Kiranakart's fatal flaw. Corner shops kept messy handwritten ledgers, lacked real-time SKU visibility, and ran out of staples mid-order—wreaking havoc on cancellation rates and customer retention. Crucially, Palicha and Vohra noticed one startling cohort correlation: orders that arrived inside 15 minutes retained dramatically better than orders taking 40 minutes.",
          citeIds: ["wiki-zepto", "multiples-zepto"],
          kind: "reporting",
        },
        {
          text: "Making a gutsy pivot in mid-2021, they scrapped the marketplace model completely, leased small unbranded storefronts hidden off residential side streets ('dark stores'), stocked the top few thousand daily SKUs themselves, and relaunched as Zepto—named after the prefix for one sextillionth of a second. Their bold 10-minute promise quickly went viral across Mumbai and Bengaluru social feeds.",
          citeIds: ["wiki-zepto", "multiples-zepto"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Retention Curve Insight",
          body: "In Indian urban households lacking giant American chest freezers, grocery shopping happens several times a week—turning 10-minute speed from a novelty stunt into a daily refrigerator substitute.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      title: "The Fastest Valuation Ladder in Indian Quick Commerce",
      eyebrow: "Corporate Evolution",
      lead: "Between 2023 and 2026, Zepto sprinted from unicorn to $7 billion contender while domiciling back to India for one of the country's most anticipated tech IPOs.",
      paragraphs: [
        {
          text: "When global venture capital froze in 2022–2023, critics predicted Zepto would collapse just like Gorillas and Buyk. Instead, operational improvements pushed FY23 revenue to ₹2,024 crore—winning a $200M Series E at a $1.4B valuation in August 2023, India's first unicorn minted that year. That spark ignited a full-blown arms race across India: Zomato doubled down on Blinkit, Swiggy poured cash into Instamart, and Flipkart, Amazon, and Tata raced to launch competing 10-minute services.",
          citeIds: ["livemint-zepto-val", "bs-zepto-fy23"],
          kind: "reporting",
        },
        {
          text: "Zepto answered with astonishing capital velocity: raising $665M at a $3.6B valuation in June 2024, following swiftly with another round pushing valuation to $5B in August 2024, and reaching a peak $7B valuation in an October 2025 Series H led by CalPERS (taking cumulative funding to roughly $2.3B–$2.4B). Simultaneously, the company executed a strategic corporate 'reverse flip'—merging Singapore parent Kiranakart Pte Ltd into its Indian entity with NCLT approval in January 2025.",
          citeIds: ["livemint-zepto-val", "vccircle-zepto-5b", "fe-zepto-5b", "legal500-zepto-flip", "valueforstartups-zepto"],
          kind: "disclosed",
        },
        {
          text: "That homeward shift set the stage for public-market filings: Zepto tapped SEBI's confidential DRHP pre-filing route before moving into public UDRHP disclosures showing explosive top-line growth—₹4,454.5 crore (FY24) → ₹11,109.9 crore (FY25) → and doubling again in FY26 filings—even as dark-store density crossed 1,000 facilities and net losses widened sharply during intense competitive battles.",
          citeIds: ["sebi-zepto", "caclub-zepto-drhp", "bs-zepto-drhp", "rupeia-zepto"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Valuation Climb (Private Rounds)",
          body: "$1.4B (Aug 2023) → $3.6B (Jun 2024) → $5.0B (Aug 2024) → $7.0B (Oct 2025 Series H, led by CalPERS). Total capital raised: ~$2.3B–$2.4B.",
          kind: "reporting",
          citeIds: ["livemint-zepto-val", "vccircle-zepto-5b", "valueforstartups-zepto"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      title: "Choreographing Sixty-Second Picks and Zero-Wait Dispatch",
      eyebrow: "Product Architecture",
      lead: "A 10-minute delivery rarely comes from reckless riding—it is engineered inside the floor plan of a 3,000-square-foot dark store.",
      paragraphs: [
        {
          text: "Every second inside Zepto's fulfillment cycle is instrumented. Because its dark stores close doors to browsing shoppers, aisles don't resemble supermarkets—they are sorted purely by pick velocity and co-purchase frequency. Milk packets, coriander bundles, eggs, and bananas sit steps from the packing bench; slow-moving cosmetics line outer racks. Handheld scanner algorithms batch and direct pickers to pack an eight-item basket inside roughly 60–120 seconds with near-zero substitution errors.",
          citeIds: ["multiples-zepto", "altius-zepto"],
          kind: "analysis",
        },
        {
          text: "Externally, the app feels frictionless: automatic single-store catchment mapping displays only live, verified stock sitting two kilometers away, stripping out the dreaded 'out of stock after checkout' headache that plagues third-party grocery apps. One-tap UPI checkout shaves additional seconds off ordering, transforming sudden cravings or forgotten kitchen ingredients into impulse daily habits.",
          kind: "analysis",
        },
        {
          text: "To expand basket economics past low-margin staples, Zepto aggressively layered higher-margin categories—headphones, festive sweets, beauty serums, pet supplies—alongside Zepto Café, an embedded micro-kitchen format inside dark stores serving freshly brewed coffee, puffs, and quick snacks in ten minutes alongside regular groceries.",
          citeIds: ["altius-zepto", "unlistedsahihai-zepto"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Dark-Store Physics",
          body: "Picking (~1.5–2 min) + bag handoff (~0.5 min) + 2 km two-wheeler hop (~6–7 min) = reliable 10-minute doorstep drop without relying on highway speeds.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      title: "Tripling Revenue While Burning ₹3,367 Crore",
      eyebrow: "Unit Economics & Financials",
      lead: "Zepto's financial statements read like a high-stakes sprint: jaw-dropping top-line acceleration paired with deep losses required to defend turf against Blinkit and Instamart.",
      paragraphs: [
        {
          text: "Under Indian fiscal years ending March 31, Zepto's revenue curve ranks among the steepest in modern consumer commerce: ₹2,024 crore in FY23, ₹4,454.5 crore in FY24 (+120% YoY), and ₹11,109.9 crore in FY25 (+149% YoY) under restated Ind-AS DRHP filings. (Earlier standalone/statutory MCA reports showed ₹9,668.8 crore total sales/income for FY25 prior to IPO restatement adjustments.) Subsequent FY26 DRHP updates revealed operating revenue doubling again past ₹22,623 crore.",
          citeIds: ["bs-zepto-drhp", "fe-zepto-mca", "bs-zepto-fy23", "rupeia-zepto"],
          kind: "disclosed",
        },
        {
          text: "The cost side reveals the price of India's three-way land grab. After narrowing its loss-to-revenue ratio from ~63% in FY23 (₹1,272 crore loss) to ~28% in FY24 (₹1,248 crore loss), Zepto stepped on the expansion accelerator in FY25—pushing net losses up sharply to ₹3,367.3 crore (~30.3% of restated revenue) as it launched hundreds of dark stores, expanded into Tier-2 cities, subsidized customer fees, and defended share against Eternal's Blinkit and Swiggy Instamart.",
          citeIds: ["et-zepto-loss", "bs-zepto-fy23"],
          kind: "disclosed",
        },
        {
          text: "The ultimate profitability formula mirrors Blinkit and Instacart: core grocery retail spreads pay part of warehouse rent and picker wages, while small handling fees, non-grocery general merchandise, Zepto Café, and high-margin FMCG/D2C brand advertising push mature micro-warehouses toward positive contribution margin. The open debate for public investors is how fast mature-store profits can outrun new-store expansion burn.",
          citeIds: ["bs-zepto-drhp"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "MCA vs. DRHP Restated Figures",
          body: "Initial MCA filings listed FY25 total sales/income at ₹9,668.8 Cr. Restated Ind-AS IPO DRHP filings list FY25 operating revenue at ₹11,109.9 Cr—reflecting statutory accounting presentation adjustments required for Indian listings.",
          kind: "disclosed",
          citeIds: ["bs-zepto-drhp", "fe-zepto-mca"],
        },
        {
          title: "Not Disclosed",
          body: "Granular mature-vs-new dark-store EBITDA splits, exact FMCG ad-revenue percentage, and city-level payback periods are not uniformly disclosed prior to final prospectus pricing.",
          kind: "unknown",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      title: "The Three-Way Battle for India's Modern Kirana",
      eyebrow: "Competitive Strategy",
      lead: "India's quick-commerce arena has become one of the fiercest retail wars on Earth—pitting Zepto's pure-play agility against Eternal's Blinkit and Swiggy Instamart.",
      paragraphs: [
        {
          text: "Unlike the United States, where Instacart competes mainly on weekly car-trunk grocery runs, Indian quick commerce is rapidly absorbing everyday impulse retail: dairy, fresh vegetables, over-the-counter medicine, electronics accessories, apparel basics, and festive gifting. That prize drew heavyweights straight into Zepto's backyard—Eternal's Blinkit leveraging Zomato's massive dining app funnel, Swiggy cross-selling Instamart inside food orders, and horizontal giants like Flipkart Minutes and Amazon exploring instant nodes.",
          citeIds: ["dhan-zepto", "dailyexcelsior-zepto"],
          kind: "reporting",
        },
        {
          text: "Zepto's strategic defense relies on obsessive execution speed and category breadth. Without food delivery distracting leadership, Zepto opened 1,000+ dark stores spanning 80+ cities, aggressively rolled out Zepto Café to capture snack/coffee occasions, and kept its app focused strictly on the instant-delivery promise—driving rapid viral recall among Gen-Z and urban household shoppers.",
          citeIds: ["valueforstartups-zepto", "rupeia-zepto"],
          kind: "analysis",
        },
        {
          text: "Its reverse flip back to India and SEBI IPO journey carry vital strategic weight too: raising deep domestic equity capital gives Zepto parity ammunition with publicly listed rivals Eternal and Swiggy so it isn't squeezed out during prolonged promotional winters.",
          citeIds: ["legal500-zepto-flip", "sebi-zepto"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Strategic Asymmetric Challenge",
          body: "Blinkit sits inside profitable Eternal Ltd. (NSE: ETERNAL), giving it internal cash flows during price wars; Zepto relies directly on external capital markets until its dark-store network turns cash-positive.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pmAnalysis",
      number: "08",
      title: "Speed as Product, Operations as Moat",
      eyebrow: "Product Management Analysis",
      lead: "Zepto proved that in hyper-local commerce, UX delight is inseparable from physical supply-chain reliability.",
      paragraphs: [
        {
          text: "First-time founders often treat apps as software layers sitting lightly atop someone else's business. Zepto's breakthrough moment arrived when its founders embraced messy physical operations—cold-room shelving, vendor replenishment windows, plastic-crate staging, and barcode-scan verification—as core product surfaces. Eliminating substitutions and delivering coriander fresh in eight minutes built stronger loyalty than any push notification campaign.",
          kind: "analysis",
        },
        {
          text: "Monetization product design also matured rapidly between 2023 and 2025. As pure discounting became unsustainable, Zepto balanced conversion with small handling fees, dynamic surge flags during monsoons, tiered free-delivery cart thresholds, and rich FMCG discovery ads (turning search pages into interactive taste-launch billboards for Indian D2C brands). Still, consumer sensitivity to surprise checkout fees and 'free cash' redemption rules shows how fragile trust remains when fee experiments move too fast.",
          kind: "analysis",
        },
        {
          text: "Finally, the mid-2025 Dharavi dark-store FDA suspension delivered an unforgettable operational lesson: rapid dark-store cloning cannot outrun QA automation. Real-time expiry tracking, IoT chiller-temperature alerts, and routine hygiene audits are core product infrastructure—not afterthoughts tacked onto hyper-growth hubs.",
          citeIds: ["ndtv-zepto-fda", "fe-zepto-fda"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Inventory Control vs. Margin",
          body: "Owning dark-store shelves cures missing-item frustrations overnight—but turns cold-chain spoilage and regulatory food-safety audits into existential daily product responsibilities.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      title: "Cash Burn, Food-Safety Audits, and Ten-Minute Politics",
      eyebrow: "Public Scrutiny & Labor",
      lead: "As Zepto crossed 1,000 dark stores and aimed for Dalal Street, regulators, unions, and investors scrutinized every crack behind the 10-minute clock.",
      paragraphs: [
        {
          text: "Financial sustainability tops investor skepticism. Recording ₹3,367.3 crore in FY25 net losses (and wider absolute losses inside subsequent FY26 DRHP reporting) demonstrates how capital-intensive building a nationwide dark-store lattice remains amid relentless rival discounting—raising sharp questions about path-to-profitability ahead of IPO pricing.",
          citeIds: ["et-zepto-loss", "rupeia-zepto"],
          kind: "reporting",
        },
        {
          text: "Operational compliance erupted into national headlines in late May / early June 2025 when the Maharashtra FDA suspended the food license of Zepto's Dharavi (Mumbai) dark store, citing fungal packaging, expired goods stored alongside fresh stock, poor water drainage, and temperature-control lapses. Though Zepto swiftly remediated the site and won revocation by mid-June 2025, the episode spotlighted hygiene risks inside hastily scaled micro-warehouses.",
          citeIds: ["ndtv-zepto-fda", "fe-zepto-fda"],
          kind: "reporting",
        },
        {
          text: "Beyond store walls, India's gig-worker debate focuses intensely on 10-minute promises—linking rider road safety, extreme-heat strain, and pay volatility to platform incentives—while local kirana associations warn that steep venture-subsidized discounts disrupt neighborhood mom-and-pop retailers.",
          citeIds: ["wiki-zepto", "altius-zepto"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Dharavi FDA Resolution",
          body: "License suspended late May / early June 2025 over hygiene/storage lapses; Maharashtra FDA revoked the suspension in mid-June 2025 after Zepto submitted corrective audits and water-quality clearances.",
          kind: "reporting",
          citeIds: ["ndtv-zepto-fda", "fe-zepto-fda"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      title: "The Road From $7B Unicorn to Indian Public Markets",
      eyebrow: "Present Day & Horizon",
      lead: "Five years after pivoting out of Kiranakart, Zepto stands at the threshold of public-market adulthood—massive, beloved, heavily loss-making, and locked in India's fiercest retail race.",
      paragraphs: [
        {
          text: "Entering 2026, Zepto commands extraordinary physical scale: 1,000+ dark stores spanning 80+ cities, a $7 billion private valuation anchored by institutional investors including CalPERS, completed Singapore-to-India domicile realignment, and SEBI DRHP/UDRHP progression confirming ₹11,109.9 crore in FY25 restated operating revenue (and continued rapid doubling into FY26 disclosures).",
          citeIds: ["valueforstartups-zepto", "legal500-zepto-flip", "sebi-zepto", "bs-zepto-drhp", "rupeia-zepto"],
          kind: "disclosed",
        },
        {
          text: "Its upcoming public-market test will hinge on unit-economics credibility rather than pure store-count headlines. Dalal Street investors—fresh from evaluating profitable Eternal Ltd. (Blinkit) and maturing Swiggy—will examine whether Zepto's non-grocery mix, Zepto Café margins, and FMCG ad engine can bend that ₹3,367.3 crore FY25 loss sharply toward sustainable positive EBITDA.",
          citeIds: ["et-zepto-loss", "bs-zepto-drhp"],
          kind: "analysis",
        },
        {
          text: "Regardless of exact IPO timing, Aadit Palicha and Kaivalya Vohra have already reshaped what urban India expects from commerce: turning an audacious, widely mocked 10-minute claim into daily neighborhood habit across tens of millions of kitchens—and proving that quick commerce thrives where density, digital payments, and dark-store execution align.",
          citeIds: ["wiki-zepto", "multiples-zepto"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Snapshot (FY25 / Late 2025–2026)",
          body: "Status: Private pre-IPO (Kiranakart Technologies / Zepto Limited) · Valuation: $7B (Oct 2025) · FY25 Restated Rev: ₹11,109.9 Cr · FY25 Net Loss: ₹3,367.3 Cr · Scale: 1,000+ dark stores across 80+ cities.",
          kind: "disclosed",
          citeIds: ["bs-zepto-drhp", "et-zepto-loss", "valueforstartups-zepto"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Voices Across India's Quick-Commerce Ecosystem",
    note: "Paraphrased stakeholder perspectives synthesized from regulatory filings, press reporting, and public ecosystem debates—not verbatim quotes.",
    items: [
      {
        role: "Delivery Rider",
        dateContext: "Metro peak hours, monsoons & payout incentives",
        summary:
          "Riders note predictable short travel distances around single dark stores compared with city-wide meal runs, while raising ongoing concerns over weather hazards, incentive volatility, and long standing waits during peak surges.",
        citeIds: ["wiki-zepto", "altius-zepto"],
      },
      {
        role: "Kirana Shop Owner",
        dateContext: "Neighborhood retail disruption debates",
        summary:
          "Traditional grocery shopkeepers frequently express concern that heavily funded quick-commerce discounting and instant convenience capture younger urban households' high-margin impulse baskets.",
        citeIds: ["wiki-zepto"],
      },
      {
        role: "Urban Shopper",
        dateContext: "Daily convenience vs. fee & quality scrutiny",
        summary:
          "Customers praise astonishing speed for forgotten groceries, midnight snacks, and Zepto Café items, while flagging surprise handling fees, small-cart charges, and quality vigilance following the 2025 Dharavi FDA news.",
        citeIds: ["ndtv-zepto-fda", "fe-zepto-fda"],
      },
      {
        role: "Investor / Analyst",
        dateContext: "SEBI DRHP filings & Eternal/Swiggy benchmarking",
        summary:
          "Institutional observers applaud Zepto's explosive revenue scale and pure-play focus, while closely scrutinizing widening FY25–FY26 losses, dark-store payback curves, and path to positive free cash flow.",
        citeIds: ["bs-zepto-drhp", "et-zepto-loss", "sebi-zepto"],
      },
    ],
  },
  sources: [
    {
      id: "sebi-zepto",
      title: "SEBI Public Issue Filings (Zepto / Kiranakart Technologies DRHP & UDRHP)",
      publisher: "Securities and Exchange Board of India (SEBI)",
      url: "https://www.sebi.gov.in/",
      publishedDate: "2025–2026",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
    },
    {
      id: "bs-zepto-drhp",
      title: "Zepto FY25 restated operating revenue hits ₹11,109.9 crore in DRHP",
      publisher: "Business Standard",
      url: "https://www.business-standard.com/",
      publishedDate: "2025–2026",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "bs-zepto-fy23",
      title: "Zepto FY23 revenue jumps to ₹2,024 crore; net loss ₹1,272 crore",
      publisher: "Business Standard",
      url: "https://www.business-standard.com/",
      publishedDate: "2023",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "fe-zepto-mca",
      title: "Zepto FY25 statutory MCA filings report ~₹9,668.8 crore sales prior to DRHP restatement",
      publisher: "Financial Express",
      url: "https://www.financialexpress.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "et-zepto-loss",
      title: "Zepto FY25 net loss widens 177% to ₹3,367.3 crore amid aggressive expansion",
      publisher: "The Economic Times",
      url: "https://economictimes.indiatimes.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "legal500-zepto-flip",
      title: "Zepto completes reverse flip from Singapore to India via NCLT order",
      publisher: "Legal 500",
      url: "https://www.legal500.com/",
      publishedDate: "2025-01",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "et-zepto-flip",
      title: "NCLT approves Zepto parent's domicile shift back to India ahead of IPO",
      publisher: "The Economic Times",
      url: "https://economictimes.indiatimes.com/",
      publishedDate: "2025-01",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "ndtv-zepto-fda",
      title: "Maharashtra FDA suspends license of Zepto's Dharavi dark store over hygiene lapses",
      publisher: "NDTV",
      url: "https://www.ndtv.com/",
      publishedDate: "2025-06",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "fe-zepto-fda",
      title: "Maharashtra FDA revokes suspension of Zepto's Dharavi facility after audit compliance",
      publisher: "Financial Express",
      url: "https://www.financialexpress.com/",
      publishedDate: "2025-06",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "livemint-zepto-val",
      title: "Zepto hits unicorn ($1.4B, Aug 2023) and $3.6B valuation ($665M raise, Jun 2024)",
      publisher: "Mint (LiveMint)",
      url: "https://www.livemint.com/",
      publishedDate: "2024-06",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "vccircle-zepto-5b",
      title: "Zepto valuation climbs to $5 billion in follow-on 2024 round",
      publisher: "VCCircle",
      url: "https://www.vccircle.com/",
      publishedDate: "2024-08",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "fe-zepto-5b",
      title: "Zepto raises fresh capital at $5B valuation amid quick-commerce surge",
      publisher: "Financial Express",
      url: "https://www.financialexpress.com/",
      publishedDate: "2024-08",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "valueforstartups-zepto",
      title: "Zepto reaches $7B valuation (Oct 2025 Series H) and 1,000+ dark stores",
      publisher: "ValueForStartups",
      url: "https://valueforstartups.in/",
      publishedDate: "2025-10",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "rupeia-zepto",
      title: "Zepto pre-IPO profile: Series H, dark stores & FY26 UDRHP metrics",
      publisher: "Rupeia",
      url: "https://www.rupeia.com/",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "caclub-zepto-drhp",
      title: "Zepto pursues SEBI confidential DRHP pre-filing ahead of domestic IPO",
      publisher: "CAclubindia",
      url: "https://www.caclubindia.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "dhan-zepto",
      title: "Zepto company overview and competitive quick-commerce positioning",
      publisher: "Dhan",
      url: "https://dhan.co/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "dailyexcelsior-zepto",
      title: "Quick-commerce competition intensifies between Zepto, Blinkit, and Instamart",
      publisher: "Daily Excelsior",
      url: "https://www.dailyexcelsior.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "multiples-zepto",
      title: "Zepto business model and dark-store pivot analysis",
      publisher: "Multiples.vc",
      url: "https://multiples.vc/",
      publishedDate: "2024",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "altius-zepto",
      title: "Zepto corporate evolution from Kiranakart to Zepto Café",
      publisher: "Altius Investech",
      url: "https://altiusinvestech.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "unlistedsahihai-zepto",
      title: "Zepto unlisted entity profile (Kiranakart Technologies / Zepto Limited)",
      publisher: "Unlisted Sahi Hai",
      url: "https://unlistedsahihai.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "wiki-zepto",
      title: "Zepto (company) (orientation reference only)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Zepto_(company)",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
  ],
  imageCredits: [
    {
      asset: "3D planetary sphere and atmosphere shader",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Procedural Three.js canvas geometry — no external hotlinked imagery.",
    },
    {
      asset: "Dark-store 10-minute flow, inventory money flow, and FY23–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams rendered from statutory MCA & restated DRHP disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
