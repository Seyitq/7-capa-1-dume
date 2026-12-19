import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "7 Çapa 1 Dümen | Çumra Kadın Üreticiler Araştırma Portalı",
  description:
    "Konya Selçuk Üniversitesi Ziraat Fakültesi Tarımsal Yayım ve İletişim dersi kapsamında hazırlanan Kadın Üreticilerin Tarımsal Bilgiye Erişimi ve Karar Alma Süreçlerindeki Rolü (Konya-Çumra Saha Araştırması) interaktif portalı ve çift ekranlı canlı yarışma platformu.",
  keywords: [
    "7 Çapa 1 Dümen",
    "Çumra",
    "Kadın Üreticiler",
    "Tarımsal Yayım ve İletişim",
    "Selçuk Üniversitesi",
    "Likert Analizi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-linen text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
