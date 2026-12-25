import type { CompanyBook } from "../types";

export const midjourneyBook: CompanyBook = {
  slug: "midjourney",
  name: "Midjourney",
  editionNumber: "Story 10",
  subtitle:
    "How a ~60-person, zero-VC research lab built AI's most iconic aesthetic engine, scaled past $300M+ in reported subscriptions, and collided with Hollywood in court",
  parentRelationship:
    "Independent, privately held, self-funded research lab (Midjourney, Inc.) founded by CEO David Holz. ZERO outside venture capital raised — funded exclusively by user subscriptions.",
  currentStatus:
    "Private & bootstrapped (0 VC) · Reported ~$200M (2023) → ~$300M (2024) → ~$500M est. tracking pace (2025–2026); ~60-person team; V8 family & V1 video live; defending Disney/Universal/WB & Andersen lawsuits",
  founded: "Late 2021 / early 2022 (public open beta July 12, 2022) in San Francisco, California",
  founders: ["David Holz (ex-Leap Motion co-founder)"],
  headquarters: "San Francisco, California, United States (distributed global team)",
  geographies:
    "Global subscription service accessed via `midjourney.com` web editor and Discord (~18M–21M+ cumulative registered accounts).",
  primaryOffering:
    "Midjourney image generation models (V1–V8 family), V1 image-to-video generation model, unified browser web editor (inpainting/outpainting/reframe/personalization), and tiered monthly subscriptions ($10–$120/mo).",
  oneMinuteSummary:
    "Founded by ex-Leap Motion co-founder David Holz as an independent research lab exploring 'new mediums of thought,' Midjourney defied every single Silicon Valley convention of the generative AI era. It raised zero venture capital, kept headcount hovering around ~60 people, skipped free ad-funded tiers almost entirely, and launched its initial open beta on July 12, 2022 as a humble Discord bot rather than a polished web app. That fierce focus on artistic taste, lighting, and rapid community feedback made Midjourney the defining aesthetic standard of AI imagery — reportedly generating ~$200M in 2023 ARR, ~$300M in 2024 (cited in studio copyright litigation), and higher third-party tracking estimates near ~$500M in 2025–2026 while profitable. After shipping its unified Web Editor (August 2024), V7 (April 2025), V1 video model (June 2025), and rewritten V8 alpha (March 2026), Midjourney entered its highest-stakes chapter yet: defending core fair-use principles against landmark federal copyright lawsuits from visual artists (*Andersen v. Stability AI*) and Hollywood giants Disney, Universal, and Warner Bros.",
  readingTimeMinutes: 30,
  visual: {
    orbitIndex: 10,
    orbitRadius: 45.2,
    planetSize: 1.36,
    orbitSpeed: 0.01,
    startAngle: 5.7,
    color: "#94a3b8",
    secondaryColor: "#334155",
    tagline:
      "The zero-VC, ~60-person art lab making hundreds of millions while fighting Hollywood.",
    regionLabel: "Global (San Francisco HQ)",
    foundingYear: 2022,
    parentNote: "100% bootstrapped · 0 external VC",
  },
  flowDiagram: {
    title:
      "How a ~60-person lab turns GPU diffusion clusters and Discord community taste into profitable subscriptions",
    caption:
      "Orbitory-created original diagram of Midjourney's bootstrapped aesthetic-feedback, web/Discord delivery, and subscription loop.",
    nodes: [
      {
        role: "Designers, Creators & Hobbyists",
        summary:
          "Paying subscribers ($10–$120/mo) across concept art, advertising, publishing, architecture, and filmmaking.",
        steps: [
          "Prompts images via `midjourney.com` web editor or Discord servers (18M–21M+ cumulative accounts)",
          "Iterates fast using Draft Mode, personalization profiles, Vary Region inpainting, and pan/zoom",
          "Animates still frames into 5-second+ clips using the V1 image-to-video model",
        ],
      },
      {
        role: "Midjourney Research & Taste Loop",
        summary:
          "Tiny distributed team (~60 staff) running continuous preference-ranking flywheels.",
        steps: [
          "Turns millions of daily user upscales, rerolls, and A/B ratings into direct aesthetic RLHF signals",
          "Rewrites model stacks aggressively from V1–V6 through V7 (Apr 2025) and V8 (Mar 2026)",
          "Integrates community moderation, prompt filtering, and web/Discord synchronization seamlessly",
        ],
      },
      {
        role: "High-Density GPU Inference Fleet",
        summary:
          "Leased cloud clusters monetized upfront through Fast GPU Hour subscription quotas.",
        steps: [
          "Meters Basic, Standard, Pro, and Mega tiers directly against Fast GPU computation minutes",
          "Uses Relaxed-mode background queues to smooth utilization valleys and protect cash margins",
          "Keeps per-generation COGS disciplined with V8's rewritten, significantly faster codebase",
        ],
      },
      {
        role: "Unresolved IP / Studio Front",
        summary:
          "High-stakes federal copyright litigation over training corpora and iconic characters.",
        steps: [
          "*Andersen v. Stability AI* (2023–present): visual artists contesting LAION scraping & artist names",
          "*Disney / Universal / Warner Bros. v. Midjourney* (Jun 2025+): studio IP & character claims",
          "Active pre-trial discovery and fair-use motion practice through 2026",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Midjourney, Inc. (zero external VC)",
    caption:
      "Orbitory-created original diagram of Midjourney's pure subscription cash machine, GPU leasing, and litigation defense outflows.",
    steps: [
      {
        actor: "Monthly / Annual Subscribers",
        action: "Pay $10–$120/month upfront (no permanent free tier)",
        detail:
          "Basic ($10), Standard ($30), Pro ($60), and Mega ($120) tiers sell Fast GPU hours, Relaxed queues, Stealth privacy mode, and video access — yielding reported ~$200M (2023), ~$300M (2024), and higher third-party estimates (~$500M pace 2025–2026).",
      },
      {
        actor: "Midjourney, Inc. (~60 employees)",
        action: "Retains profits with zero VC dilution",
        detail:
          "With no venture-capital board, no bloated sales team, and minimal paid marketing, revenue converts directly into self-funded compute R&D, modest high-leverage headcount, and retained earnings.",
      },
      {
        actor: "Cloud GPU & CDN Providers",
        action: "Receive metered compute & storage spend",
        detail:
          "Leasing massive clusters for image/video training and inference represents Midjourney's primary ongoing cash expense, balanced carefully via Fast/Relax queue throttling.",
      },
      {
        actor: "Legal Defense & Policy Reserves",
        action: "Defends federal fair-use litigation",
        detail:
          "High-profile multi-year litigation against Disney, Universal, Warner Bros., and visual artists in California federal court introduces major legal-fee and potential settlement/damages outlays.",
      },
    ],
    definitionsNote:
      "Note: Midjourney is strictly private and publishes NO audited financial statements. The ~$200M (2023) figure stems from CEO David Holz commentary; ~$300M (2024) reflects figures cited in 2025 studio copyright filings; ~$500M (2025–2026) reflects third-party estimates (e.g., Contrary Research), not verified company disclosures.",
  },
  timeline: [
    {
      date: "2021 – 2022-02",
      title: "David Holz founds Midjourney & tests early V1 engine",
      summary:
        "After departing Leap Motion (co-founded 2010), David Holz established Midjourney as a zero-VC independent lab focused on expanding human imaginative power — releasing experimental V1 diffusion tests in February 2022.",
      category: "Origin",
      citeIds: ["wiki-midjourney", "midjourney-site"],
    },
    {
      date: "2022-07-12",
      title: "Public open beta launches on Discord",
      summary:
        "Rather than delaying months for a polished standalone web UI, Midjourney opened publicly via a Discord bot (`/imagine`) — turning prompt crafting into a multiplayer, endlessly viral spectator sport.",
      category: "Product",
      citeIds: ["wiki-midjourney", "midjourney-site"],
    },
    {
      date: "2022-08",
      title: "Reaches profitability almost immediately (~10–15 staff)",
      summary:
        "With roughly a dozen employees and zero venture capital, strong paid subscriptions covered compute costs within months of opening beta — turning Midjourney into Silicon Valley's most astonishing capital-efficiency legend.",
      category: "Market",
      citeIds: ["wiki-midjourney", "companieshistory-mj"],
    },
    {
      date: "2023-01",
      title: "Visual artists file *Andersen v. Stability AI / Midjourney*",
      summary:
        "Illustrators Sarah Andersen, Karla Ortiz, and Kelly McKernan launched a landmark federal class action in California challenging training on scraped web artworks (LAION) and 'in the style of' prompts.",
      category: "Regulation & Labor",
      citeIds: ["loeb-andersen", "ailawsuit-mj"],
    },
    {
      date: "2023-03 – 2023-12",
      title: "V5 photorealism, V6 debut & ~$200M reported ARR",
      summary:
        "Midjourney V5 (fixing early hand distortions with cinematic lighting) and V6 alpha (December 2023, adding text rendering and sharper prompt adherence) propelled reported 2023 revenue past ~$200M with a tiny ~40–60 person team.",
      category: "Product",
      citeIds: ["miracuves-mj", "midjourney-site"],
    },
    {
      date: "2024-08-12",
      title: "Court lets core *Andersen* claims proceed past motion to dismiss",
      summary:
        "U.S. District Judge William Orrick dismissed select secondary claims while allowing core copyright infringement and trade-dress/artist-name allegations against Midjourney to advance into discovery.",
      category: "Regulation & Labor",
      citeIds: ["loeb-andersen", "ailawsuit-mj"],
    },
    {
      date: "2024-08-16",
      title: "Unified Web Editor launches on `midjourney.com`",
      summary:
        "Moving definitively beyond Discord slash commands, Midjourney launched its browser-based unified Web Editor combining inpainting, outpainting (zoom/pan), reframe, and virtual-brush editing inside a single canvas.",
      category: "Product",
      citeIds: ["maginative-mj-editor", "midjourney-site"],
    },
    {
      date: "2024-12",
      title: "Reported ~$300M full-year revenue (cited in later filings)",
      summary:
        "Subscription cash flow across Basic–Mega tiers ($10–$120/mo) pushed reported 2024 annual revenue to roughly ~$300M, while Discord registrations surpassed 18M–21M cumulative accounts.",
      category: "Market",
      citeIds: ["gradually-mj", "miracuves-mj"],
    },
    {
      date: "2025-04-03",
      title: "Midjourney V7 launches with Draft Mode & default personalization",
      summary:
        "Shipped flagship V7 with sharper prompt fidelity, 20%–30% faster rendering, enhanced body/hand coherence, cost-saving Draft Mode, and personalized aesthetic ranking baked in by default.",
      category: "Product",
      citeIds: ["midjourney-v7-blog", "midjourney-site"],
    },
    {
      date: "2025-06-11",
      title: "Disney & Universal file 110-page federal copyright lawsuit",
      summary:
        "Entertainment giants Disney and Universal (including DreamWorks/NBCUniversal) sued Midjourney in Central District of California — labeling it a 'bottomless pit of plagiarism' over Darth Vader, Shrek, Minions, and iconic characters. Warner Bros. later filed a separate suit consolidated alongside it.",
      category: "Regulation & Labor",
      citeIds: ["ipwatchdog-disney-mj", "ailawsuit-mj"],
    },
    {
      date: "2025-06-18",
      title: "V1 Video model debuts image-to-video animation",
      summary:
        "Seven days after the Disney/Universal suit, Midjourney shipped V1 — its first video model animating stills into extendable 5-second clips, framed by Holz as a step toward real-time open-world simulation.",
      category: "Product",
      citeIds: ["techcrunch-mj-video", "midjourney-site"],
    },
    {
      date: "2026-03-17",
      title: "Midjourney V8 alpha rolls out rewritten engine (V8.1/V8.2 follow)",
      summary:
        "Launched V8 alpha built on a rewritten codebase delivering substantially faster generation and native high-resolution output, iterating through V8.1 and V8.2 across 2026 while studio discovery battles continued.",
      category: "Product",
      citeIds: ["fluxnote-mj-v8", "ailawsuit-mj"],
    },
  ],
  growthSeries: {
    title: "Reported & estimated annual revenue milestones (USD million)",
    subtitle:
      "Pure bootstrapped subscriptions ($10–$120/mo) — zero VC raised; NO audited GAAP statements exist",
    currency: "USD million",
    unit: "million",
    periodNote:
      "2023 (~$200M) reflects founder commentary; 2024 (~$300M) reflects figures cited in 2025 studio copyright filings; 2025–2026 est. (~$500M) reflects third-party analyst tracking (Contrary Research), NOT audited company data.",
    sourceNote:
      "Compiled strictly from public founder comments, court filings cited in press, and third-party tracking reports. Midjourney is privately held with no SEC filings.",
    citeIds: ["miracuves-mj", "gradually-mj", "companieshistory-mj"],
    primaryLabel: "Reported / estimated revenue (USD million)",
    primaryPoints: [
      { period: "2023 (reported)", value: 200 },
      { period: "2024 (filing-cited)", value: 300 },
      { period: "2025–26 (3P est.*)", value: 500 },
    ],
    caveat:
      "*2025–2026 ~$500M marker is an unverified third-party tracking estimate (Contrary Research) — NOT confirmed by Midjourney or audited. Treat strictly as directional press context.",
  },
  strategicBets: [
    {
      title: "Zero venture capital — 100% subscription-funded independence",
      when: "2021–2026",
      bet: "Refuse every venture-capital term sheet despite operating the hottest creative AI product on Earth; fund all GPU clusters and research exclusively from paying subscribers ($10–$120/mo) with ~60 employees.",
      whyItMadeSense:
        "Venture investors typically force premature enterprise sales orgs, aggressive growth-at-all-costs free tiers, or exit timelines. Charging upfront for Fast GPU hours matched costs directly to revenue and preserved total creative freedom.",
      outcome:
        "Produced arguably the highest revenue-per-employee ratio in modern AI (~$5M+/employee using ~$300M / ~60 staff) while leaving David Holz with total mission control.",
      tradeoff:
        "Without a multi-billion-dollar cash war chest or hyperscaler partner, Midjourney must manage litigation reserves and multi-gigawatt video-model compute expansion strictly out of operating cash flow.",
      analysisLabel: "Observed outcome",
      citeIds: ["gradually-mj", "companieshistory-mj"],
    },
    {
      title: "Launching inside Discord as a multiplayer prompt feed",
      when: "July 2022",
      bet: "Skip building a standalone website at launch and run the entire product inside public Discord channels where strangers watched each other's `/imagine` prompts materialize in real time.",
      whyItMadeSense:
        "Two massive benefits: near-zero frontend engineering time AND an instant viral learning loop. New users learned prompt craft effortlessly just by scrolling public galleries, while Discord handled auth, billing-adjacent community roles, and scaling.",
      outcome:
        "Ballooned to 18M–21M+ registered Discord accounts — briefly becoming the largest active Discord server on the planet — without spending on paid user acquisition.",
      tradeoff:
        "Alienated mainstream non-technical designers who hated noisy public chat channels and delayed Midjourney's polished browser canvas (`midjourney.com` Web Editor) until August 2024.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-midjourney", "maginative-mj-editor"],
    },
    {
      title: "Turning daily user clicks into an unrivaled 'aesthetic RLHF' flywheel",
      when: "2022–2026",
      bet: "Prioritize subjective artistic beauty, cinematic lighting, texture, and composition over literal prompt checklists — harvesting billions of organic upscale, reroll, and personalization clicks to steer every new model generation.",
      whyItMadeSense:
        "Technical benchmarks cannot easily quantify 'does this look like a real magazine cover or movie still?' Midjourney's massive creative community acted as a continuous global art-direction committee.",
      outcome:
        "Cemented a durable aesthetic signature recognized instantly by art directors, game studios, and marketers — even when OpenAI, Google Imagen, Flux, and Adobe Firefly offered tighter text spelling or API integrations.",
      tradeoff:
        "Occasionally trailed rivals on exact typography, strict instruction following, or enterprise API workflow integration.",
      analysisLabel: "Observed outcome",
      citeIds: ["midjourney-v7-blog", "fluxnote-mj-v8"],
    },
    {
      title: "No public commercial API & late move to Video (V1, June 2025)",
      when: "2022–2026",
      bet: "Refuse to ship an open self-serve developer API (keeping users strictly inside Midjourney's owned interface) and wait until June 2025 to ship V1 image-to-video rather than chasing early unstable clips.",
      whyItMadeSense:
        "Keeping subscribers inside Midjourney's web/Discord experience protected brand identity, community taste signals, and direct subscription margins — preventing low-cost third-party resellers from cannibalizing seats.",
      outcome:
        "Maintained extraordinary direct-to-creator margins and shipped a remarkably coherent V1 image-to-video tool paired directly with V7/V8 still art.",
      tradeoff:
        "Locked Midjourney out of programmatic enterprise pipelines, automated ad-tech generation APIs, and B2B SaaS platform embeds — ceding huge developer volume to OpenAI, Google Veo, Flux, and Runway.",
      analysisLabel: "Mixed outcome",
      citeIds: ["techcrunch-mj-video", "midjourney-site"],
    },
    {
      title: "Standing firm on fair use against Hollywood studios",
      when: "2025–2026",
      bet: "Unlike peers who hurried to sign restrictive studio licensing settlements early, Midjourney mounted a vigorous fair-use defense against Disney, Universal, and Warner Bros. while aggressively contesting discovery (including probing studios' own internal AI tools).",
      whyItMadeSense:
        "If federal courts declare generative training itself illegal infringement, Midjourney's core business model cannot simply absorb punitive licensing royalties from every studio on earth.",
      outcome:
        "Litigation remains deeply active in pre-trial discovery and motion practice through late 2026 — high risk, high precedent stakes for the entire creative AI sector.",
      tradeoff:
        "Substantial ongoing legal expense, enterprise procurement hesitation (large brands fearing IP indemnity risk vs. Adobe Firefly), and existential statutory-damages tail risk.",
      analysisLabel: "Orbitory analysis",
      citeIds: ["ipwatchdog-disney-mj", "ailawsuit-mj", "mckoolsmith-mj"],
    },
  ],
  criticisms: [
    {
      theme: "Disney, Universal & Warner Bros. copyright lawsuit (2025–2026)",
      period: "Ongoing",
      summary:
        "On June 11, 2025, Disney and Universal filed a blistering 110-page federal copyright complaint in California — later joined by a consolidated Warner Bros. action — calling Midjourney a 'bottomless pit of plagiarism' and 'virtual vending machine' generating unauthorized copies of Darth Vader, Shrek, Minions, and Mickey Mouse, while profiting off copyrighted training corpora without compensation.",
      companyResponse:
        "Midjourney formally denied infringement, asserting fair use by likening statistical visual learning to human artistic inspiration — and pursued discovery regarding the studios' own internal use of generative AI tools.",
      citeIds: ["ipwatchdog-disney-mj", "ailawsuit-mj", "mckoolsmith-mj"],
    },
    {
      theme: "Visual artists' class action (*Andersen v. Stability AI*)",
      period: "Ongoing",
      summary:
        "Filed in January 2023 by illustrators including Sarah Andersen, Karla Ortiz, and Kelly McKernan, the suit argues scraping portfolios into LAION datasets and letting users invoke named living artists steals creative livelihoods. In August 2024, Judge William Orrick allowed key infringement and artist-name claims against Midjourney to move past dismissal.",
      companyResponse:
        "Midjourney contends training extracts non-infringing visual patterns rather than storing copyrighted files, argues style itself is not copyrightable, and maintains ongoing moderation/legal defenses as the case advances.",
      citeIds: ["loeb-andersen", "ailawsuit-mj"],
    },
    {
      theme: "Lack of commercial IP indemnification & public API",
      period: "Ongoing",
      summary:
        "Fortune 500 marketing departments and risk-averse ad agencies frequently hesitate to put Midjourney assets into global campaigns because Midjourney lacks the licensed-dataset indemnification guarantees pitched by Adobe Firefly — and offers no official developer API for automated brand pipelines.",
      companyResponse:
        "Midjourney grants commercial usage rights to paying subscribers under its Terms of Service (with higher-tier revenue requirements and Stealth Mode privacy), prioritizing direct creator craft over enterprise indemnity sales.",
      citeIds: ["midjourney-site", "gradually-mj"],
    },
    {
      theme: "Opaque private disclosures & early deepfake/moderation lapses",
      period: "Both",
      summary:
        "Because Midjourney carries no public investors or VC board, exact revenue, profit margins, training-data provenance, and safety-team metrics remain completely private. Earlier controversies also highlighted viral realistic fakes (e.g., fabricated celebrity/politician photos in 2023), prompting tighter election and public-figure blocks.",
      companyResponse:
        "Midjourney tightened automated prompt moderation, blocked sensitive political/real-person generations during major election cycles, and expanded community moderation guidelines.",
      citeIds: ["wiki-midjourney", "miracuves-mj"],
    },
  ],
  metricsChapter: [
    {
      term: "Revenue per Employee (Estimated)",
      shortLabel: "Rev / Staff",
      plainDefinition:
        "Annual revenue divided by total full-time employee headcount — measuring extreme organizational leverage.",
      formula: "Annual Revenue ÷ Full-Time Headcount",
      workedExample:
        "Illustrative: ~$300M (2024 filing-cited revenue) ÷ ~60 employees ≈ ~$5.0M revenue per employee — far above typical SaaS ($250K–$400K) or major tech giants.",
      decisionUse:
        "Illustrates the extraordinary efficiency unlocked by zero-VC discipline, Discord distribution, and lean GPU metering.",
      caveat:
        "Both numerator (private filing-cited estimate) and denominator (~60 headcount) are directional approximations, not audited SEC disclosures.",
      companyObservedValue: "~$5.0M est. (~$300M / ~60 staff)",
      companyObservedPeriod: "2024 estimate",
      valueStatus: "Calculated",
      citeIds: ["gradually-mj", "companieshistory-mj"],
    },
    {
      term: "Reported Annual Revenue (2024)",
      shortLabel: "2024 Revenue",
      plainDefinition:
        "Annualized subscription cash sales reported across Basic–Mega plans ($10–$120/mo).",
      formula: "Active Subscribers × Blended Monthly ARPU × 12",
      workedExample:
        "~$200M (2023 founder commentary) → ~$300M (2024 cited in studio litigation) → ~$500M third-party tracking estimate (2025–2026).",
      decisionUse:
        "Tracks real willingness-to-pay without any permanent free tier or ad subsidies.",
      caveat:
        "Not audited GAAP filings; treat 2025–2026 third-party estimates separately from 2024 litigation-cited references.",
      companyObservedValue: "~$300M (2024 filing-cited)",
      companyObservedPeriod: "FY 2024",
      valueStatus: "Calculated",
      citeIds: ["gradually-mj", "miracuves-mj"],
    },
    {
      term: "External Venture Capital Raised",
      shortLabel: "VC Raised",
      plainDefinition:
        "Total equity capital sold to outside venture-capital or private-equity investors.",
      formula: "Sum of Priced External Equity Rounds",
      workedExample:
        "Midjourney = $0. Every dollar of server expansion, R&D, and headcount came from paying customers.",
      decisionUse:
        "Explains why founder David Holz retains complete strategic and governance autonomy.",
      caveat:
        "Zero VC means no outside equity cushion if a catastrophic court judgment hits cash reserves.",
      companyObservedValue: "$0 (100% bootstrapped)",
      companyObservedPeriod: "2021–2026",
      valueStatus: "Disclosed",
      citeIds: ["wiki-midjourney", "companieshistory-mj"],
    },
    {
      term: "Registered Community Accounts",
      shortLabel: "Accounts",
      plainDefinition:
        "Cumulative accounts that joined Midjourney's Discord server or registered on `midjourney.com`.",
      formula: "Cumulative sign-ups since July 2022 open beta",
      workedExample:
        "Publicly cited across 18M–21M+ accounts — making it one of Discord's largest communities ever.",
      decisionUse:
        "Demonstrates massive top-of-funnel organic brand gravity with virtually zero paid advertising.",
      caveat:
        "Cumulative registrations are much higher than active *paying* monthly subscribers (exact paid conversion is undisclosed).",
      companyObservedValue: "18M–21M+ cumulative accounts",
      companyObservedPeriod: "2024–2025 reporting",
      valueStatus: "Calculated",
      citeIds: ["gradually-mj", "companieshistory-mj"],
    },
    {
      term: "Exact Paid Subscriber Count & Churn",
      shortLabel: "Paid Subs",
      plainDefinition:
        "Active monthly/annual paying accounts and monthly logo churn percentage.",
      formula: "Churned Paying Accounts ÷ Starting Paying Accounts",
      workedExample:
        "Not publicly disclosed; hobbyist image-gen plans often experience higher monthly churn than entrenched enterprise SaaS.",
      decisionUse:
        "Key gauge of durable recurring demand versus novelty project spikes.",
      caveat:
        "Impossible to derive exact seat count without knowing tier mix ($10 Basic vs. $120 Mega).",
      companyObservedValue: "Not disclosed",
      companyObservedPeriod: "Private company",
      valueStatus: "Not disclosed",
    },
    {
      term: "Audited Net Profit & Cash Reserves",
      shortLabel: "Profit / Cash",
      plainDefinition:
        "Net earnings after cloud GPU leasing, salaries, legal defense fees, and taxes — plus balance-sheet cash cushion.",
      formula: "Revenue − Compute COGS − Payroll − Legal − Taxes",
      workedExample:
        "Described broadly as profitable since August 2022, but exact dollar profit and cash reserves are strictly private.",
      decisionUse:
        "Critical to assess staying power through multi-year studio copyright litigation.",
      caveat:
        "Rising video-model compute costs (V1 video) and high-profile federal legal defense compress net margin versus 2023 peaks.",
      companyObservedValue: "Not disclosed (reported profitable)",
      companyObservedPeriod: "Private company",
      valueStatus: "Not disclosed",
    },
    {
      term: "Potential Copyright Litigation Exposure",
      shortLabel: "Legal Risk",
      plainDefinition:
        "Contingent financial liability from statutory damages, injunctions, or licensing settlements across consolidated studio and artist suits.",
      formula: "Statutory Damages Exposure or Settlement Negotiation Outcome",
      workedExample:
        "Unquantifiable pending discovery and trial outcomes in *Disney/Universal/WB v. Midjourney* and *Andersen v. Stability AI*.",
      decisionUse:
        "Single biggest existential non-product variable facing the company.",
      caveat:
        "U.S. copyright law offers up to $150,000 per willfully infringed work — making studio catalogs extraordinarily potent legal leverage.",
      companyObservedValue: "Not disclosed / unresolved",
      companyObservedPeriod: "Active litigation (2026)",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "intro",
      number: "01",
      title: "The Anti-Silicon-Valley Cash Machine",
      eyebrow: "Opening Portrait",
      lead: "While frontier labs raised tens of billions and burned mountains of cash, roughly sixty people in a Discord server quietly built AI's most beloved aesthetic studio.",
      paragraphs: [
        {
          text: "If you tried to pitch Midjourney to a Sand Hill Road venture partner in 2021, you might have been laughed out of the lobby: no web app, no developer API, no enterprise sales force, no permanent free tier, and a mission statement sounding straight out of a science-fiction seminar ('expanding the imaginative powers of the human species'). David Holz didn't take their money anyway. He skipped VC entirely, launched an open beta inside Discord on July 12, 2022, charged $10–$60 a month for GPU time, and hit profitability roughly a month later.",
          citeIds: ["wiki-midjourney", "midjourney-site"],
          kind: "reporting",
        },
        {
          text: "What followed is one of the wildest capital-efficiency stories in software history. With a lean distributed team hovering around ~60 employees, Midjourney became the undisputed artistic standard of generative imagery — powering film mood boards, indie game concepts, cinematic storyboards, magazine covers, and architectural renders worldwide. Reported revenue climbed from ~$200M in 2023 to ~$300M in 2024 (cited in studio copyright litigation), with third-party trackers estimating an even higher pace near ~$500M across 2025–2026.",
          citeIds: ["gradually-mj", "miracuves-mj", "companieshistory-mj"],
          kind: "reporting",
        },
        {
          text: "Yet fiercely independent success attracts the biggest sharks on Earth. In June 2025, Disney and Universal (later joined by Warner Bros.) fired a historic 110-page federal copyright lawsuit calling Midjourney a 'bottomless pit of plagiarism' — piling onto the long-running visual-artists class action (*Andersen v. Stability AI*). Through late 2026, Midjourney stands at a breathtaking contradiction: shipping V7, V1 video, and rewritten V8 at blazing creative velocity while fighting the defining fair-use battle of the entertainment century.",
          citeIds: ["ipwatchdog-disney-mj", "techcrunch-mj-video", "fluxnote-mj-v8"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Key distinction: zero VC means zero public audits",
          body: "Midjourney files no SEC disclosures. ~$200M (2023) comes from founder commentary; ~$300M (2024) was cited in studio court filings; ~$500M (2025–2026) is a third-party tracking estimate (Contrary Research). Treat exact profits and cash reserves as undisclosed.",
          kind: "unknown",
        },
        {
          title: "At a glance (December 2026)",
          body: "HQ: San Francisco (distributed) · Founded: 2021–2022 (open beta Jul 12, 2022) · Founder/CEO: David Holz · Team: ~60 staff · VC Raised: $0 · Products: V8 image engine, V1 video, Web Editor · Active Suits: Disney/Universal/WB & *Andersen*.",
          kind: "reporting",
          citeIds: ["wiki-midjourney", "gradually-mj", "fluxnote-mj-v8"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      title: "David Holz, Leap Motion, and 'New Mediums of Thought'",
      eyebrow: "Founding Story",
      lead: "Midjourney's founder spent a decade building sci-fi hand-tracking hardware — and learned exactly what it takes to avoid burning VC expectations.",
      paragraphs: [
        {
          text: "Before Midjourney, David Holz studied applied mathematics at the University of North Carolina and worked on lidar and neuroscience-adjacent research at NASA Langley before co-founding Leap Motion in 2010. Leap Motion raised tens of millions in venture capital for futuristic bare-hand 3D motion controllers — dazzling tech demos that taught Holz brutal, lifelong lessons about hardware cycles, hype mismatches, and losing company agility under massive institutional burn.",
          citeIds: ["wiki-midjourney", "companieshistory-mj"],
          kind: "reporting",
        },
        {
          text: "By late 2021, watching early CLIP-guided diffusion models conjure surreal paintings out of text phrases, Holz sensed the dawn of an entirely new expressive medium — not merely 'automation software,' but a paintbrush wired directly into human imagination. Founding Midjourney, Inc. as a small self-funded research lab in San Francisco (keeping Leap Motion scars top of mind), he deliberately refused venture capital, kept headcount microscopic, and focused obsessively on two questions: does it feel *magical*, and will creators gladly pay $10–$30 out of pocket tomorrow?",
          citeIds: ["wiki-midjourney", "midjourney-site"],
          kind: "reporting",
        },
        {
          text: "When public open beta opened on July 12, 2022, Holz skipped building a conventional website and dropped the model straight inside Discord. Strangers gathered in shared `#newbies` channels, typing `/imagine` prompts and gasping together as four shimmering grids resolved before everyone's eyes. That communal wonder turned early diffusion from a lonely terminal script into an instant global campfire.",
          citeIds: ["wiki-midjourney"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Why Discord beat a polished web app in 2022",
          body: "In a brand-new AI medium, nobody knew *how* to prompt. Watching ten strangers iterate lighting terms, camera lenses, and artist styles in real time inside one scrolling channel solved onboarding automatically.",
          kind: "analysis",
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      title: "From V1 Discord Toy to V8, Video & Hollywood Courtrooms",
      eyebrow: "Chronicle (2022–2026)",
      lead: "Every half-year brought a jaw-dropping leap in visual craft — matched closely by escalating copyright storms.",
      paragraphs: [
        {
          text: "From V1 through V4 in 2022, Midjourney stunned internet culture with painterly fantasy worlds and moody sci-fi lighting. March 2023's V5 crossed an eerie photorealism threshold — famously mastering hands and cinematic portraiture — while V6 alpha (December 2023) added coherent prompt adherence and legible embedded text. Reported revenue blasted past ~$200M in 2023. Yet legal thunder arrived equally fast: in January 2023, visual artists filed *Andersen v. Stability AI / Midjourney* challenging scraped web datasets and style mimicry.",
          citeIds: ["wiki-midjourney", "loeb-andersen", "miracuves-mj"],
          kind: "reporting",
        },
        {
          text: "August 2024 delivered two pivotal headlines within four days. On August 12, Judge William Orrick let core copyright and trade-dress claims in *Andersen* proceed into discovery. On August 16, Midjourney finally stepped out of Discord's shadow — launching its unified browser Web Editor on `midjourney.com`, consolidating inpainting, outpainting (zoom/pan), reframe, and virtual-brush canvas editing. Full-year 2024 revenue reportedly reached ~$300M.",
          citeIds: ["loeb-andersen", "maginative-mj-editor", "gradually-mj"],
          kind: "reporting",
        },
        {
          text: "Then came a breathtaking summer 2025 sprint. On April 3, 2025, V7 arrived with Draft Mode, faster rendering, and default personalization. On June 11, 2025, Disney and Universal unloaded a 110-page federal lawsuit (soon joined by a consolidated Warner Bros. filing). Seven days later — June 18, 2025 — Midjourney answered with V1, its first image-to-video model generating extendable 5-second clips. On March 17, 2026, Midjourney rolled out V8 alpha on a rewritten, dramatically faster high-resolution codebase, iterating through V8.1 and V8.2 as pre-trial discovery intensified against Hollywood.",
          citeIds: ["midjourney-v7-blog", "ipwatchdog-disney-mj", "techcrunch-mj-video", "fluxnote-mj-v8"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Long-horizon north star: real-time world simulation",
          body: "David Holz repeatedly framed image generation (V1–V8) and video generation (V1, June 2025) as stepping stones toward real-time, interactive 3D open-world simulation — uniting art, cinema, and gaming inside one engine.",
          kind: "reporting",
          citeIds: ["techcrunch-mj-video"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      title: "The Craft of Taste: V7, V8, V1 Video & Unified Web Canvas",
      eyebrow: "Product Deep Dive",
      lead: "Competitors chased raw benchmark checklists. Midjourney obsessed over cinema lighting, texture, and soul.",
      paragraphs: [
        {
          text: "Put the exact same prompt into five image models, and art directors can usually spot Midjourney instantly. Rather than returning flat, plasticky stock-photo renders, Midjourney's relentless aesthetic preference tuning — powered by billions of organic upscale, reroll, and ranking selections from passionate visual creators — defaults toward dramatic depth of field, tactile grain, balanced composition, and coherent color palettes.",
          citeIds: ["midjourney-v7-blog", "midjourney-site"],
          kind: "analysis",
        },
        {
          text: "On the usability side, the August 2024 Web Editor removed the #1 adoption barrier blocking professionals. Creators could now drag images onto a spacious canvas, paint masks for Vary Region inpainting, expand framing cleanly via pan/zoom outpainting, blend style references (`--sref`), maintain character consistency, and manage searchable private galleries without hunting through chaotic Discord threads.",
          citeIds: ["maginative-mj-editor", "midjourney-site"],
          kind: "reporting",
        },
        {
          text: "2025–2026 brought huge engine upgrades: V7 (April 2025) introduced rapid, cheap Draft Mode for quick visual brainstorming plus personalized aesthetic profiles tailored automatically to each subscriber's eye; V1 Video (June 2025) animated static Midjourney stills into fluid 5-second clips with auto or manual motion control; and V8 (March 2026, followed by V8.1/V8.2) delivered a ground-up rewritten architecture pushing native high-resolution output and sharply reduced wait times.",
          citeIds: ["midjourney-v7-blog", "techcrunch-mj-video", "fluxnote-mj-v8"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Deliberate omissions",
          body: "No public commercial REST API, no cluttered B2B sales dashboard, and no enterprise indemnity tier — every ounce of product craft goes straight into the direct creator studio experience.",
          kind: "analysis",
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      title: "The Purest Unit Economics in Generative AI",
      eyebrow: "Business Model & Numbers",
      lead: "Sell GPU minutes upfront, skip free riders, stay at sixty people — and watch subscription cash compound.",
      paragraphs: [
        {
          text: "Compare Midjourney's P&L mechanics against giant chat labs. OpenAI, Google, and Perplexity spend massive compute serving hundreds of millions of non-paying users in hopes of later conversion. Midjourney closed the free trial door aggressively (especially after viral abuse spikes), funneling virtually every user straight into tiered monthly or annual plans: Basic ($10/mo), Standard ($30/mo), Pro ($60/mo), and Mega ($120/mo).",
          citeIds: ["aibusinessweekly-mj", "midjourney-site"],
          kind: "reporting",
        },
        {
          text: "Even smarter is Midjourney's capacity-smoothing pricing lever: Fast GPU Hours vs. Relaxed Mode. Heavy users burn Fast quotas during peak daytime demand — or switch to Relaxed background queues that soak up idle leased GPU valleys for zero extra marginal cash cost. Paired with near-zero paid marketing, ~60 total staff, and zero VC interest/dilution, reported revenue surged from ~$200M (2023) to ~$300M (2024, cited in studio filings) — roughly ~$5M revenue per employee.",
          citeIds: ["gradually-mj", "companieshistory-mj"],
          kind: "analysis",
        },
        {
          text: "Still, two giant economic unknowns cloud the future. First, image-to-video compute (V1 video) demands orders of magnitude more FLOPs per deliverable than still images — testing whether $10–$120 tiers maintain historical profitability. Second, multi-year federal defense against Disney, Universal, Warner Bros., and *Andersen* claimants drains cash silently — with statutory-damages risk dwarfing normal SaaS contingencies if courts ever reject fair use.",
          citeIds: ["techcrunch-mj-video", "ipwatchdog-disney-mj"],
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Tracking caveat",
          body: "Third-party trackers (e.g. Contrary Research) estimated ~$500M annualized pace across 2025–2026; treat that figure strictly as an unverified external estimate, not an audited disclosure.",
          kind: "unknown",
          citeIds: ["miracuves-mj"],
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      title: "Independence as a Weapon — and Its Legal Ceiling",
      eyebrow: "Competitive Strategy",
      lead: "Refusing VC money freed Midjourney from Wall Street haste, yet cannot shield it from Hollywood's legal armies.",
      paragraphs: [
        {
          text: "Why hasn't Google Imagen, OpenAI's image stack, Adobe Firefly, or open-weight Flux killed Midjourney? Because large corporations optimize for committee safety, enterprise indemnity checklists, or ad-funnel engagement — routinely smoothing off the idiosyncratic artistic edge that creative professionals love. Midjourney behaves like an auteur studio: tiny, opinionated, shipping V7/V8 taste updates directly alongside a hyper-engaged Discord community.",
          citeIds: ["midjourney-v7-blog", "fluxnote-mj-v8"],
          kind: "analysis",
        },
        {
          text: "At the same time, staying 100% independent forces hard trade-offs. Without a hyperscaler parent (like Microsoft, Google, or Meta) to absorb litigation shocks or supply exclusive next-gen silicon at cost, Midjourney faces Hollywood's largest media conglomerates alone in federal court — while corporate marketing teams seeking ironclad legal indemnity continue favoring Adobe Firefly.",
          citeIds: ["ipwatchdog-disney-mj", "ailawsuit-mj"],
          kind: "analysis",
        },
        {
          text: "In response, Midjourney has fought vigorously rather than capitulating early — answering complaints with robust fair-use arguments while aggressively pressing discovery into Disney's and Universal's own internal AI development pipelines throughout 2026.",
          citeIds: ["mckoolsmith-mj", "ailawsuit-mj"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "David vs. Goliaths — literally",
          body: "Disney, Universal, and Warner Bros. command combined legal, IP, and lobbying apparatuses orders of magnitude larger than a ~60-person San Francisco lab. Midjourney's self-funded cash flow buys fierce staying power — up to whatever settlement or verdict federal courts impose.",
          kind: "analysis",
          citeIds: ["ipwatchdog-disney-mj"],
        },
      ],
    },
    pmAnalysis: {
      id: "pmAnalysis",
      number: "08",
      title: "Product & Strategy Lessons: Constraints Create Magic",
      eyebrow: "Orbitory PM Analysis",
      lead: "Midjourney breaks almost every conventional startup rule — and proves product magic outruns bloated org charts.",
      paragraphs: [
        {
          text: "Lesson one: piggyback on an existing multiplayer network before writing UI chrome. Launching inside Discord saved a year of auth, gallery, billing, and frontend plumbing while turning prompt discovery into a live social performance that recruited millions organically.",
          citeIds: ["wiki-midjourney"],
          kind: "analysis",
        },
        {
          text: "Lesson two: measure *taste* as relentlessly as latency. In creative tools, 10% sharper lighting and cohesive composition beat 100% extra settings sliders every single time. Midjourney's Draft Mode and default personalization loops keep users feeling like art directors rather than debugging engineers.",
          citeIds: ["midjourney-v7-blog"],
          kind: "analysis",
        },
        {
          text: "Lesson three: charge honestly from day one if your marginal COGS are real. Selling Fast GPU Hours paired with Relaxed off-peak queues taught every AI founder a timeless lesson: align pricing directly to compute scarcity and watch cash fund your entire R&D roadmap.",
          citeIds: ["aibusinessweekly-mj", "gradually-mj"],
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "The caveat PMs must remember",
          body: "Refusing enterprise APIs and delaying content-licensing deals boosted early margins dramatically — yet left Midjourney exposed to both enterprise indemnity attrition and existential Hollywood copyright litigation.",
          kind: "analysis",
          citeIds: ["ipwatchdog-disney-mj"],
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      title: "Hollywood, Visual Artists & the Fair-Use Reckoning",
      eyebrow: "Counter-Narrative & Risks",
      lead: "If generative AI's greatest moral and legal collision wears a single face, it is the docket titled *Disney Enterprises v. Midjourney*.",
      paragraphs: [
        {
          text: "The June 11, 2025 complaint by Disney and Universal — subsequently consolidated alongside Warner Bros. — pulled zero punches. Across 110 pages stuffed with side-by-side renders of Darth Vader, Yoda, Shrek, Minions, and iconic superheroes, studios accused Midjourney of knowingly ignoring IP guardrails while profiting to the tune of ~$300M+ annually. Combined with *Andersen v. Stability AI* (where Judge Orrick allowed core artist claims forward in August 2024), the core accusation is stark: creative labor shouldn't be scraped freely to build a paid commercial substitute.",
          citeIds: ["ipwatchdog-disney-mj", "loeb-andersen", "ailawsuit-mj"],
          kind: "reporting",
        },
        {
          text: "Midjourney answers that statistical visual learning echoes how human illustrators study every poster, film, and painting they encounter — protected under U.S. fair-use doctrine — and stresses that *users* bear responsibility for prompting protected characters, while aggressively seeking discovery into the studios' own internal AI tooling.",
          citeIds: ["mckoolsmith-mj", "ailawsuit-mj"],
          kind: "reporting",
        },
        {
          text: "Beyond courtrooms, creative communities remain deeply split: concept artists and indie filmmakers marvel at how Midjourney turns tiny budgets into cinema-grade pre-visualization, while freelance illustrators worry about shrinking commissions, non-consensual style cloning, and the lack of transparent dataset opt-outs.",
          citeIds: ["loeb-andersen", "wiki-midjourney"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "Litigation status (December 2026)",
          body: "Both *Andersen v. Stability AI / Midjourney* and the consolidated *Disney / Universal / Warner Bros. v. Midjourney* federal cases remain active in discovery / pre-trial motion practice with NO final verdict or settlement reached as of late 2026.",
          kind: "unknown",
          citeIds: ["ailawsuit-mj", "forensis-mj"],
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      title: "Midjourney at the End of 2026: Auteur Lab at the Legal Crossroads",
      eyebrow: "Present Day & Outlook",
      lead: "Heading into 2027, Midjourney remains the gold standard of independent AI profitability — staring straight into the biggest copyright trial of the decade.",
      paragraphs: [
        {
          text: "Four and a half years after its humble Discord bot stunned the internet, Midjourney's product engine has never looked sharper. Its rewritten V8 family (V8, V8.1, V8.2 across 2026) delivers fast, native high-resolution artistry; V1 video opened the door to motion and long-term simulation dreams; and `midjourney.com`'s unified Web Editor welcomed millions of mainstream visual thinkers beyond Discord.",
          citeIds: ["fluxnote-mj-v8", "techcrunch-mj-video", "maginative-mj-editor"],
          kind: "reporting",
        },
        {
          text: "Yet 2027 will likely be defined as much in California courtrooms as in model weights. Dispositive summary-judgment motions, expert discovery, and potential settlement talks in *Disney/Universal/WB v. Midjourney* and *Andersen* could either validate fair-use protections for visual training or force transformative licensing fees, stricter output filters, or corporate restructuring.",
          citeIds: ["ailawsuit-mj", "forensis-mj"],
          kind: "analysis",
        },
        {
          text: "Exact audited 2025–2026 revenues, paying subscriber counts, monthly churn rates, video-inference margins, cash reserves, and confidential settlement discussions remain completely undisclosed private data.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "What to watch in 2027+",
          body: "Watch (1) summary-judgment rulings and potential settlement terms in *Disney/Universal/WB v. Midjourney* and *Andersen*, (2) evolution beyond V1 video toward longer coherent multi-shot clips or interactive 3D worlds, and (3) whether Midjourney ever relaxes its 'no public API' rule to capture enterprise workflows.",
          kind: "analysis",
          citeIds: ["ailawsuit-mj", "forensis-mj", "techcrunch-mj-video"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Creator, illustrator, filmmaker & legal perspectives (contextualized)",
    note: "Recurring themes observed across design communities, indie film forums, illustrator advocacy groups, and IP-law commentary — contextual synthesis, not formal polling.",
    items: [
      {
        role: "Concept Artist / Art Director",
        dateContext: "2024–2026",
        summary:
          "Designers overwhelmingly praise Midjourney's unmatched lighting, cinematic composition, and V7/V8 speed for mood boards and ideation — while wishing for enterprise IP indemnity and API hooks.",
        citeIds: ["midjourney-v7-blog", "fluxnote-mj-v8"],
      },
      {
        role: "Freelance Illustrator",
        dateContext: "2023–2026",
        summary:
          "Many working illustrators strongly support *Andersen v. Stability AI* and studio suits, objecting to uncompensated scraping of personal portfolios and style-mimicking prompts.",
        citeIds: ["loeb-andersen", "ailawsuit-mj"],
      },
      {
        role: "Indie Filmmaker / Creator",
        dateContext: "2025–2026",
        summary:
          "V1 image-to-video excited solo creators aiming to animate cohesive Midjourney stills into storyboards and trailers without studio-scale CGI budgets.",
        citeIds: ["techcrunch-mj-video"],
      },
      {
        role: "Copyright & IP Litigator",
        dateContext: "2025–2026",
        summary:
          "Legal observers regard *Disney/Universal/WB v. Midjourney* as a bellwether test of fair use vs. recognizable character-output liability — carrying massive precedent beyond Midjourney alone.",
        citeIds: ["ipwatchdog-disney-mj", "mckoolsmith-mj", "forensis-mj"],
      },
    ],
  },
  sources: [
    {
      id: "midjourney-site",
      title: "Midjourney Official Platform & Documentation",
      publisher: "Midjourney, Inc.",
      url: "https://www.midjourney.com/",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Official company site",
    },
    {
      id: "midjourney-v7-blog",
      title: "Midjourney V7 Release Notes (April 3, 2025)",
      publisher: "Midjourney, Inc.",
      url: "https://updates.midjourney.com/",
      publishedDate: "2025-04-03",
      accessedDate: "2026-12-26",
      type: "Official company release",
    },
    {
      id: "wiki-midjourney",
      title: "Midjourney — History, David Holz, Discord launch & lawsuits",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Midjourney",
      publishedDate: "Undated",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
    {
      id: "maginative-mj-editor",
      title: "Midjourney launches unified Web Editor (August 2024)",
      publisher: "Maginative",
      url: "https://www.maginative.com/",
      publishedDate: "2024-08",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "techcrunch-mj-video",
      title: "Midjourney launches V1, its first AI video generation model (June 18, 2025)",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/",
      publishedDate: "2025-06-18",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "fluxnote-mj-v8",
      title: "Midjourney V8 alpha launch & rewritten engine (March 17, 2026)",
      publisher: "FluxNote / AI timeline coverage",
      url: "https://fluxnote.io/",
      publishedDate: "2026-03",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "gradually-mj",
      title: "Midjourney Statistics — ~$300M 2024 revenue, ~60 employees & Discord scale",
      publisher: "Gradually AI",
      url: "https://www.gradually.ai/",
      publishedDate: "2025–2026",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "miracuves-mj",
      title: "Midjourney Revenue Reports (~$200M 2023, ~$300M 2024, ~$500M 3P est.)",
      publisher: "Miracuves",
      url: "https://miracuves.com/",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "companieshistory-mj",
      title: "Midjourney Company Profile — Bootstrapped history & Leap Motion link",
      publisher: "CompaniesHistory",
      url: "https://www.companieshistory.com/",
      publishedDate: "2025–2026",
      accessedDate: "2026-12-26",
      type: "Encyclopedia overview",
    },
    {
      id: "aibusinessweekly-mj",
      title: "Midjourney pricing tiers ($10–$120/mo) & model evolution",
      publisher: "AI Business Weekly",
      url: "https://aibusinessweekly.net/",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Independent journalism",
    },
    {
      id: "loeb-andersen",
      title: "*Andersen v. Stability AI / Midjourney* — August 2024 motion-to-dismiss ruling",
      publisher: "Loeb & Loeb LLP",
      url: "https://www.loeb.com/",
      publishedDate: "2024-08",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
    },
    {
      id: "ipwatchdog-disney-mj",
      title: "Disney and Universal file federal copyright lawsuit against Midjourney (June 11, 2025)",
      publisher: "IPWatchdog",
      url: "https://ipwatchdog.com/",
      publishedDate: "2025-06",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
    },
    {
      id: "ailawsuit-mj",
      title: "AI Copyright Lawsuit Tracker — *Disney Enterprises v. Midjourney* & *Andersen*",
      publisher: "AI Lawsuit Tracker",
      url: "https://ailawsuittracker.com/",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
    },
    {
      id: "mckoolsmith-mj",
      title: "Discovery disputes & studio AI subpoenas in Midjourney litigation",
      publisher: "McKool Smith",
      url: "https://www.mckoolsmith.com/",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
    },
    {
      id: "forensis-mj",
      title: "Consolidated Disney/Universal & Warner Bros. v. Midjourney litigation timeline (2026)",
      publisher: "ForensisGroup",
      url: "https://www.forensisgroup.com/",
      publishedDate: "2026",
      accessedDate: "2026-12-26",
      type: "Court / regulator",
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
      asset: "Subscription flow, money flow & reported revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from cited disclosures and litigation reporting.",
    },
  ],
  lastVerified: "2026-12-26",
};
