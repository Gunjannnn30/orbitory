import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { comparisonRows, comparisonReference, comparisonUrl, selectedDossiers, validCompanySlugs } from '@/server/compare';
import { SaveResearch } from '@/components/save-research';
import { CompareForm } from '@/components/compare-form';
import { formatActiveClients, nseActiveClients, nseComparisonRows } from '@/data/benchmarks';

export const dynamic = 'force-dynamic';

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string[] | string }>;
}) {
  const provided = (await searchParams).slug;
  const slugs = validCompanySlugs(Array.isArray(provided) ? provided : [provided ?? '']) ?? [];
  const options = await prisma.company.findMany({
    orderBy: { name: 'asc' },
    select: { name: true, slug: true },
  });
  const companies = slugs.length < 2 ? [] : (await selectedDossiers(slugs)) ?? [];
  const csv = new URLSearchParams(slugs.map((slug) => ['slug', slug])).toString();
  const benchmarkRows = nseComparisonRows(companies.map((c) => c.slug));
  const unmatched = companies.filter((c) => !benchmarkRows.some((r) => r.slug === c.slug));
  const preset = comparisonUrl(nseActiveClients.rows.map((r) => r.slug));

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Side-by-side comparison
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Compare companies</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Put two to five company dossiers side by side to contrast business models, markets, products, and research depth. Orbitory avoids composite scores so you can judge the evidence directly.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted-foreground">Quick example:</span>
        <Link
          href={preset}
          className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition hover:bg-primary/20"
        >
          Compare 4 Indian brokerages on NSE active clients
        </Link>
      </div>

      <CompareForm options={options} initialSlugs={slugs} />

      {companies.length < 2 ? (
        <div className="rounded-xl border border-border bg-card/60 p-8 text-center">
          <p className="text-sm text-muted-foreground">
            {provided
              ? 'Select at least two different companies with published dossiers to see their comparison.'
              : 'Choose two or more companies above and click Show comparison to open the side-by-side view.'}
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-start gap-3">
            <a
              className="inline-flex items-center rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm font-medium text-primary transition hover:bg-primary/20"
              href={`/api/compare/download?${csv}`}
            >
              Download comparison PDF
            </a>
            <SaveResearch
              key={csv}
              endpoint="/api/compare"
              label="Save comparison"
              payload={{
                companySlugs: slugs,
                name: companies
                  .map((c) => c.name)
                  .join(' vs ')
                  .slice(0, 120),
              }}
            />
          </div>

          <div
            className="overflow-x-auto rounded-xl border border-border bg-card"
            tabIndex={0}
            aria-label="Scrollable comparison table"
          >
            <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
              <caption className="sr-only">Company research side by side</caption>
              <thead className="bg-muted/70">
                <tr>
                  <th scope="col" className="p-3 font-semibold text-foreground">
                    Attribute
                  </th>
                  {companies.map((c) => (
                    <th scope="col" key={c.id} className="min-w-36 p-3 font-semibold">
                      <Link className="text-primary underline underline-offset-4" href={`/companies/${c.slug}`}>
                        {c.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map(([label, read]) => (
                  <tr className="border-t border-border" key={label}>
                    <th scope="row" className="p-3 align-top font-semibold text-foreground">
                      {label}
                    </th>
                    {companies.map((c) => (
                      <td className="p-3 align-top text-muted-foreground" key={c.id}>
                        {read(c)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-border">
                  <th scope="row" className="p-3 align-top font-semibold text-foreground">
                    Research sources
                  </th>
                  {companies.map((c) => {
                    const ref = comparisonReference(c);
                    return (
                      <td key={c.id} className="space-y-2 p-3 align-top">
                        <Link className="block text-primary underline underline-offset-4" href={`/companies/${c.slug}`}>
                          View dossier
                        </Link>
                        {ref && (
                          <a
                            className="block text-xs text-primary/90 underline underline-offset-4"
                            href={ref.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {ref.name}
                          </a>
                        )}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>

          {benchmarkRows.length ? (
            <section
              className="space-y-3 rounded-xl border border-primary/25 bg-card p-5"
              aria-label="Matched NSE benchmark"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Matched benchmark · {nseActiveClients.period}
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold">{nseActiveClients.title}</h2>
              </div>
              <p className="text-sm text-muted-foreground">
                {nseActiveClients.cohort}. {nseActiveClients.definition}
              </p>
              <p className="text-xs text-muted-foreground">
                Trade window: {nseActiveClients.window}. The exchange reported{' '}
                {formatActiveClients(nseActiveClients.exchangeTotal)} active clients across all brokers.
              </p>
              <dl className="divide-y divide-border">
                {benchmarkRows.map((row) => (
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2" key={row.slug}>
                    <dt>
                      <span className="text-sm font-semibold">{row.name}</span>
                      <span className="block text-xs text-muted-foreground">{row.member}</span>
                    </dt>
                    <dd className="text-sm font-medium tabular-nums">{formatActiveClients(row.count)}</dd>
                  </div>
                ))}
              </dl>
              {unmatched.length > 0 && (
                <p className="text-sm text-muted-foreground">
                  Not compared here: {unmatched.map((c) => c.name).join(', ')}. No matched observation is recorded for this selection.
                </p>
              )}
              <p className="text-sm text-muted-foreground">{nseActiveClients.note}</p>
              <p className="text-xs text-muted-foreground">
                <a className="text-primary underline" href={nseActiveClients.sourceUrl} target="_blank" rel="noreferrer">
                  {nseActiveClients.sourceTitle}
                </a>{' '}
                · Worksheet {nseActiveClients.sourceSheet} · Checked {nseActiveClients.checkedOn}.{' '}
                {nseActiveClients.sourceNote}
              </p>
            </section>
          ) : (
            <section className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-semibold">Metric comparability</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                No matched numeric benchmark is recorded for this selection. Definitions, periods, units, and coverage must align before Orbitory compares numbers directly.
              </p>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
