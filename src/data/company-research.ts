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
};

export function researchCase(slug: string) {
  return Object.hasOwn(companyResearch,slug) ? companyResearch[slug] : undefined;
}

export function formatObservation(value: number, unit: string) {
  const format = new Intl.NumberFormat('en-US',{maximumFractionDigits:3});
  return `${format.format(value)}${unit === '%' ? '%' : ` ${unit}`}`;
}
