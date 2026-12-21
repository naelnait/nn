// Modèles 3D génériques par type d'équipement. Chaque constructeur renvoie { group, anim(k) } ; k ∈ [0,1] (fermé → ouvert, arrêt → marche).
import * as THREE from "three";
import { LANG } from "./i18n.js";
import { CUT } from "./cutaway.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const cache = new Map();
export function compMat(color, variant = "body") {
  const key = color + variant;
  if (!cache.has(key)) {
    const c = new THREE.Color(color);
    const base = { body: c.clone().lerp(new THREE.Color(0x9aa1aa), 0.35), dark: c.clone().multiplyScalar(0.45), lit: c.clone(), metal: new THREE.Color(0xb7bec7) }[variant];
    cache.set(key, new THREE.MeshStandardMaterial({ color: base, emissive: base.clone().multiplyScalar(variant === "lit" ? 0.7 : 0.25), roughness: 0.38, metalness: variant === "metal" ? 0.8 : 0.35, side: THREE.DoubleSide }));
  }
  return cache.get(key);
}
const cyl = (r1, r2, h, m, open = false, seg = 24) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg, 1, open), m);
const boxm = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
const along = (o, axis = "x") => {
  if (axis === "x") o.rotation.z = Math.PI / 2;
  if (axis === "z") o.rotation.x = Math.PI / 2;
  return o;
};
const flange = (x, r, m) => {
  const f = new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.22, 8, 24), m);
  f.rotation.y = Math.PI / 2;
  f.position.x = x;
  return f;
};

