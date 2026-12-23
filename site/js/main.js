// Shell: header, subject rail, briefing strip, view tabs (3D, airflow, figures), reading column, routes.
import * as THREE from "three";
import { t as T, LANG, setLang } from "./i18n.js";
import { createViewer } from "./viewer.js";
import { buildSystems, buildOverlays, LAYERS, COMP_OBJECTS, focusComponent, isolate } from "./systems.js";
import { COMPONENTS, ATA } from "../data/components.js";
import { kindLabel } from "./components3d.js";
import { SUBJECTS, topics, CRAFT, NFIG } from "./lessons.js";
import { PART_INFO } from "../data/parts.js";
import { THUMBS } from "../data/thumbs.js";
import { createRunway } from "./runway.js";
import { mountCockpit } from "./cockpit/page.js";
import { TOPIC_DISPLAY } from "./cockpit/notes.js";
import { mountFlows } from "./flow.js";
import { buildDragFlows } from "./drag3d.js";
import { createFlightDemo } from "./flightdyn.js";
import { createExplode } from "./explode.js";
import { mountFigure, thumbnail } from "./fig/kit.js";
import { createCallouts } from "./callouts.js";
import { createDock } from "./dock.js";
import { buildC172 } from "./c172.js";
import { buildFlatFour } from "./piston.js";
import { buildCSU, buildTurboprop } from "./bench.js";
import { icon } from "./icons.js";

const $ = (s) => document.querySelector(s);
const [canvas, tip, panel, main, strip, tabsEl, pane3d, pane2d, stage, nav, rail, drawer] = ["#view", "#tip", "#panel-inner", "#main", "#strip", "#tabs", "#pane3d", "#pane2d", ".stage", "#nav", "#rail", "#drawer"].map($);
const phone = matchMedia("(max-width:900px)");
const store = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch {}
  },
};

