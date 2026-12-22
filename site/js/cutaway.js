// Cut-away equipment models. Every item is sliced through its middle: the half facing +z is
// removed and the cut faces are hatched, so the internal parts can be seen working. Each
// builder returns { group, anim(k, t) } with k ∈ [0, 1] (closed → open, stopped → running)
// and t the time in seconds. Moving parts follow a single parameter so the mechanism stays
// consistent (pistons follow the swashplate, the nut follows the screw, the gears mesh).
// Static parts are merged per material to keep the draw-call count low.
import * as THREE from "three";
import { compMat } from "./components3d.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

// ------------------------------------------------------------ materials
const cache = new Map();
const once = (key, make) => cache.get(key) ?? cache.set(key, make()).get(key);
let hatch = null;
const hatchTex = () => {
  if (hatch || typeof document === "undefined") return hatch;
  const cv = document.createElement("canvas");
  cv.width = cv.height = 64;
  const g = cv.getContext("2d");
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, 64, 64);
  g.strokeStyle = "rgba(0,0,0,0.5)";
  g.lineWidth = 7;
  for (let i = -64; i <= 128; i += 22) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i + 64, 64);
    g.stroke();
  }
  hatch = new THREE.CanvasTexture(cv);
  hatch.wrapS = hatch.wrapT = THREE.RepeatWrapping;
  hatch.repeat.set(28, 28);
  hatch.colorSpace = THREE.SRGBColorSpace;
  return hatch;
};
const M = {
  body: (c) => compMat(c, "body"),
  dark: (c) => compMat(c, "dark"),
  lit: (c) => compMat(c, "lit"),
  metal: (c) => compMat(c, "metal"),
  cut: (c) =>
    once("cut" + c, () => {
      const col = new THREE.Color(c).lerp(new THREE.Color(0xffffff), 0.5);
      return new THREE.MeshStandardMaterial({ color: col, map: hatchTex(), emissive: col.clone().multiplyScalar(0.18), roughness: 0.75, metalness: 0.05, side: THREE.DoubleSide });
    }),
  std: (hex, rough = 0.45, metal = 0.3, emis = 0.12) =>
    once(`std${hex}|${rough}|${metal}|${emis}`, () => {
      const col = new THREE.Color(hex);
      return new THREE.MeshStandardMaterial({ color: col, emissive: col.clone().multiplyScalar(emis), roughness: rough, metalness: metal, side: THREE.DoubleSide });
    }),
  fluid: (hex, op = 0.34) =>
    once(`fl${hex}|${op}`, () => {
      const col = new THREE.Color(hex);
      return new THREE.MeshStandardMaterial({ color: col, emissive: col.clone().multiplyScalar(0.45), transparent: true, opacity: op, depthWrite: false, roughness: 0.2, side: THREE.DoubleSide });
    }),
  glow: (hex, op = 1) => once(`gl${hex}|${op}`, () => new THREE.MeshBasicMaterial({ color: hex, transparent: op < 1, opacity: op, depthWrite: op >= 1 })),
  glass: () => once("glass", () => new THREE.MeshStandardMaterial({ color: 0xcfe6ff, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide })),
};
const COPPER = 0xc8743a;
const STEEL = 0xaab2bc;
const PCB = 0x1f6b3a;
const CHIP = 0x1b1d22;
const CERAMIC = 0xe9e4da;
const RUBBER = 0x24262b;
const ORANGE = 0xf26b1d;
const HOT = 0xff5a3c;
const COLD = 0x4fb4ff;
// fluid colour per system layer
const MEDIUM = { hydraulique: 0x46e07a, commandes: 0x46e07a, train: 0x46e07a, carburant: 0xf2b134, pneumatique: 0xff8a50, antigivrage: 0xff8a50, incendie: 0xf4f4f4, oxygene: 0x8ff3ff, electrique: 0xffe066, moteur: 0xd9a441, sondes: 0xaee0ff, feux: 0xfff3c4 };
const medium = (x) => MEDIUM[x.layer] ?? 0xffffff;

// ------------------------------------------------------------ geometry helpers
const mesh = (geo, mat) => new THREE.Mesh(geo, mat);
const at = (o, x = 0, y = 0, z = 0) => (o.position.set(x, y, z), o);
const cylY = (r1, r2, h, mat, seg = 24, open = false) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg, 1, open), mat);
const cylX = (r1, r2, h, mat, seg = 24, open = false) => {
  const m = cylY(r1, r2, h, mat, seg, open);
  m.rotation.z = Math.PI / 2;
  return m;
};
const cylZ = (r1, r2, h, mat, seg = 24, open = false) => {
  const m = cylY(r1, r2, h, mat, seg, open);
  m.rotation.x = Math.PI / 2;
  return m;
};
const box = (w, h, d, mat) => mesh(new THREE.BoxGeometry(w, h, d), mat);
const ball = (r, mat, seg = 12) => mesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg >> 1)), mat);
// Back half (z ≤ 0) of a closed profile [[r, y], …] turned about the y axis, with hatched caps
// on the cut plane. full = true turns the whole revolution (moving or internal parts).
function lathe(profile, mat, cutMat, { segs = 32, full = false } = {}) {
  const pts = profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-4), y));
  const g = new THREE.Group();
  g.add(mesh(new THREE.LatheGeometry([...pts, pts[0]], segs, full ? 0 : Math.PI / 2, full ? TAU : Math.PI), mat));
  if (!full && cutMat) {
    const shape = new THREE.Shape(profile.map(([r, y]) => new THREE.Vector2(r, y)));
    const geo = new THREE.ShapeGeometry(shape);
    const a = mesh(geo, cutMat);
    const b = mesh(geo, cutMat);
    b.scale.x = -1;
    g.add(a, b);
  }
  return g;
}
// turns a y-axis part so that its axis lies along x (the cut plane z = 0 is kept)
const toX = (o) => {
  const w = new THREE.Group();
  o.rotation.z = -Math.PI / 2;
  w.add(o);
  return w;
};
// tube wall profile with optional flanges, along y, centred on 0
const tubeProfile = (rin, rout, len, { flange = 0, ft = 0.025 } = {}) =>
  flange
    ? [[rin, -len / 2], [flange, -len / 2], [flange, -len / 2 + ft], [rout, -len / 2 + ft], [rout, len / 2 - ft], [flange, len / 2 - ft], [flange, len / 2], [rin, len / 2]]
    : [[rin, -len / 2], [rout, -len / 2], [rout, len / 2], [rin, len / 2]];
// shell of a box cut at z = 0: back wall, four side walls and hatched wall sections
function halfCase(w, h, d, t, mat, cutMat) {
  const g = new THREE.Group();
  const hd = d / 2;
  g.add(at(box(w, h, t, mat), 0, 0, -hd + t / 2));
  g.add(at(box(w, t, hd, mat), 0, h / 2 - t / 2, -hd / 2));
  g.add(at(box(w, t, hd, mat), 0, -h / 2 + t / 2, -hd / 2));
  g.add(at(box(t, h, hd, mat), w / 2 - t / 2, 0, -hd / 2));
  g.add(at(box(t, h, hd, mat), -w / 2 + t / 2, 0, -hd / 2));
  const e = 0.002;
  g.add(at(box(w, t, e, cutMat), 0, h / 2 - t / 2, 0));
  g.add(at(box(w, t, e, cutMat), 0, -h / 2 + t / 2, 0));
  g.add(at(box(t, h, e, cutMat), w / 2 - t / 2, 0, 0));
  g.add(at(box(t, h, e, cutMat), -w / 2 + t / 2, 0, 0));
  return g;
}
// hexagon bolt heads on the back half of a circle (lathe frame, axis y)
function bolts(g, n, R, y, mat, s = 0.012) {
  for (let i = 0; i < n; i++) {
    const a = Math.PI / 2 + (i + 0.5) * (Math.PI / n);
    const b = cylY(s, s, s * 0.8, mat, 6);
    b.position.set(Math.sin(a) * R, y, Math.cos(a) * R);
    g.add(b);
  }
}
class Helix extends THREE.Curve {
  constructor(r, len, turns, phase = 0) {
    super();
    Object.assign(this, { r, len, turns, phase });
  }
  getPoint(t, target = new THREE.Vector3()) {
    const a = this.phase + t * this.turns * TAU;
    return target.set(this.r * Math.cos(a), t * this.len, this.r * Math.sin(a));
  }
}
// coil spring along y from 0 to len
const spring = (r, wire, turns, len, mat) => mesh(new THREE.TubeGeometry(new Helix(r, len, turns), Math.round(turns * 18), wire, 6, false), mat);
// spur gear in the xy plane (axis z), centred on z = 0
function gear(r, teeth, thick, mat, hole = 0.25) {
  const s = new THREE.Shape();
  const n = teeth * 4;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * TAU;
    const rr = i % 4 === 1 || i % 4 === 2 ? r : r * 0.86;
    i ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  const h = new THREE.Path();
  h.absarc(0, 0, r * hole, 0, TAU, true);
  s.holes.push(h);
  const geo = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 6 });
  geo.translate(0, 0, -thick / 2);
  return mesh(geo, mat);
}
// a ring of blades around the x axis (fan, compressor or turbine stage)
function bladeRing(n, rIn, rOut, chord, twist, mat, thick = 0.006) {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const arm = new THREE.Group();
    arm.rotation.x = (i / n) * TAU;
    const b = box(chord, rOut - rIn, thick, mat);
    b.position.y = (rIn + rOut) / 2;
    b.rotation.y = twist;
    arm.add(b);
    g.add(arm);
  }
  return g;
}
// connector with a cable stub
function connector(g, x, y, z, mat, dark, axis = "y") {
  const c = axis === "y" ? cylY(0.03, 0.03, 0.05, mat, 12) : cylX(0.03, 0.03, 0.05, mat, 12);
  const n = axis === "y" ? cylY(0.034, 0.034, 0.012, dark, 6) : cylX(0.034, 0.034, 0.012, dark, 6);
  g.add(at(c, x, y, z), at(n, x + (axis === "x" ? 0.02 : 0), y + (axis === "y" ? 0.02 : 0), z));
}
// merge the static meshes of a group per material
function concat(geos) {
  const out = new THREE.BufferGeometry();
  for (const [name, size] of [["position", 3], ["normal", 3], ["uv", 2]]) {
    let total = 0;
    for (const g of geos) total += g.getAttribute("position").count;
    const arr = new Float32Array(total * size);
    let o = 0;
    for (const g of geos) {
      const a = g.getAttribute(name);
      const cnt = g.getAttribute("position").count;
      if (a) arr.set(a.array.subarray(0, cnt * size), o);
      o += cnt * size;
    }
    out.setAttribute(name, new THREE.BufferAttribute(arr, size));
  }
  return out;
}
function bake(S) {
  S.updateMatrixWorld(true);
  const inv = S.matrixWorld.clone().invert();
  const byMat = new Map();
  S.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh) return;
    const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld);
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    if (!g.getAttribute("normal")) g.computeVertexNormals();
    g.applyMatrix4(m);
    (byMat.get(o.material) ?? byMat.set(o.material, []).get(o.material)).push(g);
  });
  const out = new THREE.Group();
  for (const [mat, gs] of byMat) {
    const me = mesh(concat(gs), mat);
    me.castShadow = false;
    out.add(me);
    for (const g of gs) g.dispose();
  }
  return out;
}
// assembles a model: static parts merged, moving parts kept
function model(build) {
  const g = new THREE.Group();
  const S = new THREE.Group();
  const anim = build(S, g) ?? (() => {});
  g.add(bake(S));
  anim(0, 0); // rest pose (springs, fluid levels) before anyone measures the model
  return { group: g, anim };
}

// ------------------------------------------------------------ moving particles
// Particles running along polylines (fluid, air, current); n particles shared between the paths.
class Stream {
  constructor(paths, { n = 30, r = 0.011, colors = [0xffffff], speed = 0.45, opacity = 0.95 } = {}) {
    this.samples = paths.map((p) => {
      const curve = p.length > 2 ? new THREE.CatmullRomCurve3(p, false, "centripetal", 0.5) : new THREE.LineCurve3(p[0], p[1]);
      return curve.getSpacedPoints(64);
    });
    this.n = n;
    this.speed = speed;
    this.cols = colors.map((c) => new THREE.Color(c));
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: opacity < 1, opacity, depthWrite: false });
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 6, 4), mat, n);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.phase = 0;
    this.last = null;
    this.m = new THREE.Matrix4();
    this.c = new THREE.Color();
    this.off = Array.from({ length: n }, (_, i) => (i * 0.618034) % 1);
    for (let i = 0; i < n; i++) this.mesh.setColorAt(i, this.cols[0]);
    this.update(0, 0);
  }
  update(k, t, { speed = 1, reverse = false } = {}) {
    const dt = this.last === null ? 0 : Math.min(0.1, Math.max(0, t - this.last));
    this.last = t;
    this.phase += dt * this.speed * speed * (reverse ? -1 : 1);
    const P = this.samples;
    for (let i = 0; i < this.n; i++) {
      const s = (((this.off[i] + this.phase) % 1) + 1) % 1;
      const smp = P[i % P.length];
      const f = s * (smp.length - 1);
      const j = Math.floor(f);
      const a = smp[j];
      const b = smp[Math.min(j + 1, smp.length - 1)];
      this.m.makeTranslation(a.x + (b.x - a.x) * (f - j), a.y + (b.y - a.y) * (f - j), a.z + (b.z - a.z) * (f - j));
      this.mesh.setMatrixAt(i, this.m);
      if (this.cols.length > 1) {
        const q = s * (this.cols.length - 1);
        const qi = Math.min(Math.floor(q), this.cols.length - 2);
        this.c.copy(this.cols[qi]).lerp(this.cols[qi + 1], q - qi);
        this.mesh.setColorAt(i, this.c);
      }
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    this.mesh.visible = k > 0.03;
  }
}
// lanes of straight paths along x (pipe flow) inside the visible half
const lanes = (x0, x1, r, n = 4, y0 = 0) => {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = Math.PI / 2 + ((i + 0.5) / n) * Math.PI;
    const rr = r * (0.35 + 0.55 * ((i * 7) % n) / n);
    out.push([V(x0, y0 + Math.cos(a) * rr * 0.9, -Math.abs(Math.sin(a)) * rr * 0.8 - 0.01), V(x1, y0 + Math.cos(a) * rr * 0.9, -Math.abs(Math.sin(a)) * rr * 0.8 - 0.01)]);
  }
  return out;
};
// travelling signal pulses along a wire
const pulses = (pts, color, n = 6) => new Stream([pts], { n, r: 0.009, colors: [color], speed: 0.9 });
// angle integrated over real time (rate in rad/s at k = 1), independent of the frame rate
const spinner = () => {
  let last = null;
  let a = 0;
  return (rate, t) => {
    const dt = last === null ? 0 : Math.min(0.1, Math.max(0, t - last));
    last = t;
    return (a += rate * dt);
  };
};
const dk = () => {
  let prev = null;
  return (k) => {
    const d = prev === null ? 0 : k - prev;
    prev = k;
    return d;
  };
};

