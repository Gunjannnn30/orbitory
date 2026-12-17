export const caseSources = {
  philosophy: { name: 'Zerodha: Product and business philosophies', url: 'https://zerodha.com/about/philosophy/' },
  pricing: { name: 'Zerodha: Why it waived delivery brokerage', url: 'https://zerodha.com/z-connect/business-updates/big-savings-with-zero-brokerage' },
  update: { name: 'Zerodha: 15-year business update (September 2025)', url: 'https://zerodha.com/z-connect/business-updates/15-years-of-zerodha-the-risk-crystallises' },
  mtf: { name: 'Zerodha: MTF on Kite (June 2025)', url: 'https://zerodha.com/z-connect/updates/mtf-on-kite-just-got-better' },
} as const;
export type Citation = keyof typeof caseSources;
export const retrieved = '2026-12-17';

export const zerodha = {
  summary: 'A bootstrapped Indian brokerage for self-directed investors and traders.',
  origin: 'Zerodha started in 2010 to lower barriers for self-directed investors and traders. It says it grew through word of mouth rather than paid advertising and has no external investors.',
  customer: 'Long-term investors want to buy and hold at low cost. Active traders need reliable execution and tools that help them act quickly. These jobs can overlap, but they should not be measured using the same engagement target.',
  economics: 'Zerodha waived brokerage on equity delivery in December 2015. In a later update it explained how options trading had supported the economics of free delivery. Its margin trading facility gives it another revenue stream. Free delivery brokerage does not mean every charge is zero.',
  positioning: 'To study this market, compare what each broker prioritizes for a first-time investor versus an active trader, and how the total cost changes for each journey. Check up-to-date fees directly before using them in a decision.',
  risks: 'In its September 2025 update, Zerodha reported brokerage revenue about 40% lower year over year in the quarter ended June 2025. It pointed to a mix of regulation and weaker market activity. This is a reported historical outcome, not a forecast or proof that any one change caused the decline.',
  lesson: 'Model the dependency behind a subsidy. If one customer segment pays for a free product used by another, test how changes in volume, revenue per transaction, or regulation affect the economics before committing to the same approach.',
  milestones: [
    { period: '2010', title: 'Founded', text: 'Started as a low-cost brokerage for self-directed customers.', source: 'philosophy' },
    { period: '2014', title: 'Varsity launched', text: 'Made financial education available without requiring a brokerage account.', source: 'philosophy' },
    { period: 'Dec 2015', title: 'Zero brokerage on equity delivery', text: 'Changed the pricing of long-term equity investing.', source: 'pricing' },
    { period: 'Jun 2025', title: 'Brokerage revenue declined', text: 'Zerodha reported a roughly 40% year-over-year decline for the quarter.', source: 'update' },
  ] satisfies { period: string; title: string; text: string; source: Citation }[],
};

type ResearchMetric = { name: string; definition: string; formula: string; caveat: string };
export const brokerageMetricTree: { stage: string; metrics: ResearchMetric[] }[] = [
  { stage: 'Acquisition & activation', metrics: [
    { name: 'New signups', definition: 'Distinct eligible users who complete the signup event in the period.', formula: 'Count of unique eligible signup events by user in the reporting period', caveat: 'Deduplicate by account or user; define whether signup means application start or account creation.' },
    { name: 'Onboarding completion', definition: 'Share of eligible applicants who complete verification in the cohort window.', formula: 'Verified applications / eligible starts × 100', caveat: 'Use the same cohort and window for both counts; exclude test and duplicate accounts.' },
    { name: 'Time to completion', definition: 'Typical elapsed time between application start and verification.', formula: 'Median of verified time − start time', caveat: 'Show p90 alongside the median and report how many applications never finished.' },
    { name: 'Step drop-off', definition: 'Share of users who reach a step but do not advance within the window.', formula: '(Step entrants − users advancing) / step entrants × 100', caveat: 'Use the same window for all users and separate ineligible applicants.' },
  ] },
  { stage: 'Engagement & retention', metrics: [
    { name: 'Recommendation CTR', definition: 'How often a visible, eligible recommendation is clicked.', formula: 'Clicked recommendation impressions / eligible impressions × 100', caveat: 'Deduplicate within an impression. CTR alone does not measure suitability.' },
    { name: 'Recommendation conversion', definition: 'Share of exposed users who complete the predefined intended action.', formula: 'Unique converters / unique exposed users × 100', caveat: 'Define the action and attribution window. This is not incremental lift.' },
    { name: 'Cohort retention', definition: 'Share of an activated cohort returning to a meaningful activity in a later window.', formula: 'Returning cohort members / originally activated cohort × 100', caveat: 'Define activity separately for investors and traders. Do not treat more trading as inherently better.' },
    { name: 'Educational engagement', definition: 'Share of learners who complete a selected learning unit.', formula: 'Unique lesson completers / unique lesson starters × 100', caveat: 'A completion is not proof that the learner understood the material.' },
  ] },
  { stage: 'Customer experience', metrics: [
    { name: 'Support resolution time', definition: 'Elapsed time from a support ticket opening to its final resolution.', formula: 'Median of final resolved time − opened time', caveat: 'Separate business hours, issue severity and reopened tickets; show unresolved backlog too.' },
    { name: 'Customer satisfaction (CSAT)', definition: 'Share of valid survey responses rating the interaction positively.', formula: 'Positive responses / valid responses × 100', caveat: 'Record the rating threshold and response rate; nonresponse can bias the estimate.' },
  ] },
];

export const marginBook = [
  { period: 'Jun 2025 update', crore: 3000, source: 'mtf' },
  { period: 'Sep 2025 update', crore: 5000, source: 'update' },
] satisfies { period: string; crore: number; source: Citation }[];
