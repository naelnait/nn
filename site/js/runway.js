// Piste amovible : décor de piste aux marquages OACI, schéma des distances déclarées
// et scénarios animés (décollage V1/VR/V2, atterrissage) avec l'avion qui roule, cabre et vole.
import * as THREE from "three";
import { t as T } from "./i18n.js";
import { DIM } from "./a350.js";
import { canvas, countryMap, rng, texture } from "./tex.js";

const KT = 0.5144; // m/s par nœud
const FT = 0.3048;

// ---------------------------------------------------------------- géométrie de la piste (repère monde, axe = x)
// L'avion au point d'arrêt (rig au repos) a son essieu arrière en x = PIVOT.x ≈ -2,2.
export const RWY = {
  start: -60, // début de la piste 09 (début de TORA / ASDA / TODA)
  length: 3000,
  width: 45,
  displaced: 300, // seuil décalé : LDA = longueur − seuil décalé
  stopway: 200,
  clearway: 400,
  clearwayWidth: 150,
};
RWY.end = RWY.start + RWY.length;
RWY.threshold = RWY.start + RWY.displaced;
export const DECLARED = {
  TORA: RWY.length,
  ASDA: RWY.length + RWY.stopway,
  TODA: RWY.length + RWY.clearway,
  LDA: RWY.length - RWY.displaced,
};

