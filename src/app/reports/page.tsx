import Link from 'next/link';
import { Download } from 'lucide-react';
import { SaveResearch } from '@/components/save-research';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function ReportsPage({ searchParams }: { searchParams: Promise<{ company?: string }> }) {
  const query = await searchParams;
  const companies = await prisma.company.findMany({ orderBy: { name: 'asc' }, select: { id: true, slug: true, name: true, researchStatus: true } });
  const selected = companies.find(c => c.slug === query.company) ?? companies.find(c => c.slug === 'zerodha') ?? companies[0];
  return <div className="max-w-4xl space-y-5">
    <header><p className="text-xs uppercase tracking-widest text-primary">Take your research with you</p><h1 className="mt-2 font-display text-3xl font-semibold">Research Reports</h1><p className="mt-2 text-muted-foreground">Download the latest research, or save a dated PDF privately in your account. Source coverage varies by company.</p></header>
    {!selected ? <p className="text-muted-foreground">There are no companies to export yet.</p> : <div className="space-y-4">
      <form className="flex flex-wrap items-end gap-3 rounded-xl border border-border bg-card p-5" action="/reports" method="get">
        <label className="min-w-0 grow text-sm">Company<select name="company" defaultValue={selected.slug} className="mt-2 block w-full rounded-lg border border-input bg-background px-3 py-2">{companies.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
        <button type="submit" className="rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground">Choose company</button>
      </form>
      <p className="text-sm">Exporting <strong>{selected.name}</strong> · <Link className="text-primary underline underline-offset-4" href={`/companies/${selected.slug}`}>Open dossier</Link></p>
      <div className="grid gap-3 sm:grid-cols-2">{([['company-intelligence', 'Company dossier', 'Origin, products, decisions, competitors, metrics and sources.'], ['pm-metrics', 'PM metrics report', 'Definitions, reported observations, formulas and caveats.']] as const).map(([type,title,text]) => <section key={type} className="space-y-3 rounded-xl border border-border bg-card p-5"><h2 className="font-semibold">{title}</h2><p className="text-sm text-muted-foreground">{text}</p><a className="inline-flex items-center gap-2 text-sm text-primary underline underline-offset-4" href={`/api/reports/download/${selected.slug}/${type}`}><Download className="h-4 w-4" /> Download {title.toLowerCase()}</a><SaveResearch key={`${selected.slug}-${type}`} endpoint="/api/reports" label="Save private PDF snapshot" payload={{companyId:selected.id,type:type === 'pm-metrics' ? 'PM_METRICS' : 'COMPANY_INTELLIGENCE'}} /></section>)}</div>
    </div>}
  </div>;
}