// ============================================================ builders
export const CUT = {
  // ---------------------------------------------------------- butterfly valve
  butterfly(c, x = {}) {
    return model((S, g) => {
      const f = medium(x);
      const body = toX(lathe(tubeProfile(0.14, 0.165, 0.4, { flange: 0.23 }), M.body(c), M.cut(c)));
      bolts(body.children[0], 8, 0.2, -0.2 - 0.006, M.metal(c));
      bolts(body.children[0], 8, 0.2, 0.2 + 0.006, M.metal(c));
      S.add(body);
      // seat ring and shaft bosses
      S.add(toX(lathe([[0.128, -0.008], [0.141, -0.008], [0.141, 0.008], [0.128, 0.008]], M.dark(c), M.cut(c))));
      S.add(lathe([[0.025, 0.165], [0.055, 0.165], [0.055, 0.25], [0.025, 0.25]], M.body(c), M.cut(c)));
      S.add(lathe([[0.025, -0.25], [0.05, -0.25], [0.05, -0.165], [0.025, -0.165]], M.body(c), M.cut(c)));
      // actuator housing (motor, worm, sector gear) cut open
      const hc = at(halfCase(0.3, 0.2, 0.24, 0.012, M.dark(c), M.cut(c)), 0.02, 0.36, 0);
      S.add(hc);
      S.add(at(toX(lathe([[0.035, -0.09], [0.05, -0.09], [0.05, 0.09], [0.035, 0.09]], M.std(COPPER, 0.4, 0.6), M.cut(c))), 0.06, 0.4, -0.04));
      connector(S, -0.1, 0.48, -0.06, M.dark(c), M.metal(c));
      S.add(at(box(0.08, 0.04, 0.02, M.std(0xeeeeee, 0.6, 0, 0.3)), 0.02, 0.36, -0.115)); // nameplate
      // moving: disc + shaft, worm on the motor shaft, position pointer
      const D = new THREE.Group();
      const disc = cylX(0.136, 0.136, 0.018, M.lit(c), 40);
      const hub = cylY(0.03, 0.03, 0.06, M.metal(c));
      const shaft = at(cylY(0.018, 0.018, 0.72, M.metal(c), 12), 0, 0.1, 0);
      const sector = at(gear(0.07, 16, 0.02, M.metal(c)), 0, 0.33, 0);
      sector.rotation.x = Math.PI / 2;
      D.add(disc, hub, shaft, sector);
      const worm = at(mesh(new THREE.TubeGeometry(new Helix(0.02, 0.12, 6), 90, 0.006, 5), M.metal(c)), 0.06, 0.33, 0.0);
      worm.rotation.z = Math.PI / 2;
      worm.position.x = 0.12;
      const pointer = at(box(0.1, 0.008, 0.014, M.lit(c)), 0, 0.465, 0);
      g.add(D, worm, pointer);
      const st = new Stream(lanes(-0.42, 0.42, 0.12, 6), { n: 40, colors: [f], speed: 0.55 });
      g.add(st.mesh);
      return (k, t) => {
        const a = (k * Math.PI) / 2;
        D.rotation.y = a;
        pointer.rotation.y = a;
        worm.rotation.x = k * 40;
        st.update(Math.sin(a), t, { speed: 0.15 + Math.sin(a) });
      };
    });
  },

  // ---------------------------------------------------------- swing check valve
  check(c, x = {}) {
    return model((S, g) => {
      const f = medium(x);
      const body = toX(lathe(tubeProfile(0.12, 0.14, 0.38, { flange: 0.19 }), M.body(c), M.cut(c)));
      bolts(body.children[0], 6, 0.165, -0.196, M.metal(c));
      bolts(body.children[0], 6, 0.165, 0.196, M.metal(c));
      S.add(body);
      S.add(at(toX(lathe([[0.09, -0.012], [0.121, -0.012], [0.121, 0.012], [0.09, 0.012]], M.dark(c), M.cut(c))), -0.03, 0, 0));
      S.add(at(cylZ(0.008, 0.008, 0.2, M.metal(c), 10), -0.012, 0.105, -0.05)); // hinge pin
      const arrow = at(mesh(new THREE.ConeGeometry(0.03, 0.07, 12), M.lit(c)), 0, 0.17, -0.05);
      arrow.rotation.z = -Math.PI / 2;
      S.add(arrow, at(box(0.12, 0.012, 0.012, M.lit(c)), -0.07, 0.17, -0.05));
      const H = at(new THREE.Group(), -0.012, 0.105, 0);
      const flap = at(cylX(0.1, 0.1, 0.014, M.lit(c), 36), 0, -0.105, 0);
      const arm = at(box(0.012, 0.1, 0.02, M.metal(c)), 0.01, -0.05, 0);
      const coil = mesh(new THREE.TubeGeometry(new Helix(0.016, 0.05, 4), 60, 0.003, 5), M.metal(c));
      coil.rotation.x = Math.PI / 2;
      coil.position.z = 0.025;
      H.add(flap, arm, coil);
      g.add(H);
      const st = new Stream(lanes(-0.4, 0.4, 0.1, 5), { n: 32, colors: [f], speed: 0.5 });
      g.add(st.mesh);
      return (k, t) => {
        H.rotation.z = k * 1.15;
        st.update(k > 0.12 ? k : 0, t, { speed: 0.2 + k });
      };
    });
  },

  // ---------------------------------------------------------- spring-loaded relief valve
  relief(c, x = {}) {
    return model((S, g) => {
      const f = medium(x);
      S.add(lathe(tubeProfile(0.03, 0.045, 0.17), M.body(c), M.cut(c)).translateY(-0.165));
      S.add(lathe([[0.025, -0.08], [0.095, -0.08], [0.095, 0.08], [0.075, 0.08], [0.075, -0.06], [0.025, -0.06]], M.body(c), M.cut(c)));
      S.add(at(toX(lathe(tubeProfile(0.025, 0.04, 0.13), M.body(c), M.cut(c))), 0.155, 0.0, 0));
      S.add(lathe([[0.05, 0.08], [0.066, 0.08], [0.066, 0.3], [0.02, 0.3], [0.02, 0.285], [0.05, 0.285]], M.body(c), M.cut(c)));
      bolts(S, 6, 0.083, 0.086, M.metal(c), 0.01);
      const screw = at(cylY(0.015, 0.015, 0.12, M.metal(c), 10), 0, 0.31, 0);
      const nut = at(cylY(0.026, 0.026, 0.02, M.metal(c), 6), 0, 0.33, 0);
      const seatTop = at(cylY(0.04, 0.04, 0.008, M.metal(c)), 0, 0.27, 0);
      S.add(screw, nut, seatTop);
      // inlet fluid always under pressure
      S.add(at(cylY(0.029, 0.029, 0.17, M.fluid(f, 0.3), 16), 0, -0.165, 0));
      const pop = new THREE.Group();
      const cone = at(mesh(new THREE.ConeGeometry(0.04, 0.035, 20), M.lit(c)), 0, -0.042, 0);
      cone.rotation.x = Math.PI;
      const disc = at(cylY(0.042, 0.042, 0.008, M.metal(c)), 0, -0.02, 0);
      const stem = at(cylY(0.008, 0.008, 0.06, M.metal(c), 8), 0, 0.01, 0);
      pop.add(cone, disc, stem);
      const sp = spring(0.036, 0.0055, 7, 1, M.metal(c));
      g.add(pop, sp);
      const paths = [];
      for (const z of [-0.012, -0.022, -0.03])
        paths.push([V(0, -0.25, z), V(0, -0.1, z), V(0, -0.055, z), V(0.05, -0.03, z), V(0.09, 0, z), V(0.22, 0, z)]);
      const st = new Stream(paths, { n: 26, colors: [f], speed: 0.6 });
      g.add(st.mesh);
      return (k, t) => {
        const lift = k * 0.035;
        pop.position.y = lift;
        const base = -0.016 + lift;
        sp.position.y = base;
        sp.scale.y = 0.266 - base;
        st.update(k > 0.15 ? k : 0, t, { speed: 0.2 + k });
      };
    });
  },

  // ---------------------------------------------------------- motorised ball valve
  ball(c, x = {}) {
    return model((S, g) => {
      const f = medium(x);
      S.add(toX(lathe(tubeProfile(0.055, 0.075, 0.46, { flange: 0.12 }), M.body(c), M.cut(c))));
      const sph = [];
      for (let i = 0; i <= 12; i++) {
        const a = -Math.PI / 2 + (i / 12) * Math.PI;
        sph.push([0.15 * Math.cos(a), 0.15 * Math.sin(a)]);
      }
      for (let i = 12; i >= 0; i--) {
        const a = -Math.PI / 2 + (i / 12) * Math.PI;
        sph.push([0.13 * Math.cos(a), 0.13 * Math.sin(a)]);
      }
      S.add(toX(lathe(sph, M.body(c), M.cut(c))));
      for (const s of [-1, 1]) S.add(at(toX(lathe([[0.06, -0.012], [0.105, -0.012], [0.105, 0.012], [0.06, 0.012]], M.std(0xe8e8e8, 0.6, 0), M.cut(c))), s * 0.122, 0, 0));
      S.add(lathe([[0.02, 0.13], [0.045, 0.13], [0.045, 0.2], [0.02, 0.2]], M.body(c), M.cut(c)));
      // actuator: motor + gear train in a cut housing
      S.add(at(halfCase(0.26, 0.16, 0.2, 0.012, M.dark(c), M.cut(c)), 0, 0.29, 0));
      S.add(at(lathe([[0.03, -0.06], [0.045, -0.06], [0.045, 0.06], [0.03, 0.06]], M.std(COPPER, 0.4, 0.6), M.cut(c)), -0.07, 0.29, -0.02));
      connector(S, 0.1, 0.39, -0.05, M.dark(c), M.metal(c));
      // ball with its bore, stem, gears, indicator
      const B = new THREE.Group();
      const rb = 0.052;
      const R = 0.118;
      const h = Math.sqrt(R * R - rb * rb);
      const prof = [[rb, -h]];
      for (let i = 0; i <= 16; i++) {
        const a = -Math.asin(h / R) + (i / 16) * 2 * Math.asin(h / R);
        prof.push([R * Math.cos(a), R * Math.sin(a)]);
      }
      prof.push([rb, h]);
      const bl = lathe(prof, M.lit(c), null, { full: true, segs: 36 });
      bl.rotation.z = -Math.PI / 2;
      B.add(bl, at(cylY(0.016, 0.016, 0.24, M.metal(c), 10), 0, 0.17, 0));
      const big = at(gear(0.05, 18, 0.016, M.metal(c)), 0, 0.27, -0.03);
      big.rotation.x = Math.PI / 2;
      B.add(big);
      const ind = at(box(0.11, 0.01, 0.02, M.lit(c)), 0, 0.38, 0);
      B.add(ind);
      const pin = at(gear(0.022, 9, 0.016, M.metal(c)), -0.07, 0.27, -0.03);
      pin.rotation.x = Math.PI / 2;
      g.add(B, pin);
      const st = new Stream(lanes(-0.45, 0.45, 0.045, 4), { n: 24, colors: [f], speed: 0.5 });
      g.add(st.mesh);
      return (k, t) => {
        B.rotation.y = (1 - k) * (Math.PI / 2);
        pin.rotation.y = -(1 - k) * (Math.PI / 2) * (0.05 / 0.022);
        st.update(k > 0.6 ? (k - 0.6) / 0.4 : 0, t, { speed: k });
      };
    });
  },

  // ---------------------------------------------------------- pumps
  pump(c, x = {}) {
    if (x.layer === "carburant") return CUT_PUMP.centrifugal(c, x);
    if (x.id === "hp-pump") return CUT_PUMP.gear(c, x);
    return CUT_PUMP.piston(c, x);
  },

  // ---------------------------------------------------------- turbomachines
  fan(c, x = {}) {
    if (x.id === "pack-acm") return CUT_TURBO.acm(c, x);
    if (x.id === "core") return CUT_TURBO.core(c, x);
    if (x.id === "apu-core") return CUT_TURBO.apu(c, x);
    if (x.id === "ats") return CUT_TURBO.ats(c, x);
    return CUT_TURBO.axial(c, x);
  },

  // ---------------------------------------------------------- tube-and-fin heat exchanger
  hx(c, x = {}) {
    if (x.id === "brakes") return CUT_TRAIN.brakes(c, x);
    return model((S, g) => {
      const hot = x.layer === "hydraulique" || x.layer === "moteur" ? medium(x) : HOT;
      const cold = x.layer === "hydraulique" || x.layer === "moteur" ? 0xf2b134 : COLD;
      S.add(halfCase(0.52, 0.38, 0.18, 0.01, M.dark(c), M.cut(c)));
      // headers
      for (const s of [-1, 1]) S.add(at(lathe(tubeProfile(0.035, 0.045, 0.36), M.body(c), M.cut(c)), s * 0.29, 0, -0.045));
      S.add(at(toX(lathe(tubeProfile(0.022, 0.032, 0.1), M.body(c), M.cut(c))), -0.37, 0.12, -0.045));
      S.add(at(toX(lathe(tubeProfile(0.022, 0.032, 0.1), M.body(c), M.cut(c))), 0.37, -0.12, -0.045));
      // tubes (cut lengthwise) and fins
      const rows = [-0.12, -0.04, 0.04, 0.12];
      for (const y of rows) S.add(at(toX(lathe(tubeProfile(0.014, 0.018, 0.54), M.metal(c), M.cut(c), { segs: 12 })), 0, y, -0.045));
      for (let i = -11; i <= 11; i++) S.add(at(box(0.004, 0.36, 0.04, M.std(STEEL, 0.4, 0.7, 0.05)), i * 0.021, 0, -0.072)); // fins, cut behind the tube axis
      const hotPaths = rows.map((y, i) => [V(-0.29, y, -0.045), V(0.29, y, -0.045)].map((p) => (i % 2 ? p : p)));
      const hs = new Stream(hotPaths, { n: 36, r: 0.008, colors: [hot, 0xffb14a], speed: 0.35 });
      const coldPaths = [];
      for (let i = -10; i <= 10; i += 2) coldPaths.push([V(i * 0.021 + 0.0105, 0.2, -0.02), V(i * 0.021 + 0.0105, -0.2, -0.02)]);
      const cs = new Stream(coldPaths, { n: 44, r: 0.007, colors: [cold, 0xffc89a], speed: 0.6 });
      g.add(hs.mesh, cs.mesh);
      return (k, t) => {
        hs.update(0.2 + 0.8 * k, t, { speed: 0.3 + k });
        cs.update(k, t, { speed: 0.3 + k });
      };
    });
  },

  // ---------------------------------------------------------- cartridge filter with bypass and clogging indicator
  filter(c, x = {}) {
    return model((S, g) => {
      const f = medium(x);
      S.add(at(halfCase(0.3, 0.1, 0.2, 0.012, M.dark(c), M.cut(c)), 0, 0.12, 0));
      for (const s of [-1, 1]) S.add(at(toX(lathe(tubeProfile(0.022, 0.033, 0.1), M.body(c), M.cut(c))), s * 0.2, 0.12, -0.03));
      S.add(at(lathe([[0.075, -0.15], [0.09, -0.15], [0.09, 0.07], [0.075, 0.07]], M.body(c), M.cut(c)), 0, -0.06, 0));
      S.add(at(lathe([[0.0, -0.17], [0.09, -0.17], [0.09, -0.15], [0.0, -0.15]], M.body(c), M.cut(c)), 0, -0.06, 0));
      // pleated element (back half) around a perforated core
      for (let i = 0; i < 18; i++) {
        const a = Math.PI / 2 + ((i + 0.5) / 18) * Math.PI;
        const p = at(box(0.004, 0.2, 0.03, M.std(0xf0ead6, 0.8, 0, 0.1)), Math.sin(a) * 0.052, -0.07, Math.cos(a) * 0.052);
        p.rotation.y = a;
        S.add(p);
      }
      S.add(at(lathe([[0.024, -0.1], [0.028, -0.1], [0.028, 0.1], [0.024, 0.1]], M.metal(c), M.cut(c)), 0, -0.07, 0));
      for (const y of [-0.17, 0.03]) S.add(at(lathe([[0.024, -0.006], [0.07, -0.006], [0.07, 0.006], [0.024, 0.006]], M.dark(c), M.cut(c)), 0, y, 0));
      // bypass valve: poppet and spring in the head
      S.add(at(spring(0.012, 0.0025, 5, 0.04, M.metal(c)), 0.09, 0.1, -0.03));
      S.add(at(cylY(0.016, 0.016, 0.01, M.lit(c)), 0.09, 0.095, -0.03));
      const pin = at(cylY(0.012, 0.012, 0.03, M.std(0xff3030, 0.5, 0, 0.5)), -0.08, 0.17, -0.03);
      g.add(pin);
      const paths = [];
      for (const a of [2.0, 2.6, 3.2, 3.8, 4.3]) {
        const ox = Math.sin(a) * 0.07;
        const oz = Math.cos(a) * 0.07;
        paths.push([V(-0.25, 0.12, -0.03), V(-0.12, 0.12, -0.03), V(ox, 0.02, oz), V(ox, -0.12, oz), V(ox * 0.25, -0.1, oz * 0.25), V(0, 0.0, -0.01), V(0, 0.1, -0.02), V(0.12, 0.12, -0.03), V(0.25, 0.12, -0.03)]);
      }
      const st = new Stream(paths, { n: 34, colors: [f], speed: 0.4 });
      // trapped particles on the element
      const dirt = new THREE.InstancedMesh(new THREE.SphereGeometry(0.005, 5, 4), M.std(0x2a2318, 0.9, 0, 0), 40);
      const m4 = new THREE.Matrix4();
      for (let i = 0; i < 40; i++) {
        const a = Math.PI / 2 + Math.random() * Math.PI;
        m4.makeTranslation(Math.sin(a) * 0.058, -0.16 + Math.random() * 0.19, Math.cos(a) * 0.058);
        dirt.setMatrixAt(i, m4);
      }
      g.add(st.mesh, dirt);
      return (k, t) => {
        st.update(k, t, { speed: 0.3 + 0.7 * k });
        dirt.count = Math.round(40 * clamp01((t % 20) / 20));
        pin.position.y = dirt.count > 32 ? 0.2 : 0.17;
      };
    });
  },

  // ---------------------------------------------------------- bottles and containers
  bottle(c, x = {}) {
    if (x.layer === "incendie") return CUT_BOTTLE.extinguisher(c, x);
    if (x.id === "bat") return CUT_BOTTLE.battery(c, x);
    if (x.id === "mixer") return CUT_BOTTLE.mixer(c, x);
    if (x.id === "slide") return CUT_BOTTLE.slide(c, x);
    return CUT_BOTTLE.oxygen(c, x);
  },

  // ---------------------------------------------------------- piston accumulator
  accumulator(c, x = {}) {
    return model((S, g) => {
      const f = medium(x);
      S.add(lathe([[0.1, -0.22], [0.12, -0.22], [0.12, 0.22], [0.1, 0.22]], M.body(c), M.cut(c)));
      S.add(lathe([[0.02, 0.22], [0.12, 0.22], [0.12, 0.25], [0.02, 0.25]], M.body(c), M.cut(c)));
      S.add(lathe([[0.02, -0.25], [0.12, -0.25], [0.12, -0.22], [0.02, -0.22]], M.body(c), M.cut(c)));
      bolts(S, 6, 0.1, 0.255, M.metal(c));
      S.add(at(cylY(0.018, 0.018, 0.08, M.metal(c), 10), 0, 0.29, 0)); // gas charging valve
      S.add(at(cylY(0.024, 0.024, 0.02, M.dark(c), 6), 0, 0.33, 0));
      S.add(at(lathe(tubeProfile(0.015, 0.024, 0.08), M.body(c), M.cut(c)), 0, -0.29, 0));
      // gauge
      const dial = at(cylZ(0.05, 0.05, 0.02, M.std(0xf4f4f4, 0.6, 0, 0.3)), 0.17, 0.2, -0.02);
      S.add(dial, at(cylX(0.008, 0.008, 0.06, M.metal(c), 8), 0.135, 0.2, -0.02));
      const needle = at(box(0.004, 0.04, 0.004, M.std(0xff2b2b, 0.5, 0, 0.6)), 0.17, 0.2, 0.0);
      const piston = new THREE.Group();
      piston.add(cylY(0.099, 0.099, 0.04, M.lit(c), 32));
      for (const y of [-0.012, 0.012]) {
        const ring = at(mesh(new THREE.TorusGeometry(0.099, 0.004, 6, 32), M.std(RUBBER, 0.8, 0)), 0, y, 0);
        ring.rotation.x = Math.PI / 2;
        piston.add(ring);
      }
      const gas = lathe([[0, 0], [0.099, 0], [0.099, 1], [0, 1]], M.fluid(0x9fd2ff, 0.28), M.fluid(0x9fd2ff, 0.4));
      const oil = lathe([[0, -1], [0.099, -1], [0.099, 0], [0, 0]], M.fluid(f, 0.34), M.fluid(f, 0.5));
      g.add(piston, gas, oil, needle);
      const st = new Stream([[V(0, -0.33, -0.006), V(0, -0.2, -0.006)], [V(0.008, -0.33, -0.01), V(0.008, -0.2, -0.01)]], { n: 12, colors: [f], speed: 0.8 });
      g.add(st.mesh);
      const d = dk();
      return (k, t) => {
        const y = -0.12 + 0.2 * k;
        piston.position.y = y;
        gas.position.y = y + 0.02;
        gas.scale.y = 0.22 - (y + 0.02);
        oil.position.y = y - 0.02;
        oil.scale.y = y - 0.02 + 0.22;
        needle.rotation.z = -1.2 + 2.0 * k;
        needle.position.set(0.17 + Math.sin(needle.rotation.z) * -0.018, 0.2 + Math.cos(needle.rotation.z) * 0.018, 0.0);
        const v = d(k);
        st.update(Math.abs(v) > 1e-4 ? 1 : 0, t, { reverse: v < 0 });
      };
    });
  },

  // ---------------------------------------------------------- electronic units
  computer(c, x = {}) {
    if (x.id === "atru" || x.id === "static-inv") return CUT_ELEC.atru(c, x);
    if (x.id === "sspc") return CUT_ELEC.distribution(c, x);
    if (x.id === "cvr" || x.id === "fdr") return CUT_ELEC.recorder(c, x);
    return CUT_ELEC.lru(c, x);
  },

  // ---------------------------------------------------------- sensors
  sensor(c, x = {}) {
    const id = x.id ?? "";
    if (id.startsWith("smoke")) return CUT_SENS.smoke(c, x);
    if (id === "fqi-probe") return CUT_SENS.capacitance(c, x);
    if (id === "fuel-temp" || id === "egt") return CUT_SENS.thermo(c, x);
    if (id === "speed" || id === "antiskid") return CUT_SENS.speed(c, x);
    if (id === "vib" || id === "acc-sensor") return CUT_SENS.accel(c, x);
    if (id === "downlock") return CUT_SENS.proximity(c, x);
    if (id === "sidestick") return CUT_SENS.sidestick(c, x);
    if (id === "compass") return CUT_SENS.compass(c, x);
    return CUT_SENS.pressure(c, x);
  },

  // ---------------------------------------------------------- fire / overheat detection loop
  loop(c, x = {}) {
    if (x.id === "piccolo") return CUT_TRAIN.piccolo(c, x);
    return model((S, g) => {
      const R = 0.6;
      for (const [r, m] of [[R, M.lit(c)], [R - 0.05, M.body(c)]]) {
        const t = mesh(new THREE.TorusGeometry(r, 0.014, 8, 72, Math.PI * 1.75), m);
        t.rotation.y = Math.PI / 2;
        S.add(t);
      }
      // support clips
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 1.75;
        const cl = at(box(0.03, 0.08, 0.03, M.dark(c)), 0, Math.sin(a) * (R - 0.025), Math.cos(a) * (R - 0.025));
        cl.rotation.x = -a;
        S.add(cl);
      }
      // responder (pneumatic detector) cut open: diaphragm and alarm switch
      const resp = at(new THREE.Group(), 0, 0, R + 0.0);
      resp.add(lathe([[0.03, -0.06], [0.045, -0.06], [0.045, 0.06], [0.03, 0.06]], M.body(c), M.cut(c)));
      resp.add(at(cylY(0.03, 0.03, 0.004, M.metal(c)), 0, 0.02, 0));
      S.add(resp);
      // a sectioned length of sensing tube: sheath, sensing core, hydride granules
      const sec = at(new THREE.Group(), 0, -0.25, R + 0.12);
      sec.add(toX(lathe(tubeProfile(0.016, 0.022, 0.3), M.lit(c), M.cut(c))));
      sec.add(cylX(0.005, 0.005, 0.3, M.std(COPPER, 0.4, 0.6), 8));
      for (let i = 0; i < 14; i++) sec.add(at(ball(0.004, M.std(0x8a8f98, 0.8, 0.2)), -0.14 + i * 0.02, (i % 3) * 0.006 - 0.006, -0.008));
      S.add(sec);
      const heat = ball(0.05, M.glow(HOT, 0.45));
      const sig = new Stream([[V(0, -R, 0.0), V(0, -R * 0.7, R * 0.7), V(0, 0, R), V(0, 0.0, R)]], { n: 6, r: 0.012, colors: [0xffffff], speed: 0.8 });
      g.add(heat, sig.mesh);
      return (k, t) => {
        const a = (t * 0.25) % (Math.PI * 1.75);
        heat.position.set(0, Math.sin(a) * R, Math.cos(a) * R);
        heat.visible = k > 0.5;
        sig.update(k > 0.5 ? 1 : 0, t);
      };
    });
  },

  // ---------------------------------------------------------- servo-control / actuator
  actuator(c, x = {}) {
    if (/-shock$/.test(x.id ?? "")) return CUT_TRAIN.shock(c, x);
    return model((S, g) => {
      const f = medium(x);
      const fDark = new THREE.Color(f).multiplyScalar(0.35).getHex();
      S.add(toX(lathe(tubeProfile(0.06, 0.078, 0.5), M.body(c), M.cut(c))));
      S.add(toX(lathe([[0.0, -0.27], [0.078, -0.27], [0.078, -0.25], [0.0, -0.25]], M.body(c), M.cut(c))));
      S.add(toX(lathe([[0.024, 0.25], [0.078, 0.25], [0.078, 0.28], [0.024, 0.28]], M.body(c), M.cut(c))));
      S.add(at(mesh(new THREE.TorusGeometry(0.03, 0.01, 8, 20), M.std(RUBBER, 0.8, 0)), 0.265, 0, 0).rotateY(Math.PI / 2));
      // attachment lug at the head end
      const lug = at(cylZ(0.035, 0.035, 0.03, M.metal(c)), -0.31, 0, -0.01);
      S.add(lug, at(box(0.05, 0.05, 0.03, M.metal(c)), -0.285, 0, -0.01));
      // servo-valve block: spool in its sleeve, torque motor, transfer tubes, LVDT
      S.add(at(halfCase(0.26, 0.1, 0.12, 0.01, M.dark(c), M.cut(c)), -0.02, 0.13, 0));
      S.add(at(toX(lathe(tubeProfile(0.012, 0.018, 0.2), M.metal(c), M.cut(c))), -0.02, 0.13, -0.025));
      const eha = x.id === "eha";
      const pumpGears = [];
      if (!eha) {
        // torque motor of the servo-valve
        S.add(at(lathe([[0.02, -0.03], [0.032, -0.03], [0.032, 0.03], [0.02, 0.03]], M.std(COPPER, 0.4, 0.6), M.cut(c)), -0.06, 0.21, -0.03));
        S.add(at(lathe([[0.02, -0.03], [0.032, -0.03], [0.032, 0.03], [0.02, 0.03]], M.std(COPPER, 0.4, 0.6), M.cut(c)), 0.02, 0.21, -0.03));
      } else {
        // electro-hydrostatic actuator: a reversible electric motor drives its own small pump,
        // which pushes the fluid straight into one chamber or the other (no aircraft hydraulic supply)
        S.add(at(toX(lathe([[0.035, -0.1], [0.055, -0.1], [0.055, 0.1], [0.035, 0.1]], M.std(COPPER, 0.4, 0.6), M.cut(c))), -0.03, 0.27, -0.035));
        S.add(at(toX(lathe([[0.058, -0.11], [0.068, -0.11], [0.068, 0.11], [0.058, 0.11]], M.dark(c), M.cut(c))), -0.03, 0.27, -0.035));
        for (const [xx, sgn] of [[-0.045, 1], [0.005, -1]]) {
          const gg = at(gear(0.026, 10, 0.02, M.metal(c)), xx, 0.15, -0.035);
          gg.userData.sgn = sgn;
          pumpGears.push(gg);
          g.add(gg);
        }
      }
      connector(S, 0.08, eha ? 0.3 : 0.2, -0.04, M.dark(c), M.metal(c));
      const tube = (pts) => S.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.007, 6), M.metal(c)));
      const portA = [V(-0.1, 0.12, -0.035), V(-0.2, 0.1, -0.035), V(-0.23, 0.04, -0.035), V(-0.23, 0.0, -0.035)];
      const portB = [V(0.06, 0.12, -0.035), V(0.2, 0.1, -0.035), V(0.23, 0.04, -0.035), V(0.23, 0.0, -0.035)];
      tube(portA);
      tube(portB);
      S.add(at(cylX(0.012, 0.012, 0.3, M.metal(c), 8), 0.02, -0.095, -0.03)); // LVDT
      // moving parts
      const spool = new THREE.Group();
      for (const xx of [-0.06, 0, 0.06]) spool.add(at(cylX(0.012, 0.012, 0.024, M.lit(c), 12), xx, 0, 0));
      spool.add(cylX(0.006, 0.006, 0.16, M.metal(c), 8));
      spool.position.set(-0.02, 0.13, -0.025);
      const pist = new THREE.Group();
      pist.add(cylX(0.059, 0.059, 0.035, M.lit(c), 32), at(cylX(0.022, 0.022, 0.5, M.metal(c), 16), 0.25, 0, 0));
      const eye = at(mesh(new THREE.TorusGeometry(0.03, 0.012, 8, 20), M.metal(c)), 0.53, 0, 0);
      pist.add(eye);
      const capA = lathe([[0, 0], [0.059, 0], [0.059, 1], [0, 1]], M.fluid(f), null, { segs: 24 });
      const capB = lathe([[0.023, 0], [0.059, 0], [0.059, 1], [0.023, 1]], M.fluid(f), null, { segs: 24 });
      const chA = toX(capA);
      const chB = toX(capB);
      g.add(spool, pist, chA, chB);
      const sA = new Stream([portA], { n: 10, colors: [f], speed: 0.9 });
      const sB = new Stream([portB], { n: 10, colors: [f], speed: 0.9 });
      g.add(sA.mesh, sB.mesh);
      const d = dk();
      const hpM = M.fluid(f, 0.45);
      const lpM = M.fluid(fDark, 0.4);
      return (k, t) => {
        const xp = -0.18 + 0.36 * k;
        pist.position.x = xp;
        // chamber A: from the head end (x = -0.25) to the piston; chamber B: piston to the gland (x = 0.25)
        chA.position.x = -0.25;
        capA.scale.y = Math.max(0.001, xp - 0.0175 + 0.25);
        chB.position.x = xp + 0.0175;
        capB.scale.y = Math.max(0.001, 0.25 - (xp + 0.0175));
        const v = d(k);
        const ext = v > 0;
        const moving = Math.abs(v) > 1e-4;
        capA.children[0].material = moving && ext ? hpM : lpM;
        capB.children[0].material = moving && !ext ? hpM : lpM;
        spool.position.x = -0.02 + (moving ? (ext ? 0.012 : -0.012) : 0);
        spool.visible = !eha;
        for (const gg of pumpGears) gg.rotation.z = gg.userData.sgn * k * 60;
        sA.update(moving ? 1 : 0, t, { reverse: !ext });
        sB.update(moving ? 1 : 0, t, { reverse: ext });
      };
    });
  },

  // ---------------------------------------------------------- ball-screw jack (THS)
  screwjack(c, x = {}) {
    return model((S, g) => {
      const f = medium(x);
      S.add(halfCase(0.36, 0.26, 0.3, 0.014, M.dark(c), M.cut(c)));
      // two hydraulic motors and a no-back brake
      for (const s of [1, -1]) {
        S.add(at(toX(lathe(tubeProfile(0.05, 0.065, 0.2), M.body(c), M.cut(c))), s * 0.28, -0.05, -0.04));
        for (let i = 0; i < 5; i++) S.add(at(cylX(0.012, 0.012, 0.08, M.lit(c), 8), s * 0.28, -0.05 + Math.cos(i * 1.25) * 0.03, -0.04 + Math.sin(i * 1.25) * 0.02 - 0.01));
      }
      for (let i = 0; i < 5; i++) S.add(at(cylY(0.07 - (i % 2) * 0.008, 0.07 - (i % 2) * 0.008, 0.008, i % 2 ? M.metal(c) : M.std(0x6b4a2b, 0.9, 0)), 0, -0.09 + i * 0.012, -0.03));
      // screw upper support and guide rails
      S.add(at(box(0.03, 1.1, 0.03, M.metal(c)), 0.13, 0.65, -0.06), at(box(0.03, 1.1, 0.03, M.metal(c)), -0.13, 0.65, -0.06));
      S.add(at(box(0.3, 0.04, 0.06, M.dark(c)), 0, 1.2, -0.06));
      // moving: screw with thread, ball nut (cut) with recirculating balls, gears
      const screw = new THREE.Group();
      screw.add(at(cylY(0.04, 0.04, 1.06, M.metal(c), 20), 0, 0.66, 0));
      screw.add(at(mesh(new THREE.TubeGeometry(new Helix(0.043, 1.0, 25), 900, 0.006, 5), M.std(STEEL, 0.3, 0.9)), 0, 0.15, 0));
      g.add(screw);
      const nut = new THREE.Group();
      nut.add(lathe([[0.05, -0.06], [0.09, -0.06], [0.09, 0.06], [0.05, 0.06]], M.lit(c), M.cut(c)));
      nut.add(at(box(0.26, 0.03, 0.05, M.lit(c)), 0, 0, -0.04)); // trunnion arms to the stabiliser
      const balls = new THREE.InstancedMesh(new THREE.SphereGeometry(0.008, 8, 6), M.std(STEEL, 0.2, 1), 40);
      nut.add(balls);
      g.add(nut);
      const gA = at(gear(0.09, 22, 0.02, M.metal(c)), 0, 0.03, -0.06);
      const gB = at(gear(0.045, 11, 0.02, M.metal(c)), 0.14, 0.03, -0.06);
      g.add(gA, gB);
      const st = new Stream([[V(0.45, -0.05, -0.03), V(0.28, -0.05, -0.03)], [V(-0.45, -0.05, -0.03), V(-0.28, -0.05, -0.03)]], { n: 14, colors: [f], speed: 0.8 });
      g.add(st.mesh);
      const m4 = new THREE.Matrix4();
      const d = dk();
      const PITCH = 0.04;
      return (k, t) => {
        const y = 0.3 + 0.55 * k;
        nut.position.y = y;
        const ang = (y / PITCH) * TAU;
        screw.rotation.y = ang;
        gA.rotation.z = ang;
        gB.rotation.z = -ang * 2;
        for (let i = 0; i < 40; i++) {
          const a = (i / 40) * 3 * TAU - ang * 0.5;
          const yy = -0.05 + (i / 40) * 0.1;
          const cz = Math.cos(a) * 0.046;
          m4.makeTranslation(Math.sin(a) * 0.046, yy, cz > 0 ? -cz : cz);
          balls.setMatrixAt(i, m4);
        }
        balls.instanceMatrix.needsUpdate = true;
        const v = d(k);
        st.update(Math.abs(v) > 1e-4 ? 1 : 0, t);
      };
    });
  },

  // ---------------------------------------------------------- generators
  generator(c, x = {}) {
    if (x.id === "rat-gen") return CUT_GEN.rat(c, x);
    return CUT_GEN.vfg(c, x);
  },

  // ---------------------------------------------------------- heated pitot probe
  probe(c, x = {}) {
    return model((S, g) => {
      S.add(at(box(0.07, 0.22, 0.02, M.body(c)), 0, 0.11, -0.012));
      S.add(at(box(0.07, 0.22, 0.002, M.cut(c)), 0, 0.11, 0));
      S.add(at(toX(lathe([[0.008, -0.12], [0.024, -0.12], [0.024, 0.1], [0.012, 0.12], [0.008, 0.12]], M.lit(c), M.cut(c))), 0.06, 0.22, 0));
      S.add(at(cylX(0.004, 0.004, 0.2, M.dark(c), 6), 0.06, 0.22, -0.002));
      S.add(at(cylY(0.004, 0.004, 0.22, M.metal(c), 6), 0.005, 0.11, -0.006)); // pressure line
      S.add(at(cylY(0.08, 0.08, 0.02, M.dark(c)), 0, 0, -0.0));
      connector(S, -0.05, -0.03, -0.03, M.dark(c), M.metal(c));
      const heater = at(mesh(new THREE.TubeGeometry(new Helix(0.017, 0.2, 14), 280, 0.0025, 5), M.std(COPPER, 0.4, 0.6)), 0.0, 0, 0);
      heater.rotation.z = -Math.PI / 2;
      heater.position.set(-0.04, 0.22, 0);
      const hot = M.std(0xff5020, 0.4, 0.3, 0.9);
      g.add(heater);
      const paths = [];
      for (const y of [0.214, 0.22, 0.226]) paths.push([V(0.4, y, -0.004), V(0.18, y, -0.004), V(0.0, y, -0.004)]);
      const air = new Stream(paths, { n: 18, r: 0.006, colors: [0xdff3ff, 0x9fd2ff], speed: 0.4 });
      const ext = new Stream([[V(0.45, 0.27, -0.03), V(-0.2, 0.27, -0.03)], [V(0.45, 0.17, -0.03), V(-0.2, 0.17, -0.03)]], { n: 18, r: 0.006, colors: [0xdff3ff], speed: 0.6 });
      g.add(air.mesh, ext.mesh);
      return (k, t) => {
        heater.material = k > 0.5 ? hot : M.std(COPPER, 0.4, 0.6);
        air.update(1, t, { speed: 0.6 });
        ext.update(1, t);
      };
    });
  },

  // ---------------------------------------------------------- angle-of-attack vane
  vane(c) {
    return model((S, g) => {
      S.add(at(cylY(0.09, 0.09, 0.015, M.dark(c)), 0, 0, 0));
      S.add(lathe([[0.03, -0.16], [0.07, -0.16], [0.07, -0.01], [0.03, -0.01]], M.body(c), M.cut(c)));
      S.add(at(lathe([[0.035, -0.03], [0.055, -0.03], [0.055, 0.03], [0.035, 0.03]], M.std(COPPER, 0.4, 0.6), M.cut(c)), 0, -0.08, 0));
      connector(S, 0, -0.19, -0.02, M.dark(c), M.metal(c));
      const hub = new THREE.Group();
      const blade = at(box(0.22, 0.13, 0.012, M.lit(c)), -0.11, 0.09, 0);
      hub.add(blade, at(cylY(0.01, 0.01, 0.26, M.metal(c), 8), 0, -0.05, 0));
      const rotor = at(cylY(0.03, 0.03, 0.05, M.metal(c), 12), 0, -0.08, 0);
      hub.add(rotor);
      g.add(hub);
      const paths = [];
      for (const y of [0.05, 0.1, 0.15]) paths.push([V(0.35, y, 0.0), V(-0.35, y, 0.0)]);
      const air = new Stream(paths, { n: 18, r: 0.006, colors: [0xdff3ff], speed: 0.7 });
      const flow = new THREE.Group();
      flow.add(air.mesh);
      g.add(flow);
      return (k, t) => {
        const a = 0.25 * Math.sin(t * 0.7) * (0.3 + 0.7 * k);
        flow.rotation.y = a;
        hub.rotation.y = a;
        air.update(1, t);
      };
    });
  },

  // ---------------------------------------------------------- blade antenna (radome cut open)
  antenna(c, x = {}) {
    return model((S, g) => {
      const sh = new THREE.Shape();
      sh.moveTo(-0.22, 0);
      sh.lineTo(0.18, 0);
      sh.lineTo(0.06, 0.34);
      sh.lineTo(-0.04, 0.34);
      sh.lineTo(-0.22, 0);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false });
      geo.translate(0, 0, -0.02);
      S.add(mesh(geo, M.glass()));
      S.add(at(mesh(new THREE.ShapeGeometry(sh), M.cut(c)), 0, 0, 0));
      S.add(at(box(0.5, 0.025, 0.14, M.dark(c)), 0, 0, -0.06));
      S.add(at(box(0.012, 0.28, 0.004, M.std(COPPER, 0.4, 0.7)), -0.02, 0.15, -0.01));
      S.add(at(box(0.2, 0.012, 0.004, M.std(COPPER, 0.4, 0.7)), -0.06, 0.03, -0.01));
      S.add(at(cylY(0.016, 0.016, 0.06, M.metal(c), 10), 0, -0.04, -0.03));
      S.add(at(cylY(0.01, 0.01, 0.12, M.std(RUBBER, 0.8, 0), 8), 0, -0.13, -0.03));
      const waves = [];
      for (let i = 0; i < 3; i++) {
        const w = at(mesh(new THREE.TorusGeometry(0.3, 0.006, 6, 40, Math.PI), M.glow(new THREE.Color(c).getHex(), 0.8).clone()), 0, 0.15, -0.01);
        w.userData.fx = true;
        waves.push(w);
        g.add(w);
      }
      const rx = /gnss|vor|ils|loc|glide|mmr|dme/.test(x.id ?? "");
      const sig = pulses([V(0, -0.2, -0.03), V(0, -0.02, -0.03), V(-0.02, 0.15, -0.01)], 0xffffff, 5);
      g.add(sig.mesh);
      return (k, t) => {
        waves.forEach((w, i) => {
          const p = (t * 0.7 + i / 3) % 1;
          const s = rx ? 1.6 - 1.3 * p : 0.3 + 1.4 * p;
          w.scale.setScalar(s);
          w.material.opacity = 0.8 * (rx ? p : 1 - p);
          w.visible = k > 0.05;
        });
        sig.update(k, t, { reverse: rx });
      };
    });
  },

  // ---------------------------------------------------------- flush items: static ports, receptacles, flat antennas
  patch(c, x = {}) {
    const id = x.id ?? "";
    if (id === "ext-pwr") return CUT_FLUSH.receptacle(c, x);
    if (id === "wxr") return CUT_FLUSH.radar(c, x);
    if (id === "static") return CUT_FLUSH.staticPort(c, x);
    if (id === "wshld") return CUT_ELEC.lru(c, x);
    return CUT_FLUSH.patchAntenna(c, x);
  },

  // ---------------------------------------------------------- drive units and gearboxes
  motor(c, x = {}) {
    if (x.id === "agb") return CUT_GEAR.agb(c, x);
    return CUT_GEAR.pcu(c, x);
  },

  // ---------------------------------------------------------- igniter plug and exciter
  igniter(c) {
    return model((S, g) => {
      S.add(lathe([[0.012, -0.14], [0.026, -0.14], [0.026, 0.06], [0.034, 0.06], [0.034, 0.1], [0.012, 0.1]], M.metal(c), M.cut(c)));
      S.add(lathe([[0.004, -0.13], [0.012, -0.13], [0.012, 0.1], [0.004, 0.1]], M.std(CERAMIC, 0.7, 0), M.cut(c)));
      S.add(at(cylY(0.004, 0.004, 0.24, M.metal(c), 8), 0, -0.02, 0));
      S.add(at(halfCase(0.2, 0.12, 0.12, 0.01, M.dark(c), M.cut(c)), 0, 0.2, 0));
      S.add(at(cylX(0.025, 0.025, 0.08, M.std(0x3a5a9a, 0.5, 0.2)), -0.04, 0.2, -0.02)); // storage capacitor
      S.add(at(lathe([[0.012, -0.02], [0.026, -0.02], [0.026, 0.02], [0.012, 0.02]], M.std(COPPER, 0.4, 0.6), M.cut(c)), 0.05, 0.2, -0.02));
      S.add(at(cylY(0.008, 0.008, 0.1, M.std(RUBBER, 0.8, 0), 8), 0, 0.12, -0.01));
      const spark = at(ball(0.02, M.glow(0xbfe3ff)), 0, -0.145, 0);
      const flash = at(ball(0.05, M.glow(0x9fd2ff, 0.4)), 0, -0.145, 0);
      g.add(spark, flash);
      const ch = pulses([V(-0.08, 0.2, -0.02), V(0.0, 0.15, -0.01), V(0, -0.13, 0)], 0x9fd2ff, 6);
      g.add(ch.mesh);
      return (k, t) => {
        const on = k > 0.1 && t % 0.8 < 0.06;
        spark.visible = flash.visible = on;
        ch.update(k > 0.1 ? 1 : 0, t);
      };
    });
  },

  // ---------------------------------------------------------- oxygen masks
  mask(c, x = {}) {
    return x.id === "pax-mask" ? CUT_MASK.pax(c, x) : CUT_MASK.crew(c, x);
  },

  // ---------------------------------------------------------- emergency light
  light(c) {
    return model((S, g) => {
      S.add(halfCase(0.3, 0.06, 0.14, 0.006, M.dark(c), M.cut(c)));
      for (let i = 0; i < 3; i++) S.add(at(cylX(0.016, 0.016, 0.06, M.std(0x3a7a3a, 0.5, 0.2)), -0.08 + i * 0.065, -0.005, -0.03));
      S.add(at(box(0.08, 0.004, 0.08, M.std(PCB, 0.6, 0.1)), 0.11, -0.02, -0.03));
      const leds = [];
      for (let i = 0; i < 4; i++) {
        const l = at(box(0.012, 0.008, 0.012, M.std(0xfff3c4, 0.3, 0, 0.2)), 0.08 + (i % 2) * 0.03, -0.016, -0.05 + Math.floor(i / 2) * 0.03);
        leds.push(l);
        g.add(l);
      }
      const glow = at(box(0.1, 0.01, 0.08, M.glow(0xfff3c4, 0.5)), 0.11, -0.032, -0.03);
      g.add(glow);
      return (k) => {
        glow.visible = k > 0.5;
        for (const l of leds) l.material = k > 0.5 ? M.glow(0xfff8dc) : M.std(0xfff3c4, 0.3, 0, 0.2);
      };
    });
  },
};

