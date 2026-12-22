// Bar under the 3D view: camera positions, display modes, system layers, and the controls of the scene
// (flaps, gear, propeller, governor…), with live read-outs for the engine benches.
import { indicated, tas, turnRate } from "./panel172.js";
import { t as T, LANG } from "./i18n.js";
import { icon } from "./icons.js";

const nf = (v, d = 0) => {
  const s = v.toFixed(d).replace("-", "−");
  return LANG === "fr" ? s.replace(".", ",") : s;
};
const deg = (v) => `${nf(v)}°`;
const pct = (v) => `${nf(v * 100)} %`;

const VIEWS = {
  a350: ["overview", "front", "side", "top", "below", "wing", "engine", "tail", "gear", "cockpit"],
  c172: ["overview", "front", "side", "top", "rear", "wing", "engine", "cockpit", "panel", "tail", "gear"],
  piston: ["overview", "top", "cylinder", "rear", "front"],
  csu: ["overview", "hub", "governor"],
  turboprop: ["overview", "compressor", "turbines", "gearbox"],
};
const VIEW_LABEL = {
  overview: T("Ensemble", "Overview"), front: T("Avant", "Front"), side: T("Profil", "Side"), top: T("Dessus", "Top"), below: T("Dessous", "Below"), rear: T("Arrière", "Rear"), wing: T("Aile", "Wing"),
  engine: T("Moteur", "Engine"), tail: T("Empennage", "Tail"), gear: T("Train", "Gear"), cockpit: T("Nez", "Nose"), panel: T("Tableau de bord", "Panel"),
  cylinder: T("Cylindre", "Cylinder"), hub: T("Moyeu", "Hub"), governor: T("Régulateur", "Governor"), compressor: T("Compresseur", "Compressor"), turbines: "Turbines", gearbox: T("Réducteur", "Gearbox"),
};

