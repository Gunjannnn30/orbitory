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
  founders: [
    "Sam Altman",
    "Greg Brockman",
    "Ilya Sutskever",
    "Elon Musk",
    "John Schulman",
    "Wojciech Zaremba",
    "and co-founders",
  ],
  headquarters: "San Francisco, California, United States",
  geographies:
    "Global — ChatGPT consumer app, Team/Enterprise plans, and developer APIs available across 180+ countries (excluding sanctioned/restricted jurisdictions).",
  primaryOffering:
    "ChatGPT consumer & enterprise assistant, frontier reasoning & multimodal model APIs (GPT / o-series), Sora video generation, coding agents, and Custom GPTs.",
  oneMinuteSummary:
    "OpenAI started in December 2015 as a nonprofit research lab dedicated to safe Artificial General Intelligence (AGI). After adopting Google's Transformer architecture, inventing the GPT pre-training trajectory, and partnering deeply with Microsoft Azure, OpenAI ignited the modern generative AI boom with ChatGPT on November 30, 2022. It survived a dramatic five-day board crisis in November 2023 and announced the multi-partner Stargate infrastructure initiative in January 2025. On October 28, 2025, it completed a landmark restructuring into the OpenAI Foundation overseeing OpenAI Group PBC, locking in Microsoft's stake and IP rights through 2032 while scaling annualized revenue run-rate past $40B+ by late 2026 amid massive compute investment.",
  readingTimeMinutes: 32,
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
    tagline:
      "The nonprofit-turned-PBC lab that put ChatGPT in front of hundreds of millions.",
    regionLabel: "Global (San Francisco HQ)",
    foundingYear: 2015,
    parentNote: "OpenAI Foundation → Group PBC",
  },
  flowDiagram: {
    title:
      "How OpenAI turns massive GPU compute into consumer subscriptions and API intelligence",
    caption:
      "Orbitory-created original diagram of OpenAI's frontier-model platform economics.",
    nodes: [
      {
        role: "Users / Enterprise",
        summary:
          "Consumers, knowledge workers, developers, and Fortune 500 enterprises.",
        steps: [
          "Uses ChatGPT Free, Plus, Pro, Team, or Enterprise workspaces daily",
          "Embeds reasoning, vision, voice, and coding APIs inside third-party software",
          "Builds specialized workflows, agents, Custom GPTs, and internal search assistants",
        ],
      },
      {
        role: "Model Platform",
        summary:
          "OpenAI trains foundation models on massive GPU clusters and serves billions of tokens.",
        steps: [
          "Pre-trains and post-trains frontier models using RLHF and chain-of-thought reasoning",
          "Routes requests across Azure and dedicated Stargate-scale infrastructure",
          "Enforces safety evaluations, usage policies, and enterprise zero-retention modes",
        ],
      },
      {
        role: "Cloud / Partners",
        summary:
          "Cloud partners (Microsoft Azure), infrastructure backers, and ecosystem developers.",
        steps: [
          "Microsoft resells Azure OpenAI Service and embeds models across Copilot",
          "SaaS vendors build vertical products atop OpenAI APIs",
          "Hardware and data-center partners (Nvidia, Stargate consortium) supply compute capacity",
        ],
      },
      {
        role: "Compute / Infra",
        summary:
          "Global inference data centers & fiber networks delivering low-latency tokens.",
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
    caption:
      "Orbitory-created original diagram illustrating subscriptions, APIs, Microsoft revenue share, and compute costs.",
    steps: [
      {
        actor: "Users & Enterprises",
        action: "Pay subscriptions & token usage",
        detail:
          "Monthly ChatGPT seats (Plus/Pro/Team/Enterprise) plus metered per-token API charges (reported annualized run-rate scaled past $40B+ by late 2026).",
      },
      {
        actor: "OpenAI Group PBC",
        action: "Funds R&D & pays compute bills",
        detail:
          "Massive training runs, frontier researcher compensation, and continuous GPU inference expenses consume billions annually — keeping operating cash flows heavily burdened during hyper-scaling.",
      },
      {
        actor: "Microsoft Azure",
        action: "Receives cloud spend & revenue share",
        detail:
          "Under the Oct 2025 agreement, Microsoft retains IP/model rights through 2032, cloud hosting revenue, and structured revenue sharing until AGI is verified.",
      },
      {
        actor: "OpenAI Foundation",
        action: "Holds nonprofit governance control",
        detail:
          "Controls board appointment authority over OpenAI Group PBC while retaining a major philanthropic equity stake funded by commercial growth.",
      },
    ],
    definitionsNote:
      "Honesty note: OpenAI is private and does not file public SEC Form 10-K GAAP statements. Annualized revenue run-rate (ARR) figures come from credible financial reporting — not audited GAAP revenue.",
  },
  timeline: [
    {
      date: "2015-12",
      title: "Founded as a nonprofit AI research lab",
      summary:
        "Sam Altman, Greg Brockman, Ilya Sutskever, Elon Musk, John Schulman, Wojciech Zaremba, and co-founders launched OpenAI in San Francisco with a pledge to advance safe AGI free from traditional short-term profit incentives.",
      category: "Origin",
      citeIds: ["openai-structure", "wiki-openai"],
    },
    {
      date: "2017-06",
      title: "Transformer paper published by Google researchers",
      summary:
        "Vaswani et al. introduced the Transformer architecture ('Attention Is All You Need') at Google — the breakthrough neural design OpenAI rapidly adopted for its Generative Pre-trained Transformer (GPT) series.",
      category: "Product",
      citeIds: ["vaswani-2017", "wiki-openai"],
    },
    {
      date: "2018-02",
      title: "Elon Musk departs OpenAI's board",
      summary:
        "Musk stepped down from the board citing potential future conflicts with Tesla's own AI work, marking an early fracture over funding strategy and organizational direction.",
      category: "Crisis & Exit",
      citeIds: ["wiki-openai"],
    },
    {
      date: "2019-03",
      title: "Capped-profit OpenAI LP created & $1B Microsoft partnership",
      summary:
        "Recognizing that frontier compute outstripped philanthropic donations, OpenAI created a capped-profit subsidiary (OpenAI LP) and secured a $1B investment and exclusive cloud partnership with Microsoft Azure.",
      category: "Funding & Listing",
      citeIds: ["wiki-openai", "microsoft-openai-2025"],
    },
    {
      date: "2020-05",
      title: "GPT-3 proves large-scale few-shot learning",
      summary:
        "Published 'Language Models are Few-Shot Learners' (175 billion parameters), showing that scaling a single general model unlocked translation, coding, and writing tasks without task-specific retraining.",
      category: "Product",
      citeIds: ["gpt3-2020", "wiki-openai"],
    },
    {
      date: "2022-03",
      title: "InstructGPT introduces RLHF alignment at scale",
      summary:
        "Ouyang et al. demonstrated Reinforcement Learning from Human Feedback (RLHF), proving human evaluators preferred a tiny 1.3B instructed model over the raw 175B GPT-3 — laying the technical bridge straight to ChatGPT.",
      category: "Product",
      citeIds: ["instructgpt-2022"],
    },
    {
      date: "2022-11",
      title: "ChatGPT launches as a free research preview",
      summary:
        "Released November 30, 2022, ChatGPT wrapped an instructed GPT-3.5 model in a simple chat box, turning large language models into an overnight mainstream consumer habit and igniting the global generative AI race.",
      category: "Product",
      citeIds: ["openai-chatgpt-2022", "wiki-openai"],
    },
    {
      date: "2023-03",
      title: "GPT-4 technical report & multimodal leap",
      summary:
        "OpenAI released GPT-4 (with visual input and markedly stronger exam and coding performance) while controversially withholding parameter counts, training data details, and compute specs.",
      category: "Product",
      citeIds: ["gpt4-2023"],
    },
    {
      date: "2023-11",
      title: "Five-day board crisis and Sam Altman's reinstatement",
      summary:
        "On November 17, 2023, OpenAI's nonprofit board abruptly ousted CEO Sam Altman citing a lack of candor. Following a near-total employee revolt letter and Microsoft's intervention, Altman returned with a reconstituted board on November 29.",
      category: "Crisis & Exit",
      citeIds: ["wiki-openai"],
    },
    {
      date: "2024-05",
      title: "GPT-4o ('omni') unifies text, vision, and real-time voice",
      summary:
        "Introduced a native multimodal flagship capable of fast, expressive voice conversation and visual reasoning, making advanced interaction broadly available across free and paid tiers.",
      category: "Product",
      citeIds: ["wiki-openai"],
    },
    {
      date: "2024-09",
      title: "o1 launches the 'test-time compute' reasoning era",
      summary:
        "OpenAI's 'Learning to Reason with LLMs' shifted the scaling frontier beyond pre-training: giving models extra seconds or minutes to think through hidden chain-of-thought steps yielded dramatic gains in math, coding, and science.",
      category: "Product",
      citeIds: ["openai-o1-2024"],
    },
    {
      date: "2025-01",
      title: "The Stargate Project announced ($500B infrastructure ambition)",
      summary:
        "On January 21, 2025, OpenAI alongside SoftBank, Oracle, MGX, and technology partners announced plans to invest up to $500B over four years into U.S. AI data-center infrastructure.",
      category: "Market",
      citeIds: ["wiki-openai"],
    },
    {
      date: "2025-10",
      title: "Restructured into OpenAI Foundation + OpenAI Group PBC",
      summary:
        "Completed October 28, 2025 after California and Delaware reviews, valuing OpenAI at ~$500B with Microsoft holding a ~24%–27% as-converted diluted stake and IP/model rights through 2032.",
      category: "Funding & Listing",
      citeIds: ["openai-structure", "microsoft-openai-2025"],
    },
    {
      date: "2026",
      title: "Hyper-scale ARR & multi-gigawatt compute buildout",
      summary:
        "Reported annualized revenue run-rate climbed toward $40B–$50B+ while private valuations climbed past $850B alongside Stargate-era infrastructure commitments and fierce enterprise competition from public Anthropic (ANT).",
      category: "Market",
      citeIds: ["wiki-openai"],
    },
  ],
  growthSeries: {
    title: "OpenAI Reported Revenue Run-Rate Benchmarks (2024–2026)",
    subtitle:
      "Private company — reported annualized run-rate (ARR) estimates, NOT audited GAAP revenue · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote:
      "Selected milestone figures reported by credible financial press; exact monthly GAAP revenue is not publicly disclosed.",
    sourceNote:
      "Reported estimates summarized in public business press and corporate restructuring disclosures.",
    citeIds: ["openai-structure", "wiki-openai"],
    primaryLabel: "Reported ARR Milestone ($B, approx.)",
    primaryPoints: [
      { period: "FY24 Est.", value: 4.0 },
      { period: "Late 2026 Est.", value: 40.0 },
    ],
    caveat:
      "OpenAI is private and does NOT publish audited GAAP income statements. Bars represent conservative rounded milestone estimates of annualized revenue run-rate — not comparable to SEC 10-K audited revenue.",
  },
  strategicBets: [
    {
      title: "Betting everything on scaling laws & pre-training",
      when: "2018–2022",
      bet: "Pour enormous compute and internet-scale text into a single Transformer architecture (GPT-1 → GPT-2 → GPT-3) rather than crafting narrow task-specific models.",
      whyItMadeSense:
        "Early empirical scaling laws suggested intelligence improved predictably as parameters, data, and compute grew together.",
      outcome:
        "GPT-3 shocked researchers by exhibiting emergent 'few-shot' abilities — translating languages, drafting code, and summarizing prose straight from plain-English prompts.",
      tradeoff:
        "Locked OpenAI onto an extraordinarily capital-intensive treadmill where every next generation demanded exponentially larger chip clusters.",
      analysisLabel: "Observed outcome",
      citeIds: ["vaswani-2017", "gpt3-2020"],
    },
    {
      title: "Chat UI as a consumer habit (ChatGPT)",
      when: "2022",
      bet: "Wrap a raw research model (GPT-3.5 trained with RLHF) inside a dead-simple conversational web page and release it free as a research preview.",
      whyItMadeSense:
        "APIs thrilled software engineers, but ordinary teachers, marketers, students, and executives could not feel what an LLM could do through JSON endpoints.",
      outcome:
        "Created the fastest consumer technology distribution wave in modern internet history and turned 'ChatGPT' into a global verb.",
      tradeoff:
        "Serving hundreds of millions of free chats burns massive ongoing GPU inference cost and invites intense regulatory scrutiny over misinformation and child safety.",
      analysisLabel: "Observed outcome",
      citeIds: ["instructgpt-2022", "openai-chatgpt-2022"],
    },
    {
      title: "Deep Azure partnership & Stargate multi-partner compute",
      when: "2019–2026",
      bet: "Trade equity and commercial IP rights to Microsoft for unprecedented early GPU supercomputer capacity, then broaden into Stargate-scale multi-partner data centers.",
      whyItMadeSense:
        "No independent lab in 2019 could self-fund billions in Nvidia clusters alone, and relying on a single cloud eventually became a bottleneck as demand exploded past $40B+ ARR.",
      outcome:
        "Enabled GPT-3, GPT-4, and o-series models years ahead of many rivals, while the Oct 2025 deal extended Microsoft IP rights through 2032 alongside broader compute diversification.",
      tradeoff:
        "Long-term revenue sharing, intricate negotiation dynamics with Microsoft, and colossal multi-year infrastructure obligations.",
      analysisLabel: "Observed outcome",
      citeIds: ["microsoft-openai-2025", "openai-structure"],
    },
    {
      title: "Closing model weights & shifting from open to commercial",
      when: "2020–2023",
      bet: "Stop publishing full model weights, training datasets, and exact parameter counts (starting with GPT-3 licensing and cemented by the GPT-4 technical report).",
      whyItMadeSense:
        "OpenAI cited both safety risks (misuse of frontier models) and competitive pressure — training runs costing tens or hundreds of millions could not easily be given away free.",
      outcome:
        "Protected OpenAI's commercial API moat during the 2022–2024 breakout window and helped attract massive institutional capital.",
      tradeoff:
        "Alienated parts of the academic and open-source community, directly fueled 'ClosedAI' criticism, and left space for Meta, Mistral AI, and open-weight challengers.",
      analysisLabel: "Mixed outcome",
      citeIds: ["gpt4-2023", "wiki-openai"],
    },
    {
      title: "Test-time compute & reasoning models (o-series)",
      when: "2024–2026",
      bet: "Invest in reinforcement learning that teaches models to 'think' via internal chains of thought before answering, trading extra latency and tokens for higher accuracy.",
      whyItMadeSense:
        "Pre-training returns were growing costlier as high-quality public web text tightened; spending compute at inference time opened a fresh performance axis.",
      outcome:
        "Unlocked step-change gains on math, scientific analysis, and complex software engineering, redefining the entire frontier benchmark race.",
      tradeoff:
        "Reasoning tokens consume dramatically more GPU inference compute per answer, complicating latency budgets and unit-margin discipline.",
      analysisLabel: "Observed outcome",
      citeIds: ["openai-o1-2024"],
    },
    {
      title: "Converting to a Public Benefit Corporation (PBC)",
      when: "2024–2025",
      bet: "Replace the convoluted capped-profit LLC beneath a nonprofit board with a cleaner OpenAI Group PBC governed by the OpenAI Foundation.",
      whyItMadeSense:
        "After the November 2023 board crisis and rising compute bills, capped-profit ceilings impeded raising tens of billions in traditional equity capital.",
      outcome:
        "Closed October 28, 2025 after California and Delaware reviews, valuing OpenAI at ~$500B initially and unlocking deep institutional funding while preserving formal nonprofit control.",
      tradeoff:
        "Drew intense litigation (including from co-founder Elon Musk), regulatory scrutiny, and lasting public debate over mission drift away from the 2015 nonprofit charter.",
      analysisLabel: "Mixed outcome",
      citeIds: ["openai-structure", "wiki-openai"],
    },
  ],
  criticisms: [
    {
      theme: "Mission drift & nonprofit-to-PBC conversion",
      period: "Both",
      summary:
        "Critics, former researchers, and lawsuits (including from co-founder Elon Musk) argued OpenAI abandoned its open, nonprofit founding pledge by closing model weights, partnering with Microsoft, and converting its commercial core into a Public Benefit Corporation.",
      companyResponse:
        "OpenAI states the OpenAI Foundation retains board appointment authority and a major philanthropic equity stake to fund public-benefit causes, arguing that only commercial-scale capital can build and secure frontier AI safely.",
      citeIds: ["openai-structure", "wiki-openai"],
    },
    {
      theme: "Safety governance & departure of alignment leaders",
      period: "Both",
      summary:
        "Following the November 2023 board crisis and subsequent departures of prominent safety and co-founding researchers (including Ilya Sutskever and John Schulman in 2024), critics questioned whether commercial shipping speed consistently overshadowed rigorous pre-deployment risk testing.",
      companyResponse:
        "OpenAI points to its Preparedness Framework, independent red-teaming evaluations, model system cards, and strengthened board oversight committee created after 2023.",
      citeIds: ["gpt4-2023", "wiki-openai"],
    },
    {
      theme: "Copyright, web scraping & creator compensation",
      period: "Ongoing",
      summary:
        "News publishers, authors, and visual artists filed major copyright lawsuits alleging OpenAI trained commercial models on copyrighted works without consent or fair payment, threatening the economic foundation of journalism and creative labor.",
      companyResponse:
        "OpenAI argues training on publicly accessible content qualifies as fair use in the U.S. while simultaneously signing licensing agreements with multiple news organizations and offering publisher opt-out crawler controls.",
      citeIds: ["wiki-openai"],
    },
    {
      theme: "Energy consumption, water use & grid strain",
      period: "Ongoing",
      summary:
        "Multi-gigawatt data-center ambitions such as Stargate raise acute environmental questions over electricity demand, fossil-fuel backup generation, water cooling, and whether rapid AI scaling undermines regional decarbonization pledges.",
      companyResponse:
        "OpenAI and infrastructure partners emphasize efficiency gains per token, custom power sourcing agreements, and long-term commitments to clean energy and grid modernization.",
      citeIds: ["wiki-openai"],
    },
    {
      theme: "Opaque financial & model disclosures",
      period: "Ongoing",
      summary:
        "Unlike publicly listed Anthropic (NASDAQ: ANT) or Alphabet, OpenAI remains private and withholds audited GAAP income statements, exact inference margins, and detailed training dataset composition — making independent verification difficult for regulators and customers.",
      companyResponse:
        "OpenAI shares select product metrics, safety cards, and corporate structure updates publicly while maintaining private-company financial confidentiality.",
      citeIds: ["openai-structure", "gpt4-2023"],
    },
  ],
  metricsChapter: [
    {
      term: "Annualized Revenue Run-Rate (ARR)",
      shortLabel: "Current pace of revenue",
      plainDefinition:
        "Most recent monthly revenue multiplied by 12 to show current demand velocity — a snapshot of how fast money is flowing right now rather than what was earned over a past year.",
      formula: "Monthly recurring & metered revenue × 12",
      workedExample:
        "Illustrative: $3.3B monthly revenue × 12 ≈ $39.6B ARR.",
      decisionUse:
        "Standard hyper-growth gauge when annual GAAP statements lag explosive adoption curves.",
      caveat:
        "ARR is NOT audited full-year recognized revenue and can fluctuate sharply if metered API usage spikes or slows.",
      companyObservedValue: "Reported $40B–$50B+ range by late 2026 (press reports)",
      companyObservedPeriod: "Late 2026 (reported estimate)",
      valueStatus: "Not disclosed",
    },
    {
      term: "Restructuring Valuation (Oct 2025)",
      shortLabel: "PBC recapitalization mark",
      plainDefinition:
        "Implied equity value assigned to OpenAI Group PBC when its corporate restructuring closed on October 28, 2025.",
      formula: "Disclosed recapitalization equity valuation",
      workedExample:
        "Illustrative: If a 25% stake equals $125B, total implied equity value is $500B.",
      decisionUse:
        "Anchors how investors priced OpenAI's consumer dominance and enterprise runway when resolving its governance overhaul.",
      caveat:
        "Private valuations are not liquid stock-market prices and later private rounds climbed higher.",
      companyObservedValue: "~$500B initial PBC restructuring valuation",
      companyObservedPeriod: "October 28, 2025",
      valueStatus: "Disclosed",
      citeIds: ["openai-structure", "microsoft-openai-2025"],
    },
    {
      term: "Microsoft Equity & IP Horizon",
      shortLabel: "Strategic partner terms",
      plainDefinition:
        "Ownership share and model/intellectual-property licensing window negotiated by OpenAI's primary cloud backer.",
      formula: "Disclosed contractual terms",
      workedExample:
        "Illustrative: Diluted equity fluctuates downward as subsequent capital rounds issue new shares to other investors.",
      decisionUse:
        "Explains who captures upside from OpenAI's frontier breakthroughs and how long Microsoft can embed them inside Copilot and Azure.",
      caveat:
        "Exact current fully diluted percentage shifts across subsequent financing rounds.",
      companyObservedValue:
        "~24%–27% initial diluted stake; IP access through 2032",
      companyObservedPeriod: "Oct 2025 restructuring",
      valueStatus: "Disclosed",
      citeIds: ["microsoft-openai-2025", "openai-structure"],
    },
    {
      term: "Token Pricing (Input vs. Output)",
      shortLabel: "API meter unit",
      plainDefinition:
        "How frontier labs charge developers: per million 'tokens' (roughly ¾ of an English word). Output tokens — including hidden reasoning tokens — cost more than input tokens because generating each word sequentially strains GPU memory.",
      formula: "(Input tokens × input price) + (Output + reasoning tokens × output price)",
      workedExample:
        "Illustrative only: 1M input tokens at $2.50 + 1M output tokens at $10.00 = $12.50 total API charge.",
      decisionUse:
        "Drives developer architecture choices, caching strategies, and multi-provider routing between OpenAI, Anthropic, and Gemini.",
      caveat:
        "Frontier token prices shift frequently across model tiers and promotional cuts.",
      valueStatus: "Not disclosed",
    },
    {
      term: "Inference Margin vs. Training Capex",
      shortLabel: "Two separate AI bills",
      plainDefinition:
        "Inference margin measures profit on serving an existing model to today's users; training capex is the massive upfront R&D cost to build tomorrow's smarter model.",
      formula: "Inference Margin = (Revenue − Serving GPU/Energy Cost) ÷ Revenue",
      workedExample:
        "Illustrative only: A lab can earn 60%–70% gross margin serving a mature model yet still post steep net losses if next-gen training costs $10B+.",
      decisionUse:
        "Distinguishes healthy recurring demand from cash burned chasing the next frontier generation.",
      caveat: "Not publicly disclosed — OpenAI is a private PBC.",
      valueStatus: "Not disclosed",
    },
    {
      term: "Stargate Infrastructure Commitment",
      shortLabel: "Multi-year compute plan",
      plainDefinition:
        "Announced multi-partner U.S. data-center investment target designed to secure gigawatt-scale power and AI accelerator supply.",
      formula: "Announced planned consortium spend",
      workedExample:
        "Illustrative: $500B over four years implies tens of billions deployed annually across equity, debt, and partner facilities — not all paid directly off OpenAI's balance sheet.",
      decisionUse:
        "Signals the industrial scale required to compete in frontier AI through the late 2020s.",
      caveat:
        "Announced target represents planned multi-partner investment, not guaranteed realized cash outlay.",
      companyObservedValue: "Up to $500B planned over 4 years (consortium)",
      companyObservedPeriod: "Announced Jan 21, 2025",
      valueStatus: "Disclosed",
      citeIds: ["wiki-openai"],
    },
    {
      term: "Free-to-Paid Conversion & Consumer Churn",
      shortLabel: "Subscription durability",
      plainDefinition:
        "Percentage of free ChatGPT users who upgrade to Plus/Pro/Team seats, and the share who keep paying after 12 months.",
      formula: "Paid subscribers ÷ Total active users; 1 − annual cancellations",
      workedExample:
        "Illustrative only: Converting even 3%–5% of hundreds of millions of weekly users produces billions in high-visibility recurring consumer revenue.",
      decisionUse:
        "Tests whether consumer AI is a sticky daily utility or a novelty vulnerable to free rivals.",
      caveat:
        "Not publicly disclosed by OpenAI.",
      valueStatus: "Not disclosed",
    },
    {
      term: "Net Income & Free Cash Flow",
      shortLabel: "Audited bottom line",
      plainDefinition:
        "Actual profit or cash remaining after inference, training R&D, employee stock compensation, legal costs, and data-center spending.",
      formula: "Revenue − Operating Expenses − Capital Expenditures",
      workedExample:
        "Illustrative only: Rapid revenue growth paired with even faster compute commitments often keeps free cash flow negative for years.",
      decisionUse:
        "Ultimate test of whether a frontier AI lab builds durable self-funding economics comparable to cloud hyperscalers.",
      caveat:
        "Not publicly disclosed — requires public SEC filings.",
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
          text: "On November 30, 2022, a quiet blog post titled 'Introducing ChatGPT' invited the public to test a conversational AI assistant. Within weeks, students were drafting essays, engineers were debugging code, and boardrooms from Tokyo to London were tearing up multi-year technology roadmaps. Few product launches in computing history have reset consumer habits and enterprise budgets so abruptly.",
          citeIds: ["openai-chatgpt-2022", "wiki-openai"],
          kind: "reporting",
        },
        {
          text: "Unlike public peers Alphabet or Anthropic (which completed its historic Nasdaq IPO as NASDAQ: ANT in November 2026), OpenAI remains a private Public Benefit Corporation — OpenAI Group PBC — controlled by its nonprofit parent, the OpenAI Foundation. That hybrid structure reflects a decade of bruising negotiations between founding idealism, investor demands, and California and Delaware regulators.",
          citeIds: ["openai-structure"],
          kind: "disclosed",
        },
        {
          text: "Think of OpenAI as operating two intertwined businesses under one roof. One is a consumer internet giant with ChatGPT acting as the default front door to artificial intelligence for hundreds of millions of people. The other is a heavy-industry utility that must continuously finance, build, and power colossal clusters of specialized Nvidia GPUs and custom data centers just to stay near the frontier.",
          kind: "analysis",
        },
        {
          text: "That dual identity creates the central tension of the entire AI solar system: racing to fund tens of billions in compute infrastructure while keeping safety governance credible, defending copyright and regulatory challenges, and proving that explosive annualized revenue run-rates ($40B+ reported by late 2026) eventually translate into durable profit margins.",
          citeIds: ["wiki-openai"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Private PBC vs. public GAAP peers",
          body: "OpenAI does not file public SEC Form 10-K income statements. Readers comparing OpenAI against public peers like Anthropic (ANT) or Alphabet (GOOGL) must separate reported annualized run-rate (ARR) estimates from audited GAAP revenue.",
          kind: "analysis",
          citeIds: ["openai-structure"],
        },
        {
          title: "What AGI means in OpenAI's charter",
          body: "Artificial General Intelligence (AGI) refers to highly autonomous AI systems that outperform humans at most economically valuable work. Under OpenAI's Microsoft contract, verification of AGI historically acted as a structural milestone governing licensing and profit rights.",
          kind: "disclosed",
          citeIds: ["microsoft-openai-2025"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Founded to counter concentrated corporate AI",
      lead: "In December 2015, a star-studded roster of founders launched OpenAI as a nonprofit lab — worried that Alphabet's acquisition of DeepMind might concentrate superintelligence inside a single tech giant.",
      paragraphs: [
        {
          text: "When Sam Altman (then president of startup accelerator Y Combinator), Elon Musk, former Stripe CTO Greg Brockman, and star deep-learning researcher Ilya Sutskever gathered alongside John Schulman, Wojciech Zaremba, and co-founders in late 2015, the mood in Silicon Valley was equal parts excitement and unease. Google had acquired DeepMind in early 2014, and a handful of big corporations controlled both the world's largest datasets and its deepest pockets for AI research talent.",
          citeIds: ["wiki-openai"],
          kind: "reporting",
        },
        {
          text: "Their founding answer was an audacious anti-corporate blueprint: OpenAI Inc., a 501(c)(3) nonprofit committed to publishing research openly, collaborating freely across institutions, and ensuring that if AGI arrived, it would benefit all of humanity rather than a single shareholder base. Early donors pledged up to $1 billion, though far less arrived immediately in cash.",
          citeIds: ["openai-structure", "wiki-openai"],
          kind: "reporting",
        },
        {
          text: "Reality hit quickly. Deep learning — training huge artificial neural networks by showing them billions of examples — turned out to be astonishingly hungry for computing power. In 2017, researchers at Google Brain published 'Attention Is All You Need,' introducing the Transformer architecture: a mathematical design that lets software read entire sentences in parallel and weigh how every word relates to every other word. Transformers unlocked unprecedented parallel training on GPUs, sending compute requirements soaring vertically.",
          citeIds: ["vaswani-2017"],
          kind: "reporting",
        },
        {
          text: "Musk departed the board in February 2018 citing potential conflicts with Tesla's autonomous-driving AI, leaving OpenAI facing a stark funding cliff. Philanthropy could not buy tens of thousands of high-end GPUs. In March 2019, OpenAI invented a radical hybrid called OpenAI LP — a 'capped-profit' subsidiary governed by the nonprofit board — and soon landed a $1 billion strategic partnership with Microsoft Azure, trading exclusive cloud hosting and licensing rights for the supercomputing firepower required to build GPT-3.",
          citeIds: ["wiki-openai", "microsoft-openai-2025"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Beginner primer: What is a Transformer?",
          body: "Before 2017, most language software read text one word at a time and quickly forgot earlier context. The Transformer (Vaswani et al., 2017) introduced 'self-attention,' allowing models to inspect every word in a passage simultaneously and grasp long-range meaning — the core engine behind GPT, Claude, Gemini, Grok, and Mistral.",
          kind: "analysis",
          citeIds: ["vaswani-2017"],
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "From research lab to ChatGPT, boardroom drama, and PBC restructuring",
      lead: "In barely a decade, OpenAI pivoted from open research papers to surviving a five-day coup — and emerging as one of the highest-valued private enterprises in history.",
      paragraphs: [
        {
          text: "OpenAI's scientific ascent accelerated in May 2020 with GPT-3 ('Language Models are Few-Shot Learners'), a 175-billion-parameter model that stunned the field. Instead of retraining a model from scratch for every task, users simply typed a few examples in plain English — 'few-shot prompting' — and GPT-3 generalized instantly. Yet raw GPT-3 was unpredictable: it often fabricated facts or echoed internet toxicity rather than answering helpfully.",
          citeIds: ["gpt3-2020"],
          kind: "reporting",
        },
        {
          text: "The missing link arrived in March 2022 with InstructGPT, which pioneered Reinforcement Learning from Human Feedback (RLHF). Human labelers ranked model replies by helpfulness, honesty, and harmlessness; a reward model learned those preferences and nudged the base LLM to follow human intent. Strikingly, evaluators preferred a tiny 1.3-billion-parameter InstructGPT model over the raw 175-billion-parameter GPT-3. Eight months later, OpenAI put an RLHF-tuned GPT-3.5 inside a friendly web chat interface and released ChatGPT.",
          citeIds: ["instructgpt-2022", "openai-chatgpt-2022"],
          kind: "reporting",
        },
        {
          text: "GPT-4 followed in March 2023 with stronger coding, legal, and exam reasoning — and a notable shift toward secrecy, withholding architecture size and dataset details. That commercial sprint collided head-on with OpenAI's nonprofit governance on November 17, 2023, when four directors abruptly fired Sam Altman, citing a lack of 'consistently candid' communication. Over five astonishing days, Microsoft offered to hire Altman and his team, co-founder Greg Brockman quit in solidarity, and the vast majority of OpenAI's staff signed a letter threatening to follow Altman unless the board resigned. By November 29, Altman was back with a reconstituted board.",
          citeIds: ["gpt4-2023", "wiki-openai"],
          kind: "reporting",
        },
        {
          text: "The crisis exposed a fragile governance design built for a tiny lab, not a global platform. Throughout 2024 and 2025, OpenAI shipped GPT-4o (native text, vision, and voice) and the o1 reasoning model, announced the multi-partner Stargate infrastructure project (January 21, 2025), and negotiated an arduous corporate overhaul with California and Delaware regulators. On October 28, 2025, OpenAI closed its landmark restructuring: the nonprofit became the OpenAI Foundation retaining board control and a philanthropic equity stake, while the operating business became OpenAI Group PBC (~$500B initial valuation), locking in Microsoft's stake (~24%–27% as-converted diluted) and IP rights through 2032.",
          citeIds: ["openai-o1-2024", "openai-structure", "microsoft-openai-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Five days that shook Silicon Valley (Nov 2023)",
          body: "The November 2023 board crisis proved a startling lesson about modern AI companies: intellectual property sits on GPUs, but execution power sits inside a few hundred researchers willing to walk out together. It directly accelerated OpenAI's move away from the original capped-profit LLC.",
          kind: "analysis",
          citeIds: ["wiki-openai"],
        },
        {
          title: "Why Oct 28, 2025 mattered",
          body: "Converting to a Public Benefit Corporation replaced exotic investor profit caps with standard Delaware corporate law — while preserving nonprofit control through the OpenAI Foundation so institutional capital could back Stargate-scale infrastructure.",
          kind: "disclosed",
          citeIds: ["openai-structure", "microsoft-openai-2025"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "One model core powering chat, reasoning, voice, and APIs",
      lead: "ChatGPT acts as both the consumer flagship and a massive real-world evaluation flywheel — turning millions of daily interactions into sharper model engineering.",
      paragraphs: [
        {
          text: "OpenAI's product portfolio radiates from a unified core of foundation models specialized for different latency and intelligence tiers. Fast, multimodal models like the GPT-4o lineage serve everyday conversation, voice calls, image understanding, and high-volume API calls where speed matters most. Meanwhile, reasoning models born from the o1 breakthrough spend extra seconds or minutes generating hidden 'chain-of-thought' steps — checking assumptions, testing code mentally, and backtracking before delivering a final answer.",
          citeIds: ["openai-o1-2024", "wiki-openai"],
          kind: "reporting",
        },
        {
          text: "Around those raw engines sit distinct product wrappers targeting sharply different buyers. Consumers subscribe to ChatGPT Plus or Pro for deeper usage caps, Sora video generation, and advanced voice; companies buy Team and Enterprise seats offering single sign-on, admin controls, and strict zero-data-retention guarantees (meaning employee prompts are not used to train future public models); and developers embed APIs and coding agents directly inside commercial software.",
          kind: "analysis",
        },
        {
          text: "Behind the simple white chat box runs an extraordinary distributed-systems orchestra. Every prompt travels through safety classifiers screening for harmful requests, prompt routers directing simple queries to cheaper weights and hard ones to heavy reasoning clusters, and massive GPU memory caches holding long conversation histories. If peak weekday traffic spikes across New York and London simultaneously, orchestration teams must juggle latency, answer quality, and GPU availability in milliseconds.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Beginner primer: RLHF & chain-of-thought",
          body: "Pre-training teaches a model to predict the next token across vast text. RLHF (2022) teaches it *manners and helpfulness* via human rankings. Chain-of-thought reasoning (o1, 2024) teaches it *patience* — breaking tough problems into internal scratchpad steps before answering.",
          kind: "analysis",
          citeIds: ["instructgpt-2022", "openai-o1-2024"],
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Why frontier AI burns billions even at $40B+ ARR",
      lead: "Traditional cloud software copies code at near-zero marginal cost. Every AI prompt physically burns electricity, water cooling, and scarce GPU silicon.",
      paragraphs: [
        {
          text: "OpenAI monetizes through two main cash engines: flat-rate monthly subscriptions (ChatGPT Plus, Pro, Team, and Enterprise) and metered, pay-as-you-go API usage priced per million tokens. Flat subscriptions offer predictable recurring revenue, though power users running heavy reasoning tasks can cost more to serve than they pay in monthly fees. Metered APIs align revenue directly with compute consumed — every extra word generated triggers an extra charge.",
          kind: "analysis",
        },
        {
          text: "To understand why a company reporting $40B+ in late-2026 annualized run-rate can still face immense cash burn, you must separate two totally different compute bills. *Inference cost* is the electric and GPU bill for answering today's paying customers — and for mature models, gross margins on paid inference can look surprisingly healthy. *Training capex*, by contrast, is the massive upfront cost of renting or building giant GPU clusters for months to invent tomorrow's next-generation model, plus the cash spent serving hundreds of millions of free ChatGPT users.",
          citeIds: ["wiki-openai"],
          kind: "analysis",
        },
        {
          text: "Overlaying both bills are two structural burdens unique to OpenAI: rapid hardware depreciation (leading-edge GPUs face intense generational obsolescence every few years) and long-term revenue-sharing obligations with Microsoft Azure under the partnership updated on October 28, 2025. Unlike traditional software giants that pocket 30%+ operating margins early, frontier labs live on an infrastructure treadmill — plowing nearly every incoming dollar back into compute and researcher compensation to avoid falling behind rivals.",
          citeIds: ["microsoft-openai-2025", "openai-structure"],
          kind: "analysis",
        },
        {
          text: "Because OpenAI remains a private PBC, outside observers cannot inspect audited GAAP profit, exact gross margin split between inference and free-tier subsidies, or precise Stargate lease commitments. Treating headline ARR press reports as equivalent to profitable GAAP cash flow is the single most common analytical mistake in AI coverage.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Token pricing economics explained",
          body: "AI models split text into 'tokens' (~¾ of an English word). Generating *output* tokens is computationally heavier than reading *input* tokens because each new word depends on every word before it — which is why output tokens typically cost 3×–5× more per million.",
          kind: "analysis",
        },
        {
          title: "Free tier as customer acquisition — and a giant bill",
          body: "Serving free ChatGPT users drives unmatched global habit and brand recall, functioning like an ultra-effective marketing funnel. Yet unlike a free web search supported by lucrative ad auctions, every free AI conversation carries a meaningful GPU compute cost.",
          kind: "analysis",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Scale, distribution, and compute alliances",
      lead: "OpenAI bet early that scaling compute and parameters unlocks emergent capabilities — and wrapped them inside the simplest possible consumer habit.",
      paragraphs: [
        {
          text: "OpenAI's core strategic moat is not a single secret algorithm — Transformer papers are public, and competitors routinely match benchmark scores within months. Instead, OpenAI's compounding advantage rests on three pillars: unmatched global consumer brand habit ('just ask ChatGPT'), massive multi-cloud and Stargate-scale compute access, and a product velocity loop that turns weekly feedback from hundreds of millions of users into sharper multimodal features.",
          citeIds: ["wiki-openai"],
          kind: "analysis",
        },
        {
          text: "Its toughest structural vulnerability is *API commoditization*. For developers swapping JSON endpoints, switching costs between OpenAI, Anthropic's Claude, Google's Gemini, and fast open-weight models (such as Mistral's) can be remarkably low — often just changing a single model string and running an automated evaluation suite. That forces OpenAI to fight relentlessly on price-per-token at the commodity tier while differentiating upward through reasoning depth, voice latency, and agentic workflows.",
          kind: "analysis",
        },
        {
          text: "OpenAI's strategic alliance evolution captures this balancing act. Early reliance on Microsoft Azure provided crucial liftoff in 2019–2023, yet hyper-growth pushed OpenAI to diversify compute supply through Stargate partnerships and the October 2025 restructuring — preserving Microsoft's valuable distribution and IP rights through 2032 while gaining corporate flexibility to raise capital globally.",
          citeIds: ["microsoft-openai-2025", "openai-structure"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Consumer moat vs. developer switching costs",
          body: "Consumers rarely abandon a daily assistant storing months of chats, memories, and Custom GPTs. Developers, however, routinely route tasks across multiple AI APIs to optimize cost, uptime, and accuracy — keeping enterprise pricing fiercely competitive.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Turning probabilistic models into reliable daily tools",
      lead: "PMs at frontier labs design around a fundamentally new material: software that is brilliant, creative, and occasionally confidently wrong.",
      paragraphs: [
        {
          text: "Classic software product management assumes deterministic outputs — clicking 'Save' always writes the exact same bytes to a database. Frontier AI is *probabilistic*: the same prompt asked twice can produce subtly different prose, brilliant insights, or plausible-sounding fabrications ('hallucinations'). OpenAI's defining product breakthrough was discovering how *streaming text*, conversational repair ('no, make it shorter'), and approachable framing turned unpredictable research outputs into something humans happily collaborated with.",
          citeIds: ["openai-chatgpt-2022"],
          kind: "analysis",
        },
        {
          text: "As expectations matured from novelty to workplace automation, PM priorities shifted sharply toward *reliability*, *latency*, and *controllability*. Reasoning models like o1 created a fascinating UX trade-off: users generally tolerate a 15-second wait if they see visible progress indicators ('Thinking…') and receive a markedly better answer on a complex math or coding problem — whereas waiting 15 seconds for a quick restaurant translation feels broken. Smart routing and clear model-picker design became core PM crafts.",
          citeIds: ["openai-o1-2024"],
          kind: "analysis",
        },
        {
          text: "Equally thorny is the *refusal calibration* problem. If safety filters are too strict, legitimate medical, creative, or cybersecurity queries trigger frustrating false refusals that drive professionals straight to rivals. If filters are too loose, the platform invites dangerous misuse and reputational fallout. Balancing helpfulness, honesty, and safety across 180+ countries and languages is an endless, high-stakes product iteration loop rather than a one-time checkbox.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "The PM lesson from ChatGPT",
          body: "Underlying capability (GPT-3.5) existed inside APIs for months before November 2022. Packaging, latency, onboarding friction, and a conversational mental model unlocked a hundredfold wider market than raw model benchmarks alone.",
          kind: "analysis",
          citeIds: ["openai-chatgpt-2022"],
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Governance, copyright, safety departures, and energy footprint",
      lead: "No AI lab draws greater scrutiny from courts, regulators, artists, former safety leaders, and competitors than OpenAI.",
      paragraphs: [
        {
          text: "The sharpest historical critique targets OpenAI's own origin story. Co-founder Elon Musk and numerous AI-ethics commentators argue that transitioning from an open 2015 nonprofit to closed weights, a multibillion-dollar Microsoft partnership, and a 2025 Public Benefit Corporation fundamentally betrays the lab's founding promise. OpenAI counters that the OpenAI Foundation retains ultimate governance control and a massive philanthropic equity stake funded specifically by commercial success.",
          citeIds: ["openai-structure", "wiki-openai"],
          kind: "reporting",
        },
        {
          text: "A second major front involves safety governance. Departures of key alignment and co-founding figures during 2024 prompted public warnings from former staff over whether commercial deadlines squeezed safety review cycles. Meanwhile, global policymakers — from the European Union to U.S. state attorneys general — examine frontier model disclosures, child-safety safeguards, and whistleblower protections closely.",
          citeIds: ["wiki-openai"],
          kind: "reporting",
        },
        {
          text: "Third, copyright litigation and data-center sustainability force OpenAI into fierce public-policy debates. Media publishers argue scraped training corpora erode journalism's ad economics; communities near mega-data-centers scrutinize electricity grids, water cooling, and carbon emissions. OpenAI points to publisher licensing deals, opt-out tools, and clean-energy sourcing commitments, though courts and regulators continue defining the legal boundaries.",
          citeIds: ["wiki-openai"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Open weights vs. closed APIs",
          body: "Critics contend closed frontier labs concentrate power and hinder independent security auditing. Defenders argue keeping the strongest weights behind APIs reduces risks of unchecked misuse while helping labs recoup massive training costs.",
          kind: "analysis",
          citeIds: ["gpt4-2023"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Defending consumer dominance while Anthropic surges in enterprise",
      lead: "OpenAI enters 2027 as the consumer AI giant — facing fierce multi-front competition from public Anthropic (ANT), Alphabet's Google DeepMind, SpaceX-backed xAI, and open-weight challengers.",
      paragraphs: [
        {
          text: "With its October 28, 2025 PBC restructuring completed and reported late-2026 annualized revenue run-rate scaling past $40B+, OpenAI retains unmatched consumer mindshare and a sprawling ecosystem of enterprise and developer integrations. Yet the industry around it has transformed dramatically: Anthropic's November 2026 Nasdaq IPO (NASDAQ: ANT) put audited frontier-AI numbers directly in front of public investors, Alphabet ships Gemini natively inside billions of Search and Android sessions on custom TPUs, and SpaceX's February 2026 acquisition of xAI merged colossal compute with aerospace scale.",
          citeIds: ["openai-structure", "microsoft-openai-2025", "wiki-openai"],
          kind: "analysis",
        },
        {
          text: "Three critical questions will define OpenAI's next decade: first, whether it can sustain pricing power on consumer subscriptions and enterprise agents as raw intelligence gets cheaper every year; second, whether Stargate-scale infrastructure delivers real capital efficiency rather than crippling overbuild; and third, whether the OpenAI Foundation can wield credible public-benefit oversight if commercial pressures intensify ahead of an eventual public listing.",
          kind: "analysis",
        },
        {
          text: "Until OpenAI files public audited financial statements, its exact GAAP profitability, inference gross margins, free-tier subsidy cost, enterprise net dollar retention, and future IPO timing remain undisclosed.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "What to watch in 2027+",
          body: "Watch for any audited financial disclosures, Stargate data-center power milestones, Microsoft's product positioning alongside its IP rights through 2032, and whether ChatGPT keeps expanding paid enterprise seats against Claude Code and Gemini.",
          kind: "analysis",
          citeIds: ["microsoft-openai-2025", "openai-structure"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Developer, enterprise, researcher & creator perspectives (contextualized)",
    note: "Summarized recurring themes from public discussions — qualitative context, not statistical surveys.",
    items: [
      {
        role: "Everyday User",
        dateContext: "2025–2026",
        summary:
          "Consumers treat ChatGPT as a default daily helper for writing, learning, voice brainstorming, and image creation, while increasingly cross-checking complex reasoning answers against Claude and Gemini.",
        citeIds: ["wiki-openai"],
      },
      {
        role: "Enterprise Buyer",
        dateContext: "2025–2026",
        summary:
          "IT and engineering leaders value broad feature velocity, zero-retention guarantees, and Microsoft Azure integration, while adopting multi-provider gateways to avoid single-vendor lock-in and negotiate token pricing.",
        citeIds: ["microsoft-openai-2025"],
      },
      {
        role: "AI Researcher",
        dateContext: "2024–2026",
        summary:
          "Academic and independent researchers admire breakthroughs like GPT-3, InstructGPT, and o1 reasoning while expressing ongoing frustration over closed weights, missing training-data disclosures, and opaque safety reviews.",
        citeIds: ["gpt4-2023", "openai-o1-2024"],
      },
      {
        role: "Creator & Publisher",
        dateContext: "2024–2026",
        summary:
          "Writers, journalists, and artists remain sharply split — some leverage AI tools for faster drafting and ideation, while many publishers pursue licensing deals or copyright litigation over web-scraped training data.",
        citeIds: ["wiki-openai"],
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
    {
      id: "vaswani-2017",
      title: "Attention Is All You Need (Transformer architecture paper)",
      publisher: "arXiv (Vaswani et al., Google)",
      url: "https://arxiv.org/abs/1706.03762",
      publishedDate: "2017-06",
      accessedDate: "2026-12-25",
      type: "Academic case study",
    },
    {
      id: "gpt3-2020",
      title: "Language Models are Few-Shot Learners (GPT-3)",
      publisher: "arXiv (Brown et al., OpenAI)",
      url: "https://arxiv.org/abs/2005.14165",
      publishedDate: "2020-05",
      accessedDate: "2026-12-25",
      type: "Academic case study",
    },
    {
      id: "instructgpt-2022",
      title: "Training language models to follow instructions with human feedback (InstructGPT / RLHF)",
      publisher: "arXiv (Ouyang et al., OpenAI)",
      url: "https://arxiv.org/abs/2203.02155",
      publishedDate: "2022-03",
      accessedDate: "2026-12-25",
      type: "Academic case study",
    },
    {
      id: "openai-chatgpt-2022",
      title: "Introducing ChatGPT",
      publisher: "OpenAI",
      url: "https://openai.com/index/introducing-chatgpt/",
      publishedDate: "2022-11-30",
      accessedDate: "2026-12-25",
      type: "Official company release",
    },
    {
      id: "gpt4-2023",
      title: "GPT-4 Technical Report",
      publisher: "arXiv (OpenAI)",
      url: "https://arxiv.org/abs/2303.08774",
      publishedDate: "2023-03",
      accessedDate: "2026-12-25",
      type: "Academic case study",
    },
    {
      id: "openai-o1-2024",
      title: "Learning to Reason with LLMs (OpenAI o1)",
      publisher: "OpenAI",
      url: "https://openai.com/index/learning-to-reason-with-llms/",
      publishedDate: "2024-09",
      accessedDate: "2026-12-25",
      type: "Official company release",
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
