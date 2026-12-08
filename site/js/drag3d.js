// 3D airflow overlays for the drag topics (Principles of Flight), drawn on the aircraft model:
//   flow-friction     boundary layer along the fuselage and the wing upper surface
//   flow-form         separated wakes behind the extended landing gear
//   flow-interference horseshoe vortices and corner separation at the wing roots
//   flow-wave         supersonic pocket and shock on the wing upper surface
// (induced drag uses the existing "vortex" layer). Each overlay is a set of tracer points
// running along precomputed paths; heights are exaggerated so that they can be seen.
import * as THREE from "three";
import { t as tl } from "./i18n.js";
import { wingPoint, fuselagePoint } from "./a350.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const COL = {
  lam: new THREE.Color(0x4cc2ff),
  turb: new THREE.Color(0xffa94d),
  hot: new THREE.Color(0xffb648),
  cool: new THREE.Color(0x8fd8ff),
  white: new THREE.Color(0xe8f6ff),
  red: new THREE.Color(0xff6b6b),
};

function label(text, color, pos, scale = 7) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 80;
  const x = c.getContext("2d");
  x.font = "600 40px system-ui, sans-serif";
  x.textAlign = "center";
  x.lineWidth = 8;
  x.strokeStyle = "rgba(10,14,20,.85)";
  x.strokeText(text, 256, 54);
  x.fillStyle = "#" + new THREE.Color(color).getHexString();
  x.fillText(text, 256, 54);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true }));
  sp.scale.set(scale, scale * 0.156, 1);
  sp.position.copy(pos);
  sp.renderOrder = 14;
  return sp;
}

// A family of tracer streams. Each stream: { curve, n, speed (curve lengths per second),
// color(u) → THREE.Color, jitter(u) → amplitude (m), size }.
function tracers(group, streams, { size = 0.32, lines = 0.12, depthTest = true } = {}) {
  const total = streams.reduce((a, s) => a + s.n, 0);
  const pos = new Float32Array(total * 3);
  const col = new Float32Array(total * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false, depthTest, sizeAttenuation: true }));
  pts.frustumCulled = false;
  pts.renderOrder = 13;
  group.add(pts);
  if (lines)
    for (const s of streams) {
      const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(s.curve.getSpacedPoints(120)), new THREE.LineBasicMaterial({ color: 0x8fd8ff, transparent: true, opacity: lines, depthWrite: false }));
      l.renderOrder = 12;
      group.add(l);
    }
  const phase = Array.from({ length: total }, () => [Math.random() * 6.28, Math.random() * 6.28, 3 + Math.random() * 5]);
  const p = new THREE.Vector3();
  return (t) => {
    let k = 0;
    for (const s of streams) {
      for (let i = 0; i < s.n; i++, k++) {
        const u = (i / s.n + t * s.speed + (s.offset ?? 0)) % 1;
        s.curve.getPointAt(u, p);
        const a = s.jitter ? s.jitter(u) : 0;
        if (a) {
          const [f1, f2, w] = phase[k];
          p.x += a * 0.5 * Math.sin(t * w + f1);
          p.y += a * Math.sin(t * w * 1.3 + f2);
          p.z += a * Math.cos(t * w * 0.9 + f1 + f2);
        }
        pos[k * 3] = p.x;
        pos[k * 3 + 1] = p.y;
        pos[k * 3 + 2] = p.z;
        const c = s.color(u);
        col[k * 3] = c.r;
        col[k * 3 + 1] = c.g;
        col[k * 3 + 2] = c.b;
      }
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
  };
}

const curve = (pts) => new THREE.CatmullRomCurve3(pts, false, "centripetal");
const chordAt = (s) => wingPoint(s, 0, 0).distanceTo(wingPoint(s, 1, 0));
const sides = [1, -1];
const mz = (p, s) => V(p.x, p.y, p.z * s);

