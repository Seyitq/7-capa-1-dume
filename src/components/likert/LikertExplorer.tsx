"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownWideNarrow, ArrowUpRight, BarChart3, Radar as RadarIcon, TrendingDown } from "lucide-react";
import { likertData } from "@/lib/data";
import { formatTrDecimal, getLikertTierMeta } from "@/lib/utils";
import type { LikertDimension } from "@/lib/types";

const DIST_COLORS: Record<string, { label: string; color: string }> = {
  "1": { label: "1 · Kesinlikle Katılmıyorum", color: "#B84220" },
  "2": { label: "2 · Katılmıyorum", color: "#D97C54" },
  "3": { label: "3 · Kararsızım", color: "#D9B15E" },
  "4": { label: "4 · Katılıyorum", color: "#4DA39C" },
  "5": { label: "5 · Kesinlikle Katılıyorum", color: "#1E625D" },
};

export function LikertExplorer() {
  const [selectedId, setSelectedId] = useState<number>(2); // Start on lowest (Karar Alma: 2.45)
  const [viewMode, setViewMode] = useState<"bar" | "radar">("bar");
  const [sortMode, setSortMode] = useState<"order" | "asc">("asc");

  const dimensions = likertData.dimensions;

  const sortedDimensions = useMemo(() => {
    const copy = [...dimensions];
    if (sortMode === "asc") {
      copy.sort((a, b) => a.average - b.average);
    } else {
      copy.sort((a, b) => a.id - b.id);
    }
    return copy;
  }, [dimensions, sortMode]);

  const barChartData = useMemo(
    () =>
      sortedDimensions.map((d) => ({
        id: d.id,
        shortLabel: `${d.id}. ${d.title.length > 26 ? d.title.slice(0, 26) + "…" : d.title}`,
        fullTitle: d.fullTitle,
        average: d.average,
        level: d.level,
        color: getLikertTierMeta(d.average).color,
      })),
    [sortedDimensions]
  );

  const radarChartData = useMemo(
    () =>
      dimensions.map((d) => ({
        id: d.id,
        label: `B${d.id}`,
        fullTitle: d.fullTitle,
        average: d.average,
      })),
    [dimensions]
  );

  const selected: LikertDimension =
    dimensions.find((d) => d.id === selectedId) ?? dimensions[0];
  const selectedMeta = getLikertTierMeta(selected.average);

  // Compute global extreme items
  const allItems = useMemo(
    () => dimensions.flatMap((d) => d.items.map((it) => ({ ...it, dimTitle: d.fullTitle, dimId: d.id }))),
    [dimensions]
  );
  const highestGlobal = useMemo(
    () => allItems.reduce((a, b) => (b.mean > a.mean ? b : a), allItems[0]),
    [allItems]
  );
  const lowestGlobal = useMemo(
    () => allItems.reduce((a, b) => (b.mean < a.mean ? b : a), allItems[0]),
    [allItems]
  );
  const highestDim = useMemo(
    () => dimensions.reduce((a, b) => (b.average > a.average ? b : a), dimensions[0]),
    [dimensions]
  );
  const lowestDim = useMemo(
    () => dimensions.reduce((a, b) => (b.average < a.average ? b : a), dimensions[0]),
    [dimensions]
  );

  return (
    <div className="space-y-8">
      {/* Top KPI Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl border border-linen-border bg-surface p-5 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Genel Ortalama
          </p>
          <p className="mt-1.5 font-mono text-3xl font-bold text-pine tabular-nums">
            {formatTrDecimal(likertData.overallAverage)}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            15 boyut · 74 madde (N=20)
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSelectedId(highestDim.id)}
          className="text-left rounded-2xl border border-turquoise/30 bg-turquoise/5 p-5 shadow-sm hover:border-turquoise transition-colors"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-turquoise">
            En Yüksek Boyut
          </p>
          <p className="mt-1.5 font-mono text-3xl font-bold text-turquoise tabular-nums">
            {formatTrDecimal(highestDim.average)}
          </p>
          <p className="mt-1 text-xs font-medium text-pine truncate">
            {highestDim.fullTitle}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setSelectedId(lowestDim.id)}
          className="text-left rounded-2xl border border-terracotta/30 bg-terracotta/5 p-5 shadow-sm hover:border-terracotta transition-colors"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
            En Düşük Boyut
          </p>
          <p className="mt-1.5 font-mono text-3xl font-bold text-terracotta tabular-nums">
            {formatTrDecimal(lowestDim.average)}
          </p>
          <p className="mt-1 text-xs font-medium text-pine truncate">
            {lowestDim.fullTitle}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setSelectedId(highestGlobal.dimId)}
          className="text-left rounded-2xl border border-linen-border bg-surface p-5 shadow-sm hover:border-turquoise transition-colors"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            En Yüksek Madde
          </p>
          <p className="mt-1.5 font-mono text-3xl font-bold text-turquoise tabular-nums">
            {formatTrDecimal(highestGlobal.mean)}
          </p>
          <p className="mt-1 text-xs font-mono text-ink-muted">
            Madde {highestGlobal.id} · Göç/Ekonomi
          </p>
        </button>

        <button
          type="button"
          onClick={() => setSelectedId(lowestGlobal.dimId)}
          className="text-left rounded-2xl border border-linen-border bg-surface p-5 shadow-sm hover:border-terracotta transition-colors"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            En Düşük Madde
          </p>
          <p className="mt-1.5 font-mono text-3xl font-bold text-terracotta tabular-nums">
            {formatTrDecimal(lowestGlobal.mean)}
          </p>
          <p className="mt-1 text-xs font-mono text-ink-muted">
            Madde {lowestGlobal.id} · 12 Saat+ Hasat
          </p>
        </button>
      </div>

      {/* Tier legend + Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-linen-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-terracotta" />
            <span>1,00–2,59 (Düşük / Engel)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-melon" />
            <span>2,60–3,39 (Orta / Kararsız)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-turquoise" />
            <span>3,40–5,00 (Yüksek / Güçlü)</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {viewMode === "bar" && (
            <button
              type="button"
              onClick={() => setSortMode((s) => (s === "asc" ? "order" : "asc"))}
              className="inline-flex items-center gap-1.5 rounded-full border border-linen-border bg-linen px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-pine transition-colors"
            >
              <ArrowDownWideNarrow className="h-3.5 w-3.5" />
              {sortMode === "asc" ? "Sıralı (Düşük→Yüksek)" : "Boyut No (1–15)"}
            </button>
          )}

          <div className="inline-flex rounded-full border border-linen-border bg-linen p-1">
            <button
              type="button"
              onClick={() => setViewMode("bar")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                viewMode === "bar"
                  ? "bg-pine text-linen shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              Yatay Bar
            </button>
            <button
              type="button"
              onClick={() => setViewMode("radar")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                viewMode === "radar"
                  ? "bg-pine text-linen shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <RadarIcon className="h-3.5 w-3.5" />
              Radar Grafik
            </button>
          </div>
        </div>
      </div>

      {/* Main Split View: Chart + Detail Panel */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: 15-Dimension Chart */}
        <div className="lg:col-span-6 rounded-3xl border border-linen-border bg-surface p-6 shadow-editorial">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-pine">
              15 Boyut Karşılaştırması
            </h2>
            <span className="text-xs text-ink-muted">
              Bir boyuta tıklayın
            </span>
          </div>

          {viewMode === "bar" ? (
            <div className="h-[540px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={barChartData}
                  layout="vertical"
                  margin={{ top: 4, right: 28, left: 4, bottom: 4 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#E5E0D5"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    domain={[0, 5]}
                    ticks={[1, 2, 3, 4, 5]}
                    tick={{ fill: "#53615B", fontSize: 11, fontFamily: "var(--font-mono)" }}
                    axisLine={{ stroke: "#E5E0D5" }}
                  />
                  <YAxis
                    type="category"
                    dataKey="shortLabel"
                    width={175}
                    tick={{ fill: "#16211D", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <ReferenceLine
                    x={likertData.overallAverage}
                    stroke="#13221C"
                    strokeDasharray="4 4"
                    strokeOpacity={0.6}
                  />
                  <Tooltip
                    formatter={(val, _n, item) => [
                      `${formatTrDecimal(Number(val))} / 5,00 (${item.payload.level})`,
                      item.payload.fullTitle,
                    ]}
                    contentStyle={{
                      borderRadius: "14px",
                      border: "1px solid #E5E0D5",
                      background: "#FFFFFF",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="average"
                    radius={[0, 6, 6, 0]}
                    barSize={22}
                    onClick={(entry) => {
                      if (entry?.id) setSelectedId(Number(entry.id));
                    }}
                  >
                    {barChartData.map((entry) => (
                      <Cell
                        key={entry.id}
                        fill={entry.color}
                        opacity={entry.id === selectedId ? 1 : 0.65}
                        stroke={entry.id === selectedId ? "#13221C" : "none"}
                        strokeWidth={entry.id === selectedId ? 1.5 : 0}
                        style={{ cursor: "pointer" }}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarChartData} outerRadius="74%">
                    <PolarGrid stroke="#E5E0D5" />
                    <PolarAngleAxis
                      dataKey="label"
                      tick={{ fill: "#16211D", fontSize: 11, fontFamily: "var(--font-mono)" }}
                    />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 5]}
                      tick={{ fill: "#53615B", fontSize: 10 }}
                    />
                    <Tooltip
                      formatter={(val, _n, item) => [
                        `${formatTrDecimal(Number(val))} / 5,00`,
                        item.payload.fullTitle,
                      ]}
                      contentStyle={{
                        borderRadius: "14px",
                        border: "1px solid #E5E0D5",
                        background: "#FFFFFF",
                        fontSize: "12px",
                      }}
                    />
                    <Radar
                      name="Boyut Ortalaması"
                      dataKey="average"
                      stroke="#2A7B76"
                      strokeWidth={2.5}
                      fill="#2A7B76"
                      fillOpacity={0.28}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5">
                {dimensions.map((d) => {
                  const meta = getLikertTierMeta(d.average);
                  const active = d.id === selectedId;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedId(d.id)}
                      className={`rounded-xl border px-2 py-2 text-center transition-all ${
                        active
                          ? "border-pine bg-pine text-linen"
                          : "border-linen-border bg-linen text-ink hover:border-pine/30"
                      }`}
                    >
                      <p className="font-mono text-[10px] opacity-75">B{d.id}</p>
                      <p
                        className="font-mono text-xs font-bold tabular-nums"
                        style={{ color: active ? "#D99B26" : meta.color }}
                      >
                        {formatTrDecimal(d.average)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick dimension picker pills */}
          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-linen-border pt-4">
            {dimensions.map((d) => {
              const active = d.id === selectedId;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedId(d.id)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? "border-pine bg-pine text-melon"
                      : "border-linen-border bg-linen text-ink/75 hover:border-pine/30"
                  }`}
                >
                  {d.id}. {d.title.split(",")[0].split(" ve ")[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Dimension Detail & Stacked Distribution */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="rounded-3xl border border-linen-border bg-surface p-6 shadow-editorial space-y-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-linen-border pb-5">
                <div className="space-y-2 max-w-md">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold ${selectedMeta.bgClass} ${selectedMeta.textClass} ${selectedMeta.borderClass}`}
                  >
                    {selected.level} · {selectedMeta.label}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-pine">
                    {selected.fullTitle}
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Toplam {selected.items.length} ölçek maddesi · 1 (Kesinlikle Katılmıyorum) – 5 (Kesinlikle Katılıyorum)
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Boyut Ort.
                  </p>
                  <p
                    className="font-mono text-5xl font-bold tabular-nums leading-none mt-1"
                    style={{ color: selectedMeta.color }}
                  >
                    {formatTrDecimal(selected.average)}
                  </p>
                </div>
              </div>

              {/* Highest & Lowest callouts */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-turquoise/25 bg-turquoise/5 p-4">
                  <div className="flex items-center justify-between text-turquoise text-xs font-semibold">
                    <span className="inline-flex items-center gap-1">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                      En Yüksek ({selected.highestItem.id})
                    </span>
                    <span className="font-mono text-base font-bold tabular-nums">
                      {formatTrDecimal(selected.highestItem.mean)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/80">
                    {selected.highestItem.statement}
                  </p>
                </div>
                <div className="rounded-2xl border border-terracotta/25 bg-terracotta/5 p-4">
                  <div className="flex items-center justify-between text-terracotta text-xs font-semibold">
                    <span className="inline-flex items-center gap-1">
                      <TrendingDown className="h-3.5 w-3.5" />
                      En Düşük ({selected.lowestItem.id})
                    </span>
                    <span className="font-mono text-base font-bold tabular-nums">
                      {formatTrDecimal(selected.lowestItem.mean)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/80">
                    {selected.lowestItem.statement}
                  </p>
                </div>
              </div>

              {/* Stacked bar legend */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-ink-muted">
                {(["1", "2", "3", "4", "5"] as const).map((k) => (
                  <span key={k} className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-sm"
                      style={{ backgroundColor: DIST_COLORS[k].color }}
                    />
                    <span>{k} puan</span>
                  </span>
                ))}
              </div>

              {/* Sub-items */}
              <div className="space-y-4">
                {selected.items.map((item) => {
                  const meta = getLikertTierMeta(item.mean);
                  const totalResponses = Object.values(item.distribution).reduce(
                    (s, v) => s + v,
                    0
                  );
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-linen-border bg-linen/50 p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 rounded-md bg-pine px-2 py-0.5 font-mono text-[11px] font-bold text-melon shrink-0 tabular-nums">
                            {item.id}
                          </span>
                          <p className="text-sm font-medium leading-snug text-ink">
                            {item.statement}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p
                            className="font-mono text-lg font-bold tabular-nums leading-none"
                            style={{ color: meta.color }}
                          >
                            {formatTrDecimal(item.mean)}
                          </p>
                          <p className="mt-1 font-mono text-[10px] text-ink-muted tabular-nums">
                            n={item.n}
                          </p>
                        </div>
                      </div>

                      {/* 1–5 Stacked Distribution Bar */}
                      <div className="flex h-7 w-full overflow-hidden rounded-lg bg-linen-border/50">
                        {(["1", "2", "3", "4", "5"] as const).map((k) => {
                          const count = item.distribution[k] ?? 0;
                          if (count === 0) return null;
                          const pct = (count / (totalResponses || 1)) * 100;
                          return (
                            <div
                              key={k}
                              title={`${DIST_COLORS[k].label}: ${count} kişi (%${pct.toFixed(0)})`}
                              className="flex items-center justify-center font-mono text-[11px] font-bold text-white transition-all hover:opacity-90 tabular-nums"
                              style={{
                                width: `${pct}%`,
                                backgroundColor: DIST_COLORS[k].color,
                              }}
                            >
                              {pct >= 11 ? count : ""}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
