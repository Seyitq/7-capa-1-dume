import crypto from "crypto";
import { QUIZ_QUESTIONS } from "@data/quizQuestions";
import type {
  QuizAnswerSummary,
  QuizPlayer,
  QuizPublicQuestion,
  QuizSessionRow,
  QuizStatePayload,
} from "@/lib/types";
import { createSupabaseServerClient } from "@/lib/supabase";

export const QUIZ_SESSION_ID = "main";

export function verifyHostPin(inputPin: string): {
  ok: boolean;
  reason?: "NOT_CONFIGURED" | "INVALID_PIN";
} {
  const expected = process.env.HOST_SECRET_PIN;
  if (!expected || expected.trim() === "") {
    return { ok: false, reason: "NOT_CONFIGURED" };
  }

  const hashA = crypto
    .createHash("sha256")
    .update(inputPin.trim(), "utf8")
    .digest();
  const hashB = crypto
    .createHash("sha256")
    .update(expected.trim(), "utf8")
    .digest();

  if (crypto.timingSafeEqual(hashA, hashB)) {
    return { ok: true };
  }
  return { ok: false, reason: "INVALID_PIN" };
}

export async function buildQuizState(
  clientToken?: string | null
): Promise<QuizStatePayload> {
  const serverNow = new Date().toISOString();
  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return {
      configured: false,
      serverNow,
      session: null,
      players: [],
      totalPlayers: 0,
      currentQuestion: null,
      answerCount: 0,
      optionDistribution: [0, 0, 0, 0],
      myPlayer: null,
      myAnswer: null,
      myRank: null,
      pointsToNext: null,
      nextPlayerName: null,
      myCorrectCount: 0,
    };
  }

  const [sessionRes, playersRes] = await Promise.all([
    supabase
      .from("quiz_sessions")
      .select("*")
      .eq("id", QUIZ_SESSION_ID)
      .maybeSingle(),
    supabase
      .from("quiz_players")
      .select("id, client_token, nickname, avatar, score, streak, joined_at")
      .eq("session_id", QUIZ_SESSION_ID)
      .order("score", { ascending: false })
      .order("joined_at", { ascending: true }),
  ]);

  const session = (sessionRes.data as QuizSessionRow | null) ?? null;
  const rawPlayers = (playersRes.data ?? []) as Array<
    QuizPlayer & { client_token: string }
  >;

  const players: QuizPlayer[] = rawPlayers.map((p) => ({
    id: p.id,
    nickname: p.nickname,
    avatar: p.avatar,
    score: p.score,
    streak: p.streak,
    joined_at: p.joined_at,
  }));

  let myPlayer: QuizPlayer | null = null;
  let myRank: number | null = null;
  let pointsToNext: number | null = null;
  let nextPlayerName: string | null = null;
  let myCorrectCount = 0;

  if (clientToken) {
    const idx = rawPlayers.findIndex((p) => p.client_token === clientToken);
    if (idx !== -1) {
      myPlayer = players[idx];
      myRank = idx + 1;
      if (idx > 0) {
        pointsToNext = Math.max(0, players[idx - 1].score - myPlayer.score);
        nextPlayerName = players[idx - 1].nickname;
      }
      const correctRes = await supabase
        .from("quiz_answers")
        .select("id", { count: "exact", head: true })
        .eq("session_id", QUIZ_SESSION_ID)
        .eq("player_id", myPlayer.id)
        .eq("is_correct", true);
      myCorrectCount = correctRes.count ?? 0;
    }
  }

  let currentQuestion: QuizPublicQuestion | null = null;
  let answerCount = 0;
  const optionDistribution: [number, number, number, number] = [0, 0, 0, 0];
  let myAnswer: QuizAnswerSummary | null = null;

  if (
    session &&
    session.current_question_index >= 0 &&
    session.current_question_index < QUIZ_QUESTIONS.length
  ) {
    const q = QUIZ_QUESTIONS[session.current_question_index];
    const shouldReveal =
      session.status === "reveal" ||
      session.status === "leaderboard" ||
      session.status === "finished";

    currentQuestion = {
      index: session.current_question_index,
      total: QUIZ_QUESTIONS.length,
      category: q.category,
      question: q.question,
      options: q.options,
      ...(shouldReveal
        ? { correctIndex: q.correctIndex, explanation: q.explanation }
        : {}),
    };

    const answersRes = await supabase
      .from("quiz_answers")
      .select(
        "player_id, question_index, selected_option, is_correct, points_awarded, response_ms, answered_at"
      )
      .eq("session_id", QUIZ_SESSION_ID)
      .eq("question_index", session.current_question_index);

    const ansRows = answersRes.data ?? [];
    answerCount = ansRows.length;

    for (const row of ansRows) {
      if (row.selected_option >= 0 && row.selected_option <= 3) {
        optionDistribution[row.selected_option] += 1;
      }
      if (myPlayer && row.player_id === myPlayer.id) {
        myAnswer = {
          question_index: row.question_index,
          selected_option: row.selected_option,
          is_correct: row.is_correct,
          points_awarded: row.points_awarded,
          response_ms: row.response_ms,
          answered_at: row.answered_at,
        };
      }
    }
  }

  return {
    configured: true,
    serverNow,
    session,
    players,
    totalPlayers: players.length,
    currentQuestion,
    answerCount,
    optionDistribution,
    myPlayer,
    myAnswer,
    myRank,
    pointsToNext,
    nextPlayerName,
    myCorrectCount,
  };
}
