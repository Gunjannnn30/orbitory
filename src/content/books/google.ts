import type { CompanyBook } from "../types";

export const googleBook: CompanyBook = {
  slug: "google",
  name: "Google",
  editionNumber: "Story 01",
  siblingBookSlug: "google-deepmind",
  siblingBookNote:
    "Looking specifically for Alphabet's frontier AI research lab? Read the companion profile: Google DeepMind in Frontier AI & Foundation Models.",
  subtitle:
    "From a Stanford dorm search algorithm to Alphabet's $402.8B ecosystem spanning Search, YouTube, Android, and Cloud",
  parentRelationship:
    "Flagship operating company inside Alphabet Inc. (NASDAQ: GOOGL / GOOG; created as parent holding company in October 2015). Google Services and Google Cloud sit alongside Alphabet's Other Bets and the Google DeepMind AI lab (featured separately in System III).",
  currentStatus:
    "Publicly listed parent Alphabet Inc. (NASDAQ: GOOGL) · FY25 revenue $402.8B and net income $132.2B",
  founded: "September 4, 1998 in Menlo Park, California (Alphabet formed Oct 2015)",
  founders: ["Larry Page", "Sergey Brin"],
  headquarters: "Mountain View, California, United States (Googleplex)",
  geographies: "Global — billions of users across Search, YouTube, Chrome, Android, Gmail, Maps, Workspace, and Google Cloud.",
  primaryOffering:
    "Google Search & Ads, YouTube, Android, Chrome, Google Maps, Google Workspace, Google Cloud (including TPUs & Vertex AI), and Gemini AI (built with Google DeepMind).",
  oneMinuteSummary:
    "Founded in 1998 by Stanford PhD students Larry Page and Sergey Brin to organize the web through PageRank, Google discovered one of history's most lucrative business models: high-intent search advertising. Adding Gmail, Maps, Android, YouTube (2006), Chrome (2008), DeepMind (2014), and Google Cloud turned it into Alphabet Inc. In FY25, Alphabet surpassed $400B in annual revenue ($402.8B: $342.7B Google Services, $58.7B Google Cloud) with $132.2B in net income.",
  readingTimeMinutes: 15,
  visual: {
    orbitIndex: 1,
    orbitRadius: 9.2,
    planetSize: 1.6,
    orbitSpeed: 0.042,
    startAngle: 0.35,
    color: "#34a853",
    secondaryColor: "#14532d",
    ring: true,
    ringColor: "#4285f4",
    tagline: "The search-ad cash machine funding Android, YouTube, Cloud, and DeepMind.",
    regionLabel: "Global (Mountain View HQ)",
    foundingYear: 1998,
    parentNote: "Parent: Alphabet Inc. (NASDAQ: GOOGL)",
  },
  flowDiagram: {
    title: "How Google turns free consumer utilities into intent-based advertising & Cloud revenue",
    caption: "Orbitory-created original diagram of Alphabet/Google's core flywheel.",
    nodes: [
      {
        role: "Users & Creators",
        summary: "Billions of daily users searching, watching YouTube, navigating Maps, and emailing.",
        steps: [
          "Uses Search, Chrome, Android, Gmail, and Maps at zero direct cash price",
          "Watches and uploads billions of videos on YouTube",
          "Interacts with Gemini AI features embedded directly inside Search & Workspace",
        ],
      },
      {
        role: "Alphabet / Google",
        summary: "Indexes global information, runs real-time ad auctions, and operates custom TPU cloud infra.",
        steps: [
          "Matches search intent and video views to ranked ad auctions in milliseconds",
          "Shares ad revenue with YouTube creators and publishing partners",
          "Deploys Google Cloud & custom TPUs for enterprise AI workloads",
        ],
      },
      {
        role: "Advertisers & Cloud Buyers",
        summary: "Millions of SMBs, global brands, and enterprise IT teams.",
        steps: [
          "Bids on high-intent keywords inside Google Ads & YouTube",
          "Pays Google Cloud for storage, Kubernetes, BigQuery, and Vertex AI",
          "Subscribes to Workspace, Google One, and YouTube Premium",
        ],
      },
      {
        role: "Global Infra",
        summary: "Hyperscale data centers, subsea cables, and proprietary TPU silicon.",
        steps: [
          "Serves global queries with ultra-low latency and high uptime",
          "Lowers marginal AI inference costs using custom TPUs",
          "Protects privacy, security, and abuse filtering at internet scale",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Alphabet Inc. (Google)",
    caption: "Orbitory-created original diagram of Alphabet's FY25 SEC Form 10-K revenue mix.",
    steps: [
      {
        actor: "Advertisers & Subscriptions",
        action: "Pay Google Services ($342.7B FY25)",
        detail: "Search ads, YouTube ads/subscriptions, Google Play, Chrome/Android ecosystem, and devices.",
      },
      {
        actor: "Enterprise IT Teams",
        action: "Pay Google Cloud ($58.7B FY25)",
        detail: "Cloud infrastructure, data analytics, Workspace seats, and Gemini/Vertex AI compute.",
      },
      {
        actor: "Creators & TAC Partners",
        action: "Receive revenue share",
        detail: "YouTube creator payouts and Traffic Acquisition Costs (TAC) paid to OEMs/browsers for default distribution.",
      },
      {
        actor: "Alphabet Shareholders",
        action: "Own $132.2B FY25 net income",
        detail: "Remaining earnings after massive AI/TPU capital expenditures, R&D (including DeepMind), and Other Bets.",
      },
    ],
    definitionsNote:
      "Note: Consolidated Alphabet FY25 figures ($402.8B revenue, $132.2B net income) include Google Services ($342.7B), Google Cloud ($58.7B), Other Bets ($1.5B), and the internal Google DeepMind lab (see System III companion story).",
  },
  timeline: [
    {
      date: "1998-09",
      title: "Google incorporated by Larry Page & Sergey Brin",
      summary: "Built on PageRank in Menlo Park, delivering dramatically cleaner web search than portal rivals.",
      category: "Origin",
      citeIds: ["alphabet-10k-2025", "wiki-google"],
    },
    {
      date: "2000–2004",
      title: "AdWords launches; Nasdaq IPO (August 2004)",
      summary: "Intent-based keyword auctions powered explosive profitability ahead of Google's August 19, 2004 IPO.",
      category: "Funding & Listing",
      citeIds: ["wiki-google"],
    },
    {
      date: "2005–2008",
      title: "Android (2005), YouTube (2006) & Chrome (2008)",
      summary: "Secured mobile, video, and browser distribution pillars protecting Search across the smartphone shift.",
      category: "Acquisition",
      citeIds: ["wiki-google"],
    },
    {
      date: "2015-10",
      title: "Restructured into Alphabet Inc.",
      summary: "Created parent holding company Alphabet separating core Google from long-horizon Other Bets; Sundar Pichai became CEO of Google (and Alphabet in 2019).",
      category: "Market",
      citeIds: ["alphabet-10k-2025", "wiki-google"],
    },
    {
      date: "2024–2025",
      title: "FY25 tops $402.8B revenue & $132.2B net income",
      summary: "Google Cloud accelerated to $58.7B (+36% YoY) as enterprise AI demand surged alongside $342.7B in Google Services.",
      category: "Market",
      citeIds: ["alphabet-10k-2025"],
    },
  ],
  growthSeries: {
    title: "Alphabet Inc. Revenue & Net Income (FY24–FY25)",
    subtitle: "Disclosed annual SEC Form 10-K figures · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Calendar years ending December 31 from Alphabet Inc. SEC Form 10-K filings.",
    sourceNote: "Alphabet Inc. FY24 & FY25 Form 10-K (SEC EDGAR).",
    citeIds: ["alphabet-10k-2025"],
    primaryLabel: "Total Revenue ($B)",
    primaryPoints: [
      { period: "FY24", value: 350.0 },
      { period: "FY25", value: 402.8 },
    ],
    secondaryLabel: "Net Income ($B)",
    secondaryPoints: [
      { period: "FY24", value: 100.1 },
      { period: "FY25", value: 132.2 },
    ],
    caveat: "Alphabet's FY25 net income ($132.2B) reflects ~32.8% net margin across consolidated Ads, Cloud, and Other Bets.",
  },
  strategicBets: [
    {
      title: "Intent-based Search advertising (AdWords)",
      when: "2000",
      bet: "Sell small text ads strictly relevant to what a user just typed — never intrusive pop-ups.",
      whyItMadeSense:
        "Users actively declaring what they want convert far higher than passive banner viewers.",
      outcome:
        "Engineered one of history's largest cash-flow machines ($342.7B Google Services revenue in FY25).",
      tradeoff:
        "Heavy reliance on Search ads creates an innovator's dilemma as AI chat answers compress clicks.",
      analysisLabel: "Observed outcome",
      citeIds: ["alphabet-10k-2025", "wiki-google"],
    },
    {
      title: "Free OS & browser defense (Android + Chrome + YouTube)",
      when: "2005–2008",
      bet: "Distribute Android and Chrome freely while buying YouTube ($1.65B) to anchor mobile/video habits.",
      whyItMadeSense:
        "Prevented Apple or Microsoft from cutting off Google's access to web and smartphone traffic.",
      outcome:
        "Built multiple billion-user ecosystems shielding Google Search across two computing waves.",
      tradeoff:
        "Triggered major U.S. and European antitrust litigation over default placement deals.",
      analysisLabel: "Mixed outcome",
      citeIds: ["wiki-google"],
    },
    {
      title: "Google Cloud & custom TPU silicon",
      when: "2016–present",
      bet: "Build proprietary AI chips (TPUs) and compete fiercely with AWS and Azure in enterprise cloud.",
      whyItMadeSense:
        "Diversifies Alphabet beyond advertising while lowering its own AI inference cost.",
      outcome:
        "Google Cloud surged from $43.2B (FY24) to $58.7B (FY25, +36% YoY).",
      tradeoff:
        "Requires massive annual capital expenditures on data centers and hardware.",
      analysisLabel: "Observed outcome",
      citeIds: ["alphabet-10k-2025"],
    },
  ],
  criticisms: [
    {
      theme: "Antitrust rulings on Search & Ad-tech",
      period: "Ongoing",
      summary:
        "U.S. and EU courts scrutinized Google's multibillion-dollar default distribution agreements (including Apple Safari) and ad-exchange dominance.",
      companyResponse:
        "Alphabet argues users choose Google for quality and highlights intense competition from Amazon, Meta, TikTok, and AI assistants.",
      citeIds: ["alphabet-10k-2025", "wiki-google"],
    },
    {
      theme: "AI disruption & open-web clicks",
      period: "Ongoing",
      summary:
        "Publishers warn that AI-generated Search Overviews reduce referral traffic to independent journalism and websites.",
      companyResponse:
        "Google states AI experiences expand query breadth and link out prominently to source sites.",
      citeIds: ["alphabet-10k-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "Google Services Revenue",
      shortLabel: "Ads & consumer core",
      plainDefinition: "Combined revenue from Search, YouTube, Network ads, Play Store, subscriptions, and devices.",
      formula: "Search & other + YouTube ads + Network + Subscriptions/platforms/devices",
      workedExample: "Illustrative: $342.7B ÷ $402.8B ≈ 85.1% of Alphabet's FY25 revenue.",
      decisionUse: "Shows core ad-ecosystem durability.",
      caveat: "Includes lower-margin hardware alongside high-margin Search ads.",
      companyObservedValue: "$342.7B (FY24: $304.9B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "Google Cloud Revenue",
      shortLabel: "Enterprise growth engine",
      plainDefinition: "Revenue from GCP infrastructure, AI/TPU workloads, BigQuery, and Workspace.",
      formula: "Sum of Cloud infrastructure + Workspace subscriptions",
      workedExample: "Illustrative: Jumping from $43.2B to $58.7B adds $15.5B in one year (+36% YoY).",
      decisionUse: "Primary indicator of Alphabet's diversification beyond ads.",
      caveat: "Competes directly against larger clouds AWS ($128.7B) and Azure.",
      companyObservedValue: "$58.7B (FY24: $43.2B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "Net Income & Margin",
      shortLabel: "Bottom-line profit",
      plainDefinition: "Profit left after all operating expenses, R&D, TAC, and income taxes.",
      formula: "Net Income ÷ Total Revenue × 100",
      workedExample: "Illustrative: $132.2B ÷ $402.8B ≈ 32.8% net margin.",
      decisionUse: "Shows Alphabet's enormous cash generation funding AI capex.",
      caveat: "Can fluctuate with unrealized equity investment gains/losses.",
      companyObservedValue: "$132.2B (~32.8% net margin)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "Exact Search Query Share & Standalone DeepMind P&L",
      shortLabel: "Undisclosed internals",
      plainDefinition: "Granular query volumes by country and standalone DeepMind unit economics.",
      formula: "Not publicly reported",
      workedExample: "Illustrative only: Alphabet reports consolidated segments, not lab-level margins.",
      decisionUse: "Would sharpen assessment of Search vs. AI-assistant share shifts.",
      caveat: "Not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The $403B ecosystem built around one search box",
      lead: "Google turned finding a webpage into the backbone of modern digital advertising — then added YouTube, Android, Chrome, Cloud, and DeepMind.",
      paragraphs: [
        {
          text: "Orbitory keeps Google/Alphabet (the parent Big Tech platform) separate from Google DeepMind (the frontier AI research lab in System III) so readers can study both the $402.8B business engine and its AI science arm clearly.",
          citeIds: ["alphabet-10k-2025"],
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "PageRank beats cluttered 1990s web portals",
      lead: "Larry Page and Sergey Brin noticed web links act like academic citations — letting math rank relevance better than hand-edited directories.",
      paragraphs: [
        {
          text: "Pairing a clean white homepage with fast, intent-matched text ads created an instant winner over Yahoo and AltaVista.",
          citeIds: ["wiki-google"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "From 1998 garage startup to $402.8B Alphabet",
      lead: "Through smart acquisitions (Android, YouTube, DeepMind) and homegrown hits (Gmail, Maps, Chrome), Google owned three consecutive computing eras.",
      paragraphs: [
        {
          text: "FY25 saw Alphabet cross $400B annual revenue for the first time ($402.8B) with $132.2B net income and Google Cloud accelerating to $58.7B.",
          citeIds: ["alphabet-10k-2025"],
          kind: "disclosed",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Seven+ billion-user products reinforcing each other",
      lead: "Every free Google utility deepens habit, identity, and cross-device convenience.",
      paragraphs: [
        {
          text: "Search, YouTube, Android, Chrome, Gmail, Maps, and Workspace give Google unmatched distribution for new products like Gemini.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "High-margin ads bankroll massive Cloud & AI capex",
      lead: "Few companies in history have matched Google Services' profit engine while scaling a $58.7B cloud rival.",
      paragraphs: [
        {
          text: "FY25 net income reached $132.2B even as Alphabet dramatically expanded AI/data-center capital spending.",
          citeIds: ["alphabet-10k-2025"],
          kind: "disclosed",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Owning every layer from silicon to browser",
      lead: "Custom TPUs, subsea cables, Android, and Search distribution make Alphabet uniquely self-reliant.",
      paragraphs: [
        {
          text: "The central strategic tension is transforming Search gracefully into an AI-first answer engine without breaking advertising economics.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Speed, relevance, and zero-friction defaults",
      lead: "Milliseconds of search latency matter when a product handles billions of queries per day.",
      paragraphs: [
        {
          text: "Google's greatest PM lesson is radical restraint on the core screen paired with aggressive platform acquisitions behind the scenes.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Antitrust remedies and publisher economics",
      lead: "Dominance across Search, Android, and Ad-tech makes Alphabet a top global regulatory target.",
      paragraphs: [
        {
          text: "U.S. and EU antitrust decisions could reshape default distribution payments and ad-tech structures in the years ahead.",
          citeIds: ["alphabet-10k-2025", "wiki-google"],
          kind: "reporting",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Thriving at $403B while navigating the AI transition",
      lead: "With $58.7B Cloud momentum and $132.2B net profit, Alphabet enters 2027 from a position of rare financial strength.",
      paragraphs: [
        {
          text: "Exact long-term antitrust outcomes and Search vs. AI-assistant ad monetization shifts remain key unknowns.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "User, creator & enterprise perspectives (contextualized)",
    note: "General themes observed across web users, creators, and IT buyers — qualitative context, not polling.",
    items: [
      {
        role: "Everyday User",
        dateContext: "2025–2026",
        summary: "Users rely on Maps, Gmail, Photos, and YouTube daily while increasingly comparing Search answers against standalone AI assistants.",
        citeIds: ["wiki-google"],
      },
      {
        role: "YouTube Creator",
        dateContext: "2025–2026",
        summary: "Creators praise YouTube's unmatched revenue-share ecosystem and multi-format reach.",
        citeIds: ["alphabet-10k-2025"],
      },
      {
        role: "Cloud Buyer",
        dateContext: "2025–2026",
        summary: "Enterprises adopt BigQuery, Kubernetes, and Gemini on Vertex AI as Google Cloud pushes past $58.7B annual scale.",
        citeIds: ["alphabet-10k-2025"],
      },
    ],
  },
  sources: [
    {
      id: "alphabet-10k-2025",
      title: "Alphabet Inc. FY2025 Form 10-K (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1652044",
      publishedDate: "2026-02",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Primary source for FY24–FY25 revenue ($350.0B / $402.8B), Google Services ($342.7B), Google Cloud ($58.7B), and net income ($132.2B).",
    },
    {
      id: "wiki-google",
      title: "Google — History, products & Alphabet restructuring",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Google",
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
      asset: "Ecosystem flow, money flow & FY24–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
