import { reviewedProfile } from "@/data/reviewed-profiles";
import { zerodha } from "@/data/zerodha-research";
import { prisma } from "@/lib/prisma";
import type { UniverseData, UniverseGalaxy, UniversePlanet, UniverseSystem } from "@/components/universe/types";

// Industries without a stored colour still need one in the scene.
const FALLBACK_COLORS = [
  "#6366f1",
  "#a855f7",
  "#22d3ee",
  "#f472b6",
  "#fbbf24",
  "#34d399",
  "#fb923c",
  "#10b981",
  "#ef4444",
  "#06b6d4",
  "#818cf8",
  "#f59e0b",
];

export const EMPTY_UNIVERSE: UniverseData = {
  galaxies: [],
  totals: { galaxies: 0, systems: 0, planets: 0 },
};

/**
 * Read the whole universe in one query set: industries with their companies,
 * each company with its niches. Membership comes from the join tables, never
 * from the denormalised Industry.companyCount counter, which the seed does not
 * maintain.
 */
export async function getUniverse(): Promise<UniverseData> {
  const industries = await prisma.industry.findMany({
    where: { companies: { some: {} } },
    orderBy: { name: "asc" },
    include: {
      companies: {
        include: {
          company: {
            include: {
              niches: { include: { niche: true } },
              _count: { select: { products: true, timelineEvents: true, metrics: true, claims: true } },
            },
          },
        },
      },
    },
  });

  let systemTotal = 0;
  const galaxies: UniverseGalaxy[] = industries.map((industry, index) => {
    const color = industry.color ?? FALLBACK_COLORS[index % FALLBACK_COLORS.length]!;
    const bySystem = new Map<string, UniverseSystem>();
    const drift: UniversePlanet[] = [];

    for (const link of industry.companies) {
      const company = reviewedProfile(link.company);
      const matchingNiches = company.niches.map(n => n.niche).filter(n =>
        n.industryId === industry.id && !(company.slug === "zerodha" && n.slug === "digital-payments"));

      const planet: UniversePlanet = {
        id: company.id,
        slug: company.slug,
        name: company.name,
        description: company.slug === "zerodha" ? zerodha.summary : company.shortDescription ?? company.description ?? null,
        status: company.companyStatus,
        businessModel: company.businessModel,
        researchStatus: company.researchStatus,
        founded: company.foundedAt ? company.foundedAt.getUTCFullYear() : null,
        headquarters: company.headquarters,
        counts: {
          products: company._count.products,
          timelineEvents: company._count.timelineEvents,
          metrics: company._count.metrics,
          claims: company._count.claims,
        },
      };

      if (!matchingNiches.length) {
        drift.push(planet);
        continue;
      }
      for (const niche of matchingNiches) {
      const existing = bySystem.get(niche.id);
      if (existing) {
        existing.planets.push(planet);
      } else {
        bySystem.set(niche.id, {
          id: niche.id,
          name: niche.name,
          slug: niche.slug,
          description: niche.description ?? null,
          planets: [planet],
        });
      }
      }
    }

    const systems = [...bySystem.values()].sort((a, b) => a.name.localeCompare(b.name));
    for (const system of systems) system.planets.sort((a, b) => a.name.localeCompare(b.name));
    drift.sort((a, b) => a.name.localeCompare(b.name));
    systemTotal += systems.length;

    return {
      id: industry.id,
      name: industry.name,
      slug: industry.slug,
      description: industry.description ?? null,
      color,
      planetCount: industry.companies.length,
      systems,
      drift,
    };
  });

  return {
    galaxies,
    totals: {
      galaxies: galaxies.length,
      systems: systemTotal,
      planets: new Set(industries.flatMap(industry => industry.companies.map(link => link.company.id))).size,
    },
  };
}
