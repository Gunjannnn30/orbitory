import type { CompanyBook } from "../types";

export const googleBook: CompanyBook = {
  slug: "google",
  name: "Google",
  editionNumber: "Story 01",
  siblingBookSlug: "google-deepmind",
  siblingBookNote:
    "Looking specifically for Alphabet's frontier AI research lab? Read the companion profile: Google DeepMind in Frontier AI & Foundation Models.",
  subtitle:
    "From a Stanford dorm search algorithm to Alphabet's $402.8B ecosystem spanning Search, YouTube, Android, Chrome, and Cloud",
  parentRelationship:
    "Flagship operating company inside Alphabet Inc. (NASDAQ: GOOGL / GOOG; created as parent holding company in October 2015). Google Services and Google Cloud sit alongside Alphabet's Other Bets and the Google DeepMind AI lab (featured separately in System III). Founders Larry Page and Sergey Brin retain majority voting control through Class B super-voting shares.",
  currentStatus:
    "Publicly listed parent Alphabet Inc. (NASDAQ: GOOGL) · FY25 revenue $402.8B and net income $132.2B",
  founded: "September 4, 1998 in Menlo Park, California (Alphabet formed Oct 2015)",
  founders: ["Larry Page", "Sergey Brin"],
  headquarters: "Mountain View, California, United States (Googleplex)",
  geographies:
    "Global — billions of daily users across Search, YouTube, Chrome, Android, Gmail, Maps, Workspace, and Google Cloud (core consumer search and ad services largely unavailable in mainland China).",
  primaryOffering:
    "Google Search & Ads, YouTube (ads + subscriptions), Android, Chrome, Google Maps, Gmail, Google Workspace, Google Cloud (including TPUs, BigQuery & Vertex AI), Pixel hardware, and Gemini AI (built with Google DeepMind).",
  oneMinuteSummary:
    "Founded in 1998 by Stanford PhD students Larry Page and Sergey Brin to organize the web through PageRank, Google discovered one of history's most lucrative business models: high-intent search advertising. By reinvesting Search profits into free distribution pillars — Gmail, Maps, Android (2005), YouTube (2006), Chrome (2008), DeepMind (2014), and Google Cloud — it built an unmatched multi-product empire reorganized as Alphabet Inc. in 2015. In FY25, Alphabet surpassed $400B in annual revenue for the first time ($402.8B: $342.7B Google Services, $58.7B Google Cloud, $1.5B Other Bets) with $132.2B in net income, while pouring $91.4B into capital expenditures to lead the AI infrastructure race.",
  readingTimeMinutes: 32,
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
          "Uses Search, Chrome, Android, Gmail, Photos, and Maps at zero direct cash price",
          "Watches and uploads billions of videos across long-form YouTube and Shorts",
          "Interacts with Gemini AI features and AI Overviews embedded directly inside Search & Workspace",
        ],
      },
      {
        role: "Alphabet / Google",
        summary: "Indexes global information, runs real-time ad auctions, and operates custom TPU cloud infra.",
        steps: [
          "Matches explicit search intent and video views to ranked ad auctions in milliseconds",
          "Shares ad revenue with YouTube creators and open-web publishing partners",
          "Deploys Google Cloud, Wiz security, and custom TPUs for enterprise AI workloads",
        ],
      },
      {
        role: "Advertisers & Cloud Buyers",
        summary: "Millions of SMBs, global brands, startups, and enterprise IT teams.",
        steps: [
          "Bids on high-intent keywords and visual placements inside Google Ads & YouTube",
          "Pays Google Cloud for storage, Kubernetes, BigQuery, security, and Vertex AI",
          "Subscribes to Workspace, Google One, YouTube TV, and YouTube Premium",
        ],
      },
      {
        role: "Global Infra",
        summary: "Hyperscale data centers, subsea cables, and proprietary TPU silicon.",
        steps: [
          "Serves global queries with ultra-low latency and resilient uptime",
          "Lowers marginal AI training and inference costs using custom TPU pods",
          "Runs spam filtering, security defense, and privacy controls at internet scale",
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
        detail: "Search & other ($224.5B), YouTube ads ($40.4B), Google Network ($29.8B), plus Subscriptions, platforms & devices ($48.0B).",
      },
      {
        actor: "Enterprise IT Teams",
        action: "Pay Google Cloud ($58.7B FY25)",
        detail: "Cloud infrastructure, BigQuery analytics, Workspace seats, and Gemini/Vertex AI compute — exiting FY25 above a $70B run rate.",
      },
      {
        actor: "Creators & TAC Partners",
        action: "Receive revenue share",
        detail: "YouTube creator payouts and $59.9B in Traffic Acquisition Costs (TAC) paid to OEMs, carriers, and browsers for distribution.",
      },
      {
        actor: "Alphabet Shareholders",
        action: "Own $132.2B FY25 net income",
        detail: "Earnings remaining after $91.4B in FY25 capital expenditures, R&D (including DeepMind), and Other Bets ($1.5B rev).",
      },
    ],
    definitionsNote:
      "Note: Consolidated Alphabet FY25 figures ($402.8B revenue, $132.2B net income) include Google Services ($342.7B), Google Cloud ($58.7B), Other Bets ($1.5B), hedging adjustments, and the internal Google DeepMind lab (see System III companion story). Total YouTube revenue (ads + subscriptions) exceeded $60B in FY25.",
  },
  timeline: [
    {
      date: "1996–1998",
      title: "BackRub research project becomes Google Inc.",
      summary: "Stanford PhD students Larry Page and Sergey Brin developed PageRank, turning web hyperlinks into academic-style citations, and incorporated Google on September 4, 1998 in a Menlo Park garage.",
      category: "Origin",
      citeIds: ["wiki-google", "alphabet-10k-2025"],
    },
    {
      date: "2000–2002",
      title: "AdWords launches; quality-scored auctions invent intent ads",
      summary: "By auctioning small text ads based on both bid price and click-through relevance, Google avoided cluttering search results while building an extraordinarily lucrative self-serve ad engine.",
      category: "Product",
      citeIds: ["wiki-google"],
    },
    {
      date: "2004-04 & 2004-08",
      title: "Gmail debuts; Nasdaq IPO raises $1.67B",
      summary: "On April Fool's Day 2004, Gmail stunned rivals with 1 GB of free storage. On August 19, 2004, Google went public via a Dutch auction at $85/share, locking in dual-class founder voting control.",
      category: "Funding & Listing",
      citeIds: ["wiki-google"],
    },
    {
      date: "2005-07",
      title: "Android acquired for roughly $50M",
      summary: "A modest early acquisition of Andy Rubin's mobile OS startup later became the operating system running billions of smartphones worldwide, protecting Search on mobile.",
      category: "Acquisition",
      citeIds: ["wiki-google"],
    },
    {
      date: "2006-10",
      title: "YouTube acquired for $1.65B",
      summary: "Google bought the fast-growing user-video site in stock, beating rivals to dominate global online video and creator monetization for the next two decades.",
      category: "Acquisition",
      citeIds: ["wiki-google"],
    },
    {
      date: "2007–2008",
      title: "DoubleClick ($3.1B) acquired; Chrome browser launches",
      summary: "DoubleClick anchored Google's display ad-tech stack (DFP and AdX), while Chrome gave Google direct browser speed, web-standards influence, and default Search distribution.",
      category: "Acquisition",
      citeIds: ["wiki-google", "doj-google-adtech"],
    },
    {
      date: "2014-01",
      title: "DeepMind acquired in London",
      summary: "Alphabet later paired DeepMind's reinforcement-learning breakthrough team (AlphaGo, AlphaFold) with Google Brain to form Google DeepMind in 2023.",
      category: "Acquisition",
      citeIds: ["wiki-google"],
    },
    {
      date: "2015-10",
      title: "Restructured into Alphabet Inc. holding company",
      summary: "Page and Brin separated core Google from long-horizon Other Bets (Waymo, Verily, X) for clearer financial transparency; Sundar Pichai became CEO of Google (and CEO of Alphabet in December 2019).",
      category: "Market",
      citeIds: ["alphabet-10k-2025", "wiki-google"],
    },
    {
      date: "2017–2018",
      title: "Transformer paper published; Cloud TPU push accelerates",
      summary: "Google researchers published 'Attention Is All You Need' — inventing the Transformer architecture behind modern LLMs — while custom Tensor Processing Units (TPUs) scaled inside Google data centers.",
      category: "Product",
      citeIds: ["wiki-google", "alphabet-10k-2025"],
    },
    {
      date: "2022-11 & 2023",
      title: "ChatGPT 'Code Red' sparks Google DeepMind merger & Gemini",
      summary: "Facing the fastest consumer adoption wave in tech history, Google merged Brain and DeepMind under Demis Hassabis, rolled out Gemini models, and launched AI Overviews inside Search.",
      category: "Crisis & Exit",
      citeIds: ["alphabet-10k-2025", "wiki-google"],
    },
    {
      date: "2024-08 & 2025-04",
      title: "Landmark U.S. antitrust liability rulings in Search & Ad-tech",
      summary: "Judge Amit Mehta ruled Google held an illegal monopoly in Search (Aug 2024); Judge Leonie Brinkema ruled Google illegally monopolized publisher ad servers and ad exchanges (Apr 2025).",
      category: "Regulation & Labor",
      citeIds: ["doj-google-search", "doj-google-adtech"],
    },
    {
      date: "2025",
      title: "Behavioral remedies imposed — Chrome, Android & AdX spared",
      summary: "Federal courts declined structural breakups of Chrome, Android, and AdX, instead barring exclusive default contracts, mandating search/ad interoperability, and appointing 6-year compliance monitors.",
      category: "Regulation & Labor",
      citeIds: ["doj-google-search", "doj-google-adtech"],
    },
    {
      date: "2025-12 & 2026-03",
      title: "FY25 tops $402.8B revenue; $32B Wiz acquisition closes",
      summary: "Alphabet crossed $400B in FY25 revenue ($132.2B net income; $91.4B capex) while Cloud surged +36% YoY to $58.7B. In March 2026, Google completed its $32B acquisition of cloud-security leader Wiz.",
      category: "Market",
      citeIds: ["alphabet-10k-2025", "alphabet-wiz-2026"],
    },
  ],
  growthSeries: {
    title: "Alphabet Inc. Revenue & Net Income (FY21–FY25)",
    subtitle: "Disclosed annual SEC Form 10-K figures (calendar years ending Dec 31) · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Calendar fiscal years ending December 31 from Alphabet Inc. SEC Form 10-K filings (FY21–FY25).",
    sourceNote: "Alphabet Inc. Form 10-K filings (FY21–FY25, SEC EDGAR CIK 0001652044).",
    citeIds: ["alphabet-10k-2025", "alphabet-10k-2023"],
    primaryLabel: "Total Revenue ($B)",
    primaryPoints: [
      { period: "FY21", value: 257.6 },
      { period: "FY22", value: 282.8 },
      { period: "FY23", value: 307.4 },
      { period: "FY24", value: 350.0 },
      { period: "FY25", value: 402.8 },
    ],
    secondaryLabel: "Net Income ($B)",
    secondaryPoints: [
      { period: "FY21", value: 76.0 },
      { period: "FY22", value: 60.0 },
      { period: "FY23", value: 73.8 },
      { period: "FY24", value: 100.1 },
      { period: "FY25", value: 132.2 },
    ],
    caveat: "FY22 net income dipped to $60.0B amid macroeconomic ad slowdown, rising costs, and equity investment mark-to-market losses before rebounding strongly through FY25 ($132.2B, ~32.8% net margin).",
  },
  strategicBets: [
    {
      title: "Intent-based Search advertising (AdWords)",
      when: "2000",
      bet: "Reject pop-up banner clutter and auction tiny text ads ranked by a combination of bid price and user relevance (Quality Score).",
      whyItMadeSense:
        "People actively typing a query reveal commercial intent far more clearly than passive readers scrolling a portal homepage.",
      outcome:
        "Created arguably the highest-margin mass-scale business in corporate history: Search & other alone hit $224.5B in FY25.",
      tradeoff:
        "Extreme concentration in Search ads creates an innovator's dilemma as generative AI answers threaten click-through visits.",
      analysisLabel: "Observed outcome",
      citeIds: ["alphabet-10k-2025", "wiki-google"],
    },
    {
      title: "Acquiring Android ($50M) & building Chrome",
      when: "2005–2008",
      bet: "Give away an open-source mobile OS and a blazing-fast browser at zero direct price rather than charging licensing fees like Microsoft Windows.",
      whyItMadeSense:
        "Eliminated the existential threat that Apple or Microsoft could gatekeep internet traffic and starve Google Search on smartphones and desktops.",
      outcome:
        "Cemented multi-billion-user distribution layers defending Search across both the desktop-web and smartphone eras.",
      tradeoff:
        "Required paying billions in annual TAC for default iOS/Safari placement and triggered sweeping U.S. and EU antitrust rulings.",
      analysisLabel: "Mixed outcome",
      citeIds: ["wiki-google", "doj-google-search"],
    },
    {
      title: "Buying YouTube ($1.65B) & DoubleClick ($3.1B)",
      when: "2006–2007",
      bet: "Acquire the dominant consumer video upload platform and the leading publisher display ad-tech pipe before rivals consolidated digital media.",
      whyItMadeSense:
        "Extended Google's ad-auction expertise beyond text keywords into brand video and open-web display inventory.",
      outcome:
        "Total YouTube revenue (ads + subscriptions) exceeded $60B in FY25; DoubleClick powered Google's open-web ad stack for nearly two decades.",
      tradeoff:
        "YouTube initially absorbed heavy bandwidth and copyright-litigation costs; DoubleClick eventually led to the 2025 Ad-tech monopoly ruling.",
      analysisLabel: "Mixed outcome",
      citeIds: ["alphabet-10k-2025", "doj-google-adtech"],
    },
    {
      title: "Google Cloud, custom TPU silicon & Wiz ($32B)",
      when: "2016–2026",
      bet: "Build proprietary AI accelerators (TPUs) inside hyperscale data centers and acquire cloud-security leader Wiz ($32B, closed March 2026) to challenge AWS and Azure.",
      whyItMadeSense:
        "Diversifies Alphabet beyond advertising while lowering its own marginal cost to train and serve Gemini models at global scale.",
      outcome:
        "Google Cloud surged +36% YoY to $58.7B in FY25, exiting the year above a $70B annual run rate.",
      tradeoff:
        "Demands staggering capital intensity ($91.4B Alphabet FY25 capex, up ~74% from $52.5B in FY24) with multi-year depreciation risk.",
      analysisLabel: "Observed outcome",
      citeIds: ["alphabet-10k-2025", "alphabet-wiz-2026"],
    },
    {
      title: "Alphabet restructuring & 'Other Bets'",
      when: "2015–present",
      bet: "Ring-fence speculative moonshots like Waymo (autonomous driving) and Verily inside a separate holding-company structure with independent CEOs.",
      whyItMadeSense:
        "Allowed investors to value Google's cash machine cleanly while insulating high-risk R&D from quarterly advertising pressure.",
      outcome:
        "Waymo emerged as a leading commercial autonomous ride-hailing operator, though Other Bets generated just $1.5B revenue in FY25 and remains loss-making.",
      tradeoff:
        "Critics argue Alphabet still subsidizes sprawling side projects while occasionally moving too cautiously to commercialize its own AI research.",
      analysisLabel: "Mixed outcome",
      citeIds: ["alphabet-10k-2025", "wiki-google"],
    },
    {
      title: "DeepMind merger & AI Overviews inside Search",
      when: "2023–present",
      bet: "Unify Google Brain and DeepMind to accelerate Gemini, then embed synthesized AI answers directly atop billions of daily Search queries.",
      whyItMadeSense:
        "Defends core query habit against standalone AI assistants like ChatGPT and Perplexity without forcing users to learn a new destination.",
      outcome:
        "Maintained strong Search & other growth ($198.1B FY24 → $224.5B FY25) while rolling Gemini across Workspace, Android, and Cloud.",
      tradeoff:
        "AI inference costs more per query than classic keyword indexing, and direct answers heighten tension with web publishers relying on click referrals.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["alphabet-10k-2025"],
    },
  ],
  criticisms: [
    {
      theme: "Search monopoly & exclusive default contracts",
      period: "Both",
      summary:
        "In August 2024, U.S. District Judge Amit Mehta ruled Google illegally maintained monopolies in general search and search text ads via multibillion-dollar exclusive distribution deals (notably paying Apple for default Safari placement). Final 2025 remedies banned exclusive default contracts and mandated limited index/interaction data sharing under a 6-year technical monitor, while rejecting DOJ calls to force divestiture of Chrome or Android.",
      companyResponse:
        "Alphabet argues users select Google because of superior speed and relevance, points out that changing a default takes seconds, and warns that forced data sharing undermines privacy and innovation while rivals like Amazon, TikTok, and AI assistants compete fiercely.",
      citeIds: ["doj-google-search", "alphabet-10k-2025"],
    },
    {
      theme: "Ad-tech tying & open-web auction control",
      period: "Ongoing",
      summary:
        "In April 2025, Judge Leonie Brinkema ruled Google illegally monopolized publisher ad servers (DFP) and ad exchanges (AdX) through anticompetitive tying practices that hurt publishers. The court subsequently declined forced divestiture of AdX but imposed sweeping behavioral remedies requiring open interoperability with rival bidding tools like Prebid, auction transparency, and 6-year monitoring.",
      companyResponse:
        "Google contends its integrated ad stack reduces friction and fraud for millions of small websites and advertisers, and argues publishers remain free to choose rival ad servers and header-bidding platforms.",
      citeIds: ["doj-google-adtech", "alphabet-10k-2025"],
    },
    {
      theme: "AI Overviews & open-web publisher economics",
      period: "Ongoing",
      summary:
        "Journalists, independent blogs, and content creators warn that AI-synthesized summaries atop search results fulfill questions directly on Google's page, reducing referral traffic that funds original reporting and niche websites — potentially undermining the very web ecosystem Google indexes.",
      companyResponse:
        "Google says AI Overviews drive more diverse queries, send higher-quality clicks to linked sources, and include prominent citations so users explore deeper content.",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      theme: "Data privacy, tracking & EU DMA scrutiny",
      period: "Both",
      summary:
        "Privacy advocates and European regulators have long challenged Google's cross-product data collection, location tracking practices, and Android/Play Store gatekeeping rules under GDPR and the Digital Markets Act, resulting in multi-billion-euro historic fines and ongoing design mandates.",
      companyResponse:
        "Google emphasizes automated privacy controls (auto-delete history, Incognito updates, on-device processing), strict ad-data policies stating it does not sell personal information, and active compliance updates across the EU.",
      citeIds: ["wiki-google", "alphabet-10k-2025"],
    },
    {
      theme: "Soaring AI CapEx & internal cultural shifts",
      period: "Ongoing",
      summary:
        "Investors scrutinize whether Alphabet's surge in annual capital expenditures ($52.5B in FY24 to $91.4B in FY25) will generate durable returns over time. Separately, some employees and critics argue efficiency layoffs and tighter product discipline reshaped the famously open 'Don't be evil' engineering culture of Google's early years.",
      companyResponse:
        "Management notes infrastructure investments serve immediate Cloud customer backlogs, Search quality, and Gemini compute, while asserting tighter prioritization helps teams ship faster in an intensely competitive AI market.",
      citeIds: ["alphabet-10k-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "Google Services Revenue",
      shortLabel: "Ads & consumer core",
      plainDefinition: "Combined revenue from Google Search & other ($224.5B), YouTube ads ($40.4B), Google Network ($29.8B), and Subscriptions, platforms & devices ($48.0B).",
      formula: "Search & other + YouTube ads + Google Network + Subscriptions, platforms & devices",
      workedExample: "Illustrative: $342.7B ÷ $402.8B ≈ 85.1% of Alphabet's FY25 consolidated revenue.",
      decisionUse: "Measures the health and diversification of Google's consumer-facing ecosystem across ads and subscriptions.",
      caveat: "Blends ultra-high-margin Search ads with lower-margin Pixel hardware and revenue-shared Play/YouTube lines.",
      companyObservedValue: "$342.7B (FY24: $304.9B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "Google Search & Other Revenue",
      shortLabel: "Core intent engine",
      plainDefinition: "Advertising revenue generated primarily from queries across Google Search properties (including Shopping, Maps, and Flights commercial links).",
      formula: "Commercial query volume × Ad load × Click-through rate × Cost-per-click (CPC)",
      workedExample: "Illustrative: Grew from $198.1B (FY24) to $224.5B (FY25), adding $26.4B (+13.3% YoY).",
      decisionUse: "The single most important indicator of whether AI assistants are eroding or expanding Google's core cash cow.",
      caveat: "Does not separate desktop vs. mobile or classic blue-link clicks vs. AI Overview monetization.",
      companyObservedValue: "$224.5B (+13.3% YoY)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "Google Cloud Revenue",
      shortLabel: "Enterprise growth engine",
      plainDefinition: "Revenue from Google Cloud Platform (GCP infrastructure, AI/TPU workloads, BigQuery, security) and Google Workspace enterprise seats.",
      formula: "GCP infrastructure & AI consumption + Workspace seat subscriptions",
      workedExample: "Illustrative: $43.2B (FY24) to $58.7B (FY25) represents +$15.5B (+36% YoY) growth.",
      decisionUse: "Primary proof point that Alphabet can build a massive non-advertising B2B profit pillar.",
      caveat: "Still trails AWS ($128.7B) and Microsoft Azure in total scale; Wiz ($32B) closed post-FY25 in March 2026.",
      companyObservedValue: "$58.7B (exit run rate >$70B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "Traffic Acquisition Costs (TAC)",
      shortLabel: "Distribution toll",
      plainDefinition: "Payments Google makes to device makers (e.g., Apple, Samsung), browsers, carriers, and Network publisher partners to send search and display traffic.",
      formula: "TAC % of Ad Revenue = Total TAC ÷ Total Google Advertising Revenue × 100",
      workedExample: "Illustrative: $59.9B TAC ÷ $294.7B total ad revenue ≈ 20.3% in FY25.",
      decisionUse: "Tracks how much of every ad dollar Google must surrender to secure default distribution.",
      caveat: "Legal remedies restricting exclusive default contracts could lower TAC payments while potentially shifting query share.",
      companyObservedValue: "$59.9B (~20.3% of ad revenue)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "Capital Expenditures (CapEx)",
      shortLabel: "AI infrastructure spend",
      plainDefinition: "Cash spent buying property, land, data centers, networking gear, Nvidia GPUs, and custom TPU servers.",
      formula: "Purchases of property and equipment (Cash Flow Statement)",
      workedExample: "Illustrative: Rising from $52.5B (FY24) to $91.4B (FY25) marks a +74% jump — consuming ~22.7% of total revenue.",
      decisionUse: "Reveals how aggressively Alphabet is front-loading physical compute to win enterprise and consumer AI.",
      caveat: "Creates elevated depreciation expenses on future income statements if demand grows slower than capacity.",
      companyObservedValue: "$91.4B (FY24: $52.5B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "Net Income & Net Margin",
      shortLabel: "Bottom-line profit",
      plainDefinition: "Profit remaining after all operating expenses, R&D, TAC, depreciation, taxes, and other income/expense.",
      formula: "Net Income ÷ Total Revenue × 100",
      workedExample: "Illustrative: $132.2B ÷ $402.8B ≈ 32.8% net margin in FY25.",
      decisionUse: "Captures Alphabet's rare ability to self-fund historic AI CapEx purely from operating cash flow.",
      caveat: "Includes non-operating gains/losses from Alphabet's private and public equity portfolio.",
      companyObservedValue: "$132.2B (~32.8% net margin)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Calculated",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "YouTube Ads Revenue (plus Total YouTube)",
      shortLabel: "Video monetization",
      plainDefinition: "Ad revenue earned from in-stream, Shorts, and connected-TV video ads on YouTube; total YouTube also adds Music/Premium/TV subscriptions.",
      formula: "Ad impressions × CPM (minus creator share reported in cost of revenues)",
      workedExample: "Illustrative: YouTube Ads grew from $36.1B (FY24) to $40.4B (FY25), while combined ads + subscriptions topped $60B.",
      decisionUse: "Tests whether Google owns the transition from legacy cable TV to living-room streaming.",
      caveat: "Alphabet discloses YouTube ads cleanly each quarter, but subscription-only YouTube revenue is disclosed only in periodic milestones.",
      companyObservedValue: "$40.4B ads (>$60B total w/ subs)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "Exact Search Query Share & Standalone DeepMind P&L",
      shortLabel: "Undisclosed internals",
      plainDefinition: "Country-level search query share versus AI chatbots, exact TAC paid to individual OEMs, and standalone Google DeepMind unit economics.",
      formula: "Not publicly reported",
      workedExample: "Illustrative only: Alphabet reports Google Services and Google Cloud segments, not lab-level model margins or exact Apple-only TAC.",
      decisionUse: "Would sharpen assessment of Search retention, antitrust remedy impact, and AI model return on invested capital.",
      caveat: "Not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The $403B ecosystem built around one white search box",
      lead: "Google turned typing a question into the backbone of modern digital advertising — then reinvested those cash flows into YouTube, Android, Chrome, Gmail, Maps, Cloud, and frontier AI.",
      paragraphs: [
        {
          text: "Few companies in commercial history have created a product so habitual that its brand became a daily verb in dozens of languages. Orbitory keeps Google/Alphabet (the parent Big Tech platform covered here) separate from Google DeepMind (the frontier AI research lab in System III) so readers can examine both the $402.8B economic engine and its scientific research arm with precision.",
          citeIds: ["alphabet-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Most newcomers assume Google is simply a search engine that happens to run YouTube. Financially, Alphabet is a multi-layered flywheel: free consumer utilities capture billions of daily habits, intent-based ad auctions monetize that attention at extraordinary margins, and those profits bankroll hyperscale physical infrastructure — subsea cables, data centers, and custom chips — that power Google Cloud and AI.",
          citeIds: ["alphabet-10k-2025"],
          kind: "analysis",
        },
        {
          text: "In FY25, Alphabet crossed a historic threshold by generating $402.8B in annual revenue and $132.2B in net income — roughly a 32.8% net margin even while spending $91.4B on capital expenditures. That cash engine funds both defense of its core Search empire and a fierce enterprise cloud battle against Amazon Web Services and Microsoft Azure.",
          citeIds: ["alphabet-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Yet scale brings twin tests that define Google's next decade: first, federal antitrust rulings targeting default distribution deals and open-web ad tech; second, the structural shift toward generative AI answers that could alter how users search, click, and discover products online.",
          citeIds: ["doj-google-search", "doj-google-adtech"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Alphabet vs. Google vs. Google DeepMind",
          body: "In October 2015, Google created parent holding company Alphabet Inc. Core consumer products and Cloud sit inside Google LLC, speculative ventures like Waymo sit in Other Bets ($1.5B FY25 revenue), and frontier AI research runs inside Google DeepMind (profiled separately in System III).",
          kind: "disclosed",
          citeIds: ["alphabet-10k-2025"],
        },
        {
          title: "Concept primer: Dual-class voting control",
          body: "Alphabet issues Class A shares (GOOGL, 1 vote), Class C shares (GOOG, 0 votes), and founder-held Class B shares (10 votes each). This lets Larry Page and Sergey Brin retain majority voting control even after owning a minority of economic shares — insulating management from short-term activist campaigns.",
          kind: "reporting",
          citeIds: ["alphabet-10k-2025", "wiki-google"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "How PageRank defeated the cluttered portals of the 1990s",
      lead: "In 1996, two Stanford PhD students noticed something obvious in hindsight: the web was structured like academic research papers, where citations reveal what actually matters.",
      paragraphs: [
        {
          text: "Before Google, early web search engines like AltaVista, Excite, and Lycos ranked pages mostly by counting how many times a keyword appeared on a webpage. Marketers quickly gamed those systems by stuffing invisible white text onto pages, while portals like Yahoo cluttered homepages with banners, horoscopes, and hand-edited directories to keep users lingering.",
          citeIds: ["wiki-google"],
          kind: "reporting",
        },
        {
          text: "Larry Page and Sergey Brin built a research project called BackRub (later renamed Google, a play on 'googol' — 1 followed by 100 zeros) grounded in PageRank. In plain terms, PageRank treated every hyperlink pointing to a page as a vote of confidence, weighting votes from already-trusted pages far higher than random sites. The result felt magical: the exact page you wanted almost always sat at the top.",
          citeIds: ["wiki-google"],
          kind: "reporting",
        },
        {
          text: "In August 1998, Sun Microsystems co-founder Andy Bechtolsheim wrote a $100,000 check to 'Google Inc.' before the company formally existed. Incorporated on September 4, 1998 in Susan Wojcicki's Menlo Park garage, the founders initially tried to license their engine to portals — and famously considered selling to Excite for under $1M — before deciding to run a spare, lightning-fast destination of their own.",
          citeIds: ["wiki-google"],
          kind: "reporting",
        },
        {
          text: "Yet brilliant search still needed a business model, especially as the dot-com bubble burst in 2000. Google's breakthrough came from AdWords (launched 2000): instead of selling flashy banner space to the highest flat-fee bidder, Google ran real-time auctions for tiny, unobtrusive text ads ranked by both bid price and predicted click-through relevance — a metric known as Quality Score. Because advertisers paid only when users clicked (cost-per-click, or CPC) and irrelevant ads lost auctions, Google aligned user experience, advertiser ROI, and corporate revenue in one elegant loop.",
          citeIds: ["wiki-google"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Why Quality Score changed advertising",
          body: "In a naive highest-bidder auction, spammy ads paying $5 with a 0.1% click rate beat helpful ads paying $1 with a 5% click rate — infuriating users and earning Google just $0.005 per impression. Weighting auctions by Bid × Click Probability lets the helpful ad win at $0.05 per impression, making users happier and Google ten times richer.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Three computing waves from 1998 garage to $402.8B Alphabet",
      lead: "Google's enduring superpower was refusing to trust that today's desktop search box would stay safe tomorrow.",
      paragraphs: [
        {
          text: "On April 1, 2004, Google launched Gmail with 1 gigabyte of free storage — hundreds of times larger than Hotmail or Yahoo Mail — causing journalists to assume it was an April Fool's prank. Four months later, on August 19, 2004, Google completed a $1.67B Nasdaq IPO via an unusual Dutch auction, accompanied by Page and Brin's candid 'Owner's Manual' letter warning Wall Street they would manage for the long term rather than smooth quarterly earnings.",
          citeIds: ["wiki-google"],
          kind: "reporting",
        },
        {
          text: "Between 2005 and 2008, Google executed arguably the greatest defensive expansion in tech history. Fearing Microsoft's Internet Explorer or emerging smartphones could choke off access to Search, Google acquired Android in 2005 (~$50M) and distributed it free to handset makers; bought YouTube in 2006 ($1.65B) to capture online video; acquired DoubleClick in 2007 ($3.1B) to dominate display ad plumbing; and released Chrome in 2008 to make the open web dramatically faster.",
          citeIds: ["wiki-google", "doj-google-adtech"],
          kind: "reporting",
        },
        {
          text: "In October 2015, after years of sprawling bets from self-driving cars to glucose-sensing contact lenses, Page and Brin reorganized Google under parent holding company Alphabet Inc. Sundar Pichai became CEO of core Google — and later CEO of Alphabet in December 2019 — guiding the company's shift to 'AI-first,' Cloud scale, and custom TPU chips. Quietly inside Google Research, a 2017 paper titled 'Attention Is All You Need' invented the Transformer neural architecture, the very foundation of the modern generative AI boom.",
          citeIds: ["alphabet-10k-2025", "wiki-google"],
          kind: "reporting",
        },
        {
          text: "When OpenAI launched ChatGPT in November 2022, Google faced its most alarming strategic shock since its founding — prompting an internal 'Code Red,' the 2023 merger of Google Brain and DeepMind into Google DeepMind, and rapid deployment of Gemini models and AI Overviews. Rather than shrinking, Alphabet compounded relentlessly: revenue climbed from $257.6B (FY21) to $402.8B (FY25), Cloud surged to $58.7B, and in March 2026 Google closed its largest-ever acquisition: $32B for cloud-security leader Wiz.",
          citeIds: ["alphabet-10k-2025", "alphabet-wiz-2026"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "The Transformer irony",
          body: "Google researchers invented the Transformer architecture in 2017 — the 'T' in ChatGPT — and published it openly. Moving cautiously on consumer chat release let OpenAI capture early mindshare, forcing Alphabet to reorganize its labs and accelerate Gemini rollout in 2023–2025.",
          kind: "reporting",
          citeIds: ["wiki-google"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Seven+ billion-user utilities reinforcing a single identity",
      lead: "Every free Google product deepens daily habit, strengthens cross-device convenience, and lowers acquisition cost for the next launch.",
      paragraphs: [
        {
          text: "Google operates one of the largest portfolios of daily-use software on earth: Search, YouTube, Android, Chrome, Gmail, Google Maps, Google Photos, Google Drive, and Google Play each serve over a billion users (with several well past two billion). A single Google Account stitches together bookmarks, passwords, payment methods, photos, and calendar events across laptops, phones, and living-room TVs.",
          citeIds: ["wiki-google", "alphabet-10k-2025"],
          kind: "analysis",
        },
        {
          text: "YouTube deserves special attention because it is practically a media empire of its own. By sharing ad revenue with creators, investing in automated copyright protection (Content ID), expanding short-form Shorts to counter TikTok, and winning the living-room connected-TV screen, YouTube exceeded $60B in combined annual ads and subscriptions revenue in FY25 ($40.4B from ads alone).",
          citeIds: ["alphabet-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Under the hood, Google's real competitive moat is physical engineering scale. The company operates sprawling global data-center campuses linked by private subsea fiber cables, running custom Tensor Processing Units (TPUs) co-designed specifically for machine learning matrix math. That vertical stack — chips, networking, Kubernetes orchestration, BigQuery analytics, and Gemini models — now doubles as the engine inside Google Cloud.",
          citeIds: ["alphabet-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "For enterprises, Google Workspace competes directly against Microsoft 365 using browser-native real-time collaboration, while Google Cloud targets data-heavy engineering teams, AI startups, and regulated banks. Adding Wiz ($32B, closed March 2026) directly addresses enterprise CISOs seeking unified security across multi-cloud deployments spanning AWS, Azure, and GCP.",
          citeIds: ["alphabet-wiz-2026", "alphabet-10k-2025"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Why Google uses custom TPUs",
          body: "Nvidia GPUs are versatile accelerators with high purchase prices and steep vendor margins. By designing Tensor Processing Units (TPUs) tailored to its own TensorFlow/JAX workloads and Gemini inference, Google lowers cost-per-query at billion-user scale and reduces reliance on a single chip supplier.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "High-margin ads bankroll a $91.4B AI infrastructure sprint",
      lead: "Alphabet's income statement shows one of capitalism's rarest pairings: massive consumer ad margins alongside rapid enterprise cloud compounding.",
      paragraphs: [
        {
          text: "Break down Alphabet's $402.8B FY25 top line and the structure becomes crystal clear. Google Services generated $342.7B (~85.1% of total revenue): Google Search & other supplied $224.5B, YouTube ads $40.4B, Google Network $29.8B, and Subscriptions, platforms & devices (Google One, YouTube Premium/TV, Play Store, Pixel) added $48.0B. Meanwhile, Google Cloud surged +36% YoY from $43.2B to $58.7B, and Other Bets contributed $1.5B.",
          citeIds: ["alphabet-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "To capture mobile and browser search traffic, Google pays Traffic Acquisition Costs (TAC) — revenue-sharing fees to phone makers like Apple and Samsung, wireless carriers, browser developers, and Google Network publishers. In FY25, TAC totaled $59.9B, or roughly 20.3% of Google's $294.7B total advertising pool. Even after paying nearly $60B to distribution partners, Search's operating leverage remains extraordinary because serving an additional text query costs fractions of a cent.",
          citeIds: ["alphabet-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Over FY21–FY25, Alphabet's top line expanded from $257.6B to $402.8B (+56% cumulative), while net income rose from $76.0B to $132.2B (after dipping to $60.0B in FY22 during the macro ad pullback and tech valuation reset). Notice how FY25 net income equaled ~32.8% of total revenue — generating immense internal cash flow without relying on debt markets.",
          citeIds: ["alphabet-10k-2025", "alphabet-10k-2023"],
          kind: "disclosed",
        },
        {
          text: "Where is that cash going? Directly into concrete, cooling towers, power contracts, and AI silicon. Alphabet's FY25 capital expenditures jumped ~74% to $91.4B (up from $52.5B in FY24). Every dollar of server capex today becomes depreciation expense over roughly 5–6 years — meaning investors watch closely to verify that Cloud growth and AI-enhanced ads comfortably outpace rising fixed costs.",
          citeIds: ["alphabet-10k-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Traffic Acquisition Costs (TAC)",
          body: "Think of TAC like prime shelf rent paid to a supermarket. Paying Apple billions annually to sit as Safari's default search engine looks expensive — until you realize the resulting high-intent queries generate multiples of that payment in Search ad auctions.",
          kind: "analysis",
        },
        {
          title: "Scale check: CapEx jump",
          body: "At $91.4B in FY25, Alphabet's annual capital spending alone surpassed the entire annual revenue of most Fortune 50 companies — underscoring how capital-intensive frontier AI computing has become.",
          kind: "disclosed",
          citeIds: ["alphabet-10k-2025"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Full-stack self-reliance — and the innovator's dilemma",
      lead: "Alphabet wants to own every critical layer between sand and screen so no single gatekeeper or chip vendor can hold it hostage.",
      paragraphs: [
        {
          text: "Look across Google's biggest strategic moves and a clear pattern emerges: vertical integration as insurance. Custom TPUs insulate against chip bottlenecks. Android and Chrome insulate against rival OS gatekeepers. Subsea cables and global data centers insulate against telecom bottlenecks. And pairing Google DeepMind research directly with Search, YouTube, and Cloud turns scientific breakthroughs into immediate multi-billion-user distribution.",
          citeIds: ["alphabet-10k-2025", "wiki-google"],
          kind: "analysis",
        },
        {
          text: "That vertical control creates a classic strategic tension inside Google Cloud too. For years, enterprises hesitated to adopt Google Cloud solely as an IT vendor because Google was famously a consumer-ad giant, and AWS/Azure led in enterprise sales relationships. Under Thomas Kurian, Cloud leaned heavily into open standards (Kubernetes), data/AI workloads (BigQuery, Vertex AI), and multi-cloud security — capped by the $32B Wiz acquisition in March 2026 — allowing Cloud to surpass a $70B exit run rate by late 2025.",
          citeIds: ["alphabet-10k-2025", "alphabet-wiz-2026"],
          kind: "reporting",
        },
        {
          text: "The sharpest strategic dilemma, however, remains Search monetization in the AI era. Classic 'ten blue links' naturally invited users to scan ads and click out to merchant websites. Generative AI answers try to finish the task in a single synthesized paragraph. Solving that dilemma means inventing ad formats inside conversational and agentic AI journeys without degrading answer trust — or letting standalone AI assistants peel away commercial queries like shopping, travel, and software comparisons.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Concept primer: The innovator's dilemma",
          body: "When an incumbent earns $224.5B a year from an existing product model, adopting a disruptive new technology (like direct AI answers) feels risky because it can cannibalize profitable clicks today. Moving too slowly, however, lets agile challengers steal the user habit tomorrow.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Radical restraint on the glass, massive complexity behind it",
      lead: "Google's enduring PM lesson is hiding planetary-scale engineering complexity behind products a child can use in three seconds.",
      paragraphs: [
        {
          text: "Compare Google's 1998 homepage with competitors of that era: while portals crammed news tickers, weather widgets, and chat rooms onto a single screen, Google offered a logo, a text box, and two buttons. Even today, Google engineers obsess over query latency in tens of milliseconds — because experiments repeatedly show slower results measurably reduce search volume and ad clicks over time.",
          citeIds: ["wiki-google"],
          kind: "analysis",
        },
        {
          text: "A second PM superpower is leveraging zero-friction defaults to seed new ecosystems. Rather than charging consumers for Maps, Photos, Drive, or Android, Google monetized adjacent commercial intent and ecosystems — trading immediate software margin for massive daily habit loops that competitors struggle to unwind.",
          kind: "analysis",
        },
        {
          text: "Yet Google's history also illustrates a cautionary PM lesson: product sprawl and fragmented launches. Critics frequently point to Google's graveyard of overlapping messaging apps (Hangouts, Allo, Duo, Chat, Meet) and rapid hardware/service sunsets as evidence of a culture that rewards engineers more generously for launching shiny 0-to-1 projects than quietly maintaining mature ones.",
          kind: "analysis",
        },
        {
          text: "In the AI era, Google's PM challenge is shifting from 'retrieval' (ranking links) to 'reliability & delegation' (completing multi-step tasks cleanly inside Gmail, Calendar, Maps, and Search without hallucinating). Mastering that blend of speed, accuracy, citation transparency, and helpful monetization is the defining product test of Alphabet's second quarter-century.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "PM takeaway: Distribution beats isolated benchmarks",
          body: "Even when a rival model temporarily tops an academic leaderboard, Google can ship Gemini straight to billions of existing Android, Chrome, Gmail, and Search users overnight — illustrating why distribution moats often outweigh pure feature leads.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Antitrust verdicts, ad-tech plumbing, and the open web's future",
      lead: "Controlling the front door to the web and much of its advertising machinery made Alphabet the central target of modern antitrust enforcement.",
      paragraphs: [
        {
          text: "Between August 2024 and late 2025, Google absorbed a historic one-two punch in U.S. federal court. First, Judge Amit Mehta ruled in D.C. that Google illegally maintained monopolies in general search and search text ads through exclusive default distribution deals; final remedies barred exclusive default contracts and mandated limited data sharing under a 6-year technical monitor, though Chrome and Android remained intact. Second, Judge Leonie Brinkema ruled in Virginia that Google illegally monopolized publisher ad servers (DFP) and ad exchanges (AdX) via anticompetitive tying; the court declined to force a sale of AdX, imposing deep behavioral interoperability remedies with rival bidding solutions like Prebid instead.",
          citeIds: ["doj-google-search", "doj-google-adtech"],
          kind: "reporting",
        },
        {
          text: "Both cases sparked multi-year appeals processes, leaving exact long-term business impacts uncertain. Crucially, the judiciary stopped short of structural breakups — reflecting caution about dismantling tightly integrated technical systems — while signaling that gatekeeper contracts and self-preferencing auctions will face intense supervision for years.",
          citeIds: ["doj-google-search", "doj-google-adtech"],
          kind: "reporting",
        },
        {
          text: "Beyond courtrooms, publishers raise an urgent structural critique: Google's web crawler relies on journalists, recipe authors, forums, and independent creators to supply fresh knowledge, yet AI Overviews increasingly synthesize those facts directly inside Search results. If referral clicks shrink, the economic incentive to produce open-web journalism weakens — creating a delicate ecosystem dependency Google itself must keep healthy.",
          citeIds: ["alphabet-10k-2025"],
          kind: "reporting",
        },
        {
          text: "Meanwhile, privacy advocates and EU regulators scrutinize cross-service tracking under GDPR and the Digital Markets Act, while Alphabet shareholders keep one eye on the $91.4B annual CapEx bill — asking how fast AI investments turn into durable free cash flow rather than higher baseline operating expense.",
          citeIds: ["alphabet-10k-2025"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Behavioral vs. structural antitrust remedies",
          body: "Structural remedies force a company to sell or spin off assets (like Chrome or AdX). Behavioral remedies leave the company whole but restrict contracts, mandate data access, and require interoperability under court-appointed monitors. In 2025, both U.S. Google courts chose sweeping behavioral rules over breakups.",
          kind: "reporting",
          citeIds: ["doj-google-search", "doj-google-adtech"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Entering the AI decade from a position of rare financial might",
      lead: "With $402.8B revenue, $132.2B net income, and a surging Cloud arm, Alphabet faces fierce transitions from the strongest balance sheet in its history.",
      paragraphs: [
        {
          text: "Headline fears in 2023 that generative AI would immediately dismantle Google Search did not materialize through FY25. Search & other added $26.4B in a single year (reaching $224.5B), YouTube passed $60B in total combined ads and subscriptions, and Google Cloud accelerated to $58.7B (+36% YoY) before folding in Wiz's cloud-security platform in March 2026.",
          citeIds: ["alphabet-10k-2025", "alphabet-wiz-2026"],
          kind: "disclosed",
        },
        {
          text: "Alphabet's core advantage entering 2027 is optionality backed by cash flow: it can deploy custom TPUs to serve Gemini internally, monetize AI compute externally via Vertex AI, defend consumer video via YouTube, operate commercial robotaxis via Waymo, and still return capital via buybacks and dividends.",
          citeIds: ["alphabet-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Three major unknowns warrant close tracking: first, how federal antitrust appeals and non-exclusive default auctions reshape Safari/Android Search traffic and TAC; second, whether AI Overviews and agentic search sustain historic Search ad margins as inference costs rise; and third, whether Alphabet's $91.4B-plus CapEx pace earns cloud-level returns over the coming hardware cycle.",
          citeIds: ["doj-google-search", "doj-google-adtech", "alphabet-10k-2025"],
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "What remains undisclosed",
          body: "Alphabet does not disclose exact Search query share by country against AI assistants, individual OEM TAC contract payouts, standalone YouTube operating margins, or unit economics inside Google DeepMind.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "User, creator, publisher & enterprise perspectives (contextualized)",
    note: "General themes observed across web users, creators, publishers, and IT buyers — qualitative context, not formal polling.",
    items: [
      {
        role: "Everyday User",
        dateContext: "2025–2026",
        summary: "Users rely on Maps, Gmail, Photos, Chrome, and YouTube daily as near-indispensable utilities, while increasingly cross-checking complex research queries between Google Search AI Overviews and standalone AI assistants.",
        citeIds: ["wiki-google", "alphabet-10k-2025"],
      },
      {
        role: "YouTube Creator",
        dateContext: "2025–2026",
        summary: "Creators praise YouTube's unmatched multi-format monetization (long-form ads, Shorts, memberships, and connected TV) while closely tracking algorithm shifts and AI-generated content policies.",
        citeIds: ["alphabet-10k-2025"],
      },
      {
        role: "Independent Web Publisher",
        dateContext: "2025–2026",
        summary: "Publishers welcome 2025 Ad-tech interoperability mandates targeting open-web auction transparency, yet remain deeply concerned that AI Overviews reduce outbound click referrals.",
        citeIds: ["doj-google-adtech", "alphabet-10k-2025"],
      },
      {
        role: "Enterprise Cloud Buyer",
        dateContext: "2025–2026",
        summary: "Engineering and data teams adopt BigQuery, Kubernetes, and Gemini on Vertex AI as Google Cloud pushes past $58.7B, viewing the $32B Wiz deal as a major boost for multi-cloud security confidence.",
        citeIds: ["alphabet-10k-2025", "alphabet-wiz-2026"],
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
      note: "Primary source for FY24–FY25 revenue ($350.0B / $402.8B), Google Services ($342.7B: Search $224.5B, YouTube ads $40.4B, Network $29.8B, Subs/platforms/devices $48.0B), Google Cloud ($58.7B), Other Bets ($1.5B), TAC ($59.9B), CapEx ($91.4B), and net income ($132.2B).",
    },
    {
      id: "alphabet-10k-2023",
      title: "Alphabet Inc. FY2021–FY2023 Form 10-K filings (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1652044",
      publishedDate: "2024-01",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Historical annual revenue and net income series: FY21 ($257.6B / $76.0B), FY22 ($282.8B / $60.0B), FY23 ($307.4B / $73.8B).",
    },
    {
      id: "doj-google-search",
      title: "United States v. Google LLC (Search antitrust case & remedies)",
      publisher: "U.S. Department of Justice / U.S. District Court (D.C.)",
      url: "https://www.justice.gov/atr/case/us-and-plaintiff-states-v-google-llc",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
      note: "Judge Amit Mehta's August 2024 monopoly liability ruling and 2025 behavioral remedies decision barring exclusive default contracts while declining Chrome/Android divestiture.",
    },
    {
      id: "doj-google-adtech",
      title: "United States v. Google LLC (Ad-tech antitrust case)",
      publisher: "U.S. Department of Justice / U.S. District Court (E.D. Va.)",
      url: "https://www.justice.gov/atr/case/us-and-plaintiff-states-v-google-llc-2023",
      publishedDate: "2025",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
      note: "Judge Leonie Brinkema's April 2025 ruling on publisher ad servers (DFP) and ad exchanges (AdX) tying, followed by behavioral interoperability remedies.",
    },
    {
      id: "alphabet-wiz-2026",
      title: "Google completes acquisition of Wiz ($32B)",
      publisher: "Alphabet / Google Official Release",
      url: "https://abc.xyz/investor/",
      publishedDate: "2026-03",
      accessedDate: "2026-12-26",
      type: "Official company release",
      note: "Agreement announced in 2025 and completed March 2026 — Google's largest acquisition in history, joining Google Cloud.",
    },
    {
      id: "wiki-google",
      title: "Google — History, products, acquisitions & Alphabet restructuring",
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
      asset: "Ecosystem flow, money flow & FY21–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
