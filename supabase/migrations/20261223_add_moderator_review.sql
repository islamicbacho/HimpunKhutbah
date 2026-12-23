begin;

-- Rollback: drop all three policies below, revoke UPDATE(status) on public.khutbahs,
-- then drop public.khutbah_moderators. This removes moderator assignments but no khutbah content.
create table if not exists public.khutbah_moderators (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.khutbah_moderators enable row level security;

revoke all on public.khutbah_moderators from anon, authenticated;
grant select on public.khutbah_moderators to authenticated;

drop policy if exists "Moderators can read own membership" on public.khutbah_moderators;
create policy "Moderators can read own membership"
  on public.khutbah_moderators
  for select
  to authenticated
  using (user_id = auth.uid());

grant update (status) on public.khutbahs to authenticated;

drop policy if exists "Moderators can read all khutbahs" on public.khutbahs;
create policy "Moderators can read all khutbahs"
  on public.khutbahs
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.khutbah_moderators
      where user_id = auth.uid()
    )
  );

drop policy if exists "Moderators can moderate pending khutbahs" on public.khutbahs;
create policy "Moderators can moderate pending khutbahs"
  on public.khutbahs
  for update
  to authenticated
  using (
    status = 'pending'
    and exists (
      select 1
      from public.khutbah_moderators
      where user_id = auth.uid()
    )
  )
  with check (
    status in ('published', 'rejected')
    and exists (
      select 1
      from public.khutbah_moderators
      where user_id = auth.uid()
    )
  );

commit;
