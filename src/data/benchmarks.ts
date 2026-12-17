export const nseActiveClients = {
  title: 'NSE active brokerage clients',
  cohort: 'Four Indian NSE trading members in the Orbitory catalogue',
  period: '30 November 2026',
  window: '1 December 2025 to 30 November 2026',
  definition: 'Clients who traded at least once on NSE during the previous year in any of the cash, currency derivatives, equity derivatives or commodity segments, per the same exchange report.',
  sourceTitle: 'National Stock Exchange of India: Report 1C for 2026–27',
  sourceUrl: 'https://nsearchives.nseindia.com/miscellaneous/ArbitrationReports/isc_report1C_2627.xls',
  sourceSheet: 'isc_report1C_2627_301126',
  checkedOn: '17 December 2026 (UTC)',
  exchangeTotal: 46880845,
  note: 'Counts cover the named NSE member, not its parent group, demat accounts, customers on other exchanges or how frequently someone traded. One person may use more than one broker. Scale alone does not measure product quality, satisfaction or financial performance.',
  sourceNote: 'The exchange replaces this workbook as it publishes newer reports. Orbitory records the four values from the named November worksheet, not whichever month the link shows today.',
  rows: [
    {slug:'groww', name:'Groww', member:'Groww Invest Tech Private Limited', count:13848400},
    {slug:'angelone', name:'Angel One', member:'Angel One Limited', count:6998213},
    {slug:'zerodha', name:'Zerodha', member:'Zerodha Broking Limited', count:6774567},
    {slug:'upstox', name:'Upstox', member:'Upstox Securities Private Limited', count:1821432},
  ],
} as const;

export function nseComparisonRows(slugs: readonly string[]) {
  const requested = new Set(slugs);
  const rows = nseActiveClients.rows.filter(row => requested.has(row.slug));
  return rows.length >= 2 ? rows : [];
}

export function formatActiveClients(count: number) {
  return new Intl.NumberFormat('en-IN').format(count);
}
