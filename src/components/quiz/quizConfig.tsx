export interface QuizOptionStyle {
  index: 0 | 1 | 2 | 3;
  letter: "A" | "B" | "C" | "D";
  shape: "triangle" | "diamond" | "circle" | "square";
  symbol: string;
  label: string;
  bgHex: string;
  bgClass: string;
  hoverClass: string;
}

export const QUIZ_OPTIONS: QuizOptionStyle[] = [
  {
    index: 0,
    letter: "A",
    shape: "triangle",
    symbol: "▲",
    label: "Üçgen",
    bgHex: "#C85A32",
    bgClass: "bg-[#C85A32]",
    hoverClass: "hover:bg-[#d8673e]",
  },
  {
    index: 1,
    letter: "B",
    shape: "diamond",
    symbol: "◆",
    label: "Elmas",
    bgHex: "#2A7B76",
    bgClass: "bg-[#2A7B76]",
    hoverClass: "hover:bg-[#32908a]",
  },
  {
    index: 2,
    letter: "C",
    shape: "circle",
    symbol: "●",
    label: "Daire",
    bgHex: "#D99B26",
    bgClass: "bg-[#D99B26]",
    hoverClass: "hover:bg-[#e5aa36]",
  },
  {
    index: 3,
    letter: "D",
    shape: "square",
    symbol: "■",
    label: "Kare",
    bgHex: "#2E6F40",
    bgClass: "bg-[#2E6F40]",
    hoverClass: "hover:bg-[#37824c]",
  },
];

export const QUIZ_AVATARS = [
  { id: "wheat", emoji: "🌾", label: "Buğday" },
  { id: "melon", emoji: "🍈", label: "Çumra Kavunu" },
  { id: "anchor", emoji: "⚓", label: "Çapa" },
  { id: "helm", emoji: "☸️", label: "Dümen" },
  { id: "tractor", emoji: "🚜", label: "Traktör" },
  { id: "sprout", emoji: "🌱", label: "Fide" },
  { id: "sun", emoji: "☀️", label: "Ova Güneşi" },
  { id: "drop", emoji: "💧", label: "Sulama" },
  { id: "bee", emoji: "🐝", label: "Arı" },
  { id: "carrot", emoji: "🥕", label: "Havuç" },
  { id: "cow", emoji: "🐄", label: "Hayvancılık" },
  { id: "owl", emoji: "🦉", label: "Bilge" },
];

export function getAvatarEmoji(id: string): string {
  return QUIZ_AVATARS.find((a) => a.id === id)?.emoji ?? "🌾";
}

export function ShapeGlyph({
  shape,
  className = "w-8 h-8",
}: {
  shape: "triangle" | "diamond" | "circle" | "square";
  className?: string;
}) {
  if (shape === "triangle") {
    return (
      <svg viewBox="0 0 36 36" fill="currentColor" className={className} aria-hidden="true">
        <path d="M18 4L33 30H3L18 4Z" />
      </svg>
    );
  }
  if (shape === "diamond") {
    return (
      <svg viewBox="0 0 36 36" fill="currentColor" className={className} aria-hidden="true">
        <path d="M18 2L34 18L18 34L2 18L18 2Z" />
      </svg>
    );
  }
  if (shape === "circle") {
    return (
      <svg viewBox="0 0 36 36" fill="currentColor" className={className} aria-hidden="true">
        <circle cx="18" cy="18" r="14" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" fill="currentColor" className={className} aria-hidden="true">
      <rect x="5" y="5" width="26" height="26" rx="3" />
    </svg>
  );
}
