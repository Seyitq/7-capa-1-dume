import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTrDecimal(value: number, digits = 2): string {
  return value.toLocaleString("tr-TR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatTrPercent(value: number, digits = 1): string {
  return `%${formatTrDecimal(value, digits)}`;
}

export function getLikertTierMeta(score: number): {
  tier: "low" | "medium" | "high";
  color: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  label: string;
} {
  if (score < 2.6) {
    return {
      tier: "low",
      color: "#C85A32",
      bgClass: "bg-terracotta/10",
      textClass: "text-terracotta",
      borderClass: "border-terracotta/30",
      label: "Düşük / Engel",
    };
  }
  if (score < 3.4) {
    return {
      tier: "medium",
      color: "#D99B26",
      bgClass: "bg-melon/15",
      textClass: "text-melon-dark",
      borderClass: "border-melon/40",
      label: "Orta / Kararsız",
    };
  }
  return {
    tier: "high",
    color: "#2A7B76",
    bgClass: "bg-turquoise/10",
    textClass: "text-turquoise",
    borderClass: "border-turquoise/30",
    label: "Yüksek / Güçlü",
  };
}
