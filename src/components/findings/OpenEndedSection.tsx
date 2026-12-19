"use client";

import { useMemo, useState } from "react";
import {
  Award,
  Building2,
  Clock,
  GraduationCap,
  Quote,
  Search,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { households, SOLUTION_ROADMAP } from "@/lib/data";

const ICON_MAP = {
  GraduationCap,
  Clock,
  Users,
  Building2,
  Sparkles,
  Wallet,
  Award,
};

export function OpenEndedSection() {
  const [tab, setTab] = useState<"expectations" | "impact">("expectations");
  const [selectedTag, setSelectedTag] = useState<string>("Tümü");
  const [query, setQuery] = useState("");

  const availableTags = useMemo(() => {
    const set = new Set<string>();
    for (const h of households) {
      const tags = tab === "expectations" ? h.expectationTags : h.impactTags;
      for (const t of tags) set.add(t);
    }
    return ["Tümü", ...Array.from(set).sort((a, b) => a.localeCompare(b, "tr"))];
  }, [tab]);

  const filteredQuotes = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return households.filter((h) => {
      const text =
        tab === "expectations" ? h.openEndedExpectations : h.openEndedImpact;
      const tags = tab === "expectations" ? h.expectationTags : h.impactTags;
      if (selectedTag !== "Tümü" && !tags.includes(selectedTag)) return false;
      if (
        q &&
        !text.toLocaleLowerCase("tr-TR").includes(q) &&
        !h.code.toLocaleLowerCase("tr-TR").includes(q) &&
        !h.village.toLocaleLowerCase("tr-TR").includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tab, selectedTag, query]);

  const handleTabChange = (next: "expectations" | "impact") => {
    setTab(next);
    setSelectedTag("Tümü");
    setQuery("");
  };

  return (
    <section id="acik-uclu-cozumler" className="space-y-8">
      {/* Open-ended Quotes */}
      <div className="rounded-3xl border border-linen-border bg-surface p-6 shadow-editorial sm:p-8 lg:p-10">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-melon-dark">
              Bölüm 10 · Gerçek Katılımcı Yanıtları (N=20)
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-pine sm:text-3xl">
              Açık Uçlu Yanıtlar
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-linen-border bg-linen p-1">
            <button
              type="button"
              onClick={() => handleTabChange("expectations")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                tab === "expectations"
                  ? "bg-pine text-linen shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              Yetkililerden Beklentiler (6.1)
            </button>
            <button
              type="button"
              onClick={() => handleTabChange("impact")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                tab === "impact"
                  ? "bg-pine text-linen shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              Aktif Katılımın Etkisi (6.2)
            </button>
          </div>
        </div>

        {/* Search + Tag Filters */}
        <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {availableTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  selectedTag === tag
                    ? "border-pine bg-pine text-linen"
                    : "border-linen-border bg-linen text-ink/75 hover:border-pine/30"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Yanıtlarda ara..."
              className="w-full rounded-full border border-linen-border bg-linen py-2 pl-9 pr-4 text-xs text-ink placeholder:text-ink-muted focus:border-pine focus:outline-none"
            />
          </div>
        </div>

        <p className="mb-4 font-mono text-xs text-ink-muted tabular-nums">
          Gösterilen yanıt: <strong className="text-pine">{filteredQuotes.length}</strong> /{" "}
          {households.length}
        </p>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredQuotes.map((h) => {
            const text =
              tab === "expectations"
                ? h.openEndedExpectations
                : h.openEndedImpact;
            const tags = tab === "expectations" ? h.expectationTags : h.impactTags;
            const isCostConcern = tags.includes("Masraf Endişesi");

            return (
              <article
                key={`${tab}-${h.id}`}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  isCostConcern
                    ? "border-terracotta/40 bg-terracotta/5"
                    : "border-linen-border bg-linen/50 hover:border-pine/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-bold text-pine tabular-nums">
                      {h.code}
                    </span>
                    <span className="rounded-full bg-surface px-2.5 py-0.5 text-[10px] font-medium text-ink-muted border border-linen-border">
                      {h.village}
                    </span>
                  </div>
                  <Quote className="h-4 w-4 text-melon mb-2" />
                  <p className="text-sm leading-relaxed text-ink/90">
                    &ldquo;{text}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-linen-border/80 pt-3">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        t === "Masraf Endişesi"
                          ? "bg-terracotta/15 text-terracotta"
                          : "bg-turquoise/10 text-turquoise"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 7 Çözüm Önerisi */}
      <div className="rounded-3xl border border-pine-border bg-pine p-6 text-linen shadow-editorial sm:p-8 lg:p-10">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-melon">
            Bölüm 10 · Eylem Yol Haritası
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold sm:text-3xl">
            Verilen Cevaplara Dayalı 7 Çözüm Önerisi
          </h2>
          <p className="mt-2 text-sm text-linen/75">
            Katılımcı yanıtlarından damıtılan, Çumra ölçeğinde doğrudan
            uygulanabilir tarımsal yayım ve örgütlenme önerileri.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTION_ROADMAP.map((sol) => {
            const Icon = ICON_MAP[sol.icon];
            return (
              <div
                key={sol.no}
                className="rounded-2xl border border-pine-border bg-pine-light/85 p-5 transition-colors hover:border-melon/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-melon tabular-nums">
                    {sol.no}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-pine text-melon border border-pine-border">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-linen">
                  {sol.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-linen/75">
                  {sol.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
