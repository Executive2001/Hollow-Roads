---
type: audit
status: resolved
title: Audit technique du vault 2026-12-22
section: MISE AU PROPRE
updated: 2026-12-22
tags: [hollow-roads, audit, obsidian, maintenance]
---

# Audit technique — 22 décembre 2026

## Périmètre

Archive source : `Hollow Roads.zip`. 3 181 notes Markdown avant intervention, 41 dossiers de Chroniques numérotés de 00 à 40. Aucun développement narratif, aucune modification des statuts canoniques, aucune suppression ou migration de fiche. Les fichiers Git sont conservés sans modification ni commit.

## Résultats

| Contrôle | Avant | Après |
|---|---:|---:|
| Cibles de wikiliens introuvables (occurrences) | 24 | 0 |
| Wikiliens à plusieurs cibles possibles (occurrences) | 306 | 0 |
| Nœuds Canvas vers fichiers inexistants | 4 | 0 |
| Entrées récentes Obsidian inexistantes | 5 | 0 |
| Canvas directement accessibles depuis leur index | 0 | 6 |
| Dashboards directement accessibles depuis leur index | 0 | 11 |
| En-têtes YAML invalides ou clés dupliquées | 0 | 0 |
| Collisions de chemins (casse / NFC) | 0 | 0 |
| Notes originales supprimées ou renommées | 0 | 0 |

## Choix de correction

- Les liens génériques entre fiches d'une même Chronique sont explicités par leur chemin complet.
- Loi de l’Ancrage : référence générale vers la fiche cosmologique du Monde ; les fiches de Lore et de la Chronique 00 restent intactes quant à leur contenu.
- Le Faux Dieu : les deux références ambiguës désignent la Chronique 09, et non le dossier historique.
- Darek et Akemi : renvoi vers leurs dossiers de personnages existants. Nahyra et Sahira : renvoi vers la section « Ilyrides : Sahrem libre » du catalogue des propositions. Aucun personnage ni statut nouveau n'est créé.
- Anciennes apostrophes et casses des Routes de l’Orage et de La Nuit des Rois : correction vers les fichiers présents.
- Chronologie globale : quatre chemins remplacés par les chemins actuels des Chroniques 04, 05, 09 et 22. Le remplacement de La Guerre des Ordres par Le Serment de Fer figure dans [[Chroniques — éléments à valider]]. Le Canvas conserve sa géométrie et ses arêtes.
- Les six Canvas et onze Bases sont liés dans leurs index. La liste des fichiers récents du poste de travail est débarrassée de cinq entrées inexistantes ; aucun réglage de plugin changé.

## Conservation volontaire et limites

- 52 groupes de noms de fichiers répétés (notes ou ressources), dont trois paires Markdown identiques : index Factions, Lieux, Personnages dans Images/Finales et Images/Prompts. Ils ont une fonction structurelle distincte et sont conservés. Les homonymes ne sont pas des doublons de contenu.
- 807 notes sans lien entrant univoque dans le relevé initial ; ce chiffre inclut les modèles, notes de travail et cibles de liens génériques. Il ne prouve pas qu'elles soient inutiles. Ne pas supprimer automatiquement.
- Les notes deprecated/superseded, anciens journaux, archives, métadonnées et divergences de terminologie restent en place : leur traitement relève du canon et non d'une réparation technique.
- Les 22 ancres Markdown internes de type wikilien et les 6 liens Markdown locaux existants ont été vérifiés. Les 6 Canvas et 11 Bases ont une syntaxe lisible. Validation statique : aucune ouverture réelle dans Obsidian, aucun test d'exécution des plugins ou de rendu des Bases.
- Le manifeste JSON adjacent enregistre chaque correction de référence, avec source et destination.

## Suite

Prochain chantier : audit du bestiaire (classification, espèces, sous-types, Alphas, hybrides, pouvoirs, faiblesses et contradictions canoniques). Aucun changement de lore ne fait partie de cette livraison.
