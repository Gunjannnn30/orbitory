'use client';

import Link from 'next/link';
import { Bookmark } from 'lucide-react';
import { useEffect, useState } from 'react';

const key = 'orbitory.bookmarks.v1';
type Entry = { slug: string; name: string };
function read(): Entry[] {
  try {
    const entries: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(entries) ? entries.filter(e => e && typeof e.name === 'string' && /^[a-z0-9-]+$/.test(e.slug)) : [];
  } catch { return []; }
}
function useBookmarks() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [error, setError] = useState<string>();
  useEffect(() => {
    const refresh = () => setEntries(read()); refresh();
    window.addEventListener('orbitory-bookmarks', refresh); window.addEventListener('storage', refresh);
    return () => { window.removeEventListener('orbitory-bookmarks', refresh); window.removeEventListener('storage', refresh); };
  }, []);
  const toggle = (entry: Entry) => {
    try {
      const old = read();
      localStorage.setItem(key, JSON.stringify(old.some(e => e.slug === entry.slug) ? old.filter(e => e.slug !== entry.slug) : [...old, entry]));
      window.dispatchEvent(new Event('orbitory-bookmarks')); setError(undefined);
    } catch { setError('Bookmarks could not be saved in this browser.'); }
  };
  return { entries, error, toggle };
}

export function BookmarkToggle({ slug, name }: Entry) {
  const { entries, error, toggle } = useBookmarks();
  const saved = entries.some(e => e.slug === slug);
  return <div><button type="button" aria-pressed={saved} onClick={() => toggle({ slug, name })} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm hover:bg-accent"><Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />{saved ? 'Saved' : 'Save'}</button>{error && <p role="status" className="text-xs text-muted-foreground">{error}</p>}</div>;
}

export function BookmarkList() {
  const { entries, error, toggle } = useBookmarks();
  return <section className="rounded-xl border border-border bg-card p-5">
    <h2 className="font-semibold">Bookmarked companies</h2>
    {error && <p role="status" className="mt-2 text-sm text-muted-foreground">{error}</p>}
    {!entries.length ? <p className="mt-2 text-sm text-muted-foreground">No bookmarks on this device. <Link className="text-primary underline" href="/explore">Find a company</Link> and save it from its dossier.</p> : <ul className="mt-4 space-y-2">{entries.map(e => <li className="flex items-center justify-between gap-3" key={e.slug}><Link className="text-primary underline" href={`/companies/${e.slug}`}>{e.name}</Link><button className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-accent" aria-label={`Remove ${e.name}`} onClick={() => toggle(e)}>Remove</button></li>)}</ul>}
  </section>;
}
