-- Optional AP CareerPilot cloud schema. Apply only to a dedicated Supabase project.
create extension if not exists pgcrypto;
create table if not exists public.career_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  profile jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create table if not exists public.career_resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'My resume',
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.career_opportunities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  company text not null,
  location text,
  source_url text,
  description text,
  status text not null default 'Interested'
    check (status in ('Interested','Saved','Applied','Assessment','Interview','Offer','Rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.career_practice_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null,
  role text,
  question text not null,
  answer text not null,
  created_at timestamptz not null default now()
);
create index if not exists career_resumes_user_updated_idx on public.career_resumes(user_id, updated_at desc);
create index if not exists career_opportunities_user_created_idx on public.career_opportunities(user_id, created_at desc);
create index if not exists career_practice_user_created_idx on public.career_practice_sessions(user_id, created_at desc);
alter table public.career_profiles enable row level security;
alter table public.career_resumes enable row level security;
alter table public.career_opportunities enable row level security;
alter table public.career_practice_sessions enable row level security;
grant select, insert, update, delete on public.career_profiles to authenticated;
grant select, insert, update, delete on public.career_resumes to authenticated;
grant select, insert, update, delete on public.career_opportunities to authenticated;
grant select, insert, update, delete on public.career_practice_sessions to authenticated;
drop policy if exists "Users manage own career profile" on public.career_profiles;
create policy "Users manage own career profile" on public.career_profiles for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users manage own resumes" on public.career_resumes;
create policy "Users manage own resumes" on public.career_resumes for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users manage own opportunities" on public.career_opportunities;
create policy "Users manage own opportunities" on public.career_opportunities for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users manage own practice sessions" on public.career_practice_sessions;
create policy "Users manage own practice sessions" on public.career_practice_sessions for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
