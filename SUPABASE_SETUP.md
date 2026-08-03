# Connexion de WonderSprout à Supabase

Le site reste entièrement utilisable en mode local sans configuration. Une fois Supabase connecté, les progrès d’Awes sont synchronisés avec le compte parent.

## Mise en route

1. Créez un projet Supabase.
2. Exécutez, dans l’ordre, tous les fichiers du dossier `supabase/migrations` dans l’éditeur SQL ou avec Supabase CLI.
3. Copiez `.env.example` vers `.env.local`.
4. Renseignez `VITE_SUPABASE_URL` et `VITE_SUPABASE_PUBLISHABLE_KEY` depuis les réglages API du projet.
5. Dans Auth > URL Configuration, ajoutez l’URL locale et l’URL de production aux redirections autorisées.
6. Redémarrez `npm run dev`.

## Sécurité

- Utilisez uniquement la clé **publishable/anon** dans le frontend.
- Ne placez jamais une clé `secret` ou `service_role` dans une variable `VITE_*`.
- Les règles RLS de la migration limitent chaque parent à ses propres profils enfants.
- Le profil enfant stocke un surnom et une tranche d’âge, pas une date de naissance complète.
- Le mode actuel n’enregistre aucune voix, photo ou position géographique.

## Authentification

L’espace parent utilise un lien magique envoyé par e-mail. Supabase conserve la session dans le navigateur et la renouvelle automatiquement. Le code parent `2468` reste une barrière locale entre l’espace enfant et l’espace parent ; il ne remplace pas l’authentification du compte.
