"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Pause,
  Play,
  X,
} from "lucide-react";
import {
  FOOD_DELIVERY_SYSTEM,
  SYSTEMS,
  getBookBySlug,
  getSystemById,
  getSystemForBook,
} from "@/content/books";
import { NASA_BACKDROPS } from "@/content/media";
import type { JourneyStage } from "./planet-system-scene";

const PlanetSystemScene = dynamic(
  () => import("./planet-system-scene").then((m) => m.PlanetSystemScene),
  { ssr: false },
);

const STAGES: Array<{ id: JourneyStage; step: string; label: string }> = [
  { id: "universe", step: "01", label: "Universe" },
  { id: "galaxy", step: "02", label: "Four Systems" },
  { id: "solar", step: "03", label: "Solar System" },
];

export function UniverseJourney() {
  const [stage, setStage] = useState<JourneyStage>("universe");
  const [activeSystemId, setActiveSystemId] = useState<string>(FOOD_DELIVERY_SYSTEM.id);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglReady, setWebglReady] = useState(true);
  const [mode, setMode] = useState<"3d" | "2d">("3d");
  const [isConstrained, setIsConstrained] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);
  const [userOptedPlay, setUserOptedPlay] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const wheelLockRef = useRef(false);

  const activeSystem = getSystemById(activeSystemId);
  const selectedStory = selectedSlug ? getBookBySlug(selectedSlug) ?? null : null;
  const stageIndex = STAGES.findIndex((s) => s.id === stage);

  // Swap official NASA backdrop footage cleanly between Universe/Two Systems and Solar System stages.
  const activeBackdrop = stage === "solar" ? NASA_BACKDROPS.system : NASA_BACKDROPS.universe;

  // Reset videoError / readiness when changing NASA backdrop source.
  useEffect(() => {
    setVideoError(false);
    setVideoReady(false);
  }, [activeBackdrop.videoUrl]);

  // Respect prefers-reduced-motion, mobile/save-data constraints, WebGL capability, and deep links.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    const mobileMq = window.matchMedia("(max-width: 767px)");
    const navConn = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    const updateConstrained = () =>
      setIsConstrained(mobileMq.matches || Boolean(navConn?.saveData));
    updateConstrained();
    mobileMq.addEventListener("change", updateConstrained);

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

    // Restore deep link from URL query params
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
      const storySys = getSystemForBook(pPlanet);
      if (storySys) setActiveSystemId(storySys.id);
      setStage("solar");
      setSelectedSlug(pPlanet);
    }

    return () => {
      mq.removeEventListener("change", onChange);
      mobileMq.removeEventListener("change", updateConstrained);
    };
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

  const shouldShowVideo = !videoError && !reducedMotion && (!isConstrained || userOptedPlay);
  const shouldPlayVideo = shouldShowVideo && !videoPaused;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldShowVideo) return;
    if (shouldPlayVideo) {
      const p = el.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => setVideoPaused(true));
      }
    } else {
      el.pause();
    }
  }, [shouldShowVideo, shouldPlayVideo, activeBackdrop.videoUrl]);

  const toggleMotion = useCallback(() => {
    if (reducedMotion) return;
    if (isConstrained && !userOptedPlay) {
      setUserOptedPlay(true);
      setVideoPaused(false);
      return;
    }
    setVideoPaused((p) => !p);
  }, [isConstrained, reducedMotion, userOptedPlay]);

  const goPrevStage = useCallback(() => {
    setSelectedSlug(null);
    setStage((curr) => (curr === "solar" ? "galaxy" : "universe"));
  }, []);

  const goNextStage = useCallback(() => {
    setSelectedSlug(null);
    setStage((curr) => (curr === "universe" ? "galaxy" : "solar"));
  }, []);

  const enterSystem = useCallback((systemId: string) => {
    setActiveSystemId(systemId);
    setSelectedSlug(null);
    setStage("solar");
  }, []);

  const selectPlanet = useCallback((slug: string, trigger?: HTMLButtonElement | null) => {
    if (trigger) lastTriggerRef.current = trigger;
    const storySys = getSystemForBook(slug);
    if (storySys) setActiveSystemId(storySys.id);
    setStage("solar");
    setSelectedSlug(slug);
  }, []);

  const closePlanet = useCallback(() => {
    setSelectedSlug(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (selectedSlug) {
      window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    }
  }, [selectedSlug]);

  // Keyboard navigation: Escape, Arrows, Enter/Space on non-interactive focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInteractive =
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (e.key === "Escape" && selectedSlug) {
        e.preventDefault();
        closePlanet();
        return;
      }
      if (selectedSlug) return;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        if (stage !== "solar") {
          e.preventDefault();
          goNextStage();
        }
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        if (stage !== "universe") {
          e.preventDefault();
          goPrevStage();
        }
      } else if ((e.key === "Enter" || e.key === " ") && !isInteractive && stage !== "solar") {
        e.preventDefault();
        goNextStage();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closePlanet, goNextStage, goPrevStage, selectedSlug, stage]);

  // Gentle mouse-wheel step progression between stages (only when no preview dialog is open).
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (selectedSlug || wheelLockRef.current) return;
      if (stage === "solar" && e.deltaY > 0) return;
      if (Math.abs(e.deltaY) < 46) return;
      wheelLockRef.current = true;
      if (e.deltaY > 0) goNextStage();
      else goPrevStage();
      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 650);
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [goNextStage, goPrevStage, selectedSlug, stage]);

  // Touch swipe navigation on mobile/tablets.
  const onTouchStart = (e: React.TouchEvent) => {
    if (selectedSlug || e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0]!.clientX, y: e.touches[0]!.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (selectedSlug || !touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0]!.clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0]!.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 65) {
      if (dx < 0) goNextStage();
      else goPrevStage();
    } else if (Math.abs(dy) > 75 && stage !== "solar") {
      if (dy < 0) goNextStage();
      else goPrevStage();
    }
  };

  const motionIsActive = shouldPlayVideo && !reducedMotion;

  return (
    <div
      className="relative min-h-dvh w-full overflow-hidden bg-[#05060b] text-[#f3efe6]"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* LAYER 1: Official NASA poster still (instant fallback, reduced-motion, mobile/save-data default) */}
      <img
        src={activeBackdrop.posterUrl}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover object-center opacity-80 transition-opacity duration-700"
      />

      {/* LAYER 2: Official NASA looping scientific visualization video */}
      {shouldShowVideo && (
        <video
          key={activeBackdrop.videoUrl}
          ref={videoRef}
          src={activeBackdrop.videoUrl}
          poster={activeBackdrop.posterUrl}
          muted
          loop
          playsInline
          autoPlay={!videoPaused}
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoError(true)}
          className={`pointer-events-none fixed inset-0 z-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
            videoReady ? "opacity-80" : "opacity-0"
          }`}
        />
      )}

      {/* LAYER 3: Interactive 3D Three.js orbiting planets on Solar System stage (layered transparently over NASA star map) */}
      {stage === "solar" && webglReady && mode === "3d" && !reducedMotion && (
        <div className="fixed inset-0 z-[5]" aria-hidden="true">
          <PlanetSystemScene
            books={activeSystem.books}
            stage={stage}
            selectedSlug={selectedSlug}
            reducedMotion={reducedMotion}
            starColor={activeSystem.starColor}
            starCoreColor={activeSystem.starCoreColor}
            onSelectBook={(slug) => selectPlanet(slug)}
          />
        </div>
      )}

      {/* Strong adaptive dark scrim for effortless text legibility over motion */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-10 transition-all duration-700 ${
          stage === "universe"
            ? "bg-[radial-gradient(ellipse_at_center,rgba(5,6,11,0.52)_0%,rgba(5,6,11,0.74)_60%,rgba(5,6,11,0.94)_100%)]"
            : stage === "galaxy"
              ? "bg-[radial-gradient(ellipse_at_center,rgba(5,6,11,0.58)_0%,rgba(5,6,11,0.80)_64%,rgba(5,6,11,0.95)_100%)]"
              : "bg-gradient-to-b from-[#05060b]/78 via-[#05060b]/32 to-[#05060b]/94"
        }`}
      />

      {/* STAGE 01 / 03 — UNIVERSE OPENING */}
      {stage === "universe" && (
        <section
          id="universe"
          aria-label="Orbitory introduction"
          className="relative z-20 flex min-h-dvh flex-col items-center justify-center px-6 pt-20 pb-36 text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-amber-200/95">
            01 / 03 &nbsp;·&nbsp; Four Solar Systems · Forty Stories
          </p>
          <h1 className="font-display mt-5 max-w-4xl text-balance text-4xl font-semibold leading-[1.06] tracking-tight text-[#faf6ee] drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)] sm:text-6xl md:text-7xl">
            {FOOD_DELIVERY_SYSTEM.heroTitle}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-200/95 drop-shadow-[0_2px_18px_rgba(0,0,0,0.95)] sm:text-lg">
            Source-linked field notes across Food Delivery, Ride-Hailing, Frontier AI, and Big Tech.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => setStage("galaxy")}
              className="group inline-flex whitespace-nowrap items-center gap-2.5 rounded-full bg-amber-200 px-8 py-3.5 text-sm font-semibold text-[#111318] shadow-[0_0_55px_-10px_rgba(251,191,36,0.7)] transition hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Enter Orbit
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setStage("solar")}
              className="text-xs font-medium tracking-[0.08em] text-slate-300/85 underline decoration-white/25 underline-offset-4 transition hover:text-white hover:decoration-white/60"
            >
              Skip to overview
            </button>
          </div>
        </section>
      )}

      {/* STAGE 02 / 03 — FOUR DISTINCT SOLAR SYSTEMS */}
      {stage === "galaxy" && (
        <section
          id="galaxy"
          aria-label="Choose a solar system"
          className="relative z-20 flex min-h-dvh flex-col items-center justify-center px-5 pt-20 pb-36 sm:px-8 sm:pb-28"
        >
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-teal-300">
              02 / 03 &nbsp;·&nbsp; Choose a System
            </p>
            <h1 className="font-display mt-2 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-[#faf6ee] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-5xl">
              Four worlds of defining companies
            </h1>
          </div>

          <div className="mt-6 grid w-full max-w-5xl gap-4 md:grid-cols-2">
            {SYSTEMS.map((sys) => (
              <button
                key={sys.id}
                type="button"
                onClick={() => enterSystem(sys.id)}
                className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-[#070a14]/82 p-5 text-left backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-white/35 hover:bg-[#0c1120]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:p-6"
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
                    {sys.books.map((s) => (
                      <span
                        key={s.slug}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-200"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: s.visual.color }}
                          aria-hidden
                        />
                        {s.name}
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
        </section>
      )}

      {/* STAGE 03 / 03 — SELECTED SOLAR SYSTEM (Five Orbiting Company Worlds) */}
      {stage === "solar" && (
        <section
          id="solar-system"
          aria-label={`${activeSystem.systemName} company stories`}
          className="relative z-20 flex min-h-dvh flex-col justify-between px-5 pt-20 pb-36 sm:px-8 sm:pb-28"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className={`text-[10px] font-semibold uppercase tracking-[0.24em] ${activeSystem.accentClass}`}>
                03 / 03 &nbsp;·&nbsp; {activeSystem.systemName}
              </p>
              <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[#faf6ee] drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)] sm:text-4xl">
                Select a world
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start sm:self-end">
              {/* System Switcher */}
              <div
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#070a14]/78 p-1 backdrop-blur-md"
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

              {webglReady && !reducedMotion && (
                <button
                  type="button"
                  onClick={() => setMode((m) => (m === "3d" ? "2d" : "3d"))}
                  className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border border-white/15 bg-[#070a14]/78 px-3.5 py-2 text-xs text-slate-200 backdrop-blur-md transition hover:border-white/35 hover:bg-white/10"
                >
                  <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span>{mode === "3d" ? "2D view" : "3D view"}</span>
                </button>
              )}
            </div>
          </div>

          {/* Accessible Planet / World Dock */}
          <div className="mx-auto mt-auto w-full max-w-6xl pt-6">
            <div
              aria-label={`Ten orbiting stories in ${activeSystem.systemName}`}
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
            >
              {activeSystem.books.map((story) => {
                const isSelected = selectedSlug === story.slug;
                return (
                  <button
                    key={story.slug}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={(e) => selectPlanet(story.slug, e.currentTarget)}
                    className={`group flex flex-col items-start rounded-2xl border p-3 text-left backdrop-blur-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                      isSelected
                        ? "border-amber-200/75 bg-amber-100/15 shadow-[0_0_40px_-14px_rgba(251,191,36,0.55)]"
                        : "border-white/12 bg-[#080b14]/78 hover:border-white/35 hover:bg-[#0e1322]/88"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className="h-3 w-3 rounded-full ring-4 ring-white/10 transition group-hover:scale-110"
                        style={{
                          backgroundColor: story.visual.color,
                          boxShadow: `0 0 18px ${story.visual.color}`,
                        }}
                        aria-hidden
                      />
                      <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
                        {story.editionNumber}
                      </span>
                    </div>
                    <span className="font-display mt-2 text-base font-semibold leading-tight text-[#faf6ee]">
                      {story.name}
                    </span>
                    <span className="mt-0.5 text-[10.5px] text-slate-400">
                      {story.visual.regionLabel} · {story.visual.foundingYear}
                    </span>
                    {story.visual.parentNote && (
                      <span className="mt-1.5 max-w-full truncate rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[9.5px] text-amber-200/90">
                        {story.visual.parentNote}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* FOCUSED WORLD TRANSLUCENT PREVIEW PANEL */}
      {selectedStory && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:justify-end sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="world-dialog-title"
        >
          <div
            className="absolute inset-0 bg-[#05060b]/55 backdrop-blur-[2px]"
            onClick={closePlanet}
            aria-hidden="true"
          />
          <article className="relative z-10 flex max-h-[82dvh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#0b0f1c]/92 text-[#f3efe6] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.88)] backdrop-blur-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6">
              <div>
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-amber-200">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: selectedStory.visual.color }}
                    aria-hidden
                  />
                  {selectedStory.editionNumber} · {selectedStory.visual.regionLabel}
                </div>
                <h2
                  id="world-dialog-title"
                  className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-white"
                >
                  {selectedStory.name}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closePlanet}
                aria-label="Close panel and return to orbit"
                className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div className="scroll-thin flex-1 space-y-4 overflow-y-auto p-6">
              <p className="font-display text-lg leading-snug text-slate-100">
                {selectedStory.visual.tagline}
              </p>

              <p className="rounded-xl border border-amber-200/20 bg-amber-100/5 p-3.5 text-xs leading-relaxed text-amber-100/95">
                <strong className="font-semibold text-amber-200">Ownership &amp; status: </strong>
                {selectedStory.parentRelationship}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-3 text-xs text-slate-300">
                <span>Founded {selectedStory.visual.foundingYear}</span>
                <span>{selectedStory.sources.length} cited sources</span>
                <span>12 chapters</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#080b14]/75 p-5">
              <button
                type="button"
                onClick={closePlanet}
                className="text-xs font-medium text-slate-400 transition hover:text-slate-100"
              >
                ← Back to orbit
              </button>
              <Link
                href={`/stories/${selectedStory.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-amber-200 px-5 py-2.5 text-xs font-semibold text-[#111318] transition hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden />
                Explore this story
              </Link>
            </div>
          </article>
        </div>
      )}

      {/* UNIFIED BOTTOM HUD: NASA credit + 1/3 walkthrough controls + Pause/Play */}
      <footer className="fixed inset-x-0 bottom-0 z-30 flex flex-col items-center gap-2 bg-gradient-to-t from-[#05060b] via-[#05060b]/85 to-transparent px-4 pb-4 pt-8 sm:px-6">
        <div className="flex w-full max-w-6xl flex-wrap items-center justify-between gap-2">
          <a
            href={activeBackdrop.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={activeBackdrop.disclaimer}
            className="order-2 rounded-full border border-white/10 bg-[#05060b]/70 px-3 py-1 text-[10px] tracking-[0.04em] text-slate-400 backdrop-blur-md transition hover:border-white/25 hover:text-slate-200 sm:order-1"
          >
            Visual: <span className="text-slate-300">{activeBackdrop.creditLabel}</span>
            <span className="hidden lg:inline"> · {activeBackdrop.disclaimer}</span>
          </a>

          <nav
            aria-label="Walkthrough progress"
            className="order-1 mx-auto inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#070a14]/84 p-1 backdrop-blur-xl sm:order-2 sm:mx-0"
          >
            <button
              type="button"
              onClick={goPrevStage}
              disabled={stage === "universe"}
              aria-label="Previous step"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </button>

            <span className="px-2 font-mono text-[11px] font-semibold text-amber-200" aria-live="polite">
              {stageIndex + 1}/3
            </span>

            <div className="hidden items-center gap-1 sm:flex">
              {STAGES.map((item) => {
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
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                      active
                        ? "bg-amber-200 text-[#111318]"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNextStage}
              disabled={stage === "solar"}
              aria-label="Next step"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </nav>

          <button
            type="button"
            onClick={toggleMotion}
            disabled={reducedMotion || videoError}
            aria-pressed={motionIsActive}
            aria-label={
              reducedMotion
                ? "Motion disabled by reduced motion setting"
                : motionIsActive
                  ? "Pause background video"
                  : "Play background video"
            }
            className="order-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#05060b]/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-slate-200 backdrop-blur-md transition hover:border-white/30 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-55"
          >
            {motionIsActive ? (
              <>
                <Pause className="h-3 w-3" aria-hidden />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden />
                <span>{reducedMotion ? "Still" : "Play"}</span>
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}
