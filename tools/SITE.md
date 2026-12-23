# ATPL 3D : site de révision (dossier `site/`)

Site statique bilingue (français, anglais), sans serveur applicatif. Deux appareils modélisés par le code :
A350-900 (long-courrier) et Cessna 172 (avion école, moteur à pistons, hélice), plus trois bancs
(moteur à plat quatre cylindres, hélice à calage variable, turbopropulseur).

Servir `site/` en HTTP (`python3 -m http.server -d site`) ou ouvrir `dist/a350-atpl-offline.html` directement.

## Où trouver quoi
- `index.html`, `css/app.css`, `css/fig.css` : interface et style des figures.
- `js/main.js` : routes `#/matiere/chapitre/lecon[/onglet]`, `#/piece/…`, `#/systeme/…`, `#/composant/…`, `#/catalogue`, `#/poste`.
- `js/lessons.js` : assemble chaque leçon (texte, scènes 3D, figures) et choisit la vue d'ouverture.
- `data/<matiere>.js` et `data/en/<matiere>.js` : cours. Toute modification se fait dans les deux langues.
- `data/visuals.js` : scènes du Cessna 172 et des bancs par leçon. `data/parts.js` : fiches des pièces.
- `js/fig/*.js` : figures interactives, une par notion.
- `js/a350.js`, `js/c172.js`, `js/panel172.js`, `js/piston.js`, `js/bench.js` : modèles. `js/geo.js`, `js/tex.js` : outils de géométrie et textures.
- `js/viewer.js` : scène, caméra, sélection. `js/runway.js`, `js/flightdyn.js`, `js/drag3d.js`, `js/explode.js` : scènes spéciales.

## Commandes
- `node tools/check-content.mjs` : structure des cours, concordance FR/EN, références des scènes.
- `NODE_PATH=$(npm root -g) node tools/thumbs.mjs [premier] [nombre]` : vignettes 3D des leçons (serveur sur le port 8765).
- `cd tools && npm install && npm run offline` : fichier hors ligne et `site/sw.js`. À relancer après chaque modification.
