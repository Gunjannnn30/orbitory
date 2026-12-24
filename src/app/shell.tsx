"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Orbit,
  Compass,
  Search,
  BarChart3,
  BookOpen,
  Scale,
  Bookmark,
  FileText,
  Settings,
  ChevronLeft,
  Menu,
  X,
  Moon,
  Sun,
  LogOut,
  LogIn,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Universe", desc: "Interactive industry map", icon: Orbit },
  { href: "/explore", label: "Explore", desc: "Search & filter companies", icon: Compass },
  { href: "/metrics", label: "PM Metrics Lab", desc: "Formulas & calculator", icon: BarChart3 },
  { href: "/playbook", label: "PM Playbook", desc: "Real product lessons", icon: BookOpen },
  { href: "/compare", label: "Compare", desc: "Side-by-side dossiers", icon: Scale },
  { href: "/saved", label: "Saved Research", desc: "Bookmarks & PDF copies", icon: Bookmark },
  { href: "/reports", label: "Reports", desc: "Downloadable PDF briefs", icon: FileText },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState<{ name?: string | null; email?: string | null } | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [signOutError, setSignOutError] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("orbitory-theme");
      const wantsDark = stored !== "light";
      setTheme(wantsDark ? "dark" : "light");
      document.documentElement.classList.toggle("dark", wantsDark);
      document.documentElement.style.colorScheme = wantsDark ? "dark" : "light";
    } catch {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/auth", { credentials: "include", cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (mounted) setSession(data.user ?? null);
        } else if (mounted) {
          setSession(null);
        }
      } catch {
        if (mounted) setSession(null);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setSidebarOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("orbitory-theme", next);
    } catch {
      /* ignore storage restrictions */
    }
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
  };

  const active = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  const isUniverse = pathname === "/";

  return (
    <div className="relative min-h-dvh bg-background">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />

      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-dvh w-64 flex-col border-r border-border bg-card/95 backdrop-blur-xl transition-transform duration-200",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0",
        )}
        aria-label="Main navigation"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-border/60 px-4">
          <Link
            href="/"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-2.5"
            aria-label="Orbitory home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_32px_-10px_hsl(var(--signal)/0.75)]">
              <Orbit className="h-4.5 w-4.5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-sm font-semibold tracking-tight text-foreground">
                Orbitory
              </span>
              <span className="text-[10px] text-muted-foreground">
                PM Research Directory
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-accent/30 hover:text-foreground md:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          action="/explore"
          method="get"
          className="border-b border-border/60 p-3 md:hidden"
          onSubmit={() => setSidebarOpen(false)}
        >
          <div className="relative">
            <Search aria-hidden className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              name="q"
              aria-label="Search companies, products, or industries"
              placeholder="Search companies…"
              className="w-full rounded-lg border border-input bg-background px-3 py-2 pl-9 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </form>

        <nav className="scroll-thin flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Product navigation">
          <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Research Tools
          </p>
          {NAV.map((item) => {
            const Icon = item.icon;
            const isActive = active(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-start gap-3 rounded-xl border px-3 py-2.5 text-sm transition-all",
                  isActive
                    ? "border-primary/25 bg-primary/10 text-primary"
                    : "border-transparent text-muted-foreground hover:bg-accent/25 hover:text-foreground",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="min-w-0 leading-tight">
                  <span className="block font-medium">{item.label}</span>
                  <span
                    className={cn(
                      "mt-0.5 block truncate text-[11px]",
                      isActive ? "text-primary/80" : "text-muted-foreground",
                    )}
                  >
                    {item.desc}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 space-y-1.5 border-t border-border/60 px-3 py-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground transition-all hover:bg-accent/25 hover:text-foreground"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span>{theme === "dark" ? "Light theme" : "Dark theme"}</span>
          </button>

          {session ? (
            <>
              <Link
                href="/admin"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground transition-all hover:bg-accent/25 hover:text-foreground"
              >
                <Settings className="h-4 w-4" />
                <span>Research workspace</span>
              </Link>
              <button
                type="button"
                onClick={async () => {
                  try {
                    const result = await fetch("/api/auth/logout", { method: "POST" });
                    if (!result.ok) throw new Error();
                    setSession(null);
                    setSignOutError(false);
                    setSidebarOpen(false);
                    router.refresh();
                  } catch {
                    setSignOutError(true);
                  }
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-destructive transition-all hover:bg-destructive/10"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </button>
              {signOutError && (
                <p role="status" className="px-3 text-xs text-destructive">
                  Could not sign out. Try again.
                </p>
              )}
            </>
          ) : (
            <Link
              href="/login"
              onClick={() => setSidebarOpen(false)}
              className="flex w-full items-center gap-3 rounded-xl border border-border bg-background/60 px-3 py-2 text-sm font-medium text-foreground transition-all hover:bg-accent/30"
            >
              <LogIn className="h-4 w-4" />
              <span>Sign in to sync</span>
            </Link>
          )}
        </div>
      </aside>

      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur-md md:pl-64">
        <div className="flex h-16 items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-2.5 md:hidden">
            <button
              type="button"
              onClick={() => setSidebarOpen((o) => !o)}
              className="rounded-lg p-2 text-muted-foreground hover:bg-accent/30 hover:text-foreground"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/" className="flex items-center gap-2" aria-label="Orbitory home">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Orbit className="h-4 w-4" />
              </span>
              <span className="font-display text-sm font-semibold tracking-tight">Orbitory</span>
            </Link>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            {pathname !== "/" && (
              <Link
                href="/"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-muted-foreground transition hover:bg-accent/30 hover:text-foreground"
                aria-label="Back to Universe"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Universe</span>
              </Link>
            )}
          </div>

          <div className="hidden flex-1 justify-center px-4 md:flex">
            <form className="relative w-full max-w-xl" action="/explore" method="get">
              <Search aria-hidden className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                name="q"
                aria-label="Search the company directory"
                placeholder="Search companies, products, or industries…"
                className="w-full rounded-full border border-input bg-background/70 px-4 py-2 pl-10 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </form>
          </div>

          <div className="flex items-center gap-2">
            {session ? (
              <Link
                href="/saved"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition hover:bg-accent/30"
                aria-label="Open saved research"
              >
                <User className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{session.name || "Account"}</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-[0_0_24px_-8px_hsl(var(--signal)/0.6)] transition hover:brightness-110 sm:text-sm"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </header>

      <main
        className={cn(
          "min-w-0 px-4 pb-16 md:pl-[17.5rem] md:pr-6",
          isUniverse ? "pt-3 pb-4" : "pt-6",
        )}
      >
        {children}
      </main>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