// ------------------------------------------------------------ header
let V = null; // the 3D side, filled by build3D()
let benchColor;
{
  const root = document.documentElement;
  const dark = () => (root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  benchColor = () => (dark() ? 0xa3abb3 : 0xe4e7ea);
  const saved = store.get("a350-theme");
  if (saved) root.dataset.theme = saved;
  const th = $("#theme");
  const paint = () => {
    th.innerHTML = icon(dark() ? "sun" : "moon");
    th.title = dark() ? T("Thème clair", "Light theme") : T("Thème sombre", "Dark theme");
    th.setAttribute("aria-label", th.title);
    V?.viewer.setBenchColor(benchColor());
  };
  th.addEventListener("click", () => {
    root.dataset.theme = dark() ? "light" : "dark";
    store.set("a350-theme", root.dataset.theme);
    paint();
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paint);
  paint();
  const lg = $("#lang");
  lg.textContent = LANG === "fr" ? "EN" : "FR";
  lg.title = LANG === "fr" ? "English version" : "Version française";
  lg.setAttribute("aria-label", lg.title);
  lg.lang = LANG === "fr" ? "en" : "fr";
  lg.addEventListener("click", () => setLang(LANG === "fr" ? "en" : "fr"));
  $(".ck-top").innerHTML = `${icon("plane")}<span>${T("Poste de pilotage", "Flight deck")}</span>`;
  $(".ck-top").setAttribute("aria-label", T("Poste de pilotage en 3D", "3D flight deck"));
  $("#skip").textContent = T("Aller au texte de la leçon", "Skip to the lesson text");
  $("#skip").addEventListener("click", () => $("#panel").focus());
  $("#toggle-nav").innerHTML = icon("menu");
  $("#toggle-nav").setAttribute("aria-label", T("Matières", "Subjects"));
  nav.setAttribute("aria-label", T("Matières et leçons", "Subjects and lessons"));
  $("#search").placeholder = innerWidth < 700 ? T("Rechercher", "Search") : T("Rechercher : V1, hydraulique, QNH…", "Search: V1, hydraulics, QNH…");
  $("#search").setAttribute("aria-label", T("Rechercher une leçon, un équipement ou une pièce", "Search a lesson, a unit or a part"));
  $("#loading span").textContent = T("Construction des modèles 3D…", "Building the 3D models…");
}

// ------------------------------------------------------------ navigation
rail.innerHTML = `${SUBJECTS.map((s) => `<button type="button" data-s="${s.id}" aria-expanded="false" title="${s.code} ${s.name}"><b>${s.code}</b><span>${s.short}</span></button>`).join("")}<hr><a href="#/catalogue" title="${T("Équipements par chapitre ATA", "Equipment by ATA chapter")}"><b>ATA</b><span>${T("Équip.", "Equip.")}</span></a>`;
let here = null; // lesson or subject on screen
const openDrawer = (id) => {
  const s = SUBJECTS.find((x) => x.id === id);
  drawer.hidden = !s;
  document.querySelector(".scrim")?.remove();
  for (const b of rail.querySelectorAll("button")) b.setAttribute("aria-expanded", String(b.dataset.s === id));
  if (!s) return;
  let n = 0;
  drawer.innerHTML = `<h2>${s.name}</h2><a class="all" href="${s.href}">${T(`Toutes les leçons en images (${s.topics.length})`, `All lessons in pictures (${s.topics.length})`)}</a>${s.chapters
    .map((c) => `<h3>${c.title}</h3>${c.topics.map((t) => `<a class="les${t === here ? " on" : ""}" href="${t.href}"${t === here ? ' aria-current="page"' : ""}><i>${++n}</i><span>${t.title}</span></a>`).join("")}`)
    .join("")}`;
  drawer.scrollTop = 0;
  drawer.querySelector(".on")?.scrollIntoView({ block: "center" });
  if (!phone.matches) {
    const sc = document.createElement("div");
    sc.className = "scrim";
    sc.addEventListener("click", () => openDrawer(null));
    main.before(sc);
  }
};
const sheet = (on) => {
  nav.classList.toggle("open", on);
  $("#toggle-nav").setAttribute("aria-expanded", String(on));
  $("#toggle-nav").innerHTML = icon(on ? "close" : "menu");
  if (on) openDrawer((here?.subject ?? here ?? SUBJECTS[0]).id);
  else openDrawer(null);
};
$("#toggle-nav").addEventListener("click", () => sheet(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-s]");
  if (b) return openDrawer(!phone.matches && b.getAttribute("aria-expanded") === "true" ? null : b.dataset.s);
  if (e.target.closest("a")) sheet(false);
});
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!drawer.hidden) sheet(false);
  else if (main.classList.contains("wide")) setWide(false);
});
const mark = (what) => {
  here = what;
  const id = (what?.subject ?? what)?.id;
  for (const b of rail.querySelectorAll("button")) b.classList.toggle("on", b.dataset.s === id);
  rail.querySelector("a").classList.toggle("on", /^#\/(catalogue|composant)/.test(location.hash));
};

// ------------------------------------------------------------ briefing strip
const cell = (cls, label, value) => `<div class="sb ${cls}"><small>${label}</small>${value}</div>`;
const setStrip = (o) => {
  strip.hidden = !o;
  if (!o) return;
  const go = (href, dir, label) => `<a ${href ? `href="${href}"` : 'aria-disabled="true"'} aria-label="${label}" title="${label}">${icon(dir)}</a>`;
  strip.innerHTML = `<div class="sb code"><b>${o.code}</b>${o.group ?? ""}</div>${cell("chap", o.chapLabel, `<span class="cut">${o.chap}</span>`)}${cell("title", o.titleLabel, `<h1>${o.title}</h1>`)}${o.craft ? cell("craft", T("À l'écran", "On screen"), `<span id="craft">${o.craft}</span>`) : ""}${
    o.nav ? `<div class="sb go">${go(o.prev?.href, "chevLeft", o.prev ? `${T("Leçon précédente", "Previous lesson")} : ${o.prev.title}` : T("Leçon précédente", "Previous lesson"))}${go(o.next?.href, "chevRight", o.next ? `${T("Leçon suivante", "Next lesson")} : ${o.next.title}` : T("Leçon suivante", "Next lesson"))}</div>` : ""
  }`;
};

// ------------------------------------------------------------ 3D: built once the page is painted
// { viewer, runway, flight, explode, callouts, dock, cockpit, a350Parts }
const byPart = new Map();
const byLayer = new Map();
const byComp = new Map();
const push = (map, k, v) => (map.get(k) ?? map.set(k, []).get(k)).push(v);
const prefix = (pat, id) => (pat.endsWith("*") ? id.startsWith(pat.slice(0, -1)) : pat === id);
const expand = (patterns = [], ids) => ids.filter((id) => patterns.some((p) => prefix(p, id)));
const craftOf = (id) => ({ c: "c172", e: "piston", p: "csu", t: "turboprop" })[/^([cept])-/.exec(id)?.[1]] ?? "a350";

const LOOPS = {
  roll: (t, s) => (s.aileron = 20 * Math.sin(t * 0.9)),
  pitch: (t, s) => (s.elevator = 18 * Math.sin(t * 0.9)),
  yaw: (t, s) => (s.rudder = 25 * Math.sin(t * 0.8)),
  gear: (t, s) => (s.gear = Math.min(1, Math.max(0, 0.5 + 0.8 * Math.sin(t * 0.5)))),
};
const REST = {
  a350: { slats: 0, flaps: 0, gear: 1, speedbrake: 0, spoilers: 0, aileron: 0, elevator: 0, rudder: 0, ths: 0, reverser: 0, fan: 0.35 },
  c172: { flaps: 0, aileron: 0, elevator: 0, rudder: 0, trim: 0, rpm: 0, cowl: 0, explode: 0, live: 0, ias: 0, alt: 300, qnh: 1013, pb: 0, pp: 0, hdg: 40 },
};

function build3D() {
  const viewer = createViewer(canvas, {
    onPick: (hit) => {
      if (!hit || main.classList.contains("home")) return;
      if (hit.part) location.hash = `#/piece/${hit.part}`;
      else if (hit.sys?.startsWith("comp:")) location.hash = `#/composant/${hit.sys.slice(5)}`;
      else if (hit.sys && !hit.sys.startsWith("c172-")) location.hash = `#/systeme/${hit.sys}`;
    },
    onHover: (hit, at) => {
      const name = hit && (hit.part ? viewer.partLabel(hit.part) : hit.sys.startsWith("comp:") ? COMP_OBJECTS.get(hit.sys.slice(5))?.data.name : LAYERS[hit.sys.split(":")[0]]?.items?.[hit.sys]?.label);
      tip.hidden = !name || !at;
      if (tip.hidden) return;
      const r = canvas.getBoundingClientRect();
      tip.textContent = name;
      tip.style.left = `${Math.min(at.x - r.left, r.width - Math.min(280, name.length * 7 + 40))}px`;
      tip.style.top = `${at.y - r.top}px`;
    },
  });
  buildSystems(viewer);
  buildOverlays(viewer);
  buildDragFlows(viewer);
  viewer.addModel("c172", { build: buildC172, shadow: 9, min: 0.9, max: 60, near: 0.1 });
  viewer.setBenchColor(benchColor());
  viewer.addModel("piston", { build: buildFlatFour, bench: true, shadow: 0.8, min: 0.35, max: 8, near: 0.03, floor: -0.46 });
  viewer.addModel("csu", { build: buildCSU, bench: true, shadow: 1.1, min: 0.35, max: 9, near: 0.03, floor: -0.72 });
  viewer.addModel("turboprop", { build: buildTurboprop, bench: true, shadow: 2.4, min: 0.5, max: 16, near: 0.03, floor: -0.62 });
  const a350Parts = viewer.partIds();
  for (const t of topics) {
    t.partIds = expand(t.parts, a350Parts);
    for (const id of t.partIds) push(byPart, id, t);
    for (const l of t.layers ?? []) push(byLayer, l, t);
    for (const id of t.components ?? []) push(byComp, id, t);
  }
  const runway = createRunway(viewer, $("#hud"));
  
  const explode = createExplode(viewer, { LAYERS, COMP_OBJECTS, stage });
  const dock = createDock({
    viewer,
    root: $("#dock"),
    layers: LAYERS,
    onLayers(id) {
      setLayers(layersOn.includes(id) ? layersOn.filter((x) => x !== id) : [...layersOn, id]);
      setGhost(layersOn.length > 0);
      if (explode.mode && explode.mode !== "aircraft" && !layersOn.includes(explode.mode)) stopExplode(true);
      callouts.clear();
      dock.hasLabels(false);
    },
    onGhost: () => setGhost(!ghostOn),
    onExplode: () => toggleExplode(),
    onLabels: (v) => callouts.show(v),
    onChips: (ids) => showSys(ids),
    onPick(k, v) {
      if (k === "fx") {
        viewer.model.fx.show([v]);
        dock.note(shown.sc.fxNotes?.[v]);
      }
      if (k === "spin") spin.to(v);
    },
  });
  const flight = createFlightDemo(viewer, stage, $("#dock"));
  const callouts = createCallouts(viewer, stage, dock.legend);
  explode.onEnd = () => {
    dock.exploded(false);
    if (explode.mode === null && !ghostOn) viewer.setStudio(false);
  };
  const cockpit = mountCockpit({ stage, panel, viewer, crumbs, tip });
  V = { viewer, runway, flight, explode, callouts, dock, cockpit, a350Parts };
}

let ghostOn = false;
let layersOn = [];
const setGhost = (on) => {
  ghostOn = on;
  V.viewer.setGhost(on);
  V.callouts.dark(on);
  V.dock.ghost(on);
};
const setLayers = (ids) => {
  layersOn = ids;
  V.viewer.setLayers(ids);
  V.dock.layers(ids);
};
const showSys = (ids) => {
  for (const [id, g] of Object.entries(V.viewer.model.sys ?? {})) g.visible = ids.includes(id);
};
// exploded view: the whole aircraft, or the one system on screen
const startExplode = (which) => {
  const { viewer, explode, dock, callouts } = V;
  callouts.clear();
  dock.hasLabels(false);
  if (which === "aircraft") {
    setLayers([]);
    setGhost(false);
    viewer.setStudio(true);
  } else {
    if (!layersOn.includes(which)) setLayers([which]);
    setGhost(true);
  }
  explode.start(which);
  explode.legend(panel);
  dock.exploded(true);
};
const stopExplode = (instant) => {
  const { viewer, explode, dock } = V;
  if (explode.mode === "aircraft" && instant) viewer.setStudio(false);
  explode.stop(instant);
  dock.exploded(false);
};
const toggleExplode = () => {
  const { explode } = V;
  const w = explode.mode ?? shown.t?.explode ?? (layersOn.length === 1 ? layersOn[0] : "aircraft");
  if (explode.mode && explode.active) return stopExplode(false);
  startExplode(w);
};

// spin of the light aircraft: autorotation to the left, then the standard recovery
const spin = {
  mode: "spin",
  rate: 1,
  a: 0,
  to(m) {
    this.mode = m;
    V.dock.note(SPIN[m]);
  },
  start() {
    this.mode = "spin";
    this.rate = 1;
    this.a = 0;
    let last = performance.now();
    const e = new THREE.Euler();
    V.dock.note(SPIN.spin);
    V.viewer.setLoop((now, s) => {
      const dt = Math.min(0.05, (performance.now() - last) / 1000);
      last = performance.now();
      const rec = this.mode === "recover";
      this.rate = Math.max(0, Math.min(1, this.rate + (rec ? -0.35 : 0.5) * dt));
      this.a += this.rate * 2.4 * dt;
      // recovery: power off, ailerons neutral, full opposite rudder, stick forward; then neutral and pull out
      const turning = this.rate > 0.02;
      s.rudder += ((rec ? (turning ? 17 : 0) : -17) - s.rudder) * Math.min(1, dt * 4);
      s.elevator += ((rec ? (turning ? -14 : 8) : 26) - s.elevator) * Math.min(1, dt * (rec ? 2 : 4));
      s.aileron += (0 - s.aileron) * Math.min(1, dt * 4);
      s.rpm += (0.2 - s.rpm) * Math.min(1, dt * 2);
      // slightly nose-low attitude in the spin, steeper once the rotation stops, then level
      this.p = (this.p ?? -0.8) + ((rec ? (turning ? -1.05 : -0.12) : -0.8) - (this.p ?? -0.8)) * Math.min(1, dt * (rec && !turning ? 0.7 : 1.6));
      e.set(-0.42 * this.rate, this.a, this.p, "YZX");
      V.viewer.model.root.quaternion.setFromEuler(e);
    });
  },
};
const SPIN = {
  spin: T("<b>En vrille.</b> Les deux ailes sont décrochées, l'aile gauche davantage : elle porte moins et traîne plus, ce qui entretient la rotation. La vitesse indiquée reste faible et stable.", "<b>Spinning.</b> Both wings are stalled, the left one more deeply: it lifts less and drags more, which keeps the rotation going. The airspeed stays low and steady."),
  recover: T("<b>Sortie.</b> Moteur réduit, ailerons au neutre, palonnier à fond contre la rotation, puis manche vers l'avant. Quand la rotation cesse : palonnier au neutre et ressource souple.", "<b>Recovery.</b> Power idle, ailerons neutral, full rudder against the rotation, then stick forward. When the rotation stops: rudder neutral and gentle pull-out."),
};

// Leave whatever the 3D view was playing
const rest = () => {
  if (!V) return;
  const { viewer, runway, flight, callouts, dock } = V;
  flight.stop();
  runway.exit();
  viewer.setLoop(null);
  viewer.select([]);
  viewer.setClose(false);
  isolate(null);
  focusComponent(null);
  if (V.explode.mode !== "aircraft") viewer.setStudio(false);
  callouts.clear();
  dock.hasLabels(false);
  if (viewer.craft === "c172") {
    viewer.model.root.rotation.set(0, 0, 0);
    viewer.model.fx.show([]);
    showSys([]);
  }
  if (viewer.environment === "air") viewer.setEnvironment("apron");
  shown = {};
};
let shown = {}; // { t, sc } scene on the 3D stage

// names of parts and units for the leader lines
const partItem = (id, label) => {
  const p = V.viewer.model.registry.parts.get(id);
  return p && { label: label ?? shortName(V.viewer.partLabel(id)), href: `#/piece/${id}`, objects: p.objects };
};
const shortName = (s) => s.replace(/\s*\([^)]*\)/g, "").replace(/ : .*/, "").trim();

