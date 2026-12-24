'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function CompareForm({
  options,
  initialSlugs,
}: {
  options: Array<{ name: string; slug: string }>;
  initialSlugs: string[];
}) {
  const router = useRouter();
  const [values, setValues] = useState<string[]>(() =>
    [0, 1, 2, 3, 4].map((i) => initialSlugs[i] ?? ''),
  );
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const chosen = [...new Set(values.map((v) => v.trim()).filter(Boolean))];
    if (chosen.length < 2) {
      setError('Select at least two different companies to compare.');
      return;
    }
    setError('');
    const params = new URLSearchParams(chosen.map((slug) => ['slug', slug]));
    router.push(`/compare?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <label key={i} className="min-w-0 text-sm font-medium text-foreground">
            <span>
              Company {i + 1}
              {i >= 2 && <span className="font-normal text-muted-foreground"> · optional</span>}
            </span>
            <select
              name="slug"
              value={values[i]}
              onChange={(e) => {
                const next = [...values];
                next[i] = e.target.value;
                setValues(next);
                setError('');
              }}
              className="ui-select mt-1.5"
            >
              <option value="">Choose a company</option>
              {options.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-3 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
          type="submit"
        >
          Show comparison
        </button>
        <Link
          className="text-sm text-primary underline underline-offset-4"
          href="/compare"
          onClick={() => setValues(['', '', '', '', ''])}
        >
          Clear
        </Link>
      </div>
    </form>
  );
}
