"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Compass, Orbit, X } from "lucide-react";
import { BOOKS, SYSTEMS } from "@/content/books";

export function EncyclopediaShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <div className="relative min-h-dvh bg-[#05060b] text-[#f3efe6]">
      <header
        className={
          isHome
            ? "fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#05060b]/55 backdrop-blur-xl"
            : "sticky top-0 z-40 border-b border-white/10 bg-[#05060b]/90 backdrop-blur-xl"
        }
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70"
            aria-label="Orbitory home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-200/30 bg-amber-100/10 text-amber-200 transition group-hover:border-amber-200/60 group-hover:bg-amber-100/15">
              <Orbit className="h-4 w-4" aria-hidden />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-semibold tracking-tight text-[#f7f3ea]">
                Orbitory
              </span>
              <span className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Company Story Atlas
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <span className="hidden text-[11px] uppercase tracking-[0.18em] text-slate-400 md:inline">
              {SYSTEMS.length} Solar Systems · {BOOKS.length} Stories
            </span>

            {!isHome && (
              <Link
                href="/?stage=galaxy"
                className="hidden whitespace-nowrap items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/10 sm:inline-flex"
              >
                <Orbit className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span>Solar Systems</span>
              </Link>
            )}

            <div className="relative" ref={menuRef}>
              <button
                type="button"
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                onClick={() => setMenuOpen((o) => !o)}
                className="inline-flex whitespace-nowrap items-center gap-2 rounded-full border border-amber-200/30 bg-amber-100/10 px-3.5 py-1.5 text-xs font-medium text-amber-100 transition hover:border-amber-200/60 hover:bg-amber-100/15"
              >
                {menuOpen ? (
                  <X className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <Compass className="h-3.5 w-3.5" aria-hidden />
                )}
                <span>{BOOKS.length} Stories</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${menuOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  aria-label="Orbitory solar systems and company stories"
                  className="absolute right-0 mt-2.5 max-h-[78dvh] w-[min(23rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0e18]/95 p-2 shadow-2xl backdrop-blur-2xl"
                >
                  {SYSTEMS.map((system, sIdx) => (
                    <div
                      key={system.id}
                      className={sIdx > 0 ? "mt-2 border-t border-white/10 pt-2" : ""}
                    >
                      <div className="flex items-center justify-between px-3 py-1.5">
                        <Link
                          href={`/?stage=solar&system=${system.id}`}
                          onClick={() => setMenuOpen(false)}
                          className={`text-[10px] font-semibold uppercase tracking-[0.16em] hover:underline ${system.accentClass}`}
                        >
                          {system.galaxyName}
                        </Link>
                      </div>
                      <ul className="space-y-0.5">
                        {system.books.map((story) => {
                          const active = pathname === `/stories/${story.slug}`;
                          return (
                            <li key={story.slug} role="none">
                              <Link
                                role="menuitem"
                                href={`/stories/${story.slug}`}
                                onClick={() => setMenuOpen(false)}
                                className={`flex items-start gap-3 rounded-xl px-3 py-2 transition ${
                                  active
                                    ? "bg-amber-200/15 text-amber-100"
                                    : "text-slate-200 hover:bg-white/5"
                                }`}
                              >
                                <span
                                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white/15"
                                  style={{ backgroundColor: story.visual.color }}
                                  aria-hidden
                                />
                                <span className="min-w-0 flex-1">
                                  <span className="flex items-baseline justify-between gap-2">
                                    <span className="font-display text-sm font-semibold">
                                      {story.name}
                                    </span>
                                    <span className="text-[10px] uppercase tracking-[0.12em] text-slate-400">
                                      {story.editionNumber}
                                    </span>
                                  </span>
                                  <span className="mt-0.5 block truncate text-[11px] text-slate-400">
                                    {story.visual.parentNote ?? `${story.visual.regionLabel} · ${story.visual.foundingYear}`}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                  <div className="mt-2 border-t border-white/10 pt-2">
                    <Link
                      href="/?stage=galaxy"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-amber-200 transition hover:bg-white/5"
                    >
                      <Orbit className="h-3.5 w-3.5" aria-hidden />
                      Explore All {SYSTEMS.length} Solar Systems
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
