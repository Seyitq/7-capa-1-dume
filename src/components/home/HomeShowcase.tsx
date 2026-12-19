"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Compass,
  Database,
  Droplets,
  Image as ImageIcon,
  Landmark,
  MapPin,
  Scale,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { KEY_TAKEAWAYS } from "@/lib/data";

interface HomeKpis {
  totalHouseholds: number;
  totalIndividuals: number;
  malePct: number;
  femalePct: number;
  maleCount: number;
  femaleCount: number;
  onlyMaleInformedPct: number;
  onlyMaleInformedCount: number;
  totalDimensions: number;
  totalLikertItems: number;
  overallLikertAverage: number;
  uninsuredPct: number;
}

const FRAMEWORK_CARDS = [
  {
    id: "01",
    title: "Herkes muhatap",
    subtitle: "Aile işletmesinin tüm bireyleri",
    summary:
      "Yayım eğitimi yalnızca çiftçi olarak kayıtlı aile reisine değil; tarlada, ahırda ve pazarda emek veren kadınlara, gençlere ve yaşlılara doğrudan ulaşmalıdır.",
    detail:
      "Uygulamada eğitim yalnızca aile reisine verildiğinde bilgi o kişiyle sınırlı kalır ve hanenin diğer üretici bireylerine akmaz. Çumra'da %100 oranında sadece erkeklerin haberdar olması bunun somut göstergesidir.",
    metric: "%100 Yapısal Boşluk",
    icon: Users,
    accent: "text-terracotta",
    bg: "bg-terracotta/10",
    border: "border-terracotta/30",
  },
  {
    id: "02",
    title: "Bilgi, karar yetkisine dönüşür",
    subtitle: "Uygulayıcı rolden karar verici role",
    summary:
      "Erişilen bilgi kararın kimin tarafından alındığını değiştirir. Eğitimle donanan kadın üretici ekim, sulama ve satış kararlarında sesini daha güçlü duyurur.",
    detail:
      "Ekim kararı annenin, pazarlama kararı kızın, makine ve sulama tercihi babanın ya da oğlun elinden geçebilmelidir. Maliyet ve piyasa bilgisini bilen üretici yalnızca talimat uygulayan değil yön veren olur.",
    metric: "Likert Karar: 2,45 / 5",
    icon: Scale,
    accent: "text-melon-dark",
    bg: "bg-melon/15",
    border: "border-melon/40",
  },
  {
    id: "03",
    title: "Gelir ve bütçe",
    subtitle: "Şeffaf ve ortak finansal yönetim",
    summary:
      "Karar alma yetkisi tarımsal gelirin ve bütçenin nasıl yönetildiğini doğrudan etkiler. Hangi ürünün ekileceği ve masrafın nasıl bölüneceği bu zincirin parçasıdır.",
    detail:
      "Gelir ve harcama bilgisini hanedeki tüm üreticilerle paylaşmak, kimin hangi kararı verdiğini görünür kılar. Çumra'da işletme banka hesabı takibi (madde 3.3: 2,30) hâlâ düşük düzeydedir.",
    metric: "Likert Gelir: 2,65 / 5",
    icon: Wallet,
    accent: "text-turquoise",
    bg: "bg-turquoise/10",
    border: "border-turquoise/30",
  },
  {
    id: "04",
    title: "Sürdürülebilir üretim",
    subtitle: "Dengeli iş gücü ve kalıcı gelecek",
    summary:
      "Bütün bireylere ulaşan eğitim rol dağılımını ve iş gücünü daha dengeli kılar. Bu da aile işletmesinin uzun vadeli üretimini ve geçimini güvence altına alır.",
    detail:
      "Katılımcılar gelecek beklentileri boyutunda 4,15 ile güçlü bir umut sergilemektedir. Gençlerin ve kadınların bilgiye erişimi kırsalda kalıcılığı doğrudan destekler.",
    metric: "Likert Gelecek: 4,15 / 5",
    icon: ShieldCheck,
    accent: "text-pine",
    bg: "bg-pine/10",
    border: "border-pine/25",
  },
];

const CUMRA_PRODUCTS = [
  { name: "Çumra Kavunu", badge: "Coğrafi İşaret Tescilli", highlight: true },
  { name: "Şeker Pancarı", badge: "Sanayi Ham Maddesi", highlight: false },
  { name: "Buğday", badge: "Geniş Tarla Üretimi", highlight: false },
  { name: "Dane Mısır", badge: "Sulamalı Ova Ürünü", highlight: false },
  { name: "Havuç", badge: "Yerel Öne Çıkan", highlight: false },
  { name: "Büyükbaş & Küçükbaş", badge: "Yem & Gıda Zinciri", highlight: false },
];

