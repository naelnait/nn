// Flight-deck exterior of the A350: the black mask, six panes with their frames, wipers, probes,
// the flush sensor plates and the radome joint. Every outline comes from nose-geometry.js, where
// the numbers were measured on reference images.
//
// How outlines reach the skin
//   Anchors are written in the view where they were measured: front view (z, y) or side view (u, y).
//   Each anchor is first solved onto the skin (front: march along u until the section ellipse
//   contains (y, z); side: z = w * sqrt(1 - ((y - cy) / h)^2)). The skin point is then expressed as
//   (X, y), where X is the azimuth around a point inside the flight deck (the "eye") times K, so
//   X is roughly an arc length in metres. Outlines are rounded and gridded in (X, y), and every
//   grid vertex is cast back onto the skin with a horizontal ray from the eye. The resulting
//   surfaces hug the doubly curved nose with no slivers.
import * as THREE from "three";
import { MASK, PANES, FITTINGS, maskTop, maskBottom } from "./nose-geometry.js";

const D = Math.PI / 180;

// Rounded polygon: corners [x, y, radius]; quadratic Bézier fillet at each corner.
function rounded(corners, steps = 6) {
  const out = [];
  const n = corners.length;
  for (let i = 0; i < n; i++) {
    const [px, py] = corners[(i - 1 + n) % n];
    const [cx, cy, r = 0] = corners[i];
    const [nx, ny] = corners[(i + 1) % n];
    const a = new THREE.Vector2(px - cx, py - cy);
    const b = new THREE.Vector2(nx - cx, ny - cy);
    const rr = Math.min(r, a.length() * 0.45, b.length() * 0.45);
    if (rr <= 0) {
      out.push([cx, cy]);
      continue;
    }
    a.normalize();
    b.normalize();
    const p0 = [cx + a.x * rr, cy + a.y * rr];
    const p1 = [cx + b.x * rr, cy + b.y * rr];
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      out.push([
        (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * cx + t * t * p1[0],
        (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * cy + t * t * p1[1],
      ]);
    }
  }
  return out;
}

// Chaikin corner cutting on a closed outline: smooths joins between measured segments.
function chaikin(poly, iterations = 2) {
  let p = poly;
  for (let it = 0; it < iterations; it++) {
    const q = [];
    for (let i = 0; i < p.length; i++) {
      const [x0, y0] = p[i];
      const [x1, y1] = p[(i + 1) % p.length];
      q.push([0.75 * x0 + 0.25 * x1, 0.75 * y0 + 0.25 * y1], [0.25 * x0 + 0.75 * x1, 0.25 * y0 + 0.75 * y1]);
    }
    p = q;
  }
  return p;
}

// Offset a closed outline outward (positive d) along the averaged edge normals.
function grow(poly, d) {
  const n = poly.length;
  let area = 0;
  for (let i = 0; i < n; i++) {
    const [x0, y0] = poly[i];
    const [x1, y1] = poly[(i + 1) % n];
    area += x0 * y1 - x1 * y0;
  }
  const s = area > 0 ? 1 : -1;
  return poly.map((p, i) => {
    const q = poly[(i - 1 + n) % n];
    const r = poly[(i + 1) % n];
    const tx = r[0] - q[0];
    const ty = r[1] - q[1];
    const l = Math.hypot(tx, ty) || 1;
    return [p[0] + (s * ty * d) / l, p[1] - (s * tx * d) / l];
  });
}

const mirror = (poly) => poly.map(([x, y]) => [-x, y]).reverse();

// Intersections of a closed outline with the line coord[axis] = v; returns [min, max] of the other coord.
function span(poly, v, axis) {
  const o = 1 - axis;
  let lo = Infinity;
  let hi = -Infinity;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    if ((a[axis] - v) * (b[axis] - v) > 0 || a[axis] === b[axis]) continue;
    const t = (v - a[axis]) / (b[axis] - a[axis]);
    const w = a[o] + t * (b[o] - a[o]);
    lo = Math.min(lo, w);
    hi = Math.max(hi, w);
  }
  return [lo, hi];
}

