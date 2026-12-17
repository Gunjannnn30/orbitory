import { prisma } from '@/lib/prisma';
import { zerodha, caseSources, retrieved } from '@/data/zerodha-research';

export async function loadDossier(slug: string) {
  const company = await prisma.company.findUnique({ where: { slug }, include: {
    industries: { include: { industry: true } }, niches: { include: { niche: true } },
    founders: { include: { founder: true } }, products: true,
    timelineEvents: { orderBy: [{ eventDate: 'asc' }, { createdAt: 'asc' }] },
    strategicDecisions: true,
    metrics: { include: { metricDefinition: true, sources: { include: { source: true } } }, orderBy: [{ metricDefinition: { category: 'asc' } }, { periodEnd: 'desc' }] },
    claims: { include: { sources: { include: { source: true } } }, orderBy: { createdAt: 'desc' }, take: 50 },
    asCompetitor: { include: { competitor: { select: { name: true, slug: true, shortDescription: true } } } },
    competitors: { include: { company: { select: { name: true, slug: true, shortDescription: true } } } },
  } });
  if (!company) return null;
  const outgoing = company.asCompetitor;
  const incoming = company.competitors.filter(r => r.relationshipType === 'DIRECT_COMPETITOR')
    .map(r => ({ ...r, competitorCompanyId: r.companyId, competitor: r.company }));
  const recorded = [...new Map([...incoming, ...outgoing].map(r => [r.competitor.slug, r])).values()];
  const dossier = { ...company, asCompetitor: recorded };
  if (slug !== 'zerodha') return dossier;
  // Older deployed seeds predate this reviewed dossier. Do not repeat their
  // superseded claims in public reads; no destructive reseed is necessary.
  return {
    ...dossier,
    description: zerodha.origin,
    shortDescription: zerodha.summary,
    lastResearchedAt: new Date(retrieved),
    niches: company.niches.filter(({ niche }) => niche.slug !== 'digital-payments'),
    timelineEvents: company.timelineEvents.filter(e => !/tiger global/i.test(e.title)),
    strategicDecisions: company.strategicDecisions.map(d => ({ ...d, documentedOutcome: null, evidenceStatus: 'INTERPRETATION' as const })),
    claims: company.claims.filter(c => !/largest retail stockbroker/i.test(c.claimText)),
    metrics: company.metrics.filter(m => m.valueType !== 'ILLUSTRATIVE' || (m.value !== null || !/not publicly disclosed/i.test(m.valueText ?? ''))),
  };
}

export type Dossier = NonNullable<Awaited<ReturnType<typeof loadDossier>>>;
export const featuredResearch = { zerodha: { ...zerodha, sources: caseSources, retrieved } };