const CUMRA_TIMELINE = [
  {
    year: "1926",
    text: "Çumra ilçe merkezi olarak yeniden yapılandı. Demiryolu istasyonu ve Çarşamba Kanalı çevresindeki sulama çalışmaları gelişimi belirledi.",
  },
  {
    year: "1930'lar",
    text: "Balkanlardan gelen göçmenlerin yerleştirilmesi, ilçenin demografik çeşitliliğini, nüfus ve tarım kültürünü şekillendirdi.",
  },
  {
    year: "2012",
    text: "Neolitik ve Kalkolitik katmanlarıyla Çatalhöyük, UNESCO Dünya Mirası Listesi'ne alındı.",
  },
];

const PORTAL_SECTIONS = [
  {
    href: "/bulgular",
    title: "Bulgular & Grafikler",
    desc: "Gelir donut grafiği, hane bazında iş gücü, katılım engelleri, bilgi kaynakları ve 7 çözüm önerisi.",
    icon: BarChart3,
    meta: "4 Modül · İnteraktif Recharts",
  },
  {
    href: "/likert",
    title: "15 Boyutlu Likert Analizi",
    desc: "Bar ve radar görünümüyle 15 boyut, 74 maddenin tamamı ve 1–5 puan dağılım detayları.",
    icon: Compass,
    meta: "Ort. 3,11 / 5,00",
  },
  {
    href: "/anket-tablosu",
    title: "Anket Veri Tablosu",
    desc: "20 anonimleştirilmiş hanede 6 sütun sekmesi, filtreler, Hane Karnesi çekmecesi ve CSV dışa aktarım.",
    icon: Database,
    meta: "TanStack Table · N=20",
  },
  {
    href: "/makaleler",
    title: "Makaleler & Kaynakça",
    desc: "FAO, WEAI, World Development, EYDB, TÜİK ve DergiPark'tan doğrulanmış literatür ve resmî kaynakça.",
    icon: BookOpen,
    meta: "11 Doğrulanmış Kaynak",
  },
  {
    href: "/galeri",
    title: "Saha Fotoğraf Galerisi",
    desc: "Klasöre sürükle-bırak destekli otomatik taranan Masonry galeri ve tam ekran Lightbox.",
    icon: ImageIcon,
    meta: "/public/gallery/",
  },
  {
    href: "/ekip",
    title: "Ekip: 7 Çapa 1 Dümen",
    desc: "Ekip hikâyesi, 8 üye profili ve anket veri setinden otomatik hesaplanan saha rozetleri.",
    icon: Users,
    meta: "7 Çapa + 1 Dümen",
  },
];

