import type { CompanyBook, SolarSystemEdition } from "../types";
import { zomatoBook } from "./zomato";
import { swiggyBook } from "./swiggy";
import { doordashBook } from "./doordash";
import { uberEatsBook } from "./uber-eats";
import { deliverooBook } from "./deliveroo";
import { instacartBook } from "./instacart";
import { meituanBook } from "./meituan";
import { deliveryHeroBook } from "./delivery-hero";
import { justEatTakeawayBook } from "./just-eat-takeaway";
import { zeptoBook } from "./zepto";
import { uberBook } from "./uber";
import { lyftBook } from "./lyft";
import { grabBook } from "./grab";
import { didiBook } from "./didi";
import { boltBook } from "./bolt";
import { olaBook } from "./ola";
import { waymoBook } from "./waymo";
import { gojekBook } from "./gojek";
import { indriveBook } from "./indrive";
import { careemBook } from "./careem";
import { openaiBook } from "./openai";
import { anthropicBook } from "./anthropic";
import { googleDeepmindBook } from "./google-deepmind";
import { xaiBook } from "./xai";
import { mistralAiBook } from "./mistral-ai";
import { deepseekBook } from "./deepseek";
import { cohereBook } from "./cohere";
import { perplexityBook } from "./perplexity";
import { huggingFaceBook } from "./hugging-face";
import { midjourneyBook } from "./midjourney";
import { googleBook } from "./google";
import { appleBook } from "./apple";
import { microsoftBook } from "./microsoft";
import { amazonBook } from "./amazon";
import { metaBook } from "./meta";
import { nvidiaBook } from "./nvidia";
import { teslaBook } from "./tesla";
import { oracleBook } from "./oracle";
import { salesforceBook } from "./salesforce";
import { netflixBook } from "./netflix";

/**
 * Orbitory Multi-System Registry
 *
 * Four solar systems, ten complete biographical company stories each (40 total).
 * To add another company story to an existing solar system:
 *   1. Create `src/content/books/<slug>.ts` exporting a `CompanyBook`.
 *   2. Add it to the matching array below.
 * All solar systems, reader routes, navigation menus, and PDF deck exports update automatically.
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
  editionLabel: "System I · Ten Company Stories",
  galaxyName: "Food Delivery & Local Commerce",
  galaxySummary:
    "How on-demand apps coordinate hungry customers, neighborhood restaurants, grocers, and independent couriers — from India's 10-minute dark stores to China's Meituan super-app and global European rollups.",
  systemName: "Food Delivery & Local Commerce",
  systemSummary:
    "Zomato/Eternal, Swiggy, DoorDash, Uber Eats, Deliveroo, Instacart, Meituan, Delivery Hero, Just Eat Takeaway.com (acquired by Prosus 2025), and Zepto.",
  starColor: "#f59e0b",
  starCoreColor: "#fef3c7",
  accentClass: "text-amber-200",
  heroTitle: "A universe of company stories.",
  heroSubtitle:
    "Deeply sourced field notes on how real businesses work, earn money, and stumble — spanning four solar systems and forty complete company profiles.",
  books: tagSystem(
    [
      zomatoBook,
      swiggyBook,
      doordashBook,
      uberEatsBook,
      deliverooBook,
      instacartBook,
      meituanBook,
      deliveryHeroBook,
      justEatTakeawayBook,
      zeptoBook,
    ],
    "food-delivery-local-commerce",
    "Food Delivery & Local Commerce",
  ),
};

export const MOBILITY_SYSTEM: SolarSystemEdition = {
  id: "ride-hailing-urban-mobility",
  shortLabel: "Ride-Hailing",
  editionLabel: "System II · Ten Company Stories",
  galaxyName: "Ride-Hailing & Urban Mobility",
  galaxySummary:
    "How smartphone dispatch, fare negotiation, gig-driver fleets, and autonomous robotaxis rewired urban transport across North America, Europe, Latin America, India, China, Southeast Asia, and the Middle East.",
  systemName: "Ride-Hailing & Urban Mobility",
  systemSummary:
    "Uber, Lyft, Grab, DiDi, Bolt, Ola, Waymo, Gojek (GoTo), inDrive, and Careem (Uber Rides & e& Super App).",
  starColor: "#38bdf8",
  starCoreColor: "#e0f2fe",
  accentClass: "text-sky-300",
  heroTitle: "A universe of company stories.",
  heroSubtitle:
    "Deeply sourced field notes on how real businesses work, earn money, and stumble — spanning four solar systems and forty complete company profiles.",
  books: tagSystem(
    [
      uberBook,
      lyftBook,
      grabBook,
      didiBook,
      boltBook,
      olaBook,
      waymoBook,
      gojekBook,
      indriveBook,
      careemBook,
    ],
    "ride-hailing-urban-mobility",
    "Ride-Hailing & Urban Mobility",
  ),
};

export const AI_SYSTEM: SolarSystemEdition = {
  id: "frontier-ai-foundation-models",
  shortLabel: "Frontier AI",
  editionLabel: "System III · Ten Company Stories",
  galaxyName: "Frontier AI & Foundation Models",
  galaxySummary:
    "How frontier labs, open-weight rebels, answer engines, open-source model hubs, and bootstrapped creative studios turned GPU/TPU clusters into global consumer and enterprise AI platforms.",
  systemName: "Frontier AI & Foundation Models",
  systemSummary:
    "OpenAI, Anthropic, Google DeepMind, xAI (SpaceX), Mistral AI, DeepSeek, Cohere, Perplexity, Hugging Face, and Midjourney.",
  starColor: "#a78bfa",
  starCoreColor: "#ede9fe",
  accentClass: "text-violet-300",
  heroTitle: "A universe of company stories.",
  heroSubtitle:
    "Deeply sourced field notes on how real businesses work, earn money, and stumble — spanning four solar systems and forty complete company profiles.",
  books: tagSystem(
    [
      openaiBook,
      anthropicBook,
      googleDeepmindBook,
      xaiBook,
      mistralAiBook,
      deepseekBook,
      cohereBook,
      perplexityBook,
      huggingFaceBook,
      midjourneyBook,
    ],
    "frontier-ai-foundation-models",
    "Frontier AI & Foundation Models",
  ),
};

export const BIG_TECH_SYSTEM: SolarSystemEdition = {
  id: "big-tech-cloud-ecosystems",
  shortLabel: "Big Tech",
  editionLabel: "System IV · Ten Company Stories",
  galaxyName: "Big Tech & Cloud Ecosystems",
  galaxySummary:
    "How ten platform, silicon, software, logistics, energy, and streaming titans built the global digital infrastructure — generating hundreds of billions in revenue and financing the AI era.",
  systemName: "Big Tech & Cloud Ecosystems",
  systemSummary:
    "Google (Alphabet), Apple, Microsoft, Amazon, Meta, NVIDIA, Tesla, Oracle, Salesforce, and Netflix.",
  starColor: "#10b981",
  starCoreColor: "#d1fae5",
  accentClass: "text-emerald-300",
  heroTitle: "A universe of company stories.",
  heroSubtitle:
    "Deeply sourced field notes on how real businesses work, earn money, and stumble — spanning four solar systems and forty complete company profiles.",
  books: tagSystem(
    [
      googleBook,
      appleBook,
      microsoftBook,
      amazonBook,
      metaBook,
      nvidiaBook,
      teslaBook,
      oracleBook,
      salesforceBook,
      netflixBook,
    ],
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
