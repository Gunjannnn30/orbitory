import type { CompanyBook } from "../types";

export const deliverooBook: CompanyBook = {
  slug: "deliveroo",
  name: "Deliveroo",
  editionNumber: "Story 05",
  subtitle: "From London's restaurant delivery gap to its first profitable year — and DoorDash's £2.9B acquisition",
  parentRelationship:
    "Acquired subsidiary of DoorDash, Inc. — completed October 2, 2025 (~£2.9B equity value, 180 pence/share all-cash UK court-sanctioned scheme of arrangement) and delisted from the London Stock Exchange (formerly LSE: ROO). This story preserves Deliveroo's full twelve-year independent history while clearly labeling its current DoorDash ownership.",
  currentStatus: "Acquired subsidiary of DoorDash, Inc. (closed October 2, 2025; formerly LSE: ROO)",
  founded: "February 2013 in Chelsea, London, United Kingdom",
  founders: ["Will Shu", "Greg Orlowski"],
  headquarters: "London, United Kingdom",
  geographies:
    "Historically UK & Ireland, France, Italy, Belgium, Singapore, UAE, Kuwait, and Qatar — following disciplined exits from Germany (August 2019), Spain (2021), the Netherlands (November 2022), Australia (November 2022), and Hong Kong (ended April 7, 2025).",
  primaryOffering:
    "Curated food, grocery, and local retail delivery marketplace featuring Deliveroo Plus membership (with Amazon Prime partner bundles in select markets), Deliveroo Editions (shared delivery-only kitchens), and Signature white-label restaurant tools.",
  oneMinuteSummary:
    "When Morgan Stanley analyst Will Shu transferred from New York to London's Canary Wharf, he was stunned that almost no quality restaurants delivered late at night — forcing him to rely on supermarket meals after midnight. Partnering with childhood friend and software engineer Greg Orlowski in Chelsea in February 2013, Shu personally spent months delivering early meals across London himself. Deliveroo pioneered curated neighborhood dining, teal riders, and shared 'Editions' dark kitchens, won a $575M Amazon-led round (2019), endured a turbulent March 31, 2021 LSE IPO (390p), exited weaker countries to rescue its balance sheet, won a landmark UK Supreme Court labor ruling (November 21, 2023), achieved its first full-year statutory net profit in FY24 (£3M), and closed its ~£2.9B cash sale to DoorDash on October 2, 2025.",
  readingTimeMinutes: 26,
  visual: {
    orbitIndex: 5,
    orbitRadius: 28.4,
    planetSize: 1.18,
    orbitSpeed: 0.017,
    startAngle: 5.35,
    color: "#00ccbc",
    secondaryColor: "#005c55",
    tagline: "London's curated delivery pioneer — profitable in 2024, acquired by DoorDash in 2025.",
    regionLabel: "UK & EMEA (owned by DoorDash)",
    foundingYear: 2013,
    parentNote: "Acquired by DoorDash (Oct 2025)",
  },
  flowDiagram: {
    title: "How Deliveroo connects restaurants, Editions kitchens, and riders",
    caption:
      "Orbitory-created original diagram of Deliveroo's historic three-sided marketplace and shared delivery-only kitchen network.",
    nodes: [
      {
        role: "Customer",
        summary: "Orders curated restaurant meals and local groceries across UK & select international cities.",
        steps: [
          "Browses hyper-local neighborhood zones (often subscribed to Deliveroo Plus)",
          "Places order and sees dynamic kitchen-prep + rider arrival ETA",
          "Receives doorstep drop-off and rates meal quality and delivery experience",
        ],
      },
      {
        role: "Platform",
        summary: "Matches compact zone density, Editions kitchen pods, and self-employed riders.",
        steps: [
          "Calculates dynamic dispatch routing via Deliveroo's optimization engine ('Frank')",
          "Operates shared delivery-only kitchens (Editions) to plug neighborhood cuisine gaps",
          "Sells in-app sponsored advertising and partner perks (e.g., Amazon Prime UK tie-up)",
        ],
      },
      {
        role: "Merchant",
        summary: "Independent and beloved high-street restaurants plus local grocery and convenience chains.",
        steps: [
          "Prepares meals inside physical dining rooms or Deliveroo Editions kitchen hubs",
          "Uses Deliveroo Marketer and Signature direct-ordering tools for customer promos",
          "Monitors prep speed, stockouts, and diner ratings inside partner dashboards",
        ],
      },
      {
        role: "Courier",
        summary: "Independent bicycle, e-bike, scooter, and car riders with contractual substitution rights.",
        steps: [
          "Logs in freely without mandatory shifts (with contractual right to appoint a substitute)",
          "Collects sealed meal from high-street restaurant or Editions dispatch hub",
          "Delivers within compact zone radius and earns per-drop pay + boosts + 100% of tips",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Deliveroo's marketplace",
    caption:
      "Orbitory-created original conceptual diagram based on Deliveroo's FY24 Annual Report prior to its October 2, 2025 DoorDash acquisition.",
    steps: [
      {
        actor: "Customer",
        action: "Pays checkout total",
        detail:
          "Food or grocery basket + service fee + delivery fee (often waived on eligible Deliveroo Plus orders) + small-order fee if applicable + optional rider tip.",
      },
      {
        actor: "Deliveroo (Platform)",
        action: "Recognizes revenue",
        detail:
          "Restaurant/grocer commissions, consumer fees, Deliveroo Plus subscription fees, and growing advertising revenue (£2,072M total in FY24).",
      },
      {
        actor: "Merchant",
        action: "Receives net food payout",
        detail:
          "Basket value minus contracted commission, merchant-funded discounts, and optional advertising spend.",
      },
      {
        actor: "Rider (Courier)",
        action: "Receives fulfillment payout",
        detail:
          "Distance- and time-based fee per delivery, peak-demand boosts, and 100% of customer tips.",
      },
    ],
    definitionsNote:
      "Note: Deliveroo reported Gross Transaction Value (GTV) in GBP millions (last standalone year FY24). Revenue (£2,072M in FY24) represents ~27% of £7,605M GTV across commissions, consumer fees, and advertising. All standalone financials end with FY24 because DoorDash completed its acquisition on October 2, 2025.",
  },
  timeline: [
    {
      date: "2013-02",
      title: "Founded in Chelsea, London",
      summary:
        "Former Morgan Stanley analyst Will Shu — frustrated by late-night London takeout options — teamed up with childhood friend Greg Orlowski to launch Deliveroo with three local restaurants near King's Road, Chelsea, personally riding deliveries for hours every day.",
      category: "Origin",
      citeIds: ["deliveroo-ar24", "wiki-deliveroo"],
    },
    {
      date: "2015",
      title: "Rapid expansion across UK & continental Europe",
      summary:
        "Scaled teal-branded bicycle and scooter fleets beyond London into Manchester, Brighton, Paris, Berlin, Dublin, and Milan — bringing high-street dining brands into home delivery for the first time.",
      category: "Market",
      citeIds: ["wiki-deliveroo", "deliveroo-ar24"],
    },
    {
      date: "2016–2017",
      title: "Deliveroo Editions dark kitchens pioneer",
      summary:
        "Opened shared, delivery-only commercial kitchen hubs ('Editions') so beloved restaurant brands could enter underserved residential zones without signing expensive full-service dining-room leases.",
      category: "Product",
      citeIds: ["deliveroo-ar24", "wiki-deliveroo"],
    },
    {
      date: "2019-05",
      title: "Amazon leads $575M funding round",
      summary:
        "Amazon led a $575 million Series G investment for a minority stake (around 16%), sparking intense regulatory scrutiny from the UK Competition and Markets Authority (CMA).",
      category: "Funding & Listing",
      citeIds: ["deliveroo-amazon-2019"],
    },
    {
      date: "2019-08",
      title: "Exited Germany",
      summary:
        "Abruptly withdrew from Germany to concentrate capital and execution on markets offering a realistic path to #1 or #2 profitability — the first major retreat of Deliveroo's disciplined portfolio pruning.",
      category: "Crisis & Exit",
      citeIds: ["thecaterer-deliveroo-exits"],
    },
    {
      date: "2020-08",
      title: "UK CMA clears Amazon investment",
      summary:
        "Following an in-depth Phase 2 antitrust investigation (opened late 2019), Britain's CMA unconditionally cleared Amazon's minority investment, noting pandemic financial pressures and limited competitive harm.",
      category: "Regulation & Labor",
      citeIds: ["cma-deliveroo-amazon"],
    },
    {
      date: "2021-03-31",
      title: "Turbulent London Stock Exchange IPO (LSE: ROO)",
      summary:
        "Priced at 390 pence per share (bottom of range, ~£7.6B valuation) with dual-class voting rights for Will Shu — then tumbled sharply on debut amid institutional ESG pushback over rider rights and corporate governance.",
      category: "Funding & Listing",
      citeIds: ["lse-deliveroo-2024", "deliveroo-ipo-2021", "wiki-deliveroo"],
    },
    {
      date: "2021-11",
      title: "Exited Spain after 'Rider Law'",
      summary:
        "Withdrew from Spain following enactment of the Ley Rider requiring platforms to reclassify couriers as formal employees, reflecting Deliveroo's refusal to operate structurally unprofitable markets.",
      category: "Crisis & Exit",
      citeIds: ["thecaterer-deliveroo-exits"],
    },
    {
      date: "2022-11",
      title: "Exited Australia and the Netherlands",
      summary:
        "Ceased operations in both Australia and the Netherlands within weeks of each other, acknowledging harsh post-pandemic economics and entrenched local market leaders.",
      category: "Crisis & Exit",
      citeIds: ["thecaterer-deliveroo-exits"],
    },
    {
      date: "2023-11-21",
      title: "UK Supreme Court rules in IWGB v. CAC / Deliveroo",
      summary:
        "Unanimously held that Deliveroo riders' unfettered contractual right to appoint a substitute meant no 'employment relationship' existed for compulsory collective bargaining under UK and ECHR law.",
      category: "Regulation & Labor",
      citeIds: ["uksc-iwgb-deliveroo"],
    },
    {
      date: "2024",
      title: "First full year of statutory net profit (£3M)",
      summary:
        "Completed a remarkable operational turnaround: £7,605M GTV, £2,072M revenue, £130M Adjusted EBITDA (+52% YoY vs. £85M in FY23), £86M free cash flow, and £3M IFRS profit (up from £(32)M loss in FY23).",
      category: "Funding & Listing",
      citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
    },
    {
      date: "2025-03",
      title: "Announced Hong Kong exit (closed April 7, 2025)",
      summary:
        "After nine years in Hong Kong and intense pressure from Meituan's KeeTa, Deliveroo announced it would liquidate Hong Kong operations and sell select assets to foodpanda — ceasing service on April 7, 2025.",
      category: "Crisis & Exit",
      citeIds: ["thecaterer-deliveroo-exits"],
    },
    {
      date: "2025-05-06",
      title: "DoorDash agrees to acquire Deliveroo (~£2.9B)",
      summary:
        "Recommended all-cash offer of 180 pence per share via a UK court-sanctioned scheme of arrangement under the Companies Act.",
      category: "Acquisition",
      citeIds: ["dash-deliveroo-announce"],
    },
    {
      date: "2025-10-02",
      title: "Acquisition completed; delisted from LSE",
      summary:
        "DoorDash closed the acquisition on October 2, 2025 (per SEC Form 8-K). Deliveroo exited the London Stock Exchange, and co-founder Will Shu stepped down after more than twelve years leading the company.",
      category: "Acquisition",
      citeIds: ["dash-8k-2025", "dash-deliveroo-close"],
    },
  ],
  growthSeries: {
    title: "Deliveroo standalone GTV & revenue (FY21–FY24)",
    subtitle: "Last four standalone annual reports prior to DoorDash acquisition · GBP million",
    currency: "GBP million",
    unit: "million",
    periodNote:
      "Calendar fiscal years ending December 31 (2021–2024). Standalone reporting ended upon DoorDash's October 2, 2025 acquisition close.",
    sourceNote: "Deliveroo plc Annual Reports & London Stock Exchange Regulatory News Service (RNS) releases.",
    citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
    primaryLabel: "Gross Transaction Value (£M)",
    primaryPoints: [
      { period: "2021", value: 6631 },
      { period: "2022", value: 6989 },
      { period: "2023", value: 7191 },
      { period: "2024", value: 7605 },
    ],
    secondaryLabel: "Revenue (£M)",
    secondaryPoints: [
      { period: "2021", value: 1824 },
      { period: "2022", value: 1975 },
      { period: "2023", value: 2030 },
      { period: "2024", value: 2072 },
    ],
    caveat:
      "Important comparability note: Deliveroo's continuing-operations GTV varies slightly across preliminary presentations depending on how exited markets (such as Hong Kong, Australia, and the Netherlands) are restated (e.g., ~£7.4B on certain continuing-operations views vs. £7,605M here). Adjusted EBITDA swung sharply from £(131)M (2021) → £(45)M/£(70)M range (2022, depending on discontinued ops) → £85M (2023) → £130M (2024). Never mix GBP Deliveroo figures with USD DoorDash or INR peers.",
  },
  strategicBets: [
    {
      title: "Curate beloved independent restaurants instead of just fast food",
      when: "2013–2016",
      bet: "Target iconic neighborhood dining rooms across Chelsea, Soho, and central London that had never offered delivery — refusing to look like a discount takeaway leaflet aggregator.",
      whyItMadeSense:
        "Incumbents like Just Eat aggregated existing takeaway shops with their own drivers. Adding sit-down favorites captured affluent diners, bigger baskets, and instant organic brand love.",
      outcome:
        "Built one of Europe's strongest consumer food brands in London, Paris, Milan, and key EMEA capitals.",
      tradeoff:
        "Higher price points narrowed mass-market reach until Deliveroo broadened aggressively into major QSR chains, family dining, and everyday groceries.",
      analysisLabel: "Observed outcome",
      citeIds: ["deliveroo-ar24", "wiki-deliveroo"],
    },
    {
      title: "Pioneer shared delivery-only kitchens ('Editions')",
      when: "2016–2017 onward",
      bet: "Lease commercial sites, fit them out with multiple kitchen pods, and invite popular partner brands to cook delivery-only meals inside underserved residential neighborhoods.",
      whyItMadeSense:
        "Restaurants hesitated to spend millions opening second dining rooms just for takeout; Editions let Deliveroo fix neighborhood cuisine gaps quickly while lowering delivery distances.",
      outcome:
        "Expanded selection in dense suburban-urban fringe zones and inspired a worldwide wave of 'cloud kitchen' experiments.",
      tradeoff:
        "Real-estate leases carried heavy fixed costs, and certain sites sparked local resident complaints about noise, cooking odors, and waiting rider crowds.",
      analysisLabel: "Mixed outcome",
      citeIds: ["deliveroo-ar24", "wiki-deliveroo"],
    },
    {
      title: "Secure strategic backing & distribution via Amazon",
      when: "2019 onward",
      bet: "Accept a $575M Amazon-led Series G investment (~16% stake) and later integrate Deliveroo Plus perks directly inside Amazon Prime in the UK.",
      whyItMadeSense:
        "Amazon brought massive balance-sheet firepower against Uber Eats and Just Eat Takeaway, plus millions of Prime households already accustomed to subscription convenience.",
      outcome:
        "Survived prolonged CMA antitrust scrutiny (cleared August 2020) and turned Amazon Prime bundling into a potent low-CAC acquisition channel for Deliveroo Plus.",
      tradeoff:
        "Long CMA Phase 2 review delayed access to capital right as COVID-19 struck, and strategic-investor stakes can complicate rival M&A dynamics.",
      analysisLabel: "Observed outcome",
      citeIds: ["deliveroo-amazon-2019", "cma-deliveroo-amazon"],
    },
    {
      title: "Protect self-employed flexibility & substitution rights",
      when: "2016–2023",
      bet: "Structure UK rider contracts with genuine scheduling freedom and an unfettered right to appoint a substitute rider — defending that clause all the way to the UK Supreme Court.",
      whyItMadeSense:
        "Mandatory fixed-shift employment sharply raises fixed cost per idle hour during off-peak afternoons, threatening delivery affordability in mid-sized UK cities.",
      outcome:
        "Won a unanimous November 21, 2023 UK Supreme Court ruling (*IWGB v. CAC / Deliveroo*), shielding Deliveroo's core UK operating model from compulsory collective bargaining classification.",
      tradeoff:
        "Intense union opposition, public ESG boycotts during the 2021 IPO, and inability to rely on identical rules in stricter jurisdictions like Spain.",
      analysisLabel: "Mixed outcome",
      citeIds: ["uksc-iwgb-deliveroo", "deliveroo-ipo-2021"],
    },
    {
      title: "Retreat ruthlessly from losing #3 countries to rescue profitability",
      when: "2019–2025",
      bet: "Walk away from Germany (2019), Spain (2021), the Netherlands and Australia (2022), and Hong Kong (2025) instead of subsidizing unwinnable market-share wars.",
      whyItMadeSense:
        "Local delivery strongly rewards #1 and #2 density; trailing #3 brands bleed marketing cash forever without ever achieving route efficiency.",
      outcome:
        "Swung Deliveroo from £(131)M Adj. EBITDA loss (FY21) to +£130M Adj. EBITDA, £86M free cash flow, and £3M statutory net profit (FY24) — directly setting up its ~£2.9B cash exit to DoorDash.",
      tradeoff:
        "Permanently shrank Deliveroo's independent geographic footprint compared with Uber Eats and left local merchants/riders scrambling during exits.",
      analysisLabel: "Observed outcome",
      citeIds: ["thecaterer-deliveroo-exits", "deliveroo-ar24", "dash-8k-2025"],
    },
  ],
  criticisms: [
    {
      theme: "Rider employment status & IWGB Supreme Court battle",
      period: "Historic",
      summary:
        "Beginning in 2016, the Independent Workers Union of Great Britain (IWGB) fought to secure statutory collective bargaining for North London riders. After years of appeals, the UK Supreme Court unanimously ruled on November 21, 2023 that riders' unfettered contractual right to appoint a substitute defeated an 'employment relationship' under UK/ECHR rules — a sharply contested victory for platform flexibility.",
      companyResponse:
        "Deliveroo welcomed the judgment as affirming the genuine self-employed flexibility its rider surveys consistently valued, while continuing to offer free accident insurance and earnings transparency.",
      citeIds: ["uksc-iwgb-deliveroo"],
    },
    {
      theme: "2021 London IPO governance & opening-day crash",
      period: "Historic",
      summary:
        "Major UK institutional asset managers publicly boycotted Deliveroo's March 31, 2021 IPO (priced at 390p, ~£7.6B valuation), citing both gig-worker regulatory risk and Will Shu's dual-class voting rights. Shares plunged sharply in early trading — one of London's most sobering modern tech debuts — keeping the stock well below its IPO price until DoorDash's 180p/share cash offer in 2025.",
      companyResponse:
        "Management argued dual-class control enabled long-term operational focus across volatile post-pandemic cycles, later pivoting cleanly toward profitability and shareholder returns.",
      citeIds: ["deliveroo-ipo-2021", "lse-deliveroo-2024", "wiki-deliveroo"],
    },
    {
      theme: "Disruptive market withdrawals (Germany, Spain, NL, AU, HK)",
      period: "Historic",
      summary:
        "Repeated exits between 2019 and April 2025 left thousands of local riders, couriers, and independent restaurants abruptly losing an established income and ordering channel — drawing harsh press coverage around abrupt wind-downs, particularly in Australia, the Netherlands, and Hong Kong.",
      companyResponse:
        "Deliveroo cited unsustainable local competitive dynamics, regulatory cost shifts (such as Spain's Rider Law), and fiduciary duty to focus capital on markets with durable leadership paths.",
      citeIds: ["thecaterer-deliveroo-exits"],
    },
    {
      theme: "Restaurant commissions, dark-kitchen neighbors & stacked fees",
      period: "Both",
      summary:
        "Independent restaurants criticized high commission rates and rising advertising requirements, while residents near some Deliveroo Editions sites complained about late-night scooter traffic and idling riders. Consumers also pushed back on service fees and delivery-menu markups during UK cost-of-living inflation.",
      companyResponse:
        "Deliveroo worked with councils on Editions site acoustics and rider waiting areas, expanded grocery/retail partnerships, and emphasized Deliveroo Plus fee waivers for frequent households.",
      citeIds: ["deliveroo-ar24"],
    },
  ],
  metricsChapter: [
    {
      term: "Gross Transaction Value (GTV)",
      shortLabel: "GTV",
      plainDefinition:
        "Deliveroo's term for total customer order value placed on the platform — food, groceries, fees, and applicable VAT per Deliveroo's reporting definition.",
      formula: "Sum of completed customer order values across active markets",
      workedExample:
        "Illustrative: 100 UK orders averaging £24 equals £2,400 in Gross Transaction Value.",
      decisionUse:
        "Top-line measure of consumer demand across Deliveroo's UK & Ireland and International segments.",
      caveat:
        "GTV is NOT Deliveroo revenue; currency fluctuations and discontinued market restatements shift headline totals.",
      companyObservedValue: "£7,605M (FY23: £7,191M; FY22: £6,989M; FY21: £6,631M)",
      companyObservedPeriod: "FY21–FY24 (last standalone years)",
      valueStatus: "Disclosed",
      citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
    },
    {
      term: "Revenue",
      shortLabel: "Revenue",
      plainDefinition:
        "Deliveroo's recognized IFRS top line: merchant commissions, consumer fees, Deliveroo Plus subscription fees, and in-app advertising revenue.",
      formula: "Reported per IFRS accounting standards",
      workedExample:
        "Illustrative: £2,072M revenue ÷ £7,605M GTV ≈ 27.2% implied revenue-to-GTV ratio (rounded).",
      decisionUse:
        "Tracks value captured per pound of order flow after rider fulfillment costs are excluded from net revenue definition.",
      caveat:
        "A rising revenue-to-GTV ratio reflects growing ad attach rates and consumer fees — not necessarily higher base restaurant commissions.",
      companyObservedValue: "£2,072M (FY23: £2,030M; FY22: £1,975M; FY21: £1,824M)",
      companyObservedPeriod: "FY21–FY24",
      valueStatus: "Disclosed",
      citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
    },
    {
      term: "Implied Revenue-to-GTV Ratio",
      shortLabel: "Take rate",
      plainDefinition:
        "Revenue divided by GTV, expressing roughly how many pence Deliveroo recognizes per pound ordered.",
      formula: "(Revenue ÷ GTV) × 100",
      workedExample:
        "Illustrative: £2,072M ÷ £7,605M × 100 ≈ 27.2% implied ratio.",
      decisionUse:
        "Highlights Deliveroo's different accounting/fee mix compared with U.S. peers.",
      caveat:
        "Deliveroo records rider costs inside cost of sales rather than netting them off revenue the same way some peers do — never compare take rates blindly across IFRS and U.S. GAAP.",
      companyObservedValue: "~27.2% in FY24 (~28.2% FY23; ~28.3% FY22; ~27.5% FY21)",
      companyObservedPeriod: "FY21–FY24",
      valueStatus: "Calculated",
      citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
    },
    {
      term: "Adjusted EBITDA",
      shortLabel: "Adj. EBITDA",
      plainDefinition:
        "Management's cash-proxy operating metric before depreciation, amortization, share-based payments, exceptional exit costs, interest, and taxes.",
      formula: "Operating profit/(loss) adjusted for D&A, SBC, and exceptional items",
      workedExample:
        "Illustrative: Swinging from £(131)M loss (FY21) to +£130M profit (FY24) represents a £261M annual turnaround.",
      decisionUse:
        "Core barometer of whether market exits and advertising lifted operational health.",
      caveat:
        "Excludes restructuring charges from country exits and non-cash share-based pay — always inspect alongside statutory profit.",
      companyObservedValue: "£130M (FY23: £85M; FY21: £(131)M)",
      companyObservedPeriod: "FY21–FY24",
      valueStatus: "Disclosed",
      citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
    },
    {
      term: "Statutory Profit / (Loss) for the Year",
      shortLabel: "Net profit",
      plainDefinition:
        "Bottom-line IFRS profit or loss after EVERY cost — operating overhead, share-based pay, restructuring, depreciation, financing, and tax.",
      formula: "Revenue − all IFRS operating, financing, exceptional & tax charges",
      workedExample:
        "Illustrative: Turning £(32)M loss (FY23) into +£3M profit (FY24) marked Deliveroo's first full profitable year as a standalone business.",
      decisionUse:
        "Final reality check on sustainable earnings beyond adjusted EBITDA metrics.",
      caveat:
        "At £3M on £7.6B GTV (~0.04% margin), Deliveroo's statutory cushion remained razor-thin right before DoorDash acquired it.",
      companyObservedValue: "£3M profit (FY23: £(32)M loss; FY22: £(294)M loss)",
      companyObservedPeriod: "FY22–FY24",
      valueStatus: "Disclosed",
      citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
    },
    {
      term: "Free Cash Flow (FCF)",
      shortLabel: "FCF",
      plainDefinition:
        "Actual cash generated from operations minus capital expenditures (such as Editions buildouts and capitalized software).",
      formula: "Operating cash flow − capex (lease/equipment/tech investments)",
      workedExample:
        "Illustrative: Reaching +£86M FCF in FY24 proved Deliveroo no longer needed outside investor money to run.",
      decisionUse:
        "Measures real cash self-sufficiency — vital for M&A valuation and balance-sheet safety.",
      caveat:
        "Includes timing effects from working capital (such as paying restaurants weekly after collecting card funds immediately).",
      companyObservedValue: "£86M positive (FY23: £(38)M outflow; FY22: £(243)M outflow)",
      companyObservedPeriod: "FY22–FY24",
      valueStatus: "Disclosed",
      citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
    },
    {
      term: "CAC, LTV & Post-Oct 2025 Standalone Metrics",
      shortLabel: "Post-close / N/A",
      plainDefinition:
        "Per-user acquisition cost, lifetime profit, defect/refund rates, and standalone post-October 2025 Deliveroo-only financials.",
      formula: "No longer separately reported following LSE delisting on October 2, 2025",
      workedExample:
        "Illustrative: Starting Q4 2025, Deliveroo's operations consolidate directly inside DoorDash's SEC Form 10-K disclosures.",
      decisionUse:
        "Reminds analysts not to expect separate FY25 Deliveroo plc Annual Reports.",
      caveat:
        "Exact CAC, LTV, and post-acquisition standalone Deliveroo profit are NOT publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "London's delivery pioneer — profitable in 2024, bought by DoorDash in 2025",
      lead: "Founded in February 2013 by Will Shu and Greg Orlowski, Deliveroo spent twelve unforgettable years as an independent British tech icon before DoorDash completed its ~£2.9 billion cash acquisition on October 2, 2025.",
      paragraphs: [
        {
          text: "Why keep Deliveroo as its own full biographical monograph inside Orbitory now that it is delisted from the London Stock Exchange? Because almost no modern marketplace teaches five sharp business lessons in such stark relief: how hospitality curation builds enduring brand love, why dark kitchens carry tricky real-estate math, how national labor law alters corporate structure, how painful retreats rescue a balance sheet, and why a freshly profitable #2 regional leader becomes a prime takeover target.",
          citeIds: ["deliveroo-ar24", "dash-8k-2025"],
          kind: "disclosed",
        },
        {
          text: "Where DoorDash won American suburbs with cars and Uber Eats rode inside a taxi empire, Deliveroo conquered tight, historic European neighborhoods on bicycles and mopeds — draping riders in unmistakable bright-teal backpacks that became part of London's everyday streetscape.",
          kind: "analysis",
        },
        {
          text: "Its emotional arc rivals any business biography: soaring venture valuations, a $575 million Amazon investment cleared by antitrust regulators during a pandemic, a bruising March 2021 London IPO crash, wrenching withdrawals across five countries, a landmark UK Supreme Court victory in November 2023, and finally a hard-won £3 million net profit in FY24 — months before DoorDash stepped in at 180 pence per share.",
          citeIds: ["deliveroo-amazon-2019", "deliveroo-ipo-2021", "uksc-iwgb-deliveroo", "deliveroo-ar24", "dash-8k-2025"],
          kind: "disclosed",
        },
        {
          text: "Read this story carefully for its honesty about status: Deliveroo plc is no longer a standalone public company. Everything from October 2, 2025 onward unfolds inside DoorDash, Inc.'s global portfolio alongside Wolt and the flagship U.S. marketplace.",
          citeIds: ["dash-8k-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Ownership status at a glance",
          body: "Deliveroo delisted from the London Stock Exchange (formerly ticker: ROO) after DoorDash closed its ~£2.9B all-cash acquisition on October 2, 2025 (180p/share scheme of arrangement). Co-founder Will Shu stepped down at close.",
          kind: "disclosed",
          citeIds: ["dash-8k-2025", "dash-deliveroo-close"],
        },
        {
          title: "Five-year financial cliff-notes (FY21–FY24)",
          body: "Deliveroo's last standalone years tell a dramatic turnaround story: Revenue climbed from £1,824M to £2,072M while Adjusted EBITDA swung £261M — from a £(131)M loss to +£130M profit and £86M free cash flow.",
          kind: "disclosed",
          citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "A hungry New Yorker trapped in late-night Canary Wharf",
      lead: "Deliveroo was born from a very simple cultural shock: working brutal investment-banking hours in London, Will Shu could not get decent dinner delivered to his desk.",
      paragraphs: [
        {
          text: "In New York, working late as an analyst at Morgan Stanley came with a comforting perk — a daily dinner allowance and endless neighborhood restaurants eager to deliver hot Thai noodles, sushi, or pasta within half an hour. When Shu transferred to Morgan Stanley's London office in Canary Wharf, he assumed Europe's financial capital would feel similar. Instead, he discovered that almost no quality restaurants offered delivery, leaving exhausted bankers surviving on late-night convenience food from Tesco.",
          citeIds: ["wiki-deliveroo"],
          kind: "reporting",
        },
        {
          text: "Convinced Londoners would eagerly pay for proper restaurant meals brought home, Shu left finance and teamed up with his childhood friend, software engineer Greg Orlowski, to launch Deliveroo in February 2013. They started hyper-small: just three restaurants in upscale Chelsea — including one directly beneath Shu's own apartment on King's Road.",
          citeIds: ["wiki-deliveroo", "deliveroo-ar24"],
          kind: "reporting",
        },
        {
          text: "What cemented Deliveroo's early operational DNA was Will Shu's willingness to do the hardest job himself. For months at the start, Shu spent roughly five to six hours a day strapping on a thermal bag and riding across London delivering meals — occasionally startling former banker friends still grinding past midnight in West End offices.",
          citeIds: ["wiki-deliveroo"],
          kind: "reporting",
        },
        {
          text: "Riding in freezing drizzle taught the founders insights no pitch deck ever captures: which Chelsea streets dead-ended for bikes, how much time careless kitchen packaging added to every drop, and why tightly drawn neighborhood delivery zones mattered far more than promising citywide reach. Those early street instincts powered Deliveroo's reputation for fast, reliable, curated service.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner PM concept: Dogfooding the hardest loop",
          body: "Delivering orders himself for months gave Will Shu visceral empathy for both riders and restaurant hosts. In physical marketplaces, spending time on the street uncovers edge cases (broken lids, wrong buzzers, slow fryers) that never show up inside analytics dashboards.",
          kind: "analysis",
        },
        {
          title: "Why Chelsea beat 'all of London'",
          body: "Launching with three restaurants inside one affluent neighborhood ensured short bike distances, rapid repeat orders, and diners willing to pay a delivery fee for beloved sit-down quality — solving the cold start on a single street corner.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography",
      title: "Hyper-growth, a brutal IPO crash, ruthless exits, and a £2.9B exit",
      lead: "Few European technology companies rode steeper highs and sharper public-market lows than Deliveroo between 2013 and October 2025.",
      paragraphs: [
        {
          text: "By 2015–2017, venture funding poured in as Deliveroo expanded aggressively across the UK, France, Italy, Belgium, Germany, Spain, the Netherlands, Australia, Singapore, Hong Kong, and the Middle East. To bring popular brands to neighborhoods without dining-room real estate, it pioneered Deliveroo Editions shared dark kitchens. In May 2019, Amazon stunned the sector by leading a $575 million funding round — though the UK Competition and Markets Authority (CMA) froze integration under a Phase 2 antitrust investigation until clearing it unconditionally in August 2020.",
          citeIds: ["deliveroo-amazon-2019", "cma-deliveroo-amazon", "deliveroo-ar24"],
          kind: "reporting",
        },
        {
          text: "Pandemic lockdowns sent orders soaring, setting the stage for London's most anticipated tech listing of the decade on March 31, 2021. Priced at 390 pence per share (the bottom of its range, valuing Deliveroo near £7.6 billion), the IPO hit a wall of institutional resistance: major UK asset managers publicly skipped the float citing dual-class voting control for Shu and ESG fears around rider rights. Shares plunged sharply on day one — a scar that haunted Deliveroo's share price for four years.",
          citeIds: ["deliveroo-ipo-2021", "lse-deliveroo-2024", "wiki-deliveroo"],
          kind: "reporting",
        },
        {
          text: "Confronted by post-lockdown reality and fierce rivals (Uber Eats and Just Eat Takeaway), Shu executed a painful but decisive turnaround. Having already exited Germany in August 2019, Deliveroo pulled out of Spain (late 2021 after the 'Rider Law'), then exited both Australia and the Netherlands in November 2022. Every retreat shrank vanity top line while slashing cash burn.",
          citeIds: ["thecaterer-deliveroo-exits"],
          kind: "reporting",
        },
        {
          text: "Legal relief and financial vindication arrived back to back. On November 21, 2023, the UK Supreme Court unanimously ruled in *IWGB v. CAC / Deliveroo* that riders' substitution rights defeated statutory employment status for compulsory collective bargaining. One year later, Deliveroo delivered its first full year of statutory net profit in FY24: £7,605M GTV, £2,072M revenue, £130M Adjusted EBITDA, £86M free cash flow, and £3M IFRS net profit.",
          citeIds: ["uksc-iwgb-deliveroo", "deliveroo-ar24", "lse-deliveroo-2024"],
          kind: "disclosed",
        },
        {
          text: "In March 2025, Deliveroo announced one final disciplined exit — winding down Hong Kong (closed April 7, 2025) after nine years under intense pressure from Meituan's KeeTa, selling select assets to foodpanda. Weeks later, on May 6, 2025, DoorDash announced a recommended all-cash offer of 180 pence per share (~£2.9 billion equity value). The scheme completed on October 2, 2025, delisting Deliveroo from London and closing Will Shu's twelve-year founder chapter.",
          citeIds: ["thecaterer-deliveroo-exits", "dash-deliveroo-announce", "dash-8k-2025", "dash-deliveroo-close"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "The IPO price gap: 390p (2021) vs. 180p (2025)",
          body: "Deliveroo floated at 390p per share (~£7.6B) at the peak of pandemic tech euphoria in March 2021 — and exited to DoorDash at 180p (~£2.9B) in October 2025 even AFTER becoming profitable. Valuation multiples reflect interest rates and market mood just as much as operational execution.",
          kind: "disclosed",
          citeIds: ["deliveroo-ipo-2021", "dash-8k-2025"],
        },
        {
          title: "Why profitable Deliveroo became an ideal target",
          body: "By fixing its unit economics and trimming money-losing countries between 2019 and early 2025, Deliveroo eliminated the cash-burn headache for any buyer — letting DoorDash buy clean UK, French, Italian, and Middle Eastern density immediately.",
          kind: "analysis",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Curated neighborhoods, Editions dark kitchens, and 'Frank'",
      lead: "Deliveroo treated takeout less like commodity trucking and more like urban hospitality — pairing beloved brands with tight zone logistics.",
      paragraphs: [
        {
          text: "On the consumer side, Deliveroo built identity through curation. Long before grocery delivery or loyalty bundles took center stage, UK diners associated the teal kangaroo icon with restaurants they genuinely wanted to visit on Friday night. Over time, Deliveroo broadened into QSR giants, supermarket top-ups, pharmacies, and retail — anchored by Deliveroo Plus (including its high-profile UK membership bundle with Amazon Prime).",
          citeIds: ["deliveroo-ar24", "deliveroo-amazon-2019"],
          kind: "disclosed",
        },
        {
          text: "Behind the scenes sat 'Frank' — Deliveroo's machine-learning dispatch algorithm built to solve a uniquely European geometry puzzle. Medieval city lanes, rain-slicked cobbles, compact apartments without driveways, and cyclists navigating one-way streets mean pickup wait times and route batching behave completely differently from wide suburban U.S. highways. Predicting exact kitchen completion minutes keeps food piping hot without wasting rider waiting time.",
          kind: "analysis",
        },
        {
          text: "Deliveroo Editions became the company's boldest physical product innovation. Instead of waiting for a trendy ramen bar or gourmet burger brand to raise capital for a new storefront, Deliveroo fitted out shared delivery-only kitchen warehouses in residential zones lacking those cuisines. One dispatcher handed off bags from six different brands to waiting teal riders in seconds.",
          citeIds: ["deliveroo-ar24", "wiki-deliveroo"],
          kind: "disclosed",
        },
        {
          text: "Like global peers, Deliveroo later layered on merchant tools (Signature white-label ordering and Marketer promo dashboards) plus high-margin retail-media advertising — giving restaurants paid visibility inside search without forcing deep menu discounts on every loyal diner.",
          citeIds: ["deliveroo-ar24"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Dark kitchens explained simply",
          body: "A dark kitchen (or Deliveroo Editions site) removes the dining room, waiters, and high-street rent. Brands rent a compact cooking bay purely for delivery orders — speeding expansion into high-demand zip codes at lower upfront risk.",
          kind: "analysis",
        },
        {
          title: "Why zone radius matters",
          body: "Keep a delivery zone small (say 2 km on bike) and food arrives hot, riders finish more drops per hour, and refunds stay low. Stretch it too wide to chase selection and unit economics collapse under soggy fries and long empty returns.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & business model",
      title: "How £7.6B in orders finally turned into positive cash flow",
      lead: "Deliveroo's FY21–FY24 financial arc is a masterclass in moving a marketplace from growth-at-all-costs to free-cash-flow discipline.",
      paragraphs: [
        {
          text: "During the 2021 pandemic surge, Deliveroo processed £6,631 million in GTV and £1,824 million in revenue — yet still posted a £(131) million Adjusted EBITDA loss and £(289) million statutory loss as marketing wars and global expansion ate every pound of gross margin. Investors wondered whether a European #2 delivery brand could ever earn sustainable profits.",
          citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
          kind: "disclosed",
        },
        {
          text: "Three years later, the picture flipped completely. By FY24, GTV climbed to £7,605 million, revenue reached £2,072 million, Adjusted EBITDA jumped 52% YoY to £130 million, free cash flow turned solidly positive at £86 million (reversing a £(243)M outflow in FY22 and £(38)M in FY23), and statutory net profit crossed into black ink at £3 million.",
          citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
          kind: "disclosed",
        },
        {
          text: "Watch an important cross-company accounting trap when reading Deliveroo's ~27.2% revenue-to-GTV ratio alongside DoorDash's ~13.4% ratio. Different accounting treatments (IFRS vs. U.S. GAAP, consumer fee classification, advertising mix, and rider fulfillment cost placement) produce wildly different headline take rates — never assume Deliveroo charges restaurants double DoorDash's commission rate!",
          kind: "analysis",
        },
        {
          text: "Still, £3 million of statutory net income on £7.6 billion of order flow (~0.04% net margin) revealed a sobering truth: standalone profitability had arrived, yet margin buffers remained razor-thin compared with U.S. scale giant DoorDash ($935M GAAP net income in FY25). Scale matters relentlessly in local delivery.",
          citeIds: ["deliveroo-ar24"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Never mix currencies or GAAP vs. IFRS",
          body: "Deliveroo reports in GBP millions under IFRS; DoorDash and Uber report in USD under U.S. GAAP. Always compare percentage trends (YoY growth, EBITDA margin swings, cash-flow direction) rather than blindly ranking raw revenue-to-GTV ratios.",
          kind: "analysis",
        },
        {
          title: "The £261M Adjusted EBITDA swing",
          body: "From FY21 (£(131)M loss) to FY24 (+£130M profit), Deliveroo improved annual Adjusted EBITDA by £261M — primarily by exiting weak countries, tightening marketing payback, and scaling high-margin advertising.",
          kind: "disclosed",
          citeIds: ["deliveroo-ar24", "lse-deliveroo-2024"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets",
      title: "Curation, dark kitchens, legal defense, and knowing when to fold",
      lead: "Every painful retreat looked like failure in the day's newspaper headlines — and quietly saved the business.",
      paragraphs: [
        {
          text: "Deliveroo's early success stemmed from refusing to imitate takeaway-leaflet aggregators: targeting beloved independent dining rooms and pioneering Editions kitchens built unmistakable consumer love in dense capitals.",
          citeIds: ["deliveroo-ar24"],
          kind: "analysis",
        },
        {
          text: "Its survival came from two far less glamorous decisions: defending contractual substitution rights all the way through the UK Supreme Court, and pulling out of five international markets where long-term economics refused to bend in its favor.",
          citeIds: ["uksc-iwgb-deliveroo", "thecaterer-deliveroo-exits"],
          kind: "disclosed",
        },
        {
          text: "Even then, competition kept intensifying — from Uber Eats globally, Just Eat Takeaway in Europe, and Meituan's KeeTa entering Hong Kong. Folding into DoorDash at 180p/share traded independent pride for unmatched capital, technology, and transcontinental scale.",
          citeIds: ["dash-deliveroo-announce", "dash-8k-2025"],
          kind: "analysis",
        },
        {
          text: "Examine each strategic bet below to weigh the logic, real outcomes, and lasting trade-offs.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Sunk-cost fallacy avoided",
          body: "Exiting Hong Kong in early 2025 after nine full years — plus Germany, Spain, the Netherlands, and Australia earlier — illustrates how rare executive discipline beats defending losing flag-pins out of pride.",
          kind: "reporting",
          citeIds: ["thecaterer-deliveroo-exits"],
        },
        {
          title: "Why #2 players often sell to global #1s",
          body: "When technology, routing AI, and advertising platforms scale best across tens of billions in volume, independent regional brands face rising fixed R&D costs. Combining Deliveroo's UK trust with DoorDash's balance sheet reflects global consolidation math.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Density beats flag-planting every single time",
      lead: "Orbitory analysis: the single clearest strategic and product lesson from Deliveroo's twelve-year independent arc.",
      paragraphs: [
        {
          text: "A physical marketplace is not a global SaaS app — having 4% market share in twenty countries is dramatically worse than holding 45% share in five. Every extra city demands its own sales reps, rider incentives, local cuisine marketing, and legal compliance. Once Deliveroo stopped spraying capital across lagging regions and focused ruthlessly on dense core zones, both courier efficiency and unit economics flipped positive.",
          kind: "analysis",
        },
        {
          text: "Deliveroo also demonstrates the double edge of brand positioning. Curating chic London restaurants created extraordinary early loyalty and higher baskets — making it effortless to win word of mouth among affluent urban professionals. Yet shifting from 'premium dinner treat' to 'Tuesday-night groceries and affordable family meals' required careful repositioning so loyalists did not feel alienated while value seekers actually gave the app a shot.",
          kind: "analysis",
        },
        {
          text: "Editions kitchens teach a classic marketplace hardware lesson: software-only marketplaces scale lightly, whereas real estate locks in fixed monthly rent. Shared kitchens work brilliantly inside ultra-dense neighborhoods with year-round ordering peaks, yet become expensive anchors the moment order growth cools.",
          kind: "analysis",
        },
        {
          text: "Finally, Deliveroo's Amazon Prime tie-up shows how smart partnership distribution can rival paid ads. Rather than spending millions bidding on search keywords against Uber Eats, embedding Deliveroo Plus inside Prime put recurring free-delivery perks in front of millions of British households already trained to order online.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner PM concept: Hyper-local network effects",
          body: "A rider in Sydney does zero good for a hungry diner in South London. Unlike global social networks, food-delivery network effects reset at every neighborhood boundary — meaning local zone density determines who wins.",
          kind: "analysis",
        },
        {
          title: "Valuation ≠ product quality",
          body: "Deliveroo built a genuinely admired product that diners loved and turned profitable in FY24 — yet still traded far below its 390p IPO price. Great product craft does not insulate a company from IPO timing, dual-class governance concerns, or sector repricing.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & challenges",
      title: "The UK Supreme Court substitution clause & IPO backlash",
      lead: "No single European delivery app captures the clash between flexible gig work, institutional governance, and public-market scrutiny more vividly than Deliveroo.",
      paragraphs: [
        {
          text: "The legal saga began in 2016 when the Independent Workers Union of Great Britain (IWGB) sought compulsory collective bargaining recognition for North London riders. Seven years of appeals culminated on November 21, 2023, when the UK Supreme Court unanimously dismissed IWGB's claim: because Deliveroo's rider contracts granted an unfettered, genuinely used right to appoint a substitute to complete deliveries, riders lacked the personal-service obligation defining an 'employment relationship' under UK/ECHR rules.",
          citeIds: ["uksc-iwgb-deliveroo"],
          kind: "reporting",
        },
        {
          text: "Contrast that carefully with the Supreme Court's 2021 ruling against Uber (*Uber BV v. Aslam*), where Uber ride-hailing drivers had no comparable substitution freedom and were classified as 'workers.' Both cases show how small contractual design choices can swing billions in operating costs and national policy debates.",
          citeIds: ["uksc-iwgb-deliveroo"],
          kind: "reporting",
        },
        {
          text: "Those same labor concerns collided directly with London capital markets in March 2021. Prominent UK pension and asset managers publicly rejected Deliveroo's IPO over rider-rights ESG exposure and founder Will Shu's dual-class voting control — triggering a steep opening-day decline that reshaped London Stock Exchange listing debates for years.",
          citeIds: ["deliveroo-ipo-2021", "lse-deliveroo-2024"],
          kind: "reporting",
        },
        {
          text: "Finally, Deliveroo's exits from Germany, Spain, the Netherlands, Australia, and Hong Kong underscored the human cost of marketplace consolidation: each abrupt exit left local couriers and independent restaurants navigating sudden revenue gaps while moving onto remaining platforms.",
          citeIds: ["thecaterer-deliveroo-exits"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Legal precision: Two distinct UK Supreme Court rulings",
          body: "Never lump Uber and Deliveroo together legally in the UK. *Uber BV v. Aslam* (Feb 2021) ruled Uber drivers ARE 'workers'. *IWGB v. CAC / Deliveroo* (Nov 2023) ruled Deliveroo riders are NOT in an employment relationship for statutory collective bargaining due to unfettered substitution rights.",
          kind: "reporting",
          citeIds: ["uksc-iwgb-deliveroo"],
        },
        {
          title: "Why ESG & governance move IPO prices",
          body: "Before 2021, tech founders assumed growth numbers alone drove IPO demand. Deliveroo's debut proved institutional investors also price labor litigation risk and shareholder voting rights directly into opening-day multiples.",
          kind: "analysis",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "What happened next",
      title: "Independent chapter closed; integration inside DoorDash begins",
      lead: "As of October 2, 2025, Deliveroo is a wholly owned subsidiary of DoorDash, Inc. — completing its journey from a Chelsea apartment startup to profitability and a £2.9 billion exit.",
      paragraphs: [
        {
          text: "Under the court-sanctioned scheme of arrangement announced May 6, 2025 and completed October 2, 2025, Deliveroo shareholders received 180 pence in cash per share. Deliveroo's shares delisted from the London Stock Exchange, ending four and a half years as a standalone public company, and co-founder Will Shu stepped down after more than twelve years at the helm.",
          citeIds: ["dash-deliveroo-announce", "dash-8k-2025", "dash-deliveroo-close"],
          kind: "disclosed",
        },
        {
          text: "Inside DoorDash's ~40-country portfolio, Deliveroo supplies the crown jewel DoorDash previously lacked: beloved UK & Ireland market leadership alongside strong footprints across France, Italy, Belgium, Singapore, and Gulf markets — complementing Wolt's Northern/Central European network and DoorDash's North American core.",
          citeIds: ["dash-8k-2025"],
          kind: "analysis",
        },
        {
          text: "Together, DoorDash, Wolt, and Deliveroo surpass 35 million global membership subscribers (DashPass, Wolt+, Deliveroo Plus) and go head to head with Uber Eats across Europe and the Middle East. The real test ahead is operational rather than financial: sharing dispatch software, merchant tools, and ad infrastructure without erasing the curated London hospitality soul that made Deliveroo special.",
          citeIds: ["dash-8k-2025"],
          kind: "analysis",
        },
        {
          text: "What remains unknown publicly: long-term standalone branding decisions across every European market, post-acquisition Deliveroo-only margin targets inside DoorDash, exact Deliveroo Plus retention cohorts, and future Editions real-estate expansion plans.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Final standalone chapter summary",
          body: "Founded Feb 2013 (Chelsea, London) · IPO Mar 31, 2021 (390p, ~£7.6B) · First annual net profit FY24 (£3M, £130M Adj. EBITDA, £86M FCF) · Acquired by DoorDash Oct 2, 2025 (180p/share, ~£2.9B cash).",
          kind: "disclosed",
          citeIds: ["deliveroo-ar24", "deliveroo-ipo-2021", "dash-8k-2025"],
        },
        {
          title: "Read the parent story next",
          body: "To see how Deliveroo fits inside its new parent's $102B local-commerce group alongside Wolt, jump straight to Story 03: DoorDash.",
          kind: "analysis",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Community, worker, merchant & investor perspectives",
    note: "Compiled from UK Supreme Court records, union filings, IPO reporting, and market-exit coverage — qualitative themes are not statistical averages.",
    items: [
      {
        role: "Courier / Rider",
        dateContext: "2016–2023 UK Supreme Court & gig debates",
        summary:
          "Unions such as IWGB campaigned for collective bargaining, predictable minimum pay, and safety protections, while Deliveroo cited rider surveys highlighting demand for shift-free flexibility and substitution freedom.",
        citeIds: ["uksc-iwgb-deliveroo"],
      },
      {
        role: "Merchant / Restaurant",
        dateContext: "2022–2025 market exits & Editions feedback",
        summary:
          "Partner restaurants praised Deliveroo for bringing high-street dining into homes and helping scale via Editions, while merchants in exited markets (Australia, Netherlands, Hong Kong) described abrupt disruptions to established revenue channels.",
        citeIds: ["thecaterer-deliveroo-exits", "deliveroo-ar24"],
      },
      {
        role: "Customer",
        dateContext: "Ongoing UK & European feedback",
        summary:
          "Loyal diners value Deliveroo's curated restaurant mix, teal-fleet speed, and Amazon Prime Deliveroo Plus perk, while frequently raising concerns over rising checkout fees and higher delivery menu prices during inflation.",
        citeIds: ["deliveroo-amazon-2019", "deliveroo-ar24"],
      },
      {
        role: "Investor / Analyst",
        dateContext: "2021 IPO through 2025 DoorDash sale",
        summary:
          "UK institutional funds initially balked at dual-class governance and rider-rights risk in 2021, later crediting management's FY24 profit turnaround while debating whether 180p/share undervalued Deliveroo's long-term European potential.",
        citeIds: ["deliveroo-ipo-2021", "lse-deliveroo-2024", "dash-8k-2025"],
      },
    ],
  },
  sources: [
    {
      id: "deliveroo-ar24",
      title: "Deliveroo plc Annual Report and Accounts 2024",
      publisher: "Deliveroo plc",
      url: "https://deliveroo.annualreport2024.com/media/aztnpqyo/deliveroo-ar2024-web.pdf",
      publishedDate: "2025-03",
      accessedDate: "2026-12-25",
      type: "Annual report",
      note: "Last standalone annual report before DoorDash acquisition; source for FY24 GTV, revenue, Adj. EBITDA, net profit, free cash flow, and business overview.",
    },
    {
      id: "lse-deliveroo-2024",
      title: "Deliveroo plc Full Year 2024 Results (RNS Filing)",
      publisher: "London Stock Exchange",
      url: "https://www.londonstockexchange.com/",
      publishedDate: "2025-03-13",
      accessedDate: "2026-12-25",
      type: "LSE filing",
    },
    {
      id: "deliveroo-ipo-2021",
      title: "Deliveroo London Stock Exchange IPO reporting (390p pricing, March 31, 2021)",
      publisher: "The Guardian / Market reporting",
      url: "https://www.theguardian.com/",
      publishedDate: "2021-03-31",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
      note: "Documents 390p pricing (~£7.6B valuation), dual-class structure, institutional ESG resistance, and opening-day selloff.",
    },
    {
      id: "deliveroo-amazon-2019",
      title: "Amazon leads $575M Series G investment in Deliveroo",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/",
      publishedDate: "2019-05-17",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "cma-deliveroo-amazon",
      title: "CMA Phase 2 Merger Inquiry: Amazon / Deliveroo final clearance",
      publisher: "UK Competition and Markets Authority (CMA)",
      url: "https://www.gov.uk/cma-cases/amazon-deliveroo-merger-inquiry",
      publishedDate: "2020-08-04",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
      note: "Unconditional clearance following pandemic financial review.",
    },
    {
      id: "dash-deliveroo-announce",
      title: "DoorDash Announces Agreement to Acquire Deliveroo",
      publisher: "DoorDash Investor Relations",
      url: "https://ir.doordash.com/news/news-details/2025/DoorDash-Announces-Agreement-to-Acquire-Deliveroo/default.aspx",
      publishedDate: "2025-05-06",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "dash-8k-2025",
      title: "DoorDash Form 8-K — Completion of Deliveroo Acquisition",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/Archives/edgar/data/1792789/000114036125037039/ef20056500_8k.htm",
      publishedDate: "2025-10-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
    },
    {
      id: "dash-deliveroo-close",
      title: "DoorDash Completes Acquisition of Deliveroo (October 2, 2025)",
      publisher: "Business Wire / DoorDash",
      url: "https://ir.doordash.com/",
      publishedDate: "2025-10-02",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "uksc-iwgb-deliveroo",
      title: "IWGB v Central Arbitration Committee & Roofoods Ltd (Deliveroo) [2023] UKSC 43",
      publisher: "Supreme Court of the United Kingdom",
      url: "https://www.supremecourt.uk/",
      publishedDate: "2023-11-21",
      accessedDate: "2026-12-25",
      type: "Court / regulator",
      note: "Unanimous ruling holding riders' unfettered substitution right defeated statutory collective bargaining relationship.",
    },
    {
      id: "thecaterer-deliveroo-exits",
      title: "Deliveroo market exits reporting (Germany, Spain, Netherlands, Australia, Hong Kong)",
      publisher: "The Caterer",
      url: "https://www.thecaterer.com/",
      publishedDate: "2019–2025",
      accessedDate: "2026-12-25",
      type: "Independent journalism",
    },
    {
      id: "wiki-deliveroo",
      title: "Deliveroo (orientation reference only)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Deliveroo",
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
      asset: "Editions/marketplace flow, money flow, and FY21–FY24 growth chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams rendered from Deliveroo Annual Report disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
