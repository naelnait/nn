// Application: subject → chapter → topic navigation, course panel, part ↔ topic links.
import { t as T, LANG, setLang } from "./i18n.js";
import { createViewer } from "./viewer.js";
import { buildSystems, buildOverlays, LAYERS, COMP_OBJECTS, focusComponent, isolate } from "./systems.js";
import { COMPONENTS, ATA } from "../data/components.js";
import { kindLabel } from "./components3d.js";
import { SUBJECTS } from "../data/index.js";
import { PART_INFO } from "../data/parts.js";
import { createRunway } from "./runway.js";
import { mountCockpit } from "./cockpit/page.js";
import { TOPIC_DISPLAY } from "./cockpit/notes.js";
import { mountFlows } from "./flow.js";
import { buildDragFlows } from "./drag3d.js";
import { createFlightDemo } from "./flightdyn.js";
import { icon } from "./icons.js";
import { createExplode } from "./explode.js";

const $ = (s) => document.querySelector(s);
const canvas = $("#view");
const tip = $("#tip");
const panel = $("#panel-inner");
// Sans WebGL : la scène 3D est remplacée par un message, le cours reste consultable.
document.addEventListener("webgl-unavailable", () => {
  const stage = $(".stage");
  if (stage.querySelector(".nogl-msg")) return;
  stage.classList.add("nogl");
  stage.insertAdjacentHTML("beforeend", `<div class="nogl-msg" role="status"><b>${T("Vue 3D indisponible sur cet appareil", "3D view unavailable on this device")}</b><span>${T("Le navigateur refuse WebGL (accélération matérielle désactivée ou mode économie d'énergie). Le cours, la recherche et la navigation fonctionnent normalement.", "The browser refuses WebGL (hardware acceleration off or power saving mode). The course, search and navigation work as usual.")}</span></div>`);
}, { once: false });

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
buildDragFlows(viewer);
const runway = createRunway(viewer, $("#hud"));
const flight = createFlightDemo(viewer, $(".stage"));
const explode = createExplode(viewer, { LAYERS, COMP_OBJECTS, stage: $(".stage") });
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
nav.innerHTML = `<a class="nav-cat" href="#/catalogue"><b>ATA</b>${T("Équipements par système", "Equipment by system")}</a><a class="nav-cat" href="#/poste"><b>3D</b>${T("Poste de pilotage", "Flight deck")}</a>` + SUBJECTS.map(
  (s) => `<div class="subj" data-s="${s.id}">
  <button type="button" aria-expanded="false"><span class="code">${s.code}</span><span class="name">${s.name}</span><span class="count">${s.chapters.reduce((n, c) => n + c.topics.length, 0)}</span>${icon("chevDown", "chev")}</button>
  <div class="chapters"><div class="chapters-in">${s.chapters
    .map((c) => `<div class="chap"><div>${c.title}</div>${c.topics.map((t) => `<a href="${t.href}" data-t="${t.href}">${t.title}</a>`).join("")}</div>`)
    .join("")}</div></div></div>`,
).join("");
nav.addEventListener("click", (e) => {
  const b = e.target.closest(".subj>button");
  if (b) b.setAttribute("aria-expanded", String(b.parentElement.classList.toggle("open")));
  if (e.target.closest("a") && matchMedia("(max-width:900px)").matches) toggleNav(false);
});
const toggleNav = (on) => {
  nav.classList.toggle("open", on);
  $("#toggle-nav").setAttribute("aria-expanded", String(on));
};
$("#toggle-nav").addEventListener("click", () => toggleNav(!nav.classList.contains("open")));

// ------------------------------------------------------------ barre d'outils
const VIEW_LABELS = LANG === "fr"
  ? { overview: "Ensemble", front: "Avant", side: "Profil", top: "Dessus", below: "Dessous", wing: "Aile", engine: "Moteur", tail: "Empennage", gear: "Train", cockpit: "Nez" }
  : { overview: "Overview", front: "Front", side: "Side", top: "Top", below: "Below", wing: "Wing", engine: "Engine", tail: "Tail", gear: "Gear", cockpit: "Nose" };
