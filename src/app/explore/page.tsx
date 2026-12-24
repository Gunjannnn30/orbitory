import { reviewedProfile, statusWhere } from "@/data/reviewed-profiles";
import { BusinessModel, CompanyStatus, ResearchStatus, type Prisma } from "@prisma/client";
import { zerodha } from "@/data/zerodha-research";
import { prisma } from "@/lib/prisma";
import { formatYear, humanizeEnum, pluralize } from "@/lib/utils";
import { Button, Input, Badge, Card } from "@/components/ui";
import { Search, Compass, List, ChevronRight, X } from "lucide-react";
import Link from "next/link";

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const get = (name: string) => (typeof params[name] === "string" ? params[name].slice(0, 200) : "");
  const q = get("q").trim();
  const industry = get("industry");
  const niche = get("niche");
  const status = get("status");
  const researchStatus = get("researchStatus");
  const region = get("region");
  const business = get("business");
  const sort = get("sort");
  const page = Math.min(500, Math.max(1, Number.parseInt(get("page"), 10) || 1));

  const hasActiveFilters = Boolean(q || industry || niche || status || researchStatus || region || business || sort);

  const where: Prisma.CompanyWhereInput = {};
  if (q) {
    const match = { contains: q, mode: "insensitive" } as const;
    where.OR = [
      { name: match },
      { shortDescription: match },
      { description: match },
      { headquarters: match },
      { products: { some: { name: match } } },
      { founders: { some: { founder: { name: match } } } },
      { industries: { some: { industry: { name: match } } } },
      { niches: { some: { niche: { name: match } } } },
      { metrics: { some: { metricDefinition: { name: match } } } },
      { strategicDecisions: { some: { title: match } } },
    ];
  }
  if (industry) where.industries = { some: { industry: { slug: industry } } };
  if (niche) where.niches = { some: { niche: { slug: niche } } };
  if (Object.hasOwn(CompanyStatus, status)) {
    where.AND = [statusWhere(CompanyStatus[status as keyof typeof CompanyStatus])];
  }
  if (Object.hasOwn(ResearchStatus, researchStatus)) {
    where.researchStatus = ResearchStatus[researchStatus as keyof typeof ResearchStatus];
  }
  if (Object.hasOwn(BusinessModel, business)) {
    where.businessModel = BusinessModel[business as keyof typeof BusinessModel];
  }
  if (region) where.headquarters = { contains: region, mode: "insensitive" };

  const order: Prisma.CompanyOrderByWithRelationInput =
    sort === "updated"
      ? { updatedAt: "desc" }
      : sort === "founded"
        ? { foundedAt: { sort: "asc", nulls: "last" } }
        : { name: "asc" };

  const href = (i: number) =>
    `/explore?${new URLSearchParams(
      Object.entries({ q, industry, niche, status, researchStatus, region, business, sort, page: String(i) }).filter(
        ([, v]) => v,
      ),
    )}`;

  const [companies, total, researchedCount, industries, niches] = await Promise.all([
    prisma.company.findMany({
      where,
      orderBy: [order, { slug: "asc" }],
      skip: (page - 1) * 20,
      take: 20,
      include: {
        industries: { include: { industry: true } },
        niches: { include: { niche: true } },
        _count: { select: { products: true, timelineEvents: true, metrics: true, claims: true } },
      },
    }),
    prisma.company.count({ where }),
    prisma.company.count({ where: { researchStatus: "RESEARCHED" } }),
    prisma.industry.findMany({ orderBy: { name: "asc" } }),
    prisma.niche.findMany({ orderBy: { name: "asc" } }),
  ]);

  const startIndex = total === 0 ? 0 : (page - 1) * 20 + 1;
  const endIndex = Math.min(total, page * 20);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Company directory
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Explore companies</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Search and filter every company in Orbitory by industry, market, business model, or research depth.{" "}
          <span className="text-foreground/90">
            {researchedCount} deep dossiers
          </span>{" "}
          carry full product and metric research; the rest are labeled{" "}
          <span className="text-foreground/90">Partial</span> with source-linked field notes and honest gaps.
        </p>
      </div>

      {/* Search + filters (server-rendered form) */}
      <form action="/explore" method="GET" className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative sm:col-span-2">
            <label htmlFor="explore-q" className="mb-1 block text-xs font-medium text-muted-foreground">
              Search
            </label>
            <div className="relative">
              <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="explore-q"
                name="q"
                placeholder="Company, product, founder, or industry…"
                defaultValue={q}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label htmlFor="explore-industry" className="mb-1 block text-xs font-medium text-muted-foreground">
              Industry
            </label>
            <select id="explore-industry" name="industry" defaultValue={industry} className="ui-select">
              <option value="">All industries</option>
              {industries.map((i) => (
                <option key={i.id} value={i.slug}>
                  {i.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="explore-niche" className="mb-1 block text-xs font-medium text-muted-foreground">
              Market / Niche
            </label>
            <select id="explore-niche" name="niche" defaultValue={niche} className="ui-select">
              <option value="">All markets</option>
              {niches.map((n) => (
                <option key={n.id} value={n.slug}>
                  {n.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="explore-status" className="mb-1 block text-xs font-medium text-muted-foreground">
              Company status
            </label>
            <select id="explore-status" name="status" defaultValue={status} className="ui-select">
              <option value="">Any status</option>
              <option value="ACTIVE">Active</option>
              <option value="ACQUIRED">Acquired</option>
              <option value="CLOSED">Closed</option>
              <option value="IPO">IPO</option>
            </select>
          </div>

          <div>
            <label htmlFor="explore-research" className="mb-1 block text-xs font-medium text-muted-foreground">
              Research depth
            </label>
            <select id="explore-research" name="researchStatus" defaultValue={researchStatus} className="ui-select">
              <option value="">Any depth</option>
              <option value="RESEARCHED">Researched (deep dossier)</option>
              <option value="PARTIAL">Partial (field note)</option>
              <option value="UNRESEARCHED">Unresearched</option>
            </select>
          </div>

          <div>
            <label htmlFor="explore-business" className="mb-1 block text-xs font-medium text-muted-foreground">
              Business model
            </label>
            <select id="explore-business" name="business" defaultValue={business} className="ui-select">
              <option value="">All models</option>
              {Object.values(BusinessModel).map((m) => (
                <option key={m} value={m}>
                  {humanizeEnum(m)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="explore-region" className="mb-1 block text-xs font-medium text-muted-foreground">
              Headquarters / Region
            </label>
            <Input id="explore-region" name="region" defaultValue={region} placeholder="e.g. India, US" />
          </div>

          <div>
            <label htmlFor="explore-sort" className="mb-1 block text-xs font-medium text-muted-foreground">
              Sort by
            </label>
            <select id="explore-sort" name="sort" defaultValue={sort} className="ui-select">
              <option value="">Name (A–Z)</option>
              <option value="founded">Founding year (oldest first)</option>
              <option value="updated">Recently updated</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="submit" variant="primary">
            Apply filters
          </Button>
          {hasActiveFilters && (
            <Link
              href="/explore"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-transparent px-3 py-2 text-sm text-muted-foreground transition hover:bg-accent/25 hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" /> Clear filters
            </Link>
          )}
          <Link
            href="/"
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-border bg-background/60 px-3 py-2 text-sm text-foreground transition hover:bg-accent/25"
          >
            <Compass className="h-3.5 w-3.5 text-muted-foreground" /> Open 3D map
          </Link>
        </div>
      </form>

      {/* Results header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>
          {total === 0
            ? "0 results"
            : `Showing ${startIndex}–${endIndex} of ${pluralize(total, "company", "companies")}`}
        </span>
        {!researchStatus && total > 0 && (
          <Link href="/explore?researchStatus=RESEARCHED" className="text-primary hover:underline">
            Show deep dossiers only ({researchedCount})
          </Link>
        )}
      </div>

      {/* Results list */}
      <div className="space-y-3">
        {companies.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-12 text-center">
            <List className="mx-auto h-10 w-10 text-muted-foreground" />
            <h2 className="mt-4 font-medium">No companies match your filters</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Try loosening a filter or clearing your search to browse all companies.
            </p>
            {hasActiveFilters && (
              <Link
                href="/explore"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:brightness-110"
              >
                Reset filters
              </Link>
            )}
          </div>
        ) : (
          companies.map(reviewedProfile).map((c) => {
            const year = formatYear(c.foundedAt);
            return (
              <Card key={c.id} className="group p-4 transition hover:border-primary/40 hover:bg-accent/15">
                <div className="flex items-start justify-between gap-3">
                  <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    <Badge
                      variant={
                        c.researchStatus === "RESEARCHED"
                          ? "success"
                          : c.researchStatus === "PARTIAL"
                            ? "warn"
                            : "muted"
                      }
                    >
                      {humanizeEnum(c.researchStatus)}
                    </Badge>
                    <Badge variant="ghost">{humanizeEnum(c.companyStatus)}</Badge>
                    <Badge variant="muted">{humanizeEnum(c.businessModel)}</Badge>
                  </div>
                  <Link href={`/companies/${c.slug}`} className="ml-auto shrink-0" aria-label={`Open ${c.name} dossier`}>
                    <ChevronRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                </div>
                <Link href={`/companies/${c.slug}`} className="block transition hover:text-primary">
                  <h2 className="font-display text-lg font-semibold">{c.name}</h2>
                </Link>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {c.slug === "zerodha" ? zerodha.summary : c.shortDescription ?? c.description}
                </p>
                {c.industries.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 text-xs text-muted-foreground">
                    {c.industries.map((i) => (
                      <span key={i.industry.slug} className="rounded-md bg-muted/60 px-2 py-0.5">
                        {i.industry.name}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  {c.headquarters && <span>{c.headquarters}</span>}
                  {year && <span>Founded {year}</span>}
                  {(c._count.products > 0 || c._count.metrics > 0 || c._count.timelineEvents > 0) && (
                    <span className="text-muted-foreground/80">
                      {[
                        c._count.products > 0 ? pluralize(c._count.products, "product") : null,
                        c._count.timelineEvents > 0 ? pluralize(c._count.timelineEvents, "milestone") : null,
                        c._count.metrics > 0 ? pluralize(c._count.metrics, "metric") : null,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  )}
                </div>
              </Card>
            );
          })
        )}
      </div>

      {total > 20 && (
        <nav className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-4 text-sm" aria-label="Directory pages">
          <span className="text-muted-foreground">
            Page {page} of {Math.ceil(total / 20)}
          </span>
          <div className="flex gap-3">
            {page > 1 && (
              <Link className="rounded-lg border border-border px-3 py-1.5 text-primary hover:bg-accent/25" href={href(page - 1)}>
                Previous page
              </Link>
            )}
            {total > page * 20 && (
              <Link className="rounded-lg border border-border px-3 py-1.5 text-primary hover:bg-accent/25" href={href(page + 1)}>
                Next page
              </Link>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
