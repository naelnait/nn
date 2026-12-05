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
- [ ] 1. Socle + modèle de base (fuselage, voilure, empennages, moteurs, train, gouvernes articulées)
- [ ] 2. Systèmes en surimpression + AGK (021) complet
- [ ] 3. POF (081) + Instrumentation (022)
- [ ] 4. Autres matières (010, 031, 032, 033, 040, 050, 061, 062, 070, 090)
- [ ] 5. Vérification, finitions, publication

## Reprise
Si la session s'arrête (limite d'usage), reprendre à la première case non cochée ; le journal ci-dessous dit où en est chaque phase.

## Journal
