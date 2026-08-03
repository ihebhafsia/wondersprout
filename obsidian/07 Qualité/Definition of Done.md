---
tags:
  - qualité
  - tests
statut: actif
---

# Definition of Done

Une fonctionnalité est terminée uniquement si :

## Produit et pédagogie

- [ ] L’objectif pédagogique est unique et documenté.
- [ ] La consigne est compréhensible sans lecture.
- [ ] L’erreur produit un indice positif.
- [ ] La réussite ne dépend pas du hasard ou de la position mémorisée.
- [ ] Le contenu convient aux enfants de 3–4 ans.

## UX et accessibilité

- [ ] Les zones tactiles sont suffisamment grandes.
- [ ] Le parcours fonctionne au clavier.
- [ ] Le focus est visible.
- [ ] Le mode contraste élevé reste lisible.
- [ ] Le mode animations réduites est respecté.
- [ ] Le son coupé ne bloque aucune information essentielle.

## Technique

- [ ] TypeScript compile sans erreur.
- [ ] Les tests automatisés passent.
- [ ] Le parcours a été testé sur téléphone, tablette et ordinateur.
- [ ] Les médias sont compressés et chargés au bon moment.
- [ ] Le fonctionnement hors ligne se dégrade proprement.
- [ ] Les erreurs réseau n’effacent pas la progression locale.

## Données et sécurité

- [ ] Aucune donnée personnelle inutile n’est collectée.
- [ ] Toute nouvelle table exposée possède des politiques RLS.
- [ ] Les clés étrangères et filtres fréquents sont indexés.
- [ ] Le parent ne peut lire que les profils qui lui appartiennent.
- [ ] Aucun secret serveur n’est présent dans le navigateur.