// ============================================================ pump variants
const CUT_PUMP = {
  // axial-piston pump with swashplate (engine-driven or electric)
  piston(c, x) {
    const f = medium(x);
    const fl = new THREE.Color(f).multiplyScalar(0.45).getHex();
    const electric = x.id === "emp";
    return model((S, g) => {
      // housing, valve block with suction and pressure ports
      S.add(toX(lathe([[0.03, -0.2], [0.11, -0.2], [0.11, -0.18], [0.13, -0.18], [0.13, 0.14], [0.11, 0.14], [0.11, 0.12], [0.03, 0.12]].map(([r, y]) => [r, y]), M.body(c), M.cut(c))));
      S.add(at(halfCase(0.08, 0.26, 0.24, 0.012, M.body(c), M.cut(c)), 0.17, 0, 0));
      S.add(at(lathe(tubeProfile(0.026, 0.038, 0.1), M.body(c), M.cut(c)), 0.18, 0.18, -0.04));
      S.add(at(lathe(tubeProfile(0.018, 0.028, 0.1), M.body(c), M.cut(c)), 0.18, -0.18, -0.04));
      // valve plate with its kidney ports
      S.add(at(cylX(0.1, 0.1, 0.01, M.metal(c), 32), 0.125, 0, 0));
      const kid = (y, m) => S.add(at(box(0.004, 0.05, 0.03, m), 0.131, y, -0.04));
      kid(0.05, M.fluid(fl, 0.8));
      kid(-0.05, M.fluid(f, 0.9));
      // swashplate (fixed tilt shown at mid displacement) and compensator
      const swash = new THREE.Group();
      swash.position.x = -0.13;
      swash.add(at(cylX(0.105, 0.105, 0.02, M.dark(c), 32), 0, 0, 0));
      S.add(at(toX(lathe(tubeProfile(0.012, 0.02, 0.08), M.metal(c), M.cut(c))), 0.0, 0.16, -0.03));
      // drive: electric motor or AGB flange with disconnect
      if (electric) {
        S.add(at(toX(lathe([[0.1, -0.14], [0.125, -0.14], [0.125, 0.14], [0.1, 0.14]], M.dark(c), M.cut(c))), -0.36, 0, 0));
        S.add(at(toX(lathe([[0.075, -0.1], [0.098, -0.1], [0.098, 0.1], [0.075, 0.1]], M.std(COPPER, 0.4, 0.6), M.cut(c))), -0.36, 0, 0));
        for (let i = 0; i < 9; i++) S.add(at(toX(lathe([[0.125, -0.003], [0.145, -0.003], [0.145, 0.003], [0.125, 0.003]], M.dark(c), M.cut(c), { segs: 24 })), -0.47 + i * 0.028, 0, 0)); // cooling fins
        connector(S, -0.36, 0.15, -0.05, M.dark(c), M.metal(c));
      } else {
        const fl = toX(lathe([[0.04, -0.015], [0.16, -0.015], [0.16, 0.015], [0.04, 0.015]], M.body(c), M.cut(c)));
        bolts(fl.children[0], 6, 0.135, -0.02, M.metal(c));
        S.add(at(fl, -0.22, 0, 0));
        S.add(at(toX(lathe([[0.02, -0.04], [0.04, -0.04], [0.04, 0.04], [0.02, 0.04]], M.std(0x8a6d3b, 0.7, 0.2), M.cut(c))), -0.27, 0, 0)); // shear-neck coupling
      }
      // rotating group: shaft, cylinder barrel sleeves, pistons and slippers
      const rot = new THREE.Group();
      rot.add(cylX(0.02, 0.02, electric ? 0.7 : 0.5, M.metal(c), 12));
      if (electric) rot.add(at(cylX(0.07, 0.07, 0.2, M.std(0x5b636e, 0.4, 0.8)), -0.24, 0, 0));
      else rot.add(at(cylX(0.022, 0.022, 0.06, M.lit(c), 6), -0.27, 0, 0));
      const NP = 7;
      const RP = 0.062;
      rot.add(at(toX(lathe([[0.03, -0.065], [0.088, -0.065], [0.088, 0.065], [0.03, 0.065]], M.metal(c), null, { full: true })), 0.05, 0, 0));
      const pist = [];
      for (let i = 0; i < NP; i++) {
        const a = (i / NP) * TAU;
        const p = new THREE.Group();
        p.add(cylX(0.016, 0.016, 0.12, M.lit(c), 12), at(cylX(0.024, 0.024, 0.012, M.dark(c), 12), -0.065, 0, 0));
        p.position.set(0, Math.cos(a) * RP, Math.sin(a) * RP);
        p.userData.a = a;
        pist.push(p);
        rot.add(p);
      }
      g.add(rot, swash);
      // the barrel hides the pistons: show it as a cage (translucent)
      rot.children[2].traverse((m) => m.isMesh && (m.material = M.fluid(new THREE.Color(c).getHex(), 0.25)));
      const suction = new Stream([[V(0.18, 0.26, -0.04), V(0.18, 0.08, -0.04), V(0.135, 0.05, -0.04)], [V(0.185, 0.26, -0.03), V(0.185, 0.08, -0.03), V(0.135, 0.04, -0.03)]], { n: 16, colors: [fl], speed: 0.8 });
      const press = new Stream([[V(0.135, -0.05, -0.04), V(0.18, -0.08, -0.04), V(0.18, -0.26, -0.04)], [V(0.135, -0.04, -0.03), V(0.185, -0.08, -0.03), V(0.185, -0.26, -0.03)]], { n: 16, colors: [f], speed: 1.1 });
      g.add(suction.mesh, press.mesh);
      const sp = spinner();
      return (k, t) => {
        const tilt = (6 + 10 * k) * (Math.PI / 180);
        swash.rotation.z = 0;
        swash.rotation.y = tilt;
        const ang = sp(14 * k, t);
        rot.rotation.x = ang;
        for (const p of pist) {
          // the slipper rides on the tilted plate: axial position follows the rotation angle
          const phi = p.userData.a + ang;
          p.position.x = 0.01 + Math.sin(phi) * RP * Math.tan(tilt);
        }
        suction.update(k, t);
        press.update(k, t);
      };
    });
  },
  // submerged centrifugal booster pump (fuel)
  centrifugal(c, x) {
    const f = medium(x);
    return model((S, g) => {
      S.add(lathe([[0.1, -0.2], [0.12, -0.2], [0.12, 0.22], [0.02, 0.22], [0.02, 0.2], [0.1, 0.2]], M.body(c), M.cut(c)));
      S.add(at(lathe([[0.06, -0.09], [0.098, -0.09], [0.098, 0.09], [0.06, 0.09]], M.std(COPPER, 0.4, 0.6), M.cut(c)), 0, 0.08, 0));
      S.add(lathe([[0.02, -0.2], [0.1, -0.2], [0.1, -0.18], [0.02, -0.18]], M.dark(c), M.cut(c)));
      // inlet screen and volute outlet
      for (let i = 0; i < 10; i++) S.add(at(cylY(0.002, 0.002, 0.06, M.metal(c), 4), Math.sin(Math.PI / 2 + i * 0.31) * 0.07, -0.25, Math.cos(Math.PI / 2 + i * 0.31) * 0.07));
      S.add(at(toX(lathe(tubeProfile(0.025, 0.036, 0.16), M.body(c), M.cut(c))), 0.19, -0.14, -0.03));
      S.add(at(cylY(0.09, 0.09, 0.4, M.fluid(f, 0.12)), 0, 0, -0.0));
      connector(S, 0, 0.25, -0.04, M.dark(c), M.metal(c));
      const rot = new THREE.Group();
      rot.add(at(cylY(0.055, 0.055, 0.16, M.std(0x5b636e, 0.4, 0.8)), 0, 0.08, 0), cylY(0.012, 0.012, 0.38, M.metal(c), 10));
      const imp = at(new THREE.Group(), 0, -0.14, 0);
      imp.add(cylY(0.085, 0.085, 0.008, M.lit(c), 32));
      for (let i = 0; i < 7; i++) {
        const b = at(box(0.07, 0.035, 0.006, M.lit(c)), 0.045, 0.02, 0);
        const a = new THREE.Group();
        a.rotation.y = (i / 7) * TAU;
        b.rotation.y = 0.5;
        a.add(b);
        imp.add(a);
      }
      rot.add(imp);
      g.add(rot);
      const paths = [];
      for (let j = 0; j < 4; j++) {
        const pts = [V(0.02 * j - 0.03, -0.3, -0.02), V(0, -0.18, -0.02)];
        for (let i = 1; i <= 8; i++) {
          const a = Math.PI / 2 + j * 0.6 + i * 0.5;
          const r = 0.02 + i * 0.009;
          pts.push(V(Math.sin(a) * r, -0.14, -Math.abs(Math.cos(a) * r)));
        }
        pts.push(V(0.11, -0.14, -0.03), V(0.27, -0.14, -0.03));
        paths.push(pts);
      }
      const st = new Stream(paths, { n: 30, colors: [f], speed: 0.6 });
      g.add(st.mesh);
      const sp = spinner();
      return (k, t) => {
        rot.rotation.y = sp(16 * k, t);
        st.update(k, t);
      };
    });
  },
  // gear pump (engine HP fuel pump)
  gear(c, x) {
    const f = medium(x);
    return model((S, g) => {
      S.add(halfCase(0.36, 0.3, 0.16, 0.014, M.body(c), M.cut(c)));
      S.add(at(toX(lathe(tubeProfile(0.028, 0.04, 0.12), M.body(c), M.cut(c))), -0.24, -0.06, -0.03));
      S.add(at(toX(lathe(tubeProfile(0.02, 0.032, 0.12), M.body(c), M.cut(c))), 0.24, 0.06, -0.03));
      S.add(at(spring(0.014, 0.003, 5, 0.06, M.metal(c)), 0.12, 0.08, -0.04));
      S.add(at(cylY(0.018, 0.018, 0.012, M.lit(c)), 0.12, 0.078, -0.04));
      const g1 = at(gear(0.07, 14, 0.05, M.lit(c)), -0.065, 0, -0.035);
      const g2 = at(gear(0.07, 14, 0.05, M.metal(c)), 0.065, 0, -0.035);
      g2.rotation.z = Math.PI / 14;
      g.add(g1, g2, at(cylZ(0.016, 0.016, 0.2, M.metal(c), 10), -0.065, 0, -0.05));
      const arc = (cx, a0, a1, n = 9) => Array.from({ length: n }, (_, i) => {
        const a = a0 + ((a1 - a0) * i) / (n - 1);
        return V(cx + Math.cos(a) * 0.077, Math.sin(a) * 0.077, -0.012);
      });
      // fluid carried round the outside of each gear, from the inlet (bottom) to the outlet (top)
      const pa = [V(-0.3, -0.06, -0.02), ...arc(-0.065, -Math.PI / 2, -Math.PI * 1.5), V(0.3, 0.06, -0.02)];
      const pb = [V(-0.3, -0.06, -0.02), ...arc(0.065, -Math.PI / 2, Math.PI / 2), V(0.3, 0.06, -0.02)];
      const st = new Stream([pa, pb], { n: 30, colors: [new THREE.Color(f).multiplyScalar(0.6).getHex(), f], speed: 0.5 });
      g.add(st.mesh);
      const sp = spinner();
      return (k, t) => {
        const a = sp(6 * k, t);
        g1.rotation.z = a;
        g2.rotation.z = Math.PI / 14 - a;
        st.update(k, t);
      };
    });
  },
};

