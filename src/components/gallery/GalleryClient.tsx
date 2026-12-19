"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Image as ImageIcon,
  Maximize2,
  X,
} from "lucide-react";
import type { GalleryImage } from "@/lib/types";

interface GalleryClientProps {
  images: GalleryImage[];
}

export function GalleryClient({ images }: GalleryClientProps) {
  const [category, setCategory] = useState<string>("Tümü");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const img of images) set.add(img.category);
    return ["Tümü", ...Array.from(set).sort((a, b) => a.localeCompare(b, "tr"))];
  }, [images]);

  const filtered = useMemo(() => {
    if (category === "Tümü") return images;
    return images.filter((i) => i.category === category);
  }, [images, category]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, filtered.length]);

  const activeImage =
    lightboxIdx !== null ? filtered[lightboxIdx] ?? null : null;

  if (images.length === 0) {
    return (
      <div className="space-y-8">
        <div className="rounded-3xl border border-dashed border-melon/50 bg-pine-light/80 p-8 text-center sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-melon/40 bg-melon/10 text-melon">
            <FolderOpen className="h-8 w-8" />
          </div>
          <h2 className="mt-5 font-serif text-2xl font-semibold text-linen sm:text-3xl">
            Fotoğraflarınızı{" "}
            <code className="rounded-lg bg-pine px-2.5 py-1 font-mono text-xl text-melon">
              /public/gallery/
            </code>{" "}
            klasörüne sürükleyip bırakın
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-linen/75">
            Hiçbir kod değiştirmeye gerek yoktur. Bu sayfa bir Next.js Server
            Component olarak{" "}
            <span className="font-mono text-linen">/public/gallery/</span>{" "}
            klasörünü ve alt klasörlerini (
            <span className="font-mono text-melon">saha/</span>,{" "}
            <span className="font-mono text-melon">anket/</span>,{" "}
            <span className="font-mono text-melon">ekip/</span>) her yüklemede
            otomatik tarar.
          </p>

          <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3 text-left">
            {[
              {
                folder: "/public/gallery/saha/",
                label: "Saha Çalışması",
                example: "cumra-kavun-tarlasi.jpg",
                result: "Çumra Kavun Tarlası",
              },
              {
                folder: "/public/gallery/anket/",
                label: "Anket Görüşmeleri",
                example: "alibeyhuyugu-gorusme.png",
                result: "Alibeyhüyüğü Görüşme",
              },
              {
                folder: "/public/gallery/ekip/",
                label: "Ekip & Hazırlık",
                example: "ekip-saha-gunu.webp",
                result: "Ekip Saha Günü",
              },
            ].map((item) => (
              <div
                key={item.folder}
                className="rounded-2xl border border-pine-border bg-pine/80 p-4 space-y-2"
              >
                <p className="font-mono text-[11px] font-semibold text-melon">
                  {item.folder}
                </p>
                <p className="text-xs font-medium text-linen">{item.label}</p>
                <div className="border-t border-pine-border pt-2 text-[11px] text-linen/60">
                  <p className="font-mono">{item.example}</p>
                  <p className="text-turquoise">→ &ldquo;{item.result}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Aesthetic Placeholder Masonry */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-linen/50">
            Önizleme · Masonry Galeri Yerleşimi
          </p>
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 space-y-4">
            {[
              { h: "h-56", label: "Saha · Çumra Ovası" },
              { h: "h-72", label: "Anket · Yüz Yüze Görüşme" },
              { h: "h-48", label: "Sulama · Apa Barajı & Çarşamba Çayı" },
              { h: "h-64", label: "Ekip · 7 Çapa 1 Dümen" },
              { h: "h-52", label: "Ürün · Coğrafi İşaretli Çumra Kavunu" },
              { h: "h-60", label: "Köy · Alibeyhüyüğü Mahallesi" },
            ].map((p) => (
              <div
                key={p.label}
                className={`break-inside-avoid flex flex-col items-center justify-center rounded-2xl border border-dashed border-pine-border bg-pine-light/40 ${p.h} p-6 text-center`}
              >
                <ImageIcon className="h-8 w-8 text-linen/25 mb-2" />
                <p className="text-xs font-medium text-linen/45">{p.label}</p>
                <p className="mt-1 font-mono text-[10px] text-linen/30">
                  .jpg · .jpeg · .png · .webp
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Category Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLightboxIdx(null);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                category === cat
                  ? "bg-melon text-pine shadow-sm"
                  : "border border-pine-border bg-pine-light text-linen/80 hover:border-melon/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-linen/60 tabular-nums">
          {filtered.length} fotoğraf listeleniyor
        </span>
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 space-y-4">
        {filtered.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-pine-border bg-pine-light text-left shadow-lg focus:outline-none focus:ring-2 focus:ring-melon"
          >
            <img
              src={img.src}
              alt={img.title}
              loading="lazy"
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine/90 via-pine/20 to-transparent opacity-85 transition-opacity group-hover:opacity-100" />
            <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-pine/70 text-linen opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <span className="inline-block rounded-full bg-melon/90 px-2.5 py-0.5 text-[10px] font-semibold text-pine">
                {img.category}
              </span>
              <h3 className="mt-1.5 font-serif text-lg font-semibold text-linen leading-tight">
                {img.title}
              </h3>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeImage && lightboxIdx !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIdx(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />

            <div className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col items-center gap-4">
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="self-end flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Kapat"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex w-full items-center justify-center">
                {filtered.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + filtered.length) % filtered.length
                      )
                    }
                    className="absolute left-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-pine/70 text-white hover:bg-melon hover:text-pine transition-colors"
                    aria-label="Önceki"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                )}

                <img
                  src={activeImage.src}
                  alt={activeImage.title}
                  className="max-h-[72vh] w-auto rounded-2xl border border-pine-border object-contain shadow-2xl"
                />

                {filtered.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % filtered.length)
                    }
                    className="absolute right-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-pine/70 text-white hover:bg-melon hover:text-pine transition-colors"
                    aria-label="Sonraki"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                )}
              </div>

              <div className="text-center">
                <p className="font-serif text-xl font-semibold text-linen">
                  {activeImage.title}
                </p>
                <p className="mt-1 font-mono text-xs text-linen/60 tabular-nums">
                  {activeImage.category} · {activeImage.filename} ·{" "}
                  {lightboxIdx + 1} / {filtered.length}
                </p>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
