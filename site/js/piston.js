// Flat-four aircraft engine (Lycoming O-360 class): bore 130.2 mm, stroke 111.1 mm, 5.9 l, 8.5:1.
// Cylinders 1 and 3 on the right, 2 and 4 on the left, firing order 1-3-2-4, spark 25° before TDC.
// The same builder makes the closed engine under the cowling and the sectioned engine on its stand.
// Axes: x towards the propeller, y up, z right. Metres.
import * as THREE from "three";
import { t as T } from "./i18n.js";
import { DEG, V, box, createRegistry, lathe, mesh, strut, tube } from "./geo.js";

const R = 0.05555; // crank radius
const ROD = 0.171;
const BORE = 0.0651;
const CLEAR = 0.0148; // clearance height for 8.5:1
const DECK = R + ROD + 0.052; // face of the head above the crank axis (piston crown 52 mm above the pin)
const HEAD = DECK + CLEAR;
export const CYL = [
  { n: 1, s: 1, x: 0.135, a: 0, fire: 0 },
  { n: 2, s: -1, x: 0.075, a: Math.PI, fire: 360 },
  { n: 3, s: 1, x: -0.085, a: Math.PI, fire: 180 },
  { n: 4, s: -1, x: -0.145, a: 0, fire: 540 },
];
const CAM_Y = 0.112;
const IN_X = -0.034;
const EX_X = 0.034;

const std = (color, roughness, metalness, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...o });
export const ENGINE_MAT = {
  cast: std(0x9a9ea3, 0.55, 0.6),
  castDark: std(0x6d727a, 0.6, 0.4),
  cut: std(0xc4574f, 0.65, 0.1), // sectioned faces
  steel: std(0xb9bfc5, 0.25, 0.95),
  dark: std(0x43474d, 0.5, 0.55),
  piston: std(0xd3d6d9, 0.3, 0.85),
  ring: std(0x2b2d30, 0.4, 0.8),
  fin: std(0x7f858c, 0.5, 0.65),
  cover: std(0xb7352c, 0.45, 0.2),
  brass: std(0xb8924a, 0.35, 0.9),
  rubber: std(0x1d1f21, 0.8, 0),
  lead: std(0xd0a23c, 0.55, 0.1),
  exhaust: std(0x8a6f58, 0.45, 0.8),
  inlet: std(0xaeb6bf, 0.4, 0.7),
  oil: std(0xa8741a, 0.25, 0.1, { transparent: true, opacity: 0.75 }),
  ceramic: std(0xf2f0ea, 0.35, 0),
};
const M = ENGINE_MAT;

// valve lift 0…1 for a cam angle window (720° cycle, 0 = firing TDC)
const lift = (c, open, close) => {
  const d = close - open;
  const x = (((c - open) % 720) + 720) % 720;
  return x < d ? Math.sin((x / d) * Math.PI) ** 1.4 : 0;
};
export const VALVES = { exOpen: 120, exClose: 375, inOpen: 345, inClose: 600 }; // exhaust opens 60° before BDC, inlet closes 60° after BDC
// state of one cylinder at crank angle deg (engine 0…720)
export function cylinderAt(deg, fire) {
  const c = (((deg - fire) % 720) + 720) % 720;
  const a = c * DEG;
  const pin = R * Math.cos(a) + Math.sqrt(ROD * ROD - (R * Math.sin(a)) ** 2);
  const travel = (R + ROD - pin) / (2 * R); // 0 TDC … 1 BDC
  const phase = c < 180 ? "power" : c < 360 ? "exhaust" : c < 540 ? "intake" : "compression";
  const vol = 1 / 7.5 + travel; // relative to the swept volume
  return { c, pin, travel, phase, vol, inlet: lift(c, VALVES.inOpen, VALVES.inClose), exhaust: lift(c, VALVES.exOpen, VALVES.exClose), spark: c > 695 && c < 712 };
}