// ---------- skin friction: boundary layer thickening along the fuselage and the wing
function friction() {
  const g = new THREE.Group();
  const streams = [];
  const L = 64;
  const uTr = 9; // fuselage transition, metres from the nose (exaggerated laminar run)
  const delta = (u) => 0.05 + 0.95 * Math.max(0, (u - 1) / L) ** 0.8;
  for (const th of [90, 55, 20, -20].map((d) => (d * Math.PI) / 180))
    for (const [eta, sp] of [
      [0.15, 0.028],
      [0.5, 0.045],
      [1.05, 0.06],
    ]) {
      const pts = [];
      for (let u = 1.5; u <= 63; u += 1.5) pts.push(fuselagePoint(u, th, delta(u) * eta));
      streams.push({
        curve: curve(pts),
        n: 26,
        speed: sp,
        color: (k) => (1.5 + k * 61.5 < uTr ? COL.lam : COL.turb.clone().lerp(COL.white, eta > 1 ? 0.5 : 0)),
        jitter: (k) => (1.5 + k * 61.5 < uTr ? 0 : delta(1.5 + k * 61.5) * 0.22 * (1.1 - eta * 0.5)),
      });
    }
  // wing upper surface, chordwise, both wings
  for (const sd of sides)
    for (const s of [6, 12, 18, 24])
      for (const [eta, sp] of [
        [0.2, 0.09],
        [0.9, 0.16],
      ]) {
        const c = chordAt(s);
        const pts = [];
        for (let f = 0; f <= 1.2001; f += 0.1) {
          const ff = Math.min(f, 1);
          const p = wingPoint(s, ff, 1);
          if (f > 1) p.x -= (f - 1) * c;
          p.y += (0.03 + 0.3 * f ** 0.8) * eta;
          pts.push(mz(p, sd));
        }
        streams.push({
          curve: curve(pts),
          n: 14,
          speed: sp,
          color: (k) => (k * 1.2 < 0.12 ? COL.lam : COL.turb),
          jitter: (k) => (k * 1.2 < 0.12 ? 0 : 0.05 + 0.06 * k),
        });
      }
  const tick = tracers(g, streams, { size: 0.55, lines: 0.18 });
  g.add(label(tl("laminaire", "laminar"), 0x4cc2ff, fuselagePoint(5, Math.PI / 2, 1.8), 6));
  g.add(label(tl("couche limite turbulente", "turbulent boundary layer"), 0xffa94d, fuselagePoint(40, Math.PI / 2, 2.6), 9));
  return { g, tick };
}

// ---------- form drag: separated wakes behind the extended gear
function form() {
  const g = new THREE.Group();
  const streams = [];
  const gears = [
    { x: -34.6, z: 5.3, y0: -2.4, y1: -5.2, w: 1.5 },
    { x: -34.6, z: -5.3, y0: -2.4, y1: -5.2, w: 1.5 },
    { x: -5.8, z: 0, y0: -2.8, y1: -5.3, w: 0.9 },
  ];
  for (const G of gears) {
    // stagnation (high pressure) ahead, low-pressure wake behind
    const hp = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), new THREE.MeshBasicMaterial({ color: 0xff6b6b, transparent: true, opacity: 0.28, depthWrite: false }));
    hp.scale.set(0.35, (G.y0 - G.y1) / 2 + 0.2, G.w * 0.7);
    hp.position.set(G.x + 0.9, (G.y0 + G.y1) / 2, G.z);
    g.add(hp);
    const lp = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), new THREE.MeshBasicMaterial({ color: 0x4cc2ff, transparent: true, opacity: 0.16, depthWrite: false }));
    lp.scale.set(4, (G.y0 - G.y1) / 2 + 0.3, G.w * 1.1);
    lp.position.set(G.x - 4, (G.y0 + G.y1) / 2, G.z);
    g.add(lp);
    for (let j = 0; j < 7; j++) {
      const y = G.y0 + ((G.y1 - G.y0) * (j + 0.5)) / 7;
      for (const sgn of [1, -1]) {
        // incoming stream deflected round the obstacle, then a meandering (Kármán-like) wake
        const pts = [];
        for (let k = -0.3; k <= 1.0001; k += 0.025) {
          const x = G.x + 2 - k * 26;
          let z = G.z;
          if (k < 0) z += sgn * G.w * 0.7 * (1 - Math.min(1, (-k / 0.3) ** 2) * 0.8);
          else z += sgn * G.w * 0.55 * (1 - Math.exp(-k * 18)) + (0.3 + 2.2 * k) * Math.sin(k * 26 + j * 0.9 + (sgn > 0 ? 0 : Math.PI));
          pts.push(V(x, y + 0.25 * k * Math.sin(k * 19 + j), z));
        }
        streams.push({
          curve: curve(pts),
          n: 14,
          speed: 0.06 + 0.01 * (j % 3),
          offset: j * 0.13,
          color: (u) => (u < 0.24 ? COL.cool : COL.turb.clone().lerp(COL.white, (u - 0.24) * 0.6)),
          jitter: (u) => (u < 0.24 ? 0 : 0.08 + 0.5 * (u - 0.24)),
        });
      }
    }
  }
  const tick = tracers(g, streams, { size: 0.3, lines: 0 });
  g.add(label(tl("sillage décollé (basse pression)", "separated wake (low pressure)"), 0xffa94d, V(-40, -1.6, 6.8), 3.5));
  g.add(label(tl("surpression", "high pressure"), 0xff6b6b, V(-33, -1.9, 6.8), 2.4));
  return { g, tick };
}

