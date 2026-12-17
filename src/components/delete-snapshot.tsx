'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function DeleteSnapshot({ id, label }: { id: string; label: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function remove() {
    setBusy(true);
    setError('');
    try {
      const response = await fetch(`/api/reports/snapshots/${encodeURIComponent(id)}`, { method:'DELETE' });
      if (response.status === 204) {
        router.refresh();
        return;
      }
      setError(response.status === 401 ? 'Sign in again to delete this copy.' : 'Could not delete this copy.');
    } catch { setError('Could not delete this copy.'); }
    setBusy(false);
  }
  return <div className="text-sm">
    {confirming ? <div className="flex flex-wrap items-center gap-2">
      <button type="button" disabled={busy} className="text-destructive underline disabled:opacity-60" onClick={remove}>{busy ? 'Deleting…' : 'Delete saved copy'}</button>
      <button type="button" disabled={busy} className="underline disabled:opacity-60" onClick={() => { setConfirming(false); setError(''); }}>Cancel</button>
    </div> : <button type="button" aria-label={`Delete ${label}`} className="text-muted-foreground underline" onClick={() => setConfirming(true)}>Delete</button>}
    {error && <p role="status" className="mt-1 text-muted-foreground">{error}</p>}
  </div>;
}
