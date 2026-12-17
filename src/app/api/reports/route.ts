import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { enforceRate, handleApi, parseBody, requireUser } from '@/server/http';
import { isMissingSnapshotTable, listReportSnapshots, noStore, saveReportSnapshot, snapshotPath } from '@/server/report-snapshots';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const reportRequest = z.object({ companyId: z.string().min(1).max(100), type: z.enum(['COMPANY_INTELLIGENCE', 'PM_METRICS']) });
const storageUnavailable = () => NextResponse.json({ error: { message: 'Private PDF storage is not available yet. You can still download the current report.' } }, { status: 503, headers: noStore });

export async function GET(req: NextRequest) {
  return handleApi(async () => {
    const user = await requireUser(req);
    try {
      const snapshots = await listReportSnapshots(user.id);
      const reports = snapshots.map(s => ({ id:s.reportId, companyName:s.companyName, type:s.report.type, fileName:s.fileName, generatedAt:s.createdAt, fileUrl:snapshotPath(s.reportId) }));
      return NextResponse.json({ reports }, { headers: noStore });
    } catch (error) {
      if (isMissingSnapshotTable(error)) return storageUnavailable();
      throw error;
    }
  });
}

export async function POST(req: NextRequest) {
  return handleApi(async () => {
    const user = await requireUser(req);
    enforceRate(`save-report-snapshot:${user.id}`, 10, 60_000);
    const { companyId, type } = await parseBody(req, reportRequest);
    try {
      const report = await saveReportSnapshot(user.id, companyId, type);
      return NextResponse.json({ report }, { status: 201, headers: noStore });
    } catch (error) {
      if (isMissingSnapshotTable(error)) return storageUnavailable();
      throw error;
    }
  });
}
