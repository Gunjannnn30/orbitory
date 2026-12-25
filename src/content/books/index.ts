import type { CompanyBook, SolarSystemEdition } from "../types";
import { zomatoBook } from "./zomato";
import { swiggyBook } from "./swiggy";
import { doordashBook } from "./doordash";
import { uberEatsBook } from "./uber-eats";
import { deliverooBook } from "./deliveroo";
import { uberBook } from "./uber";
import { lyftBook } from "./lyft";
import { grabBook } from "./grab";
import { didiBook } from "./didi";
import { boltBook } from "./bolt";
import { openaiBook } from "./openai";
import { anthropicBook } from "./anthropic";
import { googleDeepmindBook } from "./google-deepmind";
import { xaiBook } from "./xai";
import { mistralAiBook } from "./mistral-ai";
import { googleBook } from "./google";
import { appleBook } from "./apple";
import { microsoftBook } from "./microsoft";
import { amazonBook } from "./amazon";
import { metaBook } from "./meta";

/**
 * Orbitory Multi-System Registry
 *
 * To add another company story to an existing solar system:
 *   1. Create `src/content/books/<slug>.ts` exporting a `CompanyBook`.
 *   2. Add it to the matching array below.
 * All solar systems, reader routes, navigation menus, and PDF exports update automatically.
 */
function tagSystem(books: CompanyBook[], systemId: string, systemName: string): CompanyBook[] {
  return books.map((book) => ({
    ...book,
    systemId,
    systemName,
  }));
}

export const FOOD_DELIVERY_SYSTEM: SolarSystemEdition = {
  id: "food-delivery-local-commerce",
  shortLabel: "Food Delivery",
  editionLabel: "System I · Five Company Stories",
  galaxyName: "Food Delivery & Local Commerce",
  galaxySummary:
    "How on-demand apps coordinate hungry customers, neighborhood restaurants, and independent couriers — turning low-margin physical deliveries into billion-dollar global ecosystems and 10-minute dark stores.",
  systemName: "Food Delivery & Local Commerce",
  systemSummary:
    "Two Indian public giants (Zomato/Eternal and Swiggy), one North American leader that absorbed Wolt and Deliveroo (DoorDash), a global delivery segment inside Uber (Uber Eats), and London's acquired pioneer (Deliveroo).",
  starColor: "#f59e0b",
  starCoreColor: "#fef3c7",
  accentClass: "text-amber-200",
  heroTitle: "A universe of company stories.",
  heroSubtitle:
    "Deeply sourced field notes on how real businesses work, earn money, and stumble — spanning four solar systems and twenty complete company profiles.",
  books: tagSystem(
    [zomatoBook, swiggyBook, doordashBook, uberEatsBook, deliverooBook],
    "food-delivery-local-commerce",
    "Food Delivery & Local Commerce",
  ),
};

export const MOBILITY_SYSTEM: SolarSystemEdition = {
  id: "ride-hailing-urban-mobility",
  shortLabel: "Ride-Hailing",
  editionLabel: "System II · Five Company Stories",
  galaxyName: "Ride-Hailing & Urban Mobility",
  galaxySummary:
    "How smartphone dispatch, dynamic pricing, and gig-driver fleets rewired city transport worldwide — balancing thin net margins, auto insurance, autonomous fleets, and intense labor regulation.",
  systemName: "Ride-Hailing & Urban Mobility",
  systemSummary:
    "The global parent behind Uber and Uber Eats (Uber), North America's focused #2 now entering Europe via FreeNow (Lyft), Southeast Asia's super-app (Grab), China's 18B-trip powerhouse (DiDi), and Europe & Africa's frugal challenger (Bolt).",
  starColor: "#38bdf8",
  starCoreColor: "#e0f2fe",
  accentClass: "text-sky-300",
  heroTitle: "A universe of company stories.",
  heroSubtitle:
    "Deeply sourced field notes on how real businesses work, earn money, and stumble — spanning four solar systems and twenty complete company profiles.",
  books: tagSystem(
    [uberBook, lyftBook, grabBook, didiBook, boltBook],
    "ride-hailing-urban-mobility",
    "Ride-Hailing & Urban Mobility",
  ),
};

