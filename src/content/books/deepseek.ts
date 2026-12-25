import type { CompanyBook } from "../types";

export const deepseekBook: CompanyBook = {
  slug: "deepseek",
  name: "DeepSeek",
  editionNumber: "Story 06",
  subtitle:
    "How a Hangzhou quantitative hedge fund spun out an open-weight AI lab, stunned Wall Street with R1, and scaled into the V4 era",
  parentRelationship:
    "Originally wholly founded and self-funded in 2023 by Chinese quantitative hedge fund High-Flyer (Zhejiang High-Flyer Asset Management), led by Liang Wenfeng. In 2026, DeepSeek opened to external capital via landmark multi-billion-dollar financing rounds while Liang Wenfeng retained absolute voting control.",
  currentStatus:
    "Private · Founded 2023; raised multi-billion-dollar external rounds in 2026 (reported $50B–$59B initial Series A tier, later reported $86B–$89B valuation tier); MIT-licensed V4-Pro & V4.1-Flash line",
  founded: "May–July 2023 (formally incorporated July 17, 2023) in Hangzhou, China",
  founders: ["Liang Wenfeng (and High-Flyer core research team)"],
  headquarters: "Hangzhou, Zhejiang, China (with research offices in Beijing)",
  geographies:
    "Global developer & open-weight reach via Hugging Face, GitHub, and API access; consumer app distributed globally, subject to regional government and enterprise security bans.",
  primaryOffering:
    "MIT-licensed open-weight frontier language, reasoning, and multimodal models (DeepSeek-V2, V3, R1, V4-Pro, V4.1-Flash), low-cost inference APIs, and consumer web/mobile assistant.",
  oneMinuteSummary:
    "DeepSeek began in mid-2023 as an audacious spin-out from Liang Wenfeng's quantitative hedge fund High-Flyer, funded entirely out of trading profits and GPU clusters built before tighter U.S. chip controls bit. Operating like a compact academic research group rather than a consumer-marketing juggernaut, the Hangzhou lab shocked the global AI industry in May 2024 with DeepSeek-V2's frugal Mixture-of-Experts architecture, in December 2024 with DeepSeek-V3's $5.576M final-run compute disclosure, and on January 20, 2025 with MIT-licensed reasoning model DeepSeek-R1 — triggering a single-day tech selloff that wiped roughly $593B–$600B from Nvidia's market capitalization. By 2026, DeepSeek had expanded into the 1.6-trillion-parameter, 1M-context V4 family under MIT licensing and brought on billions in outside strategic funding while keeping founder Liang Wenfeng in tight control.",
  readingTimeMinutes: 30,
  visual: {
    orbitIndex: 6,
    orbitRadius: 30.8,
    planetSize: 1.46,
    orbitSpeed: 0.017,
    startAngle: 0.75,
    color: "#4d6bfe",
    secondaryColor: "#1e3a8a",
    tagline:
      "The quant-fund spin-out that turned open-weight efficiency into a global market shockwave.",
    regionLabel: "Global / Hangzhou HQ",
    foundingYear: 2023,
    parentNote: "High-Flyer spin-out · 2026 external capital",
  },
  flowDiagram: {
    title:
      "How DeepSeek converts algorithmic efficiency and open weights into global reach",
    caption:
      "Orbitory-created original diagram of DeepSeek's open-weight research, API, and domestic compute pipeline.",
    nodes: [
      {
        role: "Developers & Global Open Ecosystem",
        summary:
          "Independent engineers, enterprises, and cloud hosts downloading MIT-licensed weights.",
        steps: [
          "Pulls V3, R1, V4-Pro, and V4.1-Flash weights directly from Hugging Face or GitHub",
          "Self-hosts quantized or distilled checkpoints on private U.S., European, or Asian infrastructure",
          "Embeds DeepSeek APIs directly for ultra-low-cost coding, math, and reasoning loops",
        ],
      },
      {
        role: "DeepSeek Research Lab",
        summary:
          "Compact researcher-led teams pushing MoE, MLA attention, and RL-first reasoning.",
        steps: [
          "Co-designs architecture (DeepSeekMoE, MLA, CSA/HCA) alongside low-level PTX/CUDA kernels",
          "Trains base and reasoning checkpoints with minimal wasted FLOPs per benchmark point",
          "Publishes detailed technical papers and permissive MIT weights simultaneously",
        ],
      },
      {
        role: "Third-Party Inference Clouds",
        summary:
          "Western and Asian model hosts monetizing DeepSeek weights outside China.",
        steps: [
          "AWS Bedrock, Microsoft Azure, Perplexity, Fireworks, Together, and domestic clouds host weights independently",
          "Zero-data-retention Western deployments mitigate cross-border privacy concerns for enterprise buyers",
          "Intense host competition drives per-million-token pricing toward marginal electricity and silicon costs",
        ],
      },
      {
        role: "Capital & Compute Base",
        summary:
          "High-Flyer GPU reserves reinforced by 2026 multi-billion-dollar external financing.",
        steps: [
          "Legacy Nvidia A100/H800 clusters amassed prior to tighter U.S. export rules seeded V2, V3, and R1",
          "Software-hardware co-optimization stretches constrained memory bandwidth and interconnect speeds",
          "2026 Series A and follow-on capital expand cluster capacity for the 1.6T-parameter V4 era",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside DeepSeek's unusually lean financial loop",
    caption:
      "Orbitory-created original diagram contrasting DeepSeek's low-cost API revenue with High-Flyer seed capital and 2026 external equity.",
    steps: [
      {
        actor: "High-Flyer Quant Profits (2023–2025)",
        action: "Bootstrapped compute & researcher payroll",
        detail:
          "Zhejiang High-Flyer Asset Management absorbed initial GPU capital expenditure and operating losses during DeepSeek's first three years, shielding researchers from short-term VC monetization pressure.",
      },
      {
        actor: "API Customers & Enterprises",
        action: "Pay per-million-token usage fees",
        detail:
          "DeepSeek's direct API charges aggressive, thin-margin prices for input/output tokens across V3, R1, and V4 tiers. Consumer web/mobile chat remains largely free; official total revenue is undisclosed.",
      },
      {
        actor: "2026 Strategic Investors",
        action: "Injected billions in external equity",
        detail:
          "Facing skyrocketing training demands for 1.6T-parameter multimodal models, DeepSeek opened to outside investors in 2026 (reported rounds including strategic tech and institutional backers) while keeping founder voting control.",
      },
      {
        actor: "Open-Weight Redistributors",
        action: "Capture downstream hosting margin ($0 royalty)",
        detail:
          "Because weights ship under the MIT license, global cloud providers and enterprises pay DeepSeek zero licensing fees when hosting R1 or V4 internally — trading direct tolls for unmatched ecosystem ubiquity.",
      },
    ],
    definitionsNote:
      "Note: DeepSeek is privately held and publishes no audited income statement or cash-flow filing. Figures cited in technical papers (such as V3's $5.576M final training run) reflect GPU-hour rental equivalents only, not total R&D or hardware CapEx.",
  },
  timeline: [
    {
      date: "2021",
      title: "High-Flyer accumulates large Nvidia GPU clusters for quant trading",
      summary:
        "Before the generative AI boom, Liang Wenfeng's hedge fund High-Flyer invested heavily in high-density Nvidia GPU supercomputers (Fire-Flyer I and II) to run deep-learning market prediction models.",
      category: "Origin",
      citeIds: ["wiki-deepseek", "forbes-deepseek-liang"],
    },
    {
      date: "2023-07-17",
      title: "DeepSeek formally established in Hangzhou",
      summary:
        "Following spring 2023 organizational groundwork, High-Flyer spun off Hangzhou DeepSeek Artificial Intelligence Co., Ltd. to pursue artificial general intelligence independently of quantitative trading.",
      category: "Origin",
      citeIds: ["wiki-deepseek"],
    },
    {
      date: "2023-11",
      title: "DeepSeek Coder and DeepSeek LLM launch first open models",
      summary:
        "The lab released open-weight coding and general language models, signaling an immediate commitment to technical transparency and developer trust over walled consumer apps.",
      category: "Product",
      citeIds: ["deepseek-site", "wiki-deepseek"],
    },
    {
      date: "2024-05-07",
      title: "DeepSeek-V2 paper sparks China's LLM price war",
      summary:
        "Published arXiv:2405.04434 introducing Multi-head Latent Attention (MLA) and DeepSeekMoE, dramatically slashing KV-cache memory and triggering steep API price cuts across Alibaba, ByteDance, Tencent, and Baidu.",
      category: "Product",
      citeIds: ["arxiv-deepseek-v2", "wiki-deepseek"],
    },
    {
      date: "2024-12-26",
      title: "DeepSeek-V3 debuts 671B MoE with $5.576M final-run disclosure",
      summary:
        "Released technical report (arXiv:2412.19437) detailing a 671B-parameter MoE model (37B active) trained using 2.788M H800 GPU hours — estimated at $5.576M in rented compute for the final run alone, excluding prior R&D.",
      category: "Product",
      citeIds: ["arxiv-deepseek-v3"],
    },
    {
      date: "2025-01-20",
      title: "DeepSeek-R1 released under MIT license",
      summary:
        "Published arXiv:2501.12948 showing reinforcement learning could incentivize chain-of-thought reasoning comparable to OpenAI's o1, shipping full open weights and smaller distilled checkpoints under a permissive MIT license.",
      category: "Product",
      citeIds: ["arxiv-deepseek-r1"],
    },
    {
      date: "2025-01-27",
      title: "Global 'DeepSeek shock' wipes ~$593B off Nvidia in one session",
      summary:
        "As the DeepSeek app topped U.S. iOS App Store charts and engineers confirmed R1's efficiency, investors repriced AI infrastructure assumptions — triggering a historic single-day equity drop across semiconductor stocks.",
      category: "Market",
      citeIds: ["reuters-deepseek-shock", "wiki-deepseek"],
    },
    {
      date: "2025-02",
      title: "Government restrictions spread alongside Western cloud hosting",
      summary:
        "Multiple governments and public agencies restricted the official DeepSeek consumer app over data-sovereignty concerns, even as U.S. and European cloud vendors rushed to host self-contained R1 weights locally.",
      category: "Regulation & Labor",
      citeIds: ["wiki-deepseek", "reuters-deepseek-shock"],
    },
    {
      date: "2026-04-24",
      title: "DeepSeek-V4 preview introduces 1.6T architecture and 1M context",
      summary:
        "DeepSeek previewed its next-generation V4 architecture featuring a 1.6-trillion-parameter sparse MoE (roughly 49B active per token), hybrid CSA+HCA attention, and a native 1-million-token context window.",
      category: "Product",
      citeIds: ["hf-deepseek-v4", "deepseek-site"],
    },
    {
      date: "2026-07-31",
      title: "DeepSeek-V4-Flash ships open weights",
      summary:
        "Delivered a faster, high-throughput tier of the V4 family optimized for low-latency coding, agentic loops, and high-volume enterprise pipelines under MIT licensing.",
      category: "Product",
      citeIds: ["deepseek-site", "hf-deepseek-v4"],
    },
    {
      date: "2026-08-13",
      title: "DeepSeek-V4-Pro reaches general availability",
      summary:
        "Rolled out build 0813 across API, web, and mobile platforms with expanded output length (up to 384K tokens on supported tiers) and open-weight downloads on Hugging Face.",
      category: "Product",
      citeIds: ["hf-deepseek-v4", "deepseek-site"],
    },
    {
      date: "2026-09",
      title: "V4.1 Flash wave & historic external Series A capital transition",
      summary:
        "Followed V4-Pro with V4.1-Flash multimodal iterations (including late-2026 builds like V4.1-Flash-1214) while transitioning away from pure hedge-fund self-funding with multi-billion-dollar external rounds (later closing through October 2026 at reported $50B–$89B valuation tiers).",
      category: "Funding & Listing",
      citeIds: ["scmp-deepseek-funding", "deepseek-site"],
    },
  ],
  growthSeries: {
    title: "Reported private valuation milestones (2023–2026)",
    subtitle:
      "Self-funded under High-Flyer until 2026 external rounds — revenue remains undisclosed",
    currency: "USD billion",
    unit: "billion",
    periodNote:
      "Approximate reported valuation tiers across DeepSeek's 2026 external financing transition. Years 2023–2025 had no priced external equity round and are marked 0 only to keep the chart strictly non-negative — they do NOT imply zero enterprise value.",
    sourceNote:
      "Compiled from press reports (SCMP, Reuters, Forbes, financial press) on DeepSeek's 2026 financing. DeepSeek does not disclose audited revenue, ARR, or net income.",
    citeIds: ["scmp-deepseek-funding", "forbes-deepseek-liang", "wiki-deepseek"],
    primaryLabel: "Reported private valuation (USD billion, upper/lower midpoint)",
    primaryPoints: [
      { period: "2023 (self-funded)", value: 0 },
      { period: "2024 (self-funded)", value: 0 },
      { period: "2025 (self-funded)", value: 0 },
      { period: "2026 Series A", value: 55 },
      { period: "Late 2026 tier", value: 87 },
    ],
    caveat:
      "Private valuation reports vary across news outlets ($50B–$59B initial Series A tier; $86B–$89B later-2026 reported tier). Do not conflate reported private equity valuation with revenue or profit. Exact external investor equity stakes and revenue figures remain undisclosed.",
  },
  strategicBets: [
    {
      title: "Pure hedge-fund self-funding for the first three years",
      when: "2023–2025",
      bet: "Refuse outside venture capital and rely on High-Flyer's trading profits and pre-bought GPU clusters so researchers could chase foundational architecture breakthroughs without quarterly product KPIs.",
      whyItMadeSense:
        "Most Chinese AI peers raised vast VC war chests tied to rapid consumer user growth and near-term commercial narratives. Being self-funded gave Liang Wenfeng total freedom to bet on high-risk RL reasoning and efficiency research before worrying about monetization.",
      outcome:
        "Produced V2, V3, and R1 — arguably the highest research-impact-per-dollar output in modern AI history — turning DeepSeek into a household global name without spending on marketing blitzes.",
      tradeoff:
        "By 2026, scaling to 1.6T-parameter multimodal models and serving surging global demand pushed compute needs beyond a single hedge fund's balance sheet, forcing a pivot to multi-billion-dollar external financing.",
      analysisLabel: "Observed outcome",
      citeIds: ["forbes-deepseek-liang", "scmp-deepseek-funding"],
    },
    {
      title: "Architecture-level frugality under chip export controls",
      when: "2024–2026",
      bet: "Treat constrained H800 interconnect bandwidth and memory limits as a forcing function for mathematical and systems innovation — inventing MLA attention, FP8 mixed-precision training, DualPipe parallelism, and auxiliary-loss-free MoE balancing.",
      whyItMadeSense:
        "When U.S. export rules blocked unrestricted access to flagship H100/Blackwell clusters, brute-force scaling became harder. Squeezing every drop of utilization out of available silicon was both an existential necessity and a lasting cost moat.",
      outcome:
        "V3's $5.576M final-run compute disclosure and V2's steep inference cost reductions broke competitors' pricing floors and redefined global standards for frontier-model efficiency.",
      tradeoff:
        "DeepSeek's reliance on constrained hardware remains a structural ceiling whenever rivals assemble gigawatt-scale next-generation training campuses with native FP4/Blackwell interconnects.",
      analysisLabel: "Observed outcome",
      citeIds: ["arxiv-deepseek-v2", "arxiv-deepseek-v3"],
    },
    {
      title: "Shipping frontier reasoning under a permissive MIT license",
      when: "January 2025",
      bet: "Release both the 671B DeepSeek-R1 weights and smaller distilled versions under an unrestrictive MIT license — allowing any competitor, cloud vendor, or enterprise on earth to inspect, modify, and monetize them freely.",
      whyItMadeSense:
        "Closed-source Chinese APIs faced deep adoption friction from U.S. and European enterprises worried about cross-border data flows. MIT licensing instantly dissolved that barrier for local self-hosting, buying unmatched mindshare and academic prestige.",
      outcome:
        "Global cloud vendors (AWS, Azure, GCP partners, and specialized inference hosts) embedded R1 within days, cementing DeepSeek as the reference open-weight reasoning brand across 2025 and into V4.",
      tradeoff:
        "Zero licensing royalties leave billions of dollars of downstream hosting revenue on the table, forcing DeepSeek to monetize primarily through thin-margin direct APIs and strategic scale.",
      analysisLabel: "Mixed outcome",
      citeIds: ["arxiv-deepseek-r1", "hf-deepseek-v4"],
    },
    {
      title: "Skipping the 'R2' marketing hype to unify behind V4",
      when: "2025–2026",
      bet: "Hold back an anticipated standalone 'R2' successor when internal quality bars were not met, folding reasoning, 1M-token context, and multimodal capabilities into the 1.6T V4 / V4.1 family.",
      whyItMadeSense:
        "Early R1 excitement created intense pressure to ship a quick follow-up. Liang Wenfeng historically prioritizes substantive architectural leaps over calendar-driven press cycles.",
      outcome:
        "V4-Pro and V4.1-Flash delivered substantial context-window (1M tokens) and multimodal upgrades under MIT licensing while preserving developer trust in DeepSeek's technical rigor.",
      tradeoff:
        "Delays between major flagship waves gave fast-moving proprietary rivals and competing open-weight labs room to reclaim coding and agentic benchmarks throughout parts of 2025–2026.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["hf-deepseek-v4", "deepseek-site"],
    },
    {
      title: "Hiring young top domestic talent over Silicon Valley poaching",
      when: "2023–2026",
      bet: "Build teams primarily around recent PhD graduates, Olympiad medalists, and top engineers inside Chinese universities rather than expensive Western-lab veterans, organizing around flat curiosity-driven squads.",
      whyItMadeSense:
        "Liang Wenfeng argued that the largest breakthroughs often come from teams unburdened by legacy habits — and domestic recruitment avoided geopolitical friction while fostering fierce systems craftsmanship.",
      outcome:
        "Produced remarkably cohesive low-level systems and RL research teams capable of matching multi-billion-dollar Western labs with a fraction of their headcount.",
      tradeoff:
        "By 2026, intense domestic poaching and global fame forced DeepSeek into an expensive talent retention and hiring boom alongside its external capital raises.",
      analysisLabel: "Mixed outcome",
      citeIds: ["forbes-deepseek-liang", "scmp-deepseek-funding"],
    },
  ],
  criticisms: [
    {
      theme: "Misunderstood '$5.576M training cost' narrative",
      period: "Both",
      summary:
        "Headline commentary widely claimed DeepSeek built a rival to ChatGPT for just under $6M total. Analysts and hardware executives pointed out that DeepSeek's own paper carefully scoped $5.576M to the final H800 training run only — excluding prior failed experiments, architecture ablations, synthetic data generation, researcher salaries, and High-Flyer's full GPU CapEx (estimated by some observers in the hundreds of millions to over $1B).",
      companyResponse:
        "DeepSeek's technical report itself explicitly added the footnote clarifying that the figure accounts strictly for official GPU hours of the final training run, omitting prior research and ablation costs.",
      citeIds: ["arxiv-deepseek-v3", "reuters-deepseek-shock"],
    },
    {
      theme: "Data sovereignty, telemetry & government bans",
      period: "Ongoing",
      summary:
        "Because DeepSeek's hosted consumer app and API process queries in China under Chinese law, regulators and enterprise CISOs in the United States, Australia, Italy, South Korea, and other jurisdictions blocked or warned against sending sensitive corporate or government data to DeepSeek's first-party endpoints.",
      companyResponse:
        "DeepSeek publishes its privacy policy openly and emphasizes that its permissive MIT-licensed open weights allow global organizations to self-host entirely offline or inside domestic sovereign clouds with zero connection to Hangzhou servers.",
      citeIds: ["wiki-deepseek", "deepseek-site"],
    },
    {
      theme: "Built-in ideological guardrails & sensitive-topic censorship",
      period: "Ongoing",
      summary:
        "Users and independent evaluators documented that DeepSeek's hosted assistant refuses or heavily sanitizes queries touching politically sensitive Chinese topics, raising concerns about neutrality for international research and education. Even base weights show subtle post-training refusal tendencies on certain geopolitical prompts.",
      companyResponse:
        "DeepSeek operates its consumer platform in compliance with domestic Chinese regulatory rules on generative AI services, while open-weight researchers can inspect, fine-tune, or post-train released checkpoints locally.",
      citeIds: ["wiki-deepseek", "reuters-deepseek-shock"],
    },
    {
      theme: "Distillation allegations & export-control scrutiny",
      period: "Both",
      summary:
        "Following R1's debut, competing frontier labs and U.S. policymakers questioned whether DeepSeek relied in part on outputs generated by Western proprietary models (distillation) and scrutinized how High-Flyer accessed restricted compute clusters via overseas clouds or pre-embargo hardware inventories.",
      companyResponse:
        "DeepSeek's published papers document pure reinforcement learning (R1-Zero) and H800-based engineering methods; detailed internal data-sourcing inventories and non-public hardware procurement records remain undisclosed.",
      citeIds: ["arxiv-deepseek-r1", "reuters-deepseek-shock"],
    },
  ],
  metricsChapter: [
    {
      term: "Final-Run Training Compute Cost",
      shortLabel: "V3 Final Run",
      plainDefinition:
        "Direct GPU-hour cost of executing the single final training job of a frontier model, valued at illustrative cloud rental rates.",
      formula: "Total GPU Hours × Illustrative Hourly GPU Rental Rate",
      workedExample:
        "Illustrative math matching V3's paper: 2.788M H800 GPU hours × $2.00/hour = $5.576M (excludes prior R&D, failed runs, salaries, and cluster CapEx).",
      decisionUse:
        "Measures algorithmic efficiency of a finished recipe — NOT the total capital required to run a frontier AI lab.",
      caveat:
        "Frequently misquoted in media headlines as 'total R&D cost.' Comparing one lab's final-run rental figure to another lab's total annual cash burn mixes apples and oranges.",
      companyObservedValue: "$5.576M (2.788M H800 GPU-hrs)",
      companyObservedPeriod: "DeepSeek-V3 final run (Dec 2024)",
      valueStatus: "Disclosed",
      citeIds: ["arxiv-deepseek-v3"],
    },
    {
      term: "Active vs. Total Parameters (MoE)",
      shortLabel: "Sparsity Ratio",
      plainDefinition:
        "In a Mixture-of-Experts model, total parameters determine memory footprint and knowledge capacity, while active parameters per token govern inference FLOPs and latency.",
      formula: "Activation Ratio = Active Parameters per Token ÷ Total Parameters",
      workedExample:
        "Illustrative: DeepSeek-V3 activates 37B of 671B total parameters (~5.5%); DeepSeek-V4-Pro activates ~49B of 1.6T total parameters (~3.1%).",
      decisionUse:
        "Guides cloud deployment sizing, throughput economics, and per-token API pricing ceilings.",
      caveat:
        "Low active parameter counts lower compute per token, yet high total parameters still demand substantial HBM/VRAM memory across multiple GPUs to hold the weights.",
      companyObservedValue: "V3: 37B / 671B · V4-Pro: ~49B / 1.6T",
      companyObservedPeriod: "2024–2026 technical cards",
      valueStatus: "Disclosed",
      citeIds: ["arxiv-deepseek-v3", "hf-deepseek-v4"],
    },
    {
      term: "KV-Cache Memory Compression (MLA)",
      shortLabel: "KV Efficiency",
      plainDefinition:
        "Multi-head Latent Attention compresses the key-value cache stored in GPU memory during long conversations, dramatically cutting serving cost per concurrent user.",
      formula: "Savings % = 1 − (Compressed Latent Cache Size ÷ Standard MHA Cache Size)",
      workedExample:
        "If an engineering team serves 100 concurrent 100K-token coding sessions, compressing KV cache sharply reduces how many GPUs stay tied up simply holding memory.",
      decisionUse:
        "Explains how DeepSeek could price API tokens far below Western incumbents while staying operationally viable.",
      caveat:
        "Exact real-world margin gain depends on prompt-caching hit rates, sequence length distribution, and hardware interconnect topology.",
      companyObservedValue: "Core V2/V3/V4 architecture pillar",
      companyObservedPeriod: "2024–2026",
      valueStatus: "Disclosed",
      citeIds: ["arxiv-deepseek-v2", "arxiv-deepseek-v3"],
    },
    {
      term: "Native Context Window",
      shortLabel: "Context Length",
      plainDefinition:
        "Maximum number of input tokens (code, documents, images, logs) a model can attend to within a single prompt pass.",
      formula: "Reported directly in tokens (1 token ≈ 0.75 English words)",
      workedExample:
        "A 1,000,000-token window fits roughly an entire mid-sized software monorepo or several hundred pages of financial filings in one request.",
      decisionUse:
        "Determines suitability for repository-wide refactoring, legal due diligence, and multi-document synthesis.",
      caveat:
        "Advertised maximum length does not guarantee uniform recall accuracy at the very middle of maximally stuffed prompts.",
      companyObservedValue: "1,000,000 tokens (V4-Pro)",
      companyObservedPeriod: "Aug 2026",
      valueStatus: "Disclosed",
      citeIds: ["hf-deepseek-v4"],
    },
    {
      term: "Reported Private Valuation",
      shortLabel: "Equity Valuation",
      plainDefinition:
        "Implied company equity value reported in financial press around private funding rounds.",
      formula: "Round Price per Share × Fully Diluted Share Count",
      workedExample:
        "Reports placed DeepSeek's initial 2026 Series A in the ~$50B–$59B tier before subsequent 2026 capital reportedly pushed it toward $86B–$89B.",
      decisionUse:
        "Signals investor conviction in frontier Chinese AI leadership and strategic scarcity value.",
      caveat:
        "Private financing headlines lack audited SEC-style disclosures and often bundle different share classes or committed tranches.",
      companyObservedValue: "$50B–$59B Series A · ~$86B–$89B late-2026 tier (reported)",
      companyObservedPeriod: "2026 press reports",
      valueStatus: "Calculated",
      citeIds: ["scmp-deepseek-funding"],
    },
    {
      term: "Annual Revenue / API ARR",
      shortLabel: "Annual Revenue",
      plainDefinition:
        "Total recognized yearly sales from API tokens, enterprise agreements, and any paid consumer plans.",
      formula: "Recognized API Revenue + Enterprise Contracts + Subscriptions",
      workedExample:
        "Not publicly disclosed; third-party analysts note high global API volume but very low per-token pricing compared with closed U.S. labs.",
      decisionUse:
        "Required to evaluate whether open-weight halo effects convert into durable direct cash flow.",
      caveat:
        "Because weights are MIT-licensed and free to self-host, massive developer usage does not translate linearly into DeepSeek top-line revenue.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Private company",
      valueStatus: "Not disclosed",
    },
    {
      term: "Total R&D & GPU Cluster CapEx",
      shortLabel: "Full Lab Spend",
      plainDefinition:
        "Aggregate spending on all GPU purchases, power, data center leases, unsuccessful training runs, and engineering payroll.",
      formula: "Hardware CapEx + Cloud Rentals + Salaries + Failed Experiments",
      workedExample:
        "Not disclosed; widely recognized as orders of magnitude higher than V3's $5.576M single final-run compute line item.",
      decisionUse:
        "Needed to measure true return on invested capital versus Silicon Valley frontier labs.",
      caveat:
        "Conflating High-Flyer's legacy quant hardware with DeepSeek's incremental spend obscures clean standalone accounting.",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Private company",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "intro",
      number: "01",
      title: "The Shot Heard Around Silicon Valley",
      eyebrow: "Opening Portrait",
      lead: "Few companies in technology history have repriced an entire global asset class with a single GitHub drop and an arXiv PDF.",
      paragraphs: [
        {
          text: "On January 20, 2025 — the exact morning Washington inaugurated a new presidential administration — a relatively understated research lab in Hangzhou, China quietly posted open weights for a reasoning model called DeepSeek-R1 under a permissive MIT license. Within seven days, the companion mobile app shot past ChatGPT atop the U.S. App Store, software engineers around the globe were running distilled R1 checkpoints locally on laptops, and panic rippled through New York trading desks. On January 27, 2025, Nvidia suffered the largest single-day market-capitalization drop in U.S. equity history, shedding roughly $593 billion as investors suddenly questioned whether frontier artificial intelligence truly required endless tens of billions in GPU clusters.",
          citeIds: ["arxiv-deepseek-r1", "reuters-deepseek-shock"],
          kind: "reporting",
        },
        {
          text: "The deeper surprise was who built it. DeepSeek was not a flagship division of Alibaba, ByteDance, or Tencent, nor was it a Silicon Valley unicorn swollen with $10 billion of venture capital. It was the self-funded spin-out of High-Flyer, a quantitative hedge fund run by a fiercely private Zhejiang University alumnus named Liang Wenfeng. While Western labs raced to sign consumer partnerships, hire lobbyists, and pitch multi-trillion-dollar infrastructure dreams, Liang treated DeepSeek like a monastic systems-and-math studio obsessed with a single question: how far can pure algorithmic elegance stretch constrained silicon?",
          citeIds: ["forbes-deepseek-liang", "wiki-deepseek"],
          kind: "reporting",
        },
        {
          text: "By late 2026, the lab's silhouette had matured dramatically without losing that contrarian DNA. After deliberately resisting rushed 'R2' hype, DeepSeek shipped the 1.6-trillion-parameter, 1-million-context V4 architecture across mid-2026 under the same MIT license — and simultaneously ended three years of pure self-funding by raising billions in external strategic capital at valuations reportedly climbing into the $50B–$89B tier. Studying DeepSeek is essential for anyone trying to understand modern AI economics, because it permanently punctured the myth that capital alone defines the frontier.",
          citeIds: ["hf-deepseek-v4", "scmp-deepseek-funding"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Key distinction: private transparency vs. technical openness",
          body: "DeepSeek is extraordinarily transparent about model architecture, weights, and training recipes — yet completely opaque about revenue, profits, total cluster CapEx, and internal data inventories. Never mistake open weights for audited corporate disclosure.",
          kind: "unknown",
        },
        {
          title: "At a glance (December 2026)",
          body: "HQ: Hangzhou, China · Founded: July 2023 (High-Flyer spin-out) · Founder: Liang Wenfeng · Flagships: V3 (671B), R1 (MIT reasoning), V4-Pro (1.6T, 1M context), V4.1-Flash · Funding: Self-funded 2023–2025; external 2026 rounds reported at $50B–$89B valuation tier.",
          kind: "reporting",
          citeIds: ["hf-deepseek-v4", "scmp-deepseek-funding"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      title: "High-Flyer and the Quant-Fund Incubator",
      eyebrow: "Founding Story",
      lead: "DeepSeek's secret weapon was forged years before ChatGPT existed — inside a quantitative trading firm that treated GPUs as alpha engines.",
      paragraphs: [
        {
          text: "Liang Wenfeng, born in Guangdong province in 1985, studied electronic information engineering and computer vision at Zhejiang University before turning his attention to algorithmic finance in the aftermath of the 2008 global financial crisis. In 2015, he co-founded High-Flyer (Zhejiang High-Flyer Asset Management), betting early that deep neural networks could uncover subtle price patterns missed by traditional statistical arbitrage. As assets under management surged past tens of billions of yuan, High-Flyer made an unusual capital-allocation decision: instead of distributing every dollar of trading fees, it built massive in-house Nvidia GPU clusters known as Fire-Flyer I and Fire-Flyer II.",
          citeIds: ["forbes-deepseek-liang", "wiki-deepseek"],
          kind: "reporting",
        },
        {
          text: "That timing proved extraordinarily fortunate. Between 2019 and 2021 — well before OpenAI's ChatGPT triggered a global GPU gold rush and before Washington tightened advanced-chip export restrictions — High-Flyer accumulated roughly ten thousand Nvidia A100-class accelerators, paired with custom high-speed storage and distributed-training software engineered from scratch by its quant systems team. When large language models crossed an obvious capability threshold in early 2023, Liang did not need to pitch skeptical venture partners for server leases. He already owned a supercomputer and a seasoned team fluent in squeezing maximal throughput from every watt and interconnect link.",
          citeIds: ["wiki-deepseek", "forbes-deepseek-liang"],
          kind: "reporting",
        },
        {
          text: "In spring and summer 2023 — formally registering Hangzhou DeepSeek Artificial Intelligence Co., Ltd. on July 17, 2023 — Liang announced that High-Flyer would channel research profits into a standalone lab dedicated to artificial general intelligence. In rare Chinese-language interviews, he dismissed the notion that Chinese labs could only follow Western giants as fast-followers building consumer wrappers. Instead, he argued that open foundational innovation and ruthless engineering curiosity were the only durable moats. DeepSeek's early hiring leaned heavily on brilliant young domestic PhDs, math Olympiad standouts, and university researchers given generous autonomy and virtually no commercial sales distraction.",
          citeIds: ["wiki-deepseek", "forbes-deepseek-liang"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Why quant culture fits LLM research",
          body: "Quantitative hedge funds already live on distributed numerical optimization, noisy real-world evaluation, zero tolerance for wasted latency, and small ultra-dense engineering squads. DeepSeek transplanted that culture directly into Transformer pre-training.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      title: "From Price-War Disruptor to 1.6T Frontier Contender",
      eyebrow: "Chronicle (2023–2026)",
      lead: "Across thirty-six breathless months, DeepSeek moved from niche coder releases to reshaping global semiconductor markets and raising one of China's largest private AI rounds.",
      paragraphs: [
        {
          text: "DeepSeek's first public releases in late 2023 — DeepSeek Coder and DeepSeek LLM — drew respectful nods from researchers without alarming Western incumbents. The first unmistakable earthquake arrived on May 7, 2024, with DeepSeek-V2 (arXiv:2405.04434). By pairing sparse Mixture-of-Experts routing with Multi-head Latent Attention (MLA), V2 slashed inference memory dramatically and allowed DeepSeek to cut API prices to roughly one yuan per million input tokens. Within weeks, Chinese cloud giants including Alibaba, ByteDance, Tencent, and Baidu scrambled to slash their own LLM pricing by 90% or more — turning 'the Pinduoduo of AI' into an instant domestic nickname.",
          citeIds: ["arxiv-deepseek-v2", "wiki-deepseek"],
          kind: "reporting",
        },
        {
          text: "Then came a breathtaking one-two punch during the winter of 2024–2025. On December 26, 2024, DeepSeek-V3 arrived as a 671B-parameter MoE (37B active) rivaling top closed frontier models on coding and math — accompanied by an unusually candid technical report estimating the final training run at 2.788 million H800 GPU hours (~$5.576M at $2/hour). Less than four weeks later, on January 20, 2025, DeepSeek-R1 landed under the MIT license, showing that large-scale reinforcement learning could elicit spontaneous self-verification and deep chain-of-thought reasoning comparable to OpenAI's o1. A week later, equity markets around the world suffered the 'DeepSeek shock.'",
          citeIds: ["arxiv-deepseek-v3", "arxiv-deepseek-r1", "reuters-deepseek-shock"],
          kind: "reporting",
        },
        {
          text: "Expectations for an immediate 'R2' release ran fever-hot throughout 2025, yet Liang Wenfeng refused to rush a half-baked sequel out the door. Instead, the team quietly deepened its architectural roadmap — unveiling the V4 preview on April 24, 2026 with a staggering 1.6 trillion total parameters (~49B active per token), hybrid CSA+HCA attention, and native 1-million-token context. DeepSeek-V4-Flash followed on July 31, 2026, V4-Pro (build 0813) reached general availability on August 13, 2026, and V4.1-Flash multimodal iterations carried momentum through December 2026. Parallel to that technical climb, 2026 marked a structural turning point: DeepSeek broke its three-year self-funding streak, opening its cap table to billions in outside capital from major Chinese tech and institutional backers across rounds culminating in late 2026.",
          citeIds: ["hf-deepseek-v4", "scmp-deepseek-funding", "deepseek-site"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Timeline check: V4 vs. rumored R2",
          body: "Throughout 2025–2026, online rumor mills repeatedly predicted an imminent DeepSeek-R2 release date. In reality, DeepSeek prioritized unifying long-context, multimodal, and reasoning capabilities inside the MIT-licensed V4 and V4.1-Flash family.",
          kind: "reporting",
          citeIds: ["hf-deepseek-v4", "deepseek-site"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      title: "Inside the Architecture: MoE, MLA, RL, and MIT Openness",
      eyebrow: "Technical & Product Deep Dive",
      lead: "DeepSeek didn't beat physics — it read the memory hierarchy better than almost anyone else.",
      paragraphs: [
        {
          text: "Modern large language models hit two brutal walls: training interconnect bottlenecks and inference KV-cache memory explosion. DeepSeek systematically attacked both. Its signature innovation, Multi-head Latent Attention (MLA), projects attention keys and values into a dramatically smaller low-rank latent vector before caching them — cutting GPU memory overhead drastically while matching or outperforming standard multi-head attention. Paired with DeepSeekMoE (splitting networks into finer-grained routed experts plus always-on shared experts) and auxiliary-loss-free load balancing, V3 could store 671B parameters of knowledge while firing only 37B parameters per generated token.",
          citeIds: ["arxiv-deepseek-v2", "arxiv-deepseek-v3"],
          kind: "disclosed",
        },
        {
          text: "Just as crucial was DeepSeek's willingness to drop below high-level PyTorch abstractions. Faced with Nvidia H800 GPUs whose chip-to-chip NVLink bandwidth was deliberately throttled relative to H100s under U.S. export rules, engineers implemented custom FP8 mixed-precision training pipelines, DualPipe bidirectional computation-communication overlap, and hand-tuned low-level communication kernels (PTX optimizations) that dedicated just enough Streaming Multiprocessors to saturate links without stalling matrix multiplications. The lab then open-sourced key infrastructure repositories alongside its model weights — turning engineering survival tactics into global community standards.",
          citeIds: ["arxiv-deepseek-v3", "deepseek-site"],
          kind: "disclosed",
        },
        {
          text: "With R1, DeepSeek shifted the spotlight from pre-training to post-training reasoning. Using Group Relative Policy Optimization (GRPO) — a lean RL algorithm that eliminates the heavy separate critic network required by classic PPO — the team first trained R1-Zero with pure rule-based outcome rewards on math and coding tasks. Remarkable behaviors emerged organically: extended thinking traces, self-correction ('wait, let me double-check that step'), and dynamic allocation of reasoning length. The final R1 pipeline added small cold-start curated data for readability, and distilled R1's reasoning style into compact open models ranging down to 1.5B–70B parameters so startups could run capable reasoning locally.",
          citeIds: ["arxiv-deepseek-r1"],
          kind: "disclosed",
        },
        {
          text: "In 2026, V4-Pro scaled the same philosophy dramatically: 1.6 trillion total parameters with roughly 49B active per token, hybrid CSA+HCA attention engineered for a native 1-million-token context window, expanded output lengths up to 384K tokens on supported API tiers, and native multimodal variants inside the V4.1-Flash line. Product-wise, however, DeepSeek remains starkly minimalist compared with OpenAI or Anthropic: clean web and mobile apps, a straightforward OpenAI-compatible API, and zero bloated consumer-social gimmicks — betting that best-in-class intelligence at rock-bottom cost speaks louder than glossy marketing.",
          citeIds: ["hf-deepseek-v4", "deepseek-site"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Open weights vs. open source",
          body: "DeepSeek releases full model weights and architecture papers under the permissive MIT license, enabling free commercial use and distillation. It does NOT release full pre-training datasets or reproducible data-filtering code — placing it in the 'open-weight' category rather than fully reproducible open science.",
          kind: "analysis",
          citeIds: ["arxiv-deepseek-r1", "hf-deepseek-v4"],
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      title: "The Economics of Selling Frontier Tokens Near Cost",
      eyebrow: "Business Model & Numbers",
      lead: "DeepSeek compressed the industry's entire pricing curve — while keeping its own income statement locked inside a black box.",
      paragraphs: [
        {
          text: "For two years following ChatGPT's launch, frontier AI labs operated on a seductive assumption: proprietary model weights would function like classic software monopolies, allowing labs to charge $15–$75 per million output tokens while gross margins settled comfortably above 70%. DeepSeek blew a hole through that spreadsheet. By pricing V3 and R1 API calls at a tiny fraction of Western equivalents — sometimes 90%+ cheaper for comparable coding and reasoning benchmarks — DeepSeek turned high-end intelligence into a near-commodity input almost overnight. Enterprise buyers instantly gained devastating leverage in negotiations with closed U.S. incumbents.",
          citeIds: ["arxiv-deepseek-v3", "reuters-deepseek-shock"],
          kind: "analysis",
        },
        {
          text: "How could a private lab afford such brutal pricing? First, lower per-token serving cost via MLA cache compression, extreme MoE sparsity, and aggressive context-prefix caching genuinely shrink inference COGS. Second, High-Flyer absorbed years of foundational R&D and GPU CapEx without demanding early VC markups or high gross-margin narratives. Third, running a lean research-focused organization without sprawling global sales forces, massive brand-marketing budgets, or heavy enterprise account armies kept fixed overhead unusually low compared to San Francisco peers employing thousands.",
          citeIds: ["arxiv-deepseek-v2", "forbes-deepseek-liang"],
          kind: "analysis",
        },
        {
          text: "Yet the headline '$5.576M model' trope deserves rigorous dismantling. DeepSeek's own V3 technical report explicitly noted that 2.788 million H800 GPU hours (~$5.576M at an illustrative $2/hour rental rate) covered only the single official final training run — excluding earlier architecture ablations, failed checkpoints, synthetic data pipelines, storage, power, researcher compensation, and the massive upfront purchase price of its underlying GPU fleet. Semiconductor analysts estimated the true all-in capital commitment behind High-Flyer and DeepSeek's infrastructure in the hundreds of millions to well over a billion dollars even before 2026's V4 expansion.",
          citeIds: ["arxiv-deepseek-v3", "reuters-deepseek-shock"],
          kind: "reporting",
        },
        {
          text: "Which brings us to 2026's pivotal financing shift. As training moved to 1.6-trillion-parameter multimodal clusters and global adoption strained inference capacity, pure hedge-fund self-funding reached its practical ceiling. DeepSeek opened to billions in external equity across 2026 (reported initial Series A tier of $50B–$59B, climbing toward $86B–$89B later in the year) while preserving Liang Wenfeng's voting control. Exact annual API revenue, gross margin by model tier, and operating profitability remain completely undisclosed — a critical caveat when comparing DeepSeek against audited public peers like Anthropic (NASDAQ: ANT).",
          citeIds: ["scmp-deepseek-funding"],
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Jevons Paradox and Nvidia's rebound",
          body: "When R1 slashed intelligence costs, bears feared GPU demand would collapse. Bulls countered with Jevons Paradox: drastically cheaper reasoning triggers exponentially more agentic token loops (coding agents, deep research, multi-step verification), potentially increasing total global compute demand over time.",
          kind: "analysis",
          citeIds: ["reuters-deepseek-shock"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      title: "Geopolitics, Compute Constraints, and the Open-Weight Gambit",
      eyebrow: "Competitive Strategy",
      lead: "DeepSeek proved that software openness can bypass physical borders faster than regulators can draft rules.",
      paragraphs: [
        {
          text: "No major AI lab operates at a stranger geopolitical crossroads than DeepSeek. U.S. export controls were explicitly engineered to slow Chinese frontier AI progress by denying access to cutting-edge American silicon. Yet constraints rarely freeze smart engineers; they redirect effort toward efficiency. Unable to simply double cluster sizes with unfettered Blackwell allocations, DeepSeek turned low-level optimization, sparse routing, FP8 arithmetic, and RL post-training into a national and global competitive advantage — closing benchmark gaps far faster than most Washington policy analysts modeled.",
          citeIds: ["reuters-deepseek-shock", "arxiv-deepseek-v3"],
          kind: "analysis",
        },
        {
          text: "The MIT license acted as a geopolitical masterstroke. Had DeepSeek kept R1 and V4 closed behind Hangzhou API endpoints, U.S. Fortune 500 buyers and European banks would have shunned them immediately on data-residency grounds. By publishing complete weights free of restrictive viral clauses, DeepSeek allowed American and European clouds — from AWS and Microsoft to specialized hosts — to run R1 and V4 locally on Western servers with zero traffic returning to China. Within days of R1's launch, the model was simultaneously banned inside certain federal agencies and enthusiastically served on U.S. hyperscaler marketplaces.",
          citeIds: ["arxiv-deepseek-r1", "wiki-deepseek"],
          kind: "reporting",
        },
        {
          text: "At home, DeepSeek's rise upended China's tech hierarchy. Tech giants that once treated startups as acquisition fodder suddenly found themselves adopting DeepSeek checkpoints inside flagship cloud suites, enterprise assistants, and even competing consumer apps. Meanwhile, its 2026 external capital transition — reportedly attracting strategic Chinese tech leaders and state-aligned institutional pools — signaled that DeepSeek is no longer merely a renegade hedge-fund side quest, but a cornerstone pillar of China's broader AI sovereignty strategy, sitting squarely alongside Alibaba Qwen, ByteDance, and domestic chip ecosystems.",
          citeIds: ["scmp-deepseek-funding", "wiki-deepseek"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Founder control in the 2026 rounds",
          body: "Reporting on DeepSeek's 2026 financing emphasizes that Liang Wenfeng engineered voting rights to preserve tight technical autonomy — resisting the commercial bloat and quarterly hype cycles that often derail research labs after taking giant corporate checks.",
          kind: "reporting",
          citeIds: ["scmp-deepseek-funding"],
        },
      ],
    },
    pmAnalysis: {
      id: "pmAnalysis",
      number: "08",
      title: "Product & Strategy Lessons: Ruthless Scope as a Moat",
      eyebrow: "Orbitory PM Analysis",
      lead: "For product builders, DeepSeek is a masterclass in refusing to compete on your rivals' strengths.",
      paragraphs: [
        {
          text: "Lesson one: strip the roadmap to the single compounding lever. While rivals built sprawling product matrices — voice avatars, enterprise sales suites, custom browsers, video studios, marketplace ecosystems — DeepSeek poured nearly every unit of attention into model capability per FLOP. A clean chat window and an OpenAI-compatible REST endpoint removed switching friction in ten minutes. Developers did not adopt DeepSeek because of onboarding polish; they adopted it because changing two lines of `base_url` and `api_key` dropped their inference bill by an order of magnitude.",
          kind: "analysis",
        },
        {
          text: "Lesson two: transparency itself is a distribution engine. Publishing readable, genuinely insightful technical reports alongside open weights recruited the global ML community as DeepSeek's unpaid marketing department. Every graduate student reproducing MLA, every YouTuber explaining GRPO, and every startup running a distilled R1-32B checkpoint amplified DeepSeek's credibility far more effectively than a nine-figure billboard campaign ever could.",
          citeIds: ["arxiv-deepseek-r1", "arxiv-deepseek-v3"],
          kind: "analysis",
        },
        {
          text: "Lesson three: commoditize the layer below your competitors' margin pool — and watch your own monetization trap. Open-weight MIT distribution forces Western closed labs to justify massive price premiums through reliability, agent tooling (like Claude Code), enterprise security SLAs, and ecosystem lock-in. Yet that same generosity creates a stark strategic vulnerability for DeepSeek itself: when AWS, Together, or local on-prem servers monetize V4-Pro without paying a cent in royalties, DeepSeek captures enormous cultural influence but risks starving direct revenue unless its own high-volume APIs, enterprise offerings, or next-gen platforms capture durable value.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "What PMs should copy (and what to skip)",
          body: "Copy: drop-in API compatibility, showing your reasoning/math transparently, and making cost-per-task a first-class product metric. Be cautious about: assuming viral open-weight downloads automatically translate into defensible SaaS cash flows.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      title: "Myths, Bans, Censorship, and Distillation Scrutiny",
      eyebrow: "Counter-Narrative & Risks",
      lead: "DeepSeek's meteoric ascent triggered equal parts admiration, misunderstanding, and geopolitical backlash.",
      paragraphs: [
        {
          text: "First came the financial misinterpretation. By presenting a carefully scoped $5.576M GPU-hour figure for V3's final training run without burying it in jargon, DeepSeek inadvertently fed a viral narrative that frontier AI had suddenly become cheap enough for any garage startup. Critics correctly reminded investors that labs spend hundreds of millions on salaries, clusters, data curation, and failed experiments long before launching one clean final run. At the same time, fairness requires acknowledging that even if total lab spend were 50x higher, DeepSeek's algorithmic efficiency remained genuinely extraordinary.",
          citeIds: ["arxiv-deepseek-v3", "reuters-deepseek-shock"],
          kind: "reporting",
        },
        {
          text: "Second came security, privacy, and speech concerns. Multiple governments, defense agencies, and corporate compliance teams banned DeepSeek's official app and API because user data stored on Chinese servers falls under domestic national-security laws. Independent testers also documented strict refusals and ideologically aligned answers on sensitive historical or political subjects in China, sparking debate over whether global knowledge workers should rely on a first-party endpoint subject to domestic content rules.",
          citeIds: ["wiki-deepseek", "reuters-deepseek-shock"],
          kind: "reporting",
        },
        {
          text: "Third came intense scrutiny from Western frontier rivals over whether R1's training relied indirectly on distilled outputs from closed U.S. models (a violation of most API terms of service) and persistent questions about semiconductor export-control compliance. While DeepSeek's R1-Zero research clearly demonstrated pure RL reasoning independent of external traces, non-public training-data provenance and exact cluster procurement timelines remain unverified outside the company.",
          citeIds: ["arxiv-deepseek-r1", "reuters-deepseek-shock"],
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Enterprise risk distinction",
          body: "Security teams distinguish sharply between (a) sending proprietary IP to DeepSeek's Hangzhou-hosted API and (b) downloading MIT-licensed weights to execute inside an air-gapped VPC in Virginia, Frankfurt, or Tokyo with zero external network egress.",
          kind: "analysis",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      title: "DeepSeek at the End of 2026: Scaling Past the Maverick Phase",
      eyebrow: "Present Day & Outlook",
      lead: "The hedge-fund side project is now a reported $50B–$89B strategic giant facing its hardest test yet: scaling without losing its soul.",
      paragraphs: [
        {
          text: "As 2026 closes, DeepSeek stands at a fascinating inflection point. Technically, the V4-Pro (1.6T total parameters, 1M context window) and V4.1-Flash multimodal family proved that R1 was no fluke. DeepSeek can still hang with the world's top laboratories while pushing open-weight standards forward under the MIT license. Developer ecosystems across Asia, Europe, and North America routinely treat DeepSeek weights as the baseline yardstick against which closed frontier APIs must justify their price tags.",
          citeIds: ["hf-deepseek-v4", "deepseek-site"],
          kind: "reporting",
        },
        {
          text: "Organizationally, however, the lab is no longer the tiny, self-funded secret hiding in a Hangzhou office tower. Opening to billions in external capital during 2026 brought massive cluster-expansion resources alongside fierce hiring competition, rising geopolitical spotlight, and inevitable pressure from major strategic shareholders. Whether a laboratory that thrived on quiet autonomy can stay creatively ruthless at multi-billion-dollar institutional scale — and whether domestic compute ecosystems can keep pace with next-generation U.S. Blackwell/Rubin gigawatt campuses — are the defining questions for 2027 and beyond.",
          citeIds: ["scmp-deepseek-funding", "forbes-deepseek-liang"],
          kind: "analysis",
        },
        {
          text: "Exact FY25/FY26 revenue, gross margins on ultra-cheap V4 API tiers, complete training-data inventories, domestic vs. legacy Nvidia hardware mix, and shareholder governance covenants from the 2026 financing rounds remain privately held and unverified.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "What to watch in 2027+",
          body: "Watch (1) how quickly DeepSeek migrates large-scale pre-training and inference onto domestic Chinese accelerators vs. legacy Nvidia silicon, (2) whether V4.1-Pro or next-generation reasoning releases sustain MIT licensing, and (3) how external 2026 investors influence commercialization and safety governance.",
          kind: "analysis",
          citeIds: ["scmp-deepseek-funding", "hf-deepseek-v4"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Developer, enterprise, investor & researcher perspectives (contextualized)",
    note: "Recurring themes observed across engineering forums, enterprise architecture discussions, and academic circles — contextual commentary, not formal polling.",
    items: [
      {
        role: "Independent Developer",
        dateContext: "2025–2026",
        summary:
          "Indie builders and startups celebrate MIT-licensed R1 and V4 weights plus aggressive API pricing as a huge equalizer, making reasoning loops and million-token context affordable outside Fortune 500 budgets.",
        citeIds: ["hf-deepseek-v4", "arxiv-deepseek-r1"],
      },
      {
        role: "Enterprise Security Architect",
        dateContext: "2025–2026",
        summary:
          "Most regulated Western firms block DeepSeek's direct China-hosted API immediately, yet many evaluate or deploy self-hosted V3/R1/V4 weights inside domestic zero-egress cloud VPCs when cost performance justifies operational overhead.",
        citeIds: ["wiki-deepseek", "reuters-deepseek-shock"],
      },
      {
        role: "Semiconductor Investor",
        dateContext: "2025–2026",
        summary:
          "After the January 2025 panic wiped ~$593B off Nvidia in a single session, market consensus shifted toward viewing efficiency breakthroughs as catalysts for higher total inference volume rather than an end to GPU demand.",
        citeIds: ["reuters-deepseek-shock"],
      },
      {
        role: "ML Systems Researcher",
        dateContext: "2024–2026",
        summary:
          "Academics widely credit DeepSeek's arXiv papers — MLA, DualPipe, GRPO, and auxiliary-loss-free MoE balancing — as some of the most practically valuable open engineering disclosures of the modern LLM era.",
        citeIds: ["arxiv-deepseek-v2", "arxiv-deepseek-v3", "arxiv-deepseek-r1"],
      },
    ],
  },
  sources: [
    {
      id: "deepseek-site",
      title: "DeepSeek Official Platform & Documentation",
      publisher: "DeepSeek",
      url: "https://www.deepseek.com/",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Official company site",
    },
    {
      id: "arxiv-deepseek-v2",
      title: "DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model",
      publisher: "arXiv (DeepSeek-AI)",
      url: "https://arxiv.org/abs/2405.04434",
      publishedDate: "2024-05-07",
      accessedDate: "2026-12-26",
      type: "Academic case study",
    },
    {
      id: "arxiv-deepseek-v3",
      title: "DeepSeek-V3 Technical Report",
      publisher: "arXiv (DeepSeek-AI)",
      url: "https://arxiv.org/abs/2412.19437",
      publishedDate: "2024-12",
      accessedDate: "2026-12-26",
      type: "Academic case study",
      note: "Documents 671B/37B MoE, MLA, FP8, and 2.788M H800 GPU hours (~$5.576M final-run compute estimate).",
    },
    {
      id: "arxiv-deepseek-r1",
      title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning",
      publisher: "arXiv (DeepSeek-AI)",
      url: "https://arxiv.org/abs/2501.12948",
      publishedDate: "2025-01",
      accessedDate: "2026-12-26",
      type: "Academic case study",
    },
    {
      id: "hf-deepseek-v4",
      title: "DeepSeek-V4 Model Cards & MIT-Licensed Weights",
      publisher: "Hugging Face",
      url: "https://huggingface.co/deepseek-ai",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Official company release",
      note: "Source for 1.6T total / ~49B active MoE architecture, 1M-token context, and MIT licensing.",
    },
    {
      id: "wiki-deepseek",
      title: "DeepSeek — Founding, High-Flyer origin, releases & bans",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/DeepSeek",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
    {
      id: "forbes-deepseek-liang",
      title: "DeepSeek Founder Liang Wenfeng & High-Flyer Quant Roots",
      publisher: "Forbes",
      url: "https://www.forbes.com/",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "reuters-deepseek-shock",
      title: "DeepSeek-R1 market selloff, Nvidia ~$593B drop & global policy reactions",
      publisher: "Reuters",
      url: "https://www.reuters.com/technology/artificial-intelligence/",
      publishedDate: "2025-01",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "scmp-deepseek-funding",
      title: "DeepSeek transitions to external capital with 2026 Series A and follow-on rounds",
      publisher: "South China Morning Post",
      url: "https://www.scmp.com/tech",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
      note: "Covers reported $50B–$59B initial Series A tier and late-2026 valuation reports.",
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
      asset: "Open-weight flow, money flow & valuation milestone chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited technical reports and press reporting.",
    },
  ],
  lastVerified: "2026-12-26",
};
