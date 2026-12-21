// Modèle procédural de l'Airbus A350-900 (mètres). Repère : x vers l'avant, y vers le haut, z vers l'aile droite.
// Cotes : longueur 66,8 m, envergure 64,75 m, hauteur 17,05 m, fuselage 5,96 m de large.
import * as THREE from "three";
import { buildCockpitWindows } from "./flightdeck-ext.js";
import { NOSE, noseSection } from "./nose-geometry.js";
import { t as T } from "./i18n.js";
const cap = (w) => w[0].toUpperCase() + w.slice(1);

const DEG = Math.PI / 180;
export const DIM = { length: 66.8, span: 64.75, height: 17.05, fuseW: 5.96, fuseH: 6.09, ground: -5.9 };

// ---------------------------------------------------------------- matériaux
const paint = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, metalness: 0.02, clearcoat: 0.8, clearcoatRoughness: 0.12, ...o });
export const MAT = {
  // livrée générique (sans marque) : fuselage blanc laqué, voilure gris clair, dérive bleu nuit
  skin: paint(0xf1f3f5),
  skinDark: new THREE.MeshStandardMaterial({ color: 0xa9b0b9, roughness: 0.5, metalness: 0.2 }),
  surface: paint(0xe3e6ea, { roughness: 0.4 }),
  wing: paint(0xc8cdd3, { roughness: 0.42, clearcoat: 0.4 }),
  wingSurf: paint(0xbcc2c9, { roughness: 0.45, clearcoat: 0.3 }),
  leading: new THREE.MeshStandardMaterial({ color: 0xb9bec4, roughness: 0.28, metalness: 0.75 }),
  tail: paint(0x13284a, { roughness: 0.3, clearcoat: 1 }),
  stripe: paint(0x13284a, { roughness: 0.3 }),
  stripe2: paint(0x3d8fd6, { roughness: 0.3 }),
  belly: paint(0xdfe3e8, { roughness: 0.4 }),
  door: paint(0xdde1e6, { roughness: 0.38 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x0e1824, roughness: 0.04, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.6 }),
  mask: new THREE.MeshPhysicalMaterial({ color: 0x07080a, roughness: 0.25, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08 }),
  rim: new THREE.MeshStandardMaterial({ color: 0xc4c9cf, roughness: 0.3, metalness: 0.85 }),
  lip: new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.12, metalness: 1 }),
  metal: new THREE.MeshStandardMaterial({ color: 0xa3aab3, roughness: 0.3, metalness: 0.9 }),
  seam: new THREE.MeshStandardMaterial({ color: 0xc9ced4, roughness: 0.5, metalness: 0.05 }),
  marking: new THREE.MeshStandardMaterial({ color: 0xc8102e, roughness: 0.55 }),
  darkMetal: new THREE.MeshStandardMaterial({ color: 0x3e444c, roughness: 0.4, metalness: 0.8 }),
  tyre: new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.85, metalness: 0 }),
  inlet: new THREE.MeshStandardMaterial({ color: 0x23272d, roughness: 0.55, metalness: 0.5, side: THREE.DoubleSide }),
  fan: new THREE.MeshStandardMaterial({ color: 0x5b636e, roughness: 0.22, metalness: 0.95, side: THREE.DoubleSide }),
  interior: new THREE.MeshStandardMaterial({ color: 0x59616c, roughness: 0.8, metalness: 0.1, side: THREE.BackSide }),
};

// ---------------------------------------------------------------- registre des pièces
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

// ---------------------------------------------------------------- géométrie de base
function geometryFromRings(rings, { capStart = true, capEnd = true, closed = true } = {}) {
  const n = rings[0].length;
  const pos = [];
  const idx = [];
  for (const ring of rings) for (const p of ring) pos.push(p.x, p.y, p.z);
  const segs = closed ? n : n - 1;
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * n + j;
      const b = i * n + ((j + 1) % n);
      const c = (i + 1) * n + j;
      const d = (i + 1) * n + ((j + 1) % n);
      idx.push(a, c, b, b, c, d);
    }
  }
  const cap = (ring, base, flip) => {
    const centre = ring.reduce((s, p) => s.add(p), new THREE.Vector3()).multiplyScalar(1 / ring.length);
    const ci = pos.length / 3;
    pos.push(centre.x, centre.y, centre.z);
    for (let j = 0; j < n; j++) {
      const a = base + j;
      const b = base + ((j + 1) % n);
      if (flip) idx.push(ci, a, b);
      else idx.push(ci, b, a);
    }
  };
  if (capStart) cap(rings[0], 0, false);
  if (capEnd) cap(rings[rings.length - 1], (rings.length - 1) * n, true);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Corrige l'orientation des faces : les normales doivent pointer hors du volume.
function outward(g) {
  g.computeBoundingBox();
  const c = g.boundingBox.getCenter(new THREE.Vector3());
  const p = g.attributes.position;
  const ix = g.index.array;
  let score = 0;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3();
  for (let t = 0; t < ix.length; t += 3) {
    a.fromBufferAttribute(p, ix[t]);
    b.fromBufferAttribute(p, ix[t + 1]);
    d.fromBufferAttribute(p, ix[t + 2]);
    const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(d, a));
    score += n.dot(a.clone().add(b).add(d).multiplyScalar(1 / 3).sub(c));
  }
  if (score < 0) {
    for (let t = 0; t < ix.length; t += 3) [ix[t + 1], ix[t + 2]] = [ix[t + 2], ix[t + 1]];
    g.index.needsUpdate = true;
    g.computeVertexNormals();
  }
  return g;
}

const mesh = (g, m) => {
  const o = new THREE.Mesh(g, m);
  o.castShadow = true;
  o.receiveShadow = true;
  return o;
};

// Charnière : la pièce tourne autour de l'axe A→B (coordonnées du parent).
function hinged(object, A, B) {
  const pivot = new THREE.Group();
  pivot.position.copy(A);
  object.position.sub(A);
  pivot.add(object);
  const axis = new THREE.Vector3().subVectors(B, A).normalize();
  pivot.userData.axis = axis;
  pivot.userData.set = (rad) => pivot.quaternion.setFromAxisAngle(axis, rad);
  return pivot;
}
// Signe de rotation qui fait descendre le point P (bord de fuite ou d'attaque).
function downSign(A, axis, P) {
  const q = new THREE.Quaternion().setFromAxisAngle(axis, 0.05);
  const v = P.clone().sub(A).applyQuaternion(q).add(A);
  return v.y < P.y ? 1 : -1;
}

