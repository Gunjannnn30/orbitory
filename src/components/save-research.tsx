'use client';

import { useState } from 'react';
import { Bookmark } from 'lucide-react';

export function SaveResearch({ endpoint, payload, label }: { endpoint: '/api/reports' | '/api/compare'; payload: Record<string, string | string[]>; label: string }) {
  const [state, set] = useState<'idle' | 'saving' | 'saved' | 'login' | 'error'>('idle');
  async function save() {
    if (state === 'saving' || state === 'saved') return;
    set('saving');
    try {
      const res = await fetch(endpoint, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
      set(res.ok ? 'saved' : res.status === 401 ? 'login' : 'error');
    } catch { set('error'); }
  }
  return <div><button type="button" disabled={state === 'saving' || state === 'saved'} onClick={save} className="inline-flex items-center gap-2 rounded-lg border border-input bg-card px-3 py-2 text-sm hover:bg-accent disabled:opacity-70"><Bookmark className="h-4 w-4" />{state === 'saved' ? 'Saved to your account' : state === 'saving' ? 'Saving…' : label}</button>
    {state === 'login' && <p role="status" className="mt-1 text-sm text-muted-foreground"><a href="/login" className="text-primary underline">Sign in</a> to save this to your account.</p>}
    {state === 'error' && <p role="status" className="mt-1 text-sm text-muted-foreground">Could not save. Try again.</p>}
  </div>;
}
