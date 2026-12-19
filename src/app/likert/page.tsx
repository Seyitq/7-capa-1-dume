import type { Metadata } from "next";
import { LikertExplorer } from "@/components/likert/LikertExplorer";

export const metadata: Metadata = {
  title: "15 Boyutlu Likert Analizi | 7 Çapa 1 Dümen",
  description:
    "likertData.json üzerinden 15 boyut ve 74 maddenin tamamının bar/radar grafikleri ve 1–5 puan dağılımları.",
};

export default function LikertPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-3 border-b border-linen-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-turquoise">
          Bölüm 09 · Tutum ve Değerlendirme Ölçeği (likertData.json)
        </p>
        <h1 className="font-serif text-3xl font-semibold text-pine sm:text-5xl">
          15 Boyutlu İnteraktif Likert Analizi
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Herhangi bir boyuta tıklayarak o başlığın alt maddelerini, ortalamasını,
          en yüksek / en düşük ifadelerini ve{" "}
          <strong className="text-ink">1–5 puan yığılmış dağılımını</strong>{" "}
          anında inceleyebilirsiniz.
        </p>
      </header>

      <LikertExplorer />
    </div>
  );
}
