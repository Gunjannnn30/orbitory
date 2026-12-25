import type { CompanyBook } from "../types";

export const justEatTakeawayBook: CompanyBook = {
  slug: "just-eat-takeaway",
  name: "Just Eat Takeaway.com",
  editionNumber: "Story 09",
  subtitle:
    "From a Dutch college dorm website and a Danish startup to Europe's takeout titan, the $7.3B Grubhub gamble, and Prosus's €4.1B privatization",
  parentRelationship:
    "Wholly owned private subsidiary of Prosus N.V. (acquired via recommended all-cash offer at €20.30/share valuing equity at ~€4.1B; unconditional October 2025; delisted from Euronext Amsterdam on November 17, 2025, following earlier LSE delisting in December 2024). Former U.S. subsidiary Grubhub was sold to Wonder Group in January 2025.",
  currentStatus:
    "Delisted & privately held under Prosus N.V. (final Euronext Amsterdam trading Nov 14, 2025; delisted Nov 17, 2025) · Founder Jitse Groen stepped down end of 2025 · FY24 GTV €26.3B, Revenue €5.085B, Adj. EBITDA €460M",
  founded:
    "2000 (Thuisbezorgd.nl in Enschede, Netherlands; Just Eat founded 2001 in Kolding, Denmark; merged April 2020)",
  founders: [
    "Jitse Groen (Thuisbezorgd.nl / Takeaway.com)",
    "Jesper Buch & co-founders (Just Eat)",
  ],
  headquarters: "Amsterdam, Netherlands",
  geographies:
    "Primarily Europe (United Kingdom, Netherlands, Germany, Poland, Austria, Belgium, Italy, Spain, Switzerland, Ireland, Denmark, Slovakia, Bulgaria), Israel (10bis), and Canada (SkipTheDishes) — following the January 2025 divestment of Grubhub (United States) and earlier exits from several smaller markets.",
  primaryOffering:
    "Hybrid food-delivery and local-commerce marketplace operating famous national brands — Just Eat (UK, Italy, Spain), Thuisbezorgd.nl (Netherlands), Lieferando (Germany/Austria), Pyszne.pl (Poland), SkipTheDishes (Canada), and 10bis (Israel) — alongside Scoober logistics and grocery/convenience partnerships.",
  oneMinuteSummary:
    "Born from two parallel European dorm-room beginnings—Jitse Groen's Thuisbezorgd.nl in the Netherlands (2000) and Jesper Buch's Just Eat in Denmark (2001)—the two champions merged in 2020 to form Just Eat Takeaway.com (JET), briefly creating the largest food-delivery group outside China. At the height of pandemic euphoria, JET paid $7.3 billion for U.S. pioneer Grubhub (closed June 2021)—a bet that unraveled sharply as DoorDash dominated American suburbs and city fee caps bit margins. After years of massive write-downs, JET delisted from London (December 2024), sold Grubhub to Wonder Group for a $650M enterprise value (closed January 2025, net cash capped at ~$50M after debt), returned to €104M Free Cash Flow in FY24, and accepted Prosus N.V.'s €4.1 billion all-cash takeover (€20.30/share), exiting Euronext Amsterdam on November 17, 2025 as founder Jitse Groen prepared to step down.",
  readingTimeMinutes: 27,
  visual: {
    orbitIndex: 9,
    orbitRadius: 41.6,
    planetSize: 1.42,
    orbitSpeed: 0.012,
    startAngle: 4.65,
    color: "#f97316",
    secondaryColor: "#9a3412",
    tagline:
      "European takeout pioneer forged in 2020, scarred by Grubhub, and taken private by Prosus in 2025.",
    regionLabel: "Europe · UK · Canada",
    foundingYear: 2000,
    parentNote: "Acquired by Prosus N.V. (Nov 2025)",
  },
  flowDiagram: {
    title: "How Just Eat Takeaway connects national European brands with hybrid fulfillment",
    caption:
      "Orbitory-created original diagram illustrating JET's historic 'high-margin marketplace + Scoober logistics' hybrid architecture across Europe and Canada.",
    nodes: [
      {
        role: "Customer",
        summary: "Orders through beloved legacy country brands — Just Eat, Thuisbezorgd.nl, Lieferando, Pyszne.pl, SkipTheDishes.",
        steps: [
          "Browses independent neighborhood takeaways, QSR chains, and local convenience grocers",
          "Pays via local payment rails (iDEAL in NL, card, Apple Pay, corporate allowance via 10bis)",
          "Tracks kitchen confirmation and live courier arrival for Scoober-fulfilled orders",
        ],
      },
      {
        role: "Platform",
        summary: "Central European order-routing, fraud detection, menu management, and sponsored-ranking ad tools.",
        steps: [
          "Aggregates immense organic demand from 25 years of brand recall and SEO authority",
          "Splits orders between restaurant self-delivery (marketplace) and Scoober logistics",
          "Monetizes restaurant visibility via TopRank sponsored placements and promotional campaigns",
        ],
      },
      {
        role: "Merchant",
        summary: "Local pizzerias, kebab shops, bakeries, Asian takeaways, enterprise chains, and grocers.",
        steps: [
          "Pure marketplace kitchens use their own drivers and pay lower commission rates",
          "Partner chains without fleets tap JET's Scoober delivery riders for expanded radius",
          "Uses JET's order tablets, POS integrations, and optional partner-supplies portal",
        ],
      },
      {
        role: "Courier (Scoober)",
        summary: "Distinctive European employed/hourly courier model supplemented by gig models depending on country.",
        steps: [
          "Many Scoober riders in continental Europe receive hourly wages, e-bikes, and shift schedules",
          "Picks up sealed bags from chains and restaurants lacking in-house drivers",
          "Completes dense city-center deliveries wearing orange branded thermal backpacks",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside a Just Eat Takeaway.com order",
    caption:
      "Orbitory-created original conceptual diagram. JET historically enjoyed higher gross margins than pure logistics apps because a large share of orders came from restaurant self-delivery (zero courier cost to the platform).",
    steps: [
      {
        actor: "Customer",
        action: "Pays checkout total",
        detail:
          "Item subtotal + delivery fee (often €0–€3.99 depending on marketplace vs. Scoober) + service fee + optional tip/taxes.",
      },
      {
        actor: "Just Eat Takeaway (Platform)",
        action: "Recognizes net commission & fees",
        detail:
          "Commission percentage on order subtotal + consumer delivery/service fees + TopRank advertising revenue + enterprise corporate fees (10bis).",
      },
      {
        actor: "Merchant",
        action: "Receives net food payout",
        detail:
          "Order value minus contracted commission (lower for self-delivery, higher for Scoober fulfillment), payment fee, and optional TopRank ad spend.",
      },
      {
        actor: "Courier (Scoober / 3PL)",
        action: "Receives wages or per-order fee",
        detail:
          "Hourly contracted pay plus statutory benefits in continental Scoober hubs (Germany/NL/Austria) or flexible fee structures where used (e.g., UK/Canada).",
      },
    ],
    definitionsNote:
      "Note: FY24 Group GTV totaled €26.3B (including North America / Grubhub prior to its January 2025 sale) and Revenue totaled €5,085M (€5.085B). Excluding North America, constant-currency GTV grew +2% in FY24 while Adjusted EBITDA reached €460M group-wide.",
  },
  timeline: [
    {
      date: "2000",
      title: "Jitse Groen launches Thuisbezorgd.nl in Enschede",
      summary:
        "Frustrated that he couldn't order food online during a family birthday gathering in northern Netherlands, 21-year-old student Jitse Groen registered Thuisbezorgd.nl and faxed orders to local restaurants.",
      category: "Origin",
      citeIds: ["jet-history", "wiki-jet"],
    },
    {
      date: "2001",
      title: "Just Eat founded in Kolding, Denmark",
      summary:
        "Separately, Jesper Buch and co-founders launched Just Eat in Denmark before shifting headquarters to London, growing rapidly across the UK and Western Europe via independent takeaway ordering.",
      category: "Origin",
      citeIds: ["wiki-jet", "jet-history"],
    },
    {
      date: "2016-09",
      title: "Takeaway.com IPO on Euronext Amsterdam",
      summary:
        "Groen took Takeaway.com public in Amsterdam, equipping the fiercely disciplined Dutch operator with acquisition currency to consolidate Germany, Poland, and Israel.",
      category: "Funding & Listing",
      citeIds: ["jet-history", "wiki-jet"],
    },
    {
      date: "2018-12",
      title: "Acquires Delivery Hero's German operations",
      summary:
        "Takeaway.com bought Lieferheld, Pizza.de, and foodora Germany from Berlin rival Delivery Hero, consolidating Germany under its flagship Lieferando brand and creating a massive cash cow.",
      category: "Acquisition",
      citeIds: ["wiki-jet", "jet-history"],
    },
    {
      date: "2020-04",
      title: "Merger forms Just Eat Takeaway.com (JET)",
      summary:
        "Takeaway.com defeated Prosus in a dramatic bidding war to merge with Just Eat plc—ironically creating the European champion Prosus would eventually buy five years later.",
      category: "Acquisition",
      citeIds: ["jet-history", "wiki-jet"],
    },
    {
      date: "2021-06",
      title: "Closes $7.3B all-stock acquisition of Grubhub",
      summary:
        "At peak pandemic valuation multiples, JET outbid Uber to buy U.S. food-delivery pioneer Grubhub—inheriting a fiercely contested New York core, regulatory fee caps, and sliding suburban share against DoorDash.",
      category: "Acquisition",
      citeIds: ["jet-grubhub-sale", "wiki-jet"],
    },
    {
      date: "2022–2023",
      title: "Post-pandemic slowdown and massive Grubhub write-downs",
      summary:
        "Order volumes normalized while interest rates surged; JET booked billions in non-cash impairment charges largely tied to Grubhub, swinging to heavy IFRS net losses (€1,846M loss in FY23) even as Adjusted EBITDA improved from €19M (FY22) to €324M (FY23).",
      category: "Crisis & Exit",
      citeIds: ["jet-ar23", "jet-ar22"],
    },
    {
      date: "2024-11",
      title: "Agrees to sell Grubhub to Wonder Group for $650M EV",
      summary:
        "Closing a painful chapter, JET struck a deal to offload Grubhub to Marc Lore's Wonder Group for $650M enterprise value (carrying $500M of senior notes, capping JET's net cash proceeds at up to $50M)—a staggering >90% write-down from its $7.3B 2021 purchase.",
      category: "Crisis & Exit",
      citeIds: ["jet-grubhub-sale", "techcrunch-grubhub-25"],
    },
    {
      date: "2024-12",
      title: "Delists from London Stock Exchange",
      summary:
        "To trim dual-listing administrative expenses and concentrate liquidity, Just Eat Takeaway.com formally ended its secondary London Stock Exchange quotation.",
      category: "Funding & Listing",
      citeIds: ["guardian-lse-delist"],
    },
    {
      date: "2025-01",
      title: "Grubhub sale to Wonder officially closes",
      summary:
        "Completed transfer of U.S. subsidiary Grubhub and its $500M senior notes to Wonder Group, freeing management to refocus strictly on profitable European and Canadian markets.",
      category: "Crisis & Exit",
      citeIds: ["jet-grubhub-close", "techcrunch-grubhub-25"],
    },
    {
      date: "2025-02-24",
      title: "Prosus announces €4.1B all-cash takeover (€20.30/share)",
      summary:
        "Global tech investor Prosus N.V. unveiled a recommended all-cash offer at €20.30/share valuing JET at ~€4.1B—unanimously backed by management and founder Jitse Groen alongside FY24 results (€26.3B GTV, €5.085B revenue, €104M FCF).",
      category: "Acquisition",
      citeIds: ["prosus-jet-offer", "jet-ar24"],
    },
    {
      date: "2025-11-17",
      title: "Euronext Amsterdam delisting completes Prosus buyout",
      summary:
        "Following European Commission conditional approval and an October 2025 unconditional offer close (98.19% stake after post-closing tender), final trading occurred Nov 14, 2025, with formal delisting Nov 17, 2025 and statutory squeeze-out launched. Founder Jitse Groen stepped down at year-end 2025.",
      category: "Crisis & Exit",
      citeIds: ["jet-delist-2025", "prosus-jet-close", "oxera-ec-prosus"],
    },
  ],
  growthSeries: {
    title: "Just Eat Takeaway.com final public years: GTV vs. Revenue (FY22–FY24)",
    subtitle:
      "Last three full public reporting years (prior to 2025 Prosus privatization) in EUR billion, including North America / Grubhub.",
    currency: "EUR billion",
    unit: "billion",
    periodNote: "FY22–FY24 (calendar years ended Dec 31; pre-Grubhub exit)",
    sourceNote: "Just Eat Takeaway.com N.V. Annual Reports (FY22, FY23, FY24).",
    citeIds: ["jet-ar24", "jet-ar23", "jet-ar22"],
    primaryLabel: "Total Group GTV (EUR B)",
    primaryPoints: [
      { period: "FY22", value: 28.2 },
      { period: "FY23", value: 26.4 },
      { period: "FY24", value: 26.3 },
    ],
    secondaryLabel: "Total Revenue (EUR B)",
    secondaryPoints: [
      { period: "FY22", value: 5.6 },
      { period: "FY23", value: 5.148 },
      { period: "FY24", value: 5.085 },
    ],
    caveat:
      "Series ends at FY24 because JET was delisted from Euronext Amsterdam on November 17, 2025 following Prosus N.V.'s €4.1B privatization; comparable consolidated FY25 public annual filings are no longer issued standalone. Net loss is omitted because non-cash Grubhub impairments produced severe negative figures (-€1,846M in FY23, -€1,645M in FY24). Adjusted EBITDA improved sharply from €19M (FY22) to €324M (FY23) and €460M (FY24).",
  },
  strategicBets: [
    {
      title: "Acquiring Grubhub for $7.3B in stock (2020–2021)",
      when: "2020–2021",
      bet: "Outbid Uber in June 2020 (closing June 2021) to enter the world's largest food-delivery market via entrenched urban pioneer Grubhub.",
      whyItMadeSense:
        "Scale seemed to dictate everything during COVID-19; owning America's #1 New York City brand alongside Europe's #1 markets promised global leadership outside China.",
      outcome:
        "Became one of Europe's costliest tech M&A missteps: municipal fee caps (NYC), fierce suburban competition from DoorDash, and post-lockdown cooling destroyed market share. Offloaded to Wonder Group in January 2025 at a $650M EV (net cash capped at $50M).",
      tradeoff:
        "Billions in goodwill impairments wiped out investor trust, dragged JET's stock down dramatically from pandemic highs, and ultimately left the company vulnerable to Prosus's €4.1B buyout.",
      analysisLabel: "Observed outcome",
      citeIds: ["jet-grubhub-sale", "jet-grubhub-close", "jet-ar24"],
    },
    {
      title: "Defending Europe via employed Scoober couriers",
      when: "2016–2025",
      bet: "Unlike Uber Eats or Deliveroo, Jitse Groen championed hourly contracted courier employment (Scoober) in continental Europe alongside restaurant self-delivery.",
      whyItMadeSense:
        "As European regulators tightened gig-economy laws (e.g., Spain's Rider Law, EU Platform Work Directive), paying wages and offering e-bikes insulated JET from retroactive classification lawsuits and built strong civic goodwill.",
      outcome:
        "Delivered brand reliability and regulatory resilience in Germany and the Netherlands, where Lieferando and Thuisbezorgd.nl remained dominant profit engines.",
      tradeoff:
        "Higher fixed labor costs per idle hour in softer lunch/afternoon windows compared with flexible gig fleets used by Uber Eats and Wolt.",
      analysisLabel: "Mixed outcome",
      citeIds: ["jet-ar24", "jet-history"],
    },
    {
      title: "Merging Takeaway.com with Just Eat over Prosus (2020)",
      when: "2019–2020",
      bet: "Combine Takeaway.com's continental dominance with Just Eat's UK, Irish, Italian, and Spanish franchises by defeating Prosus's competing cash bid.",
      whyItMadeSense:
        "Unifying Europe's two oldest takeout brands created unrivaled organic SEO, brand recall, and Northern European cash flow.",
      outcome:
        "Built durable Northern European leadership, though integrating legacy tech stacks and shifting the UK from pure marketplace toward logistics required years of heavy investment.",
      tradeoff:
        "All-stock complexity combined with the subsequent Grubhub deal overstretched management bandwidth right when Deliveroo and Uber Eats accelerated UK delivery.",
      analysisLabel: "Mixed outcome",
      citeIds: ["jet-history", "prosus-jet-offer"],
    },
    {
      title: "Accepting Prosus N.V.'s €4.1B privatization (2025)",
      when: "2025",
      bet: "After selling Grubhub and restoring positive Free Cash Flow (€104M in FY24), management recommended Prosus's all-cash €20.30/share exit to take JET private.",
      whyItMadeSense:
        "European public markets continued valuing JET at a heavy discount to peers despite Northern European profitability. Private ownership under Prosus (already a major Delivery Hero shareholder and iFood owner) promised deep balance-sheet backing, AI investment, and freedom from quarterly noise.",
      outcome:
        "Offer closed unconditionally in October 2025 and delisted from Euronext Amsterdam on November 17, 2025, ending 25 years of independent evolution and closing Jitse Groen's tenure as CEO.",
      tradeoff:
        "Public shareholders locked in a fraction of JET's 2020–2021 peak valuation, and European Commission conditional remedies constrained Prosus's overlapping food-delivery interests (notably its Delivery Hero stake).",
      analysisLabel: "Observed outcome",
      citeIds: ["prosus-jet-offer", "jet-delist-2025", "oxera-ec-prosus"],
    },
  ],
  criticisms: [
    {
      theme: "The $7.3B Grubhub value destruction",
      period: "Historic",
      summary:
        "Shareholders and activist funds (such as Cat Rock Capital) fiercely criticized management's decision to buy Grubhub for $7.3B in stock at the peak of pandemic optimism, followed by more than three years of unsuccessful attempts to find a buyer before finally accepting Wonder Group's $650M EV offer (net cash capped at $50M after $500M debt transfer).",
      companyResponse:
        "JET argued Grubhub suffered disproportionately from prolonged NYC fee caps imposed during COVID-19 and emphasized that exiting the U.S. cleanly in January 2025 immediately sharpened focus and cash flow across Europe.",
      citeIds: ["jet-grubhub-sale", "jet-grubhub-close", "jet-ar24"],
    },
    {
      theme: "Slow execution in logistics and grocery vs. Uber Eats / Wolt",
      period: "Ongoing",
      summary:
        "Critics noted that JET's deep heritage in high-margin self-delivery marketplace orders made it slower than rivals to build ultra-fast own-delivery networks and modern grocery experiences in key urban battlegrounds like London, Paris, and Southern Europe.",
      companyResponse:
        "Management highlighted major multi-year investments upgrading UK and European logistics efficiency, expanding grocery retail partnerships, and lifting Adjusted EBITDA from €19M (FY22) to €460M (FY24).",
      citeIds: ["jet-ar24", "jet-ar23"],
    },
    {
      theme: "Prosus takeover valuation & overlapping European stake scrutiny",
      period: "Historic",
      summary:
        "While €20.30/share offered a sharp premium to JET's depressed early-2025 trading price, long-term IPO and merger holders criticized selling near €4.1B—and competition regulators in Brussels scrutinized Prosus's large simultaneous stake in rival Delivery Hero before clearing the merger with conditions.",
      companyResponse:
        "Both JET boards unanimously recommended Prosus's all-cash offer as the strongest certain value for shareholders, and Prosus committed to legally binding structural remedies satisfying the European Commission.",
      citeIds: ["prosus-jet-offer", "oxera-ec-prosus"],
    },
    {
      theme: "Restaurant commission caps & courier labor tensions",
      period: "Both",
      summary:
        "Independent restaurants in the UK, Germany, and Netherlands frequently raised concerns over rising marketplace commissions and TopRank ad expenses, while European unions intermittently pushed for higher wages and safety equipment even inside employed Scoober operations.",
      companyResponse:
        "JET defended its employed continental courier model as an industry benchmark for worker protections and pointed to its organic traffic engine and optional commission-free corporate ordering tools.",
      citeIds: ["jet-ar24", "jet-history"],
    },
  ],
  metricsChapter: [
    {
      term: "Gross Transaction Value (GTV)",
      shortLabel: "GTV",
      plainDefinition:
        "Total EUR value of food, groceries, fees, and taxes transacted across JET's marketplaces prior to its 2025 delisting.",
      formula: "Sum of completed order values across all continuing & discontinued regions",
      workedExample:
        "Illustrative: In FY24, total group GTV stood at €26.3B (-2% constant currency including Grubhub; +2% excluding North America).",
      decisionUse:
        "Core measure of top-of-funnel consumer demand across European and Canadian strongholds.",
      caveat:
        "Includes North America (Grubhub) through FY24, meaning FY24 cannot be compared naively to post-2025 continuing European operations.",
      companyObservedValue: "€26.3B (FY24)",
      companyObservedPeriod: "FY24 final full public year",
      valueStatus: "Disclosed",
      citeIds: ["jet-ar24"],
    },
    {
      term: "Total Revenue",
      shortLabel: "Revenue",
      plainDefinition:
        "Statutory top line combining marketplace commissions, logistics/delivery fees, consumer service fees, and TopRank advertising revenue.",
      formula: "Order Commissions + Delivery/Service Fees + Advertising + Corporate/Other",
      workedExample:
        "Illustrative: €5,085M in FY24 (down 1% vs. €5,148M in FY23, and €5.6B in FY22).",
      decisionUse:
        "Shows pricing power and ad growth offsetting softer post-pandemic order volumes.",
      caveat:
        "Modest headline declines masked resilient European order values and strong advertising monetization.",
      companyObservedValue: "€5.085B (FY24)",
      companyObservedPeriod: "FY24 (FY23: €5.148B; FY22: €5.6B)",
      valueStatus: "Disclosed",
      citeIds: ["jet-ar24", "jet-ar23", "jet-ar22"],
    },
    {
      term: "Blended Revenue Take Rate",
      shortLabel: "Take Rate",
      plainDefinition:
        "Total Revenue divided by Group GTV—measuring total cents retained per euro ordered.",
      formula: "(Revenue / GTV) × 100",
      workedExample:
        "Illustrative: FY24 €5,085M / €26,300M ≈ 19.3% blended take rate.",
      decisionUse:
        "Tracks rising monetization via consumer service fees, higher logistics share, and TopRank sponsored listings.",
      caveat:
        "Blends lower-take-rate self-delivery marketplace orders with higher-take-rate Scoober deliveries.",
      companyObservedValue: "~19.3% (FY24)",
      companyObservedPeriod: "FY24 (calculated from annual report)",
      valueStatus: "Calculated",
      citeIds: ["jet-ar24"],
    },
    {
      term: "Adjusted EBITDA",
      shortLabel: "Adj. EBITDA",
      plainDefinition:
        "Key operating cash-earnings proxy excluding D&A, goodwill impairments, restructuring, share-based compensation, and transaction costs.",
      formula: "Operating Income + D&A + Impairments + SBC + Non-recurring Items",
      workedExample:
        "Illustrative: Climbed sharply from -€350M (FY21) → €19M (FY22) → €324M (FY23) → €460M (FY24).",
      decisionUse:
        "Proved JET's European cash engine remained intact beneath headline Grubhub write-downs.",
      caveat:
        "Masks €1.6B–€1.8B annual IFRS net losses caused by non-cash asset impairments during FY23–FY24.",
      companyObservedValue: "€460M (FY24)",
      companyObservedPeriod: "FY24 (up from €324M in FY23)",
      valueStatus: "Disclosed",
      citeIds: ["jet-ar24", "jet-ar23"],
    },
    {
      term: "IFRS Net Loss",
      shortLabel: "Net Loss",
      plainDefinition:
        "Statutory bottom-line loss after massive non-cash goodwill impairments on Grubhub and prior acquisitions.",
      formula: "Operating Profit − Impairments − D&A − Finance Costs − Taxes",
      workedExample:
        "Illustrative: Recorded -€1,846M (FY23) and -€1,645M (FY24), dominated by non-cash North American write-downs.",
      decisionUse:
        "Honest scorecard of historic M&A capital destruction on the balance sheet.",
      caveat:
        "Non-cash impairments do not represent current-year cash bleeding.",
      companyObservedValue: "(€1,645M) loss (FY24)",
      companyObservedPeriod: "FY24 (FY23: €1,846M loss)",
      valueStatus: "Disclosed",
      citeIds: ["jet-ar24"],
    },
    {
      term: "Free Cash Flow (FCF)",
      shortLabel: "Free Cash Flow",
      plainDefinition:
        "Cash remaining after operational costs, working capital, taxes, interest, leases, and capex.",
      formula: "Operating Cash Flow − CapEx − Lease Principal Payments",
      workedExample:
        "Illustrative: Reached +€104M in FY24, underpinning Prosus's privatization thesis.",
      decisionUse:
        "Confirms genuine cash self-sufficiency after clearing pandemic-era burn.",
      caveat:
        "Following the November 2025 delisting, quarterly FCF is no longer broken out standalone in public market filings.",
      companyObservedValue: "€104M (FY24)",
      companyObservedPeriod: "FY24 final full public year",
      valueStatus: "Disclosed",
      citeIds: ["jet-ar24"],
    },
    {
      term: "Post-Privatization FY25 Standalone Metrics",
      shortLabel: "FY25 Standalone",
      plainDefinition:
        "Audited standalone revenue, EBITDA, and Free Cash Flow following Prosus N.V.'s November 2025 delisting of JET.",
      formula: "Standalone audited results consolidated inside Prosus N.V.",
      workedExample:
        "Illustrative: Comparable standalone quarterly filings ceased after Euronext Amsterdam delisting on Nov 17, 2025.",
      decisionUse:
        "Tracks JET's post-takeover turnaround inside Prosus's global food-delivery portfolio (alongside iFood).",
      caveat:
        "Reported only selectively inside Prosus N.V. segment summaries rather than standalone annual reports.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Delisted Nov 17, 2025",
      valueStatus: "Not disclosed",
      citeIds: ["jet-delist-2025", "prosus-jet-close"],
    },
  ],
  chapters: {
    intro: {
      id: "intro",
      number: "01",
      title: "The Rise, Overreach, and Privatization of Europe's Takeout Giant",
      eyebrow: "Opening Portrait",
      lead: "For a quarter century, Just Eat Takeaway.com embodied European digital entrepreneurship—built frugally from a Dutch dorm room, bruised by a $7.3 billion American gamble, and finally pulled private by Prosus in 2025.",
      paragraphs: [
        {
          text: "No story in System I captures the whiplash of pandemic-era capital allocation quite like Just Eat Takeaway.com (JET). Long before venture capital discovered Silicon Valley courier apps, Jitse Groen (Thuisbezorgd.nl, 2000) and Jesper Buch (Just Eat, 2001) taught millions of European households to tap a browser instead of dialing a greasy pizzeria leaflet. Their hybrid model—collecting high-margin commissions on restaurant self-delivery—minted cash across Northern Europe with astonishing frugality.",
          citeIds: ["jet-history", "wiki-jet"],
          kind: "reporting",
        },
        {
          text: "Then came two historic pivots back-to-back: beating Prosus in 2020 to merge Takeaway.com and Just Eat, followed immediately by paying $7.3 billion in stock for America's Grubhub (closed June 2021). When COVID-19 lockdowns faded and DoorDash cemented suburban North America, Grubhub unraveled into a catastrophic value trap—forcing billions in non-cash impairments, a January 2025 exit to Wonder Group for just $650M enterprise value, and a London delisting.",
          citeIds: ["jet-grubhub-sale", "jet-grubhub-close", "guardian-lse-delist"],
          kind: "disclosed",
        },
        {
          text: "In an ironic full-circle twist, the very investor JET outbid in 2020—Prosus N.V.—returned on February 24, 2025 with a recommended €4.1 billion all-cash takeover (€20.30/share). By November 17, 2025, JET exited Euronext Amsterdam permanently, and founder Jitse Groen stepped aside at year-end. This dossier chronicles a 25-year arc from dorm-room fax machines to one of global tech's starkest lessons in M&A timing.",
          citeIds: ["prosus-jet-offer", "jet-delist-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Full-Circle Ownership Twist",
          body: "In 2020, Takeaway.com defeated Prosus to merge with Just Eat. Five years later (2025), Prosus acquired the combined Just Eat Takeaway.com outright for €4.1B cash.",
          kind: "disclosed",
          citeIds: ["prosus-jet-offer", "jet-delist-2025"],
        },
        {
          title: "Status After November 2025",
          body: "No longer publicly traded: LSE delisted Dec 2024; Euronext Amsterdam final trading Nov 14, 2025; officially delisted Nov 17, 2025 under Prosus N.V.",
          kind: "disclosed",
          citeIds: ["jet-delist-2025", "guardian-lse-delist"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      title: "Two Dorm Rooms, One Fax Machine",
      eyebrow: "Founding Story",
      lead: "A decade before smartphone GPS maps, European food delivery was invented with dial-up modems, thermal fax rolls, and fierce hometown grit.",
      paragraphs: [
        {
          text: "In 2000, 21-year-old Dutch business-IT student Jitse Groen tried to order takeout food online during a family birthday in Enschede—only to find zero working websites. The next morning he registered Thuisbezorgd.nl ('delivered at home'), visited neighborhood pizzerias personally, and built a simple directory relaying web orders directly to restaurant fax machines. Without heavy venture subsidies, Thuisbezorgd grew profitably across the Netherlands through sheer repeat habit.",
          citeIds: ["jet-history", "wiki-jet"],
          kind: "reporting",
        },
        {
          text: "Barely a year later, in 2001, Jesper Buch and four co-founders launched a remarkably parallel venture called Just Eat in Kolding, Denmark. Moving its headquarters to London in 2006, Just Eat unlocked Britain's massive Friday-night curry, Chinese, and pizza takeaway culture—introducing dedicated GPRS order terminals that beeped inside tiny kitchens and eventually propelling a blockbuster 2014 London Stock Exchange IPO.",
          citeIds: ["wiki-jet", "jet-history"],
          kind: "reporting",
        },
        {
          text: "Both pioneers independently discovered the same golden rule of early online food ordering: never hire a fleet of delivery drivers when local takeaways already employ their own teenagers on mopeds. For fifteen years, that asset-light marketplace economics generated staggering gross margins and fierce regional loyalty—until smartphone GPS apps like Deliveroo, Uber Eats, and DoorDash changed what consumers expected from dinner delivery.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "The Original Marketplace Edge",
          body: "Before 2015, restaurants paid commissions purely for digital demand—zero courier wages, zero bike fleets, zero bag inventory. Those margins spoiled incumbents for the logistics war ahead.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      title: "Consolidation Peaks, Grubhub Unravels, Prosus Steps In",
      eyebrow: "Corporate Evolution",
      lead: "Between 2016 and 2025, JET pulled off three mega-transactions—Germany, Just Eat, and Grubhub—before selling its biggest mistake and going private.",
      paragraphs: [
        {
          text: "Fresh off Takeaway.com's 2016 Amsterdam IPO, Jitse Groen executed a masterclass in European consolidation: buying Delivery Hero's German operations in December 2018 to build Lieferando into a near-monopoly profit machine, then stunning London bankers by defeating Prosus in a heated bidding war to merge with Just Eat plc in April 2020. Overnight, Just Eat Takeaway.com dominated the UK, Germany, Netherlands, Poland, and Canada.",
          citeIds: ["jet-history", "wiki-jet"],
          kind: "reporting",
        },
        {
          text: "Flush with zero-interest optimism and sky-high pandemic multiples, JET immediately doubled down—announcing in June 2020 (closed June 2021) a $7.3 billion all-stock takeover of U.S. pioneer Grubhub. That deal proved a turning point. NYC imposed rigid commission caps; DoorDash surged ahead in suburban America with DashPass; and when lockdowns lifted in 2022, JET found itself absorbing massive non-cash goodwill impairments (-€1,846M net loss in FY23, -€1,645M in FY24) while its share price collapsed.",
          citeIds: ["jet-grubhub-sale", "jet-ar24"],
          kind: "disclosed",
        },
        {
          text: "By late 2024, Groen executed decisive triage: delisting secondary London shares (December 2024), signing a deal with Marc Lore's Wonder Group to sell Grubhub for $650M enterprise value (closed January 2025, net cash capped at $50M after transferring $500M in senior notes), and proving JET's core European cash flow (€104M FCF in FY24). Weeks later, on February 24, 2025, Prosus N.V. unveiled its €4.1 billion all-cash offer (€20.30/share). After conditional EU antitrust approval and an October close, JET delisted from Euronext Amsterdam on November 17, 2025.",
          citeIds: ["guardian-lse-delist", "jet-grubhub-close", "prosus-jet-offer", "jet-delist-2025", "oxera-ec-prosus"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "The Grubhub Balance-Sheet Math",
          body: "Bought: $7.3B all-stock (closed June 2021). Sold: $650M enterprise value to Wonder Group (closed Jan 2025) including $500M senior notes — net cash proceeds capped at up to $50M.",
          kind: "disclosed",
          citeIds: ["jet-grubhub-sale", "jet-grubhub-close"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      title: "Hybrid Marketplace Meets Branded Orange Couriers",
      eyebrow: "Product Architecture",
      lead: "JET never erased its beloved country names—stitching Just Eat, Lieferando, Thuisbezorgd.nl, and SkipTheDishes onto a shared European tech backbone.",
      paragraphs: [
        {
          text: "For consumers across Western Europe, JET feels woven into neighborhood memory: orange thermal bags, familiar TV jingles ('Did somebody say Just Eat?'), and deep integration with local payment habits like iDEAL in the Netherlands and employee meal-allowance cards in Israel (10bis). Retaining distinct national brands protected decades of organic SEO and direct app opens—dramatically lowering customer-acquisition costs relative to late-entering global challengers.",
          citeIds: ["jet-history", "jet-ar24"],
          kind: "analysis",
        },
        {
          text: "Behind the storefront, JET operates a hybrid fulfillment engine. Pure marketplace orders route tickets straight to restaurants' existing in-house drivers; Scoober logistics dispatches JET's own couriers—frequently hired as hourly salaried workers on e-bikes in continental Europe—to serve fast-food giants (McDonald's, KFC) and independent kitchens lacking delivery capacity.",
          citeIds: ["jet-ar24"],
          kind: "analysis",
        },
        {
          text: "Over its final public years, JET expanded into adjacent convenience/grocery baskets (partnering with European supermarket banners) and scaled TopRank sponsored-listing ads. Advertising helped lift FY24 revenue per order and offset stagnant total order volumes even as consumers trimmed discretionary spending under inflation.",
          citeIds: ["jet-ar24"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "10bis & Corporate Ordering",
          body: "In Israel and parts of Europe, JET leverages B2B workplace meal allowances (10bis / Lieferando for Business) that generate steady midday weekday volume independent of weekend takeout swings.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      title: "Cash-Generating Core Masked by Billion-Euro Write-Downs",
      eyebrow: "Unit Economics & Financials",
      lead: "Understanding JET's final three public years requires separating its sturdy Northern European cash engine from the wreckage of North American goodwill impairments.",
      paragraphs: [
        {
          text: "Between FY22 and FY24, Just Eat Takeaway.com's headline GTV edged down from €28.2 billion (FY22) to €26.4 billion (FY23) and €26.3 billion (FY24)—pressured primarily by North America (Grubhub) and softer Southern Europe. Stripping out North America, however, constant-currency GTV actually grew +2% in FY24, showing resilience across the UK, Germany, and Benelux.",
          citeIds: ["jet-ar22", "jet-ar23", "jet-ar24"],
          kind: "disclosed",
        },
        {
          text: "Revenue proved similarly steady despite lower order counts: €5.6 billion (FY22), €5.148 billion (FY23), and €5.085 billion (FY24). Higher average transaction values (menu inflation), refined consumer service fees, and fast-growing advertising revenue propped up a ~19.3% blended revenue take rate in FY24.",
          citeIds: ["jet-ar24", "jet-ar23"],
          kind: "disclosed",
        },
        {
          text: "On profitability, the split between statutory IFRS and cash metrics was stark. Adjusted EBITDA vaulted from €19 million (FY22) to €324 million (FY23) and €460 million (FY24), pulling Free Cash Flow solidly positive to €104 million in FY24. Yet statutory net losses remained eye-popping—€1,846 million in FY23 and €1,645 million in FY24—because accounting standards forced massive non-cash asset impairments ahead of Grubhub's exit.",
          citeIds: ["jet-ar24", "jet-ar23", "jet-ar22"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Why FY25 Is Not Charted",
          body: "JET delisted from Euronext Amsterdam on November 17, 2025 under Prosus N.V. Standalone public FY25 annual filings matching the FY22–FY24 structure are no longer published.",
          kind: "unknown",
          citeIds: ["jet-delist-2025"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      title: "Why Prosus Bought Europe's Most Resilient Underdog",
      eyebrow: "Competitive Strategy",
      lead: "Prosus didn't buy JET for hyper-growth—it bought unrivaled Northern European brand equity, positive cash flow, and an AI turnaround opportunity outside quarterly scrutiny.",
      paragraphs: [
        {
          text: "Inside Prosus's global portfolio—anchored by Brazil's hugely successful iFood and a major stake in Delivery Hero—European food delivery looked ripe for operational modernization. Public-market investors treated JET as a permanently stalled ex-growth roll-up after the Grubhub fiasco, compressing its valuation to roughly €4.1 billion despite €26.3 billion in GTV and €460 million in Adjusted EBITDA.",
          citeIds: ["prosus-jet-offer", "jet-ar24"],
          kind: "analysis",
        },
        {
          text: "For Prosus, removing Grubhub (closed January 2025) simplified the asset cleanly into a Europe-plus-Canada platform led by profitable UK, Dutch, and German hubs. Deploying Prosus's iFood playbook—aggressive product personalization, AI-powered search and dispatch, smarter retail media, and sharper grocery assortment—inside private ownership offers far more flexibility than defending quarterly earnings calls against activist shareholders.",
          citeIds: ["prosus-jet-offer", "jet-grubhub-close"],
          kind: "analysis",
        },
        {
          text: "Yet Brussels forced careful antitrust boundaries: because Prosus also held a large stake in rival Delivery Hero, the European Commission imposed structural conditions before clearing the acquisition—reshaping how Europe's two largest locally born delivery champions coexist alongside DoorDash's freshly acquired Deliveroo and Wolt empire.",
          citeIds: ["oxera-ec-prosus"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Europe's Redrawn Delivery Map (Late 2025)",
          body: "Just Eat Takeaway → Prosus N.V. (private) · Wolt + Deliveroo → DoorDash (NASDAQ: DASH) · Glovo + Delivery Hero HQ → Delivery Hero SE (FWB: DHER) · Uber Eats → Uber (NYSE: UBER).",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pmAnalysis",
      number: "08",
      title: "The Innovator's Dilemma in Online Takeout",
      eyebrow: "Product Management Analysis",
      lead: "JET mastered first-generation restaurant directories—then learned how hard it is to re-architect product velocity while integrating massive acquisitions.",
      paragraphs: [
        {
          text: "JET's product arc is a textbook case of 'success-induced inertia.' When self-delivery marketplace orders already print cash with zero courier payroll, building a real-time logistics dispatcher, dark-store picker interface, and dynamic tip-pricing engine looks economically unattractive at first. Yet competitors starting purely on own-delivery (Deliveroo, Wolt, DoorDash) captured premium urban restaurants that never employed moped drivers—gradually pulling high-income cohorts away.",
          kind: "analysis",
        },
        {
          text: "Simultaneously, rolling three massive stacks together—Takeaway.com, Just Eat, and Grubhub—consumed years of platform engineering bandwidth. Migrating legacy merchant tablets, payment gateways, and regional SEO URLs without losing search rankings slowed consumer-facing experimentation right as rivals deployed slick live-map tracking, bundled grocery tabs, and aggressive membership passes.",
          kind: "analysis",
        },
        {
          text: "Under Prosus's private umbrella, the product opportunity is paradoxically huge: 25 years of European organic habit already live on the platform. Pairing that trust with modern AI discovery, faster convenience fulfillment, and unified loyalty perks—without M&A distractions—could unlock value public markets stopped pricing in.",
          citeIds: ["prosus-jet-offer"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Integration Tax Lesson",
          body: "Every mega-merger extracts invisible product velocity debt. While leadership negotiates divestments and consolidates ledgers, nimble focused rivals ship habit-forming UX.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      title: "The High Price of Chasing America",
      eyebrow: "Public Scrutiny & Labor",
      lead: "Even defenders of JET's European discipline struggle to excuse the capital lost chasing U.S. scale at the peak of a pandemic bubble.",
      paragraphs: [
        {
          text: "Grubhub dominates every retrospective critique of Just Eat Takeaway.com. Paying $7.3 billion in equity for a market leader losing ground to DoorDash—just months before interest rates jumped and New York capped commissions—erased billions in market capitalization and triggered years of activist pressure demanding asset sales and board accountability.",
          citeIds: ["jet-grubhub-sale", "jet-ar24"],
          kind: "reporting",
        },
        {
          text: "On the competitive front, critics faulted JET for defending traditional takeaway rather than pushing decisively into high-frequency groceries, dark stores, and membership bundling early enough in the UK and Southern Europe. Losing urban diners to Uber Eats and Deliveroo forced defensive marketing outlays that damped margin potential.",
          citeIds: ["jet-ar24"],
          kind: "reporting",
        },
        {
          text: "Even the 2025 Prosus exit drew mixed verdicts: while €20.30/share handed bruised stockholders welcome cash certainty, long-term European tech observers lamented losing another flagship Amsterdam-listed champion at a cyclical low—and regulators scrutinized Prosus's overlapping European delivery footprint.",
          citeIds: ["prosus-jet-offer", "oxera-ec-prosus"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Key End-of-Era Milestone",
          body: "JET's London delisting (Dec 2024), Grubhub exit (Jan 2025), Euronext Amsterdam delisting (Nov 17, 2025), and Jitse Groen's year-end 2025 departure closed an entire chapter of independent European food-tech.",
          kind: "disclosed",
          citeIds: ["jet-delist-2025", "dealroom-groen-2025"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      title: "Life Private Inside Prosus N.V.",
      eyebrow: "Present Day & Horizon",
      lead: "No longer flashing across Amsterdam trading screens, Just Eat Takeaway.com begins its second life as the European centerpiece of Prosus's global local-commerce empire.",
      paragraphs: [
        {
          text: "Following completion of the recommended €20.30/share cash offer (98.19% stake after post-closing tender), final trading on Euronext Amsterdam occurred on November 14, 2025, with formal delisting effective November 17, 2025 and statutory squeeze-out initiated for remaining shares. At the close of 2025, founder Jitse Groen stepped down after twenty-five years leading the company he started in a student apartment.",
          citeIds: ["jet-delist-2025", "dealroom-groen-2025"],
          kind: "disclosed",
        },
        {
          text: "Inside Prosus, JET enters 2026 unburdened by Grubhub's losses, LSE dual-listing overhead, or quarterly shareholder impatience—and directly competing across Europe against a newly supercharged DoorDash (fresh off closing Deliveroo in October 2025) alongside Uber Eats and Delivery Hero's Glovo.",
          citeIds: ["prosus-jet-close", "oxera-ec-prosus"],
          kind: "analysis",
        },
        {
          text: "Whether Prosus unlocks the full potential of Lieferando, Thuisbezorgd.nl, and Just Eat UK through AI personalization and iFood-style operational rigor remains an open test. Either way, JET's quarter-century public arc stands as one of the clearest case studies in Orbitory's catalog: disciplined organic mastery can build an enduring European champion—yet one mistimed cross-Atlantic acquisition can rewrite a company's destiny overnight.",
          citeIds: ["jet-grubhub-sale", "prosus-jet-offer"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Snapshot (Post-Nov 2025)",
          body: "Ownership: Wholly owned subsidiary of Prosus N.V. (€4.1B equity value / €20.30 per share) · Delisted: Euronext Amsterdam Nov 17, 2025 · Last Full Public Year (FY24): €26.3B GTV, €5.085B Revenue, €460M Adj. EBITDA, €104M FCF.",
          kind: "disclosed",
          citeIds: ["jet-delist-2025", "jet-ar24"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Voices Around Europe's Legacy Takeout Network",
    note: "Paraphrased stakeholder perspectives synthesized from JET annual reports, regulatory filings, and public press coverage—not verbatim quotes.",
    items: [
      {
        role: "Scoober Courier",
        dateContext: "Continental Europe employed model vs. gig debates",
        summary:
          "Employed couriers in Germany and the Netherlands frequently appreciate predictable hourly wages, provided e-bikes, and paid leave compared with pure gig platforms, though unions still negotiate around workload, weather gear, and contract renewals.",
        citeIds: ["jet-ar24", "jet-history"],
      },
      {
        role: "Independent Takeaway Owner",
        dateContext: "UK, NL & German neighborhood kitchens",
        summary:
          "Local pizzerias and curry houses credit Just Eat, Thuisbezorgd.nl, and Lieferando for decades of steady order volume, while pushing back on rising TopRank ad pressure and fee increases.",
        citeIds: ["jet-ar24"],
      },
      {
        role: "Consumer",
        dateContext: "Brand habit vs. modern app UX",
        summary:
          "Longtime diners trust the orange brands' reliability and wide neighborhood takeaway selection, though younger urban users often cross-shop Uber Eats, Deliveroo, or Wolt for live tracking and bundled groceries.",
        citeIds: ["jet-ar24"],
      },
      {
        role: "Investor / Analyst",
        dateContext: "Grubhub write-down & €4.1B Prosus exit",
        summary:
          "Public investors praised JET's FY24 €104M Free Cash Flow rebound and clean Grubhub exit, yet broadly viewed the €4.1B Prosus takeover as a bittersweet coda following the costly 2021 U.S. deal.",
        citeIds: ["prosus-jet-offer", "jet-grubhub-sale"],
      },
    ],
  },
  sources: [
    {
      id: "prosus-jet-offer",
      title: "Prosus to acquire Just Eat Takeaway.com for €20.30/share (~€4.1B)",
      publisher: "Prosus N.V.",
      url: "https://www.prosus.com/news/",
      publishedDate: "2025-02-24",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "prosus-jet-close",
      title: "Prosus completes takeover of Just Eat Takeaway.com following regulatory clearance",
      publisher: "Prosus N.V.",
      url: "https://www.prosus.com/news/",
      publishedDate: "2025-10",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "jet-delist-2025",
      title: "Final trading (Nov 14) and delisting of Just Eat Takeaway.com on Euronext Amsterdam (Nov 17, 2025)",
      publisher: "Just Eat Takeaway.com Corporate News",
      url: "https://www.justeattakeaway.com/news/",
      publishedDate: "2025-11",
      accessedDate: "2026-12-26",
      type: "Official company release",
      note: "Prosus held 98.19% post-closing acceptance period and initiated statutory squeeze-out proceedings.",
    },
    {
      id: "jet-grubhub-sale",
      title: "Just Eat Takeaway.com announces agreement to sell Grubhub to Wonder ($650M EV)",
      publisher: "Just Eat Takeaway.com Corporate News",
      url: "https://www.justeattakeaway.com/news/",
      publishedDate: "2024-11-13",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "jet-grubhub-close",
      title: "Just Eat Takeaway.com completes sale of Grubhub to Wonder Group",
      publisher: "Just Eat Takeaway.com Corporate News",
      url: "https://www.justeattakeaway.com/news/",
      publishedDate: "2025-01",
      accessedDate: "2026-12-26",
      type: "Official company release",
      note: "Included transfer of $500M senior notes; net cash proceeds capped at up to $50M.",
    },
    {
      id: "jet-ar24",
      title: "Just Eat Takeaway.com Full-Year 2024 Results & Annual Report",
      publisher: "Just Eat Takeaway.com N.V.",
      url: "https://www.justeattakeaway.com/investors/",
      publishedDate: "2025-02-24",
      accessedDate: "2026-12-26",
      type: "Annual report",
      note: "FY24 GTV (€26.3B), Revenue (€5,085M), Adj. EBITDA (€460M), Net Loss (€1,645M), FCF (€104M).",
    },
    {
      id: "jet-ar23",
      title: "Just Eat Takeaway.com Full-Year 2023 Results",
      publisher: "Just Eat Takeaway.com N.V.",
      url: "https://www.justeattakeaway.com/investors/",
      publishedDate: "2024-02",
      accessedDate: "2026-12-26",
      type: "Annual report",
      note: "FY23 GTV (€26.4B), Revenue (€5,148M), Adj. EBITDA (€324M), Net Loss (€1,846M).",
    },
    {
      id: "jet-ar22",
      title: "Just Eat Takeaway.com Full-Year 2022 Results",
      publisher: "Just Eat Takeaway.com N.V.",
      url: "https://www.justeattakeaway.com/investors/",
      publishedDate: "2023-03",
      accessedDate: "2026-12-26",
      type: "Annual report",
      note: "FY22 GTV (€28.2B), Revenue (€5.6B), Adj. EBITDA (€19M).",
    },
    {
      id: "oxera-ec-prosus",
      title: "European Commission conditional approval of Prosus / Just Eat Takeaway.com",
      publisher: "Oxera",
      url: "https://www.oxera.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "guardian-lse-delist",
      title: "Just Eat Takeaway delists from London Stock Exchange",
      publisher: "The Guardian",
      url: "https://www.theguardian.com/",
      publishedDate: "2024-12",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "techcrunch-grubhub-25",
      title: "Wonder completes $650M acquisition of Grubhub from Just Eat Takeaway",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/",
      publishedDate: "2025-01",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "dealroom-groen-2025",
      title: "Jitse Groen steps down as Just Eat Takeaway CEO after Prosus deal",
      publisher: "Dealroom",
      url: "https://dealroom.co/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "jet-history",
      title: "Just Eat Takeaway.com Our Story & Company History",
      publisher: "Just Eat Takeaway.com",
      url: "https://www.justeattakeaway.com/about-us/",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Official company site",
    },
    {
      id: "wiki-jet",
      title: "Just Eat Takeaway (orientation reference only)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Just_Eat_Takeaway",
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
      asset: "Hybrid marketplace/Scoober flow, money flow, and FY22–FY24 GTV/Revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams rendered from Just Eat Takeaway.com annual reports.",
    },
  ],
  lastVerified: "2026-12-26",
};
