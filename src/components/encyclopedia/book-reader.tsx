"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Download,
  ExternalLink,
  List,
  X,
} from "lucide-react";
import type { BookChapter, ClaimKind, CompanyBook } from "@/content/types";
import { TERM_GLOSSARY } from "@/content/glossary";
import { NASA_BACKDROPS, getCompanyPhotos } from "@/content/media";
import { GrowthChart, MarketplaceFlowDiagram, MoneyFlowDiagram } from "./book-diagrams";

const CLAIM_BADGE: Record<ClaimKind, { label: string; className: string }> = {
  disclosed: {
    label: "Filing / Disclosed",
    className: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  },
  reporting: {
    label: "Reported",
    className: "border-sky-400/25 bg-sky-400/10 text-sky-200",
  },
  analysis: {
    label: "Orbitory analysis",
    className: "border-amber-300/25 bg-amber-300/10 text-amber-200",
  },
  unknown: {
    label: "Not publicly disclosed",
    className: "border-slate-500/35 bg-slate-500/10 text-slate-300",
  },
};

const TOC_ITEMS = [
  { id: "overview", label: "01 · One-minute intro" },
  { id: "origin", label: "02 · Founders & origin" },
  { id: "history", label: "03 · Dated biography" },
  { id: "product", label: "04 · Product & flow" },
  { id: "economics", label: "05 · Money flow" },
  { id: "strategy", label: "06 · Strategic bets" },
  { id: "growth", label: "07 · Growth record" },
  { id: "pm-analysis", label: "08 · PM analysis" },
  { id: "criticism", label: "09 · Criticism & risks" },
  { id: "present", label: "10 · Current position" },
  { id: "metrics", label: "11 · Metrics chapter" },
  { id: "sources", label: "12 · Source ledger" },
];

