// Procedural A350-900 (metres). Axes: x forward, y up, z towards the right wing.
// Length 66.8 m, span 64.75 m, height 17.05 m, fuselage 5.96 m wide. Generic livery, no brand.
import * as THREE from "three";
import { buildCockpitWindows } from "./flightdeck-ext.js";
import { NOSE, noseSection } from "./nose-geometry.js";
import { t as T } from "./i18n.js";
import { Build, DEG, V, airfoil, box, createRegistry, downSign, hinged, lathe, lerpTable, loft, mesh, pod, ringOf, sectionPoint, smoothTable, strut, tube, wheel } from "./geo.js";
import { apronMaps, canvas, finMaps, fuselageMaps, linerMap, nacelleMaps, rng, texture, wingMaps } from "./tex.js";
void airfoil, apronMaps;
export { createRegistry };
const cap = (w) => w[0].toUpperCase() + w.slice(1);
export const DIM = { length: 66.8, span: 64.75, height: 17.05, fuseW: 5.96, fuseH: 6.09, ground: -5.9 };
const L = DIM.length;
const DOOR_U = [10.0, 20.7, 41.7, 52.1];
const CARGO_U = [13.2, 44.0];
const WIN = { th: 0.13, u0: 8.4, u1: 54.2, pitch: 0.635 };
const JOINTS = [7, 14.8, 22.5, 30, 38.4, 47, 57.5];

// ---------------------------------------------------------------- materials
const paint = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.34, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.14, ...o });
const std = (color, roughness, metalness, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...o });
const wingTex = wingMaps();
export const MAT = {
  skin: paint(0xffffff, { ...fuselageMaps({ length: L, doors: DOOR_U, cargo: CARGO_U.map((u) => [u, 2.8, -0.85, 1.85]), joints: JOINTS, splices: [-0.75, 0.42, 1.15, 1.99, 2.72, 3.89], windows: WIN, title: "ATPL", reg: "F-ATPL" }), bumpScale: 1.2 }),
  wing: paint(0xffffff, { ...wingTex, bumpScale: 1, roughness: 0.42, clearcoat: 0.35 }),
  wingSurf: paint(0xf2f4f6, { ...wingTex, bumpScale: 1, roughness: 0.45, clearcoat: 0.3 }),
  leading: std(0xc9cdd2, 0.24, 0.9),
  tail: paint(0xffffff, { ...finMaps(), roughness: 0.3, clearcoat: 1 }),
  nacelle: paint(0xffffff, { ...nacelleMaps(), bumpScale: 1 }),
  belly: paint(0xc3c9cf, { roughness: 0.42, clearcoat: 0.45 }),
  surface: paint(0xdfe2e6, { roughness: 0.42 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x0d1620, roughness: 0.05, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.4 }),
  cabinGlass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.08, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.03 }),
  winFrame: std(0xb4bac1, 0.45, 0.2),
  mask: new THREE.MeshPhysicalMaterial({ color: 0x07080a, roughness: 0.25, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08 }),
  rim: std(0xc4c9cf, 0.3, 0.85),
  lip: std(0xe4e8ec, 0.1, 1),
  metal: std(0xa7aeb6, 0.32, 0.9),
  chrome: std(0xe9edf0, 0.08, 1),
  gear: paint(0xe3e6e8, { roughness: 0.4, clearcoat: 0.4 }),
  seam: std(0xc9ced4, 0.5, 0.05),
  marking: std(0xc8102e, 0.55, 0),
  darkMetal: std(0x3e444c, 0.42, 0.8),
  hot: std(0xa39b92, 0.4, 0.85),
  hose: std(0x15171a, 0.6, 0.1),
  tyre: std(0x242527, 0.88, 0),
  brake: std(0x2f3135, 0.75, 0.3),
  inlet: std(0xffffff, 0.6, 0.35, { map: linerMap(), side: THREE.DoubleSide }),
  duct: std(0x2b2f35, 0.6, 0.4, { side: THREE.DoubleSide }),
  fan: std(0x9aa2ab, 0.24, 0.95, { side: THREE.DoubleSide }),
  bay: std(0x0f1114, 0.95, 0),
  interior: std(0x59616c, 0.8, 0.1, { side: THREE.BackSide }),
};
const WHEEL_M = { tyre: MAT.tyre, rim: std(0xc9cdd1, 0.38, 0.7), brake: MAT.brake, hole: MAT.bay, bolt: MAT.metal };
const taper = (a, b, k) => a + (b - a) * k;

// ---------------------------------------------------------------- fuselage
const R_W = DIM.fuseW / 2;
const R_H = DIM.fuseH / 2;
// u: distance aft of the nose tip. Half width, half height, vertical centre.
export function fuselageSection(u) {
  if (u <= NOSE.length) return noseSection(u);
  if (u <= 45.5) return { w: R_W, h: R_H, cy: 0 };
  const k = Math.min(1, (u - 45.5) / (L - 45.5));
  const upper = R_H - 1.05 * k ** 1.8;
  const lower = -R_H + 4.25 * k ** 1.25;
  const h = Math.max(0.32, (upper - lower) / 2);
  return { w: R_W * (h / R_H) * (1 + 0.15 * k), h, cy: (upper + lower) / 2 };
}
export function fuselagePoint(u, theta, lift = 0) {
  const { w, h, cy } = fuselageSection(u);
  return V(-u, cy + (h + lift) * Math.sin(theta), (w + lift) * Math.cos(theta));
}
const fuseUV = (u, th) => [u / L, (((th + Math.PI / 2) / (2 * Math.PI)) % 1 + 1) % 1];
function fuselagePatch(u0, u1, t0, t1, lift, nu = 8, nt = 8) {
  const us = Array.from({ length: nu + 1 }, (_, i) => u0 + ((u1 - u0) * i) / nu);
  const ts = Array.from({ length: nt + 1 }, (_, j) => t0 + ((t1 - t0) * j) / nt);
  return new Build().grid(us.map((u) => ts.map((t) => fuselagePoint(u, t, lift))), { inside: (i) => V(-us[i], fuselageSection(us[i]).cy, 0), uv: (i, j) => fuseUV(us[i], ts[j]) }).geometry();
}
function fuselageTube(us, n = 96) {
  const ts = Array.from({ length: n + 1 }, (_, j) => -Math.PI / 2 + (j / n) * 2 * Math.PI);
  return new Build().grid(us.map((u) => ts.map((t) => fuselagePoint(u, t))), { weld: true, inside: (i) => V(-us[i], fuselageSection(us[i]).cy, 0), uv: (i, j) => [us[i] / L, j / n] }).geometry();
}

// belly fairing: flattened superellipse, its edges buried in the fuselage and the wing roots
const BELLY = [[17.2, 1.2, 0.5, 1.2], [20.5, 2.45, 0.9, 1.5], [24, 3.2, 1.25, 1.95], [29, 3.42, 1.4, 2.18], [36, 3.4, 1.35, 2.18], [40.5, 2.95, 1.1, 1.85], [44, 2.1, 0.8, 1.52], [47, 1.2, 0.5, 1.25]];
const bellyAt = [1, 2, 3].map((k) => (u) => smoothTable(BELLY.map((r) => [r[0], r[k]]), u));
const sq = (v) => Math.sign(v) * Math.abs(v) ** 0.78;
const bellyPoint = (u, a, lift = 0) => V(-u, -1.65 + sq(Math.sin(a)) * ((a % (2 * Math.PI) < 0 || Math.sin(a) < 0 ? bellyAt[2](u) : bellyAt[1](u)) + lift), sq(Math.cos(a)) * (bellyAt[0](u) + lift));
const bellyPatch = (u0, u1, a0, a1, lift, nu = 8, na = 6) => {
  const us = Array.from({ length: nu + 1 }, (_, i) => u0 + ((u1 - u0) * i) / nu);
  return new Build().grid(us.map((u) => Array.from({ length: na + 1 }, (_, j) => bellyPoint(u, a0 + ((a1 - a0) * j) / na, lift))), { inside: (i) => V(-us[i], -1.65, 0) }).geometry();
};

