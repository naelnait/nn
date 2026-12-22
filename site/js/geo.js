// Shared modelling toolkit: grids with UVs, wing lofts, lathes, struts, wheels, hinges.
import * as THREE from "three";

export const DEG = Math.PI / 180;
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const lerpTable = (table, s) => {
  if (s <= table[0][0]) return table[0][1];
  for (let i = 1; i < table.length; i++) if (s <= table[i][0]) return table[i - 1][1] + ((table[i][1] - table[i - 1][1]) * (s - table[i - 1][0])) / (table[i][0] - table[i - 1][0]);
  return table[table.length - 1][1];
};
// smooth interpolation through a table (monotone cubic on values)
export const smoothTable = (table, s) => {
  const n = table.length;
  if (s <= table[0][0]) return table[0][1];
  if (s >= table[n - 1][0]) return table[n - 1][1];
  let i = 1;
  while (s > table[i][0]) i++;
  const [x0, y0] = table[i - 1];
  const [x1, y1] = table[i];
  const d = (k) => (k <= 0 || k >= n - 1 ? 0 : (table[k + 1][1] - table[k - 1][1]) / (table[k + 1][0] - table[k - 1][0]));
  const slope = (y1 - y0) / (x1 - x0);
  const lim = (m) => (slope === 0 ? 0 : Math.sign(slope) * Math.min(Math.abs(3 * slope), Math.max(0, m * Math.sign(slope))));
  const m0 = i === 1 ? slope : lim(d(i - 1));
  const m1 = i === n - 1 ? slope : lim(d(i));
  const h = x1 - x0;
  const t = (s - x0) / h;
  return (2 * t ** 3 - 3 * t * t + 1) * y0 + (t ** 3 - 2 * t * t + t) * h * m0 + (-2 * t ** 3 + 3 * t * t) * y1 + (t ** 3 - t * t) * h * m1;
};

// Accumulates separate surfaces into one geometry: each keeps its own normals, so edges stay crisp.
export class Build {
  p = [];
  n = [];
  t = [];
  i = [];
  // rows: array of rows of points. uv(i, j) → [u, v]. inside: a point on the inner side (sets the facing).
  grid(rows, { uv, inside, weld = false, turn = false } = {}) {
    const R = rows.length;
    const C = rows[0].length;
    const N = Array.from({ length: R * C }, () => V());
    const P = rows.flat();
    const tri = [];
    const a = V();
    const b = V();
    for (let i = 0; i < R - 1; i++)
      for (let j = 0; j < C - 1; j++) {
        const q = i * C + j;
        for (const f of [[q, q + C, q + 1], [q + 1, q + C, q + C + 1]]) {
          a.subVectors(P[f[1]], P[f[0]]);
          b.subVectors(P[f[2]], P[f[0]]);
          a.cross(b);
          if (a.lengthSq() < 1e-14) continue;
          for (const k of f) N[k].add(a);
          tri.push(f);
        }
      }
    if (weld)
      for (let i = 0; i < R; i++) {
        const s = N[i * C].add(N[i * C + C - 1]);
        N[i * C + C - 1].copy(s);
      }
    let flip = turn;
    if (inside) {
      let s = 0;
      for (let k = 0; k < P.length; k++) s += N[k].dot(a.subVectors(P[k], typeof inside === "function" ? inside(Math.floor(k / C)) : inside));
      flip = s < 0;
    }
    const base = this.p.length / 3;
    for (let k = 0; k < P.length; k++) {
      const m = N[k].normalize().multiplyScalar(flip ? -1 : 1);
      this.p.push(P[k].x, P[k].y, P[k].z);
      this.n.push(m.x, m.y, m.z);
      const w = uv ? uv(Math.floor(k / C), k % C) : [0, 0];
      this.t.push(w[0], w[1]);
    }
    for (const f of tri) this.i.push(base + f[0], base + (flip ? f[2] : f[1]), base + (flip ? f[1] : f[2]));
    return this;
  }
  // flat cap over a closed outline
  cap(ring, { inside, uv = [0, 0] } = {}) {
    const c = ring.reduce((s, q) => s.add(q), V()).multiplyScalar(1 / ring.length);
    const loop = [...ring, ring[0]];
    return this.grid([loop, loop.map(() => c.clone())], { inside, uv: () => uv });
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.t, 2));
    g.setIndex(this.i);
    return g;
  }
}