// ---------- interference: horseshoe vortex round the wing root and corner separation
function interference() {
  const g = new THREE.Group();
  const streams = [];
  const sRoot = 3.05;
  for (const sd of sides) {
    for (const up of [1, -1]) {
      // vortex axis: ahead of the leading edge, then along the root junction, then downstream
      const axis = [];
      const le = wingPoint(sRoot, 0, 0);
      axis.push(V(le.x + 2.6, le.y, le.z + 0.9));
      axis.push(V(le.x + 1.0, le.y + up * 0.45, le.z + 0.9));
      for (let f = 0.05; f <= 1.0001; f += 0.08) {
        const p = wingPoint(sRoot, f, up);
        axis.push(V(p.x, p.y + up * 0.5, p.z + 0.9));
      }
      const te = wingPoint(sRoot, 1, up);
      for (let k = 1; k <= 4; k++) axis.push(V(te.x - k * 3, te.y + up * (0.5 + 0.1 * k), te.z + 0.9 + 0.12 * k));
      const ax = curve(axis);
      // helix round the axis
      const N = 420;
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const c = ax.getPointAt(u);
        const tg = ax.getTangentAt(u);
        const n1 = V(0, 1, 0).cross(tg).normalize();
        const n2 = tg.clone().cross(n1).normalize();
        const r = 0.2 + 0.4 * Math.min(1, u * 4) + 0.35 * u;
        const a = u * Math.PI * 2 * 16 * up;
        pts.push(c.clone().addScaledVector(n1, r * Math.cos(a)).addScaledVector(n2, r * Math.sin(a)));
      }
      streams.push({ curve: curve(pts), n: 90, speed: 0.05, color: (u) => COL.hot.clone().lerp(COL.white, 0.3 * Math.sin(u * 60) ** 2), offset: up > 0 ? 0 : 0.5, mirror: sd });
    }
    // corner separation behind the trailing-edge root
    const te = wingPoint(sRoot, 1, 0);
    for (let j = 0; j < 8; j++) {
      const pts = [];
      for (let k = 0; k <= 1.0001; k += 0.05) pts.push(V(te.x + 1.5 - k * 14, te.y + 0.4 * Math.sin(k * 9 + j) * k + (j - 4) * 0.12, te.z + 0.9 + 1.4 * k + 0.4 * Math.sin(k * 13 + j * 2) * k));
      streams.push({ curve: curve(pts), n: 10, speed: 0.07, offset: j * 0.11, color: () => COL.turb, jitter: (u) => 0.1 + 0.45 * u, mirror: sd });
    }
  }
  for (const s of streams)
    if (s.mirror < 0) {
      const p = s.curve.points.map((q) => mz(q, -1));
      s.curve = curve(p);
    }
  const tick = tracers(g, streams, { size: 0.42, lines: 0, depthTest: false });
  g.add(label(tl("tourbillon en fer à cheval", "horseshoe vortex"), 0xffb648, V(wingPoint(sRoot, 0, 0).x + 2, 0.6, 4.5), 6));
  g.add(label(tl("décollement de coin", "corner separation"), 0xffa94d, V(wingPoint(sRoot, 1, 0).x - 5, 0.2, 6), 6));
  return { g, tick };
}