// ---------------------------------------------------------------- wing (right side; the left one is its mirror)
const WING = {
  rootU: 22.0, rootY: -1.75, sweepLE: 33.5 * DEG, side: 2.9, kink: 10.6, planEnd: 30.1,
  chords: [[2.9, 13.6], [10.6, 8.0], [30.1, 2.55]],
  arc: 1.9, bend: 76 * DEG, len: 1.8,
};
const DI = Math.tan(4.6 * DEG);
const BOW = 0.0014; // upward bow of the flexible wing
const ARC_LEN = WING.arc * WING.bend;
export const WING_TIP_S = WING.planEnd + ARC_LEN + WING.len;
export function wingStation(s) {
  if (s <= WING.planEnd) {
    const phi = Math.atan(DI + 2 * BOW * s);
    const inc = lerpTable([[0, 2.6], [WING.kink, 1.0], [WING.planEnd, -1.4]], s) * DEG; // washout
    const c = lerpTable(WING.chords, s);
    const le = V(-(WING.rootU + Math.tan(WING.sweepLE) * s), WING.rootY + DI * s + BOW * s * s + 0.4 * c * Math.sin(inc), s);
    return { le, c, t: lerpTable([[0, 0.145], [WING.kink, 0.115], [WING.planEnd, 0.095]], s), n: V(-Math.sin(inc), Math.cos(phi), -Math.sin(phi)).normalize(), chord: V(-Math.cos(inc), -Math.sin(inc), 0), s };
  }
  const base = wingStation(WING.planEnd);
  const phi0 = Math.atan(DI + 2 * BOW * WING.planEnd);
  const d = s - WING.planEnd;
  const arc = Math.min(d, ARC_LEN);
  const ang = arc / WING.arc;
  let z = base.le.z + WING.arc * Math.sin(ang);
  let y = base.le.y + WING.arc * (1 - Math.cos(ang)) + (1 - ang / WING.bend) * Math.sin(phi0) * arc;
  if (d > ARC_LEN) {
    z += (d - ARC_LEN) * Math.cos(WING.bend);
    y += (d - ARC_LEN) * Math.sin(WING.bend);
  }
  const k = d / (ARC_LEN + WING.len);
  const bend = Math.min(WING.bend, phi0 + ang * (1 - phi0 / WING.bend));
  return { le: V(base.le.x - 2.7 * k ** 1.35, y, z), c: base.c - 1.75 * k ** 1.15, t: 0.095 - 0.012 * k, n: V(0, Math.cos(bend), -Math.sin(bend)), chord: V(-1, 0, 0), s, camber: 0.012 * (1 - k) };
}
// point of the right wing: s span (m), f chord fraction, h position in the thickness (-1 lower … +1 upper)
export function wingPoint(s, f, h = 0) {
  const st = wingStation(s);
  return sectionPoint(st, f, -1).lerp(sectionPoint(st, f, 1), (h + 1) / 2);
}
// inside volume of the box (tanks)
export function wingVolume(s0, s1, f0, f1, shrink = 0.82, steps = 8) {
  const rings = Array.from({ length: steps + 1 }, (_, i) => {
    const ring = ringOf(wingStation(s0 + ((s1 - s0) * i) / steps), f0, f1, 8);
    const c = ring.reduce((a, p) => a.add(p), V()).multiplyScalar(1 / ring.length);
    const r = ring.map((p) => p.clone().sub(c).multiplyScalar(shrink).add(c));
    return Object.assign([...r, r[0].clone()], { c });
  });
  const B = new Build().grid(rings, { inside: (i) => rings[i].c });
  B.cap(rings[0].slice(0, -1), { inside: rings[1].c }).cap(rings[steps].slice(0, -1), { inside: rings[steps - 1].c });
  return B.geometry();
}

const LE_SPLIT = 0.12;
const TE_FLAP = 0.72;
const TE_AIL = 0.76;
const SPOILER_F = [0.585, TE_FLAP - 0.005];
export const WING_LAYOUT = {
  engineS: 9.9,
  droopNose: [WING.side + 0.4, 8.2],
  slats: [11.7, 14.9, 18.0, 21.1, 24.1, 27.0, 29.8],
  flapIn: [WING.side + 0.2, WING.kink],
  flapOut: [WING.kink + 0.1, 21.4],
  ailIn: [21.5, 25.5],
  ailOut: [25.6, 29.5],
  spoilers: [3.5, 6.3, 9.1, 11.9, 14.3, 16.7, 19.0, 21.3],
};