const A350 = {
  flaps: {
    label: T("Becs et volets", "Slats and flaps"),
    seg: [["0", { slats: 0, flaps: 0 }], ["1", { slats: 0.75, flaps: 0 }], ["1+F", { slats: 0.75, flaps: 0.3 }], ["2", { slats: 0.85, flaps: 0.5 }], ["3", { slats: 0.85, flaps: 0.7 }], ["FULL", { slats: 1, flaps: 1 }]],
  },
  gear: { label: T("Train", "Landing gear"), seg: [[T("Rentré", "Up"), { gear: 0 }], [T("Sorti", "Down"), { gear: 1 }]] },
  spoilers: { label: T("Aérofreins et déporteurs", "Speed brakes and spoilers"), seg: [[T("Rentrés", "Retracted"), { speedbrake: 0, spoilers: 0 }], ["½", { speedbrake: 0.5, spoilers: 0 }], [T("Plein", "Full"), { speedbrake: 1, spoilers: 0 }], [T("Sol", "Ground"), { speedbrake: 0, spoilers: 1 }]] },
  reverser: { label: T("Inverseurs", "Thrust reversers"), seg: [[T("Rangés", "Stowed"), { reverser: 0 }], [T("Déployés", "Deployed"), { reverser: 1, fan: 1 }]] },
  fan: { label: T("Moteurs", "Engines"), seg: [[T("Arrêt", "Off"), { fan: 0 }], [T("Ralenti", "Idle"), { fan: 0.35 }], [T("Décollage", "Take-off"), { fan: 1 }]] },
  aileron: { label: T("Ailerons", "Ailerons"), key: "aileron", range: [-25, 25, 1], fmt: deg },
  elevator: { label: T("Profondeur", "Elevators"), key: "elevator", range: [-30, 20, 1], fmt: deg },
  rudder: { label: T("Direction", "Rudder"), key: "rudder", range: [-30, 30, 1], fmt: deg },
  ths: { label: T("Plan réglable (THS)", "Stabiliser (THS)"), key: "ths", range: [-11, 2, 1], fmt: deg },
};
const LIGHT = {
  flaps: { label: T("Volets", "Flaps"), seg: [["0°", { flaps: 0 }], ["10°", { flaps: 1 / 3 }], ["20°", { flaps: 2 / 3 }], ["30°", { flaps: 1 }]] },
  aileron: { label: T("Volant (ailerons)", "Yoke (ailerons)"), key: "aileron", range: [-20, 20, 1], fmt: (v) => (v ? `${nf(Math.abs(v))}° ${v > 0 ? T("à droite", "right") : T("à gauche", "left")}` : "0°") },
  elevator: { label: T("Volant (profondeur)", "Yoke (elevator)"), key: "elevator", range: [-23, 28, 1], fmt: (v) => (v ? `${nf(Math.abs(v))}° ${v > 0 ? T("à cabrer", "nose up") : T("à piquer", "nose down")}` : "0°") },
  rudder: { label: T("Palonnier", "Rudder pedals"), key: "rudder", range: [-17, 17, 1], fmt: (v) => (v ? `${nf(Math.abs(v))}° ${v > 0 ? T("à droite", "right") : T("à gauche", "left")}` : "0°") },
  trim: { label: T("Compensateur", "Elevator trim"), key: "trim", range: [-20, 20, 1], fmt: deg },
  rpm: { label: T("Hélice", "Propeller"), seg: [[T("Arrêt", "Stopped"), { rpm: 0 }], [T("Ralenti", "Idle"), { rpm: 0.2 }], [T("Croisière", "Cruise"), { rpm: 0.85 }], [T("Pleins gaz", "Full throttle"), { rpm: 1 }]] },
  cowl: { label: T("Capot moteur", "Engine cowling"), seg: [[T("Fermé", "Closed"), { cowl: 0 }], [T("Soulevé", "Lifted"), { cowl: 1 }]] },
  ias: { label: T("Vitesse indiquée", "Indicated airspeed"), key: "ias", range: [0, 170, 1], fmt: (v) => `${nf(v)} kt` },
  alt: { label: T("Altitude-pression", "Pressure altitude"), key: "alt", range: [0, 14000, 50], fmt: (v) => `${nf(v)} ft` },
  qnh: { label: T("Calage affiché", "Subscale setting"), key: "qnh", range: [980, 1040, 1], fmt: (v) => `${v} hPa` },
  bank: { label: T("Inclinaison", "Bank"), key: "pb", range: [-45, 45, 1], fmt: (v) => (v ? `${nf(Math.abs(v))}° ${v > 0 ? T("à droite", "right") : T("à gauche", "left")}` : "0°") },
  pitch: { label: T("Assiette", "Pitch"), key: "pp", range: [-10, 10, 1], fmt: (v) => (v ? `${nf(Math.abs(v))}° ${v > 0 ? T("à cabrer", "nose up") : T("à piquer", "nose down")}` : "0°") },
  explode: { label: T("Éclater", "Explode"), key: "explode", range: [0, 1, 0.01], fmt: pct },
  sys: {
    label: T("Circuits", "Systems"),
    chips: [["fuel", T("Carburant", "Fuel")], ["electrics", T("Électricité", "Electrical")], ["pitot-static", T("Pitot et statique", "Pitot-static")], ["controls", T("Câbles de commande", "Control cables")]],
  },
  fx: { label: T("Effet à montrer", "Effect shown"), pick: [["slipstream", T("Souffle", "Slipstream")], ["torque", T("Couple", "Torque")], ["pfactor", T("Traction dissymétrique", "Asymmetric blade")], ["gyro", T("Précession", "Precession")]] },
  spin: { label: T("Vrille à gauche", "Spin to the left"), pick: [["spin", T("En vrille", "Spinning")], ["recover", T("Sortie", "Recovery")]] },
};
const BENCH = {
  piston: {
    rpm: { label: T("Vitesse de l'animation", "Animation speed"), key: "rpm", range: [5, 240, 1], fmt: (v) => `${nf(v)} ${T("tr/min", "rpm")}` },
    run: { label: T("Rotation", "Rotation"), seg: [[T("Marche", "Run"), { run: 1 }], [T("Arrêt", "Stop"), { run: 0 }]] },
    deg: { label: T("Tourner à la main", "Turn by hand"), key: "deg", range: [0, 719, 1], fmt: deg, also: { run: 0 } },
  },
  csu: {
    lever: { label: T("Levier de régime", "RPM lever"), key: "lever", range: [0, 1, 0.01], fmt: (v) => `${nf(1800 + 900 * v)} ${T("tr/min", "rpm")}` },
    throttle: { label: T("Manette des gaz", "Throttle"), key: "throttle", range: [0, 1, 0.01], fmt: pct },
    speed: { label: T("Vitesse de l'avion", "Airspeed"), key: "speed", range: [0, 1, 0.01], fmt: (v) => `${nf(150 * v)} kt` },
  },
  turboprop: {
    ng: { label: T("Générateur de gaz (Ng)", "Gas generator (Ng)"), key: "ng", range: [0.52, 1, 0.01], fmt: pct },
    fuel: { label: T("Débit carburant", "Fuel flow"), key: "fuel", range: [0.2, 1, 0.01], fmt: pct },
    slow: { label: T("Vitesse de l'animation", "Animation speed"), key: "slow", range: [0.05, 1, 0.01], fmt: pct },
  },
};
const STROKES = [T("détente", "power"), T("échappement", "exhaust"), T("admission", "intake"), T("compression", "compression")];
const zone = (v) => (v > 163 ? T("au-delà de VNE", "beyond VNE") : v > 129 ? T("arc jaune : air calme", "yellow arc: smooth air") : v >= 48 ? T("arc vert", "green arc") : v >= 40 ? T("arc blanc : volets sortis", "white arc: flaps down") : T("sous VS0", "below VS0"));
const READ = {
  asi: (s) => [
    [T("Repère", "Marking"), zone(s.ias)],
    [T("TAS (atmosphère ISA)", "TAS (ISA)"), `${nf(tas(s.ias, s.alt))} kt`],
    [T("Écart TAS − IAS", "TAS − IAS"), `+${nf(tas(s.ias, s.alt) - s.ias)} kt`],
  ],
  altimeter: (s) => [
    [T("Altitude lue", "Altitude read"), `${nf(Math.round(indicated(s.alt, s.qnh) / 10) * 10)} ft`],
    [T("Effet du calage", "Effect of the setting"), `${s.qnh >= 1013 ? "+" : "−"}${nf(Math.abs(Math.round(((s.qnh - 1013) * 28) / 10) * 10))} ft`],
    [T("Avec 1013 affiché", "With 1013 set"), `${nf(Math.round(s.alt / 10) * 10)} ft`],
  ],
  gyros: (s) => [
    [T("Taux de virage", "Rate of turn"), `${nf(Math.abs(turnRate(s.pb, s.ias)), 1)}°/s`],
    [T("Inclinaison au taux 1", "Bank for rate one"), `${nf((Math.atan((3 * s.ias) / 1091) * 180) / Math.PI)}°`],
    [T("Facteur de charge", "Load factor"), nf(1 / Math.cos((s.pb * Math.PI) / 180), 2)],
    [T("Cap", "Heading"), `${String(Math.round(s.hdg) % 360 || 360).padStart(3, "0")}°`],
  ],
  piston: (s) => [
    [T("Vilebrequin", "Crankshaft"), deg(s.deg % 720)],
    ...[["1", 0], ["3", 540], ["2", 360], ["4", 180]].map(([n, d]) => [`${T("Cylindre", "Cylinder")} ${n}`, STROKES[Math.floor(((s.deg + d) % 720) / 180)]]),
  ],
  csu: (s) => [
    [T("Régime", "RPM"), `${nf(Math.round(s.rpm / 10) * 10)} ${T("tr/min", "rpm")}`],
    [T("Affiché au levier", "Set on the lever"), `${nf(1800 + 900 * s.lever)} ${T("tr/min", "rpm")}`],
    [T("Calage des pales", "Blade angle"), `${nf(s.pitch, 1)}°`],
    [T("Masselottes", "Flyweights"), Math.abs(s.rpm - 1800 - 900 * s.lever) < 12 ? T("en équilibre", "on speed") : s.rpm > 1800 + 900 * s.lever ? T("ouvertes : survitesse", "out: overspeed") : T("fermées : sous-vitesse", "in: underspeed")],
  ],
  turboprop: (s) => [
    ["Ng", pct(s.ng)],
    [T("Hélice (Np)", "Propeller (Np)"), pct(s.np)],
    [T("Liaison Ng–Np", "Ng–Np link"), T("aérodynamique seulement", "aerodynamic only")],
  ],
};