const show3D = (t, sc) => {
  const { viewer, runway, flight, explode, callouts, dock } = V;
  viewer.pause(false);
  if (sc.own) return showOwn(t);
  if (explode.mode) stopExplode(true);
  setLayers([]);
  viewer.useModel(sc.ac);
  setGhost(!!sc.ghost);
  shown = { t, sc };
  const ids = viewer.partIds();
  const fleet = sc.ac === "c172";
  const state = { ...(REST[sc.ac] ?? {}), ...(sc.set ?? {}) };
  if (fleet) {
    if (sc.air) viewer.setEnvironment("air");
    showSys(sc.sys ?? []);
    viewer.model.fx.show(sc.fx ?? []);
    if (viewer.model.state.explode && !state.explode) Object.assign(viewer.model.state, { explode: 0 });
    viewer.animateTo(state, 1200);
  } else Object.assign(viewer.model.state, state);
  viewer.select(expand(sc.parts, ids));
  viewer.setView(sc.view, false, sc.dist ?? 1);
  dock.show({ ...sc, state, tools: { ghost: fleet && !sc.bare } });
  dock.ghost(!!sc.ghost);
  dock.note(sc.note ?? sc.fxNotes?.[sc.fx?.[0]] ?? "");
  if (sc.loop === "spin") spin.start();
  setCallouts((sc.labels ?? []).map((id) => partItem(id)));
};
const setCallouts = (list) => {
  V.callouts.set(list.filter(Boolean));
  V.dock.hasLabels(V.callouts.count > 0);
};
const AIRFLOW = /^flow-|^vortex/;
const showOwn = (t) => {
  const { viewer, runway, flight, explode, dock } = V;
  viewer.useModel("a350");
  shown = { t, sc: t.scenes.find((s) => s.own) };
  const compLayers = (t.components ?? []).map((id) => COMP_OBJECTS.get(id)?.data.layer).filter(Boolean);
  const tl = [...new Set([...(t.layers ?? []).map((l) => l.split(":")[0]), ...compLayers])];
  // runway scenario: solid aircraft, no layers, the path is what matters
  setLayers(t.scene ? [] : [...tl, ...(t.overlays ?? [])]);
  setGhost(!t.scene && !t.explode?.startsWith("aircraft") && (!!t.ghost || tl.length > 0));
  focusComponent(t.scene ? [] : (t.components ?? []));
  viewer.select(t.scene ? [] : t.partIds);
  const state = { ...REST.a350, ...(t.anim ?? {}) };
  dock.show({ ac: "a350", ctl: t.flight ? [] : t.controls, state, tools: { explode: !t.scene && !t.flight, ghost: !t.scene, layers: !t.scene } });
  dock.ghost(ghostOn);
  dock.layers(layersOn);
  viewer.animateTo(state);
  // airflow drawn on the aircraft: smoke in a dark tunnel
  if ((t.overlays ?? []).some((o) => AIRFLOW.test(o))) viewer.setStudio(true);
  if (t.loop) setTimeout(() => shown.t === t && viewer.setLoop(LOOPS[t.loop]), 1650);
  if (t.flight) flight.start(t.flight);
  if (t.explode) return startExplode(t.explode);
  if (t.scene) return void runway.enter(t.scene);
  if (t.view) viewer.setView(t.view);
  else if (t.partIds.length) viewer.frameParts(t.partIds);
  if (t.flight) return;
  // one label per kind of part (right-hand side first), then the units of the system
  const seen = new Map();
  for (const id of [...t.partIds].sort((a, b) => /-l$/.test(a) - /-l$/.test(b))) {
    const g = groupLabel(id)[1].replace(/\s*\d+$/, "").replace(/ n° ?\d+.*| no\. ?\d+.*/i, "");
    if (!seen.has(g)) seen.set(g, id);
  }
  const parts = [...seen].slice(0, 8).map(([g, id]) => partItem(id, shortName(g)));
  const units = (t.components ?? []).map((id) => {
    const c = COMP_OBJECTS.get(id);
    if (!c) return null;
    const at = c.instances.find((i) => i.group.position.z >= 0) ?? c.instances[0];
    return { label: shortName(c.data.name), href: `#/composant/${id}`, objects: [at.group] };
  });
  setCallouts([...(units.length > 6 ? [] : parts), ...units].slice(0, 14));
};

