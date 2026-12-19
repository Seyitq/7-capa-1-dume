"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  FolderOpen,
  Image as ImageIcon,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import type { GalleryImage } from "@/lib/types";

interface GalleryClientProps {
  images: GalleryImage[];
}

type MediaFilter = "all" | "image" | "video";

export function GalleryClient({ images }: GalleryClientProps) {
  const [category, setCategory] = useState<string>("Tümü");
  const [mediaFilter, setMediaFilter] = useState<MediaFilter>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const img of images) set.add(img.category);
    return ["Tümü", ...Array.from(set).sort((a, b) => a.localeCompare(b, "tr"))];
  }, [images]);

  const filtered = useMemo(() => {
    return images.filter((item) => {
      if (category !== "Tümü" && item.category !== category) return false;
      if (mediaFilter !== "all" && item.mediaType !== mediaFilter) return false;
      return true;
    });
  }, [images, category, mediaFilter]);

  const photoCount = useMemo(
    () => filtered.filter((i) => i.mediaType === "image").length,
    [filtered]
  );
  const videoCount = useMemo(
    () => filtered.filter((i) => i.mediaType === "video").length,
    [filtered]
  );
  const hasVideos = useMemo(
    () => images.some((i) => i.mediaType === "video"),
    [images]
  );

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

  const activeItem =
    lightboxIdx !== null ? filtered[lightboxIdx] ?? null : null;

  if (images.length === 0) {
    return (
      <div className="space-y-8">
        <div className="rounded-3xl border border-dashed border-melon/50 bg-pine-light/80 p-8 text-center sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-melon/40 bg-melon/10 text-melon">
            <FolderOpen className="h-8 w-8" />
          </div>
          <h2 className="mt-5 font-serif text-2xl font-semibold text-linen sm:text-3xl">
            Fotoğraf ve videolarınızı{" "}
            <code className="rounded-lg bg-pine px-2.5 py-1 font-mono text-xl text-melon">
              /public/gallery/
            </code>{" "}
            klasörüne sürükleyip bırakın
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-linen/75">
            Hiçbir kod değiştirmeye gerek yoktur.{" "}
            <span className="font-mono text-linen">/public/gallery/</span>{" "}
            klasörüne (ve alt klasörlerine:{" "}
            <span className="font-mono text-melon">saha/</span>,{" "}
            <span className="font-mono text-melon">anket/</span>,{" "}
            <span className="font-mono text-melon">ekip/</span>) eklenen tüm{" "}
            <span className="font-mono text-linen">
              .jpg, .jpeg, .png, .webp, .mp4, .webm
            </span>{" "}
            dosyaları otomatik olarak listelenir.
          </p>

          <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3 text-left">
            {[
              {
                folder: "/public/gallery/saha/",
                label: "Saha Çalışması",
                desc: "Tarla, sulama, ürün fotoğrafları ve saha videoları",
              },
              {
                folder: "/public/gallery/anket/",
                label: "Anket Görüşmeleri",
                desc: "Yüz yüze anket uygulama anlarından kareler",
              },
              {
                folder: "/public/gallery/ekip/",
                label: "Ekip & Hazırlık",
                desc: "7 Çapa 1 Dümen birlikte çekilen hatıra kareleri",
              },
            ].map((item) => (
              <div
                key={item.folder}
                className="rounded-2xl border border-pine-border bg-pine/80 p-4 space-y-1.5"
              >
                <p className="font-mono text-[11px] font-semibold text-melon">
                  {item.folder}
                </p>
                <p className="text-xs font-medium text-linen">{item.label}</p>
                <p className="text-[11px] leading-relaxed text-linen/60">
                  {item.desc}
                </p>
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
              { h: "h-56", label: "Saha Çalışması" },
              { h: "h-72", label: "Anket Görüşmeleri" },
              { h: "h-48", label: "Saha Videosu (.mp4)" },
              { h: "h-64", label: "Ekip & Hazırlık" },
              { h: "h-52", label: "Saha Çalışması" },
              { h: "h-60", label: "Anket Görüşmeleri" },
            ].map((p, idx) => (
              <div
                key={`${p.label}-${idx}`}
                className={`break-inside-avoid flex flex-col items-center justify-center rounded-2xl border border-dashed border-pine-border bg-pine-light/40 ${p.h} p-6 text-center`}
              >
                <ImageIcon className="h-8 w-8 text-linen/25 mb-2" />
                <p className="text-xs font-medium text-linen/45">{p.label}</p>
                <p className="mt-1 font-mono text-[10px] text-linen/30">
                  .jpg · .jpeg · .png · .webp · .mp4 · .webm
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
      {/* Category & Media Type Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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

        <div className="flex flex-wrap items-center gap-3">
          {hasVideos && (
            <div className="inline-flex rounded-full border border-pine-border bg-pine-light p-1">
              {(
                [
                  { id: "all", label: "Tümü" },
                  { id: "image", label: "Fotoğraflar" },
                  { id: "video", label: "Videolar" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setMediaFilter(t.id);
                    setLightboxIdx(null);
                  }}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                    mediaFilter === t.id
                      ? "bg-melon text-pine"
                      : "text-linen/75 hover:text-linen"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          <span className="font-mono text-xs text-linen/60 tabular-nums">
            {photoCount > 0 && `${photoCount} fotoğraf`}
            {photoCount > 0 && videoCount > 0 && " · "}
            {videoCount > 0 && `${videoCount} video`}
            {photoCount === 0 && videoCount === 0 && "0 öğe"}
          </span>
        </div>
      </div>

      {/* Masonry Grid — No filenames or titles displayed */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-pine-border bg-pine-light/60 p-10 text-center text-sm text-linen/60">
          Seçilen filtrede medya bulunamadı.
        </div>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 space-y-4">
          {filtered.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={
                item.mediaType === "video"
                  ? `${item.category} videosunu oynat`
                  : `${item.category} fotoğrafını büyüt`
              }
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-pine-border bg-pine-light text-left shadow-lg focus:outline-none focus:ring-2 focus:ring-melon"
            >
              {item.mediaType === "video" ? (
                <video
                  src={`${item.src}#t=0.1`}
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-auto min-h-[200px] bg-pine object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <img
                  src={item.src}
                  alt={`${item.category} fotoğrafı`}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-pine/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />

              {item.mediaType === "video" && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-pine/75 text-melon shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-melon group-hover:text-pine">
                    <Play className="h-6 w-6 fill-current ml-0.5" />
                  </div>
                </div>
              )}

              <div className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-pine/70 text-linen opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </div>

              <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5">
                <span className="inline-block rounded-full bg-melon/90 px-2.5 py-0.5 text-[10px] font-semibold text-pine shadow-sm">
                  {item.category}
                </span>
                {item.mediaType === "video" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-pine/80 border border-white/20 px-2 py-0.5 text-[10px] font-semibold text-linen backdrop-blur-sm">
                    <Film className="h-3 w-3 text-melon" />
                    Video
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox — Clean view without filenames or titles */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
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

                {activeItem.mediaType === "video" ? (
                  <video
                    key={activeItem.src}
                    src={activeItem.src}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[76vh] max-w-full rounded-2xl border border-pine-border bg-black shadow-2xl"
                  />
                ) : (
                  <img
                    key={activeItem.src}
                    src={activeItem.src}
                    alt={`${activeItem.category} fotoğrafı`}
                    className="max-h-[76vh] w-auto rounded-2xl border border-pine-border object-contain shadow-2xl"
                  />
                )}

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

              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="rounded-full bg-melon/90 px-3 py-0.5 text-xs font-semibold text-pine">
                  {activeItem.category}
                </span>
                {activeItem.mediaType === "video" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-linen">
                    <Film className="h-3 w-3 text-melon" />
                    Video
                  </span>
                )}
                <span className="font-mono text-xs text-linen/70 tabular-nums">
                  {lightboxIdx + 1} / {filtered.length}
                </span>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