// ============================================================ turbomachinery variants
const CUT_TURBO = {
  // three-wheel air cycle machine: fan, compressor and turbine on one shaft
  acm(c) {
    return model((S, g) => {
      S.add(toX(lathe([[0.2, -0.32], [0.215, -0.32], [0.215, -0.14], [0.12, -0.1], [0.17, -0.06], [0.17, 0.04], [0.1, 0.08], [0.16, 0.12], [0.16, 0.3], [0.145, 0.3], [0.145, 0.13], [0.085, 0.09], [0.155, 0.045], [0.155, -0.05], [0.105, -0.09], [0.2, -0.14]], M.body(c), M.cut(c))));
      // air bearings
      for (const xx of [-0.06, 0.08]) S.add(at(toX(lathe([[0.02, -0.015], [0.035, -0.015], [0.035, 0.015], [0.02, 0.015]], M.std(0x8a6d3b, 0.7, 0.2), M.cut(c))), xx, 0, 0));
      for (const [xx, yy] of [[-0.0, 0.2], [0.21, -0.2]]) S.add(at(lathe(tubeProfile(0.04, 0.052, 0.12), M.body(c), M.cut(c)), xx, yy, -0.06));
      const rot = new THREE.Group();
      rot.add(cylX(0.018, 0.018, 0.62, M.metal(c), 12));
      const fanR = at(bladeRing(14, 0.03, 0.19, 0.05, 0.6, M.lit(c)), -0.24, 0, 0);
      const comp = at(bladeRing(12, 0.03, 0.14, 0.07, 0.15, M.std(0xd8dde3, 0.3, 0.8)), -0.0, 0, 0);
      const turb = at(bladeRing(13, 0.03, 0.13, 0.06, -0.3, M.std(0x9aa3ad, 0.3, 0.8)), 0.2, 0, 0);
      rot.add(fanR, comp, turb, at(cylX(0.045, 0.03, 0.06, M.metal(c)), -0.0, 0, 0), at(cylX(0.03, 0.045, 0.06, M.metal(c)), 0.2, 0, 0));
      g.add(rot);
      const ram = new Stream(lanes(-0.55, -0.12, 0.16, 5), { n: 26, colors: [COLD, 0xa8d8ff], speed: 0.6 });
      const cp = new Stream([[V(0.0, 0.3, -0.06), V(0.0, 0.17, -0.06), V(-0.02, 0.06, -0.04), V(0.04, 0.12, -0.04), V(0.1, 0.16, -0.05), V(0.3, 0.16, -0.05)]], { n: 14, colors: [0xff9a50, HOT], speed: 0.7 });
      const tb = new Stream([[V(0.2, -0.3, -0.06), V(0.21, -0.15, -0.06), V(0.2, -0.04, -0.04), V(0.28, 0.0, -0.04), V(0.5, 0.0, -0.04)]], { n: 14, colors: [0xffb070, COLD], speed: 0.7 });
      g.add(ram.mesh, cp.mesh, tb.mesh);
      const sp = spinner();
      return (k, t) => {
        rot.rotation.x = sp(20 * k, t);
        ram.update(k, t);
        cp.update(k, t);
        tb.update(k, t);
      };
    });
  },
  // axial fan in its duct (recirculation, avionics ventilation)
  axial(c, x) {
    return model((S, g) => {
      S.add(toX(lathe(tubeProfile(0.2, 0.215, 0.34, { flange: 0.25, ft: 0.02 }), M.body(c), M.cut(c))));
      S.add(toX(lathe([[0.0, -0.12], [0.065, -0.12], [0.065, 0.08], [0.0, 0.1]], M.dark(c), M.cut(c))));
      S.add(toX(lathe([[0.04, -0.08], [0.06, -0.08], [0.06, 0.04], [0.04, 0.04]], M.std(COPPER, 0.4, 0.6), M.cut(c))));
      for (let i = 0; i < 6; i++) {
        const a = Math.PI / 2 + ((i + 0.5) / 6) * Math.PI;
        const v = at(box(0.06, 0.135, 0.006, M.dark(c)), 0.1, Math.cos(a) * 0.135, Math.sin(a) * 0.135);
        v.rotation.x = -a + Math.PI / 2;
        S.add(v);
      }
      if (x.id === "recirc-fan") {
        S.add(at(halfCase(0.16, 0.44, 0.44, 0.012, M.dark(c), M.cut(c)), -0.28, 0, 0));
        for (let i = -9; i <= 9; i++) S.add(at(box(0.12, 0.004, 0.2, M.std(0xf0ead6, 0.8, 0, 0.1)), -0.28, i * 0.02, -0.1).rotateZ(i % 2 ? 0.35 : -0.35));
      }
      const rot = new THREE.Group();
      rot.add(bladeRing(9, 0.07, 0.195, 0.08, 0.55, M.lit(c), 0.01), cylX(0.07, 0.07, 0.06, M.metal(c)));
      g.add(rot);
      const st = new Stream(lanes(-0.45, 0.4, 0.17, 6), { n: 34, colors: [0xcfe6ff], speed: 0.7 });
      g.add(st.mesh);
      const sp = spinner();
      return (k, t) => {
        rot.rotation.x = sp(18 * k, t);
        st.update(k, t);
      };
    });
  },
  // auxiliary power unit: load compressor, power section, combustor, turbine
  apu(c) {
    return model((S, g) => {
      S.add(toX(lathe([[0.17, -0.42], [0.185, -0.42], [0.185, -0.2], [0.23, -0.1], [0.23, 0.12], [0.2, 0.2], [0.16, 0.42], [0.145, 0.42], [0.185, 0.2], [0.215, 0.12], [0.215, -0.1], [0.17, -0.2]], M.body(c), M.cut(c))));
      // annular combustor liner
      S.add(at(toX(lathe([[0.12, -0.07], [0.2, -0.07], [0.2, 0.07], [0.12, 0.07]], M.std(0x8b5a3c, 0.6, 0.5), M.cut(c))), 0.06, 0, 0));
      S.add(at(lathe(tubeProfile(0.04, 0.05, 0.14), M.body(c), M.cut(c)), -0.25, 0.25, -0.06));
      const rot = new THREE.Group();
      rot.add(cylX(0.025, 0.025, 0.86, M.metal(c), 12));
      rot.add(at(bladeRing(12, 0.04, 0.16, 0.08, 0.2, M.std(0xd8dde3, 0.3, 0.8)), -0.3, 0, 0));
      rot.add(at(bladeRing(12, 0.04, 0.15, 0.08, 0.2, M.std(0xd8dde3, 0.3, 0.8)), -0.15, 0, 0));
      rot.add(at(bladeRing(18, 0.06, 0.13, 0.04, -0.4, M.std(0x9aa3ad, 0.3, 0.8)), 0.2, 0, 0));
      rot.add(at(bladeRing(18, 0.06, 0.14, 0.04, -0.4, M.std(0x9aa3ad, 0.3, 0.8)), 0.26, 0, 0));
      g.add(rot);
      const flame = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 6, 4), M.glow(0xffa030, 0.85), 24);
      g.add(flame);
      const air = new Stream(lanes(-0.55, -0.05, 0.13, 5), { n: 24, colors: [COLD, 0xffffff], speed: 0.6 });
      const gas = new Stream(lanes(0.12, 0.6, 0.13, 5), { n: 24, colors: [HOT, 0x8a8f98], speed: 0.9 });
      g.add(air.mesh, gas.mesh);
      const m4 = new THREE.Matrix4();
      const sp = spinner();
      return (k, t) => {
        rot.rotation.x = sp(20 * k, t);
        for (let i = 0; i < 24; i++) {
          const a = Math.PI / 2 + (i / 24) * Math.PI;
          const fl = 0.7 + 0.3 * Math.sin(t * 20 + i * 2.1);
          m4.makeScale(fl, fl, fl).setPosition(0.06 + 0.04 * Math.sin(t * 9 + i), Math.cos(a) * 0.16, Math.sin(a) * 0.16 * 0.98);
          flame.setMatrixAt(i, m4);
        }
        flame.instanceMatrix.needsUpdate = true;
        flame.visible = k > 0.1;
        air.update(k, t);
        gas.update(k, t);
      };
    });
  },
  // air turbine starter: turbine, reduction gears and output clutch
  ats(c) {
    return model((S, g) => {
      S.add(toX(lathe([[0.13, -0.18], [0.145, -0.18], [0.145, 0.06], [0.1, 0.1], [0.1, 0.18], [0.085, 0.18], [0.085, 0.1], [0.13, 0.06]], M.body(c), M.cut(c))));
      S.add(at(halfCase(0.2, 0.26, 0.2, 0.012, M.dark(c), M.cut(c)), -0.28, 0, 0));
      S.add(at(lathe(tubeProfile(0.045, 0.058, 0.14), M.body(c), M.cut(c)), 0.0, 0.22, -0.05));
      const rot = new THREE.Group();
      rot.add(cylX(0.016, 0.016, 0.5, M.metal(c), 10), at(bladeRing(20, 0.05, 0.125, 0.04, -0.5, M.lit(c)), 0.02, 0, 0));
      g.add(rot);
      const gA = at(gear(0.035, 10, 0.02, M.metal(c)), -0.28, 0.06, -0.04);
      const gB = at(gear(0.085, 24, 0.02, M.metal(c)), -0.28, -0.06, -0.04);
      const out = at(cylX(0.022, 0.022, 0.25, M.metal(c), 10), -0.42, -0.06, -0.02);
      g.add(gA, gB, out);
      const st = new Stream([[V(0.0, 0.36, -0.05), V(0.0, 0.16, -0.05), V(0.02, 0.1, -0.03), V(0.06, 0.0, -0.03), V(0.3, 0.0, -0.03)]], { n: 18, colors: [0xff9a50, 0xcfe6ff], speed: 0.8 });
      g.add(st.mesh);
      const sp = spinner();
      return (k, t) => {
        const a = sp(20 * k, t);
        rot.rotation.x = a;
        gA.rotation.z = a * 0.4;
        gB.rotation.z = -a * 0.4 * (10 / 24);
        out.rotation.x = -a * 0.4 * (10 / 24);
        st.update(k, t);
      };
    });
  },
  // three-spool engine core: IP and HP compressors, combustor, HP, IP and LP turbines
  core(c) {
    return model((S, g) => {
      S.add(toX(lathe([[0.3, -0.6], [0.315, -0.6], [0.315, -0.1], [0.27, 0.05], [0.29, 0.2], [0.34, 0.6], [0.325, 0.6], [0.275, 0.2], [0.255, 0.05], [0.3, -0.1]], M.body(c), M.cut(c))));
      S.add(at(toX(lathe([[0.17, -0.08], [0.25, -0.08], [0.25, 0.08], [0.17, 0.08]], M.std(0x8b5a3c, 0.6, 0.5), M.cut(c))), 0.0, 0, 0));
      // stator vanes (fixed) between rotor stages
      for (let i = 0; i < 9; i++) {
        const xx = -0.56 + i * 0.055;
        const rr = 0.29 - i * 0.012;
        S.add(at(bladeRing(10, rr - 0.08 + i * 0.005, rr, 0.015, 0.3, M.dark(c)), xx + 0.027, 0, 0));
      }
      const ip = new THREE.Group();
      const hp = new THREE.Group();
      const lp = new THREE.Group();
      lp.add(cylX(0.03, 0.03, 1.3, M.metal(c), 12));
      ip.add(at(cylX(0.05, 0.05, 0.9, M.std(0x9aa3ad, 0.3, 0.8), 16), -0.1, 0, 0));
      hp.add(at(cylX(0.07, 0.07, 0.5, M.std(0xc4ccd5, 0.3, 0.8), 16), -0.05, 0, 0));
      for (let i = 0; i < 5; i++) ip.add(at(bladeRing(14, 0.09 + i * 0.01, 0.29 - i * 0.012, 0.025, 0.4, M.std(0xd8dde3, 0.3, 0.8)), -0.56 + i * 0.055, 0, 0));
      for (let i = 5; i < 9; i++) hp.add(at(bladeRing(16, 0.12, 0.29 - i * 0.012, 0.02, 0.4, M.lit(c)), -0.56 + i * 0.055, 0, 0));
      hp.add(at(bladeRing(18, 0.13, 0.25, 0.03, -0.5, M.std(0xb37a4a, 0.4, 0.7)), 0.13, 0, 0));
      ip.add(at(bladeRing(18, 0.12, 0.27, 0.03, -0.5, M.std(0xb37a4a, 0.4, 0.7)), 0.2, 0, 0));
      for (let i = 0; i < 4; i++) lp.add(at(bladeRing(20, 0.12, 0.29 + i * 0.012, 0.025, -0.5, M.std(0x9aa3ad, 0.3, 0.8)), 0.29 + i * 0.07, 0, 0));
      g.add(lp, ip, hp);
      const flame = new THREE.InstancedMesh(new THREE.SphereGeometry(0.02, 6, 4), M.glow(0xffa030, 0.85), 30);
      g.add(flame);
      const air = new Stream(lanes(-0.75, -0.08, 0.22, 7), { n: 40, colors: [COLD, 0xffffff, 0xffc070], speed: 0.6 });
      const gas = new Stream(lanes(0.08, 0.8, 0.22, 7), { n: 40, colors: [HOT, 0xff9a50, 0x8a8f98], speed: 0.9 });
      g.add(air.mesh, gas.mesh);
      const m4 = new THREE.Matrix4();
      const sp = spinner();
      return (k, t) => {
        const a = sp(10 * k, t);
        lp.rotation.x = a;
        ip.rotation.x = -a * 1.6;
        hp.rotation.x = a * 2.4;
        for (let i = 0; i < 30; i++) {
          const a = Math.PI / 2 + (i / 30) * Math.PI;
          const fl = 0.7 + 0.3 * Math.sin(t * 22 + i * 1.7);
          m4.makeScale(fl, fl, fl).setPosition(0.0 + 0.05 * Math.sin(t * 11 + i), Math.cos(a) * 0.21, Math.sin(a) * 0.21 * 0.98);
          flame.setMatrixAt(i, m4);
        }
        flame.instanceMatrix.needsUpdate = true;
        flame.visible = k > 0.1;
        air.update(k, t);
        gas.update(k, t);
      };
    });
  },
};

