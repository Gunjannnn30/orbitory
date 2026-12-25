/**
 * Orbitory Encyclopedia — Typed Content Schema
 *
 * Adding a new company story is intentionally simple:
 *   1. Create `src/content/books/<slug>.ts` exporting a `CompanyBook`.
 *   2. Add it to `BOOKS` in `src/content/books/index.ts`.
 * Both the web reader, solar system map, and PDF dossier generator consume this
 * single typed structure so citations, numbers, and disclosures never drift.
 */

export type SourceType =
  | "SEC filing"
  | "NSE/BSE filing"
  | "LSE filing"
  | "Annual report"
  | "Official company release"
  | "Official company site"
  | "Academic case study"
  | "Court / regulator"
  | "Independent journalism"
  | "Encyclopedia overview"
  | "Community perspective";

export interface SourceEntry {
  id: string; // short stable key referenced inline, e.g. "eternal-ar25"
  title: string;
  publisher: string;
  url: string;
  publishedDate: string; // ISO YYYY-MM-DD, YYYY-MM, or "Undated"
  accessedDate: string; // ISO YYYY-MM-DD
  type: SourceType;
  note?: string;
}

export type ClaimKind =
  | "disclosed" // Official filing / company release
  | "reporting" // Independent journalism / academic / court record
  | "analysis" // Orbitory synthesis & product interpretation
  | "unknown"; // Explicitly states what is not publicly disclosed

export interface ParagraphBlock {
  text: string;
  citeIds?: string[]; // inline source keys rendered as clickable [1], [2]
  kind?: ClaimKind;
}

export interface BookChapter {
  id: string;
  number: string; // "01".."12"
  title: string;
  eyebrow: string;
  lead: string;
  paragraphs: ParagraphBlock[];
  callouts?: Array<{
    title: string;
    body: string;
    kind: ClaimKind;
    citeIds?: string[];
  }>;
}

export interface TimelineItem {
  date: string;
  title: string;
  summary: string;
  category:
    | "Origin"
    | "Product"
    | "Market"
    | "Funding & Listing"
    | "Acquisition"
    | "Crisis & Exit"
    | "Regulation & Labor";
  citeIds: string[];
}

export interface GrowthPoint {
  period: string;
  value: number;
}

export interface GrowthSeries {
  title: string;
  subtitle: string;
  currency: string; // e.g. "INR crore", "USD million", "GBP million"
  unit: string; // e.g. "crore", "million"
  periodNote: string;
  sourceNote: string;
  citeIds: string[];
  primaryLabel: string;
  primaryPoints: GrowthPoint[];
  secondaryLabel?: string;
  secondaryPoints?: GrowthPoint[];
  caveat: string;
}

export interface MoneyFlowStep {
  actor: string;
  action: string;
  detail: string;
  amountHint?: string;
}

export interface StrategicBet {
  title: string;
  when: string;
  bet: string;
  whyItMadeSense: string;
  outcome: string;
  tradeoff: string;
  analysisLabel: "Observed outcome" | "Orbitory analysis" | "Mixed outcome";
  citeIds: string[];
}

export interface CriticismItem {
  theme: string;
  period: "Historic" | "Ongoing" | "Both";
  summary: string;
  companyResponse?: string;
  citeIds: string[];
}

export interface MetricGlossaryEntry {
  term: string;
  shortLabel: string;
  plainDefinition: string;
  formula: string;
  workedExample: string; // Explicitly illustrative
  decisionUse: string;
  caveat: string;
  companyObservedValue?: string;
  companyObservedPeriod?: string;
  valueStatus: "Disclosed" | "Calculated" | "Not disclosed";
  citeIds?: string[];
}

export interface PlanetVisualConfig {
  orbitIndex: number; // 1..5
  orbitRadius: number; // 3D scene distance from star
  planetSize: number; // 3D radius
  orbitSpeed: number; // radians/sec
  startAngle: number; // initial placement in radians
  color: string;
  secondaryColor: string;
  ring?: boolean;
  ringColor?: string;
  tagline: string;
  regionLabel: string;
  foundingYear: number;
  parentNote?: string;
}

export interface CompanyBook {
  slug: string;
  name: string;
  editionNumber: string; // "Story 01".."Story 05" within its solar system
  systemId?: string;
  systemName?: string;
  siblingBookSlug?: string;
  siblingBookNote?: string;
  subtitle: string;
  parentRelationship: string; // Plain ownership / product relationship
  currentStatus: string;
  founded: string;
  founders: string[];
  headquarters: string;
  geographies: string;
  primaryOffering: string;
  oneMinuteSummary: string;
  readingTimeMinutes: number;
  visual: PlanetVisualConfig;
  flowDiagram: {
    title: string;
    caption: string;
    nodes: Array<{
      role: "Customer" | "Platform" | "Merchant" | "Courier";
      summary: string;
      steps: string[];
    }>;
  };
  moneyFlow: {
    title: string;
    caption: string;
    steps: MoneyFlowStep[];
    definitionsNote: string;
  };
  timeline: TimelineItem[];
  growthSeries: GrowthSeries;
  strategicBets: StrategicBet[];
  criticisms: CriticismItem[];
  metricsChapter: MetricGlossaryEntry[];
  chapters: {
    intro: BookChapter;
    origin: BookChapter;
    history: BookChapter;
    product: BookChapter;
    economics: BookChapter;
    strategy: BookChapter;
    pmAnalysis: BookChapter;
    criticism: BookChapter;
    present: BookChapter;
  };
  communityPerspective: {
    heading: string;
    note: string;
    items: Array<{
      role: "Customer" | "Courier / Rider" | "Merchant / Restaurant";
      dateContext: string;
      summary: string;
      citeIds: string[];
    }>;
  };
  sources: SourceEntry[];
  imageCredits: Array<{
    asset: string;
    creator: string;
    license: string;
    note: string;
  }>;
  lastVerified: string; // ISO YYYY-MM-DD
}

export interface SolarSystemEdition {
  id: string;
  shortLabel: string;
  editionLabel: string;
  galaxyName: string;
  galaxySummary: string;
  systemName: string;
  systemSummary: string;
  starColor: string;
  starCoreColor: string;
  accentClass: string;
  heroTitle: string;
  heroSubtitle: string;
  books: CompanyBook[];
}
