-- schema.sql: creates the database table for saved bill splits.
-- Copy all of this, paste it into the SQL Editor in your Supabase project, and click Run.
-- It is safe to run more than once.

-- One row = one saved bill split. Money is stored in whole cents (like the app's math).
create table if not exists public.splits (
  id bigint generated always as identity primary key,
  -- Which user saved it. Filled in automatically with the logged-in user's id.
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  bill_cents integer not null check (bill_cents > 0),
  tip_percent numeric(6, 2) not null check (tip_percent >= 0 and tip_percent <= 100),
  tip_cents integer not null check (tip_cents >= 0),
  total_cents integer not null check (total_cents > 0),
  people integer not null check (people between 1 and 100),
  each_cents integer not null check (each_cents >= 0),
  animal text
);

-- Row Level Security: each user can only see, add, and delete THEIR OWN splits.
alter table public.splits enable row level security;

drop policy if exists "Users can view their own splits" on public.splits;
create policy "Users can view their own splits"
  on public.splits for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can add their own splits" on public.splits;
create policy "Users can add their own splits"
  on public.splits for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own splits" on public.splits;
create policy "Users can delete their own splits"
  on public.splits for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Let logged-in users use the table through the app (the policies above still apply).
grant select, insert, delete on public.splits to authenticated;

-- Makes "show my splits, newest first" fast.
create index if not exists splits_user_id_created_at_idx on public.splits (user_id, created_at desc);
