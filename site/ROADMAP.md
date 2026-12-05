# A350-900 · ATPL 3D — feuille de route

Site statique (Three.js vendorisé) : un A350-900 modélisé en 3D, navigable par matière ATPL (EASA) → chapitre → élément.
Servir le dossier `site/` avec un serveur HTTP (`npx serve site` ou `python3 -m http.server -d site`), les modules ES ne se chargent pas en `file://`.

## Structure
- `index.html`, `css/app.css` : coque de l'application.
- `js/a350.js` : modèle procédural (cotes réelles : L 66,8 m, envergure 64,75 m, H 17,05 m, fuselage Ø ≈ 5,96 m).
- `js/systems.js` : couches de systèmes (hydraulique, carburant, électrique, pneumatique, antigivrage, feux…).
- `js/viewer.js` : scène, caméra, sélection, animations.
- `js/main.js` : navigation, routage `#/matiere/chapitre/sujet`, panneau de cours.
- `data/*.js` : une matière par fichier, chapitres → sujets `{ id, title, parts, anim, layers, html }`.
- `pages/hydraulique.html` : figure isométrique du circuit hydraulique (issue d'`agk/hydraulique`).

## Phases
- [x] 1. Socle + modèle de base (fuselage, voilure, empennages, moteurs, train, gouvernes articulées)
- [x] 2. Systèmes en surimpression + catalogue d'équipements par ATA (data/components.js, js/components3d.js) + AGK (021) complet
- [x] 3. POF (081) + Instrumentation (022)
- [x] 4. Autres matières (010, 031, 032, 033, 040, 050, 061, 062, 070, 090)
- [ ] 5. Vérification, finitions, publication

## Reprise
Si la session s'arrête (limite d'usage), reprendre à la première case non cochée ; le journal ci-dessous dit où en est chaque phase.

## Journal
- 2026-12-05 : phase 1 faite (modèle, viewer, UI, routage, recherche). Demande utilisateur : maximum de détail (chaque type de vanne, systèmes électriques, moteur, navigation) + mobile + recherche par pièce → catalogue ATA de ~120 types d'équipements modélisés (vannes papillon, clapets, pompes, calculateurs, sondes…), pages `#/composant/<id>` et `#/catalogue/<ata>` avec animation du principe. Reste en phase 2 : contenu AGK (data/agk.js), puis phases 3-5.
- 2026-12-06 : phases 2 à 4 faites : 13 matières, 103 sujets, ~120 types d'équipements ATA, surimpressions forces/tourbillons, fiches pièces. Vérifié desktop + iPhone (recherche, menu, fiches). Phase 5 : publication en artefact.
