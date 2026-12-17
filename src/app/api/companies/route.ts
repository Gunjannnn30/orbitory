import { reviewedProfile, ownershipWhere, statusWhere } from "@/data/reviewed-profiles";
import { BusinessModel, CompanyStatus, OwnershipType, ResearchStatus, type Prisma } from "@prisma/client";
import { NextResponse, type NextRequest } from "next/server";
import { handleApi } from "@/server/http";
import { requireResearchEditor } from "@/server/authorization";
import { zerodha } from "@/data/zerodha-research";
import { prisma } from "@/lib/prisma";
import { companySearchSchema } from "@/lib/schemas";
import { z } from "zod";

export async function GET(req: Request) {
  return handleApi(async () => {
    const { searchParams } = new URL(req.url);
    const raw = Object.fromEntries(searchParams.entries());
    const parsed = companySearchSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid filters." } }, { status: 422 });
    }
    const { q, industry, niche, country, status, businessModel, ownership, researchStatus, sort, direction, limit, offset } = parsed.data;

    const where: Prisma.CompanyWhereInput = {};
    if (q) {
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { shortDescription: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
        { headquarters: { contains: q, mode: "insensitive" } },
      ];
    }
    if (industry) where.industries = { some: { industry: { slug: industry } } };
    if (country) where.headquarters = { contains: country, mode: "insensitive" };
    if (niche) where.niches = { some: { niche: { slug: niche } } };
    const conditions: Prisma.CompanyWhereInput[] = [];
    if (status && Object.hasOwn(CompanyStatus, status)) conditions.push(statusWhere(CompanyStatus[status as keyof typeof CompanyStatus]));
    if (ownership && Object.hasOwn(OwnershipType, ownership)) conditions.push(ownershipWhere(OwnershipType[ownership as keyof typeof OwnershipType]));
    if (conditions.length) where.AND = conditions;
    if (businessModel && businessModel in BusinessModel) where.businessModel = BusinessModel[businessModel as keyof typeof BusinessModel];
    if (researchStatus && researchStatus in ResearchStatus) where.researchStatus = ResearchStatus[researchStatus as keyof typeof ResearchStatus];

    const orderBy: Prisma.CompanyOrderByWithRelationInput = sort === "founded"
      ? { foundedAt: { sort: direction, nulls: "last" } }
      : { [sort]: direction };

    const [companies, total] = await Promise.all([
      prisma.company.findMany({
        where,
        orderBy,
        take: limit,
        skip: offset,
        include: {
          industries: { include: { industry: true } },
          niches: { include: { niche: true } },
          _count: { select: { products: true, timelineEvents: true, metrics: true, claims: true } },
        },
      }),
      prisma.company.count({ where }),
    ]);

    return NextResponse.json({
      companies: companies.map(reviewedProfile).map((c) => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        description: c.slug === "zerodha" ? zerodha.summary : c.shortDescription ?? c.description,
        foundedAt: c.foundedAt,
        headquarters: c.headquarters,
        website: c.website,
        logoUrl: c.logoUrl,
        companyStatus: c.companyStatus,
        ownershipType: c.ownershipType,
        businessModel: c.businessModel,
        researchStatus: c.researchStatus,
        lastResearchedAt: c.lastResearchedAt,
        industries: c.industries.map((i) => i.industry),
        niches: c.niches.map((n) => n.niche),
        counts: c._count,
      })),
      total,
      limit,
      offset,
    });
  });
}

export async function POST(req: NextRequest) {
  return handleApi(async () => {
    await requireResearchEditor(req);
    const body = await req.json().catch(() => null);
    // Minimal company creation for research workspace; full dossier fields handled in admin routes.
    const parsed = z.object({
      name: z.string().trim().min(2).max(120),
      slug: z.string().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
      description: z.string().max(2500).optional(),
    }).safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid company data." } }, { status: 422 });
    }
    const { name, slug, description } = parsed.data;
    const existing = await prisma.company.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: { code: "CONFLICT", message: "A company with this slug already exists." } }, { status: 409 });
    }
    const company = await prisma.company.create({ data: { name, slug, description, researchStatus: "UNRESEARCHED" } });
    return NextResponse.json({ company }, { status: 201 });
  });
}
