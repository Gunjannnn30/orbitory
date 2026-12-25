"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowRight, BookOpen, ChevronLeft, Compass, Layers, Sparkles, X } from "lucide-react";
import {
  FOOD_DELIVERY_SYSTEM,
  SYSTEMS,
  getBookBySlug,
  getSystemById,
  getSystemForBook,
} from "@/content/books";
import type { JourneyStage } from "./planet-system-scene";

const PlanetSystemScene = dynamic(
  () => import("./planet-system-scene").then((m) => m.PlanetSystemScene),
  { ssr: false },
);

const STAGES: Array<{ id: JourneyStage; label: string }> = [
  { id: "universe", label: "Universe" },
  { id: "galaxy", label: "Two Systems" },
  { id: "solar", label: "Solar System" },
];

export function UniverseJourney() {
  const [stage, setStage] = useState<JourneyStage>("universe");
  const [activeSystemId, setActiveSystemId] = useState<string>(FOOD_DELIVERY_SYSTEM.id);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglReady, setWebglReady] = useState(true);
  const [mode, setMode] = useState<"3d" | "2d">("3d");

  const activeSystem = getSystemById(activeSystemId);
  const selectedBook = selectedSlug ? getBookBySlug(selectedSlug) ?? null : null;

  // Respect prefers-reduced-motion and WebGL capability gracefully.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) {
        setWebglReady(false);
        setMode("2d");
      }
    } catch {
      setWebglReady(false);
      setMode("2d");
    }

    // Restore deep link from URL query params (e.g. /?stage=solar&system=ride-hailing-urban-mobility&planet=uber)
    const params = new URLSearchParams(window.location.search);
    const pStage = params.get("stage");
    const pSystem = params.get("system");
    const pPlanet = params.get("planet");

    if (pSystem && SYSTEMS.some((s) => s.id === pSystem)) {
      setActiveSystemId(pSystem);
    }
    if (pStage === "galaxy" || pStage === "solar" || pStage === "universe") {
      setStage(pStage);
    }
    if (pPlanet && getBookBySlug(pPlanet)) {
      const bookSys = getSystemForBook(pPlanet);
      if (bookSys) setActiveSystemId(bookSys.id);
      setStage("solar");
      setSelectedSlug(pPlanet);
    }

    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Keep URL query params shareable without reloading.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (stage !== "universe") params.set("stage", stage);
    if (stage === "solar" || selectedSlug) {
      params.set("system", activeSystemId);
    }
    if (selectedSlug) params.set("planet", selectedSlug);
    const qs = params.toString();
    const target = qs ? `/?${qs}` : "/";
    if (`${window.location.pathname}${window.location.search}` !== target) {
      window.history.replaceState(null, "", target);
    }
  }, [stage, activeSystemId, selectedSlug]);

  // Escape closes focused planet preview and returns smoothly to the solar system.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedSlug) {
        setSelectedSlug(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedSlug]);

  const advanceStage = useCallback(() => {
    if (stage === "universe") setStage("galaxy");
    else if (stage === "galaxy") setStage("solar");
  }, [stage]);

  const enterSystem = useCallback((systemId: string) => {
    setActiveSystemId(systemId);
    setSelectedSlug(null);
    setStage("solar");
  }, []);

  const selectPlanet = useCallback((slug: string) => {
    const bookSys = getSystemForBook(slug);
    if (bookSys) setActiveSystemId(bookSys.id);
    setStage("solar");
    setSelectedSlug(slug);
  }, []);

  // Gentle mouse-wheel step progression between stages (only when no planet modal is open).
  useEffect(() => {
    let lock = false;
    const onWheel = (e: WheelEvent) => {
      if (selectedSlug || lock) return;
      if (stage === "solar" && e.deltaY > 0) return; // Allow zoom inside solar system
      if (Math.abs(e.deltaY) < 42) return;
      lock = true;
      if (e.deltaY > 0) {
        if (stage === "universe") setStage("galaxy");
        else if (stage === "galaxy") setStage("solar");
      } else {
        if (stage === "galaxy") setStage("universe");
        else if (stage === "solar") setStage("galaxy");
      }
      window.setTimeout(() => {
        lock = false;
      }, 650);
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [stage, selectedSlug]);

  const stageIndex = STAGES.findIndex((s) => s.id === stage);

  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-[#05060b] text-[#f3efe6]">
      {/* Persistent 3D Deep Space Stage */}
      {webglReady && mode === "3d" && !reducedMotion && (
        <div
          className="fixed inset-0 z-0"
          aria-hidden="true"
        >
          <PlanetSystemScene
            books={activeSystem.books}
            stage={stage}
            selectedSlug={selectedSlug}
            reducedMotion={reducedMotion}
            starColor={activeSystem.starColor}
            starCoreColor={activeSystem.starCoreColor}
            onSelectBook={selectPlanet}
          />
        </div>
      )}

      {/* Atmospheric fallback background for 2D / reduced motion / no-WebGL */}
      {(mode === "2d" || reducedMotion || !webglReady) && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 transition-all duration-700"
          style={{
            background:
              activeSystem.id === "ride-hailing-urban-mobility"
                ? "radial-gradient(ellipse at 50% 38%, rgba(56,189,248,0.18), transparent 44%), radial-gradient(ellipse at 25% 75%, rgba(0,177,79,0.13), transparent 45%), radial-gradient(ellipse at 80% 20%, rgba(255,0,191,0.10), transparent 45%), #05060b"
                : "radial-gradient(ellipse at 50% 38%, rgba(245,158,11,0.18), transparent 42%), radial-gradient(ellipse at 25% 75%, rgba(20,184,166,0.14), transparent 45%), radial-gradient(ellipse at 80% 20%, rgba(99,102,241,0.14), transparent 45%), #05060b",
          }}
        />
      )}

      {/* Soft cinematic scrim for guaranteed text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-gradient-to-b from-[#05060b]/60 via-transparent to-[#05060b]/85"
      />

      {/* STAGE 1: UNIVERSE OPENING */}
      {stage === "universe" && (
        <section
          id="universe"
          aria-label="Orbitory introduction"
          className="relative z-20 flex min-h-dvh flex-col items-center justify-center px-6 pt-20 pb-28 text-center"
        >
          <div className="mx-auto max-w-4xl rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(5,6,11,0.78)_0%,rgba(5,6,11,0.45)_60%,transparent_88%)] px-4 py-8 sm:px-10 sm:py-10">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-amber-100/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-amber-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Two Solar Systems · Ten Complete Books
            </p>
            <h1 className="font-display mx-auto max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-[#faf6ee] drop-shadow-[0_4px_28px_rgba(0,0,0,0.9)] sm:text-6xl md:text-7xl">
              {FOOD_DELIVERY_SYSTEM.heroTitle}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-100 drop-shadow-[0_2px_18px_rgba(0,0,0,0.95)] sm:text-lg">
              {FOOD_DELIVERY_SYSTEM.heroSubtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setStage("galaxy")}
                className="group inline-flex whitespace-nowrap items-center gap-2.5 rounded-full bg-amber-200 px-7 py-3.5 text-sm font-semibold text-[#111318] shadow-[0_0_50px_-10px_rgba(251,191,36,0.65)] transition hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                Begin the journey
                <ArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setStage("galaxy")}
                className="inline-flex whitespace-nowrap items-center gap-2 rounded-full border border-white/25 bg-[#070a14]/70 px-6 py-3.5 text-sm font-medium text-slate-100 backdrop-blur-md transition hover:border-white/45 hover:bg-white/15"
              >
                Choose a solar system
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <p className="mt-10 text-[11px] uppercase tracking-[0.2em] text-slate-400">
              Scroll or press Begin to choose a galaxy
            </p>
          </div>
        </section>
      )}

      {/* STAGE 2: TWO DISTINCT SOLAR SYSTEMS */}
      {stage === "galaxy" && (
        <section
          id="galaxy"
          aria-label="Choose a solar system"
          className="relative z-20 flex min-h-dvh flex-col items-center justify-center px-5 pt-20 pb-28 sm:px-8 sm:pt-18 sm:pb-24"
        >
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-teal-300">
              Orbitory Galaxy · Choose a System
            </p>
            <h1 className="font-display mt-2 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-[#faf6ee] sm:text-5xl">
              Two worlds of everyday platforms
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
              Pick a solar system below to enter its orbit and explore five deeply sourced company books.
            </p>
          </div>

          <div className="mt-6 grid w-full max-w-5xl gap-4 md:grid-cols-2">
            {SYSTEMS.map((sys) => (
              <button
                key={sys.id}
                type="button"
                onClick={() => enterSystem(sys.id)}
                className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-[#070a14]/78 p-5 text-left backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-white/35 hover:bg-[#0c1120]/88 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${sys.accentClass}`}>
                      {sys.editionLabel}
                    </span>
                    <span
                      className="h-4 w-4 rounded-full ring-4 ring-white/10 transition group-hover:scale-110"
                      style={{
                        backgroundColor: sys.starCoreColor,
                        boxShadow: `0 0 24px ${sys.starColor}`,
                      }}
                      aria-hidden
                    />
                  </div>
                  <h2 className="font-display mt-2.5 text-2xl font-semibold tracking-tight text-[#faf6ee] sm:text-[1.75rem]">
                    {sys.galaxyName}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {sys.galaxySummary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {sys.books.map((b) => (
                      <span
                        key={b.slug}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-200"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: b.visual.color }}
                          aria-hidden
                        />
                        {b.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs font-semibold text-amber-200">
                  <span>Enter {sys.shortLabel} System</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
                </div>
              </button>
            ))}
          </div>

          <div className="mt-5">
            <button
              type="button"
              onClick={() => setStage("universe")}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-slate-200 backdrop-blur-md transition hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden />
              Back to Universe
            </button>
          </div>
        </section>
      )}

      {/* STAGE 3: SOLAR SYSTEM — FIVE COMPANY BOOKS */}
      {stage === "solar" && (
        <section
          id="solar-system"
          aria-label={`${activeSystem.systemName} company books`}
          className="relative z-20 flex min-h-dvh flex-col justify-between px-5 pt-20 pb-32 sm:px-8 sm:pb-28"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl rounded-2xl border border-white/10 bg-[#070a14]/70 p-4 backdrop-blur-xl sm:p-5">
              <p className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${activeSystem.accentClass}`}>
                {activeSystem.editionLabel} · {activeSystem.systemName}
              </p>
              <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[#faf6ee] sm:text-3xl">
                Choose a planet to read its book
              </h1>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Click or tap any planet below (or directly in the 3D scene) to preview its ownership, story, and full book.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start sm:self-end">
              {/* System Switcher */}
              <div
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#070a14]/75 p-1 backdrop-blur-md"
                role="group"
                aria-label="Switch solar system"
              >
                {SYSTEMS.map((sys) => {
                  const isActive = sys.id === activeSystem.id;
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => enterSystem(sys.id)}
                      className={`inline-flex whitespace-nowrap items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                        isActive
                          ? "bg-amber-200 text-[#111318]"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: sys.starColor }}
                        aria-hidden
                      />
                      {sys.shortLabel}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedSlug(null);
                  setStage("galaxy");
                }}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#070a14]/75 px-3.5 py-2 text-xs text-slate-200 backdrop-blur-md transition hover:bg-white/10"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
                Both Systems
              </button>
              {webglReady && !reducedMotion && (
                <button
                  type="button"
                  onClick={() => setMode((m) => (m === "3d" ? "2d" : "3d"))}
                  className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border border-white/15 bg-[#070a14]/75 px-3.5 py-2 text-xs text-slate-200 backdrop-blur-md transition hover:bg-white/10"
                >
                  <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span>{mode === "3d" ? "2D orbital view" : "3D orbital view"}</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive Labeled Planet Selector Cards (always accessible on keyboard, touch, mobile, 2D & 3D!) */}
          <div className="mx-auto mt-auto w-full max-w-6xl pt-6">
            <div
              aria-label={`Five orbiting books in ${activeSystem.systemName}`}
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
            >
              {activeSystem.books.map((book) => {
                const isSelected = selectedSlug === book.slug;
                return (
                  <button
                    key={book.slug}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectPlanet(book.slug)}
                    className={`group flex flex-col items-start rounded-2xl border p-4 text-left backdrop-blur-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                      isSelected
                        ? "border-amber-200/70 bg-amber-100/15 shadow-[0_0_40px_-14px_rgba(251,191,36,0.5)]"
                        : "border-white/12 bg-[#090c16]/75 hover:border-white/30 hover:bg-[#0e1322]/85"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-full ring-4 ring-white/10 transition group-hover:scale-110"
                        style={{
                          backgroundColor: book.visual.color,
                          boxShadow: `0 0 18px ${book.visual.color}`,
                        }}
                        aria-hidden
                      />
                      <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
                        {book.editionNumber}
                      </span>
                    </div>
                    <span className="font-display mt-3 text-lg font-semibold text-[#faf6ee]">
                      {book.name}
                    </span>
                    <span className="mt-0.5 text-[11px] text-slate-400">
                      {book.visual.regionLabel} · {book.visual.foundingYear}
                    </span>
                    {book.visual.parentNote && (
                      <span className="mt-2 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-amber-200/90">
                        {book.visual.parentNote}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* FOCUSED PLANET GLASS EDITORIAL PANEL */}
      {selectedBook && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:justify-end sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="planet-dialog-title"
        >
          <div
            className="absolute inset-0 bg-[#05060b]/55 backdrop-blur-[2px]"
            onClick={() => setSelectedSlug(null)}
            aria-hidden="true"
          />
          <article className="relative z-10 flex max-h-[82dvh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#0b0f1c]/90 text-[#f3efe6] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6">
              <div>
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-amber-200">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: selectedBook.visual.color }}
                    aria-hidden
                  />
                  {selectedBook.editionNumber} · {selectedBook.visual.regionLabel}
                </div>
                <h2
                  id="planet-dialog-title"
                  className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-white"
                >
                  {selectedBook.name}
                </h2>
                <p className="mt-1 text-xs text-slate-400">{selectedBook.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSlug(null)}
                aria-label="Close panel and return to solar system"
                className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div className="scroll-thin flex-1 space-y-4 overflow-y-auto p-6">
              <div className="rounded-xl border border-amber-200/20 bg-amber-100/5 p-3.5 text-xs leading-relaxed text-amber-100/95">
                <strong className="font-semibold text-amber-200">Ownership &amp; status: </strong>
                {selectedBook.parentRelationship}
              </div>

              <p className="text-sm leading-relaxed text-slate-200">
                {selectedBook.oneMinuteSummary}
              </p>

              <dl className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
                <div>
                  <dt className="uppercase tracking-[0.14em] text-slate-400">Founded</dt>
                  <dd className="mt-0.5 text-slate-100">{selectedBook.visual.foundingYear}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.14em] text-slate-400">Reading time</dt>
                  <dd className="mt-0.5 text-slate-100">{selectedBook.readingTimeMinutes} min read</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.14em] text-slate-400">Sources cited</dt>
                  <dd className="mt-0.5 text-slate-100">{selectedBook.sources.length} primary &amp; secondary</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.14em] text-slate-400">Headquarters</dt>
                  <dd className="mt-0.5 truncate text-slate-100">{selectedBook.headquarters}</dd>
                </div>
              </dl>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#080b14]/70 p-5">
              <button
                type="button"
                onClick={() => setSelectedSlug(null)}
                className="text-xs font-medium text-slate-400 transition hover:text-slate-100"
              >
                ← Back to orbit
              </button>
              <Link
                href={`/books/${selectedBook.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-amber-200 px-5 py-2.5 text-xs font-semibold text-[#111318] transition hover:bg-amber-100"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden />
                Read the full story
              </Link>
            </div>
          </article>
        </div>
      )}

      {/* Bottom Stage Progress Indicator */}
      <nav
        aria-label="Journey progress"
        className="fixed inset-x-0 bottom-5 z-30 flex justify-center px-4 pointer-events-none"
      >
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#070a14]/80 p-1.5 backdrop-blur-xl">
          {STAGES.map((item, i) => {
            const active = item.id === stage;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedSlug(null);
                  setStage(item.id);
                }}
                aria-current={active ? "step" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium transition ${
                  active
                    ? "bg-amber-200 text-[#111318]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-[#111318]" : i < stageIndex ? "bg-amber-200" : "bg-slate-600"}`} aria-hidden />
                {item.label}
              </button>
            );
          })}
          {stage !== "solar" && (
            <button
              type="button"
              onClick={advanceStage}
              aria-label="Next stage"
              className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full text-amber-200 transition hover:bg-white/10"
            >
              <Compass className="h-3.5 w-3.5" aria-hidden />
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
