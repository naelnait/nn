// Application : navigation matière → chapitre → sujet, panneau de cours, liens pièce ↔ sujets.
import { createViewer } from "./viewer.js";
import { buildSystems, buildOverlays, LAYERS, COMP_OBJECTS, focusComponent } from "./systems.js";
import { COMPONENTS, ATA } from "../data/components.js";
import { KIND_LABELS } from "./components3d.js";
import { SUBJECTS } from "../data/index.js";
import { PART_INFO } from "../data/parts.js";
import { createRunway } from "./runway.js";

const $ = (s) => document.querySelector(s);
const canvas = $("#view");
const tip = $("#tip");
const panel = $("#panel-inner");

// ------------------------------------------------------------ index des sujets
const topics = [];
for (const s of SUBJECTS)
  for (const c of s.chapters)
    for (const t of c.topics) {
      t.subject = s;
      t.chapter = c;
      t.href = `#/${s.id}/${c.id}/${t.id}`;
      topics.push(t);
    }

const viewer = createViewer(canvas, {
  onPick: (hit) => {
    if (!hit) return;
    if (hit.part) location.hash = `#/piece/${hit.part}`;
    else if (hit.sys?.startsWith("comp:")) location.hash = `#/composant/${hit.sys.slice(5)}`;
    else if (hit.sys) location.hash = `#/systeme/${hit.sys}`;
  },
  onHover: (hit, at) => {
    if (!hit || !at) {
      tip.hidden = true;
      return;
    }
    const r = canvas.getBoundingClientRect();
    tip.textContent = hit.part ? viewer.partLabel(hit.part) : hit.sys.startsWith("comp:") ? COMP_OBJECTS.get(hit.sys.slice(5))?.data.name ?? hit.sys : LAYERS[hit.sys.split(":")[0]]?.items?.[hit.sys]?.label ?? hit.sys;
    tip.style.left = `${at.x - r.left}px`;
    tip.style.top = `${at.y - r.top}px`;
    tip.hidden = false;
  },
});
buildSystems(viewer);
buildOverlays(viewer);
const runway = createRunway(viewer, $("#hud"));
$("#loading").classList.add("done");

const allParts = viewer.partIds();
const expand = (patterns = []) => {
  const out = new Set();
  for (const p of patterns) {
    if (p.endsWith("*")) allParts.filter((id) => id.startsWith(p.slice(0, -1))).forEach((id) => out.add(id));
    else if (allParts.includes(p)) out.add(p);
  }
  return [...out];
};
// index inverse pièce → sujets, élément de système → sujets
const byPart = new Map();
const byLayer = new Map();
for (const t of topics) {
  t.partIds = expand(t.parts);
  for (const id of t.partIds) (byPart.get(id) ?? byPart.set(id, []).get(id)).push(t);
  for (const l of t.layers ?? []) (byLayer.get(l) ?? byLayer.set(l, []).get(l)).push(t);
}
const partInfo = (id) => {
  let best = null;
  for (const key of Object.keys(PART_INFO)) if ((key.endsWith("*") ? id.startsWith(key.slice(0, -1)) : id === key) && (!best || key.length > best.length)) best = key;
  return best ? PART_INFO[best] : null;
};

// ------------------------------------------------------------ navigation latérale
const nav = $("#nav");
nav.innerHTML = `<a class="nav-cat" href="#/catalogue"><b>ATA</b>Équipements par système</a>` + SUBJECTS.map(
  (s) => `<div class="subj" data-s="${s.id}">
  <button type="button"><span class="code">${s.code}</span><span class="name">${s.name}</span><span class="count">${s.chapters.reduce((n, c) => n + c.topics.length, 0)}</span></button>
  <div class="chapters">${s.chapters
    .map((c) => `<div class="chap"><div>${c.title}</div>${c.topics.map((t) => `<a href="${t.href}" data-t="${t.href}">${t.title}</a>`).join("")}</div>`)
    .join("")}</div></div>`,
).join("");
nav.addEventListener("click", (e) => {
  const b = e.target.closest(".subj>button");
  if (b) b.parentElement.classList.toggle("open");
  if (e.target.closest("a") && matchMedia("(max-width:900px)").matches) toggleNav(false);
});
const toggleNav = (on) => {
  nav.classList.toggle("open", on);
  $("#toggle-nav").setAttribute("aria-expanded", String(on));
};
$("#toggle-nav").addEventListener("click", () => toggleNav(!nav.classList.contains("open")));

