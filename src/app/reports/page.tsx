import Link from 'next/link';
import { Download } from 'lucide-react';
import { SaveResearch } from '@/components/save-research';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ company?: string }>;
}) {
  const query = await searchParams;
  const companies = await prisma.company.findMany({
    orderBy: { name: 'asc' },
    select: { id: true, slug: true, name: true, researchStatus: true },
  });
  const selected =
    companies.find((c) => c.slug === query.company) ??
    companies.find((c) => c.slug === 'zerodha') ??
    companies[0];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Exportable PDF briefs
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Reports</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Generate clean PDF summaries straight from Orbitory’s database.{' '}
          <strong className="text-foreground/90">Download</strong> works immediately without an account and always reflects the latest research.{' '}
          <strong className="text-foreground/90">Save private snapshot</strong> stores a dated copy inside your account so later updates do not overwrite it.
        </p>
      </header>

      {!selected ? (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          There are no companies to export yet.
        </p>
      ) : (
        <div className="space-y-5">
          <form
            className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-end"
            action="/reports"
            method="get"
          >
            <label className="min-w-0 flex-1 text-sm font-medium text-foreground">
              <span>Company</span>
              <select name="company" defaultValue={selected.slug} className="ui-select mt-1.5">
                {companies.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
            >
              Select company
            </button>
          </form>

          <p className="text-sm text-muted-foreground">
            Exporting <strong className="text-foreground">{selected.name}</strong> ·{' '}
            <Link className="text-primary underline underline-offset-4" href={`/companies/${selected.slug}`}>
              Open full dossier
            </Link>
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                [
                  'company-intelligence',
                  'Company dossier',
                  'Download company dossier',
                  'Origin, products, strategic decisions, competitors, metrics, and cited sources.',
                ],
                [
                  'pm-metrics',
                  'PM metrics report',
                  'Download PM metrics report',
                  'Metric definitions, reported observations, formulas, periods, and caveats.',
                ],
              ] as const
            ).map(([type, title, downloadLabel, text]) => (
              <section key={type} className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5">
                <div className="space-y-1.5">
                  <h2 className="font-display text-lg font-semibold">{title}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
                <div className="space-y-3">
                  <a
                    className="inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm font-medium text-primary transition hover:bg-primary/20"
                    href={`/api/reports/download/${selected.slug}/${type}`}
                  >
                    <Download className="h-4 w-4" /> {downloadLabel}
                  </a>
                  <SaveResearch
                    key={`${selected.slug}-${type}`}
                    endpoint="/api/reports"
                    label="Save private PDF snapshot"
                    payload={{
                      companyId: selected.id,
                      type: type === 'pm-metrics' ? 'PM_METRICS' : 'COMPANY_INTELLIGENCE',
                    }}
                  />
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
