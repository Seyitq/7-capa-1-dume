"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Users, Zap } from "lucide-react";
import { QUIZ_AVATARS, getAvatarEmoji } from "@/components/quiz/quizConfig";
import type { QuizPlayer } from "@/lib/types";

interface LobbyJoinViewProps {
  players: QuizPlayer[];
  joining: boolean;
  error: string | null;
  onJoin: (nickname: string, avatar: string) => void;
  hostActive: boolean;
}

export function LobbyJoinView({
  players,
  joining,
  error,
  onJoin,
  hostActive,
}: LobbyJoinViewProps) {
  const [nickname, setNickname] = useState("");
  const [avatar, setAvatar] = useState(QUIZ_AVATARS[1].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) return;
    onJoin(nickname.trim(), avatar);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-melon/40 bg-pine-light px-4 py-1.5 text-xs font-semibold text-melon">
          <Zap className="h-3.5 w-3.5" />
          <span>Çift Ekranlı Canlı Yarışma</span>
        </div>
        <h1 className="font-serif text-4xl font-semibold text-linen sm:text-5xl">
          Tahtadan Oku, Telefondan İşaretle
        </h1>
        <p className="mx-auto max-w-xl text-sm text-linen/75 sm:text-base">
          Ortak havuza katılmak için rumuzunuzu yazıp bir avatar seçin.{" "}
          {hostActive
            ? "Sunucu bağlı — yarışma birazdan başlıyor!"
            : "Tüm sınıf aynı havuzda buluşur."}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Join form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-6 rounded-3xl border border-pine-border bg-pine-light p-6 shadow-editorial-lg sm:p-8 space-y-6"
        >
          <div className="space-y-2">
            <label
              htmlFor="quiz-nick"
              className="block text-xs font-semibold uppercase tracking-wider text-melon"
            >
              Adın / Rumuzun
            </label>
            <input
              id="quiz-nick"
              type="text"
              maxLength={24}
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Örn: ÇumraFatihi"
              autoComplete="off"
              className="w-full rounded-2xl border border-pine-border bg-pine px-4 py-3.5 text-base font-medium text-linen placeholder:text-linen/35 focus:border-melon focus:outline-none focus:ring-2 focus:ring-melon/30"
            />
          </div>

          <div className="space-y-2.5">
            <span className="block text-xs font-semibold uppercase tracking-wider text-melon">
              Avatar Seç
            </span>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {QUIZ_AVATARS.map((item) => {
                const selected = avatar === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAvatar(item.id)}
                    title={item.label}
                    className={`flex h-12 items-center justify-center rounded-xl border text-2xl transition-all ${
                      selected
                        ? "border-melon bg-melon/20 scale-105 shadow-md"
                        : "border-pine-border bg-pine/70 hover:border-linen/30"
                    }`}
                  >
                    {item.emoji}
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-terracotta/50 bg-terracotta/15 px-3.5 py-2.5 text-xs font-medium text-[#f5b9a2]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={joining || nickname.trim().length < 2}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-melon py-4 text-base font-bold text-pine shadow-lg transition-all hover:bg-[#eab140] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {joining ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Katılıyor...</span>
              </>
            ) : (
              <>
                <span>Havuza Katıl</span>
                <Zap className="h-5 w-5" />
              </>
            )}
          </button>
        </motion.form>

        {/* Live pool wall */}
        <div className="lg:col-span-6 rounded-3xl border border-pine-border bg-pine-light/60 p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-linen">
              <Users className="h-5 w-5 text-melon" />
              <h2 className="font-serif text-xl font-semibold">
                Ortak Havuz
              </h2>
            </div>
            <span className="rounded-full bg-melon/20 border border-melon/40 px-3 py-1 font-mono text-xs font-bold text-melon tabular-nums">
              {players.length} Katılımcı
            </span>
          </div>

          {players.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-pine-border py-12 text-center text-sm text-linen/50">
              İlk katılımcı sen ol! Havuza giren isimler burada anında görünür.
            </div>
          ) : (
            <div className="flex flex-wrap gap-2 max-h-64 overflow-y-auto pr-1">
              {players.map((p) => (
                <div
                  key={p.id}
                  className="inline-flex items-center gap-2 rounded-full border border-pine-border bg-pine px-3.5 py-1.5 text-sm font-medium text-linen"
                >
                  <span>{getAvatarEmoji(p.avatar)}</span>
                  <span>{p.nickname}</span>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-pine-border pt-4 text-xs text-linen/55 leading-relaxed">
            Hıza dayalı puanlama: Doğru cevapta{" "}
            <span className="font-mono text-melon">500 – 1000</span> puan
            (sunucu zaman damgası üzerinden hesaplanır, saat farkı hile
            oluşturmaz).
          </div>
        </div>
      </div>
    </div>
  );
}