function buildWing(reg, side) {
  const g = new THREE.Group();
  const tag = side > 0 ? "r" : "l";
  const sideName = side > 0 ? T("droite", "right") : T("gauche", "left");
  const W = WING_LAYOUT;
  const surfaces = {};
  const wingBox = new THREE.Group();
  const add = (s0, s1, f0, f1, steps, n = 14) => wingBox.add(mesh(loft(wingStation, s0, s1, f0, f1, { steps, n }), MAT.wing));
  const root = WING.side - 0.9;
  add(root, W.droopNose[0], 0, LE_SPLIT, 2);
  add(W.droopNose[1], W.slats[0], 0, LE_SPLIT, 3);
  add(W.slats.at(-1), WING.planEnd, 0, LE_SPLIT, 2);
  add(root, WING.planEnd, LE_SPLIT, TE_FLAP, 30, 18);
  add(root, W.flapIn[0], TE_FLAP, 1, 2);
  add(W.flapOut[1], W.ailIn[0], TE_FLAP, 1, 1);
  add(W.ailOut[1], WING.planEnd, TE_FLAP, 1, 2);
  add(W.ailIn[0], W.ailOut[1], TE_FLAP, TE_AIL, 8);
  wingBox.add(mesh(loft(wingStation, WING.planEnd, WING_TIP_S, 0, 1, { steps: 22, n: 18 }), MAT.wing));
  // position light behind a glass fairing, static dischargers along the outer trailing edge
  const tip = mesh(loft(wingStation, WING.planEnd + 0.1, WING.planEnd + 1.1, 0, 0.1, { steps: 4, n: 8 }), MAT.glass);
  tip.scale.setScalar(1.0004);
  wingBox.add(tip);
  for (const s of [26, 27.4, 28.8, 29.8, 31.2, 32.6]) {
    const p = sectionPoint(wingStation(s), 1, 1);
    wingBox.add(strut(p, p.clone().add(V(-0.22, -0.01, 0)), 0.006, MAT.hose, 0.004, 5));
  }
  // wing root landing light window
  const ll = mesh(loft(wingStation, 3.35, 4.0, 0, 0.018, { steps: 1, n: 6 }), MAT.glass);
  ll.position.x = 0.004;
  wingBox.add(ll);
  g.add(wingBox);
  reg.add(`wing-${tag}`, T(`Aile ${sideName} (caisson, longerons, nervures)`, `${cap(sideName)} wing (box, spars, ribs)`), wingBox);

  // ---- leading edge: droop nose inboard, slats outboard
  const leDevice = (id, label, s0, s1, kind) => {
    const m = new THREE.Group();
    m.add(mesh(loft(wingStation, s0, s1, 0, LE_SPLIT - 0.004, { steps: 4 }), MAT.wingSurf));
    if (kind === "slat") m.add(Object.assign(mesh(loft(wingStation, s0, s1, 0, 0.032, { steps: 4, n: 8 }), MAT.leading), { name: "bright" }));
    m.children[1]?.position.set(0.0025, 0, 0);
    const [st0, st1] = [wingStation(s0), wingStation(s1)];
    const hf = kind === "slat" ? 0.3 : LE_SPLIT;
    const drop = kind === "slat" ? -0.12 : 0;
    const A = sectionPoint(st0, hf, -1).addScaledVector(st0.n, drop * st0.c);
    const B = sectionPoint(st1, hf, -1).addScaledVector(st1.n, drop * st1.c);
    const pivot = hinged(m, A, B);
    const sign = downSign(A, pivot.userData.axis, sectionPoint(st0, 0, 1));
    g.add(pivot);
    reg.add(`${id}-${tag}`, T(`${label} · aile ${sideName}`, `${label} · ${sideName} wing`), pivot, { group: "commandes" });
    return { pivot, sign };
  };
  surfaces.droop = leDevice("droop-nose", T("Droop nose (bec basculant intérieur)", "Droop nose (inboard leading-edge device)"), W.droopNose[0], W.droopNose[1], "droop");
  surfaces.slats = W.slats.slice(0, -1).map((s, i) => leDevice(`slat-${i + 1}`, T(`Bec n°${i + 1}`, `Slat ${i + 1}`), s + 0.03, W.slats[i + 1] - 0.03, "slat"));

  // ---- flaps with a dropped hinge below the lower skin
  const te = (id, label, s0, s1, f0, below) => {
    const m = mesh(loft(wingStation, s0, s1, f0 + 0.004, 1, { steps: 8 }), MAT.wingSurf);
    const [st0, st1] = [wingStation(s0), wingStation(s1)];
    const at = (st) => (below ? sectionPoint(st, f0 + 0.02, -1).addScaledVector(st.n, -0.09 * st.c) : sectionPoint(st, f0 + 0.03, 1).lerp(sectionPoint(st, f0 + 0.03, -1), 0.5));
    const A = at(st0);
    const pivot = hinged(m, A, at(st1));
    const sign = downSign(A, pivot.userData.axis, sectionPoint(st0, 1, 1));
    g.add(pivot);
    reg.add(`${id}-${tag}`, T(`${label} · aile ${sideName}`, `${label} · ${sideName} wing`), pivot, { group: "commandes" });
    return { pivot, sign };
  };
  surfaces.flapIn = te("flap-in", T("Volet intérieur", "Inboard flap"), W.flapIn[0], W.flapIn[1] - 0.03, TE_FLAP, true);
  surfaces.flapOut = te("flap-out", T("Volet extérieur", "Outboard flap"), W.flapOut[0], W.flapOut[1], TE_FLAP, true);
  surfaces.ailIn = te("aileron-in", T("Aileron intérieur", "Inboard aileron"), W.ailIn[0] + 0.03, W.ailIn[1], TE_AIL, false);
  surfaces.ailOut = te("aileron-out", T("Aileron extérieur", "Outboard aileron"), W.ailOut[0], W.ailOut[1] - 0.03, TE_AIL, false);

  // ---- flap track fairings: slender canoes
  const fairings = new THREE.Group();
  for (const [s, k] of [[6.9, 1.1], [13.3, 0.95], [17.6, 0.8]]) {
    const st = wingStation(s);
    const at = sectionPoint(st, 0.5, -1);
    const len = st.c * 0.62 + 0.9;
    const f = pod([[0, 0.01, 0.02, 0.02], [len * 0.12, 0.13 * k, 0.3, 0.2 * k], [len * 0.4, 0.23 * k, 0.4, 0.44 * k], [len * 0.68, 0.2 * k, 0.24, 0.4 * k], [len * 0.9, 0.09 * k, 0.1, 0.16 * k], [len, 0.008, 0.01, 0.01]], MAT.surface);
    f.position.copy(at).add(V(0.25, -0.05, 0));
    f.rotation.z = 0.045;
    fairings.add(f);
    (surfaces.fairings ??= []).push(f);
  }
  g.add(fairings);
  reg.add(`flap-track-${tag}`, T(`Carénages de rails de volets · aile ${sideName}`, `Flap track fairings · ${sideName} wing`), fairings);

  // ---- spoilers
  surfaces.spoilers = Array.from({ length: 7 }, (_, i) => {
    const [s0, s1] = [W.spoilers[i] + 0.04, W.spoilers[i + 1] - 0.04];
    const m = mesh(loft(wingStation, s0, s1, SPOILER_F[0], SPOILER_F[1], { steps: 2, plate: 0.06 }), MAT.wingSurf);
    const [st0, st1] = [wingStation(s0), wingStation(s1)];
    const A = sectionPoint(st0, SPOILER_F[0], 1);
    const pivot = hinged(m, A, sectionPoint(st1, SPOILER_F[0], 1));
    const sign = -downSign(A, pivot.userData.axis, sectionPoint(st0, SPOILER_F[1], 1));
    g.add(pivot);
    reg.add(`spoiler-${i + 1}-${tag}`, T(`Spoiler n°${i + 1} · aile ${sideName}`, `Spoiler ${i + 1} · ${sideName} wing`), pivot, { group: "commandes" });
    return { pivot, sign };
  });
  return { group: g, surfaces };
}

// ---------------------------------------------------------------- tail surfaces, tips rounded over the last 5 %
function tailStation(rootLE, rootC, tipC, span, sweep, t, dir, n) {
  return (s) => {
    const k = s / span;
    const r = Math.max(0, (k - 0.95) / 0.05);
    const cut = 0.45 * (1 - Math.sqrt(Math.max(0, 1 - r * r)));
    const c = rootC + (tipC - rootC) * k;
    return { le: rootLE.clone().addScaledVector(dir, s).add(V(-Math.tan(sweep) * s - cut * c, 0, 0)), c: c * (1 - cut), t: t * (1 - 0.6 * r), n, chord: V(-1, 0, 0), camber: 0 };
  };
}
function buildHTP(reg, side) {
  const tag = side > 0 ? "r" : "l";
  const sideName = side > 0 ? T("droit", "right") : T("gauche", "left");
  const di = 6 * DEG;
  const st = tailStation(V(-56.4, 0.85, 0), 7.0, 2.1, 9.3, 35 * DEG, 0.1, V(0, Math.sin(di), Math.cos(di)), V(0, Math.cos(di), -Math.sin(di)));
  const g = new THREE.Group();
  const fixed = new THREE.Group();
  const o = { uvSpan: 12 };
  fixed.add(mesh(loft(st, 0.4, 8.6, 0, 0.7, { steps: 8, ...o }), MAT.wing));
  fixed.add(mesh(loft(st, 8.6, 9.3, 0, 1, { steps: 10, ...o }), MAT.wing));
  g.add(fixed);
  reg.add(`ths-${tag}`, T(`Plan horizontal réglable (THS) ${sideName}`, `${cap(sideName)} trimmable horizontal stabiliser (THS)`), fixed, { group: "commandes" });
  const elev = mesh(loft(st, 0.6, 8.57, 0.704, 1, { steps: 6, ...o }), MAT.wingSurf);
  const mid = (s) => sectionPoint(st(s), 0.73, 1).lerp(sectionPoint(st(s), 0.73, -1), 0.5);
  const A = mid(0.6);
  const pivot = hinged(elev, A, mid(8.57));
  const sign = downSign(A, pivot.userData.axis, sectionPoint(st(0.6), 1, 1));
  g.add(pivot);
  reg.add(`elevator-${tag}`, T(`Gouverne de profondeur ${sideName}`, `${cap(sideName)} elevator`), pivot, { group: "commandes" });
  return { group: g, elevator: { pivot, sign } };
}
function buildVTP(reg) {
  const st = tailStation(V(-52.6, 2.4, 0), 9.4, 3.6, 8.8, 40 * DEG, 0.11, V(0, 1, 0), V(0, 0, 1));
  const g = new THREE.Group();
  const fin = new THREE.Group();
  const o = { uvSpan: 8.8 };
  fin.add(mesh(loft(st, 0, 8.3, 0, 0.68, { steps: 10, ...o }), MAT.tail));
  fin.add(mesh(loft(st, 0, 0.5, 0.68, 1, { steps: 1, ...o }), MAT.tail));
  fin.add(mesh(loft(st, 8.3, 8.8, 0, 1, { steps: 10, ...o }), MAT.tail));
  // dorsal fillet: swept strake blending the fin root into the fuselage crown
  const ds = (s) => ({ le: V(-47.6 - 5.4 * (s / 1.5) ** 0.72, 2.7 + s, 0), c: 8.4 - 4.2 * (s / 1.5), t: 0.05, n: V(0, 0, 1), chord: V(-1, 0, 0), camber: 0 });
  fin.add(mesh(loft(ds, 0, 1.5, 0, 1, { steps: 10, ...o }), MAT.tail));
  g.add(fin);
  reg.add("fin", T("Dérive (plan vertical fixe)", "Fin (vertical stabiliser)"), fin);
  const rud = mesh(loft(st, 0.5, 8.27, 0.684, 1, { steps: 6, ...o }), MAT.tail);
  const mid = (s) => sectionPoint(st(s), 0.7, 1).lerp(sectionPoint(st(s), 0.7, -1), 0.5);
  const pivot = hinged(rud, mid(0.5), mid(8.27));
  g.add(pivot);
  reg.add("rudder", T("Gouverne de direction", "Rudder"), pivot, { group: "commandes" });
  return { group: g, rudder: { pivot, sign: 1 } };
}