let ghostOn = false;
const toolbar = $("#toolbar");
toolbar.innerHTML =
  Object.entries(VIEW_LABELS)
    .map(([k, v]) => `<button class="chip" data-view="${k}">${v}</button>`)
    .join("") + `<button class="chip" id="ghost" aria-pressed="false">${T("Transparence", "X-ray")}</button><button class="chip" id="explode" aria-pressed="false" title="${T("Vue éclatée de l'avion, ou du système affiché quand une seule puce de système est active", "Exploded view of the aircraft, or of the system shown when a single system chip is active")}">${T("Vue éclatée", "Exploded view")}</button><a class="chip ck-chip" href="#/poste">${icon("plane")}${T("Entrer dans le poste de pilotage", "Enter the flight deck")}</a>`;
toolbar.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.view) viewer.setView(b.dataset.view);
  if (b.id === "ghost") setGhost(!ghostOn);
  if (b.id === "explode") toggleExplode();
});
// Vue éclatée : l'avion complet, ou le système affiché quand une seule couche est active
const syncExplodeBtn = (on = explode.active) => $("#explode").setAttribute("aria-pressed", String(!!on));
explode.onEnd = () => syncExplodeBtn(false);
const toggleExplode = (which) => {
  const w = which ?? (activeLayers.length === 1 ? activeLayers[0] : "aircraft");
  if (explode.mode === w && explode.active) {
    explode.stop();
    syncExplodeBtn(false);
    return;
  }
  if (w === "aircraft") {
    setLayers([]);
    setGhost(false);
  } else {
    if (!activeLayers.includes(w)) setLayers([w]);
    setGhost(true);
  }
  explode.start(w);
  explode.legend(panel);
  syncExplodeBtn(true);
};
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
  if (explode.mode && explode.mode !== "aircraft" && !activeLayers.includes(explode.mode)) {
    explode.stop(true);
    syncExplodeBtn(false);
  }
});
const setLayers = (ids) => {
  activeLayers = ids;
  viewer.setLayers(ids);
  for (const b of layersEl.querySelectorAll("button")) b.setAttribute("aria-pressed", String(ids.includes(b.dataset.layer)));
};

// ------------------------------------------------------------ commandes animées
const CONTROLS = {
  flaps: {
    label: T("Becs / volets", "Slats / flaps"),
    seg: [
      ["0", { slats: 0, flaps: 0 }],
      ["1", { slats: 0.75, flaps: 0 }],
      ["1+F", { slats: 0.75, flaps: 0.3 }],
      ["2", { slats: 0.85, flaps: 0.5 }],
      ["3", { slats: 0.85, flaps: 0.7 }],
      ["FULL", { slats: 1, flaps: 1 }],
    ],
  },
  gear: { label: T("Train", "Landing gear"), seg: [[T("RENTRÉ", "UP"), { gear: 0 }], [T("SORTI", "DOWN"), { gear: 1 }]] },
  spoilers: { label: T("Aérofreins / spoilers", "Speed brakes / spoilers"), seg: [["RET", { speedbrake: 0, spoilers: 0 }], ["½", { speedbrake: 0.5, spoilers: 0 }], [T("PLEIN", "FULL"), { speedbrake: 1, spoilers: 0 }], [T("SOL", "GROUND"), { speedbrake: 0, spoilers: 1 }]] },
  reverser: { label: T("Inverseurs", "Thrust reversers"), seg: [[T("RANGÉS", "STOWED"), { reverser: 0 }], [T("DÉPLOYÉS", "DEPLOYED"), { reverser: 1, fan: 1 }]] },
  fan: { label: T("Moteurs", "Engines"), seg: [[T("ARRÊT", "OFF"), { fan: 0 }], [T("RALENTI", "IDLE"), { fan: 0.35 }], [T("DÉCOLLAGE", "TAKEOFF"), { fan: 1 }]] },
  aileron: { label: T("Gauchissement", "Roll (ailerons)"), range: [-25, 25], unit: "°", key: "aileron" },
  elevator: { label: T("Profondeur", "Pitch (elevators)"), range: [-30, 20], unit: "°", key: "elevator" },
  rudder: { label: T("Direction", "Yaw (rudder)"), range: [-30, 30], unit: "°", key: "rudder" },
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
  return `<div class="related"><h2>${T("Dans les autres matières", "In other subjects")}</h2>${[...groups]
    .map(([s, ts]) => `<div class="grp"><b>${s.code} · ${s.name}</b>${ts.map((t) => `<a href="${t.href}">${t.chapter.title} — ${t.title}</a>`).join("")}</div>`)
    .join("")}</div>`;
};