// ------------------------------------------------------------ views of a lesson
let figure = null;
let tab = null;
const setWide = (on) => {
  main.classList.toggle("wide", on);
  const b = tabsEl.querySelector(".wide");
  if (!b) return;
  b.innerHTML = icon(on ? "shrink" : "expand");
  b.title = on ? T("Réduire la vue", "Reduce the view") : T("Agrandir la vue", "Enlarge the view");
  b.setAttribute("aria-label", b.title);
};
const closeFigure = () => {
  figure?.destroy();
  figure = null;
  mountFlows(document.createElement("div")); // stops the airflow animations
  pane2d.replaceChildren();
};
const showTab = (t, x) => {
  closeFigure();
  tab = x;
  const d3 = x.kind === "3d";
  if (!d3) {
    rest();
    if (V?.explode.mode) stopExplode(true);
    V?.viewer.pause(true);
  }
  pane3d.hidden = !d3;
  pane2d.hidden = d3;
  for (const b of tabsEl.querySelectorAll(".tab")) {
    const on = b.dataset.id === x.id;
    b.setAttribute("aria-selected", String(on));
    b.tabIndex = on ? 0 : -1;
    if (on) b.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  const craft = $("#craft");
  if (craft) craft.textContent = d3 ? CRAFT[x.sc.ac] : x.kind === "flow" ? T("Soufflerie", "Wind tunnel") : T("Figure interactive", "Interactive figure");
  if (d3) {
    if (!V) return;
    rest();
    show3D(t, x.sc);
  } else if (x.kind === "fig") {
    const host = document.createElement("div");
    pane2d.append(host);
    host.style.height = "100%";
    figure = mountFigure(host, x.fig);
  } else {
    const host = document.createElement("div");
    host.className = "flowpane";
    host.innerHTML = `<div class="flow" data-flow="${x.flow}"></div>`;
    pane2d.append(host);
    mountFlows(host);
  }
};
tabsEl.addEventListener("click", (e) => {
  if (e.target.closest(".wide")) return setWide(!main.classList.contains("wide"));
  const b = e.target.closest(".tab");
  if (!b) return;
  if (here?.tabs) {
    goTab(here.tabs.find((x) => x.id === b.dataset.id));
    if (phone.matches && main.scrollTop > strip.offsetHeight) main.scrollTo({ top: strip.offsetHeight, behavior: "smooth" });
  }
});
tabsEl.addEventListener("keydown", (e) => {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!d || !here?.tabs) return;
  const l = here.tabs;
  const x = l[(l.indexOf(tab) + d + l.length) % l.length];
  goTab(x);
  tabsEl.querySelector(`[data-id="${x.id}"]`).focus();
});
// the address keeps the view on screen, so that it can be bookmarked or sent
const goTab = (x) => {
  showTab(here, x);
  history.replaceState(null, "", x === here.open ? here.href : `${here.href}/${x.id}`);
};
const setTabs = (list) => {
  tabsEl.hidden = !list;
  if (!list) return;
  tabsEl.innerHTML = `<div class="tabs-in">${list.map((x) => `<button type="button" class="tab" role="tab" data-id="${x.id}" aria-selected="false">${x.kind === "3d" ? icon("cube") : x.kind === "flow" ? icon("play") : `<i>${x.n}</i>`}<span>${typeof x.label === "string" ? x.label : x.label[LANG === "fr" ? 0 : 1]}</span></button>`).join("")}</div><button type="button" class="wide"></button>`;
  setWide(main.classList.contains("wide"));
};

// ------------------------------------------------------------ pages
const page = (kind, home = false) => {
  main.dataset.page = kind;
  main.classList.toggle("home", home);
  if (!home) document.querySelector(".hero")?.remove();
  if (kind === "index") setWide(false);
  main.scrollTop = 0;
  $("#panel").scrollTop = 0;
};
// pages other than a lesson: always the 3D view, no tabs
const page3D = () => {
  closeFigure();
  tab = null;
  setTabs(null);
  setWide(false);
  page("lesson");
  pane2d.hidden = true;
  pane3d.hidden = false;
};
const crumbs = (...items) => `<div class="crumbs">${items.map(([href, label]) => (href ? `<a href="${href}">${label}</a>` : `<span>${label}</span>`)).join("<span>/</span>")}</div>`;
const grouped = (list) => {
  const g = new Map();
  for (const t of new Set(list)) push(g, t.subject, t);
  return [...g].map(([s, ts]) => `<div class="grp"><b>${s.code} ${s.name}</b>${ts.map((t) => `<a href="${t.href}">${t.title}</a>`).join("")}</div>`).join("");
};
const APP = "A350-900 · ATPL 3D";

