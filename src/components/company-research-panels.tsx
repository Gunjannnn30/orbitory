import { checkedOn, formatObservation, researchCase } from '@/data/company-research';

type Study = NonNullable<ReturnType<typeof researchCase>>;
type Source = Study['facts'][number]['sources'][number];

function SourceLink({ source }: { source: Source }) {
  return <span className="block text-xs text-muted-foreground"><a className="text-sm text-primary underline decoration-primary/50 underline-offset-4" href={source.url} target="_blank" rel="noreferrer">{source.title}</a> · {source.kind}{source.date ? ` · ${source.date}` : ''}</span>;
}

export function CaseAnalysis({ study }: { study: Study }) {
  return <section className="space-y-4 rounded-xl border border-primary/25 bg-card p-5" aria-label="Case study">
    <div><p className="text-xs uppercase tracking-widest text-primary">Reviewed case · Sources checked {checkedOn}</p><h2 className="mt-2 font-display text-2xl font-semibold">{study.title}</h2></div>
    <div className="grid gap-3 md:grid-cols-2">{study.facts.map(fact=><article className="space-y-2 rounded-lg border border-border bg-background/30 p-4" key={fact.title}><p className="text-xs uppercase tracking-wider text-primary">Documented</p><h3 className="font-semibold">{fact.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{fact.text}</p><div>{fact.sources.map(s=><SourceLink key={s.url} source={s}/>)}</div></article>)}</div>
    <div className="grid gap-3 md:grid-cols-2"><article className="space-y-2 rounded-lg border border-border p-4"><p className="text-xs uppercase tracking-wider text-primary">PM interpretation</p><p className="text-sm leading-relaxed text-muted-foreground">{study.interpretation}</p></article><article className="space-y-2 rounded-lg border border-border p-4"><p className="text-xs uppercase tracking-wider text-primary">Test to run · Not measured here</p><p className="text-sm leading-relaxed text-muted-foreground">{study.test}</p><p className="text-sm"><strong>Guardrail:</strong> {study.guardrail}</p></article></div>
  </section>;
}

export function CaseMetrics({ study }: { study: Study }) {
  return <section className="space-y-4" aria-label="Historical reported metrics"><div><h3 className="font-display text-xl font-semibold">Historical reported metrics</h3><p className="mt-1 text-sm text-muted-foreground">These observations are company-reported. Suggested PM metrics appear separately without observed values.</p></div>
    {study.metrics.map(series=>{
      const max = series.unit === '%' ? 100 : Math.max(...series.observations.map(o=>o.value));
      return <article className="space-y-3 rounded-xl border border-border bg-card p-5" key={series.name}>
        <h4 className="font-semibold">{series.name}</h4><p className="text-sm text-muted-foreground">{series.definition}</p>
        <dl className="space-y-4">{series.observations.map(obs=><div key={obs.period}><div className="flex flex-wrap justify-between gap-x-3 text-sm"><dt>{obs.period}</dt><dd className="font-semibold tabular-nums">{formatObservation(obs.value,series.unit)}</dd></div><div aria-hidden="true" className="my-1 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{width:`${Math.max(0,Math.min(100,(obs.value / max)*100))}%`}}/></div><SourceLink source={obs.source}/></div>)}</dl>
        <p className="text-xs text-muted-foreground">Scale begins at zero. {series.caveat}</p>
      </article>;
    })}
  </section>;
}