// ---------------------------------------------------------------- fuselage
const R_W = DIM.fuseW / 2;
const R_H = DIM.fuseH / 2;
// u: distance aft of the nose tip (0 -> 66.8). Returns half-width, half-height and vertical centre.
// The nose (u <= 10.6 m) is the reverse-engineered geometry of nose-geometry.js.
export function fuselageSection(u) {
  if (u <= NOSE.length) return noseSection(u);
  if (u <= 45.5) return { w: R_W, h: R_H, cy: 0 };
  const k = Math.min(1, (u - 45.5) / (DIM.length - 45.5));
  const upper = R_H - 1.05 * k ** 1.8;
  const lower = -R_H + 4.25 * k ** 1.25;
  const h = Math.max(0.32, (upper - lower) / 2);
  return { w: R_W * (h / R_H) * (1 + 0.15 * k), h, cy: (upper + lower) / 2 };
}
export function fuselagePoint(u, theta, lift = 0) {
  const { w, h, cy } = fuselageSection(u);
  return new THREE.Vector3(-u, cy + (h + lift) * Math.sin(theta), (w + lift) * Math.cos(theta));
}
function fuselagePatch(u0, u1, t0, t1, lift, nu = 8, nt = 8) {
  const pos = [];
  const idx = [];
  for (let i = 0; i <= nu; i++)
    for (let j = 0; j <= nt; j++) {
      const p = fuselagePoint(u0 + ((u1 - u0) * i) / nu, t0 + ((t1 - t0) * j) / nt, lift);
      pos.push(p.x, p.y, p.z);
    }
  for (let i = 0; i < nu; i++)
    for (let j = 0; j < nt; j++) {
      const a = i * (nt + 1) + j;
      idx.push(a, a + 1, a + nt + 1, a + 1, a + nt + 2, a + nt + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------- profils et voilures
function airfoil(f, t, camber = 0.018, pc = 0.62) {
  const yt = 5 * t * (0.2969 * Math.sqrt(f) - 0.126 * f - 0.3516 * f * f + 0.2843 * f ** 3 - 0.1036 * f ** 4);
  const yc = f < pc ? (camber / pc ** 2) * (2 * pc * f - f * f) : (camber / (1 - pc) ** 2) * (1 - 2 * pc + 2 * pc * f - f * f);
  return { up: yc + yt, lo: yc - yt };
}
const cosSpace = (f0, f1, n) => Array.from({ length: n + 1 }, (_, i) => f0 + (f1 - f0) * (0.5 - 0.5 * Math.cos((Math.PI * i) / n)));

// Une station : point de bord d'attaque, corde, épaisseur relative, direction « épaisseur » (normale), cambrure.
function sectionPoint(st, f, side, inset = 0) {
  const a = airfoil(f, st.t, st.camber ?? 0.018);
  const y = (side > 0 ? a.up : a.lo) * st.c - side * inset;
  return st.le.clone().add(st.chord.clone().multiplyScalar(f * st.c)).add(st.n.clone().multiplyScalar(y));
}
function ringOf(st, f0, f1, n = 14) {
  const fs = cosSpace(f0, f1, n);
  return [...fs.map((f) => sectionPoint(st, f, 1)), ...fs.slice().reverse().map((f) => sectionPoint(st, f, -1))];
}
function plateRing(st, f0, f1, thick, n = 6) {
  const fs = cosSpace(f0, f1, n);
  const up = fs.map((f) => sectionPoint(st, f, 1).add(st.n.clone().multiplyScalar(0.012)));
  const lo = fs.slice().reverse().map((f) => sectionPoint(st, f, 1).add(st.n.clone().multiplyScalar(0.012 - thick)));
  return [...up, ...lo];
}
function loftPiece(stationAt, s0, s1, f0, f1, { steps = 6, n = 14, plate = 0 } = {}) {
  const rings = [];
  for (let i = 0; i <= steps; i++) {
    const st = stationAt(s0 + ((s1 - s0) * i) / steps);
    rings.push(plate ? plateRing(st, f0, f1, plate) : ringOf(st, f0, f1, n));
  }
  return outward(geometryFromRings(rings));
}

// ---------------------------------------------------------------- aide pour les couches de systèmes
// Point de l'aile droite : s envergure (m), f fraction de corde, h position dans l'épaisseur (-1 intrados … +1 extrados).
export function wingPoint(s, f, h = 0) {
  const st = wingStation(s);
  return sectionPoint(st, f, -1).lerp(sectionPoint(st, f, 1), (h + 1) / 2);
}
// Volume intérieur du caisson (réservoirs) : anneaux réduits vers la ligne moyenne.
export function wingVolume(s0, s1, f0, f1, shrink = 0.82, steps = 8) {
  const rings = [];
  for (let i = 0; i <= steps; i++) {
    const st = wingStation(s0 + ((s1 - s0) * i) / steps);
    const ring = ringOf(st, f0, f1, 8);
    const c = ring.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / ring.length);
    rings.push(ring.map((p) => p.clone().sub(c).multiplyScalar(shrink).add(c)));
  }
  return outward(geometryFromRings(rings));
}

// ---------------------------------------------------------------- aile (droite ; la gauche est son miroir)
const WING = {
  rootU: 22.0, // bord d'attaque à l'axe
  rootY: -1.75,
  sweepLE: 33.5 * DEG,
  dihedral: 5.5 * DEG,
  side: 2.9, // emplanture (flanc du fuselage)
  kink: 10.6,
  planEnd: 30.6,
  chords: [
    [2.9, 13.6],
    [10.6, 8.0],
    [30.6, 2.45],
  ],
  wingletArc: 1.9,
  wingletBend: 78 * DEG,
  wingletLen: 1.5,
};
const lerpTable = (table, s) => {
  if (s <= table[0][0]) return table[0][1];
  for (let i = 1; i < table.length; i++) if (s <= table[i][0]) return table[i - 1][1] + ((table[i][1] - table[i - 1][1]) * (s - table[i - 1][0])) / (table[i][0] - table[i - 1][0]);
  return table[table.length - 1][1];
};
const ARC_LEN = WING.wingletArc * WING.wingletBend;
export const WING_TIP_S = WING.planEnd + ARC_LEN + WING.wingletLen;
export function wingStation(s) {
  const chordDir = new THREE.Vector3(-1, 0, 0);
  if (s <= WING.planEnd) {
    const le = new THREE.Vector3(-(WING.rootU + Math.tan(WING.sweepLE) * s), WING.rootY + Math.tan(WING.dihedral) * s, s);
    const t = lerpTable([[0, 0.145], [WING.kink, 0.115], [WING.planEnd, 0.095]], s);
    return { le, c: lerpTable(WING.chords, s), t, n: new THREE.Vector3(-Math.sin(WING.dihedral) * 0, Math.cos(WING.dihedral), -Math.sin(WING.dihedral)), chord: chordDir, s };
  }
  const base = wingStation(WING.planEnd);
  const d = s - WING.planEnd;
  const arc = Math.min(d, ARC_LEN);
  const phi = WING.dihedral + (arc / WING.wingletArc) * (1 - WING.dihedral / WING.wingletBend);
  const ang = arc / WING.wingletArc;
  const R = WING.wingletArc;
  let z = base.le.z + R * Math.sin(ang);
  let y = base.le.y + R * (1 - Math.cos(ang));
  if (d > ARC_LEN) {
    z += (d - ARC_LEN) * Math.cos(WING.wingletBend);
    y += (d - ARC_LEN) * Math.sin(WING.wingletBend);
  }
  const k = d / (ARC_LEN + WING.wingletLen);
  const le = new THREE.Vector3(base.le.x - 2.2 * k ** 1.3, y, z);
  const bend = Math.min(WING.wingletBend, ang + WING.dihedral);
  return { le, c: base.c - 1.45 * k, t: 0.095 - 0.01 * k, n: new THREE.Vector3(0, Math.cos(bend), -Math.sin(bend)), chord: chordDir, s, camber: 0.012 * (1 - k) };
}

// Découpage de la voilure (fractions de corde, envergure s en mètres depuis l'axe)
const LE_SPLIT = 0.12;
const TE_FLAP = 0.72;
const TE_AIL = 0.76;
const SPOILER_F = [0.585, TE_FLAP - 0.005];
export const WING_LAYOUT = {
  engineS: 9.9,
  droopNose: [WING.side + 0.4, 8.2],
  slats: [11.7, 15.0, 18.2, 21.4, 24.5, 27.5, 30.3],
  flapIn: [WING.side + 0.2, WING.kink],
  flapOut: [WING.kink + 0.1, 21.4],
  ailIn: [21.5, 25.6],
  ailOut: [25.7, 29.9],
  spoilers: [3.5, 6.3, 9.1, 11.9, 14.3, 16.7, 19.0, 21.3],
};

function buildWing(reg, side) {
  const g = new THREE.Group();
  const tag = side > 0 ? "r" : "l";
  const sideName = side > 0 ? T("droite", "right") : T("gauche", "left");
  const L = WING_LAYOUT;
  const surfaces = {};
  // caisson principal : morceaux bord d'attaque / caisson / bord de fuite fixes
  const pieces = [];
  // bord d'attaque fixe entre emplanture et le premier dispositif, et dans la zone du mât moteur
  pieces.push(loftPiece(wingStation, WING.side - 0.6, L.droopNose[0], 0, LE_SPLIT, { steps: 1 }));
  pieces.push(loftPiece(wingStation, L.droopNose[1], L.slats[0], 0, LE_SPLIT, { steps: 2 }));
  pieces.push(loftPiece(wingStation, L.slats[L.slats.length - 1], WING_TIP_S, 0, LE_SPLIT, { steps: 14 }));
  // caisson (longerons avant et arrière)
  const box = loftPiece(wingStation, WING.side - 0.6, WING.planEnd, LE_SPLIT, TE_FLAP, { steps: 16, n: 16 });
  pieces.push(box);
  pieces.push(loftPiece(wingStation, WING.planEnd, WING_TIP_S, LE_SPLIT, 1, { steps: 14, n: 16 }));
  // bords de fuite fixes entre gouvernes et à l'emplanture
  pieces.push(loftPiece(wingStation, WING.side - 0.6, L.flapIn[0], TE_FLAP, 1, { steps: 1 }));
  pieces.push(loftPiece(wingStation, L.flapOut[1], L.ailIn[0], TE_FLAP, 1, { steps: 1 }));
  pieces.push(loftPiece(wingStation, L.ailOut[1], WING.planEnd, TE_FLAP, 1, { steps: 1 }));
  pieces.push(loftPiece(wingStation, L.ailIn[0], L.ailOut[1], TE_FLAP, TE_AIL, { steps: 6 }));
  const wingBox = new THREE.Group();
  pieces.forEach((p) => wingBox.add(mesh(p, MAT.wing)));
  g.add(wingBox);
  reg.add(`wing-${tag}`, T(`Aile ${sideName} (caisson, longerons, nervures)`, `${cap(sideName)} wing (box, spars, ribs)`), wingBox);

  // ---- dispositifs de bord d'attaque
  const leDevice = (id, label, s0, s1, kind) => {
    const geo = loftPiece(wingStation, s0, s1, 0, LE_SPLIT - 0.004, { steps: 3 });
    const m = mesh(geo, MAT.wingSurf);
    const st0 = wingStation(s0);
    const st1 = wingStation(s1);
    // bec : charnière virtuelle en arrière et sous le profil (le bec avance et descend) ; droop nose : charnière au raccord
    const hingeF = kind === "slat" ? 0.3 : LE_SPLIT;
    const drop = kind === "slat" ? -0.12 : 0;
    const A = sectionPoint(st0, hingeF, -1).add(st0.n.clone().multiplyScalar(drop * st0.c));
    const B = sectionPoint(st1, hingeF, -1).add(st1.n.clone().multiplyScalar(drop * st1.c));
    const pivot = hinged(m, A, B);
    const sign = downSign(A, pivot.userData.axis, sectionPoint(st0, 0, 1));
    g.add(pivot);
    reg.add(`${id}-${tag}`, T(`${label} · aile ${sideName}`, `${label} · ${sideName} wing`), pivot, { group: "commandes" });
    return { pivot, sign };
  };
  surfaces.droop = leDevice("droop-nose", T("Droop nose (bec basculant intérieur)", "Droop nose (inboard leading-edge device)"), L.droopNose[0], L.droopNose[1], "droop");
  surfaces.slats = [];
  for (let i = 0; i < L.slats.length - 1; i++) surfaces.slats.push(leDevice(`slat-${i + 1}`, T(`Bec n°${i + 1}`, `Slat ${i + 1}`), L.slats[i] + 0.04, L.slats[i + 1] - 0.04, "slat"));

  // ---- volets à charnière abaissée (ADHF) : la charnière est sous l'intrados, le volet recule et descend
  const flap = (id, label, s0, s1) => {
    const m = mesh(loftPiece(wingStation, s0, s1, TE_FLAP + 0.004, 1, { steps: 4 }), MAT.wingSurf);
    const st0 = wingStation(s0);
    const st1 = wingStation(s1);
    const A = sectionPoint(st0, TE_FLAP + 0.02, -1).add(st0.n.clone().multiplyScalar(-0.09 * st0.c));
    const B = sectionPoint(st1, TE_FLAP + 0.02, -1).add(st1.n.clone().multiplyScalar(-0.09 * st1.c));
    const pivot = hinged(m, A, B);
    const sign = downSign(A, pivot.userData.axis, sectionPoint(st0, 1, 1));
    g.add(pivot);
    // carénages de rails de volet (« canoës »)
    reg.add(`${id}-${tag}`, T(`${label} · aile ${sideName}`, `${label} · ${sideName} wing`), pivot, { group: "commandes" });
    return { pivot, sign };
  };
  surfaces.flapIn = flap("flap-in", T("Volet intérieur", "Inboard flap"), L.flapIn[0], L.flapIn[1]);
  surfaces.flapOut = flap("flap-out", T("Volet extérieur", "Outboard flap"), L.flapOut[0], L.flapOut[1]);
  // carénages de rails
  const fairings = new THREE.Group();
  for (const s of [7.2, 13.4, 17.6]) {
    const st = wingStation(s);
    const at = sectionPoint(st, 0.78, -1);
    const len = st.c * 0.55;
    const geo = new THREE.CapsuleGeometry(0.22, len, 6, 12);
    geo.rotateZ(Math.PI / 2);
    const f = mesh(geo, MAT.wing);
    f.scale.set(1, 1.5, 1);
    f.position.set(at.x - len * 0.25, at.y - 0.3, at.z);
    fairings.add(f);
  }
  g.add(fairings);
  reg.add(`flap-track-${tag}`, T(`Carénages de rails de volets · aile ${sideName}`, `Flap track fairings · ${sideName} wing`), fairings);

  // ---- ailerons
  const aileron = (id, label, s0, s1) => {
    const m = mesh(loftPiece(wingStation, s0, s1, TE_AIL + 0.004, 1, { steps: 4 }), MAT.wingSurf);
    const st0 = wingStation(s0);
    const st1 = wingStation(s1);
    const A = sectionPoint(st0, TE_AIL + 0.03, 1).lerp(sectionPoint(st0, TE_AIL + 0.03, -1), 0.5);
    const B = sectionPoint(st1, TE_AIL + 0.03, 1).lerp(sectionPoint(st1, TE_AIL + 0.03, -1), 0.5);
    const pivot = hinged(m, A, B);
    const sign = downSign(A, pivot.userData.axis, sectionPoint(st0, 1, 1));
    g.add(pivot);
    reg.add(`${id}-${tag}`, T(`${label} · aile ${sideName}`, `${label} · ${sideName} wing`), pivot, { group: "commandes" });
    return { pivot, sign };
  };
  surfaces.ailIn = aileron("aileron-in", T("Aileron intérieur", "Inboard aileron"), L.ailIn[0], L.ailIn[1]);
  surfaces.ailOut = aileron("aileron-out", T("Aileron extérieur", "Outboard aileron"), L.ailOut[0], L.ailOut[1]);

  // ---- spoilers (7 par aile) posés sur l'extrados devant les volets
  surfaces.spoilers = [];
  for (let i = 0; i < 7; i++) {
    const s0 = L.spoilers[i] + 0.05;
    const s1 = L.spoilers[i + 1] - 0.05;
    const m = mesh(loftPiece(wingStation, s0, s1, SPOILER_F[0], SPOILER_F[1], { steps: 2, plate: 0.06 }), MAT.wingSurf);
    const st0 = wingStation(s0);
    const st1 = wingStation(s1);
    const A = sectionPoint(st0, SPOILER_F[0], 1);
    const B = sectionPoint(st1, SPOILER_F[0], 1);
    const pivot = hinged(m, A, B);
    const sign = -downSign(A, pivot.userData.axis, sectionPoint(st0, SPOILER_F[1], 1));
    g.add(pivot);
    reg.add(`spoiler-${i + 1}-${tag}`, T(`Spoiler n°${i + 1} · aile ${sideName}`, `Spoiler ${i + 1} · ${sideName} wing`), pivot, { group: "commandes" });
    surfaces.spoilers.push({ pivot, sign });
  }
  return { group: g, surfaces };
}

// ---------------------------------------------------------------- empennages
function tailStation(rootLE, rootC, tipC, span, sweep, t, dir, n, chordDir) {
  return (s) => {
    const k = s / span;
    return {
      le: rootLE.clone().add(dir.clone().multiplyScalar(s)).add(new THREE.Vector3(-Math.tan(sweep) * s, 0, 0)),
      c: rootC + (tipC - rootC) * k,
      t,
      n,
      chord: chordDir,
      camber: 0,
    };
  };
}

function buildHTP(reg, side) {
  const tag = side > 0 ? "r" : "l";
  const sideName = side > 0 ? T("droit", "right") : T("gauche", "left");
  const dihedral = 6 * DEG;
  const st = tailStation(new THREE.Vector3(-56.4, 0.85, 0), 7.0, 2.1, 9.3, 35 * DEG, 0.1, new THREE.Vector3(0, Math.sin(dihedral), Math.cos(dihedral)), new THREE.Vector3(0, Math.cos(dihedral), -Math.sin(dihedral)), new THREE.Vector3(-1, 0, 0));
  const g = new THREE.Group();
  const fixed = new THREE.Group();
  fixed.add(mesh(loftPiece(st, 0.4, 9.3, 0, 0.7, { steps: 8 }), MAT.wing));
  fixed.add(mesh(loftPiece(st, 8.6, 9.3, 0.7, 1, { steps: 1 }), MAT.wing));
  g.add(fixed);
  reg.add(`ths-${tag}`, T(`Plan horizontal réglable (THS) ${sideName}`, `${cap(sideName)} trimmable horizontal stabiliser (THS)`), fixed, { group: "commandes" });
  const elev = mesh(loftPiece(st, 0.6, 8.6, 0.704, 1, { steps: 6 }), MAT.wingSurf);
  const A = sectionPoint(st(0.6), 0.73, 1).lerp(sectionPoint(st(0.6), 0.73, -1), 0.5);
  const B = sectionPoint(st(8.6), 0.73, 1).lerp(sectionPoint(st(8.6), 0.73, -1), 0.5);
  const pivot = hinged(elev, A, B);
  const sign = downSign(A, pivot.userData.axis, sectionPoint(st(0.6), 1, 1));
  g.add(pivot);
  reg.add(`elevator-${tag}`, T(`Gouverne de profondeur ${sideName}`, `${cap(sideName)} elevator`), pivot, { group: "commandes" });
  return { group: g, elevator: { pivot, sign } };
}

function buildVTP(reg) {
  const st = tailStation(new THREE.Vector3(-52.6, 2.4, 0), 9.4, 3.6, 8.8, 40 * DEG, 0.11, new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(-1, 0, 0));
  const g = new THREE.Group();
  const fin = new THREE.Group();
  fin.add(mesh(loftPiece(st, 0, 8.8, 0, 0.68, { steps: 8 }), MAT.tail));
  fin.add(mesh(loftPiece(st, 0, 0.5, 0.68, 1, { steps: 1 }), MAT.tail));
  fin.add(mesh(loftPiece(st, 8.3, 8.8, 0.68, 1, { steps: 1 }), MAT.tail));
  // filet dorsal
  const dorsal = mesh(loftPiece(tailStation(new THREE.Vector3(-48.2, 2.75, 0), 5.2, 4.2, 0.5, 70 * DEG, 0.08, new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(-1, 0, 0)), 0, 0.5, 0, 1, { steps: 2 }), MAT.tail);
  fin.add(dorsal);
  g.add(fin);
  reg.add("fin", T("Dérive (plan vertical fixe)", "Fin (vertical stabiliser)"), fin);
  const rud = mesh(loftPiece(st, 0.5, 8.3, 0.684, 1, { steps: 6 }), MAT.tail);
  const A = sectionPoint(st(0.5), 0.7, 1).lerp(sectionPoint(st(0.5), 0.7, -1), 0.5);
  const B = sectionPoint(st(8.3), 0.7, 1).lerp(sectionPoint(st(8.3), 0.7, -1), 0.5);
  const pivot = hinged(rud, A, B);
  g.add(pivot);
  reg.add("rudder", T("Gouverne de direction", "Rudder"), pivot, { group: "commandes" });
  return { group: g, rudder: { pivot, sign: 1 } };
}

// ---------------------------------------------------------------- moteurs (Rolls-Royce Trent XWB-84)
function lathe(profile, material, segments = 48) {
  const pts = profile.map(([r, l]) => new THREE.Vector2(r, l));
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.rotateZ(-Math.PI / 2); // axe de révolution le long de +x (l → x)
  const m = mesh(geo, material);
  return m;
}
function buildEngine(reg, side) {
  const tag = side > 0 ? "r" : "l";
  const num = side > 0 ? 2 : 1;
  const st = wingStation(WING_LAYOUT.engineS);
  const g = new THREE.Group();
  // nacelle : l = 0 à l'entrée d'air, positif vers l'arrière → x = -l
  const flip = (m) => {
    m.rotation.y = Math.PI;
    return m;
  };
  const lip = flip(lathe([[1.4, 0.16], [1.45, 0.02], [1.53, -0.02], [1.63, 0.1], [1.69, 0.32]], MAT.lip, 64));
  const cowl = flip(lathe([[1.69, 0.32], [1.76, 0.8], [1.78, 1.6], [1.76, 2.7]], MAT.skin, 64));
  const reverser = flip(lathe([[1.76, 2.7], [1.72, 3.6], [1.6, 4.5], [1.42, 5.15], [1.3, 5.2]], MAT.skin));
  const core = flip(lathe([[1.02, 5.1], [1.04, 5.6], [0.98, 6.4], [0.82, 7.1], [0.74, 7.2]], MAT.skinDark));
  const nozzle = flip(lathe([[0.74, 7.2], [0.66, 7.25], [0.46, 7.9], [0.05, 8.7], [0, 8.72]], MAT.darkMetal));
  const inlet = flip(lathe([[1.48, 0], [1.42, 0.2], [1.38, 0.9], [1.38, 1.15]], MAT.inlet));
  const fan = new THREE.Group();
  const spinner = flip(lathe([[0, 0.55], [0.18, 0.62], [0.36, 0.85], [0.47, 1.15], [0.5, 1.2]], MAT.metal));
  fan.add(spinner);
  // 22 aubes larges et vrillées (calage fort au pied, faible en bout), corde croissante vers le bout
  const bladeGeo = new THREE.BoxGeometry(0.035, 0.92, 0.5, 1, 10, 4);
  {
    const p = bladeGeo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const k = (v.y + 0.46) / 0.92; // 0 au pied, 1 en bout
      v.z *= 0.75 + 0.45 * k;
      v.z += 0.08 * Math.sin(k * Math.PI) * (v.z > 0 ? 1 : 0.6); // légère cambrure
      const tw = 1.05 - 0.6 * k;
      const x = v.x * Math.cos(tw) - v.z * Math.sin(tw);
      const z = v.x * Math.sin(tw) + v.z * Math.cos(tw);
      p.setXYZ(i, x, v.y, z);
    }
    bladeGeo.computeVertexNormals();
  }
  for (let i = 0; i < 22; i++) {
    const blade = new THREE.Mesh(bladeGeo, MAT.fan);
    const a = (i / 22) * Math.PI * 2;
    blade.position.set(-1.15, Math.cos(a) * 0.93, Math.sin(a) * 0.93);
    blade.rotation.x = -a;
    fan.add(blade);
  }
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.4, 48), MAT.inlet);
  disc.rotation.y = Math.PI / 2;
  disc.position.x = -1.3;
  fan.add(disc);
  g.add(lip, cowl, inlet, fan, core, nozzle);
  const rev = new THREE.Group();
  rev.add(reverser);
  g.add(rev);
  // position : entrée d'air ~4,6 m devant le bord d'attaque, sous l'aile
  const front = new THREE.Vector3(st.le.x + 4.6, st.le.y - 2.15, st.le.z);
  g.position.copy(front);
  // mât (pylône)
  const pylon = new THREE.Group();
  const pyGeo = new THREE.BoxGeometry(6.6, 1.5, 0.5);
  const py = mesh(pyGeo, MAT.skin);
  py.position.set(-4.2, 1.85, 0);
  py.rotation.z = -0.05;
  pylon.add(py);
  const pyAft = new THREE.Mesh(new THREE.ConeGeometry(0.35, 2.4, 16), MAT.skin);
  pyAft.rotation.z = Math.PI / 2;
  pyAft.position.set(-8.4, 1.75, 0);
  pyAft.scale.set(1, 1, 0.7);
  pylon.add(pyAft);
  g.add(pylon);
  const wrap = new THREE.Group();
  wrap.add(g);
  reg.add(`engine-${tag}`, T(`Moteur n°${num} · Trent XWB-84 (nacelle, capots)`, `Engine ${num} · Trent XWB-84 (nacelle, cowls)`), [lip, cowl, inlet, core, nozzle], { group: "moteur" });
  reg.add(`fan-${tag}`, T(`Soufflante moteur n°${num} (22 aubes)`, `Engine ${num} fan (22 blades)`), fan, { group: "moteur" });
  reg.add(`reverser-${tag}`, T(`Inverseur de poussée moteur n°${num}`, `Engine ${num} thrust reverser`), rev, { group: "moteur" });
  reg.add(`pylon-${tag}`, T(`Mât réacteur n°${num}`, `Engine ${num} pylon`), pylon);
  return { group: wrap, fan, reverser: rev, origin: front.clone(), pieces: { lip, inlet, fan, cowl, reverser, core, nozzle, pylon } };
}

