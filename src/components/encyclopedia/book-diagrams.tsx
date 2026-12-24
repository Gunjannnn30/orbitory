"use client";

import type { CompanyBook, GrowthSeries } from "@/content/types";
import { ArrowRight } from "lucide-react";

/**
 * Orbitory-created original marketplace flow diagram (Customer / Platform / Merchant / Courier).
 */
export function MarketplaceFlowDiagram({
  flow,
  accentColor,
}: {
  flow: CompanyBook["flowDiagram"];
  accentColor: string;
}) {
  return (
    <figure className="my-8 rounded-2xl border border-white/12 bg-[#0a0e19] p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-200/90">
            Orbitory-created diagram
          </p>
          <h3 className="font-display mt-1 text-xl font-semibold text-[#faf6ee]">
            {flow.title}
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {flow.nodes.map((node, idx) => (
          <div
            key={node.role}
            className="relative flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-4"
          >
            <div className="mb-2 flex items-center justify-between">
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: idx === 1 ? accentColor : "#e2e8f0" }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: idx === 1 ? accentColor : "#94a3b8" }}
                  aria-hidden
                />
                {node.role}
              </span>
              {idx < flow.nodes.length - 1 && (
                <ArrowRight
                  className="hidden h-3.5 w-3.5 text-slate-500 lg:block"
                  aria-hidden
                />
              )}
            </div>
            <p className="mb-3 text-xs leading-relaxed text-slate-300">{node.summary}</p>
            <ul className="mt-auto space-y-1.5 border-t border-white/10 pt-2.5 text-[11px] leading-snug text-slate-400">
              {node.steps.map((step) => (
                <li key={step} className="flex gap-1.5">
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-slate-500" aria-hidden />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <figcaption className="mt-4 text-xs text-slate-400">{flow.caption}</figcaption>
    </figure>
  );
}

/**
 * Orbitory-created original money flow diagram showing who pays whom.
 */
export function MoneyFlowDiagram({
  moneyFlow,
  accentColor,
}: {
  moneyFlow: CompanyBook["moneyFlow"];
  accentColor: string;
}) {
  return (
    <figure className="my-8 rounded-2xl border border-white/12 bg-[#0a0e19] p-5 sm:p-6">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-200/90">
        Orbitory-created diagram · Economics
      </p>
      <h3 className="font-display mt-1 text-xl font-semibold text-[#faf6ee]">
        {moneyFlow.title}
      </h3>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {moneyFlow.steps.map((step, i) => (
          <div
            key={step.actor}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-base font-semibold text-[#faf6ee]">
                {i + 1}. {step.actor}
              </span>
              <span
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em]"
                style={{ color: i === 1 ? accentColor : "#cbd5e1" }}
              >
                {step.action}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{step.detail}</p>
          </div>
        ))}
      </div>

      <p className="mt-4 rounded-xl border border-amber-200/20 bg-amber-100/5 p-3.5 text-xs leading-relaxed text-amber-100/90">
        {moneyFlow.definitionsNote}
      </p>
      <figcaption className="mt-3 text-xs text-slate-400">{moneyFlow.caption}</figcaption>
    </figure>
  );
}

/**
 * Comparable public growth bar chart — zero-based scale, explicit currency & periods,
 * no interpolation or mixed definitions.
 */
export function GrowthChart({
  series,
  accentColor,
}: {
  series: GrowthSeries;
  accentColor: string;
}) {
  const maxVal = Math.max(
    ...series.primaryPoints.map((p) => p.value),
    ...(series.secondaryPoints?.map((p) => p.value) ?? [0]),
    1,
  );
  // Add modest headroom so labels stay crisp above tallest bar.
  const scaleMax = maxVal * 1.15;

  const formatNum = (val: number) => {
    if (val >= 1000) return val.toLocaleString("en-US", { maximumFractionDigits: 0 });
    if (Number.isInteger(val)) return String(val);
    return val.toFixed(2);
  };

  return (
    <figure className="my-8 rounded-2xl border border-white/12 bg-[#0a0e19] p-5 sm:p-6">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-200/90">
        Disclosed public data · Orbitory-created chart
      </p>
      <h3 className="font-display mt-1 text-xl font-semibold text-[#faf6ee]">
        {series.title}
      </h3>
      <p className="mt-1 text-xs text-slate-400">{series.subtitle}</p>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
        <span className="inline-flex items-center gap-2 text-slate-200">
          <span
            className="h-2.5 w-2.5 rounded-sm"
            style={{ backgroundColor: accentColor }}
            aria-hidden
          />
          {series.primaryLabel}
        </span>
        {series.secondaryLabel && (
          <span className="inline-flex items-center gap-2 text-slate-200">
            <span className="h-2.5 w-2.5 rounded-sm bg-slate-300" aria-hidden />
            {series.secondaryLabel}
          </span>
        )}
      </div>

      {/* Zero-based responsive HTML/SVG bars */}
      <div className="mt-6 space-y-5" role="img" aria-label={`${series.title}. ${series.subtitle}`}>
        {series.primaryPoints.map((pt, i) => {
          const sec = series.secondaryPoints?.[i];
          const primaryPct = Math.max(2, (pt.value / scaleMax) * 100);
          const secPct = sec ? Math.max(2, (sec.value / scaleMax) * 100) : 0;

          return (
            <div key={pt.period} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-semibold text-[#faf6ee]">{pt.period}</span>
                <div className="flex flex-wrap gap-3 tabular-nums">
                  <span style={{ color: accentColor }} className="font-medium">
                    {formatNum(pt.value)} {series.currency}
                  </span>
                  {sec && (
                    <span className="text-slate-300">
                      {formatNum(sec.value)} {series.currency}
                    </span>
                  )}
                </div>
              </div>
              <div className="space-y-1">
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${primaryPct}%`, backgroundColor: accentColor }}
                  />
                </div>
                {sec && (
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-slate-300/90 transition-all"
                      style={{ width: `${secPct}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-[11px] text-slate-400">
        Scale starts at zero. {series.periodNote}
      </p>
      <p className="mt-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs leading-relaxed text-slate-300">
        {series.caveat}
      </p>
      <figcaption className="mt-2.5 text-[11px] text-slate-500">
        Source: {series.sourceNote}
      </figcaption>
    </figure>
  );
}
