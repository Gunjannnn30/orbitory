import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { enforceRate, handleApi, requireUser } from '@/server/http';
import { isMissingSnapshotTable, noStore } from '@/server/report-snapshots';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
type Context = { params: Promise<{ id: string }> };
const notFound = () => NextResponse.json({ error: { message: 'Saved PDF not found.' } }, { status: 404, headers: noStore });
const valid = (id: string) => /^c[a-z0-9]{24}$/.test(id);

export async function GET(req: NextRequest, context: Context) {
  return handleApi(async () => {
    const user = await requireUser(req);
    const { id } = await context.params;
    if (!valid(id)) return notFound();
    try {
      const saved = await prisma.reportSnapshot.findFirst({
        where: { reportId: id, ownerId: user.id, report: { userId: user.id } },
        select: { fileName: true, contents: true },
      });
      if (!saved) return notFound();
      const fileName = /^[a-z0-9.-]+\.pdf$/.test(saved.fileName) ? saved.fileName : 'orbitory-snapshot.pdf';
      return new NextResponse(Uint8Array.from(saved.contents), { headers: {
        ...noStore,
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'X-Content-Type-Options': 'nosniff',
      } });
    } catch (error) {
      if (isMissingSnapshotTable(error)) return notFound();
      throw error;
    }
  });
}

export async function DELETE(req: NextRequest, context: Context) {
  return handleApi(async () => {
    const user = await requireUser(req);
    enforceRate(`delete-report-snapshot:${user.id}`, 20, 60_000);
    const { id } = await context.params;
    if (!valid(id)) return notFound();
    try {
      const result = await prisma.report.deleteMany({ where: { id, userId: user.id, snapshot: { ownerId: user.id } } });
      return result.count ? new NextResponse(null, { status: 204, headers: noStore }) : notFound();
    } catch (error) {
      if (isMissingSnapshotTable(error)) return notFound();
      throw error;
    }
  });
}
