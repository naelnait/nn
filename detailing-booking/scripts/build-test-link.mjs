// Construit une page HTML autonome (JS et CSS intégrés) pour un lien de test hébergé.
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Usage : node scripts/build-test-link.mjs [detaillee|simple] [--perso]
// --perso : coordonnées réelles lues dans .env.perso (non versionné), rien n'est écrit dans versions/.
const perso = process.argv.includes('--perso');
const variant = process.argv[2] === 'simple' ? 'simple' : 'detaillee';
const TITLE = variant === 'simple' ? 'Réservation Detailing simple' : 'Réservation Detailing détaillée';
const PATH = variant === 'simple' ? 'On cherche son véhicule, on choisit une formule, puis une adresse et un horaire, en trois écrans.' : 'On choisit une formule, son véhicule, une adresse et un créneau dans un calendrier.';
const out = 'dist-test-link/index.html';
execSync(`npx vite build --outDir dist-test-link --emptyOutDir${perso ? ' --mode perso' : ''}`, { stdio: 'inherit', env: { ...process.env, VITE_TEST_LINK: '1', VITE_VARIANT: variant } });
const dir = 'dist-test-link/assets';
const files = readdirSync(dir);
const js = files.filter((f) => f.endsWith('.js')).map((f) => readFileSync(join(dir, f), 'utf8'));
const css = files.filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dir, f), 'utf8')).join('\n');
if (js.length !== 1) throw new Error(`Attendu 1 fichier JS, obtenu ${js.length} (désactiver le découpage)`);
const script = js[0].replace(/<\/script/gi, '<\\/script');
// Document complet : l'hébergeur sert le fichier tel quel, sans ajouter doctype, encodage ni viewport.
const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<title>${TITLE}</title>
<meta name="claude:search" content="Site de réservation en ligne pour un service de nettoyage et detailing auto et moto à domicile. ${PATH} Un espace pro gère le planning, les horaires et les tarifs. Thème vert sapin, ${variant === 'simple' ? 'véhicules 3D par catégorie et réalisations en photo (avant et après, vidéo)' : 'photos de voitures en noir et blanc'}." />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="description" content="Réservation en ligne de nettoyage detailing auto et moto." />
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script type="module">${script}</script>
</body>
</html>
`;
writeFileSync(out, html);
if (!perso) writeFileSync(`versions/${variant}.html`, html);
console.log(`Page de test : ${out} (${(html.length / 1024).toFixed(0)} Ko)`);
