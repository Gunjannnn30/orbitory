import type { CompanyBook } from "../types";

export const anthropicBook: CompanyBook = {
  slug: "anthropic",
  name: "Anthropic",
  editionNumber: "Story 02",
  subtitle:
    "How seven safety-focused OpenAI alumni built Claude — and surged to a historic November 2026 Nasdaq IPO",
  parentRelationship:
    "Independent publicly listed Public Benefit Corporation: Anthropic, PBC (NASDAQ: ANT; IPO priced November 18, 2026 at $83/share, trading began November 19, 2026). Strategic investors and cloud partners include Amazon (AWS) and Google.",
  currentStatus:
    "Publicly listed (NASDAQ: ANT) · Listed Nov 19, 2026; 9M 2026 revenue reported at $33.2B (up from $2.5B in 9M 2025)",
  founded: "2021 in San Francisco, California",
  founders: ["Dario Amodei", "Daniela Amodei", "Tom Brown", "Chris Olah", "Jared Kaplan", "Jack Clark", "Sam McCandlish"],
  headquarters: "San Francisco, California, United States",
  geographies: "Global enterprise & developer footprint via Claude.ai, Anthropic API, Amazon Bedrock, and Google Cloud Vertex AI.",
  primaryOffering:
    "Claude family of frontier AI models, Claude Code developer agent, enterprise workspaces, and APIs delivered directly and through AWS Bedrock & Google Cloud.",
  oneMinuteSummary:
    "Founded in 2021 by siblings Dario and Daniela Amodei alongside former OpenAI safety researchers, Anthropic organized as a Public Benefit Corporation focused on AI alignment and Constitutional AI. Rather than chasing viral consumer gimmicks first, it won developers and enterprises via reliable coding, long-context reasoning, and cloud-marketplace distribution (AWS Bedrock and Google Vertex AI). Actual revenue jumped from $4.6B in FY25 to $33.2B in the first nine months of 2026, culminating in its historic November 19, 2026 Nasdaq IPO (ticker: ANT).",
  readingTimeMinutes: 15,
  visual: {
    orbitIndex: 2,
    orbitRadius: 14.2,
    planetSize: 1.54,
    orbitSpeed: 0.035,
    startAngle: 1.7,
    color: "#d97757",
    secondaryColor: "#7c2d12",
    tagline: "Safety-first research lab turned enterprise coding leader and public AI giant (NASDAQ: ANT).",
    regionLabel: "Global (San Francisco HQ)",
    foundingYear: 2021,
    parentNote: "Public PBC (NASDAQ: ANT · Nov 2026)",
  },
  flowDiagram: {
    title: "How Anthropic distributes Claude directly and via AWS & Google Cloud",
    caption: "Orbitory-created original diagram of Anthropic's multi-cloud enterprise distribution model.",
    nodes: [
      {
        role: "Users / Enterprise",
        summary: "Software engineers, enterprises, and knowledge workers (~75%–80% B2B/API share).",
        steps: [
          "Uses Claude Code inside terminals/IDEs for autonomous software engineering",
          "Connects via Anthropic API, Amazon Bedrock, or Google Cloud Vertex AI",
          "Deploys Claude across regulated finance, legal, and healthcare workflows",
        ],
      },
      {
        role: "Model Platform",
        summary: "Trains Constitutional AI models with Responsible Scaling Policy guardrails.",
        steps: [
          "Applies alignment, interpretability, and Constitutional AI safety training",
          "Optimizes multi-chip training across Nvidia GPUs, AWS Trainium, and Google TPUs",
          "Monitors enterprise usage limits, privacy guarantees, and tool-use reliability",
        ],
      },
      {
        role: "Cloud / Partners",
        summary: "Hyperscaler marketplaces (AWS & Google Cloud) and developer ecosystems.",
        steps: [
          "AWS Bedrock & Google Vertex AI bill existing enterprise cloud commitments",
          "IDE vendors and coding platforms embed Claude as their default reasoning model",
          "Chip makers supply dedicated multi-architecture compute capacity",
        ],
      },
      {
        role: "Compute / Infra",
        summary: "Multi-cloud inference clusters delivering low-latency coding & reasoning tokens.",
        steps: [
          "Routes requests across diverse silicon providers to reduce supply bottlenecks",
          "Caches large codebases and documents for faster repeated queries",
          "Guarantees enterprise uptime SLAs and regional data residency",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Anthropic, PBC",
    caption: "Orbitory-created original diagram showing direct API/Claude Code, cloud marketplaces, and multi-chip compute.",
    steps: [
      {
        actor: "Enterprises & Developers",
        action: "Pay API tokens & seat subscriptions",
        detail: "Direct Claude API/Claude Code billing plus large enterprise contracts routed through AWS Bedrock and Google Vertex AI.",
      },
      {
        actor: "Anthropic, PBC",
        action: "Recognizes sales ($33.2B 9M 2026)",
        detail: "Revenue surged from $2.5B in 9M 2025 to $33.2B in 9M 2026 (~$4.6B full-year FY25).",
      },
      {
        actor: "AWS & Google Cloud",
        action: "Provide compute & earn marketplace fees",
        detail: "Dual-cloud partners supply custom silicon (Trainium/TPUs) and GPU capacity while distributing Claude to existing cloud buyers.",
      },
      {
        actor: "Long-Term Benefit Trust",
        action: "Holds independent governance role",
        detail: "Anthropic's PBC governance structure includes a Long-Term Benefit Trust designed to uphold safe AI stewardship.",
      },
    ],
    definitionsNote:
      "Note: Compare full-period recognized revenue (FY25: $4.6B; 9M 2026: $33.2B) separately from annualized run-rate (ARR) snapshots cited in press reports.",
  },
  timeline: [
    {
      date: "2021",
      title: "Founded by Dario & Daniela Amodei + safety team",
      summary: "Seven former OpenAI researchers left to build a Public Benefit Corporation dedicated to interpretable, steerable, safe frontier AI.",
      category: "Origin",
      citeIds: ["anthropic-site", "wiki-anthropic"],
    },
    {
      date: "2023-03",
      title: "Claude debuts alongside AWS & Google partnerships",
      summary: "Launched Constitutional AI models followed by multibillion-dollar strategic commitments from Amazon and Google.",
      category: "Product",
      citeIds: ["anthropic-site", "wiki-anthropic"],
    },
    {
      date: "2025",
      title: "Claude Code ignites enterprise adoption ($4.6B FY25 revenue)",
      summary: "Developer workflows pushed Anthropic to ~$9B exit ARR by late 2025 alongside $4.6B in recognized FY25 revenue.",
      category: "Market",
      citeIds: ["anthropic-s1-2026"],
    },
    {
      date: "2026-05",
      title: "Massive $65B Series H at $965B post-money valuation",
      summary: "Rapid enterprise scaling pushed Anthropic to a $965B private valuation before filing its SEC Form S-1.",
      category: "Funding & Listing",
      citeIds: ["anthropic-s1-2026"],
    },
    {
      date: "2026-11",
      title: "Historic Nasdaq IPO (NASDAQ: ANT)",
      summary: "Priced November 18, 2026 at $83/share and began trading November 19, 2026 — completing one of the largest public offerings in tech history.",
      category: "Funding & Listing",
      citeIds: ["anthropic-s1-2026"],
    },
  ],
  growthSeries: {
    title: "Anthropic Recognized Revenue (9M 2025 vs. 9M 2026)",
    subtitle: "Disclosed IPO registration figures (same 9-month comparison window) · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Compares matching nine-month windows (9M 2025 vs. 9M 2026) from IPO disclosures — never mixes 9-month and 12-month periods.",
    sourceNote: "Anthropic, PBC SEC Form S-1 / Nasdaq IPO disclosures (November 2026).",
    citeIds: ["anthropic-s1-2026"],
    primaryLabel: "Recognized Revenue ($B)",
    primaryPoints: [
      { period: "9M 2025", value: 2.5 },
      { period: "9M 2026", value: 33.2 },
    ],
    caveat: "Full-year FY25 recognized revenue was ~$4.6B. Explosive 9M 2026 growth reflects massive enterprise API & Claude Code adoption ahead of the Nov 2026 IPO.",
  },
  strategicBets: [
    {
      title: "Enterprise & coding first (Claude Code)",
      when: "2023–2026",
      bet: "Prioritize software engineering reliability, nuanced writing, and B2B APIs over viral social gimmicks.",
      whyItMadeSense:
        "Businesses pay high recurring sums for tools that save senior engineering hours daily.",
      outcome:
        "Lifted recognized sales from $2.5B (9M 2025) to $33.2B (9M 2026), with ~75%–80% B2B/API revenue.",
      tradeoff:
        "Smaller casual consumer mindshare than ChatGPT in non-technical segments.",
      analysisLabel: "Observed outcome",
      citeIds: ["anthropic-s1-2026"],
    },
    {
      title: "Multi-cloud & multi-chip neutrality",
      when: "2023–2026",
      bet: "Partner simultaneously with Amazon (AWS/Trainium), Google (Vertex/TPUs), and Nvidia GPUs.",
      whyItMadeSense:
        "Avoids single-cloud lock-in and lets enterprises buy Claude using pre-committed cloud budgets.",
      outcome:
        "Turned hyperscaler sales teams into massive distribution engines ahead of the IPO.",
      tradeoff:
        "Complex multi-cloud engineering and marketplace revenue-sharing fees.",
      analysisLabel: "Observed outcome",
      citeIds: ["anthropic-site", "anthropic-s1-2026"],
    },
  ],
  criticisms: [
    {
      theme: "Compute concentration & hyperscaler dependence",
      period: "Ongoing",
      summary:
        "Because Anthropic relies on AWS and Google Cloud for both critical chip supply and major enterprise distribution, analysts watch supplier leverage closely.",
      companyResponse:
        "Multi-cloud diversification across AWS, Google, and Nvidia mitigates single-vendor dependency.",
      citeIds: ["anthropic-s1-2026"],
    },
    {
      theme: "Safety commitments vs. commercial velocity",
      period: "Both",
      summary:
        "As a public PBC trading on Nasdaq, Anthropic faces heightened pressure to sustain rapid quarterly revenue growth while adhering to its Responsible Scaling Policy.",
      companyResponse:
        "Anthropic's Long-Term Benefit Trust and published safety evaluations remain formal pillars of its governance.",
      citeIds: ["anthropic-site"],
    },
  ],
  metricsChapter: [
    {
      term: "9M Recognized Revenue",
      shortLabel: "Audited top line",
      plainDefinition: "Actual recorded sales earned across a nine-month accounting window.",
      formula: "Sum of delivered API usage + subscriptions (Jan–Sep)",
      workedExample: "Illustrative: $33.2B in 9M 2026 is >13× the $2.5B recorded in 9M 2025.",
      decisionUse: "Cleanest apples-to-apples comparison of enterprise adoption speed.",
      caveat: "Do not mix 9-month revenue with annualized run-rate (ARR) headlines.",
      companyObservedValue: "$33.2B (vs. $2.5B in 9M 2025)",
      companyObservedPeriod: "9M 2026 (IPO disclosures)",
      valueStatus: "Disclosed",
      citeIds: ["anthropic-s1-2026"],
    },
    {
      term: "IPO Pricing & Listing",
      shortLabel: "Public debut",
      plainDefinition: "Share price and exchange where Anthropic transitioned from private PBC to public stock.",
      formula: "Disclosed SEC Form S-1 pricing",
      workedExample: "Illustrative: $83.00/share Class A offering on Nasdaq (ANT).",
      decisionUse: "Marks the first standalone frontier-LLM pure-play public equity benchmark.",
      caveat: "Post-IPO stock price fluctuates daily.",
      companyObservedValue: "$83.00/share · NASDAQ: ANT (trading Nov 19, 2026)",
      companyObservedPeriod: "November 2026",
      valueStatus: "Disclosed",
      citeIds: ["anthropic-s1-2026"],
    },
    {
      term: "Per-Customer NRR & Inference Margin",
      shortLabel: "Detailed unit economics",
      plainDefinition: "Exact net dollar retention cohort curves and inference margin split per model tier.",
      formula: "NRR = (Start ARR + Expansion − Churn) ÷ Start ARR",
      workedExample: "Illustrative only: Developer coding tools often expand usage quickly inside engineering orgs.",
      decisionUse: "Shows durability of enterprise API revenue.",
      caveat: "Granular cohort-level NRR and per-model margins are not disclosed in summary form here.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The safety-first lab that won enterprise AI — and went public",
      lead: "Anthropic turned Constitutional AI and developer trust into one of the fastest revenue ramps in corporate history, listing on Nasdaq (ANT) in November 2026.",
      paragraphs: [
        {
          text: "Founded in 2021 by Dario and Daniela Amodei alongside five fellow OpenAI alumni, Anthropic proved that positioning around reliability, safety, and coding quality could capture massive enterprise budgets.",
          citeIds: ["anthropic-site", "anthropic-s1-2026"],
          kind: "disclosed",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Splitting from OpenAI over safety & governance",
      lead: "In 2021, Dario and Daniela Amodei led a small group of researchers focused on mechanistic interpretability and alignment out of OpenAI.",
      paragraphs: [
        {
          text: "They incorporated Anthropic as a Delaware Public Benefit Corporation paired with a Long-Term Benefit Trust so safety commitments had formal legal weight.",
          citeIds: ["anthropic-site", "wiki-anthropic"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "From research papers to the Nasdaq-100",
      lead: "Claude's rapid developer adoption via APIs and Claude Code powered a historic climb from $2.5B (9M 2025) to $33.2B (9M 2026) and a November 2026 Nasdaq IPO.",
      paragraphs: [
        {
          text: "Priced at $83/share on November 18, 2026, Anthropic (ANT) opened a new era where standalone frontier-AI companies trade alongside cloud hyperscalers on public markets.",
          citeIds: ["anthropic-s1-2026"],
          kind: "disclosed",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Claude and Claude Code: built for real work",
      lead: "By focusing relentlessly on instruction-following, long-context comprehension, and agentic coding, Anthropic made Claude indispensable to software teams.",
      paragraphs: [
        {
          text: "Distributing directly AND inside AWS Bedrock and Google Vertex AI met enterprise buyers right where their cloud credits and security reviews already lived.",
          citeIds: ["anthropic-site"],
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "B2B API scale vs. relentless chip costs",
      lead: "Metered API usage ties revenue directly to compute consumed — giving clearer visibility into gross margins while capital commitments stay huge.",
      paragraphs: [
        {
          text: "Anthropic's public filing disclosures allow investors to benchmark real GAAP revenue ($33.2B in 9M 2026) against pure ARR estimates common across private AI peers.",
          citeIds: ["anthropic-s1-2026"],
          kind: "disclosed",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Switzerland of the cloud",
      lead: "Staying neutral across AWS and Google turned fierce cloud rivals into Anthropic's two biggest sales channels.",
      paragraphs: [
        {
          text: "Multi-silicon training (Nvidia, Trainium, TPU) also reduces exposure to single-chip supply shortages.",
          citeIds: ["anthropic-s1-2026"],
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Winning high-value workflows over vanity traffic",
      lead: "Claude Code proved an AI agent that executes tests, edits files, and ships PRs creates far higher willingness to pay than casual Q&A chat.",
      paragraphs: [
        {
          text: "Trust is a compounding feature in B2B AI: predictable refusals, strong data governance, and honest limitations turn cautious enterprises into multi-year accounts.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Public-market pressure meets safety governance",
      lead: "Balancing quarterly Wall Street expectations with cautious frontier deployment is now Anthropic's defining test.",
      paragraphs: [
        {
          text: "Analysts also monitor compute supplier concentration and intensifying price competition from Google DeepMind, OpenAI, and open-weight models.",
          citeIds: ["anthropic-s1-2026"],
          kind: "analysis",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Setting the public benchmark for frontier AI",
      lead: "With ticker ANT now live on Nasdaq, Anthropic's quarterly 10-Q filings will shape how investors value the entire AI solar system.",
      paragraphs: [
        {
          text: "Long-run equilibrium margins for frontier-model intelligence remain an industry-wide unknown.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Developer & enterprise perspectives (contextualized)",
    note: "General themes from engineering teams and enterprise buyers — anecdotal context, not formal polling.",
    items: [
      {
        role: "Engineering Team",
        dateContext: "2025–2026",
        summary: "Software teams praise Claude Code and long-context reliability for refactoring real production repositories.",
        citeIds: ["anthropic-site"],
      },
      {
        role: "Everyday User",
        dateContext: "2025–2026",
        summary: "Writers and analysts favor Claude's natural tone and lower sycophancy, while comparing rate limits against ChatGPT.",
        citeIds: ["wiki-anthropic"],
      },
      {
        role: "Safety Researcher",
        dateContext: "2025–2026",
        summary: "Safety researchers watch closely how Anthropic's Long-Term Benefit Trust operates under public-shareholder scrutiny.",
        citeIds: ["anthropic-s1-2026"],
      },
    ],
  },
  sources: [
    {
      id: "anthropic-s1-2026",
      title: "Anthropic, PBC Form S-1 & Nasdaq IPO Disclosures (NASDAQ: ANT)",
      publisher: "U.S. Securities and Exchange Commission / Nasdaq",
      url: "https://www.sec.gov/edgar/search/",
      publishedDate: "2026-11",
      accessedDate: "2026-12-25",
      type: "SEC filing",
      note: "Primary source for 9M 2026 ($33.2B) vs 9M 2025 ($2.5B) revenue, FY25 ~$4.6B, and Nov 18–19, 2026 IPO at $83/share.",
    },
    {
      id: "anthropic-site",
      title: "Anthropic — Company Mission, PBC Governance & Claude",
      publisher: "Anthropic, PBC",
      url: "https://www.anthropic.com/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Official company site",
    },
    {
      id: "wiki-anthropic",
      title: "Anthropic — Founding, Constitutional AI & partnerships",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Anthropic",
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
      asset: "Platform flow, money flow & 9M revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
