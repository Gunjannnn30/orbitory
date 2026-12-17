import { createHash } from 'node:crypto';
import { Prisma, type ReportType } from '@prisma/client';
import { AppError } from '@/lib/errors';
import { generateCompanyReport, type ReportType as PDFType } from '@/lib/pdf';
import { prisma } from '@/lib/prisma';
import { loadDossier } from '@/server/dossier';

const MAX_BYTES = 512 * 1024;
const MAX_PER_ACCOUNT = 50;
export const noStore = { 'Cache-Control': 'private, no-store' } as const;
export const snapshotPath = (reportId: string) => `/api/reports/snapshots/${reportId}`;
export const pdfKind = (type: ReportType): PDFType => type === 'PM_METRICS' ? 'pm-metrics' : 'company-intelligence';
export const isMissingSnapshotTable = (error: unknown) =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2021' && String(error.meta?.table ?? '').endsWith('ReportSnapshot');

export async function listReportSnapshots(ownerId: string) {
  return prisma.reportSnapshot.findMany({
    where: { ownerId, report: { userId: ownerId } },
    orderBy: [{ createdAt: 'desc' }, { reportId: 'desc' }],
    take: MAX_PER_ACCOUNT,
    select: { reportId: true, companyName: true, fileName: true, createdAt: true, report: { select: { type: true } } },
  });
}

export async function saveReportSnapshot(ownerId: string, companyId: string, type: ReportType) {
  const company = await prisma.company.findUnique({ where: { id: companyId }, select: { slug: true } });
  const dossier = company ? await loadDossier(company.slug) : null;
  if (!dossier) throw new AppError(404, 'COMPANY_NOT_FOUND', 'Company not found.');
  const capturedAt = new Date();
  const kind = pdfKind(type);
  const contents = await generateCompanyReport(dossier, kind, capturedAt);
  if (!contents.byteLength || contents.byteLength > MAX_BYTES) {
    throw new AppError(413, 'SNAPSHOT_TOO_LARGE', 'This PDF is too large to store in your account. Download the current PDF instead.');
  }
  const safeSlug = dossier.slug.replace(/[^a-z0-9-]/gi, '-').slice(0, 80);
  const fileName = `orbitory-${safeSlug}-${kind}-${capturedAt.toISOString().slice(0, 10)}.pdf`;
  const sha256 = createHash('sha256').update(contents).digest('hex');
  try {
    return await prisma.$transaction(async tx => {
      const count = await tx.reportSnapshot.count({ where: { ownerId } });
      if (count >= MAX_PER_ACCOUNT) throw new AppError(409, 'SNAPSHOT_LIMIT', 'Your account has 50 saved PDFs. Delete one before saving another.');
      const report = await tx.report.create({ data: {
        companyId: dossier.id, userId: ownerId, type, status: 'COMPLETED', generatedAt: capturedAt,
        snapshot: { create: { ownerId, companyName: dossier.name, fileName, contents: Uint8Array.from(contents), sha256, createdAt: capturedAt } },
      }, select: { id: true, type: true, generatedAt: true } });
      return { ...report, fileName, fileUrl: snapshotPath(report.id) };
    }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2034') {
      throw new AppError(409, 'SNAPSHOT_CONFLICT', 'Another save finished at the same time. Try again.');
    }
    throw error;
  }
}
