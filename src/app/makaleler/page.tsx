import type { Metadata } from "next";
import { ArticlesCatalog } from "@/components/articles/ArticlesCatalog";

export const metadata: Metadata = {
  title: "Makaleler & Kaynakça | 7 Çapa 1 Dümen",
  description:
    "Kırsalda kadın üreticiler, tarımsal yayım ve kooperatifçilik üzerine gerçek akademik ve kurumsal kaynaklar ile sunumun resmî kaynakçası.",
};

export default function MakalelerPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-3 border-b border-linen-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Akademik Literatür · Doğrulanmış Kaynaklar
        </p>
        <h1 className="font-serif text-3xl font-semibold text-pine sm:text-5xl">
          Makaleler, Raporlar ve Kaynakça
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Kırsalda kadın üreticiler, tarımsal yayım, karar alma süreçleri,
          dijital tarım okuryazarlığı ve kadın kooperatifleri alanlarında
          uluslararası ve ulusal gerçek yayınlar. Her karttan anahtar bulguları
          okuyabilir veya doğrudan resmî kaynağa geçebilirsiniz.
        </p>
      </header>

      <ArticlesCatalog />
    </div>
  );
}
