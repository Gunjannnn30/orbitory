"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { Input, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Badge, Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui";
import { Search, AlertCircle } from "lucide-react";
import { conversionRate, retentionRate, churnRate, customerAcquisitionCost, monthlyRecurringRevenue } from "@/lib/metrics";
import { METRIC_BY_SLUG, METRIC_LIBRARY } from "@/data/metric-library";
import { cn, humanizeSlug } from "@/lib/utils";

type CalcKind = "conversion" | "retention" | "churn" | "cac" | "mrr";
type MetricDef = {
  id: string;
  name: string;
  slug: string;
  category: string;
  definition: string | null;
  formula: string | null;
  unit: string | null;
  interpretation: string | null;
  limitations: string | null;
  source: "database" | "reference";
};

function enrichMetrics(dbMetrics: Array<Omit<MetricDef, "source">>): MetricDef[] {
  const bySlug = new Map<string, MetricDef>();

  for (const m of dbMetrics) {
    const ref = METRIC_BY_SLUG.get(m.slug);
    const looksLikeRawSlug = m.name === m.slug || (!m.name.includes(" ") && m.name.includes("-"));
    bySlug.set(m.slug, {
      id: m.id,
      slug: m.slug,
      name: ref && looksLikeRawSlug ? ref.name : m.name || humanizeSlug(m.slug),
      category: m.category && m.category !== "other" ? m.category : ref?.category ?? "general",
      definition: m.definition ?? ref?.definition ?? null,
      formula: m.formula ?? ref?.formula ?? null,
      unit: m.unit ?? ref?.unit ?? null,
      interpretation: m.interpretation ?? ref?.interpretation ?? null,
      limitations: m.limitations ?? ref?.limitations ?? null,
      source: "database",
    });
  }

  for (const ref of METRIC_LIBRARY) {
    if (!bySlug.has(ref.slug)) {
      bySlug.set(ref.slug, {
        id: `ref-${ref.slug}`,
        slug: ref.slug,
        name: ref.name,
        category: ref.category,
        definition: ref.definition,
        formula: ref.formula,
        unit: ref.unit,
        interpretation: ref.interpretation,
        limitations: ref.limitations,
        source: "reference",
      });
    }
  }

  return Array.from(bySlug.values()).sort((a, b) =>
    a.category.localeCompare(b.category) || a.name.localeCompare(b.name),
  );
}

const CALC_CONFIGS: Record<
  CalcKind,
  {
    title: string;
    desc: string;
    fields: Array<{ key: string; label: string; placeholder: string }>;
    formula: string;
    unitLabel: string;
  }
> = {
  conversion: {
    title: "Conversion rate",
    desc: "Share of eligible opportunities that complete the target action",
    fields: [
      { key: "conversions", label: "Successful conversions", placeholder: "e.g. 1,250" },
      { key: "opportunities", label: "Eligible opportunities", placeholder: "e.g. 10,000" },
    ],
    formula: "Conversion rate = conversions ÷ eligible opportunities × 100",
    unitLabel: "%",
  },
  retention: {
    title: "Retention rate",
    desc: "Share of an original cohort still active in a later period",
    fields: [
      { key: "retained", label: "Users retained in period", placeholder: "e.g. 7,500" },
      { key: "cohort", label: "Users in original cohort", placeholder: "e.g. 10,000" },
    ],
    formula: "Retention rate = retained ÷ original cohort × 100",
    unitLabel: "%",
  },
  churn: {
    title: "Churn rate",
    desc: "Share of starting users lost during the period",
    fields: [
      { key: "lost", label: "Users lost during period", placeholder: "e.g. 500" },
      { key: "start", label: "Users at start of period", placeholder: "e.g. 10,000" },
    ],
    formula: "Churn rate = lost ÷ users at start of period × 100",
    unitLabel: "%",
  },
  cac: {
    title: "Customer acquisition cost (CAC)",
    desc: "Average acquisition spend per new customer acquired",
    fields: [
      { key: "spend", label: "Acquisition expenditure (any currency)", placeholder: "e.g. 50,000" },
      { key: "customers", label: "New customers acquired", placeholder: "e.g. 1,000" },
    ],
    formula: "CAC = acquisition expenditure ÷ new customers",
    unitLabel: "per customer",
  },
  mrr: {
    title: "Monthly recurring revenue (MRR)",
    desc: "Total recurring subscription revenue normalized per month",
    fields: [
      { key: "mrr", label: "Eligible recurring revenue (any currency)", placeholder: "e.g. 125,000" },
    ],
    formula: "MRR = sum of eligible recurring revenue for the month",
    unitLabel: "per month",
  },
};

