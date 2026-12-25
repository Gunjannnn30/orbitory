import type { CompanyBook } from "../types";

export const googleDeepmindBook: CompanyBook = {
  slug: "google-deepmind",
  name: "Google DeepMind",
  editionNumber: "Story 03",
  siblingBookSlug: "google",
  siblingBookNote:
    "Looking for parent company Alphabet's full business story (Search, YouTube, Android, Cloud)? Read Google in Big Tech & Cloud Ecosystems.",
  subtitle:
    "Inside Alphabet's unified AI engine — from AlphaGo and Nobel-winning AlphaFold to Gemini across billions of users",
  parentRelationship:
    "Research and AI product unit inside Alphabet Inc. (NASDAQ: GOOGL / GOOG) — NOT a separate standalone public company. Formed April 2023 by merging London-based DeepMind (acquired by Google in 2014) with Google Brain.",
  currentStatus:
    "Active core AI lab inside publicly listed Alphabet Inc. (NASDAQ: GOOGL; ~$403B FY25 consolidated revenue)",
  founded:
    "DeepMind founded September 2010 in London; merged with Google Brain as Google DeepMind in April 2023",
  founders: ["Demis Hassabis", "Shane Legg", "Mustafa Suleyman"],
  headquarters:
    "London, United Kingdom & Mountain View, California, United States",
  geographies:
    "Global — powers AI inside Google Search, YouTube, Android, Workspace, Google Cloud Vertex AI, and scientific institutions worldwide.",
  primaryOffering:
    "Gemini native multimodal model family, AlphaFold protein-structure prediction (via DeepMind & Isomorphic Labs), Veo video models, and foundational AI research powering Alphabet.",
  oneMinuteSummary:
    "Founded in London in 2010 by Demis Hassabis, Shane Legg, and Mustafa Suleyman and acquired by Google in 2014, DeepMind achieved historic scientific milestones — from AlphaGo defeating world champion Lee Sedol (2016) to AlphaFold solving the 50-year protein-folding challenge, earning Demis Hassabis and John Jumper a share of the 2024 Nobel Prize in Chemistry. In April 2023, Alphabet merged DeepMind with Google Brain (creators of the 2017 Transformer architecture) into Google DeepMind to build Gemini. Running on Alphabet's proprietary TPU fleet, Gemini now powers Google Search, Android, Workspace, YouTube, and Cloud inside Alphabet's $403B FY25 revenue ecosystem.",
  readingTimeMinutes: 30,
  visual: {
    orbitIndex: 3,
    orbitRadius: 19.2,
    planetSize: 1.52,
    orbitSpeed: 0.027,
    startAngle: 3.05,
    color: "#4285f4",
    secondaryColor: "#1e3a8a",
    tagline:
      "Nobel-winning science lab merged with Google Brain — Alphabet's Gemini powerhouse.",
    regionLabel: "Global (London & Mountain View)",
    foundingYear: 2010,
    parentNote: "Unit inside Alphabet (NASDAQ: GOOGL)",
  },
  flowDiagram: {
    title:
      "How Google DeepMind turns research + custom TPUs into Alphabet-scale distribution",
    caption:
      "Orbitory-created original diagram of Google DeepMind's vertically integrated stack inside Alphabet.",
    nodes: [
      {
        role: "Users / Scientists",
        summary:
          "Billions of Search/YouTube/Android users, Cloud enterprises, and life-science labs.",
        steps: [
          "Uses Gemini directly OR inside Search AI Overviews, Gmail, Docs, and Android",
          "Deploys Gemini models via Google Cloud Vertex AI",
          "Accesses AlphaFold Database predictions across 200M+ proteins for biology research",
        ],
      },
      {
        role: "Model Platform",
        summary:
          "Google DeepMind trains multimodal models directly on Alphabet's custom TPU pods.",
        steps: [
          "Combines Transformer heritage (Google Brain) with RL/science mastery (DeepMind)",
          "Controls full stack from custom TPU silicon to datacenter fiber to end-user apps",
          "Applies watermarking and safety verification tools across generated media",
        ],
      },
      {
        role: "Alphabet Units",
        summary:
          "Alphabet product divisions (Search, Cloud, Workspace, YouTube) & Isomorphic Labs.",
        steps: [
          "Google Ads monetizes high-intent Search queries augmented with AI",
          "Google Cloud sells Gemini APIs and enterprise seats to global corporations",
          "Isomorphic Labs partners with pharma firms using AlphaFold breakthroughs",
        ],
      },
      {
        role: "TPU Fleet / Infra",
        summary:
          "Alphabet's global hyperscale data centers & proprietary TPU fleet.",
        steps: [
          "Avoids paying Nvidia-level external GPU margins on core internal workloads",
          "Delivers low-latency inference to billions of daily queries worldwide",
          "Scales native multimodal context (text, audio, image, video) cost-effectively",
        ],
      },
    ],
  },
  moneyFlow: {
    title: "Who pays whom inside Alphabet Inc. (Google DeepMind)",
    caption:
      "Orbitory-created original diagram noting Alphabet does NOT break out standalone Google DeepMind revenue.",
    steps: [
      {
        actor: "Advertisers & Cloud Buyers",
        action: "Fund Alphabet's $403B FY25 revenue",
        detail:
          "Search ads, YouTube, Google Cloud subscriptions, and Gemini workspace/API usage generate cash inside parent Alphabet.",
      },
      {
        actor: "Alphabet Inc.",
        action: "Funds DeepMind R&D & TPU capex",
        detail:
          "Alphabet invests tens of billions annually in global data centers, proprietary Tensor Processing Units (TPUs), and long-horizon AI science.",
      },
      {
        actor: "Pharma & Research Partners",
        action: "License scientific breakthroughs",
        detail:
          "Alphabet sister company Isomorphic Labs translates AlphaFold advances into commercial drug-discovery partnerships.",
      },
      {
        actor: "Independent Scientists",
        action: "Access AlphaFold freely",
        detail:
          "The AlphaFold Protein Structure Database (with EMBL-EBI) openly shares 200M+ predicted protein structures to accelerate global life sciences.",
      },
    ],
    definitionsNote:
      "Crucial disclosure note: Google DeepMind is an internal unit of Alphabet Inc. — NOT a standalone company. Alphabet reports consolidated totals (~$403B FY25 revenue) and segment lines (Google Services, Google Cloud, Other Bets), NOT standalone DeepMind P&L.",
  },
  timeline: [
    {
      date: "2010-09",
      title: "DeepMind founded in London",
      summary:
        "Neuroscientist and game designer Demis Hassabis, Shane Legg, and Mustafa Suleyman founded DeepMind in London to 'solve intelligence, and then use that to solve everything else.'",
      category: "Origin",
      citeIds: ["deepmind-site", "wiki-deepmind"],
    },
    {
      date: "2014-01",
      title: "Acquired by Google (reported ~£400M / $400M–$650M)",
      summary:
        "Google acquired DeepMind to anchor long-term AI research inside Mountain View while keeping its core London research center and establishing an internal AI ethics review board.",
      category: "Acquisition",
      citeIds: ["wiki-deepmind"],
    },
    {
      date: "2016-01",
      title: "AlphaGo Nature paper & Lee Sedol match (March 2016)",
      summary:
        "DeepMind combined deep neural networks with Monte Carlo tree search in AlphaGo — defeating 18-time world champion Lee Sedol 4–1 in Seoul, a decade ahead of most experts' predictions.",
      category: "Product",
      citeIds: ["alphago-2016", "wiki-deepmind"],
    },
    {
      date: "2017-06",
      title: "Google Brain publishes 'Attention Is All You Need'",
      summary:
        "Eight Google researchers invented the Transformer architecture — ironically sparking the generative LLM wave that later forced Google to reorganize around OpenAI's ChatGPT.",
      category: "Product",
      citeIds: ["vaswani-2017"],
    },
    {
      date: "2020-11",
      title: "AlphaFold 2 solves CASP14 protein-folding challenge",
      summary:
        "DeepMind achieved atomic-level accuracy predicting 3D protein shapes from amino-acid sequences, solving a 50-year grand challenge in biology.",
      category: "Product",
      citeIds: ["alphafold-2021", "nobel-2024"],
    },
    {
      date: "2021-07",
      title: "AlphaFold Nature paper & EMBL-EBI open database",
      summary:
        "Published full AlphaFold methodology openly in Nature alongside EMBL-EBI's AlphaFold Protein Structure Database (later expanding past 200 million structures). Later in 2021, Alphabet launched Isomorphic Labs for AI-driven drug discovery.",
      category: "Product",
      citeIds: ["alphafold-2021", "alphafold-db", "isomorphic-labs"],
    },
    {
      date: "2023-04",
      title: "Merged with Google Brain → Google DeepMind",
      summary:
        "Following ChatGPT's late-2022 shockwave, Alphabet ended years of parallel rivalry by uniting DeepMind and Google Brain under CEO Demis Hassabis to build Gemini.",
      category: "Acquisition",
      citeIds: ["wiki-deepmind"],
    },
    {
      date: "2023-12",
      title: "Gemini 1.0 introduces native multimodality",
      summary:
        "Google DeepMind unveiled Gemini — designed from inception to process text, code, images, audio, and video together across Ultra, Pro, and on-device Nano sizes.",
      category: "Product",
      citeIds: ["deepmind-site", "wiki-deepmind"],
    },
    {
      date: "2024-10",
      title: "Nobel Prize in Chemistry awarded for AlphaFold",
      summary:
        "Demis Hassabis and John Jumper received a share of the 2024 Nobel Prize in Chemistry (alongside David Baker for computational protein design), cementing DeepMind's scientific legacy.",
      category: "Product",
      citeIds: ["nobel-2024"],
    },
    {
      date: "2025",
      title: "Alphabet crosses $400B annual revenue ($403B FY25)",
      summary:
        "AI Overviews, Workspace Gemini features, and Google Cloud Vertex AI growth pushed parent Alphabet past $400B annual revenue for the first time (+15% YoY vs. FY24).",
      category: "Market",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      date: "2026",
      title: "Full-stack Gemini competition across Search, Android & Cloud",
      summary:
        "Running custom TPU pods at unmatched global scale, Google DeepMind fights OpenAI, newly public Anthropic (ANT), and SpaceX-backed xAI across both consumer assistants and enterprise APIs.",
      category: "Market",
      citeIds: ["alphabet-10k-2025", "deepmind-site"],
    },
  ],
  growthSeries: {
    title: "Parent Company Context: Alphabet Consolidated Revenue (FY23–FY25)",
    subtitle:
      "Parent company Alphabet Inc. SEC Form 10-K (NOT standalone DeepMind revenue) · USD billion",
    currency: "USD billion",
    unit: "billion",
    periodNote:
      "Calendar years ending December 31 for parent Alphabet Inc. (DeepMind has no standalone revenue line).",
    sourceNote: "Alphabet Inc. FY25 Form 10-K / Annual Results.",
    citeIds: ["alphabet-10k-2025"],
    primaryLabel: "Alphabet Revenue ($B)",
    primaryPoints: [
      { period: "FY23", value: 307.4 },
      { period: "FY24", value: 350.0 },
      { period: "FY25", value: 403.0 },
    ],
    caveat:
      "Important: Bars show parent Alphabet Inc. total revenue (mostly Ads + Cloud), NOT standalone Google DeepMind revenue, which Alphabet does not publicly break out.",
  },
  strategicBets: [
    {
      title: "Full vertical integration: TPU silicon → models → Search/Android",
      when: "2016–present",
      bet: "Design proprietary Tensor Processing Units (TPUs) in-house, run them inside Google-owned data centers, and distribute models straight inside billion-user apps.",
      whyItMadeSense:
        "Serving AI across billions of daily Google Search and YouTube interactions would crush margins if Alphabet paid full third-party GPU markups for every internal query.",
      outcome:
        "Substantially lower internal inference unit costs and instant global distribution via Gemini inside Search, Android, Gmail, YouTube, and Cloud.",
      tradeoff:
        "Requires balancing instant AI answers carefully against Search's extraordinarily lucrative classic ad-link business model.",
      analysisLabel: "Observed outcome",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      title: "Using games (Atari, Go) as stepping stones to real science",
      when: "2010–2024",
      bet: "Treat games not as toys, but as controlled laboratories for reinforcement learning and planning before attacking hard physical sciences like protein folding.",
      whyItMadeSense:
        "Games provide clean, verifiable rewards and unlimited simulated practice — letting researchers discover general learning algorithms safely before real-world deployment.",
      outcome:
        "Culminated directly in AlphaGo (2016), AlphaFold (2020–2021), 200M+ open protein structures, Isomorphic Labs, and the 2024 Nobel Prize in Chemistry.",
      tradeoff:
        "Years of heavy Alphabet cash subsidy with zero immediate commercial return before scientific and Gemini payoffs emerged.",
      analysisLabel: "Observed outcome",
      citeIds: ["alphago-2016", "alphafold-2021", "nobel-2024"],
    },
    {
      title: "Merging Google Brain + DeepMind into one lab",
      when: "2023",
      bet: "End a decade of healthy-turned-costly internal rivalry by uniting Alphabet's two premier research groups under Demis Hassabis.",
      whyItMadeSense:
        "ChatGPT proved that fragmented research teams moved too slowly when unified shipping speed decided market perception.",
      outcome:
        "Forged a single Gemini roadmap and rapidly shipped competitive multimodal models through 2024–2026.",
      tradeoff:
        "Cultural integration friction across London scientific traditions and Mountain View engineering urgency, plus periodic researcher departures.",
      analysisLabel: "Observed outcome",
      citeIds: ["wiki-deepmind"],
    },
    {
      title: "Native multimodal architecture from day one (Gemini)",
      when: "2023–present",
      bet: "Train a single model natively across text, code, images, audio, and video together rather than bolting separate vision and audio adapters onto a text model.",
      whyItMadeSense:
        "Alphabet already owns YouTube (the world's largest video library), Photos, Android cameras, and Search — giving native multimodality unmatched real-world utility.",
      outcome:
        "Delivered strong long-video comprehension, real-time camera/voice assistants, and cost-efficient multimodal API tiers on Google Cloud.",
      tradeoff:
        "Training massive multimodal architectures cleanly across diverse data types is significantly harder than text-only LLMs.",
      analysisLabel: "Observed outcome",
      citeIds: ["deepmind-site", "alphabet-10k-2025"],
    },
    {
      title: "Open-access science via AlphaFold DB + commercial spinout Isomorphic Labs",
      when: "2021–present",
      bet: "Give away 200M+ protein structure predictions free to humanity while building a separate Alphabet company (Isomorphic Labs) to monetize next-gen drug design.",
      whyItMadeSense:
        "Open structures win unmatched global scientific credibility and citation data, while commercial pharma partnerships capture value further downstream in drug discovery.",
      outcome:
        "Cemented universal academic goodwill alongside high-value commercial pharma collaboration pathways.",
      tradeoff:
        "Pharmaceutical trials take many years — commercial drug-discovery revenue remains long-dated compared with instant API token sales.",
      analysisLabel: "Mixed outcome",
      citeIds: ["alphafold-db", "isomorphic-labs", "nobel-2024"],
    },
  ],
  criticisms: [
    {
      theme: "Search innovator's dilemma & publisher click erosion",
      period: "Ongoing",
      summary:
        "AI Overviews directly answer questions at the top of Google Search results — raising fears that they cannibalize classic ad-link economics while sharply reducing referral traffic sent to independent newsrooms, blogs, and publishers.",
      companyResponse:
        "Alphabet states AI-augmented answers encourage deeper, more complex queries, include prominent links to sources, and sustain commercial opportunity across Search and Cloud.",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      theme: "Antitrust scrutiny over Search & Android distribution",
      period: "Both",
      summary:
        "U.S. and European regulators closely scrutinize Google's default distribution power on phones and browsers — debating whether bundling Gemini natively locks out smaller AI rivals unfairly.",
      companyResponse:
        "Alphabet argues consumers benefit from integrated, reliable AI tools and face abundant competing options across apps and web platforms.",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      theme: "Historic AI-safety & talent-spinout friction",
      period: "Both",
      summary:
        "Early promises of an independent DeepMind ethics board faded as integration inside Alphabet deepened, and several prominent researchers departed over the years (including Transformer co-authors and co-founder Mustafa Suleyman) to build competing labs.",
      companyResponse:
        "Google DeepMind maintains dedicated frontier-safety evaluation frameworks, watermarking standards, and global policy engagements alongside Nobel-caliber scientific openness.",
      citeIds: ["wiki-deepmind", "vaswani-2017"],
    },
    {
      theme: "AI data-center energy footprint & commercial speed",
      period: "Ongoing",
      summary:
        "Deploying Gemini across billions of daily searches drives massive power and cooling requirements worldwide, challenging Alphabet's ambitious net-zero carbon goals while drawing critique whenever rushed product rollouts stumble factually.",
      companyResponse:
        "Alphabet highlights custom TPU efficiency gains per query, carbon-free energy purchasing, and rapid iterative quality patches following early product missteps.",
      citeIds: ["alphabet-10k-2025", "deepmind-site"],
    },
  ],
  metricsChapter: [
    {
      term: "Alphabet Consolidated Revenue (Parent)",
      shortLabel: "Parent top line",
      plainDefinition:
        "Total audited revenue of parent company Alphabet Inc. across Google Services (Search, YouTube, Android), Google Cloud, and Other Bets.",
      formula: "Google Services + Google Cloud + Other Bets",
      workedExample:
        "Illustrative: Alphabet climbed from $307.4B (FY23) to $350.0B (FY24) to ~$403.0B (FY25, +15% YoY).",
      decisionUse:
        "Demonstrates Alphabet's unmatched self-funding cash engine for multi-decade AI R&D, TPU fleets, and global data centers.",
      caveat:
        "Do NOT mistake Alphabet's $403B consolidated revenue for standalone Google DeepMind AI sales.",
      companyObservedValue: "~$403B (+15% YoY)",
      companyObservedPeriod: "FY2025 (Alphabet Form 10-K)",
      valueStatus: "Disclosed",
      citeIds: ["alphabet-10k-2025"],
    },
    {
      term: "DeepMind 2014 Acquisition Price",
      shortLabel: "Historic M&A entry",
      plainDefinition:
        "Reported cash price Google paid in January 2014 to acquire London-based DeepMind — long before the generative AI boom.",
      formula: "Reported historical acquisition consideration",
      workedExample:
        "Illustrative: Roughly $400M–$650M (widely reported ~£400M) looks tiny relative to multi-hundred-billion AI valuations a decade later.",
      decisionUse:
        "Often cited as one of the highest-return R&D acquisitions in modern technology history.",
      caveat:
        "Exact final contract terms including earnouts were not formally itemized in standalone SEC filings.",
      companyObservedValue: "Reported ~£400M ($400M–$650M range)",
      companyObservedPeriod: "January 2014",
      valueStatus: "Disclosed",
      citeIds: ["wiki-deepmind"],
    },
    {
      term: "AlphaFold Database Scale",
      shortLabel: "Open scientific impact",
      plainDefinition:
        "Number of predicted 3D protein structures published openly with EMBL-EBI for free academic and industrial research.",
      formula: "Count of cataloged predicted protein structures",
      workedExample:
        "Illustrative: Traditional X-ray crystallography could take months or years per protein; AlphaFold predicted virtually the entire cataloged protein universe in minutes per sequence.",
      decisionUse:
        "Measures real-world scientific acceleration beyond commercial API benchmarks.",
      caveat:
        "Predicted structures accelerate hypotheses but still require wet-lab validation before clinical medicines emerge.",
      companyObservedValue: "200M+ predicted protein structures (open access)",
      companyObservedPeriod: "Ongoing (EMBL-EBI AlphaFold DB)",
      valueStatus: "Disclosed",
      citeIds: ["alphafold-db", "nobel-2024"],
    },
    {
      term: "Nobel Prize Recognition",
      shortLabel: "Scientific milestone",
      plainDefinition:
        "First Nobel Prize awarded for an AI breakthrough developed primarily inside an industrial research lab in the modern deep-learning era.",
      formula: "Royal Swedish Academy of Sciences award (2024 Chemistry)",
      workedExample:
        "Illustrative: Shared between Demis Hassabis & John Jumper (AlphaFold) and David Baker (protein design).",
      decisionUse:
        "Confirms DeepMind's unique dual mandate: commercial AI AND fundamental science.",
      caveat:
        "Scientific prizes do not automatically measure near-term API revenue share.",
      companyObservedValue: "2024 Nobel Prize in Chemistry (share)",
      companyObservedPeriod: "October 9, 2024",
      valueStatus: "Disclosed",
      citeIds: ["nobel-2024"],
    },
    {
      term: "TPU vs. Merchant GPU Cost Advantage",
      shortLabel: "Silicon economics",
      plainDefinition:
        "Unit-cost savings per million AI tokens earned by designing proprietary Tensor Processing Units (TPUs) rather than buying merchant Nvidia GPUs carrying high supplier gross margins.",
      formula: "(Merchant GPU total cost − Internal TPU total cost) per FLOP / token",
      workedExample:
        "Illustrative only: Avoiding a third-party chip supplier's 60%–70% gross margin meaningfully trims cost across billions of daily queries.",
      decisionUse:
        "Explains why Google DeepMind can offer aggressively priced Gemini Flash/API tiers sustainably.",
      caveat:
        "Exact internal TPU manufacturing costs and utilization percentages are NOT publicly disclosed.",
      valueStatus: "Not disclosed",
    },
    {
      term: "Standalone DeepMind Revenue & Operating Margin",
      shortLabel: "Internal research unit",
      plainDefinition:
        "Revenue, inference margin, or operating profit attributed strictly to Google DeepMind separate from Search Ads and Google Cloud.",
      formula: "Not publicly separated by Alphabet",
      workedExample:
        "Illustrative only: Most DeepMind value accrues indirectly by defending Search relevance, improving ad targeting, and powering Cloud deals.",
      decisionUse:
        "Would enable strict apples-to-apples financial comparison against standalone public Anthropic (ANT).",
      caveat: "Not publicly disclosed by Alphabet.",
      valueStatus: "Not disclosed",
    },
    {
      term: "AI Overview Query Monetization Rate",
      shortLabel: "Search transition metric",
      plainDefinition:
        "Ad revenue earned per AI-generated Search answer compared against classic ten-blue-link search result pages.",
      formula: "Ad revenue on AI Overview queries ÷ Total AI Overview queries",
      workedExample:
        "Illustrative only: Parity means Alphabet protects its historic cash engine while shifting Search toward direct synthesized answers.",
      decisionUse:
        "Crucial indicator of whether generative AI expands or erodes Alphabet's core economic moat.",
      caveat:
        "Exact comparative monetization rates are not disclosed separately in Form 10-K filings.",
      valueStatus: "Not disclosed",
    },
  ],
  chapters: {
    intro: {
      id: "overview",
      number: "01",
      eyebrow: "One-minute introduction",
      title: "The only AI lab with a Nobel Prize AND its own custom chips",
      lead: "Google DeepMind sits inside Alphabet Inc. (NASDAQ: GOOGL) — uniting the London lab behind AlphaFold with Google Brain, the inventors of the Transformer.",
      paragraphs: [
        {
          text: "No other frontier AI competitor possesses a pedigree quite like Google DeepMind. On one side of the house sits a century-defining scientific legacy that beat humanity's ancient board game Go (2016) and cracked protein folding (AlphaFold, 2020–2024 Nobel Prize in Chemistry). On the other sits Google Brain's distributed-systems heritage — the very team that invented the 2017 Transformer paper powering ChatGPT, Claude, Grok, and Mistral alike.",
          citeIds: ["alphago-2016", "vaswani-2017", "nobel-2024"],
          kind: "disclosed",
        },
        {
          text: "Equally decisive is its parent. While standalone rivals scramble to raise tens of billions in venture capital or debt just to rent Nvidia GPUs, Google DeepMind runs inside Alphabet Inc. (~$403B FY25 consolidated revenue) on custom-designed Tensor Processing Units (TPUs) — and ships Gemini directly inside products already opened by billions of people every day.",
          citeIds: ["alphabet-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Yet that massive privilege carries an ironic burden: the *innovator's dilemma*. OpenAI and Anthropic have nothing to cannibalize. Every time Google places a concise Gemini summary at the top of Search, it must prove it can strengthen user loyalty without undermining the classic ad-link empire that funds its entire laboratory.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Sibling Story: Read Alphabet / Google",
          body: "Google DeepMind is an internal unit of Alphabet Inc., NOT a standalone company. For full coverage of Search ads, YouTube, Android, Google Cloud, and Alphabet's balance sheet, see the sibling Google profile in Big Tech & Cloud Ecosystems.",
          kind: "disclosed",
          citeIds: ["alphabet-10k-2025"],
        },
      ],
    },
    origin: {
      id: "origin",
      number: "02",
      eyebrow: "Founders & origin story",
      title: "Solving ancient games to unlock real-world science",
      lead: "Demis Hassabis, Shane Legg, and Mustafa Suleyman founded DeepMind in London in 2010 — convinced reinforcement learning in games could train general scientific intelligence.",
      paragraphs: [
        {
          text: "Long before generative chatbots captured Silicon Valley, Demis Hassabis — a former chess prodigy, video-game designer, and cognitive neuroscientist — teamed up with AI theorist Shane Legg and policy-minded operator Mustafa Suleyman in London. Their motto was stunningly bold: 'Solve intelligence, and then use that to solve everything else.' Instead of labeling millions of cats on the web, they taught software to learn straight from pixels inside classic Atari video games through trial and error (*reinforcement learning*).",
          citeIds: ["deepmind-site", "wiki-deepmind"],
          kind: "reporting",
        },
        {
          text: "In January 2014, Google acquired DeepMind for a reported £400M ($400M–$650M), giving the London lab long-horizon financial freedom away from short-term startup burn. Two years later, in March 2016, the world watched transfixed as AlphaGo defeated 18-time world champion Lee Sedol 4–1 in Seoul. Game Two's infamous 'Move 37' — a seemingly absurd stone placement no human master would play — revealed an alien, creative intuition that stunned spectators worldwide.",
          citeIds: ["alphago-2016", "wiki-deepmind"],
          kind: "reporting",
        },
        {
          text: "Instead of lingering on board games, DeepMind pivoted straight toward biology's 50-year grand challenge: predicting the intricate 3D shape a protein folds into from its 1D sequence of amino acids. Because a protein's shape dictates what it does inside living cells, AlphaFold's breakthrough (2020 CASP14; 2021 Nature paper) transformed biomedical research overnight — earning Hassabis and John Jumper a share of the 2024 Nobel Prize in Chemistry.",
          citeIds: ["alphafold-2021", "nobel-2024"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Beginner primer: Reinforcement learning vs. LLMs",
          body: "*Reinforcement learning* learns by trial, error, and reward signals (winning a Go game or folding a protein closer to experimental geometry). *Large language models* learn by predicting the next token across vast human text. Today's frontier AI merges both — using RL to sharpen LLM reasoning.",
          kind: "analysis",
          citeIds: ["alphago-2016", "vaswani-2017"],
        },
      ],
    },
    history: {
      id: "history",
      number: "03",
      eyebrow: "Dated biography & timeline",
      title: "The irony of inventing the Transformer — then merging two labs into one",
      lead: "Google researchers handed the world the blueprint for modern AI in 2017, then raced to unify DeepMind and Google Brain after ChatGPT arrived in late 2022.",
      paragraphs: [
        {
          text: "In June 2017, eight researchers inside Google published 'Attention Is All You Need,' introducing the Transformer architecture. Yet for five years, Alphabet ran two world-class AI organizations side by side: Google Brain in California (focused on massive infrastructure, Search integration, and language models) and DeepMind in London (focused on reinforcement learning, science, and long-horizon AGI). Internal caution over reputational risk and Search cannibalization kept Google's sharpest language prototypes largely behind laboratory doors.",
          citeIds: ["vaswani-2017", "wiki-deepmind"],
          kind: "reporting",
        },
        {
          text: "OpenAI's November 2022 launch of ChatGPT shattered that calm instantly. For the first time in two decades, Wall Street wondered aloud whether Google Search faced an existential threat. Recognizing that internal rivalry slowed coordinated execution, Alphabet executed a historic consolidation in April 2023 — merging Google Brain and DeepMind into a single powerhouse called **Google DeepMind**, led by CEO Demis Hassabis.",
          citeIds: ["wiki-deepmind"],
          kind: "reporting",
        },
        {
          text: "That unified lab quickly hit its stride. Gemini 1.0 arrived in December 2023 as a natively multimodal architecture, followed by rapid Gemini iterations spanning huge context windows, video understanding, and cost-efficient Flash tiers. By 2025, parent Alphabet rolled AI Overviews across Search, embedded Gemini inside Workspace and Android, expanded Google Cloud Vertex AI, and crossed $400B in annual revenue ($403B FY25) for the first time.",
          citeIds: ["deepmind-site", "alphabet-10k-2025"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Why inventing a breakthrough isn't the same as shipping it",
          body: "Google invented the Transformer (2017), yet OpenAI captured the public's imagination first with ChatGPT (2022). In technology history, distribution courage and product packaging often beat pure research precedence — until the incumbent mobilizes.",
          kind: "analysis",
          citeIds: ["vaswani-2017"],
        },
      ],
    },
    product: {
      id: "product",
      number: "04",
      eyebrow: "Product & operations",
      title: "Native multimodality across Search, Android, Cloud & Science",
      lead: "Gemini was designed from scratch to see, hear, read, and code in a single model — while AlphaFold and Isomorphic Labs push frontier AI into medicine.",
      paragraphs: [
        {
          text: "Whereas many early AI systems stitched separate image captioners or speech transcribers onto a text backbone, Google DeepMind designed Gemini natively across text, code, images, audio, and video. That design pays off visibly in long-context tasks — ingesting hour-long videos, massive audio recordings, or huge code repositories inside a single prompt — and powers expressive multimodal assistants across Android phones and Google Workspace.",
          citeIds: ["deepmind-site"],
          kind: "reporting",
        },
        {
          text: "At the distribution layer, Google DeepMind avoids forcing every human to visit a standalone chat app. Instead, Gemini meets users inside Search AI Overviews, Gmail drafts, Google Docs, YouTube creator tools, Chrome, and Google Cloud Vertex AI — offering both ultra-fast low-cost tiers (Flash) and deep reasoning flagships for enterprise developers.",
          citeIds: ["alphabet-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Meanwhile, DeepMind's scientific wing operates on an entirely different clock. In partnership with EMBL-EBI, the AlphaFold Protein Structure Database freely shares over 200 million predicted structures used by millions of biologists worldwide, while Alphabet sister venture Isomorphic Labs translates next-generation protein-interaction modeling into commercial drug-discovery partnerships with major pharmaceutical firms.",
          citeIds: ["alphafold-db", "isomorphic-labs"],
          kind: "disclosed",
        },
      ],
      callouts: [
        {
          title: "Media provenance & watermarking",
          body: "As Google DeepMind scaled generative video (Veo) and imagery, it invested in invisible digital watermarking tools (SynthID) embedded directly into generated pixels and audio to help platforms distinguish synthetic media from authentic capture.",
          kind: "reporting",
          citeIds: ["deepmind-site"],
        },
      ],
    },
    economics: {
      id: "economics",
      number: "05",
      eyebrow: "Money flow & unit economics",
      title: "Vertical integration beats renting compute",
      lead: "Alphabet's proprietary TPU chips lower marginal AI serving costs dramatically compared with standalone labs paying merchant-GPU markups.",
      paragraphs: [
        {
          text: "In the AI gold rush, silicon suppliers capture extraordinary margins selling high-end GPUs to every lab simultaneously. Google saw this coming a decade ago and built its own custom AI accelerators: **Tensor Processing Units (TPUs)**. Engineered specifically for the matrix math inside neural networks — and networked inside Alphabet's private optical data-center fabrics — TPUs let Google DeepMind train and serve Gemini without paying external chipmaker gross margins on core workloads.",
          citeIds: ["alphabet-10k-2025"],
          kind: "analysis",
        },
        {
          text: "That silicon advantage unlocks aggressive pricing power across Google Cloud and consumer free tiers. While competitors wrestle with high serving costs on every free prompt, Alphabet monetizes across an entire diversified ecosystem: Search ads, YouTube, Workspace subscriptions, Android devices, and Cloud enterprise contracts — totaling ~$403B in FY25 consolidated revenue.",
          citeIds: ["alphabet-10k-2025"],
          kind: "disclosed",
        },
        {
          text: "Crucially, transparency has limits: Alphabet reports segment totals for Google Services, Google Cloud, and Other Bets, NOT standalone revenue, profit, or margin for Google DeepMind. Investors must judge DeepMind's commercial payoff indirectly through Cloud acceleration, Search retention, and capital-expenditure efficiency.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "Beginner primer: What is a TPU vs. a GPU?",
          body: "A GPU (like Nvidia's H100/Blackwell) is a flexible parallel chip originally born for graphics and adapted brilliantly for AI. A TPU is an ASIC — a custom chip Google built *exclusively* for AI tensor math. Less general flexibility, often higher efficiency and lower internal cost at hyperscale.",
          kind: "analysis",
        },
      ],
    },
    strategy: {
      id: "strategy",
      number: "06",
      eyebrow: "Strategic bets & trade-offs",
      title: "Defending Search while owning the next scientific century",
      lead: "Google DeepMind plays a rare dual game: winning commercial Gemini adoption AND solving humanity's toughest scientific bottlenecks.",
      paragraphs: [
        {
          text: "Stand-alone labs face existential single-product risk: if another model matches their API cheaply, growth can stall fast. Google DeepMind competes from an integrated fortress combining **custom silicon + frontier research + proprietary multimodal data + billion-user distribution**. Even if developers split API traffic between Claude, OpenAI, and Gemini, Alphabet retains enormous leverage through Android defaults, Workspace seats, and Google Cloud hosting (where it even distributes rival Claude on Vertex AI).",
          citeIds: ["alphabet-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Its scientific franchise creates a completely separate long-term moat. No pure chatbot startup can easily replicate a decade of deep biology, physics, and materials-science collaborations anchored by AlphaFold and Isomorphic Labs — giving Alphabet an enviable talent magnet when recruiting PhDs who want to cure diseases, not just optimize ad clicks.",
          citeIds: ["nobel-2024", "isomorphic-labs"],
          kind: "analysis",
        },
        {
          text: "The sharpest strategic trade-off sits inside core Search: moving too slowly cedes daily inquiry habits to ChatGPT and specialized AI search tools; moving too fast risks eroding ad-auction monetization or provoking regulatory and publisher backlash.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Why hosting rival Claude on Vertex AI is smart",
          body: "Even though Gemini competes directly with Anthropic's Claude, Google Cloud earns profitable infrastructure, TPU, and marketplace revenue whenever enterprises run Claude on Vertex AI — hedging Alphabet against model-layer uncertainty.",
          kind: "analysis",
          citeIds: ["alphabet-10k-2025"],
        },
      ],
    },
    pmAnalysis: {
      id: "pm-analysis",
      number: "08",
      eyebrow: "Product management analysis",
      title: "Distribution power vs. focus and brand clarity",
      lead: "Shipping AI inside Search, Gmail, and Android wins instant reach without forcing users to install a new app — yet clarity and trust remain hard-won.",
      paragraphs: [
        {
          text: "For any product manager, Google DeepMind's playground is breathtaking and terrifying simultaneously. Adding a single AI feature to Search or Workspace immediately reaches *billions* of users overnight — dwarfing even the fastest startup launches. Yet that exact scale amplifies every hallucination into front-page news, forcing far higher bars for latency, factual grounding, and cost per query than a standalone beta product.",
          citeIds: ["alphabet-10k-2025"],
          kind: "analysis",
        },
        {
          text: "Early generative rollouts taught Alphabet harsh PM lessons about product branding, factual reliability, and user trust in synthesized answers. Over 2024–2026, product execution sharpened noticeably: pairing snappy Gemini Flash models for everyday summaries with stronger reasoning tiers, grounding answers directly against live Search indexes, and embedding practical multimodal tools directly inside existing user workflows.",
          citeIds: ["deepmind-site"],
          kind: "analysis",
        },
        {
          text: "The hardest ongoing PM problem is protecting the *open-web contract*. Google Search historically sent billions of clicks back to publishers, creators, and forums in exchange for indexing their knowledge. Designing AI Overviews that genuinely satisfy users *and* preserve incentives for humans to create fresh original content is one of the defining product-ecosystem puzzles of the decade.",
          kind: "analysis",
        },
      ],
      callouts: [
        {
          title: "Grounding beats raw memorization",
          body: "Connecting an LLM directly to a live search index (retrieval-augmented generation / grounding) slashes hallucination rates on current facts, prices, and local businesses — turning Search's historic crawling advantage into a modern AI asset.",
          kind: "analysis",
        },
      ],
    },
    criticism: {
      id: "criticism",
      number: "09",
      eyebrow: "Criticism, regulation & perspectives",
      title: "Antitrust pressure, publisher economics, and talent spinouts",
      lead: "Alphabet faces intense global antitrust scrutiny alongside deep anxiety from publishers over AI-generated Search summaries.",
      paragraphs: [
        {
          text: "Competition regulators in both the United States and European Union closely examine whether Google's historic dominance in Search and Android gives Gemini an unfair distribution moat — blocking startups from competing on equal footing for default mobile assistants. Alphabet insists users enjoy abundant freedom to download competing apps while benefiting from tightly integrated AI features.",
          citeIds: ["alphabet-10k-2025"],
          kind: "reporting",
        },
        {
          text: "Independent journalism and web publishers voice equally urgent fears. When AI Overviews summarize a recipe, product review, or breaking news report directly inside Search results, many readers never click through to the originating site — threatening ad-supported media businesses whose content feeds the very models summarizing them.",
          citeIds: ["alphabet-10k-2025"],
          kind: "reporting",
        },
        {
          text: "Internally, Google DeepMind has also weathered recurring scrutiny over its original ethics-board promises following the 2014 acquisition, alongside notable alumni departures — from co-founder Mustafa Suleyman to Transformer co-authors — illustrating the eternal challenge of keeping entrepreneurial researchers anchored inside a 180,000+ person conglomerate.",
          citeIds: ["wiki-deepmind", "vaswani-2017"],
          kind: "reporting",
        },
      ],
      callouts: [
        {
          title: "The publisher paradox",
          body: "AI answers trained and grounded on the open web work best when humans keep publishing fresh, trustworthy journalism and technical documentation. Solving fair value exchange between AI summaries and creators remains unresolved industry-wide.",
          kind: "analysis",
        },
      ],
    },
    present: {
      id: "present",
      number: "10",
      eyebrow: "Current position & unknowns",
      title: "Unmatched full-stack depth inside Alphabet",
      lead: "Entering 2027, Google DeepMind stands as the most vertically integrated contender in frontier AI — combining Nobel-caliber science, custom TPUs, and global reach.",
      paragraphs: [
        {
          text: "After shaking off its early post-ChatGPT stumble, Alphabet turned Google DeepMind into a formidable full-stack engine. With $403B in FY25 parent revenue funding relentless TPU and data-center buildouts, Gemini competes aggressively across consumer mobile assistants, Search, enterprise Cloud APIs, and multimodal video — while AlphaFold and Isomorphic Labs quietly reshape biology far outside standard chatbot headlines.",
          citeIds: ["alphabet-10k-2025", "nobel-2024", "isomorphic-labs"],
          kind: "disclosed",
        },
        {
          text: "Key strategic tests ahead include defending Search monetization through structural antitrust remedies, matching Anthropic's developer devotion in agentic coding, and converting Isomorphic Labs' pharmaceutical partnerships into validated clinical drugs.",
          kind: "analysis",
        },
        {
          text: "Standalone Google DeepMind revenue, exact TPU unit costs, internal compute-allocation transfers across Alphabet divisions, and AI Overview ad-monetization parity remain undisclosed.",
          kind: "unknown",
        },
      ],
      callouts: [
        {
          title: "What to watch in 2027+",
          body: "Track Alphabet's quarterly Google Cloud growth and capital-expenditure guidance, ongoing U.S./EU antitrust remedies affecting Android and Search defaults, and clinical milestones emerging from Isomorphic Labs.",
          kind: "analysis",
          citeIds: ["alphabet-10k-2025", "isomorphic-labs"],
        },
      ],
    },
  },
  communityPerspective: {
    heading: "Scientist, developer, user & publisher perspectives (contextualized)",
    note: "General themes observed in research, developer, and tech communities — qualitative context, not formal polling.",
    items: [
      {
        role: "Life Scientist",
        dateContext: "2024–2026",
        summary:
          "Biologists and chemists widely praise AlphaFold and the open EMBL-EBI database as a generational acceleration tool for structural biology, while noting predictions still require lab verification.",
        citeIds: ["nobel-2024", "alphafold-db"],
      },
      {
        role: "Everyday User",
        dateContext: "2025–2026",
        summary:
          "Everyday users value Gemini's tight Workspace and Android integration, generous multimodal context windows, and low-friction access inside tools they already open daily.",
        citeIds: ["deepmind-site"],
      },
      {
        role: "Developer / Cloud Buyer",
        dateContext: "2025–2026",
        summary:
          "Engineering teams praise competitive pricing on fast Gemini Flash API tiers and Vertex AI enterprise security, while frequently pairing Gemini with Claude or OpenAI depending on coding task.",
        citeIds: ["alphabet-10k-2025"],
      },
      {
        role: "Web Publisher",
        dateContext: "2025–2026",
        summary:
          "Independent publishers and newsrooms warn that AI Overviews reduce outbound click traffic compared with classic blue links — pressing regulators and platforms for fairer attribution and compensation.",
        citeIds: ["alphabet-10k-2025"],
      },
    ],
  },
  sources: [
    {
      id: "nobel-2024",
      title:
        "The Nobel Prize in Chemistry 2024 — Demis Hassabis & John Jumper (AlphaFold)",
      publisher: "The Nobel Prize",
      url: "https://www.nobelprize.org/prizes/chemistry/2024/summary/",
      publishedDate: "2024-10-09",
      accessedDate: "2026-12-25",
      type: "Academic case study",
    },
    {
      id: "deepmind-site",
      title: "Google DeepMind — Official Research & Gemini Overview",
      publisher: "Google DeepMind (Alphabet Inc.)",
      url: "https://deepmind.google/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Official company site",
    },
    {
      id: "alphabet-10k-2025",
      title: "Alphabet Inc. FY2025 Form 10-K / Annual Results",
      publisher: "U.S. Securities and Exchange Commission",
      url: "https://www.sec.gov/edgar/browse/?CIK=1652044",
      publishedDate: "2026-02",
      accessedDate: "2026-12-25",
      type: "SEC filing",
    },
    {
      id: "wiki-deepmind",
      title: "Google DeepMind — 2023 merger & history overview",
      publisher: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Google_DeepMind",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Encyclopedia overview",
    },
    {
      id: "alphago-2016",
      title: "Mastering the game of Go with deep neural networks and tree search (AlphaGo)",
      publisher: "Nature (Silver, Hassabis et al.)",
      url: "https://doi.org/10.1038/nature16961",
      publishedDate: "2016-01",
      accessedDate: "2026-12-25",
      type: "Academic case study",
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
      id: "alphafold-2021",
      title: "Highly accurate protein structure prediction with AlphaFold",
      publisher: "Nature (Jumper et al., DeepMind)",
      url: "https://www.nature.com/articles/s41586-021-03819-2",
      publishedDate: "2021-07",
      accessedDate: "2026-12-25",
      type: "Academic case study",
    },
    {
      id: "alphafold-db",
      title: "AlphaFold Protein Structure Database",
      publisher: "EMBL-EBI / Google DeepMind",
      url: "https://alphafold.ebi.ac.uk/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Academic case study",
    },
    {
      id: "isomorphic-labs",
      title: "Isomorphic Labs — AI-Driven Drug Discovery",
      publisher: "Isomorphic Labs (Alphabet Inc.)",
      url: "https://www.isomorphiclabs.com/",
      publishedDate: "Undated",
      accessedDate: "2026-12-25",
      type: "Official company site",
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
      asset: "Platform flow, money flow & Alphabet revenue chart",
      creator: "Orbitory",
      license: "Original work (project-owned)",
      note: "Vector SVG/PDFKit diagrams built directly from parent Alphabet SEC disclosures.",
    },
  ],
  lastVerified: "2026-12-25",
};
