"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Loader2,
  Trophy,
  XCircle,
} from "lucide-react";
import {
  QUIZ_OPTIONS,
  ShapeGlyph,
  getAvatarEmoji,
} from "@/components/quiz/quizConfig";
import type { QuizStatePayload } from "@/lib/types";

interface PlayerRemoteViewProps {
  state: QuizStatePayload;
  remainingSec: number;
  totalSec: number;
  submitting: boolean;
  onAnswer: (optionIndex: 0 | 1 | 2 | 3) => Promise<void>;
}

export function PlayerRemoteView({
  state,
  remainingSec,
  totalSec,
  submitting,
  onAnswer,
}: PlayerRemoteViewProps) {
  const [showQuestionOnPhone, setShowQuestionOnPhone] = useState(false);

  const status = state.session?.status ?? "lobby";
  const me = state.myPlayer;
  const q = state.currentQuestion;
  const myAnswer = state.myAnswer;
  const pct =
    totalSec > 0 ? Math.max(0, Math.min(100, (remainingSec / totalSec) * 100)) : 0;

  useEffect(() => {
    if (status === "finished" && state.myRank && state.myRank <= 3) {
      confetti({
        particleCount: 100,
        spread: 75,
        origin: { y: 0.65 },
        colors: ["#D99B26", "#2A7B76", "#C85A32"],
      });
    }
  }, [status, state.myRank]);

  if (!me) return null;

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-xl flex-col px-4 py-5">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-2 rounded-2xl border border-pine-border bg-pine-light px-4 py-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-xl">{getAvatarEmoji(me.avatar)}</span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-bold text-linen">{me.nickname}</p>
            {q && (
              <p className="font-mono text-[10px] text-melon tabular-nums">
                Soru {q.index + 1} / {q.total}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {me.streak >= 2 && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-terracotta/25 px-2 py-0.5 font-mono text-[11px] font-bold text-[#f3b096]">
              <Flame className="h-3 w-3" />
              {me.streak}
            </span>
          )}
          <span className="rounded-xl bg-pine px-3 py-1 font-mono text-sm font-bold text-melon tabular-nums">
            {me.score.toLocaleString("tr-TR")} p
          </span>
        </div>
      </div>

      {/* LOBBY WAIT */}
      {status === "lobby" && (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-10 space-y-6">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-melon bg-pine-light text-5xl">
            <span className="absolute inset-0 animate-ping rounded-full border border-melon/40" />
            {getAvatarEmoji(me.avatar)}
          </div>
          <div className="space-y-2">
            <h2 className="font-serif text-3xl font-semibold text-linen">
              Havuza Katıldın!
            </h2>
            <p className="text-sm text-linen/70 max-w-xs mx-auto">
              Gözün tahtada olsun — sunucu yarışmayı başlattığında renkli cevap
              butonları burada belirecek.
            </p>
          </div>

          <div className="w-full rounded-2xl border border-pine-border bg-pine-light/70 p-4 space-y-3">
            <p className="font-mono text-xs text-melon tabular-nums">
              Havuzdaki oyuncular ({state.totalPlayers})
            </p>
            <div className="flex flex-wrap justify-center gap-1.5 max-h-40 overflow-y-auto">
              {state.players.map((p) => (
                <span
                  key={p.id}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs ${
                    p.id === me.id
                      ? "bg-melon font-bold text-pine"
                      : "bg-pine text-linen/80"
                  }`}
                >
                  {getAvatarEmoji(p.avatar)} {p.nickname}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* QUESTION — Pure Thumb Remote Mode */}
      {status === "question" && q && !myAnswer && (
        <div className="flex-1 flex flex-col gap-3 pt-3">
          {/* Smooth slim timer bar */}
          <div className="h-2 w-full overflow-hidden rounded-full bg-pine-light">
            <div
              className="h-full rounded-full transition-all duration-150"
              style={{
                width: `${pct}%`,
                backgroundColor: remainingSec <= 5 ? "#C85A32" : "#D99B26",
              }}
            />
          </div>

          {/* Optional discreet question toggle (OFF by default) */}
          <div className="flex items-center justify-between text-[11px] text-linen/60">
            <span className="font-mono tabular-nums">
              Kalan: <strong className="text-melon">{Math.ceil(remainingSec)}sn</strong>
            </span>
            <button
              type="button"
              onClick={() => setShowQuestionOnPhone((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full border border-pine-border bg-pine-light px-2.5 py-1 text-[11px] text-linen/75 hover:text-melon transition-colors"
            >
              {showQuestionOnPhone ? (
                <>
                  <EyeOff className="h-3 w-3" />
                  <span>Soruyu gizle</span>
                </>
              ) : (
                <>
                  <Eye className="h-3 w-3" />
                  <span>Soruyu telefonda göster</span>
                </>
              )}
            </button>
          </div>

          {showQuestionOnPhone && (
            <div className="rounded-2xl border border-pine-border bg-pine-light p-4 text-sm font-medium leading-snug text-linen">
              {q.question}
            </div>
          )}

          {/* 4 Giant Thumb Buttons */}
          <div className="grid flex-1 grid-cols-2 gap-3 min-h-[380px]">
            {QUIZ_OPTIONS.map((opt) => (
              <button
                key={opt.index}
                type="button"
                disabled={submitting}
                onClick={() => onAnswer(opt.index)}
                className={`${opt.bgClass} ${opt.hoverClass} flex flex-col items-center justify-center gap-2 rounded-3xl p-4 text-white shadow-xl transition-transform active:scale-[0.96] disabled:opacity-60`}
              >
                {submitting ? (
                  <Loader2 className="h-10 w-10 animate-spin" />
                ) : (
                  <>
                    <ShapeGlyph shape={opt.shape} className="h-14 w-14 sm:h-16 sm:w-16" />
                    <span className="font-mono text-2xl font-bold">{opt.letter}</span>
                    {showQuestionOnPhone && (
                      <span className="text-center text-xs font-semibold leading-tight line-clamp-2 opacity-95">
                        {q.options[opt.index]}
                      </span>
                    )}
                  </>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ANSWER LOCKED */}
      {status === "question" && q && myAnswer && (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-10 space-y-5">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`${QUIZ_OPTIONS[myAnswer.selected_option]?.bgClass ?? "bg-melon"} flex h-28 w-28 items-center justify-center rounded-3xl text-white shadow-2xl`}
          >
            <ShapeGlyph
              shape={QUIZ_OPTIONS[myAnswer.selected_option]?.shape ?? "circle"}
              className="h-14 w-14"
            />
          </motion.div>
          <div className="space-y-1.5">
            <h2 className="font-serif text-3xl font-semibold text-linen">
              Cevabın kilitlendi!
            </h2>
            <p className="text-sm text-linen/70">
              Seçimin:{" "}
              <strong className="text-melon">
                {QUIZ_OPTIONS[myAnswer.selected_option]?.letter}{" "}
                {QUIZ_OPTIONS[myAnswer.selected_option]?.symbol}
              </strong>{" "}
              — Diğerleri bekleniyor...
            </p>
          </div>
          <Loader2 className="h-6 w-6 animate-spin text-melon/80" />
        </div>
      )}

      {/* REVEAL / LEADERBOARD RESULT */}
      {(status === "reveal" || status === "leaderboard") && q && (
        <div className="flex-1 flex flex-col justify-center py-6">
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`rounded-3xl p-8 text-center text-white shadow-2xl space-y-5 ${
              myAnswer?.is_correct ? "bg-emerald-quiz" : "bg-terracotta"
            }`}
          >
            {myAnswer?.is_correct ? (
              <CheckCircle2 className="mx-auto h-16 w-16" />
            ) : (
              <XCircle className="mx-auto h-16 w-16" />
            )}

            <div className="space-y-1">
              <h2 className="font-serif text-4xl font-bold">
                {myAnswer
                  ? myAnswer.is_correct
                    ? "Doğru!"
                    : "Yanlış"
                  : "Süre Doldu"}
              </h2>
              {myAnswer?.is_correct ? (
                <p className="font-mono text-2xl font-bold text-[#ffe599] tabular-nums">
                  +{myAnswer.points_awarded} Puan
                </p>
              ) : (
                <p className="text-base font-medium text-white/95">
                  Doğru cevap:{" "}
                  <strong className="font-mono">
                    {q.correctIndex !== undefined
                      ? `${QUIZ_OPTIONS[q.correctIndex].letter} ${QUIZ_OPTIONS[q.correctIndex].symbol}`
                      : "—"}
                  </strong>
                </p>
              )}
            </div>

            {me.streak >= 2 && myAnswer?.is_correct && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-4 py-1.5 text-sm font-bold">
                <Flame className="h-4 w-4 text-melon" />
                <span>{me.streak} doğru üst üste!</span>
              </div>
            )}

            <div className="rounded-2xl bg-black/20 p-4 space-y-1 text-sm">
              <p className="font-semibold">
                Şu an{" "}
                <span className="font-mono text-lg text-[#ffe599]">
                  {state.myRank ?? "—"}.
                </span>{" "}
                sıradasın
              </p>
              {state.myRank && state.myRank > 1 && state.pointsToNext !== null ? (
                <p className="text-xs text-white/85">
                  {state.myRank - 1}. sırayla ({state.nextPlayerName}) fark{" "}
                  <strong className="font-mono">
                    {state.pointsToNext.toLocaleString("tr-TR")}
                  </strong>{" "}
                  puan
                </p>
              ) : (
                <p className="text-xs text-[#ffe599] font-semibold">
                  Zirvedesin! Liderliği koru!
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* FINISHED */}
      {status === "finished" && (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-8 space-y-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-melon text-pine shadow-xl">
            <Trophy className="h-10 w-10" />
          </div>
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-melon">
              Yarışma Tamamlandı
            </p>
            <h2 className="font-serif text-4xl font-bold text-linen">
              {state.myRank}. Sıradasın!
            </h2>
            <p className="font-mono text-3xl font-bold text-melon tabular-nums">
              {me.score.toLocaleString("tr-TR")} Puan
            </p>
          </div>
          <div className="grid w-full grid-cols-2 gap-3">
            <div className="rounded-2xl border border-pine-border bg-pine-light p-4">
              <p className="text-xs text-linen/60">Doğru Sayısı</p>
              <p className="font-mono text-2xl font-bold text-turquoise tabular-nums">
                {state.myCorrectCount} / {q?.total ?? 12}
              </p>
            </div>
            <div className="rounded-2xl border border-pine-border bg-pine-light p-4">
              <p className="text-xs text-linen/60">Katılımcı</p>
              <p className="font-mono text-2xl font-bold text-linen tabular-nums">
                {state.totalPlayers}
              </p>
            </div>
          </div>
          <p className="text-xs text-linen/60">
            Final podyumunu tahtadan takip edebilirsiniz!
          </p>
        </div>
      )}
    </div>
  );
}
