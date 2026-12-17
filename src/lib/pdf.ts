import { checkedOn, formatObservation, researchCase } from "@/data/company-research";
import PDFDocument from 'pdfkit';
import { fieldNotes, growwListing } from '@/data/field-notes';
import type { Dossier } from '@/server/dossier';
import { brokerageMetricTree, caseSources, marginBook, retrieved, zerodha } from '@/data/zerodha-research';

export const reportTypes = ['company-intelligence', 'pm-metrics'] as const;
export type ReportType = typeof reportTypes[number];
export function isReportType(value: string | undefined): value is ReportType {
  return reportTypes.includes(value as ReportType);
}

function pdfText(text: string) {
  return text.replaceAll('₹', 'INR ').replace(/[−–—]/g, '-').replaceAll('×', 'x');
}

export function generateCompanyReport(company: Dossier, type: ReportType, now = new Date()): Promise<Buffer> {
  const featured = company.slug === 'zerodha';
  const study = researchCase(company.slug);
  const note = Object.hasOwn(fieldNotes, company.slug) ? fieldNotes[company.slug] : undefined;
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 48, info: { Title: `Orbitory | ${company.name}`, Author: 'Orbitory' } });
    const chunks: Buffer[] = [];
    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('error', reject);
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    const heading = (text: string, size = 17) => {
      if (doc.y > 720) doc.addPage();
      doc.moveDown(0.45).font('Helvetica-Bold').fontSize(size).fillColor('#17173a').text(pdfText(text)).moveDown(0.28);
    };
    const line = (text: string) => doc.font('Helvetica').fontSize(10).fillColor('#28324a').text(pdfText(text), { lineGap: 2 }).moveDown(0.5);
    const link = (label: string, url: string) => {
      if (/^https?:\/\//i.test(url)) doc.font('Helvetica').fontSize(9).fillColor('#3a3ba1').text(pdfText(label), { link: url, underline: true }).moveDown(0.3);
    };
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#4a3fa2').text('ORBITORY / RESEARCH NOTES').moveDown(0.8);
    heading(company.name, 28);
    line(`${type === 'pm-metrics' ? 'PM metrics report' : 'Company intelligence report'} | Generated ${now.toISOString().slice(0, 10)} (UTC)`);
    line(company.shortDescription ?? company.description ?? 'No company summary on file.');
    if (type === 'company-intelligence') {
      if (study) {
        heading(study.title);
        study.facts.forEach(f => { heading(f.title, 11); line(f.text); f.sources.forEach(s => link(s.title,s.url)); });
        line(`PM interpretation: ${study.interpretation}`); line(`Test to run: ${study.test}`); line(`Guardrail: ${study.guardrail}`);
      }
      if (note && !study) { heading(note.title); line(`${note.kind ?? 'Primary company source'}: ${note.observation}`); line(`PM research question: ${note.question}`); }
      heading('Company and customer');
      line([company.headquarters, company.foundedAt?.getUTCFullYear(), company.businessModel, company.ownershipType].filter(Boolean).join(' | '));
      if (company.website) link('Company website', company.website);
      if (featured) { line(zerodha.origin); line(`PM interpretation: ${zerodha.customer}`); line(zerodha.economics); }
      heading('Milestones');
      if (featured) zerodha.milestones.forEach(m => { line(`${m.period} | ${m.title}: ${m.text}`); link(caseSources[m.source].name, caseSources[m.source].url); });
      else if (study) line('See the dated, source-checked events above.');
      else if (company.timelineEvents.length) company.timelineEvents.slice(0, 25).forEach(e => line(`${e.eventDate?.toISOString().slice(0, 10) ?? 'Undated'} | ${e.title} [${e.evidenceStatus}]. ${e.description ?? ''}`));
      else line('No milestones in the current dossier.');
      heading('Product portfolio');
      if (company.products.length) company.products.forEach(p => line(`${p.name}: ${p.description ?? 'Description unavailable.'}`));
      else line('No products recorded.');
      heading('Competitor landscape');
      if (company.asCompetitor.length) company.asCompetitor.forEach(c => line(`${c.competitor.name} | ${c.relationshipType.replaceAll('_', ' ').toLowerCase()}. ${c.notes ?? ''}`));
      else line('No competitor relationships recorded.');
      heading('Decisions, risks and lessons');
      if (featured) { line(zerodha.risks); line(`PM interpretation: ${zerodha.lesson}`); }
      else if (study) line('See the PM interpretation, test and guardrail above.');
      else if (company.strategicDecisions.length) company.strategicDecisions.slice(0, 12).forEach(d => line(`${d.title} [${d.evidenceStatus}]. ${d.decision ?? ''} ${d.documentedOutcome ?? ''} ${d.limitations ?? ''}`));
      else line('No decisions recorded. Lack of a documented failure is not evidence there were none.');
    }
    heading('PM metrics');
    if (note) { line(`Suggested metric, not a company observation: ${note.metric}. ${note.formula}. ${note.caution}`); }
    if (featured) {
      line('Historical company disclosures: margin trading facility book. Rounded snapshots; not revenue or customer profit.');
      if (doc.y > 690) doc.addPage();
      marginBook.forEach(m => {
        line(`${m.period}: approximately INR ${m.crore.toLocaleString('en-IN')} crore [company reported]`);
        const x = doc.x, y = doc.y;
        doc.rect(x, y, 180, 6).fill('#deddf3'); doc.rect(x, y, 180 * m.crore / 5000, 6).fill('#6554b7');
        doc.y = y + 10;
        link(caseSources[m.source].name, caseSources[m.source].url);
      });
      line('The following are suggested measures, not observed Zerodha performance. No public values are provided here.');
      brokerageMetricTree.forEach(b => {
        heading(b.stage, 13);
        b.metrics.forEach(m => { heading(m.name, 11); line(`${m.definition} Formula: ${m.formula}. Caveat: ${m.caveat}`); });
      });
    } else if (study) {
      line('Historical company-reported values. Suggested metrics are not observed performance.');
      study.metrics.forEach(series => {
        heading(series.name, 13); line(series.definition);
        const max = series.unit === '%' ? 100 : Math.max(...series.observations.map(o => o.value));
        series.observations.forEach(o => {
          if (doc.y > 712) doc.addPage();
          line(`${o.period} | ${formatObservation(o.value,series.unit)} [company reported]`);
          const x = doc.x, y = doc.y;
          doc.rect(x,y,160,5).fill('#deddf3'); doc.rect(x,y,160 * o.value / max,5).fill('#6554b7');
          doc.y = y + 8;
          link(o.source.title,o.source.url);
        });
        line(series.caveat);
      });
    } else if (company.metrics.length) {
      company.metrics.slice(0, 30).forEach(m => {
        heading(m.metricDefinition.name, 11);
        line(`${m.valueText ?? m.value?.toString() ?? 'Unavailable'} ${m.unit ?? ''} | ${m.valueType} | Period end: ${m.periodEnd?.toISOString().slice(0, 10) ?? 'not specified'}`);
        if (m.metricDefinition.formula) line(`Formula: ${m.metricDefinition.formula}`);
        if (m.notes) line(m.notes);
        m.sources.forEach(({source}) => link(source.title, source.url));
      });
    } else line('No measured values in the current dossier.');
    heading('Sources and limits');
    if (study) {
      line(`Sources retrieved ${checkedOn}. A filing is a primary company disclosure; company operational metrics are not implicitly audited.`);
      const evidence = [...study.facts.flatMap(f=>f.sources),...study.metrics.flatMap(m=>m.observations.map(o=>o.source))];
      new Map(evidence.map(s=>[s.url,s])).forEach(s=>{link(s.title,s.url); line(`${s.kind}${s.date ? ` | Published ${s.date}` : ''} | ${s.url}`);});
    }
    if (note && !study) { link(note.source, note.url); line(`Retrieved ${retrieved}. ${note.url}`); }
    if (company.slug === "groww") { link(growwListing.name, growwListing.url); line(growwListing.url); }
    if (featured) {
      line(`Primary company material retrieved ${retrieved}. Company disclosures are labeled as reported, not independently audited by Orbitory. Interpretations are separate.`);
      Object.values(caseSources).forEach(s => { link(s.name, s.url); line(s.url); });
    } else {
      if (!company.claims.length && !study) line('No claim citations recorded. Treat this dossier as a research starting point.');
      company.claims.forEach(c => {
        line(`${c.claimText} [${c.sources.length ? `${c.evidenceStatus} | Confidence: ${c.confidence}` : "No citation recorded"}${c.verificationStatus === "disputed" ? " | disputed" : ""}]`);
        c.sources.forEach(({source,supportingContext}) => {
          link(`${source.title}${source.accessedAt ? ` (retrieved ${source.accessedAt.toISOString().slice(0,10)})` : ''}`, source.url);
          if (supportingContext) line(supportingContext);
        });
      });
    }
    line('For product research and education, not investment advice.');
    doc.end();
  });
}
