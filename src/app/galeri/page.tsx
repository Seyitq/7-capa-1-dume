import type { Metadata } from "next";
import { scanGalleryImages } from "@/lib/mediaScanner";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Saha Galerisi | 7 Çapa 1 Dümen",
  description:
    "Klasöre sürükle-bırak destekli, otomatik taranan Konya-Çumra saha araştırması fotoğraf ve video galerisi.",
};

export default function GaleriPage() {
  const images = scanGalleryImages();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-pine text-linen pine-grid">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <header className="space-y-3 border-b border-pine-border pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-melon">
            Otomatik Klasör Taraması · /public/gallery/
          </p>
          <h1 className="font-serif text-3xl font-semibold text-linen sm:text-5xl">
            Saha Araştırması Fotoğraf ve Video Galerisi
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-linen/75 sm:text-base">
            <code className="rounded bg-pine-light px-1.5 py-0.5 font-mono text-xs text-melon">
              /public/gallery/
            </code>{" "}
            klasörüne (veya <span className="font-mono text-linen">saha/</span>,{" "}
            <span className="font-mono text-linen">anket/</span>,{" "}
            <span className="font-mono text-linen">ekip/</span> alt klasörlerine)
            eklediğiniz tüm{" "}
            <span className="font-mono text-linen">
              .jpg, .jpeg, .png, .webp, .mp4, .webm
            </span>{" "}
            dosyaları kategorilerine göre otomatik olarak listelenir.
          </p>
        </header>

        <GalleryClient images={images} />
      </div>
    </div>
  );
}