// ============================================================ bottles and containers
const CUT_BOTTLE = {
  // fire extinguisher: agent under nitrogen, squib-fired discharge head, gauge
  extinguisher(c, x) {
    return model((S, g) => {
      const sph = [];
      for (let i = 0; i <= 16; i++) {
        const a = -Math.PI / 2 + (i / 16) * Math.PI;
        sph.push([0.2 * Math.cos(a), 0.2 * Math.sin(a)]);
      }
      for (let i = 16; i >= 0; i--) {
        const a = -Math.PI / 2 + (i / 16) * Math.PI;
        sph.push([0.185 * Math.cos(a), 0.185 * Math.sin(a)]);
      }
      S.add(lathe(sph, M.body(c), M.cut(c)));
      S.add(at(lathe(tubeProfile(0.025, 0.04, 0.1), M.metal(c), M.cut(c)), 0, -0.24, 0));
      S.add(at(lathe(tubeProfile(0.02, 0.03, 0.08), M.metal(c), M.cut(c)), 0, 0.23, 0));
      // discharge head: squib cartridge and wires
      S.add(at(halfCase(0.12, 0.06, 0.1, 0.008, M.dark(c), M.cut(c)), 0, -0.31, 0));
      S.add(at(cylX(0.014, 0.014, 0.06, M.std(0xd9b44a, 0.4, 0.7)), 0.04, -0.31, -0.02));
      S.add(at(toX(lathe(tubeProfile(0.018, 0.026, 0.2), M.metal(c), M.cut(c))), 0.15, -0.31, -0.02));
      connector(S, 0.08, -0.36, -0.03, M.dark(c), M.metal(c));
      const dial = at(cylY(0.04, 0.04, 0.015, M.std(0xf4f4f4, 0.6, 0, 0.3)), 0, 0.28, 0);
      S.add(dial);
      const needle = at(box(0.004, 0.004, 0.032, M.std(0xff2b2b, 0.5, 0, 0.6)), 0, 0.29, 0);
      const disc = at(cylY(0.025, 0.025, 0.003, M.std(STEEL, 0.3, 0.9)), 0, -0.285, 0);
      const liquid = new THREE.Group();
      const prof = [];
      for (let i = 0; i <= 12; i++) {
        const a = -Math.PI / 2 + (i / 12) * (Math.PI / 2);
        prof.push([0.183 * Math.cos(a), 0.183 * Math.sin(a)]);
      }
      prof.push([0, 0]);
      liquid.add(lathe(prof, M.fluid(0xf4f4f4, 0.45), M.fluid(0xf4f4f4, 0.55)));
      const gas = lathe(sph.slice(0, 17).map(([r, y]) => [r * 0.92, y * 0.92]).concat([[0, 0.184]]), M.fluid(0x9fd2ff, 0.12), null);
      const flash = at(ball(0.04, M.glow(0xffd060, 0.8)), 0.04, -0.31, -0.02);
      g.add(liquid, gas, needle, disc, flash);
      const mist = new Stream([[V(0, -0.15, -0.02), V(0, -0.28, -0.02), V(0.05, -0.31, -0.02), V(0.3, -0.31, -0.02)], [V(0.01, -0.16, -0.01), V(0.01, -0.28, -0.01), V(0.05, -0.32, -0.01), V(0.3, -0.32, -0.01)]], { n: 26, r: 0.01, colors: [0xffffff], speed: 1.2, opacity: 0.8 });
      g.add(mist.mesh);
      return (k, t) => {
        // k: 0 charged → 1 discharged
        const lvl = 1 - k;
        liquid.scale.set(1, Math.max(0.02, lvl * 1.15), 1);
        needle.rotation.y = -1.1 + 2.0 * lvl;
        const firing = k > 0.05 && k < 0.95;
        disc.visible = k < 0.05;
        flash.visible = k > 0.03 && k < 0.12;
        mist.update(firing ? 1 : 0, t);
      };
    });
  },
  // crew oxygen cylinder with regulator
  oxygen(c, x) {
    return model((S, g) => {
      S.add(lathe([[0.1, -0.22], [0.115, -0.22], [0.115, 0.2], [0.04, 0.27], [0.02, 0.27], [0.02, 0.255], [0.035, 0.255], [0.1, 0.19]], M.body(c), M.cut(c)));
      S.add(lathe([[0.0, -0.24], [0.115, -0.24], [0.115, -0.22], [0.0, -0.22]], M.body(c), M.cut(c)));
      S.add(at(halfCase(0.12, 0.08, 0.1, 0.008, M.dark(c), M.cut(c)), 0, 0.31, 0));
      S.add(at(spring(0.012, 0.0025, 5, 0.04, M.metal(c)), -0.02, 0.29, -0.02));
      S.add(at(toX(lathe(tubeProfile(0.008, 0.014, 0.2), M.metal(c), M.cut(c))), 0.15, 0.31, -0.02));
      S.add(at(cylZ(0.035, 0.035, 0.015, M.std(0xf4f4f4, 0.6, 0, 0.3)), 0.03, 0.31, -0.005));
      const gas = lathe([[0, -0.22], [0.098, -0.22], [0.098, 0.18], [0, 0.18]], M.fluid(0x8ff3ff, 0.2), M.fluid(0x8ff3ff, 0.3));
      g.add(gas);
      const st = new Stream([[V(0, -0.1, -0.03), V(0, 0.25, -0.02), V(0.02, 0.31, -0.02), V(0.25, 0.31, -0.02)]], { n: 16, colors: [0x8ff3ff], speed: 0.6 });
      g.add(st.mesh);
      return (k, t) => st.update(k, t);
    });
  },
  // battery: cells, monitoring board and terminals
  battery(c) {
    return model((S, g) => {
      S.add(halfCase(0.4, 0.22, 0.26, 0.012, M.dark(c), M.cut(c)));
      for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) S.add(at(lathe([[0.0, -0.08], [0.028, -0.08], [0.028, 0.08], [0.0, 0.08]], M.std(0x4a6fa5, 0.5, 0.3), M.cut(c)), -0.15 + i * 0.06, -0.01, -0.03 - j * 0.065));
      S.add(at(box(0.36, 0.008, 0.2, M.std(PCB, 0.6, 0.1)), 0, 0.085, -0.06));
      for (let i = 0; i < 5; i++) S.add(at(box(0.03, 0.01, 0.02, M.std(CHIP, 0.5, 0.2)), -0.12 + i * 0.06, 0.093, -0.05));
      for (const s of [-1, 1]) S.add(at(cylY(0.02, 0.02, 0.05, s > 0 ? M.std(0xd03030, 0.5, 0.2) : M.std(0x202020, 0.5, 0.2)), s * 0.12, 0.13, -0.06));
      const bar = at(box(0.12, 0.014, 0.004, M.glow(0x46e07a)), 0.0, -0.09, 0.0);
      const p = pulses([V(-0.12, 0.13, -0.06), V(-0.12, 0.2, -0.06), V(0.12, 0.2, -0.06), V(0.12, 0.13, -0.06)], 0xffe066, 6);
      g.add(bar, p.mesh);
      return (k, t) => {
        bar.scale.x = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 0.3));
        p.update(k, t);
      };
    });
  },
  // mixer unit: pack air and recirculated air meet before distribution
  mixer(c) {
    return model((S, g) => {
      S.add(lathe([[0.17, -0.2], [0.185, -0.2], [0.185, 0.18], [0.07, 0.26], [0.07, 0.34], [0.055, 0.34], [0.055, 0.25], [0.17, 0.17]], M.body(c), M.cut(c)));
      S.add(lathe([[0.0, -0.22], [0.185, -0.22], [0.185, -0.2], [0.0, -0.2]], M.body(c), M.cut(c)));
      for (const s of [-1, 1]) S.add(at(toX(lathe(tubeProfile(0.045, 0.055, 0.14), M.body(c), M.cut(c))), s * 0.25, -0.1, -0.06));
      S.add(at(lathe(tubeProfile(0.045, 0.055, 0.12), M.body(c), M.cut(c)), 0, -0.28, -0.06));
      const packs = new Stream([[V(-0.32, -0.1, -0.06), V(-0.1, -0.08, -0.06), V(0, 0.1, -0.06), V(0, 0.36, -0.06)], [V(0.32, -0.1, -0.06), V(0.1, -0.08, -0.06), V(0, 0.1, -0.05), V(0, 0.36, -0.05)]], { n: 26, colors: [COLD, 0x9fd2ff], speed: 0.5 });
      const rec = new Stream([[V(0, -0.36, -0.06), V(0, -0.15, -0.06), V(0.03, 0.05, -0.06), V(0, 0.36, -0.06)]], { n: 14, colors: [0xc8c8c8, 0x9fd2ff], speed: 0.5 });
      g.add(packs.mesh, rec.mesh);
      return (k, t) => {
        packs.update(k, t);
        rec.update(k, t);
      };
    });
  },
  // evacuation slide pack: folded slide and inflation bottle
  slide(c) {
    return model((S, g) => {
      S.add(halfCase(0.5, 0.2, 0.24, 0.01, M.dark(c), M.cut(c)));
      for (let i = 0; i < 6; i++) S.add(at(box(0.44, 0.022, 0.1, M.std(0xf2c230, 0.8, 0, 0.15)), 0, -0.07 + i * 0.026, -0.06));
      S.add(at(toX(lathe([[0.0, -0.13], [0.035, -0.13], [0.035, 0.13], [0.0, 0.13]], M.metal(c), M.cut(c))), 0.0, -0.06, -0.1));
      const st = new Stream([[V(-0.13, -0.06, -0.1), V(0.13, -0.06, -0.1), V(0.2, 0.0, -0.06)]], { n: 12, colors: [0xcfe6ff], speed: 0.8 });
      g.add(st.mesh);
      return (k, t) => st.update(k > 0.5 ? 1 : 0, t);
    });
  },
};