export const mesh = (g, m, shadow = true) => {
  const o = new THREE.Mesh(g, m);
  o.castShadow = o.receiveShadow = shadow;
  return o;
};

// ------------------------------------------------------------ profiles and lofts
export function airfoil(f, t, camber = 0.018, pc = 0.62) {
  const yt = 5 * t * (0.2969 * Math.sqrt(f) - 0.126 * f - 0.3516 * f * f + 0.2843 * f ** 3 - 0.1036 * f ** 4);
  const yc = f < pc ? (camber / pc ** 2) * (2 * pc * f - f * f) : (camber / (1 - pc) ** 2) * (1 - 2 * pc + 2 * pc * f - f * f);
  return { up: yc + yt, lo: yc - yt };
}
export const cosSpace = (f0, f1, n) => Array.from({ length: n + 1 }, (_, i) => f0 + (f1 - f0) * (0.5 - 0.5 * Math.cos((Math.PI * i) / n)));
// station: { le, c, t, n, chord, camber, pc }
export function sectionPoint(st, f, side, inset = 0) {
  const a = airfoil(f, st.t, st.camber ?? 0.018, st.pc ?? 0.62);
  const y = (side > 0 ? a.up : a.lo) * st.c - side * inset;
  return st.le.clone().addScaledVector(st.chord, f * st.c).addScaledVector(st.n, y);
}
export function ringOf(st, f0, f1, n = 14) {
  const fs = cosSpace(f0, f1, n);
  return [...fs.map((f) => sectionPoint(st, f, 1)), ...fs.slice().reverse().map((f) => sectionPoint(st, f, -1))];
}
// Piece of a wing between stations s0-s1 and chord fractions f0-f1. UV: x = chord fraction (upper skin in
// the left half of the map, lower skin in the right half), y = station / uvSpan.
export function loft(stationAt, s0, s1, f0, f1, { steps = 6, n = 14, plate = 0, uvSpan = 34, capEnds = true } = {}) {
  const B = new Build();
  const ss = Array.from({ length: steps + 1 }, (_, i) => s0 + ((s1 - s0) * i) / steps);
  const sts = ss.map((s) => stationAt(s));
  const fs = cosSpace(f0, f1, n);
  const lift = plate ? 0.012 : 0;
  const up = (st, f) => sectionPoint(st, f, 1).addScaledVector(st.n, lift);
  const lo = (st, f) => (plate ? sectionPoint(st, f, 1).addScaledVector(st.n, lift - plate) : sectionPoint(st, f, -1));
  const mid = sts.map((st) => up(st, (f0 + f1) / 2).lerp(lo(st, (f0 + f1) / 2), 0.5));
  const inside = (i) => mid[i];
  const vv = (i) => ss[i] / uvSpan;
  if (f0 === 0 && !plate) {
    // continuous around the leading edge
    const path = [...fs.slice(1).reverse().map((f) => [f, -1]), ...fs.map((f) => [f, 1])];
    B.grid(sts.map((st) => path.map(([f, s]) => sectionPoint(st, f, s))), { inside, uv: (i, j) => [path[j][1] > 0 ? path[j][0] * 0.5 : 0.5 + path[j][0] * 0.5, vv(i)] });
  } else {
    B.grid(sts.map((st) => fs.map((f) => up(st, f))), { inside, uv: (i, j) => [fs[j] * 0.5, vv(i)] });
    B.grid(sts.map((st) => fs.map((f) => lo(st, f))), { inside, uv: (i, j) => [0.5 + fs[j] * 0.5, vv(i)] });
    B.grid(sts.map((st) => [up(st, f0), lo(st, f0)]), { inside, uv: (i) => [f0 * 0.5, vv(i)] });
  }
  if (f1 < 1 || plate) B.grid(sts.map((st) => [up(st, f1), lo(st, f1)]), { inside, uv: (i) => [f1 * 0.5, vv(i)] });
  if (capEnds)
    for (const k of [0, steps]) {
      const st = sts[k];
      B.grid([fs.map((f) => up(st, f)), fs.map((f) => lo(st, f))], { inside: mid[steps >> 1], uv: (i, j) => [fs[j] * 0.5, vv(k)] });
    }
  return B.geometry();
}

