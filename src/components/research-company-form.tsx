'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';

export function ResearchCompanyForm() {
  const [status,set] = useState<{ busy?: boolean; error?: string; slug?: string }>({});
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.busy) return;
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    set({busy:true});
    try {
      const res = await fetch('/api/companies',{ method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body) });
      if (res.status === 409) throw new Error('That company slug already exists.');
      if (!res.ok) throw new Error('Could not add the company. Check the fields and your access.');
      const payload = await res.json();
      form.reset(); set({slug:payload.company.slug});
    } catch (e) { set({error:e instanceof Error ? e.message : 'Could not add the company.'}); }
  }
  const input = 'mt-1 block w-full rounded-lg border border-input bg-background px-3 py-2 text-sm';
  return <form onSubmit={submit} className="space-y-4 rounded-xl border border-border bg-card p-5">
    <h2 className="font-semibold">Create a company record</h2>
    <p className="text-sm text-muted-foreground">This adds a public, unreviewed directory record. Add only public information. Existing records are not overwritten.</p>
    <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Company name<input className={input} name="name" required minLength={2} maxLength={120}/></label><label className="text-sm">URL slug<input className={input} name="slug" required minLength={2} maxLength={80} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="example-company" /></label></div>
    <label className="block text-sm">Public summary<textarea className={input} rows={4} name="description" maxLength={2500} /></label>
    <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60" type="submit" disabled={status.busy}>{status.busy ? 'Adding…' : 'Add to directory'}</button>
    {status.error && <p role="status" className="text-sm text-muted-foreground">{status.error}</p>}
    {status.slug && <p role="status" className="text-sm">Record added. <Link href={`/companies/${status.slug}`} className="text-primary underline">Open dossier</Link></p>}
  </form>;
}