// ============================================================ electrical / electronic units
const CUT_ELEC = {
  // line-replaceable unit: boards, chips, power supply, connector, data on the boards
  lru(c, x) {
    return model((S, g) => {
      S.add(halfCase(0.42, 0.26, 0.36, 0.01, M.dark(c), M.cut(c)));
      const boards = [-0.08, -0.02, 0.04];
      for (const y of boards) {
        S.add(at(box(0.32, 0.006, 0.16, M.std(PCB, 0.6, 0.1, 0.1)), 0.02, y, -0.09));
        for (let i = 0; i < 4; i++) S.add(at(box(0.04, 0.008, 0.04, M.std(CHIP, 0.5, 0.2)), -0.08 + i * 0.07, y + 0.007, -0.06 - (i % 2) * 0.05));
        for (let i = 0; i < 3; i++) S.add(at(cylY(0.006, 0.006, 0.02, M.std(0x3a5a9a, 0.5, 0.2), 8), 0.13, y + 0.012, -0.04 - i * 0.03));
        S.add(at(box(0.02, 0.03, 0.16, M.std(0x111111, 0.6, 0.1)), -0.15, y, -0.09)); // board connector
      }
      // power supply: transformer and heat sink
      S.add(at(mesh(new THREE.TorusGeometry(0.03, 0.014, 8, 20), M.std(COPPER, 0.4, 0.6)), 0.12, 0.09, -0.09).rotateX(Math.PI / 2));
      for (let i = 0; i < 6; i++) S.add(at(box(0.004, 0.04, 0.1, M.std(STEEL, 0.4, 0.7)), -0.05 + i * 0.012, 0.095, -0.09));
      // rear connector with pins, front handle
      S.add(at(box(0.02, 0.2, 0.16, M.metal(c)), -0.215, 0, -0.09));
      for (let i = 0; i < 8; i++) S.add(at(cylX(0.004, 0.004, 0.03, M.std(0xd9b44a, 0.3, 0.9), 6), -0.235, -0.07 + i * 0.02, -0.06));
      S.add(at(box(0.02, 0.02, 0.2, M.metal(c)), 0.225, 0.1, -0.09));
      const leds = [];
      for (let i = 0; i < 4; i++) {
        const l = at(box(0.004, 0.02, 0.03, M.lit(c)), 0.212, -0.06 + i * 0.035, -0.02);
        leds.push(l);
        g.add(l);
      }
      const data = boards.map((y) => new Stream([[V(-0.13, y + 0.005, -0.002), V(0.17, y + 0.005, -0.002)]], { n: 6, r: 0.006, colors: [new THREE.Color(c).getHex(), 0xffffff], speed: 1.2 }));
      const air = new Stream([[V(-0.2, 0.12, -0.15), V(0.2, 0.12, -0.15)], [V(-0.2, -0.11, -0.15), V(0.2, -0.11, -0.15)]], { n: 10, r: 0.007, colors: [0xcfe6ff], speed: 0.5 });
      for (const d of data) g.add(d.mesh);
      g.add(air.mesh);
      return (k, t) => {
        leds.forEach((l, i) => (l.visible = k < 0.1 || Math.sin(t * 7 + i * 1.7) > -0.3));
        data.forEach((d, i) => d.update(k, t + i * 0.1));
        air.update(k, t);
      };
    });
  },
  // transformer-rectifier: laminated core, windings, diodes, AC in and DC out
  atru(c) {
    return model((S, g) => {
      S.add(halfCase(0.44, 0.28, 0.32, 0.01, M.dark(c), M.cut(c)));
      S.add(at(box(0.22, 0.03, 0.12, M.std(0x555a62, 0.5, 0.6)), -0.06, 0.07, -0.08));
      S.add(at(box(0.22, 0.03, 0.12, M.std(0x555a62, 0.5, 0.6)), -0.06, -0.07, -0.08));
      for (const xx of [-0.15, -0.06, 0.03]) {
        S.add(at(box(0.03, 0.14, 0.12, M.std(0x555a62, 0.5, 0.6)), xx, 0, -0.08));
        S.add(at(lathe([[0.025, -0.05], [0.045, -0.05], [0.045, 0.05], [0.025, 0.05]], M.std(COPPER, 0.4, 0.6), M.cut(c)), xx, 0, -0.08));
      }
      for (let i = 0; i < 6; i++) S.add(at(box(0.025, 0.02, 0.02, M.std(CHIP, 0.5, 0.2)), 0.12 + (i % 2) * 0.04, -0.08 + Math.floor(i / 2) * 0.05, -0.06));
      for (let i = 0; i < 7; i++) S.add(at(box(0.1, 0.004, 0.1, M.std(STEEL, 0.4, 0.7)), 0.14, -0.1 + i * 0.022, -0.1));
      S.add(at(cylY(0.025, 0.025, 0.08, M.std(0x3a5a9a, 0.5, 0.2)), 0.18, 0.08, -0.06));
      const ac = new Stream([[V(-0.3, 0.1, -0.02), V(-0.15, 0.1, -0.02), V(-0.15, 0.0, -0.02)]], { n: 8, r: 0.008, colors: [0x7aa8ff], speed: 1.0 });
      const dc = new Stream([[V(0.12, 0.0, -0.03), V(0.2, 0.0, -0.03), V(0.32, -0.1, -0.03)]], { n: 8, r: 0.008, colors: [0xffe066], speed: 1.0 });
      g.add(ac.mesh, dc.mesh);
      return (k, t) => {
        ac.update(k, t, { speed: 0.7 + 0.3 * Math.sin(t * 12) });
        dc.update(k, t);
      };
    });
  },
  // power distribution: bus bars, contactors and protection cards
  distribution(c) {
    return model((S, g) => {
      S.add(halfCase(0.5, 0.32, 0.3, 0.01, M.dark(c), M.cut(c)));
      for (let i = 0; i < 3; i++) S.add(at(box(0.44, 0.012, 0.03, M.std(COPPER, 0.35, 0.8)), 0, 0.1 - i * 0.04, -0.1));
      for (let i = 0; i < 6; i++) {
        S.add(at(box(0.012, 0.12, 0.1, M.std(PCB, 0.6, 0.1)), -0.2 + i * 0.08, -0.08, -0.09));
        S.add(at(box(0.016, 0.02, 0.02, M.std(CHIP, 0.5, 0.2)), -0.2 + i * 0.08, -0.06, -0.05));
      }
      const contacts = [];
      for (let i = 0; i < 3; i++) {
        S.add(at(halfCase(0.07, 0.06, 0.06, 0.004, M.std(0x333333, 0.6, 0.1), M.cut(c)), -0.15 + i * 0.15, 0.03, -0.05));
        const ct = at(box(0.05, 0.006, 0.02, M.std(COPPER, 0.35, 0.8)), -0.15 + i * 0.15, 0.03, -0.04);
        contacts.push(ct);
        g.add(ct);
      }
      const p = [0, 1, 2].map((i) => new Stream([[V(-0.22, 0.1 - i * 0.04, -0.08), V(0.22, 0.1 - i * 0.04, -0.08)]], { n: 7, r: 0.007, colors: [0xffe066], speed: 1.0 }));
      for (const s of p) g.add(s.mesh);
      return (k, t) => {
        contacts.forEach((ct, i) => (ct.position.y = 0.03 + (Math.sin(t * 0.8 + i * 2) > 0 ? 0.012 : 0)));
        p.forEach((s) => s.update(k, t));
      };
    });
  },
  // crash-protected recorder: armour, insulation, memory module, underwater beacon
  recorder(c) {
    return model((S, g) => {
      S.add(halfCase(0.4, 0.2, 0.26, 0.012, M.std(ORANGE, 0.6, 0.1, 0.2), M.cut(ORANGE)));
      S.add(at(lathe([[0.075, -0.09], [0.095, -0.09], [0.095, 0.09], [0.075, 0.09]], M.std(STEEL, 0.4, 0.8), M.cut(c)), 0.08, 0, -0.04));
      S.add(at(lathe([[0.05, -0.08], [0.075, -0.08], [0.075, 0.08], [0.05, 0.08]], M.std(0xf2f2f2, 0.9, 0), M.cut(c)), 0.08, 0, -0.04));
      S.add(at(box(0.06, 0.12, 0.004, M.std(PCB, 0.6, 0.1)), 0.08, 0, -0.04));
      for (let i = 0; i < 3; i++) S.add(at(box(0.03, 0.025, 0.006, M.std(CHIP, 0.5, 0.2)), 0.08, -0.04 + i * 0.04, -0.035));
      S.add(at(box(0.14, 0.008, 0.18, M.std(PCB, 0.6, 0.1)), -0.11, -0.04, -0.07));
      S.add(at(toX(lathe([[0.0, -0.08], [0.025, -0.08], [0.025, 0.08], [0.0, 0.08]], M.std(0x333333, 0.6, 0.3), M.cut(c))), -0.1, 0.13, -0.04));
      S.add(at(box(0.36, 0.01, 0.01, M.std(0xffffff, 0.7, 0, 0.2)), 0, 0.075, 0.0)); // reflective stripes
      const p = pulses([V(-0.18, -0.04, -0.06), V(-0.02, -0.04, -0.06), V(0.08, 0.0, -0.035)], 0xffffff, 6);
      const ping = at(mesh(new THREE.TorusGeometry(0.05, 0.004, 6, 24), M.glow(0x9fd2ff, 0.7).clone()), -0.2, 0.13, -0.04);
      ping.rotation.y = Math.PI / 2;
      g.add(p.mesh, ping);
      return (k, t) => {
        p.update(k, t);
        const q = (t * 0.6) % 1;
        ping.scale.setScalar(0.5 + q * 2);
        ping.material.opacity = 0.7 * (1 - q);
      };
    });
  },
};

// ============================================================ sensors
const CUT_SENS = {
  // pressure transducer: port, diaphragm, strain gauge, electronics
  pressure(c, x) {
    const f = medium(x);
    return model((S, g) => {
      S.add(lathe([[0.012, -0.12], [0.022, -0.12], [0.022, -0.07], [0.04, -0.07], [0.04, -0.05], [0.05, -0.05], [0.05, 0.1], [0.035, 0.1], [0.035, 0.12], [0.02, 0.12], [0.02, -0.03], [0.012, -0.03]], M.body(c), M.cut(c)));
      S.add(at(cylY(0.012, 0.012, 0.09, M.fluid(f, 0.5), 12), 0, -0.075, 0));
      S.add(at(box(0.05, 0.004, 0.03, M.std(PCB, 0.6, 0.1)), 0, 0.04, -0.012));
      S.add(at(box(0.012, 0.006, 0.012, M.std(CHIP, 0.5, 0.2)), 0, 0.045, -0.01));
      S.add(at(box(0.02, 0.002, 0.012, M.std(0xd9b44a, 0.3, 0.9)), 0, -0.02, -0.006));
      connector(S, 0, 0.14, 0, M.dark(c), M.metal(c));
      const diaph = at(cylY(0.03, 0.03, 0.003, M.lit(c), 24), 0, -0.028, 0);
      g.add(diaph);
      const p = pulses([V(0, -0.02, -0.006), V(0, 0.04, -0.01), V(0, 0.2, -0.0)], 0xffffff, 5);
      g.add(p.mesh);
      return (k, t) => {
        const press = 0.5 + 0.5 * Math.sin(t * 1.4);
        diaph.scale.set(1, 1 + 2 * press * k, 1);
        diaph.position.y = -0.028 + 0.002 * press * k;
        p.update(k, t, { speed: 0.6 + press });
      };
    });
  },
  // photoelectric smoke detector: labyrinth chamber, emitter, photodiode
  smoke(c) {
    return model((S, g) => {
      S.add(lathe([[0.1, -0.03], [0.11, -0.03], [0.11, 0.03], [0.1, 0.03]], M.body(c), M.cut(c)));
      S.add(lathe([[0.0, 0.03], [0.11, 0.03], [0.11, 0.04], [0.0, 0.04]], M.body(c), M.cut(c)));
      for (let i = 0; i < 9; i++) {
        const a = Math.PI / 2 + ((i + 0.5) / 9) * Math.PI;
        const w = at(box(0.004, 0.05, 0.03, M.dark(c)), Math.sin(a) * 0.085, 0, Math.cos(a) * 0.085);
        w.rotation.y = a + 0.6;
        S.add(w);
      }
      S.add(at(cylX(0.008, 0.008, 0.02, M.dark(c), 10), -0.05, 0, -0.04));
      S.add(at(box(0.012, 0.012, 0.012, M.std(0x222222, 0.4, 0.3)), 0.04, 0.0, -0.06));
      connector(S, 0, 0.07, -0.03, M.dark(c), M.metal(c));
      const led = at(ball(0.007, M.glow(0xff4040)), -0.04, 0, -0.04);
      const beam = at(box(0.08, 0.002, 0.002, M.glow(0xff7070, 0.6)), 0.0, 0, -0.045);
      beam.rotation.y = -0.25;
      const alarm = at(ball(0.008, M.glow(0xff2020)), 0.0, 0.045, -0.03);
      const smoke = new Stream([[V(-0.15, -0.02, -0.03), V(-0.06, 0.0, -0.04), V(0.0, 0.0, -0.05), V(0.08, 0.01, -0.04), V(0.16, 0.0, -0.03)]], { n: 14, r: 0.009, colors: [0x9a9a9a], speed: 0.2, opacity: 0.7 });
      g.add(led, beam, alarm, smoke.mesh);
      return (k, t) => {
        const smoky = k > 0.5;
        led.visible = Math.sin(t * 9) > 0;
        beam.visible = smoky && led.visible;
        alarm.visible = smoky && t % 1 < 0.5;
        smoke.update(smoky ? 1 : 0, t);
      };
    });
  },
  // capacitance fuel quantity probe: concentric tubes, fuel level between them
  capacitance(c, x) {
    const f = medium(x);
    return model((S, g) => {
      S.add(lathe(tubeProfile(0.026, 0.03, 0.5), M.metal(c), M.cut(c)));
      S.add(lathe([[0.012, -0.25], [0.015, -0.25], [0.015, 0.25], [0.012, 0.25]], M.std(STEEL, 0.4, 0.8), null, { full: true }));
      for (const y of [-0.2, 0, 0.2]) S.add(at(lathe([[0.015, -0.006], [0.026, -0.006], [0.026, 0.006], [0.015, 0.006]], M.std(CERAMIC, 0.7, 0), M.cut(c)), 0, y, 0));
      connector(S, 0, 0.28, 0, M.dark(c), M.metal(c));
      const fuel = lathe([[0.015, 0], [0.026, 0], [0.026, 1], [0.015, 1]], M.fluid(f, 0.55), M.fluid(f, 0.6));
      const outside = lathe([[0.03, 0], [0.12, 0], [0.12, 1], [0.03, 1]], M.fluid(f, 0.12), null);
      fuel.position.y = outside.position.y = -0.25;
      g.add(fuel, outside);
      const p = pulses([V(0, 0.25, -0.02), V(0, 0.35, -0.02)], 0xffffff, 3);
      g.add(p.mesh);
      return (k, t) => {
        const lvl = 0.06 + 0.4 * (0.5 + 0.5 * Math.sin(t * 0.4)) * (0.4 + 0.6 * k);
        fuel.scale.y = outside.scale.y = lvl;
        p.update(k, t);
      };
    });
  },
  // thermocouple probe: sheath, two alloy wires, hot junction
  thermo(c, x) {
    return model((S, g) => {
      S.add(lathe([[0.006, -0.2], [0.012, -0.2], [0.012, 0.05], [0.03, 0.05], [0.03, 0.08], [0.006, 0.08]], M.metal(c), M.cut(c)));
      S.add(lathe([[0.0, -0.2], [0.006, -0.2], [0.006, 0.05], [0.0, 0.05]], M.std(CERAMIC, 0.8, 0), M.cut(c)));
      S.add(at(cylY(0.0016, 0.0016, 0.26, M.std(0xd9b44a, 0.3, 0.9), 6), -0.0025, -0.07, -0.001));
      S.add(at(cylY(0.0016, 0.0016, 0.26, M.std(0x8aa0c8, 0.3, 0.9), 6), 0.0025, -0.07, -0.001));
      connector(S, 0, 0.1, 0, M.dark(c), M.metal(c));
      const junc = at(ball(0.006, M.glow(0xffa030)), 0, -0.195, 0);
      const gas = new Stream([[V(0.15, -0.17, 0.0), V(-0.15, -0.17, 0.0)], [V(0.15, -0.12, 0.01), V(-0.15, -0.12, 0.01)]], { n: 12, r: 0.008, colors: [x.layer === "moteur" ? HOT : 0xf2b134], speed: 0.8 });
      g.add(junc, gas.mesh);
      return (k, t) => {
        junc.scale.setScalar(0.7 + 0.6 * k + 0.1 * Math.sin(t * 6));
        gas.update(k, t);
      };
    });
  },
  // speed sensor: phonic wheel and magnetic pick-up
  speed(c) {
    return model((S, g) => {
      S.add(at(lathe([[0.0, -0.05], [0.03, -0.05], [0.03, 0.12], [0.0, 0.12]], M.body(c), M.cut(c)), 0, 0.12, 0));
      S.add(at(lathe([[0.008, -0.04], [0.02, -0.04], [0.02, 0.04], [0.008, 0.04]], M.std(COPPER, 0.4, 0.6), M.cut(c)), 0, 0.12, 0));
      S.add(at(cylY(0.007, 0.007, 0.1, M.std(0x555a62, 0.5, 0.6), 8), 0, 0.11, 0));
      connector(S, 0, 0.26, 0, M.dark(c), M.metal(c));
      const wheel = at(gear(0.06, 20, 0.02, M.metal(c), 0.3), 0, 0, -0.01);
      g.add(wheel);
      const p = pulses([V(0, 0.06, -0.01), V(0, 0.3, -0.01)], 0xffffff, 5);
      g.add(p.mesh);
      const sp = spinner();
      return (k, t) => {
        wheel.rotation.z = -sp(5 * k, t);
        p.update(k, t, { speed: 0.5 + k });
      };
    });
  },
  // accelerometer: seismic mass on a piezo stack
  accel(c) {
    return model((S, g) => {
      S.add(lathe([[0.03, -0.05], [0.04, -0.05], [0.04, 0.06], [0.0, 0.06], [0.0, 0.05], [0.03, 0.05]], M.body(c), M.cut(c)));
      S.add(at(cylY(0.048, 0.048, 0.012, M.dark(c), 6), 0, -0.056, 0));
      for (let i = 0; i < 4; i++) S.add(at(cylY(0.016, 0.016, 0.006, i % 2 ? M.std(CERAMIC, 0.7, 0) : M.std(0xd9b44a, 0.3, 0.9)), 0, -0.04 + i * 0.007, 0));
      connector(S, 0.05, 0.0, 0, M.dark(c), M.metal(c), "x");
      const mass = at(cylY(0.022, 0.022, 0.03, M.lit(c)), 0, 0.0, 0);
      g.add(mass);
      const p = pulses([V(0, -0.02, -0.005), V(0.04, 0.0, -0.005), V(0.12, 0.0, -0.005)], 0xffffff, 4);
      g.add(p.mesh);
      return (k, t) => {
        mass.position.y = 0.0 + 0.004 * Math.sin(t * 25) * k;
        p.update(k, t);
      };
    });
  },
  // proximity sensor and its target
  proximity(c) {
    return model((S, g) => {
      S.add(lathe([[0.01, -0.06], [0.022, -0.06], [0.022, 0.06], [0.01, 0.06]], M.body(c), M.cut(c)));
      S.add(at(lathe([[0.006, -0.02], [0.016, -0.02], [0.016, 0.02], [0.006, 0.02]], M.std(COPPER, 0.4, 0.6), M.cut(c)), 0, -0.035, 0));
      connector(S, 0, 0.08, 0, M.dark(c), M.metal(c));
      const target = at(box(0.08, 0.012, 0.06, M.lit(c)), 0, -0.1, -0.02);
      const field = at(mesh(new THREE.TorusGeometry(0.02, 0.003, 6, 20), M.glow(0x9fd2ff, 0.7)), 0, -0.065, 0);
      field.rotation.x = Math.PI / 2;
      g.add(target, field);
      return (k, t) => {
        const near = 0.5 + 0.5 * Math.sin(t * 0.8);
        target.position.y = -0.18 + 0.1 * near;
        field.visible = near > 0.6;
        field.scale.setScalar(1 + ((t * 2) % 1));
      };
    });
  },
  // sidestick unit: gimbal, centring springs, position transducers
  sidestick(c) {
    return model((S, g) => {
      S.add(at(halfCase(0.16, 0.14, 0.16, 0.008, M.dark(c), M.cut(c)), 0, -0.04, 0));
      for (const xx of [-0.05, 0.05]) S.add(at(cylX(0.012, 0.012, 0.05, M.std(COPPER, 0.4, 0.6), 10), xx, -0.07, -0.04));
      const stick = new THREE.Group();
      stick.add(at(cylY(0.012, 0.012, 0.2, M.metal(c), 10), 0, 0.08, 0), at(new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.08, 4, 12), M.std(RUBBER, 0.8, 0.1)), 0, 0.21, 0), at(ball(0.02, M.metal(c)), 0, -0.02, 0));
      g.add(stick);
      const sL = spring(0.008, 0.002, 6, 1, M.metal(c));
      const sR = spring(0.008, 0.002, 6, 1, M.metal(c));
      sL.rotation.z = -Math.PI / 2;
      sR.rotation.z = Math.PI / 2;
      sL.position.set(-0.075, -0.02, -0.03);
      sR.position.set(0.075, -0.02, -0.03);
      g.add(sL, sR);
      return (k, t) => {
        const a = 0.35 * Math.sin(t * 0.9) * k;
        stick.rotation.z = a;
        sL.scale.y = 0.06 + 0.04 * a;
        sR.scale.y = 0.06 - 0.04 * a;
      };
    });
  },
  // standby compass: card in its fluid-filled bowl
  compass(c) {
    return model((S, g) => {
      S.add(lathe([[0.06, -0.05], [0.07, -0.05], [0.07, 0.05], [0.06, 0.05]], M.body(c), M.cut(c)));
      S.add(lathe([[0.0, -0.06], [0.07, -0.06], [0.07, -0.05], [0.0, -0.05]], M.body(c), M.cut(c)));
      S.add(lathe([[0, -0.05], [0.06, -0.05], [0.06, 0.05], [0, 0.05]], M.fluid(0xd8ecff, 0.18), null));
      S.add(at(cylY(0.003, 0.003, 0.06, M.metal(c), 6), 0, -0.02, 0));
      const card = new THREE.Group();
      card.add(lathe([[0.04, -0.015], [0.042, -0.015], [0.042, 0.015], [0.04, 0.015]], M.std(0xf4f4f4, 0.6, 0, 0.3), null, { full: true }));
      for (let i = 0; i < 12; i++) card.add(at(box(0.002, 0.012, 0.006, M.std(0x111111, 0.6, 0)), Math.sin((i / 12) * TAU) * 0.043, 0, Math.cos((i / 12) * TAU) * 0.043).rotateY((i / 12) * TAU));
      card.add(at(box(0.05, 0.006, 0.006, M.std(0xd03030, 0.5, 0.3)), 0, -0.01, 0));
      g.add(card);
      return (k, t) => (card.rotation.y = 0.3 * Math.sin(t * 0.3) + 0.05 * Math.sin(t * 2.1));
    });
  },
};

