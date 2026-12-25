import { describe, expect, it } from "vitest";
import {
  BOOKS,
  FOOD_DELIVERY_SYSTEM,
  MOBILITY_SYSTEM,
  SYSTEMS,
  getAdjacentBooks,
  getBookBySlug,
  getSystemForBook,
} from "@/content/books";
import { renderBookPdf } from "@/lib/book-pdf";

describe("Orbitory two-system encyclopedia", () => {
  it("contains two distinct solar systems with five books each (10 total)", () => {
    expect(SYSTEMS).toHaveLength(2);
    expect(BOOKS).toHaveLength(10);
    expect(FOOD_DELIVERY_SYSTEM.books.map((b) => b.slug)).toEqual([
      "zomato",
      "swiggy",
      "doordash",
      "uber-eats",
      "deliveroo",
    ]);
    expect(MOBILITY_SYSTEM.books.map((b) => b.slug)).toEqual([
      "uber",
      "lyft",
      "grab",
      "didi",
      "bolt",
    ]);
  });

  it("exposes clear ownership disclosures and treats Uber consistently across both systems", () => {
    expect(getBookBySlug("zomato")?.parentRelationship).toContain("Eternal Limited");
    expect(getBookBySlug("uber-eats")?.parentRelationship).toContain("Uber Technologies, Inc.");
    expect(getBookBySlug("uber")?.parentRelationship).toContain("Uber Technologies, Inc.");
    expect(getBookBySlug("uber-eats")?.siblingBookSlug).toBe("uber");
    expect(getBookBySlug("uber")?.siblingBookSlug).toBe("uber-eats");
    expect(getBookBySlug("deliveroo")?.parentRelationship).toContain("DoorDash");
    expect(getBookBySlug("deliveroo")?.parentRelationship).toContain("2025");
    expect(getBookBySlug("lyft")?.parentRelationship).toContain("FreeNow");
    expect(getBookBySlug("didi")?.parentRelationship).toContain("DIDIY");
    expect(getBookBySlug("bolt")?.parentRelationship).toContain("Bolt Technology OÜ");
  });

  it("maps every book to its own system and scopes adjacent navigation per system", () => {
    for (const sys of SYSTEMS) {
      for (const b of sys.books) {
        expect(getSystemForBook(b.slug)?.id).toBe(sys.id);
        expect(b.systemId).toBe(sys.id);
        expect(b.systemName).toBe(sys.systemName);
      }
    }
    expect(getAdjacentBooks("zomato").prev).toBeNull();
    expect(getAdjacentBooks("zomato").next?.slug).toBe("swiggy");
    expect(getAdjacentBooks("deliveroo").next).toBeNull();
    expect(getAdjacentBooks("deliveroo").prev?.slug).toBe("uber-eats");

    expect(getAdjacentBooks("uber").prev).toBeNull();
    expect(getAdjacentBooks("uber").next?.slug).toBe("lyft");
    expect(getAdjacentBooks("bolt").next).toBeNull();
    expect(getAdjacentBooks("bolt").prev?.slug).toBe("didi");
  });

  it("has valid unique source IDs and resolves every inline citation in all ten books", () => {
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
      for (const pt of secondaryPoints ?? []) {
        expect(Number.isFinite(pt.value) && pt.value >= 0).toBe(true);
      }
    }
  });

  it("generates a valid PDF buffer for all ten company books", async () => {
    for (const book of BOOKS) {
      const buf = await renderBookPdf(book);
      expect(buf.length, `${book.slug} PDF too small`).toBeGreaterThan(8000);
      expect(buf.subarray(0, 5).toString("ascii")).toBe("%PDF-");
    }
  });
});
