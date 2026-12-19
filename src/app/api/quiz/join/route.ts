import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const supabase = createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase yapılandırması bulunamadı." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const clientToken = String(body?.clientToken ?? "").trim();
    const nickname = String(body?.nickname ?? "").trim();
    const avatar = String(body?.avatar ?? "wheat").trim();

    if (!clientToken) {
      return NextResponse.json(
        { error: "Geçersiz istemci kimliği." },
        { status: 400 }
      );
    }

    if (nickname.length < 2 || nickname.length > 24) {
      return NextResponse.json(
        { error: "Lütfen 2 ile 24 karakter arasında bir rumuz girin." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.rpc("join_quiz_pool", {
      p_client_token: clientToken,
      p_nickname: nickname,
      p_avatar: avatar,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Havuza katılım başarısız." },
        { status: 400 }
      );
    }

    return NextResponse.json({ ok: true, player: data });
  } catch (err) {
    console.error("POST /api/quiz/join error:", err);
    return NextResponse.json(
      { error: "İstek işlenirken hata oluştu." },
      { status: 500 }
    );
  }
}