export const AI_SYSTEM: SolarSystemEdition = {
  id: "frontier-ai-foundation-models",
  shortLabel: "Frontier AI",
  editionLabel: "System III · Five Company Stories",
  galaxyName: "Frontier AI & Foundation Models",
  galaxySummary:
    "How foundation-model labs turned giant GPU/TPU clusters and alignment research into global consumer assistants, coding agents, sovereign enterprise APIs, and historic restructurings.",
  systemName: "Frontier AI & Foundation Models",
  systemSummary:
    "The nonprofit-turned-PBC behind ChatGPT (OpenAI), newly public safety-first leader behind Claude (Anthropic), Alphabet's Nobel-winning lab behind Gemini (Google DeepMind), SpaceX-acquired creator of Grok (xAI), and Paris's open-weight champion (Mistral AI).",
  starColor: "#a78bfa",
  starCoreColor: "#ede9fe",
  accentClass: "text-violet-300",
  heroTitle: "A universe of company stories.",
  heroSubtitle:
    "Deeply sourced field notes on how real businesses work, earn money, and stumble — spanning four solar systems and twenty complete company profiles.",
  books: tagSystem(
    [openaiBook, anthropicBook, googleDeepmindBook, xaiBook, mistralAiBook],
    "frontier-ai-foundation-models",
    "Frontier AI & Foundation Models",
  ),
};

export const BIG_TECH_SYSTEM: SolarSystemEdition = {
  id: "big-tech-cloud-ecosystems",
  shortLabel: "Big Tech",
  editionLabel: "System IV · Five Company Stories",
  galaxyName: "Big Tech & Cloud Ecosystems",
  galaxySummary:
    "How five platform giants turned search, smartphones, enterprise software, logistics, and social networks into global ecosystems generating hundreds of billions in annual revenue — and bankrolling the AI infrastructure wave.",
  systemName: "Big Tech & Cloud Ecosystems",
  systemSummary:
    "Alphabet's $402.8B search & cloud powerhouse (Google), Cupertino's $416.2B hardware-plus-services engine (Apple), Redmond's $331.8B cloud & enterprise titan (Microsoft), Seattle's $716.9B retail & AWS flywheel (Amazon), and Menlo Park's $201.0B social-ad & AI lab (Meta).",
  starColor: "#10b981",
  starCoreColor: "#d1fae5",
  accentClass: "text-emerald-300",
  heroTitle: "A universe of company stories.",
  heroSubtitle:
    "Deeply sourced field notes on how real businesses work, earn money, and stumble — spanning four solar systems and twenty complete company profiles.",
  books: tagSystem(
    [googleBook, appleBook, microsoftBook, amazonBook, metaBook],
    "big-tech-cloud-ecosystems",
    "Big Tech & Cloud Ecosystems",
  ),
};

export const SYSTEMS: SolarSystemEdition[] = [
  FOOD_DELIVERY_SYSTEM,
  MOBILITY_SYSTEM,
  AI_SYSTEM,
  BIG_TECH_SYSTEM,
];

/** Default system alias kept for backwards compatibility */
export const EDITION_ONE: SolarSystemEdition = FOOD_DELIVERY_SYSTEM;

export const BOOKS: CompanyBook[] = SYSTEMS.flatMap((system) => system.books);

export function getSystemById(id?: string | null): SolarSystemEdition {
  return SYSTEMS.find((s) => s.id === id) ?? FOOD_DELIVERY_SYSTEM;
}

export function getSystemForBook(slug: string): SolarSystemEdition | undefined {
  return SYSTEMS.find((s) => s.books.some((b) => b.slug === slug));
}

export function getBookBySlug(slug: string): CompanyBook | undefined {
  return BOOKS.find((book) => book.slug === slug);
}

export function getAdjacentBooks(slug: string): { prev: CompanyBook | null; next: CompanyBook | null } {
  const system = getSystemForBook(slug);
  if (!system) return { prev: null, next: null };
  const index = system.books.findIndex((book) => book.slug === slug);
  return {
    prev: index > 0 ? system.books[index - 1]! : null,
    next: index < system.books.length - 1 ? system.books[index + 1]! : null,
  };
}
