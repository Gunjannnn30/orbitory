-- Additive only: preserve existing Report rows and their export shortcuts.
BEGIN;
SET LOCAL lock_timeout = '2s';
CREATE TABLE "ReportSnapshot" (
    "reportId" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "contents" BYTEA NOT NULL,
    "sha256" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ReportSnapshot_pkey" PRIMARY KEY ("reportId"),
    CONSTRAINT "ReportSnapshot_contents_size" CHECK (octet_length("contents") BETWEEN 1 AND 524288),
    CONSTRAINT "ReportSnapshot_sha256_length" CHECK (length("sha256") = 64)
);
CREATE INDEX "ReportSnapshot_ownerId_createdAt_idx" ON "ReportSnapshot"("ownerId", "createdAt");
ALTER TABLE "ReportSnapshot" ADD CONSTRAINT "ReportSnapshot_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "Report"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ReportSnapshot" ADD CONSTRAINT "ReportSnapshot_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;