const KINDS = {
  // vanne papillon motorisée ou pneumatique (régulation / coupure de débit d'air ou de carburant)
  butterfly(c) {
    const g = new THREE.Group();
    const body = along(cyl(0.16, 0.16, 0.36, compMat(c, "body"), true));
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.025, 24), compMat(c, "lit"));
    disc.rotation.z = Math.PI / 2;
    const shaft = cyl(0.02, 0.02, 0.42, compMat(c, "metal"));
    const act = boxm(0.22, 0.2, 0.2, compMat(c, "dark"));
    act.position.y = 0.3;
    const stem = cyl(0.035, 0.035, 0.12, compMat(c, "metal"));
    stem.position.y = 0.17;
    g.add(body, disc, shaft, act, stem, flange(0.18, 0.17, compMat(c, "metal")), flange(-0.18, 0.17, compMat(c, "metal")));
    return { group: g, anim: (k) => (disc.rotation.y = (k * Math.PI) / 2) };
  },
  // clapet anti-retour à battant
  check(c) {
    const g = new THREE.Group();
    g.add(along(cyl(0.13, 0.13, 0.34, compMat(c, "body"), true)), flange(0.17, 0.14, compMat(c, "metal")), flange(-0.17, 0.14, compMat(c, "metal")));
    const hinge = new THREE.Group();
    hinge.position.set(0, 0.12, 0);
    const flap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.02, 24), compMat(c, "lit"));
    flap.rotation.z = Math.PI / 2;
    flap.position.y = -0.12;
    hinge.add(flap);
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 12), compMat(c, "dark"));
    arrow.rotation.z = -Math.PI / 2;
    arrow.position.set(0, 0.17, 0);
    g.add(hinge, arrow);
    return { group: g, anim: (k) => (hinge.rotation.z = -k * 1.2) };
  },
  // clapet de surpression / régulateur à ressort (soupape)
  relief(c) {
    const g = new THREE.Group();
    g.add(along(cyl(0.1, 0.1, 0.3, compMat(c, "body"))));
    const bonnet = cyl(0.07, 0.09, 0.26, compMat(c, "body"), true);
    bonnet.position.y = 0.2;
    const spring = new THREE.Mesh(new THREE.TorusKnotGeometry(0.045, 0.01, 64, 6, 1, 8), compMat(c, "metal"));
    spring.scale.set(1, 3, 1);
    spring.position.y = 0.22;
    const poppet = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.07, 16), compMat(c, "lit"));
    poppet.rotation.x = Math.PI;
    poppet.position.y = 0.09;
    const cap = cyl(0.08, 0.08, 0.03, compMat(c, "dark"));
    cap.position.y = 0.34;
    g.add(bonnet, spring, poppet, cap);
    return {
      group: g,
      anim: (k) => {
        poppet.position.y = 0.09 + k * 0.05;
        spring.scale.y = 3 - k * 0.8;
      },
    };
  },
  // vanne à boisseau sphérique motorisée (coupure : carburant, hydraulique)
  ball(c) {
    const g = new THREE.Group();
    g.add(along(cyl(0.07, 0.07, 0.42, compMat(c, "metal"))));
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), compMat(c, "body")));
    const motor = cyl(0.08, 0.08, 0.2, compMat(c, "dark"));
    motor.position.y = 0.22;
    const ind = boxm(0.14, 0.03, 0.04, compMat(c, "lit"));
    ind.position.y = 0.34;
    g.add(motor, ind);
    return { group: g, anim: (k) => (ind.rotation.y = (k * Math.PI) / 2) };
  },
  // pompe (pistons axiaux, centrifuge immergée…)
  pump(c) {
    const g = new THREE.Group();
    const body = along(cyl(0.16, 0.16, 0.36, compMat(c, "body")));
    const motor = along(cyl(0.13, 0.13, 0.26, compMat(c, "dark")));
    motor.position.x = -0.31;
    const rotor = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const v = boxm(0.02, 0.13, 0.03, compMat(c, "lit"));
      v.position.y = 0.065;
      const arm = new THREE.Group();
      arm.rotation.x = (i / 6) * Math.PI * 2;
      arm.add(v);
      rotor.add(arm);
    }
    rotor.position.x = 0.19;
    const port = cyl(0.04, 0.04, 0.12, compMat(c, "metal"));
    port.position.set(0.05, 0.2, 0);
    g.add(body, motor, rotor, port);
    return { group: g, anim: (k, t) => (rotor.rotation.x = t * 14 * k) };
  },
  // ventilateur / turbomachine (machine à cycle à air, ventilateur de recirculation)
  fan(c) {
    const g = new THREE.Group();
    g.add(along(cyl(0.24, 0.24, 0.3, compMat(c, "body"), true)));
    const rotor = new THREE.Group();
    for (let i = 0; i < 9; i++) {
      const b = boxm(0.02, 0.2, 0.07, compMat(c, "lit"));
      b.position.y = 0.11;
      b.rotation.y = 0.5;
      const a = new THREE.Group();
      a.rotation.x = (i / 9) * Math.PI * 2;
      a.add(b);
      rotor.add(a);
    }
    rotor.add(along(cyl(0.05, 0.05, 0.12, compMat(c, "metal"))));
    g.add(rotor);
    return { group: g, anim: (k, t) => (rotor.rotation.x = t * 10 * k) };
  },
  // échangeur thermique à ailettes
  hx(c) {
    const g = new THREE.Group();
    g.add(boxm(0.5, 0.36, 0.08, compMat(c, "dark")));
    for (let i = -5; i <= 5; i++) {
      const f = boxm(0.012, 0.34, 0.3, compMat(c, "body"));
      f.position.x = i * 0.042;
      g.add(f);
    }
    const flow = boxm(0.5, 0.04, 0.04, compMat(c, "lit"));
    flow.position.y = 0.2;
    g.add(flow);
    return { group: g, anim: (k, t) => (flow.material = compMat(c, k > 0.5 && Math.sin(t * 6) > 0 ? "lit" : "body")) };
  },
  // filtre à cartouche avec indicateur de colmatage
  filter(c) {
    const g = new THREE.Group();
    const head = boxm(0.26, 0.1, 0.18, compMat(c, "dark"));
    head.position.y = 0.12;
    const bowl = cyl(0.09, 0.08, 0.26, compMat(c, "body"));
    bowl.position.y = -0.06;
    const pin = cyl(0.025, 0.025, 0.05, compMat(c, "lit"));
    pin.position.set(0.07, 0.18, 0);
    g.add(head, bowl, pin);
    return { group: g, anim: (k) => (pin.position.y = 0.18 + k * 0.04) };
  },
  // bouteille (extincteur, oxygène, accumulateur, réservoir)
  bottle(c) {
    const g = new THREE.Group();
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14), compMat(c, "body"));
    const neck = cyl(0.05, 0.05, 0.12, compMat(c, "metal"));
    neck.position.y = 0.22;
    const head = boxm(0.14, 0.07, 0.1, compMat(c, "dark"));
    head.position.y = 0.3;
    const gauge = cyl(0.04, 0.04, 0.02, compMat(c, "lit"));
    gauge.rotation.x = Math.PI / 2;
    gauge.position.set(0, 0.3, 0.06);
    g.add(b, neck, head, gauge);
    return { group: g, anim: (k) => b.scale.setScalar(1 - 0.05 * k) };
  },
  accumulator(c) {
    const g = new THREE.Group();
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.3, 6, 16), compMat(c, "body"));
    const piston = cyl(0.125, 0.125, 0.03, compMat(c, "lit"));
    const gauge = cyl(0.045, 0.045, 0.025, compMat(c, "dark"));
    gauge.position.y = 0.3;
    g.add(b, piston, gauge);
    return { group: g, anim: (k) => (piston.position.y = -0.1 + 0.2 * k) };
  },
  // calculateur en baie (LRU / module IMA)
  computer(c) {
    const g = new THREE.Group();
    const rack = boxm(0.42, 0.26, 0.36, compMat(c, "dark"));
    g.add(rack);
    const leds = [];
    for (let i = 0; i < 4; i++) {
      const l = boxm(0.06, 0.025, 0.01, compMat(c, "lit"));
      l.position.set(-0.13 + i * 0.085, 0.07, 0.185);
      leds.push(l);
      g.add(l);
      const s = boxm(0.38, 0.008, 0.01, compMat(c, "body"));
      s.position.set(0, -0.06 + i * 0.035, 0.185);
      g.add(s);
    }
    return { group: g, anim: (k, t) => leds.forEach((l, i) => (l.visible = k < 0.1 || Math.sin(t * 7 + i * 1.7) > -0.3)) };
  },
  // capteur / détecteur (pression, température, fumée, proximité)
  sensor(c) {
    const g = new THREE.Group();
    const body = cyl(0.05, 0.05, 0.16, compMat(c, "body"));
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), compMat(c, "lit"));
    tip.position.y = -0.1;
    const conn = cyl(0.035, 0.035, 0.08, compMat(c, "dark"));
    conn.position.y = 0.12;
    g.add(body, tip, conn);
    return { group: g, anim: (k, t) => tip.scale.setScalar(1 + 0.3 * k * (0.5 + 0.5 * Math.sin(t * 5))) };
  },
  // boucle de détection (feu, surchauffe)
  loop(c) {
    const g = new THREE.Group();
    const a = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.02, 6, 48), compMat(c, "lit"));
    const b = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.02, 6, 48), compMat(c, "body"));
    a.rotation.y = b.rotation.y = Math.PI / 2;
    g.add(a, b);
    return { group: g, anim: (k, t) => (a.material = compMat(c, k > 0.5 && Math.sin(t * 8) > 0 ? "lit" : "body")) };
  },
  // vérin / servocommande
  actuator(c) {
    const g = new THREE.Group();
    const barrel = along(cyl(0.08, 0.08, 0.5, compMat(c, "body")));
    const rod = along(cyl(0.035, 0.035, 0.45, compMat(c, "metal")));
    rod.position.x = 0.3;
    const eye = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.015, 8, 16), compMat(c, "lit"));
    eye.position.x = 0.52;
    const valve = boxm(0.16, 0.1, 0.12, compMat(c, "dark"));
    valve.position.set(-0.05, 0.11, 0);
    g.add(barrel, rod, eye, valve);
    return {
      group: g,
      anim: (k) => {
        rod.position.x = 0.15 + k * 0.25;
        eye.position.x = 0.37 + k * 0.25;
      },
    };
  },
  // vérin à vis (THS, volets)
  screwjack(c) {
    const g = new THREE.Group();
    const gb = boxm(0.3, 0.3, 0.3, compMat(c, "dark"));
    const screw = cyl(0.05, 0.05, 1.0, compMat(c, "metal"));
    screw.position.y = 0.6;
    const nut = cyl(0.1, 0.1, 0.1, compMat(c, "lit"));
    nut.position.y = 0.5;
    const m1 = along(cyl(0.08, 0.08, 0.2, compMat(c, "body")));
    m1.position.set(0.25, 0, 0.08);
    const m2 = m1.clone();
    m2.position.z = -0.08;
    g.add(gb, screw, nut, m1, m2);
    return {
      group: g,
      anim: (k, t) => {
        nut.position.y = 0.3 + 0.55 * k;
        screw.rotation.y = t * 6;
      },
    };
  },
  // générateur / démarreur
  generator(c) {
    const g = new THREE.Group();
    g.add(along(cyl(0.18, 0.18, 0.34, compMat(c, "body"))));
    for (let i = -3; i <= 3; i++) {
      const f = along(cyl(0.2, 0.2, 0.012, compMat(c, "dark")));
      f.position.x = i * 0.045;
      g.add(f);
    }
    const shaft = new THREE.Group();
    const s = along(cyl(0.04, 0.04, 0.1, compMat(c, "metal")));
    const key = boxm(0.02, 0.06, 0.02, compMat(c, "lit"));
    key.position.y = 0.04;
    shaft.add(s, key);
    shaft.position.x = 0.22;
    g.add(shaft);
    return { group: g, anim: (k, t) => (shaft.rotation.x = t * 15 * k) };
  },
  // sonde aérodynamique coudée (Pitot, TAT)
  probe(c) {
    const g = new THREE.Group();
    const strut = cyl(0.03, 0.05, 0.22, compMat(c, "body"));
    strut.position.y = 0.11;
    const head = along(cyl(0.02, 0.025, 0.22, compMat(c, "lit")));
    head.position.set(0.07, 0.22, 0);
    const base = cyl(0.08, 0.08, 0.02, compMat(c, "dark"));
    g.add(strut, head, base);
    return { group: g, anim: (k) => (head.material = compMat(c, k > 0.5 ? "lit" : "body")) };
  },
  // girouette d'incidence
  vane(c) {
    const g = new THREE.Group();
    const base = cyl(0.08, 0.08, 0.02, compMat(c, "dark"));
    const hub = new THREE.Group();
    const blade = boxm(0.18, 0.12, 0.015, compMat(c, "lit"));
    blade.position.set(-0.08, 0.08, 0);
    hub.add(blade);
    g.add(base, hub);
    return { group: g, anim: (k, t) => (hub.rotation.z = 0.25 * Math.sin(t * 1.5) * k) };
  },
  antenna(c) {
    const g = new THREE.Group();
    const blade = boxm(0.4, 0.35, 0.04, compMat(c, "body"));
    blade.position.y = 0.17;
    blade.rotation.z = 0.25;
    const base = boxm(0.48, 0.03, 0.14, compMat(c, "dark"));
    const wave = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.008, 6, 32, Math.PI), compMat(c, "lit"));
    wave.position.y = 0.2;
    g.add(blade, base, wave);
    return {
      group: g,
      anim: (k, t) => {
        const p = (t * 0.8) % 1;
        wave.scale.setScalar(0.5 + p * 1.5 * k);
        wave.visible = k > 0.05;
      },
    };
  },
  patch(c) {
    const g = new THREE.Group();
    g.add(boxm(0.5, 0.05, 0.32, compMat(c, "body")));
    const dot = boxm(0.12, 0.03, 0.12, compMat(c, "lit"));
    dot.position.y = 0.03;
    g.add(dot);
    return { group: g, anim: (k, t) => (dot.visible = k < 0.1 || Math.sin(t * 6) > 0) };
  },
  light(c) {
    const g = new THREE.Group();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), compMat(c, "lit"));
    const base = cyl(0.12, 0.12, 0.03, compMat(c, "dark"));
    g.add(dome, base);
    return { group: g, anim: (k, t) => (dome.visible = k < 0.1 || Math.sin(t * 8) > -0.2) };
  },
  // feu de position (navigation) : carénage profilé et glace colorée (rouge à gauche, vert à droite, blanc en queue)
  navlight(c, x = {}) {
    const z = x.pos?.[2] ?? 0;
    const lensC = z > 0.05 ? 0x2bff6a : z < -0.05 ? 0xff3030 : 0xffffff;
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 12), compMat(c, "body"));
    body.scale.set(1.7, 0.55, 0.8);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), new THREE.MeshBasicMaterial({ color: lensC }));
    lens.position.set(0.12, 0.05, 0);
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), new THREE.MeshBasicMaterial({ color: lensC, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.copy(lens.position);
    glow.visible = false;
    g.add(body, lens, glow);
    // feu fixe : il reste allumé, le halo signale qu'il est sous tension
    return { group: g, anim: (k) => (glow.visible = k > 0.5) };
  },
  // feu à éclats : double éclat blanc (strobe) ou éclat rouge (anticollision)
  flash(c, x = {}) {
    const red = x.lens === "red";
    const lensC = red ? 0xff2424 : 0xffffff;
    const g = new THREE.Group();
    const base = cyl(0.2, 0.22, 0.05, compMat(c, "dark"));
    const off = new THREE.MeshStandardMaterial({ color: red ? 0x6a1414 : 0x8a9099, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.85 });
    const on = new THREE.MeshBasicMaterial({ color: lensC });
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), off);
    lens.position.y = 0.025;
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), new THREE.MeshBasicMaterial({ color: lensC, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.y = 0.1;
    glow.visible = false;
    g.add(base, lens, glow);
    return {
      group: g,
      anim: (k, t) => {
        const ph = t % (red ? 1.0 : 1.2);
        const lit = k > 0.5 && (red ? ph < 0.15 : ph < 0.06 || (ph > 0.14 && ph < 0.2));
        lens.material = lit ? on : off;
        glow.visible = lit;
      },
    };
  },
  // projecteur (atterrissage, roulage, virage, logo, inspection) : boîtier, glace et faisceau vers +x
  projector(c) {
    const g = new THREE.Group();
    const body = along(cyl(0.16, 0.13, 0.3, compMat(c, "dark")));
    const lensOff = new THREE.MeshStandardMaterial({ color: 0xbfc6cf, roughness: 0.1, metalness: 0.3 });
    const lensOn = new THREE.MeshBasicMaterial({ color: 0xfff3c4 });
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.15, 24), lensOff);
    lens.rotation.y = Math.PI / 2;
    lens.position.x = 0.151;
    const beamGeo = new THREE.ConeGeometry(0.55, 1.8, 24, 1, true);
    beamGeo.translate(0, -0.9, 0);
    const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: 0xfff1b8, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    beam.rotation.z = Math.PI / 2; // pointe vers la glace, s'ouvre vers +x
    beam.position.x = 0.16;
    beam.visible = false;
    g.add(body, lens, beam);
    return {
      group: g,
      anim: (k) => {
        lens.material = k > 0.5 ? lensOn : lensOff;
        beam.visible = k > 0.5;
      },
    };
  },
  // moteur électrique / unité de commande (PCU des volets et becs)
  motor(c) {
    const g = new THREE.Group();
    g.add(boxm(0.4, 0.3, 0.3, compMat(c, "dark")));
    const shafts = [];
    for (const s of [1, -1]) {
      const sh = along(cyl(0.035, 0.035, 0.5, compMat(c, "metal")), "z");
      sh.position.z = s * 0.4;
      const mark = boxm(0.02, 0.07, 0.02, compMat(c, "lit"));
      mark.position.y = 0.04;
      const holder = new THREE.Group();
      holder.position.z = s * 0.55;
      holder.add(mark);
      shafts.push(holder);
      g.add(sh, holder);
    }
    const m1 = along(cyl(0.11, 0.11, 0.22, compMat(c, "body")));
    m1.position.set(0, 0.2, 0);
    g.add(m1);
    return { group: g, anim: (k, t) => shafts.forEach((h) => (h.rotation.z = t * 8 * k)) };
  },
  // allumeur / bougie
  igniter(c) {
    const g = new THREE.Group();
    const body = cyl(0.03, 0.03, 0.2, compMat(c, "metal"));
    const spark = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), compMat(c, "lit"));
    spark.position.y = -0.12;
    const box = boxm(0.16, 0.1, 0.1, compMat(c, "dark"));
    box.position.y = 0.16;
    g.add(body, spark, box);
    return { group: g, anim: (k, t) => (spark.visible = k > 0.1 && Math.sin(t * 20) > 0.3) };
  },
  // masque / équipement cabine
  mask(c) {
    const g = new THREE.Group();
    const box = boxm(0.4, 0.08, 0.2, compMat(c, "dark"));
    const cup = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), compMat(c, "lit"));
    cup.rotation.x = Math.PI;
    const hose = cyl(0.008, 0.008, 0.3, compMat(c, "body"));
    g.add(box, cup, hose);
    return {
      group: g,
      anim: (k) => {
        cup.position.y = -0.05 - 0.35 * k;
        hose.position.y = -0.03 - 0.17 * k;
        hose.scale.y = 0.2 + k;
      },
    };
  },
};

