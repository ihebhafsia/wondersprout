-- WonderSprout — scores de maîtrise utilisés par le moteur adaptatif.

create table public.topic_mastery (
  child_id uuid not null references public.child_profiles(id) on delete cascade,
  topic_id text not null check (topic_id in (
    'colors', 'shapes', 'numbers', 'alphabet', 'animals', 'food', 'sounds',
    'reading', 'addition', 'subtraction', 'time', 'multiplication', 'logic',
    'science', 'grammar', 'division', 'geography', 'fractions', 'geometry', 'history'
  )),
  mastery_score smallint not null default 0 check (mastery_score between 0 and 100),
  lessons_completed integer not null default 0 check (lessons_completed >= 0),
  questions_answered integer not null default 0 check (questions_answered >= 0),
  first_try_correct integer not null default 0 check (first_try_correct between 0 and questions_answered),
  hints_used integer not null default 0 check (hints_used between 0 and questions_answered),
  last_practiced_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (child_id, topic_id)
);

create trigger topic_mastery_set_updated_at before update on public.topic_mastery
for each row execute function public.set_updated_at();

alter table public.topic_mastery enable row level security;

create policy "Parents manage topic mastery" on public.topic_mastery
for all to authenticated
using (public.owns_child(child_id))
with check (public.owns_child(child_id));

grant select, insert, update, delete on public.topic_mastery to authenticated;
