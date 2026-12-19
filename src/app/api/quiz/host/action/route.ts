import { NextRequest, NextResponse } from "next/server";
import { QUIZ_QUESTIONS } from "@data/quizQuestions";
import { createSupabaseServerClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const ALLOWED_ACTIONS = new Set([
  "set_duration",
  "start_game",
  "end_question",
  "show_leaderboard",
  "next_question",
  "reset_game",
  "reset_all",
  "release_host",
]);

export async function POST(request: NextRequest) {
  const supabase = createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase bağlantısı yapılandırılmamış." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const hostSessionId = String(body?.hostSessionId ?? "").trim();
    const action = String(body?.action ?? "").trim();
    const durationSec =
      typeof body?.durationSec === "number" ? body.durationSec : null;

    if (!hostSessionId || !ALLOWED_ACTIONS.has(action)) {
      return NextResponse.json(
        { error: "Geçersiz sunucu komutu." },
        { status: 400 }
      );
    }

    if (action === "release_host") {
      const { data, error } = await supabase.rpc("release_quiz_host", {
        p_host_session_id: hostSessionId,
      });
      if (error || !data?.ok) {
        return NextResponse.json(
          { error: error?.message || data?.error || "Kilit bırakılamadı." },
          { status: 403 }
        );
      }
      return NextResponse.json({ ok: true, session: data.session });
    }

    const { data, error } = await supabase.rpc("advance_quiz_state", {
      p_host_session_id: hostSessionId,
      p_action: action,
      p_duration_sec: durationSec,
      p_total_questions: QUIZ_QUESTIONS.length,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Komut uygulanamadı." },
        { status: 500 }
      );
    }

    if (!data?.ok) {
      return NextResponse.json(
        { error: data?.error || "Yetkisiz sunucu komutu." },
        { status: 403 }
      );
    }

    return NextResponse.json({ ok: true, session: data.session });
  } catch (err) {
    console.error("POST /api/quiz/host/action error:", err);
    return NextResponse.json(
      { error: "İstek işlenirken hata oluştu." },
      { status: 500 }
    );
  }
}