// ------------------------------------------------------------ barre d'outils
const VIEW_LABELS = { overview: "Ensemble", front: "Avant", side: "Profil", top: "Dessus", below: "Dessous", wing: "Aile", engine: "Moteur", tail: "Empennage", gear: "Train", cockpit: "Poste" };
let ghostOn = false;
const toolbar = $("#toolbar");
toolbar.innerHTML =
  Object.entries(VIEW_LABELS)
    .map(([k, v]) => `<button class="chip" data-view="${k}">${v}</button>`)
    .join("") + `<button class="chip" id="ghost" aria-pressed="false">Transparence</button>`;
toolbar.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.view) viewer.setView(b.dataset.view);
  if (b.id === "ghost") setGhost(!ghostOn);
});
const setGhost = (on) => {
  ghostOn = on;
  viewer.setGhost(on);
  $("#ghost").setAttribute("aria-pressed", String(on));
};

// couches de systèmes
let activeLayers = [];
const layersEl = $("#layers");
layersEl.innerHTML = Object.entries(LAYERS)
  .map(([id, l]) => `<button class="chip" data-layer="${id}" aria-pressed="false" style="--c:${l.color}"><span class="dot"></span>${l.name}</button>`)
  .join("");
layersEl.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const id = b.dataset.layer;
  setLayers(activeLayers.includes(id) ? activeLayers.filter((x) => x !== id) : [...activeLayers, id]);
  if (activeLayers.length && !ghostOn) setGhost(true);
  if (!activeLayers.length && ghostOn) setGhost(false);
});
const setLayers = (ids) => {
  activeLayers = ids;
  viewer.setLayers(ids);
  for (const b of layersEl.querySelectorAll("button")) b.setAttribute("aria-pressed", String(ids.includes(b.dataset.layer)));
};

// ------------------------------------------------------------ commandes animées
const CONTROLS = {
  flaps: {
    label: "Becs / volets",
    seg: [
      ["0", { slats: 0, flaps: 0 }],
      ["1", { slats: 0.75, flaps: 0 }],
      ["1+F", { slats: 0.75, flaps: 0.3 }],
      ["2", { slats: 0.85, flaps: 0.5 }],
      ["3", { slats: 0.85, flaps: 0.7 }],
      ["FULL", { slats: 1, flaps: 1 }],
    ],
  },
  gear: { label: "Train", seg: [["RENTRÉ", { gear: 0 }], ["SORTI", { gear: 1 }]] },
  spoilers: { label: "Aérofreins / spoilers", seg: [["RET", { speedbrake: 0, spoilers: 0 }], ["½", { speedbrake: 0.5, spoilers: 0 }], ["PLEIN", { speedbrake: 1, spoilers: 0 }], ["SOL", { speedbrake: 0, spoilers: 1 }]] },
  reverser: { label: "Inverseurs", seg: [["RANGÉS", { reverser: 0 }], ["DÉPLOYÉS", { reverser: 1, fan: 1 }]] },
  fan: { label: "Moteurs", seg: [["ARRÊT", { fan: 0 }], ["RALENTI", { fan: 0.35 }], ["DÉCOLLAGE", { fan: 1 }]] },
  aileron: { label: "Gauchissement", range: [-25, 25], unit: "°", key: "aileron" },
  elevator: { label: "Profondeur", range: [-30, 20], unit: "°", key: "elevator" },
  rudder: { label: "Direction", range: [-30, 30], unit: "°", key: "rudder" },
  ths: { label: "THS (trim)", range: [-11, 2], unit: "°", key: "ths" },
};
const controlsEl = $("#controls");
const renderControls = (list = []) => {
  controlsEl.innerHTML = list
    .map((k) => {
      const c = CONTROLS[k];
      if (!c) return "";
      if (c.seg) return `<div class="ctl" data-k="${k}"><label>${c.label}</label><div class="seg">${c.seg.map(([n], i) => `<button data-i="${i}">${n}</button>`).join("")}</div></div>`;
      const v = viewer.model.state[c.key];
      return `<div class="ctl" data-k="${k}"><label>${c.label} <b>${Math.round(v)}${c.unit}</b></label><input type="range" min="${c.range[0]}" max="${c.range[1]}" step="1" value="${v}"></div>`;
    })
    .join("");
};
controlsEl.addEventListener("click", (e) => {
  const b = e.target.closest(".seg button");
  if (!b) return;
  const k = b.closest(".ctl").dataset.k;
  viewer.setLoop(null);
  viewer.animateTo(CONTROLS[k].seg[+b.dataset.i][1], 1400);
  for (const x of b.parentElement.children) x.setAttribute("aria-pressed", String(x === b));
});
controlsEl.addEventListener("input", (e) => {
  const ctl = e.target.closest(".ctl");
  const c = CONTROLS[ctl.dataset.k];
  viewer.setLoop(null);
  viewer.model.state[c.key] = +e.target.value;
  viewer.model.apply();
  ctl.querySelector("b").textContent = `${e.target.value}${c.unit}`;
});

