-- =========================================================
-- Movie Gallery — Supabase schema
-- Run this once in your Supabase project's SQL Editor:
-- https://supabase.com/dashboard/project/_/sql/new
-- =========================================================

-- ---------------------------------------------------------
-- 1. FAVORITES TABLE
-- Each row is one movie one user has favorited.
-- ---------------------------------------------------------
create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  movie_id integer not null,
  movie_title text not null,
  poster_path text,
  vote_average numeric,
  created_at timestamptz not null default now(),

  -- a user can only favorite the same movie once
  unique (user_id, movie_id)
);

create index if not exists favorites_user_id_idx on public.favorites (user_id);

alter table public.favorites enable row level security;

-- Users can only see their own favorites
drop policy if exists "Users can view their own favorites" on public.favorites;
create policy "Users can view their own favorites"
  on public.favorites for select
  using (auth.uid() = user_id);

-- Users can only insert favorites for themselves
drop policy if exists "Users can insert their own favorites" on public.favorites;
create policy "Users can insert their own favorites"
  on public.favorites for insert
  with check (auth.uid() = user_id);

-- Users can only delete their own favorites
drop policy if exists "Users can delete their own favorites" on public.favorites;
create policy "Users can delete their own favorites"
  on public.favorites for delete
  using (auth.uid() = user_id);


-- ---------------------------------------------------------
-- 2. PROFILES TABLE
-- One row per user, kept in sync with auth.users automatically.
-- (Username is also stored in auth user_metadata, but a real
-- table makes it possible to query/join/display other users later.)
-- ---------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text,
  avatar_url text,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Automatically create a profile row whenever someone signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, username)
  values (new.id, new.raw_user_meta_data ->> 'username');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- ---------------------------------------------------------
-- 3. ROLES & ADMIN ACCESS
-- Adds a role column, a security-definer helper to check it
-- (avoids infinite RLS recursion), admin-wide RLS policies,
-- and a trigger that stops users from promoting themselves.
-- ---------------------------------------------------------
alter table public.profiles
  add column if not exists role text not null default 'user'
  check (role in ('user', 'admin'));

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Admins can see and manage every profile, not just their own
drop policy if exists "Admins can view all profiles" on public.profiles;
create policy "Admins can view all profiles"
  on public.profiles for select
  using (public.is_admin());

drop policy if exists "Admins can update all profiles" on public.profiles;
create policy "Admins can update all profiles"
  on public.profiles for update
  using (public.is_admin());

-- Stop a non-admin from granting themselves the admin role via
-- the normal "update your own profile" policy
create or replace function public.prevent_role_self_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    new.role = old.role;
  end if;
  return new;
end;
$$;

drop trigger if exists prevent_role_change on public.profiles;
create trigger prevent_role_change
  before update on public.profiles
  for each row execute procedure public.prevent_role_self_escalation();

-- Admins can see and delete any user's favorites
drop policy if exists "Admins can view all favorites" on public.favorites;
create policy "Admins can view all favorites"
  on public.favorites for select
  using (public.is_admin());

drop policy if exists "Admins can delete any favorite" on public.favorites;
create policy "Admins can delete any favorite"
  on public.favorites for delete
  using (public.is_admin());


-- ---------------------------------------------------------
-- 4. STORAGE — avatars bucket
-- Create the bucket itself in the dashboard (Storage → New bucket
-- → name "avatars" → Public bucket = ON), or run this:
-- ---------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- Anyone can view avatars (bucket is public), but only the owning
-- user can upload/update/delete files inside their own folder,
-- i.e. files at path "{user_id}/...".
drop policy if exists "Avatar images are publicly readable" on storage.objects;
create policy "Avatar images are publicly readable"
  on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "Users can upload their own avatar" on storage.objects;
create policy "Users can upload their own avatar"
  on storage.objects for insert
  with check (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Users can update their own avatar" on storage.objects;
create policy "Users can update their own avatar"
  on storage.objects for update
  using (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Users can delete their own avatar" on storage.objects;
create policy "Users can delete their own avatar"
  on storage.objects for delete
  using (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  );