const reset = () => {
  runway.exit();
  viewer.setLoop(null);
  viewer.select([]);
  viewer.setClose(false);
  isolate(null);
  $(".stage").classList.remove("fold");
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
  ${T(`<h1>Airbus A350-900 · cours ATPL en 3D</h1>
  <p>Un A350-900 modélisé aux cotes réelles (longueur 66,8 m, envergure 64,75 m, hauteur 17,05 m) et relié au programme théorique ATPL de l'EASA. Choisissez une <strong>matière</strong> puis un <strong>chapitre</strong> à gauche : chaque sujet met en évidence les éléments concernés sur l'avion, les anime et affiche le cours.</p>
  <p>Cliquez directement sur une pièce de l'avion pour voir tous les sujets qui la concernent, toutes matières confondues : un volet renvoie à l'AGK (fonctionnement), à la POF (hypersustentation), aux Performances (configurations de décollage)…</p>`,
  `<h1>Airbus A350-900 · ATPL course in 3D</h1>
  <p>An A350-900 modelled to its real dimensions (length 66.8 m, span 64.75 m, height 17.05 m) and linked to the EASA ATPL theory syllabus. Choose a <strong>subject</strong>, then a <strong>chapter</strong> on the left: each topic highlights the parts concerned on the aircraft, animates them and shows the course.</p>
  <p>Click any part of the aircraft to see every topic that refers to it, across all subjects: a flap leads to AGK (how it works), to POF (high-lift devices), to Performance (takeoff configurations)…</p>`)}
  <a class="ck-cta" href="#/poste"><b>${icon("plane")}${T("Poste de pilotage en 3D", "3D flight deck")}</b><span>${T("PFD, ND, ECAM et FCU animés par un modèle de vol, avec pannes et légendes : idéal pour l'instrumentation.", "PFD, ND, ECAM and FCU driven by a flight model, with failures and call-outs: ideal for instrumentation.")}</span></a>
  <div class="home-grid">${SUBJECTS.map((s) => `<a href="${s.chapters[0]?.topics[0]?.href ?? "#/"}"><b>${s.code}</b>${s.name}</a>`).join("")}</div>
  ${T(`<div class="box"><span class="t">Commandes</span><ul>
  <li>Glisser : tourner · molette ou pincement : zoom · clic droit ou deux doigts : déplacer.</li>
  <li>Boutons en haut : vues prédéfinies et mode transparence.</li>
  <li>Puces de couleur : couches de systèmes (hydraulique, carburant, électrique…).</li>
  <li>Cadres en bas : manœuvrer becs, volets, train, aérofreins et moteurs.</li></ul></div>
  <p class="muted small">Modèle pédagogique simplifié, non affilié au constructeur. Les valeurs propres à l'A350 sont données à titre d'illustration ; seule la documentation officielle (FCOM, AMM) fait foi.</p>`,
  `<div class="box"><span class="t">Controls</span><ul>
  <li>Drag: rotate · wheel or pinch: zoom · right-click or two fingers: pan.</li>
  <li>Buttons at the top: preset views and X-ray mode.</li>
  <li>Coloured chips: system layers (hydraulics, fuel, electrical…).</li>
  <li>Panels at the bottom: operate slats, flaps, landing gear, speed brakes and engines.</li></ul></div>
  <p class="muted small">Simplified teaching model, not affiliated with the manufacturer. A350-specific values are given for illustration; only the official documentation (FCOM, AMM) is authoritative.</p>`)}`;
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
  if (t.flight) flight.start(t.flight);
  if (t.explode) {
    if (t.explode === "aircraft") setGhost(false);
    explode.start(t.explode);
    syncExplodeBtn(true);
  } else if (t.scene) runway.enter(t.scene);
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
  ${attachmentsHtml(t)}
  ${t.explode && t.explode !== "aircraft" ? `<div class="tags">${[...COMP_OBJECTS.values()].filter((c) => c.data.layer === t.explode).sort((a, b) => b.instances[0].group.position.x - a.instances[0].group.position.x).map((c) => `<a class="tag comp" href="#/composant/${c.data.id}">${c.data.name}</a>`).join("")}</div>` : ""}
  ${t.html}
  ${t.subject.id === "instruments" ? `<div class="box"><span class="t">${T("Poste de pilotage", "Flight deck")}</span><p style="margin:0">${T("Voir ces informations sur les écrans d'un poste de pilotage en 3D, alimentés par un modèle de vol :", "See this information on the displays of a 3D flight deck driven by a flight model:")} <a href="#/poste/${TOPIC_DISPLAY[t.id] ?? "pfd"}">${T("ouvrir le poste", "open the flight deck")} ›</a></p></div>` : ""}
  ${relatedHtml([...shared], t)}
  <div class="nextprev">${prev ? `<a href="${prev.href}"><small>${icon("chevLeft")}${T("Précédent", "Previous")}</small>${prev.title}</a>` : "<span></span>"}${next ? `<a class="n" href="${next.href}"><small>${T("Suivant", "Next")}${icon("chevRight")}</small>${next.title}</a>` : ""}</div>`;
  panel.parentElement.scrollTop = 0;
  explode.legend(panel);
  markNav(t);
  document.title = `${t.title} · ${t.subject.name} · A350-900 ATPL 3D`;
  void i;
};
// Animations attached to a topic: the 3D airflow drawn on the aircraft and the 2D flow figures.
const FLOW_3D = new Set(["flow-friction", "flow-form", "flow-interference", "flow-wave", "vortex"]);
function attachmentsHtml(t) {
  const has3d = (t.overlays ?? []).some((o) => FLOW_3D.has(o));
  const n2d = (t.html.match(/class="flow"/g) ?? []).length;
  const fl = !!t.flight;
  // vues éclatées jointes aux fiches AGK : l'avion pour la structure, le système pour les autres
  const exs = t.explode
    ? [t.explode]
    : t.subject.id === "agk"
      ? [...(t.chapter.id === "structure" ? ["aircraft"] : []), ...new Set((t.layers ?? []).map((l) => l.split(":")[0]))]
      : [];
  const exChips = exs
    .map((w) => `<button type="button" class="chip" data-attach="explode" data-which="${w}">${icon("expand")}${w === "aircraft" ? T("Vue éclatée de l'avion", "Exploded view of the aircraft") : `${T("Vue éclatée : ", "Exploded view: ")}${LAYERS[w].name}`}${t.explode ? ` ${T("(éclater / remonter)", "(explode / reassemble)")}` : ""}</button>`)
    .join("");
  if (!has3d && !n2d && !fl && !exs.length) return "";
  return `<div class="box attach"><span class="t">${T("Animations jointes", "Attached animations")}</span><div class="attach-row">${
    has3d ? `<button type="button" class="chip" data-attach="3d">${icon("play")}${T("Écoulement 3D sur l'avion", "3D airflow on the aircraft")}</button>` : ""
  }${fl ? `<button type="button" class="chip" data-attach="flight">${icon("play")}${T("Dynamique du vol en 3D (rejouer)", "3D flight dynamics (replay)")}</button>` : ""}${n2d ? `<button type="button" class="chip" data-attach="2d">${icon("play")}${T("Animation de l'écoulement", "Airflow animation")}${n2d > 1 ? ` (${n2d})` : ""}</button>` : ""}${exChips}</div></div>`;
}
panel.addEventListener("click", (e) => {
  const b = e.target.closest("[data-attach]");
  if (!b) return;
  if (b.dataset.attach === "explode") {
    toggleExplode(b.dataset.which);
    $(".stage").scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (b.dataset.attach === "flight") {
    flight.restart();
    $(".stage").scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (b.dataset.attach === "2d") panel.querySelector(".flow")?.scrollIntoView({ behavior: "smooth", block: "start" });
  else {
    const t = topics.find((x) => x.href === location.hash);
    if (t?.view) viewer.setView(t.view);
    $(".stage").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
// Étiquette regroupée (gauche/droite fusionnés) pour les puces de pièces
const groupCache = new Map();
function groupLabel(id) {
  const key = id.replace(/-(l|r)$/, "");
  if (!groupCache.has(key)) {
    const label = viewer.partLabel(id)
      .replace(/ · (aile (droite|gauche)|(left|right) wing)$/, "")
      .replace(/ (droite?|gauche|left|right)$/, "")
      .replace(/ (droite?|gauche|left|right) /, " ")
      .replace(/^(Left|Right) /, "")
      .replace(/^\p{Ll}/u, (c) => c.toUpperCase());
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
  panel.innerHTML = `${crumbs(["#/", T("Accueil", "Home")], [null, T("Pièce", "Part")])}
  <h1>${viewer.partLabel(id)}</h1>
  ${info ? info : ""}
  <h2>${T("Sujets liés", "Related topics")} (${list.length})</h2>
  ${
    list.length
      ? `<div class="related flat">${topicLinks(list)}</div>`
      : `<p class="muted">${T("Aucun sujet ne référence encore cette pièce.", "No topic refers to this part yet.")}</p>`
  }`;
  markNav(null);
};

const showSystem = (sysId) => {
  const layer = sysId.split(":")[0];
  const item = LAYERS[layer]?.items?.[sysId];
  if (!activeLayers.includes(layer)) setLayers([...activeLayers, layer]);
  setGhost(true);
  const list = [...new Set([...(byLayer.get(sysId) ?? []), ...(byLayer.get(layer) ?? [])])];
  panel.innerHTML = `${crumbs(["#/", T("Accueil", "Home")], [null, LAYERS[layer]?.name ?? T("Système", "System")])}
  <h1>${item?.label ?? sysId}</h1>
  ${item?.html ?? ""}
  <h2>${T("Sujets liés", "Related topics")} (${list.length})</h2>
  <div class="related flat">${topicLinks(list)}</div>`;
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
  const onBoard = explode.mode === c.layer ? explode.boardObject(id) : null;
  // close-up on one unit, seen from its cut side (the board unit, else the one on the right side)
  const unit = onBoard ?? [...entry.instances].sort((a, b) => b.group.position.z - a.group.position.z)[0].group;
  const inspected = entry.instances.find((i) => i.group === unit);
  inspected?.detail(true); // frame the cut-away model itself
  viewer.setClose(true);
  $(".stage").classList.add("fold"); // system chips folded into their menu: they would cover the unit
  layersEl.classList.remove("open");
  isolate(unit);
  const bar = toolbar.getBoundingClientRect();
  const inset = Math.max(0, bar.bottom - $(".stage").getBoundingClientRect().top);
  viewer.inspect(unit, { ...(onBoard ? { scale: 1.6, min: 3 } : { scale: 1.35, min: 0.9 }), inset });
  if (inspected) inspected.halo.visible = false; // the ring would hide the inside of the cut

  const siblings = COMPONENTS.filter((x) => x.ata === c.ata && x.id !== c.id);
  const topicsFor = [...new Set([...(byComp.get(id) ?? []), ...(byLayer.get(c.layer) ?? [])])];
  panel.innerHTML = `${crumbs(["#/catalogue", T("Équipements", "Equipment")], ["#/catalogue/" + c.ata, `ATA ${c.ata} · ${ATA[c.ata]}`])}
  <h1>${c.name}</h1>
  ${onBoard ? `<p class="small"><a href="#/agk/eclatees/${c.layer}">${icon("chevLeft")}${T("Retour à la vue éclatée", "Back to the exploded view")} : ${LAYERS[c.layer].name}</a></p>` : ""}
  ${c.alt ? `<p style="color:var(--muted);margin-top:-8px"><span class="f">${c.alt}</span></p>` : ""}
  <div class="tw"><table><tbody>
  <tr><th>${T("Chapitre ATA", "ATA chapter")}</th><td>${c.ata} — ${ATA[c.ata]}</td></tr>
  <tr><th>Type</th><td>${kindLabel(c)}</td></tr>
  <tr><th>${T("Système", "System")}</th><td><a href="#" data-layer-link="${c.layer}">${LAYERS[c.layer].name}</a></td></tr>
  <tr><th>${T("Représentés", "Shown")}</th><td>${c.positions.length} ${T("sur le modèle", "on the model")}</td></tr></tbody></table></div>
  <h2>${T("Rôle", "Purpose")}</h2><p>${c.role}</p>
  <h2>${T("Fonctionnement", "How it works")}</h2><p>${c.how}</p>
  <p class="muted small">${T("Le modèle est un écorché : le carter est coupé en deux (faces de coupe hachurées) pour montrer les pièces internes, animées en temps réel avec le fluide, l'air ou le courant qui les traverse. Il illustre le principe et non le plan exact de l'équipement. Position : zone d'implantation, approximative quand elle n'est pas publiée.", "The model is a cut-away: the housing is sliced in two (hatched cut faces) to show the internal parts, animated in real time with the fluid, air or current flowing through them. It shows the principle, not the exact design of the unit. Position: installation area, approximate where it is not published.")}</p>
  ${topicsFor.length ? `<div class="related"><h2>${T("Cours liés", "Related lessons")}</h2>${topicLinks(topicsFor)}</div>` : ""}
  ${siblings.length ? `<div class="related"><h2>${T("Même chapitre ATA", "Same ATA chapter")}</h2>${siblings.map((x) => `<a href="#/composant/${x.id}">${x.name}</a>`).join("")}</div>` : ""}`;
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
  panel.innerHTML = `${crumbs(["#/", T("Accueil", "Home")], ["#/catalogue", T("Équipements", "Equipment")])}
  <h1>${ata ? `ATA ${ata} · ${ATA[ata]}` : T("Équipements par chapitre ATA", "Equipment by ATA chapter")}</h1>
  <p>${T(`${list.length} types d'équipements, ${list.reduce((n, c) => n + c.positions.length, 0)} unités placées sur le modèle. Chaque fiche décrit le rôle et le fonctionnement, avec une animation du principe.`, `${list.length} equipment types, ${list.reduce((n, c) => n + c.positions.length, 0)} units placed on the model. Each sheet describes the purpose and operation, with an animation of the principle.`)}</p>
  ${[...byAta].sort((a, b) => a[0] - b[0]).map(([k, cs]) => `<h2><a href="#/catalogue/${k}">ATA ${k}</a> · ${ATA[k]}</h2>${cs.map((c) => `<a style="display:block;padding:3px 0" href="#/composant/${c.id}">${c.name} <small style="color:var(--muted)">· ${kindLabel(c)}</small></a>`).join("")}`).join("")}`;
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
  for (const a of nav.querySelectorAll("a.on")) {
    a.classList.remove("on");
    a.removeAttribute("aria-current");
  }
  if (!t) return;
  const a = nav.querySelector(`a[data-t="${t.href}"]`);
  a?.classList.add("on");
  a?.setAttribute("aria-current", "page");
  const s = a?.closest(".subj");
  if (s && !s.classList.contains("open")) {
    s.classList.add("open");
    s.querySelector(":scope>button").setAttribute("aria-expanded", "true");
  }
  a?.scrollIntoView({ block: "nearest" });
};

// ------------------------------------------------------------ routage
const routeTo = () => {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  const [a, b, c] = h.split("/");
  if (a === "poste") return cockpit.show(b);
  cockpit.hide();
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
// Animated airflow figures embedded in the course text are (re)mounted after every page change.
// L'éclaté reste en place quand on ouvre la fiche d'un équipement sorti sur la planche,
// une pièce de l'avion éclaté, ou qu'on revient à la fiche de la même vue éclatée.
const keepsExplode = () => {
  if (!explode.mode) return false;
  const [a, b, c] = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/");
  if (a === "composant") return COMP_OBJECTS.get(b)?.data.layer === explode.mode;
  if (a === "piece") return explode.mode === "aircraft";
  return a === "agk" && b === "eclatees" && (c ?? "avion") === (explode.mode === "aircraft" ? "avion" : explode.mode);
};
const route = () => {
  flight.stop();
  if (!keepsExplode()) {
    explode.stop(true);
    syncExplodeBtn(false);
  }
  routeTo();
  mountFlows(panel);
  // entrée du panneau : un léger fondu à chaque changement de page
  panel.classList.remove("enter");
  void panel.offsetWidth;
  panel.classList.add("enter");
};
const cockpit = mountCockpit({ stage: $(".stage"), panel, viewer, crumbs, tip });
addEventListener("hashchange", route);
route();

// ------------------------------------------------------------ recherche
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const searchIndex = [
  ...topics.map((t) => ({ href: t.href, title: t.title, sub: `${t.subject.code} ${t.subject.name} · ${t.chapter.title}`, text: norm(`${t.title} ${t.chapter.title} ${t.keywords ?? ""} ${t.html.replace(/<[^>]+>/g, " ")}`), head: norm(t.title) })),
  ...COMPONENTS.map((c) => ({ href: `#/composant/${c.id}`, title: c.name, sub: `ATA ${c.ata} · ${ATA[c.ata]} · ${kindLabel(c)}`, text: norm(`${c.name} ${c.alt ?? ""} ${c.role} ${c.how} ${kindLabel(c)} ata ${c.ata} ${ATA[c.ata]}`), head: norm(`${c.name} ${c.alt ?? ""}`) })),
  ...Object.entries(ATA).map(([k, v]) => ({ href: `#/catalogue/${k}`, title: `ATA ${k} · ${v}`, sub: T("Chapitre d'équipements", "Equipment chapter"), text: norm(`ata ${k} ${v}`), head: norm(`ata ${k} ${v}`) })),
  ...[...new Map(allParts.map((id) => [id.replace(/-(l|r)$/, ""), id])).values()].map((id) => ({ href: `#/piece/${id}`, title: groupLabel(id)[1], sub: T("Pièce de l'avion", "Aircraft part"), text: norm(viewer.partLabel(id)), head: norm(viewer.partLabel(id)) })),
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
  results.innerHTML = found.length ? found.map(({ e }) => `<li><a href="${e.href}">${e.title}<small>${e.sub}</small></a></li>`).join("") : `<li style="padding:8px;color:var(--muted)">${T("Aucun résultat", "No results")}</li>`;
  results.hidden = false;
});
results.addEventListener("click", () => {
  results.hidden = true;
  input.value = "";
});
// clavier : ↑ ↓ pour parcourir les résultats, Entrée pour ouvrir, Échap pour fermer
let sel = -1;
const mark = (i) => {
  const links = [...results.querySelectorAll("a")];
  if (!links.length) return;
  sel = (i + links.length) % links.length;
  links.forEach((a, k) => a.classList.toggle("on", k === sel));
  links[sel].scrollIntoView({ block: "nearest" });
  input.setAttribute("aria-activedescendant", links[sel].id);
};
input.addEventListener("input", () => {
  sel = -1;
  results.querySelectorAll("a").forEach((a, k) => (a.id = `sr-${k}`));
  input.removeAttribute("aria-activedescendant");
});
input.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    if (results.hidden) return;
    e.preventDefault();
    mark(sel + (e.key === "ArrowDown" ? 1 : -1));
  }
  if (e.key === "Enter") (results.querySelectorAll("a")[Math.max(sel, 0)])?.click();
  if (e.key === "Escape") {
    results.hidden = true;
    input.blur();
  }
});
// « / » place le curseur dans la recherche
addEventListener("keydown", (e) => {
  if (e.key === "/" && !e.target.closest("input, textarea, select, [contenteditable]")) {
    e.preventDefault();
    input.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search")) results.hidden = true;
});

// language switch in the header
{
  const box = document.createElement("div");
  box.className = "lang";
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", T("Langue", "Language"));
  box.innerHTML = ["fr", "en"].map((l) => `<button type="button" data-lang="${l}" aria-pressed="${l === LANG}">${l.toUpperCase()}</button>`).join("");
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b && b.dataset.lang !== LANG) setLang(b.dataset.lang);
  });
  const ckBtn = document.createElement("a");
  ckBtn.className = "ck-top";
  ckBtn.href = "#/poste";
  ckBtn.innerHTML = `${icon("plane")}<span>${T("Poste de pilotage", "Flight deck")}</span>`;
  ckBtn.title = T("Poste de pilotage en 3D", "3D flight deck");
  $(".top").insertBefore(ckBtn, $(".search"));
  $(".top").appendChild(box);
  $("#toggle-nav").setAttribute("aria-label", T("Matières", "Subjects"));
  $("#search").placeholder = T("Rechercher un sujet, une pièce…", "Search a topic, a part…");
  $("#layers-toggle").innerHTML = `${T("Systèmes", "Systems")}${icon("chevDown", "chev")}`;
  $("#nav").setAttribute("aria-label", T("Matières et chapitres", "Subjects and chapters"));
  // home page title in English (other routes have already set their own title)
  if (LANG === "en" && (!location.hash || location.hash === "#/")) document.title = "A350-900 · ATPL 3D";
}

import("./piston.js").then((m) => viewer.addModel("piston", { build: () => m.buildFlatFour(), bench: true, shadow: 0.8, min: 0.35, max: 8, near: 0.03, floor: -0.46 }));
import("./bench.js").then((m) => { viewer.addModel("csu", { build: () => m.buildCSU(), bench: true, shadow: 1.1, min: 0.35, max: 9, near: 0.03, floor: -0.72 }); viewer.addModel("turboprop", { build: () => m.buildTurboprop(), bench: true, shadow: 2.4, min: 0.5, max: 16, near: 0.03, floor: -0.62 }); });
import("./c172.js").then((m) => viewer.addModel("c172", { build: () => m.buildC172(), shadow: 9, min: 0.9, max: 60, near: 0.1 }));
window.__app = { runway, viewer, topics, byPart, SUBJECTS, COMPONENTS };
const lt = $("#layers-toggle");
lt.addEventListener("click", () => {
  const on = !layersEl.classList.contains("open");
  layersEl.classList.toggle("open", on);
  lt.setAttribute("aria-expanded", String(on));
});
