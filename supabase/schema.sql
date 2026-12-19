-- ============================================================================
-- 7 ÇAPA 1 DÜMEN — ÇİFT EKRANLI CANLI YARIŞMA VERİTABANI ŞEMASI (SUPABASE)
-- ============================================================================
-- Kullanım: Supabase Dashboard -> SQL Editor -> New Query -> Yapıştır ve Çalıştır.
-- Bu dosya tekrar çalıştırılabilir (idempotent) şekilde hazırlanmıştır.
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. YARIŞMA OTURUMU (Tek ortak oda: 'main')
create table if not exists public.quiz_sessions (
  id text primary key default 'main',
  status text not null default 'lobby'
    check (status in ('lobby', 'question', 'reveal', 'leaderboard', 'finished')),
  host_session_id text,
  host_name text,
  host_claimed_at timestamptz,
  current_question_index integer not null default -1,
  question_duration_sec integer not null default 20
    check (question_duration_sec between 5 and 120),
  question_started_at timestamptz,
  question_ends_at timestamptz,
  updated_at timestamptz not null default now()
);

insert into public.quiz_sessions (id, status, current_question_index, question_duration_sec)
values ('main', 'lobby', -1, 20)
on conflict (id) do nothing;

-- 2. HAVUZDAKİ KATILIMCILAR
create table if not exists public.quiz_players (
  id uuid primary key default gen_random_uuid(),
  session_id text not null default 'main'
    references public.quiz_sessions(id) on delete cascade,
  client_token text not null unique,
  nickname text not null check (char_length(nickname) between 1 and 28),
  avatar text not null default 'wheat',
  score integer not null default 0,
  streak integer not null default 0,
  joined_at timestamptz not null default now()
);

create index if not exists idx_quiz_players_session_score
  on public.quiz_players(session_id, score desc, joined_at asc);

-- 3. CEVAPLAR (Her soru için oyuncu başına tek cevap)
create table if not exists public.quiz_answers (
  id uuid primary key default gen_random_uuid(),
  session_id text not null default 'main'
    references public.quiz_sessions(id) on delete cascade,
  player_id uuid not null
    references public.quiz_players(id) on delete cascade,
  question_index integer not null check (question_index >= 0),
  selected_option integer not null check (selected_option between 0 and 3),
  is_correct boolean not null,
  points_awarded integer not null default 0,
  response_ms integer not null default 0,
  answered_at timestamptz not null default now(),
  unique (session_id, player_id, question_index)
);

create index if not exists idx_quiz_answers_session_q
  on public.quiz_answers(session_id, question_index);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLİTİKALARI
-- İstemciler tabloları okuyabilir (Realtime için gerekli); tüm yazmalar güvenli
-- atomik PostgreSQL RPC fonksiyonları üzerinden yapılır.
-- ============================================================================
alter table public.quiz_sessions enable row level security;
alter table public.quiz_players enable row level security;
alter table public.quiz_answers enable row level security;

drop policy if exists "quiz_sessions_read_all" on public.quiz_sessions;
create policy "quiz_sessions_read_all"
  on public.quiz_sessions for select
  to anon, authenticated
  using (true);

drop policy if exists "quiz_players_read_all" on public.quiz_players;
create policy "quiz_players_read_all"
  on public.quiz_players for select
  to anon, authenticated
  using (true);

drop policy if exists "quiz_answers_read_all" on public.quiz_answers;
create policy "quiz_answers_read_all"
  on public.quiz_answers for select
  to anon, authenticated
  using (true);

-- ============================================================================
-- ATOMİK RPC FONKSİYONLARI (SUNUCU ZAMAN DAMGASI & TEK SUNUCU KİLİDİ)
-- ============================================================================

-- A. Havuza katıl / rumuz güncelle
create or replace function public.join_quiz_pool(
  p_client_token text,
  p_nickname text,
  p_avatar text default 'wheat'
)
returns public.quiz_players
language plpgsql
security definer
set search_path = public
as $$
declare
  v_clean_nick text;
  v_player public.quiz_players;
