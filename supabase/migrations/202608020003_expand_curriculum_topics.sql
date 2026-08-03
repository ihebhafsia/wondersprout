-- WonderSprout — autorise les thèmes des parcours 5–10 ans dans les sessions.

alter table public.learning_sessions
drop constraint if exists learning_sessions_topic_id_check;

alter table public.learning_sessions
add constraint learning_sessions_topic_id_check
check (topic_id in (
  'colors', 'shapes', 'numbers', 'alphabet', 'animals', 'food', 'sounds',
  'reading', 'addition', 'subtraction', 'time', 'multiplication', 'logic',
  'science', 'grammar', 'division', 'geography', 'fractions', 'geometry', 'history'
));