// ---------------------------------------------------------------- engines: three-shaft turbofan, 3 m fan
// swept, twisted blade with a rounded tip; radial axis y, engine axis x
function bladeGeometry({ r0, r1, chord, stagger, camber, sweep, ns = 14, nc = 8 }) {
  const rows = Array.from({ length: ns + 1 }, (_, i) => {
    const k = i / ns;
    const c = chord(k);
    const a = stagger(k);
    return Array.from({ length: nc + 1 }, (_, j) => {
      const f = j / nc - 0.5;
      const bow = camber * c * (1 - 4 * f * f);
      const x = -f * c * Math.cos(a) + bow * Math.sin(a) + sweep(k);
      const z = f * c * Math.sin(a) + bow * Math.cos(a);
      const r = taper(r0, r1, k);
      return V(x, Math.sqrt(Math.max(0.01, r * r - z * z)), z);
    });
  });
  return new Build().grid(rows, { uv: (i, j) => [j / nc, i / ns] }).geometry();
}
const ringOfBlades = (geo, mat, n, x) => {
  const m = new THREE.InstancedMesh(geo, mat, n);
  const q = new THREE.Matrix4();
  for (let i = 0; i < n; i++) m.setMatrixAt(i, q.makeRotationX((i / n) * Math.PI * 2).setPosition(x, 0, 0));
  m.computeBoundingBox();
  m.computeBoundingSphere();
  return m;
};
function spinnerMat() {
  const [c, g] = canvas(256, 128);
  g.fillStyle = "#2a2f36";
  g.fillRect(0, 0, 256, 128);
  g.fillStyle = "#f2f4f6";
  g.beginPath();
  g.moveTo(20, 20);
  for (let k = 0; k <= 20; k++) g.lineTo(20 + k * 8, 112 - k * 4.4 - 6);
  for (let k = 20; k >= 0; k--) g.lineTo(20 + k * 8, 112 - k * 4.4 + 8 - k * 0.5);
  g.fill();
  return std(0xffffff, 0.35, 0.3, { map: texture(c) });
}
const ENG = { uvLen: 5.4, segs: 72 };
function buildEngine(reg, side) {
  const tag = side > 0 ? "r" : "l";
  const num = side > 0 ? 2 : 1;
  const st = wingStation(WING_LAYOUT.engineS);
  const g = new THREE.Group();
  const lip = lathe([[1.372, 0.42], [1.385, 0.2], [1.43, 0.06], [1.5, -0.01], [1.565, 0.0], [1.63, 0.09], [1.685, 0.24], [1.705, 0.33]], MAT.lip, ENG);
  const cowl = new THREE.Group();
  cowl.add(lathe([[1.705, 0.335], [1.755, 0.7], [1.79, 1.2], [1.803, 1.75], [1.8, 2.3], [1.787, 2.72]], MAT.nacelle, ENG));
  // strake (vortex generator) on the inboard shoulder, drain mast below
  const a = 0.72;
  const strake = new THREE.Shape([[0, 0], [1.25, 0], [1.25, 0.05], [0.95, 0.3], [0.7, 0.3]].map(([x, y]) => new THREE.Vector2(-x, y)));
  const sk = mesh(new THREE.ExtrudeGeometry(strake, { depth: 0.025, bevelEnabled: false }), MAT.surface);
  sk.position.set(-0.95, 1.76 * Math.sin(a), -1.76 * Math.cos(a));
  sk.rotation.x = -(Math.PI / 2 - a);
  cowl.add(sk, box(0.22, 0.24, 0.035, MAT.surface, -2.4, -1.88, 0));
  const reverser = lathe([[1.787, 2.735], [1.775, 3.0], [1.72, 3.55], [1.61, 4.2], [1.47, 4.75], [1.345, 5.14], [1.315, 5.17], [1.3, 5.14], [1.36, 4.3]], MAT.nacelle, ENG);
  const inlet = new THREE.Group();
  inlet.add(lathe([[1.372, 0.42], [1.355, 0.62], [1.37, 0.9], [1.4, 1.12], [1.41, 1.5]], MAT.inlet, ENG));
  // cascades of the reverser, uncovered when the sleeve slides aft
  const casc = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.012, 0.03), MAT.darkMetal, 72);
  const q = new THREE.Object3D();
  for (let i = 0; i < 72; i++) {
    const th = (i / 72) * Math.PI * 2;
    q.position.set(-3.05, Math.sin(th) * 1.62, Math.cos(th) * 1.62);
    q.rotation.x = -th;
    q.updateMatrix();
    casc.setMatrixAt(i, q.matrix);
  }
  inlet.add(casc);
  for (const l of [2.8, 2.93, 3.06, 3.19, 3.32]) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.013, 6, 72), MAT.darkMetal);
    r.rotation.y = Math.PI / 2;
    r.position.x = -l;
    inlet.add(r);
  }
  inlet.add(lathe([[1.42, 1.5], [1.42, 2.6], [1.36, 3.6], [1.32, 4.4]], MAT.duct, ENG));
  // outlet guide vanes and splitter behind the fan
  inlet.add(ringOfBlades(bladeGeometry({ r0: 0.72, r1: 1.41, chord: () => 0.34, stagger: () => 0.22, camber: 0.08, sweep: (k) => -0.12 * k, ns: 5, nc: 4 }), MAT.surface, 46, -1.95));
  inlet.add(lathe([[0.66, 2.4], [0.68, 1.72], [0.71, 1.66], [0.74, 1.72], [0.75, 2.4]], MAT.metal, ENG));
  inlet.add(lathe([[0.66, 2.2], [0.35, 2.2]], MAT.duct, ENG));

  const fan = new THREE.Group();
  fan.add(lathe([[0.001, 0.5], [0.06, 0.52], [0.17, 0.66], [0.3, 0.87], [0.41, 1.08], [0.46, 1.24], [0.47, 1.5]], spinnerMat(), { segs: 40, uvLen: 1.5 }));
  fan.add(
    ringOfBlades(
      bladeGeometry({ r0: 0.44, r1: 1.362, chord: (k) => 0.42 + 0.2 * k - 0.1 * Math.max(0, k - 0.8) * 5 * 0.6, stagger: (k) => 0.42 + 0.72 * k ** 0.8, camber: 0.09, sweep: (k) => 0.07 * Math.sin(k * Math.PI * 1.1) - 0.13 * k ** 3 }),
      MAT.fan, 22, -1.28,
    ),
  );
  const core = new THREE.Group();
  core.add(lathe([[1.0, 4.0], [1.12, 4.45], [1.13, 4.9], [1.09, 5.5], [1.0, 6.2], [0.88, 6.8], [0.83, 7.08], [0.8, 7.1], [0.775, 7.0], [0.78, 6.4]], MAT.hot, ENG));
  core.add(lathe([[1.3, 4.2], [1.0, 4.2]], MAT.duct, ENG));
  const nozzle = lathe([[0.77, 6.45], [0.56, 6.5], [0.55, 6.9], [0.48, 7.3], [0.33, 7.8], [0.17, 8.2], [0.1, 8.36], [0.001, 8.38]], MAT.darkMetal, ENG);
  g.add(lip, cowl, inlet, fan, core, nozzle);
  const rev = new THREE.Group();
  rev.add(reverser);
  g.add(rev);
  const front = V(-(WING.rootU + Math.tan(WING.sweepLE) * WING_LAYOUT.engineS) + 4.6, st.le.y - 2.15, st.le.z);
  g.position.copy(front);

  // pylon: from the fan cowl shoulder, over the core, into the lower wing skin
  const PY = [[0.95, 0.03, 1.6, 1.4], [1.6, 0.17, 1.98, 1.4], [2.6, 0.26, 2.2, 1.4], [3.8, 0.29, 2.32, 1.35], [4.7, 0.3, 2.36, 1.15], [5.4, 0.3, 2.35, 0.98], [6.6, 0.28, 2.3, 0.9], [7.6, 0.24, 2.2, 0.98], [9, 0.16, 2.05, 1.32], [10.4, 0.06, 1.95, 1.62], [11.1, 0.012, 1.9, 1.78]];
  const py = (k) => (l) => smoothTable(PY.map((r) => [r[0], r[k]]), l);
  const ls = Array.from({ length: 41 }, (_, i) => 0.95 + (10.15 * i) / 40);
  const prof = Array.from({ length: 21 }, (_, j) => {
    const t = (j / 20) * Math.PI * 2 - Math.PI / 2;
    return [Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** 0.4, Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** 0.55];
  });
  const pylon = new THREE.Group();
  pylon.add(mesh(new Build().grid(ls.map((l) => {
    const [w, t, b] = [py(1)(l), py(2)(l), py(3)(l)];
    return prof.map(([c, s]) => V(-l, (t + b) / 2 + (s * (t - b)) / 2, c * w));
  }), { weld: true, inside: (i) => V(-ls[i], (py(2)(ls[i]) + py(3)(ls[i])) / 2, 0) }).geometry(), MAT.surface));
  g.add(pylon);
  const wrap = new THREE.Group();
  wrap.add(g);
  reg.add(`engine-${tag}`, T(`Moteur n°${num} · Trent XWB-84 (nacelle, capots)`, `Engine ${num} · Trent XWB-84 (nacelle, cowls)`), [lip, cowl, inlet, core, nozzle], { group: "moteur" });
  reg.add(`fan-${tag}`, T(`Soufflante moteur n°${num} (22 aubes)`, `Engine ${num} fan (22 blades)`), fan, { group: "moteur" });
  reg.add(`reverser-${tag}`, T(`Inverseur de poussée moteur n°${num}`, `Engine ${num} thrust reverser`), rev, { group: "moteur" });
  reg.add(`pylon-${tag}`, T(`Mât réacteur n°${num}`, `Engine ${num} pylon`), pylon);
  return { group: wrap, fan, reverser: rev, origin: front.clone(), pieces: { lip, inlet, fan, cowl, reverser, core, nozzle, pylon } };
}

