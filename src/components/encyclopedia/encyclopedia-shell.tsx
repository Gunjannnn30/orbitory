"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Compass, Orbit, X } from "lucide-react";
import { BOOKS, EDITION_ONE } from "@/content/books";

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
            ? "fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-gradient-to-b from-[#05060b]/80 to-transparent backdrop-blur-[6px]"
            : "sticky top-0 z-40 border-b border-white/10 bg-[#05060b]/90 backdrop-blur-xl"
        }
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70"
            aria-label="Orbitory home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-200/30 bg-amber-100/10 text-amber-200 transition group-hover:border-amber-200/60 group-hover:bg-amber-100/15">
              <Orbit className="h-4 w-4" aria-hidden />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-[#f7f3ea]">
              Orbitory
            </span>
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {!isHome && (
              <Link
                href="/?stage=solar"
                className="hidden whitespace-nowrap items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/10 sm:inline-flex"
              >
                <Orbit className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span>Five Worlds</span>
              </Link>
            )}

            <div className="relative" ref={menuRef}>
              <button
                type="button"
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                onClick={() => setMenuOpen((o) => !o)}
                className="inline-flex whitespace-nowrap items-center gap-2 rounded-full border border-white/15 bg-[#070a14]/70 px-3.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-md transition hover:border-amber-200/45 hover:bg-white/10"
              >
                {menuOpen ? (
                  <X className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <Compass className="h-3.5 w-3.5 text-amber-200" aria-hidden />
                )}
                <span>Stories</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${menuOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  aria-label="Edition One company stories"
                  className="absolute right-0 mt-2.5 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-white/15 bg-[#0b0e18]/95 p-2 shadow-2xl backdrop-blur-2xl"
                >
                  <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Edition One · {EDITION_ONE.galaxyName}
                  </p>
                  <ul className="space-y-0.5">
                    {BOOKS.map((story) => {
                      const active = pathname === `/stories/${story.slug}`;
                      return (
                        <li key={story.slug} role="none">
                          <Link
                            role="menuitem"
                            href={`/stories/${story.slug}`}
                            onClick={() => setMenuOpen(false)}
                            className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition ${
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
                  <div className="mt-2 border-t border-white/10 pt-2">
                    <Link
                      href="/?stage=solar"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-amber-200 transition hover:bg-white/5"
                    >
                      <Orbit className="h-3.5 w-3.5" aria-hidden />
                      Explore the five worlds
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
