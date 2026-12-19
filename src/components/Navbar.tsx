"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Genel Bakış" },
  { href: "/bulgular", label: "Bulgular" },
  { href: "/likert", label: "Likert Analizi" },
  { href: "/anket-tablosu", label: "Anket Tablosu" },
  { href: "/makaleler", label: "Makaleler" },
  { href: "/galeri", label: "Galeri" },
  { href: "/ekip", label: "Ekip" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isDarkRoute =
    pathname === "/galeri" || pathname.startsWith("/yarisma");

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md transition-colors",
        isDarkRoute
          ? "bg-pine/85 border-pine-border/80 text-linen"
          : "bg-linen/85 border-linen-border/90 text-ink"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 group"
          onClick={() => setOpen(false)}
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-full border border-melon/60 bg-[#f9f6ee] shadow-sm transition-transform group-hover:scale-105">
            <img
              src="/brand/logo-7-capa-1-dumen.jpg"
              alt="7 Çapa 1 Dümen amblemi"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-base font-semibold tracking-tight">
              7 Çapa 1 Dümen
            </span>
            <span
              className={cn(
                "text-[10px] font-medium uppercase tracking-widest",
                isDarkRoute ? "text-linen/60" : "text-ink-muted"
              )}
            >
              Çumra Saha Araştırması
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
                  active
                    ? isDarkRoute
                      ? "bg-pine-light text-melon"
                      : "bg-pine text-linen"
                    : isDarkRoute
                    ? "text-linen/80 hover:bg-pine-light hover:text-linen"
                    : "text-ink/80 hover:bg-linen-border/50 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/yarisma"
            onClick={() => setOpen(false)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full bg-melon px-4 py-2 text-sm font-semibold text-pine shadow-sm transition-all hover:bg-[#e6aa38] hover:shadow-md active:scale-[0.98]",
              pathname.startsWith("/yarisma") && "ring-2 ring-melon/50 ring-offset-2 ring-offset-pine"
            )}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pine opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-pine" />
            </span>
            <Zap className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Canlı Yarışma</span>
            <span className="sm:hidden">Yarışma</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden transition-colors",
              isDarkRoute
                ? "border-pine-border text-linen hover:bg-pine-light"
                : "border-linen-border text-ink hover:bg-linen-border/40"
            )}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className={cn(
            "border-t lg:hidden",
            isDarkRoute
              ? "border-pine-border bg-pine text-linen"
              : "border-linen-border bg-linen text-ink"
          )}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? isDarkRoute
                        ? "bg-pine-light text-melon"
                        : "bg-pine text-linen"
                      : isDarkRoute
                      ? "text-linen/80 hover:bg-pine-light"
                      : "text-ink/85 hover:bg-linen-border/50"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
