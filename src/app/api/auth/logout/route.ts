import { NextResponse, type NextRequest } from "next/server";
import { handleApi, requireUser } from "@/server/http";
import { endRequestSession } from "@/server/auth";

export async function POST(req: NextRequest) {
  return handleApi(async () => {
    await requireUser(req);
    await endRequestSession(req);
    const res = NextResponse.json({ ok: true });
    res.cookies.set("orbitory_session", "", { maxAge: 0, path: "/" });
    return res;
  });
}
