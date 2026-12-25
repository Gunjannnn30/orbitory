import type { CompanyBook } from "../types";

export const amazonBook: CompanyBook = {
  slug: "amazon",
  name: "Amazon",
  editionNumber: "Story 04",
  subtitle:
    "How a 1994 online print retailer evolved into a $716.9B dual flywheel of Prime logistics, AWS cloud, and $68.6B retail ads",
  parentRelationship:
    "Independent publicly listed company: Amazon.com, Inc. (NASDAQ: AMZN; IPO May 15, 1997). Founded by Jeff Bezos (now Executive Chairman); led by CEO Andy Jassy since July 5, 2021. Strategic investor (~$8B commitment) and primary cloud/training partner to Anthropic (profiled separately in System III).",
  currentStatus:
    "Publicly listed (NASDAQ: AMZN) · FY25 net sales $716.9B, AWS $128.7B ($45.6B op inc), Ads $68.6B, net income $77.7B",
  founded: "July 5, 1994 in Bellevue, Washington",
  founders: ["Jeff Bezos"],
  headquarters: "Seattle, Washington, United States",
  geographies:
    "Global retail marketplaces, Prime Video & fulfillment networks across North America, Europe, Asia-Pacific, and Latin America, plus hyperscale AWS cloud regions worldwide.",
  primaryOffering:
    "Online & physical retail (1P stores + Whole Foods Market), third-party Marketplace & Fulfillment by Amazon (FBA), Amazon Prime membership, Amazon Web Services (AWS), Advertising Services, Prime Video / MGM Studios, and Alexa/Ring/Kindle devices.",
  oneMinuteSummary:
    "Launched by Jeff Bezos in a Bellevue garage on July 5, 1994 to sell printed titles online, Amazon survived the 2000 dot-com crash thanks to a timely $672M convertible-bond raise and compounded relentless fulfillment investment, Prime subscriptions (Feb 2005), and third-party marketplace logistics (FBA) into a $716.9B global commerce titan. Yet its biggest profit surprise was born inside its own engineering teams: Amazon Web Services (AWS, launched 2006) delivered $128.7B in FY25 revenue and $45.6B in operating income — ~57% of Amazon's $80.0B consolidated operating profit — complemented by a booming $68.6B high-margin advertising business. Under CEO Andy Jassy (since July 2021), Amazon regionalized fulfillment, cut post-pandemic bloat, and invested $128.3B in FY25 cash CapEx to scale AI infrastructure.",
  readingTimeMinutes: 34,
  visual: {
    orbitIndex: 4,
    orbitRadius: 23.4,
    planetSize: 1.72,
    orbitSpeed: 0.022,
    startAngle: 4.1,
    color: "#f97316",
    secondaryColor: "#7c2d12",
    ring: true,
    ringColor: "#fdba74",
    tagline: "The Everything Store whose high-margin engines are AWS ($128.7B) and Ads ($68.6B).",
    regionLabel: "Global (Seattle HQ)",
    foundingYear: 1994,
    parentNote: "Public: NASDAQ: AMZN",
  },
  flowDiagram: {
    title: "How Amazon runs three interlocking flywheels: Retail/FBA, Ads, and AWS",
    caption: "Orbitory-created original diagram of Amazon's FY25 retail, advertising, and cloud architecture.",
    nodes: [
      {
        role: "Shoppers & Prime",
        summary: "Hundreds of millions of global consumers and Prime households.",
        steps: [
          "Joins Prime for fast shipping, Prime Video, and effortless returns",
          "Starts product discovery directly in Amazon's high-intent search bar",
          "Creates dense neighborhood stops that slash per-package delivery cost",
        ],
      },
      {
        role: "Marketplace & FBA",
        summary: "Unites 1P retail ($269.3B online stores) with 3P sellers ($172.2B fees).",
        steps: [
          "Stores, picks, packs, and ships merchant inventory via Fulfillment by Amazon",
          "Monetizes checkout intent via sponsored listings and video ads ($68.6B FY25)",
          "Recycles fulfillment scale into lower prices and same-day delivery speed",
        ],
      },
      {
        role: "AWS Cloud",
        summary: "Hyperscale infrastructure & AI platform serving startups, banks, and labs.",
        steps: [
          "Rents elastic compute, storage, databases, and Bedrock AI ($128.7B FY25)",
          "Acts as primary training & cloud partner for Anthropic (System III)",
          "Generates $45.6B FY25 operating income (~35.4% segment margin)",
        ],
      },
      {
        role: "Logistics & Data Centers",
        summary: "Regionalized fulfillment hubs, robotics, vans, and global AWS regions.",
        steps: [
          "Regionalized U.S. nodes shorten transit mileage for same/next-day parcels",
          "Deploys Amazon Robotics (originating in Kiva Systems) across warehouses",
          "Builds custom Graviton & Trainium silicon to lower cloud AI unit cost",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Amazon.com, Inc.",
    caption: "Orbitory-created original diagram of Amazon's FY25 Form 10-K revenue and profit engines.",
    steps: [
      {
        actor: "Retail Shoppers & 3P Sellers",
        action: "Drive core commerce & subscriptions",
        detail: "FY25: Online Stores $269.3B, 3P Seller Services $172.2B, Subscription Services $49.6B (incl. Prime), plus Physical Stores & Other.",
      },
      {
        actor: "Brands & Sellers (Ads)",
        action: "Pay Advertising Services ($68.6B FY25)",
        detail: "Sponsored search listings, display units, and Prime Video ad slots — up +22% from $56.2B in FY24.",
      },
      {
        actor: "Cloud & AI Customers",
        action: "Pay AWS ($128.7B FY25)",
        detail: "Usage-based compute, storage, and AI APIs delivering $45.6B operating income (~57% of Amazon's $80.0B consolidated operating profit).",
      },
      {
        actor: "Amazon Shareholders",
        action: "Own $77.7B FY25 net income",
        detail: "Earnings remaining after fulfillment labor, shipping, media content, and $128.3B in FY25 cash CapEx focused on AWS AI capacity.",
      },
    ],
    definitionsNote:
      "Note: Amazon's FY25 consolidated net sales hit $716.9B (North America $426.3B, International $161.9B, AWS $128.7B). Consolidated operating income reached $80.0B (AWS $45.6B, North America $29.6B, International $4.75B). Net income totaled $77.7B.",
  },
  timeline: [
    {
      date: "1994-07",
      title: "Amazon founded in Bellevue, Washington",
      summary: "Leaving a lucrative New York hedge fund role at D. E. Shaw, Jeff Bezos drove to Seattle and launched an online catalog of printed titles out of a rented garage on July 5, 1994.",
      category: "Origin",
      citeIds: ["amazon-10k-2025", "wiki-amazon"],
    },
    {
      date: "1997-05",
      title: "Nasdaq IPO & famous 'Day 1' shareholder letter",
      summary: "Went public on May 15, 1997, warning Wall Street that Amazon would maximize long-term free cash flow and customer obsession over neat quarterly earnings.",
      category: "Funding & Listing",
      citeIds: ["wiki-amazon"],
    },
    {
      date: "2000–2001",
      title: "Dot-com crash survival via $672M bond raise",
      summary: "Weeks before the Nasdaq imploded, Amazon issued $672M in convertible bonds — providing critical liquidity as its share price tumbled sharply and proving essential to reaching profitability.",
      category: "Crisis & Exit",
      citeIds: ["wiki-amazon"],
    },
    {
      date: "2005-02",
      title: "Amazon Prime launches at $79/year",
      summary: "Promising unlimited two-day shipping for a flat annual fee, Prime turned sporadic comparison shoppers into habitual default Amazon households.",
      category: "Product",
      citeIds: ["wiki-amazon"],
    },
    {
      date: "2006-03 & 2006-08",
      title: "AWS pioneers modern cloud with S3 and EC2",
      summary: "Amazon Web Services launched Simple Storage Service (S3) in March 2006 and Elastic Compute Cloud (EC2) in August 2006, alongside Fulfillment by Amazon (FBA) for third-party sellers.",
      category: "Product",
      citeIds: ["amazon-10k-2025", "wiki-amazon"],
    },
    {
      date: "2009-11",
      title: "Zappos acquired (~$1.2B at close)",
      summary: "Closed November 1, 2009, uniting Zappos's legendary customer-service culture and footwear category inside Amazon's expanding retail catalog.",
      category: "Acquisition",
      citeIds: ["wiki-zappos"],
    },
    {
      date: "2012-03",
      title: "Kiva Systems acquired for $775M",
      summary: "Bought warehouse robotics pioneer Kiva Systems (becoming Amazon Robotics), replacing miles of human walking with autonomous shelves and radically raising fulfillment density.",
      category: "Acquisition",
      citeIds: ["amazon-kiva-2012"],
    },
    {
      date: "2017-08",
      title: "Whole Foods Market acquired for $13.7B",
      summary: "Closed August 28, 2017 in all-cash deal — Amazon's largest acquisition ever — instantly adding hundreds of upscale grocery stores and cold-chain pickup footprints.",
      category: "Acquisition",
      citeIds: ["amazon-wholefoods-2017"],
    },
    {
      date: "2020-06",
      title: "Zoox autonomous-vehicle startup acquired",
      summary: "Closed June 26, 2020 (~$1.2B–$1.3B reported), giving Amazon custom bi-directional electric robotaxi technology alongside its logistics delivery-van fleet.",
      category: "Acquisition",
      citeIds: ["wiki-zoox"],
    },
    {
      date: "2021-07",
      title: "Andy Jassy succeeds Jeff Bezos as CEO",
      summary: "Former AWS chief Andy Jassy took over on July 5, 2021 — confronting pandemic over-expansion, inflation, and a FY22 net loss (-$2.7B) before orchestrating a major cost and fulfillment turnaround.",
      category: "Market",
      citeIds: ["wiki-andy-jassy", "amazon-10k-historical"],
    },
    {
      date: "2022-03",
      title: "MGM Studios acquired for $8.45B",
      summary: "Closed March 17, 2022, adding James Bond, Rocky, and thousands of films/TV episodes to bolster Prime Video's global entertainment retention hook.",
      category: "Acquisition",
      citeIds: ["amazon-mgm-2022"],
    },
    {
      date: "2023-02",
      title: "One Medical acquired for $3.9B",
      summary: "Closed February 22, 2023, pairing membership-based primary-care clinics with Amazon Pharmacy to expand Amazon's footprint in recurring healthcare services.",
      category: "Acquisition",
      citeIds: ["amazon-onemedical-2023"],
    },
    {
      date: "2023-09",
      title: "FTC & 17 states file landmark antitrust lawsuit",
      summary: "On September 26, 2023, federal and state enforcers alleged illegal monopoly maintenance via anti-discounting rules and tying Prime visibility to FBA fulfillment.",
      category: "Regulation & Labor",
      citeIds: ["ftc-amazon-2023"],
    },
    {
      date: "2024–2025",
      title: "FY25 hits $716.9B sales, $128.7B AWS & $128.3B CapEx",
      summary: "Backed Anthropic (~$8B), scaled Ads to $68.6B (+22% YoY), lifted consolidated operating income to $80.0B, and poured $128.3B into FY25 cash CapEx led by AWS AI build-outs.",
      category: "Market",
      citeIds: ["amazon-10k-2025"],
    },
  ],
  growthSeries: {
    title: "Amazon Consolidated Net Sales & AWS Revenue (FY22–FY25)",
    subtitle: "Disclosed annual SEC Form 10-K figures · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Exact matching calendar years ending December 31 (FY22 through FY25).",
    sourceNote: "Amazon.com, Inc. FY22–FY25 Form 10-K filings (SEC EDGAR CIK 0001018724).",
    citeIds: ["amazon-10k-2025", "amazon-10k-historical"],
    primaryLabel: "Total Net Sales ($B)",
    primaryPoints: [
      { period: "FY22", value: 514.0 },
      { period: "FY23", value: 574.8 },
      { period: "FY24", value: 638.0 },
      { period: "FY25", value: 716.9 },
    ],
    secondaryLabel: "AWS Segment Revenue ($B)",
    secondaryPoints: [
      { period: "FY22", value: 80.1 },
      { period: "FY23", value: 90.8 },
      { period: "FY24", value: 107.6 },
      { period: "FY25", value: 128.7 },
    ],
    caveat: "Consolidated net income swung from -$2.7B (FY22, hit by Rivian equity marks and fulfillment overcapacity) to $30.4B (FY23), $59.2B (FY24), and $77.7B (FY25). AWS supplied ~18% of FY25 sales but ~57% of consolidated operating income ($45.6B of $80.0B).",
  },
  strategicBets: [
    {
      title: "Third-Party Marketplace + Prime + FBA flywheel",
      when: "2000–2006",
      bet: "Invite competing merchants onto Amazon's own product pages, bundle flat-fee two-day Prime shipping, and rent Amazon warehouses/vans via Fulfillment by Amazon (FBA).",
      whyItMadeSense:
        "More selection draws more shoppers; more shoppers attract more sellers; denser delivery routes lower unit parcel costs, enabling lower prices and faster shipping.",
      outcome:
        "Built an unmatchable global logistics moat supporting $716.9B FY25 net sales ($172.2B from 3P Seller Services alone).",
      tradeoff:
        "Requires massive physical capital, intense labor management, and sparked FTC tying allegations over Prime badge rules.",
      analysisLabel: "Observed outcome",
      citeIds: ["amazon-10k-2025", "ftc-amazon-2023"],
    },
    {
      title: "Commercializing internal infrastructure into AWS",
      when: "2006",
      bet: "Standardize Amazon's own servers, storage, and networking into self-serve APIs (S3, EC2) rented by the hour to outside startups and enterprises.",
      whyItMadeSense:
        "Engineering teams were bottlenecked waiting months for hardware; Amazon had already built elastic internet-scale tooling internally.",
      outcome:
        "Invented the modern cloud-computing industry, reaching $128.7B FY25 sales and $45.6B segment operating income (~35.4% margin).",
      tradeoff:
        "Locked Amazon into a relentless multi-hundred-billion-dollar CapEx race against Microsoft Azure and Google Cloud.",
      analysisLabel: "Observed outcome",
      citeIds: ["amazon-10k-2025", "wiki-amazon"],
    },
    {
      title: "Retail Advertising Services at checkout intent",
      when: "2015–present",
      bet: "Monetize Amazon's high-intent product search bar and Prime Video streams with sponsored listings, display units, and video ads.",
      whyItMadeSense:
        "Shoppers searching 'running shoes' on Amazon sit seconds away from checkout — far higher conversion intent than general web browsing.",
      outcome:
        "Scaled from $37.7B (FY22) to $46.9B (FY23), $56.2B (FY24), and $68.6B (FY25, +22% YoY) at software-like margins.",
      tradeoff:
        "Overloading top search rows with paid placements risks degrading shopper trust and organic discovery quality.",
      analysisLabel: "Observed outcome",
      citeIds: ["amazon-10k-2025", "amazon-10k-historical"],
    },
    {
      title: "Regionalizing U.S. fulfillment & Kiva robotics",
      when: "2012 & 2022–2024",
      bet: "Automate warehouses starting with Kiva Systems ($775M), then reorganize a single national U.S. fulfillment network into eight largely self-sufficient regions.",
      whyItMadeSense:
        "Moving parcels across fewer zip-code zones cuts air/linehaul mileage, speeds same-day delivery, and rescues retail operating margins.",
      outcome:
        "Helped swing North America operating income from -$2.8B (FY22) to $14.9B (FY23), $25.0B (FY24), and $29.6B (FY25).",
      tradeoff:
        "Requires continuous predictive inventory accuracy to position the right SKUs inside every regional hub.",
      analysisLabel: "Observed outcome",
      citeIds: ["amazon-kiva-2012", "amazon-10k-2025", "amazon-10k-historical"],
    },
    {
      title: "Physical retail, media & healthcare adjacency bets",
      when: "2017–2023",
      bet: "Acquire Whole Foods ($13.7B), MGM ($8.45B), Zoox (~$1.2B+), and One Medical ($3.9B) to capture offline grocery, entertainment, autonomy, and primary care.",
      whyItMadeSense:
        "Expands Prime's household stickiness into trillions of dollars of everyday spending beyond boxed parcel e-commerce.",
      outcome:
        "Strengthened Prime Video IP and grocery credibility, though physical-store grocery margins and One Medical profitability remain far harder than AWS.",
      tradeoff:
        "Combined ~$27B+ acquisition outlay adds operational complexity far outside Amazon's software-and-parcel core.",
      analysisLabel: "Mixed outcome",
      citeIds: ["amazon-wholefoods-2017", "amazon-mgm-2022", "amazon-onemedical-2023", "wiki-zoox"],
    },
    {
      title: "Custom silicon (Graviton/Trainium) & Anthropic AI alliance",
      when: "2023–present",
      bet: "Commit ~$8B to Anthropic while deploying proprietary Trainium training/inference chips alongside Nvidia GPUs inside AWS Bedrock.",
      whyItMadeSense:
        "Keeps AWS positioned as a neutral multi-model platform while lowering per-token AI cost and reducing dependence on one chip vendor.",
      outcome:
        "Made AWS Anthropic's primary cloud/training partner and helped accelerate AWS revenue +20% YoY to $128.7B in FY25.",
      tradeoff:
        "Drove FY25 cash CapEx to an extraordinary $128.3B (up from $77.7B in FY24), weighing heavily on near-term free cash flow.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["amazon-10k-2025"],
    },
  ],
  criticisms: [
    {
      theme: "Warehouse safety, productivity pacing & unionization",
      period: "Ongoing",
      summary:
        "Labor unions, journalists, and regulators have repeatedly criticized injury rates, algorithmic productivity quotas, high turnover, and aggressive opposition to union-organizing drives inside Amazon fulfillment centers.",
      companyResponse:
        "Amazon highlights multi-billion-dollar investments in ergonomic robotics, higher base wages, safety training programs, and tuition-free Career Choice upskilling.",
      citeIds: ["amazon-10k-2025", "wiki-amazon"],
    },
    {
      theme: "Marketplace antitrust, FBA tying & seller fees",
      period: "Ongoing",
      summary:
        "The U.S. FTC and 17 states (Sept 2023 lawsuit) alongside European regulators argue Amazon acts as both referee and rival merchant — penalizing sellers who price lower elsewhere and tying vital Prime visibility to paid FBA logistics and escalating ad costs.",
      companyResponse:
        "Amazon denies monopolization, arguing third-party sellers freely drive over half of units sold, earn massive reach through Prime, and face vigorous competition from Walmart, Target, Shopify, and Temu.",
      citeIds: ["ftc-amazon-2023", "amazon-10k-2025"],
    },
    {
      theme: "Search clutter & counterfeit/low-quality listings",
      period: "Ongoing",
      summary:
        "Shoppers and brand owners complain that aggressive sponsored-ad slots crowd out organic search results while third-party marketplaces periodically struggle with knock-off goods and incentivized fake reviews.",
      companyResponse:
        "Amazon invests heavily in automated counterfeit detection, Brand Registry takedowns, and relevance scoring designed to balance sponsored listings with customer conversion trust.",
      citeIds: ["amazon-10k-2025"],
    },
    {
      theme: "Environmental footprint & $128.3B AI CapEx intensity",
      period: "Ongoing",
      summary:
        "Shipping billions of fast parcels plus running massive AI data centers creates huge packaging waste, delivery emissions, and grid electricity demand — while investors scrutinize near-term payback on $128.3B in annual cash CapEx.",
      companyResponse:
        "Amazon cites its Climate Pledge, electric Rivian delivery vans, right-sized packaging reductions, and renewable/nuclear power contracts matched to AWS demand.",
      citeIds: ["amazon-10k-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "Total Consolidated Net Sales",
      shortLabel: "Top-line empire scale",
      plainDefinition: "Combined annual revenue across North America retail, International retail, and AWS cloud segments.",
      formula: "North America + International + AWS net sales",
      workedExample: "Illustrative: $426.3B + $161.9B + $128.7B = $716.9B in FY25 (+12.4% YoY over FY24's $638.0B).",
      decisionUse: "Measures overall consumer, merchant, and enterprise spending flowing across Amazon.",
      caveat: "Mixes low-margin 1P inventory revenue (gross product value) with high-margin fee/ad/cloud revenue.",
      companyObservedValue: "$716.9B (FY24: $638.0B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["amazon-10k-2025"],
    },
    {
      term: "AWS Revenue & Operating Margin",
      shortLabel: "Cloud profit engine",
      plainDefinition: "AWS segment revenue and operating profit before corporate interest and income taxes.",
      formula: "AWS Operating Income ÷ AWS Net Sales × 100",
      workedExample: "Illustrative: $45.6B ÷ $128.7B ≈ 35.4% AWS operating margin in FY25 (vs. $39.8B / 37.0% in FY24).",
      decisionUse: "Demonstrates how cloud profits underwrite retail logistics and massive AI infrastructure spending.",
      caveat: "Rising GPU depreciation can compress segment margins during heavy build-out waves.",
      companyObservedValue: "$128.7B rev / $45.6B op inc (~35.4%)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Calculated",
      citeIds: ["amazon-10k-2025"],
    },
    {
      term: "Advertising Services Revenue",
      shortLabel: "High-intent ad engine",
      plainDefinition: "Revenue from sponsored product search ads, display ads, and Prime Video advertising inventory.",
      formula: "Disclosed net sales category footnote",
      workedExample: "Illustrative: Expanding from $56.2B (FY24) to $68.6B (FY25) represents +22.1% YoY growth.",
      decisionUse: "Explains how retail segment margins expanded sharply without raising consumer prices.",
      caveat: "Amazon does not disclose standalone operating profit for Advertising separately from retail segments.",
      companyObservedValue: "$68.6B (FY24: $56.2B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["amazon-10k-2025"],
    },
    {
      term: "Online Stores vs. Third-Party Seller Services",
      shortLabel: "1P vs. 3P commerce split",
      plainDefinition: "Online Stores measures 1P merchandise Amazon owns and resells; 3P Seller Services measures commissions and FBA fulfillment fees earned from independent merchants.",
      formula: "Disclosed net sales category footnotes",
      workedExample: "Illustrative: FY25 Online Stores hit $269.3B while 3P Seller Services hit $172.2B (fees only, meaning total 3P GMV is far larger).",
      decisionUse: "Reveals how Amazon shifted toward asset-light marketplace economics over the last decade.",
      caveat: "3P revenue records fees rather than full merchant product price, so compare growth trends carefully.",
      companyObservedValue: "$269.3B 1P / $172.2B 3P fees",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["amazon-10k-2025"],
    },
    {
      term: "Subscription Services Revenue",
      shortLabel: "Recurring membership pool",
      plainDefinition: "Annual and monthly fees for Prime membership, Prime Video add-ons, Kindle/Audible, and Amazon Music.",
      formula: "Disclosed net sales category footnote",
      workedExample: "Illustrative: FY25 Subscription Services reached $49.6B, anchoring repeat purchase velocity.",
      decisionUse: "Tracks loyalty depth across households globally.",
      caveat: "Combines Prime shipping memberships with digital media subscriptions rather than isolating Prime alone.",
      companyObservedValue: "$49.6B",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["amazon-10k-2025"],
    },
    {
      term: "Consolidated Operating Income & Net Income",
      shortLabel: "Total earnings power",
      plainDefinition: "Operating income captures profit from North America ($29.6B), International ($4.75B), and AWS ($45.6B); Net Income includes non-operating gains/losses and taxes.",
      formula: "Net Margin = Net Income ÷ Total Net Sales × 100",
      workedExample: "Illustrative: $77.7B ÷ $716.9B ≈ 10.8% net margin in FY25 (up from -$2.7B net loss in FY22).",
      decisionUse: "Tracks Amazon's multi-year profitability inflection under CEO Andy Jassy.",
      caveat: "Net income includes volatile mark-to-market equity stakes such as Rivian and private AI holdings.",
      companyObservedValue: "$80.0B op inc / $77.7B net inc",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["amazon-10k-2025"],
    },
    {
      term: "Cash Capital Expenditures (Property & Equipment)",
      shortLabel: "Physical & AI CapEx",
      plainDefinition: "Cash spent purchasing data centers, servers, AI silicon, fulfillment hubs, robotics, and delivery assets.",
      formula: "Cash flow statement purchases of property & equipment",
      workedExample: "Illustrative: Surged +65% from $77.7B (FY24) to $128.3B (FY25) — heavily weighted toward AWS AI capacity.",
      decisionUse: "Measures the capital intensity driving Amazon's free-cash-flow cycles.",
      caveat: "Non-cash finance leases and equipment accruals add to total economic capital additions beyond cash CapEx.",
      companyObservedValue: "$128.3B (FY24: $77.7B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["amazon-10k-2025"],
    },
    {
      term: "Exact Prime Members & Retail Profit ex-Ads",
      shortLabel: "Undisclosed internals",
      plainDefinition: "Current global paid Prime subscriber count and standalone retail operating profit excluding high-margin Advertising Services.",
      formula: "Not publicly broken out",
      workedExample: "Illustrative only: Blending Advertising into North America and International segments masks true stand-alone shipping margins.",
      decisionUse: "Would separate parcel-delivery economics from high-margin digital media monetization.",
      caveat: "Not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The $716.9B everything store secretly run by cloud & ads",
      lead: "What began as a humble online seller of printed titles in a Bellevue garage now fuses global parcel logistics, the world's largest cloud platform, and a $68.6B advertising business.",
      paragraphs: [
        {
          text: "Most shoppers know Amazon as the brown box arriving on the porch before dinner. Yet reading Amazon's FY25 SEC Form 10-K reveals a far stranger and smarter machine underneath: physical retail and logistics act as a giant daily-habit magnet, while two software-margin businesses born inside that magnet — Amazon Web Services (AWS) and Advertising Services — deliver the lion's share of profits.",
          citeIds: ["amazon-10k-2025"],
          kind: "analysis",
        },
        {
          text: "In FY25, Amazon generated $716.9B in total net sales (+12.4% YoY) — more revenue than almost every corporation on earth save Walmart — alongside $80.0B in operating income and $77.7B in net income. Notice the profit tilt: AWS supplied just ~18% of sales ($128.7B), yet generated ~$45.6B, or ~57% of consolidated operating income. Meanwhile, Advertising surged +22% YoY to $68.6B.",
          citeIds: ["amazon-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "That combination lets Amazon play on time horizons competitors dread. Where legacy retailers hoard cash or pay steep dividends, Amazon consistently plows profits straight back into robots, cargo vans, regional warehouses, custom silicon, and AI data centers — spending $128.3B in FY25 cash capital expenditures alone.",
          citeIds: ["amazon-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "This monograph follows Amazon's full biography: Jeff Bezos's 1994 leap of faith, a near-death escape from the dot-com bust, the twin inventions of Prime and AWS, Andy Jassy's post-pandemic turnaround, and the antitrust and AI tests defining its fourth decade.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Concept primer: The 'Amazon Flywheel'",
          body: "Sketched famously on a napkin by Jeff Bezos, the flywheel connects self-reinforcing gears: lower prices attract more customers → more customers attract more sellers → higher volume lowers fixed fulfillment cost per unit → enabling even lower prices and faster delivery.",
          kind: "analysis",
          citeIds: ["wiki-amazon"],
        },
        {
          title: "Companion reading: Anthropic in System III",
          body: "Amazon's largest generative AI strategic bet is its ~$8B backing and primary cloud/Trainium training alliance with Anthropic — profiled independently in Orbitory's Frontier AI solar system.",
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Why Jeff Bezos started with printed titles — and bet on 'Day 1'",
      lead: "In 1994, web usage was reportedly surging over 2,300% per year. Jeff Bezos quit a Wall Street hedge fund vice-presidency to minimize what he called 'regret.'",
      paragraphs: [
        {
          text: "Working at quantitative hedge fund D. E. Shaw in New York, 30-year-old Jeff Bezos spotted a startling statistic about early internet growth and drafted a list of 20 products suited for online retail. He deliberately rejected music or software first and picked printed titles: every edition was standardized (so shoppers knew what they'd get), easy to mail, and far too numerous — millions of distinct titles — to ever fit inside a physical neighborhood store.",
          citeIds: ["wiki-amazon"],
          kind: "reporting",
        },
        {
          text: "On July 5, 1994, Bezos incorporated Cadabra (later renaming it Amazon after the planet's largest river, starting with 'A' for alphabetical listings) and drove cross-country with his then-wife MacKenzie while tapping out a business plan in the passenger seat. Settling in Bellevue, Washington — near Microsoft's engineering pool and a major distributor's warehouse — they packed early orders on their knees on a garage floor.",
          citeIds: ["wiki-amazon"],
          kind: "reporting",
        },
        {
          text: "Going public on May 15, 1997, Bezos published a brief shareholder letter that became Silicon Valley gospel: 'It's Day 1.' He warned Wall Street bluntly that Amazon would favor long-term market leadership and free cash flow over pretty quarterly GAAP profits, inviting skeptics to buy other stocks if they wanted predictable short-term margins. For years, magazine covers mocked 'Amazon.bomb' as losses piled up.",
          citeIds: ["wiki-amazon"],
          kind: "reporting",
        },
        {
          text: "When the dot-com bubble burst in spring 2000, hundreds of online retailers burned out of cash and vanished. Amazon barely dodged the same fate: just weeks before markets froze, CFO Warren Jenson raised $672M through convertible bonds in Europe. That emergency cushion carried Amazon through brutal layoffs, warehouse restructuring, and its first profitable quarter in late 2001.",
          citeIds: ["wiki-amazon"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Why negative cash conversion helped",
          body: "In retail, Amazon collects cash from shoppers immediately on checkout — yet pays wholesale suppliers 30 to 90 days later. Growing fast actually generated temporary working cash flow before accounting profits arrived, helping finance expansion without crushing equity dilution.",
          kind: "analysis",
        },
        {
          title: "The 'Regret Minimization Framework'",
          body: "Bezos explained his decision to leave a safe Wall Street bonus by imagining himself at age 80: he knew he wouldn't regret trying and failing at an internet startup, yet would forever regret not trying.",
          kind: "reporting",
          citeIds: ["wiki-amazon"],
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Every decade added a brand-new compounding empire",
      lead: "Retail anchored the 1990s; Prime, FBA, and AWS ignited the 2000s; robotics, Ads, and Whole Foods defined the 2010s; regionalization and AI silicon define the 2020s.",
      paragraphs: [
        {
          text: "After surviving the dot-com crash, Amazon doubled down on three audacious bets within eighteen months. In February 2005, it defied skeptical accountants and launched Amazon Prime — unlimited two-day shipping for $79/year — turning shopping from a per-order fee calculation into an effortless habit. In 2006, it opened its own warehouse racks to competing third-party sellers via Fulfillment by Amazon (FBA), and spun internal server tools into AWS (S3 in March, EC2 in August).",
          citeIds: ["wiki-amazon"],
          kind: "reporting",
        },
        {
          text: "Across the 2010s, Amazon acquired strategically to widen both operational speed and Prime lifestyle appeal. It bought Zappos (~$1.2B, Nov 2009) for customer-obsessed culture; Kiva Systems ($775M, Mar 2012) to automate fulfillment with dancing warehouse robots; Whole Foods Market ($13.7B, Aug 2017) to step aggressively into physical groceries; and autonomous-driving startup Zoox (June 2020). Meanwhile, Kindle, Echo/Alexa, and Prime Video turned Prime into an all-encompassing household bundle.",
          citeIds: ["wiki-zappos", "amazon-kiva-2012", "amazon-wholefoods-2017", "wiki-zoox"],
          kind: "reporting",
        },
        {
          text: "Pandemic lockdowns supercharged e-commerce demand overnight — pushing Amazon to roughly double its fulfillment network in barely two years. Just as growth cooled in 2022, inflation struck, leaving Amazon overbuilt. Newly appointed CEO Andy Jassy (who took the helm July 5, 2021 after running AWS for 15 years) faced a painful -$2.7B FY22 net loss and historic scrutiny.",
          citeIds: ["wiki-andy-jassy", "amazon-10k-historical"],
          kind: "disclosed",
        },
        {
          text: "Jassy responded with surgical execution: trimming roughly 27,000 corporate jobs, pausing speculative side projects, reorganizing U.S. shipping into eight faster regional zones, folding in MGM Studios ($8.45B, Mar 2022) and One Medical ($3.9B, Feb 2023), and accelerating custom AI chips plus an ~$8B alliance with Anthropic. Net income rocketed from -$2.7B (FY22) to $30.4B (FY23), $59.2B (FY24), and $77.7B (FY25).",
          citeIds: ["amazon-mgm-2022", "amazon-onemedical-2023", "amazon-10k-2025", "amazon-10k-historical"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "The myth of AWS as an accidental side hustle",
          body: "AWS didn't start because Amazon had spare weekend servers lying around. Engineering teams were hopelessly slowed down rebuilding databases and storage from scratch for every project. Standardizing modular APIs internally made it obvious external startups would gladly rent the same building blocks.",
          kind: "reporting",
          citeIds: ["wiki-amazon"],
        },
        {
          title: "From national hub-and-spoke to 8 U.S. regions",
          body: "Historically, ordering toothpaste might ship a parcel halfway across America. Splitting the U.S. into eight self-sufficient inventory regions shortened average delivery distance, cut diesel and air costs, and unlocked massive same-day delivery density.",
          kind: "disclosed",
          citeIds: ["amazon-10k-2025"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Two radically different stores built on one obsession: remove friction",
      lead: "One-click retail checkout and elastic cloud APIs look unrelated on the surface — yet share the exact same engineering philosophy of self-service reliability.",
      paragraphs: [
        {
          text: "On the consumer side, Amazon combines first-party retail (buying goods wholesale and reselling them, $269.3B in FY25 online stores) with millions of independent third-party merchants storing goods inside FBA centers. Because sellers compete directly inside the same product page for the 'Buy Box,' shoppers enjoy deep price transparency, verified reviews, rapid returns, and predictable delivery dates — while Amazon handles physical orchestration via cargo jets, tractor-trailers, electric Rivian vans, and robotic sortation centers.",
          citeIds: ["amazon-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "On the enterprise side, AWS operates like the electrical grid of the modern internet. Instead of companies waiting months to buy servers, provision racks, and hire cooling technicians, developers click a console or call an API to launch compute (EC2), object storage (S3), managed databases (Aurora/DynamoDB), or generative AI models (Amazon Bedrock) across dozens of global availability zones within seconds.",
          citeIds: ["amazon-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Crucially, AWS is increasingly vertically integrated down to silicon. Custom Arm-based Graviton CPUs reduce general server power bills, while proprietary Trainium and Inferentia AI chips offer enterprises — and headline customer Anthropic — lower-cost alternatives when Nvidia GPUs run scarce or expensive.",
          citeIds: ["amazon-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Surrounding these two pillars sits Amazon's Prime entertainment and device layer: Prime Video (boosted by MGM's catalog, live NFL Thursday Night Football, and ad-supported tiers), Kindle e-readers, Fire TV, Ring doorbells, and Whole Foods grocery pickups — all designed to deepen household habit and capture extra daily intent.",
          citeIds: ["amazon-mgm-2022", "amazon-wholefoods-2017"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Concept primer: First-party (1P) vs. Third-party (3P)",
          body: "In 1P retail, Amazon acts as a traditional store: it buys inventory, holds risk, and records the full price (e.g., $100) as revenue. In 3P Marketplace, a seller owns the item and pays Amazon commissions and FBA fees (say $25–$35). That makes 3P vastly more capital-efficient — and boosts reported margin percentages.",
          kind: "analysis",
        },
        {
          title: "The 'two-pizza team' operating model",
          body: "Famously championed at Amazon, software services are split into small autonomous teams (small enough to feed with two pizzas) communicating exclusively through clean APIs — the organizational DNA that allowed AWS to emerge naturally.",
          kind: "reporting",
          citeIds: ["wiki-amazon"],
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Low-margin retail generates high-margin cloud & ad profits",
      lead: "Amazon's income statement is a masterclass in cross-subsidizing physical convenience with digital operating leverage.",
      paragraphs: [
        {
          text: "Over FY22–FY25, Amazon's consolidated net sales compounded smoothly from $514.0B (FY22) to $574.8B (FY23), $638.0B (FY24), and $716.9B (FY25) — adding over $200B in annual revenue in just three years. Profitability staged an even sharper swing: consolidated operating income leaped from $12.2B (FY22) to $36.9B (FY23), $68.6B (FY24), and $80.0B (FY25).",
          citeIds: ["amazon-10k-2025", "amazon-10k-historical"],
          kind: "disclosed",
        },
        {
          text: "Break down the $80.0B FY25 operating profit by segment and the hidden hierarchy jumps off the page. AWS generated $128.7B in sales and $45.6B in operating income (~35.4% margin). North America retail posted $426.3B sales and $29.6B operating income (~6.9% margin). International retail reached $161.9B sales and $4.75B operating income (~2.9% margin) — proving that foreign expansion finally flipped sustainably profitable after heavy earlier losses.",
          citeIds: ["amazon-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Why did North America retail margins widen so dramatically compared to 2022? Two twin forces: regional fulfillment lowered cost-to-serve per parcel, and Advertising Services surged to $68.6B in FY25 (+22% over FY24's $56.2B). Because selling a sponsored product slot on a search page costs virtually nothing incrementally, retail ads flow straight toward operating profit — letting Amazon keep consumer prices razor-sharp while funding delivery speed.",
          citeIds: ["amazon-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Where does that cash go? Right back into steel, land, power, and silicon. FY25 cash capital expenditures soared +65% from $77.7B (FY24) to $128.3B (FY25) — the largest annual corporate CapEx budget among major tech peers — overwhelmingly dedicated to AWS AI compute capacity and fulfillment automation.",
          citeIds: ["amazon-10k-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Why 1P + 3P mix lifts margin",
          body: "Amazon's retail business increasingly earns software-like 'toll fees' (3P commissions, FBA storage, Advertising, Prime subscriptions) on top of physical parcel movement — generating far higher return on assets than pure big-box reselling.",
          kind: "analysis",
        },
        {
          title: "Reading FY25 net income ($77.7B) cleanly",
          body: "Consolidated net income reflects both core operating income ($80.0B) and non-operating equity marks (such as private AI and EV holdings). Focus on operating income and cash CapEx when measuring pure retail and cloud execution.",
          kind: "disclosed",
          citeIds: ["amazon-10k-2025"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Two-way doors, six-page memos, and refusing to bet on one model",
      lead: "Amazon treats decision-making speed as a durable competitive edge — moving aggressively on reversible bets while obsessing over long-term infrastructure moats.",
      paragraphs: [
        {
          text: "Jeff Bezos popularized a simple mental model inside Amazon: classify choices into 'one-way doors' (irreversible, high-stakes bets like building a $13.7B grocery chain) and 'two-way doors' (reversible experiments you can walk back through). Small teams move fast on two-way doors — explaining why Amazon willingly suffered public flops like the Fire Phone while rapidly doubling down on surprise hits like Alexa, Prime, and AWS.",
          citeIds: ["wiki-amazon"],
          kind: "analysis",
        },
        {
          text: "In generative AI, Amazon deliberately chose 'multi-model neutrality' rather than risking everything on a single internal frontier lab. Through Amazon Bedrock, enterprise developers can mix and match Anthropic's Claude, Meta's Llama, Mistral, and Amazon's own Nova models inside existing AWS security perimeters — keeping sensitive corporate data right where it already sits.",
          citeIds: ["amazon-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Meanwhile, Amazon's ~$8B investment in Anthropic mirrors Microsoft's OpenAI move with a twist: pairing tight Trainium chip co-design with a premier lab while avoiding single-lab dependency inside AWS. Yet catching up against Microsoft Azure's OpenAI momentum forced Amazon into massive infrastructure outlays ($128.3B FY25 cash CapEx).",
          citeIds: ["amazon-10k-2025"],
          kind: "reporting",
        },
        {
          text: "Its physical adjacency bets — Whole Foods ($13.7B), MGM ($8.45B), One Medical ($3.9B), and Zoox — reveal Amazon's ambition to wrap every recurring household bill inside Prime. Yet execution has proven uneven: brick-and-mortar grocery and primary care operate under stubbornly thin margins and local regulation, showing that even Amazon's playbook cannot effortlessly software-ize every analog industry.",
          citeIds: ["amazon-wholefoods-2017", "amazon-mgm-2022", "amazon-onemedical-2023", "wiki-zoox"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Concept primer: The 'Six-Page Narrative Memo'",
          body: "Amazon famously bans PowerPoint slides in executive meetings. Teams write dense, structured 6-page narrative memos; attendees read silently for the first 20–30 minutes before debating. Clear prose exposes sloppy thinking that bullet points easily hide.",
          kind: "reporting",
          citeIds: ["wiki-amazon"],
        },
        {
          title: "The discipline to kill losers",
          body: "Under Andy Jassy, Amazon scaled back underperforming experiments like Amazon Care, Halo wearables, and excess cashierless Fresh stores — demonstrating that trimming deadwood matters as much as launching bold new bets.",
          kind: "reporting",
          citeIds: ["wiki-andy-jassy"],
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Working backwards from the press release — and monetizing the exhaust",
      lead: "Amazon's signature product lesson is building internal excellence so reliably that outside companies happily pay to rent it.",
      paragraphs: [
        {
          text: "Every major Amazon launch famously begins with 'Working Backwards' (PR/FAQ): product managers draft an imaginary future press release and tough customer FAQ before engineers write a single line of code. If the press release sounds boring or jargon-heavy to a regular shopper, the team rewrites or cancels the project early — saving years of wasted engineering effort.",
          citeIds: ["wiki-amazon"],
          kind: "analysis",
        },
        {
          text: "Second, study how Amazon turns operational 'exhaust' into multibillion-dollar businesses. Fulfillment warehouses built to ship Amazon's own retail goods became FBA ($172.2B 3P services pool). Server racks built to survive holiday spikes became AWS ($128.7B). High-intent shopping search traffic became Advertising Services ($68.6B). Few product organizations replicate that trick once, let alone three times.",
          citeIds: ["amazon-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Third, Prime brilliantly rewired customer psychology via the 'sunk-cost loyalty loop.' Once a household pays an annual fee for free two-day shipping and Prime Video, shopping elsewhere suddenly feels like leaving money on the table — shrinking comparison shopping across competitors even when rival prices match Amazon's.",
          kind: "analysis",
        },
        {
          text: "The sharpest PM risk at Amazon today is balancing short-term ad yield against core search quality. Every extra sponsored slot boosts this quarter's high-margin Advertising revenue, yet makes finding honest, best-value products slightly harder — opening space for curated rivals, social-video shops, and AI shopping agents that bypass sponsored rows entirely.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "PM takeaway: Externalize your core strengths",
          body: "Ask of any mature internal workflow: 'Are we solving a painful scaling problem that thousands of other companies also hate building?' Answering yes unlocked AWS and FBA — Amazon's greatest profit engines.",
          kind: "analysis",
        },
        {
          title: "The agentic-commerce threat",
          body: "If consumers delegate shopping to independent AI assistants ('buy the highest-rated durable blender under $80'), sponsored search banners lose power — testing whether Amazon can build Rufus and internal AI shopping tools that retain buyer trust.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "The human cost of speed and referee-vs.-player tension",
      lead: "Delivering almost anything anywhere in hours comes with intense scrutiny over warehouse bodies, independent merchants, and market power.",
      paragraphs: [
        {
          text: "No major tech company faces heavier physical-world labor scrutiny than Amazon. Investigations by journalists, unions, and safety regulators allege fast algorithmic pacing contributes to elevated musculoskeletal injury rates and high turnover inside fulfillment centers. Organizing drives — including Staten Island's historic warehouse vote and union disputes globally — keep workplace conditions, pay, and automation front and center.",
          citeIds: ["wiki-amazon", "amazon-10k-2025"],
          kind: "reporting",
        },
        {
          text: "On the antitrust front, the U.S. Federal Trade Commission and 17 state attorneys general filed a sweeping lawsuit on September 26, 2023 (FTC v. Amazon.com, Inc.). Regulators accuse Amazon of maintaining illegal monopolies in online superstores and marketplace services via anti-discounting penalties that discourage lower prices elsewhere, plus effectively forcing third-party merchants onto paid FBA fulfillment to earn the vital Prime badge. Judges allowed core monopoly claims forward into discovery and trial prep.",
          citeIds: ["ftc-amazon-2023"],
          kind: "reporting",
        },
        {
          text: "Merchants also voice frustration over 'fee creep': combining referral commissions, FBA storage/shipping surcharges, and near-mandatory sponsored ad bids can absorb a massive slice of a small seller's gross sales price. Amazon counters that third-party sellers keep growing rapidly because Amazon delivers unmatched traffic, Prime trust, and lower parcel rates than building fulfillment solo.",
          citeIds: ["amazon-10k-2025"],
          kind: "reporting",
        },
        {
          text: "Environmental groups scrutinize cardboard packaging, returns shipped to landfills, and surging fossil-fuel and nuclear electricity tied to global AI data centers. Amazon points to expanding electric Rivian delivery fleets, lighter packaging, and massive corporate renewable-energy purchasing contracts.",
          citeIds: ["amazon-10k-2025"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Referee vs. player dilemma",
          body: "Amazon owns the shopping mall (Marketplace), operates the shipping trucks (FBA), sells ads for shelf space (Advertising), and sells private-label goods (Amazon Basics) right beside tenants. That multi-layered role sits at the heart of global antitrust debate.",
          kind: "reporting",
          citeIds: ["ftc-amazon-2023"],
        },
        {
          title: "Why robotics cuts both ways",
          body: "Deploying warehouse robots reduces repetitive heavy lifting and lifts throughput efficiency — yet also fuels long-term worker anxiety over job displacement across Amazon's huge global hourly workforce.",
          kind: "analysis",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Scaling an AI-era industrial titan from a $716.9B base",
      lead: "Entering 2027, Amazon unites the physical backbone of global commerce with the largest commercial cloud — backed by $80.0B in operating income.",
      paragraphs: [
        {
          text: "Amazon sits in rare financial health after proving critics wrong on both sides of its business. Retail and logistics proved they could earn massive regionalized profits ($34.4B combined North America and International operating income in FY25), Advertising hit $68.6B, and AWS surged past $128.7B with $45.6B operating income — silencing 2022–2023 fears that Amazon's growth phase was over.",
          citeIds: ["amazon-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Under Andy Jassy, the company's biggest swing is clear: capturing the multi-decade cloud AI wave with massive infrastructure scale ($128.3B cash CapEx in FY25), custom Graviton/Trainium chips, multi-model Bedrock APIs, and tight alignment with Anthropic — while keeping Prime Video, grocery, and pharmacy deepening consumer retention.",
          citeIds: ["amazon-10k-2025", "wiki-andy-jassy"],
          kind: "analysis",
        },
        {
          text: "Three critical unknowns dominate the outlook. First, how quickly will AWS AI demand repay Amazon's extraordinary $128B+ CapEx pace once depreciation hits the income statement? Second, what structural or behavioral changes could FTC v. Amazon impose on Prime/FBA tying? And third, can Amazon defend high-margin shopping search ads if rival AI agents intercept product discovery before shoppers ever open Amazon.com?",
          citeIds: ["ftc-amazon-2023", "amazon-10k-2025"],
          kind: "unknown",
        },
        {
          text: "Whatever unfolds in courtrooms or chip fabs, Amazon's defining lesson endures: obsess over the customer problems competitors dismiss as too hard, build the unglamorous physical plumbing nobody wants to duplicate, and always keep acting like it's Day 1.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "What remains undisclosed",
          body: "Amazon does not disclose exact current global paid Prime subscriber counts, standalone retail operating profit stripped of Advertising revenue, exact unit economics inside Prime Video/MGM or One Medical, or exact Trainium chip sales.",
          kind: "unknown",
        },
        {
          title: "Key watch items for FY26–FY27",
          body: "Track (1) AWS growth acceleration and operating margin amid surging AI depreciation, (2) free cash flow recovery versus cash CapEx, (3) Advertising Services growth rate, and (4) court milestones in FTC v. Amazon.",
          kind: "analysis",
          citeIds: ["amazon-10k-2025", "ftc-amazon-2023"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Shopper, seller, warehouse worker & cloud engineer perspectives (contextualized)",
    note: "General themes observed across retail customers, FBA merchants, fulfillment staff, and developers — qualitative context, not formal polling.",
    items: [
      {
        role: "Prime Shopper",
        dateContext: "2025–2026",
        summary: "Shoppers still prize unmatched selection, predictable same/next-day delivery, and painless returns, while voicing growing fatigue over cluttered sponsored results and rising ad tiers inside Prime Video.",
        citeIds: ["amazon-10k-2025"],
      },
      {
        role: "Third-Party FBA Seller",
        dateContext: "2025–2026",
        summary: "Small brands value Prime's unrivaled buyer conversion rates, yet face tight margins as FBA logistics, inbound storage, and mandatory sponsored-search ad bids consume a larger share of revenue.",
        citeIds: ["amazon-10k-2025", "ftc-amazon-2023"],
      },
      {
        role: "Fulfillment Associate",
        dateContext: "2025–2026",
        summary: "Workers appreciate competitive starting wages, scheduling flexibility, and Career Choice tuition aid while raising persistent concerns about fast pacing, peak-season fatigue, and algorithmic tracking.",
        citeIds: ["wiki-amazon"],
      },
      {
        role: "Cloud & AI Engineer",
        dateContext: "2025–2026",
        summary: "Engineers trust AWS's unmatched service breadth, reliability, and Graviton cost-performance — comparing Bedrock's multi-model Claude access sharply against Microsoft Azure and Google Cloud.",
        citeIds: ["amazon-10k-2025"],
      },
    ],
  },
  sources: [
    {
      id: "amazon-10k-2025",
      title: "Amazon.com, Inc. FY2025 Form 10-K (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1018724",
      publishedDate: "2026-02",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Primary source for FY24/FY25 net sales ($638.0B / $716.9B), segments (NA $426.3B, Intl $161.9B, AWS $128.7B), operating income ($80.0B total; AWS $45.6B, NA $29.6B, Intl $4.75B), net sales categories (Online Stores $269.3B, 3P $172.2B, Ads $68.6B, Subscriptions $49.6B), cash CapEx ($77.7B / $128.3B), and net income ($59.2B / $77.7B).",
    },
    {
      id: "amazon-10k-historical",
      title: "Amazon.com, Inc. FY2022–FY2023 Form 10-K filings (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1018724",
      publishedDate: "2024-02",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Historical annual series (Dec 31 fiscal years): FY22 ($514.0B sales, $80.1B AWS, $12.2B op inc, -$2.7B net loss, $37.7B Ads) and FY23 ($574.8B sales, $90.8B AWS, $36.9B op inc, $30.4B net inc, $46.9B Ads).",
    },
    {
      id: "ftc-amazon-2023",
      title: "FTC v. Amazon.com, Inc. (Antitrust lawsuit filed Sept 26, 2023)",
      publisher: "Federal Trade Commission",
      url: "https://www.ftc.gov/legal-library/browse/cases-proceedings/191-0129-amazoncom-inc-amazon-ecommerce",
      publishedDate: "2023-09-26",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
      note: "Alleges illegal monopoly maintenance via anti-discounting policies and conditioning Prime visibility on FBA fulfillment.",
    },
    {
      id: "amazon-kiva-2012",
      title: "Amazon acquisition of Kiva Systems ($775M, 2012)",
      publisher: "U.S. Securities and Exchange Commission / Amazon 10-K",
      url: "https://www.sec.gov/edgar/browse/?CIK=1018724",
      publishedDate: "2012-03",
      accessedDate: "2026-12-26",
      type: "SEC filing",
    },
    {
      id: "amazon-wholefoods-2017",
      title: "Amazon completes acquisition of Whole Foods Market ($13.7B)",
      publisher: "U.S. Securities and Exchange Commission / Amazon",
      url: "https://www.sec.gov/edgar/browse/?CIK=1018724",
      publishedDate: "2017-08-28",
      accessedDate: "2026-12-26",
      type: "SEC filing",
    },
    {
      id: "amazon-mgm-2022",
      title: "Amazon completes acquisition of MGM ($8.45B)",
      publisher: "About Amazon",
      url: "https://www.aboutamazon.com/",
      publishedDate: "2022-03-17",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "amazon-onemedical-2023",
      title: "Amazon completes acquisition of One Medical ($3.9B)",
      publisher: "About Amazon",
      url: "https://www.aboutamazon.com/",
      publishedDate: "2023-02-22",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "wiki-zappos",
      title: "Zappos — Acquisition by Amazon (closed Nov 1, 2009)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Zappos",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
    {
      id: "wiki-zoox",
      title: "Zoox — Acquisition by Amazon (closed June 26, 2020)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Zoox",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
    {
      id: "wiki-amazon",
      title: "Amazon (company) — History, Prime, AWS & business segments",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Amazon_(company)",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
    {
      id: "wiki-andy-jassy",
      title: "Andy Jassy — AWS leadership & CEO transition",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Andy_Jassy",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
  ],
  imageCredits: [
    {
      asset: "3D planetary sphere & orbital ring",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Procedural Three.js canvas geometry — no external hotlinked imagery.",
    },
    {
      asset: "Flywheel diagram, money flow & FY22–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