const showTopic = (t, keep) => {
  mark(t);
  store.set("a350-last", t.key);
  const s = t.subject;
  const j = s.topics.indexOf(t);
  const [prev, next] = [s.topics[j - 1], s.topics[j + 1]];
  page("lesson");
  setStrip({ code: s.code, group: `<a class="cut" href="${s.href}">${s.name}</a>`, chapLabel: T("Chapitre", "Chapter"), chap: t.chapter.title, titleLabel: `${T("Leçon", "Lesson")} ${j + 1}/${s.topics.length}`, title: t.title, craft: " ", nav: true, prev, next });
  panel.innerHTML = `<div class="tags" id="x-comp" hidden></div>${t.body}
  ${s.id === "instruments" ? `<div class="box"><span class="t">${T("Dans le poste de pilotage", "On the flight deck")}</span><p>${T("Les écrans d'un long-courrier, alimentés par un modèle de vol :", "The displays of a long-haul aircraft, driven by a flight model:")} <a href="#/poste/${TOPIC_DISPLAY[t.id] ?? "pfd"}">${T("ouvrir le poste sur cet affichage", "open the flight deck on this display")}</a></p></div>` : ""}
  <div class="related" id="x-rel" hidden></div>
  <div class="nextprev">${prev ? `<a href="${prev.href}"><small>${T("Précédente", "Previous")}</small>${prev.title}</a>` : "<span></span>"}${next ? `<a href="${next.href}"><small>${T("Suivante", "Next")}</small>${next.title}</a>` : "<span></span>"}</div>`;
  if (V) extras(t);
  setTabs(t.tabs);
  if (keep) {
    // back from the sheet of a unit taken out on the board: the board stays as it was
    rest();
    tab = t.tabs[0];
    pane3d.hidden = false;
    pane2d.hidden = true;
    tabsEl.querySelector(".tab").setAttribute("aria-selected", "true");
    shown = { t, sc: t.scenes[0] };
    V.dock.show({ ac: "a350", state: REST.a350, tools: { explode: true, ghost: true, layers: true } });
    V.dock.layers(layersOn);
    startExplode(t.explode);
  } else showTab(t, t.tabs.find((x) => x.id === parse()[3]) ?? t.open);
  document.title = `${t.title} · ${s.code} ${s.short} · ATPL 3D`;
};
// what needs the 3D models: units of the lesson, links with the other subjects
const extras = (t) => {
  const list = t.explode && t.explode !== "aircraft" ? [...COMP_OBJECTS.values()].filter((c) => c.data.layer === t.explode).sort((a, b) => b.instances[0].group.position.x - a.instances[0].group.position.x) : (t.components ?? []).map((id) => COMP_OBJECTS.get(id)).filter(Boolean);
  const box = $("#x-comp");
  box.hidden = !list.length;
  box.innerHTML = list.map((c) => `<a class="tag comp" href="#/composant/${c.data.id}">${c.data.name}</a>`).join("");
  const shared = new Set();
  for (const id of t.partIds) for (const o of byPart.get(id) ?? []) if (o.subject !== t.subject) shared.add(o);
  for (const l of t.layers ?? []) for (const o of byLayer.get(l) ?? []) if (o.subject !== t.subject) shared.add(o);
  for (const id of t.components ?? []) for (const o of byComp.get(id) ?? []) if (o.subject !== t.subject) shared.add(o);
  // nearest first: lessons sharing the most parts, layers and units
  const score = (o) => (t.components ?? []).filter((c) => o.components?.includes(c)).length * 3 + (t.layers ?? []).filter((l) => o.layers?.includes(l)).length * 2 + Math.min(3, t.partIds.filter((p) => o.partIds.includes(p)).length);
  const best = [...shared].sort((a, b) => score(b) - score(a)).slice(0, 10);
  const rel = $("#x-rel");
  rel.hidden = !best.length;
  rel.innerHTML = `<h2>${T("Dans les autres matières", "In other subjects")}</h2>${grouped(best)}`;
};

const groupCache = new Map();
function groupLabel(id) {
  const key = id.replace(/-(l|r)$/, "");
  if (!groupCache.has(key)) {
    const label = V.viewer.partLabel(id)
      .replace(/ · (aile (droite|gauche)|(left|right) wing)$/, "")
      .replace(/ (droite?|gauche|left|right)$/, "")
      .replace(/ (droite?|gauche|left|right) /, " ")
      .replace(/^(Left|Right) /, "")
      .replace(/^\p{Ll}/u, (c) => c.toUpperCase());
    groupCache.set(key, [id, label]);
  }
  return groupCache.get(key);
}

const showSubject = (s) => {
  mark(s);
  closeFigure();
  rest();
  V?.viewer.pause(true);
  setTabs(null);
  page("index");
  const figs = s.topics.reduce((n, t) => n + t.figs.length + t.flows.length, 0);
  setStrip({ code: s.code, chapLabel: T("Matière ATPL", "ATPL subject"), chap: `${s.topics.length} ${T("leçons", "lessons")}, ${figs} ${T("figures interactives", "interactive figures")}`, titleLabel: T("Leçons en images", "Lessons in pictures"), title: s.name });
  panel.innerHTML = s.chapters
    .map((c) => `<section><h2 class="chap-h">${c.title}</h2><div class="lessons">${c.topics.map((t) => `<a class="lesson" href="${t.href}">${picture(t)}<b>${t.title}</b><small>${contents(t)}</small></a>`).join("")}</div></section>`)
    .join("");
  document.title = `${s.code} ${s.name} · ATPL 3D`;
};
// still picture of the view the lesson opens on
const picture = (t) => (t.open.kind === "3d" && THUMBS[t.key] ? `<span class="thumb t3d"><img src="${THUMBS[t.key]}" alt="" loading="lazy" width="480" height="330"></span>` : `<span class="thumb fig">${t.figs.length ? thumbnail(t.figs[0]) : icon("cube")}</span>`);
const contents = (t) => {
  const n = t.figs.length + t.flows.length;
  const c = [...new Set(t.scenes.map((x) => CRAFT[x.ac]))].join(T(" et ", " and "));
  return [n && `${n} figure${n > 1 ? "s" : ""}`, c && `${c} ${T("en 3D", "in 3D")}`].filter(Boolean).join(", ");
};

