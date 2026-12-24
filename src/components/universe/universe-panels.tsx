"use client";

import Link from "next/link";
import { ChevronRight, ChevronLeft, Globe2, Layers, Star, ArrowUpRight } from "lucide-react";
import { cn, humanizeEnum, pluralize } from "@/lib/utils";
import { STATUS_LABELS, type UniverseLayout } from "./layout";
import type { UniverseData, UniverseFocus, UniverseGalaxy, UniversePlanet } from "./types";

function statusDot(status: string) {
  const match = STATUS_LABELS.find((entry) => entry.status === status);
  return match?.color ?? "#94a3b8";
}

export function StatusLegend() {
  return (
    <div className="pointer-events-none rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-muted-foreground backdrop-blur-xl">
      <div className="flex items-center gap-3">
        {STATUS_LABELS.map((entry) => (
          <span key={entry.status} className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
            {entry.label}
          </span>
        ))}
      </div>
      <p className="mt-1 normal-case tracking-normal text-[10px] text-muted-foreground/80">
        Color = company status · Size = research depth · Click a planet for details
      </p>
    </div>
  );
}

export function UniverseRail({
  data,
  layout,
  focus,
  query,
  onQuery,
  onFocusGalaxy,
  onFocusSystem,
  onBack,
  onSelect,
  onClose,
  matches,
}: {
  data: UniverseData;
  layout: UniverseLayout;
  focus: UniverseFocus;
  query: string;
  onQuery: (value: string) => void;
  onFocusGalaxy: (slug: string) => void;
  onFocusSystem: (galaxySlug: string, systemId: string) => void;
  onBack: () => void;
  onSelect: (planet: UniversePlanet) => void;
  onClose?: () => void;
  matches: UniversePlanet[] | null;
}) {
  const galaxy = focus.level === "universe" ? null : layout.byGalaxy.get(focus.galaxySlug) ?? null;
  const system =
    focus.level === "system" && galaxy
      ? galaxy.systems.find((entry) => entry.system.id === focus.systemId) ?? null
      : null;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/80 backdrop-blur-xl">
      <div className="border-b border-border/60 p-3">
        <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          <button onClick={onBack} className="transition hover:text-foreground" aria-label="Back to the universe">
            Universe
          </button>
          {galaxy && (
            <>
              <ChevronRight className="h-3 w-3" />
              <button
                onClick={() => onFocusGalaxy(galaxy.galaxy.slug)}
                className={cn("transition hover:text-foreground", focus.level === "galaxy" && "text-foreground")}
              >
                {galaxy.galaxy.name}
              </button>
            </>
          )}
          {system && (
            <>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground">{system.system.name}</span>
            </>
          )}
        </div>
        <input
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Find a company…"
          aria-label="Find a company in the universe"
          className="mt-2 h-9 w-full rounded-lg border border-input bg-input/50 px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>

      <div className="scroll-thin flex-1 overflow-y-auto p-2">
        {matches !== null ? (
          <MatchList matches={matches} onSelect={onSelect} />
        ) : focus.level === "universe" ? (
          <ul className="space-y-0.5">
            {data.galaxies.map((entry) => (
              <li key={entry.id}>
                <button
                  onClick={() => onFocusGalaxy(entry.slug)}
                  className="group flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition hover:bg-accent/20"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: entry.color, boxShadow: `0 0 12px ${entry.color}` }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium text-foreground">{entry.name}</span>
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      {pluralize(entry.planetCount, "company", "companies")} · {pluralize(entry.systems.length, "market", "markets")}
                    </span>
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          galaxy && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 px-1">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: galaxy.galaxy.color }} />
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {pluralize(galaxy.galaxy.planetCount, "company", "companies")} in industry
                </span>
              </div>
              {galaxy.systems.map((systemEntry) => (
                <div key={systemEntry.system.id} className="rounded-xl border border-border/50 bg-background/40">
                  <button
                    onClick={() => onFocusSystem(galaxy.galaxy.slug, systemEntry.system.id)}
                    className="flex w-full items-center justify-between px-2.5 py-1.5 text-left"
                  >
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      <Layers className="h-3 w-3" />
                      {systemEntry.system.name}
                    </span>
                    <span className="text-[10px] text-muted-foreground/70">{systemEntry.planets.length}</span>
                  </button>
                  <ul className="px-1 pb-1">
                    {systemEntry.planets.map((placement) => (
                      <li key={placement.planet.id}>
                        <button
                          onClick={() => onSelect(placement.planet)}
                          className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] text-foreground/90 transition hover:bg-accent/20"
                        >
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: placement.color }} />
                          <span className="truncate">{placement.planet.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {galaxy.drift.length > 0 && (
                <div className="rounded-xl border border-border/50 bg-background/40">
                  <div className="px-2.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    Uncharted orbit
                  </div>
                  <ul className="px-1 pb-1">
                    {galaxy.drift.map((placement) => (
                      <li key={placement.planet.id}>
                        <button
                          onClick={() => onSelect(placement.planet)}
                          className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] text-foreground/90 transition hover:bg-accent/20"
                        >
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: placement.color }} />
                          <span className="truncate">{placement.planet.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <Link
                href={`/explore?industry=${galaxy.galaxy.slug}`}
                className="flex items-center justify-between rounded-lg px-2 py-2 text-[12px] text-muted-foreground transition hover:bg-accent/20 hover:text-foreground"
              >
                Open in directory
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )
        )}
      </div>

      {onClose && (
        <button
          onClick={onClose}
          className="border-t border-border/60 px-3 py-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
        >
          Close browser
        </button>
      )}
    </div>
  );
}

function MatchList({ matches, onSelect }: { matches: UniversePlanet[]; onSelect: (planet: UniversePlanet) => void }) {
  if (matches.length === 0) {
    return <p className="px-2 py-6 text-center text-[12px] text-muted-foreground">No company matches that search.</p>;
  }
  return (
    <ul className="space-y-0.5">
      {matches.map((planet) => (
        <li key={planet.id}>
          <button
            onClick={() => onSelect(planet)}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition hover:bg-accent/20"
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: statusDot(planet.status) }} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] text-foreground">{planet.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">
                {planet.description ?? planet.businessModel}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function PlanetPreview({
  planet,
  galaxy,
  systemName,
  onClose,
  onOpen,
}: {
  planet: UniversePlanet;
  galaxy: UniverseGalaxy | null;
  systemName: string | null;
  onClose: () => void;
  onOpen: () => void;
}) {
  return (
    <div className="flex max-h-full w-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/90 shadow-2xl backdrop-blur-xl">
      <div className="flex items-start justify-between gap-3 border-b border-border/60 px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            <Star className="h-3 w-3" />
            <span className="truncate">
              {galaxy?.name ?? "Universe"}
              {systemName ? ` · ${systemName}` : ""}
            </span>
          </div>
          <h2 className="font-display truncate text-lg font-semibold text-foreground">{planet.name}</h2>
        </div>
        <button
          onClick={onClose}
          aria-label="Close planet"
          className="rounded-md p-1 text-muted-foreground transition hover:bg-accent/30 hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4 rotate-90" />
        </button>
      </div>

      <div className="scroll-thin flex-1 space-y-3 overflow-y-auto px-4 py-3">
        <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em]">
          <span className="rounded-full border border-border px-2 py-0.5 text-muted-foreground">{humanizeEnum(planet.status)}</span>
          <span className="rounded-full border border-border px-2 py-0.5 text-muted-foreground">{humanizeEnum(planet.businessModel)}</span>
          <span className="rounded-full border border-border px-2 py-0.5 text-muted-foreground">{humanizeEnum(planet.researchStatus)}</span>
        </div>
        <p className="text-[13px] leading-relaxed text-foreground/85">
          {planet.description ?? "No description recorded yet."}
        </p>
        <dl className="grid grid-cols-2 gap-2 text-[11px]">
          <div>
            <dt className="uppercase tracking-[0.14em] text-muted-foreground">Founded</dt>
            <dd className="text-foreground">{planet.founded ?? "—"}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.14em] text-muted-foreground">HQ</dt>
            <dd className="truncate text-foreground">{planet.headquarters ?? "—"}</dd>
          </div>
        </dl>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
          <span>{pluralize(planet.counts.claims, "claim")}</span>
          <span>{pluralize(planet.counts.timelineEvents, "event")}</span>
          <span>{pluralize(planet.counts.metrics, "metric")}</span>
          <span>{pluralize(planet.counts.products, "product")}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-border/60 px-4 py-3">
        <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Planet</span>
        <button
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-[12px] font-medium text-primary-foreground transition hover:brightness-110"
        >
          Open dossier
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function UniverseListView({ data, query }: { data: UniverseData; query: string }) {
  const needle = query.trim().toLowerCase();
  const matches = (planet: UniversePlanet) =>
    !needle ||
    planet.name.toLowerCase().includes(needle) ||
    (planet.description ?? "").toLowerCase().includes(needle);

  return (
    <div className="scroll-thin h-full overflow-y-auto px-4 pb-24 pt-16 md:px-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            <Globe2 className="h-3.5 w-3.5" />
            Accessible list view · all {data.totals.planets} companies grouped by industry
          </div>
          <p className="text-xs text-muted-foreground">
            Some companies belong to more than one industry, so they may appear under multiple headings below.
          </p>
        </div>
        {data.galaxies.map((galaxy) => {
          const planets = [...galaxy.systems.flatMap((s) => s.planets), ...galaxy.drift].filter(matches);
          if (planets.length === 0) return null;
          return (
            <section key={galaxy.id} className="space-y-2">
              <h2 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: galaxy.color }} />
                {galaxy.name}
                <span className="text-[10px] font-normal text-muted-foreground">{planets.length}</span>
              </h2>
              <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {planets.map((planet) => (
                  <li key={planet.id}>
                    <Link
                      href={`/companies/${planet.slug}`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-card/60 px-3 py-2 text-[13px] text-foreground transition hover:border-primary/40 hover:bg-accent/20"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: statusDot(planet.status) }} />
                        <span className="truncate">{planet.name}</span>
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