const LOOPS = {
  roll: (t, s) => (s.aileron = 20 * Math.sin(t * 0.9)),
  pitch: (t, s) => (s.elevator = 18 * Math.sin(t * 0.9)),
  yaw: (t, s) => (s.rudder = 25 * Math.sin(t * 0.8)),
  primaries: (t, s) => {
    s.aileron = 20 * Math.sin(t * 0.9);
    s.elevator = 15 * Math.sin(t * 0.7 + 1);
    s.rudder = 20 * Math.sin(t * 0.6 + 2);
  },
  highlift: (t, s) => {
    const k = 0.5 - 0.5 * Math.cos(t * 0.6);
    s.slats = Math.min(1, k * 1.4);
    s.flaps = Math.max(0, k * 1.4 - 0.4);
  },
  gear: (t, s) => (s.gear = Math.min(1, Math.max(0, 0.5 + 0.8 * Math.sin(t * 0.5)))),
  ths: (t, s) => (s.ths = -4.5 + 4.5 * Math.sin(t * 0.5)),
};

// ------------------------------------------------------------ rendu du panneau
const crumbs = (...items) => `<div class="crumbs">${items.map(([href, label]) => (href ? `<a href="${href}">${label}</a>` : `<span>${label}</span>`)).join("<span>›</span>")}</div>`;
const relatedHtml = (list, exclude) => {
  const groups = new Map();
  for (const t of list) if (t !== exclude) (groups.get(t.subject) ?? groups.set(t.subject, []).get(t.subject)).push(t);
  if (!groups.size) return "";
  return `<div class="related"><h2>Dans les autres matières</h2>${[...groups]
    .map(([s, ts]) => `<div class="grp"><b>${s.code} · ${s.name}</b>${ts.map((t) => `<a href="${t.href}">${t.chapter.title} — ${t.title}</a>`).join("")}</div>`)
    .join("")}</div>`;
};

const reset = () => {
  runway.exit();
  viewer.setLoop(null);
  viewer.select([]);
  focusComponent(null);
};

