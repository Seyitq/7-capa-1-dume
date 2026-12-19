"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Compass,
  Landmark,
  MessageSquareQuote,
  Users,
  X,
} from "lucide-react";
import { likertData } from "@/lib/data";
import { formatTrDecimal, getLikertTierMeta } from "@/lib/utils";
import type { HouseholdRecord } from "@/lib/types";

interface HouseholdDrawerProps {
  household: HouseholdRecord | null;
  onClose: () => void;
}

export function HouseholdDrawer({ household, onClose }: HouseholdDrawerProps) {
  useEffect(() => {
    if (!household) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [household, onClose]);

  return (
    <AnimatePresence>
      {household && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-pine/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-linen shadow-2xl border-l border-linen-border"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-pine-border bg-pine px-6 py-5 text-linen">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-melon px-3 py-0.5 font-mono text-xs font-bold text-pine tabular-nums">
                    {household.code}
                  </span>
                  <span className="rounded-full border border-pine-border bg-pine-light px-2.5 py-0.5 text-[11px] text-linen/80">
                    {household.village}
                  </span>
                  <span className="font-mono text-[11px] text-linen/60">
                    Anonim Kayıt
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold">
                  Hane Karnesi
                </h2>
                <p className="text-xs text-linen/65">
                  Konya / Çumra · {household.year} · Anketör:{" "}
                  {household.enumerator}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-pine-border bg-pine-light text-linen hover:border-melon hover:text-melon transition-colors"
                aria-label="Kapat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Quick metrics */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-linen-border bg-surface p-3">
                  <p className="text-[11px] text-ink-muted">Toplam Kişi</p>
                  <p className="font-mono text-xl font-bold text-pine tabular-nums">
                    {household.totalPopulation}
                  </p>
                  <p className="font-mono text-[10px] text-ink-muted">
                    {household.maleCount}E / {household.femaleCount}K
                  </p>
                </div>
                <div className="rounded-xl border border-linen-border bg-surface p-3">
                  <p className="text-[11px] text-ink-muted">İş Gücü (15–64)</p>
                  <p className="font-mono text-xl font-bold text-turquoise tabular-nums">
                    {household.workingAgeCount}
                  </p>
                  <p className="font-mono text-[10px] text-ink-muted">
                    Deneyim: {household.agriExperiencedCount}
                  </p>
                </div>
                <div className="rounded-xl border border-linen-border bg-surface p-3">
                  <p className="text-[11px] text-ink-muted">İşlenen Arazi</p>
                  <p className="font-mono text-xl font-bold text-pine tabular-nums">
                    {household.land.totalCultivatedDa ?? "—"}
                    {household.land.totalCultivatedDa !== null && (
                      <span className="ml-1 text-xs font-normal text-ink-muted">
                        da
                      </span>
                    )}
                  </p>
                </div>
                <div className="rounded-xl border border-linen-border bg-surface p-3">
                  <p className="text-[11px] text-ink-muted">Likert Ort.</p>
                  <p className="font-mono text-xl font-bold text-melon-dark tabular-nums">
                    {formatTrDecimal(household.likertOverallAverage)}
                  </p>
                  <p className="font-mono text-[10px] text-ink-muted">/ 5,00</p>
                </div>
              </div>

              {/* Members table */}
              <div className="rounded-2xl border border-linen-border bg-surface p-4 space-y-3">
                <div className="flex items-center gap-2 text-pine">
                  <Users className="h-4 w-4 text-turquoise" />
                  <h3 className="font-serif text-lg font-semibold">
                    Hane Bireyleri ({household.members.length})
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-linen-border text-ink-muted">
                        <th className="py-2 pr-3 font-semibold">#</th>
                        <th className="py-2 pr-3 font-semibold">Cinsiyet</th>
                        <th className="py-2 pr-3 font-semibold">Yaş</th>
                        <th className="py-2 pr-3 font-semibold">Eğitim</th>
                        <th className="py-2 pr-3 font-semibold">Deneyim</th>
                        <th className="py-2 font-semibold">Sosyal Güvence</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-linen-border/60">
                      {household.members.map((m) => (
                        <tr key={m.memberNo}>
                          <td className="py-2 pr-3 font-mono text-ink-muted tabular-nums">
                            {m.memberNo}
                          </td>
                          <td className="py-2 pr-3">
                            <span
                              className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                m.gender === "K"
                                  ? "bg-melon/20 text-melon-dark"
                                  : "bg-pine/10 text-pine"
                              }`}
                            >
                              {m.gender === "K" ? "Kadın" : "Erkek"}
                            </span>
                          </td>
                          <td className="py-2 pr-3 font-mono tabular-nums">
                            {m.ageLabel}
                          </td>
                          <td className="py-2 pr-3">{m.education ?? "—"}</td>
                          <td className="py-2 pr-3 font-mono">
                            {m.agriExperience ?? "—"}
                          </td>
                          <td className="py-2">
                            {m.socialSecurity ? (
                              <span className="rounded-full bg-turquoise/10 px-2 py-0.5 text-[10px] font-semibold text-turquoise">
                                {m.socialSecurity}
                              </span>
                            ) : (
                              <span className="text-ink-muted">Yok</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Land & Livestock */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-linen-border bg-surface p-4 space-y-2">
                  <div className="flex items-center gap-2 text-pine">
                    <Landmark className="h-4 w-4 text-melon-dark" />
                    <h3 className="font-serif text-base font-semibold">
                      Arazi Varlığı (Dekar)
                    </h3>
                  </div>
                  <dl className="grid grid-cols-2 gap-y-1.5 text-xs">
                    <dt className="text-ink-muted">Mülk Arazi:</dt>
                    <dd className="font-mono font-semibold text-right tabular-nums">
                      {household.land.ownedDa ?? "—"} da
                    </dd>
                    <dt className="text-ink-muted">Kiralanan:</dt>
                    <dd className="font-mono font-semibold text-right tabular-nums">
                      {household.land.rentedDa ?? "—"} da
                    </dd>
                    <dt className="text-ink-muted">Ortaklık:</dt>
                    <dd className="font-mono font-semibold text-right tabular-nums">
                      {household.land.sharecroppedDa ?? "—"} da
                    </dd>
                    <dt className="text-ink-muted">Toplam İşlenen:</dt>
                    <dd className="font-mono font-bold text-pine text-right tabular-nums">
                      {household.land.totalCultivatedDa ?? "—"} da
                    </dd>
                  </dl>
                  {household.land.note && (
                    <p className="rounded-lg bg-melon/10 px-2.5 py-1.5 text-[11px] text-melon-dark">
                      Not: {household.land.note}
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-linen-border bg-surface p-4 space-y-2">
                  <div className="flex items-center gap-2 text-pine">
                    <Briefcase className="h-4 w-4 text-turquoise" />
                    <h3 className="font-serif text-base font-semibold">
                      Hayvancılık
                    </h3>
                  </div>
                  {household.livestock.hasLivestock ? (
                    <dl className="grid grid-cols-2 gap-y-1.5 text-xs">
                      <dt className="text-ink-muted">Durum:</dt>
                      <dd className="text-right">
                        <span className="rounded-full bg-turquoise/15 px-2 py-0.5 text-[10px] font-semibold text-turquoise">
                          Yapılıyor
                        </span>
                      </dd>
                      <dt className="text-ink-muted">Büyükbaş:</dt>
                      <dd className="font-mono text-right">
                        {household.livestock.cattle ?? "—"}
                      </dd>
                      <dt className="text-ink-muted">Küçükbaş:</dt>
                      <dd className="font-mono text-right">
                        {household.livestock.smallRuminants ?? "—"}
                      </dd>
                      <dt className="text-ink-muted">Kümes:</dt>
                      <dd className="font-mono text-right">
                        {household.livestock.poultry ?? "—"}
                      </dd>
                    </dl>
                  ) : (
                    <p className="text-xs text-ink-muted pt-2">
                      Bu işletmede hayvancılık yapılmamaktadır.
                    </p>
                  )}
                </div>
              </div>

              {/* Division & Education Access */}
              <div className="rounded-2xl border border-linen-border bg-surface p-4 space-y-2.5 text-xs">
                <h3 className="font-serif text-base font-semibold text-pine">
                  İş Bölümü, Karar & Bilgiye Erişim
                </h3>
                <div className="grid gap-2">
                  <div className="rounded-lg bg-linen px-3 py-2">
                    <span className="font-semibold text-ink-muted">
                      Tarımsal İş Yükü:{" "}
                    </span>
                    <span className="text-ink">{household.agriWorkDivision}</span>
                  </div>
                  <div className="rounded-lg bg-linen px-3 py-2">
                    <span className="font-semibold text-ink-muted">
                      Ev / Çocuk / Ahır:{" "}
                    </span>
                    <span className="text-ink">
                      {household.householdCareDivision}
                    </span>
                  </div>
                  <div className="rounded-lg bg-linen px-3 py-2">
                    <span className="font-semibold text-ink-muted">
                      Üretim Kararı:{" "}
                    </span>
                    <span className="text-ink">
                      {household.productionDecision}
                    </span>
                  </div>
                  <div className="rounded-lg bg-linen px-3 py-2">
                    <span className="font-semibold text-ink-muted">
                      Bütçe Kontrolü:{" "}
                    </span>
                    <span className="text-ink">{household.budgetControl}</span>
                  </div>
                  <div className="rounded-lg bg-terracotta/10 px-3 py-2">
                    <span className="font-semibold text-terracotta">
                      Eğitim Engeli:{" "}
                    </span>
                    <span className="text-ink">
                      {household.educationBarrierRaw}
                    </span>
                  </div>
                  <div className="rounded-lg bg-turquoise/10 px-3 py-2">
                    <span className="font-semibold text-turquoise">
                      İlk Bilgi Kaynağı:{" "}
                    </span>
                    <span className="text-ink">{household.infoSourceRaw}</span>
                  </div>
                </div>
              </div>

              {/* 15 Dimension Likert Mini Profile */}
              <div className="rounded-2xl border border-linen-border bg-surface p-4 space-y-3">
                <div className="flex items-center gap-2 text-pine">
                  <Compass className="h-4 w-4 text-melon-dark" />
                  <h3 className="font-serif text-base font-semibold">
                    15 Boyutluk Likert Özeti
                  </h3>
                </div>
                <div className="space-y-2">
                  {likertData.dimensions.map((d) => {
                    const score =
                      household.likertDimensionAverages[String(d.id)] ?? 0;
                    const meta = getLikertTierMeta(score);
                    return (
                      <div key={d.id} className="flex items-center gap-3 text-xs">
                        <span className="w-48 truncate text-ink/80" title={d.fullTitle}>
                          {d.id}. {d.title}
                        </span>
                        <div className="flex-1 h-2 rounded-full bg-linen overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${(score / 5) * 100}%`,
                              backgroundColor: meta.color,
                            }}
                          />
                        </div>
                        <span
                          className="w-10 text-right font-mono font-bold tabular-nums"
                          style={{ color: meta.color }}
                        >
                          {formatTrDecimal(score)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Open Ended */}
              <div className="rounded-2xl border border-linen-border bg-surface p-4 space-y-3">
                <div className="flex items-center gap-2 text-pine">
                  <MessageSquareQuote className="h-4 w-4 text-terracotta" />
                  <h3 className="font-serif text-base font-semibold">
                    Açık Uçlu Cevaplar
                  </h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="rounded-xl bg-linen p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1">
                      6.1 Yetkililerden Beklentiler
                    </p>
                    <p className="text-ink/90 leading-relaxed">
                      &ldquo;{household.openEndedExpectations}&rdquo;
                    </p>
                  </div>
                  <div className="rounded-xl bg-linen p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1">
                      6.2 Aktif Katılımın Etkisi
                    </p>
                    <p className="text-ink/90 leading-relaxed">
                      &ldquo;{household.openEndedImpact}&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
