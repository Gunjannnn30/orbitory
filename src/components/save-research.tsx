'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bookmark } from 'lucide-react';

export function SaveResearch({
  endpoint,
  payload,
  label,
}: {
  endpoint: '/api/reports' | '/api/compare';
  payload: Record<string, string | string[]>;
  label: string;
}) {
  const [state, set] = useState<'idle' | 'saving' | 'saved' | 'login' | 'error'>('idle');
  const [error, setError] = useState('');

  async function save() {
    if (state === 'saving' || state === 'saved') return;
    set('saving');
    setError('');
    try {
      // Check session first to avoid unnecessary 401 network errors when signed out.
      const authRes = await fetch('/api/auth', { cache: 'no-store' });
      const authData = authRes.ok ? await authRes.json().catch(() => null) : null;
      if (!authData?.user) {
        set('login');
        return;
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      set(res.ok ? 'saved' : res.status === 401 ? 'login' : 'error');
      if (!res.ok && res.status !== 401) {
        const data = await res.json().catch(() => null);
        if (typeof data?.error?.message === 'string') setError(data.error.message);
      }
    } catch {
      set('error');
    }
  }

  return (
    <div className="space-y-1.5">
      <button
        type="button"
        disabled={state === 'saving' || state === 'saved'}
        onClick={save}
        className="inline-flex items-center gap-2 rounded-lg border border-input bg-card px-3 py-2 text-sm hover:bg-accent/25 disabled:opacity-70"
      >
        <Bookmark className="h-4 w-4" />
        {state === 'saved' ? 'Saved to your account' : state === 'saving' ? 'Saving…' : label}
      </button>
      {state === 'login' && (
        <p role="alert" className="rounded-lg border border-warn/30 bg-warn/10 px-3 py-2 text-xs text-foreground">
          <Link href="/login" className="font-semibold text-primary underline">
            Sign in
          </Link>{' '}
          or{' '}
          <Link href="/register" className="font-semibold text-primary underline">
            create a free account
          </Link>{' '}
          to save private items to Saved Research. Direct PDF downloads always work without signing in.
        </p>
      )}
      {state === 'saved' && (
        <p role="status" className="text-xs text-muted-foreground">
          Saved.{' '}
          <Link href="/saved" className="font-medium text-primary underline">
            Open Saved Research
          </Link>
        </p>
      )}
      {state === 'error' && (
        <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          {error || 'Could not save right now. Please try again.'}
        </p>
      )}
    </div>
  );
}
