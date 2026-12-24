/**
 * Canonical PM metric definitions used to enrich database rows that were seeded
 * without descriptions or formulas, and to populate the PM Metrics Lab library
 * with clear beginner-friendly explanations.
 */
export type MetricReference = {
  slug: string;
  name: string;
  category: string;
  unit: string;
  definition: string;
  formula: string;
  interpretation: string;
  limitations: string;
};

export const METRIC_LIBRARY: MetricReference[] = [
  {
    slug: "new-accounts-opened",
    name: "New accounts opened",
    category: "acquisition",
    unit: "accounts",
    definition:
      "Total number of new customer accounts created during a reporting period.",
    formula: "Count of distinct accounts created within the period",
    interpretation:
      "Measures top-of-funnel growth and demand. Always pair it with activation and retention so signup spikes are not mistaken for durable adoption.",
    limitations:
      "Includes duplicate or dormant accounts unless filtered to verified, unique users.",
  },
  {
    slug: "account-verification-completion",
    name: "Account verification completion",
    category: "activation",
    unit: "%",
    definition:
      "Share of started accounts that finish identity or KYC verification and become eligible to use the core product.",
    formula: "Verified accounts ÷ accounts started in cohort × 100",
    interpretation:
      "Signals onboarding friction. Drops often reveal unclear instructions, slow document checks, or unnecessary form steps.",
    limitations:
      "Use the same signup cohort and completion window in both numerator and denominator.",
  },
  {
    slug: "monthly-active-clients",
    name: "Monthly active clients",
    category: "engagement",
    unit: "clients",
    definition:
      "Number of unique customers who completed at least one meaningful product action during a calendar month.",
    formula: "Count of distinct clients with ≥1 qualifying action in the month",
    interpretation:
      "Core reach metric for recurring products. Compare how each company defines 'active' before benchmarking across firms.",
    limitations:
      "Exchange definitions (like NSE active clients) use a trailing 12-month window and differ from monthly app logins.",
  },
  {
    slug: "conversion-rate",
    name: "Conversion rate",
    category: "acquisition",
    unit: "%",
    definition:
      "Percentage of eligible opportunities that complete a target action (such as signup, upgrade, or purchase).",
    formula: "Successful conversions ÷ eligible opportunities × 100",
    interpretation:
      "Shows how effectively a funnel step turns intent into action. Track by traffic source and device type.",
    limitations:
      "Changing the denominator (all visitors vs. qualified visitors) dramatically changes the percentage.",
  },
  {
    slug: "cohort-retention",
    name: "Cohort retention rate",
    category: "retention",
    unit: "%",
    definition:
      "Percentage of users who started in a given time period (a cohort) and returned for meaningful activity in a later period.",
    formula: "Retained users from cohort ÷ original cohort size × 100",
    interpretation:
      "The strongest early indicator of product-market fit. Flattening retention curves suggest lasting value.",
    limitations:
      "Must define 'meaningful activity' to fit the product cadence — weekly for a work tool, quarterly for travel.",
  },
  {
    slug: "churn-rate",
    name: "Churn rate",
    category: "retention",
    unit: "%",
    definition:
      "Percentage of customers or subscribers who cancel or stop returning during a specific period.",
    formula: "Users lost during period ÷ users at start of period × 100",
    interpretation:
      "Measures leakage. Even small monthly churn compounds quickly over a year.",
    limitations:
      "Logo churn counts every lost customer equally, while revenue churn weights larger accounts more heavily.",
  },
  {
    slug: "customer-acquisition-cost",
    name: "Customer acquisition cost (CAC)",
    category: "monetization",
    unit: "currency",
    definition:
      "Average sales and marketing spend required to acquire one new paying customer.",
    formula: "Total acquisition spend ÷ new customers acquired",
    interpretation:
      "Evaluates growth efficiency. Compare against customer lifetime value (LTV) and payback period.",
    limitations:
      "Results shift sharply depending on whether salaries, referral rewards, and organic signups are included.",
  },
  {
    slug: "monthly-recurring-revenue",
    name: "Monthly recurring revenue (MRR)",
    category: "monetization",
    unit: "currency",
    definition:
      "Predictable subscription or recurring revenue normalized to a single month.",
    formula: "Sum of all active monthly recurring charges (annual plans ÷ 12)",
    interpretation:
      "Core revenue pulse for SaaS and subscription businesses. Break it down into new, expansion, and churned MRR.",
    limitations:
      "Excludes one-time setup fees and non-recurring transaction spikes.",
  },
  {
    slug: "net-revenue-retention",
    name: "Net revenue retention (NRR)",
    category: "retention",
    unit: "%",
    definition:
      "Share of recurring revenue retained from an existing customer cohort after accounting for upgrades, downgrades, and churn.",
    formula: "(Starting MRR + expansion − contraction − churn) ÷ starting MRR × 100",
    interpretation:
      "Above 100% means existing customers expand faster than others leave, powering efficient compounding growth.",
    limitations:
      "High expansion from a few enterprise accounts can mask weak retention among smaller customers.",
  },
  {
    slug: "repeat-trading-rate",
    name: "Repeat activity rate",
    category: "retention",
    unit: "%",
    definition:
      "Share of customers who were active in a prior period and returned to transact again in the current period.",
    formula: "Customers active in both periods ÷ customers active in prior period × 100",
    interpretation:
      "Helpful for transaction and marketplace businesses where customers do not pay a fixed monthly subscription.",
    limitations:
      "Higher transaction frequency is not always better for customer outcomes (especially in investing products).",
  },
  {
    slug: "csat",
    name: "Customer satisfaction (CSAT)",
    category: "customer-experience",
    unit: "%",
    definition:
      "Share of survey respondents who rate a recent product flow or support interaction positively.",
    formula: "Positive responses ÷ total valid responses × 100",
    interpretation:
      "Quick pulse on specific touchpoints such as onboarding or ticket resolution.",
    limitations:
      "Vulnerable to non-response bias and depends on which scale values count as positive.",
  },
];

export const METRIC_BY_SLUG = new Map(METRIC_LIBRARY.map((m) => [m.slug, m]));