export default function MetricsLabPage() {
  const [metrics, setMetrics] = useState<MetricDef[]>(() => enrichMetrics([]));
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/metrics", { credentials: "include" });
        if (!res.ok) throw new Error("Failed to load metrics");
        const data = await res.json();
        if (mounted) setMetrics(enrichMetrics(Array.isArray(data.metrics) ? data.metrics : []));
      } catch {
        if (mounted) setMetrics(enrichMetrics([]));
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(metrics.map((m) => m.category))).sort()],
    [metrics],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return metrics.filter((m) => {
      const matchesCat = category === "all" || m.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        (m.definition ?? "").toLowerCase().includes(q) ||
        (m.formula ?? "").toLowerCase().includes(q)
      );
    });
  }, [metrics, query, category]);

  // Pre-select Conversion rate so calculator inputs are immediately usable.
  const [calc, setCalc] = useState<{
    kind: CalcKind;
    inputs: Record<string, string>;
    result: number | null;
    error: string | null;
  }>({ kind: "conversion", inputs: {}, result: null, error: null });

  const calculate = useCallback(() => {
    const num = (key: string) => {
      const text = (calc.inputs[key] ?? "").trim();
      return /^(?:[0-9]+(?:\.[0-9]+)?|[0-9]{1,3}(?:,[0-9]{3})+(?:\.[0-9]+)?)$/.test(text)
        ? Number(text.replaceAll(",", ""))
        : NaN;
    };
    const outcomes = {
      conversion: () => conversionRate(num("conversions"), num("opportunities")),
      retention: () => retentionRate(num("retained"), num("cohort")),
      churn: () => churnRate(num("lost"), num("start")),
      cac: () => customerAcquisitionCost(num("spend"), num("customers")),
      mrr: () => monthlyRecurringRevenue(num("mrr")),
    };
    const outcome = outcomes[calc.kind]();
    setCalc((old) => ({
      ...old,
      result: "kind" in outcome ? null : outcome.value,
      error: "kind" in outcome ? outcome.message : null,
    }));
  }, [calc]);

  const setInput = (k: string, v: string) => {
    setCalc((c) => ({ ...c, inputs: { ...c.inputs, [k]: v }, error: null }));
  };

  const activeConfig = CALC_CONFIGS[calc.kind];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Learn &amp; calculate
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">PM Metrics Lab</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Plain-English definitions, exact formulas, common pitfalls, and a calculator for everyday product metrics. Use it alongside real dossiers like{" "}
          <Link href="/companies/zerodha" className="font-medium text-primary underline underline-offset-4">
            Zerodha’s brokerage metric tree
          </Link>
          .
        </p>
      </div>

      <Tabs defaultValue="library">
        <TabsList className="grid w-full max-w-md grid-cols-2 border-none">
          <TabsTrigger value="library">Metric library ({metrics.length})</TabsTrigger>
          <TabsTrigger value="calculator">Calculator</TabsTrigger>
        </TabsList>

        <TabsContent value="library" className="mt-4 border-none">
          <div className="space-y-4 rounded-xl border border-border bg-card p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  aria-label="Search metrics"
                  placeholder="Search by metric name, formula, or category…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              {loading && (
                <span className="text-xs text-muted-foreground" role="status">
                  Syncing database metrics…
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter metrics by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition",
                    category === cat
                      ? "border-primary/40 bg-primary/15 text-primary"
                      : "border-border bg-background/50 text-muted-foreground hover:bg-accent/25 hover:text-foreground",
                  )}
                >
                  {cat === "all" ? "All categories" : humanizeSlug(cat)}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-xl border border-border/60 bg-background/40 p-8 text-center">
                <p className="font-medium">No metrics match your search</p>
                <p className="mt-1 text-sm text-muted-foreground">Try clearing your search text or selecting All categories.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("all");
                  }}
                  className="mt-3 text-sm font-medium text-primary underline"
                >
                  Reset metric filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {filtered.map((m) => (
                  <Card key={m.slug} className="flex flex-col p-4">
                    <div className="mb-1.5 flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                          {humanizeSlug(m.category)}
                        </p>
                        <h2 className="font-display text-base font-semibold">{m.name}</h2>
                      </div>
                      <Badge variant="muted">{m.unit ?? "value"}</Badge>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {m.definition ?? "Definition not yet recorded."}
                    </p>
                    {m.formula && (
                      <p className="mt-2.5 rounded-lg bg-muted/60 px-2.5 py-1.5 font-mono text-[11px] text-foreground">
                        {m.formula}
                      </p>
                    )}
                    {m.interpretation && (
                      <p className="mt-2 text-xs text-muted-foreground">
                        <strong className="text-foreground/90">Why it matters:</strong> {m.interpretation}
                      </p>
                    )}
                    {m.limitations && (
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        <strong className="text-foreground/90">Watch out for:</strong> {m.limitations}
                      </p>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="calculator" className="mt-4 border-none">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <h2 className="font-display text-lg font-semibold">Choose a metric</h2>
              <p className="text-sm text-muted-foreground">
                Pick a formula and enter your own numbers. Calculations run in your browser and use only the inputs you type.
              </p>
              <div className="space-y-2">
                {(Object.entries(CALC_CONFIGS) as Array<[CalcKind, (typeof CALC_CONFIGS)[CalcKind]]>).map(
                  ([kind, cfg]) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => setCalc({ kind, inputs: {}, result: null, error: null })}
                      className={cn(
                        "flex w-full flex-col items-start rounded-xl border p-3.5 text-left transition",
                        calc.kind === kind
                          ? "border-primary/50 bg-primary/10 text-foreground"
                          : "border-border bg-card text-muted-foreground hover:bg-accent/20 hover:text-foreground",
                      )}
                    >
                      <span className="text-sm font-semibold">{cfg.title}</span>
                      <span className="mt-0.5 text-xs text-muted-foreground">{cfg.desc}</span>
                    </button>
                  ),
                )}
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>{activeConfig.title}</CardTitle>
                <CardDescription>{activeConfig.desc}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeConfig.fields.map((f) => (
                  <div key={f.key}>
                    <label htmlFor={`calc-${f.key}`} className="mb-1 block text-xs font-medium text-muted-foreground">
                      {f.label}
                    </label>
                    <Input
                      id={`calc-${f.key}`}
                      inputMode="decimal"
                      value={calc.inputs[f.key] ?? ""}
                      onChange={(e) => setInput(f.key, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") calculate();
                      }}
                      placeholder={f.placeholder}
                    />
                  </div>
                ))}
                <Button type="button" onClick={calculate} variant="primary" className="w-full">
                  Calculate
                </Button>
                {calc.error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{calc.error}</span>
                  </div>
                )}
                {calc.result !== null && (
                  <div
                    role="status"
                    className="rounded-lg border border-primary/30 bg-primary/10 p-4"
                  >
                    <div className="text-xs font-medium text-primary">Result</div>
                    <div className="mt-0.5 font-mono text-2xl font-semibold text-foreground">
                      {calc.kind === "conversion" || calc.kind === "retention" || calc.kind === "churn"
                        ? `${calc.result.toFixed(2)}%`
                        : `${calc.result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${activeConfig.unitLabel}`}
                    </div>
                  </div>
                )}
                <p className="rounded-lg bg-muted/60 px-3 py-2 font-mono text-[11px] text-muted-foreground">
                  {activeConfig.formula}
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-3 font-display text-lg font-semibold">How to read metric labels</h2>
        <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1">
            <Badge variant="success">Reported</Badge>
            <p className="text-xs text-muted-foreground">Stated directly in a cited public source.</p>
          </div>
          <div className="space-y-1">
            <Badge variant="muted">Calculated</Badge>
            <p className="text-xs text-muted-foreground">Derived using a formula from reported inputs.</p>
          </div>
          <div className="space-y-1">
            <Badge variant="warn">Estimated</Badge>
            <p className="text-xs text-muted-foreground">Inferred with a stated basis; not disclosed directly.</p>
          </div>
          <div className="space-y-1">
            <Badge variant="ghost">Illustrative</Badge>
            <p className="text-xs text-muted-foreground">Example numbers only — not company performance.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
