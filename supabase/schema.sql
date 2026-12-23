create extension if not exists pgcrypto;

create table if not exists public.khutbahs (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 180),
  category text not null check (
    category in (
      'อีมานและอิบาดะฮ์',
      'ครอบครัวและสังคม',
      'จริยธรรมและหัวใจ',
      'อัลกุรอานและซุนนะฮ์',
      'เดือนสำคัญ',
      'เยาวชนและการศึกษา'
    )
  ),
  author text not null default '' check (char_length(author) <= 120),
  summary text not null default '' check (char_length(summary) <= 1000),
  first_content text not null check (
    char_length(btrim(first_content)) between 1 and 100000
  ),
  second_content text not null default '' check (
    char_length(second_content) <= 100000
  ),
  source_references text not null default '' check (char_length(source_references) <= 10000),
  status text not null default 'pending'
    check (status in ('pending', 'published', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists khutbahs_status_created_at_idx
  on public.khutbahs (status, created_at desc);

alter table public.khutbahs enable row level security;

grant usage on schema public to anon, authenticated;
revoke all on public.khutbahs from anon, authenticated;
grant select on public.khutbahs to anon, authenticated;
grant insert (
  title,
  category,
  author,
  summary,
  first_content,
  second_content,
  source_references,
  status
) on public.khutbahs to anon, authenticated;

drop policy if exists "Anyone can read published khutbahs" on public.khutbahs;
create policy "Anyone can read published khutbahs"
  on public.khutbahs
  for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "Anyone can submit pending khutbahs" on public.khutbahs;
create policy "Anyone can submit pending khutbahs"
  on public.khutbahs
  for insert
  to anon, authenticated
  with check (status = 'pending');