export function BookReader({
  book,
  prevBook,
  nextBook,
}: {
  book: CompanyBook;
  prevBook: CompanyBook | null;
  nextBook: CompanyBook | null;
}) {
  const [progress, setProgress] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  const photos = useMemo(() => getCompanyPhotos(book.slug), [book.slug]);

  const sourceIndex = useMemo(() => {
    const map = new Map<string, number>();
    book.sources.forEach((s, i) => map.set(s.id, i + 1));
    return map;
  }, [book.sources]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return setProgress(100);
      setProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const renderCitations = (citeIds?: string[]) => {
    if (!citeIds || citeIds.length === 0) return null;
    return (
      <span className="ml-1 inline-flex flex-wrap gap-1 align-super text-[10px]">
        {citeIds.map((id) => {
          const num = sourceIndex.get(id);
          if (!num) return null;
          return (
            <a
              key={id}
              href={`#source-${id}`}
              className="rounded border border-amber-200/25 bg-amber-100/10 px-1 py-0 font-mono text-amber-200 no-underline transition hover:bg-amber-200/25"
              aria-label={`Jump to source ${num}`}
            >
              {num}
            </a>
          );
        })}
      </span>
    );
  };

  const renderChapter = (chapter: BookChapter, extra?: React.ReactNode) => (
    <section
      id={chapter.id}
      key={chapter.id}
      className="scroll-mt-24 border-t border-white/10 pt-12 pb-8"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-200/90">
        Chapter {chapter.number} · {chapter.eyebrow}
      </p>
      <h2 className="font-display mt-2 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-[#faf6ee] sm:text-4xl">
        {chapter.title}
      </h2>
      <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-slate-300">
        {chapter.lead}
      </p>
      <div className="mt-6 space-y-5 max-w-[68ch]">
        {chapter.paragraphs.map((p, i) => (
          <div key={i} className="space-y-1.5">
            <p className="text-[15.5px] leading-[1.86] text-[#e7e2d7]">
              {p.text}
              {renderCitations(p.citeIds)}
            </p>
            {p.kind && (
              <span
                className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] ${CLAIM_BADGE[p.kind].className}`}
              >
                {CLAIM_BADGE[p.kind].label}
              </span>
            )}
          </div>
        ))}
      </div>
      {chapter.callouts && chapter.callouts.length > 0 && (
        <div className="mt-7 grid max-w-[68ch] gap-4">
          {chapter.callouts.map((callout, ci) => (
            <aside
              key={`${chapter.id}-callout-${ci}`}
              className="rounded-2xl border-l-2 border-amber-200/70 bg-white/[0.035] px-5 py-4"
              style={{ borderLeftColor: book.visual.color }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-sm font-semibold text-[#faf6ee]">
                  {callout.title}
                </p>
                <span
                  className={`inline-flex rounded-full border px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] ${CLAIM_BADGE[callout.kind].className}`}
                >
                  {CLAIM_BADGE[callout.kind].label}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {callout.body}
                {renderCitations(callout.citeIds)}
              </p>
            </aside>
          ))}
        </div>
      )}
      {extra}
    </section>
  );

  return (
    <div className="relative min-h-screen bg-[#06080f] text-[#f3efe6]">
      {/* Reading progress bar */}
      <div className="fixed inset-x-0 top-16 z-30 h-[2px] bg-white/5" aria-hidden="true">
        <div
          className="h-full transition-[width] duration-150"
          style={{ width: `${progress}%`, backgroundColor: book.visual.color }}
        />
      </div>

      {/* Story Cover Hero */}
      <header className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            background: `radial-gradient(ellipse at 75% 30%, ${book.visual.color}55, transparent 52%), radial-gradient(ellipse at 15% 80%, #1e293b55, transparent 55%)`,
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <Link
            href={`/?stage=solar${book.systemId ? `&system=${book.systemId}` : ""}&planet=${book.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-slate-200 backdrop-blur-md transition hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Back to {book.systemName ?? "Solar System"}
          </Link>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1fr_320px]">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-200">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: book.visual.color }}
                  aria-hidden
                />
                <span>{book.editionNumber} · {book.systemName ?? "Food Delivery & Local Commerce"}</span>
              </div>
              <h1 className="font-display mt-3 text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
                {book.name}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
                {book.subtitle}
              </p>

              <div className="mt-6 max-w-2xl rounded-2xl border border-amber-200/25 bg-amber-100/5 p-4 text-sm leading-relaxed text-amber-100/95 backdrop-blur-md">
                <strong className="font-semibold text-amber-200">Ownership &amp; status: </strong>
                {book.parentRelationship}
              </div>

              {book.siblingBookSlug && book.siblingBookNote && (
                <div className="mt-3 max-w-2xl rounded-2xl border border-sky-300/25 bg-sky-400/5 p-3.5 text-xs leading-relaxed text-sky-100 backdrop-blur-md">
                  <span>{book.siblingBookNote} </span>
                  <Link
                    href={`/stories/${book.siblingBookSlug}`}
                    className="font-semibold text-sky-200 underline decoration-sky-300/50 underline-offset-4 hover:text-white"
                  >
                    Open companion story →
                  </Link>
                </div>
              )}
            </div>

            <aside className="rounded-2xl border border-white/12 bg-[#0a0e19]/80 p-5 text-xs backdrop-blur-xl">
              <dl className="space-y-3">
                <div>
                  <dt className="uppercase tracking-[0.14em] text-slate-400">Founded</dt>
                  <dd className="mt-0.5 text-slate-100">{book.founded}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.14em] text-slate-400">Founders / origin</dt>
                  <dd className="mt-0.5 text-slate-100">{book.founders.join(", ")}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.14em] text-slate-400">Headquarters</dt>
                  <dd className="mt-0.5 text-slate-100">{book.headquarters}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.14em] text-slate-400">Current status</dt>
                  <dd className="mt-0.5 text-slate-100">{book.currentStatus}</dd>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-slate-300">
                  <span>12 chapters</span>
                  <span>{book.sources.length} cited sources</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Verified {book.lastVerified}
                </p>
              </dl>
            </aside>
          </div>
        </div>
      </header>

      {/* Mobile / compact sticky TOC bar + anchored drawer */}
      <div className="sticky top-[66px] z-20 border-b border-white/10 bg-[#06080f]/95 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-5 py-2.5">
          <span className="inline-flex items-center gap-2 text-xs text-slate-300">
            <Compass className="h-3.5 w-3.5 text-amber-200" aria-hidden />
            {book.name} · {Math.round(progress)}%
          </span>
          <button
            type="button"
            aria-expanded={tocOpen}
            onClick={() => setTocOpen((o) => !o)}
            className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs text-slate-200"
          >
            {tocOpen ? <X className="h-3.5 w-3.5" aria-hidden /> : <List className="h-3.5 w-3.5" aria-hidden />}
            Contents
          </button>
        </div>
        {tocOpen && (
          <nav
            aria-label="Story contents"
            className="max-h-[65dvh] overflow-y-auto border-t border-white/10 bg-[#0b0f1c] px-5 py-4 shadow-2xl"
          >
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setTocOpen(false)}
                    className="block rounded-lg px-2 py-1.5 text-xs text-slate-300 hover:bg-white/5 hover:text-amber-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      {/* Main Editorial Layout */}
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[220px_1fr]">
        {/* Desktop Sticky Contents */}
        <aside className="hidden lg:block">
          <nav aria-label="Story contents" className="sticky top-24 space-y-1">
            <p className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Story Contents
            </p>
            {TOC_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="block rounded-lg px-2 py-1.5 text-xs text-slate-400 transition hover:bg-white/5 hover:text-amber-200"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Book Body */}
        <article className="min-w-0">
          {/* Quick one-minute summary box */}
          <div className="mb-10 rounded-2xl border border-white/12 bg-white/[0.03] p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-200">
              At a glance
            </p>
            <p className="mt-2 max-w-[68ch] text-base leading-relaxed text-[#f0ebe1]">
              {book.oneMinuteSummary}
            </p>
            <p className="mt-3 text-xs text-slate-400">
              <strong className="text-slate-200">Markets: </strong>
              {book.geographies}
            </p>
          </div>

          {photos.length > 0 && (
            <section
              aria-label={`Verified photographs of ${book.name}`}
              className="mb-10"
            >
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Field Photography &amp; Verified Archive ({photos.length})
              </p>
              <div
                className={`grid gap-4 ${
                  photos.length === 1
                    ? "grid-cols-1 max-w-2xl"
                    : photos.length === 2
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {photos.map((photo) => (
                  <figure
                    key={photo.id}
                    className="overflow-hidden rounded-2xl border border-white/12 bg-[#0a0e19]"
                  >
                    <div className="flex h-60 items-center justify-center bg-[#060911] p-2">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="max-h-full max-w-full rounded-lg object-contain"
                      />
                    </div>
                    <figcaption className="border-t border-white/10 p-3.5 text-xs">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-200">
                        {photo.role}
                      </span>
                      <p className="mt-1 leading-relaxed text-slate-200">{photo.caption}</p>
                      <p className="mt-1.5 text-[11px] text-slate-400">
                        {photo.creator} ·{" "}
                        <a
                          href={photo.licenseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-white/25 underline-offset-2 hover:text-amber-200"
                        >
                          {photo.license}
                        </a>{" "}
                        ·{" "}
                        <a
                          href={photo.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-white/25 underline-offset-2 hover:text-amber-200"
                        >
                          Commons source
                        </a>
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {renderChapter(book.chapters.intro)}
          {renderChapter(book.chapters.origin)}

          {renderChapter(
            book.chapters.history,
            <ol className="mt-8 space-y-4 border-l border-white/15 pl-6 max-w-[68ch]">
              {book.timeline.map((item) => (
                <li key={`${item.date}-${item.title}`} className="relative">
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[#06080f]"
                    style={{ backgroundColor: book.visual.color }}
                    aria-hidden
                  />
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-mono font-semibold text-amber-200">{item.date}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-slate-300">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="font-display mt-1 text-lg font-semibold text-[#faf6ee]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                    {renderCitations(item.citeIds)}
                  </p>
                </li>
              ))}
            </ol>,
          )}

          {renderChapter(
            book.chapters.product,
            <MarketplaceFlowDiagram flow={book.flowDiagram} accentColor={book.visual.color} />,
          )}

          {renderChapter(
            book.chapters.economics,
            <MoneyFlowDiagram moneyFlow={book.moneyFlow} accentColor={book.visual.color} />,
          )}

          {renderChapter(
            book.chapters.strategy,
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {book.strategicBets.map((bet) => (
                <article
                  key={bet.title}
                  className="flex flex-col rounded-2xl border border-white/12 bg-white/[0.03] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em]">
                    <span className="font-mono text-amber-200">{bet.when}</span>
                    <span className="rounded-full border border-white/15 px-2 py-0.5 text-slate-300">
                      {bet.analysisLabel}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-xl font-semibold text-[#faf6ee]">
                    {bet.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    <strong className="text-white">The bet: </strong>
                    {bet.bet}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    <strong className="text-slate-100">Why it made sense then: </strong>
                    {bet.whyItMadeSense}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-200/90">
                    <strong>Outcome: </strong>
                    {bet.outcome}
                    {renderCitations(bet.citeIds)}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-amber-100/80">
                    <strong>Trade-off: </strong>
                    {bet.tradeoff}
                  </p>
                </article>
              ))}
            </div>,
          )}

          {/* Growth Record Section */}
          <section id="growth" className="scroll-mt-24 border-t border-white/10 pt-12 pb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-200/90">
              Chapter 07 · Public growth record
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#faf6ee] sm:text-4xl">
              Verified scale over time
            </h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-slate-300">
              Every bar below uses exact disclosed annual numbers in the company&apos;s own reporting currency and fiscal calendar — never interpolated or mixed with another firm&apos;s definitions.
            </p>
            <GrowthChart series={book.growthSeries} accentColor={book.visual.color} />
          </section>

          {renderChapter(book.chapters.pmAnalysis)}

          {renderChapter(
            book.chapters.criticism,
            <div className="mt-8 space-y-6">
              <div className="grid gap-4">
                {book.criticisms.map((c) => (
                  <article
                    key={c.theme}
                    className="rounded-2xl border border-rose-300/20 bg-rose-500/[0.04] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#faf6ee]">
                        {c.theme}
                      </h3>
                      <span className="rounded-full border border-rose-300/25 bg-rose-300/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-rose-200">
                        {c.period}
                      </span>
                    </div>
                    <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-slate-200">
                      {c.summary}
                      {renderCitations(c.citeIds)}
                    </p>
                    {c.companyResponse && (
                      <p className="mt-2.5 max-w-[68ch] border-l-2 border-white/20 pl-3 text-xs leading-relaxed text-slate-300">
                        <strong className="text-slate-100">Company stance: </strong>
                        {c.companyResponse}
                      </p>
                    )}
                  </article>
                ))}
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5">
                <h3 className="font-display text-lg font-semibold text-[#faf6ee]">
                  {book.communityPerspective.heading}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {book.communityPerspective.note}
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {book.communityPerspective.items.map((item) => (
                    <div key={item.role} className="rounded-xl border border-white/10 bg-[#070a14] p-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-200">
                        {item.role}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">{item.dateContext}</p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {item.summary}
                        {renderCitations(item.citeIds)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>,
          )}

          {renderChapter(book.chapters.present)}

          {/* Final Metrics Chapter */}
          <section id="metrics" className="scroll-mt-24 border-t border-white/10 pt-12 pb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-200/90">
              Chapter 11 · Metrics &amp; glossary
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#faf6ee] sm:text-4xl">
              How to read {book.name}&apos;s numbers
            </h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-slate-300">
              Plain-English definitions, exact formulas, illustrative worked examples, and honest labels separating disclosed values from internal metrics companies keep private.
            </p>

            <div className="mt-8 space-y-4">
              {book.metricsChapter.map((m) => (
                <article
                  key={m.term}
                  className="rounded-2xl border border-white/12 bg-white/[0.03] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-[#faf6ee]">
                      {m.term}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        m.valueStatus === "Disclosed"
                          ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-200"
                          : m.valueStatus === "Calculated"
                            ? "border-sky-400/25 bg-sky-400/10 text-sky-200"
                            : "border-slate-500/35 bg-slate-500/10 text-slate-300"
                      }`}
                    >
                      {m.valueStatus}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-slate-200">
                    {m.plainDefinition}
                  </p>
                  <p className="mt-3 rounded-lg bg-[#0a0e19] px-3 py-2 font-mono text-xs text-slate-200">
                    Formula: {m.formula}
                  </p>
                  <div className="mt-3 grid gap-3 text-xs sm:grid-cols-2">
                    <p className="text-slate-300">
                      <strong className="text-white">Worked example (illustrative): </strong>
                      {m.workedExample}
                    </p>
                    <p className="text-slate-300">
                      <strong className="text-white">Decision use: </strong>
                      {m.decisionUse}
                    </p>
                  </div>
                  {m.companyObservedValue && (
                    <p className="mt-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 text-xs text-emerald-100">
                      <strong>Disclosed value ({m.companyObservedPeriod}): </strong>
                      {m.companyObservedValue}
                      {renderCitations(m.citeIds)}
                    </p>
                  )}
                  <p className="mt-2.5 text-xs text-amber-100/80">
                    <strong>Caveat: </strong>
                    {m.caveat}
                  </p>
                </article>
              ))}
            </div>

            {/* Compact shared key terms glossary */}
            <details className="mt-8 rounded-2xl border border-white/10 bg-[#0a0e19] p-5">
              <summary className="cursor-pointer font-display text-base font-semibold text-amber-200">
                Quick business &amp; PM terms glossary ({TERM_GLOSSARY.length} terms)
              </summary>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {TERM_GLOSSARY.map((g) => (
                  <div key={g.term} className="text-xs">
                    <dt className="font-semibold text-[#faf6ee]">
                      {g.term} <span className="font-normal text-slate-400">· {g.short}</span>
                    </dt>
                    <dd className="mt-1 leading-relaxed text-slate-300">{g.definition}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </section>

          {/* Source Ledger / Bibliography */}
          <section id="sources" className="scroll-mt-24 border-t border-white/10 pt-12 pb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-200/90">
              Chapter 12 · Bibliography
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#faf6ee] sm:text-4xl">
              Source ledger
            </h2>
            <p className="mt-3 max-w-[68ch] text-sm text-slate-300">
              Every factual figure and historical milestone in this story links back to the numbered entries below.
            </p>
            <ol className="mt-6 space-y-3">
              {book.sources.map((src, idx) => (
                <li
                  key={src.id}
                  id={`source-${src.id}`}
                  className="scroll-mt-24 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <span className="mr-2 font-mono font-semibold text-amber-200">
                        [{idx + 1}]
                      </span>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#faf6ee] underline decoration-white/30 underline-offset-4 transition hover:text-amber-200"
                      >
                        {src.title}
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden />
                      </a>
                    </div>
                    <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-slate-300">
                      {src.type}
                    </span>
                  </div>
                  <p className="mt-1.5 text-slate-400">
                    {src.publisher} · Published {src.publishedDate} · Accessed {src.accessedDate}
                  </p>
                  {src.note && <p className="mt-1 text-slate-300">{src.note}</p>}
                </li>
              ))}
            </ol>

            {/* Visual & diagram credits */}
            <div className="mt-8 rounded-xl border border-white/10 bg-[#0a0e19] p-4 text-xs">
              <p className="font-semibold uppercase tracking-[0.16em] text-slate-300">
                Imagery &amp; diagram credits
              </p>
              <ul className="mt-2 space-y-1.5 text-slate-400">
                {photos.map((photo) => (
                  <li key={photo.id}>
                    <strong className="text-slate-200">{photo.role}: {photo.alt}</strong> — {photo.creator} ({photo.license}, {photo.date}).{" "}
                    <a
                      href={photo.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-white/30 underline-offset-2 hover:text-amber-200"
                    >
                      Wikimedia Commons
                    </a>
                  </li>
                ))}
                {book.imageCredits.map((cr) => (
                  <li key={cr.asset}>
                    <strong className="text-slate-200">{cr.asset}</strong> — {cr.creator} ({cr.license}). {cr.note}
                  </li>
                ))}
                <li>
                  <strong className="text-slate-200">Universe backdrop</strong> —{" "}
                  <a
                    href={NASA_BACKDROPS.universe.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/30 underline-offset-2 hover:text-amber-200"
                  >
                    {NASA_BACKDROPS.universe.creditLabel}
                  </a>{" "}
                  (Public Domain). {NASA_BACKDROPS.universe.disclaimer}
                </li>
                <li>
                  <strong className="text-slate-200">Solar system star-map backdrop</strong> —{" "}
                  <a
                    href={NASA_BACKDROPS.system.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/30 underline-offset-2 hover:text-amber-200"
                  >
                    {NASA_BACKDROPS.system.creditLabel}
                  </a>{" "}
                  (Public Domain). {NASA_BACKDROPS.system.disclaimer}
                </li>
              </ul>
            </div>
          </section>

          {/* FINAL CTA — ONLY AT THE VERY BOTTOM OF EACH FULL STORY */}
          <section className="mt-8 rounded-3xl border border-amber-200/30 bg-gradient-to-br from-amber-100/10 via-[#0d111e] to-[#0a0e19] p-8 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-200">
              End of {book.editionNumber}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-white">
              Take this story offline
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-300">
              A typeset PDF dossier of <strong>{book.name}</strong> — cover page, contents, page numbers, rights-cleared photography, vector diagrams, growth chart, metrics glossary, and full bibliography.
            </p>
            <a
              href={`/api/stories/${book.slug}/pdf`}
              className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-amber-200 px-7 py-3.5 text-sm font-semibold text-[#111318] shadow-[0_0_45px_-10px_rgba(251,191,36,0.6)] transition hover:bg-amber-100"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download the full company story (PDF)
            </a>
          </section>

          {/* Adjacent Story Navigation */}
          <nav
            aria-label="Adjacent company stories"
            className="mt-10 grid gap-3 border-t border-white/10 pt-8 sm:grid-cols-2"
          >
            {prevBook ? (
              <Link
                href={`/stories/${prevBook.slug}`}
                className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-white/25 hover:bg-white/[0.05]"
              >
                <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-slate-400">
                  <ArrowLeft className="h-3 w-3" aria-hidden /> Previous story
                </span>
                <span className="font-display mt-1 text-lg font-semibold text-[#faf6ee] group-hover:text-amber-200">
                  {prevBook.name}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextBook && (
              <Link
                href={`/stories/${nextBook.slug}`}
                className="group flex flex-col items-end rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-right transition hover:border-white/25 hover:bg-white/[0.05]"
              >
                <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-slate-400">
                  Next story <ArrowRight className="h-3 w-3" aria-hidden />
                </span>
                <span className="font-display mt-1 text-lg font-semibold text-[#faf6ee] group-hover:text-amber-200">
                  {nextBook.name}
                </span>
              </Link>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}