// ============================================================ generators
const CUT_GEN = {
  // variable-frequency generator: main machine, exciter, PMG, rotating diodes, oil cooling
  vfg(c, x) {
    return model((S, g) => {
      S.add(toX(lathe([[0.17, -0.22], [0.19, -0.22], [0.19, 0.2], [0.05, 0.24], [0.05, 0.22], [0.17, 0.19]], M.body(c), M.cut(c))));
      for (let i = 0; i < 9; i++) S.add(at(toX(lathe([[0.19, -0.004], [0.215, -0.004], [0.215, 0.004], [0.19, 0.004]], M.dark(c), null)), -0.18 + i * 0.045, 0, 0));
      S.add(at(toX(lathe([[0.12, -0.08], [0.165, -0.08], [0.165, 0.08], [0.12, 0.08]], M.std(0x555a62, 0.5, 0.6), M.cut(c))), 0.02, 0, 0));
      for (const xx of [-0.07, 0.11]) S.add(at(toX(lathe([[0.125, -0.02], [0.16, -0.02], [0.16, 0.02], [0.125, 0.02]], M.std(COPPER, 0.4, 0.6), M.cut(c))), xx, 0, 0));
      S.add(at(toX(lathe([[0.08, -0.03], [0.1, -0.03], [0.1, 0.03], [0.08, 0.03]], M.std(COPPER, 0.4, 0.6), M.cut(c))), -0.15, 0, 0));
      S.add(at(halfCase(0.12, 0.06, 0.1, 0.006, M.dark(c), M.cut(c)), 0.02, 0.22, 0));
      for (let i = 0; i < 3; i++) S.add(at(cylY(0.008, 0.008, 0.1, M.std(RUBBER, 0.8, 0)), -0.02 + i * 0.04, 0.29, -0.02));
      const rot = new THREE.Group();
      rot.add(cylX(0.025, 0.025, 0.56, M.metal(c), 12));
      rot.add(at(cylX(0.11, 0.11, 0.16, M.std(0x5b636e, 0.4, 0.8), 4), 0.02, 0, 0));
      for (let i = 0; i < 4; i++) {
        const pole = at(box(0.15, 0.02, 0.05, M.std(COPPER, 0.4, 0.6)), 0.02, 0, 0);
        const arm = new THREE.Group();
        arm.rotation.x = (i / 4) * TAU + Math.PI / 4;
        pole.position.y = 0.105;
        arm.add(pole);
        rot.add(arm);
      }
      rot.add(at(cylX(0.075, 0.075, 0.05, M.std(0x5b636e, 0.4, 0.8)), -0.15, 0, 0));
      for (let i = 0; i < 6; i++) {
        const d = at(box(0.015, 0.012, 0.012, M.std(CHIP, 0.5, 0.2)), -0.1, Math.cos((i / 6) * TAU) * 0.05, Math.sin((i / 6) * TAU) * 0.05);
        rot.add(d);
      }
      rot.add(at(cylX(0.03, 0.03, 0.03, M.lit(c), 6), 0.3, 0, 0));
      g.add(rot);
      const oil = new Stream([[V(-0.2, 0.0, -0.02), V(-0.05, 0.03, -0.12), V(0.1, 0.03, -0.12), V(0.2, -0.15, -0.08)], [V(-0.2, 0.0, -0.03), V(-0.05, -0.04, -0.13), V(0.1, -0.04, -0.13), V(0.2, -0.16, -0.06)]], { n: 18, r: 0.007, colors: [0xd9a441], speed: 0.6 });
      const ph = [0xff6b6b, 0xffe066, 0x7aa8ff].map((col, i) => new Stream([[V(-0.02 + i * 0.04, 0.17, -0.02), V(-0.02 + i * 0.04, 0.38, -0.02)]], { n: 4, r: 0.008, colors: [col], speed: 1.0 }));
      g.add(oil.mesh);
      for (const p of ph) g.add(p.mesh);
      const sp = spinner();
      return (k, t) => {
        rot.rotation.x = sp(18 * k, t);
        oil.update(k, t);
        ph.forEach((p, i) => p.update(k, t + i * 0.11));
      };
    });
  },
  // ram air turbine: two-blade propeller, governor hub, generator
  rat(c, x) {
    const gen = CUT_GEN.vfg(c, x);
    const g = new THREE.Group();
    gen.group.scale.setScalar(0.7);
    g.add(gen.group);
    const prop = at(new THREE.Group(), 0.3, 0, 0);
    const hub = mesh(new THREE.SphereGeometry(0.06, 16, 10), M.metal(c));
    hub.scale.set(1.6, 1, 1);
    prop.add(hub);
    for (const s of [1, -1]) {
      const b = at(box(0.03, 0.42, 0.012, M.lit(c)), 0.02, s * 0.24, 0);
      b.rotation.y = 0.35;
      prop.add(b);
    }
    g.add(prop, at(box(0.05, 0.5, 0.06, M.body(c)), -0.05, 0.36, -0.02));
    const sp = spinner();
    return {
      group: g,
      anim: (k, t) => {
        gen.anim(k, t);
        prop.rotation.x = sp(12 * k, t);
      },
    };
  },
};

// ============================================================ flush-mounted items
const CUT_FLUSH = {
  staticPort(c) {
    return model((S, g) => {
      S.add(at(cylY(0.12, 0.12, 0.012, M.body(c), 32), 0, 0, -0.0));
      for (let i = 0; i < 12; i++) S.add(at(cylY(0.005, 0.005, 0.014, M.std(0x111111, 0.6, 0), 8), Math.cos(i * 0.52) * 0.03, 0.001, Math.sin(i * 0.52) * 0.03 - 0.0));
      S.add(lathe([[0.03, -0.08], [0.045, -0.08], [0.045, -0.006], [0.03, -0.006]], M.body(c), M.cut(c)));
      S.add(at(cylY(0.006, 0.006, 0.12, M.metal(c), 8), 0, -0.14, -0.01));
      const air = new Stream([[V(0.25, 0.04, 0.0), V(-0.25, 0.04, 0.0)], [V(0.25, 0.08, 0.02), V(-0.25, 0.08, 0.02)]], { n: 14, r: 0.007, colors: [0xdff3ff], speed: 0.7 });
      const p = pulses([V(0, -0.02, -0.01), V(0, -0.2, -0.01)], 0x9fd2ff, 4);
      g.add(air.mesh, p.mesh);
      return (k, t) => {
        air.update(1, t);
        p.update(k, t, { speed: 0.4 });
      };
    });
  },
  receptacle(c) {
    return model((S, g) => {
      S.add(halfCase(0.2, 0.16, 0.12, 0.01, M.dark(c), M.cut(c)));
      for (let i = 0; i < 6; i++) S.add(at(cylZ(0.008, 0.008, 0.06, M.std(0xd9b44a, 0.3, 0.9), 8), -0.06 + (i % 3) * 0.06, -0.025 + Math.floor(i / 3) * 0.05, -0.03));
      const plug = at(new THREE.Group(), 0, 0, 0.0);
      // ground power plug drawn in clear so its sockets can be seen sliding over the pins
      plug.add(at(box(0.18, 0.14, 0.06, M.glass()), 0, 0, 0.0), at(cylZ(0.03, 0.03, 0.2, M.std(RUBBER, 0.8, 0)), 0, 0, 0.12));
      for (let i = 0; i < 6; i++) plug.add(at(cylZ(0.013, 0.013, 0.05, M.std(COPPER, 0.35, 0.8), 10, true), -0.06 + (i % 3) * 0.06, -0.025 + Math.floor(i / 3) * 0.05, 0.0));
      g.add(plug);
      const cur = new Stream([[V(0.0, 0.0, 0.2), V(0.0, 0.0, -0.03), V(0.0, -0.1, -0.05), V(0.0, -0.3, -0.05)]], { n: 8, r: 0.009, colors: [0xffe066], speed: 1.0 });
      g.add(cur.mesh);
      return (k, t) => {
        plug.position.z = 0.03 + (1 - k) * 0.12;
        cur.update(k > 0.9 ? 1 : 0, t);
      };
    });
  },
  radar(c) {
    return model((S, g) => {
      S.add(at(halfCase(0.2, 0.14, 0.2, 0.01, M.dark(c), M.cut(c)), -0.15, -0.1, 0));
      S.add(at(box(0.04, 0.02, 0.04, M.metal(c)), -0.03, -0.06, -0.02));
      const ant = new THREE.Group();
      const plate = at(cylX(0.18, 0.18, 0.02, M.lit(c), 40), 0.03, 0.08, 0);
      ant.add(plate, at(box(0.04, 0.12, 0.03, M.metal(c)), 0.0, 0.0, 0));
      for (let i = -3; i <= 3; i++) ant.add(at(box(0.004, 0.012, 0.2, M.std(0x111111, 0.6, 0)), 0.042, 0.08 + i * 0.04, 0));
      g.add(ant);
      const waves = [0, 1, 2].map(() => {
        const w = mesh(new THREE.TorusGeometry(0.2, 0.005, 6, 32, Math.PI * 0.5), M.glow(0xff8fab, 0.7).clone());
        w.rotation.y = Math.PI / 2;
        w.userData.fx = true;
        g.add(w);
        return w;
      });
      return (k, t) => {
        const a = 0.7 * Math.sin(t * 0.8) * k;
        ant.rotation.y = a;
        waves.forEach((w, i) => {
          const p = (t * 0.8 + i / 3) % 1;
          w.position.set(0.05 + p * 0.5 * Math.cos(a), 0.08, -p * 0.5 * Math.sin(a));
          w.rotation.y = Math.PI / 2 + a;
          w.rotation.x = -Math.PI / 4;
          w.material.opacity = 0.7 * (1 - p);
          w.visible = k > 0.05;
        });
      };
    });
  },
  patchAntenna(c, x) {
    return model((S, g) => {
      S.add(at(box(0.3, 0.02, 0.2, M.dark(c)), 0, -0.01, -0.0));
      const dome = [];
      for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * (Math.PI / 2);
        dome.push([0.12 * Math.cos(a), 0.05 * Math.sin(a)]);
      }
      dome.push([0, 0.045]);
      for (let i = 10; i >= 0; i--) {
        const a = (i / 10) * (Math.PI / 2);
        dome.push([0.11 * Math.cos(a), 0.04 * Math.sin(a)]);
      }
      S.add(lathe(dome, M.glass(), M.cut(c)));
      S.add(at(box(0.1, 0.006, 0.05, M.std(CERAMIC, 0.6, 0)), 0, 0.006, -0.03));
      S.add(at(box(0.07, 0.003, 0.035, M.std(0xd9b44a, 0.3, 0.9)), 0, 0.011, -0.03));
      S.add(at(box(0.08, 0.004, 0.05, M.std(PCB, 0.6, 0.1)), 0, -0.004, -0.03));
      S.add(at(cylY(0.012, 0.012, 0.06, M.metal(c), 10), 0, -0.05, -0.03));
      const waves = [0, 1, 2].map(() => {
        const w = mesh(new THREE.TorusGeometry(0.2, 0.004, 6, 32, Math.PI), M.glow(new THREE.Color(c).getHex(), 0.7).clone());
        w.userData.fx = true;
        g.add(w);
        return w;
      });
      const rx = /gnss|satcom|radalt/.test(x.id ?? "") ? x.id !== "radalt" : false;
      const down = x.id === "radalt";
      const p = pulses([V(0, 0.01, -0.03), V(0, -0.15, -0.03)], 0xffffff, 4);
      g.add(p.mesh);
      return (k, t) => {
        waves.forEach((w, i) => {
          const q = (t * 0.6 + i / 3) % 1;
          const s = rx ? 1.5 - 1.2 * q : 0.3 + 1.2 * q;
          w.scale.setScalar(s);
          w.rotation.z = down ? Math.PI : 0;
          w.material.opacity = 0.7 * (rx ? q : 1 - q);
          w.visible = k > 0.05;
        });
        p.update(k, t, { reverse: !rx });
      };
    });
  },
};

// ============================================================ drive units and gearboxes
const CUT_GEAR = {
  // flap / slat power control unit: two motors, differential gearbox, brakes, output shafts
  pcu(c, x) {
    const f = medium({ layer: "hydraulique" });
    return model((S, g) => {
      S.add(halfCase(0.4, 0.3, 0.3, 0.012, M.dark(c), M.cut(c)));
      for (const s of [-1, 1]) {
        S.add(at(lathe(tubeProfile(0.06, 0.075, 0.2), M.body(c), M.cut(c)), s * 0.13, 0.25, -0.06));
        for (let i = 0; i < 5; i++) S.add(at(cylY(0.012, 0.012, 0.09, M.lit(c), 8), s * 0.13 + Math.cos(i * 1.25) * 0.035, 0.25, -0.06 + Math.sin(i * 1.25) * 0.02 - 0.01));
        for (let i = 0; i < 4; i++) S.add(at(cylY(0.05, 0.05, 0.008, i % 2 ? M.metal(c) : M.std(0x6b4a2b, 0.9, 0)), s * 0.13, 0.12 + i * 0.012, -0.06));
      }
      const gears = [];
      const add = (r, n, xx, yy, ratio) => {
        const gg = at(gear(r, n, 0.022, M.metal(c)), xx, yy, -0.05);
        gg.userData.ratio = ratio;
        gears.push(gg);
        g.add(gg);
      };
      add(0.035, 10, -0.13, 0.05, 1);
      add(0.035, 10, 0.13, 0.05, 1);
      add(0.08, 22, 0, -0.02, -10 / 22);
      add(0.04, 11, 0, -0.1, 20 / 22);
      const out = at(new THREE.Group(), 0, -0.1, 0);
      out.add(cylZ(0.022, 0.022, 0.7, M.lit(c), 12));
      g.add(out);
      const st = new Stream([[V(-0.13, 0.42, -0.06), V(-0.13, 0.3, -0.06)], [V(0.13, 0.42, -0.06), V(0.13, 0.3, -0.06)]], { n: 12, colors: [f], speed: 0.9 });
      g.add(st.mesh);
      const sp = spinner();
      return (k, t) => {
        const a = sp(6 * k, t);
        for (const gg of gears) gg.rotation.z = a * gg.userData.ratio;
        out.rotation.z = a * (20 / 22) * 0.5;
        st.update(k, t);
      };
    });
  },
  // accessory gearbox: gear train driving the accessories from the HP spool
  agb(c) {
    return model((S, g) => {
      S.add(halfCase(0.7, 0.24, 0.18, 0.012, M.dark(c), M.cut(c)));
      const labels = [0.25, 0.1, -0.05, -0.2];
      for (const xx of labels) S.add(at(lathe(tubeProfile(0.035, 0.05, 0.05), M.body(c), M.cut(c)), xx, -0.145, -0.04));
      S.add(at(lathe(tubeProfile(0.02, 0.03, 0.2), M.metal(c), M.cut(c)), -0.3, 0.2, -0.04));
      const train = [[0.06, 16, -0.3], [0.08, 22, -0.165], [0.05, 14, -0.04], [0.07, 20, 0.08], [0.05, 14, 0.2], [0.04, 11, 0.3]];
      const gears = [];
      let ratio = 1;
      let prevR = null;
      train.forEach(([r, n, xx], i) => {
        if (prevR) ratio *= -prevR / r;
        const gg = at(gear(r, n, 0.025, i % 2 ? M.lit(c) : M.metal(c)), xx, 0, -0.04);
        gg.userData.ratio = ratio;
        gears.push(gg);
        g.add(gg);
        prevR = r;
      });
      const input = at(cylY(0.012, 0.012, 0.3, M.metal(c), 10), -0.3, 0.2, -0.04);
      g.add(input);
      const oil = new Stream([[V(-0.32, -0.1, -0.02), V(0.0, -0.1, -0.02), V(0.32, -0.1, -0.02)]], { n: 12, r: 0.007, colors: [0xd9a441], speed: 0.5 });
      g.add(oil.mesh);
      const sp = spinner();
      return (k, t) => {
        const a = sp(8 * k, t);
        for (const gg of gears) gg.rotation.z = a * gg.userData.ratio;
        input.rotation.y = a * 2;
        oil.update(k, t);
      };
    });
  },
};

// ============================================================ oxygen masks
const CUT_MASK = {
  crew(c) {
    return model((S, g) => {
      S.add(halfCase(0.3, 0.16, 0.2, 0.008, M.dark(c), M.cut(c)));
      S.add(at(box(0.08, 0.06, 0.06, M.metal(c)), 0.08, -0.02, -0.05));
      S.add(at(cylZ(0.022, 0.022, 0.01, M.std(0xf4f4f4, 0.6, 0, 0.3)), 0.08, -0.02, -0.015));
      S.add(at(mesh(new THREE.TorusGeometry(0.05, 0.006, 6, 24, Math.PI), M.std(RUBBER, 0.8, 0)), 0.0, -0.08, -0.05));
      const doors = [-1, 1].map((s) => {
        const d = at(new THREE.Group(), s * 0.15, 0.08, -0.05);
        d.add(at(box(0.15, 0.006, 0.1, M.dark(c)), -s * 0.075, 0, 0));
        g.add(d);
        return d;
      });
      const mask = new THREE.Group();
      const cup = mesh(new THREE.SphereGeometry(0.045, 16, 10, 0, TAU, 0, Math.PI / 2), M.lit(c));
      cup.rotation.x = -Math.PI / 2;
      const harness = mesh(new THREE.TorusGeometry(0.07, 0.008, 6, 24), M.std(0xff8a50, 0.7, 0));
      harness.position.z = -0.05;
      mask.add(cup, harness);
      mask.position.set(-0.06, 0.0, -0.05);
      g.add(mask);
      const o2 = new Stream([[V(0.08, -0.02, -0.05), V(0.0, 0.0, -0.05), V(-0.06, 0.05, -0.05), V(-0.06, 0.2, -0.05)]], { n: 12, colors: [0x8ff3ff], speed: 0.7 });
      g.add(o2.mesh);
      return (k, t) => {
        doors[0].rotation.z = -k * 1.4;
        doors[1].rotation.z = k * 1.4;
        mask.position.y = k * 0.2;
        harness.scale.setScalar(1 + 0.4 * k);
        o2.update(k > 0.5 ? 1 : 0, t);
      };
    });
  },
  pax(c) {
    return model((S, g) => {
      S.add(halfCase(0.4, 0.08, 0.2, 0.008, M.dark(c), M.cut(c)));
      S.add(at(toX(lathe([[0.0, -0.08], [0.025, -0.08], [0.025, 0.08], [0.0, 0.08]], M.std(0x9aa3ad, 0.5, 0.5), M.cut(c))), 0.08, 0.0, -0.05));
      const door = at(new THREE.Group(), -0.2, -0.04, 0);
      door.add(at(box(0.4, 0.006, 0.2, M.dark(c)), 0.2, 0, -0.05));
      g.add(door);
      const masks = [-0.1, 0.0, 0.1].map((xx) => {
        const m = new THREE.Group();
        const cup = mesh(new THREE.SphereGeometry(0.03, 12, 8, 0, TAU, 0, Math.PI / 2), M.std(0xf2c230, 0.7, 0));
        cup.rotation.x = Math.PI;
        const hose = at(cylY(0.004, 0.004, 1, M.std(0x9fd2ff, 0.6, 0)), 0, 0.5, 0);
        m.add(cup, hose);
        m.position.set(xx, -0.03, -0.05);
        g.add(m);
        return { m, hose };
      });
      const heat = at(ball(0.03, M.glow(0xff8a30, 0.5)), 0.08, 0, -0.05);
      g.add(heat);
      return (k, t) => {
        door.rotation.z = -k * 1.2;
        masks.forEach(({ m, hose }) => {
          const drop = 0.3 * k;
          m.position.y = -0.03 - drop;
          hose.scale.y = drop + 0.01;
          hose.position.y = drop / 2;
        });
        heat.visible = k > 0.5;
        heat.scale.setScalar(1 + 0.15 * Math.sin(t * 5));
      };
    });
  },
};