const showHome = () => {
  mark(null);
  closeFigure();
  rest();
  setTabs(null);
  setStrip(null);
  page("index", true);
  pane2d.hidden = true;
  pane3d.hidden = false;
  if (V?.explode.mode) stopExplode(true);
  const last = topics.find((t) => t.key === store.get("a350-last"));
  if (!document.querySelector(".hero")) {
    const h = document.createElement("div");
    h.className = "hero";
    $("#viewer").append(h);
  }
  $(".hero").innerHTML = `<h1>${T("La théorie ATPL se lit sur l'avion", "Read ATPL theory on the aircraft")}</h1>
  <p>${T(`${topics.length} leçons, chacune avec sa vue 3D ou sa figure à manipuler, sur un long-courrier et sur un avion école.`, `${topics.length} lessons, each with its 3D view or a figure to operate, on a long-haul jet and on a trainer.`)}</p>
  <div class="acts">${last ? `<a class="btn" href="${last.href}">${T("Reprendre", "Resume")} ${last.subject.code} : ${last.title.length > 38 ? `${last.title.slice(0, 36)}…` : last.title}</a>` : `<a class="btn" href="#/pof/portance/portance">${T("Commencer par la portance", "Start with lift")}</a>`}<a class="btn alt" href="#/poste">${icon("plane")}${T("Poste de pilotage", "Flight deck")}</a></div>`;
  panel.innerHTML = `<div class="index-h"><h2>${T("Les 13 matières", "The 13 subjects")}</h2><span class="muted small">${topics.length} ${T("leçons", "lessons")}, ${NFIG} ${T("figures interactives", "interactive figures")}</span></div>
  <div class="subjects">${SUBJECTS.map((s) => `<a href="${s.href}"><b>${s.code}</b><span>${s.name}</span><small>${s.topics.length} ${T("leçons", "lessons")}, ${s.topics.reduce((n, t) => n + t.figs.length + t.flows.length, 0)} figures</small></a>`).join("")}<a href="#/catalogue"><b>ATA</b><span>${T("Équipements de l'A350-900", "A350-900 equipment")}</span><small>${COMPONENTS.length} ${T("équipements en coupe animée", "animated cut-away units")}</small></a></div>
  <div class="home-notes">
  <div><h3>${T("Manipuler les vues", "Working the views")}</h3><p>${T("Glisser pour tourner, molette ou pincement pour zoomer, clic droit ou deux doigts pour déplacer. Un clic sur une pièce ouvre sa fiche et toutes les leçons qui en parlent.", "Drag to rotate, wheel or pinch to zoom, right-click or two fingers to pan. Clicking a part opens its sheet and every lesson that mentions it.")}</p></div>
  <div><h3>${T("Deux avions, trois bancs moteur", "Two aircraft, three engine benches")}</h3><p>${T("A350-900 pour les systèmes, la grande vitesse et les performances de classe A ; Cessna 172 pour l'hélice, le vol à vue et la classe B ; moteur à pistons, hélice à calage variable et turbopropulseur en coupe.", "A350-900 for systems, high-speed flight and class A performance; Cessna 172 for the propeller, visual flight and class B; piston engine, variable-pitch propeller and turboprop cut open.")}</p></div>
  <div><h3>${T("Portée", "Scope")}</h3><p>${T("Modèles pédagogiques simplifiés, sans lien avec les constructeurs. Les valeurs propres à un avion sont données à titre d'illustration : seule la documentation officielle (FCOM, AMM, manuel de vol) fait foi.", "Simplified teaching models, not affiliated with the manufacturers. Aircraft-specific values are illustrations: only the official documentation (FCOM, AMM, flight manual) is authoritative.")}</p></div></div>`;
  document.title = APP;
  if (!V) return;
  const { viewer } = V;
  viewer.pause(false);
  setLayers([]);
  setGhost(false);
  viewer.useModel("both");
  viewer.animateTo({ ...REST.a350, fan: 0.15 });
  // on a medium-width stage the camera moves back so that the fin stays clear of the text
  const shape = viewer.aspectNow();
  viewer.setView("home", true, shape > 1.4 && shape < 2.4 ? Math.min(1.3, 2.4 / shape) : 1);
  // the wheel and vertical swipes scroll the page here
  viewer.controls.enableZoom = false;
  canvas.style.touchAction = "pan-y";
};

const showPart = (id) => {
  rest();
  const ac = craftOf(id);
  const { viewer, explode, dock } = V;
  if (ac !== "a350" && explode.mode) stopExplode(true);
  page3D();
  viewer.pause(false);
  viewer.useModel(ac);
  if (!explode.mode) {
    setLayers([]);
    setGhost(false);
  }
  if (!viewer.partIds().includes(id)) return showHome();
  const label = viewer.partLabel(id);
  if (ac === "c172") viewer.animateTo(REST.c172, 600);
  viewer.select([id]);
  // trailing-edge parts are looked at from behind
  viewer.frameParts([id], /aileron|flap|elevator|trim|rudder|spoiler/.test(id) ? { dir: new THREE.Vector3(-0.8, 0.55, /-l$/.test(id) ? -0.6 : 0.6) } : undefined);
  dock.show({ ac, ctl: [], tools: { ghost: ac === "a350", layers: ac === "a350" } });
  const list = ac === "a350" ? (byPart.get(id) ?? []) : topics.filter((t) => t.scenes.some((sc) => sc.ac === ac && [...(sc.parts ?? []), ...(sc.labels ?? [])].some((p) => prefix(p, id))));
  setStrip({ code: T("Pièce", "Part"), chapLabel: T("Appareil", "Aircraft"), chap: CRAFT[ac], titleLabel: T("Désignation", "Name"), title: label });
  panel.innerHTML = `${partInfo(id) ?? ""}<h2>${T("Leçons liées", "Related lessons")}</h2>${list.length ? `<div class="related flat">${grouped(list)}</div>` : `<p class="muted">${T("Aucune leçon ne traite directement de cette pièce.", "No lesson deals directly with this part.")}</p>`}`;
  mark(null);
  document.title = `${label} · ATPL 3D`;
};
const partInfo = (id) => {
  let best = null;
  for (const key of Object.keys(PART_INFO)) if (prefix(key, id) && (!best || key.length > best.length)) best = key;
  return best ? PART_INFO[best] : null;
};