// ---------------------------------------------------------------- landing gear
// main: tyres 1400 × 530 (r 0.70 m), track of the bogie 1.74 m, wheelbase 2.04 m
const axleOf = (r) => DIM.ground + r - 0.015;
function buildMainGear(reg, side) {
  const tag = side > 0 ? "r" : "l";
  const top = V(-34.6, -1.9, 5.3 * side);
  const leg = new THREE.Group();
  const yb = axleOf(0.7) - top.y; // bogie pivot
  const s = side;
  const G = MAT.gear;
  leg.add(lathe([[0.02, -0.2], [0.2, -0.18], [0.25, 0], [0.25, 1.2], [0.29, 1.25], [0.29, 1.45], [0.235, 1.5], [0.235, 1.95], [0.27, 2.0], [0.27, 2.12], [0.17, 2.14]], G, { segs: 28 }));
  leg.children[0].rotation.z = Math.PI / 2;
  leg.add(strut(V(0, -2.1, 0), V(0, yb + 0.22, 0), 0.165, MAT.chrome));
  // side stays, drag strut, their joints
  const stay = (x, z, y0) => {
    const [a, b] = [V(0, y0, 0), V(x, 0.42, z * s)];
    const m = a.clone().lerp(b, 0.52);
    leg.add(strut(a, m, 0.085, G), strut(m, b, 0.075, G));
    const j = mesh(new THREE.SphereGeometry(0.12, 14, 10), MAT.metal);
    j.position.copy(m);
    leg.add(j, strut(m, m.clone().add(V(-x * 0.6, 0.62, 0.1 * s)), 0.035, MAT.metal));
  };
  stay(0.95, -1.85, -1.35);
  stay(-1.05, -1.75, -1.35);
  leg.add(strut(V(0.28, 0.1, 0.1 * s), V(0.5, -1.0, -0.75 * s), 0.07, G));
  // torque links aft of the strut
  for (const [a, b] of [[V(-0.24, -1.9, 0), V(-0.66, -2.42, 0)], [V(-0.66, -2.42, 0), V(-0.2, yb + 0.26, 0)]])
    for (const z of [0.13, -0.13]) leg.add(strut(a.clone().setZ(z), b.clone().setZ(b.x < -0.6 ? 0.03 * Math.sign(z) : z), 0.045, G));
  // hydraulic lines clipped to the leg
  for (const z of [0.12, 0.17]) leg.add(tube([V(0.25, 0.2, z * s), V(0.29, -0.9, z * s), V(0.33, -1.35, z * s), V(0.27, -1.9, z * s), V(0.42, -2.5, z * s), V(0.2, yb + 0.3, z * s)], 0.014, MAT.hose));
  const bogie = new THREE.Group();
  bogie.position.set(0, yb, 0);
  const beam = strut(V(1.16, 0, 0), V(-1.16, 0, 0), 0.15, G);
  bogie.add(beam, strut(V(0, 0.32, 0), V(0, -0.14, 0), 0.23, G), strut(V(0.72, 0.16, 0), V(0.18, 0.62, 0), 0.05, MAT.metal)); // pitch trimmer
  for (const ax of [1.02, -1.02]) {
    bogie.add(strut(V(ax, 0, 1.05), V(ax, 0, -1.05), 0.09, MAT.metal));
    for (const z of [0.87, -0.87]) {
      const w = wheel(0.7, 0.53, WHEEL_M, { rim: 0.5, grooves: 4, bolts: 9, brake: -Math.sign(z) });
      w.position.set(ax, 0, z);
      bogie.add(w);
    }
    bogie.add(strut(V(ax * 0.72, -0.2, 0.5), V(0, -0.2, 0.5), 0.025, MAT.metal), strut(V(ax * 0.72, -0.2, -0.5), V(0, -0.2, -0.5), 0.025, MAT.metal)); // brake rods
  }
  leg.add(bogie);
  // door carried by the leg
  const door = mesh(new Build().grid(Array.from({ length: 9 }, (_, i) => Array.from({ length: 5 }, (_, j) => {
    const k = i / 8;
    return V((j / 4 - 0.5) * (1.5 - 0.45 * k), 0.35 - 2.5 * k, s * (0.52 + 0.12 * Math.sin(k * Math.PI)));
  })), { inside: V(0, -1, 0) }).geometry(), Object.assign(MAT.belly.clone(), { side: THREE.DoubleSide }));
  leg.add(door, strut(V(0, -0.5, 0.2 * s), V(0, -0.5, 0.6 * s), 0.03, G), strut(V(0, -1.5, 0.2 * s), V(0, -1.5, 0.6 * s), 0.03, G));
  const pivot = new THREE.Group();
  pivot.position.copy(top);
  pivot.add(leg);
  reg.add(`main-gear-${tag}`, T(`Train principal ${side > 0 ? "droit" : "gauche"} (bogie à 4 roues)`, `${side > 0 ? "Right" : "Left"} main landing gear (4-wheel bogie)`), pivot, { group: "train" });
  return pivot;
}
function buildNoseGear(reg) {
  const top = V(-5.8, -2.3, 0);
  const leg = new THREE.Group();
  const yb = axleOf(0.525) - top.y;
  const G = MAT.gear;
  leg.add(strut(V(0, 0.1, 0), V(0, -1.75, 0), 0.16, G), strut(V(0, -1.55, 0), V(0, -1.95, 0), 0.2, G), strut(V(0, -1.9, 0), V(0, yb + 0.1, 0), 0.105, MAT.chrome));
  for (const z of [0.22, -0.22]) leg.add(strut(V(0, -0.95, z * 0.5), V(-1.25, 0.05, z * 2), 0.05, G)); // drag strut
  leg.add(strut(V(-0.62, -0.45, 0.33), V(-0.62, -0.45, -0.33), 0.035, G));
  for (const z of [0.24, -0.24]) leg.add(strut(V(0.02, -1.62, z), V(0.26, -1.62, z), 0.07, MAT.metal)); // steering jacks
  for (const [a, b] of [[V(0.17, -1.9, 0), V(0.5, -2.3, 0)], [V(0.5, -2.3, 0), V(0.12, yb + 0.12, 0)]]) for (const z of [0.09, -0.09]) leg.add(strut(a.clone().setZ(z), b.clone().setZ(b.x > 0.45 ? z * 0.3 : z), 0.032, G));
  leg.add(tube([V(0.12, 0, 0.1), V(0.2, -0.8, 0.12), V(0.22, -1.5, 0.14), V(0.34, -2.2, 0.06), V(0.1, yb + 0.2, 0.05)], 0.011, MAT.hose));
  // taxi and take-off lights
  for (const [y, z] of [[-1.2, 0.27], [-1.2, -0.27], [-0.86, 0.24], [-0.86, -0.24]]) {
    const o = lathe([[0.092, -0.045], [0.1, -0.04], [0.085, 0.04], [0.02, 0.1]], MAT.darkMetal, { segs: 20 });
    o.position.set(0.16, y, z);
    const lens = mesh(new THREE.CircleGeometry(0.092, 20), MAT.chrome);
    lens.rotation.y = Math.PI / 2;
    lens.position.set(0.2, y, z);
    leg.add(o, lens);
  }
  leg.add(strut(V(0, yb, 0.42), V(0, yb, -0.42), 0.075, MAT.metal), box(0.3, 0.07, 0.12, MAT.metal, 0.12, yb - 0.02, 0));
  for (const z of [0.39, -0.39]) {
    const w = wheel(0.525, 0.38, WHEEL_M, { rim: 0.44, grooves: 3, bolts: 8 });
    w.position.set(0, yb, z);
    leg.add(w);
  }
  const pivot = new THREE.Group();
  pivot.position.copy(top);
  pivot.add(leg);
  reg.add("nose-gear", T("Train avant (orientable, 2 roues)", "Nose landing gear (steerable, 2 wheels)"), pivot, { group: "train" });
  return pivot;
}

