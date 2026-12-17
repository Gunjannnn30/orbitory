import Link from 'next/link';
import { getSessionUser } from '@/server/auth';
import { isResearchEditor } from '@/server/authorization';
import { ResearchSourceEditor } from '@/components/research-source-editor';
import { ResearchCompanyForm } from '@/components/research-company-form';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const user = await getSessionUser();
  return <div className="max-w-3xl space-y-5">
    <header><h1 className="font-display text-3xl font-semibold">Research workspace</h1><p className="mt-2 text-muted-foreground">Maintain the company directory. Public visitors cannot edit the research.</p></header>
    {!user ? <p className="rounded-xl border border-border bg-card p-5 text-sm"><Link href="/login" className="text-primary underline">Sign in</Link> to check your research access.</p> : isResearchEditor(user.id) ? <><ResearchSourceEditor /><ResearchCompanyForm /></> : <p className="rounded-xl border border-border bg-card p-5 text-sm text-muted-foreground">This account can read public dossiers but does not have permission to edit the directory.</p>}
  </div>;
}
