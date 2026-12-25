import type { CompanyBook } from "../types";

export const metaBook: CompanyBook = {
  slug: "meta",
  name: "Meta",
  editionNumber: "Story 05",
  subtitle:
    "How a Harvard social network scaled to 3.58B daily users, $201.0B revenue, and an audacious open-weight AI & Reality Labs bet",
  parentRelationship:
    "Independent publicly listed company: Meta Platforms, Inc. (NASDAQ: META; renamed from Facebook, Inc. in October 2021). Co-founder Mark Zuckerberg holds majority voting control via dual-class shares.",
  currentStatus:
    "Publicly listed (NASDAQ: META) · FY25 revenue $201.0B, net income $60.5B, 3.58B Dec DAP",
  founded: "February 4, 2004 in Cambridge, Massachusetts",
  founders: ["Mark Zuckerberg", "Eduardo Saverin", "Andrew McCollum", "Dustin Moskovitz", "Chris Hughes"],
  headquarters: "Menlo Park, California, United States",
  geographies:
    "Global across Facebook, Instagram, WhatsApp, Messenger, and Threads (blocked in mainland China and select jurisdictions).",
  primaryOffering:
    "Family of Apps (Facebook, Instagram, WhatsApp, Messenger, Threads) powered by AI recommendation & ad targeting, open-weight Llama AI models, and Reality Labs (Quest headsets, Ray-Ban Meta smart glasses).",
  oneMinuteSummary:
    "Founded in 2004 as TheFacebook and reshaped by landmark acquisitions of Instagram (2012, ~$1B) and WhatsApp (2014, ~$19B), Meta reaches an unmatched 3.58 billion daily active people (Dec 2025). Rebranded in October 2021 to signal its computing-platform ambition, Meta generated $201.0B in FY25 revenue ($198.8B Family of Apps) and $60.5B in net income — funding massive AI infrastructure and open-weight Llama models while absorbing a $19.2B FY25 operating loss inside Reality Labs.",
  readingTimeMinutes: 14,
  visual: {
    orbitIndex: 5,
    orbitRadius: 27.2,
    planetSize: 1.56,
    orbitSpeed: 0.018,
    startAngle: 5.2,
    color: "#3b82f6",
    secondaryColor: "#1d4ed8",
    tagline: "3.58B daily active people funding AI ads, open-weight Llama, and Reality Labs.",
    regionLabel: "Global (Menlo Park HQ)",
    foundingYear: 2004,
    parentNote: "Public: NASDAQ: META",
  },
  flowDiagram: {
    title: "How Meta monetizes 3.58B daily people through AI-ranked feeds and ad auctions",
    caption: "Orbitory-created original diagram of Meta's Family of Apps & Reality Labs architecture.",
    nodes: [
      {
        role: "Daily Users (3.58B)",
        summary: "People connecting, messaging, watching Reels, and following creators daily.",
        steps: [
          "Uses Facebook, Instagram, WhatsApp, Messenger, and Threads for free",
          "Watches AI-recommended short video (Reels) and Stories globally",
          "Generates engagement signals that improve ranking relevance",
        ],
      },
      {
        role: "Family of Apps",
        summary: "Meta's AI recommendation & advertising auction engine ($198.8B FY25).",
        steps: [
          "Ranks organic content and Advantage+ automated ad creatives in real time",
          "Targets ads via first-party on-platform behavior even after mobile privacy shifts",
          "Captures small-business demand across global commerce and messaging",
        ],
      },
      {
        role: "Advertisers & SMBs",
        summary: "Millions of direct-to-consumer brands, creators, and global marketers.",
        steps: [
          "Runs measurable performance campaigns via click-to-message and Reels",
          "Uses automated AI tools to generate variants and optimize ROAS",
          "Funds 97%+ of Meta's $201.0B annual revenue",
        ],
      },
      {
        role: "Reality Labs & AI Infra",
        summary: "Custom GPU clusters, Llama open-weight models, Quest VR, and smart glasses.",
        steps: [
          "Releases Llama open-weight models to commoditize competing model layers",
          "Builds Ray-Ban Meta AI glasses and Quest headsets ($2.2B FY25 rev)",
          "Absorbs multi-year R&D losses (-$19.2B FY25) to own the next hardware platform",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Meta Platforms, Inc.",
    caption: "Orbitory-created original diagram of Meta's FY25 Form 10-K segment economics.",
    steps: [
      {
        actor: "Global Advertisers",
        action: "Pay Family of Apps ($198.8B FY25)",
        detail: "Digital advertising across Facebook, Instagram, Reels, Stories, and WhatsApp business messaging.",
      },
      {
        actor: "Consumer Hardware Buyers",
        action: "Pay Reality Labs ($2.2B FY25)",
        detail: "Quest VR/MR headsets, Ray-Ban Meta smart glasses, software, and content.",
      },
      {
        actor: "AI / Infrastructure Build",
        action: "Absorbs R&D & GPU Capex",
        detail: "Massive investments in AI data centers, Llama training, and Reality Labs (-$19.2B operating loss in FY25).",
      },
      {
        actor: "Meta Shareholders",
        action: "Own $60.5B FY25 net income",
        detail: "Net earnings remaining after core operations, Reality Labs losses, and taxes.",
      },
    ],
    definitionsNote:
      "Note: Consolidated FY25 revenue was $200,966M (~$201.0B): Family of Apps $198,759M and Reality Labs $2,207M. Reality Labs recorded a -$19,193M (-$19.2B) loss from operations in FY25 (vs. -$17,729M in FY24).",
  },
  timeline: [
    {
      date: "2004-02",
      title: "TheFacebook launched at Harvard",
      summary: "Mark Zuckerberg and college co-founders built a verified university social directory that spread rapidly across U.S. campuses and globally.",
      category: "Origin",
      citeIds: ["meta-10k-2025", "wiki-meta"],
    },
    {
      date: "2012-04 & 2012-05",
      title: "Instagram acquired (~$1B); Nasdaq IPO",
      summary: "Bought mobile-first photo network Instagram ahead of Facebook's May 2012 IPO — later becoming one of tech's greatest acquisitions.",
      category: "Acquisition",
      citeIds: ["wiki-meta"],
    },
    {
      date: "2014-02 & 2014-03",
      title: "WhatsApp (~$19B) & Oculus VR (~$2B) acquired",
      summary: "Locked in global private messaging and laid the hardware foundation for future VR/AR smart glasses.",
      category: "Acquisition",
      citeIds: ["wiki-meta"],
    },
    {
      date: "2021-10",
      title: "Facebook rebrands as Meta Platforms, Inc.",
      summary: "Signaled a long-term bet on spatial computing and Reality Labs while pivoting core feeds toward AI-recommended Reels.",
      category: "Product",
      citeIds: ["meta-10k-2025", "wiki-meta"],
    },
    {
      date: "2024–2025",
      title: "FY25 hits $201.0B revenue & 3.58B Dec DAP",
      summary: "AI ad-targeting rebound propelled FY25 revenue +22% YoY to $201.0B, generating $60.5B net income despite Reality Labs' -$19.2B operating loss.",
      category: "Market",
      citeIds: ["meta-10k-2025"],
    },
  ],
  growthSeries: {
    title: "Meta Consolidated Revenue & Net Income (FY24–FY25)",
    subtitle: "Disclosed annual SEC Form 10-K figures · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Calendar years ending December 31 from Meta Platforms, Inc. SEC Form 10-K filings.",
    sourceNote: "Meta Platforms, Inc. FY24 & FY25 Form 10-K (SEC EDGAR CIK 0001326801).",
    citeIds: ["meta-10k-2025"],
    primaryLabel: "Total Revenue ($B)",
    primaryPoints: [
      { period: "FY24", value: 164.5 },
      { period: "FY25", value: 201.0 },
    ],
    secondaryLabel: "Net Income ($B)",
    secondaryPoints: [
      { period: "FY24", value: 62.4 },
      { period: "FY25", value: 60.5 },
    ],
    caveat: "FY25 revenue surged +22% YoY ($164.5B → $201.0B) while Reality Labs operating losses widened from -$17.7B to -$19.2B.",
  },
  strategicBets: [
    {
      title: "Acquiring Instagram (2012) & WhatsApp (2014)",
      when: "2012–2014",
      bet: "Pay ~$20B combined for mobile-native photo sharing and global messaging before rivals could scale them.",
      whyItMadeSense:
        "Protected Meta's social graph across smartphones and unlocked massive international daily habits.",
      outcome:
        "Helped build the 3.58B Family Daily Active People network driving $198.8B FY25 Family of Apps revenue.",
      tradeoff:
        "Drew historic U.S. FTC antitrust scrutiny arguing the deals suppressed nascent competition.",
      analysisLabel: "Observed outcome",
      citeIds: ["meta-10k-2025", "wiki-meta"],
    },
    {
      title: "AI recommendation feeds & Advantage+ ads",
      when: "2022–present",
      bet: "Shift feeds from purely social-graph posts to AI-curated Reels and automate ad targeting after Apple's ATT privacy changes.",
      whyItMadeSense:
        "Matched TikTok's discovery loop while rebuilding ad conversion accuracy using on-platform AI models.",
      outcome:
        "Ignited a dramatic revenue acceleration from $164.5B (FY24) to $201.0B (FY25, +22% YoY).",
      tradeoff:
        "Requires enormous GPU/data-center capital spending.",
      analysisLabel: "Observed outcome",
      citeIds: ["meta-10k-2025"],
    },
    {
      title: "Reality Labs & open-weight Llama AI",
      when: "2021–present",
      bet: "Invest ~$19B/yr into AR/VR glasses/headsets while open-sourcing frontier Llama weights.",
      whyItMadeSense:
        "Reduces dependence on Apple and Google mobile OS gatekeepers while commoditizing closed AI model layers.",
      outcome:
        "Smart glasses gained consumer momentum, though Reality Labs remains deeply loss-making (-$19.2B FY25).",
      tradeoff:
        "Multi-decade hardware bets drain tens of billions in cumulative operating profit.",
      analysisLabel: "Mixed outcome",
      citeIds: ["meta-10k-2025"],
    },
  ],
  criticisms: [
    {
      theme: "Youth safety, mental health & algorithmic harm",
      period: "Ongoing",
      summary:
        "Lawmakers, researchers, and state attorneys general allege engagement-maximizing feeds expose teens to harmful content and addictive usage patterns.",
      companyResponse:
        "Meta highlights teen accounts with default privacy limits, parental controls, and billions invested in safety teams and automated moderation.",
      citeIds: ["meta-10k-2025", "wiki-meta"],
    },
    {
      theme: "Privacy history, antitrust & Reality Labs burn",
      period: "Ongoing",
      summary:
        "Critics cite historical data-privacy fines, FTC antitrust challenges to Instagram/WhatsApp, and skepticism over cumulative Reality Labs losses.",
      companyResponse:
        "Meta points to strong competition from TikTok, YouTube, and Apple, arguing long-horizon R&D is essential for the next computing platform.",
      citeIds: ["meta-10k-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "Family Daily Active People (DAP)",
      shortLabel: "Daily global reach",
      plainDefinition: "Deduplicated people opening at least one Meta app (Facebook, Instagram, WhatsApp, Messenger) on an average day.",
      formula: "Estimated unique daily active users across Family of Apps",
      workedExample: "Illustrative: Growing from 3.35B (Dec 2024) to 3.58B (Dec 2025) adds ~230M daily people (+7% YoY).",
      decisionUse: "Measures the ceiling of Meta's global attention and ad inventory.",
      caveat: "Deduplicating multi-app accounts relies on internal matching estimates.",
      companyObservedValue: "3.58B (Dec 2024: 3.35B)",
      companyObservedPeriod: "December 2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["meta-10k-2025"],
    },
    {
      term: "Family of Apps Revenue",
      shortLabel: "Core ad engine",
      plainDefinition: "Consolidated revenue from Facebook, Instagram, Messenger, WhatsApp, and Threads (primarily ads).",
      formula: "Sum of ad impressions × average price per ad + other FoA revenue",
      workedExample: "Illustrative: $198.8B ÷ $201.0B ≈ 98.9% of Meta's FY25 consolidated revenue.",
      decisionUse: "Tracks monetization efficiency per daily active person.",
      caveat: "Cyclical with global digital marketing budgets.",
      companyObservedValue: "$198.8B (FY24: $162.4B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["meta-10k-2025"],
    },
    {
      term: "Reality Labs Operating Loss",
      shortLabel: "Next-platform R&D cost",
      plainDefinition: "Operating profit minus expenses for AR/VR hardware, smart glasses, and metaverse software.",
      formula: "Reality Labs Revenue − Reality Labs Costs & Expenses",
      workedExample: "Illustrative: $2.2B rev − ~$21.4B costs ≈ -$19.2B operating loss in FY25.",
      decisionUse: "Quantifies the exact annual cost of Meta's hardware-platform ambition.",
      caveat: "Represents long-term R&D rather than steady-state consumer hardware margin.",
      companyObservedValue: "-$19.2B (FY24: -$17.7B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["meta-10k-2025"],
    },
    {
      term: "Per-App Standalone Revenue (Instagram vs. WhatsApp)",
      shortLabel: "Undisclosed split",
      plainDefinition: "Individual annual revenue and operating profit for Instagram, WhatsApp, and Threads separately.",
      formula: "Not publicly broken out",
      workedExample: "Illustrative only: Meta reports all social apps together as one Family of Apps segment.",
      decisionUse: "Would reveal how rapidly WhatsApp business messaging scales relative to Instagram.",
      caveat: "Not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "3.58 billion people a day — funding AI and smart glasses",
      lead: "Meta runs the planet's largest portfolio of free social and messaging apps, turning unmatched global attention into a $201.0B revenue engine.",
      paragraphs: [
        {
          text: "Unlike Apple or Amazon, Meta sells virtually no subscription or retail goods at scale — 99% of its $201.0B FY25 revenue comes from Family of Apps advertising.",
          citeIds: ["meta-10k-2025"],
          kind: "disclosed",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Real identity wins early social networking",
      lead: "Launched in a Harvard dorm in 2004, TheFacebook replaced anonymous handles with real college emails — unlocking instant trust and viral network effects.",
      paragraphs: [
        {
          text: "Expanding methodically from Ivy League schools to all universities, then high schools, then the general public kept early community density remarkably high.",
          citeIds: ["wiki-meta"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Surviving mobile, privacy shifts, and rebranding",
      lead: "Twice written off as fading, Meta adapted first to smartphones (via Instagram/WhatsApp) and then to AI discovery feeds.",
      paragraphs: [
        {
          text: "By FY25, consolidated revenue crossed $200B for the first time ($201.0B), with net income of $60.5B and 3.58B December DAP.",
          citeIds: ["meta-10k-2025"],
          kind: "disclosed",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "From friend graphs to AI entertainment engines",
      lead: "Modern Instagram and Facebook feeds blend close-friend updates with interest-matched Reels predicted by massive GPU clusters.",
      paragraphs: [
        {
          text: "Across WhatsApp and Messenger, business messaging unlocks commerce in India, Brazil, and Southeast Asia where web storefronts are less common.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "An ultra-efficient ad machine underwriting a $19.2B lab",
      lead: "Few companies can absorb a $19.2B annual segment loss and still report $60.5B in net profit.",
      paragraphs: [
        {
          text: "FY25 Family of Apps revenue reached $198.8B while Reality Labs contributed $2.2B revenue against -$19.2B operating loss.",
          citeIds: ["meta-10k-2025"],
          kind: "disclosed",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Never get trapped inside someone else's OS again",
      lead: "Apple's App Tracking Transparency cut billions from Meta's revenue overnight — convincing leadership it must own future hardware and open-weight AI.",
      paragraphs: [
        {
          text: "Releasing open-weight Llama models prevents closed labs from monopolizing AI intelligence while drawing developer talent into Meta's ecosystem.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Network density, fast copying, and measurable ROI",
      lead: "Meta's PM culture marries disciplined A/B testing with unapologetic adaptation of winning formats (Stories, Reels) inside existing billion-user graphs.",
      paragraphs: [
        {
          text: "The signature lesson for PMs: distribution beats novelty when a proven format plugs straight into massive daily habit.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Trust, teen safety, and dual-class governance",
      lead: "Operating global attention feeds at 3.58B daily scale puts Meta at the center of debates over youth mental health, elections, and privacy.",
      paragraphs: [
        {
          text: "Mark Zuckerberg's voting control lets Meta fund decade-long Reality Labs losses that public shareholders might otherwise resist.",
          citeIds: ["meta-10k-2025", "wiki-meta"],
          kind: "reporting",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "AI-fueled momentum vs. hardware patience",
      lead: "Entering 2027, Meta combines surging Family of Apps ad growth with bold capital spending on AI compute and smart glasses.",
      paragraphs: [
        {
          text: "When (or whether) Reality Labs reaches breakeven and how youth-safety regulation reshapes feeds remain key unknowns.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "User, advertiser & developer perspectives (contextualized)",
    note: "General themes observed across everyday users, small advertisers, and AI developers — qualitative context, not polling.",
    items: [
      {
        role: "Small Business Advertiser",
        dateContext: "2025–2026",
        summary: "SMBs rely heavily on Instagram Reels and Advantage+ campaigns as one of the highest-ROI digital customer acquisition channels.",
        citeIds: ["meta-10k-2025"],
      },
      {
        role: "Everyday User",
        dateContext: "2025–2026",
        summary: "Users appreciate WhatsApp's reliability and Instagram discovery while expressing frustration over suggested posts crowding out close friends.",
        citeIds: ["wiki-meta"],
      },
      {
        role: "AI Developer",
        dateContext: "2025–2026",
        summary: "Developers credit open-weight Llama models with lowering local inference costs and accelerating open-source AI tooling.",
        citeIds: ["meta-10k-2025"],
      },
    ],
  },
  sources: [
    {
      id: "meta-10k-2025",
      title: "Meta Platforms, Inc. FY2025 Form 10-K (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1326801",
      publishedDate: "2026-01-29",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Primary source for FY24/FY25 revenue ($164.5B / $201.0B), Family of Apps ($198.8B), Reality Labs ($2.2B rev / -$19.2B op loss), net income ($60.5B), and 3.58B Dec 2025 DAP.",
    },
    {
      id: "wiki-meta",
      title: "Meta Platforms — History, acquisitions & rebrand",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Meta_Platforms",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
  ],
  imageCredits: [
    {
      asset: "3D planetary sphere & orbital path",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Procedural Three.js canvas geometry — no external hotlinked imagery.",
    },
    {
      asset: "Platform flow, money flow & FY24–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
