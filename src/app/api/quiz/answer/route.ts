import { NextRequest, NextResponse } from "next/server";
import { QUIZ_QUESTIONS } from "@data/quizQuestions";
import { createSupabaseServerClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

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
    const clientToken = String(body?.clientToken ?? "").trim();
    const questionIndex = Number(body?.questionIndex);
    const selectedOption = Number(body?.selectedOption);

    if (
      !clientToken ||
      !Number.isInteger(questionIndex) ||
      questionIndex < 0 ||
      questionIndex >= QUIZ_QUESTIONS.length ||
      !Number.isInteger(selectedOption) ||
      selectedOption < 0 ||
      selectedOption > 3
    ) {
      return NextResponse.json(
        { error: "Geçersiz cevap verisi." },
        { status: 400 }
      );
    }

    // Doğruluk kontrolü tamamen sunucu tarafında yapılır
    const isCorrect =
      QUIZ_QUESTIONS[questionIndex].correctIndex === selectedOption;

    const { data, error } = await supabase.rpc("submit_quiz_answer", {
      p_client_token: clientToken,
      p_question_index: questionIndex,
      p_selected_option: selectedOption,
      p_is_correct: isCorrect,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Cevap kaydedilemedi." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: Boolean(data?.accepted),
      ...data,
    });
  } catch (err) {
    console.error("POST /api/quiz/answer error:", err);
    return NextResponse.json(
      { error: "Cevap işlenirken hata oluştu." },
      { status: 500 }
    );
  }
}
