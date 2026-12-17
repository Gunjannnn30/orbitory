import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { comparisonRows, comparisonReference, selectedDossiers, validCompanySlugs } from '@/server/compare';
import { SaveResearch } from '@/components/save-research';

export const dynamic = 'force-dynamic';

export default async function ComparePage({ searchParams }: { searchParams: Promise<{slug?: string[] | string}> }) {
  const provided = (await searchParams).slug;
  const slugs = validCompanySlugs(Array.isArray(provided) ? provided : [provided ?? '']) ?? [];
  const options = await prisma.company.findMany({ orderBy: { name: 'asc' }, select: { name: true, slug: true } });
  const companies = slugs.length < 2 ? [] : (await selectedDossiers(slugs)) ?? [];
  const csv = new URLSearchParams(slugs.map(slug => ['slug',slug])).toString();
  return <div className="space-y-5">
    <header><p className="text-xs uppercase tracking-widest text-primary">Battlefield</p><h1 className="mt-2 font-display text-3xl font-semibold">Compare companies</h1><p className="mt-2 text-muted-foreground">Put two to five company dossiers side by side. No composite scores.</p></header>
    <form action="/compare" method="get" className="rounded-xl border border-border bg-card p-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{[0,1,2,3,4].map(i => <label key={i} className="min-w-0 text-sm">Company {i + 1}{i >= 2 && <span className="text-muted-foreground"> · optional</span>}<select key={slugs[i]} name="slug" required={i < 2} className="mt-2 block w-full max-w-full rounded-lg border border-input bg-background px-3 py-2" defaultValue={slugs[i] ?? ''}><option value="">Choose a company</option>{options.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>)}</div>
      <div className="mt-4 flex flex-wrap items-center gap-4"><button className="rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground" type="submit">Show comparison</button><Link className="text-sm text-primary underline" href="/compare">Clear</Link></div>
    </form>
    {companies.length < 2 ? <p className="text-sm text-muted-foreground">{provided ? 'Select at least two different companies with published dossiers.' : 'Select two or more companies to open the comparison.'}</p> : <>
      <div className="flex flex-wrap items-center gap-3"><a className="text-sm text-primary underline" href={`/api/compare/download?${csv}`}>Download comparison PDF</a><SaveResearch key={csv} endpoint="/api/compare" label="Save comparison" payload={{companySlugs:slugs, name:companies.map(c=>c.name).join(' vs ').slice(0,120)}} /></div>
      <div className="overflow-x-auto rounded-xl border border-border bg-card" tabIndex={0} aria-label="Scrollable comparison table">
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm"><caption className="sr-only">Company research side by side</caption><thead className="bg-muted/70"><tr><th scope="col" className="p-3">Attribute</th>{companies.map(c => <th scope="col" key={c.id} className="min-w-32 p-3"><Link className="text-primary underline" href={`/companies/${c.slug}`}>{c.name}</Link></th>)}</tr></thead><tbody>
          {comparisonRows.map(([label, read]) => <tr className="border-t border-border" key={label}><th scope="row" className="p-3 align-top font-semibold">{label}</th>{companies.map(c => <td className="p-3 align-top text-muted-foreground" key={c.id}>{read(c)}</td>)}</tr>)}
          <tr className="border-t border-border"><th scope="row" className="p-3 align-top">Research sources</th>{companies.map(c => <td key={c.id} className="p-3 align-top"><Link className="text-primary underline" href={`/companies/${c.slug}`}>View dossier</Link>{comparisonReference(c) && <a className="mt-2 block text-primary underline" href={comparisonReference(c)!.url} target="_blank" rel="noreferrer">{comparisonReference(c)!.name}</a>}</td>)}</tr>
        </tbody></table>
      </div>
      <section className="rounded-xl border border-border bg-card p-5"><h2 className="font-semibold">Metric comparability</h2><p className="mt-2 text-sm text-muted-foreground">This table does not rank metrics across companies. Definitions, periods and units must align before numbers can be benchmarked.</p></section>
    </>}
  </div>;
}
