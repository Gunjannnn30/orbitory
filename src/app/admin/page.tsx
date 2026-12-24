import Link from 'next/link';
import { getSessionUser } from '@/server/auth';
import { isResearchEditor } from '@/server/authorization';
import { ResearchSourceEditor } from '@/components/research-source-editor';
import { ResearchCompanyForm } from '@/components/research-company-form';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const user = await getSessionUser();
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Editor access
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Research workspace</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          This area is for approved Orbitory editors to add companies and maintain source citations. Reading dossiers, comparing companies, and downloading PDFs are open to everyone.
        </p>
      </header>

      {!user ? (
        <div className="space-y-3 rounded-xl border border-border bg-card p-5 text-sm">
          <p className="text-muted-foreground">
            <Link href="/login" className="font-semibold text-primary underline">
              Sign in
            </Link>{' '}
            to check whether your account has editor permissions.
          </p>
          <Link href="/explore" className="inline-block text-primary underline underline-offset-4">
            Back to company directory
          </Link>
        </div>
      ) : isResearchEditor(user.id) ? (
        <>
          <ResearchSourceEditor />
          <ResearchCompanyForm />
        </>
      ) : (
        <div className="space-y-3 rounded-xl border border-border bg-card p-5 text-sm text-muted-foreground">
          <p>
            Your account can browse all public dossiers, save bookmarks, compare companies, and store PDF snapshots, but it does not have editor permissions to modify the shared directory.
          </p>
          <Link href="/explore" className="inline-block text-primary underline underline-offset-4">
            Back to company directory
          </Link>
        </div>
      )}
    </div>
  );
}
