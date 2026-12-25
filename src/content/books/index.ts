import type { CompanyBook, SolarSystemEdition } from "../types";
import { zomatoBook } from "./zomato";
import { swiggyBook } from "./swiggy";
import { doordashBook } from "./doordash";
import { uberEatsBook } from "./uber-eats";
import { deliverooBook } from "./deliveroo";

/**
 * Edition One Registry
 *
 * To add a sixth company book:
 *   1. Create `src/content/books/<slug>.ts` exporting a `CompanyBook`.
 *   2. Import it here and append it to `BOOKS`.
 * Both the solar system map, book reader routes, and PDF generator pick it up automatically.
 */
export const BOOKS: CompanyBook[] = [
  zomatoBook,
  swiggyBook,
  doordashBook,
  uberEatsBook,
  deliverooBook,
];

export const EDITION_ONE: SolarSystemEdition = {
  id: "food-delivery-local-commerce",
  editionLabel: "Edition One · Five Complete Books",
  galaxyName: "Food Delivery & Local Commerce",
  galaxySummary:
    "How on-demand apps coordinate hungry customers, neighborhood restaurants, and independent couriers — turning low-margin physical deliveries into billion-dollar global ecosystems and 10-minute dark stores.",
  systemName: "The Local Delivery System",
  systemSummary:
    "Five orbiting company books — two Indian public giants (Zomato/Eternal and Swiggy), one North American leader that absorbed Wolt and Deliveroo (DoorDash), a global delivery segment inside Uber (Uber Eats), and London's acquired pioneer (Deliveroo).",
  heroTitle: "A universe of company stories, told as books.",
  heroSubtitle:
    "Deeply sourced, plain-language biographies of how real businesses work, earn money, and stumble — beginning with five complete books in Food Delivery & Local Commerce.",
  books: BOOKS,
};

export function getBookBySlug(slug: string): CompanyBook | undefined {
  return BOOKS.find((book) => book.slug === slug);
}

export function getAdjacentBooks(slug: string): { prev: CompanyBook | null; next: CompanyBook | null } {
  const index = BOOKS.findIndex((book) => book.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? BOOKS[index - 1]! : null,
    next: index < BOOKS.length - 1 ? BOOKS[index + 1]! : null,
  };
}
