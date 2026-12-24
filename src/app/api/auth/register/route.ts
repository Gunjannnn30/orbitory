import { NextResponse, type NextRequest } from "next/server";
import { handleApi, assertTrustedOrigin, enforceRate, clientIp } from "@/server/http";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/schemas";
import { conflict, badRequest } from "@/lib/errors";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  return handleApi(async () => {
    assertTrustedOrigin(req);
    enforceRate(`register:${clientIp(req)}`, 20, 1_800_000);
    const body = await req.json().catch(() => null);
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message;
      throw badRequest(firstIssue || "Please check your registration details.");
    }

    const { email, username, name, password } = parsed.data;

    const existing = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });
    if (existing) {
      throw conflict(
        existing.email === email ? "An account with this email already exists." : "Username is already taken.",
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: { email, username, name, passwordHash },
    });
    await prisma.userSettings.create({ data: { userId: user.id, theme: "dark" } });

    const { createSession, sessionCookieOptions } = await import("@/server/session");
    const { token, expiresAt } = await createSession(user.id, {
      userAgent: req.headers.get("user-agent") ?? undefined,
      ip: req.headers.get("x-forwarded-for") ?? undefined,
    });

    const res = NextResponse.json(
      { user: { id: user.id, email: user.email, username: user.username, name: user.name } },
      { status: 201 },
    );
    res.cookies.set("orbitory_session", token, sessionCookieOptions(expiresAt));
    return res;
  });
}
