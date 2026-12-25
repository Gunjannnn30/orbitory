import type { CompanyBook } from "../types";

export const openaiBook: CompanyBook = {
  slug: "openai",
  name: "OpenAI",
  editionNumber: "Story 01",
  subtitle:
    "From a 2015 nonprofit research lab to ChatGPT, PBC restructuring, and a $40B+ annualized AI platform",
  parentRelationship:
    "Hybrid nonprofit/Public Benefit Corporation: governed by the OpenAI Foundation (nonprofit parent), controlling OpenAI Group PBC (restructured October 28, 2025). Microsoft holds a ~24%–27% as-converted diluted stake with model/IP rights through 2032.",
  currentStatus:
    "Private PBC controlled by OpenAI Foundation · Restructuring closed Oct 28, 2025 (~$500B initial valuation; later private rounds climbed higher)",
  founded: "December 2015 in San Francisco, California",
  founders: ["Sam Altman", "Greg Brockman", "Ilya Sutskever", "Elon Musk", "John Schulman", "Wojciech Zaremba", "and co-founders"],
  headquarters: "San Francisco, California, United States",
  geographies: "Global — ChatGPT consumer app, Team/Enterprise plans, and developer APIs available across 180+ countries (excluding sanctioned/restricted jurisdictions).",
  primaryOffering:
    "ChatGPT consumer & enterprise assistant, frontier reasoning & multimodal model APIs (GPT / o-series), Sora video generation, coding agents, and Custom GPTs.",
  oneMinuteSummary:
    "OpenAI started in December 2015 as a nonprofit research lab dedicated to safe Artificial General Intelligence (AGI). After inventing the GPT pre-training trajectory and partnering deeply with Microsoft Azure, OpenAI ignited the modern generative AI boom with ChatGPT on November 30, 2022. On October 28, 2025, it completed a landmark restructuring into the OpenAI Foundation overseeing OpenAI Group PBC, locking in Microsoft's stake and IP rights through 2032 while scaling annualized revenue run-rate past $40B+ by late 2026 amid massive compute investment.",
  readingTimeMinutes: 15,
  visual: {
    orbitIndex: 1,
    orbitRadius: 9.2,
    planetSize: 1.6,
    orbitSpeed: 0.043,
    startAngle: 0.4,
    color: "#f1f5f9",
    secondaryColor: "#475569",
    ring: true,
    ringColor: "#a78bfa",
    tagline: "The nonprofit-turned-PBC lab that put ChatGPT in front of hundreds of millions.",
    regionLabel: "Global (San Francisco HQ)",
    foundingYear: 2015,
    parentNote: "OpenAI Foundation → Group PBC",
  },
  flowDiagram: {
    title: "How OpenAI turns massive GPU compute into consumer subscriptions and API intelligence",
    caption: "Orbitory-created original diagram of OpenAI's frontier-model platform economics.",
    nodes: [
      {
        role: "Users / Enterprise",
        summary: "Consumers, knowledge workers, and Fortune 500 enterprises.",
        steps: [
          "Uses ChatGPT Free, Plus, Pro, Team, or Enterprise workspaces",
          "Embeds reasoning, vision, and voice APIs inside third-party software",
          "Builds specialized workflows, agents, and internal search assistants",
        ],
      },
      {
        role: "Model Platform",
        summary: "OpenAI trains foundation models on massive GPU clusters and serves billions of tokens.",
        steps: [
          "Pre-trains and post-trains frontier models using RLHF and reasoning optimization",
          "Routes requests across Azure and dedicated Stargate-scale infrastructure",
          "Enforces safety evaluations, usage policies, and enterprise zero-retention modes",
        ],
      },
      {
        role: "Cloud / Partners",
        summary: "Cloud partners (Microsoft Azure) and ecosystem developers.",
        steps: [
          "Microsoft resells Azure OpenAI Service and embeds models across Copilot",
          "SaaS vendors build vertical products atop OpenAI APIs",
          "Hardware suppliers (Nvidia, custom silicon partners) supply compute capacity",
        ],
      },
      {
        role: "Compute / Infra",
        summary: "Global inference data centers & fiber networks delivering low-latency tokens.",
        steps: [
          "Streams output tokens continuously to mobile, web, and API clients",
          "Scales GPU inference dynamically across peak workday traffic",
          "Balances latency, context window length, and cost per million tokens",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside OpenAI Group PBC",
    caption: "Orbitory-created original diagram illustrating subscriptions, APIs, Microsoft revenue share, and compute costs.",
    steps: [
      {
        actor: "Users & Enterprises",
        action: "Pay subscriptions & token usage",
        detail: "Monthly ChatGPT seats (Plus/Pro/Team/Enterprise) plus metered per-token API charges (reported annualized run-rate scaled past $40B+ by late 2026).",
      },
      {
        actor: "OpenAI Group PBC",
        action: "Funds R&D & pays compute bills",
        detail: "Massive training runs, talent compensation, and continuous GPU inference expenses consume billions annually — keeping operating margins negative during hyper-scaling.",
      },
      {
        actor: "Microsoft Azure",
        action: "Receives cloud spend & revenue share",
        detail: "Under the Oct 2025 agreement, Microsoft retains IP/model rights through 2032, cloud hosting revenue, and structured revenue sharing until AGI is verified.",
      },
      {
        actor: "OpenAI Foundation",
        action: "Holds nonprofit governance control",
        detail: "Controls board appointment authority over OpenAI Group PBC while retaining a major philanthropic equity stake.",
      },
    ],
    definitionsNote:
      "Honesty note: OpenAI is private and does not file public SEC Form 10-K GAAP statements. Annualized revenue run-rate (ARR) figures come from credible financial reporting — not audited GAAP revenue.",
  },
  timeline: [
    {
      date: "2015-12",
      title: "Founded as nonprofit AI research lab",
      summary: "Launched in San Francisco to pursue safe AGI free from traditional short-term profit incentives.",
      category: "Origin",
      citeIds: ["openai-structure", "wiki-openai"],
    },
    {
      date: "2019",
      title: "Capped-profit arm & $1B Microsoft partnership",
      summary: "Created OpenAI LP to raise capital for frontier compute and partnered closely with Microsoft Azure.",
      category: "Funding & Listing",
      citeIds: ["wiki-openai", "microsoft-openai-2025"],
    },
    {
      date: "2022-11",
      title: "ChatGPT launches and sparks global AI wave",
      summary: "Released November 30, 2022 as a free research preview, turning large language models into an overnight mainstream consumer habit.",
      category: "Product",
      citeIds: ["wiki-openai"],
    },
    {
      date: "2023-11",
      title: "Board crisis and rapid CEO reinstatement",
      summary: "Nonprofit board briefly ousted Sam Altman before employee and investor pressure reversed the decision within five days.",
      category: "Crisis & Exit",
      citeIds: ["wiki-openai"],
    },
    {
      date: "2025-10",
      title: "Restructured into OpenAI Foundation + Group PBC",
      summary: "Completed October 28, 2025 after California and Delaware reviews, valuing OpenAI at ~$500B with Microsoft holding ~24%–27% diluted stake and IP rights through 2032.",
      category: "Funding & Listing",
      citeIds: ["openai-structure", "microsoft-openai-2025"],
    },
    {
      date: "2026",
      title: "Hyper-scale ARR & multi-gigawatt compute buildout",
      summary: "Reported annualized revenue run-rate climbed toward $40B–$50B+ while private valuations climbed past $850B alongside Stargate-era infrastructure commitments.",
      category: "Market",
      citeIds: ["wiki-openai"],
    },
  ],
  growthSeries: {
    title: "OpenAI Reported Revenue Run-Rate Benchmarks (2024–2026)",
    subtitle: "Private company — reported annualized run-rate (ARR) estimates, NOT audited GAAP revenue · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Selected milestone figures reported by credible financial press; exact monthly GAAP revenue is not publicly disclosed.",
    sourceNote: "Reported estimates summarized in public business press and corporate restructuring disclosures.",
    citeIds: ["openai-structure", "wiki-openai"],
    primaryLabel: "Reported ARR Milestone ($B, approx.)",
    primaryPoints: [
      { period: "FY24 Est.", value: 4.0 },
      { period: "Late 2026 Est.", value: 40.0 },
    ],
    caveat: "OpenAI is private and does NOT publish audited GAAP income statements. Bars represent conservative rounded milestone estimates of annualized revenue run-rate — not comparable to SEC 10-K audited revenue.",
  },
  strategicBets: [
    {
      title: "Chat UI as a consumer habit (ChatGPT)",
      when: "2022",
      bet: "Wrap a raw research model (GPT-3.5) inside a dead-simple conversational web page.",
      whyItMadeSense:
        "APIs thrilled developers, but ordinary people couldn't experience LLM capability through JSON endpoints.",
      outcome:
        "Created the fastest consumer technology distribution wave in modern internet history.",
      tradeoff:
        "Serving hundreds of millions of free chats burns massive ongoing GPU inference cost.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-openai"],
    },
    {
      title: "Deep Azure partnership & multi-cloud scale",
      when: "2019–2026",
      bet: "Trade equity and IP access for unprecedented early GPU supercomputer capacity.",
      whyItMadeSense:
        "No startup in 2019 could self-fund billions in Nvidia clusters alone.",
      outcome:
        "Enabled GPT-3, GPT-4, and reasoning models years ahead of many rivals; locked Microsoft IP through 2032.",
      tradeoff:
        "Long-term revenue sharing and complex restructuring negotiations with Microsoft.",
      analysisLabel: "Observed outcome",
      citeIds: ["microsoft-openai-2025", "openai-structure"],
    },
    {
      title: "Converting to a Public Benefit Corporation (PBC)",
      when: "2024–2025",
      bet: "Replace the capped-profit LLC with a cleaner PBC governed by the OpenAI Foundation.",
      whyItMadeSense:
        "Investor caps impeded raising the tens of billions required for frontier compute infrastructure.",
      outcome:
        "Closed October 28, 2025, unlocking massive institutional capital while preserving formal nonprofit control.",
      tradeoff:
        "Drew intense legal, regulatory, and public criticism over shifting away from OpenAI's original nonprofit charter.",
      analysisLabel: "Mixed outcome",
      citeIds: ["openai-structure"],
    },
  ],
  criticisms: [
    {
      theme: "Mission drift & nonprofit-to-PBC conversion",
      period: "Both",
      summary:
        "Critics, former researchers, and lawsuits (including from co-founder Elon Musk) argued OpenAI abandoned its open, nonprofit founding mission by moving to closed frontier weights and a PBC structure.",
      companyResponse:
        "OpenAI states the Foundation retains board control and a large equity stake to fund public-benefit philanthropy while scaling safely.",
      citeIds: ["openai-structure", "wiki-openai"],
    },
    {
      theme: "Copyright, training data & safety governance",
      period: "Ongoing",
      summary:
        "Publishers and creators filed copyright lawsuits over web-scraped training data, while departed safety researchers questioned whether commercial speed outweighed risk evaluation.",
      companyResponse:
        "OpenAI signed licensing agreements with multiple news organizations and publishes model-system cards detailing safety testing.",
      citeIds: ["wiki-openai"],
    },
  ],
  metricsChapter: [
    {
      term: "Annualized Revenue Run-Rate (ARR)",
      shortLabel: "Current pace of revenue",
      plainDefinition: "Most recent monthly revenue multiplied by 12 to show current demand velocity.",
      formula: "Monthly recurring & metered revenue × 12",
      workedExample: "Illustrative: $3.3B monthly revenue × 12 ≈ $39.6B ARR.",
      decisionUse: "Standard hyper-growth gauge when annual GAAP statements lag rapid adoption.",
      caveat: "ARR is NOT audited full-year recognized revenue and can fluctuate if API usage spikes or slows.",
      companyObservedValue: "Reported $40B–$50B+ range by late 2026 (press reports)",
      companyObservedPeriod: "Late 2026 (reported estimate)",
      valueStatus: "Not disclosed",
    },
    {
      term: "Microsoft Equity & IP Horizon",
      shortLabel: "Strategic partner terms",
      plainDefinition: "Ownership share and model/intellectual-property licensing window for OpenAI's primary cloud backer.",
      formula: "Disclosed contractual terms",
      workedExample: "Illustrative: Diluted equity fluctuates as subsequent capital rounds issue new shares.",
      decisionUse: "Explains who benefits from OpenAI's frontier breakthroughs.",
      caveat: "Exact current fully diluted percentage shifts across funding rounds.",
      companyObservedValue: "~24%–27% initial diluted stake; IP access through 2032",
      companyObservedPeriod: "Oct 2025 restructuring",
      valueStatus: "Disclosed",
      citeIds: ["microsoft-openai-2025", "openai-structure"],
    },
    {
      term: "Net Income, Compute Margin & Churn",
      shortLabel: "Private profitability",
      plainDefinition: "Bottom-line profit after training/inference GPU costs, staff equity, and enterprise retention.",
      formula: "Revenue − Inference/Training compute − R&D − S&M − G&A",
      workedExample: "Illustrative only: If inference costs $0.30 for every $1 of API revenue, gross margin is 70% before training R&D.",
      decisionUse: "Determines whether frontier labs can ever turn massive ARR into durable free cash flow.",
      caveat: "Not publicly disclosed — OpenAI is a private PBC.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The lab that made AI an everyday product",
      lead: "OpenAI reshaped the global software industry with ChatGPT — then rebuilt its entire corporate structure in October 2025 to fund frontier compute at unprecedented scale.",
      paragraphs: [
        {
          text: "Unlike public peers Alphabet or Anthropic (post-Nov 2026 IPO), OpenAI remains a private Public Benefit Corporation (OpenAI Group PBC) controlled by its nonprofit parent, the OpenAI Foundation.",
          citeIds: ["openai-structure"],
          kind: "disclosed",
        },
        {
          text: "Its central tension defines the entire AI solar system: racing to fund tens of billions in GPU clusters while keeping safety governance credible and turning explosive user demand into sustainable unit economics.",
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Founded to counter concentrated corporate AI",
      lead: "In December 2015, Sam Altman, Greg Brockman, Ilya Sutskever, Elon Musk, and co-founders launched OpenAI as a nonprofit committed to broadly beneficial AGI.",
      paragraphs: [
        {
          text: "Early researchers quickly learned that state-of-the-art deep learning demanded immense capital and GPU compute — far beyond typical philanthropic donations.",
          citeIds: ["wiki-openai"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "From research lab to ChatGPT to PBC restructuring",
      lead: "In barely a decade, OpenAI pivoted from open research papers to one of the highest-valued private enterprises in history.",
      paragraphs: [
        {
          text: "The October 28, 2025 restructuring into the OpenAI Foundation and OpenAI Group PBC resolved over a year of governance negotiations with California and Delaware regulators and locked in Microsoft's rights through 2032.",
          citeIds: ["openai-structure", "microsoft-openai-2025"],
          kind: "disclosed",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "One model core powering chat, code, voice, and APIs",
      lead: "ChatGPT acts as both the consumer flagship and a massive feedback flywheel informing model evaluation.",
      paragraphs: [
        {
          text: "Serving global traffic requires orchestrating training clusters, fast inference GPUs, safety classifiers, and enterprise privacy guarantees simultaneously.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Why frontier AI burns billions even at massive revenue",
      lead: "Traditional SaaS copies code at near-zero marginal cost; every AI prompt burns electricity and scarce GPU silicon.",
      paragraphs: [
        {
          text: "In AI labs, two separate bills matter: inference cost (serving today's users) and training capex (building tomorrow's frontier model). Even with healthy API gross margins, massive next-generation training runs can produce steep net losses.",
          kind: "analysis",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Scale, distribution, and compute alliances",
      lead: "OpenAI bet early that scaling compute and parameters unlock emergent capabilities — and wrapped them inside the simplest possible UI.",
      paragraphs: [
        {
          text: "Owning the default consumer habit ('just ask ChatGPT') gives OpenAI formidable distribution, though switching costs for raw API tokens remain fiercely contested by Anthropic, Gemini, and open-weight models.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Turning probabilistic models into reliable daily tools",
      lead: "PMs at frontier labs design around uncertainty: hallucinations, latency, context limits, and fast-moving user expectations.",
      paragraphs: [
        {
          text: "OpenAI's defining product win was pairing general intelligence with low-friction conversational affordances — then expanding into reasoning chains, multimodal voice, and enterprise workflows.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Governance, copyright, and energy footprint",
      lead: "No AI lab draws greater scrutiny from courts, regulators, artists, and competitors.",
      paragraphs: [
        {
          text: "Key ongoing debates center on whether OpenAI's PBC structure truly protects public benefit over investor returns, how training data should be compensated, and how frontier risks are independently audited.",
          citeIds: ["openai-structure", "wiki-openai"],
          kind: "reporting",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Defending consumer dominance while Anthropic surges in enterprise",
      lead: "OpenAI enters 2027 facing intense multi-front competition from public Anthropic (ANT), Alphabet's Google DeepMind, SpaceX-backed xAI, and open-weight challengers.",
      paragraphs: [
        {
          text: "Exact GAAP profitability, inference gross margins, and future IPO timing remain undisclosed.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Developer, enterprise & user perspectives (contextualized)",
    note: "Summarized recurring themes from public discussions — qualitative context, not statistical surveys.",
    items: [
      {
        role: "Everyday User",
        dateContext: "2025–2026",
        summary: "Consumers treat ChatGPT as a default daily helper for writing, learning, and brainstorming, while comparing reasoning depth against Claude and Gemini.",
        citeIds: ["wiki-openai"],
      },
      {
        role: "Enterprise Buyer",
        dateContext: "2025–2026",
        summary: "Enterprise teams appreciate broad feature velocity and Azure integration, while evaluating multi-provider routing to avoid single-vendor lock-in.",
        citeIds: ["microsoft-openai-2025"],
      },
      {
        role: "AI Researcher",
        dateContext: "2025–2026",
        summary: "AI researchers and independent developers praise rapid API releases while expressing frustration over closed weights and opaque safety disclosures.",
        citeIds: ["openai-structure"],
      },
    ],
  },
  sources: [
    {
      id: "openai-structure",
      title: "OpenAI corporate structure & OpenAI Foundation / PBC recapitalization",
      publisher: "OpenAI",
      url: "https://openai.com/",
      publishedDate: "2025-10-28",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "microsoft-openai-2025",
      title: "Microsoft and OpenAI partnership update (equity & IP through 2032)",
      publisher: "Microsoft Official Blog",
      url: "https://blogs.microsoft.com/",
      publishedDate: "2025-10-28",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "wiki-openai",
      title: "OpenAI — History, ChatGPT launch, governance & restructuring",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/OpenAI",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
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
      asset: "Platform flow, money flow & ARR milestone chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built from verified public disclosures and labeled press estimates.",
    },
  ],
  lastVerified: "2026-12-25",
};
