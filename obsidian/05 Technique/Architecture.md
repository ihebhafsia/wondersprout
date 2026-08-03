---
tags:
  - architecture
  - supabase
  - pwa
statut: actif
---

# Architecture technique

## Architecture actuelle

- Frontend : React 19, TypeScript et Vite.
- Interface : CSS personnalisé et icônes Lucide.
- Données pédagogiques : objets TypeScript locaux.
- Audio : API `speechSynthesis` du navigateur.
- Stockage local : progression et réglages dans le navigateur.
- Cloud : Supabase Auth et PostgreSQL avec RLS.
- PWA : manifeste et service worker présents.
- Tests : Vitest et Testing Library.

## Direction recommandée

```text
Interface enfant
  → moteur d’activités
    → catalogue pédagogique versionné
    → gestionnaire audio
    → journal local hors ligne
      → synchronisation Supabase
        → tableau de bord parent
```

## Évolution des données

La base actuelle stocke surtout un résumé de progression. Pour produire de vraies forces, faiblesses et recommandations, ajouter plus tard deux concepts :

- **Sessions d’apprentissage** : enfant, début, fin, durée et appareil.
- **Tentatives d’activité** : session, activité, notion, résultat, nombre d’aides et date.
- **Maîtrise par matière** : score consolidé, réussites du premier coup, indices et dernière pratique.

Règles pour la future migration :

- Horodatages en `timestamptz`.
- Contraintes explicites pour les valeurs autorisées.
- Index sur chaque clé étrangère.
- Index composite pour les lectures parentales, par exemple enfant puis date décroissante.
- RLS sur toutes les données enfant, reliée au parent authentifié.
- Appels `auth.uid()` enveloppés dans un `select` dans les politiques RLS.
- Aucun identifiant sensible ou clé de service dans le frontend.

La table `topic_mastery` matérialise maintenant le score adaptatif afin d’éviter de recalculer tout l’historique à chaque ouverture du tableau de bord.

## Audio

Créer un gestionnaire central qui :

- joue des fichiers français préenregistrés ;
- utilise la synthèse vocale uniquement en secours ;
- empêche deux voix de parler en même temps ;
- respecte le mode muet ;
- précharge l’activité courante et libère le reste.

## Performance

- Convertir les grandes illustrations en WebP ou AVIF avec une taille adaptée à l’écran.
- Charger les univers et jeux non ouverts à la demande.
- Mettre en cache le catalogue essentiel et les petits médias de démarrage.
- Éviter de précharger toute la bibliothèque audio.
- Tester régulièrement sur téléphone d’entrée de gamme et connexion lente.

## Sécurité

- Utiliser uniquement la clé publique Supabase côté navigateur.
- Garder RLS active sur chaque table exposée.
- Valider les entrées côté base et application.
- Limiter les données collectées à ce qui sert réellement à l’apprentissage.
- Journaliser les erreurs techniques sans contenu personnel de l’enfant.
