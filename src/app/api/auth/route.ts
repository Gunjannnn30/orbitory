import { NextResponse, type NextRequest } from "next/server";
import { handleApi, requireUser, assertTrustedOrigin, enforceRate, clientIp } from "@/server/http";
import { getRequestUser } from "@/server/auth";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/schemas";
import { badRequest, unauthorized } from "@/lib/errors";
import bcrypt from "bcryptjs";

export async function GET(req: NextRequest) {
  return handleApi(async () => {
    const user = await getRequestUser(req);
    if (!user) return NextResponse.json({ user: null }, { status: 200 });
    return NextResponse.json({ user });
  });
}

export async function POST(req: NextRequest) {
  return handleApi(async () => {
    assertTrustedOrigin(req);
    enforceRate(`login:${clientIp(req)}`, 30, 600_000);
    const body = await req.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) throw badRequest("Invalid login payload.");

    const { identifier, password } = parsed.data;
    if (process.env.NODE_ENV === "production" && !(process.env.ORBITORY_ENABLE_LOCAL_DEMO === "1" && ["localhost", "127.0.0.1", "[::1]"].includes(req.nextUrl.hostname)) && ["pm@orbitory.demo", "pm_demo"].includes(identifier.toLowerCase())) throw unauthorized("Invalid email/username or password.");
    const user = await prisma.user.findFirst({
      where: { OR: [{ email: identifier }, { username: identifier }] },
    });
    if (!user) throw unauthorized("Invalid email/username or password.");

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw unauthorized("Invalid email/username or password.");

    // create session via server module
    const { createSession, sessionCookieOptions } = await import("@/server/session");
    const { token, expiresAt } = await createSession(user.id, {
      userAgent: req.headers.get("user-agent") ?? undefined,
      ip: (req).headers.get("x-forwarded-for") ?? undefined,
    });

    const res = NextResponse.json({ user: { id: user.id, email: user.email, username: user.username, name: user.name } });
    res.cookies.set("orbitory_session", token, sessionCookieOptions(expiresAt));
    return res;
  });
}

export async function PUT(req: NextRequest) {
  return handleApi(async () => {
    const user = await requireUser(req);
    await prisma.session.deleteMany({ where: { userId: user.id } });
    const res = NextResponse.json({ ok: true });
    res.cookies.set("orbitory_session", "", { maxAge: 0, path: "/" });
    return res;
  });
}
