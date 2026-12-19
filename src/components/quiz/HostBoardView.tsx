"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import confetti from "canvas-confetti";
import {
  ArrowRight,
  Award,
  Flame,
  LogOut,
  Play,
  RotateCcw,
  SkipForward,
  Trophy,
  Users,
} from "lucide-react";
import {
  QUIZ_OPTIONS,
  ShapeGlyph,
  getAvatarEmoji,
} from "@/components/quiz/quizConfig";
import type { QuizStatePayload } from "@/lib/types";

interface HostBoardViewProps {
  state: QuizStatePayload;
  remainingSec: number;
  totalSec: number;
  busy: boolean;
  onAction: (action: string, durationSec?: number) => Promise<void>;
}

export function HostBoardView({
  state,
  remainingSec,
  totalSec,
  busy,
  onAction,
}: HostBoardViewProps) {
  const [joinUrl, setJoinUrl] = useState("/yarisma");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setJoinUrl(`${window.location.origin}/yarisma`);
    }
  }, []);

  const session = state.session;
  const status = session?.status ?? "lobby";
  const q = state.currentQuestion;
  const top5 = state.players.slice(0, 5);
  const podium = state.players.slice(0, 3);

  useEffect(() => {
    if (status === "finished") {
      confetti({
        particleCount: 140,
        spread: 85,
        origin: { y: 0.6 },
        colors: ["#D99B26", "#2A7B76", "#C85A32", "#F7F5F0"],
      });
      const timer = setTimeout(() => {
        confetti({
          particleCount: 90,
          angle: 60,
          spread: 70,
          origin: { x: 0 },
          colors: ["#D99B26", "#2A7B76", "#F7F5F0"],
        });
        confetti({
          particleCount: 90,
          angle: 120,
          spread: 70,
          origin: { x: 1 },
          colors: ["#D99B26", "#C85A32", "#F7F5F0"],
        });
      }, 450);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const pct = totalSec > 0 ? Math.max(0, Math.min(100, (remainingSec / totalSec) * 100)) : 0;
  const maxVotes = Math.max(1, ...state.optionDistribution);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      {/* Top Host Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-pine-border bg-pine-light px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-melon px-3 py-1 text-xs font-bold text-pine">
            TAHTA / SUNUCU EKRANI
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-linen/80 tabular-nums">
            <Users className="h-3.5 w-3.5 text-melon" />
            {state.totalPlayers} Oyuncu
          </span>
          {q && (
            <span className="rounded-full border border-pine-border bg-pine px-3 py-1 font-mono text-xs font-semibold text-linen tabular-nums">
              SORU {q.index + 1} / {q.total}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              if (window.confirm("Skorları sıfırlayıp lobiye dönmek istiyor musunuz?")) {
                onAction("reset_game");
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-pine-border bg-pine px-3 py-1.5 text-xs font-medium text-linen/85 hover:border-melon hover:text-melon transition-colors disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Yarışmayı Sıfırla</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => onAction("release_host")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-terracotta/50 bg-terracotta/15 px-3 py-1.5 text-xs font-semibold text-[#f3b096] hover:bg-terracotta hover:text-white transition-colors disabled:opacity-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sunuculuktan Çık / Kilidi Bırak</span>
          </button>
        </div>
      </div>

      {/* LOBBY MODE */}
      {status === "lobby" && (
        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-3xl border border-melon/40 bg-white p-8 text-pine shadow-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta mb-4">
              Telefonunuzla Okutun
            </p>
            <div className="rounded-2xl border-4 border-pine p-4 bg-white">
              <QRCodeSVG value={joinUrl} size={230} level="M" fgColor="#13221C" />
            </div>
            <p className="mt-5 font-mono text-sm font-bold text-pine break-all text-center">
              {joinUrl}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-pine-border bg-pine-light p-8 space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-linen sm:text-4xl">
                    Katılımcı Havuzu
                  </h2>
                  <p className="text-sm text-linen/70">
                    Tüm oyuncular hazır olduğunda yarışmayı başlatın.
                  </p>
                </div>
                <span className="font-mono text-5xl font-bold text-melon tabular-nums">
                  {state.totalPlayers}
                </span>
              </div>

              {state.players.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-pine-border py-14 text-center text-base text-linen/45">
                  Oyuncuların QR kodu okutup katılması bekleniyor...
                </div>
              ) : (
                <div className="flex flex-wrap gap-2.5 max-h-60 overflow-y-auto pr-1">
                  {state.players.map((p) => (
                    <motion.div
                      key={p.id}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="inline-flex items-center gap-2 rounded-full border border-melon/30 bg-pine px-4 py-2 text-base font-semibold text-linen"
                    >
                      <span>{getAvatarEmoji(p.avatar)}</span>
                      <span>{p.nickname}</span>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-pine-border pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-linen/60">
                  Soru Süresi
                </p>
                <div className="inline-flex rounded-xl border border-pine-border bg-pine p-1">
                  {[15, 20, 30].map((sec) => {
                    const active = (session?.question_duration_sec ?? 20) === sec;
                    return (
                      <button
                        key={sec}
                        type="button"
                        disabled={busy}
                        onClick={() => onAction("set_duration", sec)}
                        className={`rounded-lg px-4 py-1.5 font-mono text-sm font-bold transition-colors tabular-nums ${
                          active
                            ? "bg-melon text-pine"
                            : "text-linen/70 hover:text-linen"
                        }`}
                      >
                        {sec}sn
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  onAction("start_game", session?.question_duration_sec ?? 20)
                }
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-melon px-8 py-4 text-lg font-bold text-pine shadow-xl transition-all hover:bg-[#e8ae3d] active:scale-[0.98] disabled:opacity-50"
              >
                <Play className="h-6 w-6 fill-current" />
                <span>Yarışmayı Başlat</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QUESTION MODE */}
      {status === "question" && q && (
        <div className="space-y-6">
          {/* Timer + Counters */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-pine-border bg-pine-light p-6">
            <div className="flex items-center gap-4">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-4 border-melon bg-pine font-mono text-3xl font-bold text-melon tabular-nums">
                {Math.ceil(remainingSec)}
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-melon">
                  SORU {q.index + 1} / {q.total}
                </p>
                <p className="text-sm font-medium text-linen/80">{q.category}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-2xl border border-pine-border bg-pine px-5 py-3 text-center">
                <p className="text-[11px] uppercase tracking-wider text-linen/60">
                  Cevaplayanlar
                </p>
                <p className="font-mono text-2xl font-bold text-turquoise tabular-nums">
                  {state.answerCount} / {state.totalPlayers}
                </p>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() => onAction("end_question")}
                className="inline-flex items-center gap-2 rounded-2xl border border-melon/60 bg-melon/15 px-5 py-3.5 text-sm font-bold text-melon hover:bg-melon hover:text-pine transition-colors"
              >
                <SkipForward className="h-4 w-4" />
                <span>Süreyi Bitir</span>
              </button>
            </div>
          </div>

          {/* Smooth progress bar */}
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-pine-light">
            <div
              className="h-full rounded-full transition-all duration-150"
              style={{
                width: `${pct}%`,
                backgroundColor: remainingSec <= 5 ? "#C85A32" : "#D99B26",
              }}
            />
          </div>

          {/* Giant Question */}
          <div className="rounded-3xl border border-pine-border bg-pine-light/90 px-8 py-12 text-center shadow-2xl">
            <h2 className="mx-auto max-w-5xl font-serif text-3xl font-semibold leading-snug text-linen sm:text-4xl lg:text-5xl">
              {q.question}
            </h2>
          </div>

          {/* 2x2 Options */}
          <div className="grid gap-4 md:grid-cols-2">
            {QUIZ_OPTIONS.map((opt) => (
              <div
                key={opt.index}
                className={`${opt.bgClass} flex items-center gap-5 rounded-3xl px-7 py-7 text-white shadow-xl`}
              >
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-black/20">
                  <ShapeGlyph shape={opt.shape} className="h-8 w-8" />
                  <span className="font-mono text-xs font-bold leading-none mt-0.5">
                    {opt.letter}
                  </span>
                </div>
                <p className="text-xl font-bold leading-snug sm:text-2xl">
                  {q.options[opt.index]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REVEAL MODE */}
      {status === "reveal" && q && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-pine-border bg-pine-light px-8 py-8 text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-melon mb-2">
              Doğru Cevap Açıklandı · SORU {q.index + 1} / {q.total}
            </p>
            <h2 className="font-serif text-2xl font-semibold text-linen sm:text-4xl">
              {q.question}
            </h2>
          </div>

          {/* Distribution Bars */}
          <div className="grid grid-cols-4 gap-4 items-end h-56 rounded-3xl border border-pine-border bg-pine-light/70 p-6">
            {QUIZ_OPTIONS.map((opt) => {
              const votes = state.optionDistribution[opt.index] ?? 0;
              const isCorrect = q.correctIndex === opt.index;
              const heightPct = Math.max(12, Math.round((votes / maxVotes) * 100));
              return (
                <div key={opt.index} className="flex flex-col items-center justify-end h-full gap-2">
                  <span className="font-mono text-xl font-bold text-linen tabular-nums">
                    {votes} {isCorrect && "✓"}
                  </span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${heightPct}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={`w-full max-w-[110px] rounded-t-2xl ${opt.bgClass} ${
                      isCorrect ? "ring-4 ring-white shadow-2xl" : "opacity-55"
                    }`}
                  />
                  <span className="font-mono text-xs font-bold text-linen/90">
                    {opt.letter} {opt.symbol}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Options with highlight */}
          <div className="grid gap-3 md:grid-cols-2">
            {QUIZ_OPTIONS.map((opt) => {
              const isCorrect = q.correctIndex === opt.index;
              return (
                <div
                  key={opt.index}
                  className={`${opt.bgClass} flex items-center justify-between gap-4 rounded-2xl px-6 py-5 text-white transition-all ${
                    isCorrect
                      ? "ring-4 ring-melon shadow-2xl scale-[1.01]"
                      : "opacity-35"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <ShapeGlyph shape={opt.shape} className="h-7 w-7 shrink-0" />
                    <span className="text-lg font-bold">
                      {opt.letter}. {q.options[opt.index]}
                    </span>
                  </div>
                  {isCorrect && (
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-pine shrink-0">
                      DOĞRU
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Explanation + Next */}
          <div className="flex flex-col gap-4 rounded-2xl border border-melon/40 bg-pine-light p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-melon">
                Saha Bulgusu Notu
              </p>
              <p className="mt-1 text-sm leading-relaxed text-linen/90 sm:text-base">
                {q.explanation}
              </p>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={() => onAction("show_leaderboard")}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-melon px-7 py-4 text-base font-bold text-pine shadow-lg hover:bg-[#eab140] transition-colors"
            >
              <span>
                {q.index + 1 >= q.total ? "Final Podyumunu Gör" : "Ara Skor Tablosu"}
              </span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* LEADERBOARD MODE */}
      {status === "leaderboard" && q && (
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="text-center space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-melon">
              Soru {q.index + 1} / {q.total} Sonrası
            </p>
            <h2 className="font-serif text-4xl font-semibold text-linen">
              Top 5 Liderlik Tablosu
            </h2>
          </div>

          <div className="space-y-3">
            {top5.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`flex items-center justify-between gap-4 rounded-2xl border px-6 py-4 ${
                  i === 0
                    ? "border-melon bg-melon/20 text-linen"
                    : "border-pine-border bg-pine-light text-linen"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full font-mono text-lg font-bold tabular-nums ${
                      i === 0
                        ? "bg-melon text-pine"
                        : "bg-pine text-linen/80 border border-pine-border"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="text-3xl">{getAvatarEmoji(p.avatar)}</span>
                  <div>
                    <p className="text-xl font-bold">{p.nickname}</p>
                    {p.streak >= 2 && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-melon">
                        <Flame className="h-3.5 w-3.5" />
                        {p.streak} seri
                      </span>
                    )}
                  </div>
                </div>
                <span className="font-mono text-3xl font-bold text-melon tabular-nums">
                  {p.score.toLocaleString("tr-TR")}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center pt-4">
            <button
              type="button"
              disabled={busy}
              onClick={() => onAction("next_question")}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-melon px-10 py-4 text-lg font-bold text-pine shadow-xl hover:bg-[#eab140] transition-colors"
            >
              <span>Sonraki Soru ({q.index + 2} / {q.total})</span>
              <ArrowRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}

      {/* FINISHED PODIUM */}
      {status === "finished" && (
        <div className="space-y-10 text-center">
          <div className="space-y-2">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-melon text-pine shadow-lg">
              <Trophy className="h-8 w-8" />
            </div>
            <h2 className="font-serif text-4xl font-semibold text-linen sm:text-5xl">
              Final Podyumu
            </h2>
            <p className="text-sm text-linen/70">
              7 Çapa 1 Dümen — Çumra Saha Araştırması Canlı Yarışma Şampiyonları
            </p>
          </div>

          {/* 2nd - 1st - 3rd Podium */}
          <div className="mx-auto grid max-w-3xl grid-cols-3 items-end gap-4 pt-6">
            {/* 2nd */}
            <div className="flex flex-col items-center">
              {podium[1] ? (
                <>
                  <span className="text-4xl mb-2">{getAvatarEmoji(podium[1].avatar)}</span>
                  <p className="font-bold text-linen truncate max-w-full">{podium[1].nickname}</p>
                  <p className="font-mono text-sm text-turquoise font-bold mb-2 tabular-nums">
                    {podium[1].score.toLocaleString("tr-TR")} p
                  </p>
                </>
              ) : null}
              <div className="flex h-36 w-full flex-col items-center justify-center rounded-t-3xl border border-pine-border bg-pine-light font-mono text-4xl font-bold text-linen/75">
                2
              </div>
            </div>

            {/* 1st */}
            <div className="flex flex-col items-center">
              {podium[0] ? (
                <>
                  <Award className="h-7 w-7 text-melon mb-1" />
                  <span className="text-5xl mb-2">{getAvatarEmoji(podium[0].avatar)}</span>
                  <p className="text-lg font-bold text-melon truncate max-w-full">
                    {podium[0].nickname}
                  </p>
                  <p className="font-mono text-base text-linen font-bold mb-2 tabular-nums">
                    {podium[0].score.toLocaleString("tr-TR")} p
                  </p>
                </>
              ) : null}
              <div className="flex h-48 w-full flex-col items-center justify-center rounded-t-3xl bg-melon font-mono text-5xl font-bold text-pine shadow-2xl">
                1
              </div>
            </div>

            {/* 3rd */}
            <div className="flex flex-col items-center">
              {podium[2] ? (
                <>
                  <span className="text-4xl mb-2">{getAvatarEmoji(podium[2].avatar)}</span>
                  <p className="font-bold text-linen truncate max-w-full">{podium[2].nickname}</p>
                  <p className="font-mono text-sm text-terracotta font-bold mb-2 tabular-nums">
                    {podium[2].score.toLocaleString("tr-TR")} p
                  </p>
                </>
              ) : null}
              <div className="flex h-28 w-full flex-col items-center justify-center rounded-t-3xl border border-pine-border bg-terracotta/80 font-mono text-4xl font-bold text-white">
                3
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={() => onAction("reset_game")}
              className="inline-flex items-center gap-2 rounded-2xl bg-melon px-7 py-3.5 text-sm font-bold text-pine hover:bg-[#eab140] transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Yeni Yarışma Başlat</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
