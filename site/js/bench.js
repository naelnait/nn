// Sectioned models shown on a stand: constant-speed propeller with its governor, free-turbine turboprop.
// Axes: x towards the propeller, y up, z towards the reader (that half is removed).
import * as THREE from "three";
import { t as T } from "./i18n.js";
import { Build, DEG, V, box, createRegistry, lathe, mesh, smoothTable, strut, tube } from "./geo.js";
import { ENGINE_MAT as M } from "./piston.js";

const HALF = { a0: Math.PI / 2, a1: Math.PI * 1.5 };
const two = (m) => Object.assign(m.clone(), { side: THREE.DoubleSide });
const cutM = two(M.cut);
// half shell of revolution: outer profile [[r, l], …] (front to back), wall thickness, section faces
function shell(prof, th, m, { inner = M.castDark, y0 = 0 } = {}) {
  const g = new THREE.Group();
  const inn = prof.map(([r, l]) => [Math.max(0.0005, r - th), l]);
  g.add(lathe(prof, m, { segs: 40, ...HALF }), lathe([...inn].reverse(), inner, { segs: 40, ...HALF }));
  for (const s of [1, -1]) {
    const sh = new THREE.Shape([...prof.map(([r, l]) => new THREE.Vector2(-l, r * s)), ...[...inn].reverse().map(([r, l]) => new THREE.Vector2(-l, r * s))]);
    g.add(mesh(new THREE.ShapeGeometry(sh), cutM, false));
  }
  g.position.y = y0;
  return g;
}
const gear = (r, n, w, m) => {
  const sh = new THREE.Shape();
  const d = Math.min(0.006, r * 0.09);
  for (let i = 0; i < n * 4; i++) {
    const a = (i / (n * 4)) * Math.PI * 2;
    const q = i % 4 === 1 || i % 4 === 2 ? r + d : r - d;
    sh[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q);
  }
  const o = mesh(new THREE.ExtrudeGeometry(sh, { depth: w, bevelEnabled: false }), m);
  o.geometry.translate(0, 0, -w / 2);
  o.geometry.rotateY(Math.PI / 2);
  return o;
};
const spring = (r, turns, wire, m) => {
  const pts = Array.from({ length: turns * 14 + 1 }, (_, k) => V(k / (turns * 14), Math.cos((k / 14) * Math.PI * 2) * r, Math.sin((k / 14) * Math.PI * 2) * r));
  return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 22, wire, 7), m);
};
// beads running along a curve: shows which way a fluid moves
function beads(curve, n, r, color) {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ color }), n);
  m.userData.fx = true;
  m.frustumCulled = false;
  const d = new THREE.Object3D();
  let u = 0;
  return {
    mesh: m,
    move(du) {
      u = (((u + du) % 1) + 1) % 1;
      for (let i = 0; i < n; i++) {
        d.position.copy(curve.getPointAt((((i / n + u) % 1) + 1) % 1));
        d.updateMatrix();
        m.setMatrixAt(i, d.matrix);
      }
      m.instanceMatrix.needsUpdate = true;
    },
  };
}

// ---------------------------------------------------------------- propeller blade (also used by the light aircraft)
// radius along y, leading edge towards +z·dir, thrust face aft. pitch: extra angle (rad) on top of the twist
export function bladeGeometry({ r0 = 0.12, r1 = 0.965, chord, twist, thick, steps = 26, n = 12, square = 0.03 }) {
  const rows = [];
  for (let i = 0; i <= steps; i++) {
    const k = i / steps;
    const r = r0 + (r1 - r0) * k;
    const e = Math.max(0, (r - (r1 - square)) / square);
    const c = chord(k) * Math.sqrt(Math.max(0.02, 1 - e * e));
    const t = thick(k);
    const a = twist(k);
    const ring = [];
    for (let j = 0; j <= 2 * n; j++) {
      const g = j <= n ? 0.5 - 0.5 * Math.cos((Math.PI * j) / n) : 1 - (0.5 - 0.5 * Math.cos((Math.PI * (j - n)) / n));
      const yt = 5 * t * c * (0.2969 * Math.sqrt(g) - 0.126 * g - 0.3516 * g * g + 0.2843 * g ** 3 - 0.1036 * g ** 4);
      const h = j <= n ? yt * 1.35 : -yt * 0.65; // flat-bottomed section
      const x = (0.4 - g) * c; // chordwise, leading edge positive
      // blade angle a: 0 = chord in the plane of rotation (z), 90° = along the axis (x)
      ring.push(V(h * Math.cos(a) + x * Math.sin(a), r, x * Math.cos(a) - h * Math.sin(a)));
    }
    rows.push(ring);
  }
  const B = new Build().grid(rows, { weld: true, inside: (i) => V(0, rows[i][0].y, 0) });
  B.cap(rows[steps].slice(0, -1), { inside: V(0, r0, 0) });
  return B.geometry();
}