// ============================================================ landing gear and ice protection
const CUT_TRAIN = {
  // carbon brake, axis along x: wheel and tyre, rotors keyed to the wheel, stators on the torque tube,
  // pistons clamping the stack; the carbon glows as it absorbs the energy
  brakes(c, x) {
    const f = medium({ layer: "hydraulique" });
    return model((S, g) => {
      const tyre = [];
      for (let i = 0; i <= 14; i++) {
        const a = -Math.PI / 2 + (i / 14) * Math.PI;
        tyre.push([0.3 + 0.075 * Math.cos(a), 0.16 * Math.sin(a)]);
      }
      tyre.push([0.24, 0.13], [0.24, -0.13]);
      S.add(toX(lathe(tyre, M.std(RUBBER, 0.85, 0), M.cut(0x555555))));
      S.add(toX(lathe([[0.2, -0.15], [0.26, -0.15], [0.26, -0.13], [0.215, -0.12], [0.215, 0.12], [0.26, 0.13], [0.26, 0.15], [0.2, 0.15]], M.std(STEEL, 0.35, 0.8), M.cut(c))));
      S.add(toX(lathe([[0.05, -0.16], [0.065, -0.16], [0.065, 0.13], [0.05, 0.13]], M.metal(c), M.cut(c)))); // torque tube
      S.add(cylX(0.035, 0.035, 0.5, M.metal(c), 16)); // axle
      // piston housing with its pistons, hydraulic port
      S.add(at(toX(lathe([[0.07, -0.03], [0.2, -0.03], [0.2, 0.03], [0.07, 0.03]], M.body(c), M.cut(c))), -0.19, 0, 0));
      S.add(at(lathe(tubeProfile(0.01, 0.018, 0.12), M.metal(c), M.cut(c)), -0.19, 0.25, -0.05));
      const pistons = [];
      for (let i = 0; i < 5; i++) {
        const a = Math.PI / 2 + ((i + 0.5) / 5) * Math.PI;
        const p = at(cylX(0.02, 0.02, 0.04, M.lit(c), 12), -0.17, Math.sin(a) * 0.15, Math.cos(a) * 0.15);
        pistons.push(p);
        g.add(p);
      }
      const plate = at(toX(lathe([[0.075, -0.01], [0.19, -0.01], [0.19, 0.01], [0.075, 0.01]], M.metal(c), M.cut(c))), -0.14, 0, 0);
      g.add(plate);
      // stators (fixed, cut) and rotors (turning with the wheel, drive lugs on their rim)
      const hot = new THREE.MeshStandardMaterial({ color: 0x2b2b2e, emissive: 0x000000, roughness: 0.8, metalness: 0.1, side: THREE.DoubleSide });
      const stators = [];
      for (let i = 0; i < 4; i++) {
        const st = at(toX(lathe([[0.07, -0.011], [0.17, -0.011], [0.17, 0.011], [0.07, 0.011]], hot, M.cut(0x444444))), -0.105 + i * 0.06, 0, 0);
        stators.push(st);
        g.add(st);
      }
      const rotors = new THREE.Group();
      for (let i = 0; i < 4; i++) {
        const r = at(toX(lathe([[0.1, -0.011], [0.198, -0.011], [0.198, 0.011], [0.1, 0.011]], hot, null, { full: true, segs: 40 })), -0.075 + i * 0.06, 0, 0);
        for (let j = 0; j < 8; j++) {
          const lug = at(box(0.018, 0.02, 0.02, M.metal(c)), -0.075 + i * 0.06, Math.cos((j / 8) * TAU) * 0.205, Math.sin((j / 8) * TAU) * 0.205);
          lug.rotation.x = (j / 8) * TAU;
          rotors.add(lug);
        }
        rotors.add(r);
      }
      g.add(rotors);
      const st = new Stream([[V(-0.19, 0.31, -0.05), V(-0.19, 0.2, -0.05), V(-0.19, 0.16, -0.03)]], { n: 8, colors: [f], speed: 0.8 });
      g.add(st.mesh);
      const sp = spinner();
      const d = dk();
      let heat = 0;
      return (k, t) => {
        rotors.rotation.x = sp(9 * (1 - 0.65 * k), t);
        const clamp = 0.008 * k;
        for (const p of pistons) p.position.x = -0.17 + clamp;
        plate.position.x = -0.14 + clamp;
        stators.forEach((s, i) => (s.position.x = -0.105 + i * 0.06 + clamp * (1 - i / 4)));
        heat += (k * k - heat) * 0.02;
        hot.emissive.setRGB(0.9 * heat, 0.32 * heat, 0.05 * heat);
        st.update(Math.abs(d(k)) > 1e-4 ? 1 : 0, t);
      };
    });
  },
  // oleo-pneumatic shock absorber, vertical: nitrogen above, oil below, oil forced through the orifice
  shock(c, x) {
    const f = medium(x);
    return model((S, g) => {
      S.add(lathe([[0.075, -0.05], [0.095, -0.05], [0.095, 0.5], [0.06, 0.53], [0.06, 0.56], [0.0, 0.56], [0.0, 0.52], [0.075, 0.5]], M.body(c), M.cut(c)));
      S.add(lathe([[0.04, -0.07], [0.095, -0.07], [0.095, -0.05], [0.04, -0.05]], M.dark(c), M.cut(c))); // gland
      S.add(at(lathe([[0.012, -0.012], [0.072, -0.012], [0.072, 0.012], [0.012, 0.012]], M.metal(c), M.cut(c)), 0, 0.3, 0)); // orifice plate
      S.add(at(cylY(0.01, 0.006, 0.3, M.std(STEEL, 0.3, 0.9), 10), 0, 0.15, 0)); // metering pin
      S.add(at(cylY(0.012, 0.012, 0.06, M.metal(c), 8), 0, 0.59, 0)); // charging valve
      S.add(at(cylZ(0.05, 0.05, 0.04, M.metal(c)), 0, 0.53, -0.07)); // upper attachment
      // upper chamber: oil pushed through the orifice compresses the nitrogen above it
      const gas = lathe([[0, 0], [0.074, 0], [0.074, 1], [0, 1]], M.fluid(0x9fd2ff, 0.2), M.fluid(0x9fd2ff, 0.3));
      const oilTop = lathe([[0.006, 0], [0.074, 0], [0.074, 1], [0.006, 1]], M.fluid(f, 0.38), M.fluid(f, 0.5));
      oilTop.position.y = 0.312;
      g.add(gas, oilTop);
      // sliding piston tube (cut) with its oil, axle fork below
      const slide = new THREE.Group();
      slide.add(lathe([[0.055, -0.55], [0.072, -0.55], [0.072, 0.0], [0.055, 0.0]], M.metal(c), M.cut(c)));
      slide.add(lathe([[0.0, -0.57], [0.072, -0.57], [0.072, -0.55], [0.0, -0.55]], M.metal(c), M.cut(c)));
      slide.add(at(cylZ(0.04, 0.04, 0.24, M.lit(c)), 0, -0.6, -0.02));
      const oilIn = lathe([[0.0, -0.55], [0.054, -0.55], [0.054, 0], [0.0, 0]], M.fluid(f, 0.38), M.fluid(f, 0.5));
      slide.add(oilIn);
      g.add(slide);
      const oilUp = lathe([[0.012, 0], [0.074, 0], [0.074, 1], [0.012, 1]], M.fluid(f, 0.38), M.fluid(f, 0.5));
      g.add(oilUp);
      const jets = new Stream([[V(0.016, 0.22, -0.01), V(0.016, 0.33, -0.01)], [V(-0.018, 0.22, -0.012), V(-0.018, 0.33, -0.012)], [V(0.006, 0.22, -0.016), V(0.006, 0.34, -0.016)]], { n: 15, r: 0.008, colors: [f, 0xffffff], speed: 1.6 });
      g.add(jets.mesh);
      const d = dk();
      return (k, t) => {
        // k: 0 extended (in flight) → 1 compressed (on the ground, under load)
        const stroke = 0.22 * k;
        slide.position.y = stroke;
        // oil above the slide: between the top of the slide and the orifice plate
        oilUp.position.y = stroke;
        oilUp.scale.y = Math.max(0.001, 0.288 - stroke);
        const level = 0.03 + 0.55 * stroke;
        oilTop.scale.y = level;
        gas.position.y = 0.312 + level;
        gas.scale.y = 0.188 - level;
        const v = d(k);
        jets.update(Math.abs(v) > 1e-4 ? 1 : 0, t, { reverse: v < 0 });
      };
    });
  },
  // piccolo tube in a slat, seen in section: hot air jets on the inner face of the leading edge,
  // then out through the exhaust louvres
  piccolo(c, x) {
    return model((S, g) => {
      // leading-edge skin section, extruded along -z (span)
      const sh = new THREE.Shape();
      const outer = [];
      for (let i = 0; i <= 24; i++) {
        const a = Math.PI / 2 + (i / 24) * Math.PI;
        outer.push(new THREE.Vector2(0.18 * Math.cos(a) * 1.0, 0.13 * Math.sin(a)));
      }
      sh.moveTo(0.35, 0.13);
      sh.lineTo(0, 0.13);
      outer.forEach((p) => sh.lineTo(p.x, p.y));
      sh.lineTo(0.35, -0.13);
      sh.lineTo(0.35, -0.115);
      sh.lineTo(0, -0.115);
      for (let i = 24; i >= 0; i--) {
        const a = Math.PI / 2 + (i / 24) * Math.PI;
        sh.lineTo(0.165 * Math.cos(a), 0.115 * Math.sin(a));
      }
      sh.lineTo(0.35, 0.115);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.4, bevelEnabled: false, curveSegments: 4 });
      geo.translate(0, 0, -0.4);
      S.add(mesh(geo, M.body(c)), mesh(new THREE.ShapeGeometry(sh), M.cut(c)));
      // front spar and piccolo tube (cut), with its holes facing forward
      S.add(at(box(0.012, 0.23, 0.4, M.dark(c)), 0.3, 0, -0.2));
      S.add(at(toZ(lathe(tubeProfile(0.026, 0.032, 0.4), M.std(STEEL, 0.35, 0.8), M.cut(c))), 0.02, 0, -0.2));
      for (let i = 0; i < 6; i++) S.add(at(cylX(0.004, 0.004, 0.012, M.std(0x111111, 0.6, 0), 6), -0.012, 0, -0.03 - i * 0.065));
      // exhaust louvre at the lower aft edge
      S.add(at(box(0.04, 0.008, 0.4, M.dark(c)), 0.24, -0.124, -0.2));
      const paths = [];
      for (const [ang, side] of [[2.2, 1], [2.6, 1], [3.0, 1], [3.3, -1], [3.7, -1], [4.1, -1]]) {
        const z = -0.03 - paths.length * 0.06;
        const sx = 0.158 * Math.cos(ang);
        const sy = 0.11 * Math.sin(ang);
        paths.push([V(0.02, 0, z), V(-0.02, sy * 0.3, z), V(sx * 0.8, sy * 0.85, z), V(sx * 0.6, sy, z), V(0.02, side * 0.105, z), V(0.2, side * 0.1, z), V(0.24, -0.11, z), V(0.27, -0.2, z)]);
      }
      const air = new Stream(paths, { n: 42, r: 0.008, colors: [0xffb070, HOT, 0xffd2a0, 0xbfd8ff], speed: 0.45 });
      g.add(air.mesh);
      // ice on the outside when the system is off, melting when it is on
      const ice = new THREE.InstancedMesh(new THREE.SphereGeometry(0.012, 6, 4), M.std(0xe8f6ff, 0.2, 0, 0.4), 24);
      const m4 = new THREE.Matrix4();
      for (let i = 0; i < 24; i++) {
        const a = Math.PI / 2 + 0.3 + (i / 24) * (Math.PI - 0.6);
        m4.makeTranslation(0.19 * Math.cos(a), 0.14 * Math.sin(a), -0.02 - (i % 4) * 0.09);
        ice.setMatrixAt(i, m4);
      }
      g.add(ice);
      return (k, t) => {
        air.update(k, t);
        ice.count = Math.round(24 * clamp01(1 - k * 1.6));
      };
    });
  },
};
const toZ = (o) => {
  const w = new THREE.Group();
  o.rotation.x = Math.PI / 2;
  w.add(o);
  return w;
};

// ============================================================ exterior lights, housings cut open
const CUT_LIGHT = {
  // LED position light: housing, heat sink, LED board, driver, clear lens (cut)
  navlight(c, x = {}) {
    const z = x.pos?.[2] ?? 0;
    const lensC = z > 0.05 ? 0x2bff6a : z < -0.05 ? 0xff3030 : 0xffffff;
    return model((S, g) => {
      const prof = [];
      for (let i = 0; i <= 16; i++) {
        const a = -Math.PI / 2 + (i / 16) * Math.PI;
        prof.push([0.11 * Math.cos(a), 0.32 * Math.sin(a) * (a > 0 ? 0.55 : 1)]);
      }
      for (let i = 16; i >= 0; i--) {
        const a = -Math.PI / 2 + (i / 16) * Math.PI;
        prof.push([0.1 * Math.cos(a), 0.3 * Math.sin(a) * (a > 0 ? 0.55 : 1)]);
      }
      const shell = toX(lathe(prof, M.body(c), M.cut(c)));
      shell.rotation.z = Math.PI; // rounded nose of the shell at -x, lens at +x
      S.add(at(shell, 0.02, 0, 0));
      for (let i = 0; i < 6; i++) S.add(at(box(0.012, 0.16, 0.08, M.std(STEEL, 0.4, 0.7)), -0.18 + i * 0.022, 0, -0.045)); // heat sink
      S.add(at(box(0.012, 0.14, 0.12, M.std(PCB, 0.6, 0.1)), 0.0, 0, -0.04));
      for (let i = 0; i < 3; i++) S.add(at(box(0.02, 0.018, 0.02, M.std(CHIP, 0.5, 0.2)), -0.06, -0.04 + i * 0.04, -0.05));
      const dome = [];
      for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * (Math.PI / 2);
        dome.push([0.1 * Math.cos(a), 0.13 * Math.sin(a)]);
      }
      dome.push([0, 0.12]);
      for (let i = 10; i >= 0; i--) {
        const a = (i / 10) * (Math.PI / 2);
        dome.push([0.09 * Math.cos(a), 0.12 * Math.sin(a)]);
      }
      S.add(at(toX(lathe(dome, M.glass(), M.cut(0xcfe6ff))), 0.1, 0, 0));
      connector(S, -0.24, 0, -0.03, M.dark(c), M.metal(c), "x");
      const leds = [];
      for (let i = 0; i < 4; i++) {
        const l = at(box(0.012, 0.022, 0.022, M.std(lensC, 0.3, 0, 0.15)), 0.012, -0.05 + i * 0.033, -0.04);
        leds.push(l);
        g.add(l);
      }
      const glow = at(ball(0.17, M.glow(lensC, 0.22)), 0.16, 0, 0);
      glow.material.blending = THREE.AdditiveBlending;
      glow.userData.fx = true;
      g.add(glow);
      const p = pulses([V(-0.24, 0, -0.03), V(-0.08, 0, -0.03), V(0.0, 0.0, -0.035)], 0xffe066, 4);
      g.add(p.mesh);
      return (k, t) => {
        const on = k > 0.5;
        glow.visible = on;
        for (const l of leds) l.material = on ? M.glow(lensC) : M.std(lensC, 0.3, 0, 0.15);
        p.update(on ? 1 : 0, t);
      };
    });
  },
  // anti-collision light: base, power supply with its storage capacitor, LED ring or flash tube, reflector, dome
  flash(c, x = {}) {
    const red = x.lens === "red";
    const lensC = red ? 0xff2424 : 0xffffff;
    return model((S, g) => {
      S.add(lathe([[0.0, -0.06], [0.22, -0.06], [0.22, 0.0], [0.0, 0.0]], M.dark(c), M.cut(c)));
      S.add(at(halfCase(0.3, 0.08, 0.2, 0.008, M.dark(c), M.cut(c)), 0, -0.11, 0));
      S.add(at(cylX(0.025, 0.025, 0.1, M.std(0x3a5a9a, 0.5, 0.2)), -0.06, -0.11, -0.04)); // storage capacitor
      S.add(at(box(0.1, 0.006, 0.12, M.std(PCB, 0.6, 0.1)), 0.07, -0.14, -0.05));
      S.add(at(lathe([[0.03, 0.0], [0.15, 0.04], [0.15, 0.05], [0.03, 0.01]], M.std(0xd9dde3, 0.15, 0.95), M.cut(c)), 0, 0, 0)); // reflector
      const dome = [];
      for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * (Math.PI / 2);
        dome.push([0.17 * Math.cos(a), 0.15 * Math.sin(a)]);
      }
      dome.push([0, 0.14]);
      for (let i = 12; i >= 0; i--) {
        const a = (i / 12) * (Math.PI / 2);
        dome.push([0.16 * Math.cos(a), 0.14 * Math.sin(a)]);
      }
      S.add(lathe(dome, red ? M.fluid(0xff2424, 0.25) : M.glass(), M.cut(lensC)));
      connector(S, 0.13, -0.11, -0.04, M.dark(c), M.metal(c), "x");
      const off = M.std(red ? 0x6a1414 : 0x8a9099, 0.3, 0.1, 0.1);
      const tube = at(mesh(new THREE.TorusGeometry(0.06, 0.012, 8, 32), off), 0, 0.045, 0);
      tube.rotation.x = Math.PI / 2;
      const glow = at(ball(0.26, M.glow(lensC, 0.3)), 0, 0.08, 0);
      glow.material.blending = THREE.AdditiveBlending;
      glow.userData.fx = true;
      g.add(tube, glow);
      const charge = pulses([V(-0.11, -0.11, -0.04), V(0, -0.08, -0.02), V(0, 0.04, -0.01)], 0x9fd2ff, 5);
      g.add(charge.mesh);
      return (k, t) => {
        const ph = t % (red ? 1.0 : 1.2);
        const lit = k > 0.5 && (red ? ph < 0.15 : ph < 0.06 || (ph > 0.14 && ph < 0.2));
        tube.material = lit ? M.glow(lensC) : off;
        glow.visible = lit;
        charge.update(k > 0.5 && !lit ? 1 : 0, t); // the capacitor recharges between flashes
      };
    });
  },
  // floodlight / landing light: parabolic reflector, LED cluster at the focus, heat sink, lens, beam along +x
  projector(c) {
    return model((S, g) => {
      S.add(toX(lathe([[0.13, -0.16], [0.155, -0.16], [0.16, 0.15], [0.135, 0.15]], M.dark(c), M.cut(c))));
      const par = [];
      for (let i = 0; i <= 12; i++) {
        const r = 0.02 + (i / 12) * 0.11;
        par.push([r, -0.09 + (r * r) / 0.09]);
      }
      for (let i = 12; i >= 0; i--) {
        const r = 0.02 + (i / 12) * 0.11;
        par.push([r, -0.084 + (r * r) / 0.09]);
      }
      S.add(toX(lathe(par, M.std(0xb9c0ca, 0.25, 0.9, 0.02), M.cut(c))));
      for (let i = 0; i < 5; i++) S.add(at(toX(lathe([[0.04, -0.006], [0.14, -0.006], [0.14, 0.006], [0.04, 0.006]], M.std(STEEL, 0.4, 0.7), M.cut(c), { segs: 20 })), -0.21 + i * 0.022, 0, 0)); // heat sink
      S.add(at(box(0.01, 0.06, 0.06, M.std(PCB, 0.6, 0.1)), -0.075, 0, -0.01));
      S.add(at(toX(lathe([[0.0, -0.006], [0.15, -0.006], [0.15, 0.006], [0.0, 0.006]], M.glass(), M.cut(0xcfe6ff))), 0.152, 0, 0));
      connector(S, -0.25, 0.05, -0.03, M.dark(c), M.metal(c), "x");
      const ledOff = M.std(0xfff3c4, 0.3, 0, 0.15);
      const led = at(box(0.012, 0.03, 0.03, ledOff), -0.065, 0, 0);
      g.add(led);
      const beamGeo = new THREE.ConeGeometry(0.3, 0.9, 24, 1, true);
      beamGeo.translate(0, -0.45, 0);
      const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: 0xfff1b8, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
      beam.rotation.z = Math.PI / 2;
      beam.position.x = 0.16;
      beam.userData.fx = true;
      beam.userData.beam = true; // shortened on the exploded board (js/explode.js)
      g.add(beam);
      // light rays: from the LED to the reflector, then out parallel to the axis
      const rays = [];
      for (const a of [0.7, 1.3, 1.9, 2.5, 3.1]) {
        const r = 0.11;
        const y = Math.cos(a) * r;
        const z = -Math.abs(Math.sin(a)) * r * 0.6;
        const xr = -0.09 + (r * r) / 0.09 - 0.01;
        rays.push([V(-0.06, 0, 0), V(xr, y, z), V(0.6, y, z)]);
      }
      const ph = new Stream(rays, { n: 30, r: 0.009, colors: [0xfff8dc], speed: 1.4 });
      g.add(ph.mesh);
      return (k, t) => {
        const on = k > 0.5;
        led.material = on ? M.glow(0xfff8dc) : ledOff;
        beam.visible = on;
        ph.update(on ? 1 : 0, t);
      };
    });
  },
};
Object.assign(CUT, {
  navlight: (c, x) => CUT_LIGHT.navlight(c, x),
  flash: (c, x) => CUT_LIGHT.flash(c, x),
  projector: (c, x) => CUT_LIGHT.projector(c, x),
});