// ---------------------------------------------------------------- aides
const Y = DIM.ground;
function flat(w, l, mat, x, z, y = 0.05) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(l, w), mat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, Y + y, z);
  m.receiveShadow = true;
  return m;
}
function canvasTex(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
// Étiquette toujours face caméra, hauteur en mètres
export function label(text, { color = "#5b6470", h = 6, sub = "" } = {}) {
  const lines = sub ? [text, sub] : [text];
  const fs = 56;
  const font = (i) => `${i ? 400 : 700} ${i ? fs * 0.7 : fs}px "B612", "Segoe UI", Arial, sans-serif`;
  const [, m] = canvas(8, 8);
  const tw = Math.max(...lines.map((l, i) => ((m.font = font(i)), m.measureText(l).width)));
  const W = Math.ceil(tw + 62);
  const H = Math.ceil(fs * (sub ? 1.95 : 1.35) + 20);
  const [c, g] = canvas(W, H);
  g.beginPath();
  g.roundRect(0, 0, W, H, 8);
  g.clip();
  g.fillStyle = "#fff";
  g.fillRect(0, 0, W, H);
  g.fillStyle = color;
  g.fillRect(0, 0, 12, H);
  g.textBaseline = "middle";
  g.fillStyle = "#16191d";
  g.font = font(0);
  g.fillText(lines[0], 34, sub ? H * 0.34 : H / 2);
  if (sub) {
    g.fillStyle = "#4a525c";
    g.font = font(1);
    g.fillText(lines[1], 34, H * 0.75);
  }
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture(c), depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
  sp.scale.set((h * W) / H, h, 1);
  sp.center.set(0, 0);
  sp.userData.text = true;
  sp.renderOrder = 30;
  return sp;
}

// ---------------------------------------------------------------- décor de piste
function buildRunwayScene() {
  const g = new THREE.Group();
  g.name = "runway";
  const white = new THREE.MeshStandardMaterial({ color: 0xe4e6e5, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xe0b12a, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 });

  const R = rng(29);
  const xm = RWY.start + RWY.length / 2;
  const tile = (size, rx, ry, draw) => {
    const [c, k] = canvas(size, size);
    draw(k, size);
    const t = texture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.anisotropy = 16;
    return t;
  };
  const speckle = (k, n, S, f) => {
    for (let i = 0; i < n; i++) {
      k.fillStyle = f(R());
      k.fillRect(R() * S, R() * S, 1 + R() * 2, 1 + R() * 3);
    }
  };
  // campagne autour de l'aérodrome
  const land = countryMap(1024);
  land.repeat.set(9, 9);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(11000, 72), new THREE.MeshStandardMaterial({ map: land, roughness: 1, envMapIntensity: 0.35 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(xm, Y - 0.9, 0);
  g.add(ground);
  // plateforme : herbe tondue en bandes parallèles à la piste
  const lawn = (stripes) => (k, S) => {
    k.fillStyle = "#73834f";
    k.fillRect(0, 0, S, S);
    if (stripes)
      for (let i = 0; i < 4; i++) {
        k.fillStyle = i % 2 ? "rgba(255,250,200,.075)" : "rgba(30,44,20,.085)";
        k.fillRect(0, (i * S) / 4, S, S / 4);
      }
    speckle(k, 26000, S, (v) => `rgba(${v < 0.5 ? "58,72,38" : "150,160,104"},${0.1 + R() * 0.16})`);
    for (let i = 0; i < 26; i++) {
      const [x, y, r] = [R() * S, R() * S, 30 + R() * 90];
      const gr = k.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, R() < 0.5 ? "rgba(160,150,96,.16)" : "rgba(54,72,36,.16)");
      gr.addColorStop(1, "rgba(0,0,0,0)");
      k.fillStyle = gr;
      k.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
  };
  const grass = (w, l, z, y, stripes) => {
    const m = new THREE.MeshStandardMaterial({ map: tile(512, l / 56, w / 56, lawn(stripes)), roughness: 1, envMapIntensity: 0.35 });
    g.add(flat(w, l, m, xm, z, y));
  };
  grass(1150, RWY.length + 1500, -180, -0.4, false);
  grass(300, RWY.length + 520, 0, -0.2, true);
  // piste, bretelles et voie de circulation
  const bitumen = (k, S) => {
    k.fillStyle = "#54575a";
    k.fillRect(0, 0, S, S);
    speckle(k, 30000, S, (v) => `rgba(${v < 0.55 ? "34,36,38" : "150,152,152"},${0.08 + R() * 0.2})`);
    k.strokeStyle = "rgba(24,25,27,.35)";
    k.lineWidth = 1.5;
    for (const y of [0, S / 2]) {
      k.beginPath();
      k.moveTo(0, y + 1);
      k.lineTo(S, y + 1);
      k.stroke();
    }
    for (let i = 0; i < 5; i++) {
      k.fillStyle = `rgba(${R() < 0.5 ? "30,31,33" : "110,112,112"},${0.05 + R() * 0.08})`;
      k.fillRect(R() * S, R() * S, 60 + R() * 200, 20 + R() * 60);
    }
  };
  const asphaltMat = (l, w, color = 0xffffff) => new THREE.MeshStandardMaterial({ map: tile(512, l / 22.5, w / 22.5, bitumen), color, roughness: 0.88, envMapIntensity: 0.5 });
  g.add(flat(RWY.width + 15, RWY.length + 120, asphaltMat(RWY.length, 60, 0xc2c4c4), xm, 0, -0.02));
  g.add(flat(RWY.width, RWY.length, asphaltMat(RWY.length, RWY.width), xm, 0, 0));
  const TWY = -190;
  g.add(flat(25, RWY.length + 60, asphaltMat(RWY.length, 25, 0xd8d6d0), xm, TWY, 0));
  g.add(flat(0.3, RWY.length + 40, yellow, xm, TWY));
  for (const x of [RWY.start + 14, RWY.start + 900, xm, RWY.end - 900, RWY.end - 14]) {
    g.add(flat(-TWY - 24, 25, asphaltMat(25, 160, 0xd8d6d0), x, TWY / 2 - 12, -0.01));
    g.add(flat(-TWY - 34, 0.3, yellow, x, TWY / 2 - 12));
    // point d'attente : deux traits pleins, deux traits discontinus
    for (const [i, z] of [-92, -91, -90, -89].entries()) {
      if (i < 2) g.add(flat(0.3, 23, yellow, x, z));
      else for (let q = -10; q <= 10; q += 2.5) g.add(flat(0.3, 1.2, yellow, x + q, z));
    }
  }
  // traces de gomme dans les zones de toucher : deux faisceaux de part et d'autre de l'axe
  const rubberTex = (() => {
    const [c, k] = canvas(1024, 256);
    for (let i = 0; i < 420; i++) {
      const side = R() < 0.5 ? 84 : 172;
      const y = side + (R() + R() + R() - 1.5) * 44;
      const x = (R() + R()) * 420;
      const len = 60 + R() * 260;
      const gr = k.createLinearGradient(x, 0, x + len, 0);
      gr.addColorStop(0, "rgba(20,21,23,0)");
      gr.addColorStop(0.15, `rgba(20,21,23,${0.1 + R() * 0.16})`);
      gr.addColorStop(1, "rgba(20,21,23,0)");
      k.fillStyle = gr;
      k.fillRect(x, y, len, 1.5 + R() * 3);
    }
    return texture(c);
  })();
  const rubber = new THREE.MeshStandardMaterial({ map: rubberTex, roughness: 0.95, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
  g.add(flat(26, 760, rubber, RWY.threshold + 560, 0, 0.055));
  const far = flat(26, 760, rubber, RWY.end - 560, 0, 0.055);
  far.rotation.z = Math.PI;
  g.add(far);
  // arbres : bosquets hors de la bande, plus denses au loin
  const crown = new THREE.IcosahedronGeometry(1, 1);
  {
    const q = crown.attributes.position;
    for (let i = 0; i < q.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(q, i);
      const f = 1 + 0.16 * Math.sin(v.x * 9 + v.y * 7) * Math.cos(v.z * 8);
      q.setXYZ(i, v.x * f, v.y * f, v.z * f);
    }
    crown.computeVertexNormals();
  }
  const N = 1400;
  const trees = new THREE.InstancedMesh(crown, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, envMapIntensity: 0.3 }), N);
  const mm = new THREE.Matrix4();
  const tint = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const cl = Math.floor(i / 14);
    const C = rng(1000 + cl);
    const side = C() < 0.45 ? 1 : -1;
    const cx = RWY.start - 1500 + C() * (RWY.length + 3000);
    const cz = side > 0 ? 430 + C() ** 2 * 1700 : -790 - C() ** 2 * 1700;
    const h = 8 + R() * 9;
    const w = h * (0.42 + R() * 0.2);
    mm.compose(new THREE.Vector3(cx + (R() - 0.5) * 230, Y + h * 0.48, cz + (R() - 0.5) * 60), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), R() * 6), new THREE.Vector3(w, h * 0.55, w));
    trees.setMatrixAt(i, mm);
    trees.setColorAt(i, tint.setHSL(0.25 + R() * 0.05, 0.2 + R() * 0.12, 0.2 + R() * 0.1));
  }
  g.add(trees);
  // aérogare, hangars et tour de contrôle, de l'autre côté de la voie de circulation
  const wall = new THREE.MeshStandardMaterial({ color: 0xd9dcdd, roughness: 0.8 });
  const roof = new THREE.MeshStandardMaterial({ color: 0x8b949b, roughness: 0.7, metalness: 0.2 });
  const pane = new THREE.MeshStandardMaterial({ color: 0x31424f, roughness: 0.2, metalness: 0.4 });
  const block = (x, z, w, h, d, m = wall, y = 0) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    o.position.set(x, Y + y + h / 2, z);
    g.add(o);
  };
  g.add(flat(230, 1250, asphaltMat(1250, 230, 0xe2e1db), RWY.start + 1250, -330, -0.02));
  for (const [x, w] of [[760, 110], [890, 110], [1700, 130]]) {
    block(RWY.start + x, -500, w, 19, 80);
    block(RWY.start + x, -500, w + 3, 2.4, 83, roof, 19);
    block(RWY.start + x, -459.6, w * 0.82, 14, 0.8, new THREE.MeshStandardMaterial({ color: 0xaab3b9, roughness: 0.7 }));
  }
  block(RWY.start + 1290, -500, 420, 13, 52);
  block(RWY.start + 1290, -473.4, 410, 7, 1, pane, 3);
  block(RWY.start + 1290, -498, 432, 1.8, 62, roof, 13);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 4.6, 42, 20), wall);
  shaft.position.set(RWY.start + 1560, Y + 21, -520);
  const cab = new THREE.Mesh(new THREE.CylinderGeometry(8.4, 6, 6.5, 12), pane);
  cab.position.set(RWY.start + 1560, Y + 45, -520);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(8.9, 8.9, 1.2, 12), roof);
  cap.position.set(RWY.start + 1560, Y + 49, -520);
  g.add(shaft, cab, cap);

  // bords et axe
  for (const z of [-RWY.width / 2 + 0.6, RWY.width / 2 - 0.6]) g.add(flat(0.9, RWY.length, white, RWY.start + RWY.length / 2, z));
  const dash = new THREE.PlaneGeometry(30, 0.9);
  dash.rotateX(-Math.PI / 2);
  const n = Math.floor((RWY.length - 2 * 120) / 50);
  const dashes = new THREE.InstancedMesh(dash, white, n);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < n; i++) dashes.setMatrixAt(i, m4.makeTranslation(RWY.start + 120 + i * 50 + 15, Y + 0.05, 0));
  dashes.receiveShadow = true;
  g.add(dashes);

  // marques de seuil (12 barres), indicatif, zone de toucher, point de visée — pour chaque sens
  const designator = (txt) =>
    canvasTex(256, 512, (c, w, h) => {
      c.fillStyle = "rgba(0,0,0,0)";
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#eceff2";
      c.font = '700 300px "B612", Arial, sans-serif';
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.save();
      c.translate(w / 2, h / 2);
      c.scale(0.7, 1.6);
      c.fillText(txt, 0, 0);
      c.restore();
    });
  const ends = [
    { x0: RWY.threshold, dir: 1, txt: "09" },
    { x0: RWY.end, dir: -1, txt: "27" },
  ];
  for (const { x0, dir, txt } of ends) {
    for (let i = 0; i < 12; i++) {
      const z = (i < 6 ? -1 : 1) * (2.4 + (i % 6) * 3.4);
      g.add(flat(1.8, 30, white, x0 + dir * 21, z));
    }
    const d = new THREE.Mesh(new THREE.PlaneGeometry(9, 22), new THREE.MeshStandardMaterial({ map: designator(txt), transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }));
    d.rotation.x = -Math.PI / 2;
    d.rotation.z = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
    d.position.set(x0 + dir * 60, Y + 0.05, 0);
    g.add(d);
    // point de visée (400 m) et zone de toucher (150 m à 900 m)
    for (const z of [-6.5, 6.5]) g.add(flat(10, 50, white, x0 + dir * 425, z));
    for (const at of [150, 300, 600, 750, 900])
      for (const z of [-6.5, 6.5]) {
        const k = at < 300 ? 3 : at < 750 ? 2 : 1;
        for (let j = 0; j < k; j++) g.add(flat(1.8, 22.5, white, x0 + dir * (at + 11), z + Math.sign(z) * j * 3.2));
      }
  }
  // seuil décalé : barre transversale et flèches
  g.add(flat(RWY.width - 4, 3, white, RWY.threshold - 1.5, 0));
  for (let i = 0; i < 4; i++) {
    const x = RWY.start + 40 + i * 65;
    g.add(flat(0.9, 30, white, x, 0));
    const head = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0, 2.2), new THREE.Vector2(8, 0), new THREE.Vector2(0, -2.2)])), white);
    head.rotation.x = -Math.PI / 2;
    head.position.set(x + 15, Y + 0.05, 0);
    g.add(head);
  }
  // prolongement d'arrêt (stopway) : chevrons jaunes
  g.add(flat(RWY.width, RWY.stopway, asphaltMat(RWY.stopway, RWY.width, 0xb4b6b6), RWY.end + RWY.stopway / 2, 0, 0));
  for (let i = 0; i < 4; i++) {
    const x = RWY.end + 25 + i * 45;
    for (const s of [1, -1]) {
      const bar = flat(1.8, 30, yellow, x + 10, s * 9);
      bar.rotation.z = s * 0.72;
      g.add(bar);
    }
  }
  // prolongement dégagé (clearway) : zone matérialisée en tirets
  const cw = new THREE.Group();
  const cwMat = new THREE.MeshBasicMaterial({ color: 0x1c8a5a, transparent: true, opacity: 0.85 });
  const x1 = RWY.end;
  const x2 = RWY.end + RWY.clearway;
  const hw = RWY.clearwayWidth / 2;
  for (let x = x1; x < x2; x += 20) for (const z of [-hw, hw]) cw.add(flat(1.2, 12, cwMat, x + 6, z, 0.1));
  for (let z = -hw; z < hw; z += 20) cw.add(flat(12, 1.2, cwMat, x2, z + 6, 0.1));
  g.add(cw);
  // feux de bord (petits plots)
  const lamp = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.25, 0.25, 0.4, 8), new THREE.MeshStandardMaterial({ color: 0xfff2c8, emissive: 0xffe9a8, emissiveIntensity: 0.6 }), 2 * Math.ceil(RWY.length / 60));
  let k = 0;
  for (let x = RWY.start; x <= RWY.end; x += 60) for (const z of [-RWY.width / 2 - 1.5, RWY.width / 2 + 1.5]) lamp.setMatrixAt(k++, m4.makeTranslation(x, Y + 0.2, z));
  lamp.count = k;
  g.add(lamp);
  // manche à air et bâtiment de tour lointain (repères d'échelle)
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 6, 8), new THREE.MeshStandardMaterial({ color: 0xdddddd }));
  pole.position.set(RWY.threshold + 300, Y + 3, -110);
  g.add(pole);
  const sock = new THREE.Mesh(new THREE.ConeGeometry(0.6, 4, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0xff6a1a, side: THREE.DoubleSide }));
  sock.rotation.z = Math.PI / 2;
  sock.position.set(RWY.threshold + 302, Y + 5.6, -110);
  g.add(sock);
  // PAPI à gauche de la piste 09, réglé sur 3° : deux blanches, deux rouges
  for (let i = 0; i < 4; i++) {
    const z = -(RWY.width / 2 + 15 + i * 9);
    block(RWY.threshold + 420, z, 1.4, 0.7, 1.8, new THREE.MeshStandardMaterial({ color: 0xd8882a, roughness: 0.6 }), 0.3);
    const eye = new THREE.Mesh(new THREE.CircleGeometry(0.62, 16), new THREE.MeshBasicMaterial({ color: i < 2 ? 0xff3b2e : 0xffffff, fog: false, toneMapped: false }));
    eye.rotation.y = -Math.PI / 2;
    eye.position.set(RWY.threshold + 419.2, Y + 0.68, z);
    g.add(eye);
  }
  return g;
}

