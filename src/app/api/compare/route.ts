import { NextResponse, type NextRequest } from 'next/server';
import { handleApi, parseBody, requireUser } from '@/server/http';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';
import { validCompanySlugs, selectedDossiers } from '@/server/compare';

export async function GET(req: NextRequest) {
  return handleApi(async () => {
    const slugs = validCompanySlugs(req.nextUrl.searchParams.getAll('slug'));
    if (!slugs) return NextResponse.json({ error: 'Select two to five different companies.' }, { status: 400 });
    const companies = await selectedDossiers(slugs);
    if (!companies) return NextResponse.json({ error: 'One or more companies not found.' }, { status: 404 });
    return NextResponse.json({ companies });
  });
}

const body = z.object({ name: z.string().trim().min(2).max(120), companySlugs: z.array(z.string().max(80)).min(2).max(5) });
export async function POST(req: NextRequest) {
  return handleApi(async () => {
    const user = await requireUser(req);
    const input = await parseBody(req, body);
    const slugs = validCompanySlugs(input.companySlugs);
    if (!slugs) return NextResponse.json({ error: 'Select two to five different companies.' }, { status: 422 });
    const count = await prisma.company.count({ where: { slug: { in: slugs } } });
    if (count !== slugs.length) return NextResponse.json({ error: 'One or more companies not found.' }, { status: 404 });
    const companyIds = JSON.stringify(slugs);
    const existing = await prisma.savedComparison.findFirst({where: {userId:user.id, companyIds}});
    if (existing) return NextResponse.json({ comparison: existing });
    const comparison = await prisma.savedComparison.create({ data: { userId: user.id, name: input.name, companyIds } });
    return NextResponse.json({ comparison }, { status: 201 });
  });
}
