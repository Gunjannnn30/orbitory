import type { CompanyBook } from "../types";

export const swiggyBook: CompanyBook = {
  slug: "swiggy",
  name: "Swiggy",
  editionNumber: "Story 02",
  subtitle: "From a failed courier experiment in Bengaluru to India's logistics-first convenience app",
  parentRelationship:
    "Independent publicly listed company: Swiggy Limited (NSE/BSE; listed November 13, 2024).",
  currentStatus:
    "Publicly listed (NSE/BSE) · Food Delivery profitable; heavy FY25 investment in Instamart",
  founded: "Incorporated December 2013 (Bundl Technologies); Swiggy food delivery launched August 2014",
  founders: ["Sriharsha Majety", "Nandan Reddy", "Rahul Jaimini"],
  headquarters: "Bengaluru, Karnataka, India",
  geographies:
    "India — nationwide urban footprint across food delivery, Bolt 10-minute food delivery (500+ cities), Instamart quick commerce (124+ cities in FY25), and Dineout/out-of-home dining.",
  primaryOffering:
    "Unified Indian consumer app offering food delivery, Swiggy Bolt (10-minute meals), Swiggy Instamart (quick-commerce groceries and essentials), Dineout (restaurant reservations/payments), and bundled Swiggy One membership.",
  oneMinuteSummary:
    "Swiggy was born after its founders' first startup — an intercity courier aggregator called Bundl — failed to gain traction. Pivoting into hyper-dense food delivery in Bengaluru's Koramangala neighborhood in August 2014, Swiggy built its own dedicated delivery fleet from day one, scaled nationwide, launched Instamart in 2020 to pioneer Indian quick commerce, acquired Dineout (2022) and Lynk (2023), rolled out Bolt 10-minute food delivery, and listed publicly in a INR 11,327 crore IPO in November 2024.",
  readingTimeMinutes: 27,
  visual: {
    orbitIndex: 2,
    orbitRadius: 14.0,
    planetSize: 1.24,
    orbitSpeed: 0.036,
    startAngle: 1.65,
    color: "#fc8019",
    secondaryColor: "#7a3b07",
    tagline: "Logistics-first food delivery that spawned Instamart and the unified super-app bet.",
    regionLabel: "India",
    foundingYear: 2013,
  },
  flowDiagram: {
    title: "How Swiggy coordinates Food Delivery and Instamart inside one app",
    caption: "Orbitory-created original diagram showing the shared identity and fulfillment architecture.",
    nodes: [
      {
        role: "Customer",
        summary: "Switches between hot meals, Bolt quick bites, 10-minute groceries, and Dineout bills under one login.",
        steps: [
          "Opens Swiggy app (optional Swiggy One membership spans verticals)",
          "Places restaurant order, Bolt meal, or Instamart grocery basket",
          "Receives live GPS tracking from kitchen/dark store to doorstep",
        ],
      },
      {
        role: "Platform",
        summary: "Runs unified dispatch, dynamic routing, and demand forecasting.",
        steps: [
          "Predicts kitchen prep times and neighborhood rider availability",
          "Routes multi-vertical orders to nearby couriers to maximize utilization",
          "Uses automated demand forecasts to replenish Instamart dark stores and Megapods",
        ],
      },
      {
        role: "Merchant",
        summary: "Restaurants for meals; dark stores & FMCG brands for Instamart.",
        steps: [
          "Independent/chain kitchens accept, cook, and hand over meals",
          "Dark-store pickers scan, pick, and bag Instamart orders in minutes",
          "Brands bid for sponsored visibility inside search and category shelves",
        ],
      },
      {
        role: "Courier",
        summary: "Dedicated fleet of delivery executives handling last-mile transport.",
        steps: [
          "Receives batched or single-order pickup assignment",
          "Confirms order seal at restaurant or Instamart store",
          "Completes doorstep drop-off and earns payout + incentives",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Swiggy's ecosystem",
    caption:
      "Orbitory-created original diagram summarizing marketplace commissions, Instamart retail/ads, and fulfillment payouts.",
    steps: [
      {
        actor: "Customer",
        action: "Pays checkout total",
        detail:
          "Food/grocery basket + packaging/handling/platform fees + delivery fee (waived for eligible Swiggy One orders) − coupons.",
      },
      {
        actor: "Swiggy (Platform)",
        action: "Retains platform revenue",
        detail:
          "Restaurant commissions, advertising/visibility fees, customer fees, Swiggy One subscriptions, and Instamart/supply-chain revenue streams.",
      },
      {
        actor: "Merchant / Brand",
        action: "Receives order payout",
        detail: "Basket value minus commission, discounts, taxes, and any sponsored ad spends.",
      },
      {
        actor: "Courier",
        action: "Receives delivery payout",
        detail: "Per-order distance and effort pay plus surge/peak incentives.",
      },
    ],
    definitionsNote:
      "Note: Swiggy's Indian fiscal years run April 1 to March 31 (FY25 = Apr 2024–Mar 2025). Revenue from operations grew from INR 5,705 crore (FY22) to INR 15,227 crore (FY25), while consolidated net loss widened in FY25 because dark-store expansion for Instamart is front-loaded in cost.",
  },
  timeline: [
    {
      date: "2013-12",
      title: "Bundl Technologies incorporated",
      summary:
        "Sriharsha Majety and Nandan Reddy founded Bundl as a courier aggregator helping Indian e-commerce sellers ship parcels between cities. When the model failed to gain product-market fit, the pair pivoted toward hyperlocal logistics.",
      category: "Origin",
      citeIds: ["wiki-swiggy", "livemint-swiggy-origin"],
    },
    {
      date: "2014-08",
      title: "Swiggy launches in Koramangala, Bengaluru",
      summary:
        "Teaming up with engineer Rahul Jaimini, the founders launched with a handful of neighborhood restaurants and their own dedicated fleet of orange-shirted couriers — enabling tracked delivery even from eateries with no drivers.",
      category: "Product",
      citeIds: ["swiggy-corporate", "livemint-swiggy-origin"],
    },
    {
      date: "2015–2019",
      title: "National expansion & subsidy battles",
      summary:
        "Scaled rapidly across Indian metros and tier-2 cities, competing intensely against Zomato, Uber Eats India, and Foodpanda by championing live tracking, fast ETAs, and no-minimum-order reliability.",
      category: "Market",
      citeIds: ["swiggy-corporate"],
    },
    {
      date: "2018",
      title: "Acquired Scootsy (later core Instamart subsidiary)",
      summary:
        "Bought Mumbai-based hyperlocal delivery firm Scootsy Logistics, which later evolved into a key material subsidiary used to operate Instamart dark-store infrastructure and leases.",
      category: "Acquisition",
      citeIds: ["groww-swiggy-ipo", "swiggy-corporate"],
    },
    {
      date: "2020-08",
      title: "Swiggy Instamart launched",
      summary:
        "Entered quick commerce with neighborhood dark stores delivering groceries and everyday essentials in minutes — helping invent one of India's fastest-growing urban retail habits.",
      category: "Product",
      citeIds: ["swiggy-ir", "swiggy-corporate"],
    },
    {
      date: "2022-04",
      title: "CCI orders investigation after NRAI complaint",
      summary:
        "India's antitrust regulator directed its Director General to investigate complaints by the National Restaurant Association of India alleging unfair exclusivity, bundling, data masking, and price-parity clauses at Swiggy and Zomato.",
      category: "Regulation & Labor",
      citeIds: ["cci-nrai-2022", "brics-cci-report"],
    },
    {
      date: "2022-05–07",
      title: "Acquired & integrated Dineout from Times Internet",
      summary:
        "Agreed in May 2022 to acquire restaurant reservations and bill-payment platform Dineout in an all-equity deal (reportedly ~$120M–$150M range), integrating it by July 2022 to span both eating-in and eating-out.",
      category: "Acquisition",
      citeIds: ["et-dineout-2022", "swiggy-corporate"],
    },
    {
      date: "2023",
      title: "Acquired Lynk Logistics (100% stake)",
      summary:
        "Bought FMCG retail distribution firm Lynk to deepen wholesale sourcing, brand relationships, and supply-chain capabilities backing Instamart and quick commerce.",
      category: "Acquisition",
      citeIds: ["swiggy-corporate"],
    },
    {
      date: "2024-10",
      title: "Launched Bolt 10-minute food delivery",
      summary:
        "Rolled out Bolt for quick-prep dishes from nearby partner kitchens, expanding rapidly past 500 cities and 45,000+ restaurant partners to account for ~12% of food delivery volumes by late FY25.",
      category: "Product",
      citeIds: ["swiggy-ir", "swiggy-corporate"],
    },
    {
      date: "2024-11-13",
      title: "Listed publicly on NSE & BSE (INR 11,327 Cr IPO)",
      summary:
        "Completed its landmark Indian IPO (INR 4,499 Cr fresh issue + INR 6,828.43 Cr Offer for Sale), channeling fresh capital toward Scootsy/Instamart dark-store expansion and debt reduction.",
      category: "Funding & Listing",
      citeIds: ["bs-swiggy-ipo", "groww-swiggy-ipo", "swiggy-ir"],
    },
    {
      date: "2025-03",
      title: "FY25 milestone: 1,021+ dark stores & INR 46,549 Cr GOV",
      summary:
        "Surpassed 120 million ever-transacted users (ETUs), hit INR 15,227 Cr revenue (+35% YoY), added 316 dark stores in Q4 alone across 124+ cities, and delivered full-year Food Delivery profitability — offset by Instamart expansion losses.",
      category: "Market",
      citeIds: ["swiggy-ir"],
    },
  ],
  growthSeries: {
    title: "Swiggy consolidated B2C GOV & revenue from operations (FY22–FY25)",
    subtitle: "Indian fiscal years ending March 31 · All figures in INR crore",
    currency: "INR crore",
    unit: "crore",
    periodNote: "FY22 (Apr 2021–Mar 2022) through FY25 (Apr 2024–Mar 2025).",
    sourceNote: "Swiggy IPO disclosures, Investor Relations releases, and FY25 Annual Report materials.",
    citeIds: ["swiggy-ir"],
    primaryLabel: "Total B2C GOV (INR Cr)",
    primaryPoints: [
      { period: "FY22", value: 20122 },
      { period: "FY23", value: 27741 },
      { period: "FY24", value: 34969 },
      { period: "FY25", value: 46549 },
    ],
    secondaryLabel: "Revenue from operations (INR Cr)",
    secondaryPoints: [
      { period: "FY22", value: 5705 },
      { period: "FY23", value: 8265 },
      { period: "FY24", value: 11247 },
      { period: "FY25", value: 15227 },
    ],
    caveat:
      "Note: Consolidated net loss moved from INR 3,629 Cr (FY22) to INR 4,179 Cr (FY23), narrowed to INR 2,350 Cr (FY24), then widened to INR 3,117 Cr (FY25) during rapid Instamart dark-store rollouts (1,021+ stores across 124+ cities). Do not compare INR fiscal-year figures directly against USD calendar-year peers.",
  },
  strategicBets: [
    {
      title: "Own the last-mile delivery fleet from day one",
      when: "August 2014",
      bet: "Start inside just one Bengaluru neighborhood (Koramangala) with dedicated Swiggy couriers instead of relying on restaurants to self-deliver.",
      whyItMadeSense:
        "Most Indian restaurants lacked drivers or live tracking; controlling dispatch unlocked predictable ETAs, wider selection including mom-and-pop spots, and far superior order reliability.",
      outcome:
        "Forced the entire Indian food-delivery industry — including content leader Zomato — to rebuild around platform-managed logistics fleets.",
      tradeoff:
        "Heavy operational complexity, fleet hiring costs, and high cash burn during every new city launch.",
      analysisLabel: "Observed outcome",
      citeIds: ["livemint-swiggy-origin", "swiggy-corporate"],
    },
    {
      title: "Launch Instamart early to invent Indian quick commerce",
      when: "August 2020",
      bet: "Deploy inventory-stocked neighborhood dark stores for rapid grocery and essentials delivery before traditional e-commerce giants committed seriously to 10–15 minute fulfillment.",
      whyItMadeSense:
        "Household grocery orders happen far more frequently than indulgent restaurant meals, spreading customer acquisition cost across a larger annual basket.",
      outcome:
        "Scaled Instamart to roughly 31.5% of Swiggy's B2C GOV in FY25 and 1,021+ active dark stores across 124+ cities, surging 101% YoY in Q4 FY25 GOV alone (INR 4,670 Cr).",
      tradeoff:
        "Ignited a bruising capital arms race against Blinkit and Zepto — widening FY25 consolidated net losses to INR 3,117 crore as upfront store leases and incentives compressed Instamart contribution margins (-5.6% in Q4 FY25).",
      analysisLabel: "Mixed outcome",
      citeIds: ["swiggy-ir"],
    },
    {
      title: "Cross-sell everything inside one unified 'super-app'",
      when: "2021–2025",
      bet: "House Food Delivery, Bolt, Instamart, and Dineout together behind a single login, unified search, and Swiggy One membership.",
      whyItMadeSense:
        "Shared customer identity lowers repeat marketing cost and turns a Friday-night biryani customer into a Sunday-morning grocery buyer.",
      outcome:
        "Supports seamless multi-vertical habit across 120M+ ever-transacted users (ETUs) and helped Dineout's out-of-home vertical turn Adjusted EBITDA positive (0.3% of GOV) in late FY25.",
      tradeoff:
        "Increased interface clutter and cognitive load compared with focused standalone apps like Blinkit or Zepto.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["swiggy-corporate", "swiggy-ir"],
    },
    {
      title: "Scale larger 'Megapods' for broader retail assortment",
      when: "FY25",
      bet: "Introduce bigger-format Instamart fulfillment pods alongside standard dark stores (pushing active dark-store area up 62% QoQ in Q4 FY25 to 4M sq. ft.).",
      whyItMadeSense:
        "Stocking higher-margin non-grocery categories (electronics, beauty, home goods) lifts average order value (AOV) so each courier drop earns more contribution.",
      outcome:
        "Expanded Instamart's purchase missions beyond emergency milk-and-eggs top-ups toward scheduled convenience shopping.",
      tradeoff:
        "Higher warehouse rents, slower inventory turns on niche SKUs, and greater waste risk if demand forecasting misfires.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["swiggy-ir"],
    },
    {
      title: "Win fast food moments with Swiggy Bolt (without building kitchens)",
      when: "October 2024",
      bet: "Launch 10-minute food delivery using existing nearby partner kitchens preparing fast, ready-to-dispatch menu items rather than Swiggy-owned finishing stations.",
      whyItMadeSense:
        "Unlike Zomato's discontinued Instant pilot (which carried station fixed costs), Bolt avoids real-estate capex while matching impatient snack and breakfast demand.",
      outcome:
        "Reached 500+ cities, 45,000+ restaurant partners, and roughly 12% of total food delivery order volume by the end of FY25.",
      tradeoff:
        "Short delivery radii limit assortment and increase peak-hour pressure on nearby couriers and fast-casual kitchens.",
      analysisLabel: "Observed outcome",
      citeIds: ["swiggy-ir", "swiggy-corporate"],
    },
  ],
  criticisms: [
    {
      theme: "Merchant commissions, exclusivity & antitrust scrutiny",
      period: "Both",
      summary:
        "Alongside Zomato, Swiggy faced the NRAI's July 2021 antitrust complaint and the CCI's subsequent Director General probe. The investigative report flagged prior exclusivity incentives (such as 'Swiggy Exclusive'), price-parity practices, coerced delivery bundling, and masked customer data — which Swiggy formally disclosed as a material risk factor in its IPO filings.",
      companyResponse:
        "Swiggy maintains that platform services deliver incremental orders, discovery, and logistics small restaurants could not easily build alone, and noted phasing out legacy exclusivity programs while cooperating with regulators.",
      citeIds: ["cci-nrai-2022", "brics-cci-report", "swiggy-ir"],
    },
    {
      theme: "Sustained consolidated losses & Instamart cash burn",
      period: "Ongoing",
      summary:
        "Although core Food Delivery generated INR 212 crore Adjusted EBITDA in Q4 FY25 (2.9% of GOV), aggressive dark-store expansion (316 stores added in Q4 FY25 alone) widened consolidated FY25 net losses back up to INR 3,117 crore — leaving Swiggy trailing Eternal/Zomato's positive bottom-line PAT.",
      companyResponse:
        "Management frames FY25's widening loss as deliberate, front-loaded growth investment into Instamart's national footprint and Megapods, arguing newer dark stores improve contribution as order density matures.",
      citeIds: ["swiggy-ir"],
    },
    {
      theme: "Courier earnings, wait times & rapid-delivery pressure",
      period: "Ongoing",
      summary:
        "Delivery worker groups and unions across India have protested per-order rate adjustments, unpaid waiting periods outside busy kitchens and dark stores, extreme heat and monsoon hazards, and pressure linked to 10-minute Bolt and Instamart promises.",
      companyResponse:
        "Swiggy emphasizes insurance coverage, flexible login hours, safety guidelines, and argues quick ETAs rely on proximity of stores and partner kitchens rather than unsafe rider speeds.",
      citeIds: ["indianexpress-gig-2024", "bhrrc-gig-india"],
    },
    {
      theme: "Super-app complexity vs. pure-play quick-commerce focus",
      period: "Ongoing",
      summary:
        "Product analysts and investors question whether managing Food Delivery, Bolt, Instamart, Dineout, and Lynk under one brand spreads capital and engineering focus thin against fast-moving rivals like Blinkit and Zepto.",
      companyResponse:
        "Swiggy highlights unified app cross-sell efficiency, shared Swiggy One loyalty, and rising Instamart GOV (+101% YoY in Q4 FY25) as evidence that convenience bundling drives lower acquisition cost.",
      citeIds: ["swiggy-ir"],
    },
  ],
  metricsChapter: [
    {
      term: "Total B2C GOV",
      shortLabel: "GOV",
      plainDefinition:
        "Combined checkout value across Swiggy's consumer verticals (Food Delivery, Instamart quick commerce, and Out-of-Home/Dineout).",
      formula: "Sum of completed consumer order values before deducting platform revenue share",
      workedExample: "Illustrative: 100 orders averaging INR 500 = INR 50,000 GOV.",
      decisionUse: "Shows overall consumer scale and how rapidly quick commerce is reshaping platform mix.",
      caveat: "Food delivery and grocery baskets carry very different average order values and margin profiles.",
      companyObservedValue: "INR 46,549 crore (~31.5% from quick commerce; Q4 FY25: INR 12,888 Cr)",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["swiggy-ir"],
    },
    {
      term: "Revenue from Operations",
      shortLabel: "Revenue",
      plainDefinition:
        "Statutory accounting revenue recognized by Swiggy from commissions, customer fees, advertising, Swiggy One subscriptions, and related commerce/supply-chain streams.",
      formula: "Reported per Indian accounting standards (Ind AS)",
      workedExample:
        "Illustrative: INR 15,227 Cr revenue vs. INR 46,549 Cr B2C GOV equals a ~32.7% ratio — but includes non-B2C supply-chain sales so it is NOT a pure restaurant take rate.",
      decisionUse: "Tracks Swiggy's actual top-line scale across fiscal years.",
      caveat: "Never divide consolidated revenue by B2C GOV blindly and call the result a restaurant commission %.",
      companyObservedValue: "INR 15,227 crore (FY24: INR 11,247 Cr · +35% YoY)",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["swiggy-ir"],
    },
    {
      term: "Consolidated Net Loss",
      shortLabel: "Net loss",
      plainDefinition:
        "Bottom-line statutory profit or loss after every operating expense, dark-store lease, depreciation, finance cost, and tax.",
      formula: "Total income − total expenses − taxes",
      workedExample:
        "Illustrative: A narrowing loss from INR 4,179 Cr (FY23) to INR 2,350 Cr (FY24) shows operating leverage; jumping to INR 3,117 Cr (FY25) signals renewed investment burn.",
      decisionUse: "Measures the real bottom-line cost of fighting India's quick-commerce expansion race.",
      caveat: "Blends profitable Food Delivery with aggressively investing Instamart inside one consolidated number.",
      companyObservedValue: "Loss of INR 3,117 crore (FY24 loss: INR 2,350 Cr · Q4 FY25: INR 1,081 Cr)",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["swiggy-ir"],
    },
    {
      term: "Food Delivery Adjusted EBITDA & MTUs",
      shortLabel: "Food profitability",
      plainDefinition:
        "Segment operating profitability of Swiggy's mature food-delivery core alongside Monthly Transacting Users (MTUs) completing at least one order.",
      formula: "Food Delivery Adjusted EBITDA ÷ Food Delivery GOV",
      workedExample: "Illustrative: INR 212 Cr ÷ INR 7,347 Cr GOV = ~2.9% segment margin in Q4 FY25.",
      decisionUse: "Proves whether core food delivery generates surplus cash to offset quick-commerce expansion.",
      caveat: "Quarterly margin snapshots (Q4 FY25) fluctuate with festive seasonality, rain incentives, and promotions.",
      companyObservedValue: "INR 212 Cr Adj. EBITDA (2.9% of GOV) · 15.1M Food Delivery MTUs",
      companyObservedPeriod: "Q4 FY25",
      valueStatus: "Disclosed",
      citeIds: ["swiggy-ir"],
    },
    {
      term: "Instamart Dark Stores & Active Area",
      shortLabel: "Store footprint",
      plainDefinition:
        "Active neighborhood mini-warehouses and larger Megapods stocked for rapid delivery, measured alongside total square footage.",
      formula: "Count of operational fulfillment pods at period end",
      workedExample:
        "Illustrative: Adding 316 dark stores in one quarter slashes courier travel distance, yet immediately locks in fixed leases and picker staffing.",
      decisionUse: "Measures physical fulfillment capacity and capital commitment in quick commerce.",
      caveat: "Store count alone does not indicate orders-per-store-per-day profitability.",
      companyObservedValue: "1,021+ dark stores across 124+ cities (~4M sq. ft. active area)",
      companyObservedPeriod: "End of FY25",
      valueStatus: "Disclosed",
      citeIds: ["swiggy-ir"],
    },
    {
      term: "Instamart Contribution Margin",
      shortLabel: "QC margin",
      plainDefinition:
        "Profitability left on quick-commerce orders after variable fulfillment, dark-store ops, discounts, and wastage — before corporate overhead.",
      formula: "(Quick-commerce revenue − variable order & store costs) ÷ Instamart GOV",
      workedExample:
        "Illustrative: At -5.6% contribution margin on INR 4,670 Cr quarterly GOV, Instamart still absorbs ~INR 262 Cr in direct quarterly shortfall before corporate costs.",
      decisionUse: "Shows how far dark stores must scale in basket size and density before breaking even.",
      caveat: "Heavily dragged downward during rapid expansion quarters when brand-new stores operate below capacity.",
      companyObservedValue: "-5.6% of Instamart GOV (Q4 FY25 GOV: INR 4,670 Cr, +101% YoY)",
      companyObservedPeriod: "Q4 FY25",
      valueStatus: "Disclosed",
      citeIds: ["swiggy-ir"],
    },
    {
      term: "Ever-Transacted Users (ETUs)",
      shortLabel: "Cumulative users",
      plainDefinition:
        "Total unique customer accounts that have completed at least one order across Swiggy since launch.",
      formula: "Cumulative distinct transacting user IDs",
      workedExample: "Illustrative: 120M+ ETUs vs. 15.1M food-delivery MTUs highlights a massive reactivation pool.",
      decisionUse: "Shows total historical brand reach across India.",
      caveat: "ETUs are cumulative lifetime accounts — NOT active monthly users.",
      companyObservedValue: "120 million+ ever-transacted users",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["swiggy-ir", "swiggy-corporate"],
    },
    {
      term: "CAC, LTV, Refunds & On-Time Delivery %",
      shortLabel: "Ops & cohorts",
      plainDefinition:
        "Customer acquisition cost, lifetime contribution profit, share of refunded orders, SKU-level shrinkage inside dark stores, and percentage of orders delivered within promised ETA.",
      formula: "Not publicly standardized across annual disclosures",
      workedExample:
        "Illustrative: If 94 of 100 orders arrive inside the promised window, on-time delivery rate = 94%.",
      decisionUse: "Essential internal PM health metrics for reliability, waste control, and retention.",
      caveat:
        "Swiggy does not publicly disclose exact CAC, LTV, city-tier cohort retention, refund rate, or SKU shrinkage.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The operations-first rival that built India's super-app bet",
      lead: "Swiggy is India's second publicly listed local-commerce giant — born in Bengaluru in 2014 to solve one specific problem: reliable, tracked food delivery from restaurants that had never delivered before.",
      paragraphs: [
        {
          text: "Swiggy Limited went public on NSE and BSE on November 13, 2024, in a landmark INR 11,327 crore offering. Where rival Zomato began as a lightweight restaurant content directory and bolted on logistics years later, Swiggy inverted the playbook: it built a dedicated courier fleet on day one and later expanded outward into quick commerce (Instamart, 2020), dining-out (Dineout, 2022), supply-chain distribution (Lynk, 2023), and 10-minute cooked meals (Bolt, 2024).",
          citeIds: ["swiggy-corporate", "bs-swiggy-ipo", "groww-swiggy-ipo"],
          kind: "disclosed",
        },
        {
          text: "Studying Swiggy beside Zomato/Eternal exposes one of the sharpest product-architecture debates in modern tech: should a multi-service local-commerce company bundle food, groceries, quick bites, and dining reservations inside one unified 'super-app' (Swiggy's bet), or spin out separate, focused consumer apps under one corporate parent (Eternal's bet)?",
          kind: "analysis",
        },
        {
          text: "Every Swiggy order runs across a three-sided marketplace connecting diners/shoppers, partner merchants or dark stores, and independent couriers. By FY25, that unified app reached INR 46,549 crore in total B2C Gross Order Value and INR 15,227 crore in revenue from operations across more than 120 million ever-transacted users — proving urban India's appetite for one-stop convenience.",
          citeIds: ["swiggy-ir"],
          kind: "disclosed",
        },
        {
          text: "At the same time, Swiggy's post-IPO chapter highlights the raw financial trade-off of chasing two giants at once. While core food delivery generated steady profits in FY25, racing Blinkit and Zepto in dark-store expansion pushed consolidated net losses back up to INR 3,117 crore — making Swiggy a vivid lesson in capital allocation and operational discipline.",
          citeIds: ["swiggy-ir"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Two paths, same Indian market",
          body: "Eternal (Zomato) runs focused apps — Zomato for food, Blinkit for groceries, District for going out. Swiggy puts Food Delivery, Bolt, Instamart, and Dineout inside one app tied together by Swiggy One. Comparing their margins and UX reveals the real pros and cons of bundling.",
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "How a failed shipping startup uncovered neighborhood food logistics",
      lead: "Before Swiggy existed, Sriharsha Majety and Nandan Reddy spent months trying to fix e-commerce parcel shipping with a startup called Bundl — and watched it stall.",
      paragraphs: [
        {
          text: "Incorporated in December 2013, Bundl Technologies aimed to aggregate courier services for Indian online merchants shipping parcels across cities. When traction disappointed, most founders might have walked away. Instead, Majety and Reddy stayed anchored to one sharp observation: India's messy last-mile delivery problem was worst not across state borders, but inside crowded city neighborhoods at dinnertime.",
          citeIds: ["livemint-swiggy-origin", "wiki-swiggy"],
          kind: "reporting",
        },
        {
          text: "Teaming up with software engineer Rahul Jaimini, the founders pivoted sharply in August 2014 and launched Swiggy inside a single Bengaluru neighborhood: Koramangala. Rather than chasing citywide restaurant counts immediately, they kept the launch radius intentionally tight — signing a cluster of beloved local eateries, equipping their own dedicated riders in bright orange shirts, and tracking orders end-to-end.",
          citeIds: ["livemint-swiggy-origin", "swiggy-corporate"],
          kind: "reporting",
        },
        {
          text: "That hyper-local focus solved a huge early constraint: small Indian restaurants had zero delivery drivers and did not trust startups to bring customers reliably. By refusing to rely on restaurants' own erratic staff — and offering live GPS visibility with no punishing minimum-order threshold — Swiggy instantly unlocked thousands of restaurants that had previously been invisible online.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner PM concept: Hyper-local liquidity",
          body: "Launching in one dense neighborhood (like Koramangala) before expanding citywide guarantees short rider trips, fast deliveries, and strong word of mouth. Spreading thin across an entire metro on day one creates cold food and idle couriers.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography",
      title: "Scaling from Koramangala to Instamart and a public listing",
      lead: "Over a single decade, Swiggy evolved from six Koramangala riders into an NSE/BSE-listed local-commerce powerhouse.",
      paragraphs: [
        {
          text: "Between 2015 and 2019, Swiggy expanded aggressively across Indian metros and tier-2 cities, locked in a fierce discount war against Zomato, Uber Eats India, and Foodpanda. Its stubborn emphasis on owned-fleet speed and live tracking forced the entire sector to upgrade its logistics game — and in 2018 Swiggy acquired Scootsy, a hyperlocal delivery firm that later became a key material subsidiary housing Instamart dark-store leases.",
          citeIds: ["swiggy-corporate", "groww-swiggy-ipo"],
          kind: "reporting",
        },
        {
          text: "COVID-19 accelerated the next leap. In August 2020, Swiggy launched Instamart — operating dark stores stocked with everyday groceries and household essentials delivered in minutes. Quick commerce caught fire in urban India far faster than most global analysts predicted, transforming Swiggy from a meal-only app into a multi-times-a-week household utility.",
          citeIds: ["swiggy-ir", "swiggy-corporate"],
          kind: "disclosed",
        },
        {
          text: "Strategic acquisitions filled out the ecosystem. In May–July 2022, Swiggy acquired and integrated Dineout from Times Internet (reportedly ~$120M–$150M all-equity) to win restaurant table reservations and dine-in bill payments. In 2023, it bought 100% of Lynk Logistics to bolster FMCG distribution and supply chains feeding rapid retail.",
          citeIds: ["et-dineout-2022", "swiggy-corporate"],
          kind: "reporting",
        },
        {
          text: "In October 2024, Swiggy launched Bolt (10-minute cooked meal delivery) and weeks later completed its landmark INR 11,327.43 crore IPO (listing November 13, 2024). By the close of FY25, Bolt had reached 500+ cities (~12% of food delivery volume) while Instamart crossed 1,021+ dark stores across 124+ cities — thrusting Swiggy into a fiercely public quarterly race against Eternal.",
          citeIds: ["bs-swiggy-ipo", "groww-swiggy-ipo", "swiggy-ir"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Where the November 2024 IPO cash went",
          body: "Of the INR 11,327.43 crore IPO, INR 4,499 crore was fresh primary capital (the rest was an Offer for Sale by existing backers). Swiggy earmarked a substantial slice for Scootsy to repay debt and pay dark-store lease/expansion costs for Instamart.",
          kind: "disclosed",
          citeIds: ["groww-swiggy-ipo"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "One app, multiple speeds, shared dispatch intelligence",
      lead: "Swiggy's biggest UX bet is placing hot dinners, 10-minute snacks, weekly groceries, and restaurant table bookings under a single roof.",
      paragraphs: [
        {
          text: "Under the hood, every Swiggy food order juggles two competing clocks: kitchen preparation time (how fast a chef fries, boxes, and seals the bag) and rider transit time (how long a courier needs to navigate traffic to the restaurant and then to the customer's pin). Misestimating either breaks trust immediately — cold food hurts diners, while unpaid waiting drives riders away.",
          kind: "analysis",
        },
        {
          text: "Instamart added an entirely different operational discipline. Unlike a restaurant marketplace that holds zero food inventory, Instamart acts more like an ultra-fast retailer: choosing which SKUs belong inside each dark store, forecasting micro-neighborhood demand so milk and vegetables do not expire, and rolling out larger 'Megapods' in FY25 (lifting active dark-store area 62% QoQ in Q4 FY25 to 4 million sq. ft.) to stock electronics, beauty, and home essentials.",
          citeIds: ["swiggy-ir"],
          kind: "disclosed",
        },
        {
          text: "Bolt solved a third speed tier without copying Zomato's discontinued dark-kitchen experiment. By partnering strictly with existing nearby kitchens on fast-prep dishes (tea, rolls, bowls, burgers) within tight delivery radii, Bolt crossed 45,000+ partner brands and 500+ cities by late FY25 — contributing roughly 12% of Swiggy's food delivery order volume.",
          citeIds: ["swiggy-ir", "swiggy-corporate"],
          kind: "disclosed",
        },
        {
          text: "Binding those products together is Swiggy One — a cross-vertical paid membership offering waived delivery fees and partner perks across Food Delivery, Instamart, and Dineout. Once a household pays upfront for membership, switching away for even one extra order feels like throwing away already-paid value.",
          citeIds: ["swiggy-corporate"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Marketplace vs. inventory-led quick commerce",
          body: "In Food Delivery, Swiggy owns no burgers or packaging — restaurants bear spoilage risk. In Instamart, dark stores buy, shelve, pick, and pack goods, requiring retail skills like demand forecasting, working-capital control, and waste reduction.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & business model",
      title: "Profitable food delivery funding a capital-hungry grocery race",
      lead: "Swiggy's FY25 income statement tells a vivid tale of two contrasting businesses sharing one corporate shell.",
      paragraphs: [
        {
          text: "Core food delivery matured solidly into profitability. In Q4 FY25, Food Delivery GOV rose 17.6% YoY to INR 7,347 crore and generated INR 212 crore in Adjusted EBITDA (2.9% of GOV, jumping sharply from 0.5% a year earlier) across 15.1 million Monthly Transacting Users. Rising average order values, platform fees, restaurant commissions, and high-margin advertising drove that leverage.",
          citeIds: ["swiggy-ir"],
          kind: "disclosed",
        },
        {
          text: "Dineout's out-of-home dining segment also turned a corner in late FY25 — posting ~42% YoY GOV growth and crossing into positive Adjusted EBITDA (0.3% of GOV). Taken alone, Swiggy's restaurant-facing businesses look increasingly self-sustaining.",
          citeIds: ["swiggy-ir"],
          kind: "disclosed",
        },
        {
          text: "Instamart, however, is in a totally different financial phase. Adding a record 316 dark stores in Q4 FY25 alone — more than the previous eight quarters combined — drove Instamart GOV up 101% YoY to INR 4,670 crore, yet dragged segment contribution margin down to -5.6%. Brand-new dark stores immediately incur leases, electricity, and picker wages on day one before local order volume catches up.",
          citeIds: ["swiggy-ir"],
          kind: "disclosed",
        },
        {
          text: "Put together, consolidated FY25 revenue jumped ~35% YoY to INR 15,227 crore on INR 46,549 crore total B2C GOV (~31.5% quick commerce), while consolidated net loss widened back to INR 3,117 crore (versus INR 2,350 Cr in FY24 and INR 4,179 Cr in FY23). Note the apples-to-oranges caution: dividing revenue by B2C GOV yields ~32.7%, which includes non-B2C supply-chain revenue and is NOT a pure restaurant commission rate.",
          citeIds: ["swiggy-ir"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Why opening dark stores hurts profits before helping them",
          body: "Every new dark store carries a 'J-curve': rent, racks, air conditioning, and staffing start on Day 1, while neighborhood order density climbs gradually over months. Opening 316 stores in one quarter stacks dozens of early negative J-curves on the income statement at once.",
          kind: "analysis",
          citeIds: ["swiggy-ir"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets",
      title: "Fleet control, early quick commerce, and the unified app",
      lead: "Nearly every major win Swiggy achieved came from stepping into hard physical operations before rivals dared — and carrying the cost upfront.",
      paragraphs: [
        {
          text: "Compare Swiggy's bets side by side with Eternal/Zomato. While Zomato acquired Urbanspoon abroad and later Blinkit domestically, Swiggy built Instamart organically inside its own app, acquired Dineout rather than Paytm Ticketing, and piloted Bolt without owning standalone finishing kitchens.",
          kind: "analysis",
        },
        {
          text: "The strategic cards below separate the logic behind each decision at the time it was made from what the numbers actually showed afterward — highlighting both real wins and ongoing costs.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Super-app convenience vs. single-purpose focus",
      lead: "Orbitory analysis: evaluating Swiggy's cross-sell engine, operational complexity, and UX trade-offs.",
      paragraphs: [
        {
          text: "The mathematical case for Swiggy's unified app is compelling. Customer acquisition cost (CAC) in urban India is steep. When a dinner user already opens Swiggy twice a week, placing an Instamart grocery tile right beside restaurants lets Swiggy acquire a high-frequency grocery buyer at near-zero extra ad spend — raising Lifetime Value (LTV) and loyalty stickiness under Swiggy One.",
          kind: "analysis",
        },
        {
          text: "The UX price of that super-app strategy is cognitive load. Opening a food app to crave butter chicken while dodging tiles for batteries, coriander, table bookings, and 10-minute coffee can dilute speed and visual calm. Focused rivals like Blinkit or Zepto dedicate every pixel of their homescreen to one mission — making quick-commerce browsing effortless.",
          kind: "analysis",
        },
        {
          text: "Operationally, Swiggy faces a harder management puzzle than pure-play startups: excelling simultaneously at dispatch routing for hot meals (Bolt and regular food delivery) AND retail merchandising across Megapods (assortment, supplier margins, spoilage, non-grocery returns). Great execution across both can compound into a durable habit moat; slipping on either hands share directly to hungry competitors.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "PM framework: Bundling vs. unbundling",
          body: "Bundling wins when customers already trust one brand, share a single payment wallet, and value cross-vertical subscriptions (Swiggy One). Unbundling wins when distinct use cases demand radically different browsing speeds, inventory, or brand aesthetics.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & challenges",
      title: "Margin pressure from merchants, riders, and public investors",
      lead: "Listing on NSE and BSE intensified public scrutiny across three fronts at once: antitrust regulation, bottom-line losses, and gig-worker welfare.",
      paragraphs: [
        {
          text: "Independent restaurants, gig-worker unions, and institutional equity analysts each grade Swiggy on a different report card. Merchants push back on commissions, discount co-funding, and customer-data limits — driving the NRAI's July 2021 complaint and CCI Director General probe, which Swiggy explicitly flagged as an ongoing legal risk in its IPO disclosures.",
          citeIds: ["cci-nrai-2022", "brics-cci-report", "swiggy-ir"],
          kind: "reporting",
        },
        {
          text: "Gig-worker advocates and unions have spotlighted falling effective payouts, heat/monsoon exposure, long restaurant waiting times, and anxiety surrounding 10-minute Bolt and Instamart promises. Meanwhile, public investors compare Swiggy's INR 3,117 crore FY25 net loss directly against Eternal's INR 527 crore statutory profit — demanding proof that Q4 FY25's massive dark-store buildout translates into profitable share gains rather than endless subsidy wars.",
          citeIds: ["indianexpress-gig-2024", "bhrrc-gig-india", "swiggy-ir"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Material risk disclosed during IPO",
          body: "Regulatory scrutiny is not merely media chatter: Swiggy's public-listing disclosures formally flagged the CCI antitrust investigation as a risk factor that could carry behavioral remedies or financial penalties depending on final orders.",
          kind: "reporting",
          citeIds: ["brics-cci-report", "swiggy-ir"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "What happened next",
      title: "A public-market race for India's daily habit",
      lead: "Swiggy enters its post-IPO era with profitable food and dining businesses — and an all-out capital sprint to keep Instamart competitive.",
      paragraphs: [
        {
          text: "Closing FY25 with INR 46,549 crore total B2C GOV, INR 15,227 crore revenue, 120 million+ ever-transacted users, and 1,021+ dark stores across 124+ cities gives Swiggy undeniable national scale. Bolt's swift adoption (~12% of food delivery orders) shows the team can still innovate fast inside its mature core while defending grocery share.",
          citeIds: ["swiggy-ir"],
          kind: "disclosed",
        },
        {
          text: "Still, closing the profitability gap against Eternal/Zomato — while fending off fast-growing pure-play quick-commerce rival Zepto as well as Amazon and Flipkart — defines Swiggy's central challenge heading into FY26. If newer dark stores and Megapods fill out quickly, Q4 FY25's -5.6% contribution margin could inflect sharply upward; if discounting persists, public markets may remain impatient.",
          citeIds: ["swiggy-ir"],
          kind: "analysis",
        },
        {
          text: "What remains unknown publicly: exact city-tier cohort retention curves, precise CAC and LTV by vertical, SKU-level shrinkage and expiry write-offs inside Instamart dark stores, refund rates, and city-by-city courier churn. Readers should treat unofficial leak numbers outside audited filings cautiously.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Three metrics to watch post-FY25",
          body: "Watch (1) Instamart contribution margin trajectory after the 316-store Q4 FY25 surge, (2) Food Delivery Adjusted EBITDA margin sustainability around ~2.9%+ of GOV alongside Bolt adoption, and (3) final CCI rulings on platform practices.",
          kind: "analysis",
          citeIds: ["swiggy-ir", "cci-nrai-2022"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Community, worker, merchant & investor perspectives",
    note: "Compiled from public regulatory filings, earnings releases, and worker-rights coverage; individual posts or protests are not presented as universal statistics.",
    items: [
      {
        role: "Merchant / Restaurant",
        dateContext: "2021–2025 NRAI & CCI filings",
        summary:
          "Restaurant groups cited commission rates, discount co-funding, prior exclusivity tie-ups, and opaque direct customer analytics as persistent friction points across both Swiggy and Zomato.",
        citeIds: ["cci-nrai-2022", "brics-cci-report"],
      },
      {
        role: "Courier / Rider",
        dateContext: "2023–2025 union protests",
        summary:
          "Delivery partners raised concerns about distance-pay changes, unpaid waiting periods outside busy kitchens and dark stores, fuel expenses, and extreme summer heat or monsoon strain.",
        citeIds: ["indianexpress-gig-2024", "bhrrc-gig-india"],
      },
      {
        role: "Customer",
        dateContext: "Ongoing urban feedback",
        summary:
          "Customers praise fast Instamart convenience, Bolt quick snacks, and bundled Swiggy One perks, while frequently comparing stacked platform/handling fees against local neighborhood kirana stores.",
        citeIds: ["swiggy-ir"],
      },
      {
        role: "Investor / Analyst",
        dateContext: "Post-November 2024 IPO coverage",
        summary:
          "Public investors welcome Food Delivery profitability and rapid Instamart GOV growth (+101% YoY in Q4 FY25), while scrutinizing widening consolidated net losses (INR 3,117 Cr) and trailing Blinkit's store economics.",
        citeIds: ["bs-swiggy-ipo", "swiggy-ir"],
      },
    ],
  },
  sources: [
    {
      id: "swiggy-corporate",
      title: "Swiggy Corporate — About Us & Business Lines",
      publisher: "Swiggy Limited",
      url: "https://www.swiggy.com/corporate/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Official company site",
    },
    {
      id: "swiggy-ir",
      title: "Swiggy Investor Relations — Reports, Annual Results & Publications (FY24–FY25)",
      publisher: "Swiggy Limited",
      url: "https://www.swiggy.com/corporate/investor-relations/reports-and-publications/",
      publishedDate: "2025",
      accessedDate: "2026-12-25",
      type: "Annual report",
      note: "Source for FY22–FY25 revenue, B2C GOV, net loss, Q4 FY25 segment margins, Bolt, Megapods, ETUs, and Instamart store count disclosures.",
    },
    {
      id: "bs-swiggy-ipo",
      title: "Swiggy makes stock market debut following November 2024 IPO",
      publisher: "Business Standard",
      url: "https://www.business-standard.com/",
      publishedDate: "2024-11-13",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "groww-swiggy-ipo",
      title: "Swiggy IPO Issue Summary (INR 11,327.43 Cr fresh issue + OFS & Scootsy proceeds)",
      publisher: "Groww IPO Reference",
      url: "https://groww.in/",
      publishedDate: "2024-11",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "et-dineout-2022",
      title: "Swiggy agrees to acquire Dineout from Times Internet",
      publisher: "The Economic Times",
      url: "https://economictimes.indiatimes.com/",
      publishedDate: "2022-05",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "livemint-swiggy-origin",
      title: "From Bundl failure to Koramangala delivery launch: Swiggy's early years",
      publisher: "Mint (LiveMint)",
      url: "https://www.livemint.com/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "cci-nrai-2022",
      title: "Competition Commission of India Case Orders (NRAI complaint regarding Zomato & Swiggy)",
      publisher: "Competition Commission of India",
      url: "https://www.cci.gov.in/",
      publishedDate: "2022-04",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
    },
    {
      id: "brics-cci-report",
      title: "CCI Director General probe findings on exclusivity, parity, and bundling (Zomato & Swiggy)",
      publisher: "BRICS Competition Law Center",
      url: "https://bricscompetition.org/",
      publishedDate: "2024",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
    },
    {
      id: "indianexpress-gig-2024",
      title: "Gig workers and rapid-delivery regulation reporting",
      publisher: "The Indian Express",
      url: "https://indianexpress.com/",
      publishedDate: "2024",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "bhrrc-gig-india",
      title: "India: Gig workers demand social security and fair pay from delivery platforms",
      publisher: "Business & Human Rights Resource Centre",
      url: "https://www.business-humanrights.org/",
      publishedDate: "2024",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "wiki-swiggy",
      title: "Swiggy (orientation reference only)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Swiggy",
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
      asset: "Ecosystem flow, money flow, and FY22–FY25 growth chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams generated directly from cited source disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
