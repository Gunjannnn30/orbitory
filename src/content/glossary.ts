/**
 * Plain-language glossary rendered on first mention inside stories and inside
 * each PDF dossier's metrics & terms appendix.
 */
export const TERM_GLOSSARY: Array<{ term: string; short: string; definition: string }> = [
  {
    term: "GOV / GMV / GTV",
    short: "Total order value",
    definition:
      "Gross Order Value (GOV), Gross Merchandise Value (GMV), or Gross Transaction Value (GTV) is the total value of customer orders placed through a platform before deducting the platform's own share. Platforms report different inclusions (such as taxes, tips, or discounts), so two companies' totals are not strictly identical.",
  },
  {
    term: "Revenue",
    short: "Money the platform keeps",
    definition:
      "Accounting revenue recorded by the company itself — commissions, delivery fees, ad fees, subscriptions, or B2B goods sold — depending on whether it acts as an agent or principal.",
  },
  {
    term: "Take rate",
    short: "Revenue ÷ GOV",
    definition:
      "The percentage of total order value that becomes platform revenue. A 20% take rate means INR 20 or $20 of revenue on a 100 order.",
  },
  {
    term: "Contribution margin",
    short: "Profit per order before overhead",
    definition:
      "Revenue earned from an order minus direct variable costs to fulfill it (courier payouts, payment processing, discounts, support). It shows whether each extra order helps cover fixed corporate expenses.",
  },
  {
    term: "Adjusted EBITDA",
    short: "Operating cash proxy",
    definition:
      "A non-GAAP / management-defined measure of operating profit before interest, taxes, depreciation, amortization, and selected items like stock-based compensation. Useful for tracking direction over time, but definitions vary by company.",
  },
  {
    term: "Three-sided marketplace",
    short: "Customers · Merchants · Couriers",
    definition:
      "A platform that must balance three separate groups at the same time: hungry customers, restaurants/stores supplying goods, and couriers delivering orders. Shortages on any one side break the experience for the other two.",
  },
  {
    term: "Dark store",
    short: "Mini-warehouse for fast delivery",
    definition:
      "A small neighborhood warehouse closed to walk-in shoppers, stocked with fast-moving groceries and essentials so pickers can pack bags in minutes for rapid delivery.",
  },
  {
    term: "Quick commerce",
    short: "10–30 minute delivery",
    definition:
      "Ultra-fast delivery of groceries, everyday essentials, and small retail items from local dark stores rather than central warehouses.",
  },
  {
    term: "AOV",
    short: "Average Order Value",
    definition:
      "Total order value divided by the number of completed orders. Higher AOV helps fixed per-order delivery costs represent a smaller share of the basket.",
  },
  {
    term: "CAC",
    short: "Customer Acquisition Cost",
    definition:
      "Average marketing, discount, and sales spend required to bring in one new ordering customer. Delivery apps rarely disclose exact CAC separately.",
  },
  {
    term: "LTV",
    short: "Lifetime Value",
    definition:
      "Total contribution profit a company expects to earn from a customer over the entire period they keep ordering.",
  },
  {
    term: "Cohort retention",
    short: "Repeat ordering over time",
    definition:
      "The percentage of customers who placed their first order in a given month and are still ordering months later.",
  },
  {
    term: "Marketplace flywheel",
    short: "Self-reinforcing loop",
    definition:
      "More customers attract more restaurants; better selection attracts more customers; denser orders lower wait times and courier idle time, improving reliability and lowering cost per drop.",
  },
  {
    term: "NOV",
    short: "Net Order Value",
    definition:
      "A metric used by Eternal (Zomato's parent) starting in FY25 reporting that adjusts GOV for discounts funded directly by restaurants or platforms to show net checkout value.",
  },
];
