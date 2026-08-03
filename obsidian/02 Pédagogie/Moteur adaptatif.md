---
tags:
  - pédagogie
  - personnalisation
  - supabase
statut: actif
---

# Moteur d’apprentissage adaptatif

## Objectif

Proposer à Awes la matière la plus utile au bon moment, sans classement, punition ni blocage de contenu.

## Données observées

Pour chaque matière, le moteur conserve :

- le score de maîtrise de 0 à 100 ;
- le nombre de leçons terminées ;
- le nombre de questions traitées ;
- les réussites du premier coup ;
- les indices utilisés ;
- la date de dernière pratique.

## Calcul

- Une réussite au premier essai vaut 100 points.
- Une réussite au deuxième essai vaut 72 points.
- Une réussite après plusieurs essais vaut 45 points.
- Un indice utilisé retire 10 points, sans descendre sous 25.
- Une nouvelle leçon compte pour 40 % du score actualisé ; l’historique conserve 60 %.

Cette pondération évite qu’une seule mauvaise réponse efface les progrès précédents.

## Adaptation

- La mission enfant privilégie la matière la plus fragile du parcours quotidien.
- Le parent reçoit une recommandation parmi toutes les matières de la tranche d’âge.
- Une matière encore inconnue est proposée comme nouvelle découverte.
- Une matière sous 40 % reçoit plus rapidement un indice vocal et visuel.
- Les anciens profils sans historique utilisent leurs leçons terminées comme point de départ.

## Interprétation des scores

| Score | Libellé parent |
|---:|---|
| 0 | À découvrir |
| 1–39 | À renforcer |
| 40–64 | En progrès |
| 65–84 | En bonne voie |
| 85–100 | Bien maîtrisé |

## Stockage

Les données restent d’abord locales. Avec un compte parent, la table Supabase `topic_mastery` les synchronise par enfant et matière. La politique RLS vérifie que le profil appartient au parent connecté.