// ---------------------------------------------------------------- schéma des distances déclarées
function buildDeclared() {
  const g = new THREE.Group();
  const bars = [
    ["TORA", DECLARED.TORA, RWY.start, "#1f62c4", T("roulement disponible", "take-off run available")],
    ["ASDA", DECLARED.ASDA, RWY.start, "#c07a00", T("TORA + prolongement d'arrêt", "TORA + stopway")],
    ["TODA", DECLARED.TODA, RWY.start, "#1c8a5a", T("TORA + prolongement dégagé", "TORA + clearway")],
    ["LDA", DECLARED.LDA, RWY.threshold, "#7a4bb0", T("depuis le seuil décalé", "from the displaced threshold")],
  ];
  bars.forEach(([name, len, x0, color, sub], i) => {
    const z = -(RWY.width / 2 + 90 + i * 150);
    const c = new THREE.Color(color);
    const mat = new THREE.MeshBasicMaterial({ color: c, fog: false });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(len, 1.2, 14), mat);
    bar.position.set(x0 + len / 2, Y + 0.8, z);
    g.add(bar);
    for (const x of [x0, x0 + len]) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(8, 10, 26), mat);
      cap.position.set(x, Y + 5, z);
      g.add(cap);
      // ligne de rappel jusqu'à la piste
      const tick = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.3, Math.abs(z) - RWY.width / 2), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.45, fog: false }));
      tick.position.set(x, Y + 0.3, (z - RWY.width / 2) / 2);
      g.add(tick);
    }
    const l = label(`${name}  ${len} m`, { color, h: 120, sub });
    l.position.set(x0 + 40 + i * 300, Y + 12, z + 6);
    g.add(l);
  });
  const notes = [
    [RWY.start + RWY.displaced / 2, T("Seuil décalé (300 m)", "Displaced threshold (300 m)"), T("utilisable au décollage, pas à l'atterrissage", "usable for takeoff, not for landing")],
    [RWY.end + RWY.stopway / 2, T("Prolongement d'arrêt", "Stopway"), T("stopway 200 m : supporte l'avion en cas d'arrêt", "200 m: supports the aircraft during an abandoned takeoff")],
    [RWY.end + RWY.clearway - 40, T("Prolongement dégagé", "Clearway"), T("clearway 400 m : pas d'obstacle, sous contrôle", "400 m: free of obstacles, under airport control")],
  ];
  notes.forEach(([x, t, sub], i) => {
    const l = label(t, { color: "#5b6470", h: 85, sub });
    l.position.set(x - (i === 0 ? 150 : 260), Y + 10, RWY.width / 2 + 150 + (i === 2 ? 110 : 0));
    // repère vertical vers la zone désignée
    const m = new THREE.Mesh(new THREE.BoxGeometry(3, 0.5, 120 + (i === 2 ? 110 : 0)), new THREE.MeshBasicMaterial({ color: 0x5b6470, transparent: true, opacity: 0.5, fog: false }));
    m.position.set(x, Y + 0.4, RWY.width / 2 + 90 + (i === 2 ? 55 : 0));
    g.add(m);
    g.add(l);
  });
  return g;
}

