# Using the site offline

Two ways, both built by `tools/build-offline.mjs` (`cd tools && npm install && npm run offline`).

## 1. Single file: `dist/a350-atpl-offline.html`

The whole site in one 1.7 MB HTML file: Three.js, every module, the stylesheet, all course data
and the interactive hydraulics figure. Copy it anywhere and open it in a browser; it makes no
network request.

Tested in Chromium: opens from `file://`, no request leaves the page, the 3D model, the
topics and the hydraulics figure work (Back returns to the viewer).

On a phone, a local HTML file opens reliably in Chrome/Firefox on Android. iOS Files previews do not
run scripts: on iPhone use method 2.

## 2. Installable web app (hosted site)

When `site/` is served over HTTPS (or from localhost), `sw.js` precaches every file on the first
visit and then serves from the cache. After one visit online, the site loads with no connection,
and "Add to Home Screen" installs it as an app (`manifest.webmanifest`, icons in `site/icons`).
The cache name carries a hash of the content, so a new build replaces the old cache.

The claude.ai artifact runs in a sandboxed frame where service workers are not available, so this
mode needs the site hosted on its own origin (for example GitHub Pages serving `site/`).

Rebuild both after any change to `site/`.

## Languages

The site is bilingual (French and English). The language comes from `?lang=fr|en`, then the last
choice saved by the FR | EN switch, then the browser language. The course text lives in
`site/data/*.js` (French) and `site/data/en/*.js` (English); both sets share the same ids, views,
parts and components. The English hydraulics page `site/pages/hydraulique.en.html` is generated
from the French one with `python3 tools/hyd-en.py` (figure and code unchanged, text replaced;
the English course is in `tools/hyd-en-article.html`). The offline file embeds both pages.