let closeUp = false;
const showSystem = (sysId) => {
  const { viewer, dock } = V;
  const layer = sysId.split(":")[0];
  if (!LAYERS[layer]) return showHome();
  const item = LAYERS[layer].items?.[sysId];
  V.flight.stop();
  V.callouts.clear();
  page3D();
  viewer.pause(false);
  viewer.useModel("a350");
  // coming from a close-up on one unit: back to the whole aircraft
  if (closeUp) {
    isolate(null);
    focusComponent(null);
    viewer.setClose(false);
    viewer.setView("overview");
    closeUp = false;
  }
  dock.show({ ac: "a350", ctl: [], tools: { explode: true, ghost: true, layers: true } });
  setLayers(layersOn.includes(layer) ? layersOn : [...layersOn, layer]);
  setGhost(true);
  setStrip({ code: T("Circuit", "Circuit"), chapLabel: T("Système", "System"), chap: LAYERS[layer].name, titleLabel: T("Élément", "Element"), title: item?.label ?? LAYERS[layer].name });
  const units = COMPONENTS.filter((c) => c.layer === layer);
  panel.innerHTML = `${item?.html ?? ""}${units.length ? `<h2>${T("Équipements du système", "Units of the system")}</h2><div class="related flat">${units.map((c) => `<a href="#/composant/${c.id}">${c.name}</a>`).join("")}</div>` : ""}<h2>${T("Leçons liées", "Related lessons")}</h2><div class="related flat">${grouped([...(byLayer.get(sysId) ?? []), ...(byLayer.get(layer) ?? [])])}</div>`;
  mark(null);
};

const showComponent = (id) => {
  const entry = COMP_OBJECTS.get(id);
  if (!entry) return showHome();
  const { viewer, explode, dock } = V;
  rest();
  page3D();
  viewer.pause(false);
  viewer.useModel("a350");
  const c = entry.data;
  if (!layersOn.includes(c.layer)) setLayers([c.layer]);
  setGhost(true);
  dock.show({ ac: "a350", ctl: [], bare: true, tools: {} });
  focusComponent(id);
  const onBoard = explode.mode === c.layer ? explode.boardObject(id) : null;
  // close-up on one unit, seen from its cut side (the board unit, else the one on the right side)
  const unit = onBoard ?? [...entry.instances].sort((a, b) => b.group.position.z - a.group.position.z)[0].group;
  const inspected = entry.instances.find((i) => i.group === unit);
  inspected?.detail(true); // frame the cut-away model itself
  viewer.setClose(true);
  closeUp = true;
  isolate(unit);
  viewer.inspect(unit, onBoard ? { scale: 1.6, min: 3 } : { scale: 1.35, min: 0.9 });
  if (inspected) inspected.halo.visible = false; // the ring would hide the inside of the cut
  const siblings = COMPONENTS.filter((x) => x.ata === c.ata && x.id !== c.id);
  const lessons = [...new Set([...(byComp.get(id) ?? []), ...(byLayer.get(c.layer) ?? [])])];
  setStrip({ code: `ATA ${c.ata}`, chapLabel: T("Chapitre ATA", "ATA chapter"), chap: `<a href="#/catalogue/${c.ata}">${ATA[c.ata]}</a>`, titleLabel: T("Équipement", "Equipment"), title: c.name });
  panel.innerHTML = `${onBoard ? `<p><a href="#/agk/eclatees/${c.layer}">${icon("chevLeft")} ${T("Retour à la vue éclatée", "Back to the exploded view")} : ${LAYERS[c.layer].name}</a></p>` : ""}
  ${c.alt ? `<p class="muted">${c.alt}</p>` : ""}
  <div class="tw"><table><tbody>
  <tr><th>Type</th><td>${kindLabel(c)}</td></tr>
  <tr><th>${T("Système", "System")}</th><td><a href="#/agk/eclatees/${c.layer}">${LAYERS[c.layer].name}</a></td></tr>
  <tr><th>${T("Représentés", "Shown")}</th><td>${c.positions.length} ${T("sur le modèle", "on the model")}</td></tr></tbody></table></div>
  <h2>${T("Rôle", "Purpose")}</h2><p>${c.role}</p>
  <h2>${T("Fonctionnement", "How it works")}</h2><p>${c.how}</p>
  <p class="muted small">${T("Le modèle est un écorché : le carter est coupé en deux (faces de coupe hachurées) pour montrer les pièces internes, animées en temps réel avec le fluide, l'air ou le courant qui les traverse. Il illustre le principe et non le plan exact de l'équipement. Position : zone d'implantation, approximative quand elle n'est pas publiée.", "The model is a cut-away: the housing is sliced in two (hatched cut faces) to show the internal parts, animated in real time with the fluid, air or current flowing through them. It shows the principle, not the exact design of the unit. Position: installation area, approximate where it is not published.")}</p>
  ${lessons.length ? `<div class="related"><h2>${T("Leçons liées", "Related lessons")}</h2>${grouped(lessons.slice(0, 14))}</div>` : ""}
  ${siblings.length ? `<div class="related"><h2>${T("Même chapitre ATA", "Same ATA chapter")}</h2>${siblings.map((x) => `<a href="#/composant/${x.id}">${x.name}</a>`).join("")}</div>` : ""}`;
  mark(null);
  document.title = `${c.name} · ATPL 3D`;
};
const showCatalogue = (ata) => {
  const { viewer, dock } = V;
  rest();
  page3D();
  viewer.pause(false);
  viewer.useModel("a350");
  const list = ata && ATA[ata] ? COMPONENTS.filter((c) => String(c.ata) === ata) : COMPONENTS;
  const one = list !== COMPONENTS;
  dock.show({ ac: "a350", ctl: [], tools: { explode: one, ghost: true, layers: true } });
  setLayers([...new Set(list.map((c) => c.layer))]);
  setGhost(true);
  if (!one) viewer.setView("overview");
  else viewer.frameObjects(list.flatMap((c) => COMP_OBJECTS.get(c.id).instances.map((i) => i.group)), { min: 10 });
  const byAta = new Map();
  for (const c of list) push(byAta, c.ata, c);
  const units = list.reduce((n, c) => n + c.positions.length, 0);
  setStrip({ code: one ? `ATA ${ata}` : "ATA", chapLabel: T("Contenu", "Contents"), chap: `${list.length} ${T("types", "types")}, ${units} ${T("unités placées", "units installed")}`, titleLabel: T("Équipements", "Equipment"), title: one ? ATA[ata] : T("Équipements par chapitre ATA", "Equipment by ATA chapter") });
  panel.innerHTML = `${one ? `<p><a href="#/catalogue">${T("Tous les chapitres ATA", "All ATA chapters")}</a></p>` : `<p>${T("Chaque fiche montre l'équipement coupé en deux, pièces internes en mouvement, avec son rôle et son fonctionnement.", "Each sheet shows the unit cut in two, internal parts moving, with its purpose and how it works.")}</p>`}
  ${[...byAta].sort((a, b) => a[0] - b[0]).map(([k, cs]) => `${one ? "" : `<h2><a href="#/catalogue/${k}">ATA ${k}</a> ${ATA[k]}</h2>`}<div class="clist">${cs.map((c) => `<a href="#/composant/${c.id}"><span>${c.name}</span><small>${kindLabel(c)}</small></a>`).join("")}</div>`).join("")}`;
  mark(null);
  document.title = `${one ? `ATA ${ata}` : "ATA"} · ATPL 3D`;
};
const showCockpit = (id) => {
  rest();
  if (V.explode.mode) stopExplode(true);
  page3D();
  setStrip(null);
  $("#dock").hidden = true;
  mark(null);
  V.cockpit.show(id);
};

