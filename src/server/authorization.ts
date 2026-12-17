import type { NextRequest } from "next/server";
import { requireUser } from "@/server/http";
import { AppError } from "@/lib/errors";
import { notFound } from "@/lib/errors";
import { prisma } from "@/lib/prisma";

export async function requireCompany(companyId: string) {
  const company = await prisma.company.findUnique({ where: { id: companyId } });
  if (!company) throw notFound("Company not found.");
  return company;
}

export async function getCompanyOrThrow(companyId: string) {
  return requireCompany(companyId);
}

export function isResearchEditor(id: string) {
  // Verify by an operator-pinned database identity, not a self-registered email.
  const allowed = (process.env.RESEARCH_EDITOR_IDS ?? "").split(",").map(s => s.trim());
  return Boolean(id) && allowed.includes(id);
}

export async function requireResearchEditor(req: NextRequest) {
  const user = await requireUser(req);
  if (!isResearchEditor(user.id)) throw new AppError(403, "FORBIDDEN", "Research editing is restricted.");
  return user;
}
