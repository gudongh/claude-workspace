-- 방명록 테이블 (Supabase SQL Editor에 붙여 넣고 실행)
-- 테이블 이름: messages / 컬럼: id, name, content, created_at

create table if not exists public.messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(trim(name)) between 1 and 30),
  content    text not null check (char_length(trim(content)) between 1 and 300),
  created_at timestamptz not null default now()
);

create index if not exists messages_created_at_idx
  on public.messages (created_at desc);

-- RLS 켜기
alter table public.messages enable row level security;

-- 누구나 읽기
drop policy if exists "messages: anyone can read" on public.messages;
create policy "messages: anyone can read"
  on public.messages for select
  to anon, authenticated
  using (true);

-- 누구나 쓰기
drop policy if exists "messages: anyone can insert" on public.messages;
create policy "messages: anyone can insert"
  on public.messages for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) between 1 and 30
    and char_length(trim(content)) between 1 and 300
  );

-- update / delete 정책은 만들지 않음 → 작성 후 수정·삭제 불가
