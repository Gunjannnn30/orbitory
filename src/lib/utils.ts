import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDuration(ms?: number | null) {
  if (!ms || ms < 0) return "0:00";
  const total = Math.round(ms / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function truncate(text: string, length = 120) {
  if (text.length <= length) return text;
  return `${text.slice(0, length).trimEnd()}…`;
}

export function safeFilename(name: string) {
  return name.replace(/[^\w.\- ()]/g, "_").slice(0, 160) || "file";
}

export function absoluteUrl(path: string) {
  const base = process.env.APP_URL || "http://localhost:3000";
  return new URL(path, base).toString();
}

const ENUM_LABELS: Record<string, string> = {
  SAAS: "SaaS",
  ECOMMERCE: "E-commerce",
  IPO: "IPO",
  MARKETPLACE: "Marketplace",
  SUBSCRIPTION: "Subscription",
  TRANSACTION: "Transaction fees",
  ADVERTISING: "Advertising",
  BROKERAGE: "Brokerage",
  FREEMIUM: "Freemium",
  OTHER: "Other",
  ACTIVE: "Active",
  ACQUIRED: "Acquired",
  CLOSED: "Closed",
  PUBLIC: "Public",
  PRIVATE: "Private",
  SUBSIDIARY: "Subsidiary",
  UNKNOWN: "Unknown",
  RESEARCHED: "Researched",
  PARTIAL: "Partial",
  UNRESEARCHED: "Unresearched",
  VERIFIED: "Verified",
  REPORTED: "Reported",
  CALCULATED: "Calculated",
  ESTIMATED: "Estimated",
  INTERPRETATION: "Interpretation",
  ILLUSTRATIVE: "Illustrative",
  DIRECT_COMPETITOR: "Direct competitor",
  INDIRECT_COMPETITOR: "Indirect competitor",
  ALTERNATIVE: "Alternative",
  PARTNER: "Partner",
  ACQUIRED_BY: "Acquired by",
  INVESTOR: "Investor",
  COMPANY_INTELLIGENCE: "Company dossier",
  PM_METRICS: "PM metrics",
};

/** Turn database enum values (e.g. DIRECT_COMPETITOR, SAAS) into readable labels. */
export function humanizeEnum(value: string | null | undefined): string {
  if (!value) return "—";
  const upper = value.toUpperCase();
  if (Object.hasOwn(ENUM_LABELS, upper)) return ENUM_LABELS[upper]!;
  const cleaned = value.replaceAll("_", " ").toLowerCase();
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/** Turn kebab-case slugs (e.g. new-accounts-opened) into readable titles. */
export function humanizeSlug(slug: string | null | undefined): string {
  if (!slug) return "—";
  const cleaned = slug.replaceAll("-", " ").replaceAll("_", " ").trim();
  if (!cleaned) return "—";
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/** Extract a 4-digit UTC year from a Date or ISO date string, never a weekday. */
export function formatYear(value: Date | string | number | null | undefined): string | null {
  if (value === null || value === undefined || value === "") return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : String(value.getUTCFullYear());
  }
  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : null;
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : String(date.getUTCFullYear());
}

/** Simple singular/plural helper to avoid "1 systems" or "1 claims". */
export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
