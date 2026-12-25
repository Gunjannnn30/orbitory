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
    .replaceAll("¥", "JPY ")
    .replaceAll("×", "x")
    .replaceAll("÷", "/")
    .replaceAll("≥", ">=")
    .replaceAll("≤", "<=")
    .replaceAll("≈", "~")
    .replaceAll("→", "->")
    .replaceAll("←", "<-")
    .replaceAll("↔", "<->")
    .replaceAll("—", " - ")
    .replaceAll("–", "-")
    .replaceAll("−", "-")
    .replaceAll("’", "'")
    .replaceAll("‘", "'")
    .replaceAll("“", '"')
    .replaceAll("”", '"')
    .replaceAll("·", " | ")
    .replaceAll("•", "-")
    .replaceAll("…", "...");
}

/* ---------- Brand-Palette Color Engine (PPT / Keynote Deck Aesthetic) ---------- */
function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return [56, 189, 248];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

function mixHex(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = hexToRgb(hex).map((v) => v / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

interface DeckTheme {
  accent: string;          // Vivid planet color (for dark slides & highlights)
  inkAccent: string;       // High-contrast accent safe on light backgrounds
  accentTextOnFill: string;// Text color printed directly on top of inkAccent pills/banners
  deepBg: string;          // Rich brand-tinted dark slide background
  deepCard: string;        // Elevated card surface on dark slides
  deepBorder: string;      // Subtle glowing border on dark slides
  lightBg: string;         // Warm/pastel brand-tinted light slide background
  lightCard: string;       // Crisp elevated card on light slides
  lightTint: string;       // Soft accent callout fill on light slides
  lightBorder: string;     // Hairline border on light slides
  roseBg: string;          // Soft tinted slide bg for criticism chapter
}

function buildTheme(book: CompanyBook): DeckTheme {
  const accent = book.visual.color || "#f59e0b";
  const lum = luminance(accent);
  // Darken very pale colors (silver, chalk, aluminum, ice) for crisp contrast on light slides
  const inkAccent = lum > 0.62 ? mixHex(accent, "#0f172a", 0.62) : lum > 0.45 ? mixHex(accent, "#0f172a", 0.28) : accent;
  const accentTextOnFill = luminance(inkAccent) > 0.56 ? "#0f172a" : "#ffffff";
  const deepBg = mixHex("#080c18", accent, 0.14);
  const deepCard = mixHex("#10172b", accent, 0.11);
  const deepBorder = mixHex("#334155", accent, 0.45);
  const lightBg = mixHex("#f8fafc", accent, 0.055);
  const lightCard = "#ffffff";
  const lightTint = mixHex("#f1f5f9", accent, 0.12);
  const lightBorder = mixHex("#cbd5e1", accent, 0.24);
  const roseBg = "#fdf4f5";
  return {
    accent,
    inkAccent,
    accentTextOnFill,
    deepBg,
    deepCard,
    deepBorder,
    lightBg,
    lightCard,
    lightTint,
    lightBorder,
    roseBg,
  };
}

const PAGE_W = 595.28; // A4 width pt
const PAGE_H = 841.89; // A4 height pt
const MARGIN = 44;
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

      const theme = buildTheme(book);
      const sourceIndex = new Map<string, number>();
      book.sources.forEach((s, i) => sourceIndex.set(s.id, i + 1));

      // Track whether each interior page uses dark or light canvas so running headers/footers adapt automatically!
      const pageModes: Array<"cover" | "dark" | "light" | "rose"> = ["cover"];
      let currentMode: "dark" | "light" | "rose" = "light";

      const paintSlideBg = (mode: "dark" | "light" | "rose") => {
        if (mode === "dark") {
          doc.rect(0, 0, PAGE_W, PAGE_H).fill(theme.deepBg);
          // Subtle geometric corner aura
          doc.save();
          doc.circle(PAGE_W - 20, 40, 210).fillOpacity(0.08).fill(theme.accent);
          doc.circle(20, PAGE_H - 30, 170).fillOpacity(0.05).fill(theme.accent);
          doc.restore();
          doc.fillOpacity(1);
          // Top luminous accent bar
          doc.rect(0, 0, PAGE_W, 6).fill(theme.accent);
        } else if (mode === "rose") {
          doc.rect(0, 0, PAGE_W, PAGE_H).fill(theme.roseBg);
          doc.save();
          doc.circle(PAGE_W - 10, 10, 140).fillOpacity(0.07).fill("#e11d48");
          doc.restore();
          doc.fillOpacity(1);
          doc.rect(0, 0, PAGE_W, 6).fill("#be123c");
        } else {
          doc.rect(0, 0, PAGE_W, PAGE_H).fill(theme.lightBg);
          doc.save();
          doc.circle(PAGE_W + 10, 10, 155).fillOpacity(0.075).fill(theme.inkAccent);
          doc.circle(-10, PAGE_H + 10, 120).fillOpacity(0.05).fill(theme.inkAccent);
          doc.restore();
          doc.fillOpacity(1);
          doc.rect(0, 0, PAGE_W, 6).fill(theme.inkAccent);
        }
        doc.y = MARGIN + 6;
      };

      const newSlide = (mode: "dark" | "light" | "rose" = "light") => {
        currentMode = mode;
        doc.addPage();
        pageModes.push(mode);
        paintSlideBg(mode);
      };

      const ensureSpace = (needed: number) => {
        if (doc.y + needed > PAGE_H - MARGIN - 28) {
          newSlide(currentMode);
        }
      };

      const formatCiteSuffix = (ids?: string[]) => {
        if (!ids || ids.length === 0) return "";
        const nums = ids.map((id) => sourceIndex.get(id)).filter(Boolean);
        return nums.length ? ` [${nums.join(", ")}]` : "";
      };

      const drawPill = (text: string, x: number, y: number, fillHex: string, textHex: string, fontSize = 7.2) => {
        doc.font("Helvetica-Bold").fontSize(fontSize);
        const w = doc.widthOfString(pdfSafe(text)) + 16;
        doc.roundedRect(x, y, w, fontSize + 9, (fontSize + 9) / 2).fill(fillHex);
        doc.fillColor(textHex).text(pdfSafe(text), x + 8, y + 4.5, { width: w - 12, lineBreak: false });
        return w;
      };

      // -------------------- SLIDE 1: CINEMATIC COVER --------------------
      doc.rect(0, 0, PAGE_W, PAGE_H).fill(theme.deepBg);
      doc.rect(0, 0, PAGE_W, 8).fill(theme.accent);

      // Subtle presentation dot-matrix motif (top-left background)
      doc.save();
      for (let gx = 40; gx < 240; gx += 22) {
        for (let gy = 40; gy < 200; gy += 22) {
          doc.circle(gx, gy, 1.1).fillOpacity(0.14).fill(theme.accent);
        }
      }
      doc.restore();
      doc.fillOpacity(1);

      // Luminous concentric planet art + orbital rings
      doc.save();
      doc.circle(PAGE_W - 105, 225, 195).fillOpacity(0.06).fill(theme.accent);
      doc.circle(PAGE_W - 105, 225, 145).fillOpacity(0.12).fill(theme.accent);
      doc.circle(PAGE_W - 105, 225, 96).fillOpacity(0.24).fill(theme.accent);
      doc.circle(PAGE_W - 105, 225, 64).fillOpacity(0.95).fill(theme.accent);
      // Specular crescent highlight on planet
      doc.circle(PAGE_W - 122, 206, 22).fillOpacity(0.22).fill("#ffffff");
      // Orbital ellipse
      doc.restore();
      doc.save();
      doc.translate(PAGE_W - 105, 225).rotate(-19);
      doc.ellipse(0, 0, 126, 30).lineWidth(2.6).strokeOpacity(0.6).stroke(book.visual.ringColor ?? mixHex(theme.accent, "#ffffff", 0.55));
      doc.ellipse(0, 0, 165, 42).lineWidth(0.9).strokeOpacity(0.26).stroke("#ffffff");
      doc.restore();
      doc.fillOpacity(1).strokeOpacity(1);

      // Top brand badge
      drawPill("ORBITORY  |  COMPANY MONOGRAPH", MARGIN, 62, theme.accent, luminance(theme.accent) > 0.56 ? "#0f172a" : "#ffffff", 7.8);
      doc.fillColor("#cbd5e1").font("Helvetica").fontSize(10).text(
        pdfSafe(`${book.systemName ?? "Orbitory Atlas"}   |   ${book.editionNumber}`),
        MARGIN,
        90,
        { width: CONTENT_W - 140 },
      );

      // Title block
      doc.fillColor("#ffffff").font("Times-Bold").fontSize(54).text(pdfSafe(book.name), MARGIN, 290, {
        width: CONTENT_W - 20,
      });
      doc.rect(MARGIN, doc.y + 8, 72, 4).fill(theme.accent);
      doc.fillColor("#e2e8f0").font("Times-Roman").fontSize(16.5).text(pdfSafe(book.subtitle), MARGIN, doc.y + 24, {
        width: CONTENT_W - 24,
        lineGap: 4.5,
      });

      // Frosted-glass ownership banner
      const ownY = 480;
      doc.save();
      doc.roundedRect(MARGIN, ownY, CONTENT_W, 92, 12).fill(theme.deepCard);
      doc.roundedRect(MARGIN, ownY, CONTENT_W, 92, 12).lineWidth(1).strokeOpacity(0.5).stroke(theme.deepBorder);
      doc.rect(MARGIN, ownY + 14, 4, 64).fill(theme.accent);
      doc.restore();
      doc.fillOpacity(1).strokeOpacity(1);
      doc.fillColor(mixHex(theme.accent, "#ffffff", 0.35)).font("Helvetica-Bold").fontSize(7.8).text("OWNERSHIP & CORPORATE STATUS", MARGIN + 18, ownY + 15, { characterSpacing: 1 });
      doc.fillColor("#f1f5f9").font("Helvetica").fontSize(9.4).text(pdfSafe(book.parentRelationship), MARGIN + 18, ownY + 30, {
        width: CONTENT_W - 34,
        lineGap: 2.6,
      });

      // 2x2 Keynote Metadata Tiles
      const metaY = 594;
      const tileW = (CONTENT_W - 12) / 2;
      const tileH = 60;
      const metaCols: Array<[string, string]> = [
        ["FOUNDED", book.founded],
        ["HEADQUARTERS", book.headquarters],
        ["FOUNDERS", book.founders.join(", ")],
        ["VERIFIED SOURCES", `${book.sources.length} cited references  |  ${book.lastVerified}`],
      ];
      metaCols.forEach(([k, v], idx) => {
        const tx = MARGIN + (idx % 2) * (tileW + 12);
        const ty = metaY + Math.floor(idx / 2) * (tileH + 10);
        doc.roundedRect(tx, ty, tileW, tileH, 9).fill(theme.deepCard);
        doc.roundedRect(tx, ty, tileW, tileH, 9).lineWidth(0.6).strokeColor(theme.deepBorder).stroke();
        doc.fillColor(mixHex(theme.accent, "#ffffff", 0.4)).font("Helvetica-Bold").fontSize(6.9).text(pdfSafe(k), tx + 14, ty + 11, { characterSpacing: 0.9 });
        doc.fillColor("#f8fafc").font("Helvetica").fontSize(8.9).text(pdfSafe(v), tx + 14, ty + 24, { width: tileW - 26, lineGap: 1.5 });
      });

      const savedCoverBottom = doc.page.margins.bottom;
      doc.page.margins.bottom = 0;
      doc.fillColor("#94a3b8").font("Helvetica").fontSize(7.8).text(
        "Original narrative monograph, diagrams & charts by Orbitory. Educational dossier — not investment advice.",
        MARGIN,
        PAGE_H - 52,
        { width: CONTENT_W, lineBreak: false },
      );
      doc.page.margins.bottom = savedCoverBottom;

      // -------------------- SLIDE 2: VISUAL 2-COLUMN CONTENTS DECK --------------------
      newSlide("light");
      drawPill("EDITION MAP", MARGIN, doc.y, theme.lightTint, theme.inkAccent, 7.2);
      doc.fillColor("#0f172a").font("Times-Bold").fontSize(30).text("Contents", MARGIN, doc.y + 24);
      doc.fillColor("#64748b").font("Helvetica").fontSize(9.5).text(
        pdfSafe(`Twelve structured chapters exploring ${book.name}'s history, product mechanics, unit economics, strategy, and primary sources.`),
        MARGIN,
        doc.y + 4,
        { width: CONTENT_W },
      );
      doc.moveDown(1);

      const tocEntries: Array<[string, string, string]> = [
        ["01", "One-minute introduction", book.chapters.intro.title],
        ["02", "Founders & origin story", book.chapters.origin.title],
        ["03", "Dated biography & timeline", book.chapters.history.title],
        ["04", "Product & flow diagram", book.chapters.product.title],
        ["05", "Money flow & unit economics", book.chapters.economics.title],
        ["06", "Strategic bets & trade-offs", book.chapters.strategy.title],
        ["07", "Public growth chart", book.growthSeries.title],
        ["08", "Product management analysis", book.chapters.pmAnalysis.title],
        ["09", "Criticism & perspectives", book.chapters.criticism.title],
        ["10", "Current position & unknowns", book.chapters.present.title],
        ["11", "Metrics chapter & glossary", "Formulas, examples & disclosures"],
        ["12", "Source ledger & credits", `${book.sources.length} cited references`],
      ];

      const tocColW = (CONTENT_W - 14) / 2;
      const tocCardH = 74;
      const tocStartY = doc.y + 4;
      tocEntries.forEach(([num, section, sub], idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cx = MARGIN + col * (tocColW + 14);
        const cy = tocStartY + row * (tocCardH + 12);
        doc.roundedRect(cx, cy, tocColW, tocCardH, 9).fill(theme.lightCard);
        doc.roundedRect(cx, cy, tocColW, tocCardH, 9).lineWidth(0.7).strokeColor(theme.lightBorder).stroke();
        // Left vivid badge
        doc.roundedRect(cx + 12, cy + 14, 30, 26, 6).fill(idx % 3 === 0 ? theme.inkAccent : theme.lightTint);
        doc.fillColor(idx % 3 === 0 ? theme.accentTextOnFill : theme.inkAccent).font("Helvetica-Bold").fontSize(10).text(num, cx + 12, cy + 21, { width: 30, align: "center", lineBreak: false });
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(9.5).text(pdfSafe(section), cx + 50, cy + 14, { width: tocColW - 62 });
        doc.fillColor("#64748b").font("Helvetica").fontSize(7.9).text(pdfSafe(sub), cx + 50, cy + 31, { width: tocColW - 62, height: 34, lineGap: 1.5 });
      });

      // Bottom keynote strip on TOC slide
      const tocFooterY = tocStartY + 6 * (tocCardH + 12) + 18;
      doc.roundedRect(MARGIN, tocFooterY, CONTENT_W, 56, 10).fill(theme.deepBg);
      doc.rect(MARGIN + 14, tocFooterY + 14, 3.5, 28).fill(theme.accent);
      doc.fillColor(mixHex(theme.accent, "#ffffff", 0.35)).font("Helvetica-Bold").fontSize(7.4).text("READING KEY", MARGIN + 26, tocFooterY + 13, { characterSpacing: 0.9 });
      doc.fillColor("#e2e8f0").font("Helvetica").fontSize(8.2).text(
        "Evidence labels distinguish Filing/Disclosed facts, Independent Reporting, Orbitory Analysis, and Not Publicly Disclosed unknowns. Click [n] references or links in Chapter 12 to open primary sources.",
        MARGIN + 26,
        tocFooterY + 26,
        { width: CONTENT_W - 44, lineGap: 1.6 },
      );

      // -------------------- SLIDE 3: DARK EXECUTIVE SNAPSHOT --------------------
      newSlide("dark");
      drawPill("EXECUTIVE SNAPSHOT", MARGIN, doc.y, theme.accent, luminance(theme.accent) > 0.56 ? "#0f172a" : "#ffffff", 7.4);
      doc.fillColor("#ffffff").font("Times-Bold").fontSize(30).text(pdfSafe(`${book.name} at a glance`), MARGIN, doc.y + 24, { width: CONTENT_W });
      doc.moveDown(0.8);

      const sumText = pdfSafe(book.oneMinuteSummary);
      doc.font("Times-Roman").fontSize(10.6);
      const sumH = doc.heightOfString(sumText, { width: CONTENT_W - 44, lineGap: 3.1 }) + 40;
      const sumY = doc.y;
      doc.roundedRect(MARGIN, sumY, CONTENT_W, sumH, 11).fill(theme.deepCard);
      doc.roundedRect(MARGIN, sumY, CONTENT_W, sumH, 11).lineWidth(0.9).strokeColor(theme.deepBorder).stroke();
      doc.rect(MARGIN, sumY + 14, 4.5, sumH - 28).fill(theme.accent);
      doc.fillColor(mixHex(theme.accent, "#ffffff", 0.38)).font("Helvetica-Bold").fontSize(7.4).text("ONE-MINUTE SUMMARY", MARGIN + 22, sumY + 13, { characterSpacing: 1 });
      doc.fillColor("#f8fafc").font("Times-Roman").fontSize(10.6).text(sumText, MARGIN + 22, sumY + 28, {
        width: CONTENT_W - 44,
        lineGap: 3.1,
      });
      doc.y = sumY + sumH + 16;

      doc.fillColor(mixHex(theme.accent, "#ffffff", 0.38)).font("Helvetica-Bold").fontSize(7.6).text("CORPORATE FACT SHEET", MARGIN, doc.y, { characterSpacing: 1 });
      doc.moveDown(0.45);

      const factCards: Array<[string, string]> = [
        ["CURRENT STATUS", book.currentStatus],
        ["PRIMARY OFFERING", book.primaryOffering],
        ["KEY GEOGRAPHIES", book.geographies],
        ["OWNERSHIP STRUCTURE", book.parentRelationship],
      ];
      const fcW = (CONTENT_W - 12) / 2;
      let fcRowY = doc.y;
      for (let i = 0; i < factCards.length; i += 2) {
        const pair = factCards.slice(i, i + 2);
        const heights = pair.map(([, val]) => {
          doc.font("Helvetica").fontSize(8.1);
          return doc.heightOfString(pdfSafe(val), { width: fcW - 24, lineGap: 1.9 }) + 34;
        });
        const rowH = Math.max(70, ...heights);
        ensureSpace(rowH + 12);
        fcRowY = doc.y;
        pair.forEach(([lbl, val], j) => {
          const x = MARGIN + j * (fcW + 12);
          doc.roundedRect(x, fcRowY, fcW, rowH, 9).fill(theme.deepCard);
          doc.roundedRect(x, fcRowY, fcW, rowH, 9).lineWidth(0.7).strokeColor(theme.deepBorder).stroke();
          doc.rect(x + 12, fcRowY, 40, 3).fill(theme.accent);
          doc.fillColor("#94a3b8").font("Helvetica-Bold").fontSize(6.8).text(pdfSafe(lbl), x + 12, fcRowY + 11, { characterSpacing: 0.85 });
          doc.fillColor("#f1f5f9").font("Helvetica").fontSize(8.1).text(pdfSafe(val), x + 12, fcRowY + 23, { width: fcW - 24, lineGap: 1.9 });
        });
        doc.y = fcRowY + rowH + 10;
      }

      // Growth Snapshot KPI strip if growthSeries has >= 2 points
      const gsSnap = book.growthSeries;
      if (gsSnap.primaryPoints.length >= 2) {
        const first = gsSnap.primaryPoints[0]!;
        const latest = gsSnap.primaryPoints[gsSnap.primaryPoints.length - 1]!;
        const pct = first.value > 0 ? Math.round(((latest.value - first.value) / first.value) * 100) : null;
        ensureSpace(88);
        const ky = doc.y + 8;
        doc.roundedRect(MARGIN, ky, CONTENT_W, 74, 12).fill(mixHex(theme.deepCard, theme.accent, 0.2));
        doc.roundedRect(MARGIN, ky, CONTENT_W, 74, 12).lineWidth(0.8).strokeColor(theme.accent).stroke();
        const third = CONTENT_W / 3;
        doc.fillColor("#cbd5e1").font("Helvetica-Bold").fontSize(6.8).text(pdfSafe(`FIRST (${first.period})`).toUpperCase(), MARGIN + 18, ky + 16, { width: third - 24 });
        doc.fillColor("#ffffff").font("Times-Bold").fontSize(20).text(pdfSafe(`${first.value.toLocaleString("en-US")}`), MARGIN + 18, ky + 30, { width: third - 24 });
        doc.fillColor("#94a3b8").font("Helvetica").fontSize(7).text(pdfSafe(gsSnap.currency), MARGIN + 18, ky + 54, { width: third - 24 });

        doc.fillColor("#cbd5e1").font("Helvetica-Bold").fontSize(6.8).text(pdfSafe(`LATEST (${latest.period})`).toUpperCase(), MARGIN + third + 10, ky + 16, { width: third - 20 });
        doc.fillColor(mixHex(theme.accent, "#ffffff", 0.4)).font("Times-Bold").fontSize(20).text(pdfSafe(`${latest.value.toLocaleString("en-US")}`), MARGIN + third + 10, ky + 30, { width: third - 20 });
        doc.fillColor("#94a3b8").font("Helvetica").fontSize(7).text(pdfSafe(gsSnap.primaryLabel), MARGIN + third + 10, ky + 54, { width: third - 20 });

        doc.fillColor("#cbd5e1").font("Helvetica-Bold").fontSize(6.8).text("MULTI-YEAR CHANGE", MARGIN + third * 2 + 10, ky + 16, { width: third - 24 });
        doc.fillColor("#34d399").font("Times-Bold").fontSize(20).text(pct !== null ? `${pct >= 0 ? "+" : ""}${pct}%` : "N/A", MARGIN + third * 2 + 10, ky + 30, { width: third - 24 });
        doc.fillColor("#94a3b8").font("Helvetica").fontSize(7).text(pdfSafe(`${first.period} -> ${latest.period}`), MARGIN + third * 2 + 10, ky + 54, { width: third - 24 });
      }

      // -------------------- CHAPTER HELPER (STYLIZED DECK SLIDE) --------------------
      const writeChapter = (ch: BookChapter, mode: "light" | "rose" = "light") => {
        newSlide(mode);
        const pillBg = mode === "rose" ? "#be123c" : theme.inkAccent;
        const pillTxt = mode === "rose" ? "#ffffff" : theme.accentTextOnFill;
        drawPill(`CHAPTER ${ch.number}`, MARGIN, doc.y, pillBg, pillTxt, 7.2);
        doc.fillColor(mode === "rose" ? "#9f1239" : theme.inkAccent).font("Helvetica-Bold").fontSize(8.2).text(
          pdfSafe(ch.eyebrow.toUpperCase()),
          MARGIN + 84,
          doc.y + 4.5,
          { width: CONTENT_W - 88, characterSpacing: 0.9 },
        );
        doc.y += 22;

        doc.fillColor("#0f172a").font("Times-Bold").fontSize(24).text(pdfSafe(ch.title), MARGIN, doc.y, { width: CONTENT_W, lineGap: 2 });

        // Colored lead strip
        const leadText = pdfSafe(ch.lead);
        doc.font("Times-Italic").fontSize(11.3);
        const leadH = doc.heightOfString(leadText, { width: CONTENT_W - 28, lineGap: 3 }) + 18;
        const ly = doc.y + 9;
        doc.roundedRect(MARGIN, ly, CONTENT_W, leadH, 7).fill(mode === "rose" ? "#ffe4e6" : theme.lightTint);
        doc.rect(MARGIN, ly, 4, leadH).fill(pillBg);
        doc.fillColor("#334155").font("Times-Italic").fontSize(11.3).text(leadText, MARGIN + 15, ly + 9, { width: CONTENT_W - 28, lineGap: 3 });
        doc.y = ly + leadH + 16;

        ch.paragraphs.forEach((p) => {
          const pText = pdfSafe(`${p.text}${formatCiteSuffix(p.citeIds)}`);
          doc.font("Helvetica").fontSize(9.7);
          const pH = doc.heightOfString(pText, { width: CONTENT_W - 8, lineGap: 3.4 });
          ensureSpace(Math.min(pH + 26, 170));
          doc.fillColor("#1e293b").font("Helvetica").fontSize(9.7).text(pText, MARGIN, doc.y, {
            width: CONTENT_W,
            lineGap: 3.4,
            align: "left",
          });
          if (p.kind) {
            const evColor =
              p.kind === "disclosed"
                ? "#047857"
                : p.kind === "reporting"
                  ? "#0369a1"
                  : p.kind === "unknown"
                    ? "#64748b"
                    : theme.inkAccent;
            doc.fillColor(evColor).font("Helvetica-Bold").fontSize(6.6).text(
              pdfSafe(`EVIDENCE: ${p.kind.toUpperCase()}`),
              MARGIN,
              doc.y + 2.5,
              { width: CONTENT_W, characterSpacing: 0.6 },
            );
          }
          doc.moveDown(0.75);
        });

        if (ch.callouts && ch.callouts.length > 0) {
          ch.callouts.forEach((callout) => {
            const cBody = pdfSafe(`${callout.body}${formatCiteSuffix(callout.citeIds)}`);
            doc.font("Helvetica").fontSize(8.8);
            const cBodyH = doc.heightOfString(cBody, { width: CONTENT_W - 34, lineGap: 2.3 });
            const cBoxH = cBodyH + 38;
            ensureSpace(cBoxH + 14);
            const cy = doc.y + 2;
            doc.roundedRect(MARGIN, cy, CONTENT_W, cBoxH, 8).fill(theme.lightCard);
            doc.roundedRect(MARGIN, cy, CONTENT_W, cBoxH, 8).lineWidth(0.7).strokeColor(mode === "rose" ? "#fecdd3" : theme.lightBorder).stroke();
            doc.roundedRect(MARGIN, cy, 5, cBoxH, 2).fill(pillBg);
            doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(9.2).text(pdfSafe(callout.title), MARGIN + 16, cy + 10, { width: CONTENT_W - 115 });
            doc.fillColor(mode === "rose" ? "#be123c" : theme.inkAccent).font("Helvetica-Bold").fontSize(6.4).text(pdfSafe(callout.kind.toUpperCase()), PAGE_W - MARGIN - 92, cy + 11, { width: 80, align: "right" });
            doc.fillColor("#334155").font("Helvetica").fontSize(8.8).text(cBody, MARGIN + 16, cy + 25, { width: CONTENT_W - 34, lineGap: 2.3 });
            doc.y = cy + cBoxH + 11;
          });
        }
      };

      // -------------------- CHAPTER 01 --------------------
      writeChapter(book.chapters.intro);

      // -------------------- DARK FIELD PHOTOGRAPHY GALLERY SLIDE --------------------
      const companyPhotos = getCompanyPhotos(book.slug);
      if (companyPhotos.length > 0) {
        const usablePhotos = companyPhotos.filter((p) => {
          const full = path.join(process.cwd(), "public", p.src.replace(/^\//, ""));
          return fs.existsSync(full);
        });
        if (usablePhotos.length > 0) {
          newSlide("dark");
          drawPill("VERIFIED ARCHIVE", MARGIN, doc.y, theme.accent, luminance(theme.accent) > 0.56 ? "#0f172a" : "#ffffff", 7.2);
          doc.fillColor("#ffffff").font("Times-Bold").fontSize(26).text(pdfSafe(`Field photography: ${book.name}`), MARGIN, doc.y + 22, { width: CONTENT_W });
          doc.fillColor("#94a3b8").font("Helvetica").fontSize(9).text("Rights-cleared Wikimedia Commons photography bundled locally with full license attribution.", MARGIN, doc.y + 3, { width: CONTENT_W });
          doc.moveDown(1);

          for (const photo of usablePhotos) {
            const fullPath = path.join(process.cwd(), "public", photo.src.replace(/^\//, ""));
            const imgBoxH = usablePhotos.length === 1 ? 340 : usablePhotos.length === 2 ? 236 : 172;
            const captionText = pdfSafe(photo.caption);
            const creditText = pdfSafe(`Photo: ${photo.creator} (${photo.license}, ${photo.date}) | Wikimedia Commons`);
            doc.font("Helvetica").fontSize(8.2);
            const capH = doc.heightOfString(captionText, { width: CONTENT_W - 28, lineGap: 1.7 });
            const totalH = imgBoxH + 54 + capH;
            ensureSpace(totalH + 14);
            const boxY = doc.y;
            doc.roundedRect(MARGIN, boxY, CONTENT_W, totalH, 10).fill(theme.deepCard);
            doc.roundedRect(MARGIN, boxY, CONTENT_W, totalH, 10).lineWidth(0.75).strokeColor(theme.deepBorder).stroke();
            doc.roundedRect(MARGIN + 10, boxY + 10, CONTENT_W - 20, imgBoxH, 7).fill("#060911");
            try {
              doc.image(fullPath, MARGIN + 16, boxY + 14, {
                fit: [CONTENT_W - 32, imgBoxH - 8],
                align: "center",
                valign: "center",
              });
            } catch {
              doc.fillColor("#94a3b8").font("Helvetica-Oblique").fontSize(8.5).text("Image unavailable during PDF export.", MARGIN + 20, boxY + imgBoxH / 2, { width: CONTENT_W - 40, align: "center" });
            }
            const capY = boxY + imgBoxH + 18;
            doc.fillColor(mixHex(theme.accent, "#ffffff", 0.35)).font("Helvetica-Bold").fontSize(6.9).text(pdfSafe(photo.role.toUpperCase()), MARGIN + 14, capY, { characterSpacing: 0.8 });
            doc.fillColor("#e2e8f0").font("Helvetica").fontSize(8.2).text(captionText, MARGIN + 14, capY + 11, { width: CONTENT_W - 28, lineGap: 1.7 });
            doc.fillColor("#60a5fa").font("Helvetica").fontSize(7.4).text(creditText, MARGIN + 14, capY + 14 + capH, { width: CONTENT_W - 28, link: photo.sourceUrl, underline: true });
            doc.y = boxY + totalH + 14;
          }
        }
      }

      // -------------------- CHAPTER 02 & 03 + VISUAL TIMELINE --------------------
      writeChapter(book.chapters.origin);
      writeChapter(book.chapters.history);

      newSlide("light");
      drawPill("TIMELINE", MARGIN, doc.y, theme.inkAccent, theme.accentTextOnFill, 7.2);
      doc.fillColor("#0f172a").font("Times-Bold").fontSize(24).text(pdfSafe(`${book.name}: key milestones`), MARGIN, doc.y + 22, { width: CONTENT_W });
      doc.moveDown(0.9);

      book.timeline.forEach((t, idx) => {
        const sumTxt = pdfSafe(`${t.summary}${formatCiteSuffix(t.citeIds)}`);
        doc.font("Helvetica").fontSize(8.3);
        const th = doc.heightOfString(sumTxt, { width: CONTENT_W - 122, lineGap: 1.8 });
        const cardH = Math.max(46, th + 28);
        ensureSpace(cardH + 10);
        const ty = doc.y;
        // Spine line
        doc.strokeColor(theme.lightBorder).lineWidth(1.5).moveTo(MARGIN + 78, ty).lineTo(MARGIN + 78, ty + cardH + 6).stroke();
        // Date pill on left
        doc.roundedRect(MARGIN, ty + 8, 66, 20, 5).fill(idx % 2 === 0 ? theme.inkAccent : theme.lightTint);
        doc.fillColor(idx % 2 === 0 ? theme.accentTextOnFill : theme.inkAccent).font("Helvetica-Bold").fontSize(7.4).text(pdfSafe(t.date), MARGIN + 2, ty + 14, { width: 62, align: "center", lineBreak: false });
        // Dot node
        doc.circle(MARGIN + 78, ty + 18, 4.5).fill(theme.accent).strokeColor("#ffffff").lineWidth(1.5).stroke();
        // Right card
        doc.roundedRect(MARGIN + 92, ty, CONTENT_W - 92, cardH, 7).fill(theme.lightCard);
        doc.roundedRect(MARGIN + 92, ty, CONTENT_W - 92, cardH, 7).lineWidth(0.6).strokeColor(theme.lightBorder).stroke();
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(9.2).text(pdfSafe(t.title), MARGIN + 102, ty + 7, { width: CONTENT_W - 190 });
        doc.fillColor(theme.inkAccent).font("Helvetica-Bold").fontSize(6.2).text(pdfSafe(t.category.toUpperCase()), PAGE_W - MARGIN - 84, ty + 9, { width: 76, align: "right" });
        doc.fillColor("#475569").font("Helvetica").fontSize(8.3).text(sumTxt, MARGIN + 102, ty + 21, { width: CONTENT_W - 122, lineGap: 1.8 });
        doc.y = ty + cardH + 7;
      });

      // -------------------- CHAPTER 04 + COLORFUL ACTOR FLOW DIAGRAM --------------------
      writeChapter(book.chapters.product);
      const cardW = (CONTENT_W - 21) / 4;
      const flowCardHeights = book.flowDiagram.nodes.map((node) => {
        doc.font("Helvetica").fontSize(7.4);
        const hSummary = doc.heightOfString(pdfSafe(node.summary), { width: cardW - 14, lineGap: 1.4 });
        doc.font("Helvetica").fontSize(6.8);
        const hSteps = doc.heightOfString(pdfSafe(node.steps.map((s) => `- ${s}`).join("\n")), { width: cardW - 14, lineGap: 1.4 });
        return 34 + hSummary + 8 + hSteps + 14;
      });
      const flowCardH = Math.max(142, ...flowCardHeights);
      ensureSpace(flowCardH + 54);
      const flowY = doc.y + 8;
      doc.fillColor(theme.inkAccent).font("Helvetica-Bold").fontSize(7.5).text("ORBITORY-CREATED DIAGRAM  |  PLATFORM & MARKETPLACE FLOW", MARGIN, flowY, { characterSpacing: 0.8 });
      const nodeColors = [theme.deepBg, theme.inkAccent, mixHex(theme.deepBg, theme.accent, 0.35), "#334155"];
      book.flowDiagram.nodes.forEach((node, idx) => {
        const x = MARGIN + idx * (cardW + 7);
        const y = flowY + 15;
        doc.roundedRect(x, y, cardW, flowCardH, 7).fill(theme.lightCard).strokeColor(theme.lightBorder).lineWidth(0.7).stroke();
        // Colored header band
        doc.roundedRect(x, y, cardW, 24, 7).fill(nodeColors[idx % nodeColors.length]!);
        doc.rect(x, y + 16, cardW, 8).fill(nodeColors[idx % nodeColors.length]!);
        const hdrTxt = idx === 1 ? theme.accentTextOnFill : "#ffffff";
        doc.fillColor(hdrTxt).font("Helvetica-Bold").fontSize(7.4).text(pdfSafe(node.role.toUpperCase()), x + 6, y + 8, { width: cardW - 12, align: "center" });
        doc.fillColor("#1e293b").font("Helvetica").fontSize(7.4);
        const hSum = doc.heightOfString(pdfSafe(node.summary), { width: cardW - 14, lineGap: 1.4 });
        doc.text(pdfSafe(node.summary), x + 7, y + 31, { width: cardW - 14, lineGap: 1.4 });
        doc.fillColor("#475569").font("Helvetica").fontSize(6.8).text(pdfSafe(node.steps.map((s) => `- ${s}`).join("\n")), x + 7, y + 31 + hSum + 7, { width: cardW - 14, lineGap: 1.4 });
      });
      doc.y = flowY + 15 + flowCardH + 8;
      doc.fillColor("#64748b").font("Helvetica-Oblique").fontSize(7.4).text(pdfSafe(book.flowDiagram.caption), MARGIN, doc.y, { width: CONTENT_W });

      // -------------------- CHAPTER 05 + STEPPED MONEY FLOW DECK --------------------
      writeChapter(book.chapters.economics);
      ensureSpace(190);
      doc.fillColor(theme.inkAccent).font("Helvetica-Bold").fontSize(7.5).text("ORBITORY-CREATED DIAGRAM  |  WHO PAYS WHOM", MARGIN, doc.y + 4, { characterSpacing: 0.8 });
      doc.moveDown(0.5);
      book.moneyFlow.steps.forEach((s, idx) => {
        doc.font("Helvetica").fontSize(8.2);
        const stepH = doc.heightOfString(pdfSafe(s.detail), { width: CONTENT_W - 60, lineGap: 1.5 }) + 28;
        ensureSpace(stepH + 10);
        const sy = doc.y;
        const isHighlight = idx === 1;
        doc.roundedRect(MARGIN, sy, CONTENT_W, stepH, 8).fill(isHighlight ? theme.lightTint : theme.lightCard);
        doc.roundedRect(MARGIN, sy, CONTENT_W, stepH, 8).lineWidth(isHighlight ? 1.1 : 0.65).strokeColor(isHighlight ? theme.inkAccent : theme.lightBorder).stroke();
        // Number circle badge
        doc.circle(MARGIN + 22, sy + stepH / 2, 11).fill(isHighlight ? theme.inkAccent : theme.deepBg);
        doc.fillColor(isHighlight ? theme.accentTextOnFill : "#ffffff").font("Helvetica-Bold").fontSize(9).text(String(idx + 1), MARGIN + 11, sy + stepH / 2 - 4, { width: 22, align: "center", lineBreak: false });
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(9.2).text(pdfSafe(`${s.actor}  ->  ${s.action}`), MARGIN + 42, sy + 8, { width: CONTENT_W - 56 });
        doc.fillColor("#334155").font("Helvetica").fontSize(8.2).text(pdfSafe(s.detail), MARGIN + 42, sy + 21, { width: CONTENT_W - 56, lineGap: 1.5 });
        doc.y = sy + stepH + 7;
      });
      doc.roundedRect(MARGIN, doc.y + 2, CONTENT_W, doc.heightOfString(pdfSafe(book.moneyFlow.definitionsNote), { width: CONTENT_W - 24, lineGap: 2 }) + 16, 6).fill(mixHex(theme.deepBg, "#ffffff", 0.92));
      doc.fillColor("#334155").font("Helvetica-Oblique").fontSize(7.9).text(pdfSafe(book.moneyFlow.definitionsNote), MARGIN + 12, doc.y + 10, { width: CONTENT_W - 24, lineGap: 2 });

      // -------------------- CHAPTER 06 + 2-COLUMN STRATEGIC BET CARDS --------------------
      writeChapter(book.chapters.strategy);
      const betW = (CONTENT_W - 12) / 2;
      for (let i = 0; i < book.strategicBets.length; i += 2) {
        const pair = book.strategicBets.slice(i, i + 2);
        const heights = pair.map((bet) => {
          const bodyText = pdfSafe(`Bet: ${bet.bet}\nWhy then: ${bet.whyItMadeSense}\nOutcome: ${bet.outcome}${formatCiteSuffix(bet.citeIds)}\nTrade-off: ${bet.tradeoff}`);
          doc.font("Helvetica").fontSize(7.8);
          return 52 + doc.heightOfString(bodyText, { width: betW - 22, lineGap: 1.75 }) + 12;
        });
        const rowH = Math.max(150, ...heights);
        ensureSpace(rowH + 12);
        const by = doc.y;
        pair.forEach((bet, j) => {
          const bx = MARGIN + j * (betW + 12);
          const bodyText = pdfSafe(`Bet: ${bet.bet}\nWhy then: ${bet.whyItMadeSense}\nOutcome: ${bet.outcome}${formatCiteSuffix(bet.citeIds)}\nTrade-off: ${bet.tradeoff}`);
          doc.roundedRect(bx, by, betW, rowH, 8).fill(theme.lightCard).strokeColor(theme.lightBorder).lineWidth(0.7).stroke();
          doc.rect(bx + 12, by, betW - 24, 3).fill(bet.analysisLabel === "Observed outcome" ? "#059669" : bet.analysisLabel === "Mixed outcome" ? "#d97706" : theme.inkAccent);
          doc.fillColor(theme.inkAccent).font("Helvetica-Bold").fontSize(6.6).text(pdfSafe(`${bet.when}  |  ${bet.analysisLabel.toUpperCase()}`), bx + 11, by + 10, { width: betW - 22 });
          doc.fillColor("#0f172a").font("Times-Bold").fontSize(11.6).text(pdfSafe(bet.title), bx + 11, by + 22, { width: betW - 22 });
          doc.fillColor("#1e293b").font("Helvetica").fontSize(7.8).text(bodyText, bx + 11, by + 50, { width: betW - 22, lineGap: 1.75 });
        });
        doc.y = by + rowH + 10;
      }

      // -------------------- CHAPTER 07: DARK KEYNOTE GROWTH CHART SLIDE --------------------
      newSlide("dark");
      const gs = book.growthSeries;
      drawPill("CHAPTER 07  |  PUBLIC GROWTH RECORD", MARGIN, doc.y, theme.accent, luminance(theme.accent) > 0.56 ? "#0f172a" : "#ffffff", 7.2);
      doc.fillColor("#ffffff").font("Times-Bold").fontSize(25).text(pdfSafe(gs.title), MARGIN, doc.y + 24, { width: CONTENT_W });
      doc.fillColor("#cbd5e1").font("Helvetica").fontSize(9.5).text(pdfSafe(gs.subtitle), MARGIN, doc.y + 4, { width: CONTENT_W });

      // Dark chart container card
      const cardTop = doc.y + 18;
      const cardH = 330;
      doc.roundedRect(MARGIN, cardTop, CONTENT_W, cardH, 12).fill(theme.deepCard);
      doc.roundedRect(MARGIN, cardTop, CONTENT_W, cardH, 12).lineWidth(0.8).strokeColor(theme.deepBorder).stroke();

      // Legend inside card
      doc.roundedRect(MARGIN + 22, cardTop + 18, 12, 9, 2).fill(theme.accent);
      doc.fillColor("#f8fafc").font("Helvetica-Bold").fontSize(8.2).text(pdfSafe(gs.primaryLabel), MARGIN + 40, cardTop + 18);
      if (gs.secondaryLabel) {
        doc.roundedRect(MARGIN + 250, cardTop + 18, 12, 9, 2).fill("#94a3b8");
        doc.fillColor("#e2e8f0").font("Helvetica-Bold").fontSize(8.2).text(pdfSafe(gs.secondaryLabel), MARGIN + 268, cardTop + 18);
      }

      const chartTop = cardTop + 48;
      const chartH = 228;
      const chartLeft = MARGIN + 24;
      const plotW = CONTENT_W - 48;
      const maxVal = Math.max(...gs.primaryPoints.map((p) => p.value), ...(gs.secondaryPoints?.map((p) => p.value) ?? [0]), 1) * 1.18;

      // Subtle horizontal gridlines
      for (let g = 0; g <= 4; g++) {
        const gy = chartTop + (chartH / 4) * g;
        doc.strokeColor("#334155").lineWidth(g === 4 ? 1 : 0.45).moveTo(chartLeft, gy).lineTo(chartLeft + plotW, gy).stroke();
      }

      const slotW = plotW / gs.primaryPoints.length;
      gs.primaryPoints.forEach((pt, idx) => {
        const groupW = gs.secondaryPoints ? Math.min(62, slotW * 0.64) : Math.min(44, slotW * 0.45);
        const cx = chartLeft + idx * slotW + (slotW - groupW) / 2;
        const barW = gs.secondaryPoints ? (groupW - 5) / 2 : groupW;
        const h1 = Math.max(2, (pt.value / maxVal) * (chartH - 22));
        doc.roundedRect(cx, chartTop + chartH - h1, barW, h1, 2).fill(theme.accent);
        doc.fillColor("#ffffff").font("Helvetica-Bold").fontSize(7.1).text(pt.value.toLocaleString("en-US"), cx - 10, chartTop + chartH - h1 - 12, { width: barW + 20, align: "center" });

        const sec = gs.secondaryPoints?.[idx];
        if (sec) {
          const h2 = Math.max(2, (sec.value / maxVal) * (chartH - 22));
          doc.roundedRect(cx + barW + 5, chartTop + chartH - h2, barW, h2, 2).fill("#94a3b8");
          doc.fillColor("#cbd5e1").font("Helvetica-Bold").fontSize(6.9).text(sec.value.toLocaleString("en-US"), cx + barW - 5, chartTop + chartH - h2 - 12, { width: barW + 20, align: "center" });
        }
        doc.fillColor("#f1f5f9").font("Helvetica-Bold").fontSize(8.5).text(pt.period, chartLeft + idx * slotW, chartTop + chartH + 10, { width: slotW, align: "center" });
      });

      // Context callout cards beneath chart
      doc.y = cardTop + cardH + 18;
      const noteText = pdfSafe(`Scale starts at zero. ${gs.periodNote}`);
      const cavText = pdfSafe(`Caveat: ${gs.caveat}`);
      const boxNoteH = doc.heightOfString(noteText, { width: CONTENT_W - 28, lineGap: 2 }) + 20;
      doc.roundedRect(MARGIN, doc.y, CONTENT_W, boxNoteH, 8).fill(theme.deepCard);
      doc.fillColor("#e2e8f0").font("Helvetica").fontSize(8.4).text(noteText, MARGIN + 14, doc.y + 10, { width: CONTENT_W - 28, lineGap: 2 });
      doc.y += boxNoteH + 10;

      const boxCavH = doc.heightOfString(cavText, { width: CONTENT_W - 28, lineGap: 2 }) + 20;
      doc.roundedRect(MARGIN, doc.y, CONTENT_W, boxCavH, 8).fill(mixHex(theme.deepCard, theme.accent, 0.14));
      doc.rect(MARGIN, doc.y, 4, boxCavH).fill(theme.accent);
      doc.fillColor("#f8fafc").font("Helvetica-Oblique").fontSize(8.2).text(cavText, MARGIN + 14, doc.y + 10, { width: CONTENT_W - 28, lineGap: 2 });
      doc.y += boxCavH + 10;

      doc.fillColor("#94a3b8").font("Helvetica").fontSize(7.8).text(pdfSafe(`Source: ${gs.sourceNote}${formatCiteSuffix(gs.citeIds)}`), MARGIN, doc.y, { width: CONTENT_W });

      // -------------------- CHAPTER 08 PM ANALYSIS --------------------
      writeChapter(book.chapters.pmAnalysis);

      // -------------------- CHAPTER 09 CRITICISM (ROSE-TINTED DECK SLIDE) --------------------
      writeChapter(book.chapters.criticism, "rose");
      book.criticisms.forEach((c) => {
        const cText = pdfSafe(`${c.summary}${formatCiteSuffix(c.citeIds)}`);
        doc.font("Helvetica").fontSize(8.6);
        const cH = doc.heightOfString(cText, { width: CONTENT_W - 26, lineGap: 2 });
        const respH = c.companyResponse ? doc.heightOfString(pdfSafe(`Company stance: ${c.companyResponse}`), { width: CONTENT_W - 32, lineGap: 1.8 }) + 16 : 0;
        const boxH = cH + respH + 34;
        ensureSpace(boxH + 10);
        const cy = doc.y;
        doc.roundedRect(MARGIN, cy, CONTENT_W, boxH, 8).fill("#ffffff").strokeColor("#fecdd3").lineWidth(0.75).stroke();
        doc.rect(MARGIN, cy, 4.5, boxH).fill("#be123c");
        doc.fillColor("#9f1239").font("Helvetica-Bold").fontSize(8.8).text(pdfSafe(c.theme), MARGIN + 14, cy + 9, { width: CONTENT_W - 96 });
        drawPill(c.period.toUpperCase(), PAGE_W - MARGIN - 72, cy + 7, "#ffe4e6", "#9f1239", 6.2);
        doc.fillColor("#1e293b").font("Helvetica").fontSize(8.6).text(cText, MARGIN + 14, cy + 24, { width: CONTENT_W - 26, lineGap: 2 });
        if (c.companyResponse) {
          doc.roundedRect(MARGIN + 14, cy + 28 + cH, CONTENT_W - 28, respH - 6, 5).fill("#f8fafc");
          doc.fillColor("#475569").font("Helvetica-Oblique").fontSize(7.9).text(pdfSafe(`Company stance: ${c.companyResponse}`), MARGIN + 20, cy + 33 + cH, { width: CONTENT_W - 40, lineGap: 1.8 });
        }
        doc.y = cy + boxH + 9;
      });

      if (book.communityPerspective?.items?.length > 0) {
        doc.moveDown(0.5);
        ensureSpace(140);
        drawPill("STAKEHOLDER VOICES", MARGIN, doc.y, theme.deepBg, "#ffffff", 6.8);
        doc.fillColor("#0f172a").font("Times-Bold").fontSize(14).text(pdfSafe(book.communityPerspective.heading), MARGIN, doc.y + 20, { width: CONTENT_W });
        doc.fillColor("#64748b").font("Helvetica-Oblique").fontSize(7.6).text(pdfSafe(book.communityPerspective.note), MARGIN, doc.y + 2, { width: CONTENT_W });
        doc.moveDown(0.5);
        const cpW = (CONTENT_W - 12) / 2;
        for (let i = 0; i < book.communityPerspective.items.length; i += 2) {
          const pair = book.communityPerspective.items.slice(i, i + 2);
          const heights = pair.map((item) => {
            doc.font("Helvetica").fontSize(8);
            return doc.heightOfString(pdfSafe(`${item.summary}${formatCiteSuffix(item.citeIds)}`), { width: cpW - 20, lineGap: 1.7 }) + 34;
          });
          const rowH = Math.max(72, ...heights);
          ensureSpace(rowH + 10);
          const iy = doc.y;
          pair.forEach((item, j) => {
            const ix = MARGIN + j * (cpW + 12);
            doc.roundedRect(ix, iy, cpW, rowH, 7).fill("#ffffff").strokeColor("#e2e8f0").lineWidth(0.65).stroke();
            doc.fillColor(theme.inkAccent).font("Helvetica-Bold").fontSize(7.8).text(pdfSafe(`${item.role.toUpperCase()}  |  ${item.dateContext}`), ix + 10, iy + 9, { width: cpW - 20 });
            doc.fillColor("#334155").font("Helvetica").fontSize(8).text(pdfSafe(`${item.summary}${formatCiteSuffix(item.citeIds)}`), ix + 10, iy + 22, { width: cpW - 20, lineGap: 1.7 });
          });
          doc.y = iy + rowH + 8;
        }
      }

      // -------------------- CHAPTER 10 PRESENT & UNKNOWNS --------------------
      writeChapter(book.chapters.present);

      // -------------------- CHAPTER 11 METRICS & GLOSSARY --------------------
      newSlide("light");
      drawPill("CHAPTER 11  |  METRICS & FORMULAS", MARGIN, doc.y, theme.inkAccent, theme.accentTextOnFill, 7.2);
      doc.fillColor("#0f172a").font("Times-Bold").fontSize(24).text(pdfSafe(`How to read ${book.name}'s metrics`), MARGIN, doc.y + 24, { width: CONTENT_W });
      doc.moveDown(0.75);

      book.metricsChapter.forEach((m) => {
        doc.font("Helvetica").fontSize(8.2);
        const defH = doc.heightOfString(pdfSafe(m.plainDefinition), { width: CONTENT_W - 24, lineGap: 1.7 });
        const obsH = m.companyObservedValue ? 16 : 0;
        const boxH = defH + obsH + 74;
        ensureSpace(boxH + 10);
        const my = doc.y;
        doc.roundedRect(MARGIN, my, CONTENT_W, boxH, 8).fill(theme.lightCard).strokeColor(theme.lightBorder).lineWidth(0.7).stroke();
        const statusColor = m.valueStatus === "Disclosed" ? "#047857" : m.valueStatus === "Calculated" ? "#0369a1" : "#64748b";
        const statusBg = m.valueStatus === "Disclosed" ? "#d1fae5" : m.valueStatus === "Calculated" ? "#e0f2fe" : "#f1f5f9";
        doc.fillColor("#0f172a").font("Helvetica-Bold").fontSize(9.8).text(pdfSafe(m.term), MARGIN + 12, my + 9, { width: CONTENT_W - 110 });
        drawPill(m.valueStatus.toUpperCase(), PAGE_W - MARGIN - 90, my + 8, statusBg, statusColor, 6.3);
        doc.fillColor("#334155").font("Helvetica").fontSize(8.2).text(pdfSafe(m.plainDefinition), MARGIN + 12, my + 24, { width: CONTENT_W - 24, lineGap: 1.7 });
        // Dark formula strip
        doc.roundedRect(MARGIN + 12, my + 29 + defH, CONTENT_W - 24, 17, 4).fill(theme.deepBg);
        doc.fillColor("#f8fafc").font("Courier").fontSize(7.1).text(pdfSafe(`Formula: ${m.formula}`), MARGIN + 18, my + 34 + defH, { width: CONTENT_W - 36, lineBreak: false });
        let cursor = my + 50 + defH;
        doc.fillColor("#475569").font("Helvetica").fontSize(7.7).text(pdfSafe(`Example: ${m.workedExample}`), MARGIN + 12, cursor, { width: CONTENT_W - 24 });
        cursor += 11;
        if (m.companyObservedValue) {
          doc.fillColor("#047857").font("Helvetica-Bold").fontSize(7.8).text(pdfSafe(`Disclosed (${m.companyObservedPeriod}): ${m.companyObservedValue}${formatCiteSuffix(m.citeIds)}`), MARGIN + 12, cursor, { width: CONTENT_W - 24 });
          cursor += 13;
        }
        doc.fillColor("#92400e").font("Helvetica-Oblique").fontSize(7.4).text(pdfSafe(`Caveat: ${m.caveat}`), MARGIN + 12, cursor, { width: CONTENT_W - 24 });
        doc.y = my + boxH + 8;
      });

      // Plain-Language Glossary in 2-column grid
      ensureSpace(120);
      doc.moveDown(0.5);
      drawPill("PLAIN-LANGUAGE GLOSSARY", MARGIN, doc.y, theme.lightTint, theme.inkAccent, 6.8);
      doc.y += 22;
      const gW = (CONTENT_W - 12) / 2;
      for (let i = 0; i < TERM_GLOSSARY.length; i += 2) {
        const pair = TERM_GLOSSARY.slice(i, i + 2);
        const heights = pair.map((g) => {
          doc.font("Helvetica").fontSize(7.4);
          return doc.heightOfString(pdfSafe(g.definition), { width: gW - 18, lineGap: 1.5 }) + 28;
        });
        const rowH = Math.max(46, ...heights);
        ensureSpace(rowH + 8);
        const gy = doc.y;
        pair.forEach((g, j) => {
          const gx = MARGIN + j * (gW + 12);
          doc.roundedRect(gx, gy, gW, rowH, 6).fill(theme.lightCard).strokeColor(theme.lightBorder).lineWidth(0.55).stroke();
          doc.fillColor(theme.inkAccent).font("Helvetica-Bold").fontSize(7.8).text(pdfSafe(`${g.term}  |  ${g.short}`), gx + 9, gy + 7, { width: gW - 18 });
          doc.fillColor("#475569").font("Helvetica").fontSize(7.4).text(pdfSafe(g.definition), gx + 9, gy + 19, { width: gW - 18, lineGap: 1.5 });
        });
        doc.y = gy + rowH + 6;
      }

      // -------------------- CHAPTER 12: DARK CLOSING BIBLIOGRAPHY & CREDITS --------------------
      newSlide("dark");
      drawPill("CHAPTER 12  |  SOURCE LEDGER & CREDITS", MARGIN, doc.y, theme.accent, luminance(theme.accent) > 0.56 ? "#0f172a" : "#ffffff", 7.2);
      doc.fillColor("#ffffff").font("Times-Bold").fontSize(25).text("Sources & citations", MARGIN, doc.y + 24, { width: CONTENT_W });
      doc.moveDown(0.75);

      book.sources.forEach((src, idx) => {
        const metaLine = pdfSafe(`${src.publisher} | ${src.type} | Published ${src.publishedDate} | Accessed ${src.accessedDate}`);
        const noteH = src.note ? doc.heightOfString(pdfSafe(src.note), { width: CONTENT_W - 34, lineGap: 1.5 }) + 4 : 0;
        const rowH = 44 + noteH;
        ensureSpace(rowH + 8);
        const sy = doc.y;
        doc.roundedRect(MARGIN, sy, CONTENT_W, rowH, 7).fill(theme.deepCard).strokeColor(theme.deepBorder).lineWidth(0.55).stroke();
        doc.fillColor(mixHex(theme.accent, "#ffffff", 0.35)).font("Helvetica-Bold").fontSize(8.2).text(pdfSafe(`[${idx + 1}]`), MARGIN + 10, sy + 8, { width: 22, lineBreak: false });
        doc.fillColor("#f8fafc").font("Helvetica-Bold").fontSize(8.4).text(pdfSafe(src.title), MARGIN + 30, sy + 8, { width: CONTENT_W - 42 });
        doc.fillColor("#60a5fa").font("Helvetica").fontSize(7.1).text(src.url, MARGIN + 30, sy + 20, { width: CONTENT_W - 42, link: src.url, underline: true });
        doc.fillColor("#94a3b8").font("Helvetica").fontSize(7).text(metaLine, MARGIN + 30, sy + 30, { width: CONTENT_W - 42 });
        if (src.note) {
          doc.fillColor("#cbd5e1").font("Helvetica-Oblique").fontSize(7.1).text(pdfSafe(src.note), MARGIN + 30, sy + 40, { width: CONTENT_W - 42, lineGap: 1.5 });
        }
        doc.y = sy + rowH + 6;
      });

      ensureSpace(90);
      doc.moveDown(0.5);
      doc.fillColor(mixHex(theme.accent, "#ffffff", 0.38)).font("Helvetica-Bold").fontSize(8).text("VISUAL, PHOTOGRAPHY & MEDIA CREDITS", MARGIN, doc.y, { characterSpacing: 0.9 });
      doc.moveDown(0.35);
      book.imageCredits.forEach((c) => {
        ensureSpace(22);
        doc.fillColor("#cbd5e1").font("Helvetica").fontSize(7.6).text(pdfSafe(`- ${c.asset}: ${c.creator} (${c.license}). ${c.note}`), MARGIN, doc.y, { width: CONTENT_W });
        doc.moveDown(0.2);
      });
      companyPhotos.forEach((p) => {
        ensureSpace(24);
        doc.fillColor("#cbd5e1").font("Helvetica").fontSize(7.4).text(pdfSafe(`- Photo (${p.role}): ${p.creator} (${p.license}, ${p.date}).`), MARGIN, doc.y, { width: CONTENT_W });
        doc.fillColor("#60a5fa").font("Helvetica").fontSize(6.9).text(p.sourceUrl, MARGIN + 10, doc.y + 1, { width: CONTENT_W - 10, link: p.sourceUrl, underline: true });
        doc.moveDown(0.2);
      });
      doc.fillColor("#94a3b8").font("Helvetica").fontSize(7.2).text(
        pdfSafe(`- Space backdrops: ${NASA_BACKDROPS.universe.creditLabel} (${NASA_BACKDROPS.universe.sourceUrl}) & ${NASA_BACKDROPS.system.creditLabel} (${NASA_BACKDROPS.system.sourceUrl}) - Public Domain.`),
        MARGIN,
        doc.y + 2,
        { width: CONTENT_W },
      );

      // -------------------- ADAPTIVE RUNNING HEADERS & PAGE NUMBERS --------------------
      const range = doc.bufferedPageRange();
      const totalInterior = range.count - 1;
      for (let i = range.start + 1; i < range.start + range.count; i++) {
        doc.switchToPage(i);
        const mode = pageModes[i] ?? "light";
        const isDark = mode === "dark";
        const oldBottom = doc.page.margins.bottom;
        const oldTop = doc.page.margins.top;
        doc.page.margins.bottom = 0;
        doc.page.margins.top = 0;
        if (i >= range.start + 2) {
          doc.strokeColor(isDark ? "#334155" : "#cbd5e1").lineWidth(0.5).moveTo(MARGIN, 34).lineTo(PAGE_W - MARGIN, 34).stroke();
          doc.fillColor(isDark ? "#94a3b8" : "#64748b").font("Helvetica").fontSize(6.9).text(
            pdfSafe(`${book.systemName ?? "Orbitory"}  |  ${book.name}`),
            MARGIN,
            21,
            { width: CONTENT_W * 0.7, align: "left", lineBreak: false },
          );
          doc.fillColor(isDark ? mixHex(theme.accent, "#ffffff", 0.35) : theme.inkAccent).font("Helvetica-Bold").fontSize(6.9).text(
            pdfSafe(book.editionNumber.toUpperCase()),
            MARGIN + CONTENT_W * 0.7,
            21,
            { width: CONTENT_W * 0.3, align: "right", lineBreak: false },
          );
        }
        doc.fillColor(isDark ? "#94a3b8" : "#64748b").font("Helvetica").fontSize(7.2).text(
          pdfSafe(`ORBITORY  |  ${book.name}  (${book.editionNumber})`),
          MARGIN,
          PAGE_H - 28,
          { width: CONTENT_W / 2, align: "left", lineBreak: false },
        );
        doc.text(`Slide ${i} of ${totalInterior}`, MARGIN + CONTENT_W / 2, PAGE_H - 28, {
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
