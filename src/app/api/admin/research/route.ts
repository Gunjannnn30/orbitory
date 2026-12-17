import { NextResponse, type NextRequest } from 'next/server';
import { ConfidenceLevel, EvidenceStatus, Prisma, SourceType } from '@prisma/client';
import { z } from 'zod';
import { requireResearchEditor } from '@/server/authorization';
import { handleApi, parseBody } from '@/server/http';
import { badRequest, conflict, notFound } from '@/lib/errors';
import { prisma } from '@/lib/prisma';

const id = z.string().trim().min(1).max(120);
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => {
  const d = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10) === value;
}, 'Use a real calendar date.').or(z.literal('')).default('');
const sourceLink = z.string().trim().url().max(1700).refine(value => {
  try { const u = new URL(value); return u.protocol === 'https:' && !u.username && !u.password && ![...u.searchParams.keys()].some(k=>/^(api[_-]?key|token|access[_-]?token|secret|password|signature)$/i.test(k)); }
  catch { return false; }
},'Use an HTTPS source URL without credentials.');
const sourceEditor = z.object({
  action: z.literal('save-source'), id: id.optional(), url: sourceLink,
  title: z.string().trim().min(2).max(220), publisher: z.string().trim().max(180).default(''),
  author: z.string().trim().max(180).default(''), publishedAt: date, accessedAt: date,
  sourceType: z.nativeEnum(SourceType),
});
const claimEditor = z.object({
  action: z.literal('save-claim'), id: id.optional(), revision:z.string().datetime().optional(), companyId: id,
  claimText: z.string().trim().min(6).max(2500), evidenceStatus: z.nativeEnum(EvidenceStatus),
  confidence: z.nativeEnum(ConfidenceLevel), verificationStatus: z.enum(['pending','reviewed','disputed']).default('pending'),
  citations: z.array(z.object({ sourceId:id, supportingContext:z.string().trim().max(800).default('') })).max(12),
});
const editSchema = z.discriminatedUnion('action',[sourceEditor,claimEditor,z.object({action:z.literal('delete-source'),id})]);
const sourceRefs = { claims:true, metricObservations:true, strategicDecisions:true, timelineEvents:true } as const;
const dateValue = (s:string) => s ? new Date(`${s}T00:00:00Z`) : null;
const primary = new Set<SourceType>(['COMPANY_FILING','COMPANY_ANNOUNCEMENT','COMPANY_DOCUMENTATION','REGULATORY_FILING']);

export async function GET(req: NextRequest) {
  return handleApi(async () => {
    await requireResearchEditor(req);
    const companyId = req.nextUrl.searchParams.get('company')?.slice(0,120) ?? '';
    const dialog = req.nextUrl.searchParams.get('source')?.trim().slice(0,160) ?? '';
    const [companies,sources,claims] = await Promise.all([
      prisma.company.findMany({orderBy:{name:'asc'}, take:500, select:{id:true,name:true,slug:true}}),
      prisma.source.findMany({where:dialog ? {OR:[{title:{contains:dialog,mode:'insensitive'}},{url:{contains:dialog,mode:'insensitive'}}]} : {}, orderBy:{title:'asc'},take:250, include:{_count:{select:sourceRefs}}}),
      companyId ? prisma.claim.findMany({where:{companyId},orderBy:{updatedAt:'desc'},take:80,include:{sources:{include:{source: true}}}}) : Promise.resolve([]),
    ]);
    return NextResponse.json({companies,sources,claims},{headers:{'Cache-Control':'private, no-store'}});
  });
}

