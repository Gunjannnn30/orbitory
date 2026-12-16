import type { UniverseData, UniverseGalaxy, UniversePlanet, UniverseSystem } from "./types";

export type Vec3 = [number, number, number];

export const STATUS_COLORS: Record<string, string> = {
  ACTIVE: "#34d399",
  ACQUIRED: "#60a5fa",
  IPO: "#a855f7",
  CLOSED: "#f87171",
  UNKNOWN: "#94a3b8",
};

export const STATUS_LABELS: Array<{ status: string; label: string; color: string }> = [
  { status: "ACTIVE", label: "Active", color: STATUS_COLORS.ACTIVE! },
  { status: "IPO", label: "Public", color: STATUS_COLORS.IPO! },
  { status: "ACQUIRED", label: "Acquired", color: STATUS_COLORS.ACQUIRED! },
  { status: "CLOSED", label: "Closed", color: STATUS_COLORS.CLOSED! },
];

export type PlanetPlacement = {
  planet: UniversePlanet;
  galaxySlug: string;
  systemId: string | null;
  systemName: string;
  color: string;
  size: number;
  /** Position inside the rotating system group. */
  local: Vec3;
  orbitRadius: number;
};

export type SystemPlacement = {
  system: UniverseSystem;
  /** World position of the system hub. */
  position: Vec3;
  phase: number;
  spin: number;
  planetOrbit: number;
  planets: PlanetPlacement[];
};

export type GalaxyPlacement = {
  galaxy: UniverseGalaxy;
  position: Vec3;
  radius: number;
  tilt: number;
  spin: number;
  systems: SystemPlacement[];
  drift: PlanetPlacement[];
  driftOrbit: number;
};

export type UniverseLayout = {
  galaxies: GalaxyPlacement[];
  byGalaxy: Map<string, GalaxyPlacement>;
  byPlanet: Map<string, PlanetPlacement>;
  bounds: number;
};

/** FNV-1a. Stable across server and client, so the scene never re-shuffles. */
export function hashString(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic 0..1 from a string and a salt. */
export function unit(seed: string, salt: number): number {
  return (hashString(`${seed}:${salt}`) % 100000) / 100000;
}

/** Bigger planets are better researched: research depth reads as mass. */
export function planetSize(planet: UniversePlanet): number {
  const depth =
    planet.counts.claims + planet.counts.timelineEvents + planet.counts.metrics + planet.counts.products;
  return (0.95 + Math.min(depth, 24) * 0.042) * 1.4;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function orbitRing(count: number, index: number, phase: number): number {
  if (count <= 1) return phase;
  return (index / count) * Math.PI * 2 + phase;
}

export function buildLayout(data: UniverseData): UniverseLayout {
  const galaxies: GalaxyPlacement[] = [];
  const byGalaxy = new Map<string, GalaxyPlacement>();
  const byPlanet = new Map<string, PlanetPlacement>();
  const total = Math.max(data.galaxies.length, 1);

  data.galaxies.forEach((galaxy, index) => {
    const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
    const ring = index % 2 === 0 ? 138 : 226;
    const radius = clamp(17 + galaxy.planetCount * 1.7, 19, 36);
    const position: Vec3 = [
      Math.cos(angle) * ring,
      (unit(galaxy.slug, 3) - 0.5) * 38,
      Math.sin(angle) * ring,
    ];

    const systems: SystemPlacement[] = galaxy.systems.map((system, systemIndex) => {
      const phase = unit(system.slug, 11) * Math.PI * 2;
      const systemAngle = orbitRing(galaxy.systems.length, systemIndex, phase);
      const hubDistance = radius * 0.56;
      const planetOrbit = clamp(3.6 + system.planets.length * 1.15, 4.6, 10);
      const planetPhase = unit(system.slug, 17) * Math.PI * 2;

      const planets: PlanetPlacement[] = system.planets.map((planet, planetIndex) => {
        const a = orbitRing(system.planets.length, planetIndex, planetPhase);
        const y = (unit(planet.slug, 23) - 0.5) * 2.4;
        return {
          planet,
          galaxySlug: galaxy.slug,
          systemId: system.id,
          systemName: system.name,
          color: STATUS_COLORS[planet.status] ?? STATUS_COLORS.UNKNOWN!,
          size: planetSize(planet),
          local: [Math.cos(a) * planetOrbit, y, Math.sin(a) * planetOrbit] as Vec3,
          orbitRadius: planetOrbit,
        };
      });

      return {
        system,
        position: [Math.cos(systemAngle) * hubDistance, (unit(system.slug, 29) - 0.5) * 8, Math.sin(systemAngle) * hubDistance] as Vec3,
        phase,
        spin: 0.018 + unit(system.slug, 31) * 0.03,
        planetOrbit,
        planets,
      };
    });

    const driftOrbit = radius * 0.94;
    const driftPhase = unit(galaxy.slug, 37) * Math.PI * 2;
    const drift: PlanetPlacement[] = galaxy.drift.map((planet, planetIndex) => {
      const a = orbitRing(galaxy.drift.length, planetIndex, driftPhase);
      return {
        planet,
        galaxySlug: galaxy.slug,
        systemId: null,
        systemName: "Uncharted orbit",
        color: STATUS_COLORS[planet.status] ?? STATUS_COLORS.UNKNOWN!,
        size: planetSize(planet),
        local: [Math.cos(a) * driftOrbit, (unit(planet.slug, 41) - 0.5) * 5, Math.sin(a) * driftOrbit] as Vec3,
        orbitRadius: driftOrbit,
      };
    });

    const placement: GalaxyPlacement = {
      galaxy,
      position,
      radius,
      tilt: (unit(galaxy.slug, 43) - 0.5) * 0.22,
      spin: 0.008 + unit(galaxy.slug, 47) * 0.012,
      systems,
      drift,
      driftOrbit,
    };

    galaxies.push(placement);
    byGalaxy.set(galaxy.slug, placement);
    for (const system of systems) {
      for (const planet of system.planets) byPlanet.set(planet.planet.slug, planet);
    }
    for (const planet of drift) byPlanet.set(planet.planet.slug, planet);
  });

  const bounds = 226 + 36 + 60;
  return { galaxies, byGalaxy, byPlanet, bounds };
}

/** Short, human label for a planet: "Fintech · Discount Brokerage". */
export function planetContext(planet: PlanetPlacement): string {
  const galaxy = planet.galaxySlug;
  return planet.systemId ? planet.systemName : galaxy;
}

export function findPlanet(layout: UniverseLayout, slug: string): PlanetPlacement | null {
  return layout.byPlanet.get(slug) ?? null;
}

export function systemWorldPosition(galaxy: GalaxyPlacement, systemId: string): Vec3 | null {
  const system = galaxy.systems.find((s) => s.system.id === systemId);
  if (!system) return null;
  return [
    galaxy.position[0] + system.position[0],
    galaxy.position[1] + system.position[1],
    galaxy.position[2] + system.position[2],
  ];
}

export function planetsOfGalaxy(galaxy: UniverseGalaxy): number {
  return galaxy.planetCount;
}
