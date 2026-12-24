'use client';

import Link from 'next/link';
import { Bookmark } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const key = 'orbitory.bookmarks.v1';
type Entry = { slug: string; name: string };
type Scope = 'loading' | 'device' | 'account' | 'unknown';
const validSlug = /^[a-z0-9-]{1,80}$/;

function readDevice(): Entry[] {
  try {
    const entries: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(entries)
      ? [
          ...new Map(
            entries
              .filter(
                (e) =>
                  e &&
                  typeof e.name === 'string' &&
                  e.name.length <= 150 &&
                  typeof e.slug === 'string' &&
                  validSlug.test(e.slug),
              )
              .map((e) => [e.slug, e] as [string, Entry]),
          ).values(),
        ].slice(0, 500)
      : [];
  } catch {
    return [];
  }
}

function useBookmarks() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [device, setDevice] = useState<Entry[]>([]);
  const [scope, setScope] = useState<Scope>('loading');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const sequence = useRef(0);

  useEffect(() => {
    const fetchState = async () => {
      const current = ++sequence.current;
      const local = readDevice();
      setDevice(local);
      try {
        // Check /api/auth first (200 with {user:null}) so signed-out visitors
        // do not trigger a noisy 401 console error on every dossier page load.
        const authRes = await fetch('/api/auth', { cache: 'no-store' });
        if (current !== sequence.current) return;
        const authData = authRes.ok ? await authRes.json().catch(() => null) : null;
        if (!authData?.user) {
          setEntries(local);
          setScope('device');
          return;
        }
        const response = await fetch('/api/bookmarks', { cache: 'no-store' });
        if (current !== sequence.current) return;
        if (response.status === 401) {
          setEntries(local);
          setScope('device');
          return;
        }
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (current !== sequence.current) return;
        setEntries(data.entries);
        setScope('account');
      } catch {
        if (current === sequence.current) {
          setScope('unknown');
          setEntries([]);
          setStatus('Could not load bookmarks. Refresh to try again.');
        }
      }
    };
    void fetchState();
    window.addEventListener('focus', fetchState);
    window.addEventListener('storage', fetchState);
    return () => {
      sequence.current++;
      window.removeEventListener('focus', fetchState);
      window.removeEventListener('storage', fetchState);
    };
  }, []);

  async function commit(payload: { action: 'set'; slug: string; saved: boolean } | { action: 'import'; slugs: string[] }) {
    if (busy || scope !== 'account') return false;
    const current = ++sequence.current;
    setBusy(true);
    setStatus('');
    try {
      const res = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (current !== sequence.current) return false;
      if (res.status === 401) {
        setScope('device');
        setEntries(readDevice());
        throw new Error('Your session ended. Sign in to update your account bookmarks.');
      }
      if (res.status === 409) throw new Error('The list changed on another device. Refresh and try again.');
      if (!res.ok) throw new Error('The bookmark change could not be saved.');
      const data = await res.json();
      if (current !== sequence.current) return false;
      setEntries(data.entries);
      return true;
    } catch (error) {
      if (current === sequence.current) {
        setStatus(error instanceof Error ? error.message : 'The bookmark change could not be saved.');
      }
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function toggle(e: Entry) {
    if (scope === 'account') {
      await commit({ action: 'set', slug: e.slug, saved: !entries.some((x) => x.slug === e.slug) });
      return;
    }
    if (scope !== 'device') return;
    try {
      const old = readDevice();
      const next = old.some((x) => x.slug === e.slug) ? old.filter((x) => x.slug !== e.slug) : [...old, e];
      localStorage.setItem(key, JSON.stringify(next));
      setEntries(next);
      setDevice(next);
      setStatus('');
    } catch {
      setStatus('Bookmarks could not be saved in this browser.');
    }
  }

  async function importDevice(items: Entry[]) {
    if (await commit({ action: 'import', slugs: items.map((e) => e.slug).slice(0, 100) })) {
      setStatus('Matching bookmarks were copied into your account. Browser bookmarks were kept.');
    }
  }

  return { entries, device, scope, status, busy, toggle, importDevice };
}

export function BookmarkToggle({ slug, name }: Entry) {
  const { entries, scope, status, busy, toggle } = useBookmarks();
  const saved = entries.some((e) => e.slug === slug);

  return (
    <div className="flex flex-col items-start">
      <button
        type="button"
        aria-pressed={saved}
        disabled={busy || scope === 'loading' || scope === 'unknown'}
        onClick={() => toggle({ slug, name })}
        className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm hover:bg-accent/25 disabled:opacity-65"
      >
        <Bookmark className={`h-4 w-4 ${saved ? 'fill-current text-primary' : ''}`} />
        {saved ? (scope === 'account' ? 'Saved' : 'Saved locally') : 'Save'}
      </button>
      {saved && scope === 'device' && !status && (
        <p role="status" className="mt-1 text-[11px] text-muted-foreground">
          Stored in this browser only. <Link href="/login" className="text-primary underline">Sign in</Link> to sync.
        </p>
      )}
      {status && (
        <p role="status" className="mt-1 text-xs text-muted-foreground">
          {status}
        </p>
      )}
    </div>
  );
}

export function BookmarkList() {
  const { entries, device, scope, status, busy, toggle, importDevice } = useBookmarks();
  const unsynced = device.filter((e) => !entries.some((s) => s.slug === e.slug));
  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-5">
      <h2 className="font-semibold">Bookmarked companies</h2>
      {scope === 'loading' && <p className="text-sm text-muted-foreground">Loading bookmarks…</p>}
      {scope === 'device' && (
        <p className="text-sm text-muted-foreground">
          These bookmarks are saved in this browser only.{' '}
          <Link className="text-primary underline" href="/login">
            Sign in
          </Link>{' '}
          to sync private bookmarks across devices.
        </p>
      )}
      {scope === 'account' && (
        <p className="text-sm text-muted-foreground">
          These bookmarks are private to your account and follow you across devices.
        </p>
      )}
      {status && (
        <p role="status" className="text-sm text-muted-foreground">
          {status}
        </p>
      )}
      {['device', 'account'].includes(scope) &&
        (!entries.length ? (
          <p className="text-sm text-muted-foreground">
            No bookmarks yet.{' '}
            <Link className="text-primary underline" href="/explore">
              Find a company
            </Link>{' '}
            and click Save on its dossier.
          </p>
        ) : (
          <ul className="space-y-2">
            {entries.map((e) => (
              <li className="flex items-center justify-between gap-3" key={e.slug}>
                <Link className="text-primary underline" href={`/companies/${e.slug}`}>
                  {e.name}
                </Link>
                <button
                  type="button"
                  disabled={busy}
                  className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-accent/25"
                  aria-label={`Remove ${e.name}`}
                  onClick={() => toggle(e)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ))}
      {scope === 'account' && unsynced.length > 0 && (
        <div className="rounded-lg border border-border bg-background p-3 text-sm">
          <p className="mb-2 text-muted-foreground">
            This browser has {unsynced.length} separate bookmark{unsynced.length === 1 ? '' : 's'}. Only import them if they are yours.
          </p>
          <button
            type="button"
            className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-accent/25"
            disabled={busy}
            onClick={() => importDevice(unsynced)}
          >
            Copy browser bookmarks to this account
          </button>
        </div>
      )}
    </section>
  );
}