// ------------------------------------------------------------ routes
const parse = () => decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/");
const findTopic = ([a, b, c]) => {
  const s = SUBJECTS.find((x) => x.id === a);
  if (!s || !b) return [s, null];
  const ch = s.chapters.find((x) => x.id === b) ?? s.chapters[0];
  return [s, ch.topics.find((x) => x.id === c) ?? ch.topics[0]];
};
// the board stays out when opening the sheet of one of its units, a part of the exploded aircraft, or on the way back
const keepsExplode = ([a, b, c]) => {
  const m = V?.explode.mode;
  if (!m) return false;
  if (a === "composant") return COMP_OBJECTS.get(b)?.data.layer === m;
  if (a === "piece") return m === "aircraft" && craftOf(b) === "a350";
  return a === "agk" && b === "eclatees" && (c ?? "avion") === (m === "aircraft" ? "avion" : m);
};
const route = () => {
  const h = parse();
  const [a, b] = h;
  const [s, t] = findTopic(h);
  const keep = keepsExplode(h);
  if (!drawer.hidden) sheet(false);
  if (V) {
    if (!keep && V.explode.mode) stopExplode(true);
    if (a !== "poste") {
      V.cockpit.hide();
      $("#dock").hidden = false;
    }
    V.viewer.controls.enableZoom = true;
    canvas.style.touchAction = "none";
  }
  if (t) return showTopic(t, keep);
  if (s) return showSubject(s);
  const deep = { poste: showCockpit, piece: showPart, systeme: showSystem, composant: showComponent, catalogue: showCatalogue }[a];
  if (deep) return V ? deep(b) : page3D();
  showHome();
};
addEventListener("hashchange", route);
route();

// ------------------------------------------------------------ search
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
let index = null;
const buildIndex = () =>
  (index ??= [
    ...topics.map((t) => ({ href: t.href, title: t.title, sub: `${t.subject.code} ${t.subject.name}, ${t.chapter.title}`, text: norm(`${t.title} ${t.chapter.title} ${t.subject.name} ${t.keywords ?? ""} ${t.figs.map((f) => f.t.join(" ")).join(" ")} ${t.html.replace(/<[^>]+>/g, " ")}`), head: norm(t.title), keys: norm(`${t.keywords ?? ""} ${t.chapter.title}`) })),
    ...COMPONENTS.map((c) => ({ href: `#/composant/${c.id}`, title: c.name, sub: `ATA ${c.ata} ${ATA[c.ata]}, ${kindLabel(c)}`, text: norm(`${c.name} ${c.alt ?? ""} ${c.role} ${c.how} ${kindLabel(c)} ata ${c.ata} ${ATA[c.ata]}`), head: norm(`${c.name} ${c.alt ?? ""}`), keys: "" })),
    ...Object.entries(ATA).map(([k, v]) => ({ href: `#/catalogue/${k}`, title: `ATA ${k} ${v}`, sub: T("Chapitre d'équipements", "Equipment chapter"), text: norm(`ata ${k} ${v}`), head: norm(`ata ${k} ${v}`), keys: "" })),
    ...(V ? [...new Map(V.a350Parts.map((id) => [id.replace(/-(l|r)$/, ""), id])).values()].map((id) => ({ href: `#/piece/${id}`, title: groupLabel(id)[1], sub: T("Pièce de l'A350-900", "A350-900 part"), text: norm(V.viewer.partLabel(id)), head: norm(V.viewer.partLabel(id)), keys: "" })) : []),
  ]);
{
  const input = $("#search");
  const results = $("#search-results");
  let sel = -1;
  const close = () => {
    results.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  };
  const pick = (i) => {
    const links = [...results.querySelectorAll("a")];
    if (!links.length) return;
    sel = (i + links.length) % links.length;
    links.forEach((a, k) => a.classList.toggle("on", k === sel));
    links[sel].scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", links[sel].id);
  };
  input.addEventListener("input", () => {
    const q = norm(input.value.trim());
    sel = -1;
    if (q.length < 2) return close();
    const words = q.split(/\s+/);
    const all = (s) => words.every((w) => s.includes(w));
    const start = new RegExp(`(^|[^a-z0-9])${words[0].replace(/[^a-z0-9]/g, "\\$&")}`);
    const found = buildIndex()
      .map((e) => ({ e, score: all(e.text) || all(e.head) ? 1 + 4 * all(e.head) + 2 * all(e.keys) + start.test(e.head) + 0.5 * start.test(e.text) : 0 }))
      .filter((x) => x.score)
      .sort((a, b) => b.score - a.score)
      .slice(0, 16);
    results.innerHTML = found.length ? found.map(({ e }, i) => `<li role="none"><a id="sr-${i}" href="${e.href}">${e.title}<small>${e.sub}</small></a></li>`).join("") : `<li class="none">${T("Aucun résultat pour ces mots", "No result for these words")}</li>`;
    results.hidden = false;
    input.setAttribute("aria-expanded", "true");
  });
  results.addEventListener("click", (e) => {
    if (!e.target.closest("a")) return;
    close();
    input.value = "";
    input.blur();
  });
  input.addEventListener("keydown", (e) => {
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !results.hidden) {
      e.preventDefault();
      pick(sel + (e.key === "ArrowDown" ? 1 : -1));
    }
    if (e.key === "Enter") results.querySelectorAll("a")[Math.max(sel, 0)]?.click();
    if (e.key === "Escape") {
      close();
      input.blur();
    }
  });
  // "/" goes to the search field, ← and → to the neighbouring lessons
  addEventListener("keydown", (e) => {
    if (e.target.closest?.("input,textarea,select,[contenteditable],[role=tab]") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "/") {
      e.preventDefault();
      input.focus();
    }
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d || !here?.subject) return;
    const l = here.subject.topics;
    const n = l[l.indexOf(here) + d];
    if (n) location.hash = n.href;
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search")) close();
  });
  addEventListener("hashchange", close);
}

// the lesson text and its figure are already on screen while the aircraft are built
const boot = () => {
  build3D();
  $("#loading").classList.add("done");
  index = null;
  if (here?.tabs && tab && tab.kind !== "3d") {
    V.viewer.pause(true);
    extras(here);
  } else route();
  window.__app = { ...V, topics, byPart, SUBJECTS, COMPONENTS, showTab, get tab() { return tab; } };
};
requestAnimationFrame(() => setTimeout(boot, 30));
