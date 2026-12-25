import { describe, expect, it } from "vitest";
import { BOOKS, EDITION_ONE, getAdjacentBooks, getBookBySlug } from "@/content/books";
import { renderBookPdf } from "@/lib/book-pdf";

describe("Orbitory Edition One books", () => {
  it("contains exactly five Edition One books in Food Delivery & Local Commerce", () => {
    expect(EDITION_ONE.books).toHaveLength(5);
    expect(BOOKS.map((b) => b.slug)).toEqual([
      "zomato",
      "swiggy",
      "doordash",
      "uber-eats",
      "deliveroo",
    ]);
  });

  it("exposes clear ownership disclosures for Zomato/Eternal, Uber Eats, and Deliveroo", () => {
    expect(getBookBySlug("zomato")?.parentRelationship).toContain("Eternal Limited");
    expect(getBookBySlug("uber-eats")?.parentRelationship).toContain("Uber Technologies, Inc.");
    expect(getBookBySlug("deliveroo")?.parentRelationship).toContain("DoorDash");
    expect(getBookBySlug("deliveroo")?.parentRelationship).toContain("2025");
  });

  it("has valid unique source IDs and resolves every inline citation in all five books", () => {
    for (const book of BOOKS) {
      const ids = book.sources.map((s) => s.id);
      expect(new Set(ids).size, `${book.slug} has duplicate source IDs`).toBe(ids.length);
      const idSet = new Set(ids);

      for (const s of book.sources) {
        expect(s.url, `${book.slug}:${s.id} invalid url`).toMatch(/^https?:\/\//);
        expect(s.title.length).toBeGreaterThan(3);
      }

      const checkIds = (label: string, citeIds?: string[]) => {
        for (const id of citeIds ?? []) {
          expect(idSet.has(id), `${book.slug} ${label} references missing citation '${id}'`).toBe(true);
        }
      };

      for (const ch of Object.values(book.chapters)) {
        ch.paragraphs.forEach((p, idx) => checkIds(`${ch.id}[${idx}]`, p.citeIds));
      }
      book.timeline.forEach((t, idx) => checkIds(`timeline[${idx}]`, t.citeIds));
      book.strategicBets.forEach((b, idx) => checkIds(`bet[${idx}]`, b.citeIds));
      book.criticisms.forEach((c, idx) => checkIds(`criticism[${idx}]`, c.citeIds));
      book.metricsChapter.forEach((m, idx) => checkIds(`metric[${idx}]`, m.citeIds));
      book.communityPerspective.items.forEach((c, idx) => checkIds(`community[${idx}]`, c.citeIds));
      checkIds("growthSeries", book.growthSeries.citeIds);
    }
  });

  it("keeps growth series primary and secondary arrays aligned with finite non-negative values", () => {
    for (const book of BOOKS) {
      const { primaryPoints, secondaryPoints } = book.growthSeries;
      expect(primaryPoints.length).toBeGreaterThanOrEqual(2);
      if (secondaryPoints) {
        expect(secondaryPoints.length).toBe(primaryPoints.length);
      }
      for (const pt of primaryPoints) {
        expect(Number.isFinite(pt.value) && pt.value >= 0).toBe(true);
      }
    }
  });

  it("returns adjacent books cleanly", () => {
    expect(getAdjacentBooks("zomato").prev).toBeNull();
    expect(getAdjacentBooks("zomato").next?.slug).toBe("swiggy");
    expect(getAdjacentBooks("deliveroo").next).toBeNull();
    expect(getAdjacentBooks("deliveroo").prev?.slug).toBe("uber-eats");
  });

  it("generates a valid PDF buffer for every company book", async () => {
    for (const book of BOOKS) {
      const buf = await renderBookPdf(book);
      expect(buf.length, `${book.slug} PDF too small`).toBeGreaterThan(8000);
      expect(buf.subarray(0, 5).toString("ascii")).toBe("%PDF-");
    }
  });
});
