import type { Metadata } from "next";
import { SurveyDataTable } from "@/components/table/SurveyDataTable";

export const metadata: Metadata = {
  title: "Anket Veri Tablosu | 7 Çapa 1 Dümen",
  description:
    "20 anonimleştirilmiş hanenin tam interaktif, aranabilir, sıralanabilir ve CSV dışa aktarılabilir veri tablosu.",
};

export default function AnketTablosuPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-3 border-b border-linen-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-turquoise">
          TanStack Table · Anonim Veri Seti (Hane #01 – #20)
        </p>
        <h1 className="font-serif text-3xl font-semibold text-pine sm:text-5xl">
          İnteraktif Anket Veri Tablosu
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Sütun grubu sekmeleriyle 20 aile işletmesinin tüm demografik, arazi,
          karar alma, eğitim erişimi, 15 boyutluk Likert ortalaması ve açık uçlu
          yanıtlarını inceleyin. Katılımcı ad-soyad ve telefon bilgileri
          anonimleştirilmiştir.
        </p>
      </header>

      <SurveyDataTable />
    </div>
  );
}
