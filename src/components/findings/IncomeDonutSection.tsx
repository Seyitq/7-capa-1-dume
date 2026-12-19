"use client";

import { useState } from "react";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { INCOME_BUDGET_DATA } from "@/lib/data";

const BUDGET_PILLARS = [
  {
    no: "01",
    title: "Planla",
    text: "Ekimden hasada gelir ve gider takvimi çıkarılır; tohum, gübre, sulama ve işçilik masrafları önceden görünür olur.",
  },
  {
    no: "02",
    title: "Kenarda Pay Ayır",
    text: "Hava koşulları, fiyat dalgalanmaları ve beklenmedik arızalar için rezerv tutulur; borç riski azaltılır.",
  },
  {
    no: "03",
    title: "Geliri Yeniden Üretime Bağla",
    text: "Kazancın bir bölümü bir sonraki sezonun tohum, sulama altyapısı ve makine bakımına aktarılır.",
  },
];

export function IncomeDonutSection() {
  const [selectedId, setSelectedId] = useState<string>(INCOME_BUDGET_DATA[0].id);
  const selected =
    INCOME_BUDGET_DATA.find((d) => d.id === selectedId) ?? INCOME_BUDGET_DATA[0];

  return (
    <section
      id="gelir-butce"
      className="rounded-3xl border border-linen-border bg-surface p-6 shadow-editorial sm:p-8 lg:p-10"
    >
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-melon-dark">
            Bölüm 06 · Grafik 1
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-pine sm:text-3xl">
            Gelir ve Bütçe Kalemleri
          </h2>
        </div>
        <p className="max-w-md text-sm text-ink-muted">
          Dilime veya aşağıdaki kalem listesine tıklayarak işletme bütçesindeki
          payını ve karar alma bağlantısını inceleyin.
        </p>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="relative h-[340px] w-full sm:h-[380px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[...INCOME_BUDGET_DATA]}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius="54%"
                  outerRadius="86%"
                  paddingAngle={2}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                  onClick={(_entry, index) => {
                    const item = INCOME_BUDGET_DATA[index];
                    if (item) setSelectedId(item.id);
                  }}
                >
                  {INCOME_BUDGET_DATA.map((entry) => {
                    const isSelected = entry.id === selectedId;
                    return (
                      <Cell
                        key={entry.id}
                        fill={entry.color}
                        opacity={isSelected ? 1 : 0.72}
                        style={{
                          cursor: "pointer",
                          outline: "none",
                          transform: isSelected ? "scale(1.025)" : "scale(1)",
                          transformOrigin: "center",
                          transition: "opacity 0.2s ease",
                        }}
                      />
                    );
                  })}
                </Pie>
                <Tooltip
                  formatter={(value) => [`%${value}`, "Pay"]}
                  contentStyle={{
                    borderRadius: "14px",
                    border: "1px solid #E5E0D5",
                    background: "#FFFFFF",
                    fontSize: "13px",
                    fontFamily: "var(--font-jakarta)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Center readout */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-16">
              <span className="font-mono text-4xl font-bold text-pine tabular-nums">
                %{selected.value}
              </span>
              <span className="mt-1 text-xs font-medium text-ink-muted line-clamp-2 max-w-[140px]">
                {selected.name}
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {INCOME_BUDGET_DATA.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                    active
                      ? "border-pine bg-pine text-linen shadow-sm"
                      : "border-linen-border bg-linen/60 text-ink hover:border-pine/30"
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate font-medium">{item.name}</span>
                  </span>
                  <span
                    className={`font-mono font-bold tabular-nums shrink-0 ${
                      active ? "text-melon" : "text-pine"
                    }`}
                  >
                    %{item.value}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="rounded-2xl border border-linen-border bg-linen p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold text-white"
                    style={{ backgroundColor: selected.color }}
                  >
                    {selected.group}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-pine">
                    {selected.name}
                  </h3>
                </div>
                <span className="font-mono text-4xl font-bold text-pine tabular-nums">
                  %{selected.value}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-ink/85">
                {selected.description}
              </p>

              <div className="rounded-xl border border-melon/40 bg-melon/10 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-melon-dark">
                  Karar Alma Çıkarımı
                </p>
                <p className="mt-1 text-sm font-medium text-pine">
                  {selected.takeaway}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="grid gap-3 sm:grid-cols-3">
            {BUDGET_PILLARS.map((p) => (
              <div
                key={p.no}
                className="rounded-xl border border-linen-border bg-surface p-4"
              >
                <span className="font-mono text-xs font-bold text-turquoise tabular-nums">
                  {p.no}
                </span>
                <h4 className="mt-1 font-serif text-base font-semibold text-pine">
                  {p.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {p.text}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-mono text-ink-muted tabular-nums">
            <span className="rounded-full bg-linen px-3 py-1 border border-linen-border">
              Üretim Gövdesi: <strong className="text-pine">%50</strong> (28+22)
            </span>
            <span className="rounded-full bg-linen px-3 py-1 border border-linen-border">
              Gider Kontrolü: <strong className="text-pine">%23</strong> (13+10)
            </span>
            <span className="rounded-full bg-linen px-3 py-1 border border-linen-border">
              Gelecek Payı: <strong className="text-pine">%11</strong> (6+3+2)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