// ---------------------------------------------------------------- train d'atterrissage
function wheel(r, w) {
  const g = new THREE.Group();
  const tyre = new THREE.Mesh(new THREE.TorusGeometry(r - 0.16, 0.16, 12, 32), MAT.tyre);
  tyre.scale.set(1, 1, w / 0.32);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.2, r - 0.2, w * 0.9, 24), MAT.metal);
  hub.rotation.x = Math.PI / 2;
  g.add(tyre, hub);
  g.traverse((m) => (m.castShadow = true));
  return g;
}
const strut = (a, b, r, m = MAT.metal) => {
  const d = new THREE.Vector3().subVectors(b, a);
  const geo = new THREE.CylinderGeometry(r, r, d.length(), 16);
  const s = mesh(geo, m);
  s.position.copy(a).add(b).multiplyScalar(0.5);
  s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return s;
};
function buildMainGear(reg, side) {
  const tag = side > 0 ? "r" : "l";
  const top = new THREE.Vector3(-34.6, -1.9, 5.3 * side);
  const leg = new THREE.Group();
  const bottomY = DIM.ground + 0.62 + 0.35;
  leg.add(strut(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, bottomY - top.y + 0.2, 0), 0.24));
  leg.add(strut(new THREE.Vector3(0, -0.4, 0), new THREE.Vector3(0, bottomY - top.y + 0.6, 0), 0.3, MAT.darkMetal));
  // contrefiche
  leg.add(strut(new THREE.Vector3(0, -1.1, 0), new THREE.Vector3(0.6, 0.3, -1.6 * side), 0.1));
  const bogie = new THREE.Group();
  bogie.position.set(0, bottomY - top.y, 0);
  bogie.add(strut(new THREE.Vector3(1.0, 0, 0), new THREE.Vector3(-1.0, 0, 0), 0.14));
  for (const ax of [1.0, -1.0])
    for (const sz of [0.6, -0.6]) {
      const w = wheel(0.62, 0.4);
      w.position.set(ax, 0, sz);
      bogie.add(w);
      bogie.add(strut(new THREE.Vector3(ax, 0, sz), new THREE.Vector3(ax, 0, -sz), 0.07));
    }
  leg.add(bogie);
  const pivot = new THREE.Group();
  pivot.position.copy(top);
  pivot.add(leg);
  reg.add(`main-gear-${tag}`, T(`Train principal ${side > 0 ? "droit" : "gauche"} (bogie à 4 roues)`, `${side > 0 ? "Right" : "Left"} main landing gear (4-wheel bogie)`), pivot, { group: "train" });
  return pivot;
}
function buildNoseGear(reg) {
  const top = new THREE.Vector3(-5.8, -2.3, 0);
  const leg = new THREE.Group();
  const bottomY = DIM.ground + 0.53;
  leg.add(strut(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, bottomY - top.y + 0.1, 0), 0.15));
  leg.add(strut(new THREE.Vector3(0, -0.2, 0), new THREE.Vector3(-0.9, -0.1, 0), 0.07));
  for (const sz of [0.38, -0.38]) {
    const w = wheel(0.53, 0.32);
    w.position.set(0, bottomY - top.y, sz);
    leg.add(w);
  }
  leg.add(strut(new THREE.Vector3(0, bottomY - top.y, 0.38), new THREE.Vector3(0, bottomY - top.y, -0.38), 0.07));
  const pivot = new THREE.Group();
  pivot.position.copy(top);
  pivot.add(leg);
  reg.add("nose-gear", T("Train avant (orientable, 2 roues)", "Nose landing gear (steerable, 2 wheels)"), pivot, { group: "train" });
  return pivot;
}

