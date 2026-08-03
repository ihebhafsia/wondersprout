-- WonderSprout — étend les parcours d’âge et ajoute le thème Sons aux sessions.

alter table public.child_profiles
drop constraint if exists child_profiles_age_band_check;

alter table public.child_profiles
add constraint child_profiles_age_band_check
check (age_band in ('3-4', '4-5', '5-6', '6-7', '7-8', '8-9', '9-10'));

alter table public.learning_sessions
drop constraint if exists learning_sessions_topic_id_check;

alter table public.learning_sessions
add constraint learning_sessions_topic_id_check
check (topic_id in ('colors', 'shapes', 'numbers', 'alphabet', 'animals', 'food', 'sounds'));
