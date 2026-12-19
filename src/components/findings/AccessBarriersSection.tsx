"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertCircle } from "lucide-react";
import {
  getBarrierCounts,
  getDecisionDistributions,
  getInfoSourceCounts,
  getKpiSummary,
} from "@/lib/data";

export function AccessBarriersSection() {
  const kpi = getKpiSummary();
  const barriers = getBarrierCounts();
  const sources = getInfoSourceCounts();
  const decisions = getDecisionDistributions();

  const decisionCards = [
    {
      title: "2.1 Tarımsal İş Yükü Dağılımı",
      items: decisions.agriWork,
    },
    {
      title: "2.2 Ev, Çocuk ve Ahır Bakımı",
      items: decisions.householdCare,
    },
    {
      title: "3.1 Ürün / Girdi Kararı",
      items: decisions.productionDecision,
    },
    {
      title: "3.2 Gelir ve Bütçe Yönetimi",
      items: decisions.budgetControl,
    },
  ];

  return (
    <section id="bilgi-engeller" className="space-y-6">
      {/* Yapısal Bulgu Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-terracotta/40 bg-pine p-7 text-linen shadow-editorial sm:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-terracotta/25 blur-3xl"
        />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-terracotta/25 border border-terracotta/50 px-3.5 py-1 text-xs font-semibold text-[#f3b096]">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>Bölüm 4.1 · Yapısal Bulgu</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
              Eğitimlerden Yalnızca Erkekler Haberdar Oluyor ve Katılıyor
            </h2>
            <p className="text-sm leading-relaxed text-linen/80 sm:text-base">
              İl/İlçe Tarım Müdürlükleri, Ziraat Odaları veya özel firmalarca
              düzenlenen tarımsal eğitim ve toplantılardan aile içinde yalnızca
              erkek bireyler haberdar olmaktadır. Kadınlar sürecin daha en
              başında bilgi akışının dışında kalıyor.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-terracotta/50 bg-terracotta/20 px-7 py-5 text-center">
            <p className="font-mono text-5xl font-bold text-melon tabular-nums">
              %{kpi.onlyMaleInformedPct.toFixed(0)}
            </p>
            <p className="mt-1 font-mono text-xs text-linen/85 tabular-nums">
              {kpi.onlyMaleInformedCount} / {kpi.totalHouseholds} Hane
            </p>
          </div>
        </div>
      </div>

      {/* Side-by-Side Horizontal Bar Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-linen-border bg-surface p-6 shadow-editorial sm:p-8">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Bölüm 4.2 · N=20, 21 Yanıt
            </p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-pine sm:text-2xl">
              Eğitimlere Katılım Engelleri
            </h3>
            <p className="mt-1 text-xs text-ink-muted">
              Birden fazla seçenek işaretlenebildiği için toplam frekans 21
              yanıttır; yüzdeler N=20 üzerinden hesaplanmıştır.
            </p>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barriers}
                layout="vertical"
                margin={{ top: 4, right: 56, left: 4, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E5E0D5"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  domain={[0, 55]}
                  tickFormatter={(v) => `%${v}`}
                  tick={{ fill: "#53615B", fontSize: 11, fontFamily: "var(--font-mono)" }}
                  axisLine={{ stroke: "#E5E0D5" }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="shortLabel"
                  width={136}
                  tick={{ fill: "#16211D", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(_v, _n, item) => [
                    `%${item.payload.pct.toFixed(1).replace(".", ",")} (n=${item.payload.count})`,
                    item.payload.label,
                  ]}
                  contentStyle={{
                    borderRadius: "14px",
                    border: "1px solid #E5E0D5",
                    background: "#FFFFFF",
                    fontSize: "12px",
                    maxWidth: "280px",
                  }}
                />
                <Bar dataKey="pct" radius={[0, 8, 8, 0]} barSize={28}>
                  {barriers.map((entry) => (
                    <Cell key={entry.key} fill={entry.color} />
                  ))}
                  <LabelList
                    dataKey="count"
                    position="right"
                    formatter={(val) => {
                      const n = Number(val);
                      const pct = ((n / 20) * 100).toFixed(0);
                      return `%${pct} (n=${n})`;
                    }}
                    style={{
                      fill: "#13221C",
                      fontSize: 11,
                      fontWeight: 600,
                      fontFamily: "var(--font-mono)",
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <ul className="mt-4 space-y-2 border-t border-linen-border pt-4">
            {barriers.map((b) => (
              <li key={b.key} className="flex items-start gap-2.5 text-xs text-ink-muted">
                <span
                  className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: b.color }}
                />
                <span>
                  <strong className="text-ink font-semibold">{b.shortLabel}:</strong>{" "}
                  {b.note}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-linen-border bg-surface p-6 shadow-editorial sm:p-8">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-turquoise">
              Bölüm 4.3 · N=20, 21 Yanıt
            </p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-pine sm:text-2xl">
              İlk Başvurulan Bilgi Kaynağı
            </h3>
            <p className="mt-1 text-xs text-ink-muted">
              Yeni bir teknik veya destek öğrenmek istendiğinde başvurulan ilk
              kaynakların dağılımı (çoklu yanıtlı, toplam 21 frekans).
            </p>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sources}
                layout="vertical"
                margin={{ top: 4, right: 56, left: 4, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E5E0D5"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  domain={[0, 55]}
                  tickFormatter={(v) => `%${v}`}
                  tick={{ fill: "#53615B", fontSize: 11, fontFamily: "var(--font-mono)" }}
                  axisLine={{ stroke: "#E5E0D5" }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="shortLabel"
                  width={136}
                  tick={{ fill: "#16211D", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(_v, _n, item) => [
                    `%${item.payload.pct.toFixed(1).replace(".", ",")} (n=${item.payload.count})`,
                    item.payload.label,
                  ]}
                  contentStyle={{
                    borderRadius: "14px",
                    border: "1px solid #E5E0D5",
                    background: "#FFFFFF",
                    fontSize: "12px",
                    maxWidth: "280px",
                  }}
                />
                <Bar dataKey="pct" radius={[0, 8, 8, 0]} barSize={28}>
                  {sources.map((entry) => (
                    <Cell key={entry.key} fill={entry.color} />
                  ))}
                  <LabelList
                    dataKey="count"
                    position="right"
                    formatter={(val) => {
                      const n = Number(val);
                      const pct = ((n / 20) * 100).toFixed(0);
                      return `%${pct} (n=${n})`;
                    }}
                    style={{
                      fill: "#13221C",
                      fontSize: 11,
                      fontWeight: 600,
                      fontFamily: "var(--font-mono)",
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <ul className="mt-4 space-y-2 border-t border-linen-border pt-4">
            {sources.map((s) => (
              <li key={s.key} className="flex items-start gap-2.5 text-xs text-ink-muted">
                <span
                  className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                <span>
                  <strong className="text-ink font-semibold">{s.shortLabel}:</strong>{" "}
                  {s.note}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Work Division & Decision Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {decisionCards.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-linen-border bg-surface p-5 shadow-sm"
          >
            <h4 className="font-serif text-base font-semibold text-pine mb-3">
              {card.title}
            </h4>
            <div className="space-y-3">
              {card.items.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-start justify-between gap-2 text-xs">
                    <span className="text-ink/85 leading-snug">{item.label}</span>
                    <span className="font-mono font-bold text-pine shrink-0 tabular-nums">
                      {item.count}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-linen">
                    <div
                      className="h-full rounded-full bg-turquoise transition-all"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
