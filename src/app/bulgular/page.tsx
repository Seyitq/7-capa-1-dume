import type { Metadata } from "next";
import { IncomeDonutSection } from "@/components/findings/IncomeDonutSection";
import { WorkforceSection } from "@/components/findings/WorkforceSection";
import { AccessBarriersSection } from "@/components/findings/AccessBarriersSection";
import { OpenEndedSection } from "@/components/findings/OpenEndedSection";

export const metadata: Metadata = {
  title: "Bulgular & Grafikler | 7 Çapa 1 Dümen",
  description:
    "Gelir ve bütçe dağılımı, hane bazında iş gücü varlığı, eğitim katılım engelleri, ilk bilgi kaynakları, açık uçlu yanıtlar ve 7 çözüm önerisi.",
};

export default function BulgularPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <header className="space-y-3 border-b border-linen-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Saha Bulguları · N = 20 Hane, 84 Birey
        </p>
        <h1 className="font-serif text-3xl font-semibold text-pine sm:text-5xl">
          Araştırma Bulguları ve İnteraktif Grafikler
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Konya-Çumra saha verilerinden doğrudan üretilen etkileşimli grafikler.
          Herhangi bir dilime, sekmeye veya tema filtresine tıklayarak verilerin
          alt kırılımlarını keşfedebilirsiniz.
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          <a
            href="#gelir-butce"
            className="rounded-full border border-linen-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:border-pine transition-colors"
          >
            Gelir & Bütçe
          </a>
          <a
            href="#nufus-isgucu"
            className="rounded-full border border-linen-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:border-pine transition-colors"
          >
            Nüfus & İş Gücü
          </a>
          <a
            href="#bilgi-engeller"
            className="rounded-full border border-linen-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:border-pine transition-colors"
          >
            Bilgiye Erişim & Engeller
          </a>
          <a
            href="#acik-uclu-cozumler"
            className="rounded-full border border-linen-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:border-pine transition-colors"
          >
            Açık Uçlu & 7 Çözüm
          </a>
        </div>
      </header>

      <IncomeDonutSection />
      <WorkforceSection />
      <AccessBarriersSection />
      <OpenEndedSection />
    </div>
  );
}
