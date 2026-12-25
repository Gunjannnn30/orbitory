import fs from "node:fs";
import path from "node:path";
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
import { NASA_BACKDROPS, getCompanyPhotos } from "@/content/media";
import { renderBookPdf } from "@/lib/book-pdf";

describe("Orbitory two-system story atlas", () => {
  it("contains two distinct solar systems with five stories each (10 total)", () => {
    expect(SYSTEMS).toHaveLength(2);
    expect(BOOKS).toHaveLength(10);
    expect(FOOD_DELIVERY_SYSTEM.books.map((s) => s.slug)).toEqual([
      "zomato",
      "swiggy",
      "doordash",
      "uber-eats",
      "deliveroo",
    ]);
    expect(MOBILITY_SYSTEM.books.map((s) => s.slug)).toEqual([
      "uber",
      "lyft",
      "grab",
      "didi",
      "bolt",
    ]);
  });

  it("exposes clear ownership disclosures and treats Uber consistently across both systems", () => {
    expect(getBookBySlug("zomato")?.parentRelationship).toContain("Eternal Limited");
    expect(getBookBySlug("doordash")?.parentRelationship).toContain("NASDAQ: DASH");
    expect(getBookBySlug("doordash")?.parentRelationship).not.toContain("NASDAQ/NYSE");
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

  it("removes public 'book', 'books', 'Book I..V', and 'min read' phrasing from all ten stories", () => {
    const publicStrings = [
      ...SYSTEMS.flatMap((sys) => [sys.editionLabel, sys.heroTitle, sys.heroSubtitle, sys.galaxyName, sys.galaxySummary]),
      ...BOOKS.flatMap((s) => [
        s.editionNumber,
        s.subtitle,
        s.parentRelationship,
        s.currentStatus,
        s.oneMinuteSummary,
        s.visual.tagline,
        s.siblingBookNote ?? "",
        s.moneyFlow.definitionsNote,
        s.chapters.intro.title,
        ...s.chapters.intro.paragraphs.map((p) => p.text),
      ]),
    ];

    for (const str of publicStrings) {
      expect(str, `unexpected book phrasing in: ${str.slice(0, 80)}`).not.toMatch(/\bbook(s)?\b/i);
      expect(str).not.toMatch(/\bBook [IVX]+\b/);
      expect(str).not.toMatch(/\bmin read\b/i);
    }
  });

  it("includes verified local Wikimedia Commons photos and NASA poster fallbacks for all ten stories", () => {
    for (const b of Object.values(NASA_BACKDROPS)) {
      const p = path.join(process.cwd(), "public", b.posterUrl.replace(/^\//, ""));
      expect(fs.existsSync(p), `Missing NASA poster: ${p}`).toBe(true);
    }

    for (const story of BOOKS) {
      const photos = getCompanyPhotos(story.slug);
      expect(photos.length, `${story.slug} should have >= 1 verified photo`).toBeGreaterThanOrEqual(1);
      for (const ph of photos) {
        const full = path.join(process.cwd(), "public", ph.src.replace(/^\//, ""));
        expect(fs.existsSync(full), `Missing photo file: ${full}`).toBe(true);
        expect(ph.license.length).toBeGreaterThan(2);
        expect(ph.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\//);
      }
    }
  });

  it("maps every story to its own system and scopes adjacent navigation per system", () => {
    for (const sys of SYSTEMS) {
      for (const s of sys.books) {
        expect(getSystemForBook(s.slug)?.id).toBe(sys.id);
        expect(s.systemId).toBe(sys.id);
        expect(s.systemName).toBe(sys.systemName);
      }
    }
    expect(getAdjacentBooks("zomato").prev).toBeNull();
    expect(getAdjacentBooks("zomato").next?.slug).toBe("swiggy");
    expect(getAdjacentBooks("uber").prev).toBeNull();
    expect(getAdjacentBooks("uber").next?.slug).toBe("lyft");
    expect(getAdjacentBooks("bolt").next).toBeNull();
    expect(getAdjacentBooks("bolt").prev?.slug).toBe("didi");
  });

  it("has valid unique source IDs and resolves every inline citation in all ten stories", () => {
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

  it("keeps growth series aligned with finite non-negative values", () => {
    for (const story of BOOKS) {
      const { primaryPoints, secondaryPoints } = story.growthSeries;
      expect(primaryPoints.length).toBeGreaterThanOrEqual(2);
      if (secondaryPoints) expect(secondaryPoints.length).toBe(primaryPoints.length);
      for (const pt of [...primaryPoints, ...(secondaryPoints ?? [])]) {
        expect(Number.isFinite(pt.value) && pt.value >= 0).toBe(true);
      }
    }
  });

  it("generates a valid PDF profile buffer with embedded photos for all ten stories", async () => {
    for (const story of BOOKS) {
      const buf = await renderBookPdf(story);
      expect(buf.length, `${story.slug} PDF too small`).toBeGreaterThan(50000);
      expect(buf.subarray(0, 5).toString("ascii")).toBe("%PDF-");
    }
  }, 30000);
});
