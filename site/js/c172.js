// Cessna 172S (procedural): length 8.28 m, span 11.00 m, height 2.72 m, wing 16.2 m², two-blade propeller 1.93 m.
// Axes: x forward, y up (0 = ground), z right wing. x = 0 lies near the forward CG limit area, u = distance aft of the spinner.
import * as THREE from "three";
import { t as T } from "./i18n.js";
import { Build, DEG, V, box, createRegistry, downSign, hinged, lathe, loft, mesh, pod, sectionPoint, smoothTable, strut, tube, wheel } from "./geo.js";
import { LIVERY, canvas, texture, wingMaps } from "./tex.js";
import { ENGINE_MAT, buildFlatFour } from "./piston.js";
import { bladeGeometry } from "./bench.js";

export const C172 = { length: 8.28, span: 11.0, height: 2.72, prop: 1.93, wingArea: 16.2, propY: 1.22 };
const X0 = 2.65; // u of the origin
const X = (u) => X0 - u;

// ---------------------------------------------------------------- fuselage sections: u, half width, top, bottom, widest height, exponent
const SEC = [
  [0.34, 0.36, 1.46, 0.93, 1.21, 2.5], [0.42, 0.42, 1.5, 0.88, 1.21, 2.6], [0.6, 0.475, 1.535, 0.83, 1.2, 2.8], [0.95, 0.515, 1.575, 0.77, 1.18, 3], [1.47, 0.54, 1.625, 0.7, 1.16, 3.3],
  [1.72, 0.55, 1.67, 0.68, 1.16, 3.4], [1.95, 0.555, 1.9, 0.67, 1.17, 3.5], [2.22, 0.56, 2.15, 0.665, 1.18, 3.8], [2.45, 0.565, 2.2, 0.665, 1.18, 4.2], [3.5, 0.555, 2.19, 0.68, 1.2, 4.2],
  [3.92, 0.525, 2.11, 0.715, 1.21, 3.6], [4.3, 0.48, 1.93, 0.76, 1.23, 3.1], [4.72, 0.425, 1.745, 0.82, 1.25, 2.7], [5.5, 0.325, 1.665, 0.935, 1.29, 2.4], [6.5, 0.205, 1.6, 1.09, 1.35, 2.2], [7.4, 0.1, 1.55, 1.24, 1.4, 2.1], [7.86, 0.045, 1.52, 1.32, 1.42, 2],
];
const col = (k) => SEC.map((r) => [r[0], r[k]]);
const COLS = [1, 2, 3, 4, 5].map(col);
export function cessnaSection(u) {
  const [w, top, bot, mid, n] = COLS.map((c) => smoothTable(c, u));
  return { w, top, bot, mid, n };
}
const pw = (v, n) => Math.sign(v) * Math.abs(v) ** (2 / n);
export function cessnaPoint(u, th, lift = 0) {
  const { w, top, bot, mid, n } = cessnaSection(u);
  const [c, s] = [Math.cos(th), Math.sin(th)];
  return V(X(u), mid + (s > 0 ? top - mid + lift : mid - bot + lift) * pw(s, n), (w + lift) * pw(c, n));
}
const thetaAt = (u, y) => {
  const { top, bot, mid, n } = cessnaSection(u);
  const k = Math.max(-1, Math.min(1, y > mid ? (y - mid) / (top - mid) : (y - mid) / (mid - bot)));
  return Math.asin(Math.sign(k) * Math.abs(k) ** (n / 2));
};
const LEN = 8;
const tubeOf = (us, lift = 0, n = 96) => {
  const ts = Array.from({ length: n + 1 }, (_, j) => -Math.PI / 2 + (j / n) * 2 * Math.PI);
  return new Build().grid(us.map((u) => ts.map((t) => cessnaPoint(u, t, lift))), { weld: true, inside: (i) => V(X(us[i]), cessnaSection(us[i]).mid, 0), uv: (i, j) => [us[i] / LEN, j / n] }).geometry();
};
const range = (a, b, d) => {
  const n = Math.max(1, Math.round((b - a) / d));
  return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
};

// windows and doors in side view (u, y)
const DOOR = [[1.86, 0.86], [1.8, 1.42], [2.3, 2.08], [2.98, 2.08], [2.98, 1.0], [2.82, 0.84]];
const WIN_F = [[1.99, 1.5], [2.37, 2.0], [2.9, 2.0], [2.9, 1.43], [1.96, 1.43]];
const WIN_R = [[3.14, 1.99], [3.62, 1.97], [3.94, 1.72], [3.9, 1.46], [3.14, 1.43]];