// ================================================================ constant-speed propeller
// Single-acting hydraulic hub of a single-engine aircraft: oil pressure moves the piston towards coarse pitch,
// the spring and the centrifugal twisting moment bring it back to fine pitch.
export function buildCSU() {
  const reg = createRegistry();
  const root = new THREE.Group();
  const spinG = new THREE.Group(); // everything that turns with the shaft
  root.add(spinG);
  const add = (id, label, o, par = root) => {
    [o].flat().forEach((x) => par.add(x));
    reg.add(`p-${id}`, label, o, { group: "moteur" });
  };
  const alu = new THREE.MeshPhysicalMaterial({ color: 0xc6cbd0, roughness: 0.32, metalness: 0.75, clearcoat: 0.3 });
  const oil = new THREE.MeshStandardMaterial({ color: 0xe08a1e, roughness: 0.3, transparent: true, opacity: 0.82 });
  const glassy = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.2, metalness: 0, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });

  // hub halves, shaft flange, cylinder
  add("hub", T("Moyeu", "Hub"), shell([[0.05, -0.08], [0.092, -0.074], [0.1, -0.04], [0.1, 0.05], [0.088, 0.075], [0.05, 0.08]], 0.014, alu), spinG);
  add("shaft", T("Arbre porte-hélice creux (passage d'huile)", "Hollow propeller shaft (oil passage)"), [shell([[0.075, 0.08], [0.075, 0.1], [0.036, 0.104], [0.036, 0.44]], 0.02, M.steel)], spinG);
  add("cylinder", T("Cylindre hydraulique", "Hydraulic cylinder"), shell([[0.012, -0.262], [0.052, -0.258], [0.062, -0.245], [0.062, -0.085]], 0.007, alu), spinG);
  // blades: shortened, each on a rotating butt with an eccentric pin
  const chord = (k) => 0.045 + 0.075 * Math.sin(Math.min(1, k * 1.15) * Math.PI * 0.6);
  const bg = bladeGeometry({ r0: 0.15, r1: 0.62, chord, twist: (k) => (26 - 20 * k) * DEG, thick: (k) => 0.55 - 0.4 * Math.min(1, k * 1.8), square: 0.004 });
  const blades = [1, -1].map((s) => {
    const b = new THREE.Group();
    b.add(mesh(bg, M.dark), strut(V(0, 0.06, 0), V(0, 0.155, 0), 0.026, alu, 0.024, 24), strut(V(0, 0.052, 0), V(0, 0.066, 0), 0.036, M.steel, 0.036, 28), strut(V(0, 0.078, 0), V(0, 0.086, 0), 0.034, M.brass, 0.034, 28));
    b.add(strut(V(0, 0.052, 0.024), V(0, 0.03, 0.024), 0.006, M.steel)); // eccentric pin
    const p = new THREE.Group();
    p.rotation.x = s > 0 ? 0 : Math.PI;
    p.add(b);
    spinG.add(p);
    return b;
  });
  reg.add("p-blades", T("Pales (raccourcies), pied sur roulement", "Blades (shortened), root on a bearing"), blades, { group: "moteur" });
  // piston, rod with a yoke driving the pins, return spring, oil volume
  const piston = new THREE.Group();
  piston.add(lathe([[0.012, -0.012], [0.0545, -0.012], [0.0545, 0.012], [0.012, 0.012]], M.piston, { segs: 48 }), lathe([[0.05, -0.004], [0.0552, -0.004], [0.0552, 0.004], [0.05, 0.004]], M.ring, { segs: 48 }));
  piston.add(strut(V(0.0, 0, 0), V(-0.2, 0, 0), 0.0125, M.steel, 0.0125, 20));
  const yoke = box(0.016, 0.09, 0.02, M.steel, -0.2, 0, 0);
  piston.add(yoke);
  for (const s of [1, -1]) piston.add(strut(V(-0.2, 0.034 * s, 0), V(-0.2, 0.034 * s, 0.024 * s), 0.005, M.brass));
  add("piston", T("Piston et biellette de commande des pales", "Piston and blade actuating rod"), piston, spinG);
  const sp = spring(0.034, 9, 0.0036, M.steel);
  add("spring", T("Ressort de rappel (petit pas)", "Return spring (fine pitch)"), sp, spinG);
  const oilVol = lathe([[0.0005, 0], [0.0535, 0], [0.0535, 1], [0.0005, 1]], oil, { segs: 36 });
  add("oil", T("Huile sous pression (vers grand pas)", "Pressurised oil (towards coarse pitch)"), oilVol, spinG);
  // spinner
  const spn = new THREE.Mesh(lathe([[0.001, -0.42], [0.05, -0.395], [0.1, -0.33], [0.14, -0.22], [0.155, -0.08], [0.158, 0.08]], M.steel, { segs: 40, ...HALF }).geometry, glassy(0xb9c6d4));
  add("spinner", T("Cône d'hélice", "Spinner"), spn, spinG);

  // ---------------------------------------------------------------- governor, drawn at twice its size, below the shaft
  const gov = new THREE.Group();
  gov.position.set(-0.36, -0.36, 0);
  root.add(gov);
  const vert = (o) => ((o.rotation.z = -Math.PI / 2), o); // lathe axis l → +y… drawn upwards
  const body = new THREE.Group();
  body.add(vert(shell([[0.05, -0.17], [0.075, -0.165], [0.075, 0.03], [0.1, 0.045], [0.1, 0.16], [0.05, 0.175], [0.03, 0.2]].map(([r, l]) => [r, l]), 0.01, M.cast)));
  gov.add(body);
  reg.add("p-governor", T("Régulateur (corps)", "Governor (body)"), body, { group: "moteur" });
  const valve = new THREE.Group();
  valve.add(strut(V(0, -0.13, 0), V(0, 0.075, 0), 0.007, M.steel));
  for (const y of [-0.1, -0.045, 0.012]) valve.add(strut(V(0, y - 0.011, 0), V(0, y + 0.011, 0), 0.0165, M.brass, 0.0165, 24));
  gov.add(valve);
  reg.add("p-valve", T("Tiroir pilote", "Pilot valve"), valve, { group: "moteur" });
  const head = new THREE.Group(); // turns with the engine
  head.position.y = 0.065;
  const carrier = lathe([[0.012, -0.006], [0.062, -0.006], [0.062, 0.004], [0.012, 0.004]], M.castDark, { segs: 40 });
  carrier.rotation.z = Math.PI / 2;
  head.add(carrier);
  const weights = [1, -1].map((s) => {
    const w = new THREE.Group();
    w.position.set(0.05 * s, 0.008, 0);
    w.add(box(0.016, 0.062, 0.034, M.brass, 0.002 * s, 0.034, 0), box(0.036, 0.008, 0.02, M.brass, -0.016 * s, 0.004, 0), strut(V(0, 0, -0.02), V(0, 0, 0.02), 0.004, M.steel));
    head.add(w);
    return { w, s };
  });
  gov.add(head);
  reg.add("p-flyweights", T("Masselottes", "Flyweights"), weights.map((x) => x.w), { group: "moteur" });
  const speeder = spring(0.017, 7, 0.0028, M.steel);
  speeder.rotation.z = Math.PI / 2;
  gov.add(speeder);
  const seat = strut(V(0, 0, 0), V(0, 0.006, 0), 0.024, M.steel, 0.024, 24);
  const screw = strut(V(0, 0.006, 0), V(0, 0.09, 0), 0.0085, M.steel);
  const setG = new THREE.Group();
  setG.add(seat, screw);
  gov.add(setG);
  reg.add("p-speeder", T("Ressort de tarage (levier de régime)", "Speeder spring (RPM lever)"), [speeder, setG], { group: "moteur" });
  // pump gears at the bottom, drive shaft
  const pump = new THREE.Group();
  const g1 = gear(0.021, 12, 0.03, M.steel);
  const g2 = gear(0.021, 12, 0.03, M.steel);
  g1.rotation.z = g2.rotation.z = Math.PI / 2;
  const pg = [new THREE.Group(), new THREE.Group()];
  pg[0].add(g1);
  pg[1].add(g2);
  pg[0].position.set(0, -0.195, 0);
  pg[1].position.set(0.042, -0.195, 0);
  pump.add(...pg, box(0.13, 0.01, 0.07, M.cast, 0.02, -0.218, -0.01));
  gov.add(pump);
  reg.add("p-pump", T("Pompe à engrenages (élève la pression d'huile)", "Gear pump (boosts oil pressure)"), pump, { group: "moteur" });
  // oil lines: engine oil → pump → valve; valve → hub; drain
  const line = (pts, c, r = 0.0105) => {
    const cv = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.2);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 90, r, 14), glassy(c)));
    return cv;
  };
  const G = gov.position;
  const supply = line([V(G.x + 0.2, G.y - 0.25, 0), V(G.x + 0.12, G.y - 0.235, 0), V(G.x + 0.07, G.y - 0.2, 0), V(G.x + 0.1, G.y - 0.12, 0), V(G.x + 0.075, G.y - 0.072, 0), V(G.x + 0.02, G.y - 0.072, 0)], 0xd9534a);
  const toHub = line([V(G.x - 0.02, G.y - 0.045, 0), V(G.x - 0.13, G.y - 0.045, 0), V(G.x - 0.17, G.y + 0.08, 0), V(G.x - 0.13, G.y + 0.36, 0), V(-0.44, 0, 0), V(-0.3, 0, 0), V(-0.05, 0, 0), V(0.05, 0, 0)], 0xe08a1e);
  const drain = line([V(G.x + 0.02, G.y - 0.018, 0), V(G.x + 0.13, G.y - 0.018, 0), V(G.x + 0.17, G.y - 0.1, 0), V(G.x + 0.2, G.y - 0.2, 0)], 0x9aa58a);
  const flowS = beads(supply, 12, 0.0062, 0xffb0a8);
  const flowH = beads(toHub, 26, 0.0062, 0xffd08a);
  const flowD = beads(drain, 8, 0.0062, 0xdfe6cf);
  root.add(flowS.mesh, flowH.mesh, flowD.mesh);

  // ---------------------------------------------------------------- behaviour
  // rpm lever 0…1 → 1 800…2 700 rpm, throttle 0…1, speed 0…1 → 0…150 kt
  const S = { lever: 1, throttle: 0.75, speed: 0.4, rpm: 2300, pitch: 14, valve: 0, slow: 0.02 };
  const FINE = 11;
  const COARSE = 30;
  const target = () => 1800 + 900 * S.lever;
  const place = () => {
    const k = (S.pitch - FINE) / (COARSE - FINE); // 0 fine … 1 coarse
    const x = 0.118 + 0.088 * k; // piston: pushed forward by the oil when the pitch increases
    piston.position.x = x;
    oilVol.scale.x = x - 0.012 - 0.09;
    oilVol.position.x = x - 0.012;
    sp.position.x = x + 0.012;
    sp.scale.x = 0.25 - (x + 0.012);
    for (const b of blades) b.rotation.y = (S.pitch - 20) * DEG;
    const w = Math.max(-0.5, Math.min(0.5, S.valve));
    valve.position.y = 0.027 * w;
    for (const { w: q, s } of weights) q.rotation.z = -s * (0.28 + 0.75 * w);
    const top = 0.14 + 0.03 * S.lever * -1 + 0.03;
    const y0 = 0.075 + 0.027 * w;
    speeder.position.y = y0;
    speeder.scale.x = top - y0;
    setG.position.y = top;
  };
  const step = (dt) => {
    const kt = 150 * S.speed;
    const w = S.rpm / 2700;
    const J = Math.max(0, kt / 150) / Math.max(0.3, w);
    // torque absorbed by the propeller grows with blade angle less the inflow angle; engine torque ~ manifold pressure
    const alpha = S.pitch - 3 - 17 * J;
    const load = w * w * Math.max(0.02, 0.14 + 0.062 * alpha);
    const drive = 0.1 + 0.95 * S.throttle;
    S.rpm = Math.max(500, Math.min(3100, S.rpm + (drive - load) * 1700 * dt));
    const err = (S.rpm - target()) / 260;
    S.valve += (Math.max(-0.5, Math.min(0.5, err)) - S.valve) * Math.min(1, dt * 7);
    S.pitch = Math.max(FINE, Math.min(COARSE, S.pitch + S.valve * 13 * dt));
  };
  for (let i = 0; i < 800; i++) step(0.05);
  place();
  return {
    root,
    registry: reg,
    state: S,
    limits: { FINE, COARSE },
    target,
    views: {
      overview: { target: [-0.12, -0.12, 0], dir: [0.3, 0.16, 1], dist: 2.1 },
      hub: { target: [0.09, 0, 0], dir: [0.3, 0.15, 1], dist: 0.95 },
      governor: { target: [-0.36, -0.34, 0], dir: [0.12, 0.12, 1], dist: 0.95 },
    },
    apply: place,
    spin(dt) {
      step(dt);
      place();
      spinG.rotation.x = 0; // the section stays open towards the reader; the tachometer gives the speed
      const f = S.rpm / 2700;
      pg[0].rotation.y += dt * 4 * f;
      pg[1].rotation.y -= dt * 4 * f;
      head.rotation.y = 0;
      flowS.move(dt * 0.35 * f);
      flowH.move(dt * S.valve * 0.9);
      flowD.move(dt * Math.max(0, -S.valve) * 1.2);
      flowD.mesh.visible = S.valve < -0.03;
    },
  };
}