// revolved part along the cylinder axis: profile [[r, h from the crank axis], …]; half: only the lower half
const along = (prof, m, half, segs = 48) => {
  const o = lathe(prof.map(([r, h]) => [r, h]), m, half ? { segs: segs / 2, a0: Math.PI, a1: Math.PI * 2 } : { segs });
  o.rotation.y = Math.PI / 2; // -x → +z
  return o;
};
// flat section face: outline in the (radius, height) plane, mirrored on both sides of the axis
const sectionFace = (pts, m) => {
  const g = new THREE.Group();
  for (const k of [1, -1]) {
    const sh = new THREE.Shape(pts.map(([r, h]) => new THREE.Vector2(r * k, h)));
    const o = mesh(new THREE.ShapeGeometry(sh), Object.assign(m.clone(), { side: THREE.DoubleSide }), false);
    o.rotation.x = Math.PI / 2; // (r, h) → x = r, z = h
    g.add(o);
  }
  return g;
};

function cylinder(c, cut) {
  const g = new THREE.Group();
  const barrel = new THREE.Group();
  // steel barrel with cooling fins, aluminium head with deeper fins
  const prof = [[BORE + 0.018, 0.118], [BORE + 0.018, 0.128], [BORE + 0.006, 0.13]];
  for (let h = 0.138; h < 0.222; h += 0.0078) prof.push([BORE + 0.006, h], [BORE + 0.022, h + 0.001], [BORE + 0.022, h + 0.0028], [BORE + 0.006, h + 0.004]);
  barrel.add(along([...prof, [BORE + 0.006, 0.232]], M.dark, cut));
  const hp = [[BORE + 0.012, 0.23]];
  for (let h = 0.236; h < 0.345; h += 0.0092) hp.push([BORE + 0.012, h], [BORE + 0.036, h + 0.001], [BORE + 0.036, h + 0.0032], [BORE + 0.012, h + 0.0045]);
  const head = new THREE.Group();
  head.add(along([...hp, [BORE + 0.01, 0.352], [0.02, 0.356]], M.fin, cut));
  if (cut) {
    barrel.add(along([[BORE, 0.232], [BORE, 0.118], [BORE + 0.018, 0.118]], M.steel, true)); // bore
    barrel.add(sectionFace([[BORE, 0.118], [BORE + 0.018, 0.118], [BORE + 0.018, 0.128], [BORE + 0.006, 0.13], [BORE + 0.006, 0.232], [BORE, 0.232]], M.cut));
    // dome of the combustion chamber and metal of the head
    head.add(along([[0.001, HEAD + 0.012], [0.035, HEAD + 0.009], [0.055, HEAD + 0.002], [BORE, HEAD - 0.012], [BORE, 0.23]], M.steel, true));
    head.add(sectionFace([[BORE, 0.23], [BORE + 0.012, 0.23], [BORE + 0.012, 0.352], [0.06, 0.352], [0.055, 0.32], [0.052, HEAD + 0.012], [BORE, HEAD - 0.012]], M.cut));
    head.add(sectionFace([[0, HEAD + 0.012], [0.012, HEAD + 0.012], [0.01, 0.345], [0, 0.345]], M.cut));
  }
  g.add(barrel, head);
  // rocker box
  const cover = new THREE.Group();
  if (!cut) {
    const b = box(0.13, 0.085, 0.045, M.cover, 0, 0.02, 0.375);
    cover.add(b);
    for (const x of [-0.055, 0.055]) for (const y of [-0.012, 0.052]) cover.add(strut(V(x, y, 0.39), V(x, y, 0.402), 0.005, M.steel));
  }
  g.add(cover);
  // spark plugs: two per cylinder, top and bottom
  const plugs = new THREE.Group();
  const flashes = [];
  for (const k of [1, -1]) {
    const p = new THREE.Group();
    p.add(strut(V(0, 0, 0), V(0, 0.014, 0), 0.007, M.steel), strut(V(0, 0.014, 0), V(0, 0.026, 0), 0.0125, M.steel, 0.0125, 6), strut(V(0, 0.026, 0), V(0, 0.052, 0), 0.0075, M.ceramic), strut(V(0, 0.052, 0), V(0, 0.066, 0), 0.0095, M.steel));
    p.position.set(0, k * (BORE - 0.002), HEAD - 0.004);
    if (k < 0) p.rotation.z = Math.PI;
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.011, 12, 8), new THREE.MeshBasicMaterial({ color: 0xbfe3ff, transparent: true }));
    f.position.set(0, k * (BORE - 0.016), HEAD - 0.008);
    f.visible = false;
    f.userData.fx = true;
    flashes.push(f);
    plugs.add(p, f);
  }
  g.add(plugs);
  // valves, springs, rockers, pushrods
  const train = new THREE.Group();
  const valves = [IN_X, EX_X].map((x, i) => {
    const v = new THREE.Group();
    v.add(along([[0.001, 0], [0.024, 0], [0.0245, 0.003], [0.012, 0.008], [0.0055, 0.018], [0.0048, 0.092], [0.0048, 0.1], [0.001, 0.1]].map(([r, h]) => [r, h]), i ? M.exhaust : M.steel, false, 24));
    v.position.set(x, 0, HEAD + 0.003);
    const spring = [];
    for (let k = 0; k <= 60; k++) spring.push(V(Math.cos(k * 0.63) * 0.0125, Math.sin(k * 0.63) * 0.0125, k / 60));
    const sp = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spring), 160, 0.0021, 6), M.steel);
    sp.position.set(x, 0, HEAD + 0.058);
    sp.scale.z = 0.036;
    const rock = new THREE.Group();
    rock.add(box(0.013, 0.134, 0.011, M.castDark), strut(V(-0.014, 0, 0), V(0.014, 0, 0), 0.0085, M.steel));
    rock.position.set(x, CAM_Y / 2, HEAD + 0.108);
    const pr = new THREE.Group();
    pr.add(strut(V(0, 0, 0), V(0, 0, HEAD + 0.1 - 0.05), 0.0045, M.steel), strut(V(0, 0, -0.0335), V(0, 0, 0.004), 0.0105, M.steel));
    pr.position.set(x, CAM_Y, 0.05);
    if (!cut) {
      const shroud = strut(V(x, 0.1, 0.12), V(x, 0.07, 0.36), 0.011, M.steel);
      g.add(shroud);
    }
    train.add(v, sp, rock, pr);
    return { v, sp, rock, pr, base: v.position.z };
  });
  if (cut) g.add(train);
  // intake and exhaust stubs below the head
  const pipes = { inlet: new THREE.Group(), exhaust: new THREE.Group() };
  pipes.inlet.add(tube([V(IN_X, -0.05, HEAD + 0.02), V(IN_X, -0.105, HEAD + 0.005), V(IN_X, -0.15, HEAD - 0.05), V(IN_X * 0.5, -0.165, 0.12), V(0, -0.17, 0.05)], 0.0215, M.inlet, { segs: 40, radial: 16 }));
  pipes.exhaust.add(tube([V(EX_X, -0.05, HEAD + 0.02), V(EX_X, -0.12, HEAD + 0.02), V(EX_X - 0.01, -0.2, HEAD - 0.02), V(EX_X - 0.06, -0.245, HEAD - 0.06)], 0.0225, M.exhaust, { segs: 40, radial: 16 }));
  for (const [p, x] of [[pipes.inlet, IN_X], [pipes.exhaust, EX_X]]) p.add(box(0.06, 0.008, 0.055, M.steel, x, -0.082, HEAD + 0.018));
  g.add(pipes.inlet, pipes.exhaust);
  // moving parts of the cylinder
  const piston = new THREE.Group();
  const rod = new THREE.Group();
  // gas: half cylinder below the section plane plus the lit section itself; local z = height
  const gas = new THREE.Group();
  gas.userData.fx = true;
  {
    const m = new THREE.MeshBasicMaterial({ color: 0x5aa9e6, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });
    const a = new THREE.Mesh(new THREE.CylinderGeometry(BORE - 0.001, BORE - 0.001, 1, 28, 1, false, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2).translate(0, 0, 0.5), m);
    const b = new THREE.Mesh(new THREE.PlaneGeometry(2 * BORE - 0.002, 1).rotateX(Math.PI / 2).translate(0, 0, 0.5), m);
    for (const o of [a, b]) (o.userData.fx = true), gas.add(o);
    gas.userData.mat = m;
  }
  if (cut) {
    const r = BORE - 0.0006;
    const crown = [[0.001, 0.052], [0.03, 0.0515], [r - 0.002, 0.052], [r, 0.05], [r, 0.045], [r - 0.004, 0.0445], [r - 0.004, 0.0415], [r, 0.041], [r, 0.036], [r - 0.004, 0.0355], [r - 0.004, 0.0325], [r, 0.032], [r, 0.026], [r - 0.004, 0.0255], [r - 0.004, 0.0205], [r, 0.02], [r, -0.036], [r - 0.006, -0.038]];
    piston.add(along(crown.slice().reverse(), M.piston, false));
    for (const h of [0.043, 0.034]) piston.add(along([[r - 0.003, h - 0.0013], [r + 0.0003, h - 0.0013], [r + 0.0003, h + 0.0013], [r - 0.003, h + 0.0013]], M.ring, false));
    piston.add(along([[r - 0.003, 0.0208], [r + 0.0003, 0.0208], [r + 0.0003, 0.0252], [r - 0.003, 0.0252]], M.brass, false));
    piston.add(strut(V(-r * 0.9, 0, 0), V(r * 0.9, 0, 0), 0.0143, M.steel, 0.0143, 24));
    // connecting rod: big end, I-section shank, small end
    const web = new THREE.Shape([[-0.0135, 0.03], [-0.0095, ROD - 0.018], [0.0095, ROD - 0.018], [0.0135, 0.03]].map(([y, h]) => new THREE.Vector2(y, h)));
    const w = mesh(new THREE.ExtrudeGeometry(web, { depth: 0.012, bevelEnabled: false }), M.castDark);
    w.rotation.set(Math.PI / 2, Math.PI / 2, 0, "YXZ");
    w.position.x = -0.006;
    rod.add(w);
    const end = (ro, h, wd, m) => {
      const o = mesh(new THREE.CylinderGeometry(ro, ro, wd, 28), m);
      o.rotation.z = Math.PI / 2;
      o.position.z = h;
      rod.add(o);
    };
    end(0.036, 0, 0.026, M.castDark);
    end(0.022, ROD, 0.026, M.castDark);
    for (const y of [-0.031, 0.031]) rod.add(strut(V(0, y, -0.026), V(0, y, 0.026), 0.0052, M.steel));
    g.add(piston, gas);
  }
  g.position.x = c.x;
  if (c.s < 0) g.scale.z = -1;
  return { g, barrel, head, plugs, flashes, valves, train, pipes, piston, rod, gas, cover };
}