const showHome = () => {
  reset();
  setLayers([]);
  setGhost(false);
  renderControls(["flaps", "gear", "spoilers", "fan"]);
  viewer.animateTo({ slats: 0, flaps: 0, gear: 1, speedbrake: 0, spoilers: 0, aileron: 0, elevator: 0, rudder: 0, ths: 0, reverser: 0, fan: 0.35 });
  viewer.setView("overview");
  panel.innerHTML = `
  <h1>Airbus A350-900 · cours ATPL en 3D</h1>
  <p>Un A350-900 modélisé aux cotes réelles (longueur 66,8 m, envergure 64,75 m, hauteur 17,05 m) et relié au programme théorique ATPL de l'EASA. Choisissez une <strong>matière</strong> puis un <strong>chapitre</strong> à gauche : chaque sujet met en évidence les éléments concernés sur l'avion, les anime et affiche le cours.</p>
  <p>Cliquez directement sur une pièce de l'avion pour voir tous les sujets qui la concernent, toutes matières confondues : un volet renvoie à l'AGK (fonctionnement), à la POF (hypersustentation), aux Performances (configurations de décollage)…</p>
  <div class="home-grid">${SUBJECTS.map((s) => `<a href="${s.chapters[0]?.topics[0]?.href ?? "#/"}"><b>${s.code}</b>${s.name}</a>`).join("")}</div>
  <div class="box"><span class="t">Commandes</span><ul>
  <li>Glisser : tourner · molette ou pincement : zoom · clic droit ou deux doigts : déplacer.</li>
  <li>Boutons en haut : vues prédéfinies et mode transparence.</li>
  <li>Puces de couleur : couches de systèmes (hydraulique, carburant, électrique…).</li>
  <li>Cadres en bas : manœuvrer becs, volets, train, aérofreins et moteurs.</li></ul></div>
  <p style="color:var(--muted);font-size:12.5px">Modèle pédagogique simplifié, non affilié au constructeur. Les valeurs propres à l'A350 sont données à titre d'illustration ; seule la documentation officielle (FCOM, AMM) fait foi.</p>`;
  markNav(null);
};

const showTopic = (t) => {
  reset();
  const compLayers = (t.components ?? []).map((id) => COMP_OBJECTS.get(id)?.data.layer).filter(Boolean);
  const tl = [...(t.layers ?? []).map((l) => l.split(":")[0]), ...compLayers].filter((v, i, a) => a.indexOf(v) === i);
  // scénario de piste : avion opaque, sans couches ni halos (on regarde la trajectoire)
  setLayers(t.scene ? [] : [...tl, ...(t.overlays ?? [])]);
  setGhost(!t.scene && (!!t.ghost || tl.length > 0));
  focusComponent(t.scene ? [] : t.components ?? []);
  viewer.select(t.partIds);
  renderControls(t.controls ?? []);
  const base = { slats: 0, flaps: 0, gear: 1, speedbrake: 0, spoilers: 0, aileron: 0, elevator: 0, rudder: 0, ths: 0, reverser: 0, fan: 0.35 };
  viewer.animateTo({ ...base, ...(t.anim ?? {}) });
  if (t.loop) setTimeout(() => viewer.setLoop(LOOPS[t.loop]), 1650);
  if (t.scene) runway.enter(t.scene);
  else if (t.view) viewer.setView(t.view);
  else if (t.partIds.length) viewer.frameParts(t.partIds);
  const list = t.chapter.topics;
  const i = list.indexOf(t);
  const all = topics.filter((x) => x.subject === t.subject);
  const j = all.indexOf(t);
  const prev = all[j - 1];
  const next = all[j + 1];
  const shared = new Set();
  for (const id of t.partIds) for (const o of byPart.get(id) ?? []) if (o.subject !== t.subject) shared.add(o);
  for (const l of t.layers ?? []) for (const o of byLayer.get(l) ?? []) if (o.subject !== t.subject) shared.add(o);
  for (const id of t.components ?? []) for (const o of byComp.get(id) ?? []) if (o.subject !== t.subject) shared.add(o);
  panel.innerHTML = `${crumbs([null, `${t.subject.code} ${t.subject.name}`], [null, t.chapter.title])}
  <h1>${t.title}</h1>
  ${t.partIds.length ? `<div class="tags">${[...new Set(t.partIds.map((id) => groupLabel(id)))].map(([id, label]) => `<a class="tag" href="#/piece/${id}">${label}</a>`).join("")}</div>` : ""}
  ${(t.components ?? []).length ? `<div class="tags">${t.components.map((id) => COMP_OBJECTS.get(id)).filter(Boolean).map((c) => `<a class="tag comp" href="#/composant/${c.data.id}">${c.data.name}</a>`).join("")}</div>` : ""}
  ${t.html}
  ${relatedHtml([...shared], t)}
  <div class="nextprev">${prev ? `<a href="${prev.href}"><small>‹ Précédent</small>${prev.title}</a>` : "<span></span>"}${next ? `<a class="n" href="${next.href}"><small>Suivant ›</small>${next.title}</a>` : ""}</div>`;
  panel.parentElement.scrollTop = 0;
  markNav(t);
  document.title = `${t.title} · ${t.subject.name} · A350-900 ATPL 3D`;
  void i;
};
// Étiquette regroupée (gauche/droite fusionnés) pour les puces de pièces
const groupCache = new Map();
function groupLabel(id) {
  const key = id.replace(/-(l|r)$/, "");
  if (!groupCache.has(key)) {
    const label = viewer.partLabel(id).replace(/ · aile (droite|gauche)$/, "").replace(/ (droite?|gauche)$/, "").replace(/ (droite?|gauche) /, " ");
    groupCache.set(key, [id, label]);
  }
  return groupCache.get(key);
}

const showPart = (id) => {
  reset();
  viewer.select([id]);
  viewer.frameParts([id]);
  renderControls([]);
  const info = partInfo(id);
  const list = byPart.get(id) ?? [];
  const groups = new Map();
  for (const t of list) (groups.get(t.subject) ?? groups.set(t.subject, []).get(t.subject)).push(t);
  panel.innerHTML = `${crumbs(["#/", "Accueil"], [null, "Pièce"])}
  <h1>${viewer.partLabel(id)}</h1>
  ${info ? info : ""}
  <h2>Sujets liés (${list.length})</h2>
  ${
    groups.size
      ? [...groups].map(([s, ts]) => `<div class="related grp" style="border:0;margin:0;padding:4px 0"><b style="font:11.5px var(--mono);color:var(--muted)">${s.code} · ${s.name}</b>${ts.map((t) => `<a style="display:block;padding:3px 0" href="${t.href}">${t.chapter.title} — ${t.title}</a>`).join("")}</div>`).join("")
      : `<p style="color:var(--muted)">Aucun sujet ne référence encore cette pièce.</p>`
  }`;
  markNav(null);
};

const showSystem = (sysId) => {
  const layer = sysId.split(":")[0];
  const item = LAYERS[layer]?.items?.[sysId];
  if (!activeLayers.includes(layer)) setLayers([...activeLayers, layer]);
  setGhost(true);
  const list = [...new Set([...(byLayer.get(sysId) ?? []), ...(byLayer.get(layer) ?? [])])];
  const groups = new Map();
  for (const t of list) (groups.get(t.subject) ?? groups.set(t.subject, []).get(t.subject)).push(t);
  panel.innerHTML = `${crumbs(["#/", "Accueil"], [null, LAYERS[layer]?.name ?? "Système"])}
  <h1>${item?.label ?? sysId}</h1>
  ${item?.html ?? ""}
  <h2>Sujets liés (${list.length})</h2>
  ${[...groups].map(([s, ts]) => `<div style="padding:4px 0"><b style="font:11.5px var(--mono);color:var(--muted)">${s.code} · ${s.name}</b>${ts.map((t) => `<a style="display:block;padding:3px 0" href="${t.href}">${t.chapter.title} — ${t.title}</a>`).join("")}</div>`).join("")}`;
  markNav(null);
};

const byComp = new Map();
for (const t of topics) for (const id of t.components ?? []) (byComp.get(id) ?? byComp.set(id, []).get(id)).push(t);
const topicLinks = (list) => {
  const groups = new Map();
  for (const t of list) (groups.get(t.subject) ?? groups.set(t.subject, []).get(t.subject)).push(t);
  return [...groups].map(([s, ts]) => `<div class="grp"><b>${s.code} · ${s.name}</b>${ts.map((t) => `<a href="${t.href}">${t.chapter.title} — ${t.title}</a>`).join("")}</div>`).join("");
};
const showComponent = (id) => {
  const entry = COMP_OBJECTS.get(id);
  if (!entry) return showHome();
  reset();
  const c = entry.data;
  if (!activeLayers.includes(c.layer)) setLayers([c.layer]);
  setGhost(true);
  renderControls([]);
  focusComponent(id);
  viewer.frameObjects(entry.instances.map((i) => i.group), { min: entry.instances.length > 2 ? 10 : 5 });
  const siblings = COMPONENTS.filter((x) => x.ata === c.ata && x.id !== c.id);
  const topicsFor = [...new Set([...(byComp.get(id) ?? []), ...(byLayer.get(c.layer) ?? [])])];
  panel.innerHTML = `${crumbs(["#/catalogue", "Équipements"], ["#/catalogue/" + c.ata, `ATA ${c.ata} · ${ATA[c.ata]}`])}
  <h1>${c.name}</h1>
  <p style="color:var(--muted);margin-top:-8px"><span class="f">${c.en}</span></p>
  <div class="tw"><table><tbody>
  <tr><th>Chapitre ATA</th><td>${c.ata} — ${ATA[c.ata]}</td></tr>
  <tr><th>Type</th><td>${KIND_LABELS[c.kind] ?? c.kind}</td></tr>
  <tr><th>Système</th><td><a href="#" data-layer-link="${c.layer}">${LAYERS[c.layer].name}</a></td></tr>
  <tr><th>Représentés</th><td>${c.positions.length} sur le modèle</td></tr></tbody></table></div>
  <h2>Rôle</h2><p>${c.role}</p>
  <h2>Fonctionnement</h2><p>${c.how}</p>
  <p style="color:var(--muted);font-size:12.5px">L'animation montre le principe (ouverture, rotation, course). Position : zone d'implantation, approximative quand elle n'est pas publiée.</p>
  ${topicsFor.length ? `<div class="related"><h2>Cours liés</h2>${topicLinks(topicsFor)}</div>` : ""}
  ${siblings.length ? `<div class="related"><h2>Même chapitre ATA</h2>${siblings.map((x) => `<a href="#/composant/${x.id}">${x.name}</a>`).join("")}</div>` : ""}`;
  panel.parentElement.scrollTop = 0;
  markNav(null);
  document.title = `${c.name} · A350-900 ATPL 3D`;
};
const showCatalogue = (ata) => {
  reset();
  renderControls([]);
  const list = ata ? COMPONENTS.filter((c) => String(c.ata) === ata) : COMPONENTS;
  const layersUsed = [...new Set(list.map((c) => c.layer))];
  setLayers(layersUsed);
  setGhost(true);
  if (!ata) viewer.setView("overview");
  else viewer.frameObjects(list.flatMap((c) => COMP_OBJECTS.get(c.id).instances.map((i) => i.group)), { min: 10 });
  const byAta = new Map();
  for (const c of list) (byAta.get(c.ata) ?? byAta.set(c.ata, []).get(c.ata)).push(c);
  panel.innerHTML = `${crumbs(["#/", "Accueil"], ["#/catalogue", "Équipements"])}
  <h1>${ata ? `ATA ${ata} · ${ATA[ata]}` : "Équipements par chapitre ATA"}</h1>
  <p>${list.length} types d'équipements, ${list.reduce((n, c) => n + c.positions.length, 0)} unités placées sur le modèle. Chaque fiche décrit le rôle et le fonctionnement, avec une animation du principe.</p>
  ${[...byAta].sort((a, b) => a[0] - b[0]).map(([k, cs]) => `<h2><a href="#/catalogue/${k}">ATA ${k}</a> · ${ATA[k]}</h2>${cs.map((c) => `<a style="display:block;padding:3px 0" href="#/composant/${c.id}">${c.name} <small style="color:var(--muted)">· ${KIND_LABELS[c.kind] ?? ""}</small></a>`).join("")}`).join("")}`;
  panel.parentElement.scrollTop = 0;
  markNav(null);
};
panel.addEventListener("click", (e) => {
  const a = e.target.closest("[data-layer-link]");
  if (!a) return;
  e.preventDefault();
  setLayers([a.dataset.layerLink]);
  setGhost(true);
  viewer.setView("overview");
});

const markNav = (t) => {
  for (const a of nav.querySelectorAll("a.on")) a.classList.remove("on");
  if (!t) return;
  const a = nav.querySelector(`a[data-t="${t.href}"]`);
  a?.classList.add("on");
  const s = a?.closest(".subj");
  if (s && !s.classList.contains("open")) s.classList.add("open");
  a?.scrollIntoView({ block: "nearest" });
};

// ------------------------------------------------------------ routage
const route = () => {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  const [a, b, c] = h.split("/");
  if (a === "piece" && b) return showPart(b);
  if (a === "systeme" && b) return showSystem(b);
  if (a === "composant" && b) return showComponent(b);
  if (a === "catalogue") return showCatalogue(b);
  const s = SUBJECTS.find((x) => x.id === a);
  if (s) {
    const ch = s.chapters.find((x) => x.id === b) ?? s.chapters[0];
    const t = ch?.topics.find((x) => x.id === c) ?? ch?.topics[0];
    if (t) return showTopic(t);
  }
  showHome();
};
addEventListener("hashchange", route);
route();

// ------------------------------------------------------------ recherche
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const searchIndex = [
  ...topics.map((t) => ({ href: t.href, title: t.title, sub: `${t.subject.code} ${t.subject.name} · ${t.chapter.title}`, text: norm(`${t.title} ${t.chapter.title} ${t.keywords ?? ""} ${t.html.replace(/<[^>]+>/g, " ")}`), head: norm(t.title) })),
  ...COMPONENTS.map((c) => ({ href: `#/composant/${c.id}`, title: c.name, sub: `ATA ${c.ata} · ${ATA[c.ata]} · ${KIND_LABELS[c.kind] ?? ""}`, text: norm(`${c.name} ${c.en} ${c.role} ${c.how} ${KIND_LABELS[c.kind] ?? ""} ata ${c.ata} ${ATA[c.ata]}`), head: norm(`${c.name} ${c.en}`) })),
  ...Object.entries(ATA).map(([k, v]) => ({ href: `#/catalogue/${k}`, title: `ATA ${k} · ${v}`, sub: "Chapitre d'équipements", text: norm(`ata ${k} ${v}`), head: norm(`ata ${k} ${v}`) })),
  ...[...new Map(allParts.map((id) => [id.replace(/-(l|r)$/, ""), id])).values()].map((id) => ({ href: `#/piece/${id}`, title: groupLabel(id)[1], sub: "Pièce de l'avion", text: norm(viewer.partLabel(id)), head: norm(viewer.partLabel(id)) })),
];
const input = $("#search");
const results = $("#search-results");
input.addEventListener("input", () => {
  const q = norm(input.value.trim());
  if (q.length < 2) {
    results.hidden = true;
    return;
  }
  const words = q.split(/\s+/);
  const found = searchIndex
    .map((e) => ({ e, score: words.every((w) => e.text.includes(w)) ? (words.every((w) => e.head.includes(w)) ? 2 : 1) : 0 }))
    .filter((x) => x.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 14);
  results.innerHTML = found.length ? found.map(({ e }) => `<li><a href="${e.href}">${e.title}<small>${e.sub}</small></a></li>`).join("") : `<li style="padding:8px;color:var(--muted)">Aucun résultat</li>`;
  results.hidden = false;
});
results.addEventListener("click", () => {
  results.hidden = true;
  input.value = "";
});
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") results.querySelector("a")?.click();
  if (e.key === "Escape") results.hidden = true;
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search")) results.hidden = true;
});

window.__app = { runway, viewer, topics, byPart, SUBJECTS, COMPONENTS };
const lt = $("#layers-toggle");
lt.addEventListener("click", () => {
  const on = !layersEl.classList.contains("open");
  layersEl.classList.toggle("open", on);
  lt.setAttribute("aria-expanded", String(on));
});
