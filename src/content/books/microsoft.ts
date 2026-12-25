import type { CompanyBook } from "../types";

export const microsoftBook: CompanyBook = {
  slug: "microsoft",
  name: "Microsoft",
  editionNumber: "Story 03",
  subtitle:
    "How Satya Nadella pivoted the Windows giant into a $331.8B cloud, enterprise software, and AI-infrastructure titan",
  parentRelationship:
    "Independent publicly listed company: Microsoft Corporation (NASDAQ: MSFT; IPO March 13, 1986). Fiscal year ends June 30. Holds a ~24%–27% initial diluted stake in OpenAI Group PBC with model/IP rights through 2032.",
  currentStatus:
    "Publicly listed (NASDAQ: MSFT) · FY26 revenue $331.8B and GAAP net income $133.7B (fiscal year ended June 30, 2026)",
  founded: "April 4, 1975 in Albuquerque, New Mexico",
  founders: ["Bill Gates", "Paul Allen"],
  headquarters: "Redmond, Washington, United States",
  geographies: "Global — enterprise IT, Azure cloud regions, Microsoft 365, GitHub, LinkedIn, and Xbox worldwide.",
  primaryOffering:
    "Microsoft 365 (Office + Copilot), Azure & Intelligent Cloud, Windows, GitHub, LinkedIn, Dynamics 365, Xbox, and enterprise AI infrastructure.",
  oneMinuteSummary:
    "Founded by Bill Gates and Paul Allen in 1975 to put software on every desktop, Microsoft dominated the PC era with Windows and Office, stumbled during mobile, then staged a legendary second act under CEO Satya Nadella (appointed 2014). Embracing cloud (Azure), open source (GitHub), subscriptions (Microsoft 365), and an early multibillion-dollar OpenAI alliance, Microsoft surged to $331.8B revenue and $133.7B net income in FY26 (ended June 30, 2026).",
  readingTimeMinutes: 14,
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
        role: "Enterprises & Devs",
        summary: "Global Fortune 500 companies, SMBs, schools, and software engineers.",
        steps: [
          "Runs daily email, spreadsheets, Teams, and Copilot inside Microsoft 365",
          "Hosts databases, web apps, and AI inference on Azure",
          "Writes and ships code using GitHub, VS Code, and GitHub Copilot",
        ],
      },
      {
        role: "Microsoft Platform",
        summary: "Unites identity (Entra), productivity, developer workflows, and cloud infra.",
        steps: [
          "Cross-sells Azure + Copilot through long-standing enterprise agreements",
          "Embeds OpenAI frontier models alongside multi-model choices inside Azure",
          "Protects enterprise compliance, security, and governance across products",
        ],
      },
      {
        role: "Partners & Labs",
        summary: "OpenAI strategic alliance, global systems integrators, and OEM PC makers.",
        steps: [
          "Azure hosts OpenAI training and inference while reselling Azure OpenAI Service",
          "OEMs ship Windows across laptops and PCs globally",
          "LinkedIn connects global professionals, hiring, and B2B advertising",
        ],
      },
      {
        role: "Azure Data Centers",
        summary: "Global cloud footprint powering enterprise AI & SaaS workloads.",
        steps: [
          "Expands custom data centers, networking, and power contracts worldwide",
          "Balances GPU capex with multi-year contracted cloud backlogs",
          "Serves regulated banking, healthcare, and government clouds",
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
        action: "Pay recurring Microsoft 365 & LinkedIn",
        detail: "Sticky annual/monthly seat subscriptions plus Copilot AI add-ons.",
      },
      {
        actor: "Cloud & AI Customers",
        action: "Pay Azure / Intelligent Cloud",
        detail: "FY25 Intelligent Cloud reached $106.3B (Azure +34% YoY); total Microsoft FY26 revenue hit $331.8B.",
      },
      {
        actor: "OpenAI & Chip Suppliers",
        action: "Infrastructure capex & partnership",
        detail: "Massive investments in Nvidia GPUs, data centers, and Microsoft's OpenAI IP rights through 2032.",
      },
      {
        actor: "Shareholders",
        action: "Own $133.7B FY26 net income",
        detail: "One of the highest-margin mega-cap cash generators on earth (~40.3% net margin in FY26).",
      },
    ],
    definitionsNote:
      "Fiscal calendar note: Microsoft's fiscal year ends June 30 (FY25 ended June 30, 2025; FY26 ended June 30, 2026) — six months shifted from calendar-year peers.",
  },
  timeline: [
    {
      date: "1975-04",
      title: "Founded by Bill Gates & Paul Allen",
      summary: "Started building BASIC interpreters for early microcomputers before dominating PC OS licensing with MS-DOS and Windows.",
      category: "Origin",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "1986–1995",
      title: "IPO & Windows/Office desktop dominance",
      summary: "Listed March 13, 1986; Windows 95 and Office defined global workplace software.",
      category: "Funding & Listing",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "2014-02",
      title: "Satya Nadella named CEO → Cloud-first pivot",
      summary: "Replaced Windows-at-all-costs thinking with Azure, Office 365 subscriptions, Linux/open-source embrace, LinkedIn (2016), and GitHub (2018).",
      category: "Market",
      citeIds: ["wiki-microsoft"],
    },
    {
      date: "2019–2025",
      title: "OpenAI alliance & Copilot rollout",
      summary: "Backed OpenAI early and embedded AI across Azure, Office, and GitHub; Oct 2025 restructuring locked Microsoft's model/IP rights through 2032.",
      category: "Product",
      citeIds: ["microsoft-10k-2026", "microsoft-openai-2025"],
    },
    {
      date: "2026-06",
      title: "FY26 reaches $331.8B revenue & $133.7B net income",
      summary: "Follows FY25 ($281.7B revenue, $101.8B net income), propelled by Azure AI demand and Microsoft Cloud.",
      category: "Market",
      citeIds: ["microsoft-10k-2026"],
    },
  ],
  growthSeries: {
    title: "Microsoft Total Revenue & Net Income (FY25–FY26)",
    subtitle: "Disclosed SEC Form 10-K (fiscal years ended June 30) · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "FY25 ended June 30, 2025; FY26 ended June 30, 2026.",
    sourceNote: "Microsoft Corporation FY25 & FY26 Form 10-K (SEC EDGAR).",
    citeIds: ["microsoft-10k-2026"],
    primaryLabel: "Total Revenue ($B)",
    primaryPoints: [
      { period: "FY25", value: 281.7 },
      { period: "FY26", value: 331.8 },
    ],
    secondaryLabel: "Net Income ($B)",
    secondaryPoints: [
      { period: "FY25", value: 101.8 },
      { period: "FY26", value: 133.7 },
    ],
    caveat: "Microsoft's fiscal year ends June 30, so FY26 covers July 2025 through June 2026.",
  },
  strategicBets: [
    {
      title: "Culture reset: from 'Windows first' to Azure & open source",
      when: "2014–2019",
      bet: "Embrace Linux, acquire GitHub ($7.5B) and LinkedIn ($26.2B), and sell subscriptions everywhere.",
      whyItMadeSense:
        "Fighting cloud and mobile openness risked trapping Microsoft inside shrinking PC share.",
      outcome:
        "Turned a stagnant giant into a $331.8B cloud and enterprise compounder.",
      tradeoff:
        "Required retiring legacy Windows-phone ambitions and internal turf wars.",
      analysisLabel: "Observed outcome",
      citeIds: ["microsoft-10k-2026", "wiki-microsoft"],
    },
    {
      title: "Early OpenAI partnership & enterprise Copilot",
      when: "2019–2026",
      bet: "Fund OpenAI's early compute to lead enterprise generative AI adoption inside Office and Azure.",
      whyItMadeSense:
        "Gave Microsoft a multi-year head start packaging frontier AI for risk-averse corporate buyers.",
      outcome:
        "Azure accelerated sharply (+34% in FY25) with model/IP access locked through 2032.",
      tradeoff:
        "Massive capital expenditures and evolving strategic overlap as OpenAI pursues enterprise directly.",
      analysisLabel: "Observed outcome",
      citeIds: ["microsoft-openai-2025", "microsoft-10k-2026"],
    },
  ],
  criticisms: [
    {
      theme: "Software bundling & cloud licensing antitrust",
      period: "Both",
      summary:
        "From historic 1990s U.S. browser antitrust trials to modern EU probes over Teams bundling and Azure licensing, rivals argue Microsoft leverages existing office dominance unfairly.",
      companyResponse:
        "Microsoft unbundled Teams in key regions and highlights fierce competition from AWS, Google Workspace, and Slack.",
      citeIds: ["wiki-microsoft"],
    },
    {
      theme: "Security incidents & AI capex payback",
      period: "Ongoing",
      summary:
        "High-profile cloud security breaches prompted scrutiny, while investors closely track whether tens of billions in AI data-center capex pay back rapidly.",
      companyResponse:
        "Microsoft launched its Secure Future Initiative and notes contracted enterprise AI demand.",
      citeIds: ["microsoft-10k-2026"],
    },
  ],
  metricsChapter: [
    {
      term: "Total Revenue (FY ends June 30)",
      shortLabel: "Annual top line",
      plainDefinition: "Consolidated revenue across Productivity, Intelligent Cloud, and More Personal Computing.",
      formula: "Sum of three operating segments",
      workedExample: "Illustrative: $331.8B in FY26 represents +17.8% YoY growth over FY25 ($281.7B).",
      decisionUse: "Shows durability of enterprise software + AI cloud spending.",
      caveat: "Fiscal year ends June 30 (shifted from Dec 31 peers).",
      companyObservedValue: "$331.8B (FY25: $281.7B)",
      companyObservedPeriod: "FY2026 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["microsoft-10k-2026"],
    },
    {
      term: "GAAP Net Income & Margin",
      shortLabel: "Bottom-line profit",
      plainDefinition: "Profit after operating costs, R&D, taxes, and non-operating items.",
      formula: "Net Income ÷ Revenue × 100",
      workedExample: "Illustrative: $133.7B ÷ $331.8B ≈ 40.3% net margin.",
      decisionUse: "Highlights enterprise software's extraordinary operating leverage.",
      caveat: "FY26 net income reflects both core operating growth and equity/investment accounting.",
      companyObservedValue: "$133.7B (+31% YoY)",
      companyObservedPeriod: "FY2026 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["microsoft-10k-2026"],
    },
    {
      term: "Copilot-Only Seat Count & Exact Churn",
      shortLabel: "Granular AI disclosures",
      plainDefinition: "Exact standalone paid Copilot seat retention and per-model margin.",
      formula: "Not publicly reported",
      workedExample: "Illustrative only: Bundled enterprise licenses make pure add-on attribution tricky.",
      decisionUse: "Measures standalone willingness to pay for AI inside Office.",
      caveat: "Not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The rarest feat in tech: winning two separate eras",
      lead: "Microsoft ruled the 1990s desktop — and reinvented itself in the 2010s to become a $331.8B cloud and AI backbone.",
      paragraphs: [
        {
          text: "Where most legacy giants fade after missing mobile, Microsoft under Satya Nadella rebuilt culture, embraced open source, scaled Azure, and partnered early with OpenAI.",
          citeIds: ["microsoft-10k-2026", "microsoft-openai-2025"],
          kind: "disclosed",
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Software as a scalable licensing empire",
      lead: "Bill Gates and Paul Allen founded Microsoft in 1975 — pioneering the idea that software could be sold independently from hardware.",
      paragraphs: [
        {
          text: "Licensing MS-DOS to IBM turned Microsoft into the tollbooth of the global PC revolution.",
          citeIds: ["wiki-microsoft"],
          kind: "reporting",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "Desktop dominance, mobile miss, cloud rebirth",
      lead: "Since 2014, Microsoft transformed one-off boxed CDs into durable cloud subscriptions spanning Azure, Microsoft 365, LinkedIn, and GitHub.",
      paragraphs: [
        {
          text: "By FY26 (ended June 30, 2026), Microsoft reached $331.8B revenue and $133.7B GAAP net income.",
          citeIds: ["microsoft-10k-2026"],
          kind: "disclosed",
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "The enterprise operating system",
      lead: "From Excel and Teams to GitHub and Azure, Microsoft owns the core daily habits of global knowledge workers.",
      paragraphs: [
        {
          text: "Bundling identity, compliance, security, and productivity reduces friction for CIOs buying AI tools.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "40% net margins at $331.8B scale",
      lead: "High-margin recurring software seats fund enormous multi-year AI data-center builds.",
      paragraphs: [
        {
          text: "Few organizations pair $133.7B annual net income with double-digit top-line growth (+18% in FY26).",
          citeIds: ["microsoft-10k-2026"],
          kind: "disclosed",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Distribution + partnership beat pride",
      lead: "Partnering with OpenAI instead of waiting years to catch up internally saved Microsoft a decade.",
      paragraphs: [
        {
          text: "Owning Azure cloud and Office distribution lets Microsoft monetize both winning frontier models and enterprise workflows.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Meet users inside the tools they already open at 9 a.m.",
      lead: "Adding Copilot inside Outlook, Word, Excel, and VS Code solves cold-start adoption for hundreds of millions of seats.",
      paragraphs: [
        {
          text: "The hard part is moving from 'cool demo' to reliable daily time-savings worthy of recurring seat upgrades.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Bundling power and cloud security trust",
      lead: "Enterprise ubiquity brings constant antitrust scrutiny and cybersecurity responsibility.",
      paragraphs: [
        {
          text: "EU bundling reviews and rising AI capital intensity remain top investor watch items.",
          citeIds: ["wiki-microsoft", "microsoft-10k-2026"],
          kind: "reporting",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "The indispensable enterprise cloud anchor",
      lead: "Entering FY27, Microsoft remains the premier diversified software + AI-cloud platform.",
      paragraphs: [
        {
          text: "Standalone Copilot retention and long-run AI data-center depreciation curves remain key watch items.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Developer & IT buyer perspectives (contextualized)",
    note: "General themes observed across engineering and enterprise teams — qualitative context.",
    items: [
      {
        role: "Software Developer",
        dateContext: "2025–2026",
        summary: "Developers widely love VS Code and GitHub, increasingly comparing Copilot against Claude Code and specialized AI IDEs.",
        citeIds: ["microsoft-10k-2026"],
      },
      {
        role: "Enterprise CIO",
        dateContext: "2025–2026",
        summary: "CIOs favor Microsoft's integrated identity, compliance, and single-invoice licensing across 365 and Azure.",
        citeIds: ["microsoft-10k-2026"],
      },
      {
        role: "Everyday User",
        dateContext: "2025–2026",
        summary: "Office and Windows users value backward compatibility while debating subscription price increases tied to AI bundles.",
        citeIds: ["wiki-microsoft"],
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
      note: "Primary source for FY25 ($281.7B rev, $101.8B net inc, $106.3B Intelligent Cloud) and FY26 ($331.8B rev, $133.7B net inc).",
    },
    {
      id: "microsoft-openai-2025",
      title: "Microsoft and OpenAI partnership update (Oct 2025)",
      publisher: "Microsoft Official Blog",
      url: "https://blogs.microsoft.com/",
      publishedDate: "2025-10-28",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "wiki-microsoft",
      title: "Microsoft — Founding, Windows, Nadella pivot & acquisitions",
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
      asset: "Platform flow, money flow & FY25–FY26 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
