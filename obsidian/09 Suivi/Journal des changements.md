---
tags:
  - suivi
  - changements
statut: actif
---

# Journal des changements

## 2026-08-02 — Moteur d’apprentissage adaptatif

- Calcul d’un score de maîtrise de 0 à 100 pour chaque matière.
- Prise en compte des essais, réussites immédiates et indices.
- Mission enfant choisie selon la notion la plus fragile.
- Recommandation parentale basée sur les résultats réels.
- Indices proposés plus tôt lorsque la maîtrise est faible.
- Compatibilité avec les anciens profils sans historique détaillé.
- Ajout de la table Supabase `topic_mastery` avec RLS.
- Ajout de tests d’intégration pour le score et la recommandation.

## 2026-08-02 — Matières adaptées à chaque âge

- Passage de 7 à 20 univers pédagogiques et de 21 à 60 questions.
- Attribution d’un catalogue spécifique à chacune des sept tranches d’âge.
- Ajout de lecture, additions, soustractions, temps, multiplication et logique.
- Ajout de sciences, grammaire, division, géographie, fractions, géométrie et histoire.
- Filtrage automatique des cartes, missions, progrès et récompenses selon l’âge.
- Ajout d’un affichage dédié aux réponses textuelles.
- Nouvelle migration Supabase autorisant les thèmes avancés dans les sessions.

## 2026-08-02 — Parcours par tranche d’âge

- Ajout des parcours 3–4, 4–5, 5–6, 6–7, 7–8, 8–9 et 9–10 ans.
- Sélecteur disponible à l’accueil et dans l’espace parent.
- Mission quotidienne et suggestion parentale adaptées au parcours.
- Synchronisation de la tranche d’âge avec le profil Supabase.
- Nouvelle migration élargissant la contrainte `age_band`.
- Conservation de l’accès à tous les univers, sans verrouillage.

## 2026-08-02 — Parcours de 10 niveaux

- Ajout de dix niveaux calculés à partir des étoiles existantes.
- Ajout du niveau actuel dans la barre principale.
- Ajout d’un résumé de progression sur le tableau de bord.
- Ajout d’une page responsive présentant les dix niveaux.
- Les niveaux restent encourageants et ne bloquent aucun contenu.
- Ajout de tests pour les niveaux 1, 7 et 10.

## 2026-08-02 — Nouvel univers « Sons »

- Ajout de « La cabane des sons » au jardin d’apprentissage.
- Trois activités vocales : A comme arbre, M comme maison et P comme pomme.
- Ajout d’indices positifs et de feedbacks français.
- Extension du jardin de récompenses à sept fleurs.
- Mise à jour du badge final pour tenir compte des sept univers.

## 2026-08-02 — Écran de réussite adaptatif

- Correction du dépassement vertical sur ordinateur portable.
- Élargissement du contenu pour éviter que le point d’exclamation soit isolé.
- Dimensionnement de Pip, du titre et des étoiles selon la hauteur disponible.
- Maintien du bouton « Voir mon jardin » dans la zone visible.
- Défilement vertical de secours uniquement sur les écrans très courts.

## 2026-08-02 — Navigation des leçons

- Ajout d’une flèche « Précédent » pour revoir la question précédente.
- Ajout d’une flèche « Suivant », déverrouillée après une bonne réponse.
- Conservation de la progression lors d’un retour en arrière.
- Adaptation mobile avec de grandes flèches et des libellés masqués sur petit écran.
- Ajout d’un test automatisé couvrant l’aller et le retour entre les questions.
