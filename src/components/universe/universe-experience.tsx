"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Component, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, List, Minus, Plus, RotateCcw, Search, Sparkles, Compass, PanelLeft, ArrowRight } from "lucide-react";
import { pluralize } from "@/lib/utils";
import { buildLayout } from "./layout";
import { PlanetPreview, StatusLegend, UniverseListView, UniverseRail } from "./universe-panels";
import { useReducedMotion, useWebglSupport } from "./use-reduced-motion";
import type { UniverseData, UniverseFocus, UniversePlanet } from "./types";

const UniverseScene = dynamic(() => import("./scene").then((mod) => mod.UniverseScene), {
  ssr: false,
  loading: () => <div className="absolute inset-0 grid place-content-center text-sm text-slate-300" role="status">Loading the 3D map…</div>,
});

class SceneBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFail();
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="flex h-full items-center justify-center p-8 text-center text-sm text-muted-foreground">
          The 3D scene could not start on this device. The list view has every company.
        </div>
      );
    }
    return this.props.children;
  }
}

export function UniverseExperience({ data, loadError }: { data: UniverseData; loadError: string | null }) {
  const router = useRouter();
  const layout = useMemo(() => buildLayout(data), [data]);
  const reducedMotion = useReducedMotion();
  const webgl = useWebglSupport();

  const [focus, setFocus] = useState<UniverseFocus>({ level: "universe" });
  const [selected, setSelected] = useState<UniversePlanet | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"scene" | "list">("scene");
  const [mounted, setMounted] = useState(false);
  const [railOpen, setRailOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [announce, setAnnounce] = useState("");
  const [leaving, setLeaving] = useState(false);

  const cursor = useRef(0);
  const hydrated = useRef(false);
  const sceneRef = useRef<HTMLDivElement>(null);

  // Mount the WebGL scene after first paint, or as soon as the user asks for it.
  useEffect(() => {
    if (!webgl) {
      setView("list");
      return;
    }
    const start = () => setMounted(true);
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 320));
    const handle = idle(start);
    const fallback = window.setTimeout(start, 1400);
    return () => {
      window.clearTimeout(fallback);
      if (typeof handle === "number") window.clearTimeout(handle);
    };
  }, [webgl]);

  // Restore a deep link once the data is in hand.
  useEffect(() => {
    if (typeof window === "undefined" || layout.galaxies.length === 0) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "list") setView("list");
    const companySlug = params.get("company");
    const galaxySlug = params.get("galaxy");
    if (companySlug) {
      const placement = layout.byPlanet.get(companySlug);
      if (placement) {
        setFocus(placement.systemId ? { level: "system", galaxySlug: placement.galaxySlug, systemId: placement.systemId } : { level: "galaxy", galaxySlug: placement.galaxySlug });
        setSelected(placement.planet);
        return;
      }
    }
    if (galaxySlug && layout.byGalaxy.has(galaxySlug)) {
      const systemId = params.get("system");
      const valid = systemId && layout.byGalaxy.get(galaxySlug)?.systems.some(s => s.system.id === systemId);
      setFocus(valid ? { level: "system", galaxySlug, systemId } : { level: "galaxy", galaxySlug });
    }
  }, [layout]);

  // Keep the address bar shareable without a server round trip.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!hydrated.current) {
      hydrated.current = true;
      return;
    }
    const params = new URLSearchParams();
    if (focus.level !== "universe") params.set("galaxy", focus.galaxySlug);
    if (focus.level === "system") params.set("system", focus.systemId);
    if (selected) params.set("company", selected.slug);
    if (view === "list") params.set("view", "list");
    const search = params.toString();
    window.history.replaceState(null, "", search ? `/?${search}` : "/");
  }, [focus, selected, view]);

  const allPlanets = useMemo(() => {
    const list: UniversePlanet[] = [];
    for (const galaxy of data.galaxies) {
      for (const system of galaxy.systems) list.push(...system.planets);
      list.push(...galaxy.drift);
    }
    return list;
  }, [data]);

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return null;
    return Array.from(new Map(allPlanets.map(planet => [planet.slug, planet])).values()).filter((planet) => {
      const placement = layout.byPlanet.get(planet.slug);
      const galaxy = placement ? layout.byGalaxy.get(placement.galaxySlug)?.galaxy : null;
      return (
        planet.name.toLowerCase().includes(needle) ||
        (planet.description ?? "").toLowerCase().includes(needle) ||
        (galaxy?.name ?? "").toLowerCase().includes(needle) ||
        (placement?.systemName ?? "").toLowerCase().includes(needle)
      );
    });
  }, [allPlanets, layout, query]);

  const matchedSlugs = useMemo(() => (matches ? new Set(matches.map((planet) => planet.slug)) : null), [matches]);

  const goUniverse = useCallback(() => {
    setFocus({ level: "universe" });
    setSelected(null);
    setZoom(1);
    setAnnounce("Universe overview");
  }, []);

  const focusGalaxy = useCallback(
    (slug: string) => {
      const galaxy = layout.byGalaxy.get(slug);
      if (!galaxy) return;
      setFocus({ level: "galaxy", galaxySlug: slug });
      setSelected(null);
      setZoom(1);
      setRailOpen(false);
      setAnnounce(`${galaxy.galaxy.name}, ${galaxy.galaxy.planetCount} companies`);
    },
    [layout],
  );

  const focusSystem = useCallback(
    (galaxySlug: string, systemId: string) => {
      const galaxy = layout.byGalaxy.get(galaxySlug);
      const system = galaxy?.systems.find((entry) => entry.system.id === systemId);
      if (!system) return;
      setFocus({ level: "system", galaxySlug, systemId });
      setSelected(null);
      setZoom(1);
      setRailOpen(false);
      setAnnounce(`${system.system.name}, ${system.planets.length} companies`);
    },
    [layout],
  );

  const selectPlanet = useCallback(
    (planet: UniversePlanet) => {
      const placement = layout.byPlanet.get(planet.slug);
      if (placement && placement.galaxySlug !== (focus.level === "universe" ? "" : focus.galaxySlug)) {
        setFocus({ level: "galaxy", galaxySlug: placement.galaxySlug });
      }
      setSelected(planet);
      setRailOpen(false);
      setAnnounce(`${planet.name}. ${planet.description ?? ""}`);
    },
    [focus, layout],
  );

  const back = useCallback(() => {
    setSelected(null);
    if (focus.level === "system") {
      setFocus({ level: "galaxy", galaxySlug: focus.galaxySlug });
      setAnnounce("Galaxy view");
      return;
    }
    if (focus.level === "galaxy") {
      setFocus({ level: "universe" });
      setZoom(1);
      setAnnounce("Universe overview");
      return;
    }
    setRailOpen(false);
  }, [focus]);

  const openDossier = useCallback(
    (slug: string) => {
      setLeaving(true);
      window.setTimeout(() => router.push(`/companies/${slug}`), reducedMotion ? 0 : 220);
    },
    [reducedMotion, router],
  );

  const onSceneKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "Escape") {
        event.preventDefault();
        back();
        return;
      }
      if (event.key === "Enter" && selected) {
        event.preventDefault();
        openDossier(selected.slug);
        return;
      }
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "ArrowDown" && event.key !== "ArrowUp") {
        return;
      }
      event.preventDefault();
      const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;

      if (focus.level === "universe") {
        const index = Math.max(0, data.galaxies.findIndex((galaxy) => galaxy.slug === focusGalaxySlug(focus)));
        const next = data.galaxies[(index + step + data.galaxies.length) % data.galaxies.length];
        if (next) focusGalaxy(next.slug);
        return;
      }
      const galaxy = layout.byGalaxy.get(focus.galaxySlug);
      if (!galaxy) return;
      const planets = [...galaxy.systems.flatMap((system) => system.planets), ...galaxy.drift];
      if (planets.length === 0) return;
      cursor.current = (cursor.current + step + planets.length) % planets.length;
      const next = planets[cursor.current];
      if (next) selectPlanet(next.planet);
    },
    [back, data.galaxies, focus, focusGalaxy, layout, openDossier, selectPlanet, selected],
  );

  const galaxyForSelection = selected ? layout.byGalaxy.get(layout.byPlanet.get(selected.slug)?.galaxySlug ?? "") ?? null : null;
  const systemNameForSelection = selected ? layout.byPlanet.get(selected.slug)?.systemName ?? null : null;

  if (loadError) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-3 text-center">
        <h1 className="font-display text-xl font-semibold">The universe is out of reach</h1>
        <p className="max-w-md text-sm text-muted-foreground">{loadError}</p>
        <div className="flex gap-2">
          <Link href="/explore" className="rounded-lg border border-input bg-input/40 px-3 py-2 text-sm">
            Open the directory
          </Link>
          <button onClick={() => window.location.reload()} className="rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground">
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (data.galaxies.length === 0) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-3 text-center">
        <h1 className="font-display text-xl font-semibold">No companies are in orbit yet</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          The universe is empty because the database has no companies. Seed the database, then reload.
        </p>
        <Link href="/explore" className="rounded-lg border border-input bg-input/40 px-3 py-2 text-sm">
          Open the directory
        </Link>
      </div>
    );
  }

  return (
    <div className="dark relative h-[calc(100dvh-6rem)] min-h-[540px] w-full overflow-hidden rounded-2xl border border-slate-800 bg-[#05060b]">
      {/* Keep the 3D scene mounted (hidden when List view is active) so drei <Html> portals never throw removeChild on unmount */}
      <div
        key="universe-scene-layer"
        ref={sceneRef}
        tabIndex={view === "scene" ? 0 : -1}
        aria-hidden={view !== "scene"}
        onKeyDown={onSceneKeyDown}
        role="application"
        aria-label="Interactive 3D industry map. Galaxies are industries, solar systems are markets, and planets are companies. Use the left browser panel to navigate, or arrow keys to move between items."
        className={
          view === "scene"
            ? "absolute inset-0 outline-none lg:left-[18.5rem]"
            : "pointer-events-none invisible absolute inset-0 lg:left-[18.5rem]"
        }
      >
        {mounted ? (
          <SceneBoundary onFail={() => setView("list")}>
            <UniverseScene
              data={data}
              focus={focus}
              selectedSlug={selected?.slug ?? null}
              hoveredSlug={hoveredSlug}
              matchedSlugs={matchedSlugs}
              reducedMotion={reducedMotion}
              zoom={zoom}
              onHoverPlanet={setHoveredSlug}
              onSelectPlanet={selectPlanet}
              onFocusGalaxy={focusGalaxy}
              onFocusSystem={focusSystem}
              onBack={back}
            />
          </SceneBoundary>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Loading interactive map…</p>
          </div>
        )}
      </div>

      {view === "list" && (
        <div key="universe-list-layer" className="relative z-10 h-full bg-[#05060b]">
          <UniverseListView data={data} query={query} />
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        {announce}
      </p>

      {/* Left: industry browser + search */}
      {view === "scene" && (
        <div className="absolute left-3 top-3 z-20 hidden max-h-[calc(100%-1.5rem)] w-[18rem] lg:block">
          <UniverseRail
            data={data}
            layout={layout}
            focus={focus}
            query={query}
            onQuery={setQuery}
            onFocusGalaxy={focusGalaxy}
            onFocusSystem={focusSystem}
            onBack={goUniverse}
            onSelect={selectPlanet}
            matches={matches}
          />
        </div>
      )}

      {/* Beginner orientation header (clears left rail on lg and controls on top-right) */}
      {view === "scene" && focus.level === "universe" && (
        <div className="pointer-events-none absolute left-3 right-3 top-14 z-10 flex flex-col items-start lg:left-[19.5rem] lg:right-auto lg:top-3 lg:max-w-md">
          <div className="pointer-events-auto rounded-2xl border border-slate-700/70 bg-[#0b1020]/85 p-3.5 text-slate-100 shadow-xl backdrop-blur-xl sm:p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-300">
              Product &amp; market research directory
            </p>
            <h1 className="mt-1 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Study how real companies make product decisions
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Orbitory maps {data.totals.planets} companies by industry and market. Open any company for sourced strategy notes, product timelines, and honest PM metrics.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Link
                href="/companies/zerodha"
                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-400"
              >
                Start with Zerodha
                <ArrowRight className="h-3 w-3" />
              </Link>
              <Link
                href="/explore"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-600 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-100 transition hover:border-slate-400 hover:bg-slate-800"
              >
                Browse directory
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Top right: view & zoom controls */}
      <div className="absolute right-3 top-3 z-30 flex items-center gap-1.5">
        {focus.level !== "universe" && (
          <button
            type="button"
            onClick={back}
            className="inline-flex items-center gap-1 rounded-lg border border-border/70 bg-card/90 px-2.5 py-1.5 text-[11px] font-medium text-foreground backdrop-blur transition hover:bg-accent/30"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Back
          </button>
        )}
        {view === "scene" && (
          <div className="flex items-center rounded-lg border border-border/70 bg-card/90 backdrop-blur">
            <button
              type="button"
              onClick={() => setZoom((value) => Math.max(0.55, Number((value - 0.15).toFixed(2))))}
              aria-label="Zoom out"
              className="px-2 py-1.5 text-muted-foreground transition hover:text-foreground"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((value) => Math.min(1.9, Number((value + 0.15).toFixed(2))))}
              aria-label="Zoom in"
              className="px-2 py-1.5 text-muted-foreground transition hover:text-foreground"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                goUniverse();
              }}
              aria-label="Reset view"
              className="border-l border-border/60 px-2 py-1.5 text-muted-foreground transition hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
        <button
          type="button"
          disabled={!webgl && view === "list"}
          onClick={() => setView(view === "scene" ? "list" : "scene")}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-card/90 px-2.5 py-1.5 text-[11px] font-medium text-foreground backdrop-blur transition hover:bg-accent/30"
        >
          {view === "scene" ? <List className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
          {view === "scene" ? "List view" : "3D map"}
        </button>
      </div>

      {/* Right: company preview */}
      {selected && view === "scene" && (
        <div className="pointer-events-auto absolute right-3 top-16 z-30 hidden max-h-[calc(100%-8.5rem)] w-[21rem] md:block">
          <PlanetPreview
            planet={selected}
            galaxy={galaxyForSelection?.galaxy ?? null}
            systemName={systemNameForSelection}
            onClose={() => setSelected(null)}
            onOpen={() => openDossier(selected.slug)}
          />
        </div>
      )}

      {/* Mobile / narrow tablet: browse + directory buttons */}
      <div className="absolute inset-x-3 bottom-3 z-30 flex items-center gap-2 lg:hidden">
        {view === "scene" && (
          <button
            type="button"
            onClick={() => setRailOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-card/90 px-3 py-2 text-xs font-medium text-foreground backdrop-blur"
          >
            <PanelLeft className="h-3.5 w-3.5" /> Industries
          </button>
        )}
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-card/90 px-3 py-2 text-xs font-medium text-foreground backdrop-blur"
        >
          <Compass className="h-3.5 w-3.5" /> Directory
        </Link>
      </div>

      {railOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setRailOpen(false)} aria-hidden="true" />
          <div className="relative m-3 flex w-full max-w-sm flex-col">
            <UniverseRail
              data={data}
              layout={layout}
              focus={focus}
              query={query}
              onQuery={setQuery}
              onFocusGalaxy={focusGalaxy}
              onFocusSystem={focusSystem}
              onBack={goUniverse}
              onSelect={selectPlanet}
              matches={matches}
              onClose={() => setRailOpen(false)}
            />
          </div>
        </div>
      )}

      {selected && view === "scene" && (
        <div className="absolute inset-x-3 bottom-16 z-30 max-h-[55%] md:hidden">
          <PlanetPreview
            planet={selected}
            galaxy={galaxyForSelection?.galaxy ?? null}
            systemName={systemNameForSelection}
            onClose={() => setSelected(null)}
            onOpen={() => openDossier(selected.slug)}
          />
        </div>
      )}

      {/* Bottom left: legend + unique company counts */}
      {view === "scene" && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 hidden flex-col gap-1.5 lg:left-[19.5rem] lg:flex">
          <StatusLegend />
          <p className="text-[11px] text-slate-400">
            {pluralize(data.totals.planets, "unique company", "unique companies")} · {pluralize(data.totals.galaxies, "industry", "industries")} · {pluralize(data.totals.systems, "market", "markets")} (some companies span multiple industries)
          </p>
        </div>
      )}

      {view === "scene" && (
        <Link
          href="/explore"
          className="absolute bottom-3 right-3 z-20 hidden items-center gap-2 rounded-xl border border-border/70 bg-card/90 px-3 py-2 text-xs font-medium text-foreground backdrop-blur transition hover:bg-accent/30 lg:flex"
        >
          <Compass className="h-3.5 w-3.5" /> Table &amp; filters
        </Link>
      )}

      {view === "list" && (
        <div className="absolute left-3 right-36 top-3 z-30 max-w-xs">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter companies…"
              aria-label="Filter companies"
              className="h-9 w-full rounded-xl border border-border/70 bg-card/90 pl-9 pr-3 text-sm text-foreground backdrop-blur placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        </div>
      )}

      {leaving && (
        <div
          className="pointer-events-none absolute inset-0 z-50 bg-[#05060b] transition-opacity duration-200"
          style={{ opacity: 1 }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}

function focusGalaxySlug(focus: UniverseFocus): string {
  return focus.level === "universe" ? "" : focus.galaxySlug;
}
