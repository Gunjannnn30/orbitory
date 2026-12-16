// Shared shapes for the universe surface: galaxies (industries), solar systems
// (niches) and planets (companies). The server builds these from the database;
// the 3D scene, the rail and the list view all read the same objects.

export type PlanetStatus = "ACTIVE" | "ACQUIRED" | "CLOSED" | "IPO" | "UNKNOWN";

export type UniversePlanet = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  status: PlanetStatus | string;
  businessModel: string;
  researchStatus: string;
  founded: number | null;
  headquarters: string | null;
  counts: { products: number; timelineEvents: number; metrics: number; claims: number };
};

export type UniverseSystem = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  planets: UniversePlanet[];
};

export type UniverseGalaxy = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  color: string;
  planetCount: number;
  systems: UniverseSystem[];
  /** Companies in this galaxy with no niche yet: they orbit the core directly. */
  drift: UniversePlanet[];
};

export type UniverseData = {
  galaxies: UniverseGalaxy[];
  totals: { galaxies: number; systems: number; planets: number };
};

export type UniverseLevel = "universe" | "galaxy" | "system";

export type UniverseFocus =
  | { level: "universe" }
  | { level: "galaxy"; galaxySlug: string }
  | { level: "system"; galaxySlug: string; systemId: string };
