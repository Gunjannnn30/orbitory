'use client';

import { useId, useState } from 'react';

export function FunnelCalculator() {
  const prefix = useId();
  const [starts, setStarts] = useState('1000');
  const [verified, setVerified] = useState('720');
  const [funded, setFunded] = useState('420');
  const fields = [
    { name: 'Applications started', value: starts, set: setStarts },
    { name: 'Accounts verified', value: verified, set: setVerified },
    { name: 'First deposit', value: funded, set: setFunded },
  ];
  const values = fields.map(f => /^\d+$/.test(f.value) ? Number(f.value) : NaN);
  const [s = NaN, v = NaN, f = NaN] = values;
  const valid = values.every(n => Number.isSafeInteger(n) && n >= 0) && s > 0 && v <= s && f <= v;
  const ratio = (n: number, d: number) => d > 0 ? `${(100 * n / d).toFixed(1)}%` : 'Not defined';
  return (
    <section className="rounded-xl border border-primary/30 bg-primary/5 p-5" aria-labelledby={`${prefix}-title`}>
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Illustrative scenario · not company data</p>
      <h3 id={`${prefix}-title`} className="mt-2 font-display text-xl font-semibold">Brokerage onboarding funnel</h3>
      <p className="mt-1 text-sm text-muted-foreground">Try a fictional cohort. Use counts from the same cohort and observation window.</p>
      <div className="my-4 grid gap-3 sm:grid-cols-3">{fields.map((field, i) => (
        <label className="block text-sm" key={field.name} htmlFor={`${prefix}-${i}`}>
          <span className="mb-2 block">{field.name}</span>
          <input className="w-full rounded-lg border border-input bg-background px-3 py-2 tabular-nums" id={`${prefix}-${i}`} type="text" inputMode="numeric" maxLength={15} value={field.value} onChange={e => field.set(e.target.value)} />
        </label>
      ))}</div>
      <div className="space-y-3" aria-live="polite">
        {valid ? fields.map((field, i) => <div key={field.name}>
          <div className="flex justify-between text-sm"><span>{field.name}</span><span className="tabular-nums">{(values[i] ?? 0).toLocaleString()} · {ratio(values[i] ?? 0, s)}</span></div>
          <div className="mt-1 h-2 rounded bg-muted" aria-hidden><div className="h-2 rounded bg-primary" style={{ width: ratio(values[i] ?? 0, s) }} /></div>
        </div>) : <p role="status" className="text-sm text-muted-foreground">Use whole, nonnegative counts. Starts must be above zero and each next step cannot exceed the previous one.</p>}
        {valid && <p className="text-sm text-muted-foreground">Verification completion: <strong>{ratio(v, s)}</strong>. Verified-to-first-deposit conversion: <strong>{ratio(f, v)}</strong>.</p>}
      </div>
    </section>
  );
}
