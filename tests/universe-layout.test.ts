import { describe, expect, it } from "vitest";
import { buildLayout, hashString, planetSize, unit, STATUS_COLORS } from "@/components/universe/layout";
import type { UniverseData, UniversePlanet } from "@/components/universe/types";

function planet(slug: string, status = "ACTIVE", depth = 0): UniversePlanet {
  return {
    id: slug,
    slug,
    name: slug,
    description: null,
    status,
    businessModel: "SAAS",
    researchStatus: "PARTIAL",
    founded: null,
    headquarters: null,
    counts: { products: depth, timelineEvents: depth, metrics: depth, claims: depth },
  };
}

const data: UniverseData = {
  totals: { galaxies: 2, systems: 2, planets: 4 },
  galaxies: [
    {
      id: "g1",
      name: "Fintech",
      slug: "fintech",
      description: null,
      color: "#6366f1",
      planetCount: 3,
      systems: [
        {
          id: "s1",
          name: "Discount Brokerage",
          slug: "discount-brokerage",
          description: null,
          planets: [planet("zerodha"), planet("groww", "IPO", 3)],
        },
      ],
      drift: [planet("stripe")],
    },
    {
      id: "g2",
      name: "Media",
      slug: "media",
      description: null,
      color: "#ef4444",
      planetCount: 1,
      systems: [
        { id: "s2", name: "Streaming", slug: "streaming", description: null, planets: [planet("netflix")] },
      ],
      drift: [],
    },
  ],
};

describe("universe layout", () => {
  it("hashes and samples deterministically", () => {
    expect(hashString("fintech")).toBe(hashString("fintech"));
    expect(hashString("fintech")).not.toBe(hashString("media"));
    expect(unit("fintech", 3)).toBeGreaterThanOrEqual(0);
    expect(unit("fintech", 3)).toBeLessThan(1);
  });

  it("is stable between builds", () => {
    const a = buildLayout(data);
    const b = buildLayout(data);
    expect(a.galaxies.map((g) => g.position)).toEqual(b.galaxies.map((g) => g.position));
    expect([...a.byPlanet.keys()]).toEqual([...b.byPlanet.keys()]);
  });

  it("places every company exactly once", () => {
    const layout = buildLayout(data);
    expect(layout.byPlanet.size).toBe(4);
    for (const slug of ["zerodha", "groww", "stripe", "netflix"]) {
      expect(layout.byPlanet.has(slug)).toBe(true);
    }
  });

  it("keeps planets on their declared orbit", () => {
    const layout = buildLayout(data);
    for (const galaxy of layout.galaxies) {
      for (const system of galaxy.systems) {
        for (const placement of system.planets) {
          const radius = Math.hypot(placement.local[0], placement.local[2]);
          expect(radius).toBeCloseTo(placement.orbitRadius, 5);
        }
      }
      for (const placement of galaxy.drift) {
        const radius = Math.hypot(placement.local[0], placement.local[2]);
        expect(radius).toBeCloseTo(galaxy.driftOrbit, 5);
      }
    }
  });

  it("keeps galaxies from overlapping", () => {
    const layout = buildLayout(data);
    const [first, second] = layout.galaxies;
    expect(first && second).toBeTruthy();
    if (!first || !second) return;
    const distance = Math.hypot(
      first.position[0] - second.position[0],
      first.position[1] - second.position[1],
      first.position[2] - second.position[2],
    );
    expect(distance).toBeGreaterThan(first.radius + second.radius);
  });

  it("sizes planets by research depth and colours them by status", () => {
    expect(planetSize(planet("deep", "ACTIVE", 10))).toBeGreaterThan(planetSize(planet("thin")));
    expect(STATUS_COLORS.IPO).toBe("#a855f7");
  });

  it("reads niche-less companies as an uncharted orbit", () => {
    const layout = buildLayout(data);
    expect(layout.byPlanet.get("stripe")?.systemId).toBeNull();
    expect(layout.byPlanet.get("stripe")?.systemName).toBe("Uncharted orbit");
    expect(layout.byPlanet.get("zerodha")?.systemName).toBe("Discount Brokerage");
  });
});