function skinMaps() {
  const W = Math.min(window.innerWidth, window.innerHeight) < 700 ? 2048 : 4096;
  const H = W / 2;
  const [c, g] = canvas(W, H);
  const [cb, b] = canvas(W, H);
  const [ca, a] = canvas(W, H);
  const px = W / 4096;
  const XX = (u) => (u / LEN) * W;
  const YY = (th) => H - ((th + Math.PI / 2) / (2 * Math.PI)) * H;
  g.fillStyle = "#f1f2f3";
  g.fillRect(0, 0, W, H);
  b.fillStyle = "#808080";
  b.fillRect(0, 0, W, H);
  a.fillStyle = "#fff";
  a.fillRect(0, 0, W, H);
  // livery: ink lower body rising towards the tail, accent line above it
  for (let x = 0; x < W; x += 2) {
    const u = (x / W) * LEN;
    if (u < 0.3 || u > 7.95) continue;
    const y = 1.02 + 0.03 * u + 0.42 * Math.max(0, (u - 3.4) / 4.4) ** 1.6;
    for (const [dy, h, color] of [[0, 0, LIVERY.ink], [0.035, 0.045, LIVERY.accent]]) {
      const t1 = thetaAt(u, y + dy + h);
      const t0 = h ? thetaAt(u, y + dy) : -Math.PI / 2;
      g.fillStyle = color;
      g.fillRect(x, YY(t1), 2, YY(t0) - YY(t1));
      g.fillRect(x, YY(Math.PI - t0), 2, YY(Math.PI - t1) - YY(Math.PI - t0));
    }
  }
  const poly = (cx, pts, side) => {
    cx.beginPath();
    const n = 10;
    pts.forEach(([u0, y0], i) => {
      const [u1, y1] = pts[(i + 1) % pts.length];
      for (let k = 0; k < n; k++) {
        const u = u0 + ((u1 - u0) * k) / n;
        const th = thetaAt(u, y0 + ((y1 - y0) * k) / n);
        const p = [XX(u), YY(side > 0 ? th : Math.PI - th)];
        i || k ? cx.lineTo(...p) : cx.moveTo(...p);
      }
    });
    cx.closePath();
  };
  const seam = (fn, w = 2.4, al = 0.5) => {
    for (const [cx, color] of [[g, `rgba(30,38,52,${al})`], [b, "rgba(0,0,0,.8)"]]) {
      cx.strokeStyle = color;
      cx.lineWidth = w * px;
      cx.lineJoin = "round";
      fn(cx);
      cx.stroke();
    }
  };
  const hole = (fn) => {
    for (const cx of [a]) {
      cx.fillStyle = cx.strokeStyle = "#000";
      cx.lineWidth = 34 * px;
      cx.lineJoin = "round";
      fn(cx);
      cx.fill();
      cx.stroke();
    }
    g.strokeStyle = "rgba(38,42,48,.95)";
    g.lineWidth = 52 * px;
    g.lineJoin = "round";
    fn(g);
    g.stroke();
  };
  for (const s of [1, -1]) {
    hole((cx) => poly(cx, WIN_F, s));
    hole((cx) => poly(cx, WIN_R, s));
    seam((cx) => poly(cx, DOOR, s), 4, 0.8);
  }
  seam((cx) => poly(cx, [[3.98, 0.98], [3.98, 1.36], [4.42, 1.4], [4.42, 1.0]], -1), 3.4, 0.7); // baggage door, left side
  const band = (pts) => (cx) => {
    cx.beginPath();
    const run = [...pts.map(([u, y]) => [u, thetaAt(u, y)]), ...pts.slice().reverse().map(([u, y]) => [u, Math.PI - thetaAt(u, y)])];
    run.forEach(([u, t], i) => cx[i ? "lineTo" : "moveTo"](XX(u), YY(t)));
    cx.closePath();
  };
  hole(band([[1.86, 1.72], [2.0, 1.8], [2.24, 2.04]])); // windshield
  hole(band([[4.06, 1.92], [4.3, 1.8], [4.58, 1.68]])); // rear window
  // frames and lap joints of the tail cone, cowling joints
  for (const u of [1.47, 4.75, 5.35, 5.95, 6.5, 7.05]) seam((cx) => (cx.beginPath(), cx.moveTo(XX(u), 0), cx.lineTo(XX(u), H)), 2.4, u === 1.47 ? 0.75 : 0.35);
  for (const y of [1.3]) seam((cx) => (cx.beginPath(), range(0.34, 1.47, 0.05).forEach((u, i) => cx[i ? "lineTo" : "moveTo"](XX(u), YY(thetaAt(u, y))))), 3, 0.7);
  for (const y of [1.3]) seam((cx) => (cx.beginPath(), range(0.34, 1.47, 0.05).forEach((u, i) => cx[i ? "lineTo" : "moveTo"](XX(u), YY(Math.PI - thetaAt(u, y))))), 3, 0.7);
  for (const t of [0.35, Math.PI - 0.35, Math.PI / 2, -0.9, Math.PI + 0.9]) seam((cx) => (cx.beginPath(), cx.moveTo(XX(4.75), YY(t)), cx.lineTo(XX(7.8), YY(t))), 1.8, 0.28);
  g.fillStyle = "rgba(30,38,52,.3)";
  for (const u of [1.5, 4.72, 4.78, 5.32, 5.38, 5.92, 5.98, 6.47, 6.53]) for (let y = 0; y < H; y += 9 * px) g.fillRect(XX(u), y, 2 * px, 2 * px);
  // oil door, cowl latches, static port
  seam((cx) => (cx.beginPath(), cx.roundRect(XX(0.95), YY(Math.PI / 2 + 0.55), XX(0.18), 70 * px, 8)), 3, 0.7);
  // registration on both sides of the tail cone
  for (const s of [1, -1]) {
    const t = thetaAt(5.75, 1.42);
    g.save();
    g.translate(XX(5.72), YY(s > 0 ? t : Math.PI - t));
    const k = (W / LEN) / (H / (2 * Math.PI * 0.42)); // px per metre along / around
    g.scale(s > 0 ? -k : k, s > 0 ? 1 : -1);
    g.font = `700 ${(0.3 * H) / (2 * Math.PI * 0.42)}px "B612", Arial, sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = LIVERY.ink;
    g.fillText("F-172S", 0, 0);
    g.restore();
  }
  return { map: texture(c), bumpMap: texture(cb, { color: false }), alphaMap: texture(ca, { color: false }) };
}
// beaded skins of the control surfaces
function beadMap() {
  const [c, g] = canvas(64, 1024);
  for (let y = 0; y < 1024; y++) {
    const v = 128 + 70 * Math.max(0, Math.sin((y / 1024) * Math.PI * 2 * 64)) ** 2;
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.fillRect(0, y, 64, 1);
  }
  return texture(c, { color: false });
}

// ---------------------------------------------------------------- wing (right side), hinge fractions
const W1 = { half: 5.5, u: 2.3, y: 2.175, dihedral: 1.73 * DEG, c0: 1.63, c1: 1.12, sBreak: 2.55, sTip: 5.28 };
export function cessnaWing(s) {
  const k = Math.max(0, (s - W1.sBreak) / (W1.sTip - W1.sBreak));
  const kk = Math.min(1, k);
  const r = Math.max(0, (s - W1.sTip) / (W1.half - W1.sTip));
  const cut = 0.32 * (1 - Math.sqrt(Math.max(0, 1 - r * r)));
  const c = W1.c0 + (W1.c1 - W1.c0) * kk;
  const inc = (1.5 - 3 * kk) * DEG;
  return {
    le: V(X(W1.u + 0.13 * kk + cut * c), W1.y + Math.tan(W1.dihedral) * s + 0.4 * c * Math.sin(inc) - 0.05 * r * r, s),
    c: c * (1 - cut), t: 0.12 * (1 - 0.55 * r * r), camber: 0.02, pc: 0.4,
    n: V(-Math.sin(inc), Math.cos(W1.dihedral), -Math.sin(W1.dihedral)).normalize(), chord: V(-Math.cos(inc), -Math.sin(inc), 0), s,
  };
}
export const cessnaWingPoint = (s, f, h = 0) => sectionPoint(cessnaWing(s), f, -1).lerp(sectionPoint(cessnaWing(s), f, 1), (h + 1) / 2);
const FLAP = [0.6, 2.64, 0.69];
const AIL = [2.68, 5.12, 0.77];

function tail(rootLE, c0, c1, span, sweep, t, dir, n) {
  return (s) => {
    const k = s / span;
    const r = Math.max(0, (k - 0.93) / 0.07);
    const cut = 0.4 * (1 - Math.sqrt(Math.max(0, 1 - r * r)));
    const c = c0 + (c1 - c0) * k;
    return { le: rootLE.clone().addScaledVector(dir, s).add(V(-Math.tan(sweep) * s - cut * c, 0, 0)), c: c * (1 - cut), t: t * (1 - 0.6 * r), n, chord: V(-1, 0, 0), camber: 0 };
  };
}

export function buildC172() {
  const reg = createRegistry();
  const root = new THREE.Group();
  root.name = "C172";
  const add = (id, label, o, group = "structure", par = root) => {
    [o].flat().forEach((x) => x.parent || par.add(x));
    reg.add(`c-${id}`, label, o, { group });
  };
  const maps = skinMaps();
  const phys = (o) => new THREE.MeshPhysicalMaterial({ roughness: 0.32, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.12, ...o });
  const std = (color, roughness, metalness, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...o });
  const skin = phys({ color: 0xffffff, map: maps.map, bumpMap: maps.bumpMap, bumpScale: 0.8, alphaMap: maps.alphaMap, alphaTest: 0.5 });
  const lining = std(0x9b968c, 0.9, 0, { alphaMap: maps.alphaMap, alphaTest: 0.5, side: THREE.BackSide });
  const wTex = wingMaps({ span: 5.6, base: "#f0f1f2", ribs: 0.36, box: [0.25, 0.68], text: false });
  const wing = phys({ color: 0xffffff, ...wTex, bumpScale: 0.8 });
  const beads = phys({ color: 0xf2f3f4, bumpMap: beadMap(), bumpScale: 1.4, roughness: 0.4 });
  const ink = phys({ color: LIVERY.ink });
  const accent = phys({ color: LIVERY.accent });
  const white = phys({ color: 0xf1f2f3 });
  const metal = std(0xb1b7bd, 0.3, 0.9);
  const dark = std(0x24272b, 0.6, 0.3);
  const rubber = std(0x232426, 0.88, 0);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xa9c4cf, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.22, clearcoat: 1, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false });
  const lens = (c) => std(c, 0.15, 0, { emissive: c, emissiveIntensity: 0.4 });
  const uv = { uvSpan: 5.6 };

  // ---------------------------------------------------------------- fuselage, cabin
  const aft = [...range(1.47, 4.72, 0.05), ...range(4.8, 7.86, 0.12)];
  const fuse = new THREE.Group();
  fuse.add(mesh(tubeOf(aft), skin), Object.assign(mesh(tubeOf(aft, -0.018), lining), { castShadow: false }));
  const tailCap = lathe([[0.001, 0.1], [0.03, 0.09], [0.045, 0.04], [0.05, 0]].reverse(), ink, { segs: 20 });
  tailCap.scale.y = 1.8;
  tailCap.position.set(X(7.86), 1.42, 0);
  fuse.add(tailCap);
  add("fuselage", T("Fuselage (semi-monocoque en aluminium)", "Fuselage (aluminium semi-monocoque)"), fuse);
  const win = mesh(tubeOf(range(1.7, 4.7, 0.06), -0.006), glass, false);
  add("windows", T("Pare-brise et glaces", "Windshield and windows"), win, "cabine");
  win.renderOrder = 5;
  const cabin = new THREE.Group();
  {
    const seatM = std(0x4b5058, 0.85, 0);
    const trim = std(0x2c3036, 0.8, 0);
    cabin.add(box(2.6, 0.03, 0.94, std(0x3a3d41, 0.95, 0), X(3.0), 0.85, 0));
    const seat = (u, z, w) => {
      const g = new THREE.Group();
      const cushion = pod([[0, 0.03, 0.02, 0.03], [0.08, w / 2, 0.075, 0.05], [0.4, w / 2, 0.06, 0.05], [0.48, 0.05, 0.02, 0.03]], seatM, { n: 20, steps: 12 });
      cushion.position.set(0.24, 0.34, 0);
      const back = pod([[0, 0.05, 0.03, 0.03], [0.07, w / 2, 0.05, 0.05], [0.46, w / 2 - 0.02, 0.045, 0.045], [0.58, 0.08, 0.02, 0.02]], seatM, { n: 20, steps: 12 });
      back.position.set(-0.24, 0.36, 0);
      back.rotation.z = -(Math.PI / 2 - 0.16);
      g.add(cushion, back, box(0.36, 0.26, w * 0.72, trim, 0, 0.16, 0));
      g.position.set(X(u), 0.85, z);
      cabin.add(g);
    };
    seat(2.72, 0.25, 0.44);
    seat(2.72, -0.25, 0.44);
    seat(3.55, 0.24, 0.46);
    seat(3.55, -0.24, 0.46);
    // instrument panel, glare shield, yokes, pedals, central controls
    const pan = box(0.05, 0.42, 0.98, trim, X(1.95), 1.46, 0);
    cabin.add(pan, box(0.26, 0.03, 0.98, trim, X(1.86), 1.665, 0));
    const face = (y, z, r, c) => {
      const o = mesh(new THREE.CylinderGeometry(r, r, 0.012, 28), std(c, 0.3, 0.1), false);
      o.rotation.z = Math.PI / 2;
      o.position.set(X(1.95) - 0.028, y, z);
      cabin.add(o);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.005, 8, 32), metal);
      ring.rotation.y = Math.PI / 2;
      ring.position.copy(o.position).add(V(-0.006, 0, 0));
      cabin.add(ring, box(0.004, r * 0.75, 0.005, std(0xf5f6f7, 0.6, 0), X(1.95) - 0.036, y + r * 0.35, z));
    };
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) face(1.58 - j * 0.125, -0.38 + i * 0.125, 0.052, 0x101215);
    for (let j = 0; j < 4; j++) face(1.58 - j * 0.06, -0.02, 0.022, 0x101215);
    cabin.add(box(0.012, 0.26, 0.17, std(0x0c1318, 0.15, 0), X(1.95) - 0.03, 1.5, 0.13));
    for (const z of [-0.25, 0.25]) {
      const y = new THREE.Group();
      y.add(strut(V(0.18, 0, 0), V(-0.02, 0, 0), 0.012, metal), tube([V(-0.03, 0.08, -0.15), V(-0.03, 0.0, -0.16), V(-0.02, -0.05, -0.1), V(-0.02, -0.03, 0), V(-0.02, -0.05, 0.1), V(-0.03, 0, 0.16), V(-0.03, 0.08, 0.15)], 0.014, dark));
      y.position.set(X(2.2), 1.34, z);
      cabin.add(y);
      for (const d of [-0.07, 0.07]) cabin.add(box(0.02, 0.12, 0.07, metal, X(1.72), 0.98, z + d));
    }
    for (const [z, c] of [[-0.02, 0x17191c], [0.03, 0x17191c], [0.08, 0xb3322a]]) {
      cabin.add(strut(V(X(1.95), 1.27, z), V(X(2.03), 1.27, z), 0.005, metal));
      const k = mesh(new THREE.SphereGeometry(0.016, 14, 10), std(c, 0.5, 0));
      k.position.set(X(2.04), 1.27, z);
      cabin.add(k);
    }
  }
  add("cabin", T("Cabine : sièges, tableau de bord, manches", "Cabin: seats, instrument panel, yokes"), cabin, "cabine");

  // ---------------------------------------------------------------- wing halves, struts, tanks
  const mirror = (g) => {
    g.scale.z = -1;
    return g;
  };
  const sides = [1, -1].map((s) => {
    const tag = s > 0 ? "r" : "l";
    const [m, f] = s > 0 ? [T("droit", "right"), T("droite", "right")] : [T("gauche", "left"), T("gauche", "left")];
    const g = new THREE.Group();
    root.add(g);
    const w = new THREE.Group();
    const l = (s0, s1, f0, f1, steps, n = 16) => w.add(mesh(loft(cessnaWing, s0, s1, f0, f1, { steps, n, ...uv }), wing));
    l(0, W1.half, 0, FLAP[2], 34);
    l(0, FLAP[0] - 0.01, FLAP[2], 1, 1);
    l(AIL[0], AIL[1], FLAP[2], AIL[2], 6);
    l(FLAP[1] + 0.01, AIL[0] - 0.01, FLAP[2], 1, 1);
    l(AIL[1] + 0.01, W1.half, FLAP[2], 1, 10);
    // stall strip, fuel cap, tie-down ring, position light, landing light (left wing)
    const cap = strut(cessnaWingPoint(1.35, 0.32, 1), cessnaWingPoint(1.35, 0.32, 1).add(V(0, 0.014, 0)), 0.05, metal, 0.045, 24);
    w.add(cap);
    const tip = cessnaWingPoint(W1.half - 0.03, 0.25);
    const pl = mesh(new THREE.SphereGeometry(0.035, 16, 10), lens(s > 0 ? 0x2fbf6a : 0xe0342c));
    pl.scale.set(1.6, 0.8, 0.8);
    pl.position.copy(tip);
    w.add(pl);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.005, 8, 20), metal);
    ring.position.copy(cessnaWingPoint(2.75, 0.33, -1)).add(V(0, -0.025, 0));
    w.add(ring);
    g.add(w);
    reg.add(`c-wing-${tag}`, T(`Aile haute ${f}`, `${f === "right" ? "Right" : "Left"} high wing`), w);
    // strut and its fairings
    const st = new THREE.Group();
    const [a, b] = [V(X(2.72), 0.86, 0.535), cessnaWingPoint(2.62, 0.33, -1)];
    const d = b.clone().sub(a);
    const rows = [0, 1].map((k) => Array.from({ length: 25 }, (_, j) => {
      const q = (j / 24) * Math.PI * 2;
      const cx = 0.062 * Math.cos(q) - (Math.cos(q) < 0 ? 0.03 * Math.cos(q) ** 2 : 0);
      return a.clone().addScaledVector(d, k).add(V(cx, 0, 0)).add(V(0, d.z, -d.y).normalize().multiplyScalar(0.018 * Math.sin(q) * (0.6 + 0.4 * Math.cos(q))));
    }));
    st.add(mesh(new Build().grid(rows, { weld: true, inside: (i) => a.clone().addScaledVector(d, i) }).geometry(), white));
    for (const [p, r] of [[a, 0.055], [b, 0.05]]) {
      const e = mesh(new THREE.SphereGeometry(r, 18, 12), white);
      e.scale.set(1.7, 0.8, 0.8);
      e.position.copy(p);
      st.add(e);
    }
    g.add(st);
    reg.add(`c-strut-${tag}`, T(`Hauban ${m}`, `${m === "right" ? "Right" : "Left"} wing strut`), st);
    // flap (slotted, dropped hinge) and aileron
    const te = (id, label, [s0, s1, f0], drop) => {
      const o = mesh(loft(cessnaWing, s0 + 0.01, s1 - 0.01, f0 + 0.004, 1, { steps: 8, ...uv }), beads);
      const [A0, B0] = [cessnaWing(s0), cessnaWing(s1)];
      const at = (q) => sectionPoint(q, f0 + 0.03, drop ? -1 : 1).addScaledVector(q.n, -drop * q.c);
      const A = at(A0);
      const p = hinged(o, A, at(B0));
      const sign = downSign(A, p.userData.axis, sectionPoint(A0, 1, 1));
      g.add(p);
      reg.add(`c-${id}-${tag}`, label, p, { group: "commandes" });
      return { pivot: p, sign };
    };
    const flap = te("flap", T(`Volet ${m} (à fente, 0 à 30°)`, `${m === "right" ? "Right" : "Left"} flap (slotted, 0 to 30°)`), FLAP, 0.12);
    const ail = te("aileron", T(`Aileron ${m} (Frise)`, `${m === "right" ? "Right" : "Left"} aileron (Frise)`), AIL, 0);
    if (s < 0) mirror(g);
    return { g, w, st, flap, ail };
  });
  // pitot tube and stall warning on the left wing, landing light in its leading edge
  const pit = new THREE.Group();
  {
    const p = cessnaWingPoint(2.95, 0.2, -1);
    p.z *= -1;
    pit.add(strut(p, p.clone().add(V(0.02, -0.12, 0)), 0.013, white), strut(p.clone().add(V(0.0, -0.125, 0)), p.clone().add(V(0.24, -0.125, 0)), 0.0105, metal, 0.008));
    const q = cessnaWingPoint(1.9, 0.003);
    q.z *= -1;
    pit.add(box(0.012, 0.02, 0.09, dark, q.x + 0.002, q.y - 0.02, q.z));
  }
  add("pitot", T("Sonde Pitot chauffée et avertisseur de décrochage", "Heated pitot tube and stall warning"), pit, "systemes");
  const ll = new THREE.Group();
  for (const s of [2.2, 2.42]) {
    const o = lathe([[0.075, -0.02], [0.07, 0.03], [0.02, 0.06]], dark, { segs: 24 });
    const p = cessnaWingPoint(s, 0.02);
    o.position.set(p.x + 0.004, p.y, -p.z);
    const le = mesh(new THREE.CircleGeometry(0.07, 24), lens(0xfff4d8));
    le.rotation.y = Math.PI / 2;
    le.position.set(p.x + 0.022, p.y, -p.z);
    ll.add(o, le);
  }
  add("landing-light", T("Phares d'atterrissage et de roulage", "Landing and taxi lights"), ll, "systemes");

  // ---------------------------------------------------------------- tail unit
  const di = V(0, 0, 1);
  const hs = tail(V(X(6.72), 1.47, 0), 1.16, 0.76, 1.73, 5 * DEG, 0.085, di, V(0, 1, 0));
  const stab = new THREE.Group();
  const EL = 0.58;
  const elev = [1, -1].map((s) => {
    const g = new THREE.Group();
    const o = { uvSpan: 5.6 };
    const fixed = mesh(loft(hs, 0, 1.73, 0, EL, { steps: 12, ...o }), wing);
    const e = new THREE.Group();
    const tab = s > 0 ? [0.2, 1.1] : null;
    if (tab) {
      e.add(mesh(loft(hs, 0.09, tab[0], EL + 0.005, 1, { steps: 1, ...o }), beads), mesh(loft(hs, tab[0], tab[1], EL + 0.005, 0.87, { steps: 4, ...o }), beads), mesh(loft(hs, tab[1], 1.73, EL + 0.005, 1, { steps: 8, ...o }), beads));
    } else e.add(mesh(loft(hs, 0.09, 1.73, EL + 0.005, 1, { steps: 10, ...o }), beads));
    const mid = (q, f) => sectionPoint(hs(q), f, 1).lerp(sectionPoint(hs(q), f, -1), 0.5);
    let tabP = null;
    if (tab) {
      tabP = hinged(mesh(loft(hs, tab[0] + 0.008, tab[1] - 0.008, 0.875, 1, { steps: 3, ...o }), accent), mid(tab[0], 0.875), mid(tab[1], 0.875));
      e.add(tabP);
    }
    const p = hinged(e, mid(0.09, EL + 0.02), mid(1.7, EL + 0.02));
    g.add(fixed, p);
    if (s < 0) mirror(g);
    stab.add(g);
    reg.add("c-stab", T("Plan horizontal fixe", "Horizontal stabiliser"), fixed);
    reg.add(`c-elevator-${s > 0 ? "r" : "l"}`, s > 0 ? T("Gouverne de profondeur droite", "Right elevator") : T("Gouverne de profondeur gauche", "Left elevator"), p, { group: "commandes" });
    if (tabP) reg.add("c-trim", T("Compensateur de profondeur (tab)", "Elevator trim tab"), tabP, { group: "commandes" });
    return { p, tab: tabP };
  });
  root.add(stab);
  const vs = tail(V(X(6.62), 1.52, 0), 1.42, 0.72, 1.2, 37 * DEG, 0.08, V(0, 1, 0), V(0, 0, 1));
  const fin = new THREE.Group();
  const RU = 0.6;
  fin.add(mesh(loft(vs, 0, 1.2, 0, RU, { steps: 14, uvSpan: 5.6 }), ink));
  const dorsal = (q) => ({ le: V(X(5.55 + 1.32 * (q / 0.36) ** 0.8), 1.62 + q, 0), c: 1.95 - 1.2 * (q / 0.36) ** 0.8, t: 0.035, n: V(0, 0, 1), chord: V(-1, 0, 0), camber: 0 });
  fin.add(mesh(loft(dorsal, 0, 0.36, 0, 1, { steps: 8 }), ink));
  add("fin", T("Dérive", "Fin"), fin);
  const rg = new THREE.Group();
  rg.add(mesh(loft(vs, 0.0, 1.2, RU + 0.006, 1, { steps: 14, uvSpan: 5.6 }), Object.assign(ink.clone(), { bumpMap: beads.bumpMap, bumpScale: 1.4 })));
  const low = (q) => ({ le: V(X(7.52), 1.32 + q, 0), c: 0.5 + 0.12 * q, t: 0.1, n: V(0, 0, 1), chord: V(-1, 0, 0), camber: 0 });
  rg.add(mesh(loft(low, 0, 0.2, 0, 1, { steps: 2 }), ink));
  const bl = mesh(new THREE.SphereGeometry(0.03, 14, 10), lens(0xffffff));
  bl.position.set(X(8.13), 1.6, 0);
  rg.add(bl);
  const mr = (q) => sectionPoint(vs(q), RU + 0.02, 1).lerp(sectionPoint(vs(q), RU + 0.02, -1), 0.5);
  const rudder = hinged(rg, mr(0), mr(1.15));
  add("rudder", T("Gouverne de direction", "Rudder"), rudder, "commandes");
  const beacon = new THREE.Group();
  beacon.add(strut(V(X(7.66), 2.7, 0), V(X(7.66), 2.76, 0), 0.03, dark), mesh(new THREE.SphereGeometry(0.034, 16, 10).translate(X(7.66), 2.775, 0), lens(0xe0342c)));
  add("beacon", T("Feu anticollision", "Beacon"), beacon, "systemes");

  // ---------------------------------------------------------------- cowling, engine, propeller
  const cowl = new THREE.Group();
  cowl.add(mesh(tubeOf(range(0.42, 1.468, 0.05)), skin), Object.assign(mesh(tubeOf(range(0.42, 1.468, 0.05), -0.012), std(0x6d7277, 0.6, 0.4, { side: THREE.BackSide })), { castShadow: false }));
  // nose bowl: rounded lip with two cooling inlets and the landing gear opening left dark
  const us = [0.42, 0.38, 0.35, 0.335, 0.33];
  const rows = us.map((u, i) => Array.from({ length: 97 }, (_, j) => {
    const th = -Math.PI / 2 + (j / 96) * Math.PI * 2;
    const p = cessnaPoint(0.42, th);
    const k = [1, 0.975, 0.93, 0.87, 0.36][i];
    return V(X(u), 1.21 + (p.y - 1.21) * k, p.z * k);
  }));
  cowl.add(mesh(new Build().grid(rows, { weld: true, inside: V(X(0.9), 1.2, 0), uv: (i, j) => [0.35 / LEN, j / 96] }).geometry(), white));
  const inletShape = new THREE.Shape();
  inletShape.absellipse(0, 0, 0.115, 0.075, 0, Math.PI * 2);
  for (const z of [0.255, -0.255]) {
    const hole = mesh(new THREE.ShapeGeometry(inletShape, 28), std(0x0d0f11, 0.95, 0), false);
    hole.rotation.y = Math.PI / 2;
    hole.position.set(X(0.3275), 1.27, z);
    const rim = tube(Array.from({ length: 28 }, (_, i) => V(X(0.329), 1.27 + 0.075 * Math.sin((i / 28) * Math.PI * 2), z + 0.115 * Math.cos((i / 28) * Math.PI * 2))), 0.009, white, { segs: 60, closed: true });
    cowl.add(hole, rim);
  }
  const low2 = mesh(new THREE.PlaneGeometry(0.3, 0.09), std(0x0d0f11, 0.95, 0), false);
  low2.rotation.y = Math.PI / 2;
  low2.position.set(X(0.3275), 1.015, 0);
  cowl.add(low2, tube([V(X(1.28), 0.74, 0.17), V(X(1.32), 0.66, 0.17), V(X(1.42), 0.6, 0.17)], 0.032, ENGINE_MAT.exhaust, { segs: 12, radial: 16 }));
  add("cowl", T("Capot moteur (entrées d'air de refroidissement)", "Engine cowling (cooling air inlets)"), cowl, "moteur");
  const eng = buildFlatFour({ cut: false });
  eng.root.position.set(X(0.83), C172.propY, 0);
  eng.root.scale.setScalar(0.98);
  root.add(eng.root);
  reg.add("c-engine", T("Moteur Lycoming IO-360 : 4 cylindres à plat, 180 ch à 2 700 tr/min", "Lycoming IO-360 engine: flat four, 180 hp at 2,700 rpm"), eng.root, { group: "moteur" });
  const mount = new THREE.Group();
  for (const [y, z] of [[0.17, 0.2], [0.17, -0.2], [-0.13, 0.2], [-0.13, -0.2]]) {
    mount.add(strut(V(X(1.46), 1.22 + y * 1.5, z * 1.35), V(X(1.13), 1.22 + y, z), 0.011, white), strut(V(X(1.46), 1.22 + y * 1.5, z * 1.35), V(X(1.13), 1.22 - y * 0.8, z), 0.009, white));
  }
  mount.add(box(0.012, 0.78, 0.94, metal, X(1.475), 1.17, 0));
  add("mount", T("Bâti moteur et cloison pare-feu", "Engine mount and firewall"), mount, "moteur");
  const batt = box(0.17, 0.2, 0.13, dark, X(1.37), 1.42, -0.3);
  add("battery", T("Batterie 24 V", "24 V battery"), batt, "systemes");

  const prop = new THREE.Group();
  prop.position.set(X(0.23), C172.propY, 0);
  const bg = bladeGeometry({ r0: 0.05, r1: C172.prop / 2, chord: (k) => 0.075 + 0.085 * Math.sin(Math.min(1, k * 1.12 + 0.05) * Math.PI * 0.72), twist: (k) => Math.atan(0.31 / (0.05 + 0.915 * k + 0.12)) + 0.02, thick: (k) => 0.42 - 0.32 * Math.min(1, k * 1.7), square: 0.05 });
  const bladeM = std(0x2b2e32, 0.45, 0.4);
  const blades = [0, Math.PI].map((a) => {
    const b = mesh(bg, bladeM);
    b.rotation.x = a;
    const tipB = mesh(bladeGeometry({ r0: 0.885, r1: C172.prop / 2 + 0.0006, chord: (k) => 0.112 - 0.006 * k, twist: (k) => Math.atan(0.31 / (1.005 + 0.08 * k)) + 0.02, thick: () => 0.112, square: 0.05, steps: 8 }), std(0xf0f1f2, 0.45, 0));
    b.add(tipB);
    prop.add(b);
    return b;
  });
  add("propeller", T("Hélice bipale à calage fixe (1,93 m)", "Two-blade fixed-pitch propeller (1.93 m)"), prop, "moteur");
  const spinner = lathe([[0.001, -0.24], [0.03, -0.228], [0.07, -0.19], [0.115, -0.12], [0.145, -0.02], [0.152, 0.06], [0.14, 0.062], [0.02, 0.062]], white, { segs: 40 });
  prop.add(spinner);
  reg.add("c-spinner", T("Cône d'hélice", "Spinner"), spinner, { group: "moteur" });
  // blurred disc at speed
  const [dc, dg] = canvas(256, 256);
  const gr = dg.createRadialGradient(128, 128, 10, 128, 128, 128);
  gr.addColorStop(0, "rgba(40,44,50,.5)");
  gr.addColorStop(0.9, "rgba(40,44,50,.16)");
  gr.addColorStop(0.925, "rgba(245,246,247,.3)");
  gr.addColorStop(0.99, "rgba(245,246,247,.22)");
  gr.addColorStop(1, "rgba(245,246,247,0)");
  dg.fillStyle = gr;
  dg.fillRect(0, 0, 256, 256);
  const blur = new THREE.Mesh(new THREE.CircleGeometry(C172.prop / 2, 64), new THREE.MeshBasicMaterial({ map: texture(dc), transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  blur.rotation.y = Math.PI / 2;
  blur.position.copy(prop.position);
  blur.visible = false;
  blur.userData.fx = true;
  root.add(blur);

  // ---------------------------------------------------------------- landing gear
  const WM = { tyre: rubber, rim: white, brake: metal, hole: dark, bolt: metal };
  const mains = [1, -1].map((s) => {
    const g = new THREE.Group();
    const r = 0.22;
    const hub = V(X(2.98), r - 0.008, 1.27);
    g.add(tube([V(X(2.92), 0.76, 0.42), V(X(2.92), 0.72, 0.56), V(X(2.95), 0.5, 0.9), V(X(2.98), 0.27, 1.17)], 0.036, white, { segs: 24, radial: 14 }));
    g.add(strut(hub.clone().add(V(0, 0.0, -0.12)), hub.clone().add(V(0, 0, 0.09)), 0.025, metal));
    const wl = wheel(r, 0.16, WM, { rim: 0.42, grooves: 3, bolts: 6 });
    wl.position.copy(hub);
    g.add(wl);
    const disc = lathe([[0.03, -0.004], [0.095, -0.004], [0.095, 0.004], [0.03, 0.004]], metal, { segs: 32 });
    disc.rotation.y = Math.PI / 2;
    disc.position.copy(hub).add(V(0, 0, -0.085));
    g.add(disc, box(0.05, 0.075, 0.045, dark, hub.x - 0.085, hub.y + 0.02, hub.z - 0.085), tube([V(X(2.9), 0.7, 0.55), V(X(2.92), 0.47, 0.88), V(X(3.02), 0.27, 1.15)], 0.006, dark));
    if (s < 0) mirror(g);
    add(`gear-${s > 0 ? "r" : "l"}`, s > 0 ? T("Train principal droit (lame tubulaire en acier)", "Right main gear (tubular steel spring)") : T("Train principal gauche (lame tubulaire en acier)", "Left main gear (tubular steel spring)"), g, "train");
    return g;
  });
  const nose = new THREE.Group();
  {
    const r = 0.185;
    const [x, y] = [X(1.28), r - 0.006];
    const top = V(X(1.4), 1.0, 0);
    const dir = V(x - top.x, 0.42 - top.y, 0);
    const at = (k) => top.clone().addScaledVector(dir, k);
    nose.add(strut(at(-0.1), at(0.55), 0.036, white), strut(at(0.5), at(0.93), 0.026, ENGINE_MAT.steel), strut(at(0.9), at(1.02), 0.038, white));
    for (const z of [0.085, -0.085]) nose.add(tube([at(0.98).add(V(0, 0, z * 0.35)), at(1.04).add(V(0.005, 0, z)), V(x + 0.005, 0.3, z), V(x, y, z)], 0.0155, white, { segs: 16, radial: 10 }));
    nose.add(strut(V(x, y, 0.1), V(x, y, -0.1), 0.013, metal));
    for (const [a, b] of [[at(0.52).add(V(-0.03, 0, 0)), V(at(0.74).x - 0.15, at(0.74).y, 0)], [V(at(0.74).x - 0.15, at(0.74).y, 0), at(0.95).add(V(-0.03, 0, 0))]]) for (const z of [0.022, -0.022]) nose.add(strut(a.clone().setZ(z), b.clone().setZ(z), 0.008, white));
    const wl = wheel(r, 0.13, WM, { rim: 0.4, grooves: 2, bolts: 6 });
    wl.position.set(x, y, 0);
    nose.add(wl);
    nose.add(strut(at(0.42).add(V(0, 0, 0.03)), at(0.42).add(V(-0.02, 0.0, 0.17)), 0.013, dark)); // shimmy damper
  }
  add("nose-gear", T("Train avant (oléopneumatique, orientable)", "Nose gear (air/oil strut, steerable)"), nose, "train");
  // steps, antennas, static port
  const fit = new THREE.Group();
  for (const s of [1, -1]) fit.add(tube([V(X(2.62), 0.72, 0.52 * s), V(X(2.63), 0.52, 0.62 * s), V(X(2.63), 0.51, 0.72 * s)], 0.011, white, { segs: 10 }));
  for (const [u, z] of [[3.05, 0.22], [3.45, -0.22]]) {
    const p = V(X(u), 2.29, z);
    fit.add(strut(p, p.clone().add(V(-0.09, 0.32, 0)), 0.011, white, 0.004));
  }
  for (const z of [0.03, -0.03]) fit.add(strut(V(X(7.75), 2.5, z), V(X(8.02), 2.55, z * 9), 0.006, white));
  add("antennas", T("Antennes VHF, VOR et marchepieds", "VHF and VOR antennas, steps"), fit, "systemes");
  const sp = cessnaPoint(1.62, Math.PI - thetaAt(1.62, 1.18), 0.002);
  const stat = strut(sp, sp.clone().add(V(0, 0, -0.004)), 0.018, metal, 0.018, 20);
  add("static", T("Prise statique (flanc gauche)", "Static port (left side)"), stat, "systemes");

  // ---------------------------------------------------------------- systems shown through the skin
  const sys = {};
  const layer = (id, color, build) => {
    const g = new THREE.Group();
    const m = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.35, roughness: 0.5 });
    build(g, m, (pts, r = 0.009) => g.add(tube(pts, r, m, { segs: 40, radial: 8 })));
    g.visible = false;
    g.traverse((o) => o.isMesh && ((o.castShadow = false), (o.userData.sys = `c172-${id}`)));
    root.add(g);
    sys[id] = g;
  };
  layer("fuel", 0xe0a021, (g, m, pipe) => {
    for (const s of [1, -1]) {
      const st = (q) => {
        const w = cessnaWing(q);
        return { ...w, t: w.t * 0.8 };
      };
      const t = mesh(loft(st, 0.85, 2.05, 0.1, 0.58, { steps: 4 }), Object.assign(m.clone(), { transparent: true, opacity: 0.55, depthWrite: false }));
      const h = new THREE.Group();
      h.add(t);
      if (s < 0) h.scale.z = -1;
      g.add(h);
      const p = cessnaWingPoint(0.9, 0.5, -0.4);
      pipe([V(p.x, p.y, s * p.z), V(X(3.35), 2.08, 0.5 * s), V(X(3.4), 1.5, 0.53 * s), V(X(3.2), 0.84, 0.4 * s), V(X(2.5), 0.8, 0.06 * s)]);
    }
    pipe([V(X(2.5), 0.8, 0), V(X(2.0), 0.8, 0), V(X(1.55), 0.82, 0.05), V(X(1.4), 0.9, 0.12), V(X(0.9), 0.95, 0.05)]);
    g.add(box(0.1, 0.06, 0.1, m, X(2.5), 0.8, 0), strut(V(X(1.4), 0.98, 0.14), V(X(1.4), 0.84, 0.14), 0.035, m));
  });
  layer("electrics", 0xd9534a, (g, m, pipe) => {
    pipe([V(X(1.37), 1.5, -0.3), V(X(1.5), 1.55, -0.38), V(X(1.85), 1.5, -0.4), V(X(1.92), 1.4, 0), V(X(1.92), 1.4, 0.4)]);
    pipe([V(X(0.55), 1.09, 0.14), V(X(0.9), 1.0, 0.36), V(X(1.4), 1.2, 0.4), V(X(1.92), 1.4, 0.4)]);
    for (const s of [1, -1]) {
      const p = cessnaWingPoint(5.4, 0.27);
      pipe([V(X(1.92), 1.5, 0.4 * s), V(X(2.0), 2.0, 0.53 * s), cessnaWingPoint(0.7, 0.2).setZ(0.7 * s), V(p.x, p.y, p.z * s)], 0.006);
    }
    pipe([V(X(1.92), 1.4, 0.4), V(X(3), 0.85, 0.45), V(X(4.8), 1.0, 0.3), V(X(7.4), 1.45, 0), V(X(7.66), 2.7, 0)], 0.006);
  });
  layer("pitot-static", 0x2f8fd8, (g, m, pipe) => {
    const p = cessnaWingPoint(2.95, 0.2);
    pipe([V(p.x + 0.2, p.y - 0.2, -p.z), V(p.x, p.y - 0.18, -p.z), V(p.x, p.y, -p.z), cessnaWingPoint(0.7, 0.22).setZ(-0.7), V(X(2.05), 1.95, -0.5), V(X(1.9), 1.6, -0.45), V(X(1.93), 1.58, -0.38)], 0.008);
    pipe([sp.clone(), V(X(1.75), 1.2, -0.45), V(X(1.9), 1.4, -0.3), V(X(1.93), 1.5, -0.2)], 0.008);
  });
  layer("controls", 0x35a56c, (g, m, pipe) => {
    for (const s of [1, -1]) {
      const a = cessnaWingPoint(3.9, 0.74);
      pipe([V(X(2.05), 1.32, 0.25 * s), V(X(2.0), 0.9, 0.3 * s), V(X(2.95), 0.88, 0.5 * s), V(X(3.1), 2.0, 0.53 * s), V(X(3.2), 2.14, 0.7 * s), V(a.x, a.y, a.z * s)], 0.005);
      pipe([V(X(1.72), 0.92, 0.2 * s), V(X(3), 0.83, 0.12 * s), V(X(5), 1.0, 0.08 * s), V(X(7.5), 1.36, 0.05 * s)], 0.005);
    }
    pipe([V(X(1.95), 1.3, 0.05), V(X(2.1), 0.92, 0.03), V(X(4), 0.9, 0.03), V(X(7.35), 1.42, 0.02)], 0.005);
    pipe([V(X(1.95), 1.24, -0.05), V(X(2.1), 0.94, -0.03), V(X(4), 0.92, -0.03), V(X(7.4), 1.48, 0.3), V(X(7.7), 1.48, 0.6)], 0.004);
  });

  // ---------------------------------------------------------------- propeller effects and forces
  const fx = buildEffects(root);

  // ---------------------------------------------------------------- state
  const S = { flaps: 0, aileron: 0, elevator: 0, rudder: 0, trim: 0, rpm: 0, cowl: 0, explode: 0 };
  const moves = [];
  const mv = (o, x, y, z) => o && moves.push({ o, base: o.position.clone(), off: V(x, y, z) });
  mv(cowl, 0.3, 0.95, 0);
  mv(prop, 1.5, 0, 0);
  mv(eng.root, 0.75, 0, 0);
  mv(mount, 0.35, 0, 0);
  mv(batt, 0.35, 0.3, -0.3);
  sides.forEach((q, i) => {
    const s = i ? -1 : 1;
    mv(q.g, 0, 0.75, 1.1 * s);
    mv(q.flap.pivot, -0.55, 0, 0);
    mv(q.ail.pivot, -0.55, 0, 0);
    mv(q.st, 0, -0.9, 0.3);
  });
  mv(win, 0, 0.0, 0);
  mv(pit, 0, 0.75, -1.1);
  mv(ll, 0.25, 0.75, -1.1);
  mv(stab, -1.1, 0, 0);
  mv(fin, -0.7, 0.75, 0);
  mv(rudder, -1.35, 0.75, 0);
  mv(beacon, -0.7, 0.95, 0);
  mains.forEach((g, i) => mv(g, 0, -0.0, (i ? -1 : 1) * 0.75));
  mv(nose, 0.55, -0.0, 0);
  mv(fit, 0, 0, 0);
  const apply = () => {
    sides.forEach((q, i) => {
      const s = i ? -1 : 1;
      q.flap.pivot.userData.set(q.flap.sign * S.flaps * 30 * DEG);
      const a = -s * S.aileron; // + = roll right: right aileron up
      q.ail.pivot.userData.set(q.ail.sign * (a > 0 ? a * 0.75 : a) * DEG); // differential: less down than up
    });
    elev.forEach((e) => e.p.userData.set(S.elevator * DEG));
    elev[0].tab.userData.set(S.trim * DEG);
    rudder.userData.set(S.rudder * DEG);
    const k = S.explode;
    for (const m of moves) m.o.position.copy(m.base).addScaledVector(m.off, k);
    if (!k) cowl.position.y = cowl.userData.y0 + S.cowl * 0.75;
    const fast = S.rpm > 0.35;
    blur.visible = fast && !k;
    blades.forEach((b) => (b.material.transparent = fast));
    bladeM.opacity = fast ? 0.35 : 1;
  };
  cowl.userData.y0 = cowl.position.y;
  // deflection signs: elevator + = nose up (trailing edge up), rudder + = to the right
  const eSign = -downSign(V(), elev[0].p.userData.axis, V(-1, 0, 0));
  const setE = elev.map((e) => e.p.userData.set);
  elev.forEach((e, i) => (e.p.userData.set = (r) => setE[i](eSign * r)));
  const setT = elev[0].tab.userData.set;
  elev[0].tab.userData.set = (r) => setT(eSign * r);
  apply();
  return {
    root,
    registry: reg,
    state: S,
    apply,
    sys,
    fx,
    prop,
    spin(dt) {
      prop.rotation.x += Math.min(S.rpm, 0.5) * 34 * dt;
      if (S.rpm > 0) eng.state.deg = (eng.state.deg + S.rpm * 700 * dt) % 720;
      fx.tick(dt, S);
    },
    views: {
      overview: { target: [-0.9, 1.25, 0], dir: [0.75, 0.3, 0.85], dist: 15.5 },
      front: { target: [0.6, 1.4, 0], dir: [1, 0.12, 0.3], dist: 13 },
      side: { target: [-1.35, 1.35, 0], dir: [0, 0.06, 1], dist: 16.5 },
      top: { target: [-1.3, 1, 0], dir: [0.02, 1, 0.01], dist: 20 },
      rear: { target: [-1.5, 1.4, 0], dir: [-1, 0.35, 0.55], dist: 15 },
      below: { target: [-1, 1.2, 0], dir: [0.55, 0.02, 0.8], dist: 13 },
      wing: { target: [-0.2, 2.1, 2.6], dir: [-0.5, 0.9, 0.9], dist: 9 },
      wingRear: { target: [-0.7, 2.0, 2.2], dir: [-1, 0.4, 0.5], dist: 9 },
      engine: { target: [1.75, 1.2, 0], dir: [0.75, 0.35, 0.9], dist: 4.6 },
      cockpit: { target: [0.25, 1.4, 0], dir: [0.35, 0.08, 1], dist: 5.2 },
      panel: { target: [0.7, 1.47, -0.1], dir: [-1, 0.2, -0.1], dist: 0.86 },
      tail: { target: [-4.7, 1.7, 0], dir: [-0.75, 0.4, 0.8], dist: 7 },
      gear: { target: [0.2, 0.4, 0.4], dir: [0.8, 0.12, 0.9], dist: 6 },
      prop: { target: [2.2, 1.25, 0], dir: [0.8, 0.15, 0.7], dist: 6.2 },
    },
  };
}

// slipstream, torque, asymmetric blade effect, gyroscopic precession, forces in flight
function buildEffects(root) {
  const px = X(0.23);
  const py = C172.propY;
  const layers = {};
  const mk = (id) => {
    const g = new THREE.Group();
    g.visible = false;
    g.traverse((o) => (o.userData.fx = true));
    root.add(g);
    return (layers[id] = g);
  };
  const basic = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, depthWrite: o === 1, side: THREE.DoubleSide });
  const arrow = (a, b, c, w = 0.035) => {
    const g = new THREE.Group();
    const d = b.clone().sub(a);
    const l = d.length();
    const m = basic(c);
    const h = Math.min(0.3 * l, w * 6);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(w, w, l - h, 14), m);
    s.position.y = (l - h) / 2;
    const t = new THREE.Mesh(new THREE.ConeGeometry(w * 2.4, h, 20), m);
    t.position.y = l - h / 2;
    g.add(s, t);
    g.position.copy(a);
    g.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    g.traverse((o) => (o.userData.fx = true));
    return g;
  };
  const arc = (r, a0, a1, x, c, w = 0.028) => {
    const g = new THREE.Group();
    const at = (a) => V(x, py + r * Math.cos(a), r * Math.sin(a)); // a: clockwise from the top, seen by the pilot
    const pts = Array.from({ length: 40 }, (_, i) => at(a0 + ((a1 - a0) * i) / 39));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, w, 10), basic(c)));
    const e = 0.02 * Math.sign(a1 - a0);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(w * 2.6, w * 7, 18), basic(c));
    tip.position.copy(at(a1 + e * 4));
    tip.quaternion.setFromUnitVectors(V(0, 1, 0), at(a1 + e).sub(at(a1)).normalize());
    g.add(tip);
    g.traverse((o) => (o.userData.fx = true));
    return g;
  };
  // helical slipstream striking the left side of the fin
  const slip = mk("slipstream");
  const N = 2;
  const helix = Array.from({ length: N }, (_, k) => Array.from({ length: 200 }, (_, i) => {
    const q = i / 199;
    const a = q * Math.PI * 2 * 2.55 + k * Math.PI;
    const r = 0.88 - 0.18 * q;
    return V(px - 0.1 - q * 5.55, py + 0.12 * q + r * Math.cos(a) * (1 - 0.12 * q), r * Math.sin(a));
  }));
  const ribbons = helix.map((pts) => {
    const c = new THREE.CatmullRomCurve3(pts);
    const t = new THREE.Mesh(new THREE.TubeGeometry(c, 260, 0.012, 6), basic(0x2f7fd0, 0.55));
    t.userData.fx = true;
    slip.add(t);
    return c;
  });
  const nB = 46;
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.032, 10, 8), basic(0x2f7fd0), nB * N);
  im.frustumCulled = false;
  im.userData.fx = true;
  slip.add(im);
  slip.add(arrow(V(X(7.3), 2.15, -1.25), V(X(7.35), 2.15, -0.2), 0xb3125f, 0.04), arrow(V(X(0.1), 2.35, 0), V(X(0.0), 2.35, -1.1), 0xb3125f, 0.035));
  // torque reaction: engine turns the propeller clockwise, the airframe tends to roll left
  const tq = mk("torque");
  tq.add(arc(1.12, 0.35, 2.1, px + 0.05, 0x1f62c4), arc(1.5, -0.35, -1.75, X(2.3), 0xb3125f, 0.034));
  tq.add(arrow(V(X(2.98), 1.0, -1.27), V(X(2.98), 0.25, -1.27), 0xc07a00, 0.04));
  // asymmetric blade effect: the down-going blade (right) pulls more
  const pf = mk("pfactor");
  pf.add(arrow(V(px + 0.05, py, 0.66), V(px + 1.35, py, 0.66), 0x1f62c4, 0.045), arrow(V(px + 0.05, py, -0.66), V(px + 0.62, py, -0.66), 0x1f62c4, 0.045), arrow(V(X(0.1), 2.35, 0), V(X(0.0), 2.35, -1.1), 0xb3125f, 0.035));
  // gyroscopic precession: force applied on the disc, response 90° later in the direction of rotation
  const gy = mk("gyro");
  gy.add(arc(1.12, 0.35, 2.1, px + 0.05, 0x1f62c4), arrow(V(px - 0.95, py + 0.93, 0), V(px - 0.06, py + 0.93, 0), 0xc07a00, 0.045), arrow(V(px - 0.95, py, 0.93), V(px - 0.06, py, 0.93), 0xb3125f, 0.045), arrow(V(X(0.1), 2.35, 0), V(X(0.0), 2.35, -1.1), 0xb3125f, 0.035));
  // forces: lift, weight, thrust, drag, tail download
  const fo = mk("forces");
  fo.add(arrow(V(0.02, 2.35, 0), V(0.02, 4.1, 0), 0x1f62c4, 0.05), arrow(V(0.1, 1.3, 0), V(0.1, -0.3, 0), 0xc07a00, 0.05), arrow(V(px + 0.3, py, 0), V(px + 1.5, py, 0), 0xb3125f, 0.05), arrow(V(X(8.4), 1.6, 0), V(X(9.6), 1.6, 0), 0x1c8a5a, 0.05), arrow(V(X(7.2), 1.45, 0.0), V(X(7.2), 0.85, 0), 0x1f62c4, 0.04));
  const d = new THREE.Object3D();
  let u = 0;
  return {
    layers,
    show(ids = []) {
      for (const [id, g] of Object.entries(layers)) g.visible = ids.includes(id);
    },
    tick(dt, S) {
      if (!slip.visible) return;
      u = (u + dt * 0.22 * (0.4 + S.rpm)) % 1;
      for (let k = 0; k < N; k++)
        for (let i = 0; i < nB; i++) {
          d.position.copy(ribbons[k].getPointAt((i / nB + u) % 1));
          d.updateMatrix();
          im.setMatrixAt(k * nB + i, d.matrix);
        }
      im.instanceMatrix.needsUpdate = true;
    },
  };
}
