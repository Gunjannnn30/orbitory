import Link from 'next/link';
import { BookmarkList } from '@/components/bookmarks';
import { DeleteSnapshot } from '@/components/delete-snapshot';
import { isMissingSnapshotTable, listReportSnapshots, pdfKind, snapshotPath } from '@/server/report-snapshots';
import { getSessionUser } from '@/server/auth';
import { comparisonUrl, validCompanySlugs } from '@/server/compare';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function SavedPage() {
  const user = await getSessionUser();
  const [comparisons, reports, snapshots] = user
    ? await Promise.all([
        prisma.savedComparison.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' }, take: 50 }),
        prisma.report.findMany({
          where: { userId: user.id, fileUrl: { startsWith: '/api/reports/download/' } },
          orderBy: { createdAt: 'desc' },
          take: 50,
          include: { company: { select: { slug: true, name: true } } },
        }),
        listReportSnapshots(user.id).catch((error) => {
          if (isMissingSnapshotTable(error)) return [];
          throw error;
        }),
      ])
    : [[], [], []];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Your research notebook
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Saved Research</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {user
            ? 'Your account bookmarks, saved comparisons, and dated PDF snapshots sync across devices. Browser-only bookmarks stay separate unless you choose to copy them in.'
            : 'Keep track of companies you want to revisit. Without an account, bookmarks stay in this browser only. Sign in to sync across devices and save comparisons or dated PDF snapshots.'}
        </p>
      </header>

      <BookmarkList />

      {user ? (
        <>
          <section className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-semibold">Saved comparisons</h2>
            {!comparisons.length ? (
              <p className="mt-2 text-sm text-muted-foreground">
                No saved comparisons yet. Use{' '}
                <Link className="text-primary underline" href="/compare">
                  Compare
                </Link>{' '}
                to save a side-by-side selection.
              </p>
            ) : (
              <ul className="mt-2 space-y-2">
                {comparisons.map((c) => {
                  let slugs: string[] | null = null;
                  try {
                    const data: unknown = JSON.parse(c.companyIds);
                    if (Array.isArray(data) && data.every((v) => typeof v === 'string')) slugs = validCompanySlugs(data);
                  } catch {
                    /* Old invalid record */
                  }
                  return (
                    <li key={c.id}>
                      {slugs ? (
                        <Link className="text-sm text-primary underline" href={comparisonUrl(slugs)}>
                          {c.name}
                        </Link>
                      ) : (
                        <span className="text-sm text-muted-foreground">{c.name} · unavailable</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-semibold">Private PDF snapshots</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Snapshots freeze the report contents and sources from the moment you saved them. Future research edits do not alter an older snapshot.
            </p>
            {!snapshots.length ? (
              <p className="mt-2 text-sm text-muted-foreground">
                No snapshots yet.{' '}
                <Link href="/reports" className="text-primary underline">
                  Open Reports
                </Link>{' '}
                to save a dated copy.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-border">
                {snapshots.map((snapshot) => {
                  const kind = snapshot.report.type === 'PM_METRICS' ? 'PM metrics PDF' : 'Dossier PDF';
                  const label = `${snapshot.companyName} · ${kind}`;
                  return (
                    <li key={snapshot.reportId} className="flex flex-wrap items-start justify-between gap-2 py-3">
                      <div>
                        <a className="text-sm font-medium text-primary underline" href={snapshotPath(snapshot.reportId)}>
                          {label}
                        </a>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Saved{' '}
                          <time dateTime={snapshot.createdAt.toISOString()}>
                            {snapshot.createdAt.toISOString().slice(0, 16).replace('T', ' ')} UTC
                          </time>
                        </p>
                      </div>
                      <DeleteSnapshot id={snapshot.reportId} label={label} />
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {reports.some((r) => r.company) && (
            <section className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-semibold">Older export shortcuts</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                These links generate the latest PDF from current records rather than a historical snapshot.
              </p>
              <ul className="mt-2 space-y-2">
                {reports.map(
                  (r) =>
                    r.company && (
                      <li key={r.id}>
                        <a className="text-sm text-primary underline" href={`/api/reports/download/${r.company.slug}/${pdfKind(r.type)}`}>
                          {r.company.name} · {r.type === 'PM_METRICS' ? 'PM metrics PDF' : 'Dossier PDF'}
                        </a>
                      </li>
                    ),
                )}
              </ul>
            </section>
          )}
        </>
      ) : (
        <div className="rounded-xl border border-border bg-card p-5 text-sm text-muted-foreground">
          <Link className="font-semibold text-primary underline" href="/login">
            Sign in
          </Link>{' '}
          or{' '}
          <Link className="font-semibold text-primary underline" href="/register">
            create a free account
          </Link>{' '}
          to view saved comparisons and private PDF snapshots.
        </div>
      )}
    </div>
  );
}
