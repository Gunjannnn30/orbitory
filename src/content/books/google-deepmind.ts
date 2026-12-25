import type { CompanyBook } from "../types";

export const googleDeepmindBook: CompanyBook = {
  slug: "google-deepmind",
  name: "Google DeepMind",
  editionNumber: "Story 03",
  siblingBookSlug: "google",
  siblingBookNote:
    "Looking for parent company Alphabet's full business story (Search, YouTube, Android, Cloud)? Read Google in Big Tech & Cloud Ecosystems.",
  subtitle:
    "Inside Alphabet's unified AI engine — from AlphaGo and Nobel-winning AlphaFold to Gemini across billions of users",
  parentRelationship:
    "Research and AI product unit inside Alphabet Inc. (NASDAQ: GOOGL / GOOG) — NOT a separate standalone public company. Formed April 2023 by merging London-based DeepMind (acquired by Google in 2014) with Google Brain.",
  currentStatus:
    "Active core AI lab inside publicly listed Alphabet Inc. (NASDAQ: GOOGL; ~$403B FY25 consolidated revenue)",
  founded: "DeepMind founded September 2010 in London; merged with Google Brain as Google DeepMind in April 2023",
  founders: ["Demis Hassabis", "Shane Legg", "Mustafa Suleyman"],
  headquarters: "London, United Kingdom & Mountain View, California, United States",
  geographies: "Global — powers AI inside Google Search, YouTube, Android, Workspace, Google Cloud Vertex AI, and scientific institutions worldwide.",
  primaryOffering:
    "Gemini native multimodal model family, AlphaFold protein-structure prediction (via DeepMind & Isomorphic Labs), Veo video models, and foundational AI research powering Alphabet.",
  oneMinuteSummary:
    "Founded in London in 2010 by Demis Hassabis, Shane Legg, and Mustafa Suleyman and acquired by Google in 2014, DeepMind achieved historic breakthroughs from AlphaGo (2016) to AlphaFold — earning Demis Hassabis and John Jumper a share of the 2024 Nobel Prize in Chemistry. In April 2023, Alphabet merged DeepMind with Google Brain (creators of the Transformer architecture) into Google DeepMind to build Gemini, embedding AI natively across Google Search, Android, Workspace, and Cloud inside Alphabet's $403B revenue ecosystem.",
  readingTimeMinutes: 14,
  visual: {
    orbitIndex: 3,
    orbitRadius: 19.2,
    planetSize: 1.52,
    orbitSpeed: 0.027,
    startAngle: 3.05,
    color: "#4285f4",
    secondaryColor: "#1e3a8a",
    tagline: "Nobel-winning science lab merged with Google Brain — Alphabet's Gemini powerhouse.",
    regionLabel: "Global (London & Mountain View)",
    foundingYear: 2010,
    parentNote: "Unit inside Alphabet (NASDAQ: GOOGL)",
  },
  flowDiagram: {
    title: "How Google DeepMind turns research + custom TPUs into Alphabet-scale distribution",
    caption: "Orbitory-created original diagram of Google DeepMind's vertically integrated stack inside Alphabet.",
    nodes: [
      {
        role: "Users / Scientists",
        summary: "Billions of Search/YouTube/Android users, Cloud enterprises, and life-science labs.",
        steps: [
          "Uses Gemini directly OR inside Search AI Overviews, Gmail, Docs, and Android",
          "Deploys Gemini models via Google Cloud Vertex AI",
          "Accesses AlphaFold Database predictions across 200M+ proteins for drug discovery",
        ],
      },
      {
        role: "Model Platform",
        summary: "Google DeepMind trains multimodal models directly on Alphabet's custom TPU pods.",
        steps: [
          "Combines Transformer invention heritage (Google Brain) with RL/science mastery (DeepMind)",
          "Controls full stack from custom TPU silicon to datacenter fiber to end-user apps",
          "Applies safety/watermarking tools (SynthID) across generated media",
        ],
      },
      {
        role: "Alphabet Units",
        summary: "Alphabet product divisions (Search, Cloud, Workspace, YouTube) & Isomorphic Labs.",
        steps: [
          "Google Ads monetizes high-intent Search queries augmented with AI",
          "Google Cloud sells Gemini APIs and enterprise seats to global corporations",
          "Isomorphic Labs partners with pharma firms using AlphaFold breakthroughs",
        ],
      },
      {
        role: "TPU Fleet / Infra",
        summary: "Alphabet's global hyperscale data centers & proprietary TPU fleet.",
        steps: [
          "Avoids paying Nvidia-level external GPU margins on core internal workloads",
          "Delivers fast inference to billions of daily queries worldwide",
          "Scales multimodal context (text, audio, image, video) cost-effectively",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Alphabet Inc. (Google DeepMind)",
    caption: "Orbitory-created original diagram noting Alphabet does NOT break out standalone Google DeepMind revenue.",
    steps: [
      {
        actor: "Advertisers & Cloud Buyers",
        action: "Fund Alphabet's $403B FY25 revenue",
        detail: "Search ads, YouTube, Google Cloud subscriptions, and Gemini workspace/API usage generate cash inside Alphabet.",
      },
      {
        actor: "Alphabet Inc.",
        action: "Funds DeepMind R&D & TPU capex",
        detail: "Alphabet invests tens of billions annually in data centers, custom TPUs, and long-horizon AI science.",
      },
      {
        actor: "Pharma & Research Partners",
        action: "License scientific breakthroughs",
        detail: "Alphabet spinout Isomorphic Labs translates AlphaFold advances into commercial drug-discovery partnerships.",
      },
      {
        actor: "Independent Scientists",
        action: "Access AlphaFold freely",
        detail: "200M+ predicted protein structures shared openly to accelerate global biology research.",
      },
    ],
    definitionsNote:
      "Crucial disclosure note: Google DeepMind is an internal unit of Alphabet Inc. — NOT a standalone company. Alphabet reports consolidated totals (~$403B FY25 revenue) and segment lines (Google Services, Google Cloud, Other Bets), NOT standalone DeepMind P&L.",
  },
  timeline: [
    {
      date: "2010-09",
      title: "DeepMind founded in London",
      summary: "Demis Hassabis, Shane Legg, and Mustafa Suleyman founded DeepMind to solve intelligence and use it to advance science.",
      category: "Origin",
      citeIds: ["deepmind-site", "wiki-deepmind"],
    },
    {
      date: "2014-01",
      title: "Acquired by Google",
      summary: "Joined Alphabet/Google while maintaining London research roots and ethical review commitments.",
      category: "Acquisition",
      citeIds: ["wiki-deepmind"],
    },
    {
      date: "2016–2020",
      title: "AlphaGo & AlphaFold breakthroughs",
      summary: "AlphaGo defeated world champion Lee Sedol (2016); AlphaFold solved the 50-year protein-folding grand challenge (2020).",
      category: "Product",
      citeIds: ["nobel-2024", "deepmind-site"],
    },
    {
      date: "2023-04",
      title: "Merged with Google Brain → Google DeepMind",
      summary: "Unified Alphabet's two premier AI research teams under CEO Demis Hassabis to accelerate Gemini.",
      category: "Acquisition",
      citeIds: ["wiki-deepmind"],
    },
    {
      date: "2024-10",
      title: "Nobel Prize in Chemistry (AlphaFold)",
      summary: "Demis Hassabis and John Jumper received a share of the 2024 Nobel Prize in Chemistry for protein structure prediction.",
      category: "Product",
      citeIds: ["nobel-2024"],
    },
    {
      date: "2025",
      title: "Alphabet tops $400B annual revenue ($403B FY25)",
      summary: "Gemini rolled across Search, Cloud, Android, and Workspace as Alphabet crossed $400B annual revenue for the first time.",
      category: "Market",
      citeIds: ["alphabet-10k-2025"],
    },
  ],
  growthSeries: {
    title: "Parent Company Context: Alphabet Consolidated Revenue (FY23–FY25)",
    subtitle: "Parent company Alphabet Inc. SEC Form 10-K (NOT standalone DeepMind revenue) · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Calendar years ending December 31 for parent Alphabet Inc. (DeepMind has no standalone revenue line).",
    sourceNote: "Alphabet Inc. FY25 Form 10-K / Annual Results.",
    citeIds: ["alphabet-10k-2025"],
    primaryLabel: "Alphabet Revenue ($B)",
    primaryPoints: [
      { period: "FY23", value: 307.4 },
      { period: "FY24", value: 350.0 },
      { period: "FY25", value: 403.0 },
    ],
    caveat: "Important: Bars show parent Alphabet Inc. total revenue (mostly Ads + Cloud), NOT standalone Google DeepMind revenue, which Alphabet does not publicly break out.",
  },
  strategicBets: [
    {
      title: "Full vertical integration: TPU silicon → models → Search/Android",
      when: "2016–present",
      bet: "Design proprietary Tensor Processing Units (TPUs) and distribute models inside existing billion-user products.",
      whyItMadeSense:
        "Running AI at Google Search scale would be prohibitively expensive paying third-party GPU markups alone.",
      outcome:
        "Lower inference unit costs and instant global reach via Gemini inside Search, Android, YouTube, and Cloud.",
      tradeoff:
        "Balancing AI answers against Search's historic lucrative ad-link business model.",
      analysisLabel: "Observed outcome",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      title: "Merging Google Brain + DeepMind",
      when: "2023",
      bet: "End internal rivalry by uniting Alphabet's two research giants under Demis Hassabis.",
      whyItMadeSense:
        "ChatGPT showed fragmented research slowed coordinated product execution.",
      outcome:
        "Created the unified Gemini roadmap and shipped competitive multimodal models rapidly through 2024–2026.",
      tradeoff:
        "Cultural integration challenges across London and Mountain View teams.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-deepmind"],
    },
  ],
  criticisms: [
    {
      theme: "Search innovator's dilemma & publisher impact",
      period: "Ongoing",
      summary:
        "AI Overviews risk cannibalizing traditional Search ad clicks and reducing referral traffic sent to independent websites and publishers.",
      companyResponse:
        "Alphabet states AI answers drive deeper overall queries and continue creating commercial opportunities across Search and Cloud.",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      theme: "Antitrust scrutiny & talent spinouts",
      period: "Both",
      summary:
        "U.S. and EU antitrust rulings scrutinize Google's Search/Android distribution dominance, while researchers have periodically departed to launch rivals.",
      companyResponse:
        "Alphabet defends consumer choice and invests heavily in open scientific tools like AlphaFold.",
      citeIds: ["alphabet-10k-2025", "nobel-2024"],
    },
  ],
  metricsChapter: [
    {
      term: "Alphabet Consolidated Revenue (Parent)",
      shortLabel: "Parent top line",
      plainDefinition: "Total revenue of parent company Alphabet Inc. across Google Services, Cloud, and Other Bets.",
      formula: "Services + Google Cloud + Other Bets",
      workedExample: "Illustrative: Alphabet surpassed $400B/yr for the first time in FY25.",
      decisionUse: "Shows Alphabet's financial capacity to fund multi-decade AI R&D and TPU buildouts.",
      caveat: "Do NOT mistake Alphabet's $403B revenue for standalone DeepMind AI sales.",
      companyObservedValue: "~$403B (+15% YoY)",
      companyObservedPeriod: "FY2025 (Alphabet Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "Standalone DeepMind Revenue & P&L",
      shortLabel: "Internal research unit",
      plainDefinition: "Revenue, margin, or operating profit attributed strictly to Google DeepMind.",
      formula: "Not publicly separated",
      workedExample: "Illustrative only: Most value flows indirectly into Ads, Cloud, and Workspace.",
      decisionUse: "Would allow direct apples-to-apples comparison vs. Anthropic (ANT).",
      caveat: "Not publicly disclosed by Alphabet.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The only AI lab with a Nobel Prize AND custom chips",
      lead: "Google DeepMind sits inside Alphabet Inc. (NASDAQ: GOOGL) — uniting the lab behind AlphaFold with Google Brain, the inventors of the Transformer.",
      paragraphs: [
        {
          text: "Unlike standalone startups scrambling to raise cash for Nvidia GPUs, Google DeepMind runs on Alphabet's custom TPU fleet and ships directly into products already used by billions of people daily.",
          citeIds: ["alphabet-10k-2025", "nobel-2024"],
          kind: "disclosed",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Solving games to unlock science",
      lead: "Demis Hassabis, Shane Legg, and Mustafa Suleyman founded DeepMind in London in 2010, believing reinforcement learning in games could train general scientific intelligence.",
      paragraphs: [
        {
          text: "Acquired by Google in 2014, DeepMind proved that thesis spectacularly — moving from Atari and Go (2016) directly to protein folding (AlphaFold, 2020), earning the 2024 Nobel Prize in Chemistry.",
          citeIds: ["nobel-2024", "deepmind-site"],
          kind: "disclosed",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Two labs become one",
      lead: "After ChatGPT arrived in late 2022, Alphabet merged Google Brain and DeepMind in April 2023 to focus all frontier horsepower on Gemini.",
      paragraphs: [
        {
          text: "That merger paired DeepMind's scientific ambition with Brain's massive distributed-systems engineering inside Alphabet's $403B FY25 revenue engine.",
          citeIds: ["wiki-deepmind", "alphabet-10k-2025"],
          kind: "reporting",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Native multimodality across Search, Android & Cloud",
      lead: "Gemini was designed from the ground up to reason across text, code, images, audio, and video.",
      paragraphs: [
        {
          text: "Simultaneously, AlphaFold and spinout Isomorphic Labs push frontier AI into biology, medicine, and materials science.",
          citeIds: ["deepmind-site", "nobel-2024"],
          kind: "disclosed",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Vertical integration beats renting compute",
      lead: "Alphabet's custom TPU chips lower its marginal cost per AI token relative to labs paying full merchant-GPU margins.",
      paragraphs: [
        {
          text: "Because Alphabet monetizes across Ads, Cloud, and subscriptions, DeepMind doesn't need standalone short-term cash profits to fund ambitious multi-year science.",
          kind: "analysis",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Defending Search while owning the next scientific century",
      lead: "Google DeepMind plays a dual game: winning commercial Gemini adoption AND solving hard scientific problems.",
      paragraphs: [
        {
          text: "Its biggest structural advantage is owning silicon + models + global consumer distribution under one roof.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Distribution vs. focus",
      lead: "Shipping AI inside Search, Gmail, and Android wins instant reach — without forcing users to open a brand-new app.",
      paragraphs: [
        {
          text: "The hard PM balancing act is protecting trust in core Search answers while pushing genuinely transformative multimodal workflows.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Antitrust pressure and the open-web social contract",
      lead: "Alphabet faces intense global antitrust scrutiny alongside publisher concerns over AI-generated Search summaries.",
      paragraphs: [
        {
          text: "How AI answers coexist with independent journalism and web creators remains one of the internet's defining economic questions.",
          kind: "analysis",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Unmatched full-stack depth inside Alphabet",
      lead: "Entering 2027, Google DeepMind stands as the most vertically integrated contender in frontier AI.",
      paragraphs: [
        {
          text: "Standalone DeepMind revenue, exact TPU unit costs, and internal model-margin splits remain undisclosed.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Scientist, developer & user perspectives (contextualized)",
    note: "General themes observed in research and tech communities — qualitative context, not formal polling.",
    items: [
      {
        role: "Life Scientist",
        dateContext: "2024–2026",
        summary: "Biologists and chemists widely praise AlphaFold as a generational acceleration tool for structural biology.",
        citeIds: ["nobel-2024"],
      },
      {
        role: "Everyday User",
        dateContext: "2025–2026",
        summary: "Everyday users value Gemini's tight Workspace/Android integration and generous context windows.",
        citeIds: ["deepmind-site"],
      },
      {
        role: "Web Publisher",
        dateContext: "2025–2026",
        summary: "Web publishers express concern that AI Overviews reduce outbound click traffic compared with classic blue links.",
        citeIds: ["alphabet-10k-2025"],
      },
    ],
  },
  sources: [
    {
      id: "nobel-2024",
      title: "The Nobel Prize in Chemistry 2024 — Demis Hassabis & John Jumper (AlphaFold)",
      publisher: "The Nobel Prize",
      url: "https://www.nobelprize.org/prizes/chemistry/2024/summary/",
      publishedDate: "2024-10-09",
      accessedDate: "2026-12-25",
      type: "Academic case study",
    },
    {
      id: "deepmind-site",
      title: "Google DeepMind — Official Research & Gemini Overview",
      publisher: "Google DeepMind (Alphabet Inc.)",
      url: "https://deepmind.google/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Official company site",
    },
    {
      id: "alphabet-10k-2025",
      title: "Alphabet Inc. FY2025 Form 10-K / Annual Results",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1652044",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
    },
    {
      id: "wiki-deepmind",
      title: "Google DeepMind — 2023 merger & history overview",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Google_DeepMind",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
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
      asset: "Platform flow, money flow & Alphabet revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from parent Alphabet SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
