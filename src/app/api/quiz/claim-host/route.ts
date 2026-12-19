import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase";
import { verifyHostPin } from "@/lib/quizServer";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const pin = String(body?.pin ?? "");
    const hostSessionId = String(body?.hostSessionId ?? "").trim();
    const hostName = String(body?.hostName ?? "Sunucu").trim().slice(0, 28);

    if (!hostSessionId) {
      return NextResponse.json(
        { error: "Geçersiz oturum kimliği." },
        { status: 400 }
      );
    }

    const pinCheck = verifyHostPin(pin);
    if (!pinCheck.ok) {
      if (pinCheck.reason === "NOT_CONFIGURED") {
        return NextResponse.json(
          {
            code: "PIN_NOT_CONFIGURED",
            error: "Sunucu şifresi (HOST_SECRET_PIN) ortam değişkeninde tanımlı değil.",
          },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { code: "INVALID_PIN", error: "Sunucu şifresi hatalı." },
        { status: 401 }
      );
    }

    const supabase = createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json(
        {
          code: "SUPABASE_NOT_CONFIGURED",
          error: "Supabase bağlantısı yapılandırılmamış.",
        },
        { status: 503 }
      );
    }

    const { data, error } = await supabase.rpc("claim_quiz_host", {
      p_host_session_id: hostSessionId,
      p_host_name: hostName || "Sunucu",
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Sunuculuk alınamadı." },
        { status: 500 }
      );
    }

    if (data?.locked_by_other) {
      return NextResponse.json(
        {
          code: "HOST_LOCKED",
          message: "Aktif bir sunucu zaten bağlı",
          error: "Aktif bir sunucu zaten bağlı",
        },
        { status: 409 }
      );
    }

    if (!data?.ok) {
      return NextResponse.json(
        { error: data?.error || "Sunuculuk kilidi alınamadı." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      session: data.session,
    });
  } catch (err) {
    console.error("POST /api/quiz/claim-host error:", err);
    return NextResponse.json(
      { error: "Sunucu isteği işlenemedi." },
      { status: 500 }
    );
  }
}
