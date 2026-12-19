import type { Metadata } from "next";
import { QuizArena } from "@/components/quiz/QuizArena";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Canlı Yarışma | 7 Çapa 1 Dümen",
  description:
    "Kahoot tarzı çift ekranlı (tahtadan oku, telefondan işaretle) gerçek zamanlı Çumra araştırma yarışması.",
};

export default function YarismaPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-pine text-linen pine-grid">
      <QuizArena />
    </div>
  );
}
