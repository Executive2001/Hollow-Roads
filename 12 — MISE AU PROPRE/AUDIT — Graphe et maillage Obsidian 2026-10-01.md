---
type: audit
status: canon
title: AUDIT — Graphe et maillage Obsidian — 2026-10-01
section: MISE AU PROPRE
tags:
- hollow-roads
- mise-au-propre
- audit
- obsidian
- graphe
---

# AUDIT — Graphe et maillage Obsidian — 2026-10-01

## Objectif

Améliorer la lisibilité de la vue graphique sans fabriquer de relations de lore, puis corriger les notes de contenu strictement orphelines par des liens structurels explicites.

## Configuration du graphe

La configuration globale de `.obsidian/graph.json` utilise désormais :
- fichiers existants uniquement ;
- orphelins masqués ;
- pièces jointes et tags masqués ;
- filtre excluant les dossiers techniques `10`, `12`, `13`, `14`, `90`, `99` et le contexte Codex ;
- groupes séparés pour HUB, Bestiaire, Monde, Factions, Lore/Canon, Histoire, Chroniques, Hollow Roads et Personnages ;
- paramètres de forces adaptés à la taille actuelle du vault.

Voir [[00 — HUB/🕸️ VUE GRAPHIQUE — GUIDE|🕸️ VUE GRAPHIQUE — GUIDE]].

## Maillage corrigé

Les anciennes notes strictement orphelines de contenu ont été reliées à leurs parents structurels :
- événements historiques → période correspondante ;
- notes internes de Chroniques → Chronique correspondante ;
- sous-types de Néphilim → Néphilim ;
- règles des Cambions → Cambions et index hybride ;
- régions continentales → continent et géographie ;
- catégories de personnages → fiches physiques du dossier ;
- Pesée des Choix de lore → règle cosmologique de référence ;
- CANON — Mort → Bible du canon et fiche personnage ;
- index de production de Hollow Roads → projet principal.

Les notes techniques volontairement isolées restent intactes et sont exclues du graphe global.

## Harmonisation

- correction du tag `ordre-religieux` vers la convention existante `ordre_religieux` ;
- ajout des propriétés `title` et `section` manquantes dans deux anciens rapports de mise au propre ;
- ajout de règles de maillage dans [[00 — HUB/🧭 CONVENTIONS OBSIDIAN|🧭 CONVENTIONS OBSIDIAN]].

## Résultat

Après la passe :
- aucune note de contenu hors dossiers techniques n’est strictement orpheline ;
- les seuls orphelins restants appartiennent à `10 — PROJETS`, `12 — MISE AU PROPRE`, `13 — IMAGES`, `14 — WORLD ANVIL`, `90 — TEMPLATES` ou `99 — ARCHIVES` ;
- aucun lien wiki non résolu ou ambigu n’est introduit ;
- les index centraux de contenu possèdent désormais au moins un lien entrant.

## Audit final chiffré

- fichiers : **8310**
- notes Markdown : **2549**
- wikiliens : **8687**
- arêtes de graphe Markdown résolues : **7951**
- notes de contenu strictement orphelines : **0**
- orphelins techniques volontairement conservés : **56**
- wikiliens non résolus : **0**
- wikiliens ambigus : **0**
- ancres cassées : **0**
- liens Markdown locaux cassés : **0**
- frontmatter invalide : **0**
- propriétés obligatoires manquantes : **0**
- notes sans tags : **0**
- doublons de tags par convention de séparateur : **0**
- index centraux sans lien entrant : **0**
- index centraux sans lien sortant : **0**
- JSON invalides : **0**
- fichiers existants modifiés : **215**
- fichiers ajoutés : **2**
- fichiers supprimés : **0**
