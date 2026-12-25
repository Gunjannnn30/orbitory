import type { CompanyBook } from "../types";

export const metaBook: CompanyBook = {
  slug: "meta",
  name: "Meta",
  editionNumber: "Story 05",
  subtitle:
    "How a Harvard social network scaled to 3.58B daily users, $201.0B revenue, and an audacious open-weight AI & Reality Labs bet",
  parentRelationship:
    "Independent publicly listed company: Meta Platforms, Inc. (NASDAQ: META; renamed from Facebook, Inc. in October 2021; IPO May 18, 2012). Co-founder, Chairman & CEO Mark Zuckerberg holds majority voting control through dual-class Class B super-voting shares.",
  currentStatus:
    "Publicly listed (NASDAQ: META) · FY25 revenue $201.0B, net income $60.5B, Reality Labs -$19.2B op loss, 3.58B Dec DAP",
  founded: "February 4, 2004 in Cambridge, Massachusetts",
  founders: ["Mark Zuckerberg", "Eduardo Saverin", "Andrew McCollum", "Dustin Moskovitz", "Chris Hughes"],
  headquarters: "Menlo Park, California, United States",
  geographies:
    "Global across Facebook, Instagram, WhatsApp, Messenger, and Threads (core consumer apps blocked in mainland China and select jurisdictions).",
  primaryOffering:
    "Family of Apps (Facebook, Instagram, WhatsApp, Messenger, Threads) powered by AI recommendation feeds & Advantage+ ad auctions, open-weight Llama AI models, and Reality Labs (Quest VR/MR headsets, Ray-Ban Meta smart glasses).",
  oneMinuteSummary:
    "Launched in a Harvard dorm room on February 4, 2004 as TheFacebook, Meta turned real-identity social networking into the planet's largest portfolio of free daily apps — cemented by landmark acquisitions of Instagram (2012, ~$1B), WhatsApp (2014, ~$19B), and Oculus VR (2014, ~$2B). Twice left for dead — first during the 2012 mobile transition, then after Apple's 2021 App Tracking Transparency shock and the 2022 ad slump — Meta roared back via AI-recommended Reels, Advantage+ automated ads, a ruthless 2023 'Year of Efficiency,' and open-weight Llama AI models. In FY25, Meta reached 3.58B daily active people (Dec 2025), crossed $200B revenue for the first time ($201.0B: $198.8B Family of Apps, $2.2B Reality Labs), and earned $60.5B net income — absorbing a $19.2B Reality Labs loss and $69.7B CapEx sprint.",
  readingTimeMinutes: 32,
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
        summary: "People messaging, watching Reels, sharing Stories, and following creators daily.",
        steps: [
          "Opens Facebook, Instagram, WhatsApp, Messenger, or Threads for free",
          "Watches AI-curated short-form Reels and Stories matched to personal interests",
          "Generates clicks, watch-time, and messaging signals that refine AI ranking",
        ],
      },
      {
        role: "Family of Apps",
        summary: "AI recommendation & real-time advertising auction engine ($198.8B FY25).",
        steps: [
          "Ranks organic posts alongside Advantage+ automated ad creatives every millisecond",
          "Rebuilds targeting using first-party on-platform signals post-Apple ATT",
          "Expands click-to-message commerce across WhatsApp in India, Brazil, and SEA",
        ],
      },
      {
        role: "Advertisers & SMBs",
        summary: "Millions of direct-to-consumer brands, local businesses, and global marketers.",
        steps: [
          "Runs measurable performance campaigns optimizing directly for purchases or leads",
          "Uses Meta AI tools to generate ad variations, backgrounds, and audience bids",
          "Supplies ~97%+ of Meta's $201.0B consolidated annual revenue",
        ],
      },
      {
        role: "Reality Labs & AI Infra",
        summary: "GPU clusters, open-weight Llama models, Quest headsets, and AI glasses.",
        steps: [
          "Releases Llama weights openly to commoditize competing foundation-model layers",
          "Ships Ray-Ban Meta AI glasses and Quest MR headsets ($2.2B FY25 revenue)",
          "Absorbs -$19.2B FY25 operating loss to pursue ownership of the next hardware OS",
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
        detail: "Digital advertising across Facebook, Instagram, Reels, Stories, and WhatsApp business messaging — up +22.4% from $162.4B in FY24.",
      },
      {
        actor: "Hardware & Software Buyers",
        action: "Pay Reality Labs ($2.2B FY25)",
        detail: "Quest VR/MR headsets, Ray-Ban Meta smart glasses, and Horizon/VR app store purchases (FY24: ~$2.1B).",
      },
      {
        actor: "AI Clusters & R&D Labs",
        action: "Absorb CapEx & Reality Labs burn",
        detail: "FY25 capital expenditures hit $69.7B (incl. finance lease principal) alongside Reality Labs' -$19.2B operating loss (over $21.4B in segment costs).",
      },
      {
        actor: "Meta Shareholders",
        action: "Own $60.5B FY25 net income",
        detail: "Earnings remaining after Family of Apps operations, Reality Labs R&D losses, massive AI depreciation, and taxes.",
      },
    ],
    definitionsNote:
      "Note: Exact FY25 SEC Form 10-K consolidated revenue was $200,966M (~$201.0B): Family of Apps $198,759M and Reality Labs $2,207M. FY24 totaled $164,501M: Family of Apps $162,355M and Reality Labs $2,146M. Reality Labs operating loss widened from -$13.7B (FY22) to -$16.1B (FY23), -$17.7B (FY24), and -$19.2B (FY25).",
  },
  timeline: [
    {
      date: "2004-02",
      title: "TheFacebook launched in a Harvard dorm",
      summary: "Mark Zuckerberg and college co-founders created a verified university directory tied to .edu emails, sparking instant trust and rapid campus-by-campus expansion.",
      category: "Origin",
      citeIds: ["meta-10k-2025", "wiki-meta"],
    },
    {
      date: "2006-09",
      title: "News Feed revolutionizes social media",
      summary: "Launched September 2006, News Feed replaced manual profile checking with an automatically updated stream — sparking initial user outrage before becoming the blueprint for every modern social app.",
      category: "Product",
      citeIds: ["wiki-meta"],
    },
    {
      date: "2007-11",
      title: "Beacon ad backlash teaches early privacy lessons",
      summary: "Facebook's controversial Beacon tracker broadcast users' third-party purchases to friends without clear consent; intense backlash forced Zuckerberg to shut it down and offer a public apology.",
      category: "Regulation & Labor",
      citeIds: ["wiki-meta"],
    },
    {
      date: "2012-05",
      title: "Nasdaq IPO at $38/share & post-IPO slump",
      summary: "On May 18, 2012, Facebook staged a historic IPO marred by trading glitches and Wall Street panic that it lacked a mobile ad model; shares briefly slid below half the IPO price before mobile feeds clicked.",
      category: "Funding & Listing",
      citeIds: ["wiki-meta"],
    },
    {
      date: "2012-09",
      title: "Instagram acquired for ~$1B",
      summary: "Announced in April 2012 and closed September 6, 2012, the tiny 13-employee mobile photo app transformed into one of the highest-return acquisitions in business history.",
      category: "Acquisition",
      citeIds: ["wiki-meta"],
    },
    {
      date: "2014-07 & 2014-10",
      title: "Oculus VR (~$2B) & WhatsApp (~$19B) close",
      summary: "Closed Oculus in July 2014 to seed next-gen spatial hardware and WhatsApp on October 6, 2014 to secure private messaging across Europe, Latin America, and India.",
      category: "Acquisition",
      citeIds: ["wiki-meta"],
    },
    {
      date: "2018–2019",
      title: "Cambridge Analytica scandal & $5B FTC fine",
      summary: "Unauthorized data harvesting affecting tens of millions triggered global congressional hearings and a record $5B U.S. FTC privacy penalty in July 2019 alongside stricter oversight rules.",
      category: "Regulation & Labor",
      citeIds: ["ftc-meta-2019", "wiki-meta"],
    },
    {
      date: "2021-04",
      title: "Apple App Tracking Transparency (ATT) shock",
      summary: "iOS 14.5 allowed iPhone users to block cross-app ad tracking with one tap — erasing billions in high-margin targeting signal and exposing Meta's vulnerability to mobile OS gatekeepers.",
      category: "Crisis & Exit",
      citeIds: ["wiki-meta", "meta-10k-2025"],
    },
    {
      date: "2021-10",
      title: "Facebook rebrands as Meta Platforms, Inc.",
      summary: "Signaled Mark Zuckerberg's long-horizon bet on VR/AR headsets, smart glasses, and spatial computing under the newly broken-out Reality Labs reporting segment.",
      category: "Product",
      citeIds: ["meta-10k-2025", "wiki-meta"],
    },
    {
      date: "2022–2023",
      title: "'Year of Efficiency' cuts 20,000+ roles; ad rebound begins",
      summary: "After net income fell to $23.2B in FY22 and stock plunged sharply, Zuckerberg named 2023 the 'Year of Efficiency' — flattening layers, refocusing on AI Reels, and driving FY23 net income up +69% to $39.1B.",
      category: "Crisis & Exit",
      citeIds: ["meta-10k-historical", "wiki-meta"],
    },
    {
      date: "2023-02 & 2023-07",
      title: "Open-weight Llama debuts; Threads launches",
      summary: "Meta released the Llama family of open-weight large language models in 2023, followed by text app Threads on July 5, 2023 — signing up tens of millions inside Instagram's social graph within days.",
      category: "Product",
      citeIds: ["meta-ai-llama", "wiki-meta"],
    },
    {
      date: "2025-11",
      title: "Meta defeats FTC breakup bid at District Court",
      summary: "On November 18, 2025, Judge James E. Boasberg ruled the FTC failed to prove Meta held a personal social networking monopoly against fierce rivals TikTok and YouTube. The FTC filed notice of appeal in January 2026.",
      category: "Regulation & Labor",
      citeIds: ["ftc-meta-ruling-2025"],
    },
    {
      date: "2025-12",
      title: "FY25 tops $201.0B revenue & 3.58B Dec DAP",
      summary: "Family of Apps hit $198.8B (+22.4% YoY) with $60.5B consolidated net income and $69.7B CapEx, offsetting Reality Labs' -$19.2B operating loss.",
      category: "Market",
      citeIds: ["meta-10k-2025"],
    },
  ],
  growthSeries: {
    title: "Meta Consolidated Revenue & Net Income (FY22–FY25)",
    subtitle: "Disclosed annual SEC Form 10-K figures · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Exact matching calendar years ending December 31 (FY22 through FY25).",
    sourceNote: "Meta Platforms, Inc. FY22–FY25 Form 10-K filings (SEC EDGAR CIK 0001326801).",
    citeIds: ["meta-10k-2025", "meta-10k-historical"],
    primaryLabel: "Total Revenue ($B)",
    primaryPoints: [
      { period: "FY22", value: 116.6 },
      { period: "FY23", value: 134.9 },
      { period: "FY24", value: 164.5 },
      { period: "FY25", value: 201.0 },
    ],
    secondaryLabel: "Net Income ($B)",
    secondaryPoints: [
      { period: "FY22", value: 23.2 },
      { period: "FY23", value: 39.1 },
      { period: "FY24", value: 62.4 },
      { period: "FY25", value: 60.5 },
    ],
    caveat: "Over FY22–FY25, revenue climbed +72% ($116.6B → $201.0B) and net income rose +161% ($23.2B → $60.5B) even as Reality Labs operating losses widened every year (-$13.7B, -$16.1B, -$17.7B, -$19.2B).",
  },
  strategicBets: [
    {
      title: "Acquiring Instagram (~$1B) & WhatsApp (~$19B)",
      when: "2012–2014",
      bet: "Spend ~$20B combined before IPO maturity to buy mobile-native photo sharing and global private messaging ahead of rivals.",
      whyItMadeSense:
        "Protected Meta's social graph during the chaotic shift from desktop web browsers to iPhones and cheap global Android phones.",
      outcome:
        "Anchored a 3.58B daily active people network generating $198.8B in FY25 Family of Apps revenue — surviving the FTC's 2025 trial bid to force divestitures (under appeal).",
      tradeoff:
        "Triggered years of antitrust scrutiny, political backlash, and allegations of 'buy-or-bury' competition tactics.",
      analysisLabel: "Observed outcome",
      citeIds: ["meta-10k-2025", "ftc-meta-ruling-2025", "wiki-meta"],
    },
    {
      title: "Fast-copying Stories & Reels inside existing graphs",
      when: "2016–2023",
      bet: "Integrate ephemeral Stories (popularized by Snapchat) and short-form vertical Reels (popularized by TikTok) directly inside Instagram and Facebook.",
      whyItMadeSense:
        "Matching breakthrough formats inside billion-user apps neutralizes youth attrition far faster than inventing separate standalone apps from scratch.",
      outcome:
        "Neutralized Snapchat's growth momentum and rebuilt watch-time growth globally across Reels AI recommendations.",
      tradeoff:
        "Critics argue cloning rival formats discourages independent startup innovation and crowds out close-friend updates.",
      analysisLabel: "Observed outcome",
      citeIds: ["meta-10k-2025", "wiki-meta"],
    },
    {
      title: "AI recommendation feeds & Advantage+ ad automation",
      when: "2022–present",
      bet: "Shift feeds from purely social-graph posts toward AI-ranked interest discovery while automating targeting and creative testing post-Apple ATT.",
      whyItMadeSense:
        "Apple's iOS 14.5 privacy shift broke third-party pixel tracking; on-platform AI behavioral prediction restored ad ROI without needing external tracking IDs.",
      outcome:
        "Sparked a stunning revenue surge from $116.6B (FY22) to $201.0B (FY25, +22% YoY in FY25 alone).",
      tradeoff:
        "Drove FY25 capital expenditures up sharply to $69.7B to keep GPU clusters ahead of ranking demand.",
      analysisLabel: "Observed outcome",
      citeIds: ["meta-10k-2025", "meta-10k-historical"],
    },
    {
      title: "Open-weight Llama AI strategy",
      when: "2023–present",
      bet: "Release frontier-grade Llama model weights freely to researchers and developers instead of locking them behind a paid API.",
      whyItMadeSense:
        "If foundation models become cheap open commodities, closed AI labs cannot tax Meta — and global developers optimize tooling around Meta's architecture.",
      outcome:
        "Made Meta a pillar of open-source AI ecosystems while powering Meta AI assistant integrations across WhatsApp, Instagram, and smart glasses.",
      tradeoff:
        "Spends billions training massive models without collecting direct API subscription fees like OpenAI or Anthropic.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["meta-ai-llama", "meta-10k-2025"],
    },
    {
      title: "Reality Labs: Quest VR/MR & Ray-Ban Meta AI glasses",
      when: "2014–present",
      bet: "Absorb nearly $20B/yr in R&D losses to invent post-smartphone spatial computing headsets and lightweight AI-powered eyeglasses.",
      whyItMadeSense:
        "Having been kneecapped by Apple's ATT policy, Meta refuses to build the next decade's primary interface on top of a rival's operating system.",
      outcome:
        "Ray-Ban Meta smart glasses gained real consumer momentum, though total Reality Labs revenue ($2.2B FY25) still sits dwarfed by its -$19.2B operating loss.",
      tradeoff:
        "Cumulative operating losses exceed $66B across FY22–FY25 alone — a staggering tax on shareholder earnings only dual-class control sustains.",
      analysisLabel: "Mixed outcome",
      citeIds: ["meta-10k-2025", "meta-10k-historical"],
    },
  ],
  criticisms: [
    {
      theme: "Youth safety, mental health & algorithmic design",
      period: "Ongoing",
      summary:
        "Lawmakers, researchers, whistleblowers, and dozens of U.S. state attorneys general allege engagement-maximizing feeds, endless scroll, and beauty filters expose teens to anxiety, body-image harm, and compulsive use.",
      companyResponse:
        "Meta launched Teen Accounts with stricter default privacy and time limits, expanded parental supervision tools, and cites billions spent on safety engineering and automated content moderation.",
      citeIds: ["meta-10k-2025", "wiki-meta"],
    },
    {
      theme: "Data privacy history & Cambridge Analytica legacy",
      period: "Both",
      summary:
        "From 2007's Beacon backlash to the 2018 Cambridge Analytica scandal — resulting in a landmark $5B FTC penalty in July 2019 — critics argue Meta repeatedly prioritized rapid growth over user privacy protections.",
      companyResponse:
        "Meta established independent privacy review committees, expanded end-to-end encryption across Messenger and WhatsApp, and highlights compliance investments under GDPR and U.S. consent decrees.",
      citeIds: ["ftc-meta-2019", "wiki-meta"],
    },
    {
      theme: "Antitrust scrutiny over past acquisitions",
      period: "Ongoing",
      summary:
        "Regulators alleged Meta's buyouts of Instagram and WhatsApp stifled nascent social rivals. Although Meta won at the District Court in November 2025 (citing TikTok and YouTube competition), the FTC filed notice of appeal in January 2026.",
      companyResponse:
        "Meta contends those acquisitions dramatically improved app reliability, security, and monetization while global consumers face fierce daily competition for attention.",
      citeIds: ["ftc-meta-ruling-2025"],
    },
    {
      theme: "Reality Labs cash burn & dual-class governance",
      period: "Ongoing",
      summary:
        "Because Mark Zuckerberg holds majority voting control through super-voting Class B shares, public investors cannot block multi-decade Reality Labs losses (-$19.2B in FY25 alone) or surging $69.7B AI CapEx.",
      companyResponse:
        "Meta argues long-horizon founder control enables ambitious platform R&D that short-term quarterly Wall Street pressure would prematurely kill.",
      citeIds: ["meta-10k-2025"],
    },
    {
      theme: "Elections, misinformation & content moderation whiplash",
      period: "Both",
      summary:
        "Operating the primary public square for billions puts Meta in crossfire from both ends of the political spectrum — accused simultaneously of amplifying polarization/scams and over-policing lawful speech.",
      companyResponse:
        "Meta adjusts policies globally — pivoting toward community-driven context systems in major markets while investing against coordinated fraud and scam networks.",
      citeIds: ["wiki-meta", "meta-10k-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "Family Daily Active People (DAP)",
      shortLabel: "Daily planetary reach",
      plainDefinition: "Estimated deduplicated unique individuals opening at least one Family of Apps product (Facebook, Instagram, WhatsApp, or Messenger) on an average day.",
      formula: "Deduplicated daily active users across core apps",
      workedExample: "Illustrative: Growing from 3.35B (Dec 2024) to 3.58B (Dec 2025) adds ~230M additional people every single day (+6.9% YoY).",
      decisionUse: "Sets the absolute global ceiling for attention, messaging scale, and ad inventory.",
      caveat: "Deduplicating users across separate apps relies on internal matching estimates that may contain minor overlap.",
      companyObservedValue: "3.58B (Dec 2024: 3.35B)",
      companyObservedPeriod: "December 2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["meta-10k-2025"],
    },
    {
      term: "Total Consolidated Revenue",
      shortLabel: "Top-line scale",
      plainDefinition: "Combined revenue across Family of Apps ($198.8B) and Reality Labs ($2.2B).",
      formula: "Family of Apps + Reality Labs revenue",
      workedExample: "Illustrative: Crossing $200B for the first time ($201.0B in FY25) reflects +22.2% YoY growth over FY24 ($164.5B).",
      decisionUse: "Measures overall advertiser appetite and AI monetization momentum.",
      caveat: "Nearly 99% remains tied to digital advertising cycles.",
      companyObservedValue: "$201.0B (FY24: $164.5B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["meta-10k-2025"],
    },
    {
      term: "Family of Apps Revenue",
      shortLabel: "Core ad engine",
      plainDefinition: "Advertising and business-messaging revenue earned across Facebook, Instagram, Messenger, WhatsApp, and Threads.",
      formula: "Ad impressions × Average price per ad + Other FoA revenue",
      workedExample: "Illustrative: $198.8B ÷ $201.0B ≈ 98.9% of Meta's consolidated FY25 top line.",
      decisionUse: "Isolates Meta's core high-margin cash engine from experimental hardware.",
      caveat: "Sensitive to macro marketing budgets, retail holiday demand, and China cross-border advertiser spend.",
      companyObservedValue: "$198.8B (FY24: $162.4B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["meta-10k-2025"],
    },
    {
      term: "Reality Labs Revenue & Operating Loss",
      shortLabel: "Hardware R&D burn",
      plainDefinition: "Revenue from Quest headsets and smart glasses minus all segment R&D, manufacturing, and marketing costs.",
      formula: "Reality Labs Revenue − Reality Labs Costs & Expenses",
      workedExample: "Illustrative: $2.2B rev − ~$21.4B expenses = -$19.2B operating loss in FY25 (vs. -$17.7B in FY24).",
      decisionUse: "Quantifies the exact annual price of pursuing post-smartphone platform ownership.",
      caveat: "Primarily reflects long-term R&D expensing rather than steady-state unit hardware gross margin.",
      companyObservedValue: "$2.2B rev / -$19.2B op loss",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["meta-10k-2025"],
    },
    {
      term: "Consolidated Net Income & Net Margin",
      shortLabel: "Bottom-line earnings",
      plainDefinition: "Earnings remaining after Family of Apps profits absorb Reality Labs losses, AI infrastructure depreciation, and taxes.",
      formula: "Net Income ÷ Total Revenue × 100",
      workedExample: "Illustrative: $60.5B ÷ $201.0B ≈ 30.1% net margin in FY25 (vs. $62.4B / 37.9% in FY24).",
      decisionUse: "Captures real bottom-line cash power after funding Meta's $19.2B hardware lab.",
      caveat: "Impacted by taxes, legal accruals, and soaring GPU/data-center depreciation.",
      companyObservedValue: "$60.5B (~30.1% margin)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Calculated",
      citeIds: ["meta-10k-2025"],
    },
    {
      term: "Capital Expenditures (incl. Finance Leases)",
      shortLabel: "AI cluster spending",
      plainDefinition: "Annual cash and finance-lease principal invested in hyperscale data centers, AI accelerators, custom silicon, and networking.",
      formula: "Additions to property & equipment + principal payments on finance leases",
      workedExample: "Illustrative: Surged +87% from $37.3B (FY24) to $69.7B (FY25) — more than double FY23's $27.1B.",
      decisionUse: "Measures how aggressively Meta is scaling compute for Reels ranking, Advantage+ ads, and Llama.",
      caveat: "Includes finance lease principal payments per Meta's preferred reporting definition.",
      companyObservedValue: "$69.7B (FY24: $37.3B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["meta-10k-2025"],
    },
    {
      term: "Implied Annual Revenue per Daily Active Person",
      shortLabel: "Global monetization lens",
      plainDefinition: "Rough annual Family of Apps revenue generated per average December daily active person worldwide.",
      formula: "Family of Apps Revenue ÷ Dec DAP (illustrative proxy)",
      workedExample: "Illustrative: $198.8B ÷ 3.58B ≈ $55.5/yr per global daily user (vastly higher in North America than Asia-Pacific).",
      decisionUse: "Tracks how efficiently Meta converts daily attention into advertiser budgets.",
      caveat: "Uses year-end Dec DAP as a denominator proxy — blends huge geographic ARPU gaps across regions.",
      companyObservedValue: "~$55.5/DAP (illustrative)",
      companyObservedPeriod: "FY2025 (derived from 10-K)",
      valueStatus: "Calculated",
      citeIds: ["meta-10k-2025"],
    },
    {
      term: "Per-App Standalone Revenue (Instagram vs. WhatsApp)",
      shortLabel: "Undisclosed app split",
      plainDefinition: "Separate annual revenue, ad margins, and operating profits for Instagram, Facebook, WhatsApp, and Threads individually.",
      formula: "Not publicly broken out",
      workedExample: "Illustrative only: Meta consolidates every social and messaging app inside one Family of Apps segment.",
      decisionUse: "Would reveal how rapidly WhatsApp business messaging scales alongside Instagram Reels.",
      caveat: "Not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "3.58 billion daily people — funding AI ads, Llama, and smart glasses",
      lead: "Meta runs the planet's largest portfolio of free social and messaging apps, turning unmatched global attention into a $201.0B revenue powerhouse.",
      paragraphs: [
        {
          text: "Nearly half of the human race opens at least one Meta app on an average day — 3.58 billion deduplicated people in December 2025 across Facebook, Instagram, WhatsApp, and Messenger. Unlike Apple (hardware margins), Amazon (logistics and cloud), or Microsoft (enterprise software seats), Meta earns nearly 99% of its $201.0B FY25 revenue from one remarkably efficient business: Family of Apps digital advertising ($198.8B).",
          citeIds: ["meta-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "That concentration makes Meta unusually dramatic to watch. Twice in its history, investors pronounced it finished — first during the 2012 shift from PCs to smartphones, then in 2022 when Apple's privacy rules collided with TikTok's surge and plunging ad budgets. Both times, Mark Zuckerberg pivoted aggressively, rebuilt core infrastructure, and emerged far larger than before.",
          citeIds: ["meta-10k-historical", "wiki-meta"],
          kind: "analysis",
        },
        {
          text: "Today Meta channels its extraordinary Family of Apps cash flows into two colossal future bets: first, hyperscale AI data centers ($69.7B FY25 CapEx) powering automated Advantage+ ads, Reels ranking, and open-weight Llama models; second, Reality Labs — absorbing -$19.2B in FY25 operating losses to invent lightweight AI glasses and mixed-reality headsets.",
          citeIds: ["meta-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "This monograph explores Meta's full story: a Harvard dorm launch, early News Feed and Beacon clashes, the legendary $20B Instagram/WhatsApp acquisitions, Cambridge Analytica's reckoning, the 'Year of Efficiency,' and the governance tension of building global digital infrastructure under single-founder control.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Family DAP vs. single-app users",
          body: "Someone opening both Instagram and WhatsApp on Tuesday counts once inside Family Daily Active People (3.58B in Dec 2025), eliminating double-counting and showing Meta's true reach across the global population.",
          kind: "disclosed",
          citeIds: ["meta-10k-2025"],
        },
        {
          title: "Concept primer: Dual-class founder voting control",
          body: "Like Alphabet, Meta issues super-voting Class B shares (10 votes each) alongside public Class A shares (1 vote). That guarantees Mark Zuckerberg majority voting authority — letting him fund ~$19B annual Reality Labs losses that typical public boards would quickly slash.",
          kind: "reporting",
          citeIds: ["meta-10k-2025", "wiki-meta"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Why real identity cracked early social networking wide open",
      lead: "Before TheFacebook launched on February 4, 2004, social sites like Myspace and Friendster ran on pseudonyms and glittery pages. Tying profiles to real college emails unlocked instant trust.",
      paragraphs: [
        {
          text: "In early 2004 inside Harvard's Kirkland House, 19-year-old sophomore Mark Zuckerberg — alongside co-founders Eduardo Saverin, Andrew McCollum, Dustin Moskovitz, and Chris Hughes — coded TheFacebook, an online campus directory letting students post real photos, classes, and relationship status. Within a day, over a thousand Harvard students signed up; within weeks, more than half the undergraduate body logged in daily.",
          citeIds: ["wiki-meta"],
          kind: "reporting",
        },
        {
          text: "The secret sauce was disciplined scarcity. Instead of dumping the site onto the open web where spam and anonymity erode trust, TheFacebook expanded strictly one university at a time: first Columbia, Stanford, and Yale, then hundreds of colleges, then high schools in 2005, and finally anyone over 13 with an email address in September 2006. Every new campus arrived with dense pre-existing friend groups ready to connect on day one.",
          citeIds: ["wiki-meta"],
          kind: "reporting",
        },
        {
          text: "Two early product shocks forged Meta's risk-tolerant culture. In September 2006, Facebook introduced News Feed — replacing static profile-hopping with a central real-time stream of friends' updates. Students furiously organized protest groups demanding it be removed; Zuckerberg refused after data showed engagement was actually soaring, accidentally inventing the modern social feed. A year later, November 2007's Beacon ad program crossed the line — broadcasting users' external store purchases without clear opt-in — forcing a humiliating shutdown and apology.",
          citeIds: ["wiki-meta"],
          kind: "reporting",
        },
        {
          text: "Relocating to Palo Alto (and later Menlo Park), Zuckerberg famously rejected a $1B Yahoo buyout offer in 2006, recruited Google executive Sheryl Sandberg as COO in 2008 to build a world-class self-serve advertising engine, and quietly prepared Facebook for the toughest test in tech history: moving off desktop browsers onto tiny smartphone screens.",
          citeIds: ["wiki-meta"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Local network density",
          body: "Launching a social network to 100,000 random strangers worldwide feels empty. Launching to 1,000 students inside one dormitory feels electric because you actually know half the faces — a timeless growth lesson for marketplaces and communities.",
          kind: "analysis",
        },
        {
          title: "The Sheryl Sandberg ad engine",
          body: "Zuckerberg built the habit; Sandberg helped translate Google's auction-ad playbook into a social context — replacing banner ads with measurable targeted placements that scaled Facebook into a multi-billion-dollar cash generator.",
          kind: "reporting",
          citeIds: ["wiki-meta"],
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Two near-death reinventions on the climb past $200B",
      lead: "Few giants survive one existential platform shift; Meta survived mobile, survived regulatory storms, survived Apple's privacy cut, and survived TikTok.",
      paragraphs: [
        {
          text: "Facebook's May 18, 2012 Nasdaq IPO ($38/share) initially looked like a disaster. Technical glitches marred opening trades, Wall Street panicked that mobile usage generated almost zero ad revenue, and shares sank sharply into September 2012. Yet in the span of five weeks before listing, Zuckerberg pulled off a bold defensive gamble: buying 13-person mobile photo app Instagram for ~$1B (closed Sept 6, 2012). Mobile News Feed ads clicked soon after, turning skeptics into believers.",
          citeIds: ["wiki-meta"],
          kind: "reporting",
        },
        {
          text: "In 2014, Facebook doubled down with two breathtaking bets: Oculus VR (~$2B, closed July 2014) to plant a flag inside future virtual reality headsets, and WhatsApp (~$19B, closed October 6, 2014) — a tiny team running the dominant messaging utility across Europe, Latin America, and India. Critics gasped at $19B for a company charging $1/year without ads; over the next decade, those three acquisitions cemented global reach past three billion daily people.",
          citeIds: ["wiki-meta"],
          kind: "reporting",
        },
        {
          text: "Reputational storms hit hard between 2018 and 2021. The Cambridge Analytica scandal sparked global hearings and a record $5B U.S. FTC penalty in July 2019. Then, in April 2021, Apple launched App Tracking Transparency (ATT) on iOS 14.5 — letting iPhone users block cross-app tracking with a tap. Combined with TikTok stealing youth time and post-pandemic ad slowdowns, Meta's FY22 net income crashed to $23.2B, and the October 2021 'Meta' rebrand drew fierce Wall Street mockery.",
          citeIds: ["ftc-meta-2019", "meta-10k-historical", "wiki-meta"],
          kind: "reporting",
        },
        {
          text: "Zuckerberg's 2023 comeback was ferocious. Declaring the 'Year of Efficiency,' Meta cut over 20,000 roles, flattened middle management, shifted feeds to AI-recommended Reels, automated ads with Advantage+, launched open-weight Llama models, and debuted Threads (July 5, 2023). Net income roared back to $39.1B (FY23) and $62.4B (FY24). In November 2025, Meta defeated the FTC's District Court bid to break up Instagram and WhatsApp (now under FTC appeal) — ending FY25 at $201.0B revenue.",
          citeIds: ["ftc-meta-ruling-2025", "meta-ai-llama", "meta-10k-2025", "meta-10k-historical"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Concept primer: What Apple ATT actually broke",
          body: "Before April 2021, mobile apps shared a unique phone identifier (IDFA). If you browsed sneakers inside a store app, Facebook knew to show you those exact sneakers — and confirm when you bought them. ATT turned tracking opt-in, slashing direct attribution accuracy overnight.",
          kind: "analysis",
        },
        {
          title: "Why Meta won Round 1 of FTC v. Meta (Nov 2025)",
          body: "Judge James E. Boasberg concluded the FTC's narrow 'personal social networking' market ignored fierce daily competition from TikTok and YouTube for user hours — declining to unwind Instagram or WhatsApp. The FTC appealed in January 2026.",
          kind: "reporting",
          citeIds: ["ftc-meta-ruling-2025"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "From friend updates to planetary AI entertainment engines",
      lead: "Open Instagram or Facebook today and the biggest shift isn't cosmetic: AI recommendation models now serve videos from strangers alongside updates from close friends.",
      paragraphs: [
        {
          text: "For fifteen years, Meta's core asset was the 'social graph' — a map of who knows whom. TikTok proved an 'interest graph' — predicting what makes you laugh or linger even from accounts you don't follow — could unlock far deeper watch time. Rather than surrendering, Meta poured tens of billions into massive GPU recommendation clusters that blend friend Stories, creator Reels, and Threads discussions seamlessly inside one algorithmic stream.",
          citeIds: ["meta-10k-2025"],
          kind: "analysis",
        },
        {
          text: "On the private messaging side, WhatsApp and Messenger function as critical everyday telecom utilities across Brazil, India, Mexico, Indonesia, and Europe — often replacing SMS, email, and even storefront websites. Small merchants run click-to-WhatsApp ads on Instagram and close sales directly inside chat threads, opening a durable business-messaging growth lane alongside traditional feeds.",
          citeIds: ["meta-10k-2025"],
          kind: "analysis",
        },
        {
          text: "For marketers, Meta's breakthrough product is Advantage+ — automated AI campaign tooling that increasingly chooses audience targeting, placement, budgets, and creative variations with minimal manual tweaking. By moving intelligence onto on-platform behavior (what users watch, save, pause on, and message), Meta regained targeting accuracy without needing third-party cookies.",
          citeIds: ["meta-10k-2025"],
          kind: "reporting",
        },
        {
          text: "Inside Reality Labs, Meta develops two distinct hardware futures: Quest headsets (affordable mixed-reality gaming and media devices) and Ray-Ban Meta smart glasses — stylish everyday frames embedding cameras, microphones, open-ear audio, and Meta AI assistants. Glasses unexpectedly emerged as a runaway consumer hit compared to heavier headsets, offering an early glimpse of wearable ambient AI.",
          citeIds: ["meta-10k-2025"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Social graph vs. interest graph",
          body: "A social graph asks: 'What did your college roommate post today?' An interest graph asks: 'Which 20-second woodworking clip will hold your attention longest?' Shifting toward AI interest discovery unlocked far more watchable inventory across Instagram and Facebook.",
          kind: "analysis",
        },
        {
          title: "Why open-weight Llama matters inside Meta's apps",
          body: "Deploying open-weight Llama models inside Meta AI lets billions of WhatsApp and Instagram users chat, translate, and edit images at ultra-low inference cost without paying per-token API tolls to an outside lab.",
          kind: "analysis",
          citeIds: ["meta-ai-llama"],
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "An ad engine so profitable it absorbs a $19.2B annual lab",
      lead: "Strip away Reality Labs for one moment and Meta's Family of Apps stands among the highest-margin cash generators in global corporate history.",
      paragraphs: [
        {
          text: "Meta's FY22–FY25 trajectory reveals breathtaking operating leverage. Total revenue surged +72% in three years: $116.6B (FY22), $134.9B (FY23), $164.5B (FY24), and $201.0B (FY25). Net income roared back even faster — jumping +161% from $23.2B (FY22) to $39.1B (FY23), $62.4B (FY24), and $60.5B (FY25), maintaining an extraordinary ~30.1% consolidated net margin despite colossal hardware and AI R&D.",
          citeIds: ["meta-10k-2025", "meta-10k-historical"],
          kind: "disclosed",
        },
        {
          text: "Look inside the two segments and the asymmetry is startling. In FY25, Family of Apps generated $198.8B (~98.9% of total sales, up from $162.4B in FY24). Reality Labs produced just $2.2B in revenue against over $21.4B in costs and expenses — resulting in a -$19.2B operating loss (widening sequentially from -$13.7B in FY22, -$16.1B in FY23, and -$17.7B in FY24). Meta literally funded a Fortune-scale R&D lab every single year purely out of ad profits.",
          citeIds: ["meta-10k-2025", "meta-10k-historical"],
          kind: "disclosed",
        },
        {
          text: "Why is Meta's ad business so resilient compared to legacy media? Because performance ads scale down to the corner bakery and neighborhood dentist. Millions of tiny businesses with no Madison Avenue agency click 'Boost' or enable Advantage+ and immediately see purchases or WhatsApp inquiries — creating deep, diversified advertiser demand with no single dominant client.",
          citeIds: ["meta-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Capital intensity, however, is climbing steeply. FY25 CapEx (including finance lease principal) jumped +87% to $69.7B (up from $37.3B in FY24 and $27.1B in FY23) — pouring money into massive GPU clusters, cooling infrastructure, and custom AI training silicon. Every dollar of AI data-center spending raises future depreciation expense, explaining why investors monitor FY26–FY27 margins so closely.",
          citeIds: ["meta-10k-2025", "meta-10k-historical"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Performance ads vs. brand ads",
          body: "Brand ads (like a Super Bowl commercial) build vague long-term awareness and are easy to cut during recessions. Performance ads on Instagram pay back directly in measurable website checkouts or chat leads — making them far stickier inside merchant budgets.",
          kind: "analysis",
        },
        {
          title: "Cumulative Reality Labs burn (FY22–FY25)",
          body: "Adding FY22 (-$13.7B), FY23 (-$16.1B), FY24 (-$17.7B), and FY25 (-$19.2B) yields ~$66.7B in operating losses over just four years — demonstrating extraordinary conviction (or stubbornness, depending on whom you ask).",
          kind: "disclosed",
          citeIds: ["meta-10k-2025", "meta-10k-historical"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Never depend on another company's operating system again",
      lead: "A single iPhone privacy pop-up cost Meta billions. Everything it does in hardware and open-weight AI flows from one obsession: owning its own platform layer.",
      paragraphs: [
        {
          text: "To understand Mark Zuckerberg's seemingly erratic bets on VR headsets, smart glasses, and open-weight AI, trace the trauma of Apple's ATT rollout. Because Facebook and Instagram run inside Apple's iOS and Google's Android, Apple could rewrite platform rules overnight and siphon billions out of Meta's revenue pipeline. Owning the next computing interface — whether worn on the face as AI glasses or mixed-reality headsets — is strategic insurance against ever being taxed or throttled again.",
          citeIds: ["meta-10k-2025", "wiki-meta"],
          kind: "analysis",
        },
        {
          text: "Meta's open-weight Llama strategy follows the exact same anti-gatekeeper playbook. If closed labs like OpenAI or Anthropic capture a durable monopoly over frontier intelligence, downstream app companies pay steep API rents forever. By giving away Llama weights freely to startups, universities, and cloud hosts, Meta encourages the entire software industry to standardize on open tooling — commoditizing its complement while keeping compute and distribution power inside Menlo Park.",
          citeIds: ["meta-ai-llama"],
          kind: "analysis",
        },
        {
          text: "Notice, too, how aggressively Meta defends its core perimeter: buy promising threats early when permitted (Instagram, WhatsApp, Oculus), copy breakout formats shamelessly when buyouts aren't an option (Stories, Reels, Threads), and out-spend competitors on automated ad AI infrastructure.",
          citeIds: ["wiki-meta", "meta-10k-2025"],
          kind: "analysis",
        },
        {
          text: "The sharpest trade-off is focus versus financial risk. Spending $69.7B on annual CapEx and absorbing -$19.2B in Reality Labs losses simultaneously leaves zero margin for strategic complacency if global digital ad spending slows sharply.",
          citeIds: ["meta-10k-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Open-weight vs. closed API AI",
          body: "Closed labs keep trained neural weights secret and charge per token over an API. Open-weight releases (like Llama) publish model files publicly so anyone can download, fine-tune, and run them locally under custom licenses — shrinking pricing power for closed model sellers.",
          kind: "analysis",
          citeIds: ["meta-ai-llama"],
        },
        {
          title: "Why Meta calls it 'commoditizing your complement'",
          body: "Classic tech strategy: push down the price of inputs your core business relies on (here, AI models and VR ecosystems) so more of the industry's profits pool around what only you control (3.58B daily human attention).",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Relentless A/B testing, shameless fast-following, and ROAS truth",
      lead: "Meta's product culture has little patience for ego-driven originality — it prizes verified retention metrics, speed of iteration, and measurable ROI for small advertisers.",
      paragraphs: [
        {
          text: "Most tech teams hesitate to copy a rival's format out of pride. Meta treats proven user behaviors as open industry primitives: Snapchat invented ephemeral vertical Stories, so Instagram shipped Stories in 2016 and surged past Snapchat's daily scale. TikTok mastered endless vertical short video, so Meta pushed Reels hard across both Instagram and Facebook. The PM lesson is sobering: distribution beats novelty when a great format plugs directly into an existing billion-user habit.",
          citeIds: ["wiki-meta", "meta-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Second, Meta pairs massive user intuition with ruthless quantitative experimentation. Every pixel, button placement, Reels swipe delay, and ad insertion ratio runs continuously through live holdout experiments measuring both session retention and ad conversion lift — explaining how News Feed survived 2006 backlash and why Advantage+ scaled so quickly post-ATT.",
          kind: "analysis",
        },
        {
          text: "Third, notice the magic of WhatsApp's radical restraint. While Facebook's desktop app grew cluttered with marketplaces, groups, and widgets, WhatsApp protected ultra-fast loading on cheap $100 Android phones with flaky rural networks — keeping trust and daily open rates unmatched across developing markets.",
          kind: "analysis",
        },
        {
          text: "Where does Meta's PM engine occasionally stumble? Over-optimizing short-term engagement metrics. Pushing polarizing, clickbait, or hyper-addictive suggested clips lifts minutes spent this week — yet silently damages user trust, sparks youth-safety regulation, and leaves nostalgic users longing for quieter feeds full of actual friends.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "PM takeaway: Measure long-term satisfaction, not just clicks",
          body: "Pure time-spent metrics treat outraged doom-scrolling identically to joyful connection. Adding quality surveys, friend-interaction weights, and teen guardrails protects the long-run brand moat advertisers actually rely on.",
          kind: "analysis",
        },
        {
          title: "Threads: piggybacking on an existing graph",
          body: "Importing Instagram followers directly into Threads let Meta onboard tens of millions of users inside days — proving one more time how zero-friction identity onboarding slashes cold-start failure rates.",
          kind: "reporting",
          citeIds: ["wiki-meta"],
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Youth safety, privacy ghosts, and unchecked founder voting power",
      lead: "Shaping daily attention for 3.58 billion humans places Meta squarely inside civilization's hardest debates over mental health, democracy, and speech.",
      paragraphs: [
        {
          text: "Meta's deepest ongoing crisis involves children and teenagers. Lawmakers across the U.S., EU, and Australia, alongside state attorneys general lawsuits, allege addictive recommendation loops, late-night notifications, and comparison-heavy feeds worsen youth anxiety and depression. Meta points to mandatory Teen Accounts with restricted messaging, default privacy caps, daily time reminders, and parental supervision controls — yet public skepticism remains fierce.",
          citeIds: ["meta-10k-2025", "wiki-meta"],
          kind: "reporting",
        },
        {
          text: "Data-privacy distrust lingers from Cambridge Analytica — the 2018 revelation that user profile data spilled to political consultants — culminating in the FTC's historic $5B penalty in July 2019 and a sweeping 20-year consent order restricting data handling. European GDPR regulators have likewise levied massive fines regarding transatlantic data transfers and behavioral-ad consent requirements.",
          citeIds: ["ftc-meta-2019", "wiki-meta"],
          kind: "reporting",
        },
        {
          text: "On antitrust, Meta won a major courtroom battle on November 18, 2025 when U.S. District Judge James E. Boasberg rejected the FTC's bid to force divestitures of Instagram and WhatsApp, finding dynamic rivalry from TikTok and YouTube disproved monopoly power. However, the FTC filed notice of appeal in January 2026 — leaving long-run structural scrutiny unresolved.",
          citeIds: ["ftc-meta-ruling-2025"],
          kind: "reporting",
        },
        {
          text: "Finally, Wall Street critics regularly question Meta's corporate governance: Mark Zuckerberg's dual-class voting lock insulates Reality Labs (-$66.7B cumulative FY22–FY25 operating losses) and escalating AI spending ($69.7B FY25 CapEx) from shareholder vetoes. Admirers call it visionary founder stewardship; skeptics call it unaccountable empire-building.",
          citeIds: ["meta-10k-2025", "meta-10k-historical"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "The regulation squeeze in Europe",
          body: "Under EU privacy and competition rules (GDPR, DMA), Meta faces intense limits on combining data across apps without explicit user consent — prompting paid ad-free subscription experiments in Europe that test Meta's core 'free with ads' social contract.",
          kind: "reporting",
          citeIds: ["meta-10k-2025"],
        },
        {
          title: "Open-weight AI safety debate",
          body: "Supporters praise Llama for democratizing AI research and keeping power from concentrating in two closed labs; critics warn that once powerful weights are downloaded publicly, safety guardrails can be stripped away by bad actors.",
          kind: "analysis",
          citeIds: ["meta-ai-llama"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Surging AI monetization meets decade-scale hardware patience",
      lead: "Entering 2027, Meta commands rare operational momentum — combining $201.0B top-line scale with an unmatched 3.58B daily active audience.",
      paragraphs: [
        {
          text: "Few analysts in late 2022 imagined Meta crossing $200B in annual revenue within three years. Yet Advantage+ automated ads, Reels watch-time growth, and business messaging pushed FY25 revenue to $201.0B (+22.2% YoY) with $60.5B net income — restoring Meta as one of the premier compounding machines in global equities while keeping Instagram and WhatsApp intact after its 2025 District Court victory.",
          citeIds: ["meta-10k-2025", "ftc-meta-ruling-2025"],
          kind: "disclosed",
        },
        {
          text: "At the same time, Meta stands mid-leap inside its most expensive infrastructure transformation ever: $69.7B in FY25 CapEx dedicated to next-generation GPU clusters powering AI agents, video understanding, ad creative generation, and open-weight Llama successors — alongside growing consumer traction in Ray-Ban Meta AI smart glasses.",
          citeIds: ["meta-10k-2025", "meta-ai-llama"],
          kind: "disclosed",
        },
        {
          text: "Four core unknowns define Meta's coming chapter: (1) Can AI-driven ad growth keep outpacing steep depreciation from $69.7B+ annual CapEx? (2) Will Ray-Ban smart glasses and mixed-reality headsets ever reach mass-market iPhone scale — narrowing Reality Labs' -$19.2B loss? (3) How will youth-safety laws reshape teen feeds globally? And (4) how does the FTC's appeal of FTC v. Meta resolve?",
          citeIds: ["meta-10k-2025", "ftc-meta-ruling-2025"],
          kind: "unknown",
        },
        {
          text: "Whatever the verdict on metaverse glasses, Meta's biography leaves one unmistakable lesson: social distribution paired with adaptive engineering agility is extraordinarily hard to kill — so long as leadership ruthlessly sheds yesterday's playbook when the platform shifts.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "What remains undisclosed",
          body: "Meta does not disclose standalone annual revenue or profit for Instagram, Facebook, WhatsApp, or Threads individually, exact Ray-Ban Meta smart-glasses unit shipments, or standalone AR/VR unit margins inside Reality Labs.",
          kind: "unknown",
        },
        {
          title: "Key watch items for FY26–FY27",
          body: "Track (1) ad-impression volume vs. average price-per-ad growth, (2) CapEx and operating-margin trends as AI depreciation builds, (3) WhatsApp business-messaging momentum, and (4) Reality Labs loss trajectory versus smart-glasses adoption.",
          kind: "analysis",
          citeIds: ["meta-10k-2025"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Advertiser, everyday user, creator & AI developer perspectives (contextualized)",
    note: "General themes observed across small marketers, global users, creators, and open-source engineers — qualitative context, not formal polling.",
    items: [
      {
        role: "Small Business Advertiser",
        dateContext: "2025–2026",
        summary: "SMBs consistently cite Instagram Reels, click-to-WhatsApp ads, and Advantage+ automation as one of the highest-ROI digital acquisition channels on earth — even when rising CPM auctions squeeze smaller margins.",
        citeIds: ["meta-10k-2025"],
      },
      {
        role: "Everyday User",
        dateContext: "2025–2026",
        summary: "Users depend heavily on WhatsApp groups and enjoy Instagram Reels discovery and Ray-Ban AI glasses, while frequently expressing frustration over suggested stranger content crowding out close friends.",
        citeIds: ["wiki-meta", "meta-10k-2025"],
      },
      {
        role: "Parent & Youth-Safety Advocate",
        dateContext: "2025–2026",
        summary: "Parents welcome default Teen Account restrictions and time reminders, yet many remain deeply concerned that endless short-video loops are hard for adolescents to self-regulate.",
        citeIds: ["wiki-meta"],
      },
      {
        role: "Open-Source AI Developer",
        dateContext: "2025–2026",
        summary: "Engineers credit Meta's open-weight Llama releases with dramatically lowering private inference costs, accelerating fine-tuning research, and preventing closed labs from monopolizing frontier intelligence.",
        citeIds: ["meta-ai-llama", "meta-10k-2025"],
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
      note: "Primary source for FY24/FY25 consolidated revenue ($164.5B / $201.0B), Family of Apps ($162.4B / $198.8B), Reality Labs ($2.1B / $2.2B rev; -$17.7B / -$19.2B op loss), net income ($62.4B / $60.5B), CapEx incl. finance leases ($37.3B / $69.7B), and Dec DAP (3.35B / 3.58B).",
    },
    {
      id: "meta-10k-historical",
      title: "Meta Platforms, Inc. FY2022–FY2023 Form 10-K filings (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1326801",
      publishedDate: "2024-02",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Historical annual series (Dec 31 fiscal years): FY22 ($116.6B rev, $23.2B net inc, -$13.7B RL op loss, $31.2B CapEx) and FY23 ($134.9B rev, $39.1B net inc, -$16.1B RL op loss, $27.1B CapEx).",
    },
    {
      id: "ftc-meta-2019",
      title: "FTC imposes $5 billion penalty on Facebook over privacy violations",
      publisher: "Federal Trade Commission",
      url: "https://www.ftc.gov/news-events/news/press-releases/2019/07/ftc-imposes-5-billion-penalty-sweeping-new-privacy-restrictions-facebook",
      publishedDate: "2019-07-24",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
      note: "Record privacy settlement following Cambridge Analytica data-handling violations.",
    },
    {
      id: "ftc-meta-ruling-2025",
      title: "FTC v. Meta Platforms, Inc. (District Court ruling Nov 2025 & FTC appeal)",
      publisher: "Federal Trade Commission / Wikipedia summary",
      url: "https://en.wikipedia.org/wiki/FTC_v._Meta",
      publishedDate: "2025-11-18",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
      note: "Judge James E. Boasberg ruled for Meta on Nov 18, 2025 citing TikTok and YouTube competition; FTC filed notice of appeal in January 2026.",
    },
    {
      id: "meta-ai-llama",
      title: "Meta AI — Open-weight Llama model family",
      publisher: "Meta AI Official Site",
      url: "https://www.llama.com/",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Official company site",
    },
    {
      id: "wiki-meta",
      title: "Meta Platforms — History, News Feed, acquisitions, ATT & rebrand",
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
      asset: "Platform flow, money flow & FY22–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
