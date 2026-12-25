import type { CompanyBook } from "../types";

export const deliveryHeroBook: CompanyBook = {
  slug: "delivery-hero",
  name: "Delivery Hero",
  editionNumber: "Story 08",
  subtitle:
    "From a Berlin roll-up of local takeout sites to a 70-country portfolio spanning Talabat, Baemin, Glovo, foodpanda, and HungerStation",
  parentRelationship:
    "Independent publicly listed parent company: Delivery Hero SE (FWB: DHER, Frankfurt Stock Exchange Prime Standard; listed June 2017). Controlling majority shareholder of talabat Holding plc (DFM: TALABAT, IPO December 10, 2024), Woowa Brothers (Baedal Minjok / Baemin), Glovo, foodpanda, HungerStation, and PedidosYa.",
  currentStatus:
    "Publicly listed (FWB: DHER) · FY25 GMV €49.2B, Total Segment Revenue €14.1B, Adj. EBITDA €903M, positive Free Cash Flow (>€200M) · Talabat spun out via $2.0B DFM IPO (Dec 2024)",
  founded: "May 2011 (Berlin, Germany)",
  founders: ["Niklas Östberg", "Fabian Siegel", "Lukasz Gadowski", "Kolja Hebenstreit"],
  headquarters: "Berlin, Germany",
  geographies:
    "Roughly 70 countries across Europe, Asia, MENA, and Latin America — operating regional champions including Baedal Minjok / Baemin (South Korea), foodpanda (APAC), Talabat & HungerStation (MENA), Glovo (Southern/Eastern Europe & Africa), PedidosYa (Latin America), and Yemeksepeti (Turkey).",
  primaryOffering:
    "Multi-brand local-commerce marketplace, own-delivery logistics network, high-frequency Advertising/AdTech platform, and Integrated Verticals (Dmarts quick-commerce dark stores), managed as a decentralized portfolio of local market leaders.",
  oneMinuteSummary:
    "Founded in Berlin in 2011, Delivery Hero refused to fight for a single domestic giant like DoorDash or Meituan. Instead, CEO Niklas Östberg built the world's most ambitious global portfolio of #1 regional food-delivery brands—selling its German home unit to Takeaway.com in 2019, acquiring South Korea's Woowa Brothers ($4B deal announced December 2019), taking sole control of Spain's Glovo (July 2022), and scaling Dmarts quick commerce. After burning billions chasing growth, Delivery Hero pivoted forcefully toward profitability: reaching positive Adjusted EBITDA (€254M) in FY23, first positive Free Cash Flow in FY24 (~€100M), and €903M Adjusted EBITDA on €49.2B GMV in FY25. Its crown-jewel subsidiary Talabat completed 2024's largest global tech IPO ($2.0B on DFM), even as regulators hit the group with a blocked $600M foodpanda Taiwan sale to Grab and a landmark €329M EU antitrust fine over Glovo in June 2025.",
  readingTimeMinutes: 28,
  visual: {
    orbitIndex: 8,
    orbitRadius: 38.0,
    planetSize: 1.44,
    orbitSpeed: 0.013,
    startAngle: 3.45,
    color: "#ef4444",
    secondaryColor: "#7f1d1d",
    tagline:
      "Berlin's global portfolio of local delivery champions: Baemin, Talabat, Glovo, and foodpanda.",
    regionLabel: "Global (~70 countries)",
    foundingYear: 2011,
    parentNote: "FWB: DHER · Talabat DFM IPO (Dec 2024)",
  },
  flowDiagram: {
    title: "How Delivery Hero orchestrates decentralized brands atop shared logistics & AdTech",
    caption:
      "Orbitory-created original diagram summarizing Delivery Hero's multi-brand platform spanning marketplace restaurants, own-delivery fleets, and Dmarts quick commerce.",
    nodes: [
      {
        role: "Customer",
        summary: "Orders from the familiar local leader — Talabat in Dubai, Baemin in Seoul, Glovo in Barcelona, PedidosYa in Buenos Aires.",
        steps: [
          "Opens regional app tuned to local language, cuisine, cash/digital wallets, and holidays",
          "Shops restaurants, grocery chains, pharmacies, or Delivery Hero-owned Dmarts dark stores",
          "Uses local loyalty subscriptions (such as talabat pro or panda pro) for fee waivers",
        ],
      },
      {
        role: "Central Tech & AdTech",
        summary: "Shared Berlin-built dispatch routing, fraud defense, quick-commerce ERP, and global AdTech auctions.",
        steps: [
          "Runs algorithmic dispatch across own-delivery fleets while letting brands keep local identity",
          "Monetizes search and cart intent through sponsored listings and CPG retail-media campaigns",
          "Allocates capital dynamically between high-margin cash cows and emerging turnaround markets",
        ],
      },
      {
        role: "Merchants & Dmarts",
        summary: "Independent restaurants, enterprise QSR chains, grocers, and company-owned micro-warehouses.",
        steps: [
          "Restaurants choose marketplace listing (self-delivery) or full own-delivery fulfillment",
          "Dmarts fulfill curated groceries, fresh produce, and household staples in 20–30 minutes",
          "Retail and CPG partners purchase promotional visibility inside local app search feeds",
        ],
      },
      {
        role: "Courier Fleet",
        summary: "Local riders delivering across motorbikes, bicycles, and cars tailored to dense cities across four continents.",
        steps: [
          "Receives localized route batches factoring city traffic, heat restrictions, and building access",
          "Handles both prepaid digital checkouts and cash-on-delivery collections in emerging markets",
          "Earns per-order fees, peak/weather incentives, and tips under diverse national labor regimes",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Delivery Hero's multi-vertical ecosystem",
    caption:
      "Orbitory-created original conceptual diagram. Unit economics differ sharply between high-margin Middle East markets (Talabat/HungerStation), South Korea (Baemin), and Integrated Verticals (Dmarts).",
    steps: [
      {
        actor: "Customer",
        action: "Pays checkout total",
        detail:
          "Food or grocery subtotal + delivery fee + service fee (where applied) + taxes/tips minus campaign vouchers or subscription waivers.",
      },
      {
        actor: "Delivery Hero (Group)",
        action: "Recognizes Total Segment Revenue",
        detail:
          "Marketplace commissions, own-delivery fees, AdTech advertising spend, subscription fees, plus principal gross merchandise sales from Dmarts dark stores.",
      },
      {
        actor: "Restaurant / Grocer",
        action: "Receives net order payout",
        detail:
          "Item subtotal minus contracted commission/delivery tier, merchant-funded discounts, and optional sponsored placement spend.",
      },
      {
        actor: "Rider / Logistics Partner",
        action: "Receives fulfillment compensation",
        detail:
          "Distance/order pay, weather bonuses, and local statutory social contributions via contractors, third-party fleets, or salaried employment models depending on jurisdiction.",
      },
    ],
    definitionsNote:
      "Note: Delivery Hero reports GMV (€49.2B in FY25) alongside Total Segment Revenue (€14.1B in FY25) and reconciles hyperinflation adjustments (notably Turkey/Argentina) in statutory IFRS statements. Integrated Verticals (Dmarts) revenue reflects owned-inventory retail sales, which boosted top-line growth while diluting percentage gross margin prior to reaching EBITDA break-even in FY25.",
  },
  timeline: [
    {
      date: "2011-05",
      title: "Founded in Berlin by Niklas Östberg and co-founders",
      summary:
        "Growing out of Sweden's OnlinePizza heritage and backed by Berlin startup builders including Team Europe and Rocket Internet later on, Delivery Hero launched with an explicit mandate to acquire and consolidate local food-ordering leaders across multiple countries.",
      category: "Origin",
      citeIds: ["wiki-delivery-hero", "dh-ir"],
    },
    {
      date: "2014–2016",
      title: "Acquires PedidosYa, Talabat, and Yemeksepeti",
      summary:
        "In a rapid sequence of international acquisitions—including Latin America's PedidosYa, Middle East pioneer Talabat (2015), and Turkey's Yemeksepeti (2015)—Delivery Hero assembled unrivaled leadership across fast-growing emerging markets.",
      category: "Acquisition",
      citeIds: ["wiki-delivery-hero", "dh-ir"],
    },
    {
      date: "2016-12",
      title: "Absorbs foodpanda across Asia and Eastern Europe",
      summary:
        "Delivery Hero acquired Rocket Internet's sprawling foodpanda brand, instantaneously establishing a foothold across Southeast Asia, Taiwan, Hong Kong, and Pakistan.",
      category: "Acquisition",
      citeIds: ["wiki-delivery-hero"],
    },
    {
      date: "2017-06",
      title: "Frankfurt Stock Exchange IPO (FWB: DHER)",
      summary:
        "Listed on Frankfurt's Prime Standard, arming Delivery Hero with public-equity currency to accelerate own-delivery logistics and regional M&A; later joined Germany's blue-chip DAX index in August 2020.",
      category: "Funding & Listing",
      citeIds: ["wiki-delivery-hero", "dh-ir"],
    },
    {
      date: "2018-12",
      title: "Sells German home operations to Takeaway.com",
      summary:
        "In a bold capital-allocation exit, Delivery Hero sold Lieferheld, Pizza.de, and foodora Germany to rival Takeaway.com for cash and equity—retreating from a bloody domestic battle to double down on Asia, MENA, and Latin America.",
      category: "Crisis & Exit",
      citeIds: ["wiki-delivery-hero", "dh-ir"],
    },
    {
      date: "2019-12",
      title: "Signs ~$4B Woowa Brothers (Baedal Minjok) deal",
      summary:
        "Announced a landmark ~$4 billion (€3.6B) agreement to acquire South Korea's dominant food-delivery platform Woowa Brothers (operator of Baemin); the deal closed in early 2021 following Korea Fair Trade Commission conditional remedies.",
      category: "Acquisition",
      citeIds: ["dh-woowa-2019", "dh-woowa-close"],
    },
    {
      date: "2022-07",
      title: "Takes majority/sole control of Spain's Glovo",
      summary:
        "Having first bought a minority stake in Glovo in July 2018, Delivery Hero stepped up to controlling ownership in July 2022, adding deep Southern European, Eastern European, and African coverage.",
      category: "Acquisition",
      citeIds: ["eu-dh-glovo-2025", "dh-ir"],
    },
    {
      date: "2023",
      title: "First full-year positive Adjusted EBITDA (€254M)",
      summary:
        "Shifting firmly away from growth-at-all-costs, Delivery Hero achieved €9.94B in Total Segment Revenue and its first full-year positive Adjusted EBITDA of €254M while narrowing Dmarts losses.",
      category: "Funding & Listing",
      citeIds: ["dh-ar24", "dh-ir"],
    },
    {
      date: "2024-12-10",
      title: "Talabat completes $2.0B IPO on Dubai Financial Market",
      summary:
        "Delivery Hero listed a 20% stake in MENA jewel talabat Holding plc on DFM at AED 1.60/share—raising $2.0B at a $10.1B implied market cap, 2024's largest global tech IPO—while retaining long-term majority ownership to help deleverage convertible debt.",
      category: "Funding & Listing",
      citeIds: ["talabat-ipo-2024", "dh-ir"],
    },
    {
      date: "2024–2025",
      title: "Taiwan FTC blocks $600M foodpanda Taiwan sale to Grab",
      summary:
        "Delivery Hero's planned divestment of foodpanda Taiwan to Grab (announced May 2024 / revised structures referenced through 2025) was blocked by Taiwan's Fair Trade Commission on competition and market-dominance grounds.",
      category: "Regulation & Labor",
      citeIds: ["tw-ftc-foodpanda", "dh-ir"],
    },
    {
      date: "2025-06-02",
      title: "EU fines Delivery Hero & Glovo €329M in landmark cartel case",
      summary:
        "The European Commission imposed a €329M settlement fine—its first-ever 'no-poach' agreement sanction and first penalty for anti-competitive misuse of a minority shareholding—covering conduct between July 2018 and July 2022.",
      category: "Regulation & Labor",
      citeIds: ["eu-dh-glovo-2025", "dh-eu-fine-2025"],
    },
    {
      date: "2025",
      title: "FY25 delivers €49.2B GMV, €903M Adj. EBITDA, >€200M FCF",
      summary:
        "Delivery Hero logged a second straight year of positive Free Cash Flow (>€200M), Total Segment Revenue of €14.1B, and full-year EBITDA break-even across its Integrated Verticals (Dmarts) unit.",
      category: "Funding & Listing",
      citeIds: ["dh-ar25", "dh-ir"],
    },
  ],
  growthSeries: {
    title: "Delivery Hero annual scale: GMV vs. Total Segment Revenue (FY22–FY25)",
    subtitle:
      "FWB: DHER reported consolidated figures in EUR billion (calendar fiscal years ending December 31).",
    currency: "EUR billion",
    unit: "billion",
    periodNote: "FY22–FY25 (calendar years ended Dec 31)",
    sourceNote: "Delivery Hero SE Annual Reports & FY25 Preliminary/Annual Disclosures.",
    citeIds: ["dh-ar25", "dh-ar24", "dh-ar22"],
    primaryLabel: "GMV (EUR B)",
    primaryPoints: [
      { period: "FY22", value: 42.8 },
      { period: "FY23", value: 45.3 },
      { period: "FY24", value: 48.8 },
      { period: "FY25", value: 49.2 },
    ],
    secondaryLabel: "Total Segment Revenue (EUR B)",
    secondaryPoints: [
      { period: "FY22", value: 8.57 },
      { period: "FY23", value: 9.94 },
      { period: "FY24", value: 12.8 },
      { period: "FY25", value: 14.1 },
    ],
    caveat:
      "Figures reflect reported group GMV and Total Segment Revenue in EUR billion; hyperinflation accounting rules (IAS 29 for Turkey and Argentina) and FX depreciation create divergence between reported EUR growth and constant-currency / like-for-like growth (e.g., FY25 GMV grew +9% like-for-like vs. +0.8% reported). Adjusted EBITDA turned solidly positive from €254M (FY23) to €693M (FY24) and €903M (FY25).",
  },
  strategicBets: [
    {
      title: "Portfolio of #1 local brands instead of one global app",
      when: "2011–2025",
      bet: "Acquire entrenched regional pioneers (Talabat, Baemin, Yemeksepeti, PedidosYa, Glovo) and preserve their trusted consumer brands while consolidating tech, routing, and AdTech behind the scenes.",
      whyItMadeSense:
        "Local food culture, payment habits (cash vs. digital wallet), and brand memory vary wildly between Seoul, Dubai, Buenos Aires, and Madrid—making a one-brand global blitz expensive and culturally clumsy.",
      outcome:
        "Built #1 market positions across dozens of countries spanning €49.2B in FY25 GMV—far broader geographically than any U.S. or Chinese peer.",
      tradeoff:
        "Managing roughly 70 countries creates immense legal, FX, hyperinflation, regulatory, and governance complexity—evident in both Taiwan and Brussels antitrust rulings.",
      analysisLabel: "Observed outcome",
      citeIds: ["dh-ar25", "dh-ir"],
    },
    {
      title: "Retreating from Germany to fund Asia, MENA & Latin America",
      when: "2018–2019",
      bet: "Sell its German home business to Takeaway.com rather than bleed marketing cash in a mature European deadlock, redeploying proceeds into higher-growth MENA and Woowa Brothers (South Korea).",
      whyItMadeSense:
        "In local delivery, being a distant #2 yields structurally worse courier density than owning clear #1 leadership in faster-growing regions with favorable take rates.",
      outcome:
        "Talabat and HungerStation became crown-jewel profit engines—culminating in Talabat's $2.0B DFM IPO—while Baemin delivered massive South Korean scale.",
      tradeoff:
        "Exited its largest home-country economy right before pandemic lockdowns lifted German delivery volumes, while intensifying reliance on volatile FX/emerging-market regimes.",
      analysisLabel: "Observed outcome",
      citeIds: ["dh-woowa-2019", "talabat-ipo-2024"],
    },
    {
      title: "Listing Talabat separately on DFM (Dec 2024)",
      when: "2024",
      bet: "Carve out a 20% stake in Talabat on the Dubai Financial Market to crystallize hidden sum-of-the-parts value and pay down parent-level convertible bonds.",
      whyItMadeSense:
        "European public investors historically slapped a steep conglomerate discount on Delivery Hero's stock due to debt leverage, Asian turnarounds, and EU fines—masking Talabat's extraordinary Gulf cash generation.",
      outcome:
        "Raised $2.0B at an implied $10.1B valuation (the largest global tech IPO of 2024) while Delivery Hero kept controlling majority ownership and strengthened group liquidity.",
      tradeoff:
        "Added minority-shareholder governance complexity and coincided with Meituan's Keeta entering neighboring Gulf markets (Saudi Arabia in late 2024), putting regional multiples under scrutiny.",
      analysisLabel: "Mixed outcome",
      citeIds: ["talabat-ipo-2024", "dh-ar24"],
    },
    {
      title: "Scaling Integrated Verticals (Dmarts quick commerce)",
      when: "2020–2025",
      bet: "Build company-operated micro-warehouses (Dmarts) across Asia, MENA, Europe, and LatAm to deliver groceries in 20–30 minutes alongside hot meals.",
      whyItMadeSense:
        "Unlike pure meal delivery, owned dark stores capture higher retail gross margins over time, lift order frequency across off-peak hours, and lock households into subscriptions.",
      outcome:
        "After years of heavy startup burn, Integrated Verticals achieved full-year Adjusted EBITDA break-even in FY25—proving dark stores can operate sustainably inside a multi-vertical ecosystem.",
      tradeoff:
        "Inventory risk, warehouse lease obligations, and regulatory pushback (such as local retailer lobbying) weighed heavily on Delivery Hero's cash flow during 2021–2023.",
      analysisLabel: "Mixed outcome",
      citeIds: ["dh-ar25", "dh-ar24"],
    },
  ],
  criticisms: [
    {
      theme: "€329M EU antitrust fine: 'no-poach' cartel and Glovo minority stake",
      period: "Historic",
      summary:
        "On June 2, 2025, the European Commission fined Delivery Hero and Glovo €329 million under a settlement procedure—its first-ever decision sanctioning a reciprocal 'no-poach' hiring restriction between competitors and its first case penalizing the anti-competitive misuse of a minority shareholding (between July 2018 and Delivery Hero's July 2022 takeover of Glovo) to share sensitive data and carve up European markets.",
      companyResponse:
        "Delivery Hero cooperated with the European Commission to reach a settlement closure, noting it had already updated internal governance firewalls and antitrust compliance controls across its portfolio.",
      citeIds: ["eu-dh-glovo-2025", "dh-eu-fine-2025"],
    },
    {
      theme: "Convertible-bond debt load and capital-allocation criticism",
      period: "Both",
      summary:
        "Activist and institutional equity investors repeatedly questioned Delivery Hero's aggressive debt-funded M&A spree during the zero-rate era, pointing to billions in convertible bonds, persistent statutory losses, and recurring divestment headlines (such as foodpanda Asia talks).",
      companyResponse:
        "Management pivoted decisively toward Free Cash Flow (>€200M in FY25), raised $2.0B via Talabat's December 2024 IPO, and executed targeted convertible bond buybacks to strengthen the balance sheet.",
      citeIds: ["dh-ar24", "dh-ar25", "talabat-ipo-2024"],
    },
    {
      theme: "Rider classification lawsuits across Spain (Glovo) and Europe",
      period: "Ongoing",
      summary:
        "Subsidiary Glovo faced prolonged regulatory and labor-ministry penalties in Spain under the country's Rider Law over independent-contractor classification, social-security arrears, and algorithmic management disputes—mirroring broader EU Platform Work Directive debates.",
      companyResponse:
        "Glovo adjusted operating models over time—including announcing shifts toward contracted employment frameworks in Spain—while Delivery Hero emphasizes compliance with local labor statutes in each market.",
      citeIds: ["dh-ir", "eu-dh-glovo-2025"],
    },
    {
      theme: "Merchant fee friction and blocked regional consolidation",
      period: "Both",
      summary:
        "In dominant markets such as South Korea (Baemin) and Taiwan (foodpanda), regulators and restaurant associations frequently challenge commission tiers, packaging charges, and market-power concentration. In Taiwan, the Fair Trade Commission blocked the planned sale of foodpanda Taiwan to Grab over fears of a near-monopoly.",
      companyResponse:
        "Delivery Hero maintains that competition remains intense from well-funded global rivals (Coupang Eats in Korea, Keeta in MENA, Uber Eats in Taiwan) and works with local trade authorities on tiered merchant pricing.",
      citeIds: ["tw-ftc-foodpanda", "dh-woowa-close"],
    },
  ],
  metricsChapter: [
    {
      term: "Gross Merchandise Value (GMV)",
      shortLabel: "GMV",
      plainDefinition:
        "Total EUR value of restaurant meals, groceries, and retail orders placed across Delivery Hero's consolidated portfolio (including taxes, fees, and tips where applicable).",
      formula: "Sum of completed customer order values translated into EUR",
      workedExample:
        "Illustrative: A €25 dinner in Madrid + a €40 grocery run in Dubai both count toward the €49.2B FY25 GMV total.",
      decisionUse:
        "Primary gauge of consumer demand and regional market-share defense.",
      caveat:
        "Weak currencies in Turkey, Argentina, or South Korea compress reported EUR GMV relative to local constant-currency order growth.",
      companyObservedValue: "€49.2B",
      companyObservedPeriod: "FY25 (+9% like-for-like YoY)",
      valueStatus: "Disclosed",
      citeIds: ["dh-ar25"],
    },
    {
      term: "Total Segment Revenue",
      shortLabel: "Segment Rev",
      plainDefinition:
        "Delivery Hero's headline top-line operating metric combining platform commissions, own-delivery fees, AdTech revenue, and principal Dmarts grocery sales (before certain voucher deductions/IFRS adjustments).",
      formula: "Sum of regional segment revenues + Integrated Verticals revenue − intersegment eliminations",
      workedExample:
        "Illustrative: Grew from €8.57B in FY22 to €14.1B in FY25 (+64.5% over three years).",
      decisionUse:
        "Tracks monetization expansion from own-delivery conversion, advertising, and quick commerce.",
      caveat:
        "Dmarts gross inventory sales inflate Total Segment Revenue relative to pure commission-only platforms.",
      companyObservedValue: "€14.1B",
      companyObservedPeriod: "FY25 (up from €12.8B in FY24)",
      valueStatus: "Disclosed",
      citeIds: ["dh-ar25"],
    },
    {
      term: "Segment Revenue Take Rate",
      shortLabel: "Take Rate",
      plainDefinition:
        "Total Segment Revenue divided by GMV, indicating how many cents Delivery Hero captures per euro of order flow.",
      formula: "(Total Segment Revenue / GMV) × 100",
      workedExample:
        "Illustrative: FY25 €14.1B / €49.2B ≈ 28.7% (vs. ~20.0% in FY22).",
      decisionUse:
        "Reveals the rapid mix shift from low-take-rate marketplace orders to own-delivery, AdTech, and Dmarts.",
      caveat:
        "Not directly comparable to DoorDash (~13.4%) or Instacart (~10.1%) because principal Dmarts inventory sales are baked into the numerator.",
      companyObservedValue: "~28.7%",
      companyObservedPeriod: "FY25 (calculated from reported GMV & Segment Rev)",
      valueStatus: "Calculated",
      citeIds: ["dh-ar25"],
    },
    {
      term: "Adjusted EBITDA",
      shortLabel: "Adj. EBITDA",
      plainDefinition:
        "Non-IFRS operating profitability measure stripping out interest, taxes, D&A, share-based compensation, legal settlements (such as the EU fine), and restructuring.",
      formula: "Operating Income + D&A + SBC + Non-recurring Adjustments",
      workedExample:
        "Illustrative: Swung from deep losses in FY21–FY22 to €254M (FY23), €693M (FY24), and €903M (FY25).",
      decisionUse:
        "Core scorecard of Delivery Hero's multi-year turnaround from cash burner to cash generator.",
      caveat:
        "Excludes heavy cash items like convertible-bond interest, antitrust fines, and certain tax payments.",
      companyObservedValue: "€903M",
      companyObservedPeriod: "FY25 (+30% YoY vs. €693M in FY24)",
      valueStatus: "Disclosed",
      citeIds: ["dh-ar25", "dh-ar24"],
    },
    {
      term: "Free Cash Flow (FCF)",
      shortLabel: "Free Cash Flow",
      plainDefinition:
        "Cash remaining after operating costs, working capital, leases, and capital expenditures—used to pay debt or reinvest.",
      formula: "Operating Cash Flow − CapEx − Lease Payments (per company definition)",
      workedExample:
        "Illustrative: First positive full-year FCF (~€99–100M) in FY24, doubling past >€200M in FY25.",
      decisionUse:
        "Crucial solvency metric given Delivery Hero's convertible-bond maturities.",
      caveat:
        "Typically excludes extraordinary antitrust fine settlements and M&A proceeds (like Talabat IPO cash).",
      companyObservedValue: ">€200M",
      companyObservedPeriod: "FY25 (FY24: ~€99–100M)",
      valueStatus: "Disclosed",
      citeIds: ["dh-ar25", "dh-ar24"],
    },
    {
      term: "Integrated Verticals (Dmarts) Profitability",
      shortLabel: "Dmarts EBITDA",
      plainDefinition:
        "Standalone Adjusted EBITDA performance of Delivery Hero's owned quick-commerce dark-store network.",
      formula: "Dmarts Merchandise Gross Profit + Ad Revenue − Picking, Rent, Shrink & Logistics",
      workedExample:
        "Illustrative: Reached full-year EBITDA break-even in FY25 after years of heavy expansion losses.",
      decisionUse:
        "Tests whether owned 20-minute dark stores can earn positive economics outside peak urban hubs.",
      caveat:
        "Country-by-country store-level payback periods and spoilage rates remain undisclosed.",
      companyObservedValue: "EBITDA break-even",
      companyObservedPeriod: "FY25 milestone",
      valueStatus: "Disclosed",
      citeIds: ["dh-ar25"],
    },
    {
      term: "Country-Level Cohort LTV/CAC",
      shortLabel: "Country LTV/CAC",
      plainDefinition:
        "Ratio of customer lifetime gross margin to marketing acquisition cost across each of Delivery Hero's ~70 markets.",
      formula: "Customer Gross Margin LTV / Customer Acquisition Cost",
      workedExample:
        "Illustrative: Mature MENA hubs show rapid payback while newly contested Korean or Latin American cities require heavier vouchers.",
      decisionUse:
        "Guides where management invests aggressively versus prunes or divests.",
      caveat:
        "Granular city-level and brand-level LTV/CAC cohorts are not publicly reported.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Internal portfolio metric",
      valueStatus: "Not disclosed",
      citeIds: ["dh-ir"],
    },
  ],
  chapters: {
    intro: {
      id: "intro",
      number: "01",
      title: "The Accidental Empire of Local Delivery Leaders",
      eyebrow: "Opening Portrait",
      lead: "While DoorDash conquered suburban America and Meituan mastered China, Berlin's Delivery Hero stitched together a sprawling federation of seventy countries—and finally made the cash machine turn positive.",
      paragraphs: [
        {
          text: "No logo on Earth captures Delivery Hero's true reach because customers rarely see the parent company's name. Order shawarma in Dubai and you tap Talabat; crave fried chicken in Seoul and you open Baedal Minjok; grab pharmacy essentials in Barcelona and a yellow Glovo rider arrives; buy noodles in Taipei or Bangkok and foodpanda appears at the door; summon dinner in Buenos Aires and PedidosYa takes the order. Delivery Hero built the industry's largest holding company of localized #1 champions.",
          kind: "analysis",
        },
        {
          text: "For years, financial markets doubted whether such a sprawling, debt-funded federation could ever outrun its losses. Yet between FY22 and FY25, Berlin engineered a remarkable operational pivot: Total Segment Revenue climbed from €8.57 billion to €14.1 billion, GMV reached €49.2 billion, Adjusted EBITDA swung into €903 million, and Free Cash Flow crossed €200 million for a second straight year—even as Integrated Verticals (Dmarts) reached full-year EBITDA break-even.",
          citeIds: ["dh-ar25", "dh-ar24"],
          kind: "disclosed",
        },
        {
          text: "That turnaround unfolded alongside high-stakes corporate drama. In December 2024, Delivery Hero spun a 20% stake of crown jewel Talabat onto the Dubai Financial Market for $2.0 billion—the largest global tech IPO of the year. Months later, Taiwan blocked a $600 million sale of foodpanda Taiwan to Grab, and Brussels hit Delivery Hero and Glovo with a historic €329 million EU antitrust fine. This monograph explores how Berlin built an unrivaled geographic map—and why defending it has become the defining test of Niklas Östberg's tenure.",
          citeIds: ["talabat-ipo-2024", "tw-ftc-foodpanda", "eu-dh-glovo-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "One Parent, Many Local Champions",
          body: "Major operating brands under Delivery Hero SE (FWB: DHER): Talabat (MENA, DFM-listed subsidiary), HungerStation (Saudi Arabia), Baedal Minjok / Baemin (South Korea), foodpanda (APAC), Glovo (Europe/Africa), PedidosYa (LatAm), Yemeksepeti (Turkey).",
          kind: "disclosed",
          citeIds: ["dh-ir"],
        },
        {
          title: "Profitability Turnaround",
          body: "Adjusted EBITDA progressed from €254M (FY23) → €693M (FY24) → €903M (FY25), while Free Cash Flow crossed >€200M in FY25.",
          kind: "disclosed",
          citeIds: ["dh-ar25", "dh-ar24"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      title: "Berlin's Roll-Up Machine",
      eyebrow: "Founding Story",
      lead: "Before anyone uttered 'super-app,' Niklas Östberg realized that online food ordering had brutal winner-take-most physics—so he hunted countries where winners were still up for grabs.",
      paragraphs: [
        {
          text: "Delivery Hero's roots lie in Sweden, where Niklas Östberg co-founded OnlinePizza in 2008 and learned firsthand how sticky digital takeout marketplaces become once a city hits tipping-point liquidity. In May 2011, Östberg joined Fabian Siegel, Lukasz Gadowski, and Kolja Hebenstreit in Berlin to launch Delivery Hero—not just as a single German startup, but as a cross-border holding platform designed to acquire, finance, and scale regional restaurant-ordering pioneers simultaneously.",
          citeIds: ["wiki-delivery-hero", "dh-ir"],
          kind: "reporting",
        },
        {
          text: "Early Berlin venture culture thrived on speed, aggressive M&A, and operational benchmarking across continents. While competitors treated food delivery as a Silicon Valley software play, Delivery Hero studied fax-machine order terminals in Turkey, cash-on-delivery expectations in the Gulf, and street-level coupon wars in Latin America. Capital flowed systematically into markets where incumbents lacked mobile polish—buying PedidosYa in South America, Yemeksepeti in Turkey, and Talabat across the Middle East.",
          citeIds: ["wiki-delivery-hero", "dh-ir"],
          kind: "reporting",
        },
        {
          text: "A pivotal early catalyst was absorbing Rocket Internet's foodpanda portfolio in December 2016, vaulting Delivery Hero into high-growth Asian metros overnight. Six months later, in June 2017, the company floated on the Frankfurt Stock Exchange (DHER)—securing permanent institutional funding that fueled its transformation from passive fax-to-order aggregator into a logistics powerhouse.",
          citeIds: ["wiki-delivery-hero", "dh-ir"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Capital Allocation as a Core Product",
          body: "Unlike product-first founders who spend ten years perfecting one city, Delivery Hero treated country selection, M&A timing, and portfolio exits as its core competitive weapon.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      title: "Strategic Retreat, Mega-Deals, and the Talabat Carve-Out",
      eyebrow: "Corporate Evolution",
      lead: "Few public companies have traded more territory in a single decade—selling Germany, buying Korea's giant, seizing Glovo, and taking Talabat public in Dubai.",
      paragraphs: [
        {
          text: "Delivery Hero's boldest early maneuver came in December 2018 when it sold its German domestic operations (Lieferheld, Pizza.de, foodora) to Dutch rival Takeaway.com. Analysts were stunned to see a DAX-bound Berlin icon exit its own backyard. Yet Östberg traded a slow, fiercely contested European stalemate for liquid cash and equity—immediately pivoting toward faster-growing horizons. One year later, in December 2019, Delivery Hero announced a blockbuster ~$4 billion agreement to acquire South Korea's Woowa Brothers (operator of Baedal Minjok), closing in early 2021 after KFTC remedies.",
          citeIds: ["wiki-delivery-hero", "dh-woowa-2019", "dh-woowa-close"],
          kind: "disclosed",
        },
        {
          text: "Pandemic tailwinds briefly pushed Delivery Hero into Germany's blue-chip DAX index (August 2020) and financed its push into company-operated Dmarts dark stores alongside a July 2022 step-up to controlling ownership of Spain's Glovo. When interest rates spiked in 2022–2023, the market punished unprofitable debt-heavy growth stocks mercilessly—forcing Delivery Hero into an intense pivot toward operational efficiency, AdTech expansion, and cash-flow discipline.",
          citeIds: ["wiki-delivery-hero", "eu-dh-glovo-2025", "dh-ar24"],
          kind: "reporting",
        },
        {
          text: "The culmination of that restructuring arrived on December 10, 2024: talabat Holding plc debuted on the Dubai Financial Market at AED 1.60/share, raising $2.0 billion for a 20% stake at a $10.1 billion valuation—the largest global technology IPO of 2024. The carve-out gave Delivery Hero balance-sheet breathing room just as regulatory headwinds intensified with Taiwan blocking its planned foodpanda sale to Grab and the European Commission imposing a landmark €329 million antitrust settlement in June 2025.",
          citeIds: ["talabat-ipo-2024", "tw-ftc-foodpanda", "eu-dh-glovo-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Talabat's Historic DFM Debut",
          body: "20% stake sold at AED 1.60/share · $2.0B gross proceeds · $10.1B implied market cap on December 10, 2024 · Delivery Hero remains long-term controlling majority shareholder.",
          kind: "disclosed",
          citeIds: ["talabat-ipo-2024"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      title: "Shared Dispatch, Local Faces, and the Dmart Network",
      eyebrow: "Product Architecture",
      lead: "The trickiest engineering problem in Delivery Hero isn't routing a moped—it is building modular platform software that serves Dubai skyscrapers, Seoul alleys, and Buenos Aires cash buyers at once.",
      paragraphs: [
        {
          text: "Delivery Hero balances decentralization at the front door with shared leverage underneath. Consumers in every country experience local branding, culturally tuned checkout flows (including cash-on-delivery reconciliation across emerging economies and instant mobile wallets across Korea and Southeast Asia), and tailored subscription passes like talabat pro. Behind the scenes, Berlin-led engineering teams maintain common dispatch engines, fraud shields, vendor portals, and machine-learning prep-time predictors reused across dozens of countries.",
          citeIds: ["dh-ir"],
          kind: "analysis",
        },
        {
          text: "The group's second pillar—Integrated Verticals—runs thousands of SKUs inside compact, delivery-only Dmarts dark stores. Software predicts hyper-local neighborhood velocity (ice bags during Gulf heatwaves, baby formula in suburban Madrid, fresh scallions in Singapore) so pickers assemble twenty-item baskets inside minutes for rapid handover to the same rider fleet handling hot restaurant dinners.",
          citeIds: ["dh-ar25", "dh-ar24"],
          kind: "disclosed",
        },
        {
          text: "Tying both worlds together is Delivery Hero's rapidly scaling AdTech layer. Local restaurants bid for top search placement during dinner spikes, while multinational CPG brands run regional retail-media campaigns inside Dmarts and grocery partner feeds. Because advertising carries far higher gross margins than physical scooter dispatch, AdTech sits at the heart of Delivery Hero's post-2023 earnings recovery.",
          citeIds: ["dh-ar25"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Why Local Cash-on-Delivery Still Matters",
          body: "In parts of MENA, Asia, and Latin America, supporting cash orders with real-time rider wallet reconciliation unlocked tens of millions of unbanked households invisible to card-only competitors.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      title: "From Heavy Burn to €903M Adjusted EBITDA",
      eyebrow: "Unit Economics & Financials",
      lead: "Delivery Hero's FY22–FY25 trajectory is one of global tech's sharpest pivots from expansion-driven cash burn to repeatable Free Cash Flow.",
      paragraphs: [
        {
          text: "Headline scale expanded steadily across four consecutive years: GMV rose from €42.8 billion (FY22) to €45.3 billion (FY23), €48.8 billion (FY24), and €49.2 billion (FY25)—with FY25 reflecting roughly +9% like-for-like growth despite severe foreign-exchange and hyperinflation headwinds in Turkey and Argentina. Over the same span, Total Segment Revenue surged from €8.57 billion (FY22) to €9.94 billion (FY23), €12.8 billion (FY24), and €14.1 billion (FY25).",
          citeIds: ["dh-ar22", "dh-ar24", "dh-ar25"],
          kind: "disclosed",
        },
        {
          text: "The profit bridge explains how management regained investor credibility. Adjusted EBITDA crossed into positive territory at €254 million in FY23, nearly tripled to €693 million in FY24 (+173% YoY), and rose another 30% to €903 million in FY25. Crucially, Free Cash Flow—the metric bondholders watched most anxiously—flipped positive at roughly €99–100 million in FY24 and more than doubled past €200 million in FY25.",
          citeIds: ["dh-ar24", "dh-ar25"],
          kind: "disclosed",
        },
        {
          text: "Even more telling is the turnaround in Integrated Verticals (Dmarts). Critics long argued owned dark stores were a permanent capital sink akin to collapsed instant-grocery startups like Gorillas and Getir. By pruning weak stores, raising basket sizes, boosting private-label and AdTech mix, and sharing courier pools, Delivery Hero brought Integrated Verticals to full-year Adjusted EBITDA break-even in FY25.",
          citeIds: ["dh-ar25"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Hyperinflation & FX Caveat",
          body: "Reporting in EUR from high-inflation markets (Turkey, Argentina) introduces IAS 29 distortions—always evaluate Delivery Hero's reported EUR growth alongside like-for-like constant-currency metrics.",
          kind: "analysis",
        },
        {
          title: "Not Disclosed",
          body: "City-level cohort LTV/CAC, exact merchant commission tiers per country, and store-by-store Dmart shrinkage/payback figures are kept confidential.",
          kind: "unknown",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      title: "Defending Four Continents Against New Invaders",
      eyebrow: "Competitive Strategy",
      lead: "Owning #1 positions across four regions once looked like an unassailable fortress—until Coupang Eats, Meituan's Keeta, and DoorDash-backed rivals started testing every wall.",
      paragraphs: [
        {
          text: "Delivery Hero's traditional moat relied on local density and fragmented competition. That formula still yields exceptional cash flow in markets where rivals are scarce, exemplified by Talabat's dominance across the UAE, Kuwait, Oman, Qatar, and Bahrain. Yet the competitive map grew noticeably sharper in 2024–2025: Coupang aggressively scaled Coupang Eats inside South Korea against Baemin; Meituan's Keeta landed in Saudi Arabia (September 2024) right beside HungerStation and Talabat; and DoorDash deepened European reach via Wolt and its 2025 Deliveroo acquisition.",
          citeIds: ["krasia-keeta-sa", "dh-ar25"],
          kind: "reporting",
        },
        {
          text: "Management's playbook relies on surgical capital allocation—pouring defense budgets and free-delivery subscriptions into crown-jewel profit pools (Korea, MENA) while trimming cash burn, repricing consumer fees, or evaluating partial exits in lower-return geographies. The December 2024 Talabat IPO exemplified that financial engineering: monetizing a minority slice in an enthusiastic local Gulf equity market to retire expensive convertible debt at the Berlin parent.",
          citeIds: ["talabat-ipo-2024", "dh-ar24"],
          kind: "analysis",
        },
        {
          text: "With Taiwan's FTC blocking the proposed foodpanda Taiwan sale to Grab, Delivery Hero cannot rely solely on regional divestments to simplify its map. Turning foodpanda APAC back toward sustainable organic growth—a trend noted positively in FY25 updates—and leveraging shared AdTech and quick-commerce density remain essential to defending margins against cash-rich Asian and American invaders.",
          citeIds: ["tw-ftc-foodpanda", "dh-ar25"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "The Three-Way Global Clash",
          body: "Delivery Hero's MENA and APAC strongholds now sit squarely at the intersection of Chinese precision (Meituan/Keeta), American scale (DoorDash/Uber), and regional champions (Grab, Coupang, Jahez).",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pmAnalysis",
      number: "08",
      title: "Product Trade-Offs of a Global Holding Company",
      eyebrow: "Product Management Analysis",
      lead: "Shipping features across seventy countries forces product leaders to decide every week what gets centralized in Berlin and what stays fiercely local.",
      paragraphs: [
        {
          text: "The central architectural trap in multi-brand roll-ups is the 'lowest common denominator' app: forcing one rigid U.S. or European checkout flow onto markets with wildly different address systems, tipping habits, and promotional expectations. Delivery Hero largely avoided that mistake by keeping local product squads close to consumers (for example, Baemin's quirky cartoon branding and live-commerce vibe in Seoul versus Talabat's streamlined supermarket-plus-meal dashboard in Dubai) while unifying invisible backend plumbing.",
          kind: "analysis",
        },
        {
          text: "Integrated Verticals illustrate another subtle product advantage: controlling inventory inside Dmarts eliminates the #1 pain point of third-party grocery picking—missing items. When Delivery Hero owns the shelf, real-time barcode scans match app availability almost identically, slashing customer-service refunds and protecting subscription trust in a way partner-store apps struggle to replicate.",
          kind: "analysis",
        },
        {
          text: "At the same time, the June 2025 EU antitrust decision serves as a stark governance reminder for corporate product and strategy teams. When a company holds a large minority stake in a competitor—as Delivery Hero did in Glovo from 2018 to 2022—strict informational firewalls are not bureaucratic paperwork; any careless overlap on hiring, pricing, or geographic roadmap coordination risks catastrophic legal penalties.",
          citeIds: ["eu-dh-glovo-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Platform Governance Lesson",
          body: "Decentralized speed wins local market share; clean compliance firewalls and unified backend data win public-market survival.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      title: "Antitrust Precedent, Rider Laws, and Balance-Sheet Strain",
      eyebrow: "Public Scrutiny & Labor",
      lead: "Delivery Hero's aggressive roll-up strategy built extraordinary scale—and attracted unprecedented legal scrutiny from Brussels to Taipei and Madrid.",
      paragraphs: [
        {
          text: "The most consequential legal blow came on June 2, 2025, when the European Commission levied a €329 million antitrust settlement fine on Delivery Hero and Glovo. Beyond its sheer Euro figure, the decision broke new EU legal ground on two fronts: it was the Commission's first formal cartel penalty targeting a 'no-poach' agreement not to hire rival workers, and its first ruling sanctioning anti-competitive misuse of a minority stake to exchange sensitive commercial data and allocate European territories.",
          citeIds: ["eu-dh-glovo-2025", "dh-eu-fine-2025"],
          kind: "reporting",
        },
        {
          text: "Labor classification controversies have shadowed European subsidiaries simultaneously—most visibly Glovo in Spain, where government inspections under Spain's Rider Law disputed freelance courier classification and assessed major social-security liabilities. Rider advocates across Europe, Asia, and Latin America also continue raising concerns around heat-exposure protections, earnings opacity, and algorithmic dispatching.",
          citeIds: ["dh-ir", "eu-dh-glovo-2025"],
          kind: "reporting",
        },
        {
          text: "Meanwhile, competition authorities in Asia drew sharp limits on M&A exits: Taiwan's Fair Trade Commission blocked the planned sale of foodpanda Taiwan to Grab, citing unacceptable post-merger concentration. Combined with historical investor frustration over debt-funded growth and convertible-bond dilution, Delivery Hero faces higher scrutiny on governance and capital allocation than simpler single-country peers.",
          citeIds: ["tw-ftc-foodpanda", "dh-ar24"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Landmark EU Precedent (June 2, 2025)",
          body: "€329M combined fine on Delivery Hero & Glovo — covering conduct from July 2018 (initial minority stake) until Delivery Hero acquired sole control in July 2022.",
          kind: "disclosed",
          citeIds: ["eu-dh-glovo-2025"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      title: "Cash-Flow Discipline Meets a Global Competitive Winter",
      eyebrow: "Present Day & Horizon",
      lead: "With €49.2 billion in GMV, positive Free Cash Flow, and Talabat freshly listed in Dubai, Delivery Hero stands stronger financially—even as global rivals encircle its best markets.",
      paragraphs: [
        {
          text: "By early 2026, Delivery Hero has largely answered the existential question that haunted its share price in 2022–2023: yes, its portfolio can self-fund. FY25 closed with €49.2 billion in GMV, €14.1 billion in Total Segment Revenue, €903 million in Adjusted EBITDA, more than €200 million in Free Cash Flow, and EBITDA break-even across its Dmarts quick-commerce network—backed by improved liquidity from Talabat's December 2024 IPO.",
          citeIds: ["dh-ar25", "talabat-ipo-2024"],
          kind: "disclosed",
        },
        {
          text: "The next chapter shifts from proving survival to defending profit pools. In South Korea, Baemin must counter Coupang Eats' relentless loyalty push; across Saudi Arabia and the Gulf, HungerStation and Talabat face well-capitalized challenger Keeta (Meituan); in APAC, foodpanda must compound its turnaround after the blocked Taiwan sale; and in Europe, Glovo must absorb evolving labor mandates while expanding AdTech.",
          citeIds: ["dh-ar25", "tw-ftc-foodpanda", "krasia-keeta-sa"],
          kind: "analysis",
        },
        {
          text: "Longer term, public-market investors continue watching whether Delivery Hero pursues further sum-of-the-parts unlocks—or even becomes a strategic consolidation target itself as DoorDash, Prosus (owner of Just Eat Takeaway.com), and Meituan redraw the global map of local commerce. Whatever unfolds next, Niklas Östberg's Berlin creation already earned an indelible place in digital-commerce history: the company that mapped the world's dinner tables before almost anyone else arrived.",
          citeIds: ["dh-ar25", "talabat-ipo-2024"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Snapshot (FY25 / Early 2026)",
          body: "Ticker: FWB: DHER · GMV: €49.2B · Total Segment Rev: €14.1B · Adj. EBITDA: €903M · FCF: >€200M · Subsidiary Listing: talabat Holding plc (DFM: TALABAT, IPO Dec 10, 2024).",
          kind: "disclosed",
          citeIds: ["dh-ar25", "talabat-ipo-2024"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Voices Across Delivery Hero's Global Portfolio",
    note: "Paraphrased stakeholder perspectives synthesized from corporate filings, EU/FTC regulatory releases, and international reporting—not verbatim quotes.",
    items: [
      {
        role: "Courier / Rider",
        dateContext: "Europe (Glovo), MENA & APAC operations",
        summary:
          "Riders highlight steady order volume across dense metro corridors while pushing for clear employment status, social-security protections in Europe, and heat/weather safety adjustments across Gulf and Asian summers.",
        citeIds: ["dh-ir", "eu-dh-glovo-2025"],
      },
      {
        role: "Restaurant Partner",
        dateContext: "Commission tiers & competitive platforms",
        summary:
          "Merchants rely on market leaders like Baemin, Talabat, and foodpanda for immediate neighborhood demand, while voicing concern over commission percentages and rising paid-ad spend needed to stay ranked at the top.",
        citeIds: ["dh-woowa-close", "dh-ar25"],
      },
      {
        role: "Consumer",
        dateContext: "Dmarts quick commerce & multi-vertical apps",
        summary:
          "Users praise fast 20-to-30-minute grocery deliveries, cash-on-delivery convenience, and deep local restaurant choice, while tracking service-fee creep and subscription value closely.",
        citeIds: ["talabat-ipo-2024", "dh-ar25"],
      },
      {
        role: "Investor / Analyst",
        dateContext: "Post-Talabat IPO & FY25 cash-flow inflection",
        summary:
          "Investors commend Delivery Hero's shift to >€200M FCF and Dmarts break-even, while debating conglomerate discounts, remaining debt maturities, and intensifying battles against Keeta and Coupang Eats.",
        citeIds: ["dh-ar25", "talabat-ipo-2024"],
      },
    ],
  },
  sources: [
    {
      id: "dh-ir",
      title: "Delivery Hero SE Investor Relations & Regulatory Disclosures",
      publisher: "Delivery Hero SE",
      url: "https://ir.deliveryhero.com/",
      publishedDate: "2017–2026",
      accessedDate: "2026-12-26",
      type: "Official company site",
    },
    {
      id: "dh-ar25",
      title: "Delivery Hero Full-Year 2025 Trading Update & Annual Results",
      publisher: "Delivery Hero SE",
      url: "https://www.deliveryhero.com/newsroom/",
      publishedDate: "2026-02",
      accessedDate: "2026-12-26",
      type: "Annual report",
      note: "FY25 GMV (€49.2B), Total Segment Revenue (€14.1B), Adj. EBITDA (€903M), FCF (>€200M), Dmarts EBITDA break-even.",
    },
    {
      id: "dh-ar24",
      title: "Delivery Hero Annual Report 2024",
      publisher: "Delivery Hero SE",
      url: "https://www.deliveryhero.com/newsroom/",
      publishedDate: "2025-03",
      accessedDate: "2026-12-26",
      type: "Annual report",
      note: "FY24 GMV (€48.8B), Total Segment Revenue (€12.8B), Adj. EBITDA (€693M), first positive FCF (~€99–100M).",
    },
    {
      id: "dh-ar22",
      title: "Delivery Hero Annual Report 2022 & 2023 Comparative Tables",
      publisher: "Delivery Hero SE",
      url: "https://www.deliveryhero.com/newsroom/",
      publishedDate: "2023–2024",
      accessedDate: "2026-12-26",
      type: "Annual report",
      note: "FY22 GMV (€42.8B) and Segment Revenue (€8.57B); FY23 GMV (€45.3B), Segment Revenue (€9.94B), Adj. EBITDA (€254M).",
    },
    {
      id: "talabat-ipo-2024",
      title: "talabat Holding plc Completes $2.0B IPO on Dubai Financial Market",
      publisher: "talabat Investor Relations / EQS News",
      url: "https://ir.talabat.com/",
      publishedDate: "2024-12-10",
      accessedDate: "2026-12-26",
      type: "Official company release",
      note: "20% stake priced at AED 1.60/share; ~$10.1B implied market cap; largest global tech IPO of 2024.",
    },
    {
      id: "eu-dh-glovo-2025",
      title: "Commission fines Delivery Hero and Glovo €329 million for cartel conduct",
      publisher: "European Commission (DG Competition)",
      url: "https://ec.europa.eu/commission/presscorner/",
      publishedDate: "2025-06-02",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
      note: "First EU decision sanctioning a no-poach agreement and anti-competitive misuse of a minority stake.",
    },
    {
      id: "dh-eu-fine-2025",
      title: "Delivery Hero reaches settlement with European Commission (€329M fine)",
      publisher: "Delivery Hero Newsroom",
      url: "https://www.deliveryhero.com/newsroom/",
      publishedDate: "2025-06-02",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "dh-woowa-2019",
      title: "Delivery Hero forms strategic partnership with Woowa Brothers ($4B deal)",
      publisher: "Delivery Hero Newsroom",
      url: "https://www.deliveryhero.com/newsroom/",
      publishedDate: "2019-12-13",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "dh-woowa-close",
      title: "Delivery Hero completes acquisition of Woowa Brothers following KFTC remedies",
      publisher: "Delivery Hero Newsroom",
      url: "https://www.deliveryhero.com/newsroom/",
      publishedDate: "2021-03",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "tw-ftc-foodpanda",
      title: "Taiwan Fair Trade Commission blocks proposed Grab acquisition of foodpanda Taiwan",
      publisher: "Euronext / Deutsche Börse regulatory filings",
      url: "https://www.euronext.com/",
      publishedDate: "2024–2025",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
    },
    {
      id: "krasia-keeta-sa",
      title: "Meituan's Keeta expands into Saudi Arabia challenging regional incumbents",
      publisher: "KrASIA",
      url: "https://kr-asia.com/",
      publishedDate: "2024-09",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "wiki-delivery-hero",
      title: "Delivery Hero (orientation reference only)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Delivery_Hero",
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
      asset: "Multi-brand flow diagram, money flow, and FY22–FY25 GMV/Revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams rendered from Delivery Hero SE annual reports.",
    },
  ],
  lastVerified: "2026-12-26",
};