// ------------------------------------------------------------ revolved and swept parts
// profile: [[r, l], …] revolved about x; l grows towards -x (aft). The skin faces outwards where l grows
// (inner surfaces are drawn with l decreasing). UV: x = angle, y = l / uvLen.
export function lathe(profile, material, { segs = 48, uvLen = 1, a0 = 0, a1 = Math.PI * 2 } = {}) {
  const rows = profile.map(([r, l]) => Array.from({ length: segs + 1 }, (_, j) => {
    const a = a0 + ((a1 - a0) * j) / segs;
    return V(-l, r * Math.sin(a), r * Math.cos(a));
  }));
  const B = new Build();
  // hard edges: split the profile where the direction turns by more than 40°
  let start = 0;
  const dir = (i) => Math.atan2(profile[i + 1][0] - profile[i][0], profile[i + 1][1] - profile[i][1]);
  const flush = (i0, i1) => {
    B.grid(rows.slice(i0, i1 + 1), { turn: true, weld: Math.abs(a1 - a0 - Math.PI * 2) < 1e-6, uv: (i, j) => [j / segs, profile[i0 + i][1] / uvLen] });
  };
  for (let i = 1; i < profile.length - 1; i++) {
    let d = Math.abs(dir(i) - dir(i - 1));
    if (d > Math.PI) d = 2 * Math.PI - d;
    if (d > 0.7) {
      flush(start, i);
      start = i;
    }
  }
  flush(start, profile.length - 1);
  return mesh(B.geometry(), material);
}
export function strut(a, b, r, m, r2 = r, segs = 16) {
  const d = V().subVectors(b, a);
  const s = mesh(new THREE.CylinderGeometry(r2, r, d.length(), segs), m);
  s.position.copy(a).add(b).multiplyScalar(0.5);
  s.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  return s;
}
export function tube(pts, r, m, { segs = 32, radial = 8, closed = false } = {}) {
  return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), segs, r, radial, closed), m);
}
export function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const o = mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  return o;
}
// streamlined body (canoe, tank, fairing): sections [[x, halfWidth, up, down], …], all smooth
export function pod(sections, m, { n = 24, steps = 40, uv } = {}) {
  const xs = sections.map((s) => s[0]);
  const at = (k) => (x) => smoothTable(sections.map((s) => [s[0], s[k]]), x);
  const [w, u, d] = [at(1), at(2), at(3)];
  const x0 = xs[0];
  const x1 = xs[xs.length - 1];
  const rows = Array.from({ length: steps + 1 }, (_, i) => {
    const x = x0 + (x1 - x0) * (0.5 - 0.5 * Math.cos((Math.PI * i) / steps));
    return Array.from({ length: n + 1 }, (_, j) => {
      const a = (j / n) * Math.PI * 2 - Math.PI / 2;
      const s = Math.sin(a);
      return V(-x, s > 0 ? s * u(x) : s * d(x), w(x) * Math.cos(a));
    });
  });
  return mesh(new Build().grid(rows, { weld: true, inside: (i) => V(rows[i][0].x, 0, 0), uv: uv ?? ((i, j) => [i / steps, j / n]) }).geometry(), m);
}

