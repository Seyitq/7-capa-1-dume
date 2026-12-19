"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  ARTICLE_CATEGORIES,
  ARTICLES,
  OFFICIAL_BIBLIOGRAPHY,
} from "@data/articles";
import type { ArticleItem } from "@/lib/types";

export function ArticlesCatalog() {
  const [category, setCategory] = useState<string>("Tümü");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ArticleItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return ARTICLES.filter((a) => {
      if (category !== "Tümü" && a.category !== category) return false;
      if (q) {
        const hay = `${a.title} ${a.authors} ${a.institution} ${a.summary} ${a.category}`.toLocaleLowerCase(
          "tr-TR"
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, query]);

  return (
    <div className="space-y-12">
      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-2xl border border-linen-border bg-surface p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {ARTICLE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                category === cat
                  ? "bg-pine text-linen shadow-sm"
                  : "bg-linen text-ink/80 hover:bg-linen-border/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Makale, kurum veya yazar ara..."
            className="w-full rounded-full border border-linen-border bg-linen py-2 pl-9 pr-4 text-xs text-ink placeholder:text-ink-muted focus:border-pine focus:outline-none"
          />
        </div>
      </div>

      {/* Article Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <article
            key={article.id}
            className="flex flex-col justify-between rounded-3xl border border-linen-border bg-surface p-6 shadow-editorial transition-all hover:border-pine/35 hover:-translate-y-0.5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-turquoise/10 px-3 py-1 text-[11px] font-semibold text-turquoise">
                  {article.category}
                </span>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted tabular-nums">
                  <span>{article.language}</span>
                  <span>·</span>
                  <span className="font-bold text-pine">{article.year}</span>
                </div>
              </div>

              <h2 className="font-serif text-xl font-semibold leading-snug text-pine">
                {article.title}
              </h2>

              <p className="text-xs font-medium text-ink-muted leading-snug">
                {article.authors} ·{" "}
                <span className="text-pine/80">{article.institution}</span>
              </p>

              <p className="text-sm leading-relaxed text-ink/80 line-clamp-3">
                {article.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-2 border-t border-linen-border pt-4">
              <button
                type="button"
                onClick={() => setSelected(article)}
                className="inline-flex items-center gap-1.5 rounded-full bg-linen px-3.5 py-2 text-xs font-semibold text-pine hover:bg-melon/20 transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Bulguları Oku</span>
              </button>

              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-pine px-3.5 py-2 text-xs font-semibold text-melon hover:bg-pine-light transition-colors"
              >
                <span>Kaynağa Git</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-linen-border bg-surface p-10 text-center text-sm text-ink-muted">
          Arama kriterinize uyan kaynak bulunamadı.
        </div>
      )}

      {/* Official Bibliography */}
      <section className="rounded-3xl border border-pine-border bg-pine p-6 text-linen shadow-editorial sm:p-10">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-melon">
            Bölüm 12 · Resmî Sunum Kaynakçası
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold sm:text-3xl">
            Sunumun Kaynakça Listesi
          </h2>
        </div>

        <ol className="divide-y divide-pine-border/80">
          {OFFICIAL_BIBLIOGRAPHY.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-melon tabular-nums pt-0.5">
                  [{item.id}]
                </span>
                <div>
                  <p className="font-medium text-linen">{item.source}</p>
                  <p className="text-xs text-linen/70">{item.detail}</p>
                </div>
              </div>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-center rounded-full border border-pine-border bg-pine-light px-3 py-1.5 text-xs font-medium text-melon hover:border-melon transition-colors"
                >
                  <span>Aç</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </li>
          ))}
        </ol>

        <p className="mt-6 rounded-xl border border-pine-border bg-pine-light/60 px-4 py-3 text-xs text-linen/65">
          <strong className="text-linen/90">Yeni Makale Ekleme Notu:</strong>{" "}
          Portala yeni doğrulanmış kaynak eklemek için{" "}
          <span className="font-mono text-melon">data/articles.ts</span>{" "}
          dosyasının başındaki 5 satırlık şablonu kullanabilirsiniz.
        </p>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-pine/70 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-linen-border bg-surface p-6 shadow-2xl sm:p-8 space-y-5"
            >
              <div className="flex items-start justify-between gap-4 border-b border-linen-border pb-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-turquoise/10 px-3 py-0.5 text-[11px] font-semibold text-turquoise">
                      {selected.category}
                    </span>
                    <span className="rounded-full bg-linen px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                      {selected.sourceType} · {selected.year}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-pine">
                    {selected.title}
                  </h3>
                  <p className="text-xs text-ink-muted">
                    {selected.authors} — {selected.institution}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-linen-border text-ink hover:bg-linen transition-colors"
                  aria-label="Kapat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-sm leading-relaxed text-ink/85">
                {selected.summary}
              </p>

              <div className="space-y-2.5">
                <h4 className="font-serif text-base font-semibold text-pine">
                  Öne Çıkan Anahtar Bulgular
                </h4>
                <ul className="space-y-2">
                  {selected.keyFindings.map((finding, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-ink/85 leading-relaxed"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-melon/40 bg-melon/10 p-4 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-melon-dark">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Çumra Araştırması ile Bağlantısı</span>
                </div>
                <p className="text-sm text-pine leading-relaxed">
                  {selected.cumraConnection}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-linen-border px-4 py-2 text-xs font-semibold text-ink hover:bg-linen transition-colors"
                >
                  Kapat
                </button>
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-pine px-5 py-2 text-xs font-semibold text-melon hover:bg-pine-light transition-colors"
                >
                  <span>Orijinal Kaynağa Git</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
