-- WonderSprout — fondation de données sécurisée pour les comptes parents.
-- À exécuter avec Supabase CLI ou dans l’éditeur SQL du projet.

create extension if not exists pgcrypto;

create table public.parent_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  locale text not null default 'fr' check (char_length(locale) between 2 and 10),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.child_profiles (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references auth.users(id) on delete cascade,
  nickname text not null check (char_length(nickname) between 1 and 40),
  slug text not null check (slug ~ '^[a-z0-9-]+$'),
  age_band text not null default '3-4' check (age_band in ('3-4', '5-6', '6-7')),
  avatar_key text not null default 'sunny-sprout',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (parent_id, slug)
);

create table public.child_settings (
  child_id uuid primary key references public.child_profiles(id) on delete cascade,
  muted boolean not null default false,
  reduced_motion boolean not null default false,
  high_contrast boolean not null default false,
  dyslexic_font boolean not null default false,
  daily_minutes smallint not null default 15 check (daily_minutes between 5 and 60),
  updated_at timestamptz not null default now()
);

create table public.child_progress (
  child_id uuid primary key references public.child_profiles(id) on delete cascade,
  stars integer not null default 0 check (stars >= 0),
  completed_topics text[] not null default '{}',
  badges text[] not null default '{}',
  sessions integer not null default 0 check (sessions >= 0),
  updated_at timestamptz not null default now()
);

create table public.learning_sessions (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.child_profiles(id) on delete cascade,
  topic_id text not null check (topic_id in ('colors', 'shapes', 'numbers', 'alphabet', 'animals', 'food')),
  stars_earned smallint not null default 0 check (stars_earned between 0 and 3),
  duration_seconds integer check (duration_seconds is null or duration_seconds between 0 and 7200),
  completed_at timestamptz not null default now(),
  idempotency_key uuid not null default gen_random_uuid(),
  unique (child_id, idempotency_key)
);

create table public.activity_attempts (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.child_profiles(id) on delete cascade,
  session_id uuid references public.learning_sessions(id) on delete cascade,
  topic_id text not null,
  question_index smallint not null check (question_index >= 0),
  correct boolean not null,
  attempts smallint not null default 1 check (attempts between 1 and 20),
  hint_used boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.parental_consents (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references auth.users(id) on delete cascade,
  consent_type text not null check (consent_type in ('terms', 'privacy', 'progress_storage', 'email_reports')),
  policy_version text not null,
  granted boolean not null,
  recorded_at timestamptz not null default now()
);

create index child_profiles_parent_idx on public.child_profiles(parent_id);
create index learning_sessions_child_completed_idx on public.learning_sessions(child_id, completed_at desc);
create index activity_attempts_child_created_idx on public.activity_attempts(child_id, created_at desc);
create index parental_consents_parent_idx on public.parental_consents(parent_id, recorded_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger parent_profiles_set_updated_at before update on public.parent_profiles
for each row execute function public.set_updated_at();
create trigger child_profiles_set_updated_at before update on public.child_profiles
for each row execute function public.set_updated_at();
create trigger child_settings_set_updated_at before update on public.child_settings
for each row execute function public.set_updated_at();
create trigger child_progress_set_updated_at before update on public.child_progress
for each row execute function public.set_updated_at();

create or replace function public.handle_new_parent()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.parent_profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_parent_created
after insert on auth.users
for each row execute function public.handle_new_parent();

create or replace function public.owns_child(target_child_id uuid)
returns boolean
language sql
stable
security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.child_profiles
    where id = target_child_id
      and parent_id = (select auth.uid())
  );
$$;

revoke all on function public.owns_child(uuid) from public;
grant execute on function public.owns_child(uuid) to authenticated;

alter table public.parent_profiles enable row level security;
alter table public.child_profiles enable row level security;
alter table public.child_settings enable row level security;
alter table public.child_progress enable row level security;
alter table public.learning_sessions enable row level security;
alter table public.activity_attempts enable row level security;
alter table public.parental_consents enable row level security;

create policy "Parents read their profile" on public.parent_profiles
for select to authenticated using ((select auth.uid()) = id);
create policy "Parents update their profile" on public.parent_profiles
for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "Parents read their children" on public.child_profiles
for select to authenticated using ((select auth.uid()) = parent_id);
create policy "Parents create their children" on public.child_profiles
for insert to authenticated with check ((select auth.uid()) = parent_id);
create policy "Parents update their children" on public.child_profiles
for update to authenticated using ((select auth.uid()) = parent_id) with check ((select auth.uid()) = parent_id);
create policy "Parents delete their children" on public.child_profiles
for delete to authenticated using ((select auth.uid()) = parent_id);

create policy "Parents manage child settings" on public.child_settings
for all to authenticated using (public.owns_child(child_id)) with check (public.owns_child(child_id));
create policy "Parents manage child progress" on public.child_progress
for all to authenticated using (public.owns_child(child_id)) with check (public.owns_child(child_id));
create policy "Parents manage learning sessions" on public.learning_sessions
for all to authenticated using (public.owns_child(child_id)) with check (public.owns_child(child_id));
create policy "Parents manage activity attempts" on public.activity_attempts
for all to authenticated using (public.owns_child(child_id)) with check (public.owns_child(child_id));

create policy "Parents read their consents" on public.parental_consents
for select to authenticated using ((select auth.uid()) = parent_id);
create policy "Parents record their consents" on public.parental_consents
for insert to authenticated with check ((select auth.uid()) = parent_id);

grant select, insert, update, delete on public.parent_profiles to authenticated;
grant select, insert, update, delete on public.child_profiles to authenticated;
grant select, insert, update, delete on public.child_settings to authenticated;
grant select, insert, update, delete on public.child_progress to authenticated;
grant select, insert, update, delete on public.learning_sessions to authenticated;
grant select, insert, update, delete on public.activity_attempts to authenticated;
grant select, insert on public.parental_consents to authenticated;