export async function POST(req: NextRequest) {
  return handleApi(async () => {
    const user = await requireResearchEditor(req);
    const input = await parseBody(req,editSchema);
    try {
      const result = await prisma.$transaction(async db=>{
        if (input.action === 'save-source') {
          const url = new URL(input.url);
          const data = { ...input, url:url.href, author:input.author || null, publisher:input.publisher || null, publishedAt:dateValue(input.publishedAt), accessedAt:dateValue(input.accessedAt) };
          if (data.publishedAt && data.accessedAt && data.accessedAt < data.publishedAt) throw badRequest('Retrieval date cannot precede publication.');
          const duplicate = await db.source.findFirst({where:{url:data.url, ...(input.id ? {id:{not:input.id}} : {})},select:{id:true}});
          if (duplicate) throw conflict('This address is already in the source registry.');
          const clean = {url:data.url,title:data.title,sourceType:data.sourceType,publisher:data.publisher,author:data.author,publishedAt:data.publishedAt,accessedAt:data.accessedAt};
          if (!input.id) return db.source.create({data:clean});
          const existing = await db.source.findUnique({where:{id:input.id},include:{_count:{select:sourceRefs}}});
          if (!existing) throw notFound('Source not found.');
          if (existing.url !== clean.url && Object.values(existing._count).some(n=>n>0)) throw conflict('This source is already cited. Create a new source, then update the links that should point to it.');
          return db.source.update({where:{id:input.id},data:clean});
        }
        if (input.action === 'delete-source') {
          const s = await db.source.findUnique({where:{id:input.id},include:{_count:{select:sourceRefs}}});
          if (!s) throw notFound('Source not found.');
          if (Object.values(s._count).some(n=>n>0)) throw conflict('Unlink this source from all research before deleting it.');
          await db.source.delete({where:{id:input.id}});
          return {id:input.id,deleted:true};
        }
        const company = await db.company.findUnique({where:{id:input.companyId},select:{id:true}});
        if (!company) throw notFound('Company not found.');
        const ids = [...new Set(input.citations.map(c=>c.sourceId))];
        if (ids.length !== input.citations.length) throw badRequest('Cite each source at most once.');
        if (['VERIFIED','REPORTED','ESTIMATED'].includes(input.evidenceStatus) && !ids.length) throw badRequest('This evidence label requires at least one citation.');
        const sources = await db.source.findMany({where:{id:{in:ids}}});
        if (sources.length !== ids.length) throw badRequest('One selected source is no longer available.');
        if (input.evidenceStatus === 'VERIFIED' && (!sources.some(s=>primary.has(s.sourceType) && s.accessedAt) || input.verificationStatus !== 'reviewed')) throw badRequest('Mark a claim verified only after review with a retrieved primary source.');
        const values = {claimText:input.claimText,evidenceStatus:input.evidenceStatus,confidence:input.confidence,verificationStatus:input.verificationStatus};
        if (input.id) {
          const old = await db.claim.findFirst({where:{id:input.id,companyId:company.id},select:{updatedAt:true}});
          if (!old) throw notFound('Claim not found for this company.');
          if (!input.revision || old.updatedAt.toISOString() !== input.revision) throw conflict('This claim changed since you opened it. Reload before saving.');
        }
        const claim = input.id ? await db.claim.update({where:{id:input.id},data:values}) : await db.claim.create({data:{...values,companyId:company.id}});
        if (input.id) await db.claimSource.deleteMany({where:{claimId:claim.id}});
        if (ids.length) await db.claimSource.createMany({data:input.citations.map(c=>({claimId:claim.id,sourceId:c.sourceId,supportingContext:c.supportingContext || null}))});
        await db.researchEdit.create({data:{userId:user.id,companyId:company.id,field:'claim',summary: input.id ? 'Updated evidence and citation links.' : 'Added a claim and its evidence.'}});
        await db.company.update({where:{id:company.id},data:{lastResearchedAt:new Date()}});
        return claim;
      },{isolationLevel:Prisma.TransactionIsolationLevel.Serializable});
      return NextResponse.json({result},{headers:{'Cache-Control':'private, no-store'}});
    } catch(error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2034') throw conflict('Another research change was saved first. Reload and try again.');
      throw error;
    }
  });
}
