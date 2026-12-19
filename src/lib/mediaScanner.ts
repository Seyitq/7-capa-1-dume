import fs from "fs";
import path from "path";
import type { GalleryImage } from "@/lib/types";

const ALLOWED_IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const VIDEO_EXT = new Set([".mp4", ".webm", ".mov"]);

const TURKISH_WORD_MAP: Record<string, string> = {
  cumra: "Çumra",
  ciftci: "Çiftçi",
  ciftciler: "Çiftçiler",
  calisma: "Çalışma",
  calismasi: "Çalışması",
  capa: "Çapa",
  dumen: "Dümen",
  tarlasi: "Tarlası",
  tarla: "Tarla",
  koy: "Köy",
  koyu: "Köyü",
  kadin: "Kadın",
  kadinlar: "Kadınlar",
  ureticiler: "Üreticiler",
  uretici: "Üretici",
  egitim: "Eğitim",
  egitimi: "Eğitimi",
  toplantisi: "Toplantısı",
  toplanti: "Toplantı",
  gorusme: "Görüşme",
  gorusmesi: "Görüşmesi",
  arazi: "Arazi",
  sulama: "Sulama",
  baraji: "Barajı",
  cayi: "Çayı",
  carsamba: "Çarşamba",
  catalhoyuk: "Çatalhöyük",
  alibeyhuyugu: "Alibeyhüyüğü",
  hayvancilik: "Hayvancılık",
  ahir: "Ahır",
  seracilik: "Seracılık",
  sera: "Sera",
  urunu: "Ürünü",
  urun: "Ürün",
  bugday: "Buğday",
  misir: "Mısır",
  havuc: "Havuç",
  pancari: "Pancarı",
  seker: "Şeker",
  kavun: "Kavun",
  kavunu: "Kavunu",
  fotografi: "Fotoğrafı",
  fotograf: "Fotoğraf",
  saha: "Saha",
  anket: "Anket",
  ekip: "Ekip",
  genel: "Genel",
  koyu_: "Köyü",
  hasat: "Hasat",
  ekim: "Ekim",
  dikim: "Dikim",
  gunu: "Günü",
  konya: "Konya",
  ovasi: "Ovası",
  selcuk: "Selçuk",
  universitesi: "Üniversitesi",
  ziraat: "Ziraat",
  fakultesi: "Fakültesi",
};

const CATEGORY_LABELS: Record<string, string> = {
  genel: "Genel",
  saha: "Saha Çalışması",
  anket: "Anket Görüşmeleri",
  ekip: "Ekip & Hazırlık",
};

export function filenameToTitle(filename: string): string {
  const base = path.parse(filename).name;
  const words = base
    .replace(/[_-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return "Saha Fotoğrafı";

  return words
    .map((word) => {
      const lower = word.toLocaleLowerCase("tr-TR");
      if (TURKISH_WORD_MAP[lower]) {
        return TURKISH_WORD_MAP[lower];
      }
      return lower.charAt(0).toLocaleUpperCase("tr-TR") + lower.slice(1);
    })
    .join(" ");
}

function walkImages(
  dir: string,
  rootDir: string,
  results: GalleryImage[]
): void {
  if (!fs.existsSync(dir)) return;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkImages(fullPath, rootDir, results);
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    const isVideo = VIDEO_EXT.has(ext);
    const isImage = ALLOWED_IMAGE_EXT.has(ext);
    if (!isImage && !isVideo) continue;

    const relativePath = path
      .relative(rootDir, fullPath)
      .split(path.sep)
      .join("/");
    const parts = relativePath.split("/");
    const encodedSrc = `/gallery/${parts
      .map((p) => encodeURIComponent(p))
      .join("/")}`;
    const categorySlug =
      parts.length > 1 ? parts[0].toLowerCase() : "genel";
    const category =
      CATEGORY_LABELS[categorySlug] ?? filenameToTitle(categorySlug);

    results.push({
      src: encodedSrc,
      filename: entry.name,
      title: filenameToTitle(entry.name),
      category,
      categorySlug,
      extension: ext.replace(".", "").toUpperCase(),
      mediaType: isVideo ? "video" : "image",
    });
  }
}

export function scanGalleryImages(): GalleryImage[] {
  const galleryRoot = path.join(process.cwd(), "public", "gallery");
  const results: GalleryImage[] = [];
  walkImages(galleryRoot, galleryRoot, results);
  return results.sort((a, b) => a.src.localeCompare(b.src, "tr"));
}

export function scanTeamPhotos(): Record<string, string> {
  const teamRoot = path.join(process.cwd(), "public", "team");
  const map: Record<string, string> = {};
  if (!fs.existsSync(teamRoot)) return map;

  const entries = fs.readdirSync(teamRoot, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile() || entry.name.startsWith(".")) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!ALLOWED_IMAGE_EXT.has(ext)) continue;
    const slug = path.parse(entry.name).name.toLowerCase();
    map[slug] = `/team/${encodeURIComponent(entry.name)}`;
  }
  return map;
}