export function HomeShowcase({ kpis }: { kpis: HomeKpis }) {
  const [activeFramework, setActiveFramework] = useState("01");

  return (
    <div className="bg-linen">
      {/* HERO — Deep Pine */}
      <section className="relative overflow-hidden bg-pine text-linen pine-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-melon/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-turquoise/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="lg:col-span-8 space-y-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-melon/40 bg-pine-light/80 px-4 py-1.5 text-xs font-medium tracking-wide text-melon">
                <span>Selçuk Üniversitesi Ziraat Fakültesi</span>
                <span className="opacity-50">•</span>
                <span className="text-linen/90">
                  Tarımsal Yayım ve İletişim Dersi
                </span>
              </div>

              <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-linen sm:text-5xl lg:text-6xl">
                Emekte Görünür,{" "}
                <span className="italic text-melon">Karar Masasında</span>{" "}
                Görünmez: Çumra&apos;da Kadın Üreticiler
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-linen/80 sm:text-lg">
                Konya&apos;nın verimli Çumra ovasında, coğrafi işaretli Çumra
                kavunu üreten{" "}
                <strong className="font-semibold text-linen">
                  20 aile işletmesinde (84 birey)
                </strong>{" "}
                yürütülen yüz yüze saha araştırması: Kadın üreticilerin
                tarımsal bilgiye erişim kanalları, yayım engelleri ve karar alma
                süreçlerindeki konumu.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/bulgular"
                  className="inline-flex items-center gap-2 rounded-full bg-melon px-6 py-3 text-sm font-semibold text-pine shadow-sm transition-all hover:bg-[#e7aa36] hover:shadow-md"
                >
                  <span>Bulguları İncele</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/yarisma"
                  className="inline-flex items-center gap-2 rounded-full border border-linen/25 bg-pine-light/70 px-6 py-3 text-sm font-semibold text-linen transition-all hover:border-melon hover:text-melon"
                >
                  <Zap className="h-4 w-4 text-melon" />
                  <span>Canlı Yarışmaya Katıl</span>
                </Link>
                <Link
                  href="/anket-tablosu"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-linen/75 transition-colors hover:text-linen"
                >
                  <span>Veri Tablosu (N=20)</span>
                </Link>
              </div>
            </motion.div>

            {/* Emblem Spotlight */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
              className="lg:col-span-4 flex flex-col items-center"
            >
              <div className="relative rounded-3xl border border-pine-border bg-pine-light/80 p-6 shadow-editorial-lg backdrop-blur-sm text-center max-w-xs w-full">
                <div className="mx-auto mb-4 h-44 w-44 overflow-hidden rounded-2xl border-2 border-melon/60 bg-[#f9f6ee] shadow-lg">
                  <img
                    src="/brand/logo-7-capa-1-dumen.jpg"
                    alt="7 Çapa 1 Dümen Grup Amblemi"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="font-serif text-xl font-semibold text-linen">
                  7 Çapa 1 Dümen
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-linen/70">
                  &ldquo;Bilgi kime ulaşıyor, dümeni kim tutuyor?&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-center gap-2 border-t border-pine-border pt-3 font-mono text-[11px] text-melon tabular-nums">
                  <span>8 Ekip Üyesi</span>
                  <span className="opacity-40">|</span>
                  <span>Konya · 2026</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ANIMATED KPI STRIP */}
      <section className="relative -mt-6 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-linen-border bg-surface p-6 shadow-editorial">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Araştırılan İşletme
            </p>
            <p className="mt-2 font-mono text-4xl font-bold text-pine tabular-nums">
              <AnimatedCounter value={kpis.totalHouseholds} />
              <span className="ml-1.5 text-base font-medium text-ink-muted">
                Hane
              </span>
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              Konya-Çumra yüz yüze anket (<span className="font-mono">Hane #01–#20</span>)
            </p>
          </div>

          <div className="rounded-2xl border border-linen-border bg-surface p-6 shadow-editorial">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Toplam Hane Nüfusu
            </p>
            <p className="mt-2 font-mono text-4xl font-bold text-turquoise tabular-nums">
              <AnimatedCounter value={kpis.totalIndividuals} />
              <span className="ml-1.5 text-base font-medium text-ink-muted">
                Birey
              </span>
            </p>
            <p className="mt-2 font-mono text-xs text-ink-muted tabular-nums">
              %{kpis.malePct.toFixed(1).replace(".", ",")} Erkek ({kpis.maleCount}) · %
              {kpis.femalePct.toFixed(1).replace(".", ",")} Kadın ({kpis.femaleCount})
            </p>
          </div>

          <div className="rounded-2xl border border-terracotta/30 bg-surface p-6 shadow-editorial">
            <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
              Yapısal Bulgu (Bölüm 4.1)
            </p>
            <p className="mt-2 font-mono text-4xl font-bold text-terracotta tabular-nums">
              <AnimatedCounter value={kpis.onlyMaleInformedPct} prefix="%" />
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              {kpis.onlyMaleInformedCount}/{kpis.totalHouseholds} hanede eğitimden
              sadece erkekler haberdar
            </p>
          </div>

          <div className="rounded-2xl border border-linen-border bg-surface p-6 shadow-editorial">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Tutum Ölçeği Kapsamı
            </p>
            <p className="mt-2 font-mono text-4xl font-bold text-melon-dark tabular-nums">
              <AnimatedCounter value={kpis.totalDimensions} />
              <span className="mx-1.5 text-xl font-normal text-ink-muted">/</span>
              <AnimatedCounter value={kpis.totalLikertItems} />
            </p>
            <p className="mt-2 text-xs text-ink-muted tabular-nums">
              Boyut / Likert maddesi (Genel ort.:{" "}
              <span className="font-mono font-semibold text-ink">
                {kpis.overallLikertAverage.toFixed(2).replace(".", ",")}
              </span>
              )
            </p>
          </div>
        </div>
      </section>

      {/* ÇUMRA İLÇE PROFİLİ */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Bölüm 01 · Saha Coğrafyası
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-pine sm:text-4xl">
              Çumra İlçe Profili
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-muted">
            Konya Ovası&apos;nın güneyinde, Neolitik dönemden bu yana yerleşim
            hafızası taşıyan Çumra; tarım, hayvancılık ve tarıma dayalı
            sanayisiyle bölgenin en verimli üretim merkezlerinden biridir.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Çatalhöyük photo card */}
          <div className="lg:col-span-5 relative overflow-hidden rounded-3xl border border-linen-border bg-pine text-linen shadow-editorial min-h-[340px] flex flex-col justify-end">
            <img
              src="/brand/catalhoyuk-bg.jpg"
              alt="Çatalhöyük kazı alanı, Çumra"
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine via-pine/55 to-transparent" />
            <div className="relative p-7 space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-melon/90 px-3 py-1 text-[11px] font-semibold text-pine">
                <Landmark className="h-3.5 w-3.5" />
                <span>UNESCO Dünya Mirası · 2012</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-linen">
                Çatalhöyük ve Binlerce Yıllık Hafıza
              </h3>
              <p className="text-sm leading-relaxed text-linen/80">
                Neolitik ve Kalkolitik katmanlarıyla insanlık tarihinin en eski
                yerleşimlerinden biri olan Çatalhöyük, Çumra ovasının tarımsal
                geçmişinin en güçlü tanığıdır.
              </p>
              <p className="font-mono text-[11px] text-linen/55">
                Görsel kaynağı: muze.gov.tr · Çatalhöyük kazı alanı
              </p>
            </div>
          </div>

          {/* Stats + Water + Products */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Yüzölçümü", value: "2.090", unit: "km²" },
                { label: "Nüfus (TÜİK 2025)", value: "68.803", unit: "kişi" },
                { label: "Konya'ya Uzaklık", value: "44", unit: "km" },
                { label: "Ova Yüksekliği", value: "≈1.000", unit: "m" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-linen-border bg-surface p-4 shadow-sm"
                >
                  <p className="font-mono text-2xl font-bold text-pine tabular-nums">
                    {s.value}
                  </p>
                  <p className="font-mono text-[11px] font-medium text-turquoise">
                    {s.unit}
                  </p>
                  <p className="mt-1.5 text-xs text-ink-muted">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-turquoise/25 bg-turquoise/5 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-turquoise">
                  <Droplets className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-semibold text-pine">
                    Su ve İklim Yapısı
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-ink/80">
                  <strong>Çarşamba Çayı</strong> ve kanal sistemi,{" "}
                  <strong>Apa Barajı</strong> ile birlikte ovanın sulama düzenini
                  oluşturur. Karasal iklim nedeniyle yağış sınırlıdır; sulama
                  yönetimi üretimin en kritik başlığıdır.
                </p>
              </div>

              <div className="rounded-2xl border border-linen-border bg-surface p-5 space-y-3">
                <div className="flex items-center gap-2 text-melon-dark">
                  <Sprout className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-semibold text-pine">
                    Başlıca Ürünler
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CUMRA_PRODUCTS.map((p) => (
                    <span
                      key={p.name}
                      className={
                        p.highlight
                          ? "inline-flex items-center gap-1.5 rounded-full border border-melon bg-melon/15 px-3 py-1 text-xs font-semibold text-pine"
                          : "inline-flex items-center rounded-full border border-linen-border bg-linen px-3 py-1 text-xs font-medium text-ink/80"
                      }
                      title={p.badge}
                    >
                      {p.name}
                      {p.highlight && (
                        <span className="text-[10px] text-melon-dark">★</span>
                      )}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-ink-muted">
                  ★ <strong>Çumra kavunu</strong> coğrafi işaret tescilli olup
                  araştırmanın odak ürünüdür.
                </p>
              </div>
            </div>

            {/* 3-step timeline */}
            <div className="grid gap-3 sm:grid-cols-3">
              {CUMRA_TIMELINE.map((t) => (
                <div
                  key={t.year}
                  className="rounded-2xl border border-linen-border bg-surface p-4"
                >
                  <p className="font-mono text-lg font-bold text-terracotta tabular-nums">
                    {t.year}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {t.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ANA ÇERÇEVE — 4 İnteraktif Kart */}
      <section className="border-y border-linen-border bg-surface/70 py-20 editorial-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-turquoise">
              Bölüm 04 · Kavramsal Ana Çerçeve
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-pine sm:text-4xl">
              &ldquo;Yayım eğitimi, aile işletmesinin bütün bireylerine
              ulaşmalı&rdquo;
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Kartlara tıklayarak tarımsal bilginin aile içi karar yetkisi, gelir
              yönetimi ve sürdürülebilir üretim zincirindeki rolünü inceleyin.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FRAMEWORK_CARDS.map((card) => {
              const Icon = card.icon;
              const isSelected = activeFramework === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveFramework(card.id)}
                  className={`group text-left rounded-2xl border p-6 transition-all ${
                    isSelected
                      ? `${card.border} bg-surface shadow-editorial-lg -translate-y-1`
                      : "border-linen-border bg-surface/90 hover:border-pine/30 hover:shadow-editorial"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-ink-muted tabular-nums">
                      {card.id}
                    </span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.bg} ${card.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-pine">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    {card.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80">
                    {card.summary}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-linen-border pt-3">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${card.accent}`}
                    >
                      {card.metric}
                    </span>
                    <span className="text-[11px] font-medium text-ink-muted group-hover:text-pine">
                      {isSelected ? "Seçili" : "Detay →"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {FRAMEWORK_CARDS.filter((c) => c.id === activeFramework).map(
              (card) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 rounded-2xl border border-pine-border bg-pine p-6 text-linen sm:p-8"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="space-y-2 max-w-3xl">
                      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-melon">
                        Adım {card.id} · Saha Bağlantısı
                      </span>
                      <h4 className="font-serif text-2xl font-semibold">
                        {card.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-linen/80 sm:text-base">
                        {card.detail}
                      </p>
                    </div>
                    <div className="shrink-0 rounded-xl border border-melon/40 bg-pine-light px-5 py-3 text-center">
                      <p className="font-mono text-xs text-linen/60">
                        Ölçülen Gösterge
                      </p>
                      <p className="mt-1 font-mono text-lg font-bold text-melon tabular-nums">
                        {card.metric}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* TEMEL ÇIKARIMLAR */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Bölüm 11 · Araştırma Özeti
            </p>
            <h2 className="font-serif text-3xl font-semibold text-pine sm:text-4xl">
              Öne Çıkan Temel Çıkarımlar
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              Kadın üreticileri güçlendirmek yalnızca toplumsal bir gereklilik
              değil; kırsal ekonomiyi, üretim kalitesini ve işletmelerin
              sürdürülebilirliğini doğrudan artıran bir adımdır.
            </p>
            <div className="pt-2">
              <div className="rounded-2xl border border-terracotta/30 bg-terracotta/5 p-5">
                <div className="flex items-center gap-2 text-terracotta font-semibold text-xs uppercase tracking-wider">
                  <TrendingUp className="h-4 w-4" />
                  <span>Kritik Oran</span>
                </div>
                <p className="mt-2 font-mono text-3xl font-bold text-terracotta tabular-nums">
                  %{kpis.uninsuredPct.toFixed(1).replace(".", ",")}
                </p>
                <p className="mt-1 text-xs text-ink/75">
                  İncelenen 84 hane bireyinin yarısından fazlasında sosyal
                  güvence kaydı bulunmamaktadır.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {KEY_TAKEAWAYS.map((text, idx) => (
              <div
                key={idx}
                className="flex gap-4 rounded-2xl border border-linen-border bg-surface p-5 shadow-sm transition-colors hover:border-pine/30"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pine font-mono text-xs font-bold text-melon tabular-nums">
                  0{idx + 1}
                </span>
                <p className="text-sm leading-relaxed text-ink/85 sm:text-[15px]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTAL MODÜLLERİ */}
      <section className="border-t border-linen-border bg-surface/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-turquoise">
                İnteraktif Modüller
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-pine sm:text-3xl">
                Portalda Keşfedin
              </h2>
            </div>
            <Link
              href="/yarisma"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-pine px-4 py-2 text-xs font-semibold text-melon hover:bg-pine-light transition-colors"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Sınıf İçi Yarışmayı Aç</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PORTAL_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              return (
                <Link
                  key={sec.href}
                  href={sec.href}
                  className="group rounded-2xl border border-linen-border bg-surface p-6 shadow-sm transition-all hover:border-melon hover:shadow-editorial"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linen text-pine group-hover:bg-melon/20 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {sec.meta}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-pine group-hover:text-turquoise transition-colors">
                    {sec.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {sec.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-pine">
                    Sayfaya Git
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