// ---------------------------------------------------------------- assembly
export function buildA350() {
  const reg = createRegistry();
  const root = new THREE.Group();
  root.name = "A350-900";
  const FUSE = T("Fuselage (tronçons, cadres, lisses)", "Fuselage (sections, frames, stringers)");

  const us = [0, 0.004, 0.015, 0.04, 0.08, 0.14];
  for (let u = 0.22; u < NOSE.length; u += 0.12) us.push(u);
  for (let u = NOSE.length; u < 45.5; u += 1.5) us.push(u);
  for (let u = 45.5; u < L; u += 0.5) us.push(u);
  us.push(L);
  const fuse = new THREE.Group();
  fuse.add(mesh(fuselageTube(us), MAT.skin));
  root.add(fuse);
  // antennas, satcom radome, drain masts, beacons
  const small = new THREE.Group();
  const blade = (u, th, h, c, rake = 0.45) => {
    const sh = new THREE.Shape([[0, -0.05], [c, -0.05], [c * 0.95, h * 0.96], [c * (0.5 + rake * 0.4), h], [c * rake * 0.6, h * 0.5]].map(([x, y]) => new THREE.Vector2(-x, y)));
    const m = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 1 }), MAT.surface);
    m.geometry.translate(0, 0, -0.015);
    m.position.copy(fuselagePoint(u, th));
    m.rotation.x = Math.PI / 2 - th;
    small.add(m);
  };
  blade(14.2, Math.PI / 2, 0.36, 0.34);
  blade(47.6, Math.PI / 2, 0.36, 0.34);
  blade(17.5, -Math.PI / 2, 0.34, 0.34);
  for (const [u, t] of [[9.4, -1.4], [11.8, -1.74], [15.2, -1.35], [48.8, -1.7]]) blade(u, t, 0.12, 0.13);
  for (const u of [18.7, 50.6]) blade(u, -1.75, 0.3, 0.16, 0.9);
  const dome = pod([[0, 0.02, 0.02, 0.1], [0.5, 0.42, 0.14, 0.1], [1.5, 0.62, 0.26, 0.1], [2.8, 0.6, 0.24, 0.1], [3.9, 0.02, 0.02, 0.1]], MAT.surface);
  dome.position.set(-37.4, R_H - 0.01, 0);
  small.add(dome);
  for (const [u, s] of [[30, 1], [26, -1]]) {
    const b = mesh(new THREE.SphereGeometry(0.09, 16, 10), MAT.marking);
    b.scale.y = 0.8;
    b.position.copy(s > 0 ? fuselagePoint(u, Math.PI / 2) : bellyPoint(u, -Math.PI / 2));
    small.add(b);
  }
  fuse.add(small);
  reg.add("fuselage", FUSE, fuse);

  const belly = new THREE.Group();
  {
    const uu = Array.from({ length: 49 }, (_, i) => 17.2 + (29.8 * i) / 48);
    const aa = Array.from({ length: 49 }, (_, j) => -Math.PI / 2 + (j / 48) * 2 * Math.PI);
    belly.add(mesh(new Build().grid(uu.map((u) => aa.map((a) => bellyPoint(u, a))), { weld: true, inside: (i) => V(-uu[i], -1.65, 0) }).geometry(), MAT.belly));
    const dark = (u0, u1, a0, a1) => belly.add(mesh(bellyPatch(u0, u1, a0, a1, 0.006), MAT.bay, false));
    for (const a of [-1.02, -2.2]) dark(21.6, 22.8, a, a + 0.08); // ram air inlets
    for (const a of [-1.1, -2.12]) dark(27.2, 28.1, a, a + 0.08);
    for (const u of [24.5, 30.6, 33.0, 37.9]) belly.add(mesh(bellyPatch(u, u + 0.02, -2.9, -0.24, 0.004, 1, 20), MAT.bay, false)); // panel joints
  }
  root.add(belly);
  reg.add("belly-fairing", T("Carénage ventral (karman)", "Belly fairing"), belly);

  const { group: cockpit } = buildCockpitWindows({
    fuselageSection,
    eye: V(-5.4, 0.75, 0),
    materials: { mask: MAT.mask, rim: MAT.rim, glass: MAT.glass, wiper: MAT.darkMetal, probe: MAT.metal, plate: MAT.metal, seam: MAT.seam, marking: MAT.marking },
  });
  root.add(cockpit);
  reg.add("cockpit", T("Poste de pilotage (pare-brise, glaces latérales)", "Flight deck (windshields, side windows)"), cockpit, { group: "cabine" });

  // cabin windows: metal frame, recessed pane, some shades half drawn
  const shape = (w, h) => {
    const s = new THREE.Shape();
    const r = w * 0.46;
    s.moveTo(-w / 2, -h / 2 + r);
    s.lineTo(-w / 2, h / 2 - r);
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2 + r, h / 2);
    s.lineTo(w / 2 - r, h / 2);
    s.quadraticCurveTo(w / 2, h / 2, w / 2, h / 2 - r);
    s.lineTo(w / 2, -h / 2 + r);
    s.quadraticCurveTo(w / 2, -h / 2, w / 2 - r, -h / 2);
    s.lineTo(-w / 2 + r, -h / 2);
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2, -h / 2 + r);
    return s;
  };
  const paneG = new THREE.ShapeGeometry(shape(0.235, 0.345), 6);
  const frameS = shape(0.29, 0.4);
  frameS.holes.push(shape(0.232, 0.342));
  const frameG = new THREE.ShapeGeometry(frameS, 6);
  const NO_WIN = [...DOOR_U.map((u) => [u - 0.35, u + 1.4])];
  const windowsBetween = (ua, ub) => {
    const spots = [];
    const R = rng(11);
    for (const s of [1, -1])
      for (let u = WIN.u0; u < WIN.u1; u += WIN.pitch) {
        const shade = R();
        if (u < ua || u >= ub || NO_WIN.some(([a, b]) => u > a && u < b)) continue;
        spots.push([u, s, shade]);
      }
    const g = new THREE.Group();
    const panes = new THREE.InstancedMesh(paneG, MAT.cabinGlass, Math.max(1, spots.length));
    const frames = new THREE.InstancedMesh(frameG, MAT.winFrame, Math.max(1, spots.length));
    const d = new THREE.Object3D();
    const col = new THREE.Color();
    spots.forEach(([u, s, shade], i) => {
      const th = s > 0 ? WIN.th : Math.PI - WIN.th;
      const out = V(0, Math.sin(th), Math.cos(th));
      const p = fuselagePoint(u, th, 0.006);
      d.position.copy(p);
      d.lookAt(p.clone().add(out));
      d.updateMatrix();
      panes.setMatrixAt(i, d.matrix);
      panes.setColorAt(i, col.set(shade > 0.86 ? 0x6b6f74 : shade > 0.74 ? 0x34393f : 0x0f151c));
      d.position.addScaledVector(out, 0.004);
      d.updateMatrix();
      frames.setMatrixAt(i, d.matrix);
    });
    panes.count = frames.count = spots.length;
    g.add(panes, frames);
    return g;
  };
  const cabinWin = windowsBetween(0, 99);
  root.add(cabinWin);
  reg.add("cabin-windows", T("Hublots cabine", "Cabin windows"), cabinWin, { group: "cabine" });

  // doors: skin patches (same texture, so they carry their outline), slightly proud, separately selectable
  const doorsBetween = (ua, ub) => {
    const g = new THREE.Group();
    for (const u of DOOR_U.filter((u) => u >= ua && u < ub))
      for (const s of [1, -1]) {
        const t = s > 0 ? 0.085 : Math.PI - 0.085;
        const d = mesh(fuselagePatch(u, u + 1.07, t - 0.32, t + 0.32, 0.012, 3, 8), MAT.skin);
        d.userData.side = s;
        g.add(d);
      }
    return g;
  };
  const cargoBetween = (ua, ub) => {
    const g = new THREE.Group();
    for (const u of CARGO_U.filter((u) => u >= ua && u < ub)) g.add(mesh(fuselagePatch(u, u + 2.8, -1.15, -0.55, 0.012, 3, 8), MAT.skin));
    return g;
  };
  const DOORS = T("Portes passagers (type A, 4 paires) et toboggans", "Passenger doors (type A, 4 pairs) and slides");
  const CARGO = T("Portes de soute avant et arrière", "Forward and aft cargo doors");
  const doors = doorsBetween(0, 99);
  root.add(doors);
  reg.add("doors", DOORS, doors, { group: "cabine" });
  const cargo = cargoBetween(0, 99);
  root.add(cargo);
  reg.add("cargo-doors", CARGO, cargo, { group: "cabine" });

  // separable fuselage sections (exploded view): hidden in normal use; numbering indicative
  const SECTIONS = [
    { u0: 0, u1: 7, dx: 9, label: T("Pointe avant et poste de pilotage (tronçons 11-12)", "Nose and flight deck (sections 11-12)") },
    { u0: 7, u1: 22.5, dx: 4.5, label: T("Fuselage avant (tronçons 13-14)", "Forward fuselage (sections 13-14)") },
    { u0: 22.5, u1: 47, dx: 0, label: T("Fuselage central et caisson central de voilure (tronçons 15-21)", "Centre fuselage and centre wing box (sections 15-21)") },
    { u0: 47, u1: 57.5, dx: -4.5, label: T("Fuselage arrière (tronçons 16-18)", "Aft fuselage (sections 16-18)") },
    { u0: 57.5, u1: L, dx: -9, label: T("Cône arrière et support d'empennage (tronçon 19)", "Tail cone and empennage support (section 19)") },
  ];
  const sectionsGroup = new THREE.Group();
  sectionsGroup.visible = false;
  for (const sec of SECTIONS) {
    const g = new THREE.Group();
    const skin = mesh(fuselageTube([sec.u0, ...us.filter((u) => u > sec.u0 + 1e-3 && u < sec.u1 - 1e-3), sec.u1]), MAT.skin);
    const inner = new THREE.Mesh(skin.geometry, MAT.interior);
    const frames = new THREE.Group();
    const hoop = (u, r, lift) => frames.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 64 }, (_, j) => fuselagePoint(u, (j / 64) * Math.PI * 2, lift)), true), 96, r, 6, true), MAT.darkMetal));
    for (const u of [sec.u0, sec.u1]) if (u > 0 && u < L) hoop(u, 0.07, 0.02);
    // frames and cabin floor seen through the open ends
    for (const u of [sec.u0 + 0.635, sec.u0 + 1.27, sec.u1 - 0.635, sec.u1 - 1.27]) if (u > 1.5 && u < L - 6) hoop(u, 0.045, -0.09);
    if (sec.u0 >= 7 && sec.u1 <= 57.5) {
      const w = fuselageSection(sec.u1).w * 1.72;
      frames.add(box(sec.u1 - sec.u0 - 0.1, 0.09, w, MAT.metal, -(sec.u0 + sec.u1) / 2, -0.95, 0));
    }
    const wn = windowsBetween(sec.u0, sec.u1);
    const dr = doorsBetween(sec.u0, sec.u1);
    const cg = cargoBetween(sec.u0, sec.u1);
    g.add(skin, inner, frames, wn, dr, cg);
    reg.add("fuselage", FUSE, [skin, inner, frames]);
    reg.add("cabin-windows", T("Hublots cabine", "Cabin windows"), wn, { group: "cabine" });
    reg.add("doors", DOORS, dr, { group: "cabine" });
    reg.add("cargo-doors", CARGO, cg, { group: "cabine" });
    sec.group = g;
    sec.centre = V(-(sec.u0 + sec.u1) / 2, fuselageSection((sec.u0 + sec.u1) / 2).cy, 0);
    sectionsGroup.add(g);
  }
  root.add(sectionsGroup);

  const wingR = buildWing(reg, 1);
  const wingL = buildWing(reg, -1);
  wingL.group.scale.z = -1;
  root.add(wingR.group, wingL.group);

  const htpR = buildHTP(reg, 1);
  const htpL = buildHTP(reg, -1);
  htpL.group.scale.z = -1;
  const ths = new THREE.Group();
  const thsPivot = V(-58.6, 0.85, 0);
  ths.position.copy(thsPivot);
  htpR.group.position.sub(thsPivot);
  htpL.group.position.sub(thsPivot);
  ths.add(htpR.group, htpL.group);
  root.add(ths);
  const vtp = buildVTP(reg);
  root.add(vtp.group);

  // APU exhaust in the tail cone, intake flap above
  const apu = new THREE.Group();
  const cyT = fuselageSection(L).cy;
  apu.add(lathe([[0.36, -0.5], [0.33, 0.1], [0.285, 0.34], [0.265, 0.35], [0.25, 0.3], [0.25, -0.2]], MAT.hot, { segs: 32 }));
  apu.add(lathe([[0.25, -0.15], [0.001, -0.15]], MAT.bay, { segs: 24 }));
  apu.position.set(-L, cyT, 0);
  root.add(apu);
  reg.add("apu", T("APU (groupe auxiliaire de puissance) · échappement", "APU (auxiliary power unit) · exhaust"), apu, { group: "systemes" });

  const engR = buildEngine(reg, 1);
  const engL = buildEngine(reg, -1);
  engL.group.scale.z = -1;
  root.add(engR.group, engL.group);

  const mgR = buildMainGear(reg, 1);
  const mgL = buildMainGear(reg, -1);
  const ng = buildNoseGear(reg);
  root.add(mgR, mgL, ng);

  // gear bays: dark wells behind hinged doors. The big doors open only while the gear is moving.
  const bayDoors = [];
  const bays = new THREE.Group();
  const hingedDoor = (patch, well, A, B, open, always = false) => {
    const p = hinged(mesh(patch, Object.assign(MAT.belly.clone(), { side: THREE.DoubleSide })), A, B);
    bays.add(mesh(well, MAT.bay, false), p);
    bayDoors.push({ p, sign: downSign(A, p.userData.axis, patch.boundingBox ? patch.boundingBox.getCenter(V()) : (patch.computeBoundingBox(), patch.boundingBox.getCenter(V()))), open, always });
  };
  for (const s of [1, -1]) {
    const t = (d) => -Math.PI / 2 + s * d;
    const n = (u0, u1, open, always) => hingedDoor(fuselagePatch(u0, u1, t(0.008), t(0.27), 0.014, 10, 5), fuselagePatch(u0 + 0.05, u1 - 0.05, t(0), t(0.25), 0.005, 10, 5), fuselagePoint(u0, t(0.27)), fuselagePoint(u1, t(0.27)), open, always);
    n(2.75, 5.15, 92, false);
    n(5.2, 6.35, 88, true);
    hingedDoor(bellyPatch(33.1, 37.8, t(0.02), t(0.86), 0.012), bellyPatch(33.2, 37.7, t(0.0), t(0.84), 0.004), bellyPoint(33.1, t(0.02)), bellyPoint(37.8, t(0.02)), 80, false);
  }
  root.add(bays);
  reg.add("gear-doors", T("Trappes de train", "Landing gear doors"), bays, { group: "train" });

  // ---------------------------------------------------------------- moving state
  const S = { flaps: 0, slats: 0, spoilers: 0, speedbrake: 0, aileron: 0, elevator: 0, rudder: 0, ths: 0, gear: 1, reverser: 0, fan: 0 };
  const wings = [wingR.surfaces, wingL.surfaces];
  const set = (o, deg) => o.pivot.userData.set(o.sign * deg * DEG);
  const apply = () => {
    for (const w of wings) {
      set(w.droop, S.slats * 20);
      for (const sl of w.slats) set(sl, S.slats * 23);
      set(w.flapIn, S.flaps * 32);
      set(w.flapOut, S.flaps * 30);
      for (const f of w.fairings) f.rotation.z = 0.045 + S.flaps * 0.3; // canoes droop with the flaps
    }
    // right aileron up when aileron > 0 (roll to the right); ailerons droop with the flaps
    wings.forEach((w, i) => {
      const s = i === 0 ? 1 : -1;
      set(w.ailIn, S.flaps * 10 - s * S.aileron);
      set(w.ailOut, -s * S.aileron);
      w.spoilers.forEach((sp, j) => set(sp, Math.max(S.spoilers * 50, S.speedbrake * (j >= 2 ? 30 : 0), j >= 2 ? Math.max(0, s * S.aileron) * 1.2 : 0)));
    });
    set(htpR.elevator, -S.elevator);
    set(htpL.elevator, -S.elevator);
    vtp.rudder.pivot.userData.set(S.rudder * DEG);
    ths.rotation.z = S.ths * DEG;
    const g = 1 - S.gear; // 0 = down, 1 = up
    mgR.rotation.x = -g * 88 * DEG;
    mgL.rotation.x = g * 88 * DEG;
    ng.rotation.z = -g * 95 * DEG;
    const transit = Math.min(1, 6 * Math.min(S.gear, 1 - S.gear));
    for (const d of bayDoors) d.p.userData.set(d.sign * d.open * DEG * (d.always ? Math.min(1, S.gear * 5) : transit));
    engR.reverser.position.x = engL.reverser.position.x = -S.reverser * 0.72;
  };
  apply();
  const spin = (dt) => {
    engR.fan.rotation.x += S.fan * 12 * dt;
    engL.fan.rotation.x += (S.fanL ?? S.fan) * 12 * dt; // fanL: left engine alone (engine-failure demo)
  };

  const anchors = { engineR: engR.origin, engineL: engL.origin.clone().setZ(-engL.origin.z), wingStation, fuselagePoint, fuselageSection, tail: fuselagePoint(L, 0) };
  const assemblies = {
    whole: [fuse, cabinWin, doors, cargo, bays],
    sections: SECTIONS,
    sectionsGroup,
    cockpit,
    belly,
    apu,
    wings: [wingR, wingL].map((w) => ({ group: w.group, surfaces: w.surfaces })),
    ths,
    htp: [htpR, htpL],
    vtp,
    engines: [engR, engL],
    gears: [mgR, mgL],
    noseGear: ng,
  };
  return { root, registry: reg, state: S, apply, spin, anchors, assemblies };
}
