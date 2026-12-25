import type { CompanyBook } from "../types";

export const instacartBook: CompanyBook = {
  slug: "instacart",
  name: "Instacart",
  editionNumber: "Story 06",
  subtitle:
    "From an ex-Amazon engineer's empty San Francisco refrigerator to North America's grocery technology and retail-media platform",
  parentRelationship:
    "Independent publicly listed parent company: Maplebear Inc. (doing business as Instacart; NASDAQ: CART, IPO priced September 19, 2023 at $30.00 per share). Headquartered in San Francisco, California.",
  currentStatus:
    "Publicly listed (NASDAQ: CART) · GAAP profitable in FY24 ($457M) and FY25 ($447M) · CEO Chris Rogers (effective August 15, 2025)",
  founded: "2012 (San Francisco, California; incorporated as Maplebear Inc.)",
  founders: ["Apoorva Mehta", "Max Mullen", "Brandon Leonardo"],
  headquarters: "San Francisco, California, United States",
  geographies:
    "United States and Canada, partnering with national and regional grocers, wholesalers, pharmacies, and specialty retailers across more than 1,500 retail banners and tens of thousands of store locations.",
  primaryOffering:
    "Online grocery marketplace and white-label enterprise software stack (Storefront, Carrot Ads, Caper Carts smart trolleys, FoodStorm catering, Carrot Tags), connecting consumers, grocers, CPG advertisers, and independent personal shoppers.",
  oneMinuteSummary:
    "Instacart began in 2012 when former Amazon supply-chain engineer Apoorva Mehta stared at an empty fridge after building twenty failed startups, shipped an iOS prototype by hacking grocery photos into an app, and personally delivered orders without owning a single warehouse. By turning incumbent supermarkets into partners rather than competitors, riding pandemic demand, layering a billion-dollar CPG advertising engine (Carrot Ads) on top of grocery baskets, buying smart-cart maker Caper AI ($350M, 2021), listing on Nasdaq in September 2023, and navigating a 2025 CEO transition from Fidji Simo to Chris Rogers alongside a $60M FTC settlement, Maplebear Inc. reached $37.22 billion in GTV, $3.74 billion in revenue, and $447 million in GAAP net income in FY25.",
  readingTimeMinutes: 26,
  visual: {
    orbitIndex: 6,
    orbitRadius: 30.8,
    planetSize: 1.38,
    orbitSpeed: 0.017,
    startAngle: 0.85,
    color: "#43b02a",
    secondaryColor: "#14532d",
    tagline:
      "Asset-light grocery fulfillment reinvented as North America's supermarket tech and ad stack.",
    regionLabel: "US & Canada",
    foundingYear: 2012,
    parentNote: "Maplebear Inc. (NASDAQ: CART)",
  },
  flowDiagram: {
    title: "How Instacart connects grocery aisles, enterprise storefronts, and retail media",
    caption:
      "Orbitory-created original diagram summarizing Instacart's four-sided grocery commerce, shopper fulfillment, and CPG advertising platform.",
    nodes: [
      {
        role: "Customer",
        summary: "Orders weekly groceries, bulk club staples, pharmacy items, and convenience refills via app or retailer web.",
        steps: [
          "Builds a 20–40 item basket on Instacart Marketplace or a grocer's white-label Storefront site",
          "Chooses delivery window or curbside pickup, sets replacement preferences, and applies loyalty IDs",
          "Pays item subtotal + service/delivery fees (reduced via Instacart+) + taxes + optional shopper tip",
        ],
      },
      {
        role: "Platform",
        summary: "Orchestrates catalog digitization, substitution intelligence, shopper batching, and CPG ad auctions.",
        steps: [
          "Syncs live store inventory, aisle maps, and weight-based pricing across thousands of retail banners",
          "Runs real-time sponsored-product auctions inside search results, category aisles, and checkout carousels",
          "Dispatches orders to independent shoppers while routing white-label payments and loyalty perks",
        ],
      },
      {
        role: "Retailer & Brand",
        summary: "Supermarkets supply inventory and physical stores; CPG brands bid for digital shelf placement.",
        steps: [
          "Grocers integrate POS feeds, manage Storefront domains, and deploy in-store Caper Carts or Carrot Tags",
          "Instore pickers or Instacart shoppers pull items directly from existing supermarket shelves",
          "CPG brands buy Carrot Ads campaigns measured against verified SKU-level cart conversions",
        ],
      },
      {
        role: "Shopper",
        summary: "Independent full-service shoppers who walk aisles, pick produce, check out, and deliver to doorsteps.",
        steps: [
          "Accepts single or batched grocery offers showing estimated pay, mileage, item count, and tip",
          "Follows aisle-by-aisle guidance, messages customers about out-of-stock swaps, and weighs produce",
          "Checks out at store registers using an Instacart payment card and delivers bags to the doorstep",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside an Instacart order",
    caption:
      "Orbitory-created original conceptual diagram. Exact retailer commissions, service fees, markups, and CPG ad CPCs vary by banner, contract, and campaign.",
    steps: [
      {
        actor: "Customer",
        action: "Pays checkout total",
        detail:
          "Item subtotal (in-store price or retailer-set online markup) + service fee + delivery fee (often waived via Instacart+) + taxes + optional shopper tip.",
      },
      {
        actor: "Instacart (Platform)",
        action: "Recognizes Transaction + Ad revenue",
        detail:
          "Transaction revenue (retailer fulfillment fees, consumer fees, Instacart+ memberships, software subscriptions) plus Advertising & Other revenue (Carrot Ads, display, brand pages, Caper hardware).",
      },
      {
        actor: "Retailer (Grocer)",
        action: "Receives grocery merchandise payout",
        detail:
          "Item value minus contracted marketplace or enterprise fulfillment fees; retains customer relationship on Storefront orders.",
      },
      {
        actor: "Shopper (Courier)",
        action: "Receives batch pay + tips",
        detail:
          "Batch pay calculated from effort, distance, and heavy items plus 100% of customer tips (subject to state/local minimum earnings laws such as California Prop 22).",
      },
    ],
    definitionsNote:
      "Note: Gross Transaction Value (GTV) — $37.224B in FY25 — measures the total dollar value of items, taxes, and customer fees/tips processed on Instacart Marketplace and white-label Enterprise orders. GAAP Revenue ($3.742B in FY25) is net of payouts to grocers and shoppers, giving an overall revenue take rate near 10.1%, of which Advertising & Other contributed $1.065B (2.9% of GTV).",
  },
  timeline: [
    {
      date: "2012-06",
      title: "Founded in San Francisco by Apoorva Mehta",
      summary:
        "After roughly twenty failed startup experiments and a stint in Amazon's fulfillment network, Apoorva Mehta coded an iOS grocery prototype, photographed items from his fridge, and placed the first order himself before enlisting Max Mullen and Brandon Leonardo as co-founders.",
      category: "Origin",
      citeIds: ["cart-sec-edgar", "wiki-instacart"],
    },
    {
      date: "2012-07",
      title: "Accepted into Y Combinator Summer 2012",
      summary:
        "Mehta famously sent a six-pack of beer ordered through his own app to a Y Combinator partner after missing the application deadline, winning a late interview and a spot in the S12 batch.",
      category: "Origin",
      citeIds: ["wiki-instacart"],
    },
    {
      date: "2014–2015",
      title: "Partnerships with Whole Foods, Costco, and Safeway",
      summary:
        "Instacart secured landmark early grocery partnerships, proving that asset-light personal shoppers picking from existing supermarkets could scale far faster than warehouse-heavy predecessors like Webvan.",
      category: "Market",
      citeIds: ["cart-sec-edgar", "wiki-instacart"],
    },
    {
      date: "2017-06",
      title: "Amazon acquires Whole Foods for $13.7B",
      summary:
        "The sudden acquisition threatened one of Instacart's largest early partners and sparked a wave of urgent supermarket deals as Kroger, Publix, Albertsons, Wegmans, and Ahold Delhaize rushed to defend their digital aisles.",
      category: "Crisis & Exit",
      citeIds: ["wiki-instacart", "cart-sec-edgar"],
    },
    {
      date: "2019-02",
      title: "Replaces tip-offset shopper pay after backlash",
      summary:
        "Following widespread shopper protests and press reports exposing that customer tips could subsidize minimum batch guarantees, Instacart overhauled its pay formula so tips sit separately above base batch pay.",
      category: "Regulation & Labor",
      citeIds: ["wiki-instacart"],
    },
    {
      date: "2020-03",
      title: "Pandemic demand surge triples grocery adoption",
      summary:
        "COVID-19 lockdowns turned online grocery from an affluent niche into essential infrastructure almost overnight, driving Instacart's first GAAP-profitable months and prompting massive shopper onboarding.",
      category: "Market",
      citeIds: ["cart-sec-edgar"],
    },
    {
      date: "2021-07",
      title: "Fidji Simo appointed CEO",
      summary:
        "Former head of the Facebook App Fidji Simo succeeded Apoorva Mehta as CEO (Mehta stayed executive chairman before exiting the board at the IPO), pivoting Instacart aggressively toward enterprise grocery tech and high-margin advertising.",
      category: "Product",
      citeIds: ["cart-sec-edgar", "wiki-instacart"],
    },
    {
      date: "2021-10",
      title: "Acquires smart-cart startup Caper AI for ~$350M",
      summary:
        "Instacart purchased Caper AI in cash and stock, gaining AI-powered shopping carts equipped with cameras, scales, and touchscreen ads to extend its software footprint directly inside physical supermarket aisles.",
      category: "Acquisition",
      citeIds: ["fortune-caper-2021", "cart-sec-edgar"],
    },
    {
      date: "2022-03",
      title: "Instacart Platform launches unified retail tech suite",
      summary:
        "Consolidated Storefront Pro, Carrot Ads, Carrot Insights, FoodStorm catering, and Fulfillment-as-a-Service under one enterprise identity aimed at making every grocer digitally competitive.",
      category: "Product",
      citeIds: ["cart-sec-edgar"],
    },
    {
      date: "2023-09-19",
      title: "Nasdaq IPO priced at $30.00 per share (CART)",
      summary:
        "Maplebear Inc. went public on Nasdaq at $30 per share—well below its $39B private peak in 2021—recording a $2.6B non-cash SBC vesting hit in FY23 that drove a headline GAAP net loss despite $641M in Adjusted EBITDA.",
      category: "Funding & Listing",
      citeIds: ["cart-ipo-2023", "cart-sec-edgar"],
    },
    {
      date: "2024-05",
      title: "Uber Eats restaurant delivery integration launches",
      summary:
        "Instead of fighting DoorDash and Uber in prepared-meal logistics alone, Instacart integrated Uber Eats restaurant ordering inside its own app to boost order frequency and Instacart+ retention.",
      category: "Product",
      citeIds: ["cart-10k-2024"],
    },
    {
      date: "2025-08-15",
      title: "Chris Rogers succeeds Fidji Simo as CEO",
      summary:
        "After Fidji Simo departed in May 2025 to lead Applications at OpenAI (remaining Instacart board chair), Chief Business Officer Chris Rogers—a former Apple Canada executive—assumed the CEO role.",
      category: "Product",
      citeIds: ["cart-ceo-2025", "fortune-rogers-2025"],
    },
    {
      date: "2025-12",
      title: "$60M FTC settlement over fees, trials, and guarantees",
      summary:
        "Maplebear Inc. agreed to pay $60 million in consumer refunds to resolve Federal Trade Commission allegations involving 'free delivery' marketing alongside mandatory service fees, auto-renewing Instacart+ trials, and refund-policy disclosures.",
      category: "Regulation & Labor",
      citeIds: ["ftc-instacart-2025", "ap-instacart-ftc"],
    },
  ],
  growthSeries: {
    title: "Instacart annual scale: GTV vs. Total Revenue (FY22–FY25)",
    subtitle:
      "Maplebear Inc. consolidated SEC Form 10-K figures in USD millions (calendar fiscal years ending December 31).",
    currency: "USD million",
    unit: "million",
    periodNote: "FY22–FY25 (calendar years ended Dec 31)",
    sourceNote: "Maplebear Inc. Form 10-K filings (SEC CIK 0001579091).",
    citeIds: ["cart-10k-2025", "cart-10k-2024", "cart-sec-edgar"],
    primaryLabel: "Gross Transaction Value (GTV)",
    primaryPoints: [
      { period: "FY22", value: 28826 },
      { period: "FY23", value: 30322 },
      { period: "FY24", value: 33461 },
      { period: "FY25", value: 37224 },
    ],
    secondaryLabel: "Total Revenue",
    secondaryPoints: [
      { period: "FY22", value: 2551 },
      { period: "FY23", value: 3042 },
      { period: "FY24", value: 3378 },
      { period: "FY25", value: 3742 },
    ],
    caveat:
      "All figures are strictly consolidated GAAP/key-metric disclosures from Maplebear Inc.'s SEC reports. GAAP net income is excluded from this bar chart because FY23 recorded a -$1,622M net loss driven primarily by one-time IPO-related stock-based compensation vesting charges; comparable GAAP net income was $428M (FY22), -$1,622M (FY23), $457M (FY24), and $447M (FY25). Advertising & Other revenue scaled separately from $740M (FY22) to $871M (FY23), $958M (FY24), and $1,065M (FY25).",
  },
  strategicBets: [
    {
      title: "Asset-light supermarket partnerships over owned warehouses",
      when: "2012–2017",
      bet: "Fulfill groceries directly from existing supermarket aisles using gig personal shoppers rather than raising billions to build climate-controlled fulfillment centers.",
      whyItMadeSense:
        "Webvan burned through capital constructing automated warehouses ahead of demand. Using existing stores meant zero grocery real-estate capex, instant SKU assortment, and rapid city launches.",
      outcome:
        "When Amazon bought Whole Foods in 2017, rival supermarkets treated Instacart as their defensive lifeboat, propelling GTV to $37.2B by FY25 without warehouse balance-sheet drag.",
      tradeoff:
        "Structurally higher variable picking cost per basket and constant dependency on store-level stock accuracy, out-of-stock substitutions, and retailer contract renewals.",
      analysisLabel: "Observed outcome",
      citeIds: ["cart-sec-edgar", "cart-10k-2025"],
    },
    {
      title: "Building Carrot Ads as a CPG retail-media profit engine",
      when: "2019–2025",
      bet: "Turn the digital grocery aisle into a high-margin advertising marketplace where packaged-goods brands bid for sponsored placement and cart-conversion attribution.",
      whyItMadeSense:
        "Core grocery fulfillment margins are notoriously thin after shopper pay and customer-support refunds. High-gross-margin ad dollars could unlock durable profitability without raising consumer delivery fees.",
      outcome:
        "Advertising & Other revenue grew steadily from $740M in FY22 to $1.065B in FY25—crossing the $1B milestone and accounting for roughly 28.5% of total revenue and most of Instacart's incremental profit expansion.",
      tradeoff:
        "Excessive sponsored results risk degrading shopper trust and slowing checkout, while large grocers increasingly build competing first-party retail media networks.",
      analysisLabel: "Observed outcome",
      citeIds: ["cart-10k-2025", "cart-10k-2024"],
    },
    {
      title: "Pivoting to Instacart Platform & in-store Caper Carts",
      when: "2021–2025",
      bet: "Acquiring Caper AI (~$350M) and packaging white-label Storefront, e-commerce, catering, and ad software to serve grocers both online and physically inside the store.",
      whyItMadeSense:
        "Online ordering still captures only a fraction of total North American grocery spending. Owning the software inside physical stores deepens retailer switching costs and expands addressable ad inventory.",
      outcome:
        "Enterprise software diversified Instacart beyond a pure marketplace, anchoring long-term banners and differentiating it from restaurant-first delivery rivals.",
      tradeoff:
        "Hardware rollouts (smart carts, electronic shelf tags) carry upfront manufacturing/deployment complexity, slower sales cycles, and lower gross margins than pure software auctions.",
      analysisLabel: "Mixed outcome",
      citeIds: ["fortune-caper-2021", "cart-10k-2025"],
    },
    {
      title: "Partnering with Uber Eats instead of building meal logistics",
      when: "2024",
      bet: "Embed Uber Eats restaurant ordering directly inside the Instacart app so Instacart+ subscribers can order dinner alongside weekly groceries.",
      whyItMadeSense:
        "Building an independent hot-food courier fleet to rival DoorDash or Uber Eats would require billions in customer acquisition and merchant onboarding spend.",
      outcome:
        "Added high-frequency meal occasions to Instacart's membership bundle, helping lift order frequency and retention while preserving capital discipline.",
      tradeoff:
        "Sharing customer touchpoints and economics with a fierce grocery competitor (Uber) creates long-term strategic tension around brand ownership and subscription loyalty.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["cart-10k-2024"],
    },
  ],
  criticisms: [
    {
      theme: "Deceptive fee marketing, subscription trials, and the $60M FTC settlement",
      period: "Both",
      summary:
        "In December 2025, the Federal Trade Commission finalized a $60 million settlement with Maplebear Inc. alleging the company advertised 'free delivery' while omitting mandatory service fees, enrolled trial users into auto-renewing Instacart+ memberships without clear disclosures, and obscured refund eligibility under its satisfaction guarantee. Shoppers and consumer advocates have also criticized opaque online item markups relative to in-store shelf prices.",
      companyResponse:
        "Instacart denied wrongdoing while agreeing to the $60M refund fund, noting it had already updated checkout disclosures, fee labeling, and subscription-reminder practices and remains committed to transparent pricing set by retail partners.",
      citeIds: ["ftc-instacart-2025", "ap-instacart-ftc"],
    },
    {
      theme: "Shopper earnings pressure and historical tip-offset controversies",
      period: "Both",
      summary:
        "Early in 2019, Instacart faced intense backlash after shoppers demonstrated that customer tips were used to subsidize guaranteed minimum batch payments. Even after revamping the pay structure, gig shoppers frequently report shrinking base batch rates, unpaid mileage on multi-store orders, heavy-item fatigue, and reliance on volatile customer tips—fueling state-level gig-worker legislation.",
      companyResponse:
        "Instacart states that 100% of customer tips go directly to shoppers on top of base batch pay, points to flexible scheduling as the primary draw, and notes statutory earnings guarantees in jurisdictions like California (Prop 22).",
      citeIds: ["wiki-instacart", "cart-10k-2025"],
    },
    {
      theme: "Retailer concentration and competitive squeeze from Amazon, Walmart, and DoorDash",
      period: "Ongoing",
      summary:
        "Unlike pure marketplaces with fragmented restaurants, Instacart derives a substantial share of GTV from a small cluster of major grocery banners (such as Costco, Kroger, Publix, and Albertsons) that simultaneously run their own apps, negotiate hard on take rates, or test dual-sourcing with DoorDash and Uber Eats. Walmart's owned delivery network and Amazon's Prime grocery integration further cap upside in price-sensitive suburban households.",
      companyResponse:
        "Management emphasizes multi-year enterprise contracts, higher online basket conversion via Carrot Ads and Storefront Pro, and hardware integration (Caper Carts) that make switching away from Instacart operationally costly.",
      citeIds: ["cart-10k-2025", "cart-sec-edgar"],
    },
    {
      theme: "Algorithmic pricing and substitution friction",
      period: "Ongoing",
      summary:
        "Customers periodically complain about unexpected online price markups, algorithmic pricing tests across identical baskets, and clumsy substitutions for fresh produce or specialty dietary items. Poor produce selection remains one of the most cited reasons households revert to in-store shopping.",
      companyResponse:
        "Instacart highlights that retail partners control item pricing and labels banners offering 'in-store prices' directly in the app, while investing in machine-learning substitution models and shopper quality ratings.",
      citeIds: ["cart-10k-2025", "ftc-instacart-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "Gross Transaction Value (GTV)",
      shortLabel: "GTV",
      plainDefinition:
        "Total dollar value of grocery and retail merchandise, taxes, delivery/service fees, and shopper tips processed across Instacart Marketplace and white-label Enterprise orders.",
      formula: "Sum of completed order merchandise value + customer fees + taxes + tips",
      workedExample:
        "Illustrative: A $120 supermarket basket + $10 service/delivery fee + $4 tax + $12 tip contributes $146 to GTV (Instacart keeps only its fees/ads, not the $120 food cost).",
      decisionUse:
        "Core measure of platform scale, household adoption, and retailer bargaining power.",
      caveat:
        "Food-price inflation can inflate GTV even when unit item counts or order volume stay flat.",
      companyObservedValue: "$37.224B",
      companyObservedPeriod: "FY25 (up from $33.461B in FY24)",
      valueStatus: "Disclosed",
      citeIds: ["cart-10k-2025"],
    },
    {
      term: "Total Revenue Take Rate",
      shortLabel: "Take Rate",
      plainDefinition:
        "Percentage of GTV that Maplebear Inc. retains as GAAP revenue across both Transaction fees and Advertising & Other streams.",
      formula: "(Total Revenue / GTV) × 100",
      workedExample:
        "Illustrative: Using FY25 totals, $3,742M / $37,224M ≈ 10.05% blended take rate.",
      decisionUse:
        "Tests whether Instacart is capturing more value per grocery dollar via ads and software or losing pricing power to large chains.",
      caveat:
        "Blends two very different economics: thin-margin fulfillment fees and high-margin CPG advertising.",
      companyObservedValue: "~10.05%",
      companyObservedPeriod: "FY25 (calculated from 10-K)",
      valueStatus: "Calculated",
      citeIds: ["cart-10k-2025"],
    },
    {
      term: "Advertising & Other Revenue",
      shortLabel: "Ad Revenue",
      plainDefinition:
        "High-margin revenue generated from CPG brands buying Carrot Ads, sponsored product placements, display banners, coupons, and in-store hardware/software licenses.",
      formula: "Sum of ad auction billings + display sponsorships + enterprise software/hardware sales",
      workedExample:
        "Illustrative: If a cereal brand pays $1.20 per click on a sponsored 'oat cereal' slot and gets 100,000 clicks, that generates $120,000 in ad revenue.",
      decisionUse:
        "Key profit engine: allows Instacart to generate $1B+ in Adjusted EBITDA even with modest fulfillment take rates.",
      caveat:
        "Sensitive to CPG marketing budgets and requires strict separation from organic search relevance to avoid hurting repeat conversion.",
      companyObservedValue: "$1.065B (2.86% of GTV)",
      companyObservedPeriod: "FY25 (up from $958M in FY24)",
      valueStatus: "Disclosed",
      citeIds: ["cart-10k-2025"],
    },
    {
      term: "Transaction Revenue",
      shortLabel: "Transaction Rev",
      plainDefinition:
        "Fees collected directly from retail partners and customers (including Instacart+ subscription amortization) net of shopper incentives and certain customer promotions.",
      formula: "Total Revenue − Advertising & Other Revenue",
      workedExample:
        "Illustrative: FY25 $3,742M total revenue − $1,065M ad/other = $2,677M transaction revenue.",
      decisionUse:
        "Tracks the underlying unit economics of picking, packing, and delivering physical groceries.",
      caveat:
        "Because shopper pay and incentives are netted out of GAAP revenue in agent arrangements, bonus surges compress transaction revenue immediately.",
      companyObservedValue: "$2.677B (7.19% of GTV)",
      companyObservedPeriod: "FY25 (derived from 10-K)",
      valueStatus: "Calculated",
      citeIds: ["cart-10k-2025"],
    },
    {
      term: "Adjusted EBITDA",
      shortLabel: "Adj. EBITDA",
      plainDefinition:
        "Non-GAAP operating cash-earnings proxy adding back stock-based compensation, depreciation, amortization, taxes, and one-time items.",
      formula: "Operating Income + D&A + SBC + Restructuring / Litigation adjustments",
      workedExample:
        "Illustrative: $1.087B Adjusted EBITDA on $37.224B GTV represents roughly 2.9% of GTV.",
      decisionUse:
        "Shows steady operational leverage from FY22 ($187M) to FY25 ($1,087M) without IPO-vesting distortions.",
      caveat:
        "Excludes stock-based compensation, which is a real dilution expense for public equity holders.",
      companyObservedValue: "$1.087B",
      companyObservedPeriod: "FY25 (up from $885M in FY24)",
      valueStatus: "Disclosed",
      citeIds: ["cart-10k-2025"],
    },
    {
      term: "GAAP Net Income",
      shortLabel: "Net Income",
      plainDefinition:
        "Bottom-line statutory profit after stock-based compensation, taxes, interest income, and legal settlements.",
      formula: "Total Revenue − Cost of Revenue − OpEx − Taxes + Other Income",
      workedExample:
        "Illustrative: FY23 showed a -$1.622B GAAP loss solely due to ~$2.6B of IPO-triggered SBC charges, whereas FY24–FY25 normalized above $440M.",
      decisionUse:
        "Measures true earnings left for shareholders after real equity dilution and legal settlements.",
      caveat:
        "Can swing significantly during non-recurring regulatory reserves (such as the 2025 FTC settlement) or share-vesting milestones.",
      companyObservedValue: "$447M",
      companyObservedPeriod: "FY25 (vs. $457M in FY24)",
      valueStatus: "Disclosed",
      citeIds: ["cart-10k-2025"],
    },
    {
      term: "Instacart+ Subscriber Count",
      shortLabel: "Instacart+",
      plainDefinition:
        "Active paying annual and monthly members receiving $0 delivery fees on qualifying orders, lower service fees, and partner perks like Uber Eats access.",
      formula: "Total paying member accounts at period end",
      workedExample:
        "Illustrative: If a household pays $99/year and orders 30 times, fee waivers turn Instacart from an errand surcharge into a habitual weekly utility.",
      decisionUse:
        "Indicates retention durability and resistance to DoorDash DashPass or Walmart+ defection.",
      caveat:
        "Maplebear does not publish exact quarterly standalone paying subscriber counts in a uniform time series.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Undisclosed in FY25 summary",
      valueStatus: "Not disclosed",
      citeIds: ["cart-10k-2025"],
    },
    {
      term: "Grocery Partner Retention by Banner",
      shortLabel: "Banner Churn",
      plainDefinition:
        "Percentage of annual GTV derived from top retail partners (e.g., top 3 banners) and their contract renewal duration.",
      formula: "Retained top-banner GTV / Prior-year GTV",
      workedExample:
        "Illustrative: Losing one top-five supermarket chain could immediately remove several billion dollars in annual GTV.",
      decisionUse:
        "Monitors customer-concentration risk in North American grocery.",
      caveat:
        "Specific banner-by-banner contract terms and renewal economics remain commercially confidential.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Confidential contract terms",
      valueStatus: "Not disclosed",
      citeIds: ["cart-sec-edgar"],
    },
  ],
  chapters: {
    intro: {
      id: "intro",
      number: "01",
      title: "The Grocery Aisle Turned Software Platform",
      eyebrow: "Opening Portrait",
      lead: "Instacart survived the graveyard of online grocery by never owning a carton of milk—then built a billion-dollar retail-media empire on top of other people's shelves.",
      paragraphs: [
        {
          text: "On paper, delivering forty-pound weekly grocery orders across suburban America looks like the hardest unit-economics puzzle in local commerce. Unlike a single hot pizza sealed in a restaurant bag, a supermarket order demands finding thirty distinct items—ripe avocados, exact yogurt flavors, gluten-free pasta, deli slices—amid shifting aisles, unmapped out-of-stocks, and perishable cold-chain constraints. Webvan famously evaporated trying to automate that puzzle inside giant warehouses at the turn of the century. Instacart chose the opposite path: software that dispatches human judgment directly into existing stores.",
          kind: "analysis",
        },
        {
          text: "That asset-light instinct carried Maplebear Inc. from a cramped San Francisco apartment in 2012 to $37.224 billion in Gross Transaction Value (GTV), $3.742 billion in total revenue, $1.087 billion in Adjusted EBITDA, and $447 million in GAAP net income by fiscal year 2025. Yet the company consumers think of as a convenience delivery app now behaves far more like an enterprise operating system and digital ad network. Over $1.065 billion of its FY25 top line—nearly 29% of total revenue—came not from hauling bananas to porches, but from packaged-goods brands bidding for digital shelf space.",
          citeIds: ["cart-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "This dossier traces how Apoorva Mehta's twenty-first startup turned incumbent grocers into reluctant allies after Amazon bought Whole Foods, how former Facebook executive Fidji Simo rebuilt Instacart around retail media and smart shopping carts before departing for OpenAI in 2025, and how new CEO Chris Rogers inherits both a cash-generating franchise and acute regulatory and competitive pressure. Along the way, Instacart's story illuminates the hidden tension between helping shoppers save time and charging both consumers and brands enough to make groceries pay.",
          citeIds: ["cart-ceo-2025", "ftc-instacart-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Corporate Identity vs. Consumer Brand",
          body: "Instacart is the trade name of Maplebear Inc. (NASDAQ: CART), a Delaware corporation headquartered at 50 Beale Street in San Francisco. Its SEC Central Index Key is 0001579091.",
          kind: "disclosed",
          citeIds: ["cart-sec-edgar"],
        },
        {
          title: "Two Businesses Inside One App",
          body: "Transaction revenue ($2.677B in FY25) pays for moving physical food; Advertising & Other revenue ($1.065B in FY25) monetizes buyer intent inside the aisle. Profit depends overwhelmingly on their combination.",
          kind: "analysis",
          citeIds: ["cart-10k-2025"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      title: "Twenty Failed Startups and an Empty Fridge",
      eyebrow: "Founding Story",
      lead: "Before Instacart, Apoorva Mehta built networks for lawyers, ad tools, and social apps—until hunger in his own kitchen pointed back to the supply-chain lessons he learned at Amazon.",
      paragraphs: [
        {
          text: "Apoorva Mehta had already spent years optimizing fulfillment routes as a supply-chain engineer at Amazon in Seattle before quitting to chase entrepreneurship in San Francisco. For roughly two years he cycled through around twenty ideas—including a social network for attorneys—watching each one stall for lack of urgency. One rainy day in 2012, staring at an empty refrigerator and dreading the bus ride to a grocery store, he realized how bizarre it was that nearly every physical good could be ordered online except the food people consumed every single day.",
          citeIds: ["wiki-instacart"],
          kind: "reporting",
        },
        {
          text: "Rather than hunting for venture capital to lease chilled depots, Mehta coded a bare-bones iPhone app in weeks, snapping photos of grocery staples from his own kitchen shelves and online catalogs so early testers could tap items into a cart. Whenever an order came through, Mehta personally drove to Trader Joe's or Safeway, paid at the register, bagged the items, and carried them up apartment stairs. Max Mullen and Brandon Leonardo soon joined as co-founders, turning the solo experiment into an operational trio.",
          citeIds: ["wiki-instacart", "cart-sec-edgar"],
          kind: "reporting",
        },
        {
          text: "Their entry into Y Combinator became Silicon Valley folklore. Mehta missed the formal application deadline for the Summer 2012 batch, so he used his own fledgling app to deliver a six-pack of beer directly to a YC partner's office door. The stunt secured a late interview and a spot in the batch, giving the tiny team credibility to recruit its first wave of independent personal shoppers and negotiate early catalog partnerships across the Bay Area.",
          citeIds: ["wiki-instacart"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Why Not Build Warehouses?",
          body: "In 2012, investors still remembered Webvan's spectacular dot-com collapse. Piggybacking on existing neighborhood supermarkets allowed Instacart to test dense demand city by city with negligible capital expenditure.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      title: "The Whole Foods Shock, Pandemic Surge, and Nasdaq Debut",
      eyebrow: "Corporate Evolution",
      lead: "A rival's $13.7 billion acquisition scared supermarkets into Instacart's arms—and a global lockdown compressed a decade of grocery habits into a single spring.",
      paragraphs: [
        {
          text: "Instacart's early trajectory accelerated between 2014 and 2016 through high-visibility agreements with Whole Foods Market, Costco, and Safeway. Then came a moment that nearly shattered the company: in June 2017, Amazon announced its $13.7 billion acquisition of Whole Foods, threatening to pull one of Instacart's marquee partners off the platform. Paradoxically, the shock proved to be Instacart's greatest sales catalyst. Panicked legacy grocers—Kroger, Publix, Albertsons, Wegmans, Ahold Delhaize—realized they needed a digital storefront immediately and signed onto Instacart as the 'arms dealer' of independent grocery.",
          citeIds: ["wiki-instacart", "cart-sec-edgar"],
          kind: "reporting",
        },
        {
          text: "In March 2020, COVID-19 lockdowns overwhelmed supermarket supply chains and turned Instacart into an essential national utility overnight. Weekly orders exploded, shopper sign-ups surged, and private investors poured money into the company—pushing its private valuation to $39 billion in early 2021. When Mehta stepped back from day-to-day execution in July 2021, the board tapped Fidji Simo, the Meta executive who had built Facebook's mobile advertising engine, to transition Instacart from pandemic rocket ship into a durable software and retail-media corporation.",
          citeIds: ["wiki-instacart", "cart-sec-edgar"],
          kind: "reporting",
        },
        {
          text: "Post-pandemic normalization deflated grocery delivery multiples sharply, forcing Instacart to reprice its ambitions before ringing the Nasdaq bell on September 19, 2023 at $30.00 per share under the ticker CART. A year and a half of disciplined execution followed, lifting Adjusted EBITDA past $885 million in FY24 and $1.087 billion in FY25. In May 2025, Simo announced she was joining OpenAI as CEO of Applications while staying board chair; Chief Business Officer Chris Rogers stepped into the CEO seat on August 15, 2025, four months before the company closed a landmark $60 million FTC consumer-protection settlement.",
          citeIds: ["cart-ipo-2023", "cart-ceo-2025", "ftc-instacart-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "The $39B Peak vs. $30 IPO Reality",
          body: "Going public at roughly a quarter of its 2021 private peak let Maplebear reset employee expectations, clear a $2.6B one-time SBC vesting overhang in FY23, and compound steady GAAP profits from FY24 onward.",
          kind: "analysis",
          citeIds: ["cart-10k-2025", "cart-ipo-2023"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      title: "Inside the Modern Supermarket Operating System",
      eyebrow: "Product Architecture",
      lead: "Instacart evolved from a consumer delivery app into a full-stack commerce toolkit spanning digital aisles, smart trolleys, electronic shelf tags, and ad auctions.",
      paragraphs: [
        {
          text: "Consumer-facing Instacart feels deceptively simple: pick a nearby grocer, fill a cart, choose a delivery window or curbside pickup slot, and track your shopper's progress. Under the hood, however, the system resolves one of commerce's messiest data problems—mapping millions of grocery SKUs across thousands of regional banners whose pricing, promotions, inventory counts, and barcode formats vary store by store. Every substitution chat, produce weight adjustment, and aisle scan trains prediction models that shorten picking times and cut missing-item refunds.",
          citeIds: ["cart-sec-edgar"],
          kind: "analysis",
        },
        {
          text: "Through the Instacart Platform umbrella launched in 2022, grocers license those same capabilities under their own brand via Storefront and Storefront Pro. Shoppers ordering on a regional supermarket's own website may never see Instacart's logo, yet Instacart powers search, payments, fraud checks, loyalty integration, and fulfillment. Complementary acquisitions like FoodStorm (catering management) and Caper AI (smart shopping carts with built-in cameras, scales, and interactive ad screens) extend software directly into physical supermarket aisles where roughly 85% of grocery spending still occurs.",
          citeIds: ["fortune-caper-2021", "cart-sec-edgar"],
          kind: "disclosed",
        },
        {
          text: "On the demand side, Instacart+ mirrors Prime and DashPass as the retention backbone, offering $0 delivery fees on qualifying baskets, lower service fees, and—starting in May 2024—integrated Uber Eats restaurant delivery right inside the Instacart interface. Meanwhile, Carrot Tags illuminate physical shelf labels so shoppers spot hidden items faster, turning human-in-the-loop picking into a tighter, software-assisted warehouse workflow without pouring a drop of concrete.",
          citeIds: ["cart-10k-2024", "cart-sec-edgar"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Why Substitutions Matter More Than Speed",
          body: "In restaurant delivery, an extra 10 minutes frustrates a hungry diner. In weekly grocery delivery, a missing carton of oat milk or bruised strawberries breaks the entire dinner plan and destroys repeat order retention.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      title: "How Thin Grocery Baskets Support $1B in Adjusted EBITDA",
      eyebrow: "Unit Economics & Financials",
      lead: "Moving heavy groceries is tough to monetize on delivery fees alone. Instacart solved the equation by combining high-ticket baskets with a billion-dollar CPG ad engine.",
      paragraphs: [
        {
          text: "Instacart's four-year SEC track record reveals remarkably steady compounding after the pandemic whipsaw. Gross Transaction Value rose from $28.826 billion in FY22 to $30.322 billion in FY23, $33.461 billion in FY24, and $37.224 billion in FY25—an average growth cadence supported by stable weekly basket sizes and broader retailer penetration. Total GAAP revenue outpaced GTV, climbing 46.7% over the same span from $2.551 billion in FY22 to $3.742 billion in FY25, pushing Instacart's blended take rate above 10.0%.",
          citeIds: ["cart-10k-2025", "cart-10k-2024"],
          kind: "disclosed",
        },
        {
          text: "Decomposing that $3.742 billion top line explains why public-market investors treat Maplebear differently from pure meal-delivery peers. Transaction revenue contributed roughly $2.677 billion (7.2% of GTV), covering the thin-margin business of paying shoppers, handling credit-card processing, and subsidizing support refunds. Advertising & Other revenue added $1.065 billion (2.9% of GTV), growing from $740 million in FY22 and $871 million in FY23 to $958 million in FY24—delivering high incremental gross margins that fund engineering, retail-hardware R&D, and shareholder profits.",
          citeIds: ["cart-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Profitability swung sharply past the headline noise of FY23's IPO vesting event. While GAAP net income showed a -$1.622 billion loss in FY23 due to non-cash stock-based compensation triggered by the Nasdaq listing, underlying Adjusted EBITDA marched relentlessly higher: $187 million (FY22), $641 million (FY23), $885 million (FY24), and $1.087 billion (FY25). On a clean GAAP basis, Maplebear earned $428 million in FY22, $457 million in FY24, and $447 million in FY25—even while absorbing heightened regulatory scrutiny and smart-cart deployment costs.",
          citeIds: ["cart-10k-2025", "cart-10k-2024"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "The Revenue Mix Reality",
          body: "FY25 Total Revenue ($3.742B) = ~$2.677B Transaction + $1.065B Advertising & Other. Nearly every incremental dollar of Carrot Ads margin drops much closer to EBITDA than an incremental delivery fee.",
          kind: "disclosed",
          citeIds: ["cart-10k-2025"],
        },
        {
          title: "Not Disclosed",
          body: "Maplebear does not disclose banner-by-banner contract margins, standalone Caper Cart unit profitability, or an exact annual time series of paying Instacart+ household counts.",
          kind: "unknown",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      title: "The Arms-Dealer Moat and the Supermarket Dilemma",
      eyebrow: "Competitive Strategy",
      lead: "Instacart sits in an unusually delicate chair: indispensable software vendor to grocers today, yet permanently sandwiched between Amazon, Walmart, and DoorDash.",
      paragraphs: [
        {
          text: "North American grocery is a brutal, scale-driven battlefield split between two retail giants building closed ecosystems—Walmart (leveraging thousands of supercenters for Walmart+ delivery) and Amazon (combining Whole Foods, Fresh, and Prime)—and hundreds of independent regional chains trying not to lose digital share. Instacart positioned itself deliberately as Switzerland for that second camp: it owns no private-label stores competing with Publix or Wegmans, and instead aggregates cross-retailer demand alongside white-label tech those chains could not build economically alone.",
          kind: "analysis",
        },
        {
          text: "That neutral stance is tested from both sides. Large grocers such as Kroger and Albertsons now operate sophisticated first-party apps and retail-media arms, giving them leverage to renegotiate Instacart take rates or dual-list fulfillment with DoorDash and Uber Eats. At the same time, restaurant apps have pushed aggressively into convenience and fill-in grocery baskets—capturing the lucrative urgent 'milk and eggs' orders that generate the highest delivery fees per mile—while leaving Instacart defending the heavier weekly stock-up shop.",
          citeIds: ["cart-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Instacart's counter-strategy fuses frequency with physical lock-in. Embedding Uber Eats inside Instacart keeps subscribers from straying to a rival app for Friday-night takeout, while Caper Carts and Carrot Tags anchor Instacart inside the brick-and-mortar store aisle itself—allowing CPG brands to advertise across one unified campaign whether a shopper taps a phone on Sunday night or pushes a smart cart down Aisle 7 on Tuesday afternoon.",
          citeIds: ["cart-10k-2024", "fortune-caper-2021"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Strategic Asymmetric Risk",
          body: "Restaurant delivery serves millions of tiny fragmented merchants; grocery serves a handful of colossal banners. That concentration gives Instacart fast scale—and permanent contract-renewal risk.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pmAnalysis",
      number: "08",
      title: "Product Lessons from Four-Sided Grocery Commerce",
      eyebrow: "Product Management Analysis",
      lead: "Balancing households, personal shoppers, grocery executives, and CPG brand managers demands ruthless prioritization across conflicting incentives.",
      paragraphs: [
        {
          text: "A typical food-delivery app optimizes three sides: hungry diner, kitchen, courier. Instacart optimizes four—adding packaged-goods advertisers who want visibility without tanking basket conversion. Product teams must constantly balance search-auction yield against organic relevance: push too many sponsored sauces above the exact brand a parent buys every week, and repeat cart-building slows down; show too few, and high-margin Carrot Ads revenue leaves money on the table. Closed-loop attribution—proving that an ad click drove a scanned barcode inside a completed receipt—is what keeps CPG marketers funding the marketplace.",
          kind: "analysis",
        },
        {
          text: "Equally revealing is how Instacart decomposes fulfillment friction. Because picking thirty items introduces far more error vectors than handing over a sealed burger bag, product leverage comes disproportionately from micro-UX improvements: pre-approved backup items, shopper chat photos of brown vs. green bananas, aisle-location badges, and weight-variance buffers on credit-card pre-authorizations. Saving twenty seconds per order across millions of batches matters far more to gross profit than shaving a second off app launch.",
          kind: "analysis",
        },
        {
          text: "Finally, Instacart's checkout controversy and $60 million FTC settlement offer a textbook product-ethics lesson. Short-term conversion experiments—obscuring mandatory service fees behind 'free delivery' badges or streamlining Instacart+ trial opt-ins past cancellation friction—can lift top-of-funnel metrics for quarters before triggering reputational erosion and massive regulatory clawbacks. Under Chris Rogers, transparent pricing and genuine value perception are not merely compliance tasks; they are the foundation of long-term grocery habit.",
          citeIds: ["ftc-instacart-2025", "ap-instacart-ftc"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "North Star Tension",
          body: "Optimizing conversion via hidden fees creates regulatory debt; optimizing ad load via excessive sponsored slots creates retention debt. Durable marketplace PMs measure net long-term LTV, never isolated checkout clicks.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      title: "Fees, Tip Controversies, and the FTC Reckoning",
      eyebrow: "Public Scrutiny & Labor",
      lead: "For over a decade, Instacart's friction points have revolved around who truly pays for convenience—customers through opaque markups and fees, or shoppers through volatile batch pay.",
      paragraphs: [
        {
          text: "The sharpest legal reckoning arrived in December 2025, when the Federal Trade Commission finalized a $60 million refund settlement with Maplebear Inc. Regulators alleged the company promoted 'free delivery' while leaving mandatory service fees buried until checkout, failed to clearly disclose automatic paid renewals for Instacart+ free trials, and fell short on advertised '100% satisfaction guarantee' refund promises. Combined with recurring consumer complaints over retailer-set item markups, fee transparency became Instacart's most visible public-trust challenge.",
          citeIds: ["ftc-instacart-2025", "ap-instacart-ftc"],
          kind: "reporting",
        },
        {
          text: "Labor scrutiny runs just as deep. In 2019, shopper organizers forced Instacart to abandon a controversial pay formula that counted customer tips toward guaranteed minimums rather than stacking them strictly on top. Even afterward, full-service shoppers remained independent contractors without employer health benefits outside mandated markets like California under Proposition 22, drawing ongoing debate over base batch pay compression, multi-order bundling, and algorithmic account deactivations.",
          citeIds: ["wiki-instacart", "cart-10k-2025"],
          kind: "reporting",
        },
        {
          text: "Outside the courtroom and shopper forums, independent critics also question Instacart's exposure to grocery banner bargaining power and the sustainability of rising online markups for budget-conscious families. While SNAP/EBT online acceptance expanded reach to millions of lower-income households, shoppers regularly observe that convenience fees and tips still widen the affordability gap between digital ordering and driving to a discount grocer.",
          citeIds: ["cart-sec-edgar", "ftc-instacart-2025"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Scope of the FTC Settlement",
          body: "The $60 million December 2025 resolution was earmarked directly for consumer refunds—underscoring intensified U.S. regulatory enforcement against 'junk fees' and dark-pattern subscription renewals.",
          kind: "disclosed",
          citeIds: ["ftc-instacart-2025"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      title: "Chris Rogers and the Next Chapter of Grocery Tech",
      eyebrow: "Present Day & Horizon",
      lead: "Profitable, debt-free, and generating over a billion dollars in Adjusted EBITDA, Instacart enters its second act with a new CEO and a tougher competitive map.",
      paragraphs: [
        {
          text: "When Chris Rogers stepped into the CEO role on August 15, 2025—succeeding Fidji Simo as she departed to run Applications at OpenAI while remaining chair of Maplebear's board—he took control of a far healthier company than the pandemic-bloated unicorn of 2021. FY25 closed with $37.224 billion in GTV, $3.742 billion in total revenue, $1.065 billion in Advertising & Other revenue, $1.087 billion in Adjusted EBITDA, and $447 million in GAAP net income, proving that standalone grocery delivery can generate real cash flow at scale.",
          citeIds: ["cart-ceo-2025", "cart-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "The strategic agenda ahead focuses on deepening Instacart's omni-channel moat: accelerating Caper Cart deployments inside major grocery banners, expanding Carrot Ads into off-site programmatic retail media powered by first-party purchase data, integrating AI meal-planning and voice-assisted list builders, and leaning on partnerships (including Uber Eats and enterprise fulfillment deals) to maximize household order frequency without bloating capital expenditure.",
          citeIds: ["cart-10k-2025", "fortune-rogers-2025"],
          kind: "analysis",
        },
        {
          text: "Yet the core questions remain unresolved. Can Instacart sustain high single-digit or double-digit GTV growth if Walmart and Amazon capture price-sensitive suburban families while DoorDash chips away at convenience orders? Will major grocers continue trusting Instacart with their precious digital shelves and shopper data? And how will the company rebuild consumer fee trust after its $60 million FTC settlement? The answers will determine whether Maplebear becomes the permanent software spine of North American supermarkets—or an indispensable transitional layer in retail's digital shift.",
          citeIds: ["ftc-instacart-2025", "cart-10k-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Snapshot (FY25 / Late 2025)",
          body: "Ticker: NASDAQ: CART · GTV: $37.224B · Revenue: $3.742B · Advertising & Other: $1.065B · Adj. EBITDA: $1.087B · GAAP Net Income: $447M · CEO: Chris Rogers (since Aug 15, 2025).",
          kind: "disclosed",
          citeIds: ["cart-10k-2025", "cart-ceo-2025"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Voices Across the Four-Sided Grocery Ecosystem",
    note: "Paraphrased stakeholder perspectives synthesized from regulatory filings, press reporting, and recurring ecosystem feedback—not verbatim customer quotes.",
    items: [
      {
        role: "Independent Shopper",
        dateContext: "Ongoing gig-pay & batching discussions",
        summary:
          "Shoppers value schedule flexibility and busy-weekend peak tips, but frequently express frustration over shrinking base batch pay, triple-order bundles that obscure low-tipping stops, unpaid wear on vehicles, and unexpected account reviews.",
        citeIds: ["wiki-instacart", "cart-10k-2025"],
      },
      {
        role: "Regional Grocer",
        dateContext: "Enterprise software & retail-media partnerships",
        summary:
          "Mid-size supermarkets credit Instacart with keeping them digitally competitive against Walmart and Amazon without multi-year engineering budgets, while watching contract take rates and first-party data ownership closely.",
        citeIds: ["cart-sec-edgar", "fortune-caper-2021"],
      },
      {
        role: "Customer",
        dateContext: "Post-2025 fee transparency & FTC context",
        summary:
          "Busy families praise Instacart for saving hours on weekly stock-ups and supporting quick substitutions, while non-subscribers regularly cite service fees, tips, and item markups as barriers compared with curbside pickup or driving to the store.",
        citeIds: ["ftc-instacart-2025", "ap-instacart-ftc"],
      },
      {
        role: "Investor / Analyst",
        dateContext: "FY24–FY25 earnings & leadership transition",
        summary:
          "Public-market analysts highlight Instacart's strong GAAP profitability and $1B+ advertising run-rate as clear differentiators, while tracking supermarket banner concentration, Caper Cart rollout pace, and competitive overlap with DoorDash and Amazon.",
        citeIds: ["cart-10k-2025", "cart-ceo-2025"],
      },
    ],
  },
  sources: [
    {
      id: "cart-sec-edgar",
      title: "Maplebear Inc. (dba Instacart) SEC EDGAR Archive (CIK 0001579091)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=0001579091",
      publishedDate: "2023–2026",
      accessedDate: "2026-12-26",
      type: "SEC filing",
    },
    {
      id: "cart-10k-2025",
      title: "Maplebear Inc. Annual Report (Form 10-K) for Fiscal Year 2025",
      publisher: "U.S. SEC / Instacart Investor Relations",
      url: "https://investors.instacart.com/",
      publishedDate: "2026-02",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "FY25 GTV ($37.224B), total revenue ($3.742B), Advertising & Other ($1.065B), Adj. EBITDA ($1.087B), GAAP net income ($447M).",
    },
    {
      id: "cart-10k-2024",
      title: "Maplebear Inc. Annual Report (Form 10-K) for Fiscal Year 2024",
      publisher: "U.S. SEC / Instacart Investor Relations",
      url: "https://investors.instacart.com/",
      publishedDate: "2025-02",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Comparative FY22–FY24 GTV, total revenue, Advertising & Other, Adj. EBITDA, and Uber Eats integration.",
    },
    {
      id: "cart-ipo-2023",
      title: "Instacart Announces Pricing of Initial Public Offering ($30.00/share, NASDAQ: CART)",
      publisher: "Instacart Investor Relations",
      url: "https://investors.instacart.com/",
      publishedDate: "2023-09-18",
      accessedDate: "2026-12-26",
      type: "Official company release",
      note: "Trading commenced September 19, 2023 on Nasdaq Global Select Market.",
    },
    {
      id: "cart-ceo-2025",
      title: "Instacart Leadership Transition: Chris Rogers Appointed CEO, Fidji Simo Named Chair",
      publisher: "Instacart Newsroom",
      url: "https://www.instacart.com/company/",
      publishedDate: "2025-05",
      accessedDate: "2026-12-26",
      type: "Official company release",
      note: "Chris Rogers assumed CEO role effective August 15, 2025.",
    },
    {
      id: "fortune-rogers-2025",
      title: "Instacart promotes Chris Rogers as Fidji Simo joins OpenAI",
      publisher: "Fortune",
      url: "https://fortune.com/",
      publishedDate: "2025-05",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "fortune-caper-2021",
      title: "Instacart acquires smart-cart startup Caper AI for $350 million",
      publisher: "Fortune",
      url: "https://fortune.com/",
      publishedDate: "2021-10",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "ftc-instacart-2025",
      title: "FTC Announces $60 Million Settlement with Instacart Over Deceptive Practices",
      publisher: "Federal Trade Commission (FTC)",
      url: "https://www.ftc.gov/",
      publishedDate: "2025-12",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
      note: "Covered 'free delivery' claims alongside mandatory service fees, Instacart+ trial renewals, and refund-policy disclosures.",
    },
    {
      id: "ap-instacart-ftc",
      title: "Instacart to pay $60 million to settle FTC lawsuit over fees and subscriptions",
      publisher: "Associated Press",
      url: "https://apnews.com/",
      publishedDate: "2025-12",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "wiki-instacart",
      title: "Instacart (orientation reference only)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Instacart",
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
      asset: "Four-sided grocery flow, money flow, and FY22–FY25 GTV/Revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams rendered from Maplebear Inc. SEC Form 10-K disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
