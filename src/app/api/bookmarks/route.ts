import { NextResponse, type NextRequest } from 'next/server';
import { Prisma } from '@prisma/client';
import { z } from 'zod';
import { handleApi, parseBody, requireUser } from '@/server/http';
import { badRequest, conflict, notFound } from '@/lib/errors';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

const slug = z.string().regex(/^[a-z0-9-]{1,80}$/);
const request = z.discriminatedUnion('action', [
  z.object({action:z.literal('set'),slug,saved:z.boolean()}),
  z.object({action:z.literal('import'),slugs:z.array(slug).min(1).max(100)}),
]);
const privateHeaders = {'Cache-Control':'private, no-store'};
const collectionId = (userId:string) => `orbitory-bookmarks:${userId}`;

function listBookmarks(db: Prisma.TransactionClient, id:string, userId:string) {
  return db.collectionItem.findMany({where:{collectionId:id,collection:{userId,visibility:'PRIVATE'},relatedEntityType:'company'},orderBy:{addedAt:'desc'},take:500,select:{company:{select:{slug:true,name:true}}}});
}

export async function GET(req:NextRequest) {
  return handleApi(async()=>{
    const user=await requireUser(req);
    const found=await listBookmarks(prisma,collectionId(user.id),user.id);
    return NextResponse.json({entries:found.flatMap(row=>row.company ? [row.company] : [])},{headers:privateHeaders});
  });
}

export async function POST(req:NextRequest) {
  return handleApi(async()=>{
    const user=await requireUser(req);
    const input=await parseBody(req,request);
    const id=collectionId(user.id);
    try {
      const result=await prisma.$transaction(async db=>{
        const list=await db.userCollection.upsert({where:{id},create:{id,userId:user.id,name:'Bookmarks',visibility:'PRIVATE'},update:{},select:{userId:true,visibility:true}});
        if(list.userId!==user.id || list.visibility!=='PRIVATE') throw conflict('The private bookmark list could not be opened.');
        if(input.action==='set' && !input.saved) {
          await db.collectionItem.deleteMany({where:{collectionId:id,collection:{userId:user.id},relatedEntityType:'company',company:{slug:input.slug}}});
        } else {
          const requested=[...new Set(input.action==='set' ? [input.slug] : input.slugs)];
          const companies=await db.company.findMany({where:{slug:{in:requested}},select:{id:true,slug:true}});
          if(input.action==='set' && companies.length!==1) throw notFound('Company not found.');
          if(!companies.length) throw badRequest('No current company records match these bookmarks.');
          const existing=await db.collectionItem.findMany({where:{collectionId:id,relatedEntityType:'company'},select:{relatedEntityId:true}});
          const set=new Set(existing.map(row=>row.relatedEntityId));
          const added=companies.filter(c=>!set.has(c.id));
          if(existing.length+added.length>500) throw badRequest('Archive a bookmark before adding more than 500.');
          if(added.length) await db.collectionItem.createMany({data:added.map(c=>({collectionId:id,relatedEntityType:'company',relatedEntityId:c.id}))});
        }
        const found=await listBookmarks(db,id,user.id);
        return found.flatMap(row=>row.company ? [row.company] : []);
      },{isolationLevel:Prisma.TransactionIsolationLevel.Serializable});
      return NextResponse.json({entries:result},{headers:privateHeaders});
    } catch(error) {
      if(error instanceof Prisma.PrismaClientKnownRequestError && ['P2034','P2002'].includes(error.code)) throw conflict('The bookmark list changed on another device. Reload and try again.');
      throw error;
    }
  });
}
