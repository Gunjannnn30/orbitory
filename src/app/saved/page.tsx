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
  const [comparisons, reports, snapshots] = user ? await Promise.all([
    prisma.savedComparison.findMany({ where:{userId:user.id}, orderBy:{createdAt:'desc'}, take:50 }),
    prisma.report.findMany({ where:{userId:user.id,fileUrl:{startsWith:'/api/reports/download/'}}, orderBy:{createdAt:'desc'}, take:50, include:{company:{select:{slug:true,name:true}}} }),
    listReportSnapshots(user.id).catch(error => { if (isMissingSnapshotTable(error)) return []; throw error; }),
  ]) : [[],[],[]];
  return <div className="max-w-3xl space-y-5">
    <header><h1 className="font-display text-3xl font-semibold">Saved Research</h1><p className="mt-2 text-muted-foreground">{user ? 'Your account bookmarks sync across devices. Browser-only bookmarks stay separate unless you choose to import them.' : 'Sign in to sync company bookmarks across devices. Browser-only bookmarks stay separate unless you choose to import them.'}</p></header>
    <BookmarkList />
    {user ? <>
      <section className="rounded-xl border border-border bg-card p-5"><h2 className="font-semibold">Saved comparisons</h2>
        {!comparisons.length ? <p className="mt-2 text-sm text-muted-foreground"><Link className="text-primary underline" href="/compare">Compare companies</Link> to save a selection.</p> : <ul className="mt-2 space-y-2">{comparisons.map(c => {
          let slugs: string[] | null = null;
          try { const data: unknown = JSON.parse(c.companyIds); if (Array.isArray(data) && data.every(v=>typeof v === 'string')) slugs = validCompanySlugs(data); } catch { /* Old invalid record */ }
          return <li key={c.id}>{slugs ? <Link className="text-sm text-primary underline" href={comparisonUrl(slugs)}>{c.name}</Link> : <span className="text-sm text-muted-foreground">{c.name} · unavailable</span>}</li>;
        })}</ul>}
      </section>
      <section className="rounded-xl border border-border bg-card p-5"><h2 className="font-semibold">Private PDF snapshots</h2>
        <p className="mt-2 text-sm text-muted-foreground">Saved PDFs keep the contents and sources from the time you saved them. New research does not change an older copy.</p>
        {!snapshots.length ? <p className="mt-2 text-sm"><Link href="/reports" className="text-primary underline">Choose a report</Link> to save a dated copy.</p> : <ul className="mt-3 divide-y divide-border">{snapshots.map(snapshot => {
          const kind = snapshot.report.type === 'PM_METRICS' ? 'PM metrics PDF' : 'Dossier PDF';
          const label = `${snapshot.companyName} · ${kind}`;
          return <li key={snapshot.reportId} className="flex flex-wrap items-start justify-between gap-2 py-3">
            <div><a className="text-sm font-medium text-primary underline" href={snapshotPath(snapshot.reportId)}>{label}</a><p className="mt-1 text-xs text-muted-foreground">Saved <time dateTime={snapshot.createdAt.toISOString()}>{snapshot.createdAt.toISOString().slice(0,16).replace('T',' ')} UTC</time></p></div>
            <DeleteSnapshot id={snapshot.reportId} label={label} />
          </li>;
        })}</ul>}
      </section>
      {reports.some(r=>r.company) && <section className="rounded-xl border border-border bg-card p-5"><h2 className="font-semibold">Older export shortcuts</h2>
        <p className="mt-2 text-sm text-muted-foreground">These existing links download the latest research and do not contain historical PDF copies.</p>
        <ul className="mt-2 space-y-2">{reports.map(r=> r.company && <li key={r.id}><a className="text-sm text-primary underline" href={`/api/reports/download/${r.company.slug}/${pdfKind(r.type)}`}>{r.company.name} · {r.type === 'PM_METRICS' ? 'PM metrics PDF' : 'Dossier PDF'}</a></li>)}</ul>
      </section>}
    </> : <p className="text-sm text-muted-foreground"><Link className="text-primary underline" href="/login">Sign in</Link> to see your account’s saved comparisons and private PDFs.</p>}
  </div>;
}
