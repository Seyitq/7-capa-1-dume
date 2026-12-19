import { NextResponse } from "next/server";
import { scanGalleryImages } from "@/lib/mediaScanner";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const images = scanGalleryImages();
    return NextResponse.json({ images, total: images.length });
  } catch (err) {
    console.error("Gallery scan error:", err);
    return NextResponse.json(
      { images: [], total: 0, error: "Galeri klasörü okunamadı." },
      { status: 500 }
    );
  }
}