export function buildFlatFour({ cut = true } = {}) {
  const reg = createRegistry();
  const root = new THREE.Group();
  const cyl = CYL.map((c) => {
    const o = cylinder(c, cut);
    root.add(o.g);
    return { ...c, ...o };
  });
  const P = "e-";
  // ---------------------------------------------------------------- crankcase and sump
  const cs = new THREE.Group();
  const halfTube = (prof, m, a0 = Math.PI, a1 = Math.PI * 2) => {
    const o = lathe(prof, m, cut ? { segs: 40, a0, a1 } : { segs: 56 });
    return o;
  };
  const case_ = [[0.045, -0.31], [0.06, -0.3], [0.06, -0.25], [0.1, -0.235], [0.122, -0.215], [0.122, 0.215], [0.105, 0.232], [0.03, 0.235]];
  cs.add(halfTube(case_, M.cast));
  if (cut) {
    cs.add(halfTube([...case_].reverse().map(([r, l]) => [Math.max(0.03, r - 0.008), l]), M.castDark));
    for (const s of [1, -1]) {
      const sh = new THREE.Shape(case_.map(([r, l]) => new THREE.Vector2(-l, r * s)).concat(case_.slice().reverse().map(([r, l]) => new THREE.Vector2(-l, (r - 0.008) * s))));
      const f = mesh(new THREE.ShapeGeometry(sh), Object.assign(M.cut.clone(), { side: THREE.DoubleSide }), false);
      f.rotation.x = Math.PI / 2;
      cs.add(f);
    }
  } else for (const x of [-0.2, -0.1, 0, 0.1, 0.2]) cs.add(strut(V(x, 0.118, -0.03), V(x, 0.118, 0.03), 0.009, M.steel));
  // cylinder pads
  for (const c of CYL) {
    const pad = mesh(new THREE.CylinderGeometry(0.088, 0.092, 0.05, 40, 1, true, cut ? -Math.PI / 2 : 0, cut ? Math.PI : Math.PI * 2), Object.assign(M.cast.clone(), { side: THREE.DoubleSide }));
    pad.rotation.x = Math.PI / 2;
    pad.position.set(c.x, 0, c.s * 0.108);
    cs.add(pad);
  }
  root.add(cs);
  reg.add(`${P}case`, T("Carter moteur (deux demi-carters)", "Crankcase (two halves)"), cs, { group: "moteur" });

  const sump = new THREE.Group();
  const tray = new THREE.Shape();
  tray.moveTo(-0.2, 0);
  tray.lineTo(0.18, 0);
  tray.lineTo(0.14, -0.1);
  tray.lineTo(-0.17, -0.12);
  tray.closePath();
  const sb = mesh(new THREE.ExtrudeGeometry(tray, { depth: 0.2, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 }), cut ? Object.assign(M.cast.clone(), { transparent: true, opacity: 0.35, depthWrite: false }) : M.cast);
  sb.position.set(0, -0.112, -0.1);
  sump.add(sb);
  if (cut) {
    const oil = mesh(new THREE.BoxGeometry(0.31, 0.055, 0.19), M.oil, false);
    oil.position.set(-0.012, -0.2, 0);
    oil.userData.fx = true;
    sump.add(oil, strut(V(-0.15, -0.21, 0), V(-0.15, -0.12, 0), 0.008, M.brass));
  }
  root.add(sump);
  reg.add(`${P}sump`, T("Carter d'huile (réserve de 8 qt environ)", "Oil sump (about 8 qt)"), sump, { group: "moteur" });

  // ---------------------------------------------------------------- crankshaft, camshaft, gears
  const crank = new THREE.Group();
  const jr = 0.0302;
  const jour = (x0, x1) => crank.add(strut(V(x0, 0, 0), V(x1, 0, 0), jr, M.steel, jr, 28));
  jour(0.41, 0.165);
  jour(0.048, -0.055);
  jour(-0.175, -0.26);
  for (const c of CYL) {
    const [y, z] = [0, R * Math.cos(c.a)];
    crank.add(strut(V(c.x - 0.017, y, z), V(c.x + 0.017, y, z), 0.0285, M.steel, 0.0285, 28));
  }
  const web = (x, za, zb, w = 0.012) => {
    const lo = Math.min(za, zb) - 0.034;
    const hi = Math.max(za, zb) + 0.034;
    crank.add(box(w, 0.064, hi - lo, M.castDark, x, 0, (lo + hi) / 2));
  };
  web(0.16, 0, R);
  web(0.105, R, -R);
  web(0.052, -R, 0);
  web(-0.06, 0, -R);
  web(-0.115, -R, R);
  web(-0.17, R, 0);
  crank.add(lathe([[0.03, -0.43], [0.062, -0.43], [0.062, -0.415], [0.03, -0.41]], M.steel, { segs: 36 }));
  const starterRing = lathe([[0.05, -0.392], [0.158, -0.392], [0.158, -0.378], [0.05, -0.378]], M.dark, { segs: 60 });
  crank.add(starterRing);
  const gearAt = (r, n, x, m, par) => {
    const sh = new THREE.Shape();
    for (let i = 0; i < n * 4; i++) {
      const a = (i / (n * 4)) * Math.PI * 2;
      const q = i % 4 === 1 || i % 4 === 2 ? r + 0.0035 : r - 0.0035;
      sh[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q);
    }
    const g = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.014, bevelEnabled: false }), m);
    g.rotation.y = Math.PI / 2;
    g.position.x = x;
    par.add(g);
    return g;
  };
  gearAt(0.0373, 18, -0.258, M.steel, crank);
  root.add(crank);
  reg.add(`${P}crank`, T("Vilebrequin", "Crankshaft"), crank, { group: "moteur" });
  for (const c of cyl) {
    root.add(c.rod);
    c.rod.visible = cut;
  }
  const cam = new THREE.Group();
  cam.position.set(0, CAM_Y, 0);
  cam.add(strut(V(0.18, 0, 0), V(-0.27, 0, 0), 0.0125, M.steel, 0.0125, 20));
  for (const c of CYL)
    for (const [x, open, close] of [[IN_X, VALVES.inOpen, VALVES.inClose], [EX_X, VALVES.exOpen, VALVES.exClose]]) {
      const sh = new THREE.Shape();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const q = 0.0165 + 0.0085 * lift((a / DEG) * 2, 0, close - open);
        sh[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q);
      }
      const lobe = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.0075, bevelEnabled: false }), M.steel);
      lobe.rotation.y = Math.PI / 2;
      const h = new THREE.Group();
      h.add(lobe);
      h.position.x = c.x + x - 0.00375;
      h.userData.phase = (((close - open) / 2) * DEG) / 2;
      cam.add(h);
    }
  gearAt(0.0746, 36, -0.258, M.brass, cam);
  if (cut) root.add(cam);
  reg.add(`${P}cam`, T("Arbre à cames (tourne à la moitié du régime)", "Camshaft (turns at half engine speed)"), cam, { group: "moteur" });

  // ---------------------------------------------------------------- accessories at the rear
  const acc = new THREE.Group();
  acc.add(box(0.05, 0.2, 0.22, M.cast, -0.29, 0.03, 0));
  root.add(acc);
  const mags = [];
  for (const s of [1, -1]) {
    const m = new THREE.Group();
    m.add(lathe([[0.02, -0.02], [0.045, -0.015], [0.048, 0.05], [0.055, 0.055], [0.055, 0.09], [0.045, 0.115], [0.001, 0.118]], M.dark, { segs: 32 }));
    m.position.set(-0.32, 0.065, s * 0.075);
    for (let i = 0; i < 4; i++) {
      const a = 0.7 + i * 1.57;
      m.add(strut(V(-0.09, Math.sin(a) * 0.035, Math.cos(a) * 0.035), V(-0.135, Math.sin(a) * 0.035, Math.cos(a) * 0.035), 0.008, M.rubber));
    }
    root.add(m);
    mags.push(m);
    reg.add(`${P}mag-${s > 0 ? "r" : "l"}`, s > 0 ? T("Magnéto droite", "Right magneto") : T("Magnéto gauche", "Left magneto"), m, { group: "moteur" });
  }
  // ignition harness: each magneto feeds one plug of every cylinder
  const harness = new THREE.Group();
  for (const c of CYL)
    for (const k of [1, -1]) {
      const s = (k > 0 ? c.s : -c.s); // left magneto: lower plugs of the right bank and top of the left, as on many Lycomings
      const p = V(c.x, k * (BORE + 0.064), c.s * (HEAD - 0.004));
      const y0 = 0.065 + (c.n - 2.5) * 0.012;
      harness.add(tube([V(-0.45, y0, s * 0.075 + (c.n - 2.5) * 0.008), V(-0.5, k * 0.11 + 0.03, c.s * 0.11), V(-0.3, k * 0.17, c.s * 0.17), V(c.x - 0.09, k * 0.165, c.s * (HEAD - 0.03)), V(c.x - 0.02, k * (BORE + 0.08), c.s * (HEAD - 0.004)), p], 0.0042, k > 0 ? M.lead : M.rubber, { segs: 60, radial: 8 }));
    }
  root.add(harness);
  reg.add(`${P}harness`, T("Rampe d'allumage (deux fils par cylindre)", "Ignition harness (two leads per cylinder)"), harness, { group: "moteur" });
  // oil filter, starter, alternator, oil pump, fuel servo
  const filter = lathe([[0.001, 0], [0.042, 0], [0.046, 0.01], [0.046, 0.1], [0.04, 0.115], [0.02, 0.118], [0.02, 0.13], [0.001, 0.13]], std(0xe7e9ea, 0.4, 0.1), { segs: 32 });
  filter.position.set(-0.32, 0.165, 0);
  root.add(filter, strut(V(-0.29, 0.13, 0), V(-0.33, 0.165, 0), 0.02, M.cast));
  reg.add(`${P}filter`, T("Filtre à huile", "Oil filter"), filter, { group: "moteur" });
  const starter = new THREE.Group();
  starter.add(strut(V(0.36, -0.15, -0.115), V(0.18, -0.15, -0.115), 0.042, M.dark, 0.042, 24), strut(V(0.4, -0.15, -0.115), V(0.36, -0.15, -0.115), 0.02, M.steel));
  const alt = new THREE.Group();
  alt.add(lathe([[0.02, -0.36], [0.055, -0.36], [0.062, -0.34], [0.062, -0.24], [0.05, -0.225], [0.001, -0.22]], M.cast, { segs: 32 }), lathe([[0.02, -0.395], [0.035, -0.395], [0.03, -0.385], [0.035, -0.375], [0.02, -0.375]], M.steel, { segs: 24 }));
  alt.position.set(0, -0.13, 0.14);
  root.add(starter, alt);
  reg.add(`${P}starter`, T("Démarreur", "Starter motor"), starter, { group: "moteur" });
  reg.add(`${P}alternator`, T("Alternateur", "Alternator"), alt, { group: "moteur" });
  const servo = new THREE.Group();
  servo.add(box(0.1, 0.09, 0.1, M.castDark, -0.02, -0.285, 0), lathe([[0.03, -0.06], [0.034, -0.05], [0.026, 0], [0.034, 0.05], [0.03, 0.06]], M.cast, { segs: 28 }));
  servo.children[1].rotation.z = Math.PI / 2;
  servo.children[1].position.set(-0.02, -0.285, 0);
  servo.add(strut(V(0.05, -0.31, 0.05), V(0.05, -0.31, -0.05), 0.006, M.brass), tube([V(-0.02, -0.33, 0), V(0.02, -0.38, 0), V(0.12, -0.39, 0), V(0.26, -0.36, 0)], 0.04, M.rubber, { segs: 24, radial: 18 }));
  root.add(servo);
  reg.add(`${P}servo`, T("Carburateur ou doseur d'injection (papillon des gaz)", "Carburettor or fuel servo (throttle butterfly)"), servo, { group: "moteur" });

  // ---------------------------------------------------------------- registration of the repeated parts
  const each = (id, label, pick, o) => reg.add(P + id, label, cyl.map(pick).flat(), { group: "moteur", ...o });
  each("cylinder", T("Cylindres (fût acier, ailettes)", "Cylinders (steel barrel, fins)"), (c) => c.barrel);
  each("head", T("Culasses (aluminium)", "Cylinder heads (aluminium)"), (c) => [c.head, c.cover]);
  each("piston", T("Pistons et segments", "Pistons and rings"), (c) => c.piston);
  each("rod", T("Bielles", "Connecting rods"), (c) => c.rod);
  each("valves", T("Soupapes, culbuteurs et tiges", "Valves, rockers and pushrods"), (c) => c.train);
  each("plugs", T("Bougies (deux par cylindre)", "Spark plugs (two per cylinder)"), (c) => c.plugs);
  each("intake", T("Pipes d'admission", "Intake pipes"), (c) => c.pipes.inlet);
  each("exhaust", T("Échappement", "Exhaust"), (c) => c.pipes.exhaust);

  // ---------------------------------------------------------------- motion
  const S = { rpm: 40, run: 1, deg: 20 };
  const COL = { intake: new THREE.Color(0x4f9fe0), hot: new THREE.Color(0xff8a2a), burnt: new THREE.Color(0x8d8780), white: new THREE.Color(0xfff2c8) };
  const place = () => {
    const a = S.deg * DEG;
    crank.rotation.x = a; // clockwise seen from the pilot's seat (looking towards +x)
    for (const c of cyl) {
      const k = cylinderAt(S.deg, c.fire);
      const th = a + c.a;
      const [y, z] = [-R * Math.sin(th), R * Math.cos(th)];
      const pinZ = c.s * k.pin;
      c.rod.position.set(c.x, y, z);
      c.rod.rotation.x = Math.atan2(y, pinZ - z);
      c.piston.position.z = k.pin;
      const top = k.pin + 0.052;
      const h = Math.max(0.001, HEAD - 0.004 - top);
      c.gas.scale.z = h;
      c.gas.position.z = top;
      const m = c.gas.userData.mat;
      if (k.phase === "intake") (m.color.copy(COL.intake), (m.opacity = 0.42));
      else if (k.phase === "compression") (m.color.copy(COL.intake), (m.opacity = 0.42 + 0.4 * (1 - k.travel)));
      else if (k.phase === "power") {
        const q = k.c / 180;
        m.color.copy(COL.white).lerp(COL.hot, Math.min(1, q * 4)).lerp(COL.burnt, q * q);
        m.opacity = 0.9 - 0.45 * q;
      } else (m.color.copy(COL.burnt), (m.opacity = 0.45));
      for (const f of c.flashes) f.visible = cut && k.spark;
      c.valves.forEach((v, i) => {
        const l = (i ? k.exhaust : k.inlet) * 0.0115;
        v.v.position.z = v.base - l;
        v.sp.scale.z = 0.036 - l;
        v.rock.rotation.x = l * 18;
        v.pr.position.z = 0.05 + l;
      });
    }
    // camshaft: half speed, each lobe set so that its nose meets the follower at mid-opening
    let i = 0;
    for (const c of CYL)
      for (const [open, close] of [[VALVES.inOpen, VALVES.inClose], [VALVES.exOpen, VALVES.exClose]]) {
        while (!cam.children[i].userData.phase) i++;
        const h = cam.children[i++];
        const nose = (close - open) / 4; // degrees of cam from the start of the lobe to its nose
        const camDeg = (S.deg - c.fire - (open + close) / 2) / 2;
        // the lobe's local x axis maps to −z: nose at angle `nose`; the follower lies on the cylinder's side
        h.rotation.x = (c.s > 0 ? Math.PI : 0) - camDeg * DEG - nose * DEG; // geared to the crank: turns the other way
      }
  };
  place();
  const views = {
    overview: { target: [0, 0, 0], dir: [0.75, 0.95, 0.8], dist: 2.1 },
    top: { target: [0, 0, 0], dir: [0.02, 1, 0.05], dist: 2.0 },
    cylinder: { target: [0.13, 0, 0.22], dir: [0.25, 1, 0.35], dist: 0.95 },
    rear: { target: [-0.3, 0.05, 0], dir: [-1, 0.5, 0.35], dist: 1.3 },
    front: { target: [0.1, 0, 0], dir: [1, 0.25, 0.15], dist: 1.9 },
  };
  return {
    root,
    views,
    registry: reg,
    state: S,
    apply: place,
    spin(dt) {
      if (!S.run) return;
      S.deg = (S.deg + S.rpm * 6 * dt) % 720;
      place();
    },
    cylinders: cyl,
    mags,
    HEAD,
  };
}
