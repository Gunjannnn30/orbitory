import { reviewedProfile, statusWhere } from "@/data/reviewed-profiles";
import { BusinessModel, CompanyStatus, ResearchStatus, type Prisma } from "@prisma/client";
import { zerodha } from "@/data/zerodha-research";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui";
import { Input } from "@/components/ui";
import { Badge } from "@/components/ui";
import { Card } from "@/components/ui";
import { Search, Compass, List, ChevronRight } from "lucide-react";
import Link from "next/link";

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const get = (name: string) => typeof params[name] === "string" ? params[name].slice(0,200) : "";
  const q = get("q").trim();
  const industry = get("industry"), niche = get("niche"), status = get("status"), researchStatus = get("researchStatus"), region = get("region"), business = get("business"), sort = get("sort");
  const page = Math.min(500, Math.max(1, Number.parseInt(get("page"), 10) || 1));
  const where: Prisma.CompanyWhereInput = {};
  if (q) {
    const match = { contains: q, mode: "insensitive" } as const;
    where.OR = [{name:match}, {shortDescription:match}, {description:match}, {headquarters:match},
      {products:{some:{name:match}}}, {founders:{some:{founder:{name:match}}}}, {industries:{some:{industry:{name:match}}}},
      {niches:{some:{niche:{name:match}}}}, {metrics:{some:{metricDefinition:{name:match}}}}, {strategicDecisions:{some:{title:match}}}];
  }
  if (industry) where.industries = { some: { industry: { slug: industry } } };
  if (niche) where.niches = { some: { niche: { slug: niche } } };
  if (Object.hasOwn(CompanyStatus,status)) where.AND = [statusWhere(CompanyStatus[status as keyof typeof CompanyStatus])];
  if (Object.hasOwn(ResearchStatus,researchStatus)) where.researchStatus = ResearchStatus[researchStatus as keyof typeof ResearchStatus];
  if (Object.hasOwn(BusinessModel,business)) where.businessModel = BusinessModel[business as keyof typeof BusinessModel];
  if (region) where.headquarters = {contains:region, mode:"insensitive"};
  const order: Prisma.CompanyOrderByWithRelationInput = sort === "updated" ? { updatedAt:"desc" } : sort === "founded" ? {foundedAt:{sort:"asc",nulls:"last"}} : {name:"asc"};
  const href = (i: number) => `/explore?${new URLSearchParams(Object.entries({q,industry,niche,status,researchStatus,region,business,sort,page:String(i)}).filter(([,v])=>v))}`;

  const [companies, total, industries, niches] = await Promise.all([
    prisma.company.findMany({
      where,
      orderBy: [order,{slug:"asc"}],
      skip: (page-1)*20,
      take: 20,
      include: {
        industries: { include: { industry: true } },
        niches: { include: { niche: true } },
        _count: { select: { products: true, timelineEvents: true, metrics: true, claims: true } },
      },
    }),
    prisma.company.count({ where }),
    prisma.industry.findMany({ orderBy: { name: "asc" } }),
    prisma.niche.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-2xl font-semibold">Explore</h1>
          <p className="text-muted-foreground">Search and filter the company directory.</p>
        </div>
      </div>

      {/* Search + filters (server-rendered form) */}
      <form action="" method="GET" className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              name="q" aria-label="Search companies"
              placeholder="Search companies, industries, metrics…"
              defaultValue={q}
              className="pl-10"
            />
          </div>
          <div>
            <label className="block text-xs text-muted-foreground mb-1">Industry</label>
            <select aria-label="Industry" name="industry" defaultValue={industry || undefined} className="w-full rounded-lg border border-input bg-input/40 px-3 py-2 text-sm">
              <option value="">All industries</option>
              {industries.map((i) => (
                <option key={i.id} value={i.slug}>
                  {i.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-muted-foreground mb-1">Status</label>
            <select aria-label="Status" name="status" defaultValue={status || undefined} className="w-full rounded-lg border border-input bg-input/40 px-3 py-2 text-sm">
              <option value="">Any status</option>
              <option value="ACTIVE">Active</option>
              <option value="ACQUIRED">Acquired</option>
              <option value="CLOSED">Closed</option>
              <option value="IPO">IPO</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-muted-foreground mb-1">Research status</label>
            <select aria-label="Research status" name="researchStatus" defaultValue={researchStatus || undefined} className="w-full rounded-lg border border-input bg-input/40 px-3 py-2 text-sm">
              <option value="">Any</option>
              <option value="RESEARCHED">Researched</option>
              <option value="PARTIAL">Partial</option>
              <option value="UNRESEARCHED">Unresearched</option>
            </select>
          </div>
          <label className="block text-xs text-muted-foreground">Market<select name="niche" defaultValue={niche} className="mt-1 block w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"><option value="">All markets</option>{niches.map(n=><option key={n.id} value={n.slug}>{n.name}</option>)}</select></label>
          <label className="block text-xs text-muted-foreground">Region<Input name="region" className="mt-1" defaultValue={region} placeholder="e.g. India" /></label>
          <label className="block text-xs text-muted-foreground">Business model<select name="business" defaultValue={business} className="mt-1 block w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"><option value="">All models</option>{Object.values(BusinessModel).map(n=><option key={n}>{n}</option>)}</select></label>
          <label className="block text-xs text-muted-foreground">Sort by<select name="sort" defaultValue={sort} className="mt-1 block w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"><option value="">Name</option><option value="founded">Founding date</option><option value="updated">Last updated</option></select></label>
        </div>
        <div className="flex items-end gap-2">
          <Button type="submit">Apply filters</Button>
          <Link href="/" className="rounded-lg border border-input bg-input/40 px-3 py-2 text-sm text-foreground hover:bg-accent/30 transition inline-flex items-center gap-2">
            <Compass className="h-3.5 w-3.5 mr-1" /> Universe map
          </Link>
        </div>
      </form>

      {/* Results */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          {total} result{total !== 1 ? "s" : ""}
        </div>
      </div>
      <div className="space-y-3">
        {companies.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-12 text-center">
            <List className="h-10 w-10 mx-auto text-muted-foreground" />
            <h3 className="mt-4 font-medium">No companies match your filters</h3>
            <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search or filters.</p>
          </div>
        ) : (
          companies.map(reviewedProfile).map((c) => (
            <Card key={c.id} className="p-4 hover:bg-accent/20 transition group">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant={c.researchStatus === "RESEARCHED" ? "success" : c.researchStatus === "PARTIAL" ? "warn" : "muted"}>
                    {c.researchStatus}
                  </Badge>
                  <Badge variant="ghost">{c.companyStatus}</Badge>
                </div>
                <Link href={`/companies/${c.slug}`} className="ml-auto">
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition" />
                </Link>
              </div>
              <Link href={`/companies/${c.slug}`} className="hover:text-primary transition">
                <h3 className="font-medium">{c.name}</h3>
              </Link>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{c.slug === "zerodha" ? zerodha.summary : c.shortDescription}</p>
              <div className="mt-2 flex flex-wrap gap-1 text-xs text-muted-foreground">
                {c.industries.map((i) => (
                  <span key={i.industry.slug} className="truncate">
                    {i.industry.name}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
                {c.headquarters && <span>{c.headquarters}</span>}
                <span className="h-1 w-1 rounded-full bg-muted-foreground/30 mx-1" />
                {c.foundedAt && <span>{String(c.foundedAt).slice(0, 4)}</span>}
              </div>
            </Card>
          ))
        )}
      </div>

      <nav className="flex flex-wrap gap-4 text-sm" aria-label="Directory pages">
        {page > 1 && <Link className="text-primary underline" href={href(page-1)}>Previous page</Link>}
        {total > page*20 && <Link className="text-primary underline" href={href(page+1)}>Next page</Link>}
      </nav>
    </div>
  );
}