// ---------- wave drag: supersonic pocket and shock on the upper surface
function wave() {
  const g = new THREE.Group();
  const shockF = (s) => 0.5 + 0.12 * ((s - 3) / 27);
  const S0 = 3.5;
  const S1 = 29.5;
  const ns = 22;
  const nf = 12;
  const pockets = [];
  const shocks = [];
  for (const sd of sides) {
    // pocket: a translucent cap over the upper surface from 8 % chord to the shock
    const pos = [];
    const idx = [];
    for (let i = 0; i <= ns; i++) {
      const s = S0 + ((S1 - S0) * i) / ns;
      const c = chordAt(s);
      const fs = shockF(s);
      for (let j = 0; j <= nf; j++) {
        const f = 0.06 + ((fs - 0.06) * j) / nf;
        const p = wingPoint(s, f, 1);
        const h = 0.16 * c * Math.sin((Math.PI * j) / nf / 1.15) ** 0.8 * (1 - 0.4 * ((s - S0) / (S1 - S0)));
        pos.push(p.x, p.y + 0.03 + h, p.z * sd);
      }
    }
    for (let i = 0; i < ns; i++)
      for (let j = 0; j < nf; j++) {
        const a = i * (nf + 1) + j;
        idx.push(a, a + 1, a + nf + 1, a + 1, a + nf + 2, a + nf + 1);
      }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    pg.setIndex(idx);
    pg.computeVertexNormals();
    const pm = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ color: 0xffb648, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }));
    pm.renderOrder = 11;
    g.add(pm);
    pockets.push(pm);
    // shock: vertical ribbon at the aft end of the pocket
    const sp = [];
    const si = [];
    for (let i = 0; i <= ns; i++) {
      const s = S0 + ((S1 - S0) * i) / ns;
      const c = chordAt(s);
      const p = wingPoint(s, shockF(s), 1);
      const h = 0.16 * c * (1 - 0.4 * ((s - S0) / (S1 - S0))) * 1.05;
      sp.push(p.x, p.y, p.z * sd, p.x + 0.15, p.y + h + 0.05, p.z * sd);
      if (i < ns) si.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
    sg.setIndex(si);
    const sm = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ color: 0xfff0d2, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false }));
    sm.renderOrder = 12;
    g.add(sm);
    shocks.push(sm);
  }
  // chordwise tracers: amber (supersonic) over the pocket, blue (subsonic) behind the shock
  const streams = [];
  for (const sd of sides)
    for (const s of [6, 10, 14, 18, 22, 26]) {
      const c = chordAt(s);
      const fs = shockF(s);
      const pts = [];
      for (let f = -0.15; f <= 1.25; f += 0.05) {
        const ff = clampF(f);
        const p = wingPoint(s, ff, 1);
        if (f < 0) p.x += -f * c;
        if (f > 1) p.x -= (f - 1) * c;
        const h = f > 0.06 && f < fs ? 0.09 * c * Math.sin((Math.PI * (f - 0.06)) / (fs - 0.06) / 1.15) : 0;
        p.y += 0.06 + h;
        pts.push(mz(p, sd));
      }
      const cu = curve(pts);
      // the tracer moves fast over the pocket and slows down abruptly behind the shock
      const uS = (fs + 0.15) / 1.4;
      streams.push({
        curve: { getPointAt: (u, out) => cu.getPointAt(warp(u, uS), out), getSpacedPoints: (n) => cu.getSpacedPoints(n) },
        n: 16,
        speed: 0.12,
        color: (u) => {
          const w = warp(u, uS);
          return w > 0.12 && w < uS ? COL.hot : w >= uS && w < uS + 0.08 ? COL.white : COL.lam;
        },
        jitter: (u) => (warp(u, uS) > uS && warp(u, uS) < uS + 0.25 ? 0.04 : 0),
      });
    }
  const tick0 = tracers(g, streams, { size: 0.5, lines: 0.1 });
  g.add(label(tl("onde de choc", "shock wave"), 0xfff0d2, wingPoint(16, shockF(16), 1).add(V(0, 2.4, 0)), 8));
  g.add(label(tl("poche supersonique", "supersonic pocket"), 0xffb648, wingPoint(9, 0.25, 1).add(V(0, 2.4, 0)), 9));
  const tick = (t) => {
    tick0(t);
    const o = 0.55 + 0.3 * Math.sin(t * 9) * Math.sin(t * 2.3);
    for (const m of shocks) {
      m.material.opacity = o;
      m.position.x = 0.08 * Math.sin(t * 13);
    }
    for (const m of pockets) m.material.opacity = 0.28 + 0.08 * Math.sin(t * 3);
  };
  return { g, tick };
}
const clampF = (f) => Math.max(0, Math.min(1, f));
// time warp: covers [0, uS] in 40 % of the cycle (fast), the rest in 60 % (slow)
function warp(u, uS) {
  const a = 0.4;
  return u < a ? (u / a) * uS : uS + ((u - a) / (1 - a)) * (1 - uS);
}

export function buildDragFlows(viewer) {
  const all = { "flow-friction": friction(), "flow-form": form(), "flow-interference": interference(), "flow-wave": wave() };
  for (const [id, { g }] of Object.entries(all)) viewer.addLayer(id, g);
  let t = 0;
  viewer.tickers.push((dt) => {
    t += dt;
    for (const { g, tick } of Object.values(all)) if (g.visible) tick(t);
  });
}
