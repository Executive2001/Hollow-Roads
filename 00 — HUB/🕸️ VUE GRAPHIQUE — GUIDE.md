---
type: guide
status: canon
updated: 2026-10-01
tags:
- hollow-roads
- hub
- obsidian
- graphe
title: 🕸️ VUE GRAPHIQUE — GUIDE
section: HUB
---

# 🕸️ VUE GRAPHIQUE — GUIDE

## Objectif

Cette page documente la configuration recommandée de la vue graphique Obsidian. Elle concerne l’architecture du vault et ne constitue pas du lore.

## Vue globale — canon et contenu utile

Le filtre par défaut masque les zones techniques qui brouillent la lecture du graphe :

```text
-path:"10 — PROJETS" -path:"12 — MISE AU PROPRE" -path:"13 — IMAGES" -path:"14 — WORLD ANVIL" -path:"90 — TEMPLATES" -path:"99 — ARCHIVES" -file:"HOLLOW_ROADS_CONTEXT_FOR_CODEX"
```

Réglages de base :

- mots-clés : désactivés ;
- pièces jointes : désactivées ;
- fichiers existants uniquement : activé ;
- orphelins : désactivés ;
- flèches : désactivées ;
- seuil de fondu du texte : `0,18` ;
- taille des nœuds : `1,10` ;
- épaisseur des liens : `0,70` ;
- force centrale : `0,34` ;
- force de répulsion : `16` ;
- force de liaison : `0,72` ;
- distance des liens : `170`.

## Groupes

- `path:"00 — HUB"` — navigation et contrôle du vault.
- `path:"01 — BESTIAIRE"` — bestiaire.
- `path:"02 — MONDE"` — monde.
- `path:"03 — FACTIONS"` — factions.
- `(path:"04 — LORE" OR path:"11 — BIBLE DU CANON")` — lore et canon.
- `path:"05 — HISTOIRE DU MONDE"` — histoire.
- `path:"06 — CHRONIQUES DES CHASSEURS"` — Chroniques.
- `path:"07 — HOLLOW ROADS"` — projet principal.
- `path:"08 — PERSONNAGES"` — personnages.

`09 — OBJETS ET ÉQUIPEMENTS` reste volontairement neutre afin que les objets apparaissent comme des ponts entre les ensembles.

## Vue — Chroniques

Utiliser temporairement ce filtre :

```text
path:"06 — CHRONIQUES DES CHASSEURS" OR path:"08 — PERSONNAGES" OR path:"09 — OBJETS ET ÉQUIPEMENTS"
```

Cette vue sert à repérer les Chroniques isolées, les personnages transversaux et les objets qui relient plusieurs périodes.

## Vue — Monde et cosmologie

```text
path:"02 — MONDE" OR path:"04 — LORE" OR path:"11 — BIBLE DU CANON" OR path:"01 — BESTIAIRE/05 — DIEUX PAÏENS" OR path:"01 — BESTIAIRE/06 — INFERNAUX" OR path:"01 — BESTIAIRE/07 — CÉLESTES"
```

Cette vue sert au travail sur les dimensions, panthéons, Célestes, Infernaux et règles surnaturelles.

## Vue — Chasse aux orphelins

Utiliser le filtre suivant puis activer **Orphelins** :

```text
-path:"10 — PROJETS" -path:"12 — MISE AU PROPRE" -path:"13 — IMAGES" -path:"14 — WORLD ANVIL" -path:"90 — TEMPLATES" -path:"99 — ARCHIVES"
```

Un nœud isolé visible dans cette vue doit être classé dans l’un de ces cas :

1. note utile à relier ;
2. note volontairement autonome ;
3. note obsolète à archiver.

Les fichiers de travail, rapports, templates, images et archives peuvent rester orphelins lorsqu’ils sont volontairement exclus du graphe de contenu.

## Graphe local

Pour une fiche majeure comme [[Kaelor]], [[Aurelian]] ou une Chronique, commencer avec une profondeur **2**.

La profondeur 3 est à réserver aux recherches ponctuelles : sur un vault de cette taille elle redevient vite trop dense.

## Règle de maillage

Un lien doit exister parce qu’il aide la navigation ou exprime une relation de lore réelle. Le graphe est une conséquence de l’architecture du vault, jamais une raison d’inventer des relations.
