import { NextResponse, type NextRequest } from 'next/server';
import PDFDocument from 'pdfkit';
import { handleApi } from '@/server/http';
import { comparisonReference, comparisonRows, selectedDossiers, validCompanySlugs } from '@/server/compare';

export const runtime = 'nodejs';
export async function GET(req: NextRequest) {
  return handleApi(async () => {
    const slugs = validCompanySlugs(req.nextUrl.searchParams.getAll('slug'));
    if (!slugs) return NextResponse.json({error:'Select two to five different companies.'},{status:400});
    const companies = await selectedDossiers(slugs);
    if (!companies) return NextResponse.json({error:'Company not found.'},{status:404});
    const bytes = await new Promise<Buffer>((resolve, reject) => {
      const pdf = new PDFDocument({size:'A4', margin:46, info:{Title:'Orbitory | Company comparison'}});
      const chunks: Buffer[] = [];
      pdf.on('data', (chunk: Buffer)=>chunks.push(chunk)); pdf.on('end',()=>resolve(Buffer.concat(chunks))); pdf.on('error',reject);
      const text = (v:string)=>v.replaceAll('₹','INR ');
      pdf.font('Helvetica-Bold').fontSize(23).fillColor('#1f2050').text('Orbitory | Company comparison');
      pdf.moveDown(.4).font('Helvetica').fontSize(10).text(`Generated ${new Date().toISOString().slice(0,10)} (UTC) | Based on the current dossiers.`);
      pdf.moveDown(.3).text('Financial series are not compared without matching definitions, periods and units.');
      companies.forEach(c=>{
        if (pdf.y > 535) pdf.addPage();
        pdf.moveDown(.9).font('Helvetica-Bold').fontSize(15).fillColor('#282968').text(text(c.name));
        comparisonRows.forEach(([label,read])=>{
          pdf.font('Helvetica-Bold').fontSize(9).fillColor('#29344a').text(`${label}: `,{continued:true});
          pdf.font('Helvetica').text(text(read(c))).moveDown(.18);
        });
        const ref = comparisonReference(c);
        if (ref) pdf.font('Helvetica').fontSize(9).fillColor('#3a3ba1').text(ref.name,{link:ref.url,underline:true});
      });
      pdf.end();
    });
    return new NextResponse(Uint8Array.from(bytes), {headers:{'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="orbitory-company-comparison.pdf"'}});
  });
}
