import { NextResponse } from 'next/server';
import { handleApi } from '@/server/http';
import { generateCompanyReport, isReportType } from '@/lib/pdf';
import { loadDossier } from '@/server/dossier';

export const runtime = 'nodejs';

export async function GET(_req: Request, { params }: { params: Promise<{ filename?: string[] }> }) {
  return handleApi(async () => {
    const parts = (await params).filename ?? [];
    const [slug, type] = parts;
    if (parts.length !== 2 || !/^[a-z0-9][a-z0-9-]{0,79}$/.test(slug ?? '') || !isReportType(type)) {
      return NextResponse.json({ error: 'Report not found.' }, { status: 404 });
    }
    const company = await loadDossier(slug!);
    if (!company) return NextResponse.json({ error: 'Company not found.' }, { status: 404 });
    const pdf = await generateCompanyReport(company, type);
    return new NextResponse(Uint8Array.from(pdf), { headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="orbitory-${slug}-${type}.pdf"`,
      'Cache-Control': 'public, max-age=300',
    } });
  });
}
