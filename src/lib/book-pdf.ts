import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";
import type { BookChapter, CompanyBook } from "@/content/types";
import { TERM_GLOSSARY } from "@/content/glossary";
import { NASA_BACKDROPS, getCompanyPhotos } from "@/content/media";

/**
 * Normalizes characters unsupported by PDFKit's built-in Helvetica/Times encodings
 * so currencies, dashes, and mathematical symbols never render as broken glyphs.
 */
function pdfSafe(text: string): string {
  return text
    .replaceAll("₹", "INR ")
    .replaceAll("£", "GBP ")
    .replaceAll("€", "EUR ")
    .replaceAll("×", "x")
    .replaceAll("÷", "/")
    .replaceAll("≥", ">=")
    .replaceAll("≤", "<=")
    .replaceAll("≈", "~")
    .replaceAll("→", "->")
    .replaceAll("—", " - ")
    .replaceAll("–", "-")
    .replaceAll("−", "-")
    .replaceAll("’", "'")
    .replaceAll("‘", "'")
    .replaceAll("“", '"')
    .replaceAll("”", '"')
    .replaceAll("·", " | ")
    .replaceAll("•", "-");
}

const PAGE_W = 595.28; // A4 width pt
const PAGE_H = 841.89; // A4 height pt
const MARGIN = 52;
const CONTENT_W = PAGE_W - MARGIN * 2;

