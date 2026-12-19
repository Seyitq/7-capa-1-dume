import Link from "next/link";
import { BookOpen, Database, Image as ImageIcon, Users, Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-pine-border bg-pine text-linen">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded-full border border-melon/60 bg-[#f9f6ee]">
                <img
                  src="/brand/logo-7-capa-1-dumen.jpg"
                  alt="7 Çapa 1 Dümen"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-linen">
                  7 Çapa 1 Dümen
                </p>
                <p className="text-xs uppercase tracking-widest text-melon">
                  Selçuk Üniversitesi · Ziraat Fakültesi
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-linen/75">
              &ldquo;Tarımsal Yayım ve İletişim&rdquo; dersi kapsamında Konya
              ili Çumra ilçesinde yürütülen{" "}
              <strong className="font-medium text-linen">
                Kadın Üreticilerin Tarımsal Bilgiye Erişimi ve Karar Alma
                Süreçlerindeki Rolü
              </strong>{" "}
              saha araştırmasının interaktif yayın ve canlı yarışma platformu.
            </p>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-pine-border bg-pine-light px-3.5 py-1.5 font-mono text-xs text-linen/80 tabular-nums">
              <span>N = 20 Hane</span>
              <span className="text-melon">·</span>
              <span>84 Birey</span>
              <span className="text-melon">·</span>
              <span>15 Boyut / 74 Likert Maddesi</span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-melon mb-4">
              Portal Bölümleri
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-linen/75">
              <li>
                <Link href="/" className="hover:text-melon transition-colors">
                  Genel Bakış
                </Link>
              </li>
              <li>
                <Link href="/bulgular" className="hover:text-melon transition-colors">
                  Bulgular & Grafikler
                </Link>
              </li>
              <li>
                <Link href="/likert" className="hover:text-melon transition-colors">
                  Likert Analizi
                </Link>
              </li>
              <li>
                <Link
                  href="/anket-tablosu"
                  className="hover:text-melon transition-colors inline-flex items-center gap-1.5"
                >
                  <Database className="h-3.5 w-3.5" />
                  Anket Tablosu
                </Link>
              </li>
              <li>
                <Link
                  href="/makaleler"
                  className="hover:text-melon transition-colors inline-flex items-center gap-1.5"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Makaleler
                </Link>
              </li>
              <li>
                <Link
                  href="/galeri"
                  className="hover:text-melon transition-colors inline-flex items-center gap-1.5"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Saha Galerisi
                </Link>
              </li>
              <li>
                <Link
                  href="/ekip"
                  className="hover:text-melon transition-colors inline-flex items-center gap-1.5"
                >
                  <Users className="h-3.5 w-3.5" />
                  Ekip
                </Link>
              </li>
              <li>
                <Link
                  href="/yarisma"
                  className="text-melon font-medium hover:text-[#f0b94a] transition-colors inline-flex items-center gap-1.5"
                >
                  <Zap className="h-3.5 w-3.5" />
                  Canlı Yarışma
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-melon">
              Veri Gizliliği & İlkeler
            </h3>
            <p className="text-xs leading-relaxed text-linen/65">
              Tüm hane kayıtları anonimleştirilmiştir (
              <span className="font-mono">Hane #01 – #20</span>). Katılımcı
              ad-soyad ve telefon bilgileri portal veri setinde kesinlikle yer
              almaz.
            </p>
            <p className="text-xs leading-relaxed text-linen/65">
              Ana çerçeve:{" "}
              <em className="text-linen/90">
                &ldquo;Yayım eğitimi, aile işletmesinin bütün bireylerine
                ulaşmalıdır.&rdquo;
              </em>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-pine-border pt-6 text-xs text-linen/55 sm:flex-row sm:items-center">
          <p>
            © 2026 <strong className="text-linen/80">7 Çapa 1 Dümen</strong> ·
            Konya-Çumra Saha Araştırması
          </p>
          <p className="font-mono">
            Next.js 15 · Recharts · TanStack Table · Supabase Realtime
          </p>
        </div>
      </div>
    </footer>
  );
}
