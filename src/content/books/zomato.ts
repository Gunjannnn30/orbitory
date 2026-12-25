import type { CompanyBook } from "../types";

export const zomatoBook: CompanyBook = {
  slug: "zomato",
  name: "Zomato",
  editionNumber: "Story 01",
  subtitle: "From scanned office menus in Delhi to Eternal's multi-vertical local commerce group",
  parentRelationship:
    "Consumer brand operated by Eternal Limited (formerly Zomato Limited; corporate rename effective March 20, 2025; NSE/BSE ticker changed from ZOMATO to ETERNAL on April 9, 2025). The Zomato app retains its brand name alongside Blinkit, District, and Hyperpure.",
  currentStatus: "Publicly listed parent (NSE/BSE: ETERNAL) · profitable in FY24 and FY25",
  founded: "July 2008 (as Foodiebay; rebranded Zomato in 2010)",
  founders: ["Deepinder Goyal", "Pankaj Chaddah"],
  headquarters: "Gurugram, Haryana, India",
  geographies:
    "Primarily India (food delivery, Blinkit quick commerce, District going-out, Hyperpure B2B supplies), after exiting most international food delivery markets.",
  primaryOffering:
    "Online food ordering and restaurant discovery app; sister businesses under Eternal include Blinkit (10-minute grocery/quick commerce), Hyperpure (B2B restaurant supplies), and District (dining-out and entertainment ticketing).",
  oneMinuteSummary:
    "Zomato began inside a consulting office when two colleagues scanned paper takeout menus so coworkers could stop queueing by the pantry binder. It turned restaurant discovery into a national food delivery marketplace, survived brutal price wars, bought Uber Eats' Indian operations in 2020, listed in July 2021, acquired Blinkit in 2022 and Paytm's entertainment ticketing business in 2024, and renamed its parent company Eternal Limited in 2025 to reflect a four-business local commerce group.",
  readingTimeMinutes: 28,
  visual: {
    orbitIndex: 1,
    orbitRadius: 9.5,
    planetSize: 1.38,
    orbitSpeed: 0.045,
    startAngle: 0.25,
    color: "#e23744",
    secondaryColor: "#7c1d26",
    tagline: "Menu scans that evolved into Eternal's four-engine local commerce empire.",
    regionLabel: "India",
    foundingYear: 2008,
    parentNote: "Parent renamed Eternal Ltd. (2025)",
  },
  flowDiagram: {
    title: "How a Zomato order moves across a three-sided marketplace",
    caption:
      "Orbitory-created original diagram explaining the customer, platform, merchant, and delivery-partner workflow.",
    nodes: [
      {
        role: "Customer",
        summary: "Searches restaurants, dishes, ratings, and estimated arrival time.",
        steps: [
          "Opens Zomato app (or uses Zomato Gold perks)",
          "Selects meal, pays via UPI, card, wallet, or cash on delivery",
          "Tracks preparation and live courier map until handover",
        ],
      },
      {
        role: "Platform",
        summary: "Matches demand, pricing, restaurant prep estimates, and routing.",
        steps: [
          "Ranks restaurants via relevance, distance, reliability, and sponsored ads",
          "Predicts kitchen preparation time to reduce rider waiting",
          "Calculates fees, discounts, and batches/assigns the nearest courier",
        ],
      },
      {
        role: "Merchant",
        summary: "Prepares food and manages menus, packaging, and sponsored visibility.",
        steps: [
          "Receives ticket on restaurant partner app and accepts order",
          "Prepares and seals meal; marks order ready for pickup",
          "May purchase ingredients via Hyperpure (Eternal's B2B supply arm)",
        ],
      },
      {
        role: "Courier",
        summary: "Independent delivery partner completing pickup-to-doorstep fulfillment.",
        steps: [
          "Accepts dispatch request showing payout and route distance",
          "Picks up sealed order and confirms handoff",
          "Delivers to customer doorstep and receives per-order + incentive payout",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside a Zomato order",
    caption:
      "Orbitory-created original conceptual diagram. Exact commission percentages vary by restaurant, city, and contract — no single universal rate is assumed.",
    steps: [
      {
        actor: "Customer",
        action: "Pays checkout total",
        detail:
          "Menu item prices + packaging/taxes + delivery & platform fees − promotional discounts (or Gold waivers).",
      },
      {
        actor: "Zomato (Platform)",
        action: "Retains platform revenue",
        detail:
          "Commission from restaurant, delivery/platform fees, restaurant advertising spend, and Zomato Gold membership revenue.",
      },
      {
        actor: "Merchant (Restaurant)",
        action: "Receives net food payout",
        detail:
          "Menu value minus platform commission, applicable taxes, ad spends, and restaurant-funded discounts.",
      },
      {
        actor: "Courier (Delivery partner)",
        action: "Receives fulfillment payout",
        detail:
          "Base delivery fee, distance pay, surge/rain incentives, and 100% of customer tips where applicable.",
      },
    ],
    definitionsNote:
      "Note: Gross Order Value (GOV) is total order value placed on the app. Net Order Value (NOV) — introduced in Eternal's FY25 reporting — adjusts GOV for restaurant- and platform-funded discounts. Revenue from operations is only what Eternal recognizes as its own top line (including Hyperpure B2B sales, which are principal inventory revenue rather than marketplace commissions).",
  },
  timeline: [
    {
      date: "2008-07",
      title: "Foodiebay launched in Delhi NCR",
      summary:
        "Deepinder Goyal and Pankaj Chaddah scanned paper restaurant menus at Bain & Company onto an internal intranet page so colleagues could browse lunch options without queuing. Traffic surged enough to take the site public across Delhi NCR.",
      category: "Origin",
      citeIds: ["nyu-stern-zomato", "eternal-ar25"],
    },
    {
      date: "2010-11",
      title: "Rebranded from Foodiebay to Zomato",
      summary:
        "Renamed to sidestep potential trademark conflict with eBay and establish an independent brand as the directory expanded beyond Delhi into Mumbai, Kolkata, Bengaluru, and other Indian cities.",
      category: "Product",
      citeIds: ["wiki-zomato", "nyu-stern-zomato"],
    },
    {
      date: "2015-01",
      title: "Acquired Urbanspoon to jump-start global reach",
      summary:
        "Bought U.S.-based restaurant discovery platform Urbanspoon (reported ~$52 million deal following a $60 million funding round) to enter the United States, Canada, and Australia — initiating an ambitious international push.",
      category: "Acquisition",
      citeIds: ["techcrunch-urbanspoon-2015", "vccircle-urbanspoon-2015"],
    },
    {
      date: "2015",
      title: "Pivot from discovery ads into online food ordering",
      summary:
        "Entered transaction-based food ordering in India to avoid being disintermediated by emerging delivery-first apps like Swiggy, fundamentally shifting Zomato from a lightweight media directory into real-world logistics.",
      category: "Product",
      citeIds: ["nyu-stern-zomato"],
    },
    {
      date: "2017",
      title: "Acquired Runnr to build fleet technology",
      summary:
        "Took a controlling stake in hyperlocal logistics startup Runnr (formerly Roadrunnr) to bring delivery routing, rider dispatch, and fulfillment capabilities in-house rather than relying purely on third-party fleets.",
      category: "Acquisition",
      citeIds: ["nyu-stern-zomato", "wiki-zomato"],
    },
    {
      date: "2018–2019",
      title: "Hyperpure B2B restaurant supply launch & scale",
      summary:
        "Built a farm-to-kitchen wholesale supply business delivering fresh produce, dairy, poultry, and packaging directly to restaurants — strengthening merchant ties and improving ingredient consistency.",
      category: "Product",
      citeIds: ["eternal-ar25"],
    },
    {
      date: "2020-01",
      title: "Acquired Uber Eats' India business",
      summary:
        "Bought Uber Eats India in an all-stock deal giving Uber a 9.99% stake in Zomato, consolidating a cash-burning three-player subsidy war into primarily a two-horse race between Zomato and Swiggy just before COVID-19 hit.",
      category: "Acquisition",
      citeIds: ["uber-zomato-2020", "et-zomato-ubereats"],
    },
    {
      date: "2021-07",
      title: "Landmark INR 9,375 crore Indian tech IPO",
      summary:
        "Listed on NSE and BSE in July 2021 in one of India's first major consumer-internet startup IPOs, setting a public-market precedent for loss-making high-growth tech platforms in India.",
      category: "Funding & Listing",
      citeIds: ["nyu-stern-zomato", "eternal-ar25", "mcapital-zomato-ipo"],
    },
    {
      date: "2022-04",
      title: "CCI orders Director General probe after NRAI complaint",
      summary:
        "Following the July 2021 complaint from the National Restaurant Association of India, the Competition Commission of India found a prima facie case and directed its investigative arm to examine commissions, exclusivity, bundling, and price parity at Zomato and Swiggy.",
      category: "Regulation & Labor",
      citeIds: ["cci-nrai-2022", "brics-cci-report"],
    },
    {
      date: "2022-08",
      title: "Completed Blinkit acquisition (INR 4,447 crore)",
      summary:
        "Closed the all-stock acquisition of quick-commerce platform Blinkit (formerly Grofers), betting heavily on 10-minute neighborhood dark-store delivery alongside restaurant meals.",
      category: "Acquisition",
      citeIds: ["et-blinkit-2022", "eternal-ar25"],
    },
    {
      date: "2023-01",
      title: "Discontinued Zomato Instant 10-minute food delivery",
      summary:
        "Shut down its 2022 pilot of hyperlocal 'finishing stations' for 10-minute cooked meals after facing unit-economics hurdles and mixed customer traction, refocusing rapid-delivery capital on Blinkit groceries.",
      category: "Crisis & Exit",
      citeIds: ["et-instant-2023"],
    },
    {
      date: "2024",
      title: "First full profitable fiscal year (FY24)",
      summary:
        "Turned around a FY23 net loss of INR 971 crore into consolidated FY24 Profit After Tax of INR 351 crore on INR 12,114 crore revenue from operations.",
      category: "Funding & Listing",
      citeIds: ["eternal-ar25"],
    },
    {
      date: "2024-08",
      title: "Acquired Paytm's entertainment ticketing business (INR 2,048 Cr)",
      summary:
        "Bought Paytm Insider and TicketNew to anchor its new going-out super-app, District, combining dining-out discovery, movie tickets, sports, and live concerts.",
      category: "Acquisition",
      citeIds: ["bs-paytm-district-2024", "eternal-ar25"],
    },
    {
      date: "2025-03",
      title: "Parent renamed Eternal Limited; FY25 profits climb",
      summary:
        "Board approved renaming Zomato Limited to Eternal Limited on Feb 6, 2025; MCA effective Mar 20, 2025; NSE/BSE ticker became ETERNAL on Apr 9, 2025. FY25 closed with INR 20,243 Cr revenue, INR 527 Cr PAT, and 1,301+ Blinkit dark stores.",
      category: "Market",
      citeIds: ["nse-eternal-rename", "et-eternal-rename", "eternal-ar25"],
    },
  ],
  growthSeries: {
    title: "Eternal (formerly Zomato) consolidated revenue & B2C GOV (FY22–FY25)",
    subtitle: "Indian fiscal years ending March 31 · All figures in INR crore",
    currency: "INR crore",
    unit: "crore",
    periodNote:
      "FY22 (Apr 2021–Mar 2022) through FY25 (Apr 2024–Mar 2025). Blinkit consolidated starting August 10, 2022 (partial FY23). Paytm ticketing consolidated in FY25.",
    sourceNote: "Eternal Limited FY25 Annual Report & prior Zomato Annual Reports (consolidated disclosures).",
    citeIds: ["eternal-ar25"],
    primaryLabel: "B2C Gross Order Value (INR Cr)",
    primaryPoints: [
      { period: "FY22", value: 21297 },
      { period: "FY23", value: 32308 },
      { period: "FY24", value: 47918 },
      { period: "FY25", value: 74715 },
    ],
    secondaryLabel: "Revenue from operations (INR Cr)",
    secondaryPoints: [
      { period: "FY22", value: 4109 },
      { period: "FY23", value: 7079 },
      { period: "FY24", value: 12114 },
      { period: "FY25", value: 20243 },
    ],
    caveat:
      "Important: FY23 includes Blinkit only after August 10, 2022, so the FY22→FY23 jump reflects both organic growth and an acquisition. Hyperpure B2B revenue (INR 6,196 Cr in FY25) is included inside Revenue from operations even though it is not B2C GOV. Statutory PAT swung from INR (1,222) Cr (FY22) → INR (971) Cr (FY23) → INR +351 Cr (FY24) → INR +527 Cr (FY25). Do not compare INR fiscal-year bars directly with USD calendar-year peers.",
  },
  strategicBets: [
    {
      title: "Build discovery content before delivery logistics",
      when: "2008–2014",
      bet: "Send local ground teams into cities to photograph and digitize paper restaurant menus, reviews, coordinates, and opening hours years before touching food transport.",
      whyItMadeSense:
        "Catalog data had near-zero marginal distribution cost, compounded organic SEO traffic, and built daily consumer dining habit at far lower capital burn than managing a vehicle fleet.",
      outcome:
        "Zomato became India's default restaurant search destination, granting it a much lower customer-acquisition cost when it later pivoted into online food ordering in 2015.",
      tradeoff:
        "When Swiggy pioneered dedicated last-mile delivery logistics in August 2014, Zomato was caught flat-footed on reliability and had to buy Runnr (2017) and rebuild operationally to catch up.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["nyu-stern-zomato"],
    },
    {
      title: "Acquire Urbanspoon for global reach — then retreat to focus on India",
      when: "2015–2020",
      bet: "Spend a reported ~$52 million to buy Urbanspoon and push Zomato listings and ordering into more than two dozen countries across North America, Europe, Middle East, and Oceania.",
      whyItMadeSense:
        "Early venture investors prized global TAM and network effects in restaurant discovery, and Urbanspoon offered instant traffic in mature English-speaking markets.",
      outcome:
        "The international advertising moat failed to translate into winning delivery share against entrenched incumbents like DoorDash, Uber Eats, and Deliveroo, leading to phased retreats back toward India.",
      tradeoff:
        "Millions of dollars and years of leadership bandwidth were absorbed before management concentrated decisively on its home market.",
      analysisLabel: "Mixed outcome",
      citeIds: ["techcrunch-urbanspoon-2015", "vccircle-urbanspoon-2015", "nyu-stern-zomato"],
    },
    {
      title: "Buy Uber Eats India instead of out-burning it",
      when: "January 2020",
      bet: "Issue a 9.99% equity stake to Uber in exchange for absorbing Uber Eats' Indian restaurant network, customers, and courier relationships.",
      whyItMadeSense:
        "Three heavily capitalized platforms were simultaneously subsidizing meals to buy market share; consolidating one major rival structurally lifted take rates and reduced discount burn.",
      outcome:
        "Turned India's food delivery industry into an effective duopoly (Zomato and Swiggy) weeks before COVID-19 triggered a permanent surge in online ordering.",
      tradeoff:
        "Permanent equity dilution for existing shareholders and heightened regulatory attention from the Competition Commission of India over duopoly market concentration.",
      analysisLabel: "Observed outcome",
      citeIds: ["uber-zomato-2020", "et-zomato-ubereats", "cci-nrai-2022"],
    },
    {
      title: "Double down on Blinkit quick commerce",
      when: "August 2022 onward",
      bet: "Acquire Blinkit (formerly Grofers) for INR 4,447 crore in stock and fund aggressive neighborhood dark-store rollouts across top Indian metros and emerging cities.",
      whyItMadeSense:
        "High-frequency grocery, produce, and essentials orders unlock a far larger total retail market than restaurant dining alone while reusing dense urban two-wheeler courier logic.",
      outcome:
        "By FY25, Blinkit reached INR 28,273 crore GOV, 1,301+ dark stores, and 10.2 million monthly transacting customers — becoming Eternal's headline growth engine.",
      tradeoff:
        "Opening 775 net new stores in FY25 compressed near-term margins, intensified competition against Swiggy Instamart, Zepto, Amazon, and Flipkart, and sparked public debate over 10-minute delivery safety.",
      analysisLabel: "Mixed outcome",
      citeIds: ["et-blinkit-2022", "eternal-ar25"],
    },
    {
      title: "Build the 'going-out' pillar via Paytm ticketing and District",
      when: "August 2024 onward",
      bet: "Pay INR 2,048 crore to acquire Paytm's entertainment ticketing business (Insider and TicketNew) and unify movies, live events, and dining-out inside a dedicated standalone app called District.",
      whyItMadeSense:
        "Indian urban consumers spend heavily outside the home as well as ordering in; owning live events and table discovery creates a high-margin advertising and convenience-fee flywheel alongside food delivery.",
      outcome:
        "Going-out (District) generated ~INR 7,796 crore in FY25 GOV, positioning Eternal across both in-home and out-of-home lifestyle occasions.",
      tradeoff:
        "Running a separate consumer app increases marketing spend and requires winning user habit away from entrenched ticketing incumbents like BookMyShow — without yet disclosing standalone District maturity timelines.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["bs-paytm-district-2024", "eternal-ar25"],
    },
    {
      title: "Rename the parent company Eternal while keeping separate apps",
      when: "February–April 2025",
      bet: "Separate corporate holding identity (Eternal Limited, ticker ETERNAL) from consumer-facing brands (Zomato, Blinkit, District, Hyperpure).",
      whyItMadeSense:
        "As Blinkit and Hyperpure approached or exceeded core food delivery in growth importance, keeping a single-vertical corporate name obscured the reality of a four-engine local commerce group.",
      outcome:
        "Cleanly communicated multi-vertical capital allocation to public investors while preserving strong consumer brand equity inside each focused app.",
      tradeoff:
        "Temporary confusion among retail investors and casual observers still searching NSE/BSE for 'Zomato', plus higher multi-brand maintenance overhead than a single unified super-app.",
      analysisLabel: "Observed outcome",
      citeIds: ["nse-eternal-rename", "et-eternal-rename"],
    },
  ],
  criticisms: [
    {
      theme: "Restaurant commissions, exclusivity, price parity & data masking",
      period: "Both",
      summary:
        "Following the National Restaurant Association of India's July 2021 complaint, the CCI ordered a Director General investigation in April 2022. The DG's subsequent confidential probe report — circulated to parties and widely covered in the press — flagged exclusivity incentives (such as lower commissions tied to exclusive listings), price-parity monitoring, coerced bundling of discovery with delivery, and masking of direct customer data.",
      companyResponse:
        "Eternal/Zomato has maintained that its commercial terms reflect logistics, technology, and demand-generation costs, that restaurants remain free to participate selectively in promotions and choose pricing strategies, and that it cooperates with CCI proceedings.",
      citeIds: ["cci-nrai-2022", "brics-cci-report"],
    },
    {
      theme: "Gig worker payouts, algorithmic management & 10-minute delivery safety",
      period: "Ongoing",
      summary:
        "Indian delivery worker unions, protests, and public-interest petitions have repeatedly criticized low per-order base payouts, rising fuel and vehicle costs, extreme summer heat and monsoon exposure, rating penalties, and perceived road-safety pressure stemming from rapid-delivery marketing promises.",
      companyResponse:
        "Zomato and Blinkit have publicly stated that delivery partners are not penalized for riding safely or arriving late, that sub-10-minute Blinkit ETAs result from dense neighborhood dark stores (short distances) rather than speeding, and that partners receive insurance and rest-point initiatives.",
      citeIds: ["indianexpress-gig-2024", "bhrrc-gig-india"],
    },
    {
      theme: "Customer checkout 'fee creep' and menu-price inflation",
      period: "Ongoing",
      summary:
        "Urban diners increasingly note rising restaurant menu markups on delivery apps alongside stacked packaging charges, surge/rain fees, and incremental platform fees — even when paying for Zomato Gold memberships intended to waive delivery charges.",
      companyResponse:
        "The company notes that platform fees help fund technology reliability and sustainable unit economics, while Zomato Gold still saves frequent subscribers substantially on eligible delivery fees and dining bills.",
      citeIds: ["cci-nrai-2022"],
    },
    {
      theme: "Costly international detours and short-lived experiments",
      period: "Historic",
      summary:
        "Critics argue Zomato's 2010s push into more than two dozen countries (including the Urbanspoon acquisition) and experiments like Zomato Instant (10-minute cooked food stations shut down in January 2023) burned significant shareholder capital before management narrowed its strategic focus.",
      companyResponse:
        "Leadership has framed disciplined exits and quick shutdowns of underperforming pilots as necessary iteration rather than sunk-cost persistence — freeing capital for profitable India food delivery and Blinkit.",
      citeIds: ["techcrunch-urbanspoon-2015", "et-instant-2023", "eternal-ar25"],
    },
    {
      theme: "Dark-store real-estate economics and retail disruption",
      period: "Ongoing",
      summary:
        "Neighborhood mom-and-pop grocers (kirana stores) and trade associations have raised concerns that venture-subsidized quick-commerce dark stores distort local retail pricing, while public investors debate how durable Blinkit margins will remain once aggressive store expansion slows.",
      companyResponse:
        "Eternal emphasizes that Blinkit serves convenience top-up demand, partners with local suppliers and brands, and expands customer choice across urban India while building toward sustainable store-level profitability.",
      citeIds: ["eternal-ar25"],
    },
  ],
  metricsChapter: [
    {
      term: "B2C Gross Order Value (GOV)",
      shortLabel: "GOV",
      plainDefinition:
        "Total checkout value of consumer orders placed across Eternal's B2C platforms (Zomato food delivery, Blinkit quick commerce, and District going-out) before deducting platform revenue share.",
      formula: "Sum of completed consumer order values (including defined taxes/charges per Eternal convention)",
      workedExample: "Illustrative: 100 orders at an average basket of INR 450 = INR 45,000 GOV.",
      decisionUse: "Tracks overall consumer demand and segment mix regardless of accounting changes.",
      caveat: "GOV is NOT company revenue. High GOV can still lose money if delivery subsidies exceed take rate.",
      companyObservedValue:
        "INR 74,715 crore total (Food delivery: INR 38,646 Cr · Blinkit: INR 28,273 Cr · Going-out: INR 7,796 Cr)",
      companyObservedPeriod: "FY25 (year ended Mar 31, 2025)",
      valueStatus: "Disclosed",
      citeIds: ["eternal-ar25"],
    },
    {
      term: "Net Order Value (NOV)",
      shortLabel: "NOV",
      plainDefinition:
        "Eternal's FY25 disclosure adjusting GOV for discounts funded by restaurants or the platform to reflect actual net customer outlay.",
      formula: "GOV − eligible platform/merchant discounts (per Eternal reporting definition)",
      workedExample: "Illustrative: INR 45,000 GOV − INR 5,000 discounts = INR 40,000 NOV.",
      decisionUse: "Prevents artificial inflation of order volume when deep coupons mask weaker organic willingness to pay.",
      caveat: "Company-specific metric; never compare Eternal NOV directly against another platform's unadjusted GOV.",
      companyObservedValue: "INR 61,852 crore (B2C NOV)",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["eternal-ar25"],
    },
    {
      term: "Revenue from Operations & Hyperpure Revenue",
      shortLabel: "Revenue",
      plainDefinition:
        "Money Eternal recognizes on its statutory income statement: marketplace commissions, customer fees, advertising revenue, subscriptions, and Hyperpure wholesale sales.",
      formula: "Per Ind AS accounting standards (net agent fees + principal inventory sales)",
      workedExample:
        "Illustrative: On an INR 500 food order, a 20% commission plus INR 30 fees yields INR 130 revenue, whereas an INR 500 Hyperpure invoice counts the full INR 500 as revenue.",
      decisionUse: "Measures top-line business scale available to cover operating and expansion expenses.",
      caveat: "Because Hyperpure (INR 6,196 Cr in FY25) counts full wholesale invoice values, consolidated revenue rises faster than commission-only peers.",
      companyObservedValue: "INR 20,243 crore (Adjusted revenue: INR 21,581 Cr · Hyperpure: INR 6,196 Cr)",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["eternal-ar25"],
    },
    {
      term: "Adjusted EBITDA vs. Reported EBITDA",
      shortLabel: "Adj. EBITDA",
      plainDefinition:
        "Management's operating profit indicator before depreciation, amortization, taxes, and non-cash items like stock-based compensation (ESOPs), shown alongside statutory EBITDA.",
      formula: "Operating profit + non-cash / excluded items per management reconciliation",
      workedExample:
        "Illustrative: If INR 10,000 revenue incurs INR 8,500 fulfillment/ops/marketing costs, Adj. EBITDA = INR 1,500 (15%).",
      decisionUse: "Shows core operational trajectory across mature food delivery and newly opened dark stores.",
      caveat: "ESOP dilution is a real economic cost to shareholders; always read Adjusted EBITDA beside statutory EBITDA and PAT.",
      companyObservedValue: "INR 1,079 crore Adj. EBITDA (Reported EBITDA: INR 637 Cr · FY24 Adj. EBITDA: INR 372 Cr)",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["eternal-ar25"],
    },
    {
      term: "Profit After Tax (PAT)",
      shortLabel: "PAT",
      plainDefinition:
        "Bottom-line statutory net profit remaining after all operating costs, ESOP expenses, depreciation, leases, finance costs, and taxes.",
      formula: "Total income − total expenses − tax provision",
      workedExample: "Illustrative: Turning a INR 971 Cr loss into INR 351 Cr profit represents a INR 1,322 Cr annual earnings swing.",
      decisionUse: "Ultimate test of whether a multi-vertical platform funds itself under GAAP/Ind AS rules.",
      caveat: "Includes interest earned on cash reserves (other income), so inspect core operating profits separately.",
      companyObservedValue: "INR 527 crore (FY24: INR 351 Cr · FY23: loss of INR 971 Cr)",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["eternal-ar25"],
    },
    {
      term: "Blinkit Monthly Transacting Customers (MTC) & Dark Stores",
      shortLabel: "Quick commerce",
      plainDefinition:
        "Unique customer accounts completing at least one Blinkit order per average month, paired with the physical dark-store count powering sub-15-minute fulfillment.",
      formula: "Distinct ordering customer IDs within a month · operational fulfillment pods at period end",
      workedExample: "Illustrative: 10.2M accounts ordering 4×/month would imply ~40.8M monthly orders.",
      decisionUse: "Measures active habit formation and physical capital footprint inside quick commerce.",
      caveat: "Store count alone does not prove orders-per-store-per-day profitability; newly opened stores typically dilute margins initially.",
      companyObservedValue: "10.2 million MTC · 1,301+ dark stores (775 net new in FY25)",
      companyObservedPeriod: "FY25",
      valueStatus: "Disclosed",
      citeIds: ["eternal-ar25"],
    },
    {
      term: "Food Delivery Adjusted Revenue & Margin % of GOV",
      shortLabel: "Food margin",
      plainDefinition:
        "Segment-level adjusted revenue and Adjusted EBITDA expressed as a percentage of Food Delivery GOV — a clean barometer of mature marketplace economics.",
      formula: "Segment Adjusted EBITDA ÷ Segment GOV",
      workedExample: "Illustrative: 3.9% of INR 38,646 Cr GOV implies ~INR 1,507 Cr annualized segment Adjusted EBITDA (rounded).",
      decisionUse: "Tests whether the mature food-delivery core generates cash to bankroll newer verticals.",
      caveat: "Definitions of 'Adjusted Revenue' add back certain customer-paid delivery charges and differ from statutory line items.",
      companyObservedValue: "INR 9,418 Cr Adj. revenue · ~3.9% Adj. EBITDA margin of GOV",
      companyObservedPeriod: "FY25",
      valueStatus: "Calculated",
      citeIds: ["eternal-ar25"],
    },
    {
      term: "CAC, LTV, Cohort Retention & Order-Level Contribution",
      shortLabel: "Internal unit econ",
      plainDefinition:
        "Customer Acquisition Cost (spend to win one new buyer), Lifetime Value (cumulative contribution profit during tenure), multi-year cohort retention curves, and exact per-order refund/on-time rates.",
      formula: "CAC = acquisition spend ÷ new buyers · LTV = avg. contribution/order × order freq × tenure",
      workedExample:
        "Illustrative: Spending INR 400 to acquire a customer generating INR 50 contribution per order breaks even after 8 orders.",
      decisionUse: "Prevents unprofitable discount wars by checking marketing payback speed.",
      caveat: "Exact CAC, LTV, city-tier retention curves, refund percentages, and rider utilization rates are NOT publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The menu directory that became India's local commerce giant",
      lead: "If you open the Zomato app in an Indian city today, you are looking at one flagship brand inside Eternal Limited — a publicly traded group spanning restaurant delivery, 10-minute grocery dark stores, wholesale kitchen supplies, and dining-out ticketing.",
      paragraphs: [
        {
          text: "Zomato is a three-sided marketplace — meaning it must keep hungry customers, independent restaurants, and delivery couriers balanced simultaneously. Unlike a traditional software product that ships code once and serves each extra user at near-zero cost, every Zomato order triggers physical cooking, packaging, street routing, and doorstep transport across congested urban roads.",
          kind: "analysis",
        },
        {
          text: "Following board approval on February 6, 2025, Ministry of Corporate Affairs clearance on March 20, 2025, and an NSE/BSE ticker switch on April 9, 2025, Zomato Limited officially became Eternal Limited (ticker: ETERNAL). Crucially, all four consumer-facing businesses — Zomato, Blinkit, Hyperpure, and District — kept their own brand names so diners, shoppers, and kitchen buyers experienced zero disruption.",
          citeIds: ["nse-eternal-rename", "et-eternal-rename"],
          kind: "disclosed",
        },
        {
          text: "Why does Zomato matter so much to students of product management and business strategy? Because it illustrates how a team can build an enduring consumer habit — free content and restaurant discovery — years before mastering complex real-world logistics, and then recycle profits from its maturing core (food delivery) into a much larger retail adjacency (quick commerce).",
          kind: "analysis",
        },
        {
          text: "By FY25 (year ended March 31, 2025), Eternal stood out globally among post-pandemic local-commerce peers: it posted INR 74,715 crore in B2C Gross Order Value, INR 20,243 crore in consolidated revenue from operations, INR 1,079 crore in Adjusted EBITDA, and INR 527 crore in statutory Profit After Tax — funding 775 net new Blinkit dark stores while staying profitable at the bottom line.",
          citeIds: ["eternal-ar25"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Key distinction: Brand name vs. corporate parent",
          body: "When checking stock quotes, annual reports, or NSE/BSE filings after April 9, 2025, look under Eternal Limited (ticker: ETERNAL). The crimson food-delivery app on your phone is still called Zomato, alongside separate apps for Blinkit (groceries) and District (going out).",
          kind: "disclosed",
          citeIds: ["nse-eternal-rename", "et-eternal-rename"],
        },
        {
          title: "Why three-sided marketplaces are harder than SaaS",
          body: "If a SaaS app doubles its users, it spins up more cloud servers. If a food delivery platform doubles orders in one neighborhood during Friday monsoon rain, it needs double the kitchen stove capacity, double the active riders in ponchos, and precise prep-time predictions — or wait times spiral immediately.",
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "A crowded pantry binder at Bain & Company",
      lead: "In 2008, management consultants Deepinder Goyal and Pankaj Chaddah noticed colleagues queuing every lunch hour in New Delhi just to flip through a frayed paper binder of takeout menus.",
      paragraphs: [
        {
          text: "Rather than drafting a grand master plan for Indian e-commerce, they tackled one tiny, tangible workplace annoyance. They borrowed the pantry folder, scanned every paper menu page by page, uploaded the PDFs onto a simple internal intranet site they called Foodiebay, and shared the link with coworkers. Within days, colleagues were glued to Foodiebay every lunchtime — and employees from neighboring offices started asking how to access it.",
          citeIds: ["nyu-stern-zomato"],
          kind: "reporting",
        },
        {
          text: "Seeing that India lacked reliable, searchable restaurant information online, Goyal and Chaddah opened Foodiebay publicly across Delhi NCR in July 2008 before expanding to Mumbai, Kolkata, and Bengaluru. For its first seven years, Zomato operated essentially as a field-data and advertising company: ground teams literally walked city streets collecting printed menus, photographing dining rooms, verifying opening hours, and pinning map coordinates manually.",
          citeIds: ["nyu-stern-zomato", "eternal-ar25"],
          kind: "reporting",
        },
        {
          text: "In November 2010, Foodiebay rebranded to Zomato to avoid potential trademark conflict with eBay and signal broader ambitions beyond simple listings. Crucially, the business monetized early through restaurant banner and search advertisements — generating steady cash while competitors had not yet figured out online ordering in India.",
          citeIds: ["wiki-zomato", "nyu-stern-zomato"],
          kind: "reporting",
        },
        {
          text: "Those early constraints forged Zomato's lasting advantage. In the late 2000s, Indian neighborhoods often lacked standardized street numbering, smartphones were just arriving, and small restaurants did not use cloud point-of-sale software. Digitizing that messy physical world created deep SEO authority and ground-truth catalog accuracy that became a powerful free demand funnel once transactions finally arrived.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner PM concept: Demand-side wedge",
          body: "A demand-side wedge solves a small, frequent consumer annoyance (like reading lunch menus online) to build traffic cheaply before investing in expensive infrastructure (like owning a fleet of delivery scooters).",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography",
      title: "From listings directory to four-vertical public group",
      lead: "Zomato's journey alternates between audacious expansion, painful identity shifts, disciplined retreats, and three transformative acquisitions.",
      paragraphs: [
        {
          text: "By January 2015, Zomato was flush with venture capital and ambitious globally. It acquired U.S. restaurant discovery platform Urbanspoon in a reported ~$52 million deal (following a $60 million funding round), rapidly planting flags across more than two dozen countries including the United States, Canada, and Australia. Yet international ad listings could not withstand the rise of full-stack transaction apps back home in India.",
          citeIds: ["techcrunch-urbanspoon-2015", "vccircle-urbanspoon-2015", "nyu-stern-zomato"],
          kind: "reporting",
        },
        {
          text: "Entering online food ordering in 2015 forced a painful cultural reset. Content editors knew how to photograph biryani; delivery operators had to forecast kitchen prep times, batch monsoon orders, and keep food hot across snarled traffic. When Bengaluru rival Swiggy pioneered a dedicated courier fleet, Zomato raced to catch up — acquiring hyperlocal logistics startup Runnr in 2017 to take control of routing and delivery supply.",
          citeIds: ["nyu-stern-zomato", "wiki-zomato"],
          kind: "reporting",
        },
        {
          text: "Two turning points cemented Zomato's Indian leadership. First, on January 21, 2020, Zomato bought Uber Eats' Indian operations in an all-stock deal giving Uber a 9.99% equity stake — ending a brutal three-player subsidy war weeks before COVID-19 reshaped home dining. Second, in July 2021, Zomato completed a landmark INR 9,375 crore Indian IPO, becoming one of the country's first consumer-internet unicorns to test public markets.",
          citeIds: ["uber-zomato-2020", "et-zomato-ubereats", "mcapital-zomato-ipo"],
          kind: "disclosed",
        },
        {
          text: "Post-IPO, management moved quickly to own adjacent urban habits — and cut ideas that did not work. In August 2022, Zomato closed its INR 4,447 crore all-stock acquisition of quick-commerce startup Blinkit (formerly Grofers), initially drawing fierce skepticism from public investors. Conversely, when its 2022 pilot of 10-minute cooked meals ('Zomato Instant') struggled economically, management shut it down by January 2023. Then in August 2024, Zomato bought Paytm's entertainment ticketing business for INR 2,048 crore to launch District, while posting full-year statutory profits in both FY24 (INR 351 Cr) and FY25 (INR 527 Cr).",
          citeIds: ["et-blinkit-2022", "et-instant-2023", "bs-paytm-district-2024", "eternal-ar25"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Turning point: Consolidating before COVID-19",
          body: "Acquiring Uber Eats India in January 2020 was timed remarkably well: just two months later, pandemic lockdowns drove millions of Indian households to order online for the first time, landing directly inside a cleaner two-player market (Zomato and Swiggy).",
          kind: "analysis",
          citeIds: ["uber-zomato-2020"],
        },
        {
          title: "What changed in March–April 2025",
          body: "Renaming the holding company Eternal Limited formally recognized that Zomato's future no longer depended on one app. Food delivery generated cash, Blinkit drove hyper-growth, Hyperpure anchored B2B kitchens, and District targeted going-out entertainment.",
          kind: "disclosed",
          citeIds: ["nse-eternal-rename", "eternal-ar25"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Balancing discovery, dispatch, and 10-minute dark stores",
      lead: "Under Eternal, four distinct products reinforce the same urban habit: whenever you want food, groceries, ingredients, or a night out right now, open one of our apps.",
      paragraphs: [
        {
          text: "Inside the core Zomato app, ranking relevance and estimated-time-of-arrival (ETA) accuracy drive daily trust far more than flashy animations. Every minute of ETA drift increases anxiety, support tickets, and cancellations. Zomato blends dish photography, reviews, personalized cuisine carousels, and live GPS rider tracking with Zomato Gold — a paid loyalty subscription that waives eligible delivery fees and bundles dine-in perks to pull occasional diners into a predictable weekly habit.",
          kind: "analysis",
        },
        {
          text: "Blinkit runs a fundamentally different operational machine known as quick commerce. Instead of dispatching a courier to queue inside a crowded public supermarket, Blinkit leases compact neighborhood mini-warehouses called dark stores stocked with thousands of fast-moving groceries, electronics, beauty products, and festive items. Dedicated in-store pickers scan, bag, and hand off orders in a couple of minutes so riders only cover very short radii.",
          citeIds: ["eternal-ar25"],
          kind: "disclosed",
        },
        {
          text: "Behind the consumer screen sits Hyperpure, Eternal's B2B wholesale arm delivering fresh vegetables, poultry, dairy, oils, and takeaway packaging directly to restaurant kitchens — and increasingly supplying quick-commerce partners too. By solving inventory freshness and cost reliability for merchants, Hyperpure lowers spoilage and creates a deeper switching cost than a pure lead-generation marketplace ever could.",
          citeIds: ["eternal-ar25"],
          kind: "disclosed",
        },
        {
          text: "Finally, District extends Eternal into the 'going-out' world: restaurant reservations, dine-in bill payments, movie tickets, concerts, and sporting events built on top of Paytm's acquired ticketing rails. Together, the four verticals turn one urban wallet across India's metros into multiple distinct revenue engines without stuffing every workflow into one cluttered homescreen.",
          citeIds: ["bs-paytm-district-2024", "eternal-ar25"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Dark stores explained simply",
          body: "A dark store looks like a tiny supermarket inside — aisles, chillers, barcode scanners — except there are no walk-in shoppers. Eliminating checkout queues and wide display aisles lets Blinkit pack bags quickly and place dense nodes closer to residential blocks.",
          kind: "analysis",
        },
        {
          title: "Why dispatch algorithms depend on kitchen prep time",
          body: "Sending a courier too early means riders wait unpaid outside a busy kitchen. Sending a courier too late lets fries go soggy on the counter. Accurately predicting both cooking time and traffic delay is the invisible core of food-delivery product craft.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & business model",
      title: "Why order value (GOV) is not company revenue",
      lead: "One of the most common beginner mistakes in marketplace analysis is confusing total checkout spend with company revenue. On Zomato, most of the money pays for the food and the delivery partner.",
      paragraphs: [
        {
          text: "On a standard Zomato food order, the customer pays Gross Order Value (GOV): item menu prices, packaging charges, taxes, and delivery or platform fees minus any discounts. Zomato passes the net food value to the restaurant and pays the courier for fulfillment. What remains is the platform's 'take rate' — built from restaurant commissions, customer fees, Zomato Gold subscriptions, and optional sponsored advertising paid by kitchens competing for top search placement.",
          kind: "analysis",
        },
        {
          text: "Two profitability concepts separate genuine unit economics from vanity growth. Contribution margin asks how much profit stays from a single order after variable costs (courier pay, payment gateway charges, discounts, and refunds) before corporate salaries and tech R&D. Adjusted EBITDA rolls that up across the business before depreciation, taxes, and non-cash stock-based compensation (ESOPs). Always compare Adjusted EBITDA against statutory Profit After Tax (PAT), because ESOP dilution still costs real shareholders.",
          kind: "analysis",
        },
        {
          text: "Eternal's FY25 annual report shows why reading segment disclosures carefully matters. Group B2C GOV hit INR 74,715 crore — split across food delivery (INR 38,646 Cr), Blinkit (INR 28,273 Cr), and going-out/District (INR 7,796 Cr). Newly introduced Net Order Value (NOV), which deducts eligible discounts, stood at INR 61,852 crore. Consolidated revenue from operations reached INR 20,243 crore (INR 21,581 Cr Adjusted Revenue), generating INR 1,079 crore in Adjusted EBITDA (INR 637 Cr reported EBITDA) and INR 527 crore in PAT.",
          citeIds: ["eternal-ar25"],
          kind: "disclosed",
        },
        {
          text: "Watch out for a subtle accounting trap inside Eternal's top line: Hyperpure (INR 6,196 crore revenue in FY25, up ~95% YoY) operates on a principal inventory model. That means when Hyperpure sells INR 100 of tomatoes to a restaurant, Eternal records the entire INR 100 as revenue — whereas on a marketplace food order of INR 100, it records only its fee slice. Never divide total Eternal revenue by B2C GOV and call it a 'restaurant commission rate.'",
          citeIds: ["eternal-ar25"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Principal vs. agent accounting in plain English",
          body: "An agent (marketplace) earns a fee for connecting buyer and seller, so only the fee is revenue. A principal (wholesale distributor like Hyperpure) owns the inventory before selling it, so the whole invoice counts as revenue — inflating headline revenue without matching gross margin.",
          kind: "analysis",
        },
        {
          title: "Why Eternal introduced Net Order Value (NOV) in FY25",
          body: "If a platform slashes menu prices via heavy coupons, GOV can look artificially healthy. Deducting discounts to show NOV (INR 61,852 Cr vs. INR 74,715 Cr GOV in FY25) gives investors a cleaner picture of real net customer spend.",
          kind: "disclosed",
          citeIds: ["eternal-ar25"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets",
      title: "Six bets that defined Zomato's trajectory",
      lead: "Every enduring advantage Eternal holds today began as a controversial trade-off — and not every bet succeeded.",
      paragraphs: [
        {
          text: "Business histories often make winning strategies sound inevitable in hindsight. Reading Zomato honestly means studying its dead ends alongside its breakthroughs: scanning menus cheaply worked brilliantly, Urbanspoon stretched focus too far too early, buying Uber Eats India reset the competitive board, and acquiring Blinkit looked reckless in 2022 before transforming the group by 2025.",
          kind: "analysis",
        },
        {
          text: "Notice also the structural contrast between Eternal and its closest domestic rival, Swiggy. Eternal deliberately kept Zomato, Blinkit, and District as separate consumer apps sharing one corporate balance sheet — betting that specialized, uncluttered interfaces beat one crowded super-app. Both strategies have merits, and the cards below separate what looked logical at decision time from the observed results and ongoing downsides.",
          kind: "analysis",
        },
        {
          text: "Use the analysis labels carefully: 'Observed outcome' highlights verifiable market facts after a move, 'Mixed outcome' flags real upside paired with heavy ongoing cost or exits, and 'Orbitory analysis' marks reasoned product interpretation where causality cannot be proven purely from filings.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "The discipline of killing Zomato Instant",
          body: "Shutting down 10-minute cooked meal stations in January 2023 showed an important product skill: recognizing when a viral launch lacks repeatable unit economics and reallocating engineering and cash to a stronger engine (Blinkit).",
          kind: "reporting",
          citeIds: ["et-instant-2023"],
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Jobs to be done, the flywheel, and hard trade-offs",
      lead: "Orbitory analysis: viewing Zomato and Eternal through customer jobs, marketplace density, and multi-app architecture.",
      paragraphs: [
        {
          text: "Start with the core 'Job to Be Done' — the underlying progress a customer hires the app to accomplish. On Friday night, a working family hires Zomato for 'dependable dinner on the table without cooking, driving, or guessing.' For them, accuracy and hot food outweigh saving INR 20. By contrast, a college student ordering midnight noodles optimizes sharply for final checkout price and coupon clarity. Good marketplace PMs segment those intents instead of serving one flat experience.",
          kind: "analysis",
        },
        {
          text: "Marketplace density creates a self-reinforcing flywheel. More active diners attract more restaurants; better neighborhood selection pulls in more diners; denser orders shrink pickup-to-drop distances so couriers complete more deliveries per hour — raising rider hourly earnings while keeping customer wait times short. Break any single link in that circle (for instance, failing to keep riders active during afternoon lulls) and unit economics deteriorate fast.",
          kind: "analysis",
        },
        {
          text: "The sharpest daily PM tension inside Zomato is monetization versus relevance. Sponsored restaurant ads generate high-margin revenue that helped drive FY24–FY25 profitability. Yet if paid placement pushes slow, poorly rated kitchens above beloved neighborhood favorites, conversion drops, refunds rise, and long-term cohort retention erodes. Protecting organic search trust is essentially protecting the golden goose.",
          kind: "analysis",
        },
        {
          text: "A second classic tension is separate apps (Eternal's Zomato, Blinkit, District) versus one super-app (Swiggy). Dedicated apps stay crisp, faster to open, and deeply tailored to one mission — grabbing coriander in 10 minutes feels different from browsing a weekend concert. The price you pay is cross-sell friction: persuading an existing Zomato user to download and open Blinkit or District takes smart prompts, shared memberships, and crisp habit triggers.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "PM takeaway: Guardrails matter as much as revenue metrics",
          body: "Whenever a PM ships an ad slot or faster ETA badge, pair the revenue goal with guardrail metrics: order cancellation rate, late-delivery %, support-ticket rate, merchant churn, and rider safety complaints.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & challenges",
      title: "The real friction behind urban convenience",
      lead: "Balancing public-shareholder profitability against restaurant margins, gig-worker livelihoods, and consumer fee fatigue remains Eternal's toughest long-term test.",
      paragraphs: [
        {
          text: "Every stakeholder inside a three-sided marketplace pulls in a different direction. Diners want low fees, generous discounts, and exact menu parity with dine-in tables; restaurants want high order volume without heavy commissions, mandatory exclusivity, or losing direct customer relationships; couriers want predictable base earnings, fuel protection, and safe conditions during extreme Indian heat and monsoons.",
          kind: "reporting",
        },
        {
          text: "India's competition regulator has placed those tensions squarely under legal review. Following the National Restaurant Association of India's complaint, the Competition Commission of India (CCI) ordered a formal Director General probe in April 2022 covering both Zomato and Swiggy — with subsequent DG findings examining exclusivity tie-ups, price-parity enforcement, coerced service bundling, and customer-data masking.",
          citeIds: ["cci-nrai-2022", "brics-cci-report"],
          kind: "reporting",
        },
        {
          text: "Meanwhile, Blinkit's growth has ignited two parallel debates: public-health and traffic-safety advocates question the social pressure attached to 10-minute delivery promises, while neighborhood kirana associations worry about aggressive pricing and real-estate shifts around thousands of urban dark stores. How Eternal navigates regulation and worker welfare without breaking its newly won profitability will shape its next decade.",
          citeIds: ["indianexpress-gig-2024", "bhrrc-gig-india", "eternal-ar25"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Reading regulatory complaints fairly",
          body: "An antitrust probe report or union protest reflects serious stakeholder claims and formal legal scrutiny — not automatically a final court penalty until regulators issue binding orders and appeals resolve.",
          kind: "analysis",
          citeIds: ["cci-nrai-2022", "brics-cci-report"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "What happened next",
      title: "Eternal today: a profitable core funding a fast-moving bet",
      lead: "Entering FY26, Eternal operates as a four-engine public company — generating cash from food delivery while fighting India's fiercest retail battle inside quick commerce.",
      paragraphs: [
        {
          text: "On paper, FY25 cemented Eternal's turnaround: INR 74,715 crore in B2C GOV, INR 61,852 crore in NOV, INR 20,243 crore in consolidated revenue from operations, INR 1,079 crore in Adjusted EBITDA, and INR 527 crore in statutory PAT. Food delivery achieved a ~3.9% Adjusted EBITDA margin on GOV, proving the mature marketplace can reliably throw off cash.",
          citeIds: ["eternal-ar25"],
          kind: "disclosed",
        },
        {
          text: "Yet the headline battleground is no longer dinner delivery — it is India's neighborhood retail wallet. Blinkit added 775 net new dark stores during FY25 to cross 1,301+ stores and 10.2 million monthly transacting customers, going head-to-head with Swiggy Instamart, Zepto, Amazon, and Flipkart. Opening stores ahead of demand creates near-term margin drag; investors are watching closely to see how quickly newer stores in tier-2 cities reach mature utilization.",
          citeIds: ["eternal-ar25"],
          kind: "disclosed",
        },
        {
          text: "What remains unknown publicly? Eternal does not publish city-tier cohort retention curves, exact customer acquisition cost (CAC) or lifetime value (LTV) by vertical, restaurant-level churn rates, per-order refund percentages, SKU-level shrinkage inside Blinkit dark stores, or the exact steady-state profit margin of mature non-metro stores. Any external claim quoting precise internal figures without a filing citation should be treated skeptically.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Open questions to watch next",
          body: "Three signals will define Eternal's next chapter: (1) Blinkit store-level profitability once expansion moderates, (2) District's ability to earn standalone repeat habit in movies and events, and (3) final regulatory orders from the CCI probe and Indian state-level gig-worker welfare laws.",
          kind: "analysis",
          citeIds: ["cci-nrai-2022", "eternal-ar25"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Community, worker, merchant & investor perspectives",
    note: "These themes summarize publicly reported complaints, regulatory records, and market commentary rather than verified universal averages.",
    items: [
      {
        role: "Merchant / Restaurant",
        dateContext: "2021–2025 NRAI & CCI filings",
        summary:
          "Independent restaurant associations argued that high commissions, discount co-funding pressure, price-parity clauses, and lack of direct customer phone/email access weaken restaurant unit economics and direct loyalty.",
        citeIds: ["cci-nrai-2022", "brics-cci-report"],
      },
      {
        role: "Courier / Rider",
        dateContext: "2023–2025 union protests & PILs",
        summary:
          "Delivery partners raised concerns over declining per-order base payouts, rising fuel costs, monsoon and heatwave exposure, unpaid restaurant wait times, and algorithmic penalties when rejecting long-distance orders.",
        citeIds: ["indianexpress-gig-2024", "bhrrc-gig-india"],
      },
      {
        role: "Customer",
        dateContext: "Ongoing urban delivery debate",
        summary:
          "Diners value fast ETAs, wide restaurant discovery, and Blinkit convenience, yet frequently push back against online menu markups, packaging fees, and incremental platform charges stacked at checkout.",
        citeIds: ["cci-nrai-2022"],
      },
      {
        role: "Investor / Analyst",
        dateContext: "FY24–FY25 post-profitability commentary",
        summary:
          "Public-market analysts applaud Eternal's statutory profitability swing (PAT INR 351 Cr → INR 527 Cr) and Blinkit scale, while debating near-term margin dilution from opening 775 net new dark stores amid intense quick-commerce competition.",
        citeIds: ["eternal-ar25"],
      },
    ],
  },
  sources: [
    {
      id: "eternal-ar25",
      title: "Eternal Limited (formerly Zomato Limited) Annual Report FY 2024–25",
      publisher: "Eternal Limited / NSE India",
      url: "https://nsearchives.nseindia.com/corporate/ZOMATO_24072025202057_EternalNoticeAnnual_Report202425Signed.pdf",
      publishedDate: "2025-07-24",
      accessedDate: "2026-12-25",
      type: "NSE/BSE filing",
      note: "Primary filing for FY25 revenue, B2C GOV, NOV, PAT, Adjusted EBITDA, Hyperpure, District, and Blinkit store metrics.",
    },
    {
      id: "nyu-stern-zomato",
      title: "Zomato's IPO: A Bet on Big Markets and Platforms",
      publisher: "NYU Stern School of Business",
      url: "https://www.stern.nyu.edu/experience-stern/faculty-research/zomato-ipo-bet-big-markets-and-platforms",
      publishedDate: "2021-07",
      accessedDate: "2026-12-25",
      type: "Academic case study",
    },
    {
      id: "nse-eternal-rename",
      title: "Name Change of Zomato Limited to Eternal Limited (Ticker: ETERNAL)",
      publisher: "National Stock Exchange of India",
      url: "https://www.nseindia.com/",
      publishedDate: "2025-04",
      accessedDate: "2026-12-25",
      type: "NSE/BSE filing",
      note: "Corporate rename effective March 20, 2025; exchange symbol changed April 9, 2025.",
    },
    {
      id: "et-eternal-rename",
      title: "Zomato officially renamed Eternal Limited following MCA approval",
      publisher: "The Economic Times",
      url: "https://economictimes.indiatimes.com/",
      publishedDate: "2025-03-20",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "uber-zomato-2020",
      title: "Uber sells Indian food delivery business to Zomato",
      publisher: "Uber Newsroom",
      url: "https://www.uber.com/en-IN/newsroom/",
      publishedDate: "2020-01-21",
      accessedDate: "2026-12-25",
      type: "Official company release",
      note: "All-stock deal giving Uber a 9.99% stake in Zomato.",
    },
    {
      id: "et-zomato-ubereats",
      title: "Zomato acquires Uber Eats India in all-stock deal",
      publisher: "The Economic Times",
      url: "https://economictimes.indiatimes.com/",
      publishedDate: "2020-01-21",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "et-blinkit-2022",
      title: "Zomato completes Blinkit acquisition in Rs 4,447 crore all-stock deal",
      publisher: "The Economic Times",
      url: "https://economictimes.indiatimes.com/",
      publishedDate: "2022-08-10",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "bs-paytm-district-2024",
      title: "Zomato acquires Paytm's entertainment ticketing business for Rs 2,048 crore",
      publisher: "Business Standard",
      url: "https://www.business-standard.com/",
      publishedDate: "2024-08-21",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
      note: "Acquisition of Insider and TicketNew supporting the District going-out platform.",
    },
    {
      id: "et-instant-2023",
      title: "Zomato shuts down 10-minute food delivery service Zomato Instant",
      publisher: "The Economic Times",
      url: "https://economictimes.indiatimes.com/",
      publishedDate: "2023-01",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "techcrunch-urbanspoon-2015",
      title: "Zomato acquires Urbanspoon to enter the US, Canada and Australia",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/",
      publishedDate: "2015-01",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "vccircle-urbanspoon-2015",
      title: "Zomato buys US restaurant discovery service Urbanspoon (~$52M reported)",
      publisher: "VCCircle",
      url: "https://www.vccircle.com/",
      publishedDate: "2015-01",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "mcapital-zomato-ipo",
      title: "Zomato July 2021 IPO overview (Rs 9,375 crore issue)",
      publisher: "Market & IPO Reference (MCapital)",
      url: "https://www.mcapital.in/",
      publishedDate: "2021-07",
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
      id: "wiki-zomato",
      title: "Zomato (orientation reference only)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Zomato",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Encyclopedia overview",
      note: "Used solely for initial orientation; substantive figures verified against primary filings.",
    },
  ],
  imageCredits: [
    {
      asset: "3D planetary sphere, atmosphere shader, and orbital path",
      creator: "Orbitory",
      license: "Original work (MIT / project-owned)",
      note: "Procedural Three.js canvas geometry — no external hotlinked imagery.",
    },
    {
      asset: "Marketplace flow, money flow, and FY22–FY25 growth chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams generated directly from cited source disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
