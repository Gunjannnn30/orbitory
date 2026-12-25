import type { CompanyBook } from "../types";

export const perplexityBook: CompanyBook = {
  slug: "perplexity",
  name: "Perplexity",
  editionNumber: "Story 08",
  subtitle:
    "How four search-and-ML engineers took on Google with citation-first answers, an audacious $34.5B Chrome bid, and a $1B ARR enterprise pivot",
  parentRelationship:
    "Independent private company (Perplexity AI, Inc.) headquartered in San Francisco. Backed by IVP, Accel, NEA, Jeff Bezos, SoftBank, and Nvidia (including Nvidia's major December 2026 strategic round).",
  currentStatus:
    "Private · Valued at $35B in December 2026 (Nvidia-backed round); surpassed $1B ARR in late 2026 (~48% enterprise share)",
  founded: "August 2022 in San Francisco, California",
  founders: ["Aravind Srinivas", "Denis Yarats", "Johnny Ho", "Andy Konwinski"],
  headquarters: "San Francisco, California, United States",
  geographies:
    "Global web, mobile, Comet browser, and Enterprise Pro / agent footprint across consumers, researchers, and Fortune 100 teams.",
  primaryOffering:
    "Citation-first AI answer engine, Perplexity Pro & Enterprise Pro subscriptions, Comet AI-native web browser, Perplexity Computer & Teammates enterprise agents, and Sonar search API.",
  oneMinuteSummary:
    "Founded in August 2022 in San Francisco by Aravind Srinivas, Denis Yarats, Johnny Ho, and Andy Konwinski, Perplexity reimagined web search as an interactive, citation-grounded answer engine rather than ten blue links. Blending live retrieval across third-party frontier models (OpenAI, Anthropic, open weights, and fine-tuned Sonar models), Perplexity scaled from early tech-Twitter darling to a headline-grabbing disruptor — launching the Comet AI browser and submitting an audacious unsolicited $34.5B all-cash bid for Google Chrome during August 2025 antitrust remedies. While battling high-profile copyright lawsuits from News Corp (Dow Jones / NY Post), The New York Times, and global publishers over web scraping and attribution, Perplexity pivoted hard into enterprise AI agents. By December 2026, CEO Aravind Srinivas announced ARR had crossed $1B (48% enterprise, including 52 of the Fortune 100) alongside a $35B valuation backed heavily by Nvidia.",
  readingTimeMinutes: 30,
  visual: {
    orbitIndex: 8,
    orbitRadius: 38.0,
    planetSize: 1.42,
    orbitSpeed: 0.013,
    startAngle: 3.3,
    color: "#20b2aa",
    secondaryColor: "#115e59",
    tagline:
      "The citation-first answer engine that challenged Google and raced past $1B ARR.",
    regionLabel: "Global (San Francisco HQ)",
    foundingYear: 2022,
    parentNote: "Private · $35B val (Dec 2026)",
  },
  flowDiagram: {
    title:
      "How Perplexity converts live web retrieval and multi-model routing into verified answers",
    caption:
      "Orbitory-created original diagram of Perplexity's RAG search index, model routing, Comet browser, and publisher revenue-share layer.",
    nodes: [
      {
        role: "Consumers, Researchers & Fortune 100",
        summary:
          "Free searchers, Pro subscribers, Comet browser users, and enterprise teams (48% of late-2026 ARR).",
        steps: [
          "Asks multi-part research questions expecting direct prose paired with inline source footnotes",
          "Uses Comet AI browser to summarize tabs, compare vendors, and automate web workflows",
          "Deploys Perplexity Computer & Teammates agents inside internal corporate knowledge bases",
        ],
      },
      {
        role: "Answer Engine & Agent Orchestrator",
        summary:
          "Real-time retrieval-augmented generation (RAG) index + Sonar search layer.",
        steps: [
          "Breaks user intent into parallel web queries against Perplexity's live crawl index",
          "Ranks, extracts, and synthesizes fresh passages while pinning numbered citation links",
          "Routes subtasks across user-selectable frontier models and Perplexity's fine-tuned Sonar models",
        ],
      },
      {
        role: "Model Providers & Nvidia Stack",
        summary:
          "Model-agnostic orchestration layer paired with deep 2026 Nvidia strategic alignment.",
        steps: [
          "Calls external frontier APIs (GPT, Claude, Gemini) alongside self-hosted open weights",
          "Minimizes single-lab dependency by optimizing latency and cost dynamically per query",
          "Feeds agent-research feedback loops into Nvidia's Nemotron open-weight model family",
        ],
      },
      {
        role: "Publishers & Open Web",
        summary:
          "Source journalism, docs, academic papers, and commercial data feeds powering answers.",
        steps: [
          "Live web crawlers fetch fresh news, filings, and documentation continuously",
          "Opt-in Publisher Program shares subscription/ad revenue with participating media partners",
          "Unresolved copyright suits (News Corp, NYT, others) contest unauthorized scraping terms",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Perplexity AI, Inc.",
    caption:
      "Orbitory-created original diagram showing Pro/Enterprise subscriptions, Sonar APIs, publisher revenue share, and compute outflows.",
    steps: [
      {
        actor: "Pro Users & Enterprise Teams",
        action: "Pay subscriptions & agent seats ($1B+ ARR)",
        detail:
          "Consumer Pro/Max plans plus booming Enterprise Pro, Perplexity Computer, and Teammates contracts pushed total ARR past $1B by late 2026 (48% enterprise mix, including 52 Fortune 100 firms).",
      },
      {
        actor: "Developers & Partners",
        action: "Pay Sonar search API usage",
        detail:
          "Apps and telecom partners (carrier bundles, hardware pre-installs) embed Perplexity's grounded web-search API directly into third-party experiences.",
      },
      {
        actor: "Perplexity AI, Inc.",
        action: "Pays model APIs, cloud GPUs & publisher shares",
        detail:
          "Major outflows include multi-model token inference, live web-indexing infrastructure, engineering payroll, and payouts to participating Publisher Program media outlets — though CEO Aravind Srinivas reported cash burn fell 47% YoY in Dec 2026.",
      },
      {
        actor: "Strategic Equity Backers",
        action: "Funded rapid valuation jump ($35B Dec 2026)",
        detail:
          "Successive rounds from IVP, Accel, SoftBank, Jeff Bezos, and Nvidia propelled valuation from ~$520M in early 2024 to $35B in December 2026.",
      },
    ],
    definitionsNote:
      "Note: Perplexity is privately held and releases no audited SEC filings. The $1B+ ARR milestone, 48% enterprise mix, 4.5x YoY growth, 47% burn reduction, and $35B valuation reflect CEO public disclosures and independent financial press reports from Nov–Dec 2026.",
  },
  timeline: [
    {
      date: "2022-08",
      title: "Perplexity founded in San Francisco",
      summary:
        "Aravind Srinivas (ex-OpenAI/DeepMind), Denis Yarats (ex-Meta AI), Johnny Ho (ex-Quora), and Andy Konwinski (Databricks co-founder) incorporated Perplexity AI to transform information retrieval with LLMs.",
      category: "Origin",
      citeIds: ["techcrunch-perplexity-origin", "wiki-perplexity"],
    },
    {
      date: "2022-12",
      title: "Perplexity Ask launches citation-first search",
      summary:
        "Just days after ChatGPT's debut, Perplexity launched its live web-grounded 'Ask' engine pairing concise AI answers with inline numbered citations to source URLs.",
      category: "Product",
      citeIds: ["perplexity-site", "wiki-perplexity"],
    },
    {
      date: "2024-01 – 2024-04",
      title: "Early unicorn surge & Jeff Bezos / Nvidia backing",
      summary:
        "Series B (~$520M valuation, January 2024) and follow-on extension ($1B valuation, April 2024) drew high-profile backing from Jeff Bezos, Nvidia, and IVP as monthly queries skyrocketed.",
      category: "Funding & Listing",
      citeIds: ["tracxn-perplexity", "wiki-perplexity"],
    },
    {
      date: "2024-06 – 2024-07",
      title: "Forbes plagiarism/scraping dispute & Publisher Program launch",
      summary:
        "After Forbes, Wired, and other outlets accused Perplexity of republishing paywalled stories and ignoring robots.txt conventions, Perplexity rolled out its Publishers' Program to share revenue with media partners.",
      category: "Regulation & Labor",
      citeIds: ["wiki-perplexity", "digit-publisher-program"],
    },
    {
      date: "2024-10",
      title: "News Corp (Dow Jones & NY Post) files copyright lawsuit",
      summary:
        "Wall Street Journal publisher Dow Jones and the New York Post sued Perplexity in federal court in New York, alleging massive unauthorized copying and diversion of journalism traffic.",
      category: "Regulation & Labor",
      citeIds: ["guardian-newscorp-2024", "ailawsuit-perplexity"],
    },
    {
      date: "2024-12",
      title: "Series D raises $500M at $9B valuation",
      summary:
        "Led by IVP, Perplexity closed a $500M round valuing the two-year-old startup at $9B — nearly 9x its spring 2024 mark — alongside expansion of Enterprise Pro and Pro Search.",
      category: "Funding & Listing",
      citeIds: ["tracxn-perplexity", "penchan-perplexity"],
    },
    {
      date: "2025-05 – 2025-09",
      title: "Rapid-fire rounds push valuation through $14B, $18B, and $20B",
      summary:
        "Accel led a $500M Series E ($14B tier) in May 2025, followed by Nvidia/SoftBank-linked summer and September 2025 financings lifting valuation to $18B–$20B.",
      category: "Funding & Listing",
      citeIds: ["tracxn-perplexity", "penchan-perplexity"],
    },
    {
      date: "2025-07",
      title: "Comet AI-native browser debuts",
      summary:
        "Launched Comet — initially for premium subscribers before broadening access — integrating Perplexity's agentic search directly into browser tabs, shopping, email, and tab-wide workflows.",
      category: "Product",
      citeIds: ["perplexity-site", "fortune-chrome-bid"],
    },
    {
      date: "2025-08",
      title: "Unsolicited $34.5B all-cash bid for Google Chrome",
      summary:
        "Amid U.S. federal antitrust remedy proceedings against Google's search monopoly, Perplexity shocked the tech world with an unsolicited $34.5B bid to buy Chrome outright — pledging to keep Chromium open source.",
      category: "Market",
      citeIds: ["fortune-chrome-bid", "indiatimes-perplexity-2026"],
    },
    {
      date: "2025-12",
      title: "The New York Times files copyright & trademark lawsuit",
      summary:
        "Joining News Corp, Encyclopaedia Britannica, Nikkei, Asahi Shimbun, and BBC complaints, The New York Times sued Perplexity alleging unlawful copying of millions of articles and false brand-attributed hallucinations.",
      category: "Regulation & Labor",
      citeIds: ["guardian-nyt-2025", "ailawsuit-perplexity"],
    },
    {
      date: "2026-11",
      title: "ARR crosses $1B milestone",
      summary:
        "Fueled by an aggressive pivot toward enterprise agents (Perplexity Computer and Teammates), Perplexity surpassed $1 billion in annualized recurring revenue — roughly 6.7x its ~$150M mid-2025 run-rate.",
      category: "Market",
      citeIds: ["indiatimes-perplexity-2026", "penchan-perplexity"],
    },
    {
      date: "2026-12",
      title: "$35B valuation round with substantial Nvidia backing",
      summary:
        "In a year-end update, CEO Aravind Srinivas revealed a $35B valuation backed heavily by Nvidia (with Perplexity agent research feeding Nemotron open models), 48% enterprise revenue share, 52 Fortune 100 clients, 4.5x YoY revenue growth, and 47% lower cash burn.",
      category: "Funding & Listing",
      citeIds: ["indiatimes-perplexity-2026", "investing-perplexity-nvidia"],
    },
  ],
  growthSeries: {
    title: "Reported Annual Recurring Revenue (ARR) surge",
    subtitle:
      "Fast-scaling subscription & enterprise agent run-rate — separate from private equity valuation ($35B Dec 2026)",
    currency: "USD million",
    unit: "million",
    periodNote:
      "Press-reported and CEO-confirmed ARR snapshots between mid-2025 and late 2026. Audited GAAP annual revenue is not publicly disclosed.",
    sourceNote:
      "Compiled from Spectra/Specter reports, CEO Aravind Srinivas Dec 2026 update, and financial press coverage. Do not conflate ARR with full-year recognized GAAP revenue.",
    citeIds: ["indiatimes-perplexity-2026", "penchan-perplexity"],
    primaryLabel: "Reported ARR (USD million)",
    primaryPoints: [
      { period: "Mid-2025", value: 150 },
      { period: "Mid-2026*", value: 500 },
      { period: "Nov–Dec 2026", value: 1000 },
    ],
    caveat:
      "*Mid-2026 marker reflects press reporting citing ARR passing $500M en route to $1B+ confirmed in Nov–Dec 2026. Private equity valuation followed a distinct curve: ~$0.52B–$1B (early 2024) → $9B (Dec 2024) → $14B–$20B (2025) → $35B (Dec 2026).",
  },
  strategicBets: [
    {
      title: "Model-agnostic orchestration over training giant foundation models",
      when: "2022–2026",
      bet: "Skip the multi-billion-dollar pre-training arms race against OpenAI and Anthropic; focus engineering on real-time web retrieval, ranking, citation fidelity, UX speed, and dynamic multi-model routing (plus lighter fine-tuned Sonar models).",
      whyItMadeSense:
        "Foundation-model intelligence commoditizes rapidly as rivals leapfrog every quarter. Owning the user's daily research habit and letting Pro subscribers switch effortlessly between GPT, Claude, Gemini, and open weights turned rivals' R&D budgets into Perplexity's fuel.",
      outcome:
        "Allowed a relatively lean team to scale past $1B ARR with falling cash burn (-47% YoY reported Dec 2026) instead of sinking tens of billions into speculative pre-training clusters.",
      tradeoff:
        "Ongoing API token royalties to competing labs squeeze unit margins and create strategic exposure if OpenAI or Google degrade search-adjacent access or bundle identical live web search for free.",
      analysisLabel: "Observed outcome",
      citeIds: ["perplexity-site", "indiatimes-perplexity-2026"],
    },
    {
      title: "Comet browser & the headline-grabbing $34.5B Chrome bid",
      when: "July–August 2025",
      bet: "Attack browser-level distribution directly by launching Comet (an AI-native browser) and submitting an audacious $34.5B all-cash bid for Google Chrome during antitrust proceedings.",
      whyItMadeSense:
        "Whoever owns the browser address bar owns the default query before users ever type `google.com`. Even if Chrome was never truly for sale to Perplexity, the bid forced global press and Fortune 500 executives to treat Perplexity as Google's premier challenger.",
      outcome:
        "Earned historic global brand awareness and accelerated Comet adoption; Chrome remained with Google, prompting Srinivas's viral quip: 'the chrome bid didn't work, so i pivoted to being a b2b sales guy.'",
      tradeoff:
        "Maintaining a Chromium-based desktop browser demands intensive security patching and distribution fights against Chrome, Safari, Edge, and OpenAI's competing agentic browser bets.",
      analysisLabel: "Mixed outcome",
      citeIds: ["fortune-chrome-bid", "indiatimes-perplexity-2026"],
    },
    {
      title: "Hard pivot to enterprise agents (Perplexity Computer & Teammates)",
      when: "2025–2026",
      bet: "Transform from a $20/month consumer search replacement into a high-ticket B2B research and autonomous agent suite spanning internal corporate connectors, security controls, and multi-step work execution.",
      whyItMadeSense:
        "Consumer search faces brutal ad-funded competition from Google AI Overviews and ChatGPT Search. Enterprise buyers pay reliably for grounded market intelligence, citations that survive compliance review, and repeatable research automation.",
      outcome:
        "Enterprise grew to 48% of Perplexity's $1B+ ARR by December 2026, spanning 52 of the Fortune 100 while cutting annual cash burn nearly in half.",
      tradeoff:
        "Pushes Perplexity into direct head-to-head enterprise combat with Microsoft 365 Copilot, ChatGPT Enterprise, Claude for Enterprise, and specialized data platforms like Glean.",
      analysisLabel: "Observed outcome",
      citeIds: ["indiatimes-perplexity-2026", "penchan-perplexity"],
    },
    {
      title: "Move fast on live scraping — retrofit publisher revenue share later",
      when: "2023–2026",
      bet: "Index the live open web aggressively to deliver instant answers from day one, introducing opt-in revenue-sharing Publisher Programs only after fierce backlash from news organizations.",
      whyItMadeSense:
        "Waiting years to negotiate individual licensing deals with every publisher on earth would have left Perplexity dead on arrival with sparse, stale answers. Google itself spent two decades defending crawling norms under fair use and traffic exchange.",
      outcome:
        "Delivered unbeatable freshness and fueled explosive growth — while igniting major federal copyright lawsuits from News Corp (Dow Jones / NY Post), The New York Times, and international media groups.",
      tradeoff:
        "Sustained litigation risk, potential statutory damages or licensing settlements, reputational friction with journalists, and tighter robots.txt / WAF blocks across the open web.",
      analysisLabel: "Mixed outcome",
      citeIds: ["guardian-newscorp-2024", "guardian-nyt-2025", "digit-publisher-program"],
    },
    {
      title: "Deep strategic alignment with Nvidia (Dec 2026)",
      when: "December 2026",
      bet: "Anchor the $35B round with substantial Nvidia equity investment and contribute Perplexity agent-research expertise back to Nvidia's Nemotron open-weight model family.",
      whyItMadeSense:
        "Having Nvidia both as investor and research partner reinforces compute security, gives Perplexity privileged access to next-gen open-weight reasoning models (reducing closed-lab API dependence), and signals institutional validation.",
      outcome:
        "Closed the $35B valuation milestone — remarkably matching the headline scale of its 2025 Chrome bid — with strengthened balance-sheet and open-model leverage.",
      tradeoff:
        "Aligning closely with a dominant chip supplier risks drawing scrutiny over circular AI capital flows and expectations around Nemotron optimization.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["investing-perplexity-nvidia", "indiatimes-perplexity-2026"],
    },
  ],
  criticisms: [
    {
      theme: "Copyright lawsuits & 'answer engine' traffic extraction",
      period: "Ongoing",
      summary:
        "Major publishers — led by News Corp subsidiaries Dow Jones and the New York Post (Oct 2024), The New York Times (Dec 2025), Encyclopaedia Britannica, Nikkei, Asahi Shimbun, and BBC complaints — allege Perplexity systematically copies protected journalism and delivers substitute summaries that siphon away reader clicks and subscription value.",
      companyResponse:
        "Perplexity denies infringement, argues factual summarization with prominent inline source links expands informed discovery, and points to its opt-in Publishers' Program sharing subscription and advertising revenue with participating outlets.",
      citeIds: ["guardian-newscorp-2024", "guardian-nyt-2025", "ailawsuit-perplexity"],
    },
    {
      theme: "Stealth crawling & robots.txt disputes",
      period: "Both",
      summary:
        "Independent technical investigators, Cloudflare, Forbes, and Wired accused Perplexity-linked scrapers of ignoring `robots.txt` opt-out directives and routing requests through unannounced cloud IP ranges or obfuscated user-agents to pull paywalled or restricted pages.",
      companyResponse:
        "Perplexity attributed certain disputed fetches to third-party cloud infrastructure providers or user-initiated single-page retrieval requests, committing to review crawler transparency and publisher controls.",
      citeIds: ["wiki-perplexity", "ailawsuit-perplexity"],
    },
    {
      theme: "Plausible-sounding misattribution & hallucinated quotes",
      period: "Ongoing",
      summary:
        "Because every paragraph carries crisp numbered footnotes, users can develop false confidence in Perplexity outputs. Journalists and NYT court filings highlighted cases where synthesized answers inverted facts, blended separate articles, or attributed fabricated quotes directly to reputable mastheads.",
      companyResponse:
        "Perplexity continually iterates on citation-verification passes, stricter grounding checks, and Sonar retrieval ranking to reduce attribution drift and surface primary links directly beside every sentence.",
      citeIds: ["guardian-nyt-2025", "perplexity-site"],
    },
    {
      theme: "Sustained tension between aggressive PR stunts & corporate trust",
      period: "Both",
      summary:
        "Critics noted that bold stunts like the unsolicited $34.5B Chrome bid — submitted when Perplexity's own valuation was roughly half that figure — drew skeptics questioning financial realism, alongside occasional backlash over early experiments in sponsored follow-up queries.",
      companyResponse:
        "CEO Aravind Srinivas openly framed the Chrome bid as a serious consortium-backed antitrust remedy proposal, later pivoting focus aggressively toward enterprise execution that pushed ARR past $1B.",
      citeIds: ["fortune-chrome-bid", "indiatimes-perplexity-2026"],
    },
  ],
  metricsChapter: [
    {
      term: "Annual Recurring Revenue (ARR)",
      shortLabel: "Total ARR",
      plainDefinition:
        "Annualized run-rate of active Pro, Max, Enterprise Pro, and agent subscriptions at period end.",
      formula: "Monthly Recurring Revenue (MRR) × 12",
      workedExample:
        "Illustrative: Reaching $1B ARR corresponds to roughly ~$83.3M in recurring monthly billing across consumer and enterprise plans combined.",
      decisionUse:
        "Headline scale metric tracking Perplexity's jump from niche search tool to major AI platform.",
      caveat:
        "ARR is a point-in-time run-rate disclosed publicly by leadership, NOT audited full-year recognized GAAP revenue.",
      companyObservedValue: "$1B+ (Nov–Dec 2026)",
      companyObservedPeriod: "Late 2026",
      valueStatus: "Disclosed",
      citeIds: ["indiatimes-perplexity-2026", "penchan-perplexity"],
    },
    {
      term: "Enterprise Revenue Mix",
      shortLabel: "B2B Share",
      plainDefinition:
        "Percentage of total recurring revenue generated by corporate teams, Fortune 100 contracts, and enterprise agents rather than individual consumers.",
      formula: "Enterprise ARR ÷ Total ARR × 100%",
      workedExample:
        "Illustrative: 48% of $1B ARR implies roughly ~$480M annualized from enterprise buyers (including 52 of the Fortune 100).",
      decisionUse:
        "Reveals how successfully Perplexity diversified away from volatile $20/month consumer subscriptions.",
      caveat:
        "Individual contract sizes, multi-year vs. monthly terms, and renewal rates are undisclosed.",
      companyObservedValue: "48% (52 Fortune 100 clients)",
      companyObservedPeriod: "Dec 2026 update",
      valueStatus: "Disclosed",
      citeIds: ["indiatimes-perplexity-2026"],
    },
    {
      term: "YoY Revenue Growth Rate",
      shortLabel: "YoY Multiple",
      plainDefinition:
        "Year-over-year expansion multiple comparing current annualized run-rate against the prior year.",
      formula: "Current Period ARR ÷ Prior Year Period ARR",
      workedExample:
        "Reported at 4.5× YoY alongside a 47% YoY reduction in cash burn — signaling rapid operating leverage.",
      decisionUse:
        "Measures growth velocity AND capital efficiency simultaneously (anti-growth-at-all-costs signal).",
      caveat:
        "Baseline figures and exact cash-burn dollar totals remain private.",
      companyObservedValue: "4.5× YoY (burn −47% YoY)",
      companyObservedPeriod: "Dec 2026 update",
      valueStatus: "Disclosed",
      citeIds: ["indiatimes-perplexity-2026"],
    },
    {
      term: "Valuation-to-ARR Multiple",
      shortLabel: "Val / ARR",
      plainDefinition:
        "Post-money private valuation divided by current annualized recurring revenue.",
      formula: "Post-Money Valuation ÷ ARR",
      workedExample:
        "Illustrative: $35B valuation (Dec 2026) ÷ $1B ARR = ~35× trailing ARR snapshot.",
      decisionUse:
        "Shows how steeply private AI leaders trade relative to public software multiples.",
      caveat:
        "High multiples assume multi-year durability against Google, OpenAI, and Anthropic — leaving minimal room for legal or retention shocks.",
      companyObservedValue: "~35× ($35B val / $1B+ ARR)",
      companyObservedPeriod: "Dec 2026",
      valueStatus: "Calculated",
      citeIds: ["indiatimes-perplexity-2026", "penchan-perplexity"],
    },
    {
      term: "Audited Full-Year GAAP Revenue",
      shortLabel: "GAAP Revenue",
      plainDefinition:
        "Full twelve-month revenue audited under U.S. GAAP.",
      formula: "Reported in audited annual financial statements",
      workedExample:
        "Not disclosed; Perplexity is privately held and files no SEC Form 10-K.",
      decisionUse:
        "Required to verify true recognized cash sales versus promotional bundles or ARR snapshots.",
      caveat:
        "Carrier/hardware promotional seat giveaways can distort user counts relative to cash-paying subscribers.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Private company",
      valueStatus: "Not disclosed",
    },
    {
      term: "Exact Annual Cash Burn / Margin",
      shortLabel: "Net Cash Burn",
      plainDefinition:
        "Net dollars consumed per year across API token costs, crawling infra, publisher payouts, and payroll.",
      formula: "Operating Cash Flow − Capital Expenditures",
      workedExample:
        "Leadership disclosed a 47% YoY reduction in burn in Dec 2026, without naming the underlying dollar figure.",
      decisionUse:
        "Essential to judge how close Perplexity is to standalone free-cash-flow breakeven.",
      caveat:
        "Percentage drop from an undisclosed base cannot tell investors whether burn is $50M or $500M.",
      companyObservedValue: "Not disclosed (−47% YoY reported)",
      companyObservedPeriod: "Dec 2026",
      valueStatus: "Not disclosed",
    },
    {
      term: "Publisher Payout Pool & Licensing Liability",
      shortLabel: "Content Costs",
      plainDefinition:
        "Total cash paid annually to media publishers through revenue-sharing deals plus potential legal settlement exposure.",
      formula: "Revenue-Share Payouts + Litigation Reserves",
      workedExample:
        "Not disclosed; unresolved lawsuits from News Corp and NYT represent major contingent cost variables.",
      decisionUse:
        "Crucial for modeling sustainable long-term gross margins if courts mandate per-article licensing.",
      caveat:
        "Future court rulings could force fundamental repricing of consumer and enterprise search queries.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Private / active litigation",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "intro",
      number: "01",
      title: "The Startup That Dared to Replace Ten Blue Links",
      eyebrow: "Opening Portrait",
      lead: "For twenty-five years, challenging Google Search was considered startup suicide. Perplexity treated the moat like a design bug.",
      paragraphs: [
        {
          text: "Google built one of history's most lucrative monopolies around a simple bargain: type a question, scan ten blue links wrapped in ads, and click outward to assemble the truth yourself. When Aravind Srinivas, Denis Yarats, Johnny Ho, and Andy Konwinski founded Perplexity AI in August 2022 in San Francisco, they saw an opportunity hiding in plain sight. People rarely wanted ten links — they wanted a crisp, up-to-date, trustworthy answer backed by clickable footnotes proving it wasn't hallucinated.",
          citeIds: ["techcrunch-perplexity-origin", "perplexity-site"],
          kind: "reporting",
        },
        {
          text: "That tiny interface shift — marrying live web retrieval with large language models and inline citations — ignited rocket-fuel adoption. Within three years, Perplexity evolved from an insider tool loved by engineers and investors into a cultural lightning rod: shipping the Comet AI browser, launching an audacious unsolicited $34.5B bid for Google Chrome in August 2025, and colliding head-on in federal court with News Corp and The New York Times over the economic future of journalism.",
          citeIds: ["fortune-chrome-bid", "guardian-newscorp-2024", "guardian-nyt-2025"],
          kind: "reporting",
        },
        {
          text: "By December 2026, Perplexity silenced critics who dismissed it as a thin consumer wrapper. Its aggressive turn toward enterprise agents — Perplexity Computer and Teammates — helped push ARR past $1 billion (48% enterprise, including 52 of the Fortune 100), cut cash burn by 47% year-over-year, and lock in a $35 billion valuation anchored by Nvidia. Whether courts and Google ultimately box it in or not, Perplexity permanently shattered the assumption that search belongs to one company forever.",
          citeIds: ["indiatimes-perplexity-2026", "investing-perplexity-nvidia"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Key distinction: ARR vs. audited GAAP financials",
          body: "Perplexity's $1B+ ARR, 48% enterprise share, 4.5× YoY growth, and −47% burn drop come from public year-end leadership disclosures and press coverage. Audited GAAP revenue and dollar losses remain undisclosed.",
          kind: "unknown",
        },
        {
          title: "At a glance (December 2026)",
          body: "HQ: San Francisco · Founded: August 2022 · CEO: Aravind Srinivas · Products: Answer Engine, Comet Browser, Sonar API, Perplexity Computer & Teammates · Scale: $1B+ ARR · Valuation: $35B (Dec 2026, Nvidia-backed).",
          kind: "reporting",
          citeIds: ["indiatimes-perplexity-2026"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      title: "Four Builders Trained on Search, Quora, and Distributed Data",
      eyebrow: "Founding Story",
      lead: "Perplexity's founding quartet carried an unusually exact resume for reimagining web-scale question answering.",
      paragraphs: [
        {
          text: "Each of the four co-founders brought a missing puzzle piece from the previous decade of search and AI. Aravind Srinivas — who earned his PhD at UC Berkeley working on deep learning before research stints at OpenAI and Google DeepMind — brought frontier LLM intuition and relentless founder intensity. Denis Yarats had built large-scale ML search and retrieval systems at Meta AI and Microsoft Bing. Johnny Ho knew consumer Q&A dynamics from Quora and low-latency systems from quantitative trading at Tower Research. And Andy Konwinski brought seasoned enterprise infrastructure muscle as a co-founder of Databricks.",
          citeIds: ["techcrunch-perplexity-origin", "wiki-perplexity"],
          kind: "reporting",
        },
        {
          text: "Incorporated in August 2022 — three months before ChatGPT took over the internet — Perplexity initially explored natural-language interfaces over structured databases (like Twitter's graph, producing its viral early Bird SQL demo). Almost immediately, however, the team realized the far bigger prize: putting a grounded LLM directly in front of the live public web.",
          citeIds: ["wiki-perplexity"],
          kind: "reporting",
        },
        {
          text: "In December 2022, Perplexity Ask debuted. Unlike standalone ChatGPT — whose early training cutoff left it blind to breaking news and prone to inventing nonexistent URLs — Perplexity searched the web live, synthesized a tight summary, and stamped every factual assertion with superscript source citations. It felt immediately like a faster, calmer, ad-free future of knowledge discovery.",
          citeIds: ["perplexity-site", "wiki-perplexity"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Early 'wrapper' skepticism",
          body: "In 2023, many VCs dismissed Perplexity as an easily cloneable wrapper over OpenAI's API. They underestimated how hard world-class live web indexing, real-time ranking, low-latency retrieval, and habit-forming search UX actually are.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      title: "From Unicorn Darling to Chrome Bidder and $1B ARR Machine",
      eyebrow: "Chronicle (2022–2026)",
      lead: "Few startups have compressed so much valuation velocity, product audacity, and courtroom drama into just four years.",
      paragraphs: [
        {
          text: "2024 was Perplexity's breakout year in public consciousness. January and April funding rounds lifted valuation from ~$520M to $1B with backing from Jeff Bezos and Nvidia — sending a thunderbolt through Silicon Valley as prominent execs openly confessed they had replaced Google on their phones with Perplexity. By December 2024, IVP led a $500M Series D at a $9B valuation. Simultaneously, storm clouds gathered: Forbes and Wired criticized unauthorized scraping practices in June 2024, and in October 2024 News Corp's Dow Jones and New York Post filed a landmark federal copyright suit in New York.",
          citeIds: ["tracxn-perplexity", "guardian-newscorp-2024"],
          kind: "reporting",
        },
        {
          text: "2025 played out at dizzying speed. Funding rounds flew past like mile markers: $500M led by Accel in May ($14B tier), followed by summer and September Nvidia/SoftBank-linked rounds reaching $18B–$20B. On product, Perplexity rolled out its AI-native Comet browser in July 2025 — then dropped one of the wildest PR bombshells of the decade in August 2025: an unsolicited $34.5B all-cash bid to buy Google Chrome outright amid U.S. antitrust remedy deliberations. Four months later, in December 2025, The New York Times piled on with its own sweeping copyright and trademark lawsuit.",
          citeIds: ["tracxn-perplexity", "fortune-chrome-bid", "guardian-nyt-2025"],
          kind: "reporting",
        },
        {
          text: "Yet the decisive plot twist of 2026 wasn't a courtroom ruling or a flashy consumer stunt — it was B2B grit. Pivot energy poured into Perplexity Computer and Teammates enterprise agents paid off handsomely. ARR climbed from ~$150M in mid-2025 past $500M in mid-2026 and crossed $1 billion in November 2026. In December 2026, Srinivas confirmed a $35B valuation round with substantial Nvidia backing, revealing 48% enterprise share, 52 Fortune 100 logos, 4.5× YoY revenue expansion, and a 47% drop in cash burn.",
          citeIds: ["indiatimes-perplexity-2026", "penchan-perplexity", "investing-perplexity-nvidia"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "The poetry of $35B",
          body: "In August 2025, critics laughed at a ~$18B startup offering $34.5B for Google Chrome. Sixteen months later, Perplexity raised private equity at a $35B valuation — crediting its pragmatic B2B pivot for turning headline audacity into enterprise scale.",
          kind: "reporting",
          citeIds: ["indiatimes-perplexity-2026", "fortune-chrome-bid"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      title: "Answer Engine, Sonar, Comet Browser & Enterprise Agents",
      eyebrow: "Product Deep Dive",
      lead: "Perplexity's real craft lives in the invisible milliseconds between your question and the numbered footnotes on screen.",
      paragraphs: [
        {
          text: "At its core, Perplexity built a multi-stage retrieval-augmented generation (RAG) pipeline: query understanding expands vague questions into structured sub-queries; a dedicated web crawl index pulls fresh, authoritative documents; neural rerankers score passages for relevance and timeliness; and a selectable LLM synthesizes clear prose with inline numbered citations linked straight to source paragraphs. Follow-up thread memory turns one-off search queries into sustained research dialogues.",
          citeIds: ["perplexity-site"],
          kind: "disclosed",
        },
        {
          text: "Crucially, Perplexity treats frontier models as swappable engines rather than a religion. Pro subscribers can choose between OpenAI, Anthropic, Google, open-weight reasoning models, and Perplexity's own post-trained Sonar models tuned specifically for tight factual grounding and speed. The company also monetizes Sonar via a developer API, letting third-party apps plug live cited web search into their own products without rebuilding a crawler.",
          citeIds: ["perplexity-site"],
          kind: "disclosed",
        },
        {
          text: "In 2025–2026, two major expansions broadened Perplexity beyond Q&A tabs. First, Comet — an AI-native web browser — put contextual page summarization, cross-tab comparison, and lightweight browser automation right beside every URL bar. Second, enterprise offerings evolved from basic Enterprise Pro search seats into Perplexity Computer and Teammates: persistent workspace agents connecting external live web intelligence with internal company documents, spreadsheets, and multi-step research deliverables.",
          citeIds: ["fortune-chrome-bid", "indiatimes-perplexity-2026"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Search vs. Chat mental model",
          body: "ChatGPT won the mental model 'brainstorm with a helpful friend.' Claude won 'code and write with a sharp colleague.' Perplexity staked out 'verify and research with a cited analyst' — and defended that lane relentlessly.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      title: "Subscription Search Economics vs. Google's Ad Fortress",
      eyebrow: "Business Model & Numbers",
      lead: "Replacing free ad-funded search with paid intelligence turns unit economics upside down — especially when your enterprise engine catches fire.",
      paragraphs: [
        {
          text: "Google monetizes search at extraordinary margins largely because traditional link retrieval costs fractions of a cent per query while commercial ad auctions yield dollars on high-intent keywords. LLM-powered answer generation flips that cost structure: every single deep research query burns real GPU inference tokens (plus API fees paid to third-party frontier labs). Running a free consumer answer engine at Google scale without high-margin ads would bleed billions.",
          kind: "analysis",
        },
        {
          text: "Perplexity's solution was two-fold: high-ARPU paid tiers (Pro, Max, and Enterprise Pro) plus disciplined cost routing across smaller Sonar and open-weight checkpoints for simple queries. That approach worked remarkably well as enterprise mix surged to 48% of its $1B+ ARR by late 2026 — driving reported 4.5× YoY revenue expansion while simultaneously slashing cash burn by 47%.",
          citeIds: ["indiatimes-perplexity-2026"],
          kind: "reporting",
        },
        {
          text: "Still, massive unknowns loom inside the P&L. Perplexity discloses no audited GAAP revenue, gross margin percentage, third-party LLM token royalty share, exact dollar burn, or carrier-bundle economics (where promotional free Pro trials inflate top-of-funnel users). And looming above every margin projection sits publisher litigation: if courts compel lucrative per-article content licensing across major newsrooms, per-query COGS could climb meaningfully.",
          citeIds: ["guardian-newscorp-2024", "guardian-nyt-2025"],
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "The ad dilemma",
          body: "Perplexity experimented cautiously with sponsored follow-up questions in 2024–2025, walking a razor's edge: its #1 consumer pitch was escaping Google's cluttered ad moat, yet advertising remains the proven profit engine of global web discovery.",
          kind: "analysis",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      title: "Asymmetric Warfare Against Search and Foundation-Model Giants",
      eyebrow: "Competitive Strategy",
      lead: "Pinched between Google on one side and OpenAI/Anthropic on the other, Perplexity survived by moving faster and staying neutral.",
      paragraphs: [
        {
          text: "Every strategist initially asked the same killer question: why wouldn't Google simply crush Perplexity with AI Overviews, or OpenAI kill it with ChatGPT Search? Both giants DID ship those features through 2024–2026. Yet Perplexity kept compounding past $1B ARR for a classic innovator's-dilemma reason: Google's core revenue depends on users clicking sponsored links rather than receiving concise ad-free answers, while OpenAI and Anthropic naturally lock users inside their own model ecosystems.",
          citeIds: ["indiatimes-perplexity-2026"],
          kind: "analysis",
        },
        {
          text: "Perplexity leaned into radical model neutrality. By offering Pro and Enterprise teams whichever frontier model performs best on a given day — alongside deep late-2026 technical alignment with Nvidia's Nemotron open-weight models — it positioned itself as the Switzerland of applied research intelligence.",
          citeIds: ["investing-perplexity-nvidia", "perplexity-site"],
          kind: "reporting",
        },
        {
          text: "On distribution, CEO Aravind Srinivas proved unusually aggressive even by Silicon Valley standards: blanketing telecom partnerships globally, shipping Comet early to lock in browser habits, generating nonstop media oxygen via the Chrome bid, and personally pivoting hard into enterprise executive sales across the Fortune 100.",
          citeIds: ["fortune-chrome-bid", "indiatimes-perplexity-2026"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Why speed mattered more than moats early",
          body: "In fast-moving AI categories, distribution velocity and brand category ownership ('just Perplexity it') can buy time to build harder enterprise moats like internal connectors, team permissions, and agent workflows.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pmAnalysis",
      number: "08",
      title: "Product & Strategy Lessons: UX Trust Through Provenance",
      eyebrow: "Orbitory PM Analysis",
      lead: "Perplexity didn't invent LLMs or search indexes — it invented a crisp trust interface that changed user habits.",
      paragraphs: [
        {
          text: "Lesson one: make verification a first-class UI primitive. By anchoring every generated sentence with compact clickable citation pills and displaying the exact query steps live while streaming, Perplexity turned terrifying AI black-box uncertainty into a calm, inspectable research experience.",
          citeIds: ["perplexity-site"],
          kind: "analysis",
        },
        {
          text: "Lesson two: turn rivals' commoditizing R&D into your ingredient layer. Refusing the ego trap of training a trillion-parameter proprietary base model let Perplexity iterate twice as fast on UX, latency, Comet, and enterprise agents — shipping improvements every week while labs waited nine months between pre-training runs.",
          kind: "analysis",
        },
        {
          text: "Lesson three: recognize when consumer buzz needs a B2B spine. Had Perplexity stayed purely a $20/month consumer answer box, Google AI Overviews and ChatGPT Search could have boxed in its ceiling. Pivoting decisively into Enterprise Pro, Perplexity Computer, and Teammates unlocked 48% enterprise revenue share, 52 Fortune 100 buyers, and dramatically healthier unit burn.",
          citeIds: ["indiatimes-perplexity-2026"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Watch the attribution trap",
          body: "Showing crisp numbered footnotes creates a *perception* of rigor. If even 3% of citations subtly misrepresent the underlying page, brand trust erodes twice as fast — which is why provenance accuracy is Perplexity's #1 existential product metric.",
          kind: "analysis",
          citeIds: ["guardian-nyt-2025"],
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      title: "The Publisher War: Copyright, Crawlers & Credibility",
      eyebrow: "Counter-Narrative & Risks",
      lead: "No AI startup's legal docket highlights the collision between generative synthesis and the open web's economic bargain more starkly than Perplexity's.",
      paragraphs: [
        {
          text: "The core publisher grievance is economic and existential. Investigative journalism costs millions in reporter salaries, editors, and legal review — historically recouped when readers click search links and view site ads or paywalls. News Corp subsidiaries (Dow Jones and the New York Post, suing in October 2024), The New York Times (suing in December 2025), Encyclopaedia Britannica, Nikkei, and Asahi Shimbun argue that Perplexity short-circuits that loop by summarizing reporting directly inside its app.",
          citeIds: ["guardian-newscorp-2024", "guardian-nyt-2025", "ailawsuit-perplexity"],
          kind: "reporting",
        },
        {
          text: "Adding fuel to the fire were repeated technical accusations — from Forbes, Wired, and Cloudflare observers — that Perplexity-related crawlers bypassed `robots.txt` exclusions or fetched restricted pages through obfuscated user-agents. Perplexity pushed back, pointing to third-party infrastructure providers and distinguishing automated training crawls from real-time user-requested retrieval, while expanding its Publishers' Program to share revenue with willing partners.",
          citeIds: ["wiki-perplexity", "digit-publisher-program"],
          kind: "reporting",
        },
        {
          text: "Separately, trademark and accuracy complaints in The New York Times filing zeroed in on hallucinated or garbled text paired with famous masthead names. Regardless of how federal courts rule on fair use vs. infringement in 2027, preserving publisher trust and clean licensing norms remains Perplexity's most acute non-technical risk.",
          citeIds: ["guardian-nyt-2025", "ailawsuit-perplexity"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Legal status note (December 2026)",
          body: "Major publisher lawsuits against Perplexity (including News Corp and NYT actions in federal court in New York) remain active and unresolved as of late 2026; exact settlement exposure cannot be reliably estimated.",
          kind: "unknown",
          citeIds: ["ailawsuit-perplexity"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      title: "Perplexity at the End of 2026: From Challenger to $35B Platform",
      eyebrow: "Present Day & Outlook",
      lead: "Armed with $1B+ ARR, Nvidia backing, and 52 Fortune 100 logos, Perplexity enters 2027 fighting to prove it can own enterprise research forever.",
      paragraphs: [
        {
          text: "Looking back from December 2026, Perplexity's trajectory is one of the defining execution arcs of the AI era. Crossing $1 billion in ARR barely four years after incorporation — with nearly half coming from enterprise customers and cash burn reportedly down 47% year-over-year — proves the startup long ago escaped the 'thin wrapper' critique. Its $35B valuation anchored by Nvidia puts it in the global heavyweight bracket alongside frontier labs that spent far more on raw pre-training.",
          citeIds: ["indiatimes-perplexity-2026", "investing-perplexity-nvidia"],
          kind: "reporting",
        },
        {
          text: "Yet the obstacles ahead are formidable. Google continues pushing AI Mode and Gemini directly across billions of Chrome and Android users; OpenAI and Anthropic bundle deep web search natively into ChatGPT and Claude enterprise contracts; and active publisher copyright litigation could reshape scraping economics overnight. Winning 2027–2028 requires turning Perplexity Computer, Teammates, and Comet from beloved research tools into deeply embedded systems of daily corporate work.",
          citeIds: ["ailawsuit-perplexity", "indiatimes-perplexity-2026"],
          kind: "analysis",
        },
        {
          text: "Audited full-year GAAP revenue, exact gross margins after model-API fees, net dollar retention, dollar cash burn, and the ultimate legal or licensing outcomes of pending media lawsuits remain undisclosed.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "What to watch in 2027+",
          body: "Watch (1) rulings or licensing settlements in News Corp and NYT litigation, (2) enterprise retention and seat expansion of Perplexity Computer & Teammates against ChatGPT/Claude Enterprise, and (3) how Nvidia Nemotron integration shapes margins.",
          kind: "analysis",
          citeIds: ["investing-perplexity-nvidia", "ailawsuit-perplexity"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "User, enterprise, publisher & developer perspectives (contextualized)",
    note: "Recurring themes gathered from knowledge workers, media executives, IT leaders, and developers — contextual synthesis, not formal polling.",
    items: [
      {
        role: "Researcher / Analyst",
        dateContext: "2024–2026",
        summary:
          "Power users praise Perplexity for collapsing hours of browser-tab triangulation into one cited briefing, while experienced analysts still click through primary footnotes on high-stakes numbers.",
        citeIds: ["perplexity-site"],
      },
      {
        role: "Enterprise Buyer",
        dateContext: "2025–2026",
        summary:
          "Corporate adoption accelerated around model choice, internal-plus-web search synthesis, and Perplexity Computer/Teammates — helping drive 52 Fortune 100 logos by late 2026.",
        citeIds: ["indiatimes-perplexity-2026"],
      },
      {
        role: "News Publisher",
        dateContext: "2024–2026",
        summary:
          "While a subset of outlets embraced Perplexity's revenue-share Publisher Program, major newsrooms strongly contest uncompensated scraping, crawler compliance, and lost referral clicks.",
        citeIds: ["guardian-newscorp-2024", "guardian-nyt-2025", "digit-publisher-program"],
      },
      {
        role: "Developer / Startup Founder",
        dateContext: "2025–2026",
        summary:
          "Builders respect Perplexity's Sonar search API for adding live cited grounding fast, and admire its bold GTM velocity even when skeptical of publicity stunts like the Chrome bid.",
        citeIds: ["fortune-chrome-bid", "perplexity-site"],
      },
    ],
  },
  sources: [
    {
      id: "perplexity-site",
      title: "Perplexity AI — Answer Engine, Comet, Enterprise & Sonar API",
      publisher: "Perplexity AI, Inc.",
      url: "https://www.perplexity.ai/",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Official company site",
    },
    {
      id: "wiki-perplexity",
      title: "Perplexity AI — History, products, funding & copyright disputes",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Perplexity_AI",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
    {
      id: "techcrunch-perplexity-origin",
      title: "Perplexity AI founding team & early product coverage",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/",
      publishedDate: "2022–2023",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "tracxn-perplexity",
      title: "Perplexity AI Funding Rounds & Valuation History (2024–2025)",
      publisher: "Tracxn",
      url: "https://tracxn.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "penchan-perplexity",
      title: "Perplexity Valuation & ARR Timeline ($1B ARR Nov 2026 / $35B Dec 2026)",
      publisher: "Penchan / financial press roundup",
      url: "https://penchan.co/",
      publishedDate: "2026-12",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "fortune-chrome-bid",
      title: "Perplexity submits unsolicited $34.5B bid for Google Chrome",
      publisher: "Fortune",
      url: "https://fortune.com/",
      publishedDate: "2025-08",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "guardian-newscorp-2024",
      title: "News Corp's Dow Jones and New York Post sue Perplexity AI for copyright infringement",
      publisher: "The Guardian",
      url: "https://www.theguardian.com/",
      publishedDate: "2024-10",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "guardian-nyt-2025",
      title: "The New York Times files copyright & trademark lawsuit against Perplexity AI",
      publisher: "The Guardian",
      url: "https://www.theguardian.com/",
      publishedDate: "2025-12",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "ailawsuit-perplexity",
      title: "AI Copyright Lawsuit Tracker — Perplexity cases (S.D.N.Y. & global)",
      publisher: "AI Lawsuit Tracker",
      url: "https://ailawsuittracker.com/",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
    },
    {
      id: "digit-publisher-program",
      title: "Perplexity Publishers' Program & revenue-sharing response",
      publisher: "DIGIT",
      url: "https://www.digit.fyi/",
      publishedDate: "2024–2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "indiatimes-perplexity-2026",
      title: "Perplexity reaches $35B valuation, $1B+ ARR, 48% enterprise share & 47% lower burn",
      publisher: "The Economic Times / IndiaTimes",
      url: "https://economictimes.indiatimes.com/",
      publishedDate: "2026-12",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "investing-perplexity-nvidia",
      title: "Nvidia backs Perplexity's $35B round alongside Nemotron agent-research tie-in",
      publisher: "Investing.com",
      url: "https://www.investing.com/",
      publishedDate: "2026-12",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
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
      asset: "Answer-engine flow, money flow & ARR milestone chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited press reports and disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
