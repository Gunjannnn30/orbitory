export const checkedOn = '2026-12-17';

type Source = { title: string; url: string; kind: 'Company' | 'Filed disclosure' | 'Independent reporting'; date?: string };
const source = {
  growwStory: { title: 'Groww investor relations: Our story', url: 'https://groww.in/investor-relations/our-story', kind: 'Company' },
  growwAnnual: { title: 'Billionbrains Garage Ventures annual report FY 2025–26', url: 'https://resources.groww.in/web-assets/media-library/2026/7/Groww%20Annual%20Report%202025-26.pdf', kind: 'Company' },
  stripe24: { title: 'Stripe: 2024 annual update', url: 'https://stripe.com/newsroom/news/stripe-2024-update', kind: 'Company', date: '2025-02-27' },
  stripe25: { title: 'Stripe: 2025 annual update', url: 'https://stripe.com/newsroom/news/stripe-2025-update', kind: 'Company', date: '2026-02-24' },
  stripeBilling: { title: 'Stripe Billing: Product documentation', url: 'https://stripe.com/billing', kind: 'Company' },
  shopifyFY: { title: 'Shopify FY 2025 results, filed with the SEC', url: 'https://www.sec.gov/Archives/edgar/data/1594805/000159480526000006/exhibit991pressreleaseq420.htm', kind: 'Filed disclosure', date: '2026-02-11' },
  shopifyEdition: { title: 'Shopify: Summer 2025 Sidekick update', url: 'https://www.shopify.com/blog/expanding-your-ai-horizons-summer-edition-25', kind: 'Company' },
  airbnbFY: { title: 'Airbnb FY 2025 shareholder letter, filed with the SEC', url: 'https://www.sec.gov/Archives/edgar/data/1559720/000119312526048670/d58192dex991.htm', kind: 'Filed disclosure', date: '2026-02-12' },
  airbnbProduct: { title: 'Airbnb: Summer 2025 product release', url: 'https://news.airbnb.com/airbnb-2025-summer-release', kind: 'Company', date: '2025-05-13' },
  airbnbCNBC: { title: 'CNBC: Airbnb launches redesigned app and services', url: 'https://www.cnbc.com/2025/05/13/airbnb-app-redesign-services-business.html', kind: 'Independent reporting', date: '2025-05-13' },
  netflixFY: { title: 'Netflix FY 2025 shareholder letter, filed with the SEC', url: 'https://www.sec.gov/Archives/edgar/data/1065280/000106528026000033/ex991_q425.htm', kind: 'Filed disclosure', date: '2026-01-20' },
  netflixAds: { title: 'Netflix: US ad-supported plan launch', url: 'https://about.netflix.com/en/news/our-newest-plan-now-available-us', kind: 'Company', date: '2022-11-03' },
  netflixVerge: { title: 'The Verge: Netflix’s ad-supported plan launches', url: 'https://www.theverge.com/2022/11/3/23437895/netflix-basic-with-ads-subscription-tier-live-purchase', kind: 'Independent reporting', date: '2022-11-03' },
  spotify24:{title:'Spotify: Q4 2024 results',url:'https://newsroom.spotify.com/2025-02-04/spotify-reports-fourth-quarter-2024-earnings/',kind:'Company',date:'2025-02-04'},
  spotify25:{title:'Spotify: Q4 2025 results',url:'https://newsroom.spotify.com/2026-02-10/spotify-q4-2025-earnings/',kind:'Company',date:'2026-02-10'},
  spotifyWrapped:{title:'Spotify: 2025 Wrapped product release',url:'https://newsroom.spotify.com/2025-12-03/2025-wrapped-user-experience/',kind:'Company',date:'2025-12-03'},
  uber25:{title:'Uber: Q4 and full-year 2025 results',url:'https://investor.uber.com/news-events/news/press-release-details/2026/Uber-Announces-Results-for-Fourth-Quarter-and-Full-Year-2025/',kind:'Company',date:'2026-02-04'},
  uberOne:{title:'Uber: U.S. Uber One membership update',url:'https://www.uber.com/us/en/blog/new-benefits-for-uber-one-members-2025/',kind:'Company',date:'2025-10-07'},
  door25:{title:'DoorDash: Q4 and full-year 2025 results',url:'https://ir.doordash.com/news/news-details/2026/DoorDash-Releases-Fourth-Quarter-and-Full-Year-2025-Financial-Results/',kind:'Company'},
  snow26:{title:'Snowflake: FY 2026 results filed with the SEC',url:'https://www.sec.gov/Archives/edgar/data/1640147/000162828026011631/fy2026q4earnings.htm',kind:'Filed disclosure',date:'2026-02-25'},
  gitlab26:{title:'GitLab: Fourth-quarter and full-year FY 2026 results',url:'https://ir.gitlab.com/news/news-details/2026/GitLab-Reports-Fourth-Quarter-and-Full-Year-Fiscal-Year-2026-Financial-Results-Board-of-Directors-Authorizes-400-million-for-Share-Repurchase-Program/default.aspx',kind:'Company'},
  duo:{title:'GitLab: General availability of Duo with Amazon Q',url:'https://ir.gitlab.com/news/news-details/2025/GitLab-Announces-the-General-Availability-of-GitLab-Duo-with-Amazon-Q/default.aspx',kind:'Company',date:'2025-04-17'},
  hub25:{title:'HubSpot: FY 2025 results filed with the SEC',url:'https://www.sec.gov/Archives/edgar/data/1404655/000119312526046563/hubs-ex99_1.htm',kind:'Filed disclosure',date:'2026-02-11'},
  breeze:{title:'HubSpot: Breeze Agents and Studio product walkthrough',url:'https://www.hubspot.com/company-news/build-your-ai-team',kind:'Company'},
  paypal25:{title:'PayPal: Q4 and FY 2025 results filed with the SEC',url:'https://www.sec.gov/Archives/edgar/data/1633917/000163391726000021/pypl4q-25earningsrelease.htm',kind:'Filed disclosure',date:'2026-02-03'},
  adyen24:{title:'Adyen: H2 and FY 2024 financial results',url:'https://www.adyen.com/press-and-media/adyen-publishes-h2-2024-financial-results',kind:'Company',date:'2025-02-13'},
  adyen25:{title:'Adyen: H2 and FY 2025 financial results',url:'https://www.adyen.com/press-and-media/adyen-publishes-h2-2025-financial-results-3pgu2',kind:'Company',date:'2026-02-12'},
  hood24:{title:'Robinhood: Q4 and FY 2024 results filed with the SEC',url:'https://www.sec.gov/Archives/edgar/data/1783879/000178387925000045/q42024robinhoodexhibit991.htm',kind:'Filed disclosure',date:'2025-02-12'},
  hood25:{title:'Robinhood: Q4 and FY 2025 results filed with the SEC',url:'https://www.sec.gov/Archives/edgar/data/1783879/000178387926000013/q42025robinhoodexhibit991.htm',kind:'Filed disclosure',date:'2026-02-10'},
  coin25:{title:'Coinbase: Q4 and FY 2025 shareholder letter filed with the SEC',url:'https://www.sec.gov/Archives/edgar/data/1679788/000167978826000011/q425shareholderletter.htm',kind:'Filed disclosure',date:'2026-02-12'},
  adobe25:{title:'Adobe: Q4 and FY 2025 results',url:'https://www.adobe.com/cc-shared/assets/investor-relations/pdfs/01215202/a54gu6y5tegrrf.pdf',kind:'Company'},
  firefly:{title:'Adobe: Firefly mobile launch and Firefly Boards public beta',url:'https://news.adobe.com/news/2025/06/adobe-firefly-revolutionizes-creative-ideation-new-mobile-app',kind:'Company'},
  twilio25:{title:'Twilio: Q4 and FY 2025 results filed with the SEC',url:'https://www.sec.gov/Archives/edgar/data/1447669/000144766926000010/twloq425ex991.htm',kind:'Filed disclosure',date:'2026-02-12'},
  block25:{title:'Block: Q4 2025 shareholder letter filed with the SEC',url:'https://www.sec.gov/Archives/edgar/data/1512673/000119312526076557/d108590dex991.htm',kind:'Filed disclosure',date:'2026-02-26'},
  monzo26:{title:'Monzo Bank Holding Group: FY 2026 annual report',url:'https://monzo.com/annual-report/2026/Monzo-Annual-Report-2026.pdf',kind:'Company'},
  revolut25:{title:'Revolut: FY 2025 group results',url:'https://www.revolut.com/news/revolut_reports_record_profit_of_2_3bn_for_2025_as_revenue_surges_to_6bn/',kind:'Company'},
  angel25:{title:'Angel One: FY 2025 results filed with NSE',url:'https://nsearchives.nseindia.com/corporate/ANGEL8896_16042025211739_16042025CoveringPressrelease.pdf',kind:'Filed disclosure',date:'2025-04-16'},
  angel26:{title:'Angel One: FY 2026 results filed with NSE',url:'https://nsearchives.nseindia.com/corporate/ANGEL8896_16042026200420_16042026PressRelease.pdf',kind:'Filed disclosure',date:'2026-04-16'},
  etsy24:{title:'Etsy: Q4 and FY 2024 results',url:'https://investors.etsy.com/news-events/press-releases/detail/13/etsy-inc-reports-fourth-quarter-and-full-year-2024-results',kind:'Company'},
  etsy25:{title:'Etsy: Q4 and FY 2025 results filed with the SEC',url:'https://www.sec.gov/Archives/edgar/data/1370637/000137063726000017/exhibit99112312025.htm',kind:'Filed disclosure',date:'2026-02-19'},
  etsyGift:{title:'Etsy: Launch of Gift Mode',url:'https://www.etsy.com/news/etsys-journey-to-become-the-ultimate-gifting-destination',kind:'Company'},
  ebay25:{title:'eBay: Q4 and FY 2025 results',url:'https://investors.ebayinc.com/investor-news/press-release-details/2026/eBay-Inc--Reports-Fourth-Quarter-and-Full-Year-2025-Results/default.aspx',kind:'Company'},
  ebayListing:{title:'eBay: Simplified mobile listing tool',url:'https://innovation.ebayinc.com/stories/ebay-reduces-the-time-to-list-on-mobile-with-new-simplified-selling-tool-now-featuring-magical-listing-ai-technology/',kind:'Company'},
  ebayDC:{title:'Digital Commerce 360: eBay’s AI-aided listing redesign',url:'https://www.digitalcommerce360.com/2025/04/15/ebay-ai-aided-tool-cut-steps-create-listings/',kind:'Independent reporting',date:'2025-04-15'},
  alphabet25:{title:'Alphabet: FY 2025 Form 10-K, revenue by type',url:'https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/R44.htm',kind:'Filed disclosure'},
  vertex:{title:'Google Cloud: Gemini 2.5 GA on Vertex AI',url:'https://cloud.google.com/blog/products/ai-machine-learning/gemini-2-5-flash-lite-flash-pro-ga-vertex-ai/',kind:'Company'},
  msft26:{title:'Microsoft: FY 2026 annual report',url:'https://www.microsoft.com/investor/reports/ar26/index.html',kind:'Company'},
  msftMetrics:{title:'Microsoft: Q4 FY 2026 reporting metrics',url:'https://www.microsoft.com/en-us/investor/earnings/fy-2026-q4/metrics',kind:'Company'},
  salesforce26:{title:'Salesforce: FY 2026 results filed with the SEC',url:'https://www.sec.gov/Archives/edgar/data/1108524/000110852426000056/crm-q4fy26xexhibit991.htm',kind:'Filed disclosure',date:'2026-02-25'},
  zoom26:{title:'Zoom: FY 2026 results filed with the SEC',url:'https://www.sec.gov/Archives/edgar/data/1585521/000158552126000026/zm-20260225ex991.htm',kind:'Filed disclosure',date:'2026-02-25'},
  zoomPhone:{title:'Zoom Technical Library: Zoom Phone in Workplace',url:'https://library.zoom.com/zoom-workplace/zoom-phone/zoom-phone-bluepaper/user-experience/zoom-phone-in-the-zoom-workplace-app',kind:'Company'},
  atlassian26:{title:'Atlassian: FY 2026 Form 10-K, revenue note',url:'https://www.sec.gov/Archives/edgar/data/1650372/000165037226000036/R22.htm',kind:'Filed disclosure',date:'2026-08-14'},
  atlassianLetter:{title:'Atlassian: Q4 FY 2026 shareholder letter',url:'https://www.atlassian.com/blog/company-news/shareholder-letter-q4fy26',kind:'Company'},
  figma25:{title:'Figma: Q4 and FY 2025 results',url:'https://investor.figma.com/news-events/news/news-details/2026/Figma-Announces-Fourth-Quarter-and-Fiscal-Year-2025-Financial-Results/default.aspx',kind:'Company'},
} satisfies Record<string, Source>;

