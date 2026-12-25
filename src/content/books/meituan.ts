import type { CompanyBook } from "../types";

export const meituanBook: CompanyBook = {
  slug: "meituan",
  name: "Meituan",
  editionNumber: "Story 07",
  subtitle:
    "From a Beijing group-buying startup to the world's largest on-demand local-commerce super-app and Keeta's global expansion",
  parentRelationship:
    "Independent publicly listed parent company: Meituan (HKEX: 3690; WVR structure listed September 20, 2018; formerly Meituan-Dianping). Founded and led by Chairman & CEO Wang Xing.",
  currentStatus:
    "Publicly listed (HKEX: 3690) · RMB 364.9B FY25 revenue · swung to RMB 23.4B IFRS net loss in FY25 amid fierce domestic subsidy wars and overseas/AI investment",
  founded: "March 2010 (Beijing, China; merged with Dianping in October 2015)",
  founders: ["Wang Xing", "Mu Rongjun", "Wang Huiwen"],
  headquarters: "Beijing, China",
  geographies:
    "Primarily Mainland China across Core Local Commerce and New Initiatives; international food delivery via Keeta in Hong Kong (May 2023), Saudi Arabia (launched September 2024), and selective overseas markets.",
  primaryOffering:
    "Integrated 'food + platform' local-commerce super-app spanning on-demand food delivery, Meituan Instashopping (quick commerce), in-store dining reviews/vouchers (Dianping), hotel and travel reservations, Xiaoxiang Supermarket, shared bikes, autonomous drone delivery, and Keeta international.",
  oneMinuteSummary:
    "Meituan emerged in 2010 out of China's brutal 'Thousand Group-Buy War', outlasted hundreds of rivals by building disciplined ground sales teams in lower-tier cities, merged with review giant Dianping in October 2015, and debuted on the Hong Kong Stock Exchange (3690) in September 2018. By coupling high-frequency food delivery with high-margin in-store dining, hotels, and rapid Instashopping fulfillment, Meituan scaled revenue from RMB 220.0 billion in FY22 to RMB 337.6 billion in FY24 (and RMB 43.8 billion adjusted net profit). Then, in FY25, resurgent domestic subsidy battles against JD.com and Alibaba alongside heavy AI and Keeta Middle East investments pushed revenue to RMB 364.9 billion while swinging the group back to an IFRS net loss of RMB 23.4 billion.",
  readingTimeMinutes: 29,
  visual: {
    orbitIndex: 7,
    orbitRadius: 34.4,
    planetSize: 1.56,
    orbitSpeed: 0.015,
    startAngle: 2.15,
    color: "#facc15",
    secondaryColor: "#854d0e",
    ring: true,
    ringColor: "#fde68a",
    tagline:
      "China's unrivaled local-services super-app scaling 30-minute logistics, drones, and Keeta.",
    regionLabel: "China · HK · Middle East",
    foundingYear: 2010,
    parentNote: "HKEX: 3690 · Keeta global",
  },
  flowDiagram: {
    title: "How Meituan connects high-frequency delivery to its local-services super-app",
    caption:
      "Orbitory-created original diagram illustrating Meituan's Core Local Commerce flywheel from takeout and Instashopping to in-store dining and hotels.",
    nodes: [
      {
        role: "Consumer",
        summary: "Uses one super-app daily for meals, groceries, medicine, restaurant discovery, haircuts, and weekend hotels.",
        steps: [
          "Orders hot meals or 30-minute Instashopping essentials to capture daily habit",
          "Discovers neighborhood dining and reads Dianping user reviews for weekend outings",
          "Converts into high-margin hotel reservations, movie tickets, and travel bundles",
        ],
      },
      {
        role: "Platform",
        summary: "Meituan's real-time AI dispatch brain coordinates millions of couriers, merchant tools, and ad auctions.",
        steps: [
          "Routes millions of concurrent daily orders via millisecond-level dispatch optimization",
          "Balances rider supply between food peaks, Instashopping pharmacies, and Keeta abroad",
          "Sells merchant performance ads, SaaS POS tools, and supply-chain services (Kuailv)",
        ],
      },
      {
        role: "Merchant",
        summary: "Street-side noodle shops, chain restaurants, convenience stores, pharmacies, clinics, and hotels.",
        steps: [
          "Lists delivery menus, dine-in vouchers, or 24/7 Instashopping dark-store inventory",
          "Pays delivery commission, fulfillment charges, or sponsored search/placement fees",
          "Uses Meituan analytics and software to drive both foot traffic and takeout volume",
        ],
      },
      {
        role: "Rider Network",
        summary: "Multi-tier fulfillment workforce combining dedicated fleet stations, crowdsourced riders, and pilot drones.",
        steps: [
          "Receives batched multi-order pickup routes calibrated to traffic, elevators, and weather",
          "Completes ultra-dense neighborhood drops using electric scooters and locker hubs",
          "Supplements congested corridors with autonomous delivery vehicles and urban drones",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Meituan's local-commerce engine",
    caption:
      "Orbitory-created original conceptual diagram. China local-commerce take rates vary significantly across delivery (commission + fulfillment service fee), in-store vouchers, and principal retail segments.",
    steps: [
      {
        actor: "Consumer",
        action: "Pays checkout or voucher total",
        detail:
          "Item subtotal + packaging + consumer delivery fee minus platform/merchant coupons (or prepaid in-store dining/hotel vouchers).",
      },
      {
        actor: "Meituan (Platform)",
        action: "Recognizes layered revenue",
        detail:
          "Delivery service fees (when Meituan dispatches), commission fees, online marketing/ad services, and principal grocery sales (e.g., Xiaoxiang Supermarket).",
      },
      {
        actor: "Merchant",
        action: "Receives net payout",
        detail:
          "Order value minus tiered platform commission, delivery-fulfillment fee (if using Meituan riders), promotional co-funding, and optional ad spend.",
      },
      {
        actor: "Rider & Logistics Partners",
        action: "Receive fulfillment pay",
        detail:
          "Per-order delivery fees, distance/weather bonuses, and tiered station incentives paid via third-party delivery partners and crowdsourced programs.",
      },
    ],
    definitionsNote:
      "Note: Unlike pure asset-light marketplaces such as DoorDash or Delivery Hero, Meituan reports substantial principal revenue in its New Initiatives (e.g., Xiaoxiang Supermarket, B2B food distribution) and explicitly splits delivery fulfillment service revenue separately inside Core Local Commerce. Reported total revenue hit RMB 364.9B in FY25.",
  },
  timeline: [
    {
      date: "2010-03",
      title: "Wang Xing launches Meituan in Beijing",
      summary:
        "After prior startups including Xiaonei (later Renren) and Fanfou, serial entrepreneur Wang Xing launched Meituan as a Groupon-inspired group-buying site, surviving China's ferocious 'Thousand Group-Buy War' through frugal marketing and strict ROI discipline.",
      category: "Origin",
      citeIds: ["wiki-meituan", "meituan-hkex"],
    },
    {
      date: "2013-11",
      title: "Meituan Waimai food delivery debuts",
      summary:
        "Seeing that restaurant vouchers offered low purchase frequency, Meituan built a dedicated on-demand food-delivery division targeting university campuses first before scaling dense city-wide scooter fleets.",
      category: "Product",
      citeIds: ["wiki-meituan"],
    },
    {
      date: "2015-10",
      title: "Blockbuster merger with Dianping",
      summary:
        "Meituan merged with Tencent-backed restaurant review and local-discovery pioneer Dianping to form Meituan-Dianping, uniting high-frequency delivery traffic with rich user-generated reviews and high-margin in-store dining.",
      category: "Acquisition",
      citeIds: ["wiki-meituan", "meituan-hkex"],
    },
    {
      date: "2018-04",
      title: "Acquires bike-sharing pioneer Mobike",
      summary:
        "Acquired Mobike to deepen daily urban mobility touchpoints inside the Meituan super-app, absorbing heavy short-term hardware depreciation while strengthening local transport frequency.",
      category: "Acquisition",
      citeIds: ["wiki-meituan"],
    },
    {
      date: "2018-09-20",
      title: "HKEX IPO under stock code 3690",
      summary:
        "Meituan listed on the Hong Kong Stock Exchange as the venue's second weighted-voting-rights (WVR) tech issuer after Xiaomi, raising billions to scale logistics, merchant SaaS, and Instashopping.",
      category: "Funding & Listing",
      citeIds: ["meituan-hkex", "wiki-meituan"],
    },
    {
      date: "2020–2021",
      title: "Launches community group-buy (Meituan Select) & drone pilots",
      summary:
        "Invested heavily in next-day agricultural retail (Meituan Select) to capture lower-tier grocery demand while advancing autonomous urban drone delivery routes in Shenzhen.",
      category: "Product",
      citeIds: ["meituan-hkex"],
    },
    {
      date: "2021-10",
      title: "SAMR imposes RMB 3.44B antitrust fine",
      summary:
        "China's State Administration for Market Regulation fined Meituan RMB 3.44 billion (3% of 2020 domestic revenue) for forcing exclusive 'choose one out of two' (er xuan yi) merchant contracts, ordering refund of RMB 1.29B in deposits and three years of compliance reporting.",
      category: "Regulation & Labor",
      citeIds: ["forbes-samr-2021", "caixin-samr-2021"],
    },
    {
      date: "2022-06",
      title: "Douyin threat sparks in-store defense",
      summary:
        "Short-video giant ByteDance's Douyin aggressively entered local dining vouchers and hotel packages, testing Meituan's high-margin in-store moat and forcing heavier live-streaming and merchant-incentive investments.",
      category: "Market",
      citeIds: ["meituan-hkex"],
    },
    {
      date: "2023-05",
      title: "Keeta international brand launches in Hong Kong",
      summary:
        "Meituan stepped outside Mainland China with its dedicated overseas brand Keeta, swiftly winning market share from incumbents Deliveroo and foodpanda through aggressive promos and tight delivery-time guarantees.",
      category: "Market",
      citeIds: ["pandaily-keeta", "wiki-meituan"],
    },
    {
      date: "2024-09",
      title: "Keeta enters Saudi Arabia",
      summary:
        "Making its first push beyond Greater China, Keeta piloted in Al Kharj before rapidly expanding to Riyadh and major Saudi cities, directly challenging regional incumbents HungerStation, Talabat, and Jahez.",
      category: "Market",
      citeIds: ["krasia-keeta-sa", "pandaily-keeta"],
    },
    {
      date: "2025-03",
      title: "FY24 peak profit: RMB 337.6B revenue, RMB 43.8B adjusted profit",
      summary:
        "Meituan reported a blowout FY24 with RMB 337.6 billion revenue (+22% YoY), RMB 35.8 billion IFRS net profit, and RMB 43.8 billion adjusted net profit (+88% YoY) as domestic travel and Instashopping surged.",
      category: "Funding & Listing",
      citeIds: ["meituan-ar24", "thestandard-meituan-24"],
    },
    {
      date: "2025",
      title: "Resurgent domestic subsidy war swings FY25 to RMB 23.4B loss",
      summary:
        "Intense 'inward competition'—subsidy battles with JD.com and Alibaba in food delivery and instant retail—plus aggressive AI ('Xiao Tuan') and overseas Keeta investments pushed FY25 revenue to RMB 364.9B while driving a RMB 23.4B IFRS net loss.",
      category: "Crisis & Exit",
      citeIds: ["meituan-ar25", "biggo-meituan-25", "scmp-meituan-25"],
    },
  ],
  growthSeries: {
    title: "Meituan consolidated annual revenue (FY22–FY25)",
    subtitle:
      "HKEX: 3690 reported annual revenue in RMB billion (fiscal years ending December 31).",
    currency: "RMB billion",
    unit: "billion",
    periodNote: "FY22–FY25 (calendar years ended Dec 31)",
    sourceNote: "Meituan HKEX annual results announcements (Stock Code: 3690).",
    citeIds: ["meituan-ar25", "meituan-ar24", "meituan-hkex"],
    primaryLabel: "Total Revenue (RMB B)",
    primaryPoints: [
      { period: "FY22", value: 220.0 },
      { period: "FY23", value: 276.7 },
      { period: "FY24", value: 337.6 },
      { period: "FY25", value: 364.9 },
    ],
    caveat:
      "Net profit is omitted from the bar chart because IFRS net profit swung negative in FY22 (-RMB 6.7B) and FY25 (-RMB 23.4B) versus positive peaks in FY23 (RMB 13.9B) and FY24 (RMB 35.8B). Non-IFRS adjusted net profit similarly moved from RMB 2.8B (FY22) to RMB 23.3B (FY23) and RMB 43.8B (FY24) before severe margin compression in FY25.",
  },
  strategicBets: [
    {
      title: "High-frequency delivery subsidizing high-margin in-store & hotels",
      when: "2013–2025",
      bet: "Use razor-thin-margin hot-meal delivery as the daily acquisition funnel that lowers customer-acquisition cost for restaurant reviews, beauty clinics, and hotel bookings inside one super-app.",
      whyItMadeSense:
        "Ordering takeout happens dozens of times per year, whereas booking a weekend hotel happens a few times. Capturing daily habit lets Meituan cross-sell high-margin services organically.",
      outcome:
        "Built the world's most profitable local-services flywheel through FY24, generating RMB 43.8B in adjusted net profit before fresh subsidy wars compressed FY25 margins.",
      tradeoff:
        "Competitors attacking any single leg—Douyin in in-store vouchers, JD.com and Alibaba in instant retail—force Meituan to defend simultaneously across the entire stack.",
      analysisLabel: "Observed outcome",
      citeIds: ["meituan-ar24", "meituan-ar25"],
    },
    {
      title: "Meituan Instashopping ('everything in 30 minutes')",
      when: "2018–2025",
      bet: "Reuse the exact same food-delivery courier fleet to fulfill pharmaceuticals, electronics, flowers, cosmetics, and convenience items from local micro-warehouses ('Instamarts') and partner stores.",
      whyItMadeSense:
        "Spreading courier fixed idle hours outside lunch and dinner peaks boosts fleet utilization and captures retail categories with higher basket values than noodle bowls.",
      outcome:
        "Turned quick commerce into a massive structural growth pillar across China, transforming Meituan from a meal app into a full neighborhood retail engine.",
      tradeoff:
        "Attracted fierce retaliatory subsidies from e-commerce titans Alibaba and JD.com, triggering the margin-eroding FY25 competitive war.",
      analysisLabel: "Observed outcome",
      citeIds: ["scmp-meituan-25", "meituan-ar25"],
    },
    {
      title: "Keeta's disciplined overseas offensive (Hong Kong → Middle East)",
      when: "2023–2025",
      bet: "Export Meituan's battle-tested dispatch algorithms, merchant tooling, and on-time guarantees into high-AOV markets outside Mainland China under the Keeta brand.",
      whyItMadeSense:
        "Domestic China penetration was maturing while regulatory scrutiny capped exclusive contracting. Hong Kong and Gulf states offered dense urban corridors and high delivery fees.",
      outcome:
        "Keeta rapidly won share in Hong Kong—reaching localized profitability—and expanded swiftly across Saudi Arabia beginning September 2024.",
      tradeoff:
        "Heavy upfront rider-subsidy and consumer-discount spending in Saudi Arabia and other international beachheads weighed directly on FY25 consolidated profitability.",
      analysisLabel: "Mixed outcome",
      citeIds: ["pandaily-keeta", "krasia-keeta-sa", "biggo-meituan-25"],
    },
    {
      title: "Deep investments in autonomous drones and AI assistants",
      when: "2020–2025",
      bet: "Develop commercial urban drone delivery networks alongside internal AI agents ('Xiao Tuan') to automate logistics bottlenecks and super-app discovery.",
      whyItMadeSense:
        "Aging demographics and rising rider social-insurance expectations in China make long-term fulfillment automation a strategic hedge, while AI reshapes how consumers search local merchants.",
      outcome:
        "Established commercial drone pilots across Shenzhen parks, campuses, and dense districts, though autonomous volume remains a fraction of human scooter drops.",
      tradeoff:
        "Multi-year R&D and hardware capex absorb billions of renminbi in periods when domestic price wars already strain operating cash flow.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["biggo-meituan-25", "meituan-hkex"],
    },
  ],
  criticisms: [
    {
      theme: "Antitrust dominance and the RMB 3.44B SAMR fine",
      period: "Historic",
      summary:
        "In October 2021, China's State Administration for Market Regulation fined Meituan RMB 3.44 billion (3% of 2020 domestic revenue) and ordered RMB 1.29 billion in exclusive-deposit refunds after finding it coerced merchants into 'choose one out of two' exclusivity arrangements that suppressed competing delivery apps.",
      companyResponse:
        "Meituan accepted the penalty without appeal, dismantled exclusivity terms, lowered punitive merchant fee structures, and filed three consecutive years of regulator-mandated compliance reviews.",
      citeIds: ["forbes-samr-2021", "caixin-samr-2021"],
    },
    {
      theme: "Algorithmic rider pressure, traffic safety, and social insurance",
      period: "Ongoing",
      summary:
        "Investigations and public debates across China highlighted delivery algorithms that penalized couriers for minute-level late drops, incentivizing red-light running and dangerous speeding. Advocacy groups and regulators also pressed Meituan—and rivals—to expand formal social-security and occupational-injury protections for millions of gig riders.",
      companyResponse:
        "Meituan softened strict ETA penalties into flexible delivery time windows, capped continuous riding hours with mandatory rest prompts, rolled out occupational-injury pilots across multiple provinces, and broadened rider welfare programs.",
      citeIds: ["meituan-hkex", "scmp-meituan-25"],
    },
    {
      theme: "Merchant commission burdens and 'inward competition' price wars",
      period: "Both",
      summary:
        "Independent restaurateurs periodically protest high blended delivery commissions, rising ad costs required to stay visible, and relentless coupon wars—revived sharply in 2025 as Meituan, JD.com, and Alibaba fought for order share—that squeeze kitchen margins while training consumers to expect deeply subsidized meals.",
      companyResponse:
        "Meituan separated pure platform commissions from distance-based delivery fulfillment fees for greater transparency and emphasized merchant grants, digital-tooling support, and anti-waste partnerships.",
      citeIds: ["biggo-meituan-25", "scmp-meituan-25"],
    },
    {
      theme: "Heavy capital burn in non-core New Initiatives",
      period: "Both",
      summary:
        "From Mobike's bicycle depreciation to billions lost fighting Pinduoduo in community group-buying (Meituan Select) and funding overseas Keeta expansion, shareholders periodically criticize Meituan's willingness to absorb multi-billion-RMB losses outside its core profit engine.",
      companyResponse:
        "Management points to strict ROI pivots—closing or shrinking underperforming regions in Meituan Select while reallocating capital toward higher-certainty Instashopping and Keeta markets.",
      citeIds: ["meituan-ar24", "biggo-meituan-25"],
    },
  ],
  metricsChapter: [
    {
      term: "Total Annual Revenue",
      shortLabel: "Revenue",
      plainDefinition:
        "Consolidated GAAP/IFRS top line combining Core Local Commerce (commissions, fulfillment fees, online marketing) and New Initiatives (principal grocery/B2B sales, bikes, overseas).",
      formula: "Core Local Commerce Revenue + New Initiatives Revenue",
      workedExample:
        "Illustrative: In FY25, Meituan generated RMB 364.9B across all segments—roughly equivalent to ~$50B+ USD depending on exchange rates.",
      decisionUse:
        "Tracks overall ecosystem velocity and China local-consumption resilience.",
      caveat:
        "Mixes net agent marketplace commissions with gross principal retail inventory sales (Xiaoxiang Supermarket), making simple cross-company revenue comparisons misleading.",
      companyObservedValue: "RMB 364.9B",
      companyObservedPeriod: "FY25 (+8.1% YoY vs. RMB 337.6B)",
      valueStatus: "Disclosed",
      citeIds: ["meituan-ar25"],
    },
    {
      term: "IFRS Net Profit / (Loss)",
      shortLabel: "Net Profit",
      plainDefinition:
        "Bottom-line statutory profit or loss attributable to shareholders under IFRS accounting standards.",
      formula: "Operating Profit − Finance Costs − Income Taxes + Share of Associates/Fair Value Gains",
      workedExample:
        "Illustrative: Meituan swung from RMB 35.8B net profit in FY24 to a -RMB 23.4B net loss in FY25—a nearly RMB 59B reversal fueled by subsidy battles and heavy investment.",
      decisionUse:
        "Exposes true cycle volatility when giant competitors launch unsparing price wars.",
      caveat:
        "Includes fair-value adjustments on investments and share-based compensation.",
      companyObservedValue: "(RMB 23.4B) loss",
      companyObservedPeriod: "FY25 (vs. RMB 35.8B profit in FY24)",
      valueStatus: "Disclosed",
      citeIds: ["meituan-ar25"],
    },
    {
      term: "Non-IFRS Adjusted Net Profit",
      shortLabel: "Adj. Net Profit",
      plainDefinition:
        "Management's preferred core profitability metric excluding share-based compensation, amortization of acquisition intangibles, and investment fair-value swings.",
      formula: "IFRS Net Profit + SBC + Intangible Amortization + Non-operating Adjustments",
      workedExample:
        "Illustrative: Adjusted net profit surged from RMB 2.8B (FY22) to RMB 23.3B (FY23) and RMB 43.8B (FY24) before compressing under FY25 competition.",
      decisionUse:
        "Allows apples-to-apples evaluation of operating cash generation across normal cycles.",
      caveat:
        "Does not insulate investors from real cash subsidy burn during competitive price wars.",
      companyObservedValue: "RMB 43.8B (FY24 peak)",
      companyObservedPeriod: "FY24 (FY22: RMB 2.8B; FY23: RMB 23.3B)",
      valueStatus: "Disclosed",
      citeIds: ["meituan-ar24", "thestandard-meituan-24"],
    },
    {
      term: "Operating Cash Flow",
      shortLabel: "Op. Cash Flow",
      plainDefinition:
        "Actual cash generated by core operations before capital expenditures, reflecting working capital timing from prepaid vouchers and merchant payouts.",
      formula: "Cash received from consumers/advertisers − Cash paid to merchants/riders/suppliers",
      workedExample:
        "Illustrative: In FY23, Meituan generated RMB 40.5B in operating cash flow on RMB 13.9B of IFRS net profit.",
      decisionUse:
        "Confirms liquidity firepower to endure prolonged domestic subsidy wars or fund Keeta expansion.",
      caveat:
        "Prepaid dining and travel voucher floats can temporarily inflate cash flow during seasonal holiday surges.",
      companyObservedValue: "RMB 40.5B (FY23 ref.)",
      companyObservedPeriod: "FY23 disclosed operating cash flow",
      valueStatus: "Disclosed",
      citeIds: ["meituan-hkex"],
    },
    {
      term: "Core Local Commerce Segment Share",
      shortLabel: "Core Share",
      plainDefinition:
        "Proportion of consolidated revenue anchored by food delivery, Instashopping, in-store dining, hotels, and travel rather than experimental retail bets.",
      formula: "(Core Local Commerce Revenue / Total Revenue) × 100",
      workedExample:
        "Illustrative: Historically Core Local Commerce accounts for roughly three-quarters of total revenue and more than 100% of consolidated operating profit during investment years.",
      decisionUse:
        "Separates durable marketplace cash flow from loss-making New Initiatives.",
      caveat:
        "Meituan periodically reclassifies sub-lines (such as moving Instashopping or travel pieces) inside segment footnotes.",
      companyObservedValue: "Dominant share (~74–76%)",
      companyObservedPeriod: "Calculated range across FY22–FY24 disclosures",
      valueStatus: "Calculated",
      citeIds: ["meituan-ar24", "meituan-hkex"],
    },
    {
      term: "Keeta Standalone Unit Economics",
      shortLabel: "Keeta Profit",
      plainDefinition:
        "Order-level contribution margin and country-level profitability for Meituan's international food-delivery brand across Hong Kong, Saudi Arabia, and newer test markets.",
      formula: "Keeta Revenue − Rider Costs − Consumer Subsidies − Local Overhead",
      workedExample:
        "Illustrative: While Hong Kong achieved localized profitability after winning share, early-stage Gulf expansion requires substantial launch subsidies before fleet density matures.",
      decisionUse:
        "Determines whether Meituan's domestic operational playbook travels successfully abroad.",
      caveat:
        "Meituan consolidates Keeta inside New Initiatives rather than publishing standalone audited country-by-country P&Ls.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Consolidated inside New Initiatives",
      valueStatus: "Not disclosed",
      citeIds: ["meituan-ar25"],
    },
    {
      term: "Merchant Exclusivity / SAMR Penalty",
      shortLabel: "Antitrust Fine",
      plainDefinition:
        "Regulatory penalty expressed as a share of prior-year domestic revenue for anti-competitive merchant contracting.",
      formula: "Regulatory Fine / Prior-Year Domestic Revenue",
      workedExample:
        "Illustrative: SAMR's RMB 3.44B fine in October 2021 equaled 3% of Meituan's 2020 domestic revenue.",
      decisionUse:
        "Marks the historical boundary between aggressive winner-take-all growth and regulated utility-style governance.",
      caveat:
        "One-time statutory enforcement event rather than a recurring operational KPI.",
      companyObservedValue: "RMB 3.44B (3% of 2020 rev)",
      companyObservedPeriod: "October 2021 SAMR ruling",
      valueStatus: "Disclosed",
      citeIds: ["forbes-samr-2021"],
    },
  ],
  chapters: {
    intro: {
      id: "intro",
      number: "01",
      title: "The Logistics Civilization Built on Scooters",
      eyebrow: "Opening Portrait",
      lead: "No Western delivery company operates at anything resembling Meituan's density—where millions of meals, medicines, and midnight snacks arrive across concrete megacities in under thirty minutes.",
      paragraphs: [
        {
          text: "To understand why global rivals study Meituan with equal parts awe and unease, compare scale and habit. DoorDash and Delivery Hero move restaurant meals and groceries; Meituan acts as the ambient physical operating system of urban China. Inside one yellow-and-black interface, hundreds of millions of residents order hot congee at breakfast, schedule a dentist or manicure at noon, buy fever medicine from a neighborhood pharmacy in twenty-two minutes, read Dianping restaurant reviews at sunset, and reserve a weekend hotel out of town.",
          kind: "analysis",
        },
        {
          text: "At peak profitability in FY24, that super-app flywheel generated RMB 337.6 billion in annual revenue, RMB 35.8 billion in IFRS net profit, and RMB 43.8 billion in adjusted net profit. Yet China's platform economy rarely allows an incumbent to rest. In FY25, total revenue still climbed to RMB 364.9 billion, but brutal domestic subsidy wars alongside massive AI and Keeta Middle East investments swung Meituan back into a RMB 23.4 billion IFRS net loss—a stark reminder that even a colossus faces relentless 'inward competition.'",
          citeIds: ["meituan-ar24", "meituan-ar25", "biggo-meituan-25"],
          kind: "disclosed",
        },
        {
          text: "This monograph follows Wang Xing's methodical climb out of China's group-buying ruins, the 2015 Dianping merger that welded delivery to discovery, the 2018 Hong Kong IPO, the 2021 antitrust reckoning, and Keeta's audacious march into Hong Kong and Saudi Arabia. It is the story of software precision married to street-level operational grit—and of what happens when a national champion exports its playbook to the world.",
          citeIds: ["wiki-meituan", "forbes-samr-2021", "krasia-keeta-sa"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Scale Benchmark",
          body: "FY25 revenue of RMB 364.9B places Meituan squarely at the top of global on-demand local-commerce revenue alongside—and exceeding in daily fulfillment density—every Western delivery peer.",
          kind: "disclosed",
          citeIds: ["meituan-ar25"],
        },
        {
          title: "The 2024–2025 Profit Whiplash",
          body: "IFRS net profit moved from +RMB 35.8B in FY24 to -RMB 23.4B in FY25, illustrating how swiftly platform-wide price wars rewrite margins in Chinese consumer tech.",
          kind: "disclosed",
          citeIds: ["biggo-meituan-25", "scmp-meituan-25"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      title: "Survivor of the Thousand Group-Buy War",
      eyebrow: "Founding Story",
      lead: "Wang Xing failed or exited two iconic Chinese internet pioneers before discovering that winning offline commerce demanded relentless execution outside Tier-1 glamor.",
      paragraphs: [
        {
          text: "Before founding Meituan in March 2010, Tsinghua-educated engineer Wang Xing had already lived through two dramatic chapters of China's internet boom: Xiaonei, a campus social network modeled on Facebook that he had to sell due to cash constraints (later renamed Renren), and Fanfou, an early microblogging platform abruptly shut down by regulators. Those setbacks forged a coldly analytical, patient temperament focused on unit survival rather than press hype.",
          citeIds: ["wiki-meituan"],
          kind: "reporting",
        },
        {
          text: "When Groupon fever swept China in 2010, more than five thousand group-buying clones launched within months, spraying venture cash on subway billboards in Beijing and Shanghai. Meituan refused the billboard arms race. Instead, Wang Xing poured money into backend automation, strict city-level profitability dashboards, and disciplined offline sales teams sweeping second-, third-, and fourth-tier cities where competitors barely bothered to visit local restaurants.",
          citeIds: ["wiki-meituan"],
          kind: "reporting",
        },
        {
          text: "By the time venture funding evaporated in 2012, almost all five thousand rivals had collapsed, leaving Meituan standing with the largest offline merchant network in China. Recognizing that discount dining vouchers alone offered too little purchase frequency, Wang Xing launched Meituan Waimai (food delivery) in November 2013—starting on college campuses before building the urban scooter logistics network that would define the company's next decade.",
          citeIds: ["wiki-meituan"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Strategic DNA: 'Food + Platform'",
          body: "Wang Xing borrowed Amazon's 'everything store' mindset for physical services, anchoring on daily meals ('eating') as the highest-frequency habit inside every Chinese household.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      title: "Dianping, HKEX 3690, Antitrust, and Going Global",
      eyebrow: "Corporate Evolution",
      lead: "Consolidation turned Meituan into China's undisputed local-services titan—until regulators, short-video giants, and resurgent e-commerce rivals reshaped the arena.",
      paragraphs: [
        {
          text: "The pivotal structural stroke arrived in October 2015, when Meituan merged with arch-rival Dianping—China's Yelp-like restaurant review and in-store voucher powerhouse backed by Tencent. The combined Meituan-Dianping ended destructive coupon burning between the two giants and instantly linked high-frequency takeout traffic to high-margin dining and hotel bookings. Three years later, on September 20, 2018, Meituan went public on the Hong Kong Stock Exchange under stock code 3690 using a weighted-voting-rights share structure.",
          citeIds: ["wiki-meituan", "meituan-hkex"],
          kind: "disclosed",
        },
        {
          text: "Expansion exploded post-IPO: absorbing bike-sharing startup Mobike, scaling Meituan Instashopping into pharmaceuticals and convenience goods, launching next-day agricultural retail (Meituan Select), and piloting autonomous delivery drones in Shenzhen. Then came China's sweeping platform-economy crackdown. In October 2021, the State Administration for Market Regulation (SAMR) fined Meituan RMB 3.44 billion—3% of its 2020 domestic revenue—and ordered RMB 1.29 billion in merchant deposit refunds for forcing exclusive 'choose one out of two' contracts.",
          citeIds: ["forbes-samr-2021", "caixin-samr-2021"],
          kind: "reporting",
        },
        {
          text: "Meituan pivoted smoothly toward compliance and operational efficiency, rebounding from a -RMB 6.7 billion IFRS net loss in FY22 to RMB 13.9 billion profit in FY23 and RMB 35.8 billion profit in FY24 while launching its international delivery brand Keeta—first in Hong Kong (May 2023), then Saudi Arabia (September 2024). Yet domestic peace proved fleeting: in 2025, JD.com and Alibaba unleashed aggressive food-delivery and instant-retail subsidies, dragging Meituan back into a costly battle to defend market share just as Keeta burned expansion capital abroad.",
          citeIds: ["meituan-ar24", "pandaily-keeta", "krasia-keeta-sa", "scmp-meituan-25"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Keeta's Rapid Beachheads",
          body: "In Hong Kong (2023), Keeta overturned entrenched Western incumbents within quarters; in Saudi Arabia (2024), it entered Riyadh directly against regional leaders Talabat, HungerStation, and Jahez.",
          kind: "reporting",
          citeIds: ["krasia-keeta-sa", "pandaily-keeta"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      title: "The Millisecond Brain Behind Thirty-Minute Cities",
      eyebrow: "Product Architecture",
      lead: "Meituan's secret weapon is not just consumer UX—it is real-time operations research applied to messy street-level physics.",
      paragraphs: [
        {
          text: "At lunchtime across Tier-1 Chinese cities, Meituan's real-time dispatch engine simultaneously tracks millions of orders, thousands of high-rise elevator bottlenecks, changing rainfall intensity, and kitchen prep delays. Machine-learning models calculate optimal batching—assigning one rider four nearby apartment drops along the same boulevard—driving unit fulfillment cost far below Western car-based suburbs. Even a one-percent gain in batching efficiency saves tens of millions of renminbi across a single quarter.",
          kind: "analysis",
        },
        {
          text: "Around that logistics core sits an interlocking product suite. Meituan Waimai handles cooked meals; Meituan Instashopping turns corner convenience stores, pharmacies, and 24/7 micro-warehouses into instant fulfillment nodes for chargers, cosmetics, and cold medicine; Dianping supplies review depth and dine-in group deals; Xiaoxiang Supermarket runs company-operated fresh-grocery hubs; and Kuailv supplies ingredients directly to small restaurants.",
          citeIds: ["meituan-hkex", "wiki-meituan"],
          kind: "disclosed",
        },
        {
          text: "In parallel, Meituan invests heavily in physical and conversational frontiers. Its urban drone routes drop sealed meals at designated park kiosks and office pads in Shenzhen, bypassing traffic entirely during congested spikes. On the software front, FY25 saw elevated R&D outlays toward AI shopping assistants—including 'Xiao Tuan'—aimed at converting natural-language dining and travel queries into instant bookings before rival super-apps intercept consumer intent.",
          citeIds: ["biggo-meituan-25"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Dense Electric Scooters vs. Suburban Cars",
          body: "China's urban apartment density and electric-moped infrastructure make 3-to-5-order courier stacking normal, compressing per-drop costs to levels Western car-based delivery rarely approaches.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      title: "Four Years of Scale, One Peak Profit, and a Price-War Swing",
      eyebrow: "Unit Economics & Financials",
      lead: "Meituan's FY22–FY25 results capture both the immense earning power of a mature local-services flywheel and how quickly subsidy wars erase margin.",
      paragraphs: [
        {
          text: "Across four consecutive fiscal years, Meituan's top line expanded steadily regardless of China's broader macro slowdown: RMB 220.0 billion in FY22, RMB 276.7 billion in FY23 (+25.8% YoY), RMB 337.6 billion in FY24 (+22.0% YoY), and RMB 364.9 billion in FY25 (+8.1% YoY). Even during soft consumer-confidence stretches, demand for affordable convenience meals, instant pharmacies, and domestic short-haul travel remained remarkably durable.",
          citeIds: ["meituan-ar25", "meituan-ar24", "meituan-hkex"],
          kind: "disclosed",
        },
        {
          text: "Beneath that smooth revenue curve lies dramatic earnings volatility. In FY22, pandemic disruptions and heavy community group-buying outlays kept IFRS net income negative at -RMB 6.7 billion (adjusted net profit was just RMB 2.8 billion). Post-reopening leverage flipped results dramatically: FY23 delivered RMB 13.9 billion IFRS net profit (RMB 23.3 billion adjusted) and RMB 40.5 billion in operating cash flow; FY24 soared to RMB 35.8 billion IFRS net profit and RMB 43.8 billion adjusted net profit.",
          citeIds: ["meituan-ar24", "thestandard-meituan-24", "meituan-hkex"],
          kind: "disclosed",
        },
        {
          text: "FY25 shattered that linear climb. Confronting renewed 'inward competition'—massive instant-retail and food-delivery subsidies poured into the market by JD.com and Alibaba—while simultaneously ramping AI infrastructure and Keeta Middle East launch spending, Meituan swung to a RMB 23.4 billion IFRS net loss. The reversal underscores an uncomfortable truth about Chinese internet platforms: defensible logistics moats protect order volume, yet they rarely prevent cash-rich rivals from forcing expensive promotional truces.",
          citeIds: ["biggo-meituan-25", "scmp-meituan-25", "meituan-ar25"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Revenue Composition Caution",
          body: "Meituan recognizes principal retail sales (e.g., Xiaoxiang Supermarket inventory) on a gross basis alongside net marketplace commissions—so headline revenue cannot be equated directly to DoorDash's net agent revenue.",
          kind: "analysis",
        },
        {
          title: "Not Disclosed",
          body: "Meituan does not break out audited standalone P&Ls for Keeta Hong Kong versus Keeta Saudi Arabia, nor exact city-by-city rider subsidy payouts.",
          kind: "unknown",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      title: "Multi-Front Defense at Home, Selective Offense Abroad",
      eyebrow: "Competitive Strategy",
      lead: "Meituan has shifted from defending one domestic rival—Ele.me—to juggling short-video giants, e-commerce titans, and Middle Eastern incumbents simultaneously.",
      paragraphs: [
        {
          text: "For years, China's delivery war was a clean two-horse race between Tencent-backed Meituan and Alibaba-owned Ele.me. By 2023–2025, that neat boundary collapsed. ByteDance's Douyin attacked Meituan's richest profit pool—in-store dining vouchers and hotel discovery—using algorithmic short videos that create impulse appetite before a user ever searches. Then in 2025, JD.com and Alibaba escalated directly into on-demand meals and instant retail, weaponizing massive subsidies to defend core e-commerce traffic.",
          citeIds: ["scmp-meituan-25", "biggo-meituan-25"],
          kind: "reporting",
        },
        {
          text: "Meituan's response leans on density and cross-selling depth that video apps and parcel networks struggle to match. When a customer wants hot broth or allergy medicine inside thirty minutes, an e-commerce app lacking neighborhood scooter stations cannot execute reliably at low cost. Meanwhile, separating pure commissions from fulfillment fees and launching high-value membership bundles kept Meituan's merchant retention sticky across hundreds of smaller prefectural cities where rivals lack deep ground sales networks.",
          kind: "analysis",
        },
        {
          text: "Internationally, Keeta represents Meituan's smartest geographic hedge. Instead of burning cash entering mature, heavily litigated U.S. or European markets, Meituan targeted compact, high-spending corridors with weak incumbency service guarantees—first Hong Kong, then Saudi Arabia's Riyadh and major urban hubs. Combining Chinese dispatch precision with aggressive punctual-delivery vouchers let Keeta win rapid adoption, testing whether Meituan can turn an operational superpower into a truly multinational franchise.",
          citeIds: ["pandaily-keeta", "krasia-keeta-sa"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Global Ripple Effect",
          body: "Keeta's rapid Gulf rollout directly pressured regional incumbents including Delivery Hero's Talabat and HungerStation, accelerating a global clash between Chinese, American, and European delivery models.",
          kind: "analysis",
          citeIds: ["krasia-keeta-sa"],
        },
      ],
    },
    pmAnalysis: {
      id: "pmAnalysis",
      number: "08",
      title: "Product Design at Mega-Fleet Scale",
      eyebrow: "Product Management Analysis",
      lead: "Managing millions of daily street-level micro-transactions exposes every trade-off between algorithmic optimization, human dignity, and merchant sustainability.",
      paragraphs: [
        {
          text: "Meituan's dispatching interface famously became a global case study in the unintended consequences of hyper-optimization. Early countdown timers trimmed average delivery minutes to industry records—while squeezing human couriers into running red lights and cutting corners through high-rise lobbies to dodge late penalties. After fierce public backlash in 2020–2021, Meituan's product teams had to replace rigid point-in-time deadlines with flexible arrival windows and build rest prompts into rider apps—demonstrating that a safety metric must sit beside speed inside the objective function.",
          citeIds: ["meituan-hkex"],
          kind: "analysis",
        },
        {
          text: "Equally instructive is Meituan's approach to 'habit layering.' Rather than launching separate standalone apps for groceries, pharmacies, hotels, and catering, it buried cross-vertical triggers inside one universal search bar and post-order receipt flow. When a meal finishes arriving, an Instashopping coupon invites dessert or toothbrushes; a Dianping review prompts a weekend hotel deal. That architecture maximizes lifetime value per acquired smartphone without fragmenting dispatch density.",
          kind: "analysis",
        },
        {
          text: "With Keeta, Meituan localized ruthlessly rather than cloning Mainland China wholesale. In Hong Kong, it spotlighted a clean 'on-time guarantee' voucher and single-person meal combos tailored to tiny flats and solo office workers—bypassing high minimum basket thresholds charged by incumbents. That product wedge solved a genuine user grievance without simply matching every restaurant promotion blindly.",
          citeIds: ["pandaily-keeta"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Optimization Lesson",
          body: "When an algorithm optimizes minutes-to-door without modeling road risk or kitchen wait variance, it externalizes product debt onto couriers and city streets.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      title: "Trapped in the System: Riders, Merchants, and Regulators",
      eyebrow: "Public Scrutiny & Labor",
      lead: "Meituan's extraordinary efficiency ignited China's sharpest debates over algorithmic labor control, antitrust power, and the cost of ruthless price wars.",
      paragraphs: [
        {
          text: "A viral 2020 Chinese magazine investigation ('Delivery Riders, Trapped in the System') turned Meituan's dispatch timers into a national symbol of gig-economy strain. Couriers described racing against shrinking clocks, navigating gated residential compounds, and absorbing algorithmic penalties for restaurant delays beyond their control. Ongoing policy pressure subsequently pushed platforms across China to strengthen occupational-injury insurance pilots and clarify social-security contributions for millions of active riders.",
          citeIds: ["meituan-hkex", "scmp-meituan-25"],
          kind: "reporting",
        },
        {
          text: "On the antitrust front, the October 2021 SAMR ruling—RMB 3.44 billion in fines plus RMB 1.29 billion in refunded deposits—established unequivocally that Meituan had abused market dominance through exclusive merchant contracts. While Meituan complied and restructured fee transparency, small restaurants still regularly argue that rising advertising auctions act as an unavoidable 'visibility tax' in saturated urban neighborhoods.",
          citeIds: ["forbes-samr-2021", "caixin-samr-2021"],
          kind: "reporting",
        },
        {
          text: "More recently, Chinese regulators and analysts alike criticized the wasteful 'inward competition' (*neijuan*) of FY25's renewed subsidy battles across Meituan, JD.com, and Alibaba—arguing that flooding apps with below-cost vouchers erodes merchant profitability, encourages food waste, and incinerates tens of billions of renminbi in shareholder value without raising real economic productivity.",
          citeIds: ["biggo-meituan-25", "scmp-meituan-25"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Company Adjustment Track",
          body: "Meituan introduced flexible delivery time ranges, mandatory rider rest reminders, transparent split fee invoices, and expanded occupational-injury coverage—though labor advocates continue pressing for broader benefits.",
          kind: "disclosed",
          citeIds: ["meituan-hkex"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      title: "Weathering the Price War While Exporting the Playbook",
      eyebrow: "Present Day & Horizon",
      lead: "Meituan enters 2026 bruised by FY25's subsidy shock—yet still commanding unmatched scale in China and a credible international beachhead via Keeta.",
      paragraphs: [
        {
          text: "The contrast between FY24 and FY25 illustrates Meituan's paradox. Revenue continued climbing to RMB 364.9 billion (+8.1% YoY), proving that consumer reliance on instant local commerce keeps compounding. Yet absorbing a RMB 23.4 billion IFRS net loss—driven simultaneously by domestic price wars, AI assistant R&D, and Keeta overseas investment—tested investor patience and reminded markets that local-commerce margins in China are never permanently won.",
          citeIds: ["meituan-ar25", "biggo-meituan-25"],
          kind: "disclosed",
        },
        {
          text: "Management's forward priorities center on three levers: defending Core Local Commerce order share without sacrificing long-term merchant trust, scaling Keeta across Saudi Arabia and selective high-density overseas markets toward sustainable profitability, and compounding long-term fulfillment and discovery edges through urban drones and AI assistants like Xiao Tuan.",
          citeIds: ["biggo-meituan-25", "krasia-keeta-sa"],
          kind: "analysis",
        },
        {
          text: "Whether Meituan returns rapidly toward its FY24 RMB 43.8 billion adjusted-profit peak depends on when China's domestic instant-retail subsidy war cools—and how efficiently Keeta matures abroad. Even amid turbulence, however, Meituan remains the global yardstick for hyper-dense, multi-vertical local logistics: a living proof that software dispatch, when tuned across millions of scooters a day, can reorganize how modern cities eat, shop, and move.",
          citeIds: ["meituan-ar24", "meituan-ar25"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Snapshot (FY25 / Early 2026)",
          body: "Ticker: HKEX: 3690 · FY25 Revenue: RMB 364.9B · FY25 IFRS Net Loss: (RMB 23.4B) · FY24 Peak Adj. Net Profit: RMB 43.8B · Global Brand: Keeta (Hong Kong, Saudi Arabia).",
          kind: "disclosed",
          citeIds: ["meituan-ar25", "meituan-ar24"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Voices Across Meituan's Super-App Ecosystem",
    note: "Paraphrased stakeholder perspectives synthesized from HKEX filings, regulatory records, and independent journalism—not verbatim quotes.",
    items: [
      {
        role: "Delivery Rider",
        dateContext: "Post-2021 window updates & social-security debates",
        summary:
          "Riders value quick daily payouts and accessible entry earnings across Chinese cities, while emphasizing traffic pressure, summer/winter weather strain, uneven compensation during subsidy surges, and demand for predictable social-insurance protections.",
        citeIds: ["meituan-hkex", "scmp-meituan-25"],
      },
      {
        role: "Small Restaurant Owner",
        dateContext: "Commission clarity & FY25 subsidy wars",
        summary:
          "Independent kitchens rely heavily on Meituan for daily takeout traffic, yet frequently caution that rising paid-ad competition and forced voucher participation squeeze already thin food-cost margins.",
        citeIds: ["forbes-samr-2021", "biggo-meituan-25"],
      },
      {
        role: "Urban Consumer",
        dateContext: "Mainland China & Keeta Hong Kong / Riyadh",
        summary:
          "Consumers treat Meituan as daily infrastructure for fast, inexpensive meals and 30-minute pharmacy runs; Keeta adopters abroad highlight punctual arrival guarantees and sharp launch promotions.",
        citeIds: ["pandaily-keeta", "krasia-keeta-sa"],
      },
      {
        role: "Investor / Analyst",
        dateContext: "FY24 profit peak vs. FY25 margin reset",
        summary:
          "Analysts respect Meituan's unmatched fulfillment density and Keeta's early traction, while closely monitoring how fast domestic 'inward competition' subsides and whether rider-insurance obligations permanently raise unit costs.",
        citeIds: ["meituan-ar25", "scmp-meituan-25"],
      },
    ],
  },
  sources: [
    {
      id: "meituan-hkex",
      title: "Meituan (Stock Code: 3690) Official HKEX Filings Archive",
      publisher: "Hong Kong Exchanges and Clearing (HKEXnews)",
      url: "https://www.hkexnews.hk/",
      publishedDate: "2018–2026",
      accessedDate: "2026-12-26",
      type: "Annual report",
    },
    {
      id: "meituan-ar25",
      title: "Meituan Annual Results Announcement for FY2025",
      publisher: "HKEXnews / Meituan Investor Relations",
      url: "https://www.hkexnews.hk/",
      publishedDate: "2026-03",
      accessedDate: "2026-12-26",
      type: "Annual report",
      note: "FY25 revenue (RMB 364.9B) and IFRS net loss (RMB 23.4B) amid fierce competition and AI/overseas investment.",
    },
    {
      id: "meituan-ar24",
      title: "Meituan Annual Results Announcement for FY2024",
      publisher: "HKEXnews / Meituan Investor Relations",
      url: "https://www.hkexnews.hk/",
      publishedDate: "2025-03",
      accessedDate: "2026-12-26",
      type: "Annual report",
      note: "FY24 revenue (RMB 337.6B), IFRS net profit (RMB 35.8B), adjusted net profit (RMB 43.8B).",
    },
    {
      id: "thestandard-meituan-24",
      title: "Meituan adjusted profit surges 88% to RMB 43.8B in 2024",
      publisher: "The Standard (Hong Kong)",
      url: "https://www.thestandard.com.hk/",
      publishedDate: "2025-03",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "biggo-meituan-25",
      title: "Meituan FY2025 results: revenue hits RMB 364.9B, swings to net loss amid competition",
      publisher: "BigGo Finance",
      url: "https://finance.biggo.com/",
      publishedDate: "2026-03",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "scmp-meituan-25",
      title: "China's instant-retail and food-delivery subsidy wars weigh on Meituan",
      publisher: "South China Morning Post",
      url: "https://www.scmp.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "forbes-samr-2021",
      title: "China Fines Meituan $534 Million (RMB 3.44B) For Antitrust Violations",
      publisher: "Forbes",
      url: "https://www.forbes.com/",
      publishedDate: "2021-10-08",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "caixin-samr-2021",
      title: "SAMR orders Meituan to refund RMB 1.29B in exclusive merchant deposits",
      publisher: "Caixin Global",
      url: "https://www.caixinglobal.com/",
      publishedDate: "2021-10",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "pandaily-keeta",
      title: "Meituan's Keeta expands from Hong Kong to Saudi Arabia",
      publisher: "Pandaily",
      url: "https://pandaily.com/",
      publishedDate: "2024-09",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "krasia-keeta-sa",
      title: "Meituan's Keeta launches pilot in Al Kharj before Riyadh expansion",
      publisher: "KrASIA",
      url: "https://kr-asia.com/",
      publishedDate: "2024-09",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "wiki-meituan",
      title: "Meituan (orientation reference only)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Meituan",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
  ],
  imageCredits: [
    {
      asset: "3D planetary sphere, orbital ring, and atmosphere shader",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Procedural Three.js canvas geometry — no external hotlinked imagery.",
    },
    {
      asset: "Super-app flow diagram, money flow, and FY22–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams rendered from Meituan HKEX annual disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