begin
  v_clean_nick := btrim(coalesce(p_nickname, ''));
  if char_length(v_clean_nick) < 2 or char_length(v_clean_nick) > 24 then
    raise exception 'Rumuz 2 ile 24 karakter arasında olmalıdır.';
  end if;

  if coalesce(btrim(p_client_token), '') = '' then
    raise exception 'Geçersiz istemci anahtarı.';
  end if;

  insert into public.quiz_sessions (id) values ('main')
  on conflict (id) do nothing;

  insert into public.quiz_players (session_id, client_token, nickname, avatar)
  values ('main', p_client_token, v_clean_nick, coalesce(nullif(btrim(p_avatar), ''), 'wheat'))
  on conflict (client_token) do update
    set nickname = excluded.nickname,
        avatar = excluded.avatar
  returning * into v_player;

  return v_player;
end;
$$;

-- B. Tek sunucu kilidi alma (claim host)
create or replace function public.claim_quiz_host(
  p_host_session_id text,
  p_host_name text default 'Sunucu'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_session public.quiz_sessions;
begin
  if coalesce(btrim(p_host_session_id), '') = '' then
    return jsonb_build_object('ok', false, 'locked_by_other', false, 'error', 'Geçersiz oturum kimliği');
  end if;

  insert into public.quiz_sessions (id) values ('main')
  on conflict (id) do nothing;

  select * into v_session
  from public.quiz_sessions
  where id = 'main'
  for update;

  if v_session.host_session_id is not null and v_session.host_session_id <> p_host_session_id then
    return jsonb_build_object(
      'ok', false,
      'locked_by_other', true,
      'host_name', v_session.host_name
    );
  end if;

  -- Sunucuyu havuzdan oyuncu olarak çıkar
  delete from public.quiz_players
  where session_id = 'main' and client_token = p_host_session_id;

  update public.quiz_sessions
  set host_session_id = p_host_session_id,
      host_name = coalesce(nullif(btrim(p_host_name), ''), 'Sunucu'),
      host_claimed_at = now(),
      updated_at = now()
  where id = 'main'
  returning * into v_session;

  return jsonb_build_object(
    'ok', true,
    'locked_by_other', false,
    'session', to_jsonb(v_session)
  );
end;
$$;

-- C. Sunucu kilidini bırakma (sadece mevcut sunucu bırakabilir)
create or replace function public.release_quiz_host(
  p_host_session_id text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_session public.quiz_sessions;
begin
  select * into v_session
  from public.quiz_sessions
  where id = 'main'
  for update;

  if v_session.host_session_id is distinct from p_host_session_id then
    return jsonb_build_object('ok', false, 'error', 'Bu oturum aktif sunucu değil.');
  end if;

  update public.quiz_sessions
  set host_session_id = null,
      host_name = null,
      host_claimed_at = null,
      updated_at = now()
  where id = 'main'
  returning * into v_session;

  return jsonb_build_object('ok', true, 'session', to_jsonb(v_session));
end;
$$;

-- D. Sunucu oyun akış kontrolü (tüm zaman damgaları Postgres now() ile)
create or replace function public.advance_quiz_state(
  p_host_session_id text,
  p_action text,
  p_duration_sec integer default null,
  p_total_questions integer default 12
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_session public.quiz_sessions;
  v_now timestamptz := now();
  v_dur integer;
  v_next_idx integer;
begin
  select * into v_session
  from public.quiz_sessions
  where id = 'main'
  for update;

  if v_session.host_session_id is distinct from p_host_session_id then
    return jsonb_build_object('ok', false, 'error', 'Yetkisiz işlem: aktif sunucu değilsiniz.');
  end if;

  v_dur := coalesce(v_session.question_duration_sec, 20);

  if p_action = 'set_duration' then
    if p_duration_sec not in (15, 20, 30) then
      return jsonb_build_object('ok', false, 'error', 'Geçersiz süre seçimi.');
    end if;
    update public.quiz_sessions
    set question_duration_sec = p_duration_sec,
        updated_at = v_now
    where id = 'main'
    returning * into v_session;

  elsif p_action = 'start_game' then
    if p_duration_sec in (15, 20, 30) then
      v_dur := p_duration_sec;
    end if;
    delete from public.quiz_answers where session_id = 'main';
    update public.quiz_players set score = 0, streak = 0 where session_id = 'main';

    update public.quiz_sessions
    set status = 'question',
        current_question_index = 0,
        question_duration_sec = v_dur,
        question_started_at = v_now,
        question_ends_at = v_now + make_interval(secs => v_dur),
        updated_at = v_now
    where id = 'main'
    returning * into v_session;

  elsif p_action = 'end_question' then
    update public.quiz_sessions
    set status = 'reveal',
        question_ends_at = least(coalesce(question_ends_at, v_now), v_now),
        updated_at = v_now
    where id = 'main'
    returning * into v_session;

  elsif p_action = 'show_leaderboard' then
    if v_session.current_question_index + 1 >= p_total_questions then
      update public.quiz_sessions
      set status = 'finished',
          updated_at = v_now
      where id = 'main'
      returning * into v_session;
    else
      update public.quiz_sessions
      set status = 'leaderboard',
          updated_at = v_now
      where id = 'main'
      returning * into v_session;
    end if;

  elsif p_action = 'next_question' then
    v_next_idx := v_session.current_question_index + 1;
    if v_next_idx >= p_total_questions then
      update public.quiz_sessions
      set status = 'finished',
          updated_at = v_now
      where id = 'main'
      returning * into v_session;
    else
      update public.quiz_sessions
      set status = 'question',
          current_question_index = v_next_idx,
          question_started_at = v_now,
          question_ends_at = v_now + make_interval(secs => v_dur),
          updated_at = v_now
      where id = 'main'
      returning * into v_session;
    end if;

  elsif p_action = 'reset_game' then
    -- Skorları ve cevapları sıfırlar, havuzdaki oyuncular ve sunucu kalır
    delete from public.quiz_answers where session_id = 'main';
    update public.quiz_players set score = 0, streak = 0 where session_id = 'main';
    update public.quiz_sessions
    set status = 'lobby',
        current_question_index = -1,
        question_started_at = null,
        question_ends_at = null,
        updated_at = v_now
    where id = 'main'
    returning * into v_session;

  elsif p_action = 'reset_all' then
    -- Hem oyuncuları hem cevapları temizler, lobiye döner
    delete from public.quiz_answers where session_id = 'main';
    delete from public.quiz_players where session_id = 'main';
    update public.quiz_sessions
    set status = 'lobby',
        current_question_index = -1,
        question_started_at = null,
        question_ends_at = null,
        updated_at = v_now
    where id = 'main'
    returning * into v_session;

  else
    return jsonb_build_object('ok', false, 'error', 'Bilinmeyen sunucu komutu.');
  end if;

  return jsonb_build_object('ok', true, 'session', to_jsonb(v_session));
end;
$$;

-- E. Cevap gönderme ve sunucu zaman damgalı hız bazlı puanlama
-- Formül: Doğruysa 500 + ROUND(500 * MAX(0, remainingMs / totalDurationMs)), Yanlışsa 0
create or replace function public.submit_quiz_answer(
  p_client_token text,
  p_question_index integer,
  p_selected_option integer,
  p_is_correct boolean
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_session public.quiz_sessions;
  v_player public.quiz_players;
  v_now timestamptz := now();
  v_total_ms double precision;
  v_remaining_ms double precision;
  v_response_ms integer;
  v_points integer := 0;
  v_new_score integer;
  v_new_streak integer;
  v_inserted_id uuid;
  v_player_count integer;
  v_answer_count integer;
begin
  select * into v_session
  from public.quiz_sessions
  where id = 'main'
  for update;

  if v_session.status <> 'question' or v_session.current_question_index <> p_question_index then
    return jsonb_build_object('accepted', false, 'error', 'Bu soru şu anda cevaplamaya açık değil.');
  end if;

  select * into v_player
  from public.quiz_players
  where session_id = 'main' and client_token = p_client_token
  for update;

  if v_player.id is null then
    return jsonb_build_object('accepted', false, 'error', 'Havuzda kayıtlı oyuncu bulunamadı.');
  end if;

  -- Süre kontrolü (1.5 sn ağ gecikme toleransı; puan hesabında remaining_ms >= 0)
  v_total_ms := greatest(1000.0, extract(epoch from (v_session.question_ends_at - v_session.question_started_at)) * 1000.0);
  v_remaining_ms := extract(epoch from (v_session.question_ends_at - v_now)) * 1000.0;

  if v_remaining_ms < -1500.0 then
    return jsonb_build_object('accepted', false, 'error', 'Bu sorunun süresi doldu.');
  end if;

  v_response_ms := greatest(0, round(extract(epoch from (v_now - v_session.question_started_at)) * 1000.0)::integer);

  if p_is_correct then
    v_points := 500 + round(500.0 * greatest(0.0, least(1.0, v_remaining_ms / v_total_ms)))::integer;
    v_new_streak := v_player.streak + 1;
  else
    v_points := 0;
    v_new_streak := 0;
  end if;

  insert into public.quiz_answers (
    session_id,
    player_id,
    question_index,
    selected_option,
    is_correct,
    points_awarded,
    response_ms,
    answered_at
  ) values (
    'main',
    v_player.id,
    p_question_index,
    p_selected_option,
    p_is_correct,
    v_points,
    v_response_ms,
    v_now
  )
  on conflict (session_id, player_id, question_index) do nothing
  returning id into v_inserted_id;

  if v_inserted_id is null then
    return jsonb_build_object('accepted', false, 'duplicate', true, 'error', 'Bu soruyu zaten cevapladınız.');
  end if;

  update public.quiz_players
  set score = score + v_points,
      streak = v_new_streak
  where id = v_player.id
  returning score into v_new_score;

  -- Herkes cevapladıysa otomatik olarak sonuç ekranına geç
  select count(*) into v_player_count from public.quiz_players where session_id = 'main';
  select count(*) into v_answer_count from public.quiz_answers where session_id = 'main' and question_index = p_question_index;

  if v_player_count > 0 and v_answer_count >= v_player_count then
    update public.quiz_sessions
    set status = 'reveal',
        question_ends_at = v_now,
        updated_at = v_now
    where id = 'main';
  end if;

  return jsonb_build_object(
    'accepted', true,
    'duplicate', false,
    'points_awarded', v_points,
    'total_score', v_new_score,
    'streak', v_new_streak,
    'response_ms', v_response_ms,
    'all_answered', (v_player_count > 0 and v_answer_count >= v_player_count)
  );
end;
$$;

-- RPC İzinleri
grant execute on function public.join_quiz_pool(text, text, text) to anon, authenticated;
grant execute on function public.claim_quiz_host(text, text) to anon, authenticated;
grant execute on function public.release_quiz_host(text) to anon, authenticated;
grant execute on function public.advance_quiz_state(text, text, integer, integer) to anon, authenticated;
grant execute on function public.submit_quiz_answer(text, integer, integer, boolean) to anon, authenticated;

-- ============================================================================
-- SUPABASE REALTIME PUBLICATION AYARLARI
-- ============================================================================
alter table public.quiz_sessions replica identity full;
alter table public.quiz_players replica identity full;
alter table public.quiz_answers replica identity full;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'quiz_sessions'
  ) then
    alter publication supabase_realtime add table public.quiz_sessions;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'quiz_players'
  ) then
    alter publication supabase_realtime add table public.quiz_players;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'quiz_answers'
  ) then
    alter publication supabase_realtime add table public.quiz_answers;
  end if;
end;
$$;