// ---------------------------------------------------------------- trajectoires (précalculées, temps réel)
function simulateTakeoff() {
  const V1 = 140 * KT;
  const VR = 145 * KT;
  const V2 = 157 * KT;
  const pts = [];
  let t = 0;
  let x = 0; // distance parcourue depuis la position d'alignement
  let v = 0;
  let h = 0;
  let vy = 0;
  let pitch = 0;
  let air = false;
  let gearUp = 1;
  const ev = {};
  const dt = 0.02;
  while (t < 70 && h < 500 * FT) {
    const a = air ? 0.55 : v < 30 ? 2.2 : 1.95;
    v += a * dt;
    if (!ev.V1 && v >= V1) ev.V1 = { t, x };
    if (!ev.VR && v >= VR) ev.VR = { t, x };
    if (ev.VR) pitch = Math.min(12.5 * (Math.PI / 180), pitch + 3 * (Math.PI / 180) * dt); // ~3°/s vers ~12,5°
    if (!air && pitch > 9.5 * (Math.PI / 180)) {
      air = true;
      ev.LOF = { t, x, v };
    }
    if (air) {
      const gamma = Math.min(pitch - 6 * (Math.PI / 180), 7 * (Math.PI / 180));
      vy += (v * Math.sin(Math.max(0, gamma)) - vy) * Math.min(1, dt / 0.9);
      h += vy * dt;
      if (!ev.F35 && h >= 35 * FT) ev.F35 = { t, x, v };
      if (h > 50 * FT && !ev.GEAR) ev.GEAR = { t, x };
      if (ev.GEAR) gearUp = Math.max(0, gearUp - dt / 8);
    }
    x += v * Math.cos(Math.asin(Math.min(0.3, vy / Math.max(v, 1)))) * dt;
    pts.push({ t, x, h, v, pitch, gear: gearUp });
    t += dt;
  }
  ev.V2 = V2;
  return { pts, ev, dur: t };
}

