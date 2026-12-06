// Cockpit windows of the A350 seen from outside: two windshields, two side windows per side
// and the black "mask" that wraps all six panes. Shapes are drawn in angular coordinates
// (azimuth, elevation in degrees) as seen from a point inside the nose, then projected
// onto the fuselage skin by ray casting, so they follow the curvature of the nose.
import * as THREE from "three";

const D = Math.PI / 180;

// Rounded polygon: corners [az, el, radius]; returns a dense closed outline.
function rounded(corners, steps = 6) {
  const out = [];
  const n = corners.length;
  for (let i = 0; i < n; i++) {
    const [px, py] = corners[(i - 1 + n) % n];
    const [cx, cy, r = 0] = corners[i];
    const [nx, ny] = corners[(i + 1) % n];
    const a = new THREE.Vector2(px - cx, py - cy);
    const b = new THREE.Vector2(nx - cx, ny - cy);
    const la = a.length();
    const lb = b.length();
    const rr = Math.min(r, la * 0.45, lb * 0.45);
    if (rr <= 0) {
      out.push([cx, cy]);
      continue;
    }
    a.normalize();
    b.normalize();
    const p0 = new THREE.Vector2(cx + a.x * rr, cy + a.y * rr);
    const p1 = new THREE.Vector2(cx + b.x * rr, cy + b.y * rr);
    // quadratic Bézier through the corner: smooth fillet
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const x = (1 - t) ** 2 * p0.x + 2 * (1 - t) * t * cx + t * t * p1.x;
      const y = (1 - t) ** 2 * p0.y + 2 * (1 - t) * t * cy + t * t * p1.y;
      out.push([x, y]);
    }
  }
  return out;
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

const mirror = (poly) => poly.map(([a, e]) => [-a, e]).reverse();

