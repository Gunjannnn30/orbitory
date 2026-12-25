import type { CompanyBook, SolarSystemEdition } from "../types";
import { zomatoBook } from "./zomato";
import { swiggyBook } from "./swiggy";
import { doordashBook } from "./doordash";
import { uberEatsBook } from "./uber-eats";
import { deliverooBook } from "./deliveroo";

/**
 * Edition One Registry
 *
 * To add a sixth company story:
 *   1. Create `src/content/books/<slug>.ts` exporting a `CompanyBook`.
 *   2. Import it here and append it to `BOOKS`.
 * The five-world map, story reader routes, and PDF generator pick it up automatically.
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
  editionLabel: "Edition One · Five Stories",
  galaxyName: "Food Delivery & Local Commerce",
  galaxySummary:
    "Five three-sided marketplaces turning local kitchens, couriers, and 10-minute dark stores into global platforms.",
  systemName: "Food Delivery & Local Commerce",
  systemSummary:
    "Five orbiting company worlds: Zomato (Eternal), Swiggy, DoorDash, Uber Eats, and Deliveroo.",
  heroTitle: "Inside the companies reshaping everyday life.",
  heroSubtitle:
    "Source-linked stories of how real businesses grew, earned money, and stumbled — starting with five worlds in Food Delivery & Local Commerce.",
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