type Observation = { period: string; value: number; source: Source };
type Series = { name: string; definition: string; unit: string; caveat: string; observations: Observation[] };
type Case = { title: string; facts: { title: string; text: string; sources: Source[] }[]; interpretation: string; test: string; guardrail: string; metrics: Series[] };

export const companyResearch: Record<string, Case> = {
  groww: {
    title: 'From choosing a fund to building a brokerage',
    facts: [
      { title: 'Expand from a familiar customer job', text: 'Groww says it began by making direct mutual funds easier to discover and buy, then added stocks after hearing from users.', sources: [source.growwStory] },
      { title: 'Grow through more than one product', text: 'The FY 2026 annual report names higher customer activity, platform adoption and newer revenue streams as contributors to operating revenue growth. The group did not attribute the whole change to stock trading.', sources: [source.growwAnnual] },
    ],
    interpretation: 'The original investing relationship may lower the cost of getting users to try an adjacent product. That is different from whether a first-time stock investor will stick around, or whether the new product brought in a different audience.',
    test: 'Separate existing mutual fund investors from stock-first signups. Compare time to first investment, 90-day repeat investing and support contacts in both groups.',
    guardrail: 'Do not count signups as active investing. Report which investments count and watch complaints and failed order attempts alongside conversion.',
    metrics: [{ name:'Consolidated revenue from operations',definition:'Group operating revenue before other income, as reported in the annual report.',unit:'INR billion',caveat:'In the filing, figures are in INR million; values here are divided by 1,000. Group revenue is not brokerage fees alone.',observations:[{period:'FY ended Mar 2025',value:39.017,source:source.growwAnnual},{period:'FY ended Mar 2026',value:46.446,source:source.growwAnnual}]}],
  },
  stripe: {
    title: 'From payment processing to repeat billing',
    facts: [
      { title: 'Move into a workflow around the transaction', text: 'Stripe Billing supports recurring subscriptions, usage-based charges and invoicing alongside payment collection.', sources: [source.stripeBilling] },
      { title: 'Volume rose on the platform', text: 'Stripe reported total volume of roughly USD 1.9 trillion for calendar 2025, up 34% on its underlying figures. The company does not say that Billing caused this increase.', sources: [source.stripe25] },
    ],
    interpretation: 'A merchant that already takes payments may have an easier path to using the same provider for subscription billing. Bundling can also make migration more costly for the merchant, which is distinct from a better product experience.',
    test: 'Compare time to first successful recurring charge for existing payments merchants and new merchants. Measure only customers with an actual recurring billing need.',
    guardrail: 'Track invoice disputes and billing mistakes alongside activation; never treat processed dollars as Stripe revenue.',
    metrics: [{name:'Total volume on Stripe',definition:'Payment volume processed or generated by businesses running on Stripe in the stated calendar year.',unit:'USD trillion',caveat:'Rounded private-company disclosures, not financial statements. Stripe reports +34% for 2025 on underlying figures; rounded totals do not reproduce the exact rate.',observations:[{period:'Calendar 2024',value:1.4,source:source.stripe24},{period:'Calendar 2025',value:1.9,source:source.stripe25}]}],
  },
  shopify: {
    title: 'Reduce the work around running a store',
    facts: [
      { title: 'Build assistant actions into the merchant admin', text: 'Shopify’s 2025 update expanded Sidekick beyond answers: for example, it can prepare a customer segment or a discount for merchant approval.', sources:[source.shopifyEdition] },
      { title: 'Track commerce activity separately from revenue', text: 'Shopify reports both platform merchandise volume and its own revenue. Its filing distinguishes subscription solutions from merchant solutions.', sources:[source.shopifyFY] },
    ],
    interpretation: 'An assistant inside the merchant’s workspace can remove handoffs between analysis and action. The case is stronger if it shortens completed work without encouraging mistakes or requiring merchants to abandon their review step.',
    test: 'Pick one workflow, such as setting up a promotion. Compare completion time and correction rates between eligible merchants with and without assistant support.',
    guardrail: 'Count merchant-approved outcomes, not suggestions generated. Watch cancellations or incorrect discount settings.',
    metrics: [
      {name:'Gross merchandise volume',definition:'Order value facilitated by the platform and certain covered channels, net of refunds and inclusive of applicable shipping, duty and VAT.',unit:'USD billion',caveat:'Merchant order value, not Shopify revenue. Figures are converted from USD millions.',observations:[{period:'Calendar 2024',value:292.275,source:source.shopifyFY},{period:'Calendar 2025',value:378.441,source:source.shopifyFY}]},
      {name:'Revenue',definition:'Total company revenue, including subscription solutions and merchant solutions.',unit:'USD billion',caveat:'No causal link to Sidekick follows from concurrent revenue growth. Figures are converted from USD millions.',observations:[{period:'Calendar 2024',value:8.880,source:source.shopifyFY},{period:'Calendar 2025',value:11.556,source:source.shopifyFY}]},
    ],
  },
  airbnb: {
    title: 'Add adjacent supply without losing marketplace clarity',
    facts: [
      { title: 'Put more of a trip in the same app', text: 'In May 2025, Airbnb introduced Services and a redesigned app that also featured its Experiences offering.', sources:[source.airbnbProduct,source.airbnbCNBC] },
      { title: 'Use the revised blended demand measure carefully', text: 'Airbnb’s 2025 shareholder letter reports nights booked for stays together with seats booked for services and experiences. It does not publish a separate Services contribution in that table.', sources:[source.airbnbFY] },
    ],
    interpretation: 'Attaching a service to an existing trip may make demand easier to find, but a wider catalogue also makes search and trust harder to manage. Growth in the aggregate does not isolate that effect.',
    test: 'Compare opt-in service attachment per eligible stay, guest repeat usage, and supply fill rate by market. Look for repeat transactions after novelty wears off.',
    guardrail: 'Check cancellations, refund requests and quality complaints; not every stay or destination should be eligible.',
    metrics: [
      {name:'Nights and Seats Booked',definition:'Stays booked in nights plus services and experiences booked in seats, net of period cancellations and alterations.',unit:'million nights and seats',caveat:'A blended company-defined metric, not unique users, stays completed or an external benchmark.',observations:[{period:'Calendar 2024',value:491.5,source:source.airbnbFY},{period:'Calendar 2025',value:533.0,source:source.airbnbFY}]},
      {name:'Gross Booking Value',definition:'Value of platform bookings, including host earnings, service and cleaning fees and taxes, net of period cancellations and alterations.',unit:'USD billion',caveat:'Booking value is not Airbnb revenue and is partly influenced by price and currency movements.',observations:[{period:'Calendar 2024',value:81.8,source:source.airbnbFY},{period:'Calendar 2025',value:91.3,source:source.airbnbFY}]},
    ],
  },
  netflix: {
    title: 'Add a lower-price tier without treating it as free growth',
    facts: [
      { title: 'Offer a different price and ad trade-off', text: 'Netflix began rolling out Basic with Ads in November 2022, adding a lower-priced option alongside its existing US plans. That is a launch fact, not current pricing.', sources:[source.netflixAds,source.netflixVerge] },
      { title: 'The ads business reported a FY 2025 milestone', text: 'Netflix reported over USD 1.5 billion of advertising revenue in FY 2025. That does not show how many ad-tier users would otherwise have paid for another plan.', sources:[source.netflixFY] },
    ],
    interpretation: 'A tier can expand demand at a lower entry price while advertising helps fund it. The unobserved alternative matters: a tier is less valuable if it mainly replaces higher-priced plans and increases churn.',
    test: 'Compare incremental signups, downgrades and 90-day retention by entry channel and market. Look at paid conversion alongside ad load and playback quality.',
    guardrail: 'Use company margin as context, not proof of tier profitability. Watch engagement and customer experience by plan.',
    metrics: [
      {name:'Annual operating margin',definition:'Operating income divided by annual revenue, as reported for the consolidated company.',unit:'%',caveat:'Company-wide profitability, not a margin for the ad-supported product. Content costs and other drivers also matter.',observations:[{period:'Calendar 2024',value:26.7,source:source.netflixFY},{period:'Calendar 2025',value:29.5,source:source.netflixFY}]},
      {name:'Annual revenue',definition:'Consolidated revenue from the annual income statement, rounded here to three decimal places in USD billions.',unit:'USD billion',caveat:'Revenue at company level does not isolate any single plan.',observations:[{period:'Calendar 2024',value:39.001,source:source.netflixFY},{period:'Calendar 2025',value:45.183,source:source.netflixFY}]},
    ],
  },
  spotify:{
    title:'Turn a year of listening into something listeners want to share',
    facts:[
      {title:'Give listeners a story about their own behavior',text:'Spotify’s 2025 Wrapped included personal listening summaries, share cards and Wrapped Party, an interactive experience with friends. It was available to eligible Free and Premium listeners.',sources:[source.spotifyWrapped]},
      {title:'Separate audience reach from paid accounts',text:'Spotify reported both monthly active users and Premium subscribers for its Q4 releases. Neither figure by itself shows how many listeners subscribed or returned because of Wrapped.',sources:[source.spotify24,source.spotify25]},
    ],
    interpretation:'Personal data can make a recap feel worth sending to a friend. Distribution through those shares is plausible; the published figures do not measure incremental installs or subscriptions from that loop.',
    test:'Measure recap completion, shares per eligible listener and verified installs via the share flow, then check 30-day activity and paid conversion by acquisition cohort.',
    guardrail:'Do not count reach as retention. Preserve audience choice over which activity to share and record the rate of privacy or sharing complaints.',
    metrics:[
      {name:'Monthly active users',definition:'Spotify’s reported monthly active audience at each Q4 reporting point.',unit:'million users',caveat:'Q4 reporting snapshots, not annual unique listeners or a Wrapped participant count.',observations:[{period:'Q4 2024',value:675,source:source.spotify24},{period:'Q4 2025',value:751,source:source.spotify25}]},
      {name:'Premium subscribers',definition:'Spotify’s reported count of Premium subscribers at each Q4 reporting point.',unit:'million subscribers',caveat:'Not a conversion rate. The subscriber and MAU totals do not describe a matched cohort.',observations:[{period:'Q4 2024',value:263,source:source.spotify24},{period:'Q4 2025',value:290,source:source.spotify25}]},
    ],
  },
  uber:{
    title:'Bundle frequent and occasional jobs in one membership',
    facts:[
      {title:'Offer benefits across trips and deliveries',text:'Uber describes its U.S. Uber One membership as covering eligible rides and Uber Eats orders, including grocery delivery.',sources:[source.uberOne]},
      {title:'Measure completed activity across the platform',text:'Uber reports trips and Gross Bookings for the year. Its bookings definition includes mobility, delivery, and freight revenue; these measures are not counts or revenues for Uber One.',sources:[source.uber25]},
    ],
    interpretation:'A bundle can give riders a reason to try delivery, or delivery customers a reason to ride. The risk is paying incentives for behavior that heavy customers would have done anyway.',
    test:'Compare incremental second-category trips or orders for eligible members, taking account of how often they used either category before joining.',
    guardrail:'Track contribution after credits, on-time delivery and reliability. Report geography and category separately.',
    metrics:[{name:'Annual trips',definition:'Uber’s company-reported count of completed mobility rides and delivery orders.',unit:'billion trips',caveat:'Converted from millions. This platform-wide measure does not isolate membership usage or unique users.',observations:[{period:'Calendar 2024',value:11.273,source:source.uber25},{period:'Calendar 2025',value:13.567,source:source.uber25}]}],
  },
  doordash:{
    title:'Grow beyond restaurant orders without losing delivery quality',
    facts:[
      {title:'Expand the categories people can order from',text:'DoorDash reported bringing more new U.S. customers into grocery and retail in Q4 2025 and reported early engagement in newer cohorts.',sources:[source.door25]},
      {title:'Separate organic growth from an acquisition',text:'DoorDash said reported Q4 total orders rose 32% year over year. The company also published a 20% increase when excluding Deliveroo.',sources:[source.door25]},
    ],
    interpretation:'Groceries can add another reason to come back between restaurant orders. A larger order count may still hide lower quality, more substitutions, or higher costs on certain baskets.',
    test:'Compare repeat grocery orders by availability and product category, then pair repeat usage with order contribution and customer complaints.',
    guardrail:'Segment out newly acquired markets and flag stockouts, substitutions and refunds separately from completed orders.',
    metrics:[{name:'Total quarterly orders',definition:'Orders completed through DoorDash marketplaces and its Commerce Platform during the quarter.',unit:'million orders',caveat:'Q4 2025 includes Deliveroo, unlike the earlier quarter. DoorDash reported 20% growth excluding it.',observations:[{period:'Q4 2024',value:685,source:source.door25},{period:'Q4 2025',value:903,source:source.door25}]}],
  },
  snowflake:{
    title:'Align monetization with real workloads',
    facts:[
      {title:'Recognize product revenue as customers use the platform',text:'Snowflake describes product revenue as primarily driven by compute, storage and transfer consumption, rather than simply by the duration or value of signed contracts.',sources:[source.snow26]},
      {title:'Separate usage revenue from professional services',text:'Snowflake separately reports product revenue and revenue from professional services and other activities.',sources:[source.snow26]},
    ],
    interpretation:'Usage pricing can make it easier to try small workloads, but the team must help customers turn experiments into useful recurring jobs and avoid unexpected bills.',
    test:'Measure time to first successful production workload, repeated workload use, and spend across comparable cohorts of new production accounts.',
    guardrail:'Pair consumption with workload reliability and billing disputes. More spend is not always more value.',
    metrics:[{name:'Annual product revenue',definition:'Snowflake’s revenue from platform consumption and related product activity, excluding professional services and other revenue.',unit:'USD billion',caveat:'Converted from USD thousands and rounded; these are product revenue values, not contracted future spend or ARR.',observations:[{period:'FY ended Jan 2025',value:3.462,source:source.snow26},{period:'FY ended Jan 2026',value:4.472,source:source.snow26}]}],
  },
  gitlab:{
    title:'Put assistance in the workflow teams already use',
    facts:[
      {title:'Embed a partner offering inside the development platform',text:'In April 2025, GitLab announced general availability of GitLab Duo with Amazon Q for its Ultimate self-managed bundle.',sources:[source.duo]},
      {title:'Measure company and customer growth separately',text:'GitLab reports total revenue and dollar-based net retention as distinct measures. Neither disclosure isolates the effect of this integration.',sources:[source.gitlab26]},
    ],
    interpretation:'Starting from an existing merge request or issue may cut the cost of switching tools. That benefit matters only if the resulting work is correct and developers can review it without extra effort.',
    test:'Compare time to accepted resolution, rejected changes and review time for similar requests, segmented by workload and team size.',
    guardrail:'Measure successful reviewed outcomes, not generated text or code volume. Follow up on rework and later defects.',
    metrics:[{name:'Annual total revenue',definition:'GitLab’s reported consolidated revenue for each fiscal year.',unit:'USD million',caveat:'Converted from USD thousands. Company-wide revenue does not show sales attributable to Duo.',observations:[{period:'FY ended Jan 2025',value:759.249,source:source.gitlab26},{period:'FY ended Jan 2026',value:955.224,source:source.gitlab26}]}],
  },
  hubspot:{
    title:'Move assistance from content suggestions into shared customer work',
    facts:[
      {title:'Let teams configure assistants within their work',text:'HubSpot introduced an expanded set of Breeze agents and assistants, including Breeze Studio for setting up agents.',sources:[source.breeze]},
      {title:'Keep product usage distinct from company results',text:'HubSpot’s 2025 filing separates subscription revenue from professional services and other revenue; it does not attribute the year’s total revenue to Breeze.',sources:[source.hub25]},
    ],
    interpretation:'Embedding assistance in an existing customer workflow can lower setup friction. Teams still need clear accountability for what an automated step approves, writes or sends.',
    test:'Pick one authorized internal workflow and measure time to completed, reviewed work against a comparable team using the same inputs without automation.',
    guardrail:'Track how often people have to undo or correct an action, and how often a required approval was bypassed.',
    metrics:[{name:'Annual total revenue',definition:'HubSpot’s consolidated annual revenue from subscriptions and professional services and other revenue.',unit:'USD billion',caveat:'Converted from USD thousands and rounded. This does not isolate CRM or Breeze-specific revenue.',observations:[{period:'Calendar 2024',value:2.628,source:source.hub25},{period:'Calendar 2025',value:3.131,source:source.hub25}]}],
  },

  paypal:{
    title:'Measure the checkout that the buyer actually sees',
    facts:[
      {title:'Separate branded checkout from platform-wide payment volume',text:'PayPal reported rising annual payment volume while calling out branded checkout as an area where execution needed to improve.',sources:[source.paypal25]},
      {title:'Overall and narrower activity metrics moved differently',text:'PayPal reported that trailing transactions per active account fell 5% at the end of 2025, while the measure excluding payment service provider transactions rose 5%.',sources:[source.paypal25]},
    ],
    interpretation:'A growing processing business can mask friction in the checkout a consumer recognizes. A buyer-facing change needs its own denominator, with segment mix visible.',
    test:'Randomize a simplified branded checkout among eligible merchants. Compare completed payments per eligible session by device and by new versus returning buyer.',
    guardrail:'Track duplicate charges, payment disputes and transaction losses. Do not interpret processed dollars as PayPal revenue or branded conversion.',
    metrics:[{name:'Total payment volume',definition:'PayPal’s reported consolidated payment volume over the calendar year.',unit:'USD billion',caveat:'Converted from USD million. It includes multiple payment flows and is not the value of branded checkout alone.',observations:[{period:'Calendar 2024',value:1681.15,source:source.paypal25},{period:'Calendar 2025',value:1793.979,source:source.paypal25}]}],
  },
  adyen:{
    title:'Make a store rollout fast without lowering the bar for payments',
    facts:[
      {title:'Deploy during existing operating hours',text:'Adyen reported a seven-week rollout across 943 Starbucks stores, with more than 120 stores onboarded per week during standard business hours.',sources:[source.adyen25]},
      {title:'Disclose how one large customer changes the aggregate story',text:'Adyen reported 2025 processed-volume growth of 8% including a single large-volume customer and 21% excluding that customer.',sources:[source.adyen25]},
    ],
    interpretation:'An easier rollout may help enterprise merchants expand across locations. Deployment pace and the in-store payment experience are separate outcomes.',
    test:'Compare setup time, terminal activation and first-week payment success across matched groups of stores using two onboarding playbooks.',
    guardrail:'Monitor checkout downtime, reconciliation exceptions and support tickets. Do not infer broad merchant growth from aggregate payment volume.',
    metrics:[{name:'Processed volume, all reported customers',definition:'Annual payment volume processed by Adyen, including the large-volume customer identified in its results.',unit:'EUR billion',caveat:'Company-reported volume rounded to one decimal place. The metric is not revenue and individual enterprise merchants can move it materially.',observations:[{period:'Calendar 2024',value:1285.9,source:source.adyen24},{period:'Calendar 2025',value:1394.3,source:source.adyen25}]}],
  },
  robinhood:{
    title:'Give funded customers a reason to return beyond trading frequency',
    facts:[
      {title:'Offer a paid membership alongside investing',text:'Robinhood highlighted growth in Gold subscriptions alongside expansion of retirement, advisory and banking offerings in its 2025 results.',sources:[source.hood25]},
      {title:'Distinguish funded customers from signups',text:'Its funded-customer definition uses a recent account balance or transaction criterion. The count is not the total number of registrations or a measure of frequent trading.',sources:[source.hood24,source.hood25]},
    ],
    interpretation:'Investors may return because routine financial tasks are easier, even when they trade infrequently. Funded growth does not prove that membership, a single feature or better investment outcomes caused the change.',
    test:'Compare qualified users shown a plain-language membership explainer with those shown the existing flow. Measure 90-day repeat use of their chosen eligible benefit and paid retention after any trial.',
    guardrail:'Show price and cancellation terms before enrollment. Watch unwanted subscriptions, complaints and unsuitable high-risk activity rather than optimizing trade count.',
    metrics:[{name:'Funded customers at year-end',definition:'Company-reported unique-person measure based on recent account balance or transaction activity; see filing for account treatment and exceptions.',unit:'million customers',caveat:'Rounded to one decimal in the company disclosures. It is a point-in-time company total, not organic adds or net new paid subscribers.',observations:[{period:'Dec 2024 year-end',value:25.2,source:source.hood24},{period:'Dec 2025 year-end',value:27,source:source.hood25}]}],
  },
  coinbase:{
    title:'Test whether users return for services when trading is quiet',
    facts:[
      {title:'Report services separately from transactions',text:'Coinbase separates transaction revenue from subscription and services revenue, which includes stablecoin revenue and blockchain rewards.',sources:[source.coin25]},
      {title:'Keep market conditions in view',text:'Coinbase linked lower subscription and services revenue in Q4 2025 versus the previous quarter to lower average crypto asset prices, while describing continued native-unit inflows.',sources:[source.coin25]},
    ],
    interpretation:'Services can add reasons to stay even if a customer does not place a trade. This category still responds to asset prices, rates and changes in reward terms.',
    test:'For opted-in users, compare completion and eight-week return rates after a clearer activity summary for a chosen service, segmented by prior trading activity.',
    guardrail:'Monitor misunderstandings about balances, eligibility and fees. Do not use portfolio risk-taking or trading frequency as a success metric.',
    metrics:[{name:'Subscription and services revenue',definition:'Coinbase’s annual subscription and services revenue category as disclosed in its FY 2025 letter.',unit:'USD billion',caveat:'Converted from USD million and rounded. This includes several services; it is not subscription ARR. Prior-period subcategories were recast for presentation.',observations:[{period:'Calendar 2024',value:2.307,source:source.coin25},{period:'Calendar 2025',value:2.828,source:source.coin25}]}],
  },
  adobe:{
    title:'Give creative teams a path from rough ideas to editable work',
    facts:[
      {title:'Bring ideation to mobile and shared boards',text:'Adobe announced Firefly’s mobile app and described Firefly Boards, then in public beta, as a place for teams to explore and collaborate on concepts.',sources:[source.firefly]},
      {title:'Keep creative-tool adoption separate from company revenue',text:'Adobe’s annual results report consolidated revenue and separate recurring-revenue measures. The consolidated revenue table does not isolate Firefly usage.',sources:[source.adobe25]},
    ],
    interpretation:'A useful bridge from ideation to production might reduce copying, rework and hunting for the latest asset. Fast generation is not evidence that teams can finish faster.',
    test:'Compare time from an approved brief to a review-ready, editable deliverable with and without a shared ideation board, across similar briefs.',
    guardrail:'Track revisions after review, assets rejected for rights or policy reasons and the share that can be edited by the next collaborator.',
    metrics:[{name:'Annual total revenue',definition:'Adobe’s consolidated annual revenue as presented in its FY 2025 financial results.',unit:'USD billion',caveat:'Converted from USD million. Adobe fiscal years are not calendar years; total revenue does not measure Firefly adoption or ARR.',observations:[{period:'Adobe FY 2024',value:21.505,source:source.adobe25},{period:'Adobe FY 2025',value:23.769,source:source.adobe25}]}],
  },
  twilio:{
    title:'Help teams get from the first test to a reliable live workflow',
    facts:[
      {title:'Count account activity using a minimum revenue threshold',text:'Twilio’s active-customer account definition uses at least USD 5 of recognized revenue in the last month of the period. An organization can have more than one account.',sources:[source.twilio25]},
      {title:'Track expansion inside the existing cohort',text:'Twilio reports a separate dollar-based expansion rate that tracks revenue from an existing cohort rather than counting organizations or new signups.',sources:[source.twilio25]},
    ],
    interpretation:'A shorter path to a safe and reliable live integration may create repeat usage. Expansion revenue can also move with prices or customer mix, so it is not proof that onboarding improved.',
    test:'Compare time to first opted-in production delivery with and without an onboarding checklist, segmented by workflow and organization size.',
    guardrail:'Monitor consent, opt-outs, complaints and delivery failures. Do not optimize raw message volume.',
    metrics:[{name:'Full-year dollar-based net expansion rate',definition:'Twilio’s revenue-based existing-customer expansion metric. The annual measure averages the four quarterly rates.',unit:'%',caveat:'Company-defined cohort and calculation, not account retention. It should not be ranked against peers without checking definitions.',observations:[{period:'Calendar 2024',value:104,source:source.twilio25},{period:'Calendar 2025',value:108,source:source.twilio25}]}],
  },
  square:{
    title:'Give payments customers a reason to make Cash App a routine',
    facts:[
      {title:'Add reasons to use the app beyond one transfer',text:'Block described Cash App Green as a program intended to deepen customer relationships and engagement.',sources:[source.block25]},
      {title:'Measure transactions at the account level',text:'Block reports monthly transacting Cash App accounts and tracks primary banking activity separately. The transacting account definition requires at least one financial transaction in the period.',sources:[source.block25]},
    ],
    interpretation:'A transfer can acquire a user without creating a habit. The product question is whether another useful activity gives that account a reason to return without a promotion.',
    test:'Compare repeat use of the payer’s original workflow and one additional chosen workflow across randomized onboarding variants, with incentive exposure held constant.',
    guardrail:'Track fraud losses, confusing reward eligibility and reversal rates. Do not use borrowing uptake as a retention target.',
    metrics:[{name:'Cash App monthly transacting actives',definition:'Reported Cash App accounts with at least one qualifying financial transaction during the monthly measurement period.',unit:'million accounts',caveat:'Quarter-end monthly readings rounded to whole millions. Cash App is a Block segment, not its Square seller business, and this is not a count of unique people.',observations:[{period:'Q4 2024 reporting point',value:57,source:source.block25},{period:'Q4 2025 reporting point',value:59,source:source.block25}]}],
  },
  monzo:{
    title:'Build a banking relationship around money already coming in and out',
    facts:[
      {title:'Focus on day-to-day use as a distinct goal',text:'Monzo’s report distinguishes active users from UK retail customers that use Monzo as their primary bank under an inbound or outbound payment-flow definition.',sources:[source.monzo26]},
      {title:'Track customers separately from the monthly active audience',text:'The FY 2026 report shows both group customer totals and monthly active users rising; the two measures capture different stages of adoption.',sources:[source.monzo26]},
    ],
    interpretation:'A customer can value one feature without moving routine payments. Usage depth depends on reliability and whether it is easy to understand and reverse a switch.',
    test:'Compare an optional bill-move checklist with existing guidance. Measure successful repeat bill payments, support contacts and retention after three months.',
    guardrail:'Track late or failed payments, confusion about account coverage and complaints about nudges. Keep enrollment and switching optional.',
    metrics:[{name:'Monthly active users',definition:'Monzo’s reported group monthly active user metric as presented in its annual report.',unit:'million users',caveat:'Rounded report figures. This is not the count of people who use Monzo as their primary bank.',observations:[{period:'Monzo FY 2025',value:8.3,source:source.monzo26},{period:'Monzo FY 2026',value:10.4,source:source.monzo26}]}],
  },
  revolut:{
    title:'Use loyalty to make an existing payment product worth returning to',
    facts:[
      {title:'Expand a rewards program across markets',text:'Revolut reported that adoption of its RevPoints loyalty program rose by the end of 2025 and reported presence in 36 markets.',sources:[source.revolut25]},
      {title:'Track group results separately from participation',text:'Revolut’s FY 2025 release describes group revenue across several product lines; it does not attribute group revenue growth to RevPoints.',sources:[source.revolut25]},
    ],
    interpretation:'An understandable reward may give customers another reason to pay with a product they already use. A larger program count can also reflect launches in new markets rather than stronger retention.',
    test:'Within markets where the same rules apply, compare a clearer reward explanation with the existing screen. Track redemption comprehension and repeat usage after controlling for reward cost.',
    guardrail:'Monitor unwanted spending, missed terms and complaints about redemptions. Do not treat enrolment as engagement or profitability.',
    metrics:[{name:'RevPoints adoption',definition:'Users reported by Revolut as having adopted RevPoints at the stated year-end checkpoints.',unit:'million users',caveat:'Company-reported and rounded. This is adoption, not the number of active redeemers. The program’s geographic coverage can change between periods.',observations:[{period:'Dec 2024 year-end',value:6.6,source:source.revolut25},{period:'Dec 2025 year-end',value:17,source:source.revolut25}]}],
  },
  angelone:{
    title:'Give an existing brokerage customer more than one way to build a routine',
    facts:[
      {title:'Expand beyond broking',text:'Angel One identified mutual funds, credit, wealth and asset management as growing businesses in its FY 2026 results.',sources:[source.angel26]},
      {title:'Separate the customer base from actual activity',text:'The company reports total client base separately from NSE active client measures and also reports unique SIP registrations.',sources:[source.angel25,source.angel26]},
    ],
    interpretation:'Someone who signs up for broking may also have a need for recurring investments. A larger total client base does not identify how many clients undertake a second activity or stay.',
    test:'For opted-in users already researching mutual funds, compare a clearer explanation of a recurring investment setup with the existing experience. Measure successful setup and the first three scheduled contributions separately.',
    guardrail:'Do not score success by trading frequency. Track failed payments, mistaken authorizations and support requests, and allow easy cancellation.',
    metrics:[{name:'Total client base at fourth-quarter reporting point',definition:'Angel One’s reported total client base at the fiscal year-end business update.',unit:'million clients',caveat:'Rounded figures. It is not the NSE active client count and does not measure participation in any specific product.',observations:[{period:'FY ended Mar 2025',value:31,source:source.angel25},{period:'FY ended Mar 2026',value:37.4,source:source.angel26}]}],
  },
  etsy:{
    title:'Help a buyer who knows the recipient but not the item',
    facts:[
      {title:'Organize discovery around gifting needs',text:'Etsy launched Gift Mode as a curated discovery hub that starts with the recipient and recommends items, rather than asking buyers for a specific product search.',sources:[source.etsyGift]},
      {title:'Use the Etsy marketplace figures for this comparison',text:'Etsy separately reported its own marketplace buyers and consolidated figures. The company’s consolidated comparison is affected by sale of Reverb.',sources:[source.etsy24,source.etsy25]},
    ],
    interpretation:'A gifting-specific entrance may make browsing easier if a buyer has a deadline and an incomplete idea. A search shortcut is only useful if it leads to an appropriate product that can arrive in time.',
    test:'Test a recipient-led entry point against plain search for gift-intent visits, measuring completed purchases with realistic delivery estimates and return rates.',
    guardrail:'Track late arrivals, cancellations and seller visibility across categories. Do not credit the feature with company-wide buyer growth without a comparison group.',
    metrics:[{name:'Etsy marketplace active buyers',definition:'Trailing-year active buyer count for the Etsy marketplace as reported at each year-end.',unit:'million buyers',caveat:'Rounded company observations for Etsy marketplace only. They exclude Depop and Reverb and do not isolate Gift Mode activity.',observations:[{period:'Dec 2024 year-end',value:89.6,source:source.etsy24},{period:'Dec 2025 year-end',value:86.5,source:source.etsy25}]}],
  },
  ebay:{
    title:'Make it easier to list an item without losing the facts buyers need',
    facts:[
      {title:'Turn a product photo into draft listing details',text:'eBay integrated its image-based listing assistance into a guided mobile seller flow. Trade reporting covered the release and attributed early efficiency claims to eBay.',sources:[source.ebayListing,source.ebayDC]},
      {title:'Keep marketplace transaction volume separate from listing behavior',text:'eBay reports marketplace gross merchandise volume, which is the value of paid transactions including specified charges, not the count of new listings.',sources:[source.ebay25]},
    ],
    interpretation:'Fewer manual steps may increase the number of people who finish a listing. Incorrect condition or compatibility details could undo that gain through disputes and returns.',
    test:'Compare time to a published, complete listing for mobile sellers randomized into two flows. Follow up on corrections, time to sale and item-not-as-described reports.',
    guardrail:'Require the seller to check generated details. Track defects and returns instead of optimizing listing count alone.',
    metrics:[{name:'Quarterly gross merchandise volume',definition:'Value of paid eBay marketplace transactions, including shipping and taxes, before adjustment for returns or cancellations.',unit:'USD billion',caveat:'Converted from USD million. This is as-reported GMV, not eBay revenue or listing-tool-attributed sales.',observations:[{period:'Q4 2024',value:19.32,source:source.ebay25},{period:'Q4 2025',value:21.237,source:source.ebay25}]}],
  },
  google:{
    title:'Help cloud customers move a model test into a supported workflow',
    facts:[
      {title:'Release production versions inside the cloud platform',text:'Google Cloud announced general availability of Gemini 2.5 Flash and Pro on Vertex AI, with different model options to fit different tasks.',sources:[source.vertex]},
      {title:'Separate the cloud segment from a single service',text:'Alphabet reports Google Cloud revenue as a segment line. The filing figures do not itemize Vertex AI or these Gemini versions.',sources:[source.alphabet25]},
    ],
    interpretation:'A supported model release can make it easier for a company to deploy a prototype, but data controls, latency, and cost under load are separate hurdles.',
    test:'Measure how often an eligible team completes a pre-production evaluation and then reaches a stable launch over eight weeks, comparing guided and existing setup flows.',
    guardrail:'Track quality on held-out tasks, cost per accepted result, latency and availability. Do not count test calls as production adoption.',
    metrics:[{name:'Google Cloud segment revenue',definition:'Alphabet’s reported Google Cloud revenue from contracts with customers.',unit:'USD billion',caveat:'Converted from USD million. This is a segment measure and does not isolate Google Cloud Platform, Workspace or Vertex AI revenue.',observations:[{period:'Calendar 2024',value:43.229,source:source.alphabet25},{period:'Calendar 2025',value:58.705,source:source.alphabet25}]}],
  },
  microsoft:{
    title:'Make company controls part of building with multiple models',
    facts:[
      {title:'Put enterprise controls in the build environment',text:'Microsoft’s annual report describes Foundry as an environment that brings models, knowledge, tools and enterprise controls together.',sources:[source.msft26]},
      {title:'Cloud revenue spans products and reporting segments',text:'Microsoft’s cloud revenue metric includes Azure and other cloud services, Microsoft 365 Commercial cloud, Dynamics 365 and the commercial portion of LinkedIn.',sources:[source.msftMetrics]},
    ],
    interpretation:'A shared environment can shorten integration work. Its value depends on whether teams can compare models and manage access without creating a new approval bottleneck.',
    test:'Time how long eligible teams take to reach their first approved evaluation using a project template versus existing documentation. Track whether monitoring is active after deployment.',
    guardrail:'Require the same policy checks for both groups. Monitor unexpected data access and regressions, and do not attribute the cloud total to Foundry.',
    metrics:[{name:'Microsoft Cloud revenue',definition:'Microsoft’s company-defined commercial cloud revenue metric across named services.',unit:'USD billion',caveat:'Reported to one decimal place. This is wider than Azure and has a different definition from peers’ financial reporting segments.',observations:[{period:'FY ended Jun 2025',value:168.9,source:source.msftMetrics},{period:'FY ended Jun 2026',value:214.4,source:source.msftMetrics}]}],
  },
  salesforce:{
    title:'Distinguish an automation deal from useful work in production',
    facts:[
      {title:'Report deals and production accounts as different milestones',text:'Salesforce’s FY 2026 release reported both Agentforce deals closed since launch and a separate change in accounts using Agentforce in production.',sources:[source.salesforce26]},
      {title:'Interpret combined platform figures with their scope',text:'The company included Informatica Cloud in its reported Agentforce and Data 360 combined ARR figure. That combined figure is not Agentforce-only ARR.',sources:[source.salesforce26]},
    ],
    interpretation:'Signing a deal or turning on an agent does not say whether it reliably completes a useful customer operation. Time to approved, repeatable use is a different milestone.',
    test:'Compare deployment support on a single low-risk service workflow. Track days to the first approved production outcome and the share with correct repeat outcomes at 30 days.',
    guardrail:'Review errors and human escalations. Never treat system actions performed or contracts signed as proof of correct completion.',
    metrics:[{name:'Annual total revenue',definition:'Salesforce’s reported total consolidated revenue across its fiscal year.',unit:'USD billion',caveat:'Converted from USD million. Acquisition and other product revenues are included as reported; this is not an Agentforce metric.',observations:[{period:'FY ended Jan 2025',value:37.895,source:source.salesforce26},{period:'FY ended Jan 2026',value:41.525,source:source.salesforce26}]}],
  },
  zoom:{
    title:'Bring everyday phone work into the place teams already collaborate',
    facts:[
      {title:'Support calls and shared phone workflows in Zoom Workplace',text:'Zoom’s technical library documents calls, voicemail, shared lines and messaging inside the app’s Phone tab.',sources:[source.zoomPhone]},
      {title:'Do not use total revenue as a phone adoption metric',text:'Zoom reports consolidated revenue and enterprise and online revenue measures. The consolidated figure does not isolate Zoom Phone.',sources:[source.zoom26]},
    ],
    interpretation:'Using a common app can reduce the time spent switching context. It matters whether the new workflow handles routing, missed calls and handoffs at least as reliably as the old one.',
    test:'Compare time from missed shared-line call to follow-up at otherwise similar offices before and after a staged rollout. Track adoption only among trained users with the same workflows.',
    guardrail:'Monitor missed calls, escalation failures and user corrections. Check permissions and consent before enabling recording or automated call summaries.',
    metrics:[{name:'Annual total revenue',definition:'Consolidated revenue for Zoom’s disclosed fiscal year.',unit:'USD billion',caveat:'Converted from USD thousands and rounded. Company-wide revenue is not Zoom Phone sales or use.',observations:[{period:'FY ended Jan 2025',value:4.665,source:source.zoom26},{period:'FY ended Jan 2026',value:4.869,source:source.zoom26}]}],
  },
  atlassian:{
    title:'Separate cloud migration from steady use of cloud workflows',
    facts:[
      {title:'Cloud and Data Center are different deployment options',text:'Atlassian’s filing describes its hosted Cloud offering and on-premises Data Center offering, and describes the Data Center phase-out plan.',sources:[source.atlassian26]},
      {title:'Do not treat adoption-cohort differences as an experiment',text:'Atlassian reported differences in Jira and Confluence activity between Rovo adopters and non-adopters. These are reported cohort comparisons, not randomized findings.',sources:[source.atlassianLetter]},
    ],
    interpretation:'Moving a workload can raise cloud revenue before users find extra value in cloud features. Teams choosing to adopt Rovo may already differ in their tool use.',
    test:'After migration, compare whether matched teams complete an agreed workflow with and without a trial of a cloud-only feature. Record baseline activity and exclude the migration week from the treatment window.',
    guardrail:'Watch data access, missing history, failed automations and rework. Do not count licenses migrated as evidence of engaged users.',
    metrics:[{name:'Annual cloud deployment revenue',definition:'Revenue reported for Atlassian’s Cloud deployment option.',unit:'USD billion',caveat:'Converted from USD thousands and rounded. Does not measure Jira only, Rovo sales or migration successes.',observations:[{period:'FY ended Jun 2025',value:3.447,source:source.atlassian26},{period:'FY ended Jun 2026',value:4.411,source:source.atlassian26}]}],
  },
  figma:{
    title:'Help teams move from a design to a prototype they can still edit',
    facts:[
      {title:'Report how design and prototyping users overlap',text:'Figma reported that more than 80% of weekly active Figma Make users on Full seats also used Figma Design in Q4 2025. The reported overlap is limited to that subgroup.',sources:[source.figma25]},
      {title:'Use company revenue as context, not as a measure of Make',text:'Figma reports total revenue and product engagement separately. Its financial release does not give standalone revenue for Figma Make.',sources:[source.figma25]},
    ],
    interpretation:'A prototype can be useful sooner when it starts from existing design work. Overlap does not prove a shorter handoff or that someone new joined the product.',
    test:'Compare time from approved design to a prototype reviewed by engineering for similar projects. Include changes required after review and whether the next teammate can edit it.',
    guardrail:'Track inaccessible prototypes and invalid assumptions about source files. Do not count a generated first draft as a completed project.',
    metrics:[{name:'Annual total revenue',definition:'Figma’s consolidated annual revenue from its disclosed income statement.',unit:'USD billion',caveat:'Converted from USD thousands and rounded. This does not isolate Design, Make, or any type of user seat.',observations:[{period:'Calendar 2024',value:0.749,source:source.figma25},{period:'Calendar 2025',value:1.056,source:source.figma25}]}],
  },
};

export function researchCase(slug: string) {
  return Object.hasOwn(companyResearch,slug) ? companyResearch[slug] : undefined;
}

export function formatObservation(value: number, unit: string) {
  const format = new Intl.NumberFormat('en-US',{maximumFractionDigits:3});
  return `${format.format(value)}${unit === '%' ? '%' : ` ${unit}`}`;
}
