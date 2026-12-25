import type { CompanyBook } from "../types";

export const microsoftBook: CompanyBook = {
  slug: "microsoft",
  name: "Microsoft",
  editionNumber: "Story 03",
  subtitle:
    "How Satya Nadella pivoted the Windows giant into a $331.8B cloud, enterprise software, and AI-infrastructure titan",
  parentRelationship:
    "Independent publicly listed company: Microsoft Corporation (NASDAQ: MSFT; IPO March 13, 1986). Fiscal year ends June 30. Holds a ~27% as-converted diluted ownership stake in OpenAI Group PBC (valued at ~$135B at the October 2025 recapitalization) with model and IP rights extending through 2032.",
  currentStatus:
    "Publicly listed (NASDAQ: MSFT) · FY26 revenue $331.8B, operating income $155.2B, and GAAP net income $133.7B (fiscal year ended June 30, 2026)",
  founded: "April 4, 1975 in Albuquerque, New Mexico",
  founders: ["Bill Gates", "Paul Allen"],
  headquarters: "Redmond, Washington, United States",
  geographies:
    "Global — enterprise IT departments, Azure cloud regions, Microsoft 365 commercial and consumer seats, GitHub, LinkedIn, Dynamics 365, and Xbox gaming ecosystems worldwide.",
  primaryOffering:
    "Microsoft 365 (Office + Copilot), Azure & Intelligent Cloud, Windows, GitHub, LinkedIn, Dynamics 365, Nuance clinical AI, Xbox & Activision Blizzard gaming, and enterprise AI infrastructure.",
  oneMinuteSummary:
    "Founded by Bill Gates and Paul Allen in Albuquerque in 1975 to write BASIC interpreters for early hobbyist microcomputers, Microsoft invented the modern software-licensing model by supplying MS-DOS to IBM in 1980–1981 and ruling the desktop era with Windows and Office. After surviving a landmark 2000 U.S. antitrust ruling and stumbling catastrophically in smartphones under Steve Ballmer, Microsoft staged the rarest comeback in corporate history under CEO Satya Nadella (appointed February 2014). Embracing cloud computing (Azure), subscription software (Microsoft 365), Linux and open source (GitHub), enterprise acquisitions (LinkedIn, Nuance, Activision Blizzard), and an early multibillion-dollar OpenAI alliance, Microsoft surged to $331.8B in revenue, $155.2B in operating income, and $133.7B in GAAP net income in FY26 (ended June 30, 2026).",
  readingTimeMinutes: 33,
  visual: {
    orbitIndex: 3,
    orbitRadius: 19.2,
    planetSize: 1.54,
    orbitSpeed: 0.027,
    startAngle: 3.1,
    color: "#00a4ef",
    secondaryColor: "#0c4a6e",
    tagline: "Windows pioneer reborn as the world's enterprise cloud & Copilot backbone.",
    regionLabel: "Global (Redmond HQ)",
    foundingYear: 1975,
    parentNote: "Public (NASDAQ: MSFT) · FY ends June 30",
  },
  flowDiagram: {
    title: "How Microsoft bundles cloud, productivity, developer tools, and AI",
    caption: "Orbitory-created original diagram of Microsoft's enterprise platform flywheel.",
    nodes: [
      {
        role: "Enterprises & Developers",
        summary: "Fortune 500 companies, SMBs, hospitals, schools, and software engineers.",
        steps: [
          "Runs daily email, spreadsheets, Teams meetings, and Copilot inside Microsoft 365",
          "Hosts databases, mission-critical ERP workloads, and AI inference on Azure",
          "Writes, reviews, and deploys code with GitHub, VS Code, and GitHub Copilot",
        ],
      },
      {
        role: "Microsoft Platform",
        summary: "Unites identity (Entra), productivity, developer workflows, and cloud infra.",
        steps: [
          "Cross-sells Azure, security, and Copilot through multi-year enterprise agreements",
          "Embeds OpenAI frontier models alongside multi-model choices inside Azure AI Foundry",
          "Enforces compliance, data residency, and zero-trust governance across products",
        ],
      },
      {
        role: "Ecosystem & Partners",
        summary: "OpenAI strategic alliance, global systems integrators, and PC OEMs.",
        steps: [
          "Azure trains and serves OpenAI models while holding IP rights through 2032",
          "OEM manufacturers pre-install Windows across laptops, desktops, and workstations",
          "LinkedIn links global professionals, recruiters, sales teams, and B2B advertisers",
        ],
      },
      {
        role: "Azure Data Centers",
        summary: "Global hyperscale footprint powering enterprise AI & SaaS workloads.",
        steps: [
          "Builds custom data centers, subsea networking, and long-term energy contracts",
          "Balances $116.0B FY26 capital spending against multi-year cloud contracts",
          "Operates sovereign and regulated clouds for banking, defense, and healthcare",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Microsoft Corporation",
    caption: "Orbitory-created original diagram based on Microsoft FY25–FY26 SEC Form 10-K filings (FY ends June 30).",
    steps: [
      {
        actor: "Enterprise & SMB Seats",
        action: "Pay Productivity & Business Processes",
        detail: "FY26 reached $140.0B (up from $120.8B in FY25), led by Microsoft 365 Commercial/Consumer, LinkedIn, and Dynamics 365.",
      },
      {
        actor: "Cloud & AI Customers",
        action: "Pay Intelligent Cloud ($137.8B FY26)",
        detail: "Up from $106.3B in FY25 (+29.7% YoY); Azure and other cloud services grew 34% in FY25 and accelerated to 41% in FY26.",
      },
      {
        actor: "PC Buyers, Gamers & Advertisers",
        action: "Pay More Personal Computing ($54.1B FY26)",
        detail: "Windows OEM licenses, Xbox/Activision Blizzard gaming content, Surface devices, and Bing search advertising.",
      },
      {
        actor: "Shareholders & CapEx Build",
        action: "Balance $133.7B profit & $116.0B CapEx",
        detail: "FY26 operating income hit $155.2B (~46.8% operating margin) and net income $133.7B (~40.3% net margin), self-funding massive AI data-center expansion.",
      },
    ],
    definitionsNote:
      "Fiscal calendar note: Microsoft's fiscal year ends June 30 (FY25 ended June 30, 2025; FY26 ended June 30, 2026) — six months shifted from calendar-year peers. Segment figures reflect Microsoft's August 2024 recast moving commercial Microsoft 365 components into Productivity and Business Processes.",
  },
  timeline: [
    {
      date: "1975-04",
      title: "Founded in Albuquerque for the Altair 8800",
      summary: "Childhood friends Bill Gates and Paul Allen built a BASIC programming interpreter for the pioneering Altair 8800 kit computer after seeing it on Popular Electronics, incorporating Microsoft on April 4, 1975.",
      category: "Origin",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "1980–1981",
      title: "IBM PC deal crowns MS-DOS as the industry standard",
      summary: "Microsoft licensed 86-DOS (renaming it MS-DOS) and famously retained non-exclusive rights to sell the operating system to rival PC clone makers, turning software licensing into a global tollbooth.",
      category: "Market",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "1986-03",
      title: "Nasdaq IPO raises $61M at $21 per share",
      summary: "Microsoft went public on March 13, 1986 under ticker MSFT, creating one of the defining wealth-compounding equities of modern capitalism.",
      category: "Funding & Listing",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "1990–1995",
      title: "Office suite & Windows 95 define the global desktop",
      summary: "Bundling Word, Excel, and PowerPoint alongside the breakthrough Windows 95 graphical shell locked corporate knowledge workers into Microsoft ecosystems for decades.",
      category: "Product",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "1998–2001",
      title: "U.S. v. Microsoft antitrust trial & breakup reversal",
      summary: "After Judge Thomas Penfield Jackson ordered a corporate split on June 7, 2000 over Internet Explorer bundling, an appeals court overturned the breakup and settled in November 2001 on behavioral limits.",
      category: "Regulation & Labor",
      citeIds: ["doj-microsoft-2001", "wiki-microsoft"],
    },
    {
      date: "2000-01",
      title: "Steve Ballmer becomes CEO; profits soar as mobile slips",
      summary: "Revenue and enterprise server profits tripled under Ballmer, yet Windows Phone, Vista stumbles, and the iPhone/Android surge left Microsoft fighting from behind in consumer mobile.",
      category: "Market",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "2010–2011",
      title: "Windows Azure & Office 365 seed the cloud transition",
      summary: "Commercial cloud infrastructure launched in 2010, followed by subscription Office 365 in 2011 — quietly building the foundations for the company's second era.",
      category: "Product",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "2014-02",
      title: "Satya Nadella named CEO; cultural reset begins",
      summary: "Nadella shifted Microsoft from a 'know-it-all' Windows defense fortress to a 'learn-it-all' cloud-first, mobile-first platform supporting iOS, Android, and Linux.",
      category: "Market",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "2015-07",
      title: "$7.6B Nokia impairment closes mobile hardware chapter",
      summary: "Microsoft wrote down virtually the entire value of Ballmer's Nokia handset acquisition and cut 7,800 roles, clearing the deck to focus resources on cloud and enterprise software.",
      category: "Crisis & Exit",
      citeIds: ["microsoft-nokia-2015"],
    },
    {
      date: "2016-12",
      title: "LinkedIn acquired for $26.2B",
      summary: "Completed December 8, 2016, the deal added the world's largest professional identity graph, recruiting tools, and a durable B2B advertising pillar inside Productivity.",
      category: "Acquisition",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "2018-10",
      title: "GitHub acquired for $7.5B",
      summary: "Completed October 26, 2018, the acquisition stunned open-source skeptics — yet preserved GitHub's independence and turned Microsoft into the undisputed home of software developers.",
      category: "Acquisition",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "2019–2023",
      title: "OpenAI alliance scales; Nuance ($19.7B) closes",
      summary: "Microsoft invested $1B in OpenAI in 2019 and expanded by multibillions in 2023, integrating generative AI into Azure, Office Copilot, and GitHub while acquiring healthcare-AI leader Nuance (March 4, 2022).",
      category: "Acquisition",
      citeIds: ["microsoft-nuance-2022", "microsoft-openai-2025"],
    },
    {
      date: "2023-10",
      title: "Activision Blizzard acquired for $68.7B",
      summary: "Microsoft's largest acquisition ever closed October 13, 2023 after lengthy UK and U.S. regulatory battles, adding Call of Duty, Warcraft, and Candy Crush to Xbox and Game Pass.",
      category: "Acquisition",
      citeIds: ["wiki-activision-deal"],
    },
    {
      date: "2025-09 & 2025-10",
      title: "EU Teams settlement & OpenAI PBC restructuring",
      summary: "In September 2025, Brussels accepted binding commitments unbundling Teams from Office suites. Weeks later, OpenAI restructured into a PBC, converting Microsoft's stake to ~27% (~$135B) with IP rights through 2032 and an incremental $250B Azure commitment.",
      category: "Regulation & Labor",
      citeIds: ["eu-teams-2025", "microsoft-openai-2025"],
    },
    {
      date: "2026-06",
      title: "FY26 hits $331.8B revenue & $133.7B net income",
      summary: "Azure surged 41% in FY26 as Intelligent Cloud hit $137.8B and Productivity reached $140.0B, while annual CapEx jumped to $116.0B to power global AI infrastructure.",
      category: "Market",
      citeIds: ["microsoft-10k-2026"],
    },
  ],
  growthSeries: {
    title: "Microsoft Total Revenue & Net Income (FY22–FY26)",
    subtitle: "Disclosed SEC Form 10-K (fiscal years ended June 30) · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Exact matching June 30 fiscal years: FY22 through FY26 (FY26 covers July 1, 2025 – June 30, 2026).",
    sourceNote: "Microsoft Corporation FY22–FY26 Form 10-K filings (SEC EDGAR CIK 0000789019).",
    citeIds: ["microsoft-10k-2026", "microsoft-10k-historical"],
    primaryLabel: "Total Revenue ($B)",
    primaryPoints: [
      { period: "FY22", value: 198.3 },
      { period: "FY23", value: 211.9 },
      { period: "FY24", value: 245.1 },
      { period: "FY25", value: 281.7 },
      { period: "FY26", value: 331.8 },
    ],
    secondaryLabel: "Net Income ($B)",
    secondaryPoints: [
      { period: "FY22", value: 72.7 },
      { period: "FY23", value: 72.4 },
      { period: "FY24", value: 88.1 },
      { period: "FY25", value: 101.8 },
      { period: "FY26", value: 133.7 },
    ],
    caveat: "Microsoft's fiscal year ends June 30 — six months shifted from calendar-year peers like Alphabet, Amazon, and Meta. Over FY22–FY26, revenue expanded +67% and net income +84%.",
  },
  strategicBets: [
    {
      title: "Non-exclusive MS-DOS licensing to IBM & clone makers",
      when: "1980–1985",
      bet: "License the operating system rather than selling it outright, keeping full rights to sell DOS to every competing PC hardware maker.",
      whyItMadeSense:
        "Hardware commoditizes fast once clones arrive; owning the universal software layer meant Microsoft won no matter which OEM built the box.",
      outcome:
        "Turned Microsoft into the global standard of personal computing and created the operating leverage that funded Windows and Office.",
      tradeoff:
        "Concentrated dominance eventually made Microsoft the defining target of 1990s U.S. and European antitrust enforcement.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-microsoft", "doj-microsoft-2001"],
    },
    {
      title: "Cloud-first, subscription-first pivot (Azure & Microsoft 365)",
      when: "2014–2019",
      bet: "Cannibalize high-margin boxed Office CDs and Windows server licenses in favor of recurring cloud subscriptions and pay-as-you-go Azure compute.",
      whyItMadeSense:
        "Enterprise buyers were migrating away from on-premise data centers toward AWS and SaaS; defending legacy licensing would have trapped Microsoft in slow decline.",
      outcome:
        "Intelligent Cloud hit $137.8B and Productivity reached $140.0B in FY26, transforming predictable recurring cash flow into a $331.8B compounder.",
      tradeoff:
        "Required massive multi-year capital spending and painful cultural change away from Windows-first internal incentives.",
      analysisLabel: "Observed outcome",
      citeIds: ["microsoft-10k-2026", "wiki-microsoft"],
    },
    {
      title: "Embracing Linux, VS Code & acquiring GitHub ($7.5B)",
      when: "2015–2020",
      bet: "Reverse two decades of hostility toward open source by running Linux natively on Azure, building free VS Code, and buying GitHub.",
      whyItMadeSense:
        "Cloud developers lived in Linux and Git repositories; refusing to meet engineers where they worked meant losing the next generation of enterprise workloads.",
      outcome:
        "Won back developer trust and positioned GitHub Copilot as the breakout commercial coding-assistant product.",
      tradeoff:
        "Gave up proprietary lock-in on developer tools and sparked ongoing open-source licensing debates around AI code training.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-microsoft", "microsoft-10k-2026"],
    },
    {
      title: "Acquiring LinkedIn ($26.2B) & Nuance ($19.7B)",
      when: "2016–2022",
      bet: "Layer vertical business networks (LinkedIn professional graph) and regulated industry AI (Nuance clinical speech) onto core Office/Azure distribution.",
      whyItMadeSense:
        "Horizontal office tools become vastly stickier when paired with proprietary workflow graphs inside recruiting, sales, and hospital documentation.",
      outcome:
        "Both grew cleanly inside enterprise ecosystems, powering Dynamics, Sales Copilot, and healthcare ambient-note AI deployments.",
      tradeoff:
        "Combined $45.9B cash/stock outlay required strict operational autonomy so legacy bureaucracy wouldn't smother acquired cultures.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-microsoft", "microsoft-nuance-2022"],
    },
    {
      title: "Early OpenAI alliance & enterprise Copilot distribution",
      when: "2019–2026",
      bet: "Commit multibillions of cloud compute and cash to OpenAI, securing model/IP access and embedding Copilot across Word, Excel, Teams, GitHub, and Azure.",
      whyItMadeSense:
        "Bought Microsoft a multi-year head start packaging frontier generative AI for risk-averse Fortune 500 buyers without waiting years for internal lab breakthroughs.",
      outcome:
        "Helped accelerate Azure growth from 34% (FY25) to 41% (FY26), while the October 2025 recapitalization gave Microsoft a ~27% stake (~$135B), IP rights through 2032, and $250B in incremental Azure commitments.",
      tradeoff:
        "Triggered $116.0B in FY26 CapEx, loosened exclusivity (ending Microsoft's right of first refusal on OpenAI compute), and created growing overlap with OpenAI's own enterprise products.",
      analysisLabel: "Observed outcome",
      citeIds: ["microsoft-openai-2025", "microsoft-10k-2026"],
    },
    {
      title: "Acquiring Activision Blizzard ($68.7B) for Xbox scale",
      when: "2022–2023",
      bet: "Spend $68.7B in cash to acquire Call of Duty, World of Warcraft, and King mobile games to anchor Xbox Game Pass and cloud gaming.",
      whyItMadeSense:
        "Recurring gaming subscriptions require blockbuster franchises; buying King also gave Microsoft a long-missing foothold in mobile gaming.",
      outcome:
        "Closed October 2023 after brutal antitrust review, boosting gaming revenue — though console sales remain cyclical and streaming margins remain unproven.",
      tradeoff:
        "Massive capital lock-up outside Microsoft's higher-margin enterprise software core and ongoing studio-restructuring pressure.",
      analysisLabel: "Mixed outcome",
      citeIds: ["wiki-activision-deal", "microsoft-10k-2026"],
    },
  ],
  criticisms: [
    {
      theme: "Software bundling & cloud licensing antitrust",
      period: "Both",
      summary:
        "From the landmark 1998–2001 U.S. browser monopoly trial to modern European Commission proceedings over bundling Teams into Office suites and restrictive Azure licensing terms for rival clouds, competitors argue Microsoft systematically leverages existing desktop dominance to box out challengers.",
      companyResponse:
        "Microsoft settled the EU Teams investigation in September 2025 by agreeing to sell lower-priced Office suites without Teams and improve rival interoperability for 7–10 years, while emphasizing intense competition from AWS, Google Workspace, and Slack.",
      citeIds: ["doj-microsoft-2001", "eu-teams-2025", "wiki-microsoft"],
    },
    {
      theme: "Cybersecurity lapses & monoculture risk",
      period: "Ongoing",
      summary:
        "Because Fortune 500 firms and federal governments rely on Microsoft Entra, Exchange, Windows, and Azure simultaneously, high-profile nation-state breaches exposed how deeply a single vendor flaw can cascade across critical infrastructure.",
      companyResponse:
        "Microsoft launched its company-wide Secure Future Initiative (SFI), tying executive compensation to security milestones, redesigning identity key handling, and publishing expanded security telemetry.",
      citeIds: ["microsoft-10k-2026"],
    },
    {
      theme: "AI CapEx intensity & depreciation overhang",
      period: "Ongoing",
      summary:
        "With capital expenditures exploding from $64.6B in FY25 to $116.0B in FY26, skeptical investors question whether rapid GPU obsolescence and rising depreciation will compress Microsoft's historically lofty margins if enterprise Copilot seats renew slower than expected.",
      companyResponse:
        "Management points to demand exceeding available cloud capacity, multi-year contracted commercial backlogs, and flexible data-center assets adaptable across training and inference workloads.",
      citeIds: ["microsoft-10k-2026"],
    },
    {
      theme: "Workforce restructuring & AI copyright disputes",
      period: "Ongoing",
      summary:
        "Despite record profits, Microsoft conducted repeated layoffs across gaming studios and middle management to fund AI spending, while facing copyright lawsuits from authors, newsrooms, and open-source contributors over training data.",
      companyResponse:
        "Microsoft states it reallocates talent toward priority growth areas, offers enterprise customers IP indemnity on Copilot outputs, and strikes licensing agreements with selected content partners.",
      citeIds: ["microsoft-10k-2026", "wiki-microsoft"],
    },
  ],
  metricsChapter: [
    {
      term: "Total Revenue (FY ends June 30)",
      shortLabel: "Annual top line",
      plainDefinition: "Consolidated revenue across Microsoft's three reportable segments: Productivity & Business Processes, Intelligent Cloud, and More Personal Computing.",
      formula: "Sum of three operating segments",
      workedExample: "Illustrative: Growing from $281.7B (FY25) to $331.8B (FY26) adds +$50.1B in a single year (+17.8% YoY).",
      decisionUse: "Measures the scale and durability of combined enterprise software, cloud, and gaming demand.",
      caveat: "Fiscal year ends June 30 — compare carefully against calendar-year peers.",
      companyObservedValue: "$331.8B (FY25: $281.7B)",
      companyObservedPeriod: "FY2026 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["microsoft-10k-2026"],
    },
    {
      term: "Operating Income & Operating Margin",
      shortLabel: "Core business profitability",
      plainDefinition: "Profit generated by core operations before non-operating investment gains/losses, interest, and income taxes.",
      formula: "Operating Income ÷ Total Revenue × 100",
      workedExample: "Illustrative: $155.2B ÷ $331.8B ≈ 46.8% operating margin in FY26 (vs. $128.5B / 45.6% in FY25).",
      decisionUse: "Shows extraordinary software leverage even during an aggressive AI build-out.",
      caveat: "Server depreciation schedules materially influence operating margin over 5–6 year hardware cycles.",
      companyObservedValue: "$155.2B (~46.8% margin)",
      companyObservedPeriod: "FY2026 (Form 10-K)",
      valueStatus: "Calculated",
      citeIds: ["microsoft-10k-2026"],
    },
    {
      term: "GAAP Net Income & Net Margin",
      shortLabel: "Bottom-line profit",
      plainDefinition: "Earnings remaining after all operating expenses, R&D, interest, taxes, and equity-investment accounting items.",
      formula: "Net Income ÷ Total Revenue × 100",
      workedExample: "Illustrative: $133.7B ÷ $331.8B ≈ 40.3% net margin in FY26 (up from $101.8B in FY25).",
      decisionUse: "Captures total earnings power available for R&D, buybacks, dividends, and CapEx.",
      caveat: "Includes non-operating investment marks alongside core software earnings.",
      companyObservedValue: "$133.7B (~40.3% margin)",
      companyObservedPeriod: "FY2026 (Form 10-K)",
      valueStatus: "Calculated",
      citeIds: ["microsoft-10k-2026"],
    },
    {
      term: "Intelligent Cloud Segment Revenue",
      shortLabel: "Cloud & server engine",
      plainDefinition: "Revenue from Azure and other cloud services, SQL/Windows Server products, enterprise services, and GitHub enterprise infrastructure.",
      formula: "Reported segment revenue (post-FY25 recast)",
      workedExample: "Illustrative: Expanding from $106.3B (FY25) to $137.8B (FY26) represents +29.7% YoY growth.",
      decisionUse: "Tracks how rapidly enterprise IT budgets are shifting onto Microsoft's cloud.",
      caveat: "Not identical to standalone Azure revenue because on-premise server products remain inside the segment.",
      companyObservedValue: "$137.8B (FY25: $106.3B)",
      companyObservedPeriod: "FY2026 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["microsoft-10k-2026"],
    },
    {
      term: "Productivity & Business Processes Revenue",
      shortLabel: "Office, LinkedIn & Dynamics",
      plainDefinition: "Revenue from Microsoft 365 Commercial/Consumer, LinkedIn, and Dynamics 365 business applications.",
      formula: "Reported segment revenue (post-FY25 recast)",
      workedExample: "Illustrative: $140.0B in FY26 is +15.9% above FY25 ($120.8B) — roughly 42.2% of total Microsoft sales.",
      decisionUse: "Monitors pricing power, seat expansion, and Copilot attach across global knowledge workers.",
      caveat: "August 2024 recast shifted certain commercial Microsoft 365 revenues into this segment; compare recast years only.",
      companyObservedValue: "$140.0B (FY25: $120.8B)",
      companyObservedPeriod: "FY2026 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["microsoft-10k-2026"],
    },
    {
      term: "Azure Growth Rate (YoY)",
      shortLabel: "Hyperscaler momentum",
      plainDefinition: "Annual percentage revenue growth for Azure and other cloud services.",
      formula: "(Current-year Azure rev − Prior-year Azure rev) ÷ Prior-year × 100",
      workedExample: "Illustrative: Microsoft disclosed Azure growth accelerating from +34% (FY25) to +41% (FY26).",
      decisionUse: "Primary scorecard in the three-way hyperscaler race against AWS and Google Cloud.",
      caveat: "Growth rate is disclosed, while exact standalone Azure dollar revenue is not broken out in the Form 10-K.",
      companyObservedValue: "+41% YoY (FY25: +34%)",
      companyObservedPeriod: "FY2026 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["microsoft-10k-2026"],
    },
    {
      term: "Capital Expenditures (CapEx)",
      shortLabel: "AI infrastructure spend",
      plainDefinition: "Cash additions to property and equipment — predominantly hyperscale data centers, GPUs, networking, and power infrastructure.",
      formula: "Cash flow statement additions to property & equipment",
      workedExample: "Illustrative: CapEx jumped +79.6% from $64.6B (FY25) to $116.0B (FY26).",
      decisionUse: "Measures the upfront investment intensity required to supply global AI compute.",
      caveat: "Excludes certain finance-leased data-center obligations reported elsewhere in cash flow footnotes.",
      companyObservedValue: "$116.0B (FY25: $64.6B)",
      companyObservedPeriod: "FY2026 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["microsoft-10k-2026"],
    },
    {
      term: "Exact Azure Dollars & Standalone Copilot Churn",
      shortLabel: "Undisclosed internals",
      plainDefinition: "Exact standalone dollar revenue and margin for Azure separately from Server products, plus standalone paid Copilot seat retention and churn.",
      formula: "Not publicly reported",
      workedExample: "Illustrative only: Enterprise agreements bundle Office, security, Teams, and Copilot add-ons together, obscuring pure AI seat economics.",
      decisionUse: "Would verify net incremental willingness to pay for AI tools versus base software renewals.",
      caveat: "Not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The rarest feat in tech: winning two completely separate eras",
      lead: "Microsoft conquered the 1990s personal computer desktop — stumbled badly in smartphones — and then reinvented itself in the 2010s to become a $331.8B cloud and AI backbone.",
      paragraphs: [
        {
          text: "Corporate history is unforgiving to aging platform kings. IBM missed the PC software wave, BlackBerry missed touchscreens, and Yahoo missed search and mobile. Microsoft looked destined for that same slow fade in 2013: stuck defending Windows PCs as smartphones reshaped daily life, bruised by internal turf wars, and trailing Amazon Web Services in the emerging cloud. Instead, it pulled off one of the greatest second acts in modern business.",
          citeIds: ["wiki-microsoft"],
          kind: "analysis",
        },
        {
          text: "Under CEO Satya Nadella — appointed in February 2014 — Microsoft didn't merely launch new features; it rewired its identity. It swapped a closed 'Windows-at-all-costs' mindset for open-source collaboration, converted one-off boxed CDs into recurring Microsoft 365 subscriptions, poured tens of billions into global Azure data centers, and forged an early multibillion-dollar alliance with OpenAI years before rivals moved.",
          citeIds: ["microsoft-openai-2025", "wiki-microsoft"],
          kind: "reporting",
        },
        {
          text: "The financial result is astonishing scale combined with elite profitability. In FY26 (fiscal year ended June 30, 2026), Microsoft generated $331.8B in total revenue (+17.8% YoY), $155.2B in operating income (~46.8% operating margin), and $133.7B in GAAP net income (~40.3% net margin). Intelligent Cloud surged to $137.8B as Azure accelerated to 41% annual growth, alongside $140.0B in Productivity & Business Processes.",
          citeIds: ["microsoft-10k-2026"],
          kind: "disclosed",
        },
        {
          text: "This monograph traces Microsoft's complete arc — from two teenage coders writing BASIC in an Albuquerque motel to a hyperscale enterprise Titan spending $116.0B a year on AI data centers — explaining every pivotal deal, crisis, product shift, and regulatory clash in plain English.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Fiscal calendar warning (June 30 year-end)",
          body: "Unlike Alphabet, Amazon, and Meta — whose fiscal years end December 31 — Microsoft's fiscal year closes June 30. That means FY26 covers July 1, 2025 through June 30, 2026. Always align dates when comparing hyperscaler growth or CapEx.",
          kind: "disclosed",
          citeIds: ["microsoft-10k-2026"],
        },
        {
          title: "Concept primer: Software licensing vs. hardware",
          body: "Selling a laptop requires aluminum, batteries, factories, and shipping for every single buyer. Selling software costs millions to write once — then fractions of a penny to copy forever. Microsoft built its fortune on that near-zero marginal cost.",
          kind: "analysis",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Two Albuquerque hobbyists who invented the software industry",
      lead: "Before Microsoft, software was treated as a free throw-in tucked inside expensive computer boxes. Bill Gates and Paul Allen proved the code could be far more valuable than the metal.",
      paragraphs: [
        {
          text: "Bill Gates and Paul Allen met at Lakeside School in Seattle in the late 1960s, sneaking onto a Teletype terminal connected to a distant mainframe computer. By January 1975, the cover of Popular Electronics unveiled the Altair 8800 — a fragile hobbyist microcomputer kit with switches instead of a keyboard. Allen rushed to Gates's Harvard dorm room, and the pair realized the revolution needed a programming language: BASIC.",
          citeIds: ["wiki-microsoft"],
          kind: "reporting",
        },
        {
          text: "They called Altair maker MITS and claimed they had a working BASIC interpreter ready to demonstrate — despite having written zero lines of code. Working feverishly on a Harvard lab simulator without owning an Altair, Gates and Allen finished the program in weeks, flew to Albuquerque, watched it run on the very first try, and founded Micro-Soft on April 4, 1975. Gates soon dropped out of Harvard to run the fledgling company.",
          citeIds: ["wiki-microsoft"],
          kind: "reporting",
        },
        {
          text: "The pivotal stroke of commercial genius arrived in 1980, when corporate giant IBM scrambled to build its own personal computer using off-the-shelf Intel chips and needed an operating system fast. Rather than building one from scratch, Microsoft purchased rights to a rough operating system called 86-DOS from Seattle Computer Products, polished it into MS-DOS, and licensed it to IBM. Crucially, Gates refused to sell IBM exclusive ownership.",
          citeIds: ["wiki-microsoft"],
          kind: "reporting",
        },
        {
          text: "When Compaq, Dell, HP, and dozens of Asian manufacturers cloned IBM's open PC hardware design, IBM lost hardware exclusivity — yet every single clone still needed MS-DOS to boot. Microsoft collected a licensing fee on virtually every PC sold on earth without touching a factory floor. It remains perhaps the single smartest contractual decision in technology history.",
          citeIds: ["wiki-microsoft"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Why non-exclusive licensing won",
          body: "In plain English, an operating system (OS) is the traffic cop between hardware chips and apps like spreadsheets. By keeping permission to sell MS-DOS to IBM's competitors, Microsoft turned a hardware price war into free global distribution for its own software.",
          kind: "analysis",
        },
        {
          title: "The famous 'software shouldn't be free' letter",
          body: "In 1976, Gates penned an open letter to hobbyists furious that enthusiasts were copying Altair BASIC on paper tape without paying. That early stance established Microsoft's fierce commercial defense of software intellectual property for the next three decades.",
          kind: "reporting",
          citeIds: ["wiki-microsoft"],
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Desktop empire, antitrust trauma, mobile miss, and cloud rebirth",
      lead: "Microsoft's 51-year biography reads like three distinct corporations stitched together under one ticker symbol.",
      paragraphs: [
        {
          text: "After relocating to Washington state and going public on March 13, 1986 at $21 per share, Microsoft shifted from text-only DOS to graphical computing. Windows 3.0 gained traction, then Windows 95 — launched amid Rolling Stones music and midnight lines — conquered global homes and offices. Bundling Word, Excel, and PowerPoint into Microsoft Office crushed standalone rivals like Lotus 1-2-3 and WordPerfect, cementing near-monopoly margins across desktop computing.",
          citeIds: ["wiki-microsoft"],
          kind: "reporting",
        },
        {
          text: "Success bred fierce warfare. When Netscape's web browser threatened to turn Windows into a commodity layer, Microsoft bundled Internet Explorer free into Windows. In 1998, the U.S. Department of Justice sued. On June 7, 2000, Judge Thomas Penfield Jackson ordered Microsoft broken into two companies. Although an appeals court overturned the breakup — and a November 2001 settlement imposed behavioral rules instead — the grueling trial bruised Microsoft's culture just as Google and Apple emerged.",
          citeIds: ["doj-microsoft-2001", "wiki-microsoft"],
          kind: "reporting",
        },
        {
          text: "Under CEO Steve Ballmer (2000–2014), Microsoft's revenue and server profits actually soared — proving far stronger financially than critics remember — yet it suffered devastating strategic misses. Windows Vista staggered, Bing trailed Google decisively, and dismissing Apple's 2007 iPhone left Microsoft stranded when computing moved into pockets. Ballmer's desperate $7B+ Nokia handset buyout failed to ignite Windows Phone, culminating in a $7.6B impairment write-down in July 2015.",
          citeIds: ["microsoft-nokia-2015", "wiki-microsoft"],
          kind: "reporting",
        },
        {
          text: "Appointed in February 2014, former cloud chief Satya Nadella immediately ended internecine 'Windows-first' rivalries. He brought Office to iPads and iPhones, embraced Linux inside Azure, bought Minecraft, LinkedIn ($26.2B, Dec 2016), GitHub ($7.5B, Oct 2018), Nuance ($19.7B, Mar 2022), and Activision Blizzard ($68.7B, Oct 2023), and bet early on OpenAI in 2019. By October 2025, OpenAI's restructuring into a Public Benefit Corporation locked in Microsoft's ~27% initial diluted stake (~$135B), IP rights through 2032, and a $250B Azure commitment — fueling FY26's historic $331.8B milestone.",
          citeIds: ["microsoft-openai-2025", "microsoft-nuance-2022", "wiki-activision-deal", "microsoft-10k-2026"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "The Ballmer paradox",
          body: "Investors often label Steve Ballmer's 2000–2014 tenure a failure because MSFT stock traded flat for over a decade. Yet annual revenue roughly tripled during those years, and Ballmer greenlit Windows Azure (2010) and Office 365 (2011) — the exact launchpads Nadella used to soar.",
          kind: "analysis",
        },
        {
          title: "Inside the October 2025 OpenAI reset",
          body: "As OpenAI converted into OpenAI Group PBC (valued around $500B), Microsoft swapped its complex profit-sharing terms for a ~27% as-converted diluted equity stake (~$135B), kept IP/model access through 2032, surrendered exclusive cloud right-of-first-refusal, and secured $250B in incremental Azure commitments.",
          kind: "disclosed",
          citeIds: ["microsoft-openai-2025"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "The operating system of global corporate knowledge work",
      lead: "Open almost any Fortune 500 laptop at 9 a.m. and Microsoft owns the login screen, inbox, calendar, spreadsheet, chat channel, code repository, and cloud behind them.",
      paragraphs: [
        {
          text: "Microsoft's product architecture shines brightest through cohesion rather than isolated flashiness. Microsoft 365 bundles Outlook, Word, Excel, PowerPoint, SharePoint, OneDrive, and Teams under one enterprise contract; Microsoft Entra (formerly Azure Active Directory) controls employee logins and security permissions; Defender shields endpoints; and Microsoft 365 Copilot injects AI drafting, meeting summaries, and spreadsheet analysis right beside existing corporate documents.",
          citeIds: ["microsoft-10k-2026"],
          kind: "analysis",
        },
        {
          text: "Beneath productivity sits Intelligent Cloud — anchored by Azure, Microsoft's hyperscale competitor to AWS and Google Cloud. Enterprises already comfortable storing data in Windows Server and SQL Server found migrating to Azure far less disruptive than rewriting everything elsewhere. Today Azure spans virtual machines, managed databases, Kubernetes containers, sovereign government clouds, and Azure AI Foundry, where customers deploy OpenAI models alongside Anthropic, Meta Llama, and Mistral options.",
          citeIds: ["microsoft-10k-2026"],
          kind: "disclosed",
        },
        {
          text: "For software engineers, Microsoft accomplished an astonishing turnaround. By open-sourcing VS Code — now the planet's dominant code editor — and leaving GitHub largely independent after its $7.5B acquisition, Microsoft won the hearts of developers who once boycotted it. GitHub Copilot turned autocomplete into an AI pair programmer, giving Microsoft both top-of-funnel developer loyalty and a thriving recurring subscription layer.",
          citeIds: ["wiki-microsoft", "microsoft-10k-2026"],
          kind: "reporting",
        },
        {
          text: "Rounding out the empire are three distinct consumer and vertical pillars: LinkedIn (global careers, B2B marketing, and Sales Navigator), Dynamics 365 (enterprise CRM/ERP rivaling Salesforce and SAP), and More Personal Computing — spanning Windows OEM licensing, Surface hardware, Bing search ads, and Xbox gaming supercharged by Activision Blizzard's blockbuster catalog.",
          citeIds: ["wiki-activision-deal", "microsoft-10k-2026"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Enterprise Agreement (EA) bundling",
          body: "Large companies don't buy Word or Teams one employee at a time. They sign 3-year Enterprise Agreements covering tens of thousands of seats, security suites, and Azure credits on a single negotiated invoice — giving Microsoft unmatched cross-selling power and razor-low churn.",
          kind: "analysis",
        },
        {
          title: "Why Microsoft 365 beats point solutions for CIOs",
          body: "A standalone AI startup may boast a slicker interface, yet corporate buyers worry about data leaks, compliance audits, and vendor sprawl. Because Copilot runs inside existing Entra permissions and Microsoft legal indemnities, CIOs approve pilots dramatically faster.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "40% net margins funding a $116B annual AI infrastructure sprint",
      lead: "Very few enterprises in history have paired a $331.8B top line with 46.8% operating margins and accelerating double-digit growth.",
      paragraphs: [
        {
          text: "Microsoft's FY22–FY26 SEC filings tell a story of relentless compounding. Total revenue climbed steadily across June 30 fiscal years: $198.3B (FY22), $211.9B (FY23), $245.1B (FY24), $281.7B (FY25), and $331.8B (FY26) — +67% cumulative expansion in four years. Over the same span, GAAP net income jumped +84%, rising from $72.7B in FY22 to $133.7B in FY26, translating to an extraordinary ~40.3% net margin at mega-cap scale.",
          citeIds: ["microsoft-10k-2026", "microsoft-10k-historical"],
          kind: "disclosed",
        },
        {
          text: "Examine the FY26 segment split and the engine shift becomes unmistakable. Productivity & Business Processes delivered $140.0B (up +15.9% from $120.8B in FY25). Intelligent Cloud jumped +29.7% from $106.3B to $137.8B — driven by Azure surging 41% YoY (accelerating from 34% in FY25) — poised to overtake Productivity as Microsoft's largest division. Meanwhile, More Personal Computing held nearly flat at $54.1B (vs. $54.6B in FY25), shrinking to ~16.3% of total revenue.",
          citeIds: ["microsoft-10k-2026"],
          kind: "disclosed",
        },
        {
          text: "Why are Microsoft's margins so durable? Because recurring SaaS seats (Microsoft 365, LinkedIn, GitHub) require minimal incremental sales cost once signed, and corporate customers rarely rip out core identity, email, or Excel workflows during recessions. That predictable software cash flow acts like a sovereign treasury inside Redmond.",
          citeIds: ["microsoft-10k-2026"],
          kind: "analysis",
        },
        {
          text: "Yet AI computing is dramatically more capital-intensive than classic boxed software. Microsoft's cash capital expenditures surged from $64.6B in FY25 to $116.0B in FY26 (+79.6% YoY) — buying specialized Nvidia GPUs, custom silicon, power-grid interconnects, cooling systems, and massive data-center shells worldwide. Because physical servers depreciate over roughly 5–6 years rather than lasting forever like lines of code, monitoring whether Azure AI revenue comfortably covers rising depreciation is now Wall Street's #1 financial obsession.",
          citeIds: ["microsoft-10k-2026"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Concept primer: CapEx vs. depreciation",
          body: "When Microsoft spends $116.0B on data centers in FY26, cash leaves immediately — that's CapEx. Accounting spreads that cost over the hardware's useful life (say 5–6 years) on the income statement as depreciation expense. If GPU chips grow obsolete faster than expected, profits take a hit.",
          kind: "analysis",
        },
        {
          title: "Why More Personal Computing's share shrank",
          body: "Windows and Surface didn't collapse — PCs still produce a massive $54.1B annual pool. They simply got lapped by Azure cloud and Microsoft 365 compounding two to three times faster every single year.",
          kind: "disclosed",
          citeIds: ["microsoft-10k-2026"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Distribution + partnership beat engineering pride",
      lead: "Satya Nadella's defining strategic instinct is refusing to let ego block winning partnerships — even when it means sharing credit or cannibalizing legacy products.",
      paragraphs: [
        {
          text: "Consider the 2019 OpenAI bet in hindsight. Google invented the Transformer architecture inside its own labs, yet moved cautiously to protect Search. Microsoft, lacking a frontier model lab equal to DeepMind, cut a bold check for OpenAI, poured Azure compute into training GPT-3 and GPT-4, and gained exclusive commercial cloud rights during the breakout years of ChatGPT. Partnering bought Microsoft a decisive three-year enterprise head start.",
          citeIds: ["microsoft-openai-2025", "wiki-microsoft"],
          kind: "analysis",
        },
        {
          text: "At the same time, Microsoft hedged carefully against single-partner dependence. After OpenAI restructured in October 2025 — relinquishing Microsoft's right-of-first-refusal on new OpenAI compute while locking in $250B of Azure demand and IP rights through 2032 — Microsoft simultaneously hired Inflection AI co-founder Mustafa Suleyman to lead Microsoft AI, trained internal Phi small language models, and hosted Anthropic, Meta, and xAI models inside Azure AI Foundry.",
          citeIds: ["microsoft-openai-2025", "microsoft-10k-2026"],
          kind: "reporting",
        },
        {
          text: "Microsoft's M&A discipline follows the same platform thesis: buy ecosystems that deepen cloud and workflow gravity, then leave them remarkably autonomous. LinkedIn kept its CEO and product identity; GitHub kept developer-first autonomy; Nuance plugged straight into hospital records. The notable exception to this enterprise focus — $68.7B for Activision Blizzard — gave Xbox massive IP weight, though it carries higher consumer cyclicality than B2B software.",
          citeIds: ["wiki-microsoft", "microsoft-nuance-2022", "wiki-activision-deal"],
          kind: "analysis",
        },
        {
          text: "Notice what Microsoft purposefully avoided: it stopped chasing consumer smartphone hardware, avoided trying to out-TikTok consumer social video, and focused capital squarely where enterprise switching costs and recurring contracts compound highest.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Platform neutrality vs. single-vendor lock-in",
          body: "In cloud computing, becoming the 'Switzerland of AI' — hosting OpenAI, open-weight Llama, Mistral, and internal models alike — lets Azure win enterprise compute spend regardless of which AI laboratory leads the benchmark table next quarter.",
          kind: "analysis",
        },
        {
          title: "The hidden trade-off inside OpenAI's growth",
          body: "OpenAI is simultaneously Microsoft's star customer ($250B Azure commitment), its R&D supplier (model IP through 2032), and a rising rival selling ChatGPT Enterprise straight to the same Fortune 500 CIOs buying Copilot.",
          kind: "reporting",
          citeIds: ["microsoft-openai-2025"],
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Meet users inside the exact tab they already open at 9 a.m.",
      lead: "Microsoft rarely invents the coolest standalone consumer interface — it wins by embedding high-utility features directly inside hundreds of millions of daily work habits.",
      paragraphs: [
        {
          text: "Look at Microsoft Teams versus Slack: Slack pioneered modern workplace chat with delightful design and bottoms-up love. Microsoft shipped Teams years later — initially rougher and slower — yet embedded it directly inside existing Office 365 licenses, Outlook calendars, and SharePoint folders. For IT buyers facing duplicate bills, 'good enough and already paid for' proved devastatingly effective.",
          citeIds: ["eu-teams-2025"],
          kind: "analysis",
        },
        {
          text: "Copilot applies the identical playbook to generative AI. Asking an employee to open a new chatbot tab and copy-paste spreadsheet columns introduces friction; placing a Copilot sidebar right inside Excel, Word, Outlook, and PowerPoint collapses cold-start adoption to zero. For product managers, that is distribution judo: attach new capability to existing daily workflow gravity.",
          kind: "analysis",
        },
        {
          text: "Yet bundling creates a classic PM trap: confusing 'deployed seats' with 'deep daily value.' Early enterprise Copilot rollouts showed strong pilot enthusiasm mixed with uneven habit retention among casual office workers — proving that AI features must reliably eliminate repetitive chores, not merely draft generic emails, to justify permanent $30/seat-style upgrades over cheaper alternatives.",
          kind: "analysis",
        },
        {
          text: "Meanwhile, Microsoft's developer products (VS Code, GitHub) demonstrate a second PM superpower: bottoms-up adoption meeting tops-down governance. Individual engineers choose VS Code and GitHub free on laptops; enterprises then buy GitHub Enterprise, Advanced Security, and Copilot organization-wide to govern code compliance.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "PM takeaway: Workflow placement beats novelty",
          body: "Users tolerate switching tools for a 10x leap — rarely for a 2x improvement. Embedding AI directly where emails, pull requests, and spreadsheets already live slashes switching friction, making habit retention far easier to earn.",
          kind: "analysis",
        },
        {
          title: "Watch the 'AI bloat' backlash",
          body: "Forcing price hikes or prominent Copilot buttons onto consumer users who simply want classic Word or Excel risks eroding trust — reminding PMs that distribution advantage works best when paired with genuine opt-in delight.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Bundling power, cloud security trust, and the cost of ubiquity",
      lead: "When nearly every global corporation, hospital, and ministry runs on your identity and office stack, regulators and security defenders watch every move.",
      paragraphs: [
        {
          text: "Antitrust scrutiny is the permanent shadow of Microsoft's business model. A quarter-century after the U.S. DOJ accused Microsoft of tying Internet Explorer to Windows, European regulators investigated tying Teams to Office 365 following complaints from Slack and German rival alfaview. In September 2025, Brussels accepted legally binding commitments requiring Microsoft to offer lower-priced suites without Teams, enable smoother switching, and open interoperability APIs for 7–10 years — avoiding massive fines while reshaping enterprise packaging.",
          citeIds: ["doj-microsoft-2001", "eu-teams-2025"],
          kind: "reporting",
        },
        {
          text: "Rival cloud providers (including Google Cloud and AWS) also criticize Microsoft's software licensing terms, alleging punitive fees when enterprises run Windows Server or SQL Server databases inside competing clouds instead of Azure. Microsoft counters that licensing terms reflect normal intellectual-property economics and point out AWS still commands massive cloud share.",
          citeIds: ["wiki-microsoft"],
          kind: "reporting",
        },
        {
          text: "Security represents Microsoft's sharpest reputational test. Because Microsoft sells both the productivity suite and the security layer guarding it, high-profile nation-state intrusions drew blunt criticism from U.S. cybersecurity reviewers urging deeper 'security-by-default' engineering. In response, Microsoft pivoted executive bonuses and engineering sprints behind its Secure Future Initiative — acknowledging that enterprise cloud trust is fragile.",
          citeIds: ["microsoft-10k-2026"],
          kind: "reporting",
        },
        {
          text: "Finally, Microsoft faces growing environmental and financial scrutiny over AI data centers: massive electricity and water requirements strain regional power grids, while repeated layoffs across gaming and non-AI teams sit awkwardly alongside $133.7B annual net income and $116.0B CapEx.",
          citeIds: ["microsoft-10k-2026"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Historical echo: IE (1998) vs. Teams (2025)",
          body: "The product changed from a web browser to a video-chat app, and the regulator shifted from Washington to Brussels — yet the underlying legal debate remained identical: when does convenient bundling cross the line into leveraging a monopoly to suffocate rivals?",
          kind: "analysis",
          citeIds: ["doj-microsoft-2001", "eu-teams-2025"],
        },
        {
          title: "Single-vendor monoculture risk",
          body: "Running email, identity, operating systems, cloud servers, and AI assistants on one vendor simplifies IT bills — yet magnifies the blast radius whenever a critical vulnerability or global outage strikes.",
          kind: "analysis",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "The indispensable enterprise anchor entering the agentic AI era",
      lead: "Heading into FY27, Microsoft stands as the planet's most balanced software-and-cloud titan — backed by $331.8B revenue, +41% Azure growth, and unmatched corporate distribution.",
      paragraphs: [
        {
          text: "More than half a century after two friends wrote BASIC in New Mexico, Microsoft occupies an enviable strategic perch. Unlike Alphabet (heavily tied to search ads), Meta (99% advertising), or Apple (consumer hardware cycles), Microsoft balances three massive, diversified legs: $140.0B Productivity & Business Processes, $137.8B Intelligent Cloud, and $54.1B More Personal Computing — cushioning shocks in any single market.",
          citeIds: ["microsoft-10k-2026"],
          kind: "disclosed",
        },
        {
          text: "Its October 2025 OpenAI agreement also gave investors rare structural clarity: roughly 27% equity ownership in OpenAI Group PBC (~$135B at recapitalization), commercial IP rights running through 2032, and a $250B Azure compute commitment — while leaving Microsoft free to partner across the broader frontier-model ecosystem as AI shifts from chat copilots to autonomous software agents.",
          citeIds: ["microsoft-openai-2025"],
          kind: "disclosed",
        },
        {
          text: "Yet serious strategic tests loom over FY27–FY30. Can Azure convert $116.0B in annual CapEx into durable free cash flow without drowning margins in GPU depreciation? Will Microsoft 365 Copilot defend its seat pricing against fast-improving rival agents from Anthropic, Google, and OpenAI itself? And how will EU Teams unbundling and cloud-licensing probes evolve as software regulators sharpen their gaze?",
          citeIds: ["microsoft-10k-2026", "eu-teams-2025"],
          kind: "unknown",
        },
        {
          text: "For students of product strategy, Microsoft's overarching lesson is timeless: incumbents are rarely defeated because they lack money or smart engineers. They fall when they cling to yesterday's identity — and win again only when a leader has the humility to replace it before the market forces their hand.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "What remains undisclosed",
          body: "Microsoft does not report exact standalone Azure revenue dollars separate from Server products, exact paid Copilot seat counts or churn rates, per-model gross margins inside Azure AI, or standalone LinkedIn and GitHub operating profits.",
          kind: "unknown",
        },
        {
          title: "Key watch items for FY27",
          body: "Watch three disclosures every quarter: (1) Azure YoY growth rate vs. CapEx pace, (2) operating margin trajectory as server depreciation climbs, and (3) commercial bookings/backlog growth tied to multi-year AI commitments.",
          kind: "analysis",
          citeIds: ["microsoft-10k-2026"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Developer, IT buyer, gamer & everyday user perspectives (contextualized)",
    note: "General themes observed across engineering, enterprise IT, gaming, and consumer communities — qualitative context, not formal polling.",
    items: [
      {
        role: "Software Developer",
        dateContext: "2025–2026",
        summary: "Developers widely praise VS Code, TypeScript, and GitHub's reliability while actively comparing GitHub Copilot against Claude Code, Cursor, and specialized agentic IDEs.",
        citeIds: ["microsoft-10k-2026", "wiki-microsoft"],
      },
      {
        role: "Enterprise CIO",
        dateContext: "2025–2026",
        summary: "CIOs strongly favor Microsoft's unified Entra identity, compliance auditing, and single-invoice agreements across Microsoft 365 and Azure — even while pressing for clearer ROI proof on Copilot seat upgrades.",
        citeIds: ["microsoft-10k-2026"],
      },
      {
        role: "Everyday Office & Windows User",
        dateContext: "2025–2026",
        summary: "Users depend on Excel's unmatched depth and Windows backward compatibility, while debating subscription price increases and intrusive AI prompts bundled into familiar tools.",
        citeIds: ["wiki-microsoft", "eu-teams-2025"],
      },
      {
        role: "Xbox & PC Gamer",
        dateContext: "2025–2026",
        summary: "Gamers celebrate Activision Blizzard franchises arriving on Game Pass alongside frustration over rising subscription tiers and repeated studio closures following the $68.7B acquisition.",
        citeIds: ["wiki-activision-deal"],
      },
    ],
  },
  sources: [
    {
      id: "microsoft-10k-2026",
      title: "Microsoft Corporation FY2025 & FY2026 Form 10-K (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=789019",
      publishedDate: "2026-07",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Primary source for FY25–FY26 consolidated revenue ($281.7B / $331.8B), operating income ($128.5B / $155.2B), GAAP net income ($101.8B / $133.7B), recast segments (P&BP $120.8B / $140.0B; IC $106.3B / $137.8B; MPC $54.6B / $54.1B), Azure growth (+34% / +41%), and CapEx ($64.6B / $116.0B).",
    },
    {
      id: "microsoft-10k-historical",
      title: "Microsoft Corporation FY2022–FY2024 Form 10-K filings (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=789019",
      publishedDate: "2024-07",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Historical annual revenue and net income series (June 30 fiscal years): FY22 ($198.3B / $72.7B), FY23 ($211.9B / $72.4B), FY24 ($245.1B / $88.1B).",
    },
    {
      id: "microsoft-openai-2025",
      title: "The next chapter of the Microsoft–OpenAI partnership (Oct 2025)",
      publisher: "Microsoft Official Blog",
      url: "https://blogs.microsoft.com/",
      publishedDate: "2025-10-28",
      accessedDate: "2026-12-26",
      type: "Official company release",
      note: "Details OpenAI Group PBC restructuring: Microsoft's ~27% as-converted diluted stake (~$135B valuation), IP rights through 2032, end of compute ROFR, and incremental $250B Azure commitment.",
    },
    {
      id: "doj-microsoft-2001",
      title: "United States v. Microsoft Corp. (Antitrust ruling & 2001 settlement)",
      publisher: "U.S. Department of Justice",
      url: "https://www.justice.gov/atr/case/us-v-microsoft-corp",
      publishedDate: "2001-11",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
      note: "Covers Judge Thomas Penfield Jackson's June 7, 2000 breakup order, D.C. Circuit reversal, and November 2001 behavioral settlement.",
    },
    {
      id: "eu-teams-2025",
      title: "European Commission accepts Microsoft Teams unbundling commitments",
      publisher: "European Commission",
      url: "https://ec.europa.eu/commission/presscorner/home/en",
      publishedDate: "2025-09",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
      note: "Legally binding 7–10 year commitments separating Teams from Office 365 / Microsoft 365 suites with lower unbundled pricing and rival interoperability.",
    },
    {
      id: "microsoft-nokia-2015",
      title: "Microsoft announces restructuring & $7.6B Nokia impairment (July 2015)",
      publisher: "Microsoft News Center",
      url: "https://news.microsoft.com/",
      publishedDate: "2015-07-08",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "microsoft-nuance-2022",
      title: "Microsoft completes acquisition of Nuance ($19.7B)",
      publisher: "Microsoft News Center",
      url: "https://news.microsoft.com/",
      publishedDate: "2022-03-04",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "wiki-activision-deal",
      title: "Acquisition of Activision Blizzard by Microsoft ($68.7B)",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Acquisition_of_Activision_Blizzard_by_Microsoft",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
      note: "Closed October 13, 2023 following UK CMA and U.S. FTC reviews.",
    },
    {
      id: "wiki-microsoft",
      title: "Microsoft — Founding, IBM MS-DOS, Windows, Nadella pivot & acquisitions",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Microsoft",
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
      asset: "Platform flow, money flow & FY22–FY26 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
