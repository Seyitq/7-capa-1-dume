"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertTriangle } from "lucide-react";
import { getKpiSummary, households } from "@/lib/data";

export function WorkforceSection() {
  const [tab, setTab] = useState<"household" | "overall">("household");
  const kpi = getKpiSummary();

  const householdChartData = households.map((h) => ({
    name: `#${String(h.id).padStart(2, "0")}`,
    fullCode: h.code,
    village: h.village,
    totalPopulation: h.totalPopulation,
    workingAgeCount: h.workingAgeCount,
    agriExperiencedCount: h.agriExperiencedCount,
  }));

  const overallChartData = [
    {
      label: "Toplam Nüfus",
      value: kpi.totalIndividuals,
      pct: "%100,0",
      color: "#13221C",
    },
    {
      label: "Erkek",
      value: kpi.maleCount,
      pct: `%${kpi.malePct.toFixed(1).replace(".", ",")}`,
      color: "#2E6F40",
    },
    {
      label: "Kadın",
      value: kpi.femaleCount,
      pct: `%${kpi.femalePct.toFixed(1).replace(".", ",")}`,
      color: "#D99B26",
    },
    {
      label: "Çalışma Çağı (15–64)",
      value: kpi.workingAgeCount,
      pct: `%${kpi.workingAgePct.toFixed(1).replace(".", ",")}`,
      color: "#2A7B76",
    },
    {
      label: "Tarımsal Deneyim",
      value: kpi.agriExperiencedCount,
      pct: `%${kpi.agriExperiencedPct.toFixed(1).replace(".", ",")}`,
      color: "#4F817B",
    },
    {
      label: "Sosyal Güvenceli",
      value: kpi.socialSecurityCount,
      pct: `%${kpi.socialSecurityPct.toFixed(1).replace(".", ",")}`,
      color: "#C85A32",
    },
  ];

  return (
    <section
      id="nufus-isgucu"
      className="rounded-3xl border border-linen-border bg-surface p-6 shadow-editorial sm:p-8 lg:p-10"
    >
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-turquoise">
            Bölüm 07 · Şekil 1a & 1b (surveyData.json)
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-pine sm:text-3xl">
            Nüfus ve İş Gücü Varlığı
          </h2>
        </div>

        <div className="inline-flex rounded-full border border-linen-border bg-linen p-1">
          <button
            type="button"
            onClick={() => setTab("household")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              tab === "household"
                ? "bg-pine text-linen shadow-sm"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Hane Bazında (#01–#20)
          </button>
          <button
            type="button"
            onClick={() => setTab("overall")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              tab === "overall"
                ? "bg-pine text-linen shadow-sm"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Genel Göstergeler
          </button>
        </div>
      </div>

      {tab === "household" ? (
        <div className="space-y-6">
          <div className="h-[380px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={householdChartData}
                margin={{ top: 12, right: 12, left: -12, bottom: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E5E0D5"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#53615B", fontSize: 11, fontFamily: "var(--font-mono)" }}
                  axisLine={{ stroke: "#E5E0D5" }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "#53615B", fontSize: 11, fontFamily: "var(--font-mono)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "14px",
                    border: "1px solid #E5E0D5",
                    background: "#FFFFFF",
                    fontSize: "12px",
                  }}
                />
                <Legend
                  wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                />
                <Bar
                  dataKey="totalPopulation"
                  name="Toplam Nüfus"
                  fill="#13221C"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="workingAgeCount"
                  name="15–64 Yaş İş Gücü Potansiyeli"
                  fill="#2A7B76"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="agriExperiencedCount"
                  name="Tarımsal İş Gücü"
                  fill="#D99B26"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-linen-border bg-linen p-4">
              <p className="text-xs font-semibold text-ink-muted">
                Hane Büyüklüğü
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-pine tabular-nums">
                {kpi.avgHouseholdSize.toFixed(1).replace(".", ",")} kişi
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                1 ile 7 kişi aralığı; en kalabalık Hane #10 ve #11 (7 kişi), en
                küçük Hane #20 (1 kişi).
              </p>
            </div>
            <div className="rounded-2xl border border-linen-border bg-linen p-4">
              <p className="text-xs font-semibold text-ink-muted">
                15–64 Yaş Potansiyeli
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-turquoise tabular-nums">
                {kpi.workingAgeCount} kişi
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Ortalama {kpi.avgWorkingAge.toFixed(2).replace(".", ",")} kişi/hane. Hane
                #14 yaş verisi eksik; Hane #20 tek kişi (71 yaş).
              </p>
            </div>
            <div className="rounded-2xl border border-linen-border bg-linen p-4">
              <p className="text-xs font-semibold text-ink-muted">
                Tarımsal İş Gücü
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-melon-dark tabular-nums">
                {kpi.agriExperiencedCount} kişi
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Ortalama {kpi.avgAgriExp.toFixed(1).replace(".", ",")} deneyimli
                birey/hane. En yüksek Hane #03 (5 kişi) ve #17 (4 kişi).
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={overallChartData}
                margin={{ top: 12, right: 16, left: -12, bottom: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E5E0D5"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "#16211D", fontSize: 11 }}
                  axisLine={{ stroke: "#E5E0D5" }}
                  tickLine={false}
                  interval={0}
                  angle={-10}
                  textAnchor="end"
                  height={56}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "#53615B", fontSize: 11, fontFamily: "var(--font-mono)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value, _name, item) => [
                    `${value} kişi (${item?.payload?.pct ?? ""})`,
                    "Sayı",
                  ]}
                  contentStyle={{
                    borderRadius: "14px",
                    border: "1px solid #E5E0D5",
                    background: "#FFFFFF",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={68}>
                  {overallChartData.map((entry) => (
                    <Cell key={entry.label} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-2xl border border-terracotta/40 bg-terracotta/10 p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta text-white">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-pine">
                  Sosyal Güvence Açığı Dikkat Çekici
                </h3>
                <p className="text-sm text-ink/80">
                  İncelenen <strong>84 bireyden yalnızca 38&apos;i (%45,2)</strong>{" "}
                  sosyal güvence kaydına sahiptir. Kalan{" "}
                  <strong>{kpi.uninsuredCount} birey (%54,8)</strong> güvencesizdir.
                </p>
              </div>
            </div>
            <div className="shrink-0 font-mono text-3xl font-bold text-terracotta tabular-nums">
              %{kpi.uninsuredPct.toFixed(1).replace(".", ",")}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
