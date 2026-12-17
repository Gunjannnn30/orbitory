import { UniverseExperience } from "@/components/universe/universe-experience";
import { EMPTY_UNIVERSE, getUniverse } from "@/server/universe";
import type { UniverseData } from "@/components/universe/types";

export const dynamic = "force-dynamic";

export default async function UniversePage() {
  let data: UniverseData = EMPTY_UNIVERSE;
  let loadError: string | null = null;

  try {
    data = await getUniverse();
  } catch (error) {
    console.error("Universe data unavailable", error);
    loadError = "Orbitory could not reach its database, so the universe cannot be drawn right now.";
  }

  return <UniverseExperience data={data} loadError={loadError} />;
}