export function buildCockpitWindows({ fuselageSection, materials, eye, lift = {} }) {
  const C = eye.clone();
  const L = { mask: 0.02, rim: 0.038, glass: 0.052, ...lift };
  const K = 0.035; // metres of X per degree of azimuth around the eye

  const level = (u, y, z) => {
    const s = fuselageSection(Math.max(1e-3, u));
    return ((y - s.cy) / s.h) ** 2 + (z / s.w) ** 2;
  };
  // skin point from a front-view anchor (z, y): smallest u whose section contains (y, z)
  const fromFront = (z, y) => {
    let a = 0;
    let b = 12;
    for (let i = 0; i < 48; i++) {
      const m = (a + b) / 2;
      if (level(m, y, z) < 1) b = m;
      else a = m;
    }
    return new THREE.Vector3(-b, y, z);
  };
  // skin point from a side-view anchor (u, y)
  const fromSide = (u, y, sign = 1) => {
    const s = fuselageSection(u);
    const t = Math.min(1, Math.abs((y - s.cy) / s.h));
    return new THREE.Vector3(-u, y, sign * s.w * Math.sqrt(1 - t * t));
  };
  const skin = ([view, a, y], sign = 1) => (view === "F" ? fromFront(sign * a, y) : fromSide(a, y, sign));
  const toX = (p) => (Math.atan2(p.z, p.x - C.x) / D) * K;
  const anchor = (a) => [toX(skin(a)), a[2], a[3] ?? 0];

  // horizontal ray from the eye at height y, azimuth X / K, bisected against the skin
  const normalAt = (p) => {
    const u = -p.x;
    const s = fuselageSection(Math.max(0.01, u));
    const n = new THREE.Vector3(0, (p.y - s.cy) / (s.h * s.h), p.z / (s.w * s.w));
    const rA = Math.sqrt(level(Math.max(0.01, u - 0.05), p.y, p.z));
    const rB = Math.sqrt(level(u + 0.05, p.y, p.z));
    n.x = (rA - rB) / 0.1;
    return n.normalize();
  };
  const hit = (X, y, off = 0) => {
    const az = (X / K) * D;
    const d = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    const o = new THREE.Vector3(C.x, y, 0);
    let a = 0;
    let b = 9;
    for (let i = 0; i < 40; i++) {
      const m = (a + b) / 2;
      const p = o.clone().addScaledVector(d, m);
      if (-p.x > 0 && level(-p.x, p.y, p.z) < 1) a = m;
      else b = m;
    }
    const p = o.clone().addScaledVector(d, a);
    return p.addScaledVector(normalAt(p), off);
  };

  // Structured grid over an outline that every line coord[axis] = const crosses twice.
  // axis 1: rows of constant y; axis 0: columns of constant X (used for the mask, whose bottom
  // edge rises and falls, so rows would cross it four times).
  const surface = (poly, off, nAlong = 12, nAcross = 24, axis = 1) => {
    const vs = poly.map((p) => p[axis]);
    const v0 = Math.min(...vs) + 1e-4;
    const v1 = Math.max(...vs) - 1e-4;
    const pos = [];
    for (let i = 0; i <= nAlong; i++) {
      const v = v0 + (v1 - v0) * (0.5 - 0.5 * Math.cos((Math.PI * i) / nAlong));
      let [lo, hi] = span(poly, v, axis);
      if (!isFinite(lo)) lo = hi = (v0 + v1) / 2;
      for (let j = 0; j <= nAcross; j++) {
        const w = lo + ((hi - lo) * j) / nAcross;
        pos.push(axis === 1 ? hit(w, v, off) : hit(v, w, off));
      }
    }
    const idx = [];
    for (let i = 0; i < nAlong; i++)
      for (let j = 0; j < nAcross; j++) {
        const a = i * (nAcross + 1) + j;
        const b = a + 1;
        const c = a + nAcross + 1;
        const d = c + 1;
        for (const [p, q, r] of [[a, b, c], [b, d, c]]) {
          const n = pos[q].clone().sub(pos[p]).cross(pos[r].clone().sub(pos[p]));
          if (n.dot(normalAt(pos[p])) >= 0) idx.push(p, q, r);
          else idx.push(p, r, q);
        }
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos.flatMap((p) => [p.x, p.y, p.z]), 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  };

  // ---- mask outline (right half from the centreline, then mirrored)
  const right = [];
  for (let z = 0; z <= MASK.topEnd + 1e-9; z += 0.05) right.push(anchor(["F", z, maskTop(z)]));
  for (const c of MASK.cap) right.push(anchor(c));
  for (let z = MASK.bottomEnd; z >= -1e-9; z -= 0.05) right.push(anchor(["F", Math.max(0, z), maskBottom(Math.max(0, z))]));
  const half = right.map(([x, y]) => [x, y]);
  // closed: right half runs top-centre -> outboard -> bottom-centre; the left half returns
  const maskOutline = chaikin([...half, ...mirror(half).slice(1, -1)], 2);

  const group = new THREE.Group();
  const add = (geo, mat, name) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = false;
    m.receiveShadow = true;
    if (name) m.name = name;
    group.add(m);
    return m;
  };
  add(surface(maskOutline, L.mask, 180, 18, 0), materials.mask, "mask");

  const panes = {};
  for (const [name, corners] of Object.entries(PANES)) {
    const p = rounded(corners.map(anchor), 8);
    panes[name] = p;
    for (const q of [p, mirror(p)]) {
      add(surface(grow(q, 0.03), L.rim, 16, 30), materials.rim, `${name}-frame`);
      add(surface(q, L.glass, 16, 30), materials.glass, name);
    }
  }

  // ---- fittings
  const onSkin = (a, sign, off) => {
    const p = skin(a, sign);
    return p.addScaledVector(normalAt(p), off);
  };
  const metal = materials.wiper;
  const rod = (a, b, r, mat) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 8), mat);
    m.position.copy(a).lerp(b, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    group.add(m);
    return m;
  };
  // wipers: arm + blade lying along the lower frame of each windshield
  for (const s of [1, -1]) {
    const a = onSkin(FITTINGS.wipers.pivot, s, 0.06);
    const b = onSkin(FITTINGS.wipers.tip, s, 0.07);
    rod(a, b, 0.012, metal);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 12), metal);
    hub.position.copy(a);
    hub.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normalAt(a));
    group.add(hub);
  }
  // forward-facing probe: base plate, strut along the skin normal, tube pointing forward (+x)
  const probe = (p, len = 0.16) => {
    const n = normalAt(p);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.012, 16), materials.probe ?? metal);
    base.position.copy(p).addScaledVector(n, 0.006);
    base.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    group.add(base);
    const knee = p.clone().addScaledVector(n, 0.11);
    rod(p, knee, 0.014, materials.probe ?? metal);
    rod(knee, knee.clone().add(new THREE.Vector3(len, 0, 0)), 0.01, materials.probe ?? metal);
  };
  for (const a of FITTINGS.upperProbes) probe(skin(a), 0.1);
  for (const s of [1, -1]) for (const a of FITTINGS.pitots) probe(skin(a, s));
  probe(skin(FITTINGS.pitotLowRight, 1));

  // flush sensor plate with its dashed red "keep clean" square, both cheeks
  const red = materials.marking ?? new THREE.MeshStandardMaterial({ color: 0xc8102e, roughness: 0.6 });
  for (const s of [1, -1]) {
    const { at, size, disc } = FITTINGS.sensorPlate;
    const c = skin(at, s);
    const n = normalAt(c);
    const t1 = new THREE.Vector3(0, 1, 0).sub(n.clone().multiplyScalar(n.y)).normalize(); // up along the skin
    const t2 = n.clone().cross(t1).normalize();
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(disc / 2, disc / 2, 0.01, 32), materials.plate ?? metal);
    plate.position.copy(c).addScaledVector(n, 0.012);
    plate.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    group.add(plate);
    const h = size / 2;
    const dash = new THREE.BoxGeometry(0.05, 0.012, 0.004);
    for (let side = 0; side < 4; side++)
      for (let k = 0; k < 5; k++) {
        const f = -h + ((k + 0.5) * size) / 5;
        const [a, b] = [[f, h], [h, -f], [-f, -h], [-h, f]][side];
        const p = c.clone().addScaledVector(t2, a).addScaledVector(t1, b);
        // tangent-plane placement: the skin departs from it by under 1 cm over the 0.38 m square
        const m = new THREE.Mesh(dash, red);
        m.position.copy(p).addScaledVector(n, 0.012);
        const along = side % 2 === 0 ? t2 : t1;
        m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(along, n, along.clone().cross(n)));
        group.add(m);
      }
  }

  // radome joint: a fine dark line at constant station
  {
    const u = FITTINGS.radomeJoint;
    const s = fuselageSection(u);
    const pts = [];
    for (let i = 0; i <= 96; i++) {
      const th = (i / 96) * Math.PI * 2;
      pts.push(new THREE.Vector3(-u, s.cy + (s.h + 0.004) * Math.sin(th), (s.w + 0.004) * Math.cos(th)));
    }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 96, 0.0045, 4, true), materials.seam ?? materials.rim);
    tube.name = "radome-joint";
    group.add(tube);
  }

  return { group, hit, panes, maskOutline, skin, toX };
}