export function renderBookPdf(book: CompanyBook): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: "A4",
        margin: MARGIN,
        bufferPages: true,
        info: {
          Title: `Orbitory — ${book.name} (${book.editionNumber})`,
          Author: "Orbitory",
          Subject: book.subtitle,
          Creator: "Orbitory",
        },
      });

      const chunks: Buffer[] = [];
      doc.on("data", (chunk: Buffer) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", reject);

      const accent = book.visual.color;
      // Use a higher-contrast ink on white interior pages for pale planet colors (e.g., Uber's silver, OpenAI's chalk, Apple's anodized aluminum)
      const interiorAccent =
        book.slug === "uber" || book.slug === "openai" || book.slug === "apple" ? "#1e293b" : accent;
      const sourceIndex = new Map<string, number>();
      book.sources.forEach((s, i) => sourceIndex.set(s.id, i + 1));

      const formatCiteSuffix = (ids?: string[]) => {
        if (!ids || ids.length === 0) return "";
        const nums = ids.map((id) => sourceIndex.get(id)).filter(Boolean);
        return nums.length ? ` [${nums.join(", ")}]` : "";
      };

      const ensureSpace = (needed: number) => {
        if (doc.y + needed > PAGE_H - MARGIN - 28) {
          doc.addPage();
        }
      };

      // -------------------- COVER PAGE --------------------
      doc.rect(0, 0, PAGE_W, PAGE_H).fill("#070a14");

      // Minimal geometric planet cover illustration (Orbitory-created vector art)
      doc.save();
      doc.circle(PAGE_W - 110, 210, 145).fillOpacity(0.1).fill(accent);
      doc.circle(PAGE_W - 110, 210, 102).fillOpacity(0.22).fill(accent);
      doc.circle(PAGE_W - 110, 210, 68).fillOpacity(0.92).fill(accent);
      if (book.visual.ring) {
        doc.restore();
        doc.save();
        doc.translate(PAGE_W - 110, 210).rotate(-18);
        doc.ellipse(0, 0, 118, 28).lineWidth(3).strokeOpacity(0.55).stroke(book.visual.ringColor ?? "#fed7aa");
      }
      doc.restore();

      doc.fillColor("#fde68a").font("Helvetica-Bold").fontSize(10).text("ORBITORY  |  COMPANY STORY PROFILE", MARGIN, 78, {
        characterSpacing: 1.5,
      });
      doc.fillColor("#94a3b8").font("Helvetica").fontSize(10).text(pdfSafe(`${book.systemName ?? "Food Delivery & Local Commerce"}  |  ${book.editionNumber}`), MARGIN, 98);

      doc.fillColor("#faf6ee").font("Times-Bold").fontSize(54).text(pdfSafe(book.name), MARGIN, 290, {
        width: CONTENT_W,
      });

      doc.fillColor("#cbd5e1").font("Times-Roman").fontSize(17).text(pdfSafe(book.subtitle), MARGIN, doc.y + 10, {
        width: CONTENT_W - 40,
        lineGap: 4,
      });

      // Ownership callout strip on cover
      const boxY = 485;
      doc.save();
      doc.roundedRect(MARGIN, boxY, CONTENT_W, 92, 10).fillOpacity(0.1).fill("#f8fafc");
      doc.roundedRect(MARGIN, boxY, CONTENT_W, 92, 10).lineWidth(0.8).strokeOpacity(0.35).stroke("#fde68a");
      doc.restore();
      doc.fillOpacity(1).strokeOpacity(1);
      doc.fillColor("#fde68a").font("Helvetica-Bold").fontSize(8.5).text("OWNERSHIP & STATUS", MARGIN + 16, boxY + 14, { characterSpacing: 1 });
      doc.fillColor("#f1f5f9").font("Helvetica").fontSize(9.5).text(pdfSafe(book.parentRelationship), MARGIN + 16, boxY + 30, {
        width: CONTENT_W - 32,
        lineGap: 2.5,
      });

      // Facts row
      const metaY = 615;
      const metaCols = [
        ["FOUNDED", book.founded],
        ["HEADQUARTERS", book.headquarters],
        ["FOUNDERS", book.founders.join(", ")],
        ["VERIFIED", book.lastVerified],
      ];
      metaCols.forEach(([k, v], idx) => {
        const y = metaY + Math.floor(idx / 2) * 56;
        const x = MARGIN + (idx % 2) * (CONTENT_W / 2);
        doc.fillColor("#94a3b8").font("Helvetica-Bold").fontSize(7.5).text(pdfSafe(k!), x, y, { characterSpacing: 0.9 });
        doc.fillColor("#f8fafc").font("Helvetica").fontSize(9.5).text(pdfSafe(v!), x, y + 12, {
          width: CONTENT_W / 2 - 16,
        });
      });

      doc.fillColor("#94a3b8").font("Helvetica").fontSize(8).text("Original narrative & diagrams by Orbitory. Not investment advice.", MARGIN, PAGE_H - 64, {
        width: CONTENT_W,
        lineBreak: false,
      });

      // -------------------- TABLE OF CONTENTS --------------------
      doc.addPage();
      doc.fillColor("#0f172a").font("Times-Bold").fontSize(26).text("Contents", MARGIN, MARGIN + 10);
      doc.strokeColor(interiorAccent).lineWidth(2).moveTo(MARGIN, doc.y + 6).lineTo(MARGIN + 56, doc.y + 6).stroke();
      doc.moveDown(1.4);

      const tocEntries = [
        ["01", "One-minute introduction", book.chapters.intro.title],
        ["02", "Founders & origin story", book.chapters.origin.title],
        ["03", "Dated biography & timeline", book.chapters.history.title],
        ["04", "Product & marketplace flow diagram", book.chapters.product.title],
        ["05", "Money flow & unit economics", book.chapters.economics.title],
        ["06", "Strategic bets & trade-offs", book.chapters.strategy.title],
        ["07", "Public growth chart", book.growthSeries.title],
        ["08", "Product management analysis", book.chapters.pmAnalysis.title],
        ["09", "Criticism, regulation & perspectives", book.chapters.criticism.title],
        ["10", "Current position & unknowns", book.chapters.present.title],
        ["11", "Metrics chapter & PM glossary", "Definitions, formulas, worked examples"],
        ["12", "Source ledger & credits", `${book.sources.length} cited references`],
      ];

      tocEntries.forEach(([num, section, sub]) => {
        const rowY = doc.y;
        doc.fillColor(interiorAccent).font("Helvetica-Bold").fontSize(9.5).text(num!, MARGIN, rowY, { width: 24, lineBreak: false });
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(10.5).text(pdfSafe(section!), MARGIN + 28, rowY, { width: CONTENT_W - 28 });
        doc.fillColor("#64748b").font("Helvetica").fontSize(8.8).text(pdfSafe(sub!), MARGIN + 28, doc.y + 1, { width: CONTENT_W - 28 });
        doc.y += 12;
      });

      // Summary callout on TOC page
      doc.moveDown(0.5);
      const sumText = pdfSafe(book.oneMinuteSummary);
      doc.font("Times-Roman").fontSize(10);
      const sumBoxH = doc.heightOfString(sumText, { width: CONTENT_W - 28, lineGap: 2.5 }) + 42;
      ensureSpace(sumBoxH + 120);
      const sumY = doc.y;
      doc.roundedRect(MARGIN, sumY, CONTENT_W, sumBoxH, 8).fill("#f1f5f9");
      doc.fillColor("#334155").font("Helvetica-Bold").fontSize(8).text("AT A GLANCE", MARGIN + 14, sumY + 12, { characterSpacing: 0.9 });
      doc.fillColor("#1e293b").font("Times-Roman").fontSize(10).text(sumText, MARGIN + 14, sumY + 27, {
        width: CONTENT_W - 28,
        lineGap: 2.5,
      });
      doc.y = sumY + sumBoxH + 14;

      // Corporate Fact Sheet table on TOC page
      const factRows: Array<[string, string]> = [
        ["Current Status", book.currentStatus],
        ["Primary Offering", book.primaryOffering],
        ["Key Geographies", book.geographies],
        ["Total Citations", `${book.sources.length} verified references (last verified ${book.lastVerified})`],
      ];
      ensureSpace(120);
      doc.fillColor(interiorAccent).font("Helvetica-Bold").fontSize(7.8).text("CORPORATE FACT SHEET", MARGIN, doc.y, { characterSpacing: 0.9 });
      doc.moveDown(0.35);
      factRows.forEach(([label, val]) => {
        doc.font("Helvetica").fontSize(8.2);
        const valH = doc.heightOfString(pdfSafe(val), { width: CONTENT_W - 120, lineGap: 1.8 });
        const rowH = Math.max(20, valH + 8);
        ensureSpace(rowH + 6);
        const ry = doc.y;
        doc.strokeColor("#e2e8f0").lineWidth(0.5).moveTo(MARGIN, ry).lineTo(PAGE_W - MARGIN, ry).stroke();
        doc.fillColor("#475569").font("Helvetica-Bold").fontSize(7.8).text(pdfSafe(label.toUpperCase()), MARGIN, ry + 5, { width: 112 });
        doc.fillColor("#0f172a").font("Helvetica").fontSize(8.2).text(pdfSafe(val), MARGIN + 118, ry + 4, { width: CONTENT_W - 118, lineGap: 1.8 });
        doc.y = ry + rowH;
      });
      doc.strokeColor("#cbd5e1").lineWidth(0.6).moveTo(MARGIN, doc.y).lineTo(PAGE_W - MARGIN, doc.y).stroke();

      // -------------------- CHAPTER HELPER --------------------
      const writeChapter = (ch: BookChapter) => {
        doc.addPage();
        doc.fillColor(interiorAccent).font("Helvetica-Bold").fontSize(8.5).text(pdfSafe(`CHAPTER ${ch.number}  |  ${ch.eyebrow.toUpperCase()}`), MARGIN, MARGIN, {
          characterSpacing: 1,
        });
        doc.fillColor("#0f172a").font("Times-Bold").fontSize(22).text(pdfSafe(ch.title), MARGIN, doc.y + 6, { width: CONTENT_W });
        doc.fillColor("#475569").font("Times-Italic").fontSize(11.8).text(pdfSafe(ch.lead), MARGIN, doc.y + 8, {
          width: CONTENT_W,
          lineGap: 3,
        });
        doc.moveDown(0.55);
        doc.strokeColor("#cbd5e1").lineWidth(0.75).moveTo(MARGIN, doc.y).lineTo(PAGE_W - MARGIN, doc.y).stroke();
        doc.moveDown(0.85);

        ch.paragraphs.forEach((p) => {
          const pText = pdfSafe(`${p.text}${formatCiteSuffix(p.citeIds)}`);
          doc.font("Helvetica").fontSize(9.8);
          const pH = doc.heightOfString(pText, { width: CONTENT_W, lineGap: 3.4 });
          ensureSpace(Math.min(pH + 22, 160));
          doc.fillColor("#1e293b").font("Helvetica").fontSize(9.8).text(pText, MARGIN, doc.y, {
            width: CONTENT_W,
            lineGap: 3.4,
            align: "left",
          });
          if (p.kind) {
            doc.fillColor("#64748b").font("Helvetica-Oblique").fontSize(7.4).text(`Evidence label: ${p.kind}`, MARGIN, doc.y + 2, { width: CONTENT_W });
          }
          doc.moveDown(0.65);
        });

        if (ch.callouts && ch.callouts.length > 0) {
          ch.callouts.forEach((callout) => {
            const cBody = pdfSafe(`${callout.body}${formatCiteSuffix(callout.citeIds)}`);
            doc.font("Helvetica").fontSize(8.7);
            const cBodyH = doc.heightOfString(cBody, { width: CONTENT_W - 28, lineGap: 2.2 });
            const cBoxH = cBodyH + 34;
            ensureSpace(cBoxH + 12);
            const cy = doc.y + 2;
            doc.roundedRect(MARGIN, cy, CONTENT_W, cBoxH, 5).fill("#f8fafc");
            doc.rect(MARGIN, cy, 3.5, cBoxH).fill(interiorAccent);
            doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(8.8).text(pdfSafe(callout.title), MARGIN + 14, cy + 9, { width: CONTENT_W - 110 });
            doc.fillColor("#64748b").font("Helvetica-Bold").fontSize(6.6).text(pdfSafe(callout.kind.toUpperCase()), PAGE_W - MARGIN - 90, cy + 10, { width: 80, align: "right" });
            doc.fillColor("#334155").font("Helvetica").fontSize(8.7).text(cBody, MARGIN + 14, cy + 23, { width: CONTENT_W - 28, lineGap: 2.2 });
            doc.y = cy + cBoxH + 10;
          });
        }
      };

      // -------------------- CHAPTERS 01-03 + ARCHIVE PHOTOS + TIMELINE --------------------
      writeChapter(book.chapters.intro);

      // Embed verified local Wikimedia Commons photos cleanly preserving aspect ratio
      const companyPhotos = getCompanyPhotos(book.slug);
      if (companyPhotos.length > 0) {
        const usablePhotos = companyPhotos.filter((p) => {
          const full = path.join(process.cwd(), "public", p.src.replace(/^\//, ""));
          return fs.existsSync(full);
        });
        if (usablePhotos.length > 0) {
          doc.addPage();
          doc.fillColor(interiorAccent).font("Helvetica-Bold").fontSize(8.5).text("FIELD PHOTOGRAPHY  |  VERIFIED ARCHIVE", MARGIN, MARGIN, { characterSpacing: 1 });
          doc.fillColor("#0f172a").font("Times-Bold").fontSize(20).text(pdfSafe(`Photographs & context for ${book.name}`), MARGIN, doc.y + 6, { width: CONTENT_W });
          doc.moveDown(0.7);
          for (const photo of usablePhotos) {
            const fullPath = path.join(process.cwd(), "public", photo.src.replace(/^\//, ""));
            const imgBoxH = usablePhotos.length === 1 ? 300 : usablePhotos.length === 2 ? 230 : 170;
            const captionText = pdfSafe(`${photo.role.toUpperCase()} - ${photo.caption}`);
            const creditText = pdfSafe(`Photo: ${photo.creator} (${photo.license}, ${photo.date}) | Wikimedia Commons`);
            doc.font("Helvetica").fontSize(8.2);
            const capH = doc.heightOfString(captionText, { width: CONTENT_W - 16, lineGap: 1.6 });
            const totalH = imgBoxH + 16 + capH + 22;
            ensureSpace(totalH + 10);
            const boxY = doc.y;
            doc.roundedRect(MARGIN, boxY, CONTENT_W, imgBoxH + 8, 6).fill("#f1f5f9").strokeColor("#cbd5e1").lineWidth(0.6).stroke();
            try {
              doc.image(fullPath, MARGIN + 8, boxY + 4, {
                fit: [CONTENT_W - 16, imgBoxH],
                align: "center",
                valign: "center",
              });
            } catch {
              doc.fillColor("#64748b").font("Helvetica-Oblique").fontSize(8.5).text("Image unavailable during PDF export.", MARGIN + 16, boxY + imgBoxH / 2, { width: CONTENT_W - 32, align: "center" });
            }
            doc.y = boxY + imgBoxH + 14;
            doc.fillColor("#1e293b").font("Helvetica").fontSize(8.2).text(captionText, MARGIN, doc.y, { width: CONTENT_W, lineGap: 1.6 });
            doc.fillColor("#2563eb").font("Helvetica").fontSize(7.4).text(creditText, MARGIN, doc.y + 2, { width: CONTENT_W, link: photo.sourceUrl, underline: true });
            doc.moveDown(0.9);
          }
        }
      }

      writeChapter(book.chapters.origin);
      writeChapter(book.chapters.history);

      doc.moveDown(0.5);
      doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(11).text("Timeline of key milestones");
      doc.moveDown(0.5);
      book.timeline.forEach((t) => {
        ensureSpace(58);
        const lineY = doc.y + 5;
        doc.circle(MARGIN + 5, lineY, 3.5).fill(interiorAccent);
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(9.5).text(pdfSafe(`${t.date}  |  ${t.title}`), MARGIN + 18, doc.y, {
          width: CONTENT_W - 18,
        });
        doc.fillColor("#475569").font("Helvetica").fontSize(8.8).text(pdfSafe(`${t.summary}${formatCiteSuffix(t.citeIds)}`), MARGIN + 18, doc.y + 2, {
          width: CONTENT_W - 18,
          lineGap: 2,
        });
        doc.moveDown(0.55);
      });

      // -------------------- CHAPTER 04 + VECTOR FLOW DIAGRAM --------------------
      writeChapter(book.chapters.product);
      const cardW = (CONTENT_W - 18) / 4;
      const flowCardHeights = book.flowDiagram.nodes.map((node) => {
        doc.font("Helvetica").fontSize(7.4);
        const hSummary = doc.heightOfString(pdfSafe(node.summary), { width: cardW - 16, lineGap: 1.4 });
        doc.font("Helvetica").fontSize(6.8);
        const hSteps = doc.heightOfString(pdfSafe(node.steps.map((s) => `- ${s}`).join("\n")), { width: cardW - 16, lineGap: 1.3 });
        return 30 + hSummary + 8 + hSteps + 12;
      });
      const flowCardH = Math.max(132, ...flowCardHeights);
      ensureSpace(flowCardH + 40);
      const flowY = doc.y + 8;
      doc.fillColor("#64748b").font("Helvetica-Bold").fontSize(7.5).text("ORBITORY-CREATED DIAGRAM  |  THREE-SIDED MARKETPLACE FLOW", MARGIN, flowY, { characterSpacing: 0.8 });
      book.flowDiagram.nodes.forEach((node, idx) => {
        const x = MARGIN + idx * (cardW + 6);
        const y = flowY + 16;
        doc.roundedRect(x, y, cardW, flowCardH, 6).fill("#f8fafc").strokeColor("#cbd5e1").lineWidth(0.7).stroke();
        doc.fillColor(idx === 1 ? interiorAccent : "#0f172a").font("Helvetica-Bold").fontSize(8.2).text(node.role.toUpperCase(), x + 8, y + 8, { width: cardW - 16 });
        doc.fillColor("#334155").font("Helvetica").fontSize(7.4);
        const hSum = doc.heightOfString(pdfSafe(node.summary), { width: cardW - 16, lineGap: 1.4 });
        doc.text(pdfSafe(node.summary), x + 8, y + 22, { width: cardW - 16, lineGap: 1.4 });
        doc.fillColor("#64748b").font("Helvetica").fontSize(6.8).text(pdfSafe(node.steps.map((s) => `- ${s}`).join("\n")), x + 8, y + 22 + hSum + 8, { width: cardW - 16, lineGap: 1.3 });
      });
      doc.y = flowY + 16 + flowCardH + 8;
      doc.fillColor("#64748b").font("Helvetica-Oblique").fontSize(7.5).text(pdfSafe(book.flowDiagram.caption), MARGIN, doc.y, { width: CONTENT_W });

      // -------------------- CHAPTER 05 + MONEY FLOW --------------------
      writeChapter(book.chapters.economics);
      ensureSpace(165);
      doc.fillColor("#64748b").font("Helvetica-Bold").fontSize(7.5).text("ORBITORY-CREATED DIAGRAM  |  WHO PAYS WHOM", MARGIN, doc.y + 4, { characterSpacing: 0.8 });
      doc.moveDown(0.5);
      book.moneyFlow.steps.forEach((s, idx) => {
        doc.font("Helvetica").fontSize(8);
        const stepH = doc.heightOfString(pdfSafe(s.detail), { width: CONTENT_W - 20, lineGap: 1.4 }) + 26;
        ensureSpace(stepH + 8);
        const sy = doc.y;
        doc.roundedRect(MARGIN, sy, CONTENT_W, stepH, 5).fill(idx === 1 ? "#fffbeb" : "#f8fafc");
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(9).text(pdfSafe(`${idx + 1}. ${s.actor}  -  ${s.action}`), MARGIN + 10, sy + 7, { width: CONTENT_W - 20 });
        doc.fillColor("#334155").font("Helvetica").fontSize(8).text(pdfSafe(s.detail), MARGIN + 10, sy + 20, { width: CONTENT_W - 20, lineGap: 1.4 });
        doc.y = sy + stepH + 6;
      });
      doc.fillColor("#475569").font("Helvetica-Oblique").fontSize(8).text(pdfSafe(book.moneyFlow.definitionsNote), MARGIN, doc.y + 4, { width: CONTENT_W, lineGap: 2 });

      // -------------------- CHAPTER 06 STRATEGIC BETS --------------------
      writeChapter(book.chapters.strategy);
      book.strategicBets.forEach((bet) => {
        const bodyText = pdfSafe(`Bet: ${bet.bet}\nWhy then: ${bet.whyItMadeSense}\nOutcome: ${bet.outcome}${formatCiteSuffix(bet.citeIds)}\nTrade-off: ${bet.tradeoff}`);
        doc.font("Helvetica").fontSize(8.2);
        const bodyH = doc.heightOfString(bodyText, { width: CONTENT_W - 24, lineGap: 2 });
        const boxH = 44 + bodyH + 12;
        ensureSpace(boxH + 10);
        const by = doc.y;
        doc.roundedRect(MARGIN, by, CONTENT_W, boxH, 6).fill("#f8fafc").strokeColor("#e2e8f0").lineWidth(0.7).stroke();
        doc.fillColor(interiorAccent).font("Helvetica-Bold").fontSize(7.5).text(pdfSafe(`${bet.when}  |  ${bet.analysisLabel.toUpperCase()}`), MARGIN + 12, by + 9, { width: CONTENT_W - 24 });
        doc.fillColor("#0f172a").font("Times-Bold").fontSize(12.5).text(pdfSafe(bet.title), MARGIN + 12, by + 20, { width: CONTENT_W - 24 });
        doc.fillColor("#1e293b").font("Helvetica").fontSize(8.2).text(bodyText, MARGIN + 12, by + 39, { width: CONTENT_W - 24, lineGap: 2 });
        doc.y = by + boxH + 10;
      });

      // -------------------- CHAPTER 07 VECTOR GROWTH CHART --------------------
      doc.addPage();
      const gs = book.growthSeries;
      doc.fillColor(interiorAccent).font("Helvetica-Bold").fontSize(8.5).text("CHAPTER 07  |  DISCLOSED PUBLIC GROWTH RECORD", MARGIN, MARGIN, { characterSpacing: 1 });
      doc.fillColor("#0f172a").font("Times-Bold").fontSize(21).text(pdfSafe(gs.title), MARGIN, doc.y + 6, { width: CONTENT_W });
      doc.fillColor("#64748b").font("Helvetica").fontSize(9.5).text(pdfSafe(gs.subtitle), MARGIN, doc.y + 4, { width: CONTENT_W });
      doc.moveDown(1);

      const chartTop = doc.y + 6;
      const chartH = 220;
      const maxVal = Math.max(...gs.primaryPoints.map((p) => p.value), ...(gs.secondaryPoints?.map((p) => p.value) ?? [0]), 1) * 1.15;

      // Axes
      doc.strokeColor("#94a3b8").lineWidth(0.8).moveTo(MARGIN + 36, chartTop).lineTo(MARGIN + 36, chartTop + chartH).lineTo(PAGE_W - MARGIN, chartTop + chartH).stroke();

      // Legend
      doc.rect(MARGIN + 42, chartTop - 16, 10, 8).fill(interiorAccent);
      doc.fillColor("#0f172a").font("Helvetica").fontSize(8).text(pdfSafe(gs.primaryLabel), MARGIN + 56, chartTop - 16);
      if (gs.secondaryLabel) {
        doc.rect(MARGIN + 225, chartTop - 16, 10, 8).fill("#64748b");
        doc.fillColor("#0f172a").font("Helvetica").fontSize(8).text(pdfSafe(gs.secondaryLabel), MARGIN + 239, chartTop - 16);
      }

      const plotW = CONTENT_W - 44;
      const slotW = plotW / gs.primaryPoints.length;
      gs.primaryPoints.forEach((pt, idx) => {
        const cx = MARGIN + 44 + idx * slotW + slotW * 0.16;
        const barW = gs.secondaryPoints ? Math.min(28, slotW * 0.28) : Math.min(42, slotW * 0.45);
        const h1 = (pt.value / maxVal) * (chartH - 18);
        doc.rect(cx, chartTop + chartH - h1, barW, h1).fill(interiorAccent);
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(7.2).text(pt.value.toLocaleString("en-US"), cx - 4, chartTop + chartH - h1 - 11, { width: barW + 10, align: "center" });

        const sec = gs.secondaryPoints?.[idx];
        if (sec) {
          const h2 = (sec.value / maxVal) * (chartH - 18);
          doc.rect(cx + barW + 4, chartTop + chartH - h2, barW, h2).fill("#64748b");
          doc.fillColor("#334155").font("Helvetica").fontSize(7).text(sec.value.toLocaleString("en-US"), cx + barW, chartTop + chartH - h2 - 11, { width: barW + 10, align: "center" });
        }
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(8.5).text(pt.period, MARGIN + 40 + idx * slotW, chartTop + chartH + 6, { width: slotW, align: "center" });
      });

      doc.y = chartTop + chartH + 34;
      doc.fillColor("#334155").font("Helvetica").fontSize(8.8).text(pdfSafe(`Scale starts at zero. ${gs.periodNote}`), MARGIN, doc.y, { width: CONTENT_W, lineGap: 2.5 });
      doc.moveDown(0.5);
      doc.fillColor("#1e293b").font("Helvetica-Oblique").fontSize(8.5).text(pdfSafe(`Caveat: ${gs.caveat}`), MARGIN, doc.y, { width: CONTENT_W, lineGap: 2.5 });
      doc.moveDown(0.5);
      doc.fillColor("#64748b").font("Helvetica").fontSize(8).text(pdfSafe(`Source: ${gs.sourceNote}${formatCiteSuffix(gs.citeIds)}`), MARGIN, doc.y, { width: CONTENT_W });

      // -------------------- CHAPTERS 08–10 --------------------
      writeChapter(book.chapters.pmAnalysis);
      writeChapter(book.chapters.criticism);
      book.criticisms.forEach((c) => {
        const cText = pdfSafe(`${c.summary}${formatCiteSuffix(c.citeIds)}`);
        doc.font("Helvetica").fontSize(8.8);
        const cH = doc.heightOfString(cText, { width: CONTENT_W - 22, lineGap: 2 });
        const respH = c.companyResponse ? doc.heightOfString(pdfSafe(`Company stance: ${c.companyResponse}`), { width: CONTENT_W - 22, lineGap: 1.8 }) + 6 : 0;
        const boxH = cH + respH + 30;
        ensureSpace(boxH + 10);
        const cy = doc.y;
        doc.roundedRect(MARGIN, cy, CONTENT_W, boxH, 5).fill("#fff1f2").strokeColor("#fecdd3").lineWidth(0.6).stroke();
        doc.fillColor("#9f1239").font("Helvetica-Bold").fontSize(8.6).text(pdfSafe(`${c.theme}  [${c.period}]`), MARGIN + 11, cy + 8, { width: CONTENT_W - 22 });
        doc.fillColor("#1e293b").font("Helvetica").fontSize(8.8).text(cText, MARGIN + 11, cy + 21, { width: CONTENT_W - 22, lineGap: 2 });
        if (c.companyResponse) {
          doc.fillColor("#475569").font("Helvetica-Oblique").fontSize(8.1).text(pdfSafe(`Company stance: ${c.companyResponse}`), MARGIN + 11, cy + 25 + cH, { width: CONTENT_W - 22, lineGap: 1.8 });
        }
        doc.y = cy + boxH + 8;
      });

      if (book.communityPerspective?.items?.length > 0) {
        doc.moveDown(0.6);
        ensureSpace(120);
        doc.fillColor(interiorAccent).font("Helvetica-Bold").fontSize(8.2).text(pdfSafe(book.communityPerspective.heading.toUpperCase()), MARGIN, doc.y, { characterSpacing: 0.7 });
        doc.fillColor("#64748b").font("Helvetica-Oblique").fontSize(7.6).text(pdfSafe(book.communityPerspective.note), MARGIN, doc.y + 2, { width: CONTENT_W });
        doc.moveDown(0.45);
        book.communityPerspective.items.forEach((item) => {
          const itemText = pdfSafe(`${item.summary}${formatCiteSuffix(item.citeIds)}`);
          doc.font("Helvetica").fontSize(8.3);
          const ih = doc.heightOfString(itemText, { width: CONTENT_W - 20, lineGap: 1.8 }) + 26;
          ensureSpace(ih + 8);
          const iy = doc.y;
          doc.roundedRect(MARGIN, iy, CONTENT_W, ih, 4).fill("#f8fafc").strokeColor("#e2e8f0").lineWidth(0.5).stroke();
          doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(8.2).text(pdfSafe(`${item.role}  (${item.dateContext})`), MARGIN + 10, iy + 7, { width: CONTENT_W - 20 });
          doc.fillColor("#334155").font("Helvetica").fontSize(8.3).text(itemText, MARGIN + 10, iy + 19, { width: CONTENT_W - 20, lineGap: 1.8 });
          doc.y = iy + ih + 6;
        });
      }
      writeChapter(book.chapters.present);

      // -------------------- CHAPTER 11 METRICS & GLOSSARY --------------------
      doc.addPage();
      doc.fillColor(interiorAccent).font("Helvetica-Bold").fontSize(8.5).text("CHAPTER 11  |  METRICS CHAPTER & GLOSSARY", MARGIN, MARGIN, { characterSpacing: 1 });
      doc.fillColor("#0f172a").font("Times-Bold").fontSize(22).text(pdfSafe(`How to read ${book.name}'s metrics`), MARGIN, doc.y + 6, { width: CONTENT_W });
      doc.moveDown(0.8);

      book.metricsChapter.forEach((m) => {
        ensureSpace(96);
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(10).text(pdfSafe(`${m.term}  (${m.valueStatus})`), MARGIN, doc.y, { width: CONTENT_W });
        doc.fillColor("#334155").font("Helvetica").fontSize(8.5).text(pdfSafe(m.plainDefinition), MARGIN, doc.y + 2, { width: CONTENT_W, lineGap: 1.8 });
        doc.fillColor("#0f172a").font("Courier").fontSize(7.8).text(pdfSafe(`Formula: ${m.formula}`), MARGIN, doc.y + 2, { width: CONTENT_W });
        doc.fillColor("#475569").font("Helvetica").fontSize(8).text(pdfSafe(`Example: ${m.workedExample}`), MARGIN, doc.y + 2, { width: CONTENT_W });
        if (m.companyObservedValue) {
          doc.fillColor("#047857").font("Helvetica-Bold").fontSize(8).text(pdfSafe(`Disclosed (${m.companyObservedPeriod}): ${m.companyObservedValue}${formatCiteSuffix(m.citeIds)}`), MARGIN, doc.y + 2, { width: CONTENT_W });
        }
        doc.fillColor("#92400e").font("Helvetica-Oblique").fontSize(7.8).text(pdfSafe(`Caveat: ${m.caveat}`), MARGIN, doc.y + 2, { width: CONTENT_W });
        doc.moveDown(0.75);
      });

      doc.moveDown(0.4);
      ensureSpace(120);
      doc.fillColor("#0f172a").font("Times-Bold").fontSize(14).text("Plain-Language Glossary");
      doc.moveDown(0.4);
      TERM_GLOSSARY.forEach((g) => {
        ensureSpace(34);
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(8.2).text(pdfSafe(`${g.term} - ${g.short}: `), MARGIN, doc.y, { continued: true, width: CONTENT_W });
        doc.fillColor("#475569").font("Helvetica").fontSize(8).text(pdfSafe(g.definition), { width: CONTENT_W });
        doc.moveDown(0.35);
      });

      // -------------------- CHAPTER 12 BIBLIOGRAPHY & CREDITS --------------------
      doc.addPage();
      doc.fillColor(interiorAccent).font("Helvetica-Bold").fontSize(8.5).text("CHAPTER 12  |  SOURCE LEDGER & BIBLIOGRAPHY", MARGIN, MARGIN, { characterSpacing: 1 });
      doc.fillColor("#0f172a").font("Times-Bold").fontSize(22).text("Sources & Citations", MARGIN, doc.y + 6, { width: CONTENT_W });
      doc.moveDown(0.8);

      book.sources.forEach((src, idx) => {
        ensureSpace(48);
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(8.8).text(pdfSafe(`[${idx + 1}] ${src.title}`), MARGIN, doc.y, { width: CONTENT_W });
        doc.fillColor("#2563eb").font("Helvetica").fontSize(7.5).text(src.url, MARGIN + 16, doc.y + 1, { width: CONTENT_W - 16, link: src.url, underline: true });
        doc.fillColor("#64748b").font("Helvetica").fontSize(7.5).text(pdfSafe(`${src.publisher} | ${src.type} | Published ${src.publishedDate} | Accessed ${src.accessedDate}`), MARGIN + 16, doc.y + 1, { width: CONTENT_W - 16 });
        if (src.note) {
          doc.fillColor("#475569").font("Helvetica-Oblique").fontSize(7.5).text(pdfSafe(src.note), MARGIN + 16, doc.y + 1, { width: CONTENT_W - 16 });
        }
        doc.moveDown(0.5);
      });

      doc.moveDown(0.8);
      ensureSpace(64);
      doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(9.5).text("Visual & Diagram Credits", MARGIN, doc.y, { width: CONTENT_W });
      doc.moveDown(0.3);
      book.imageCredits.forEach((c) => {
        doc.fillColor("#475569").font("Helvetica").fontSize(8).text(pdfSafe(`- ${c.asset}: ${c.creator} (${c.license}). ${c.note}`), MARGIN, doc.y, { width: CONTENT_W });
        doc.moveDown(0.25);
      });
      companyPhotos.forEach((p) => {
        doc.fillColor("#475569").font("Helvetica").fontSize(7.6).text(pdfSafe(`- Photo (${p.role}): ${p.creator} (${p.license}, ${p.date}).`), MARGIN, doc.y, { width: CONTENT_W });
        doc.fillColor("#2563eb").font("Helvetica").fontSize(7.2).text(p.sourceUrl, MARGIN + 10, doc.y + 1, { width: CONTENT_W - 10, link: p.sourceUrl, underline: true });
        doc.moveDown(0.22);
      });
      doc.fillColor("#475569").font("Helvetica").fontSize(7.6).text(pdfSafe(`- Space backdrops: ${NASA_BACKDROPS.universe.creditLabel} (${NASA_BACKDROPS.universe.sourceUrl}) & ${NASA_BACKDROPS.system.creditLabel} (${NASA_BACKDROPS.system.sourceUrl}) — Public Domain.`), MARGIN, doc.y, { width: CONTENT_W });

      // -------------------- RUNNING HEADERS & PAGE NUMBERS (skip cover page) --------------------
      const range = doc.bufferedPageRange();
      const totalInterior = range.count - 1;
      for (let i = range.start + 1; i < range.start + range.count; i++) {
        doc.switchToPage(i);
        const oldBottom = doc.page.margins.bottom;
        const oldTop = doc.page.margins.top;
        doc.page.margins.bottom = 0;
        doc.page.margins.top = 0;
        // Subtle running header line on interior pages
        if (i >= range.start + 2) {
          doc.strokeColor("#e2e8f0").lineWidth(0.5).moveTo(MARGIN, 34).lineTo(PAGE_W - MARGIN, 34).stroke();
          doc.fillColor("#94a3b8").font("Helvetica").fontSize(7).text(
            pdfSafe(`${book.systemName ?? "Orbitory"}  |  ${book.name}`),
            MARGIN,
            22,
            { width: CONTENT_W * 0.7, align: "left", lineBreak: false },
          );
          doc.text(pdfSafe(book.editionNumber.toUpperCase()), MARGIN + CONTENT_W * 0.7, 22, {
            width: CONTENT_W * 0.3,
            align: "right",
            lineBreak: false,
          });
        }
        doc.fillColor("#94a3b8").font("Helvetica").fontSize(7.5).text(
          pdfSafe(`Orbitory  |  ${book.name}  (${book.editionNumber})`),
          MARGIN,
          PAGE_H - 32,
          { width: CONTENT_W / 2, align: "left", lineBreak: false },
        );
        doc.text(`Page ${i} of ${totalInterior}`, MARGIN + CONTENT_W / 2, PAGE_H - 32, {
          width: CONTENT_W / 2,
          align: "right",
          lineBreak: false,
        });
        doc.page.margins.bottom = oldBottom;
        doc.page.margins.top = oldTop;
      }

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}
