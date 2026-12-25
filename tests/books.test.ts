import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  AI_SYSTEM,
  BIG_TECH_SYSTEM,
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

describe("Orbitory four-system, forty-story atlas", () => {
  it("contains four distinct solar systems with ten stories each (40 total)", () => {
    expect(SYSTEMS).toHaveLength(4);
    expect(BOOKS).toHaveLength(40);
    expect(FOOD_DELIVERY_SYSTEM.books.map((s) => s.slug)).toEqual([
      "zomato",
      "swiggy",
      "doordash",
      "uber-eats",
      "deliveroo",
      "instacart",
      "meituan",
      "delivery-hero",
      "just-eat-takeaway",
      "zepto",
    ]);
    expect(MOBILITY_SYSTEM.books.map((s) => s.slug)).toEqual([
      "uber",
      "lyft",
      "grab",
      "didi",
      "bolt",
      "ola",
      "waymo",
      "gojek",
      "indrive",
      "careem",
    ]);
    expect(AI_SYSTEM.books.map((s) => s.slug)).toEqual([
      "openai",
      "anthropic",
      "google-deepmind",
      "xai",
      "mistral-ai",
      "deepseek",
      "cohere",
      "perplexity",
      "hugging-face",
      "midjourney",
    ]);
    expect(BIG_TECH_SYSTEM.books.map((s) => s.slug)).toEqual([
      "google",
      "apple",
      "microsoft",
      "amazon",
      "meta",
      "nvidia",
      "tesla",
      "oracle",
      "salesforce",
      "netflix",
    ]);
  });

  it("exposes clear ownership disclosures and companion cross-links across all forty stories", () => {
    expect(getBookBySlug("zomato")?.parentRelationship).toContain("Eternal Limited");
    expect(getBookBySlug("doordash")?.parentRelationship).toContain("NASDAQ: DASH");
    expect(getBookBySlug("doordash")?.parentRelationship).not.toContain("NASDAQ/NYSE");
    expect(getBookBySlug("uber-eats")?.parentRelationship).toContain("Uber Technologies, Inc.");
    expect(getBookBySlug("uber")?.parentRelationship).toContain("Uber Technologies, Inc.");
    expect(getBookBySlug("uber-eats")?.siblingBookSlug).toBe("uber");
    expect(getBookBySlug("uber")?.siblingBookSlug).toBe("uber-eats");
    expect(getBookBySlug("deliveroo")?.parentRelationship).toContain("DoorDash");
    expect(getBookBySlug("just-eat-takeaway")?.parentRelationship).toContain("Prosus");
    expect(getBookBySlug("instacart")?.parentRelationship).toContain("NASDAQ: CART");
    expect(getBookBySlug("meituan")?.parentRelationship).toContain("3690");
    expect(getBookBySlug("delivery-hero")?.parentRelationship).toContain("DHER");
    expect(getBookBySlug("lyft")?.parentRelationship).toContain("FreeNow");
    expect(getBookBySlug("didi")?.parentRelationship).toContain("DIDIY");
    expect(getBookBySlug("bolt")?.parentRelationship).toContain("Bolt Technology OÜ");
    expect(getBookBySlug("waymo")?.siblingBookSlug).toBe("google");
    expect(getBookBySlug("careem")?.siblingBookSlug).toBe("uber");
    expect(getBookBySlug("gojek")?.parentRelationship).toContain("GOTO");
    expect(getBookBySlug("openai")?.parentRelationship).toContain("OpenAI Group PBC");
    expect(getBookBySlug("anthropic")?.parentRelationship).toContain("NASDAQ: ANT");
    expect(getBookBySlug("google-deepmind")?.parentRelationship).toContain("Alphabet Inc.");
    expect(getBookBySlug("google-deepmind")?.siblingBookSlug).toBe("google");
    expect(getBookBySlug("google")?.siblingBookSlug).toBe("google-deepmind");
    expect(getBookBySlug("xai")?.parentRelationship).toContain("SpaceX");
    expect(getBookBySlug("mistral-ai")?.parentRelationship).toContain("Mistral AI SAS");
    expect(getBookBySlug("apple")?.parentRelationship).toContain("NASDAQ: AAPL");
    expect(getBookBySlug("microsoft")?.parentRelationship).toContain("NASDAQ: MSFT");
    expect(getBookBySlug("amazon")?.parentRelationship).toContain("NASDAQ: AMZN");
    expect(getBookBySlug("meta")?.parentRelationship).toContain("NASDAQ: META");
    expect(getBookBySlug("nvidia")?.parentRelationship).toContain("NASDAQ: NVDA");
    expect(getBookBySlug("tesla")?.parentRelationship).toContain("NASDAQ: TSLA");
    expect(getBookBySlug("oracle")?.parentRelationship).toContain("NYSE: ORCL");
    expect(getBookBySlug("salesforce")?.parentRelationship).toContain("NYSE: CRM");
    expect(getBookBySlug("netflix")?.parentRelationship).toContain("NASDAQ: NFLX");
  });

  it("removes public 'book', 'books', 'Book I..V', and 'min read' phrasing from all forty stories", () => {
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

  it("includes verified local Wikimedia Commons photos and NASA poster fallbacks for all forty stories", () => {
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
    expect(getAdjacentBooks("zepto").next).toBeNull();
    expect(getAdjacentBooks("uber").prev).toBeNull();
    expect(getAdjacentBooks("careem").next).toBeNull();
    expect(getAdjacentBooks("openai").prev).toBeNull();
    expect(getAdjacentBooks("midjourney").next).toBeNull();
    expect(getAdjacentBooks("google").prev).toBeNull();
    expect(getAdjacentBooks("netflix").next).toBeNull();
  });

  it("has valid unique source IDs and resolves every inline citation in all forty stories", () => {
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
        (ch.callouts ?? []).forEach((co, idx) => checkIds(`${ch.id}.callout[${idx}]`, co.citeIds));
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

  it("generates a valid colorful deck PDF buffer with embedded photos for all forty stories", async () => {
    for (const story of BOOKS) {
      const buf = await renderBookPdf(story);
      expect(buf.length, `${story.slug} PDF too small`).toBeGreaterThan(80000);
      expect(buf.subarray(0, 5).toString("ascii")).toBe("%PDF-");
    }
  }, 120000);
});
