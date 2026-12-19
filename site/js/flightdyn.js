// Drives the 3D aircraft with the flight-dynamics model during the Principles of Flight
// demonstrations: attitude (pitch, roll, yaw about the centre of gravity), control-surface
// deflections from the actuators, and a read-out with a live strip chart.
import * as THREE from "three";
import { t as T, LANG } from "./i18n.js";
import { createSim } from "./flightsim.js";
import { SCENARIOS } from "./flightscen.js";
import { icon } from "./icons.js";

const R2D = 180 / Math.PI;
const num = (v, d = 0) => {
  const s = v.toFixed(d);
  return LANG === "fr" ? s.replace(".", ",") : s;
};

export function createFlightDemo(viewer, stage) {
  const sim = createSim();
  const S = viewer.model.state;
  // centre of gravity in scene coordinates (about 25 % of the mean aerodynamic chord)
  const CG = new THREE.Vector3(2.4, -0.4, 0);
  const Lcg = CG.clone().sub(viewer.PIVOT);
  const q = new THREE.Quaternion();
  const e = new THREE.Euler(0, 0, 0, "YZX");

  // cloud deck far below: a horizon reference so that bank and pitch can be read
  const deck = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d");
    g.fillStyle = "#8c9bb0";
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 900; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = 8 + Math.random() * 40;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const v = 200 + Math.random() * 55;
      gr.addColorStop(0, `rgba(${v},${v},${v + 5},0.35)`);
      gr.addColorStop(1, `rgba(${v},${v},${v + 5},0)`);
      g.fillStyle = gr;
      g.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(60, 60);
    const m = new THREE.Mesh(new THREE.CircleGeometry(14000, 64), new THREE.MeshBasicMaterial({ map: t, fog: true }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = -900;
    m.visible = false;
    viewer.scene.add(m);
    return m;
  })();

  // read-out
  const hud = document.createElement("div");
  hud.className = "fd-hud";
  hud.hidden = true;
  hud.innerHTML = `<div class="fd-top"><b class="fd-phase"></b><span class="fd-btns"><button type="button" class="chip" data-fd="pause" aria-label="Pause">${icon("pause")}</button><button type="button" class="chip" data-fd="replay">↺ ${T("Rejouer", "Replay")}</button></span></div><div class="fd-vals"></div><canvas class="fd-chart" width="520" height="70"></canvas><div class="fd-leg"></div>`;
  stage.appendChild(hud);
  const phaseEl = hud.querySelector(".fd-phase");
  const valsEl = hud.querySelector(".fd-vals");
  const legEl = hud.querySelector(".fd-leg");
  const chart = hud.querySelector(".fd-chart");
  const cg = chart.getContext("2d");

  let sc = null;
  let st = {};
  let simT = 0;
  let paused = false;
  let hist = [];
  let lastPhase = "";
  const forcesLayer = () => viewer.layers.get("forces");

  const reset = () => {
    sim.reset();
    st = { dt: 1 / 120 };
    simT = 0;
    hist = [];
    sc?.reset?.(sim);
  };
  const values = (i) => ({
    bankDeg: i.bank * R2D,
    pitchDeg: i.pitch * R2D,
    betaDeg: i.beta * R2D,
    alphaDeg: i.alpha * R2D,
    n: i.n,
    kt: i.kt,
    hft: i.h / 0.3048,
    drDeg: sim.act.dr * R2D,
  });
  const drawChart = () => {
    const W = chart.width;
    const H = chart.height;
    cg.clearRect(0, 0, W, H);
    cg.fillStyle = "rgba(255,255,255,.04)";
    cg.fillRect(0, 0, W, H);
    if (hist.length < 2) return;
    const span = 30 * (hist[hist.length - 1].ts ?? 1);
    const t1 = hist[hist.length - 1].t;
    const t0 = t1 - span;
    for (const c of sc.chart) {
      cg.strokeStyle = c.color;
      cg.lineWidth = 1.6;
      cg.beginPath();
      let first = true;
      for (const h of hist) {
        if (h.t < t0) continue;
        const x = ((h.t - t0) / span) * W;
        const y = H - 4 - ((h.v[c.key] - c.min) / (c.max - c.min)) * (H - 8);
        if (first) cg.moveTo(x, y);
        else cg.lineTo(x, y);
        first = false;
      }
      cg.stroke();
    }
  };

  const applyPose = () => {
    const i = sim.info();
    e.set(i.bank, -i.heading, i.pitch, "YZX");
    q.setFromEuler(e);
    const rig = viewer.rig;
    rig.quaternion.copy(q);
    // the centre of gravity stays in place; altitude changes are shown compressed
    const lift = Math.max(-6, Math.min(6, i.h * 0.02));
    rig.position.copy(CG).add(new THREE.Vector3(0, lift, 0)).sub(Lcg.clone().applyQuaternion(q));
    // the weight always points down, whatever the attitude
    const f = forcesLayer();
    if (f?.visible)
      for (const a of f.children) {
        if (a.userData.kind !== "weight") continue;
        a.userData.q0 ??= a.quaternion.clone();
        a.quaternion.copy(q.clone().invert().multiply(a.userData.q0));
      }
    // surfaces from the actuators (model: elevator > 0 = trailing edge up, rudder > 0 = trailing edge right)
    S.aileron = sim.act.da * R2D;
    S.elevator = sim.act.de * R2D;
    S.rudder = sim.act.dr * R2D;
    viewer.model.apply();
    return i;
  };

  const tick = (dt) => {
    if (!sc || paused) return;
    let o = null;
    let left = Math.min(dt, 0.05);
    let ts = 1;
    while (left > 1e-6) {
      const h = Math.min(left, 1 / 120);
      o = sc.control(simT, sim, st);
      ts = o.timeScale ?? 1;
      const sub = Math.max(1, Math.round(ts));
      for (let k = 0; k < sub; k++) sim.step(h);
      simT += h * sub;
      left -= h;
    }
    if (o?.engine !== undefined) S.fanL = o.engine ? 0.8 : 0;
    const i = applyPose();
    const v = values(i);
    hist.push({ t: simT, v, ts });
    if (hist.length > 4000) hist.splice(0, hist.length - 4000);
    if (o && o.phase !== lastPhase) {
      phaseEl.textContent = o.phase;
      lastPhase = o.phase;
    }
    valsEl.innerHTML = `φ ${num(v.bankDeg, 1)}° · θ ${num(v.pitchDeg, 1)}° · β ${num(v.betaDeg, 1)}° · n ${num(v.n, 2)} · ${num(v.kt)} kt · Δh ${num(v.hft)} ft${ts > 1 ? ` · <b>×${ts}</b>` : ""}`;
    drawChart();
    if (simT >= sc.duration) reset();
  };
  viewer.tickers.push(tick);

  hud.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-fd]");
    if (!b) return;
    if (b.dataset.fd === "pause") {
      paused = !paused;
      b.innerHTML = icon(paused ? "play" : "pause");
    } else {
      reset();
      paused = false;
      hud.querySelector('[data-fd="pause"]').textContent = "❚❚";
    }
  });

  return {
    start(name) {
      const s = SCENARIOS[name];
      if (!s) return;
      sc = s;
      reset();
      paused = false;
      hud.querySelector('[data-fd="pause"]').textContent = "❚❚";
      viewer.setLoop(null);
      viewer.cancelTween();
      viewer.setEnvironment("air");
      deck.visible = true;
      Object.assign(S, { gear: 0, flaps: 0, slats: 0, spoilers: 0, speedbrake: 0, reverser: 0, fan: 0.8, ths: 0 });
      legEl.innerHTML = s.chart.map((c) => `<span><i style="background:${c.color}"></i>${c.label}</span>`).join("");
      lastPhase = "";
      hud.hidden = false;
      stage.classList.add("flight-mode");
    },
    restart() {
      if (sc) reset();
    },
    stop() {
      if (!sc) return;
      sc = null;
      hud.hidden = true;
      deck.visible = false;
      stage.classList.remove("flight-mode");
      viewer.resetRig();
      viewer.setEnvironment("apron");
      const f = forcesLayer();
      if (f) for (const a of f.children) if (a.userData.q0) a.quaternion.copy(a.userData.q0);
      Object.assign(S, { aileron: 0, elevator: 0, rudder: 0, fan: 0, gear: 1 });
      delete S.fanL;
      viewer.model.apply();
    },
    get active() {
      return !!sc;
    },
  };
}
