import { NextRequest, NextResponse } from "next/server";
import { buildQuizState } from "@/lib/quizServer";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const clientToken = request.nextUrl.searchParams.get("clientToken");
    const state = await buildQuizState(clientToken);
    return NextResponse.json(state, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (err) {
    console.error("GET /api/quiz/state error:", err);
    return NextResponse.json(
      { error: "Yarışma durumu alınamadı." },
      { status: 500 }
    );
  }
}