export function createDock({ viewer, root, layers, onLayers, onGhost, onExplode, onLabels, onChips, onPick }) {
  root.innerHTML = `<div class="dock-bar"><div class="dock-views"></div><div class="dock-tools">
    <button type="button" class="db" data-tool="labels" aria-pressed="true">${T("Légendes", "Labels")}</button>
    <button type="button" class="db" data-tool="explode" aria-pressed="false">${icon("expand")}<span>${T("Éclater", "Explode")}</span></button>
    <button type="button" class="db" data-tool="ghost" aria-pressed="false">${T("Transparence", "See-through")}</button>
    <button type="button" class="db" data-tool="layers" aria-expanded="false" aria-controls="layers">${T("Systèmes", "Systems")}${icon("chevDown")}</button></div></div>
    <div class="layers" id="layers">${Object.entries(layers).map(([id, l]) => `<button type="button" data-layer="${id}" aria-pressed="false" style="--c:${l.color}"><span class="dot"></span>${l.name}</button>`).join("")}</div>
    <div class="dock-ctl"><div class="co-legend"></div><div class="fig-ctl"></div><div class="fig-read"></div><div class="fig-note"></div></div>`;
  const q = (s) => root.querySelector(s);
  const [views, ctl, read, note, menu] = [q(".dock-views"), q(".fig-ctl"), q(".fig-read"), q(".fig-note"), q(".layers")];
  const tool = (n) => q(`[data-tool="${n}"]`);
  let set = {};
  let scene = null;
  const openMenu = (on) => {
    menu.classList.toggle("open", on);
    tool("layers").setAttribute("aria-expanded", String(on));
  };
  const range = (k, c, v) => `<label class="fc fc-r"><span>${c.label}</span><output>${c.fmt(+v)}</output><input type="range" data-k="${k}" min="${c.range[0]}" max="${c.range[1]}" step="${c.range[2]}" value="${v}"></label>`;
  const buttons = (k, c, list, on) => `<div class="fc"><span class="fl">${c.label}</span><div class="seg" role="group" aria-label="${c.label}">${list.map(([v, l], i) => `<button type="button" data-k="${k}" data-i="${i}" aria-pressed="${on(v, i)}">${l}</button>`).join("")}</div></div>`;

  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.view) {
      viewer.setView(b.dataset.view);
      return;
    }
    if (b.dataset.layer) return onLayers(b.dataset.layer);
    const w = b.dataset.tool;
    if (w === "layers") return openMenu(!menu.classList.contains("open"));
    if (w === "ghost") return onGhost();
    if (w === "explode") return onExplode();
    if (w === "labels") {
      const v = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(v));
      return onLabels(v);
    }
    const k = b.dataset.k;
    const c = set[k];
    if (!c) return;
    const i = +b.dataset.i;
    if (c.chips) {
      const v = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(v));
      return onChips([...b.parentElement.children].filter((x) => x.getAttribute("aria-pressed") === "true").map((x) => c.chips[+x.dataset.i][0]));
    }
    for (const x of b.parentElement.children) x.setAttribute("aria-pressed", String(x === b));
    if (c.pick) return onPick(k, c.pick[i][0]);
    if (!scene.loop) viewer.setLoop(null);
    if (scene.ac === "a350" || scene.ac === "c172") viewer.animateTo(c.seg[i][1], 1300);
    else Object.assign(viewer.model.state, c.seg[i][1]);
  });
  ctl.addEventListener("input", (e) => {
    const c = set[e.target.dataset.k];
    if (!c) return;
    viewer.setLoop(null);
    viewer.cancelTween();
    viewer.model.state[c.key] = +e.target.value;
    if (c.also) {
      Object.assign(viewer.model.state, c.also);
      const run = ctl.querySelectorAll('[data-k="run"]');
      run.forEach((b, i) => b.setAttribute("aria-pressed", String(i === 1)));
    }
    viewer.model.apply();
    e.target.previousElementSibling.textContent = c.fmt(+e.target.value);
  });
  document.addEventListener("pointerdown", (e) => {
    if (menu.classList.contains("open") && !e.target.closest(".layers,[data-tool=layers]")) openMenu(false);
  });

  // live read-outs, five times a second
  let next = 0;
  let last = "";
  viewer.tickers.push((dt, now) => {
    if (now < next || !scene) return;
    next = now + 0.2;
    if (!scene.read) return;
    const h = `<dl>${READ[scene.read](viewer.model.state).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
    if (h !== last) read.innerHTML = last = h;
    // a slider that the mechanism itself moves (crank angle) follows it
    for (const el of ctl.querySelectorAll('input[type="range"]')) {
      if (el === document.activeElement && el.matches(":active")) continue;
      const c = set[el.dataset.k];
      if (c.key !== "deg") continue;
      el.value = viewer.model.state.deg;
      el.previousElementSibling.textContent = c.fmt(viewer.model.state.deg);
    }
  });

  return {
    legend: q(".co-legend"),
    // s: { ac, ctl, state (the values being set), sys, fx, note, read, loop, tools: { explode, ghost, layers } }
    show(s) {
      scene = s;
      last = "";
      read.innerHTML = "";
      openMenu(false);
      set = s.ac === "a350" ? A350 : s.ac === "c172" ? LIGHT : BENCH[s.ac];
      views.innerHTML = s.bare ? "" : VIEWS[s.ac].map((v) => `<button type="button" class="db" data-view="${v}">${VIEW_LABEL[v]}</button>`).join("");
      const st = { ...viewer.model.state, ...(s.state ?? {}) };
      ctl.innerHTML = (s.ctl ?? [])
        .filter((k) => set[k])
        .map((k) => {
          const c = set[k];
          if (c.range) return range(k, c, st[c.key]);
          if (c.chips) return buttons(k, c, c.chips, (v) => (s.sys ?? []).includes(v));
          if (c.pick) return buttons(k, c, c.pick, (v, i) => (s.fx ? s.fx.includes(v) : i === 0));
          return buttons(k, c, c.seg.map(([l], i) => [i, l]), (i) => Object.entries(c.seg[i][1]).every(([a, v]) => Math.abs((st[a] ?? 0) - v) < 0.02));
        })
        .join("");
      note.innerHTML = s.note ?? "";
      for (const n of ["explode", "ghost", "layers"]) tool(n).hidden = !(s.tools ?? {})[n];
      tool("labels").hidden = true;
    },
    hasLabels: (v) => (tool("labels").hidden = !v),
    note: (h) => (note.innerHTML = h ?? ""),
    ghost: (on) => tool("ghost").setAttribute("aria-pressed", String(on)),
    exploded(on) {
      const b = tool("explode");
      b.setAttribute("aria-pressed", String(!!on));
      b.lastElementChild.textContent = on ? T("Remonter", "Reassemble") : T("Éclater", "Explode");
    },
    layers(ids) {
      for (const b of menu.querySelectorAll("button")) b.setAttribute("aria-pressed", String(ids.includes(b.dataset.layer)));
    },
    closeMenu: () => openMenu(false),
  };
}