// ================================================================ free-turbine turboprop, reverse flow (PT6 layout)
export function buildTurboprop() {
  const reg = createRegistry();
  const root = new THREE.Group();
  const P = "t-";
  const add = (id, label, o, par = root) => {
    [o].flat().forEach((x) => par.add(x));
    reg.add(P + id, label, o, { group: "moteur" });
  };
  const hot = new THREE.MeshStandardMaterial({ color: 0x9c8874, roughness: 0.4, metalness: 0.85, side: THREE.DoubleSide });
  const cool = new THREE.MeshStandardMaterial({ color: 0xb4bcc4, roughness: 0.3, metalness: 0.9, side: THREE.DoubleSide });
  const ng = new THREE.Group(); // gas generator spool
  const np = new THREE.Group(); // power turbine shaft (before the gearbox)
  const prop = new THREE.Group();
  root.add(ng, np, prop);
  // casings
  add("gearbox", T("Réducteur (deux étages épicycloïdaux)", "Reduction gearbox (two planetary stages)"), shell([[0.05, 0.06], [0.09, 0.08], [0.15, 0.13], [0.185, 0.2], [0.19, 0.4], [0.2, 0.42]], 0.012, M.cast));
  add("exhaust", T("Diffuseur et sorties d'échappement", "Exhaust duct and stubs"), [shell([[0.2, 0.42], [0.235, 0.46], [0.24, 0.6], [0.2, 0.72]], 0.008, hot, { inner: hot })]);
  for (const s of [1, -1]) {
    const c = tube([V(-0.54, 0.19 * s, -0.04), V(-0.54, 0.3 * s, -0.06), V(-0.6, 0.385 * s, -0.07), V(-0.72, 0.42 * s, -0.07)], 0.075, hot, { segs: 30, radial: 24 });
    root.add(c);
    reg.add(`${P}exhaust`, "", c, { group: "moteur" });
  }
  add("combustor", T("Chambre de combustion annulaire à flux inversé", "Reverse-flow annular combustion chamber"), [
    shell([[0.2, 0.72], [0.255, 0.76], [0.262, 0.8], [0.262, 1.1], [0.25, 1.16]], 0.008, M.cast),
    shell([[0.165, 0.79], [0.2, 0.775], [0.232, 0.79], [0.236, 0.82], [0.236, 1.04], [0.21, 1.085], [0.16, 1.1], [0.12, 1.075]], 0.006, hot, { inner: hot }),
    shell([[0.158, 0.8], [0.156, 0.84], [0.156, 1.0], [0.14, 1.03]], 0.005, hot, { inner: hot }),
  ]);
  add("compressor-case", T("Carter du compresseur", "Compressor case"), [shell([[0.25, 1.16], [0.225, 1.2], [0.16, 1.225], [0.15, 1.24], [0.155, 1.46]], 0.008, M.cast)]);
  add("inlet", T("Entrée d'air (grille, à l'arrière)", "Air inlet (screen, at the rear)"), [shell([[0.155, 1.46], [0.17, 1.475], [0.27, 1.482]], 0.007, M.cast), shell([[0.27, 1.6], [0.12, 1.61], [0.1, 1.64]], 0.007, M.cast)]);
  for (let i = 0; i <= 22; i++) {
    const a = HALF.a0 + (i / 22) * Math.PI;
    const r = strut(V(-1.482, 0.268 * Math.sin(a), 0.268 * Math.cos(a)), V(-1.6, 0.268 * Math.sin(a), 0.268 * Math.cos(a)), 0.0022, M.steel);
    root.add(r);
    reg.add(`${P}inlet`, "", r, { group: "moteur" });
  }
  add("accessory", T("Boîtier d'accessoires (démarreur-génératrice, pompes)", "Accessory gearbox (starter-generator, pumps)"), [shell([[0.1, 1.62], [0.2, 1.64], [0.21, 1.66], [0.21, 1.8], [0.19, 1.83], [0.02, 1.835]], 0.012, M.cast)]);
  const acc = [strut(V(-1.83, 0.09, -0.06), V(-2.0, 0.09, -0.06), 0.062, M.dark, 0.062, 28), strut(V(-1.83, -0.1, -0.08), V(-1.94, -0.1, -0.08), 0.045, M.castDark, 0.045, 24)];
  root.add(...acc);
  reg.add(`${P}accessory`, "", acc, { group: "moteur" });

  // bladed discs
  const disc = (par, l, r0, r1, n, chord, stag, m, w = 0.018) => {
    const g = new THREE.Group();
    g.add(lathe([[0.02, l - w / 2], [r0, l - w / 2], [r0, l + w / 2], [0.02, l + w / 2]], m === cool ? M.steel : M.exhaust, { segs: 48 }));
    const rows = Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => {
      const k = i / 4;
      const f = j / 4 - 0.5;
      const a = stag * (0.75 + 0.5 * k);
      const bow = 0.12 * chord * (1 - 4 * f * f);
      return V(-f * chord * Math.cos(a) + bow * Math.sin(a), r0 + (r1 - r0) * k, f * chord * Math.sin(a) + bow * Math.cos(a));
    }));
    const im = new THREE.InstancedMesh(new Build().grid(rows).geometry(), m, n);
    const q = new THREE.Matrix4();
    for (let i = 0; i < n; i++) im.setMatrixAt(i, q.makeRotationX((i / n) * Math.PI * 2).setPosition(-l, 0, 0));
    im.castShadow = true;
    g.add(im);
    par.add(g);
    return g;
  };
  // fixed vanes: only the far half
  const vanes = (l, r0, r1, n, chord, stag, m) => {
    const g = new THREE.Group();
    for (let i = 0; i <= n; i++) {
      const a = HALF.a0 + (i / n) * Math.PI;
      const o = box(chord, r1 - r0, 0.003, m, 0, 0, 0);
      const h = new THREE.Group();
      o.position.y = (r0 + r1) / 2;
      o.rotation.y = stag;
      h.add(o);
      h.rotation.x = -(a - Math.PI / 2);
      h.position.x = -l;
      g.add(h);
    }
    root.add(g);
    return g;
  };
  const comp = [1.425, 1.355, 1.285].map((l, i) => disc(ng, l, 0.088 + i * 0.012, 0.145, 22, 0.034, 0.8, cool));
  const vs = [1.39, 1.32, 1.255].map((l) => vanes(l, 0.105, 0.146, 16, 0.022, -0.5, cool));
  // centrifugal impeller
  const imp = new THREE.Group();
  imp.add(lathe([[0.1, 1.24], [0.115, 1.215], [0.15, 1.19], [0.2, 1.178], [0.2, 1.17], [0.02, 1.165]].map(([r, l]) => [r, l]).reverse().map(([r, l]) => [r, l]), cool, { segs: 56 }));
  for (let i = 0; i < 18; i++) {
    const b = mesh(new Build().grid(Array.from({ length: 7 }, (_, k) => {
      const q = k / 6;
      const r = 0.112 + 0.088 * q ** 1.4;
      const l = 1.24 - 0.062 * Math.sin((q * Math.PI) / 2);
      const h = 0.032 * (1 - q) + 0.012 * q;
      const tw = 0.5 * (1 - q) ** 2;
      return [V(-l, r, tw * 0.03), V(-(l + h * q * 0.6), r + h * (1 - q), tw * 0.07)];
    })).geometry(), cool);
    b.rotation.x = (i / 18) * Math.PI * 2;
    imp.add(b);
  }
  ng.add(imp);
  reg.add(`${P}compressor`, T("Compresseur : 3 étages axiaux et 1 centrifuge", "Compressor: 3 axial stages and 1 centrifugal"), [...comp, ...vs, imp], { group: "moteur" });
  const ct = disc(ng, 0.955, 0.1, 0.143, 40, 0.026, -0.7, hot, 0.026);
  const ctv = vanes(1.0, 0.1, 0.146, 20, 0.024, 0.6, hot);
  reg.add(`${P}gg-turbine`, T("Turbine du générateur de gaz (entraîne le compresseur)", "Gas generator turbine (drives the compressor)"), [ct, ctv], { group: "moteur" });
  const pt = [0.86, 0.79].map((l) => disc(np, l, 0.09, 0.147, 36, 0.028, 0.75, hot, 0.024));
  reg.add(`${P}power-turbine`, T("Turbine libre (entraîne l'hélice par le réducteur)", "Free power turbine (drives the propeller through the gearbox)"), pt, { group: "moteur" });
  const s1 = strut(V(-0.94, 0, 0), V(-1.7, 0, 0), 0.024, M.steel, 0.024, 24);
  ng.add(s1);
  const s2 = strut(V(-0.3, 0, 0), V(-0.85, 0, 0), 0.02, M.brass, 0.02, 24);
  np.add(s2);
  reg.add(`${P}ng-shaft`, T("Arbre du générateur de gaz (Ng)", "Gas generator shaft (Ng)"), s1, { group: "moteur" });
  reg.add(`${P}np-shaft`, T("Arbre de la turbine libre", "Power turbine shaft"), s2, { group: "moteur" });
  // planetary gears
  const planets = [];
  const g1 = new THREE.Group();
  const p1 = gear(0.03, 16, 0.03, M.brass);
  p1.position.x = -0.33;
  np.add(p1);
  g1.add(stageCarrier(0.33, 0.03, 0.055, 3), strut(V(-0.31, 0, 0), V(-0.2, 0, 0), 0.026, M.steel));
  const p2 = gear(0.045, 20, 0.03, M.brass);
  p2.position.x = -0.22;
  g1.add(p2);
  const g2 = new THREE.Group();
  g2.add(stageCarrier(0.22, 0.045, 0.05, 4));
  function stageCarrier(l, sun, planet, n) {
    const c = new THREE.Group();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const p = gear(planet, 24, 0.028, M.steel);
      p.position.set(-l, Math.sin(a) * (sun + planet), Math.cos(a) * (sun + planet));
      c.add(p, strut(V(-l + 0.02, p.position.y, p.position.z), V(-l - 0.02, p.position.y, p.position.z), 0.01, M.dark));
      planets.push(p);
    }
    return c;
  }
  root.add(g1);
  prop.add(g2);
  reg.add(`${P}planets`, T("Satellites du réducteur (≈ 15 : 1 au total)", "Gearbox planets (≈ 15:1 overall)"), [g1, g2], { group: "moteur" });
  // propeller shaft and shortened blades
  const shaft = [strut(V(-0.2, 0, 0), V(0.1, 0, 0), 0.034, M.steel, 0.034, 28), lathe([[0.03, -0.1], [0.075, -0.1], [0.075, -0.08], [0.03, -0.075]], M.steel, { segs: 36 })];
  prop.add(...shaft);
  const hub = lathe([[0.001, -0.33], [0.045, -0.31], [0.085, -0.25], [0.105, -0.17], [0.108, -0.1]], M.cast, { segs: 40 });
  prop.add(hub);
  const bg = bladeGeometry({ r0: 0.09, r1: 0.52, chord: (k) => 0.05 + 0.07 * Math.sin(Math.min(1, k * 1.2) * Math.PI * 0.55), twist: (k) => (48 - 18 * k) * DEG, thick: (k) => 0.5 - 0.38 * Math.min(1, k * 2), square: 0.004 });
  const bl = [0, 1, 2].map((i) => {
    const b = mesh(bg, M.dark);
    b.rotation.x = (i / 3) * Math.PI * 2;
    const h = new THREE.Group();
    h.position.x = 0.17;
    h.add(b);
    prop.add(h);
    return h;
  });
  reg.add(`${P}propeller`, T("Hélice (pales raccourcies) et arbre", "Propeller (shortened blades) and shaft"), [...shaft, hub, ...bl], { group: "moteur" });
  // fuel nozzles and flames
  const flames = [];
  const noz = new THREE.Group();
  for (let i = 0; i <= 8; i++) {
    const a = HALF.a0 + (i / 8) * Math.PI;
    const at = (r, l) => V(-l, r * Math.sin(a), r * Math.cos(a));
    noz.add(strut(at(0.29, 0.82), at(0.2, 0.81), 0.006, M.brass));
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.13, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xffa03a, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    f.userData.fx = true;
    f.position.copy(at(0.196, 0.9));
    f.rotation.z = Math.PI / 2;
    root.add(f);
    flames.push(f);
  }
  root.add(noz);
  reg.add(`${P}nozzles`, T("Injecteurs de carburant", "Fuel nozzles"), noz, { group: "moteur" });

  // gas path: r and l against the travelled distance; colour follows the temperature
  const PATH = [[0.32, 1.54], [0.22, 1.54], [0.14, 1.5], [0.122, 1.43], [0.122, 1.3], [0.125, 1.235], [0.18, 1.19], [0.235, 1.165], [0.249, 1.08], [0.249, 0.85], [0.247, 0.775], [0.21, 0.765], [0.198, 0.8], [0.196, 0.9], [0.19, 1.0], [0.16, 1.06], [0.125, 1.045], [0.121, 0.98], [0.121, 0.86], [0.122, 0.76], [0.15, 0.66], [0.2, 0.58], [0.33, 0.57], [0.41, 0.68], [0.43, 0.84]];
  const HEAT = [[0, 0], [0.3, 0.05], [0.44, 0.3], [0.52, 0.35], [0.56, 0.75], [0.62, 1], [0.7, 0.92], [0.8, 0.7], [1, 0.5]];
  const curve = new THREE.CatmullRomCurve3(PATH.map(([r, l]) => V(-l, r, 0)));
  const N = 1500;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.019, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false }));
  pts.frustumCulled = false;
  pts.userData.fx = true;
  root.add(pts);
  const seeds = Array.from({ length: N }, (_, i) => ({ u: (i * 0.618) % 1, a: i % 3 === 0 ? (i % 2 ? Math.PI / 2 : -Math.PI / 2) : Math.PI / 2 + ((i * 0.377) % 1) * Math.PI, j: (((i * 0.713) % 1) - 0.5) * 0.02 }));
  const C = [new THREE.Color(0x2f7fd0), new THREE.Color(0xe8a13a), new THREE.Color(0xe0442a)];
  const tmp = new THREE.Color();
  const S = { ng: 0.9, np: 0.8, fuel: 0.7, slow: 0.25, run: 1 };
  const flow = (du) => {
    seeds.forEach((s, i) => {
      s.u = (s.u + du) % 1;
      const p = curve.getPoint(s.u);
      let a = s.a;
      // the two exhaust stubs gather the gas at the top and bottom
      if (s.u > 0.86) {
        const k = Math.min(1, (s.u - 0.86) / 0.06);
        a += ((Math.sin(a) >= 0 ? Math.PI / 2 : Math.PI * 1.5) - (a < 0 ? a + 2 * Math.PI : a)) * k + (a < 0 ? 2 * Math.PI * k : 0);
      }
      const r = p.y + s.j;
      pos[i * 3] = p.x + s.j * 0.4;
      pos[i * 3 + 1] = r * Math.sin(a);
      pos[i * 3 + 2] = r * Math.cos(a) + (s.u > 0.88 ? -0.05 : 0);
      const h = smoothTable(HEAT, s.u);
      h < 0.5 ? tmp.copy(C[0]).lerp(C[1], h * 2) : tmp.copy(C[1]).lerp(C[2], h * 2 - 1);
      col.set([tmp.r, tmp.g, tmp.b], i * 3);
    });
    geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = true;
  };
  flow(0);
  return {
    root,
    registry: reg,
    state: S,
    views: {
      overview: { target: [-0.78, 0, 0], dir: [0.18, 0.3, 1], dist: 4.4 },
      turbines: { target: [-0.92, 0.05, 0], dir: [0.15, 0.25, 1], dist: 1.5 },
      gearbox: { target: [-0.2, 0, 0], dir: [0.45, 0.3, 1], dist: 1.6 },
      compressor: { target: [-1.35, 0, 0], dir: [-0.2, 0.25, 1], dist: 1.6 },
    },
    apply() {},
    spin(dt) {
      const k = S.slow * dt * 10;
      ng.rotation.x += k * S.ng * 2.2;
      np.rotation.x += k * S.np * 1.8;
      g1.rotation.x += (k * S.np * 1.8) / 4.7;
      prop.rotation.x += (k * S.np * 1.8) / 15;
      planets.forEach((p) => (p.rotation.x -= k * S.np * 0.9));
      flow(dt * 0.12 * S.ng);
      flames.forEach((f, i) => {
        const q = S.fuel * (0.8 + 0.25 * Math.sin(performance.now() / 60 + i * 2.1));
        f.scale.set(0.8 + 0.3 * q, 0.5 + q, 0.8 + 0.3 * q);
        f.material.opacity = 0.75 * Math.min(1, S.fuel * 1.3);
      });
    },
  };
}