function simulateLanding() {
  const VAPP = 140 * KT;
  const tanG = Math.tan(3 * (Math.PI / 180));
  const pts = [];
  const ev = {};
  // départ à 1100 m avant le point « 50 ft au seuil » (seuil = x 0 du repère d'atterrissage)
  let x = -1100;
  let h = 50 * FT + 1100 * tanG;
  let v = VAPP;
  let pitch = 2.5 * (Math.PI / 180);
  let vy = -v * Math.sin(3 * (Math.PI / 180));
  let t = 0;
  let ground = false;
  let spoil = 0;
  let rev = 0;
  let tTD = 0;
  const dt = 0.02;
  while (t < 90) {
    if (!ground) {
      if (!ev.T50 && x >= 0) ev.T50 = { t, x, h };
      if (h > 30 * FT) {
        vy = -v * Math.sin(3 * (Math.PI / 180));
      } else {
        // arrondi : cabré 5°, taux de descente réduit progressivement
        pitch = Math.min(5 * (Math.PI / 180), pitch + 1.2 * (Math.PI / 180) * dt);
        vy += (-1.3 - vy) * Math.min(1, dt / 1.6);
        if (!ev.FLARE) ev.FLARE = { t, x, h };
      }
      v -= 0.25 * dt;
      h += vy * dt;
      if (h <= 0) {
        h = 0;
        ground = true;
        tTD = t;
        ev.TD = { t, x, v };
      }
    } else {
      const s = t - tTD;
      pitch = Math.max(0, pitch - 1.3 * (Math.PI / 180) * dt); // dérotation
      spoil = Math.min(1, s / 0.8);
      rev = v > 70 * KT ? Math.min(1, Math.max(0, (s - 1) / 1.5)) : Math.max(0, rev - dt / 2);
      const decel = s < 1 ? 0.8 : 2.6;
      v = Math.max(0, v - decel * dt);
      if (v === 0) {
        ev.STOP = { t, x };
        pts.push({ t, x, h, v, pitch, spoil, rev: 0 });
        break;
      }
    }
    x += v * dt;
    pts.push({ t, x, h, v, pitch, spoil, rev });
    t += dt;
  }
  return { pts, ev, dur: t };
}
const sample = (pts, t) => {
  if (t <= pts[0].t) return pts[0];
  const i = Math.min(pts.length - 1, Math.max(1, Math.floor((t - pts[0].t) / 0.02)));
  return pts[i];
};

