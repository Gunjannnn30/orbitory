import type { CompanyBook } from "../types";

export const appleBook: CompanyBook = {
  slug: "apple",
  name: "Apple",
  editionNumber: "Story 02",
  subtitle:
    "How integrated hardware, custom silicon, and a $109.2B Services ecosystem built the world's tightest consumer moat",
  parentRelationship:
    "Independent publicly listed company: Apple Inc. (NASDAQ: AAPL; IPO December 12, 1980). Fiscal year ends on the last Saturday of September (FY25 ended September 27, 2025) — distinct from calendar-year peers Alphabet, Amazon, and Meta.",
  currentStatus:
    "Publicly listed (NASDAQ: AAPL) · FY25 revenue $416.2B, Services $109.2B, net income $112.0B",
  founded: "April 1, 1976 in Los Altos, California",
  founders: ["Steve Jobs", "Steve Wozniak", "Ronald Wayne"],
  headquarters: "Cupertino, California, United States (Apple Park)",
  geographies:
    "Global — Apple Retail stores, carriers, App Store, and precision supply chain spanning North America, Europe, Greater China, India, Vietnam, Japan, and Rest of Asia.",
  primaryOffering:
    "iPhone, Mac (Apple Silicon), iPad, Wearables/Home/Accessories (Apple Watch, AirPods, Vision Pro), and high-margin Services (App Store, iCloud, Apple Music, TV+, Pay, AppleCare+, licensing).",
  oneMinuteSummary:
    "Founded by Steve Jobs, Steve Wozniak, and Ronald Wayne in 1976, Apple pioneered the personal computer, nearly ran out of cash in 1997, then engineered one of history's greatest corporate comebacks via the iMac, iPod, iPhone (2007), App Store (2008), and custom Apple Silicon (2020). Under CEO Tim Cook (since 2011), Apple transformed operational discipline and recurring Services into a fortress: in FY25 (ended September 27, 2025), Apple delivered $416.2B in net sales ($209.6B iPhone, $109.2B Services at a 75.4% gross margin) and $112.0B in net income, while returning $104.7B via buybacks ($89.3B) and dividends ($15.4B).",
  readingTimeMinutes: 31,
  visual: {
    orbitIndex: 2,
    orbitRadius: 14.2,
    planetSize: 1.56,
    orbitSpeed: 0.035,
    startAngle: 1.65,
    color: "#cbd5e1",
    secondaryColor: "#334155",
    tagline: "Tightly integrated hardware, custom chips, and $109B in recurring Services.",
    regionLabel: "Global (Cupertino HQ)",
    foundingYear: 1976,
    parentNote: "Public (NASDAQ: AAPL) · FY ends Sept",
  },
  flowDiagram: {
    title: "How Apple links hardware devices, custom silicon, and recurring Services",
    caption: "Orbitory-created original diagram of Apple's vertical hardware + Services ecosystem.",
    nodes: [
      {
        role: "Customers",
        summary: "Premium device owners anchored by seamless switching costs across iPhone, Mac, iPad, Watch, and AirPods.",
        steps: [
          "Purchases iPhone, Mac, or Watch for longevity, industrial design, and privacy defaults",
          "Syncs photos, iMessage, passwords, and backups seamlessly via iCloud",
          "Subscribes to Apple One, Music, TV+, AppleCare+, and taps Apple Pay daily",
        ],
      },
      {
        role: "Apple Platform",
        summary: "Vertically integrates custom silicon (A/M-series), OS (iOS/macOS), hardware, retail, and App Store.",
        steps: [
          "Co-designs ARM processors and operating systems for industry-leading battery efficiency",
          "Operates global Apple Retail stores, financing trade-ins, and direct web commerce",
          "Sets App Store review rules, privacy labels, and payment rails (under growing EU/U.S. oversight)",
        ],
      },
      {
        role: "Developers & Suppliers",
        summary: "Millions of third-party app creators and precision global manufacturing partners.",
        steps: [
          "Developers ship iOS/macOS apps paying commissions on eligible digital goods",
          "TSMC fabricates leading-edge chips while Foxconn and Asian plants assemble devices",
          "Global carriers and retailers finance and distribute hundreds of millions of units annually",
        ],
      },
      {
        role: "Supply Chain & Privacy",
        summary: "Ultra-lean inventory, multi-country assembly expansion, and on-device computing.",
        steps: [
          "Turns hardware inventory rapidly while diversifying assembly into India and Vietnam",
          "Absorbs tariff and geopolitical shocks through margin discipline and supplier scale",
          "Runs encrypted cloud services and on-device Apple Intelligence",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Apple Inc.",
    caption: "Orbitory-created original diagram based on Apple FY25 Form 10-K (ended Sept 27, 2025).",
    steps: [
      {
        actor: "Device Buyers",
        action: "Buy hardware ($307.0B FY25)",
        detail: "iPhone ($209.6B), Wearables/Home/Accessories ($35.7B), Mac ($33.7B), and iPad ($28.0B) — 36.8% Products gross margin.",
      },
      {
        actor: "Services Subscribers & Partners",
        action: "Pay recurring Services ($109.2B FY25)",
        detail: "App Store, iCloud, Apple Music/TV+, AppleCare+, Apple Pay, and licensing — 75.4% Services gross margin.",
      },
      {
        actor: "Chip & Assembly Suppliers",
        action: "Receive hardware COGS",
        detail: "TSMC silicon wafers, OLED displays, camera sensors, batteries, and contract manufacturing across Asia.",
      },
      {
        actor: "Apple Shareholders",
        action: "Own $112.0B FY25 net income",
        detail: "Generated $111.5B operating cash flow; returned $89.3B in stock buybacks and $15.4B in dividends in FY25.",
      },
    ],
    definitionsNote:
      "Fiscal calendar note: Apple's FY25 ended September 27, 2025 (52 weeks). Services generated $82.3B of Apple's $195.2B total gross profit (~42.2%) from just 26.2% of total net sales.",
  },
  timeline: [
    {
      date: "1976-04",
      title: "Apple Computer founded in Los Altos",
      summary: "Steve Jobs, Steve Wozniak, and Ronald Wayne formed Apple on April 1, 1976. Wozniak's Apple II helped ignite the mainstream personal-computer boom.",
      category: "Origin",
      citeIds: ["wiki-apple"],
    },
    {
      date: "1980-12 & 1984-01",
      title: "Landmark IPO (1980); Macintosh launches (1984)",
      summary: "Apple went public on December 12, 1980. The Macintosh brought the graphical user interface (mouse, icons, windows) to consumers, though internal board conflict forced Jobs out in 1985.",
      category: "Funding & Listing",
      citeIds: ["wiki-apple"],
    },
    {
      date: "1997-02 & 1997-08",
      title: "Near-bankruptcy, NeXT ($429M) & Microsoft lifeline ($150M)",
      summary: "With weeks of cash left, Apple acquired Jobs' NeXT for $429M (bringing Jobs back as interim CEO) and secured a $150M non-voting Microsoft investment plus 5-year Office commitment to stabilize the company.",
      category: "Crisis & Exit",
      citeIds: ["wiki-apple", "apple-msft-1997"],
    },
    {
      date: "1998–2001",
      title: "Product triage, iMac & the iPod turnaround",
      summary: "Jobs slashed dozens of confusing computer models into a simple 2×2 grid, debuted the translucent iMac (1998), and launched the iPod (2001) and later iTunes Store — redefining consumer electronics.",
      category: "Product",
      citeIds: ["wiki-apple"],
    },
    {
      date: "2007-01 & 2008-07",
      title: "iPhone & App Store create mobile computing",
      summary: "Combining a widescreen iPod, phone, and internet communicator in pocket glass transformed society; the July 2008 App Store created the modern global mobile software economy.",
      category: "Product",
      citeIds: ["wiki-apple"],
    },
    {
      date: "2011-08 & 2011-10",
      title: "Tim Cook succeeds Steve Jobs as CEO",
      summary: "Operations chief Tim Cook became CEO in August 2011 shortly before Jobs passed away in October, scaling Apple's global supply chain, Retail footprint, and capital-return program.",
      category: "Market",
      citeIds: ["wiki-apple"],
    },
    {
      date: "2014–2016",
      title: "Apple Pay, Apple Watch & AirPods launch Wearables",
      summary: "Expanding beyond the smartphone, Apple Watch and AirPods built a massive Wearables/Home/Accessories business topping $35B+ annually while deepening iPhone lock-in.",
      category: "Product",
      citeIds: ["wiki-apple", "apple-10k-2025"],
    },
    {
      date: "2020-11",
      title: "Apple Silicon (M1) replaces Intel in Macs",
      summary: "Bringing in-house ARM-based chip design (honed over a decade on iPhone A-series) to the Mac delivered dramatic leaps in battery life and performance-per-watt.",
      category: "Product",
      citeIds: ["wiki-apple", "apple-10k-2025"],
    },
    {
      date: "2021-04",
      title: "App Tracking Transparency (ATT) shakes digital ads",
      summary: "iOS 14.5 forced apps to ask explicit user permission before cross-app tracking, reinforcing Apple's privacy brand while wiping billions from rival ad platforms like Meta.",
      category: "Product",
      citeIds: ["apple-10k-2025"],
    },
    {
      date: "2024-03",
      title: "EU €1.8B fine, DMA deadline & U.S. DOJ lawsuit",
      summary: "The EU fined Apple €1.8B over music-streaming anti-steering rules just before DMA gatekeeper rules took effect; days later, the U.S. DOJ and 15 states filed a sweeping iPhone ecosystem antitrust lawsuit.",
      category: "Regulation & Labor",
      citeIds: ["eu-apple-dma", "doj-apple-2024"],
    },
    {
      date: "2025-04 & 2025-05",
      title: "EU €500M DMA fine & Epic Games contempt ruling",
      summary: "The European Commission issued its first DMA non-compliance fine (€500M) against Apple; U.S. Judge Yvonne Gonzalez Rogers ruled Apple violated her 2021 anti-steering injunction and referred the matter for contempt review.",
      category: "Regulation & Labor",
      citeIds: ["eu-apple-dma", "epic-apple-2025"],
    },
    {
      date: "2025-09",
      title: "FY25 hits $416.2B sales, $109.2B Services & $112.0B profit",
      summary: "Services crossed $100B annually for the first time (+13.5% YoY to $109.2B at 75.4% gross margin); Mac grew +12.4% YoY; Apple ended FY25 with $132.4B cash and securities after $89.3B buybacks.",
      category: "Market",
      citeIds: ["apple-10k-2025"],
    },
  ],
  growthSeries: {
    title: "Apple Inc. Total Net Sales & Services Revenue (FY21–FY25)",
    subtitle: "Disclosed SEC Form 10-K (fiscal years ended late September) · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote: "Apple's fiscal year ends the last Saturday of September: FY21 (Sept 25), FY22 (Sept 24), FY23 (Sept 30), FY24 (Sept 28), FY25 (Sept 27).",
    sourceNote: "Apple Inc. Form 10-K filings (FY21–FY25, SEC EDGAR CIK 0000320193).",
    citeIds: ["apple-10k-2025", "apple-10k-2023"],
    primaryLabel: "Total Net Sales ($B)",
    primaryPoints: [
      { period: "FY21", value: 365.8 },
      { period: "FY22", value: 394.3 },
      { period: "FY23", value: 383.3 },
      { period: "FY24", value: 391.0 },
      { period: "FY25", value: 416.2 },
    ],
    secondaryLabel: "Services Revenue ($B)",
    secondaryPoints: [
      { period: "FY21", value: 68.4 },
      { period: "FY22", value: 78.1 },
      { period: "FY23", value: 85.2 },
      { period: "FY24", value: 96.2 },
      { period: "FY25", value: 109.2 },
    ],
    caveat: "While hardware fluctuates with upgrade cycles (driving the FY23 dip to $383.3B), Services compounded uninterruptedly every single year from $68.4B (FY21) to $109.2B (FY25, +59.5%). Note: FY21–FY25 net income was $94.7B, $99.8B, $97.0B, $93.7B, and $112.0B.",
  },
  strategicBets: [
    {
      title: "Vertical integration: hardware + OS + retail",
      when: "1997–present",
      bet: "Own the complete user experience — custom hardware, proprietary OS, and direct Apple Retail stores — rather than licensing software widely to PC clones.",
      whyItMadeSense:
        "Eliminated fragmented driver bugs and commodity price wars, letting Apple capture the lion's share of industry profits even with minority global smartphone unit share.",
      outcome:
        "Sustained a 46.9% consolidated gross margin in FY25 ($195.2B gross profit on $416.2B sales) and unmatched brand loyalty.",
      tradeoff:
        "Requires extreme perfection on every annual launch and limits total addressable market in lower-income segments.",
      analysisLabel: "Observed outcome",
      citeIds: ["apple-10k-2025", "wiki-apple"],
    },
    {
      title: "Custom Apple Silicon (A-series & M-series)",
      when: "2010–present",
      bet: "Design proprietary ARM-based processors in-house (starting with A4 in 2010 and expanding to M1 Macs in 2020) rather than waiting on external Intel roadmaps.",
      whyItMadeSense:
        "Co-designing silicon directly alongside iOS and macOS unlocks performance-per-watt gains competitors buying off-the-shelf chips cannot easily match.",
      outcome:
        "Revitalized Mac revenue ($33.7B in FY25, +12.4% YoY) and unified software/AI capabilities across every Apple device.",
      tradeoff:
        "Creates deep single-vendor concentration in TSMC's most advanced Taiwan fabrication nodes.",
      analysisLabel: "Observed outcome",
      citeIds: ["apple-10k-2025", "wiki-apple"],
    },
    {
      title: "Layering recurring Services atop the installed base",
      when: "2015–present",
      bet: "Monetize loyal hardware owners every month with iCloud, App Store, Apple Music, TV+, AppleCare+, Apple Pay, and search-licensing agreements.",
      whyItMadeSense:
        "As consumers keep iPhones longer between upgrades, high-margin Services smooth cyclical hardware demand and raise lifetime value per user.",
      outcome:
        "Services climbed from $68.4B (FY21) to $109.2B (FY25) at a 75.4% gross margin — generating $82.3B in gross profit (~42.2% of Apple's total).",
      tradeoff:
        "Drew global antitrust attacks over App Store take rates, anti-steering bans, and third-party licensing terms.",
      analysisLabel: "Observed outcome",
      citeIds: ["apple-10k-2025", "eu-apple-dma"],
    },
    {
      title: "Privacy as a premium differentiator (ATT & on-device AI)",
      when: "2018–present",
      bet: "Position strict privacy — including App Tracking Transparency (2021) and encrypted Private Cloud Compute — as a core reason to buy Apple instead of ad-funded rivals.",
      whyItMadeSense:
        "Because Apple earns profit selling hardware and subscriptions rather than targeted ads, it could turn privacy into a competitive weapon against Meta and Google.",
      outcome:
        "Deepened consumer trust and customer retention, while pressuring ad-reliant ecosystems to rebuild targeting models.",
      tradeoff:
        "Cautious privacy rules and strict on-device constraints have slowed Apple's visible pace in cloud-first generative AI compared with OpenAI and Google.",
      analysisLabel: "Mixed outcome",
      citeIds: ["apple-10k-2025"],
    },
    {
      title: "Supply-chain diversification beyond China",
      when: "2020–present",
      bet: "Gradually shift portions of iPhone, AirPods, and Mac assembly into India and Vietnam alongside core Chinese manufacturing partners.",
      whyItMadeSense:
        "Reduces operational vulnerability to pandemic lockdowns, geopolitical tensions, and import tariffs while tapping India's rapidly growing domestic consumer market.",
      outcome:
        "Expanded local assembly and retail presence in India and Southeast Asia while maintaining world-class manufacturing yield.",
      tradeoff:
        "Complex multi-country ramp-ups raise near-term tariff, training, and logistics costs — contributing to FY25 Products gross margin dipping from 37.2% to 36.8%.",
      analysisLabel: "Mixed outcome",
      citeIds: ["apple-10k-2025"],
    },
    {
      title: "Systematic capital return (buybacks + dividends)",
      when: "2012–present",
      bet: "Convert massive free cash flow into persistent share repurchases ($89.3B in FY25, with a new $100B authorization in May 2025) and steady dividends ($15.4B FY25).",
      whyItMadeSense:
        "Rather than risking cash on unfocused mega-acquisitions, shrinking the share count steadily lifts earnings per share (EPS) for remaining owners.",
      outcome:
        "Executed the largest share-repurchase program in corporate history while ending FY25 with $132.4B in cash and marketable securities.",
      tradeoff:
        "Critics argue Apple could invest more aggressively in frontier AI data centers or breakthrough new product categories (after shelving its electric car project).",
      analysisLabel: "Observed outcome",
      citeIds: ["apple-10k-2025"],
    },
  ],
  criticisms: [
    {
      theme: "App Store take rates, anti-steering & Epic Games contempt ruling",
      period: "Both",
      summary:
        "Developers led by Epic Games and Spotify challenged Apple's 15%–30% digital-goods commission and 'anti-steering' rules prohibiting apps from linking out to cheaper web checkouts. In May 2025, Judge Yvonne Gonzalez Rogers ruled Apple willfully violated her prior anti-steering injunction and referred Apple and an executive for criminal contempt review.",
      companyResponse:
        "Apple states the App Store protects users from malware, fraud, and privacy abuse, notes that small developers under $1M pay a reduced 15% commission, and emphasizes ongoing appeals while updating compliance policies.",
      citeIds: ["epic-apple-2025", "apple-10k-2025"],
    },
    {
      theme: "EU Digital Markets Act & U.S. DOJ ecosystem monopoly suit",
      period: "Ongoing",
      summary:
        "In March 2024, the EU fined Apple €1.8B over music-streaming restrictions; in April 2025, it levied a €500M DMA non-compliance fine over anti-steering. Meanwhile, the U.S. DOJ's March 2024 lawsuit accuses Apple of locking users into iPhone by degrading cross-platform messaging, third-party smartwatches, and cloud-gaming apps.",
      companyResponse:
        "Apple warns regulators that forced sideloading and mandatory interoperability weaken iOS security and blur the unique user experience customers choose over Android.",
      citeIds: ["eu-apple-dma", "doj-apple-2024", "apple-10k-2025"],
    },
    {
      theme: "China manufacturing concentration & tariff exposure",
      period: "Ongoing",
      summary:
        "Despite expanding into India and Vietnam, a vast share of Apple's precision component ecosystem and final assembly remains anchored in Greater China — exposing both margins and supply continuity to trade disputes, tariffs, and local competition from domestic smartphone brands.",
      companyResponse:
        "Apple continues diversifying its global supplier network, investing in local job creation, and adjusting pricing and sourcing mix to absorb trade volatility.",
      citeIds: ["apple-10k-2025"],
    },
    {
      theme: "Right-to-repair, proprietary accessories & upgrade pricing",
      period: "Both",
      summary:
        "Consumer advocates have criticized soldered laptop memory/storage, steep RAM/SSD upgrade markups, paired-parts repair restrictions, and slower adoption of open standards like USB-C and RCS until pushed by regulators.",
      companyResponse:
        "Apple highlights expanded Self Service Repair programs, multi-year iOS/macOS software support, carbon-neutrality goals, recycled aluminum/rare earths, and improved durability.",
      citeIds: ["wiki-apple", "apple-10k-2025"],
    },
    {
      theme: "Perceived caution in frontier generative AI",
      period: "Ongoing",
      summary:
        "Analysts question whether Apple fell behind OpenAI, Google, and Meta in large-model capabilities and voice assistant evolution — leaving Siri's major AI upgrades delayed while competitors race ahead.",
      companyResponse:
        "Apple stresses it prefers shipping trustworthy, deeply integrated, privacy-preserving features ('Private Cloud Compute' and on-device models) over rushed, error-prone demos, while partnering selectively where helpful.",
      citeIds: ["apple-10k-2025"],
    },
  ],
  metricsChapter: [
    {
      term: "Total Net Sales (FY ends Sept)",
      shortLabel: "Annual top line",
      plainDefinition: "Consolidated global revenue across hardware Products ($307.0B) and recurring Services ($109.2B).",
      formula: "iPhone + Mac + iPad + Wearables/Home/Accessories + Services",
      workedExample: "Illustrative: $416.2B in FY25 grew +6.4% YoY over FY24 ($391.0B).",
      decisionUse: "Shows overall demand across Apple's global device and services empire.",
      caveat: "Apple's fiscal year ends late September — never compare directly without flagging the calendar offset against Dec 31 peers.",
      companyObservedValue: "$416.2B (FY24: $391.0B)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["apple-10k-2025"],
    },
    {
      term: "iPhone Net Sales",
      shortLabel: "Core hardware anchor",
      plainDefinition: "Annual global revenue generated from iPhone sales (heavily tilted toward higher-priced Pro models).",
      formula: "Units sold × Average selling price (ASP)",
      workedExample: "Illustrative: $209.6B ÷ $416.2B ≈ 50.4% of Apple's FY25 net sales.",
      decisionUse: "Primary gateway pulling new users into Apple Watch, AirPods, Mac, and Services.",
      caveat: "Apple stopped reporting quarterly unit shipments in 2018, masking the split between unit volume and higher ASP.",
      companyObservedValue: "$209.6B (+4.2% YoY)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["apple-10k-2025"],
    },
    {
      term: "Services Net Sales",
      shortLabel: "Recurring profit engine",
      plainDefinition: "Revenue from App Store, iCloud, Apple Music, TV+, AppleCare+, Apple Pay, and search-licensing agreements.",
      formula: "Sum of digital subscriptions, commissions, warranties & licensing",
      workedExample: "Illustrative: Compounded from $68.4B (FY21) to $109.2B (FY25) — +13.5% YoY in FY25 alone.",
      decisionUse: "Best indicator of recurring monetization power independent of phone-upgrade cycles.",
      caveat: "Licensing agreements (such as Google default Safari payments) face antitrust uncertainty.",
      companyObservedValue: "$109.2B (+13.5% YoY)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["apple-10k-2025"],
    },
    {
      term: "Services vs. Products Gross Margin",
      shortLabel: "Margin mix gap",
      plainDefinition: "Percentage of revenue kept after direct manufacturing/delivery costs (COGS) for Services vs. physical hardware.",
      formula: "(Segment Revenue − Segment Cost of Sales) ÷ Segment Revenue × 100",
      workedExample: "Illustrative: Services kept 75.4% ($82.3B) vs. Products at 36.8% ($112.9B) — pushing blended gross margin to 46.9%.",
      decisionUse: "Explains why every incremental Services dollar moves Apple's profit twice as fast as a hardware dollar.",
      caveat: "Services margin excludes corporate R&D, marketing, and legal expenses.",
      companyObservedValue: "Services 75.4% · Products 36.8% (46.9% total)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["apple-10k-2025"],
    },
    {
      term: "Mac, iPad & Wearables Revenue",
      shortLabel: "Ecosystem satellites",
      plainDefinition: "Revenue from non-iPhone hardware lines that deepen household switching costs.",
      formula: "Mac ($33.7B) + iPad ($28.0B) + Wearables/Home/Accessories ($35.7B)",
      workedExample: "Illustrative: Together they supplied $97.4B (~23.4% of FY25 sales), with Mac growing +12.4% YoY.",
      decisionUse: "Shows cross-sell vitality across Apple Silicon laptops, tablets, Watch, and AirPods.",
      caveat: "Wearables/Home/Accessories declined −3.6% YoY in FY25 amid longer Watch/AirPods replacement cycles.",
      companyObservedValue: "Mac $33.7B · iPad $28.0B · Wearables $35.7B",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["apple-10k-2025"],
    },
    {
      term: "Net Income & Net Margin",
      shortLabel: "Bottom-line earnings",
      plainDefinition: "Net profit after R&D, SG&A, interest, and income taxes.",
      formula: "Net Income ÷ Total Net Sales × 100",
      workedExample: "Illustrative: $112.0B ÷ $416.2B ≈ 26.9% net margin in FY25 (+19.5% YoY vs. FY24's $93.7B, which included a one-time EU State Aid tax charge).",
      decisionUse: "Captures total cash-earnings power funding R&D, buybacks, and dividends.",
      caveat: "FY24 net income was depressed by a one-time Irish/EU tax decision, making YoY growth appear steeper than operating income growth.",
      companyObservedValue: "$112.0B (~26.9% net margin)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Calculated",
      citeIds: ["apple-10k-2025"],
    },
    {
      term: "Capital Return (Buybacks + Dividends)",
      shortLabel: "Cash returned to owners",
      plainDefinition: "Total cash spent repurchasing Apple common stock plus paying quarterly dividends.",
      formula: "Share Repurchases + Dividends & Equivalents Paid (Cash Flow Statement)",
      workedExample: "Illustrative: $89.3B buybacks + $15.4B dividends = $104.7B returned in FY25 (~94% of $111.5B operating cash flow).",
      decisionUse: "Demonstrates Apple's mature capital-allocation discipline and EPS compounding engine.",
      caveat: "Aggressive buybacks elevate EPS faster than underlying revenue growth.",
      companyObservedValue: "$104.7B ($89.3B buybacks + $15.4B div)",
      companyObservedPeriod: "FY2025 (Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["apple-10k-2025"],
    },
    {
      term: "Exact iPhone Unit Volume, Switch Rate & App Store Margin",
      shortLabel: "Undisclosed internals",
      plainDefinition: "Exact annual units shipped per device model, Android-to-iPhone switch rates, and standalone App Store operating profit.",
      formula: "Not publicly reported",
      workedExample: "Illustrative only: Apple discloses Services as one combined line, not App Store vs. iCloud vs. Google licensing splits.",
      decisionUse: "Would separate pure unit demand from price increases and quantify exact antitrust exposure.",
      caveat: "Not publicly disclosed.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The ecosystem king: hardware, custom silicon, and Services",
      lead: "Apple earns $416.2B a year selling precision tools people touch hundreds of times a day — backed by a $109.2B recurring Services layer carrying a 75.4% gross margin.",
      paragraphs: [
        {
          text: "No consumer technology brand on earth matches Apple's combination of premium hardware pricing power, custom silicon control, retail polish, and sticky cross-device convenience. While competitors typically specialize in either ad-supported software or low-margin physical electronics, Apple turns aluminum, glass, silicon, and code into a single cohesive family.",
          citeIds: ["apple-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Its business genius lies in two halves reinforcing one another. Physical hardware ($307.0B in FY25, led by $209.6B from iPhone) brings loyal customers through the front door at a healthy 36.8% gross margin. Once inside, Services ($109.2B in FY25 — iCloud, App Store, Music, TV+, Pay, AppleCare+, licensing) monetizes that installed base every single month at more than double the gross margin (75.4%).",
          citeIds: ["apple-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "That combination yielded $112.0B in FY25 net income (ended September 27, 2025) and $111.5B in operating cash flow — letting Apple return $104.7B directly to shareholders in one year via buybacks and dividends while still keeping $132.4B in cash and marketable securities on hand.",
          citeIds: ["apple-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Yet the very integration customers adore has become Apple's sharpest legal battleground. From EU Digital Markets Act fines to a U.S. DOJ monopoly suit and an extraordinary May 2025 contempt ruling in Epic Games v. Apple, regulators worldwide are testing how tightly Cupertino can guard its profitable walls.",
          citeIds: ["eu-apple-dma", "doj-apple-2024", "epic-apple-2025"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Fiscal calendar reminder: Apple ends in September",
          body: "Unlike Alphabet, Amazon, and Meta (December 31 year-ends) or Microsoft (June 30), Apple's fiscal year ends on the last Saturday of September. FY25 covered September 29, 2024 through September 27, 2025.",
          kind: "disclosed",
          citeIds: ["apple-10k-2025"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "A Los Altos garage, near-death in 1997, and historic rebirth",
      lead: "Apple didn't merely invent a hit product — it crashed to within weeks of insolvency, rehired its exiled co-founder, and reinvented three separate industries.",
      paragraphs: [
        {
          text: "On April 1, 1976, Steve Jobs, Steve Wozniak, and Ronald Wayne founded Apple Computer in California. Wozniak engineered the Apple I and Apple II — bringing ready-to-use personal computing out of hobbyist soldering kits and into classrooms and homes — powering Apple's landmark December 12, 1980 IPO. Four years later, the original Macintosh introduced millions to icons, windows, and the computer mouse.",
          citeIds: ["wiki-apple"],
          kind: "reporting",
        },
        {
          text: "Yet a bruising boardroom clash pushed Jobs out in 1985. Through the early 1990s, Apple licensed a sprawling, confusing catalog of similar-looking Macs, ceded desktop software standards to Microsoft Windows, and bled cash. By 1997, pundits openly predicted Apple's bankruptcy — with Michael Dell quipping he would 'shut it down and give the money back to the shareholders.'",
          citeIds: ["wiki-apple"],
          kind: "reporting",
        },
        {
          text: "Two moves in 1997 saved the company. First, Apple paid $429M to acquire Jobs' startup NeXT — buying the modern operating system foundation that became macOS and iOS, and bringing Jobs back inside. Second, in a stunned Macworld auditorium, Jobs announced rival Microsoft would invest $150M in non-voting Apple stock and commit to shipping Microsoft Office for Mac for five years, calming nervous developers and buyers.",
          citeIds: ["apple-msft-1997", "wiki-apple"],
          kind: "reporting",
        },
        {
          text: "Jobs immediately demonstrated brutal product focus: he killed dozens of overlapping products and drew a stark 2×2 matrix — Consumer vs. Pro, Desktop vs. Portable. That clarity birthed the candy-colored iMac (1998), the pocket-sized iPod (2001) paired with the iTunes Store, and finally the iPhone (2007) — setting the blueprint for Apple's obsession with end-to-end integration.",
          citeIds: ["wiki-apple"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Vertical integration",
          body: "Instead of outsourcing the OS to Microsoft and chips to Intel while assembling generic beige boxes, Apple builds hardware, operating system, silicon, and retail stores under one roof. That trades away partner breadth for unmatched reliability, battery optimization, and pricing power.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "From Apple II and iPhone to Tim Cook's $416.2B empire",
      lead: "Steve Jobs imagined iconic categories; Tim Cook turned them into the most disciplined manufacturing, silicon, and capital-return machine in business history.",
      paragraphs: [
        {
          text: "When the iPhone debuted in January 2007, skeptics mocked its $499 price and lack of a physical BlackBerry keyboard. A year later, opening the App Store (July 2008) unleashed millions of third-party apps — turning the iPhone from a clever phone into a pocket computer platform whose utility multiplied exponentially without Apple writing every app itself.",
          citeIds: ["wiki-apple"],
          kind: "reporting",
        },
        {
          text: "When Tim Cook became CEO in August 2011 (just before Jobs passed away in October), critics doubted Apple could innovate without its visionary founder. Instead, Cook scaled Apple to unprecedented financial heights: launching Apple Pay (2014), Apple Watch (2015), AirPods (2016), and steering a deliberate pivot toward recurring Services — growing Services from a niche add-on into a $109.2B business larger than most Fortune 50 firms.",
          citeIds: ["wiki-apple", "apple-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "In November 2020, Apple completed a decade-long hardware strategy by replacing Intel processors inside Macs with custom ARM-based Apple Silicon (the M1 chip). Laptop battery life leaped overnight, fan noise vanished, and Mac shipments surged again — lifting Mac net sales to $33.7B (+12.4% YoY) in FY25.",
          citeIds: ["wiki-apple", "apple-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "The mid-2020s brought unprecedented legal and geopolitical headwinds: EU DMA enforcement, a U.S. DOJ monopoly suit (March 2024), tariff volatility across Asian supply chains, and investor questions about AI pacing. Yet Apple's FY25 revenue still rose 6.4% to a record $416.2B, with net income reaching $112.0B.",
          citeIds: ["apple-10k-2025", "eu-apple-dma", "doj-apple-2024"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "The power of silent inventory mastery",
          body: "Before becoming CEO, Tim Cook rebuilt Apple's supply chain from months of unsold warehouse stock to just days — calling inventory 'fundamentally evil' because electronics depreciate rapidly. Pre-paying component suppliers secures priority capacity on scarce glass, OLEDs, and TSMC wafers.",
          kind: "reporting",
          citeIds: ["wiki-apple"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "The 'it just works' continuity advantage",
      lead: "Individual Apple gadgets are strong; together, invisible bridges between them create one of the highest switching costs in consumer tech.",
      paragraphs: [
        {
          text: "Pick up a single Apple feature in isolation — AirDrop, Universal Clipboard, Apple Watch unlocking your MacBook, AirPods jumping seamlessly from iPhone call to iPad movie, or blue-bubble iMessage group chats — and each feels like a pleasant minor convenience. Experienced together over five years, they weave a web of habit that makes leaving feel genuinely annoying.",
          kind: "analysis",
        },
        {
          text: "Underneath that effortless UX sits Apple Silicon. Because Apple's chip engineers sit down the hall from its iOS/macOS software engineers, processors include dedicated silicon blocks for Neural Engine AI tasks, video encoding, camera image processing, and secure enclave biometrics — squeezing extraordinary battery life out of thin enclosures without bloating fans or heat.",
          citeIds: ["apple-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Apple Retail acts as both flagship billboard and friction-reducer. Rather than relying purely on chaotic third-party electronics aisles, Apple operates high-traffic global stores staffed with Genius Bar support, instant financing, and trade-in desks that funnel older devices cleanly into refurbished secondary markets.",
          citeIds: ["apple-10k-2025", "wiki-apple"],
          kind: "reporting",
        },
        {
          text: "Finally, global hardware assembly requires astonishing choreography: precision tolerances across tens of millions of aluminum enclosures, camera modules, and batteries manufactured largely in China alongside rapidly scaling assembly hubs in India and Vietnam.",
          citeIds: ["apple-10k-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Switching costs",
          body: "Switching costs are the time, friction, lost history, and expense a customer faces when moving to a rival. Leaving iPhone doesn't just mean buying an Android phone — it can mean rethinking Watch compatibility, iCloud photo libraries, AirPods pairing, Family Sharing, and shared iMessage threads.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Why $109.2B in Services transformed Apple's margin profile",
      lead: "Every dollar of recurring software margin lifts Apple's consolidated profitability far above ordinary hardware makers.",
      paragraphs: [
        {
          text: "Physical consumer electronics are historically brutal businesses with razor-thin margins: aluminum, batteries, cameras, OLED displays, shipping, and tariffs eat up most of the sticker price. Yet in FY25, Apple's Products segment ($307.0B: $209.6B iPhone, $35.7B Wearables/Home, $33.7B Mac, $28.0B iPad) still achieved a remarkable 36.8% gross margin ($112.9B gross profit) thanks to brand pricing power and Pro-tier mix.",
          citeIds: ["apple-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Now compare Services: generating $109.2B in FY25 net sales (+13.5% YoY), Services delivered a jaw-dropping 75.4% gross margin ($82.3B gross profit). Put plainly, Services represented just 26.2% of Apple's revenue — yet produced 42.2% of Apple's entire $195.2B gross profit! That mix shift helped lift consolidated gross margin from 46.2% (FY24) to 46.9% (FY25).",
          citeIds: ["apple-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Look across the five-year SEC series (FY21–FY25) to see the stabilizer effect clearly. Even when post-pandemic hardware demand dipped in FY23 (sending total sales from $394.3B down to $383.3B), Services climbed uninterruptedly from $68.4B (FY21) to $78.1B (FY22), $85.2B (FY23), $96.2B (FY24), and $109.2B (FY25) — adding over $40B of ultra-high-margin annual revenue in four years.",
          citeIds: ["apple-10k-2025", "apple-10k-2023"],
          kind: "disclosed",
        },
        {
          text: "Because Apple outsources factory construction to partners like Foxconn and wafer fabrication to TSMC, its own balance sheet stays remarkably capital-light compared to hyperscalers Alphabet, Microsoft, and Amazon. Operating cash flow hit $111.5B in FY25 — almost matching its $112.0B net income — allowing $89.3B in buybacks and $15.4B in dividends.",
          citeIds: ["apple-10k-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Gross margin mix",
          body: "When a company sells two things — 36.8%-margin hardware and 75.4%-margin Services — growing the higher-margin slice faster automatically pushes the entire company's profitability upward, even without raising device prices.",
          kind: "analysis",
          citeIds: ["apple-10k-2025"],
        },
        {
          title: "Concept primer: App Store take rate",
          body: "The 'take rate' is the percentage Apple collects on eligible digital-goods purchases and in-app subscriptions routed through its App Store billing system (typically 30%, reduced to 15% for qualifying small developers under $1M and year-two subscriptions). Antitrust rulings increasingly test those fees.",
          kind: "reporting",
          citeIds: ["eu-apple-dma", "epic-apple-2025"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Discipline: saying no to ninety-nine tempting ideas",
      lead: "Apple rarely arrives first to a new category — it arrives when silicon, battery chemistry, UX, and supply chains can deliver a mass product worth keeping.",
      paragraphs: [
        {
          text: "Apple was not the first MP3 player (before iPod), not the first smartphone (before iPhone), not the first tablet (before iPad), and not the first smartwatch (before Apple Watch). Its strategy favors 'best, not first': studying where early entrants frustrate consumers, mastering the underlying silicon and ergonomics, and launching a polished product at global retail scale.",
          citeIds: ["wiki-apple"],
          kind: "analysis",
        },
        {
          text: "That restraint also shows up in what Apple walks away from. After years of R&D on an ambitious electric vehicle project, Apple chose not to ship a compromised car — preserving capital and engineering focus for core silicon, Services, spatial computing, and AI integration. Contrast that with Alphabet or Meta, which openly absorb multibillion-dollar annual segment losses in Other Bets or Reality Labs.",
          kind: "analysis",
        },
        {
          text: "Meanwhile, Apple treats privacy as both moral principle and strategic judo. Rolling out App Tracking Transparency (2021) strengthened consumer affection for iPhone while undermining cross-app ad tracking for competitors. The trade-off emerges in the AI era: because Apple avoids scraping massive consumer behavioral profiles and relies heavily on on-device compute, orchestrating sweeping cloud-first AI capabilities requires delicate partnerships and Private Cloud Compute architecture.",
          citeIds: ["apple-10k-2025"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Capital-light vs. hyperscaler AI race",
          body: "While Alphabet ($91.4B), Microsoft ($115.9B FY26), and Amazon ($131.8B) race to construct massive AI data-center fleets, Apple spends a fraction of that in annual capex — betting it can remain the prized consumer distribution glass atop frontier models built by itself and partners.",
          kind: "analysis",
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Subtraction, cohesion, and the power of opinionated defaults",
      lead: "Great PMs add features; Apple's most memorable PM decisions famously remove them — headphone jacks, floppy drives, confusing tiers, and settings bloat.",
      paragraphs: [
        {
          text: "Apple's product management culture prizes strong, cohesive taste over designing by committee or stuffing spec sheets. Buyers rarely shop for an iPhone by comparing raw gigabytes of RAM or processor clock speeds; they evaluate camera reliability, battery life, privacy trust, resale value, and how effortlessly everything pairs with the rest of their life.",
          kind: "analysis",
        },
        {
          text: "Second, Apple uses 'good / better / best' hardware laddering with surgical precision. Entry iPhones and MacBook Airs protect aspirational brand reach and feed the installed base, while subtle feature steps (ProMotion displays, extra telephoto lenses, expanded storage) lift average selling prices (ASP) among enthusiasts and professionals without needing to discount flagship devices.",
          citeIds: ["apple-10k-2025"],
          kind: "analysis",
        },
        {
          text: "The sharpest risk inside Apple's PM playbook is perfectionism turning into paralysis. When AI evolves week-by-week in public, waiting years to announce a polished overhaul of Siri can make Apple look unexpectedly sluggish — testing whether Apple's historic 'late but best' formula still wins when platform interfaces themselves shift toward conversational AI.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "PM takeaway: Measure ecosystem LTV, not single-device margin",
          body: "A customer who upgrades from an iPhone 13 to a 17 might also buy AirPods, a Watch, and pay for iCloud+ every month for a decade. Treating the flagship device as the hub of a multi-year lifetime relationship changes which quality investments pay back.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "A walled garden under historic global siege",
      lead: "Consumers praise security and seamless defaults; regulators and developers see gatekeeper tolls that stifle fair competition.",
      paragraphs: [
        {
          text: "The years 2024–2025 marked the toughest regulatory stretch in Apple's history. In March 2024, the European Commission fined Apple €1.8B over Spotify-led music-streaming anti-steering restrictions just as the Digital Markets Act (DMA) took effect. In April 2025, the EU followed with its first DMA non-compliance fine (€500M) for blocking developers from freely directing users to cheaper external offers.",
          citeIds: ["eu-apple-dma", "apple-10k-2025"],
          kind: "reporting",
        },
        {
          text: "Stateside, pressure escalated on two fronts. In March 2024, the U.S. DOJ and 15 states filed a sweeping monopolization suit targeting how iOS restricts third-party smartwatches, super-apps, digital wallets, and cross-platform messaging. Then, in May 2025, Judge Yvonne Gonzalez Rogers issued a blistering contempt ruling in Epic Games v. Apple — finding Apple willfully skirted her 2021 anti-steering injunction and referring Apple and a vice president to federal prosecutors.",
          citeIds: ["doj-apple-2024", "epic-apple-2025"],
          kind: "reporting",
        },
        {
          text: "Beyond App Store fees, Apple faces persistent scrutiny over supply-chain reliance on Greater China, tariff shocks (which already nudged FY25 Products gross margin slightly lower to 36.8%), right-to-repair friction, and steep storage/RAM upgrade pricing. Each issue highlights the same underlying tradeoff: tight centralized control delivers polish and profits, yet sparks friction with anyone wanting open access.",
          citeIds: ["apple-10k-2025"],
          kind: "reporting",
        },
        {
          text: "Apple defends its model consistently — warning that opening iOS blindly to unvetted app stores exposes consumers to malware, scams, and invasive tracking, while highlighting ongoing multi-country manufacturing diversification and environmental progress.",
          citeIds: ["apple-10k-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Concept primer: Anti-steering rules",
          body: "Anti-steering clauses forbid apps inside an app store from putting a link or notice telling customers 'Subscribe directly on our website for 20% less.' Regulators view banning that link as blocking transparent price competition; Apple argues it prevents developers from freeloading on App Store discovery and security infrastructure.",
          kind: "reporting",
          citeIds: ["eu-apple-dma", "epic-apple-2025"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Unmatched cash flow meeting the AI device question",
      lead: "Apple enters FY26–FY27 with $416.2B revenue, record Services margins, and an enviable consumer installed base — alongside three unanswered strategic tests.",
      paragraphs: [
        {
          text: "By any financial yardstick, Apple remains an extraordinary fortress: FY25 net income reached $112.0B, Services crossed $109.2B at 75.4% gross margin, Mac reaccelerated +12.4% behind Apple Silicon, and cash/securities stood at $132.4B after returning $104.7B to shareholders.",
          citeIds: ["apple-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Yet investors and PMs are watching three open questions closely. First, how severely will EU DMA mandates, Epic contempt compliance, and U.S. DOJ litigation — plus Judge Mehta's Search ruling affecting Google's Safari default payments — compress Apple's ultra-profitable Services margin?",
          citeIds: ["eu-apple-dma", "epic-apple-2025", "doj-apple-2024"],
          kind: "unknown",
        },
        {
          text: "Second, can Apple Intelligence turn into a durable upgrade super-cycle while preventing AI-native wearables or software agents from eroding the iPhone's central role? Third, how smoothly can Apple rebalance global manufacturing between China, India, and Vietnam amid shifting tariffs?",
          citeIds: ["apple-10k-2025"],
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "What remains undisclosed",
          body: "Apple does not disclose exact quarterly unit shipments for iPhone, Mac, or iPad, exact Android-to-iPhone switching rates, or the standalone revenue/margin split between App Store, iCloud, and Google licensing payments inside Services.",
          kind: "unknown",
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Customer, developer, regulator & enterprise perspectives (contextualized)",
    note: "General themes observed globally across users, builders, and IT buyers — qualitative context, not formal polling.",
    items: [
      {
        role: "Everyday Consumer",
        dateContext: "2025–2026",
        summary: "Owners praise Apple Silicon battery life, 5+ year software longevity, camera consistency, and seamless continuity across devices — while frequently critiquing base-model RAM/storage upgrade pricing.",
        citeIds: ["apple-10k-2025"],
      },
      {
        role: "iOS App Developer",
        dateContext: "2024–2026",
        summary: "Developers prize iOS users' higher average spending per download compared with other platforms, yet many welcome EU DMA and U.S. court rulings opening direct external web payment links.",
        citeIds: ["eu-apple-dma", "epic-apple-2025"],
      },
      {
        role: "Enterprise Buyer & Engineer",
        dateContext: "2025–2026",
        summary: "Modern software companies increasingly standardize on MacBook Air/Pro hardware for developer productivity, thermal efficiency, battery life, and strong built-in security defaults.",
        citeIds: ["apple-10k-2025"],
      },
      {
        role: "Repair Advocate",
        dateContext: "2024–2026",
        summary: "Independent repair shops acknowledge Apple's expanded Self Service Repair tools and USB-C adoption, while continuing to press for modular components and cheaper out-of-warranty repairs.",
        citeIds: ["wiki-apple"],
      },
    ],
  },
  sources: [
    {
      id: "apple-10k-2025",
      title: "Apple Inc. FY2025 Form 10-K (ended September 27, 2025)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=320193",
      publishedDate: "2025-10",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Primary source for FY25 Net Sales ($416.2B), iPhone ($209.6B), Mac ($33.7B), iPad ($28.0B), Wearables ($35.7B), Services ($109.2B), gross margins (Products 36.8%, Services 75.4%, total 46.9%), Net Income ($112.0B), operating cash flow ($111.5B), buybacks ($89.3B), dividends ($15.4B), and cash/securities ($132.4B).",
    },
    {
      id: "apple-10k-2023",
      title: "Apple Inc. FY2021–FY2023 Form 10-K filings (SEC EDGAR)",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=320193",
      publishedDate: "2023-11",
      accessedDate: "2026-12-26",
      type: "SEC filing",
      note: "Historical annual series: Total Net Sales FY21 ($365.8B), FY22 ($394.3B), FY23 ($383.3B); Services FY21 ($68.4B), FY22 ($78.1B), FY23 ($85.2B); Net Income FY21 ($94.7B), FY22 ($99.8B), FY23 ($97.0B).",
    },
    {
      id: "doj-apple-2024",
      title: "Justice Department Sues Apple for Monopolizing Smartphone Markets (March 2024)",
      publisher: "U.S. Department of Justice",
      url: "https://www.justice.gov/archives/opa/pr/justice-department-sues-apple-monopolizing-smartphone-markets",
      publishedDate: "2024-03-21",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
    },
    {
      id: "eu-apple-dma",
      title: "European Commission — Apple antitrust (€1.8B, Mar 2024) & DMA non-compliance (€500M, Apr 2025)",
      publisher: "European Commission",
      url: "https://ec.europa.eu/commission/presscorner/detail/en/ip_25_1085",
      publishedDate: "2025-04-23",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
      note: "Covers DMA anti-steering breach finding and €500M penalty following March 2024 €1.8B music-streaming fine.",
    },
    {
      id: "epic-apple-2025",
      title: "Epic Games v. Apple — Contempt and injunction enforcement ruling (May 2025)",
      publisher: "The Guardian / U.S. District Court (N.D. Cal.)",
      url: "https://www.theguardian.com/technology/2025/may/01/apple-epic-games-app-store-ruling",
      publishedDate: "2025-05-01",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
      note: "Reports Judge Yvonne Gonzalez Rogers' ruling finding Apple violated her 2021 anti-steering injunction and referral for contempt review.",
    },
    {
      id: "apple-msft-1997",
      title: "Microsoft and Apple affirm commitment to build next generation software ($150M investment, 1997)",
      publisher: "Microsoft News Center",
      url: "https://news.microsoft.com/1997/08/06/microsoft-and-apple-affirm-commitment-to-build-next-generation-software-for-macintosh/",
      publishedDate: "1997-08-06",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "wiki-apple",
      title: "Apple Inc. — Founding, near-bankruptcy turnaround, iPhone, Apple Silicon & history",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Apple_Inc.",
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
      asset: "Ecosystem flow, money flow & FY21–FY25 revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-26",
};