// extra : données propres à l'instance (pos : position dans le repère avion, lens : couleur de glace,
// layer et id : choix de la variante du modèle en coupe). Les modèles en coupe (cutaway.js) ont la priorité.
//
// Deux niveaux de détail : le modèle simple (KINDS) sert en vue lointaine ; le modèle en coupe n'est
// construit qu'à la première demande (detail(true)), puis affiché quand on s'approche.
// diagonale de la boîte des pièces pleines, dans le repère propre de l'objet (faisceaux, halos et particules exclus)
const solidDiag = (root) => {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert();
  const out = new THREE.Box3();
  const b = new THREE.Box3();
  const m = new THREE.Matrix4();
  root.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.userData.fx || !o.visible) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    out.union(b.copy(o.geometry.boundingBox).applyMatrix4(m.multiplyMatrices(inv, o.matrixWorld)));
  });
  return out.isEmpty() ? 0 : out.getSize(new THREE.Vector3()).length();
};
export function buildComponent(kind, color, extra = {}) {
  const lo = (KINDS[kind] ?? KINDS.sensor)(color, extra);
  const make = CUT[kind] ?? CUT.sensor;
  const group = new THREE.Group();
  group.add(lo.group);
  let hi = null;
  let on = false;
  return {
    group,
    get hiGroup() {
      return hi?.group ?? null;
    },
    get detailed() {
      return on;
    },
    detail(want) {
      if (want && !hi) {
        hi = make(color, extra);
        // same footprint as the simple model it replaces, so it fits where that one was placed
        const dl = solidDiag(lo.group);
        const dh = solidDiag(hi.group);
        if (dl > 0 && dh > 0) hi.group.scale.setScalar(Math.min(2.5, Math.max(0.4, dl / dh)));
        const sys = lo.group.userData.sys;
        if (sys) hi.group.traverse((m) => (m.userData.sys = sys));
        group.add(hi.group);
      }
      on = !!want && !!hi;
      if (hi) hi.group.visible = on;
      lo.group.visible = !on;
    },
    anim(k, t) {
      (on ? hi : lo).anim(k, t);
    },
  };
}
const KIND_FR = {
  butterfly: "Vanne papillon",
  check: "Clapet anti-retour",
  relief: "Clapet / soupape à ressort",
  ball: "Vanne de coupure motorisée",
  pump: "Pompe",
  fan: "Turbomachine / ventilateur",
  hx: "Échangeur thermique",
  filter: "Filtre",
  bottle: "Bouteille sous pression",
  accumulator: "Accumulateur",
  computer: "Calculateur",
  sensor: "Capteur / détecteur",
  loop: "Boucle de détection",
  actuator: "Vérin / servocommande",
  screwjack: "Vérin à vis",
  generator: "Machine électrique tournante",
  probe: "Sonde aérodynamique",
  vane: "Girouette",
  antenna: "Antenne",
  patch: "Antenne plate",
  light: "Feu",
  navlight: "Feu de position",
  flash: "Feu à éclats",
  projector: "Projecteur",
  motor: "Unité motrice",
  igniter: "Allumeur",
  mask: "Équipement d'oxygène",
};
const KIND_EN = {
  butterfly: "Butterfly valve",
  check: "Check valve",
  relief: "Spring-loaded relief valve",
  ball: "Motorised shutoff valve",
  pump: "Pump",
  fan: "Turbomachine / fan",
  hx: "Heat exchanger",
  filter: "Filter",
  bottle: "Pressure bottle",
  accumulator: "Accumulator",
  computer: "Computer",
  sensor: "Sensor / detector",
  loop: "Detection loop",
  actuator: "Actuator / servo-control",
  screwjack: "Screw jack",
  generator: "Rotating electrical machine",
  probe: "Air data probe",
  vane: "Vane",
  antenna: "Antenna",
  patch: "Flat (patch) antenna",
  light: "Light",
  navlight: "Position light",
  flash: "Flashing light",
  projector: "Floodlight / spotlight",
  motor: "Drive unit",
  igniter: "Igniter",
  mask: "Oxygen equipment",
};
export const KIND_LABELS = LANG === "fr" ? KIND_FR : KIND_EN;
// equipment whose model is not the generic one of its kind
const ID_LABELS = {
  brakes: ["Frein multidisque carbone", "Carbon multi-disc brake"],
  "mlg-shock": ["Amortisseur oléopneumatique", "Oleo-pneumatic shock absorber"],
  "nlg-shock": ["Amortisseur oléopneumatique", "Oleo-pneumatic shock absorber"],
  piccolo: ["Tube piccolo (antigivrage)", "Piccolo tube (anti-ice)"],
  eha: ["Actionneur électro-hydrostatique", "Electro-hydrostatic actuator"],
};
export const kindLabel = (c) => ID_LABELS[c.id]?.[LANG === "fr" ? 0 : 1] ?? KIND_LABELS[c.kind] ?? c.kind;
