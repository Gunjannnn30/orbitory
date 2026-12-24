import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ZerodhaLesson, ResearchNote } from '@/components/brokerage-research';
import { researchCase, checkedOn } from '@/data/company-research';

const FEATURED_CASES = [
  { slug: 'stripe', label: 'Stripe' },
  { slug: 'shopify', label: 'Shopify' },
  { slug: 'airbnb', label: 'Airbnb' },
  { slug: 'netflix', label: 'Netflix' },
  { slug: 'spotify', label: 'Spotify' },
  { slug: 'uber', label: 'Uber' },
  { slug: 'github', label: 'GitHub' },
  { slug: 'notion', label: 'Notion' },
  { slug: 'figma', label: 'Figma' },
] as const;

export default function PlaybookPage() {
  const cases = FEATURED_CASES.map(({ slug, label }) => {
    const study = researchCase(slug);
    return study ? { slug, label, ...study } : null;
  }).filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Product lessons from real companies
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">PM Playbook</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Practical product lessons linked back to real companies, their sourced evidence, and concrete experiments you can test. Each card separates documented facts from interpretation.
        </p>
      </header>

      <ZerodhaLesson />

      <ResearchNote
        title="Before copying a growth bet"
        category="Decision checklist"
        text="Write down the customer segment, the problem, and the behavior that would signal success. Add a guardrail for customer harm and one reason the original result might not transfer. Look for a baseline, a comparison group, and a clear observation window before calling the bet successful."
      />

      {cases.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="font-display text-xl font-semibold">Case lessons to study next</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Reviewed notes drawn from company disclosures and reporting (sources checked {checkedOn}).
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {cases.map((item) => (
              <article key={item.slug} className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-card p-5">
                <div className="space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                    {item.label} · PM lesson
                  </p>
                  <h3 className="font-display text-base font-semibold leading-snug">{item.title}</h3>
                  <p className="line-clamp-3 text-sm text-muted-foreground">{item.interpretation}</p>
                </div>
                <Link
                  href={`/companies/${item.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  Read dossier &amp; sources
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