// hinge: the part turns about A→B (parent coordinates)
export function hinged(object, A, B) {
  const pivot = new THREE.Group();
  pivot.position.copy(A);
  object.position.sub(A);
  pivot.add(object);
  const axis = V().subVectors(B, A).normalize();
  pivot.userData.axis = axis;
  pivot.userData.set = (rad) => pivot.quaternion.setFromAxisAngle(axis, rad);
  return pivot;
}
// sign of the rotation that lowers point P
export function downSign(A, axis, P) {
  const v = P.clone().sub(A).applyAxisAngle(axis, 0.05).add(A);
  return v.y < P.y ? 1 : -1;
}

// wheel, axle along z: grooved tyre, dished rim with spokes and bolts, brake pack on the inner side
export function wheel(r, w, M, { rim = 0.56, grooves = 4, bolts = 10, brake = 0 } = {}) {
  const g = new THREE.Group();
  const h = w / 2;
  const ri = r * rim;
  const prof = [[ri, -h * 0.78], [ri + (r - ri) * 0.25, -h * 0.98], [r * 0.9, -h], [r * 0.975, -h * 0.82]];
  const k = grooves * 2 + 1;
  for (let i = 0; i <= k; i++) {
    const z = -h * 0.72 + (1.44 * h * i) / k;
    if (i > 0 && i < k) {
      const d = i % 2 ? 0 : 0.018 * r;
      const e = 0.012 * w;
      prof.push([r - (i % 2 ? 0 : 0.03 * r), z - e], [r - (i % 2 ? 0.03 * r : 0), z + e]);
      void d;
    } else prof.push([r * 0.995, z]);
  }
  prof.push([r * 0.975, h * 0.82], [r * 0.9, h], [ri + (r - ri) * 0.25, h * 0.98], [ri, h * 0.78]);
  const turn = (o) => ((o.rotation.y = Math.PI / 2), o);
  g.add(turn(lathe(prof, M.tyre, { segs: 48 })));
  const side = (s, prof) => turn(lathe(s > 0 ? prof : prof.map(([q, l]) => [q, -l]).reverse(), M.rim, { segs: 40 }));
  const dish = (s) => side(s, [[ri * 1.02, h * 0.8], [ri * 0.96, h * 0.86], [ri * 0.9, h * 0.7], [ri * 0.62, h * 0.3], [ri * 0.34, h * 0.36], [ri * 0.3, h * 0.62], [0.001, h * 0.64]]);
  g.add(dish(1), dish(-1));
  const holes = new THREE.InstancedMesh(new THREE.CylinderGeometry(ri * 0.1, ri * 0.1, w * 0.72, 10), M.hole ?? M.tyre, bolts);
  const nuts = new THREE.InstancedMesh(new THREE.CylinderGeometry(ri * 0.03, ri * 0.03, w * 0.86, 6), M.bolt ?? M.rim, bolts);
  const d = new THREE.Object3D();
  for (let i = 0; i < bolts; i++) {
    const a = (i / bolts) * Math.PI * 2;
    d.rotation.set(Math.PI / 2, 0, 0);
    d.position.set(Math.cos(a) * ri * 0.74, Math.sin(a) * ri * 0.74, 0);
    d.updateMatrix();
    holes.setMatrixAt(i, d.matrix);
    d.position.set(Math.cos(a + 0.3) * ri * 0.93, Math.sin(a + 0.3) * ri * 0.93, 0);
    d.updateMatrix();
    nuts.setMatrixAt(i, d.matrix);
  }
  g.add(holes, nuts);
  if (brake) {
    const o = side(brake, [[ri * 0.84, h * 0.4], [ri * 0.84, h * 1.2], [ri * 0.78, h * 1.25], [ri * 0.3, h * 1.25], [ri * 0.26, h * 1.1]]);
    o.material = M.brake ?? M.tyre;
    g.add(o);
  }
  return g;
}

// part registry (selection, labels, links with the lessons)
export function createRegistry() {
  const parts = new Map();
  return {
    parts,
    add(id, label, objects, { group = "structure" } = {}) {
      const entry = parts.get(id) ?? { id, label, group, objects: [] };
      entry.objects.push(...[objects].flat());
      for (const o of [objects].flat()) o.traverse((m) => (m.userData.part = id));
      parts.set(id, entry);
      return entry;
    },
  };
}