export function buildCockpitWindows({ fuselageSection, materials, eye, lift = {} }) {
  const C = eye.clone();
  const L = { mask: 0.02, rim: 0.038, glass: 0.055, ...lift };

  const inside = (p) => {
    const u = -p.x;
    if (u <= 0) return false;
    const s = fuselageSection(u);
    return ((p.y - s.cy) / s.h) ** 2 + (p.z / s.w) ** 2 < 1;
  };
  // (X, y): X = arc coordinate in metres around the eye (azimuth × K), y = height of the skin point.
  const K = 0.035; // metres per degree of azimuth
  const hit = (X, y, off) => {
    const az = (X / K) * D;
    const d = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    const o = new THREE.Vector3(C.x, y, 0);
    let a = 0;
    let b = 8;
    for (let i = 0; i < 40; i++) {
      const m = (a + b) / 2;
      if (inside(o.clone().addScaledVector(d, m))) a = m;
      else b = m;
    }
    // push outward along the local skin normal (approximate with the horizontal ray + vertical slope)
    const p = o.clone().addScaledVector(d, a);
    const u = -p.x;
    const sct = fuselageSection(Math.max(0.01, u));
    const n = new THREE.Vector3(0, (p.y - sct.cy) / (sct.h * sct.h), p.z / (sct.w * sct.w));
    const sA = fuselageSection(Math.max(0.01, u - 0.05));
    const sB = fuselageSection(u + 0.05);
    const rA = Math.hypot((p.y - sA.cy) / sA.h, p.z / sA.w);
    const rB = Math.hypot((p.y - sB.cy) / sB.h, p.z / sB.w);
    n.x = (rA - rB) / 0.1; // gradient along x of the implicit section function
    n.normalize();
    return p.addScaledVector(n, off);
  };
  // Structured grid over a (roughly convex) outline: rows in y, columns between the left
  // and right edges of the outline at that height. No slivers, so it hugs the curved skin.
  const extent = (poly, y) => {
    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 0; i < poly.length; i++) {
      const [x0, y0] = poly[i];
      const [x1, y1] = poly[(i + 1) % poly.length];
      if ((y0 - y) * (y1 - y) > 0 || y0 === y1) continue;
      const x = x0 + ((y - y0) / (y1 - y0)) * (x1 - x0);
      lo = Math.min(lo, x);
      hi = Math.max(hi, x);
    }
    return [lo, hi];
  };
  const surface = (poly, off, rows = 12, cols = 24) => {
    const ys = poly.map((p) => p[1]);
    const y0 = Math.min(...ys) + 1e-4;
    const y1 = Math.max(...ys) - 1e-4;
    const pos = [];
    for (let i = 0; i <= rows; i++) {
      // cosine spacing: denser rows near the rounded top and bottom
      const y = y0 + (y1 - y0) * (0.5 - 0.5 * Math.cos((Math.PI * i) / rows));
      let [lo, hi] = extent(poly, y);
      if (!isFinite(lo)) lo = hi = 0;
      for (let j = 0; j <= cols; j++) pos.push(hit(lo + ((hi - lo) * j) / cols, y, off));
    }
    const idx = [];
    const ref = (k) => pos[k].clone().sub(new THREE.Vector3(C.x, pos[k].y, 0));
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        const a = i * (cols + 1) + j;
        const b = a + 1;
        const c = a + cols + 1;
        const d = c + 1;
        for (const [p, q, r] of [[a, b, c], [b, d, c]]) {
          const n = pos[q].clone().sub(pos[p]).cross(pos[r].clone().sub(pos[p]));
          if (n.dot(ref(p)) >= 0) idx.push(p, q, r);
          else idx.push(p, r, q);
        }
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos.flatMap((p) => [p.x, p.y, p.z]), 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  };

  // Outlines in (X, y) metres, right side. Values taken from front and side photographs:
  // mask from about 2.0 m to 4.1 m aft of the nose tip, 0.35 m to 1.3 m above the fuselage axis.
  const windshield = rounded([
    [0.06, 0.56, 0.07],
    [0.64, 0.5, 0.1],
    [0.7, 1.3, 0.12],
    [0.06, 1.32, 0.07],
  ]);
  const side1 = rounded([
    [0.8, 0.42, 0.1],
    [1.22, 0.36, 0.12],
    [1.3, 1.16, 0.16],
    [0.88, 1.25, 0.12],
  ]);
  const side2 = rounded([
    [1.42, 0.32, 0.12],
    [1.76, 0.3, 0.2],
    [1.9, 0.66, 0.2],
    [1.8, 1.04, 0.2],
    [1.48, 1.1, 0.12],
  ]);
  const maskHalf = [
    [0, 0.42, 0],
    [0.7, 0.36, 0.2],
    [1.42, 0.2, 0.2],
    [1.86, 0.17, 0.22],
    [2.08, 0.66, 0.26],
    [1.9, 1.18, 0.24],
    [1.16, 1.36, 0.25],
    [0.36, 1.44, 0.2],
    [0, 1.4, 0],
  ];
  const maskCorners = [...maskHalf, ...maskHalf.slice(1, -1).reverse().map(([a, e, r]) => [-a, e, r])];
  const mask = rounded(maskCorners, 8);

  const group = new THREE.Group();
  const add = (geo, mat) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = false;
    m.receiveShadow = true;
    group.add(m);
    return m;
  };
  add(surface(mask, L.mask, 28, 120), materials.mask);
  for (const w of [windshield, side1, side2])
    for (const p of [w, mirror(w)]) {
      add(surface(grow(p, 0.025), L.rim, 14, 28), materials.rim);
      add(surface(p, L.glass, 14, 28), materials.glass);
    }

  // wipers: one per windshield, parked at the lower centre
  for (const s of [1, -1]) {
    const a = hit(s * 0.1, 0.5, 0.05);
    const b = hit(s * 0.48, 0.47, 0.05);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, a.distanceTo(b), 6), materials.wiper);
    arm.position.copy(a).lerp(b, 0.5);
    arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    group.add(arm);
  }
  return { group, hit };
}
