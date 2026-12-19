"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Monitor, Smartphone } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import { QUIZ_QUESTIONS } from "@data/quizQuestions";
import { LobbyJoinView } from "@/components/quiz/LobbyJoinView";
import { SecretHostBox } from "@/components/quiz/SecretHostBox";
import { HostBoardView } from "@/components/quiz/HostBoardView";
import { PlayerRemoteView } from "@/components/quiz/PlayerRemoteView";
import type { QuizStatePayload } from "@/lib/types";

const TOKEN_STORAGE_KEY = "capa_quiz_client_token";
const HOST_STORAGE_KEY = "capa_quiz_is_host";

function getOrCreateToken(): string {
  if (typeof window === "undefined") return "";
  let tok = window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
  if (!tok) {
    tok =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `tok-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(TOKEN_STORAGE_KEY, tok);
  }
  return tok;
}

export function QuizArena() {
  const [clientToken, setClientToken] = useState<string>("");
  const [state, setState] = useState<QuizStatePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [hostBusy, setHostBusy] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);
  const [isHostLocal, setIsHostLocal] = useState(false);
  const [remainingSec, setRemainingSec] = useState(20);
  const [previewMode, setPreviewMode] = useState<"none" | "host" | "player">("none");

  const clockOffsetRef = useRef<number>(0);

  const fetchState = useCallback(async (tok?: string) => {
    const activeTok = tok ?? clientToken;
    const qs = activeTok ? `?clientToken=${encodeURIComponent(activeTok)}` : "";
    try {
      const res = await fetch(`/api/quiz/state${qs}`, { cache: "no-store" });
      if (!res.ok) return;
      const data: QuizStatePayload = await res.json();
      if (data.serverNow) {
        clockOffsetRef.current = new Date(data.serverNow).getTime() - Date.now();
      }
      setState(data);
    } finally {
      setLoading(false);
    }
  }, [clientToken]);

  useEffect(() => {
    const tok = getOrCreateToken();
    setClientToken(tok);
    setIsHostLocal(window.sessionStorage.getItem(HOST_STORAGE_KEY) === "1");
    fetchState(tok);
  }, [fetchState]);

  // Supabase Realtime subscription + gentle 3s fallback sync
  useEffect(() => {
    if (!state?.configured || !clientToken) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    const channel = supabase
      .channel("quiz-room-main", {
        config: { presence: { key: clientToken } },
      })
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "quiz_sessions" },
        () => fetchState(clientToken)
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "quiz_players" },
        () => fetchState(clientToken)
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "quiz_answers" },
        () => fetchState(clientToken)
      )
      .on("broadcast", { event: "refresh" }, () => fetchState(clientToken))
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel.track({ online_at: new Date().toISOString() });
        }
      });

    const interval = setInterval(() => {
      fetchState(clientToken);
    }, 3000);

    return () => {
      clearInterval(interval);
      supabase.removeChannel(channel);
    };
  }, [state?.configured, clientToken, fetchState]);

  // Server-synced countdown timer
  const session = state?.session;
  const totalSec = session?.question_duration_sec ?? 20;

  useEffect(() => {
    if (!session || session.status !== "question" || !session.question_ends_at) {
      setRemainingSec(session?.question_duration_sec ?? 20);
      return;
    }

    const endMs = new Date(session.question_ends_at).getTime();
    let autoEnded = false;

    const tick = () => {
      const serverNowMs = Date.now() + clockOffsetRef.current;
      const diff = Math.max(0, (endMs - serverNowMs) / 1000);
      setRemainingSec(diff);

      // Host automatically ends question when server timer hits 0
      if (
        diff <= 0 &&
        !autoEnded &&
        session.host_session_id === clientToken &&
        isHostLocal
      ) {
        autoEnded = true;
        fetch("/api/quiz/host/action", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            hostSessionId: clientToken,
            action: "end_question",
          }),
        }).then(() => fetchState(clientToken));
      }
    };

    tick();
    const id = setInterval(tick, 120);
    return () => clearInterval(id);
  }, [session, clientToken, isHostLocal, fetchState]);

  const broadcastRefresh = async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    await supabase.channel("quiz-room-main").send({
      type: "broadcast",
      event: "refresh",
      payload: { ts: Date.now() },
    });
  };

  const handleJoin = async (nickname: string, avatar: string) => {
    setJoining(true);
    setJoinError(null);
    try {
      const res = await fetch("/api/quiz/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientToken, nickname, avatar }),
      });
      const data = await res.json();
      if (!res.ok) {
        setJoinError(data.error || "Havuza katılım başarısız.");
        return;
      }
      await fetchState(clientToken);
      await broadcastRefresh();
    } catch {
      setJoinError("Bağlantı hatası oluştu.");
    } finally {
      setJoining(false);
    }
  };

  const handleClaimHost = async (pin: string) => {
    const res = await fetch("/api/quiz/claim-host", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pin,
        hostSessionId: clientToken,
        hostName: state?.myPlayer?.nickname ?? "Sunucu",
      }),
    });
    const data = await res.json();

    if (res.status === 409 || data?.code === "HOST_LOCKED") {
      return { ok: false, locked: true, error: "Aktif bir sunucu zaten bağlı" };
    }
    if (!res.ok) {
      return { ok: false, error: data?.error || "Hatalı şifre" };
    }

    window.sessionStorage.setItem(HOST_STORAGE_KEY, "1");
    setIsHostLocal(true);
    await fetchState(clientToken);
    await broadcastRefresh();
    return { ok: true };
  };

  const handleHostAction = async (action: string, durationSec?: number) => {
    setHostBusy(true);
    try {
      const res = await fetch("/api/quiz/host/action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hostSessionId: clientToken,
          action,
          durationSec,
        }),
      });
      if (res.ok && action === "release_host") {
        window.sessionStorage.removeItem(HOST_STORAGE_KEY);
        setIsHostLocal(false);
      }
      await fetchState(clientToken);
      await broadcastRefresh();
    } finally {
      setHostBusy(false);
    }
  };

  const handleAnswer = async (optionIndex: 0 | 1 | 2 | 3) => {
    if (!state?.currentQuestion) return;
    setSubmitting(true);
    try {
      await fetch("/api/quiz/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientToken,
          questionIndex: state.currentQuestion.index,
          selectedOption: optionIndex,
        }),
      });
      await fetchState(clientToken);
      await broadcastRefresh();
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 text-linen/70">
        <Loader2 className="h-8 w-8 animate-spin text-melon" />
        <p className="text-sm">Canlı yarışma odası hazırlanıyor...</p>
      </div>
    );
  }

  // Graceful setup screen when Supabase env vars are not yet connected
  if (!state?.configured) {
    const sampleState: QuizStatePayload = {
      configured: false,
      serverNow: new Date().toISOString(),
      session: {
        id: "main",
        status: previewMode === "none" ? "lobby" : "question",
        host_session_id: "demo-host",
        host_name: "Önizleme Sunucu",
        host_claimed_at: new Date().toISOString(),
        current_question_index: 2,
        question_duration_sec: 20,
        question_started_at: new Date().toISOString(),
        question_ends_at: new Date(Date.now() + 18000).toISOString(),
        updated_at: new Date().toISOString(),
      },
      players: [
        { id: "1", nickname: "Elif_Kaptan", avatar: "helm", score: 2740, streak: 3, joined_at: "" },
        { id: "2", nickname: "CumraKavunu", avatar: "melon", score: 2510, streak: 2, joined_at: "" },
        { id: "3", nickname: "ToprakAna", avatar: "wheat", score: 2380, streak: 1, joined_at: "" },
      ],
      totalPlayers: 3,
      currentQuestion: {
        index: 2,
        total: QUIZ_QUESTIONS.length,
        category: QUIZ_QUESTIONS[2].category,
        question: QUIZ_QUESTIONS[2].question,
        options: QUIZ_QUESTIONS[2].options,
      },
      answerCount: 2,
      optionDistribution: [0, 0, 0, 2],
      myPlayer: { id: "2", nickname: "CumraKavunu", avatar: "melon", score: 2510, streak: 2, joined_at: "" },
      myAnswer: null,
      myRank: 2,
      pointsToNext: 230,
      nextPlayerName: "Elif_Kaptan",
      myCorrectCount: 2,
    };

    if (previewMode === "host") {
      return (
        <div>
          <div className="bg-melon text-pine px-4 py-2 text-center text-xs font-bold">
            Yerel Arayüz Önizlemesi (Sunucu Ekranı) — Gerçek zamanlı oyun için Supabase env ayarlarını ekleyin.{" "}
            <button onClick={() => setPreviewMode("none")} className="underline ml-2">Geri Dön</button>
          </div>
          <HostBoardView
            state={sampleState}
            remainingSec={18}
            totalSec={20}
            busy={false}
            onAction={async () => {}}
          />
        </div>
      );
    }

    if (previewMode === "player") {
      return (
        <div>
          <div className="bg-melon text-pine px-4 py-2 text-center text-xs font-bold">
            Yerel Arayüz Önizlemesi (Telefon Kumandası) — Gerçek zamanlı oyun için Supabase env ayarlarını ekleyin.{" "}
            <button onClick={() => setPreviewMode("none")} className="underline ml-2">Geri Dön</button>
          </div>
          <PlayerRemoteView
            state={sampleState}
            remainingSec={18}
            totalSec={20}
            submitting={false}
            onAnswer={async () => {}}
          />
        </div>
      );
    }

    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8">
        <div className="rounded-3xl border border-melon/40 bg-pine-light p-8 space-y-5 shadow-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-melon/15 border border-melon/40 px-3.5 py-1 text-xs font-semibold text-melon">
            <AlertCircle className="h-3.5 w-3.5" />
            <span>Supabase Bağlantısı Bekleniyor</span>
          </div>
          <h1 className="font-serif text-3xl font-semibold text-linen sm:text-4xl">
            Canlı Yarışma Altyapısı Hazır!
          </h1>
          <p className="text-sm leading-relaxed text-linen/80">
            Vercel serverless ortamında kesintisiz gerçek zamanlı senkronizasyon
            için <strong className="text-linen">Supabase Realtime</strong>{" "}
            kullanılır. Canlı sınıf yarışmasını aktif etmek için 3 kısa adımı
            tamamlayın:
          </p>
          <ol className="space-y-2.5 text-sm text-linen/85">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
              <span>
                Ücretsiz bir Supabase projesi açıp{" "}
                <code className="rounded bg-pine px-1.5 py-0.5 font-mono text-xs text-melon">
                  supabase/schema.sql
                </code>{" "}
                dosyasını SQL Editor&apos;de çalıştırın.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
              <span>
                <code className="rounded bg-pine px-1.5 py-0.5 font-mono text-xs text-melon">
                  .env.local
                </code>{" "}
                veya Vercel Environment Variables&apos;a{" "}
                <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
                <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
                ve <code className="font-mono text-xs">HOST_SECRET_PIN</code> değerlerini ekleyin.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
              <span>
                Sayfayı yenilediğinizde ortak havuz, sağ alttaki gizli sunucu
                kilidi, QR kod ve sunucu zaman damgalı hız puanlaması otomatik
                başlar.
              </span>
            </li>
          </ol>

          <div className="flex flex-wrap gap-3 pt-2 border-t border-pine-border">
            <button
              type="button"
              onClick={() => setPreviewMode("host")}
              className="inline-flex items-center gap-2 rounded-full bg-melon px-5 py-2.5 text-xs font-bold text-pine hover:bg-[#e8ae3d] transition-colors"
            >
              <Monitor className="h-4 w-4" />
              <span>Tahta Ekranını Önizle</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode("player")}
              className="inline-flex items-center gap-2 rounded-full border border-pine-border bg-pine px-5 py-2.5 text-xs font-bold text-linen hover:border-melon hover:text-melon transition-colors"
            >
              <Smartphone className="h-4 w-4" />
              <span>Telefon Kumandasını Önizle</span>
            </button>
          </div>
        </div>

        {/* Ready 12-question bank preview */}
        <div className="rounded-3xl border border-pine-border bg-pine-light/60 p-6 sm:p-8 space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-linen">
            Hazır Soru Havuzu ({QUIZ_QUESTIONS.length} Soru)
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {QUIZ_QUESTIONS.map((q, i) => (
              <div
                key={q.id}
                className="rounded-2xl border border-pine-border bg-pine/80 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-melon">
                  <span>SORU {i + 1}</span>
                  <span className="text-linen/50">{q.category}</span>
                </div>
                <p className="text-xs leading-relaxed text-linen/90">
                  {q.question}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const amIHost =
    Boolean(state.session?.host_session_id) &&
    state.session?.host_session_id === clientToken;

  // 1. Active Host Board
  if (amIHost) {
    return (
      <HostBoardView
        state={state}
        remainingSec={remainingSec}
        totalSec={totalSec}
        busy={hostBusy}
        onAction={handleHostAction}
      />
    );
  }

  // 2. Player in pool -> Phone Remote + Secret Host Box (fixed bottom-right)
  if (state.myPlayer) {
    return (
      <>
        <PlayerRemoteView
          state={state}
          remainingSec={remainingSec}
          totalSec={totalSec}
          submitting={submitting}
          onAnswer={handleAnswer}
        />
        <SecretHostBox onClaimHost={handleClaimHost} />
      </>
    );
  }

  // 3. Join Pool Lobby
  return (
    <LobbyJoinView
      players={state.players}
      joining={joining}
      error={joinError}
      onJoin={handleJoin}
      hostActive={Boolean(state.session?.host_session_id)}
    />
  );
}