// ---------------------------------------------------------------- contrôleur
export function createRunway(viewer, hudEl) {
  const scene = viewer.scene;
  const root = new THREE.Group();
  root.visible = false;
  scene.add(root);
  let built = null;
  const ensure = () => {
    if (built) return built;
    const decor = buildRunwayScene();
    const declared = buildDeclared();
    const marks = new THREE.Group();
    root.add(decor, declared, marks);
    built = { decor, declared, marks, TO: simulateTakeoff(), LDG: simulateLanding() };
    return built;
  };

  let mode = null;
  let simT = 0;
  let hold = 0;
  let last = null;
  const P = viewer.PIVOT;
  // position de départ du rig selon le scénario (essieu arrière au sol)
  const toStartX = RWY.start + 70; // aligné en début de piste
  const ldgThresholdX = RWY.threshold;

  const hud = (html) => {
    if (!hudEl) return;
    hudEl.hidden = !html;
    if (html) hudEl.innerHTML = html;
  };
  const moveRig = (x, h, pitch, follow = true) => {
    const r = viewer.rig;
    const before = r.position.clone();
    r.position.set(x, P.y + h, 0);
    r.rotation.set(0, 0, pitch);
    if (!follow) return;
    // la caméra suit l'avion (l'utilisateur peut toujours tourner autour)
    const d = r.position.clone().sub(before);
    viewer.camera.position.add(d);
    viewer.controls.target.add(d);
  };
  const clearMarks = () => {
    const m = built.marks;
    while (m.children.length) m.remove(m.children[0]);
  };
  const post = (x, text, color, sub, z = -(RWY.width / 2 + 6), hgt = 26) => {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color), fog: false });
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, hgt, 0.5), mat);
    p.position.set(x, Y + hgt / 2, z);
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.12, RWY.width + 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(color), transparent: true, opacity: 0.8, fog: false }));
    band.position.set(x, Y + 0.1, 0);
    const l = label(text, { color, h: 7, sub });
    l.position.set(x + 1, Y + hgt + 1, z);
    g.add(p, band, l);
    built.marks.add(g);
  };
  const bracket = (x0, x1, text, color, z, sub) => {
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color), fog: false });
    const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.12, 1.1), mat);
    b.position.set((x0 + x1) / 2, Y + 0.12, z);
    built.marks.add(b);
    for (const x of [x0, x1]) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3, 2.4), mat);
      c.position.set(x, Y + 1.5, z);
      built.marks.add(c);
    }
    const l = label(text, { color, h: 7, sub });
    l.position.set(x0 + 90, Y + 1.4, z);
    built.marks.add(l);
  };

  const setupTakeoff = () => {
    const { TO } = built;
    const e = TO.ev;
    const X = (x) => toStartX + x;
    post(X(e.V1.x), "V1", "#c07a00", T("vitesse de décision", "decision speed"));
    post(X(e.VR.x), "VR", "#1f62c4", T("rotation", "rotation"));
    post(X(e.LOF.x), "VLOF", "#1c8a5a", T("décollage des roues", "lift-off"));
    // écran de 35 ft : portique
    const x35 = X(e.F35.x);
    const mat = new THREE.MeshBasicMaterial({ color: 0xb3125f, fog: false });
    for (const z of [-30, 30]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, 35 * FT, 0.5), mat);
      p.position.set(x35, Y + (35 * FT) / 2, z);
      built.marks.add(p);
    }
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 60), mat);
    bar.position.set(x35, Y + 35 * FT, 0);
    built.marks.add(bar);
    const l = label("35 ft · V2", { color: "#b3125f", h: 7, sub: T("fin de la distance de décollage", "end of the takeoff distance") });
    l.position.set(x35 + 1, Y + 35 * FT + 2, -30);
    built.marks.add(l);
    bracket(X(0), x35, T(`Distance de décollage ≈ ${Math.round(e.F35.x / 10) * 10} m`, `Takeoff distance ≈ ${Math.round(e.F35.x / 10) * 10} m`), "#b3125f", RWY.width / 2 + 22, T("du lâcher des freins à 35 ft (tous moteurs)", "brake release to 35 ft (all engines)"));
    bracket(X(0), X(e.LOF.x), T(`Roulement ≈ ${Math.round(e.LOF.x / 10) * 10} m`, `Ground run ≈ ${Math.round(e.LOF.x / 10) * 10} m`), "#1c8a5a", RWY.width / 2 + 40, T("jusqu'au décollage des roues", "to lift-off"));
  };
  const setupLanding = () => {
    const { LDG } = built;
    const e = LDG.ev;
    const X = (x) => ldgThresholdX + x;
    post(X(0), "50 ft", "#7a4bb0", T("passage du seuil", "over the threshold"));
    post(X(e.FLARE.x), T("Arrondi", "Flare"), "#1f62c4", "≈ 30 ft");
    post(X(e.TD.x), T("Toucher", "Touchdown"), "#c07a00", T("déporteurs, inverseurs", "spoilers, reversers"));
    post(X(e.STOP.x), T("Arrêt", "Stop"), "#b3125f", "");
    const dist = e.STOP.x;
    bracket(X(0), X(dist), T(`Distance d'atterrissage ≈ ${Math.round(dist / 10) * 10} m`, `Landing distance ≈ ${Math.round(dist / 10) * 10} m`), "#c07a00", RWY.width / 2 + 22, T("certifiée, depuis 50 ft au seuil (piste sèche)", "certified, from 50 ft over the threshold (dry runway)"));
    bracket(X(0), X(dist / 0.6), T(`Requise ≈ ${Math.round(dist / 0.6 / 10) * 10} m`, `Required ≈ ${Math.round(dist / 0.6 / 10) * 10} m`), "#c07a00", RWY.width / 2 + 40, T("= certifiée ÷ 0,6 (× 1,67), à comparer à la LDA", "= certified ÷ 0.6 (× 1.67), compare with the LDA"));
    bracket(X(0), X(DECLARED.LDA), `LDA ${DECLARED.LDA} m`, "#7a4bb0", RWY.width / 2 + 58, T("distance d'atterrissage utilisable", "landing distance available"));
  };

  const fmt = (v) => `${Math.round(v / KT)} kt`;
  const tick = (dt, now) => {
    if (!mode || mode === "declared") return;
    const S = mode === "takeoff" ? built.TO : built.LDG;
    // temps accéléré pendant le roulement et l'approche, ralenti autour des événements clés
    const cur = sample(S.pts, simT);
    const e0 = S.ev;
    let rate;
    if (mode === "takeoff") rate = simT < e0.V1.t - 4 ? 3.2 : simT < e0.F35.t + 2.5 ? 0.75 : 1.8;
    else rate = cur.h > 80 * FT ? 2.4 : simT < e0.TD.t + 3 ? 0.8 : 2.2;
    if (simT <= S.dur) simT += dt * rate;
    else hold += dt;
    let t = simT;
    if (hold > 2.5) {
      simT = 0;
      hold = 0;
      t = 0;
      const p0 = S.pts[0];
      moveRig((mode === "takeoff" ? toStartX : ldgThresholdX) + p0.x, p0.h, p0.pitch, false);
      viewer.setView(mode === "takeoff" ? "rwyTakeoff" : "rwyLanding", true);
    }
    const p = sample(S.pts, t);
    const st = viewer.model.state;
    if (mode === "takeoff") {
      moveRig(toStartX + p.x, p.h, p.pitch);
      Object.assign(st, { slats: 0.75, flaps: 0.3, fan: 1, gear: p.gear, spoilers: 0, reverser: 0, elevator: 0 });
      const e = S.ev;
      let phase;
      if (p.t < e.V1.t) phase = p.x < 40 ? T("Lâcher des freins · poussée de décollage", "Brake release · takeoff thrust") : T("Accélération · panne avant V1 → décollage interrompu", "Acceleration · failure before V1 → rejected takeoff");
      else if (p.t < e.VR.t) phase = T("V1 dépassée · décollage poursuivi même en cas de panne", "Past V1 · takeoff continued even after a failure");
      else if (p.h <= 0) phase = T("VR · rotation vers l'assiette de montée (~3°/s)", "VR · rotation to the climb attitude (~3°/s)");
      else if (p.h < 35 * FT) phase = T("VLOF · les roues quittent la piste", "VLOF · the wheels leave the runway");
      else if (p.gear > 0.01) phase = T("35 ft atteint (V2 au plus tard) · train rentré, vario positif", "35 ft reached (V2 at the latest) · positive climb, gear up");
      else phase = T("Montée initiale", "Initial climb");
      hud(`<b>${phase}</b><span>${fmt(p.v)} · ${Math.round(p.h / FT)} ft · ${T("assiette", "pitch")} ${(p.pitch * 180 / Math.PI).toFixed(1)}°</span>`);
    } else {
      moveRig(ldgThresholdX + p.x, p.h, p.pitch);
      Object.assign(st, { slats: 1, flaps: 1, gear: 1, spoilers: p.spoil, speedbrake: 0, reverser: p.rev, fan: p.rev > 0.1 ? 0.9 : 0.5, elevator: 0 });
      const e = S.ev;
      const phase = p.h > 50 * FT ? T("Approche finale · plan 3°, VAPP stabilisée", "Final approach · 3° path, stabilised at VAPP") : p.h > 30 * FT ? T("Passage du seuil à 50 ft", "Crossing the threshold at 50 ft") : p.h > 0 ? T("Arrondi : assiette augmentée, réduction de la poussée", "Flare: pitch up, thrust to idle") : p.v > 0 ? (p.t - e.TD.t < 3 ? T("Toucher · sortie des déporteurs, dérotation", "Touchdown · spoilers extend, derotation") : T("Freinage · inverseurs puis freins (anti-patinage)", "Braking · reversers then wheel brakes (anti-skid)")) : T("Arrêt complet", "Full stop");
      hud(`<b>${phase}</b><span>${fmt(p.v)} · ${Math.round(p.h / FT)} ft · ${T("assiette", "pitch")} ${(p.pitch * 180 / Math.PI).toFixed(1)}°</span>`);
    }
    viewer.model.apply();
  };
  viewer.tickers.push(tick);

  // vues de piste (repère monde)
  Object.assign(viewer.VIEWS, {
    rwyDeclared: { target: [RWY.start + 1720, 0, -230], dir: [0, 1.5, 0.7], dist: 4500 },
    rwyTakeoff: { target: [toStartX + 20, -2, 0], dir: [-0.35, 0.22, 1], dist: 115 },
    rwyLanding: { target: [ldgThresholdX - 1095, 62, 0], dir: [-1, 0.13, 0.5], dist: 105 },
  });

  return {
    enter(name) {
      ensure();
      mode = name;
      root.visible = true;
      viewer.setEnvironment("runway");
      clearMarks();
      built.declared.visible = name === "declared";
      hud("");
      if (name === "declared") {
        viewer.resetRig();
        moveRig(toStartX, 0, 0);
        viewer.setView("rwyDeclared");
        hud(`<b>${T("Distances déclarées · piste 09", "Declared distances · runway 09")}</b><span>TORA ${DECLARED.TORA} · ASDA ${DECLARED.ASDA} · TODA ${DECLARED.TODA} · LDA ${DECLARED.LDA} m</span>`);
      } else if (name === "takeoff") {
        setupTakeoff();
        moveRig(toStartX, 0, 0);
        viewer.setView("rwyTakeoff", true);
        simT = 0;
        hold = 0;
      } else if (name === "landing") {
        setupLanding();
        const p = built.LDG.pts[0];
        moveRig(ldgThresholdX + p.x, p.h, p.pitch);
        viewer.setView("rwyLanding", true);
        simT = 0;
        hold = 0;
      }
    },
    exit() {
      if (!mode) return;
      mode = null;
      root.visible = false;
      hud("");
      viewer.resetRig();
      viewer.setEnvironment("apron");
    },
    get mode() {
      return mode;
    },
    // pour les tests : se placer à un instant de la trajectoire (s, temps simulé)
    seek(t) {
      simT = t;
      hold = 0;
    },
    events() {
      return mode === "takeoff" ? built.TO.ev : built.LDG.ev;
    },
  };
}
