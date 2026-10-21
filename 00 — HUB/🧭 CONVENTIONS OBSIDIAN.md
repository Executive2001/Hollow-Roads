---
type: guide
status: canon
updated: 2026-09-24
tags:
- hollow-roads
- hub
- obsidian
title: 🧭 CONVENTIONS OBSIDIAN
section: HUB
---

# 🧭 CONVENTIONS OBSIDIAN

## Objectif

Cette page définit les conventions techniques du vault. Elles ne constituent pas du lore.

## Dossiers et fichiers

- les dossiers peuvent conserver un préfixe numérique pour imposer leur ordre ;
- les fichiers Markdown ne portent pas de préfixe numérique lorsqu'il sert seulement au tri ;
- un dossier de Chronique peut donc s'appeler `00 — LA CHUTE DU PROTECTEUR`, tandis que sa note principale s'appelle `LA CHUTE DU PROTECTEUR.md`.

## Propriétés YAML

Chaque note doit posséder au minimum :
- `title`
- `type`
- `status`
- `section`
- `tags`

Les notes appartenant à une Chronique possèdent aussi :
- `chronicle`

## Statuts

Ordre de stabilité :
1. `locked`
2. `canon`
3. `draft`
4. `resolved` pour une note de suivi terminée

`draft` ne veut pas dire faux : cela signifie que le contenu peut encore être modifié sans retcon formel.

## Liens

Utiliser un lien court seulement lorsque le nom de fichier est unique.

Pour les fichiers génériques répétés dans plusieurs Chroniques, utiliser le chemin complet :

`[[06 — CHRONIQUES DES CHASSEURS/00 — LA CHUTE DU PROTECTEUR/Gameplay|Gameplay]]`

Cela évite que plusieurs `Gameplay.md`, `Pitch.md` ou `Fins.md` deviennent ambigus.

## Aliases

Lorsqu'un fichier est renommé, son ancien nom peut rester dans `aliases` afin de préserver la recherche et les habitudes de navigation.

Les aliases ne doivent pas devenir une seconde nomenclature canonique.

## Titres

`title` correspond au titre humain de la note.

Le premier H1 doit rester cohérent avec ce titre, sauf cas volontairement documenté.

## Source de vérité

En cas de contradiction :
1. `11 — BIBLE DU CANON`
2. notes `locked`
3. notes `canon`
4. Chroniques et Histoire validées
5. notes `draft`
6. rapports/audits historiques

## Bases

Les fichiers `.base` du HUB servent de vues de travail.

Ils ne contiennent aucun canon propre : ils affichent les propriétés des notes.

## Rapports datés

Un audit ou rapport daté décrit l'état du vault au moment où il a été produit.

Ne jamais utiliser ses anciens nombres de fichiers ou ses anciennes priorités comme état courant du projet.

## Convention des tags : singulier et pluriel

Pour éviter les requêtes Dataview ambiguës :

- **singulier** = fiche d'entité individuelle : `personnage`, `objet`, `lieu`, `nation`, `religion`, `celeste`, etc. ;
- **pluriel** = index, catégorie, collection ou HUB : `personnages`, `objets`, `lieux`, `nations`, `religions`, `celestes`, etc.

Les tags techniques sont écrits **sans accents** lorsqu'une variante accentuée créerait un doublon (`dieux-paiens`, `celestes`).

Pour les nouveaux panthéons, utiliser en complément un tag de namespace explicite, par exemple `pantheon-varkhane`, afin d'éviter toute confusion avec l'espèce hybride [[Varkanes]].
<<<<<<< HEAD

## Vue graphique et maillage

- la vue graphique globale masque les dossiers de travail, rapports, images, exports, templates et archives ;
- les **orphelins sont masqués** dans la vue globale et activés seulement dans une vue de maintenance ;
- une note de contenu doit être reliée à son parent structurel lorsqu’un tel parent existe : période historique, Chronique, espèce, continent, catégorie de personnages ou projet ;
- un sous-type taxonomique doit remonter vers son type parent ;
- un index de catégorie doit pointer vers ses fiches lorsqu’elles vivent physiquement dans son dossier ;
- ne jamais ajouter un lien uniquement pour « embellir » le graphe : le lien doit exprimer une relation de navigation ou de lore réelle.

Configuration et filtres : [[00 — HUB/🕸️ VUE GRAPHIQUE — GUIDE|🕸️ VUE GRAPHIQUE — GUIDE]].
=======
>>>>>>> 3b0bd8caac424e0927d60d025dadc071b131169a
