import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { handleApi, parseBody, requireUser } from '@/server/http';
import { prisma } from '@/lib/prisma';

const reportRequest = z.object({ companyId: z.string().min(1).max(100), type: z.enum(['COMPANY_INTELLIGENCE', 'PM_METRICS']) });

export async function GET(req: NextRequest) {
  return handleApi(async () => {
    const user = await requireUser(req);
    const reports = await prisma.report.findMany({
      where: { userId: user.id }, orderBy: { createdAt: 'desc' }, take: 50,
      include: { company: { select: { id: true, name: true, slug: true } } },
    });
    return NextResponse.json({ reports });
  });
}

export async function POST(req: NextRequest) {
  return handleApi(async () => {
    const user = await requireUser(req);
    const { companyId, type } = await parseBody(req, reportRequest);
    const company = await prisma.company.findUnique({ where: { id: companyId }, select: { id: true, slug: true } });
    if (!company) return NextResponse.json({ error: 'Company not found.' }, { status: 404 });
    const fileUrl = `/api/reports/download/${company.slug}/${type === 'PM_METRICS' ? 'pm-metrics' : 'company-intelligence'}`;
    const existing = await prisma.report.findFirst({ where: { userId: user.id, companyId, type, fileUrl } });
    if (existing) return NextResponse.json({ report: existing });
    const report = await prisma.report.create({ data: { userId: user.id, companyId, type, status: 'COMPLETED', fileUrl } });
    return NextResponse.json({ report }, { status: 201 });
  });
}