// ---------------------------------------------------------------- assemblage
export function buildA350() {
  const reg = createRegistry();
  const root = new THREE.Group();
  root.name = "A350-900";

  // fuselage
  const rings = [];
  const N = 48;
  const us = [];
  us.push(0, 0.01, 0.04, 0.1);
  for (let u = 0.2; u < NOSE.length; u += 0.15) us.push(u);
  for (let u = NOSE.length; u < 45.5; u += 1.5) us.push(u);
  for (let u = 45.5; u <= DIM.length; u += 0.6) us.push(Math.min(u, DIM.length));
  for (const u of us) rings.push(Array.from({ length: N }, (_, j) => fuselagePoint(u, (j / N) * Math.PI * 2)));
  const fuse = mesh(outward(geometryFromRings(rings)), MAT.skin);
  root.add(fuse);
  reg.add("fuselage", T("Fuselage (tronçons, cadres, lisses)", "Fuselage (sections, frames, stringers)"), fuse);

  // carénage ventral (belly fairing)
  const belly = mesh(new THREE.SphereGeometry(1, 48, 24), MAT.belly);
  belly.scale.set(14.5, 1.7, 3.15);
  belly.position.set(-31.5, -2.15, 0);
  root.add(belly);
  reg.add("belly-fairing", T("Carénage ventral (karman)", "Belly fairing"), belly);

  // poste de pilotage : 6 glaces et masque noir, projetés sur la peau du nez
  const { group: cockpit } = buildCockpitWindows({
    fuselageSection,
    eye: new THREE.Vector3(-5.4, 0.75, 0),
    materials: { mask: MAT.mask, rim: MAT.rim, glass: MAT.glass, wiper: MAT.darkMetal, probe: MAT.metal, plate: MAT.metal, seam: MAT.seam, marking: MAT.marking },
  });
  root.add(cockpit);
  reg.add("cockpit", T("Poste de pilotage (pare-brise, glaces latérales)", "Flight deck (windshields, side windows)"), cockpit, { group: "cabine" });

  // hublots cabine
  const windowsBetween = (ua, ub) => {
    const winGeo = new THREE.CapsuleGeometry(0.13, 0.12, 4, 10);
    const inst = new THREE.InstancedMesh(winGeo, MAT.glass, 2 * 80);
    const dummy = new THREE.Object3D();
    let count = 0;
    for (const s of [1, -1])
      for (let u = 8.6; u < 54; u += 0.62) {
        if (u < ua || u >= ub) continue;
        if ([[9.9, 11.0], [20.6, 21.9], [41.6, 42.9], [52.0, 53.3]].some(([a, b]) => u > a && u < b)) continue;
        const th = s > 0 ? 0.12 : Math.PI - 0.12;
        const p = fuselagePoint(u, th, 0.01);
        dummy.position.copy(p);
        dummy.lookAt(p.clone().add(new THREE.Vector3(0, Math.sin(th), Math.cos(th))));
        dummy.scale.set(1, 1, 0.15);
        dummy.updateMatrix();
        if (count < 160) inst.setMatrixAt(count++, dummy.matrix);
      }
    inst.count = count;
    return inst;
  };
  const cabinWin = windowsBetween(0, 99);
  root.add(cabinWin);
  reg.add("cabin-windows", T("Hublots cabine", "Cabin windows"), cabinWin, { group: "cabine" });

  // livrée : liseré bleu nuit sous les hublots, filet bleu clair, de la porte 1 au cône arrière
  const liveryBetween = (ua, ub) => {
    const g = new THREE.Group();
    if (ub <= ua) return g;
    for (const s of [1, -1]) {
      const th = (t) => (s > 0 ? t : Math.PI - t);
      const band = (t0, t1, m, lift) => {
        const geo = fuselagePatch(ua, ub, th(t0), th(t1), lift, Math.max(4, Math.round((ub - ua) * 2.7)), 2);
        const o = mesh(geo, m);
        o.material = m;
        o.castShadow = false;
        if (s < 0) o.geometry.index.array.reverse();
        g.add(o);
      };
      band(-0.15, -0.06, MAT.stripe, 0.008);
      band(-0.045, -0.03, MAT.stripe2, 0.008);
    }
    return g;
  };
  const livery = liveryBetween(6.2, 57.5);
  root.add(livery);
  reg.add("fuselage", T("Fuselage (tronçons, cadres, lisses)", "Fuselage (sections, frames, stringers)"), livery);

  // portes passagers (4 paires) et soutes
  const DOOR_U = [10.0, 20.7, 41.7, 52.1];
  const CARGO_U = [13.2, 44.0];
  const doorsBetween = (ua, ub) => {
    const g = new THREE.Group();
    for (const u of DOOR_U.filter((u) => u >= ua && u < ub))
      for (const s of [1, -1]) {
        const t0 = s > 0 ? -0.55 : Math.PI - 0.4;
        const d = mesh(fuselagePatch(u, u + 1.07, t0, t0 + 0.95, 0.012, 3, 6), MAT.door);
        d.userData.side = s;
        g.add(d);
      }
    return g;
  };
  const cargoBetween = (ua, ub) => {
    const g = new THREE.Group();
    for (const u of CARGO_U.filter((u) => u >= ua && u < ub)) g.add(mesh(fuselagePatch(u, u + 2.8, -1.15, -0.55, 0.012, 3, 6), MAT.door));
    return g;
  };
  const doors = doorsBetween(0, 99);
  root.add(doors);
  reg.add("doors", T("Portes passagers (type A, 4 paires) et toboggans", "Passenger doors (type A, 4 pairs) and slides"), doors, { group: "cabine" });
  const cargo = cargoBetween(0, 99);
  root.add(cargo);
  reg.add("cargo-doors", T("Portes de soute avant et arrière", "Forward and aft cargo doors"), cargo, { group: "cabine" });

  // tronçons de fuselage séparables (vue éclatée) : cachés en temps normal, ils coïncident
  // avec le fuselage d'une pièce ; numérotation des tronçons indicative.
  const SECTIONS = [
    { u0: 0, u1: 7, dx: 9, label: T("Pointe avant et poste de pilotage (tronçons 11-12)", "Nose and flight deck (sections 11-12)") },
    { u0: 7, u1: 22.5, dx: 4.5, label: T("Fuselage avant (tronçons 13-14)", "Forward fuselage (sections 13-14)") },
    { u0: 22.5, u1: 47, dx: 0, label: T("Fuselage central et caisson central de voilure (tronçons 15-21)", "Centre fuselage and centre wing box (sections 15-21)") },
    { u0: 47, u1: 57.5, dx: -4.5, label: T("Fuselage arrière (tronçons 16-18)", "Aft fuselage (sections 16-18)") },
    { u0: 57.5, u1: DIM.length, dx: -9, label: T("Cône arrière et support d'empennage (tronçon 19)", "Tail cone and empennage support (section 19)") },
  ];
  const sectionsGroup = new THREE.Group();
  sectionsGroup.visible = false;
  for (const sec of SECTIONS) {
    const g = new THREE.Group();
    const ringsS = [];
    const uu = [sec.u0, ...us.filter((u) => u > sec.u0 + 1e-3 && u < sec.u1 - 1e-3), sec.u1];
    for (const u of uu) ringsS.push(Array.from({ length: N }, (_, j) => fuselagePoint(u, (j / N) * Math.PI * 2)));
    const skin = mesh(outward(geometryFromRings(ringsS, { capStart: sec.u0 === 0, capEnd: sec.u1 >= DIM.length })), MAT.skin);
    const inner = new THREE.Mesh(skin.geometry, MAT.interior);
    g.add(skin, inner);
    // cadres de jonction aux coupes
    const frames = new THREE.Group();
    for (const u of [sec.u0, sec.u1]) {
      if (u <= 0 || u >= DIM.length) continue;
      const pts = Array.from({ length: 64 }, (_, j) => fuselagePoint(u, (j / 64) * Math.PI * 2, 0.02));
      frames.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 96, 0.07, 6, true), MAT.darkMetal));
    }
    g.add(frames);
    const lv = liveryBetween(Math.max(6.2, sec.u0), Math.min(57.5, sec.u1));
    const wn = windowsBetween(sec.u0, sec.u1);
    const dr = doorsBetween(sec.u0, sec.u1);
    const cg = cargoBetween(sec.u0, sec.u1);
    g.add(lv, wn, dr, cg);
    reg.add("fuselage", T("Fuselage (tronçons, cadres, lisses)", "Fuselage (sections, frames, stringers)"), [skin, inner, frames, lv]);
    reg.add("cabin-windows", T("Hublots cabine", "Cabin windows"), wn, { group: "cabine" });
    reg.add("doors", T("Portes passagers (type A, 4 paires) et toboggans", "Passenger doors (type A, 4 pairs) and slides"), dr, { group: "cabine" });
    reg.add("cargo-doors", T("Portes de soute avant et arrière", "Forward and aft cargo doors"), cg, { group: "cabine" });
    sec.group = g;
    sec.centre = new THREE.Vector3(-(sec.u0 + sec.u1) / 2, fuselageSection((sec.u0 + sec.u1) / 2).cy, 0);
    sectionsGroup.add(g);
  }
  root.add(sectionsGroup);

  // ailes
  const wingR = buildWing(reg, 1);
  const wingL = buildWing(reg, -1);
  wingL.group.scale.z = -1;
  root.add(wingR.group, wingL.group);

  // empennages
  const htpR = buildHTP(reg, 1);
  const htpL = buildHTP(reg, -1);
  htpL.group.scale.z = -1;
  const ths = new THREE.Group();
  const thsPivot = new THREE.Vector3(-58.6, 0.85, 0);
  ths.position.copy(thsPivot);
  htpR.group.position.sub(thsPivot);
  htpL.group.position.sub(thsPivot);
  ths.add(htpR.group, htpL.group);
  root.add(ths);
  const vtp = buildVTP(reg);
  root.add(vtp.group);

  // APU (sortie d'échappement en pointe arrière)
  const apu = mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.6, 20), MAT.darkMetal);
  apu.rotation.z = Math.PI / 2;
  const tail = fuselagePoint(DIM.length, 0);
  apu.position.set(-DIM.length - 0.2, fuselageSection(DIM.length).cy, 0);
  root.add(apu);
  reg.add("apu", T("APU (groupe auxiliaire de puissance) · échappement", "APU (auxiliary power unit) · exhaust"), apu, { group: "systemes" });

  // moteurs
  const engR = buildEngine(reg, 1);
  const engL = buildEngine(reg, -1);
  engL.group.scale.z = -1;
  root.add(engR.group, engL.group);

  // trains
  const mgR = buildMainGear(reg, 1);
  const mgL = buildMainGear(reg, -1);
  const ng = buildNoseGear(reg);
  root.add(mgR, mgL, ng);

  // ---------------------------------------------------------------- commandes animables
  const S = { flaps: 0, slats: 0, spoilers: 0, speedbrake: 0, aileron: 0, elevator: 0, rudder: 0, ths: 0, gear: 1, reverser: 0, fan: 0 };
  const wings = [wingR.surfaces, wingL.surfaces];
  const apply = () => {
    // becs / volets : 0 → 1 (CONF FULL)
    for (const w of wings) {
      w.droop.pivot.userData.set(w.droop.sign * S.slats * 20 * DEG);
      for (const sl of w.slats) sl.pivot.userData.set(sl.sign * S.slats * 23 * DEG);
      w.flapIn.pivot.userData.set(w.flapIn.sign * S.flaps * 32 * DEG);
      w.flapOut.pivot.userData.set(w.flapOut.sign * S.flaps * 30 * DEG);
    }
    // gauchissement : aileron droit vers le haut quand aileron > 0 (virage à droite)
    const roll = S.aileron;
    wings.forEach((w, i) => {
      const s = i === 0 ? 1 : -1;
      const droop = S.flaps * 10 * DEG; // ailerons abaissés avec les volets
      w.ailIn.pivot.userData.set(w.ailIn.sign * (droop - s * roll * DEG));
      w.ailOut.pivot.userData.set(w.ailOut.sign * (-s * roll * DEG));
      w.spoilers.forEach((sp, j) => {
        const ground = S.spoilers * 50; // déporteurs sol
        const brake = S.speedbrake * (j >= 2 ? 30 : 0);
        const rollAssist = j >= 2 ? Math.max(0, s * roll) * 1.2 : 0;
        sp.pivot.userData.set(sp.sign * Math.max(ground, brake, rollAssist) * DEG);
      });
    });
    htpR.elevator.pivot.userData.set(htpR.elevator.sign * -S.elevator * DEG);
    htpL.elevator.pivot.userData.set(htpL.elevator.sign * -S.elevator * DEG);
    vtp.rudder.pivot.userData.set(S.rudder * DEG);
    ths.rotation.z = S.ths * DEG;
    // train : 1 = sorti, 0 = rentré
    const g = 1 - S.gear;
    mgR.rotation.x = -g * 88 * DEG;
    mgL.rotation.x = g * 88 * DEG;
    ng.rotation.z = -g * 95 * DEG;
    engR.reverser.position.x = -S.reverser * 0.9;
    engL.reverser.position.x = -S.reverser * 0.9;
  };
  apply();
  const spin = (dt) => {
    const w = S.fan * 12;
    engR.fan.rotation.x += w * dt;
    engL.fan.rotation.x += (S.fanL ?? S.fan) * 12 * dt; // fanL: left engine alone (engine-failure demo)
  };

  // repères utiles pour les couches de systèmes
  const anchors = {
    engineR: engR.origin,
    engineL: engL.origin.clone().setZ(-engL.origin.z),
    wingStation,
    fuselagePoint,
    fuselageSection,
    tail,
  };
  // sous-ensembles déplaçables pour la vue éclatée (js/explode.js)
  const assemblies = {
    whole: [fuse, livery, cabinWin, doors, cargo],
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
