import type { CompanyBook } from "../types";

export const amazonBook: CompanyBook = {
  slug: "amazon",
  name: "Amazon",
  editionNumber: "Story 04",
  subtitle:
    "How a 1994 online print retailer evolved into a $716.9B dual flywheel of Prime logistics, AWS cloud, and $68.6B retail ads",
  parentRelationship:
    "Independent publicly listed company: Amazon.com, Inc. (NASDAQ: AMZN). Founded by Jeff Bezos (now Executive Chairman); led by CEO Andy Jassy since July 2021. Strategic investor and primary cloud partner to Anthropic (featured separately in System III).",
  currentStatus:
    "Publicly listed (NASDAQ: AMZN) · FY25 net sales $716.9B, AWS $128.7B, net income $77.7B",
  founded: "July 5, 1994 in Bellevue, Washington",
  founders: ["Jeff Bezos"],
  headquarters: "Seattle, Washington, United States",
  geographies:
    "Global retail marketplaces, Prime Video & fulfillment networks across North America, Europe, Asia-Pacific, and Latin America, plus AWS cloud regions worldwide.",
  primaryOffering:
    "Online & physical retail (1P and 3P Marketplace), Amazon Prime membership, Fulfillment by Amazon (FBA) logistics, Amazon Web Services (AWS), Advertising Services, and Prime Video / Devices.",
  oneMinuteSummary:
    "Launched by Jeff Bezos in a Bellevue garage in 1994 to sell printed titles online, Amazon compounded relentless fulfillment investment, Prime subscriptions (2005), and third-party marketplace scale into a $716.9B retail-and-logistics machine. Yet its greatest profit surprise came from inside: Amazon Web Services (AWS, launched 2006) generated $128.7B in FY25 revenue and $45.6B in operating income — over half of Amazon's $80.0B consolidated operating profit — alongside a booming $68.6B advertising business.",
  readingTimeMinutes: 15,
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
        summary: "Hundreds of millions of consumers and Prime members worldwide.",
        steps: [
          "Joins Prime for fast shipping, Prime Video, and household convenience",
          "Searches directly on Amazon for high-intent shopping discovery",
          "Generates dense delivery stops that lower per-package shipping costs",
        ],
      },
      {
        role: "Amazon Marketplace",
        summary: "Combines first-party retail (1P) with millions of third-party sellers (3P).",
        steps: [
          "Stores, picks, packs, and delivers 3P inventory through Fulfillment by Amazon (FBA)",
          "Sells high-margin sponsored product listings at checkout intent ($68.6B FY25)",
          "Reinvests scale efficiencies into lower prices and faster delivery speeds",
        ],
      },
      {
        role: "AWS Cloud",
        summary: "Global cloud infrastructure and AI platform powering startups, banks, and labs.",
        steps: [
          "Rents compute, storage, databases, and Bedrock/Trainium AI silicon ($128.7B FY25)",
          "Serves as primary cloud & training partner for Anthropic (System III)",
          "Delivers $45.6B FY25 operating income — funding global logistics and AI capex",
        ],
      },
      {
        role: "Logistics & Data Centers",
        summary: "Regionalized fulfillment centers, air/van fleets, and hyperscale cloud regions.",
        steps: [
          "Regionalizes U.S. fulfillment nodes to offer same-day and next-day delivery",
          "Operates custom Graviton and Trainium chips to lower cloud inference cost",
          "Spans North America, International retail, and global AWS availability zones",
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
        action: "Drive core commerce & FBA fees",
        detail: "1P product purchases plus third-party seller commissions, FBA fulfillment fees, and Prime subscriptions.",
      },
      {
        actor: "Brands & Sellers (Ads)",
        action: "Pay Advertising Services ($68.6B FY25)",
        detail: "Sponsored search listings, display ads, and Prime Video ad inventory — up from $56.2B in FY24.",
      },
      {
        actor: "Cloud & AI Customers",
        action: "Pay AWS ($128.7B FY25)",
        detail: "Usage-based compute, storage, networking, and AI services generating $45.6B segment operating income.",
      },
      {
        actor: "Amazon Shareholders",
        action: "Own $77.7B FY25 net income",
        detail: "Consolidated profit after fulfillment labor, shipping, Prime Video content, and massive AI data-center capex.",
      },
    ],
    definitionsNote:
      "Note: Amazon's FY25 consolidated operating income totaled $80.0B — AWS contributed $45.6B (~57%), North America $29.6B, and International $4.75B. Net income reached $77.7B on $716.9B net sales.",
  },
  timeline: [
    {
      date: "1994-07",
      title: "Amazon founded in Bellevue, Washington",
      summary: "Jeff Bezos launched an online catalog of printed titles out of a garage, focusing on selection and long-term free cash flow.",
      category: "Origin",
      citeIds: ["amazon-10k-2025", "wiki-amazon"],
    },
    {
      date: "1997-05",
      title: "Nasdaq IPO & 'Day 1' shareholder letter",
      summary: "Went public and articulated Amazon's hallmark obsession with customer trust and long-horizon reinvestment over short-term margins.",
      category: "Funding & Listing",
      citeIds: ["wiki-amazon"],
    },
    {
      date: "2005–2006",
      title: "Amazon Prime (2005) & AWS (2006) launch",
      summary: "Prime locked in repeat shopping velocity while AWS turned internal infrastructure into the modern cloud-computing industry.",
      category: "Product",
      citeIds: ["amazon-10k-2025", "wiki-amazon"],
    },
    {
      date: "2021-07",
      title: "Andy Jassy succeeds Jeff Bezos as CEO",
      summary: "Former AWS chief Andy Jassy took the helm, regionalizing fulfillment, cutting excess post-pandemic costs, and accelerating AI investments.",
      category: "Market",
      citeIds: ["wiki-andy-jassy", "amazon-10k-2025"],
    },
    {
      date: "2024–2025",
      title: "FY25 reaches $716.9B sales & $128.7B AWS",
      summary: "Amazon committed ~$8B in strategic backing to Anthropic while growing AWS to $128.7B revenue ($45.6B op income) and Ads to $68.6B.",
      category: "Market",
      citeIds: ["amazon-10k-2025"],
    },
  ],
  growthSeries: {
    title: "Amazon Consolidated Sales & AWS Revenue (FY24–FY25)",
    subtitle: "Disclosed annual SEC Form 10-K figures · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Calendar years ending December 31 from Amazon.com, Inc. SEC Form 10-K filings.",
    sourceNote: "Amazon.com, Inc. FY24 & FY25 Form 10-K (SEC EDGAR CIK 0001018724).",
    citeIds: ["amazon-10k-2025"],
    primaryLabel: "Total Net Sales ($B)",
    primaryPoints: [
      { period: "FY24", value: 638.0 },
      { period: "FY25", value: 716.9 },
    ],
    secondaryLabel: "AWS Segment Revenue ($B)",
    secondaryPoints: [
      { period: "FY24", value: 107.6 },
      { period: "FY25", value: 128.7 },
    ],
    caveat: "AWS accounted for ~18% of FY25 net sales ($128.7B of $716.9B) but ~57% of consolidated operating income ($45.6B of $80.0B).",
  },
  strategicBets: [
    {
      title: "Prime + Fulfillment by Amazon (FBA)",
      when: "2005–2006",
      bet: "Bundle flat-fee fast shipping with third-party seller warehouse and delivery services.",
      whyItMadeSense:
        "More selection attracts shoppers, more shoppers attract sellers, and denser routes drop delivery unit cost.",
      outcome:
        "Turned logistics from a cost center into an unmatchable distribution moat supporting $716.9B FY25 net sales.",
      tradeoff:
        "Requires massive warehouse capital, fleet investment, and continuous labor-operations scrutiny.",
      analysisLabel: "Observed outcome",
      citeIds: ["amazon-10k-2025", "wiki-amazon"],
    },
    {
      title: "Spinning internal infrastructure into AWS",
      when: "2006",
      bet: "Sell Amazon's own standardized compute and storage as pay-as-you-go APIs to outside developers.",
      whyItMadeSense:
        "Amazon had already solved elastic internet scaling internally; external demand multiplied utilization.",
      outcome:
        "Built a $128.7B FY25 cloud titan earning $45.6B in operating income (~35.4% segment margin).",
      tradeoff:
        "Faces fierce hyperscaler competition from Microsoft Azure and Google Cloud for AI workloads.",
      analysisLabel: "Observed outcome",
      citeIds: ["amazon-10k-2025"],
    },
    {
      title: "Custom silicon & Anthropic AI partnership",
      when: "2023–present",
      bet: "Back Anthropic (~$8B) and deploy proprietary Trainium/Graviton chips alongside Nvidia GPUs.",
      whyItMadeSense:
        "Secures frontier-model distribution on AWS Bedrock without betting exclusively on one chip vendor.",
      outcome:
        "Made AWS Anthropic's primary training and cloud partner as AI workloads accelerated AWS revenue by +20% YoY.",
      tradeoff:
        "Heavy AI capital expenditures weigh on near-term free cash flow.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["amazon-10k-2025"],
    },
  ],
  criticisms: [
    {
      theme: "Warehouse safety, pace & unionization",
      period: "Ongoing",
      summary:
        "Labor advocates, unions, and regulators have criticized injury rates, strict productivity tracking, and resistance to union organizing at fulfillment centers.",
      companyResponse:
        "Amazon highlights billions invested in workplace safety, robotics, higher base wages, and career-training benefits.",
      citeIds: ["amazon-10k-2025", "wiki-amazon"],
    },
    {
      theme: "Marketplace antitrust & seller fee burden",
      period: "Ongoing",
      summary:
        "The U.S. FTC and EU regulators scrutinized Amazon's dual role as platform referee and rival merchant, plus rising FBA/advertising costs for third-party sellers.",
      companyResponse:
        "Amazon maintains that third-party sellers thrive on Prime trust and face vibrant competition across brick-and-mortar and online retail.",
      citeIds: ["amazon-10k-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "AWS Revenue & Operating Income",
      shortLabel: "Cloud profit engine",
      plainDefinition: "Cloud infrastructure revenue and segment profit before corporate interest and taxes.",
      formula: "AWS Operating Margin = AWS Operating Income ÷ AWS Net Sales × 100",
      workedExample: "Illustrative: $45.6B ÷ $128.7B ≈ 35.4% AWS operating margin in FY25.",
      decisionUse: "Shows how strongly cloud profits fund Amazon's retail logistics and AI build-out.",
      caveat: "High GPU/data-center depreciation can compress margins during capex surges.",
      companyObservedValue: "$128.7B rev / $45.6B op inc",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["amazon-10k-2025"],
    },
    {
      term: "Advertising Services Revenue",
      shortLabel: "Checkout-intent ad engine",
      plainDefinition: "High-margin revenue from sponsored product listings, display ads, and video ads.",
      formula: "Sum of ad sales recognized across retail stores & Prime Video",
      workedExample: "Illustrative: Growing from $56.2B (FY24) to $68.6B (FY25) represents +22% YoY growth.",
      decisionUse: "Explains how retail margins expanded without raising shopper prices.",
      caveat: "Too many sponsored slots can degrade search relevance and shopper trust.",
      companyObservedValue: "$68.6B (FY24: $56.2B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["amazon-10k-2025"],
    },
    {
      term: "Consolidated Net Income",
      shortLabel: "Bottom-line earnings",
      plainDefinition: "Profit remaining after retail cost of goods, fulfillment, tech/content, and taxes.",
      formula: "Net Income ÷ Total Net Sales × 100",
      workedExample: "Illustrative: $77.7B ÷ $716.9B ≈ 10.8% net margin in FY25.",
      decisionUse: "Tracks total earnings power across low-margin retail and high-margin AWS/Ads.",
      caveat: "Includes non-operating gains/losses from equity stakes (e.g., Rivian/AI holdings).",
      companyObservedValue: "$77.7B (FY24: $59.2B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["amazon-10k-2025"],
    },
    {
      term: "Exact Prime Subscriber Count & Standalone Retail Margin",
      shortLabel: "Undisclosed internals",
      plainDefinition: "Exact current paid Prime member total and retail profit net of advertising.",
      formula: "Not publicly broken out",
      workedExample: "Illustrative only: Amazon bundles Prime subscriptions and Advertising into geographic segments.",
      decisionUse: "Would isolate pure shipping economics from ad monetization.",
      caveat: "Not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "A $716.9B empire powered by logistics, cloud, and ads",
      lead: "What began as an online seller of printed titles now unites global parcel delivery, the world's largest cloud platform, and a $68.6B advertising engine.",
      paragraphs: [
        {
          text: "Understanding Amazon requires looking past its storefront: retail attracts massive daily intent, while AWS ($45.6B operating income) and Advertising ($68.6B sales) supply the extraordinary profits.",
          citeIds: ["amazon-10k-2025"],
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Starting narrow to earn the right to sell everything",
      lead: "Jeff Bezos chose printed titles first because millions of distinct editions could never fit inside a physical neighborhood store.",
      paragraphs: [
        {
          text: "Early Bellevue operations prioritized selection, low prices, and customer reviews — setting the blueprint for Amazon's famous 1997 Day 1 letter.",
          citeIds: ["wiki-amazon"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Three decades of disciplined platform compounding",
      lead: "Every decade added a new profit engine: retail in the 1990s, Prime/FBA and AWS in the 2000s, Advertising in the 2010s, and custom-chip AI in the 2020s.",
      paragraphs: [
        {
          text: "Under CEO Andy Jassy (since July 2021), Amazon tightened fulfillment efficiency and scaled FY25 net sales to $716.9B with $77.7B net income.",
          citeIds: ["amazon-10k-2025", "wiki-andy-jassy"],
          kind: "disclosed",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Working backwards from convenience and reliability",
      lead: "One-click checkout, transparent delivery windows, and modular cloud APIs share one design principle: remove friction mercilessly.",
      paragraphs: [
        {
          text: "Regionalized U.S. fulfillment hubs shortened transit distances and raised the share of same-day deliveries.",
          citeIds: ["amazon-10k-2025"],
          kind: "reporting",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Low-margin retail creates high-margin software profits",
      lead: "Advertising and AWS monetize traffic and infrastructure Amazon already had to build for retail.",
      paragraphs: [
        {
          text: "FY25 consolidated operating income hit $80.0B — AWS supplied $45.6B, North America $29.6B, and International $4.75B.",
          citeIds: ["amazon-10k-2025"],
          kind: "disclosed",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Two-way doors, written memos, and relentless reinvestment",
      lead: "Amazon separates reversible experiments from irreversible bets while keeping capital flowing back into infrastructure.",
      paragraphs: [
        {
          text: "Backing Anthropic (~$8B) and custom Trainium chips positions AWS as a neutral, multi-model enterprise AI platform.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Working backwards and the Prime habit loop",
      lead: "By bundling delivery speed, media, and ease of returns, Prime shifted shopper behavior from price-comparing per order to defaulting to Amazon first.",
      paragraphs: [
        {
          text: "The sharpest PM lesson from Amazon is turning internal operational excellence (warehouse logistics, server scaling) into external revenue products (FBA, AWS).",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Speed's human cost and platform gatekeeper tension",
      lead: "Running the world's largest fulfillment machine invites intense scrutiny over worker safety, unions, and third-party seller fees.",
      paragraphs: [
        {
          text: "Balancing ultra-fast convenience against worker well-being, sustainable packaging, and fair marketplace rules remains Amazon's enduring governance challenge.",
          citeIds: ["amazon-10k-2025", "wiki-amazon"],
          kind: "reporting",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Scaling AI infrastructure from a $716.9B base",
      lead: "Amazon heads into 2027 balancing huge AI data-center capex against soaring AWS and Advertising profitability.",
      paragraphs: [
        {
          text: "Exact long-term payback on massive custom-silicon AI build-outs and pending antitrust outcomes remain key unknowns.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Shopper, seller & developer perspectives (contextualized)",
    note: "General themes observed across retail customers, FBA merchants, and cloud engineers — qualitative context, not polling.",
    items: [
      {
        role: "Prime Shopper",
        dateContext: "2025–2026",
        summary: "Shoppers praise reliable next-day delivery and easy returns, though many note cluttered sponsored slots in search results.",
        citeIds: ["amazon-10k-2025"],
      },
      {
        role: "3P Seller",
        dateContext: "2025–2026",
        summary: "Merchants love Prime's conversion rate while navigating rising fulfillment, storage, and ad-spend fees.",
        citeIds: ["amazon-10k-2025"],
      },
      {
        role: "Cloud Engineer",
        dateContext: "2025–2026",
        summary: "Developers value AWS's breadth and reliability, comparing Bedrock AI tooling against Microsoft Azure and Google Cloud.",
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
      note: "Primary source for FY24/FY25 net sales ($638.0B / $716.9B), AWS ($107.6B / $128.7B rev; $39.8B / $45.6B op inc), Advertising ($56.2B / $68.6B), and net income ($59.2B / $77.7B).",
    },
    {
      id: "wiki-amazon",
      title: "Amazon (company) — History & business segments",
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
      asset: "Flywheel diagram, money flow & FY24–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
