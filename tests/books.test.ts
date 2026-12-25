import { describe, expect, it } from "vitest";
import { BOOKS, EDITION_ONE, getAdjacentBooks, getBookBySlug } from "@/content/books";
import { renderBookPdf } from "@/lib/book-pdf";

describe("Orbitory Edition One stories", () => {
  it("contains exactly five Edition One stories in Food Delivery & Local Commerce", () => {
    expect(EDITION_ONE.books).toHaveLength(5);
    expect(BOOKS.map((s) => s.slug)).toEqual([
      "zomato",
      "swiggy",
      "doordash",
      "uber-eats",
      "deliveroo",
    ]);
  });

  it("exposes accurate ownership disclosures for Zomato/Eternal, DoorDash, Uber Eats, and Deliveroo", () => {
    expect(getBookBySlug("zomato")?.parentRelationship).toContain("Eternal Limited");
    expect(getBookBySlug("doordash")?.parentRelationship).toContain("NASDAQ: DASH");
    expect(getBookBySlug("doordash")?.parentRelationship).not.toContain("NASDAQ/NYSE");
    expect(getBookBySlug("uber-eats")?.parentRelationship).toContain("Uber Technologies, Inc.");
    expect(getBookBySlug("deliveroo")?.parentRelationship).toContain("DoorDash");
    expect(getBookBySlug("deliveroo")?.parentRelationship).toContain("2025");
  });

  it("uses story framing without 'book', 'Book I..V', or 'min read' in public edition copy", () => {
    const publicHeaderStrings = [
      EDITION_ONE.editionLabel,
      EDITION_ONE.galaxyName,
      EDITION_ONE.galaxySummary,
      EDITION_ONE.systemName,
      EDITION_ONE.systemSummary,
      EDITION_ONE.heroTitle,
      EDITION_ONE.heroSubtitle,
      ...BOOKS.flatMap((s) => [
        s.editionNumber,
        s.subtitle,
        s.parentRelationship,
        s.currentStatus,
        s.oneMinuteSummary,
        s.visual.tagline,
      ]),
    ];

    for (const str of publicHeaderStrings) {
      expect(str).not.toMatch(/\bbook(s)?\b/i);
      expect(str).not.toMatch(/\bmin read\b/i);
      expect(str).not.toMatch(/\bBook [IVX]+\b/);
    }
  });

  it("has valid unique source IDs and resolves every inline citation in all five stories", () => {
    for (const story of BOOKS) {
      const ids = story.sources.map((s) => s.id);
      expect(new Set(ids).size, `${story.slug} has duplicate source IDs`).toBe(ids.length);
      const idSet = new Set(ids);

      for (const s of story.sources) {
        expect(s.url, `${story.slug}:${s.id} invalid url`).toMatch(/^https?:\/\//);
        expect(s.title.length).toBeGreaterThan(3);
      }

      const checkIds = (label: string, citeIds?: string[]) => {
        for (const id of citeIds ?? []) {
          expect(idSet.has(id), `${story.slug} ${label} references missing citation '${id}'`).toBe(true);
        }
      };

      for (const ch of Object.values(story.chapters)) {
        ch.paragraphs.forEach((p, idx) => checkIds(`${ch.id}[${idx}]`, p.citeIds));
      }
      story.timeline.forEach((t, idx) => checkIds(`timeline[${idx}]`, t.citeIds));
      story.strategicBets.forEach((b, idx) => checkIds(`bet[${idx}]`, b.citeIds));
      story.criticisms.forEach((c, idx) => checkIds(`criticism[${idx}]`, c.citeIds));
      story.metricsChapter.forEach((m, idx) => checkIds(`metric[${idx}]`, m.citeIds));
      story.communityPerspective.items.forEach((c, idx) => checkIds(`community[${idx}]`, c.citeIds));
      checkIds("growthSeries", story.growthSeries.citeIds);
    }
  });

  it("keeps growth series primary and secondary arrays aligned with finite non-negative values", () => {
    for (const story of BOOKS) {
      const { primaryPoints, secondaryPoints } = story.growthSeries;
      expect(primaryPoints.length).toBeGreaterThanOrEqual(2);
      if (secondaryPoints) {
        expect(secondaryPoints.length).toBe(primaryPoints.length);
      }
      for (const pt of primaryPoints) {
        expect(Number.isFinite(pt.value) && pt.value >= 0).toBe(true);
      }
    }
  });

  it("returns adjacent stories cleanly", () => {
    expect(getAdjacentBooks("zomato").prev).toBeNull();
    expect(getAdjacentBooks("zomato").next?.slug).toBe("swiggy");
    expect(getAdjacentBooks("deliveroo").next).toBeNull();
    expect(getAdjacentBooks("deliveroo").prev?.slug).toBe("uber-eats");
  });

  it("generates a valid PDF dossier buffer for every company story", async () => {
    for (const story of BOOKS) {
      const buf = await renderBookPdf(story);
      expect(buf.length, `${story.slug} PDF too small`).toBeGreaterThan(8000);
      expect(buf.subarray(0, 5).toString("ascii")).toBe("%PDF-");
      const raw = buf.toString("latin1");
      expect(raw).not.toMatch(/Book [IVX]+/);
    }
  });
});
