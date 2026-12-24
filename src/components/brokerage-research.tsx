import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { brokerageMetricTree, caseSources, marginBook, retrieved, zerodha, type Citation } from '@/data/zerodha-research';
import { FunnelCalculator } from '@/components/funnel-calculator';

export function Evidence({ cite }: { cite: Citation }) {
  const source = caseSources[cite];
  return (
    <a
      className="inline-flex items-center gap-1 text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-current"
      href={source.url}
      rel="noreferrer"
      target="_blank"
    >
      <span>{source.name}</span>
      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden />
    </a>
  );
}

export function ResearchNote({ title, text, category, cites = [] }: { title: string; text: string; category: string; cites?: Citation[] }) {
  return <article className="rounded-xl border border-border bg-card p-5">
    <p className="text-xs uppercase tracking-wider text-primary">{category}</p>
    <h3 className="mt-2 font-display text-lg font-semibold">{title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
    {cites.length > 0 && <ul className="mt-3 space-y-1">{cites.map(c => <li key={c}><Evidence cite={c} /></li>)}</ul>}
  </article>;
}

export function BrokerageResearch() {
  return <div className="space-y-4">
    <section className="rounded-xl border border-border bg-card p-5">
      <p className="text-xs uppercase tracking-wider text-primary">Company reported · historical data</p>
      <h3 className="mt-2 font-display text-xl font-semibold">Margin trading facility book</h3>
      <p className="my-3 text-sm text-muted-foreground">Two rounded disclosures, not a continuous series. The book size is not revenue, margin, or customer profit.</p>
      <div className="space-y-4">{marginBook.map(m => <div key={m.period}>
        <div className="mb-1 flex flex-wrap justify-between gap-x-4 text-sm"><span>{m.period}</span><strong>~₹{m.crore.toLocaleString('en-IN')} crore</strong></div>
        <div className="mb-1 h-2 rounded-full bg-muted" aria-hidden><div className="h-2 rounded-full bg-cyan-500" style={{width:`${m.crore / 50}%`}} /></div><Evidence cite={m.source} />
      </div>)}</div>
      <p className="mt-4 text-xs text-muted-foreground">Source retrieval: {retrieved}.</p>
    </section>
    <FunnelCalculator />
    {brokerageMetricTree.map(branch => <section key={branch.stage} className="space-y-3">
      <h3 className="font-display text-lg font-semibold">{branch.stage}</h3>
      <div className="grid gap-3 md:grid-cols-2">{branch.metrics.map(m => <article key={m.name} className="space-y-2 rounded-xl border border-border bg-card p-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Definition only · company value unavailable</p>
        <h4 className="font-semibold">{m.name}</h4><p className="text-sm text-muted-foreground">{m.definition}</p>
        <p className="text-sm"><strong>Formula:</strong> {m.formula}</p><p className="text-sm text-muted-foreground">{m.caveat}</p>
      </article>)}</div>
    </section>)}
  </div>;
}

export function ZerodhaLesson() {
  return <>
    <ResearchNote title="Stress-test the subsidy" text={zerodha.lesson} category="PM lesson · interpretation" cites={['pricing', 'update']} />
    <Link href="/companies/zerodha" className="inline-block text-sm text-primary underline underline-offset-4">Open the Zerodha case study</Link>
  </>;
}
