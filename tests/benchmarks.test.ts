import { describe, expect, it } from 'vitest';
import { formatActiveClients, nseActiveClients, nseComparisonRows } from '@/data/benchmarks';

describe('same-period NSE benchmark', () => {
  it('requires two distinct covered members', () => {
    expect(nseComparisonRows(['groww', 'groww', 'paypal'])).toEqual([]);
    expect(nseComparisonRows(['spotify', 'stripe'])).toEqual([]);
  });
  it('does not assign figures to uncovered companies', () => {
    const rows = nseComparisonRows(['spotify', 'zerodha', 'groww']);
    expect(rows.map(r=>r.slug)).toEqual(['groww','zerodha']);
    expect(rows.map(r=>r.count)).toEqual([13848400,6774567]);
  });
  it('renders the reported counts and preserves the dated source', () => {
    expect(formatActiveClients(nseActiveClients.exchangeTotal)).toBe('4,68,80,845');
    expect(nseActiveClients.sourceSheet).toContain('301126');
    expect(nseActiveClients.window).toBe('1 December 2025 to 30 November 2026');
  });
});
