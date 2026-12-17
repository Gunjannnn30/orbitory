import { NextResponse } from "next/server";
import { handleApi } from "@/server/http";
import { getUniverse } from "@/server/universe";

export const dynamic = "force-dynamic";

export async function GET() {
  return handleApi(async () => {
    const universe = await getUniverse();
    return NextResponse.json(universe);
  });
}
