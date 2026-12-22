// Couches de systèmes affichées en surimpression (modèle « fantôme »).
// Implantation schématique : les tracés montrent le principe et les grandes zones, pas le routage réel des tuyauteries.
import * as THREE from "three";
import { t as tl } from "./i18n.js";
import { wingPoint, wingVolume, fuselagePoint, DIM } from "./a350.js";
import { buildComponent } from "./components3d.js";
import { COMPONENTS } from "../data/components.js";

export const LAYERS = {
  hydraulique: { name: tl("Hydraulique", "Hydraulics"), color: "#3ccf6e", items: {} },
  carburant: { name: tl("Carburant", "Fuel"), color: "#e0a03a", items: {} },
  electrique: { name: tl("Électrique", "Electrical"), color: "#7aa8ff", items: {} },
  pneumatique: { name: tl("Pneumatique", "Pneumatic"), color: "#c084fc", items: {} },
  antigivrage: { name: tl("Antigivrage", "Ice protection"), color: "#5ee1e6", items: {} },
  incendie: { name: tl("Incendie", "Fire protection"), color: "#ff5a5a", items: {} },
  commandes: { name: tl("Commandes de vol", "Flight controls"), color: "#38bdf8", items: {} },
  train: { name: tl("Train", "Landing gear"), color: "#a3e635", items: {} },
  moteur: { name: tl("Moteur", "Engine"), color: "#fb923c", items: {} },
  oxygene: { name: tl("Oxygène / évacuation", "Oxygen / evacuation"), color: "#99f6e4", items: {} },
  feux: { name: tl("Feux", "Lights"), color: "#ffd166", items: {} },
  sondes: { name: tl("Navigation / com", "Navigation / comms"), color: "#ff8fab", items: {} },
};

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mirror = (p) => V(p.x, p.y, -p.z);
const matCache = new Map();
function mat(color, { opacity = 1, glow = 0.55 } = {}) {
  const key = `${color}-${opacity}-${glow}`;
  if (!matCache.has(key)) {
    const c = new THREE.Color(color);
    matCache.set(
      key,
      new THREE.MeshStandardMaterial({ color: c, emissive: c.clone().multiplyScalar(glow), roughness: 0.4, metalness: 0.1, transparent: opacity < 1, opacity, depthWrite: opacity >= 1, side: opacity < 1 ? THREE.DoubleSide : THREE.FrontSide }),
    );
  }
  return matCache.get(key);
}

// matériaux des canalisations ouvertes, par matériau de couche
const FLOW_PERIOD = 0.9; // m entre deux « paquets » de fluide
const flowTex = (() => {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 8;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 128, 0);
  g.addColorStop(0, "rgba(255,255,255,0.08)");
  g.addColorStop(0.55, "rgba(255,255,255,0.35)");
  g.addColorStop(0.86, "rgba(255,255,255,1)");
  g.addColorStop(1, "rgba(255,255,255,0.08)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 8);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  return t;
})();
const FLOW_TEX = [];
const pipeCache = new Map();
function pipeMats(m) {
  if (!pipeCache.has(m)) {
    const col = m.color.clone();
    const tex = flowTex?.clone();
    if (tex) {
      tex.needsUpdate = true;
      FLOW_TEX.push(tex);
    }
    pipeCache.set(m, {
      inner: new THREE.MeshStandardMaterial({ color: col.clone().multiplyScalar(0.55), emissive: col.clone().multiplyScalar(0.22), roughness: 0.55, metalness: 0.1, side: THREE.BackSide }),
      skin: new THREE.MeshStandardMaterial({ color: col, emissive: col.clone().multiplyScalar(0.3), roughness: 0.3, metalness: 0.1, transparent: true, opacity: 0.16, depthWrite: false }),
      flow: new THREE.MeshBasicMaterial({ color: col.clone().lerp(new THREE.Color(0xffffff), 0.3), map: tex ?? null, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
    });
  }
  return pipeCache.get(m);
}

export function buildSystems(viewer) {
  const { anchors } = viewer.model;
  const E1 = anchors.engineL; // moteur n°1 (gauche)
  const E2 = anchors.engineR; // moteur n°2 (droit)

  const groups = {};
  for (const id of Object.keys(LAYERS)) {
    groups[id] = new THREE.Group();
    viewer.addLayer(id, groups[id]);
  }
  // déclare un élément cliquable
  const item = (layer, key, label, html, objects) => {
    const id = `${layer}:${key}`;
    LAYERS[layer].items[id] = { label, html };
    for (const o of [objects].flat()) {
      o.traverse((m) => (m.userData.sys = id));
      groups[layer].add(o);
    }
    return id;
  };
  // Canalisation « ouverte » : seule la face intérieure de la paroi du fond est opaque (la paroi
  // tournée vers la caméra est coupée, quel que soit le point de vue), une pellicule translucide garde
  // la silhouette, et une veine de fluide animée circule dans le sens de la liste de points.
  const pipe = (pts, r, material) => {
    const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    const segs = Math.max(24, pts.length * 14);
    const geo = new THREE.TubeGeometry(curve, segs, r, 10, false);
    const g = new THREE.Group();
    const wall = new THREE.Mesh(geo, pipeMats(material).inner);
    const skin = new THREE.Mesh(geo, pipeMats(material).skin);
    skin.renderOrder = 3;
    const core = new THREE.TubeGeometry(curve, segs, r * 0.52, 6, false);
    const uv = core.getAttribute("uv");
    const len = curve.getLength() / FLOW_PERIOD;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len);
    const flow = new THREE.Mesh(core, pipeMats(material).flow);
    flow.renderOrder = 2;
    g.add(wall, flow, skin);
    return g;
  };
  const box = (c, size, material) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
    m.position.copy(c);
    return m;
  };
  const ball = (c, r, material) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), material);
    m.position.copy(c);
    return m;
  };
  const both = (fn) => [fn(1), fn(-1)];
  const side = (p, s) => (s > 0 ? p : mirror(p));
  // repères moteur (coordonnées du modèle) : avant de l'entrée d'air
  const gearbox = (E) => V(E.x - 2.3, E.y - 1.55, E.z);
  const hpBleed = (E) => V(E.x - 4.6, E.y - 0.2, E.z);
  const pylonTop = (E) => V(E.x - 5.2, E.y + 2.0, E.z);

  // =========================================================== HYDRAULIQUE
  {
    const G = mat("#3ccf6e");
    const Y = mat("#f2c230");
    const rearSpar = (s, h, sgn) => side(wingPoint(s, 0.66, h), sgn);
    const net = (m, dz, sgn, h, zOff) => {
      const parts = [];
      const root = rearSpar(3.0, h, sgn);
      // une pompe de chaque circuit par moteur (dz : pompe intérieure ou extérieure) → mât → longeron arrière
      for (const E of [E1, E2]) {
        const z = E.z + dz * Math.sign(E.z);
        parts.push(pipe([V(gearbox(E).x - 0.3, gearbox(E).y + 0.05, z), V(gearbox(E).x - 1.5, E.y - 0.5, z), V(pylonTop(E).x - 1.5, pylonTop(E).y - 0.4, E.z + dz * 0.6 * Math.sign(E.z)), rearSpar(9.9 + dz * 0.6, h, Math.sign(E.z))], 0.07, m));
      }
      // longerons arrière des deux ailes (chaque circuit alimente les deux ailes)
      for (const s of [1, -1]) {
        const pts = [];
        for (let k = 3.0; k <= 29.5; k += 2.65) pts.push(rearSpar(k, h, s));
        parts.push(pipe(pts, 0.055, m));
      }
      parts.push(pipe([rearSpar(3.0, h, 1), V(root.x, root.y, 0), rearSpar(3.0, h, -1)], 0.06, m));
      // vers l'empennage
      const tailPts = [V(root.x, root.y, zOff), V(root.x - 4, -2.0, zOff), V(-50, -1.4, zOff), V(-56.5, 0.4, zOff), V(-58.5, 0.85, zOff * 0.6)];
      parts.push(pipe(tailPts, 0.055, m));
      parts.push(pipe([V(-56.5, 0.4, zOff), V(-57.5, 2.0, zOff * 0.4), V(-60.5, 5.5, 0)], 0.045, m));
      // profondeur : vert à gauche, jaune à droite
      parts.push(pipe([V(-58.5, 0.85, zOff * 0.6), V(-59.5, 1.0, 5.0 * sgn), V(-62.5, 1.6, 8.0 * sgn)], 0.04, m));
      return parts;
    };
    const green = net(G, -0.3, -1, -0.15, -0.6);
    const yellow = net(Y, 0.3, 1, 0.3, 0.6);
    // train : vert → trains principaux, jaune → train avant (schéma)
    green.push(pipe([V(-32.9, -1.8, -0.6), V(-34.6, -2.0, -2.5), V(-34.6, -2.0, -5.2)], 0.05, G));
    green.push(pipe([V(-32.9, -1.8, -0.6), V(-34.6, -2.0, 2.5), V(-34.6, -2.0, 5.2)], 0.05, G));
    yellow.push(pipe([V(-32.9, -1.8, 0.6), V(-25, -2.6, 0.6), V(-12, -2.6, 0.6), V(-5.8, -2.4, 0.3)], 0.05, Y));
    item(
      "hydraulique",
      "green",
      tl("Circuit hydraulique vert (Green)", "Green hydraulic system"),
      tl(`<p>Circuit alimenté par <strong>deux pompes entraînées par moteur (EDP), une sur chaque moteur</strong>, et au sol par une pompe électrique. Pression nominale <strong>5000 psi</strong> (≈ 345 bar), choisie pour réduire la taille des actionneurs et des tuyauteries.</p><p>Il alimente notamment les trains principaux, un moteur de volets, la profondeur gauche et une partie des ailerons, des spoilers et des freins. Le réservoir vert est situé dans la partie arrière du carénage ventral.</p>`, `<p>System powered by <strong>two engine-driven pumps (EDP), one on each engine</strong>, and on the ground by an electric pump. Nominal pressure <strong>5000 psi</strong> (≈ 345 bar), chosen to reduce the size of actuators and pipes.</p><p>It feeds the main gears, one flap motor, the left elevator and some of the ailerons, spoilers and brakes. The green reservoir is in the aft part of the belly fairing.</p>`),
      green,
    );
    item(
      "hydraulique",
      "yellow",
      tl("Circuit hydraulique jaune (Yellow)", "Yellow hydraulic system"),
      tl(`<p>Circuit alimenté lui aussi par <strong>une EDP sur chaque moteur</strong> et, au sol, par une pompe électrique. Même pression (5000 psi). Il alimente notamment le train avant et son orientation, les becs, l'autre moteur de volets, la profondeur droite et les portes de soute. Le réservoir jaune est implanté dans la case de train principal.</p><p>Les deux circuits alimentent des actionneurs répartis sur les deux ailes et l'empennage : la perte d'un circuit n'entraîne la perte d'aucun axe de pilotage, et l'arrêt d'un moteur n'arrête aucun circuit.</p>`, `<p>System also powered by <strong>one EDP on each engine</strong> and, on the ground, by an electric pump. Same pressure (5000 psi). It feeds the nose gear and its steering, the slats, the other flap motor, the right elevator and the cargo doors. The yellow reservoir is in the main landing gear bay.</p><p>Both systems supply actuators spread over both wings and the tail: losing one system does not lose any control axis, and shutting down an engine does not stop either system.</p>`),
      yellow,
    );
  }

  // =========================================================== CARBURANT
  {
    const T = mat("#e0a03a", { opacity: 0.42, glow: 0.35 });
    const L = mat("#e0a03a");
    const LX = mat("#e0a03a"); // intercommunication : le carburant peut passer dans les deux sens
    if (pipeMats(LX).flow.map) pipeMats(LX).flow.map.userData.swing = true;
    const wingTank = new THREE.Mesh(wingVolume(3.3, 26.8, 0.16, 0.64, 0.8, 10), T);
    const wingTankL = new THREE.Mesh(wingVolume(3.3, 26.8, 0.16, 0.64, 0.8, 10), T);
    wingTankL.scale.z = -1;
    item(
      "carburant",
      "wing",
      tl("Réservoirs de voilure (gauche et droit)", "Wing tanks (left and right)"),
      tl(`<p>Le caisson de voilure, entre longerons avant et arrière, sert de réservoir intégral (« wet wing »). Chaque aile alimente en priorité son moteur ; une intercommunication (crossfeed) permet d'alimenter un moteur depuis l'autre côté.</p><p>Capacité totale de l'A350-900 : environ <strong>141 000 L</strong>. Pas de réservoir de trim dans l'empennage.</p>`, `<p>The wing box, between the front and rear spars, is an integral tank ("wet wing"). Each wing feeds its own engine first; a crossfeed allows an engine to be fed from the other side.</p><p>Total capacity of the A350-900: about <strong>141,000 L</strong>. No trim tank in the tail.</p>`), [wingTank, wingTankL]);
    const centre = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.2, 4.6), T);
    centre.position.set(-28.6, -1.85, 0);
    item(
      "carburant",
      "center",
      tl("Réservoir central", "Centre tank"),
      tl(`<p>Réservoir dans le caisson central de voilure, sous le plancher. Il est consommé en premier (ses pompes ont priorité) afin de garder le carburant des ailes, qui soulage la flexion de voilure en vol.</p>`, `<p>Tank in the centre wing box, under the floor. It is used first (its pumps have priority) to keep the fuel in the wings, where its weight relieves wing bending in flight.</p>`), centre);
    const vent = new THREE.Mesh(wingVolume(27.4, 29.6, 0.2, 0.6, 0.75, 3), T);
    const ventL = new THREE.Mesh(wingVolume(27.4, 29.6, 0.2, 0.6, 0.75, 3), T);
    ventL.scale.z = -1;
    item(
      "carburant",
      "vent",
      tl("Réservoirs de mise à l'air libre (vent / surge)", "Vent / surge tanks"),
      tl(`<p>En bout d'aile, ils recueillent le carburant qui déborderait lors des dilatations et mettent les réservoirs à la pression ambiante via une prise NACA, sans dépression ni surpression excessive.</p>`, `<p>At the wingtips, they collect fuel that would overflow through thermal expansion and keep the tanks at ambient pressure through a NACA inlet, with no excessive under- or overpressure.</p>`), [vent, ventL]);
    const feed = (E, s) => pipe([side(wingPoint(9.9, 0.3, -0.3), s), V(pylonTop(E).x + 1, pylonTop(E).y - 0.5, E.z), V(E.x - 3.2, E.y + 1.1, E.z), V(E.x - 3.2, E.y + 0.6, E.z)], 0.06, L);
    const xfeed = pipe([wingPoint(5, 0.3, -0.3), V(-26.5, -1.6, 0), mirror(wingPoint(5, 0.3, -0.3))], 0.05, LX);
    item(
      "carburant",
      "feed",
      tl("Alimentation moteurs et intercommunication", "Engine feed and crossfeed"),
      tl(`<p>Pompes de gavage immergées (booster pumps) → vanne basse pression (LP valve, coupe-feu) → pompe moteur (HP) → régulateur. La ligne d'intercommunication relie les deux circuits d'alimentation.</p>`, `<p>Submerged booster pumps → low-pressure valve (LP valve, fire shutoff) → engine HP pump → fuel metering unit. The crossfeed line connects the two feed systems.</p>`), [feed(E1, -1), feed(E2, 1), xfeed]);
    item(
      "carburant",
      "apu",
      tl("Ligne d'alimentation APU", "APU feed line"),
      tl(`<p>Ligne dédiée qui court sous le plancher arrière jusqu'à l'APU, en cône de queue.</p>`, `<p>Dedicated line running under the aft floor to the APU in the tail cone.</p>`), pipe([V(-30, -2.0, 0.4), V(-45, -1.8, 0.4), V(-58, 0.3, 0.3), V(-65.5, 0.8, 0)], 0.04, L));
    const coupling = ball(wingPoint(13.5, 0.25, -1.0), 0.22, L);
    item(
      "carburant",
      "refuel",
      tl("Ravitaillement sous pression", "Pressure refuelling"),
      tl(`<p>Le ravitaillement se fait sous pression par un raccord unique, piloté depuis un panneau de ravitaillement (quantité présélectionnée, arrêt automatique). Position du raccord simplifiée sur le modèle.</p>`, `<p>Refuelling is done under pressure through a single coupling, controlled from a refuel panel (preselected quantity, automatic shutoff). Coupling position simplified on the model.</p>`), coupling);
  }

  // =========================================================== ÉLECTRIQUE
  {
    const B = mat("#7aa8ff");
    const feeders = [E1, E2].map((E) => pipe([V(gearbox(E).x + 0.3, gearbox(E).y + 0.3, E.z), V(pylonTop(E).x + 0.8, pylonTop(E).y - 0.6, E.z), V(wingPoint(9.9, 0.17, 0).x, wingPoint(9.9, 0.17, 0).y, E.z), side(wingPoint(3, 0.17, 0), Math.sign(E.z)), V(-24.8, -1.1, 0.4 * Math.sign(E.z)), V(-12, -1.3, 0.4 * Math.sign(E.z)), V(-8.5, -1.6, 0.3 * Math.sign(E.z))], 0.05, B));
    feeders.push(pipe([V(-64.5, 0.6, 0.3), V(-56, 0.0, 0.5), V(-40, -1.2, 0.5), V(-24.8, -1.1, 0.4)], 0.04, B));
    item(
      "electrique",
      "feeders",
      tl("Feeders et distribution", "Feeders and distribution"),
      tl(`<p>Les câbles de puissance (feeders) relient les sources aux centres de distribution primaire. Un réseau 230 V AC alimente les gros consommateurs, dont les actionneurs électriques de commandes de vol ; des autotransformateurs (ATU) en tirent le <strong>115 V AC</strong> et des transformateurs-redresseurs (TRU) le <strong>28 V DC</strong> de l'avionique.</p>`, `<p>Power cables (feeders) connect the sources to the primary distribution centres. A 230 V AC network supplies the large loads, including the electric flight control actuators; autotransformers (ATU) derive the <strong>115 V AC</strong> from it, and transformer rectifiers (TRU) the <strong>28 V DC</strong> for avionics.</p>`), feeders);
    const bay = box(V(-8.0, -1.9, 0), [3.2, 1.0, 2.8], mat("#7aa8ff", { opacity: 0.45, glow: 0.3 }));
    item(
      "electrique",
      "avionics",
      tl("Soute avionique principale", "Main avionics bay"),
      tl(`<p>Sous le poste de pilotage : calculateurs de commandes de vol, centres de distribution électrique, batteries, modules d'avionique modulaire intégrée (IMA).</p>`, `<p>Under the flight deck: flight control computers, electrical distribution centres, batteries, integrated modular avionics (IMA) modules.</p>`), bay);
    const rat = new THREE.Group();
    const ratPos = V(-27.0, -3.1, 1.6);
    rat.add(box(ratPos, [0.15, 0.9, 0.15], B));
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.3, 0.12), B);
    blade.position.set(ratPos.x + 0.15, ratPos.y - 0.5, ratPos.z);
    rat.add(blade);
    const blade2 = blade.clone();
    blade2.rotation.x = Math.PI / 2;
    rat.add(blade2);
    viewer.tickers.push((dt) => {
      blade.rotation.x += dt * 9;
      blade2.rotation.x += dt * 9;
    });
    item(
      "electrique",
      "rat",
      tl("Éolienne de secours (RAT)", "Ram air turbine (RAT)"),
      tl(`<p>Se déploie automatiquement en cas de perte des sources électriques principales ; entraînée par le vent relatif, elle fournit l'énergie de secours aux commandes de vol et aux équipements essentiels. Sur l'A350, l'énergie de secours est électrique (architecture 2H+2E). Position simplifiée sur le modèle.</p>`, `<p>Deploys automatically when the main electrical sources are lost; driven by the airflow, it supplies emergency power to the flight controls and essential equipment. On the A350 emergency power is electrical (2H+2E architecture). Position simplified on the model.</p>`), rat);
  }

  // =========================================================== PNEUMATIQUE
  {
    const P = mat("#c084fc");
    const bleed = (E, s) =>
      pipe([hpBleed(E), V(hpBleed(E).x - 0.6, E.y + 0.8, E.z), V(pylonTop(E).x + 0.4, pylonTop(E).y - 0.2, E.z), side(wingPoint(9.9, 0.1, 0), s), side(wingPoint(5.5, 0.1, 0), s), side(wingPoint(3.0, 0.1, 0), s), V(-25.5, -2.0, 1.4 * s), V(-27.5, -2.5, 1.2 * s)], 0.08, P);
    item(
      "pneumatique",
      "bleed",
      tl("Prélèvement d'air moteur (bleed)", "Engine bleed air"),
      tl(`<p>Air prélevé sur le compresseur haute pression (étage intermédiaire, ou étage HP au ralenti), régulé en pression et refroidi par un prérefroidisseur (precooler) dans le mât avant d'alimenter les groupes de conditionnement, l'antigivrage voilure et la pressurisation des réservoirs hydrauliques.</p><p>L'A350 conserve un système pneumatique classique, contrairement au 787 dont le conditionnement est électrique.</p>`, `<p>Air taken from the high-pressure compressor (intermediate stage, or HP stage at idle), pressure-regulated and cooled by a precooler in the pylon before supplying the air conditioning packs, wing anti-ice and hydraulic reservoir pressurisation.</p><p>The A350 keeps a conventional pneumatic system, unlike the 787 whose air conditioning is electric.</p>`), [bleed(E1, -1), bleed(E2, 1)]);
    item(
      "pneumatique",
      "apu",
      tl("Prélèvement APU", "APU bleed"),
      tl(`<p>Au sol ou en secours, l'APU fournit l'air de démarrage des moteurs et l'air des packs.</p>`, `<p>On the ground or as a backup, the APU supplies the air for engine start and for the packs.</p>`), pipe([V(-64.2, 0.4, 0), V(-56, -0.2, -0.5), V(-42, -2.0, -0.5), V(-31, -2.4, 0)], 0.06, P));
    const dist = [];
    dist.push(pipe([V(-27.5, -2.3, 0), V(-26.8, -1.4, 0), V(-26.5, 2.2, 1.6)], 0.07, P));
    for (const s of [1, -1]) dist.push(pipe([V(-6, 2.3, 1.6 * s), V(-20, 2.4, 1.6 * s), V(-35, 2.4, 1.6 * s), V(-52, 2.2, 1.4 * s)], 0.06, P));
    dist.push(pipe([V(-26.5, 2.2, 1.6), V(-26.5, 2.3, -1.6)], 0.06, P));
    item(
      "pneumatique",
      "distribution",
      tl("Distribution cabine et pressurisation", "Cabin distribution and pressurisation"),
      tl(`<p>L'air conditionné est soufflé par des gaines de plafond. La pression cabine est réglée en modulant l'ouverture des vannes de sortie (outflow valves) ; des soupapes de sécurité limitent la pression différentielle. L'A350 offre une altitude cabine d'environ 6 000 ft en croisière.</p>`, `<p>Conditioned air is blown through ceiling ducts. Cabin pressure is controlled by modulating the outflow valves; safety valves limit the differential pressure. The A350 offers a cabin altitude of about 6,000 ft in cruise.</p>`), dist);
  }

  // =========================================================== ANTIGIVRAGE
  {
    const I = mat("#5ee1e6");
    const leDuct = (s) => {
      const pts = [];
      for (let k = 11.8; k <= 27.6; k += 1.6) pts.push(side(wingPoint(k, 0.06, 0), s));
      return pipe(pts, 0.07, I);
    };
    item(
      "antigivrage",
      "wing",
      tl("Antigivrage voilure (air chaud)", "Wing anti-ice (hot air)"),
      tl(`<p>Air chaud prélevé sur les moteurs, distribué dans les becs extérieurs par des tubes perforés (« piccolo ») qui chauffent le bord d'attaque de l'intérieur. Les becs intérieurs, protégés par le souffle des moteurs, ne sont pas traités.</p>`, `<p>Hot engine bleed air is distributed in the outer slats through perforated "piccolo" tubes that heat the leading edge from the inside. The inner slats, protected by the engine exhaust flow, are not treated.</p>`), [leDuct(1), leDuct(-1)]);
    const lip = (E, s) => {
      const t = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.09, 8, 48), I);
      t.rotation.y = Math.PI / 2;
      t.position.set(E.x - 0.08, E.y, E.z);
      return t;
    };
    item(
      "antigivrage",
      "nacelle",
      tl("Antigivrage entrée d'air moteur", "Engine air intake anti-ice"),
      tl(`<p>Air chaud prélevé sur le compresseur HP de chaque moteur et soufflé dans la lèvre de l'entrée d'air ; il évite la formation de glace qui, en se détachant, endommagerait la soufflante.</p>`, `<p>Hot air from each engine's HP compressor is blown into the intake lip; it prevents ice that would damage the fan when it breaks off.</p>`), [lip(E1, -1), lip(E2, 1)]);
    const ws = new THREE.Group();
    for (const s of [1, -1]) {
      const p = fuselagePoint(2.6, Math.PI / 2 - 0.22 * s, 0.07);
      ws.add(box(p, [0.6, 0.06, 0.7], I));
    }
    item(
      "antigivrage",
      "windshield",
      tl("Pare-brise chauffés", "Heated windshields"),
      tl(`<p>Chauffage électrique par film conducteur noyé dans le verre : antigivrage et désembuage, et meilleure résistance aux impacts d'oiseaux (le verre chaud est moins cassant).</p>`, `<p>Electric heating by a conductive film embedded in the glass: anti-icing and demisting, plus better bird-strike resistance (warm glass is less brittle).</p>`), ws);
  }

  // =========================================================== FEUX
  {
    const lamp = (c, color, r = 0.16) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshBasicMaterial({ color }));
      m.position.copy(c);
      LAMPS.push(m);
      return m;
    };
    const tipR = wingPoint(30.2, 0.6, 0);
    const tipL = mirror(tipR);
    const tail = V(-DIM.length + 0.3, fuselagePoint(DIM.length - 0.3, 0).y, 0);
    item(
      "feux",
      "nav",
      tl("Feux de navigation", "Navigation lights"),
      tl(`<p>Rouge à gauche, vert à droite, blanc à l'arrière (secteurs de 110°, 110° et 140°). Allumés de jour comme de nuit dès que l'avion est sous tension et en mouvement. Ils permettent à un autre pilote de déduire le sens de déplacement.</p>`, `<p>Red on the left, green on the right, white at the rear (sectors of 110°, 110° and 140°). On by day and night as soon as the aircraft is powered and moving. They let another pilot deduce the direction of travel.</p>`), [lamp(tipL, 0xff3b3b), lamp(tipR, 0x3bff7a), lamp(tail, 0xffffff)]);
    const strobes = [lamp(V(tipL.x - 0.3, tipL.y, tipL.z), 0xffffff, 0.13), lamp(V(tipR.x - 0.3, tipR.y, tipR.z), 0xffffff, 0.13), lamp(V(tail.x - 0.2, tail.y, 0), 0xffffff, 0.12)];
    item(
      "feux",
      "strobe",
      tl("Feux à éclats (strobes)", "Strobe lights"),
      tl(`<p>Éclats blancs à forte intensité en bout d'aile et à l'arrière ; allumés sur piste, au décollage et en vol (règle « strobes ON » à l'alignement).</p>`, `<p>High-intensity white flashes at the wingtips and tail; on when entering the runway, for takeoff and in flight ("strobes ON" when lining up).</p>`), strobes);
    const beacons = [lamp(fuselagePoint(30, Math.PI / 2, 0.15), 0xff2020, 0.2), lamp(fuselagePoint(26, -Math.PI / 2, 0.15), 0xff2020, 0.2)];
    item(
      "feux",
      "beacon",
      tl("Feux anticollision (beacon)", "Anti-collision beacons"),
      tl(`<p>Feux rouges à éclats, dessus et dessous du fuselage. Allumés avant la mise en route des moteurs : signal « moteurs en fonctionnement / danger » pour le personnel au sol.</p>`, `<p>Flashing red lights on the top and bottom of the fuselage. Switched on before engine start: an "engines running / danger" signal for ground staff.</p>`), beacons);
    const land = both((s) => lamp(V(-24.6, -2.1, 3.1 * s), 0xfff3c4, 0.18));
    item(
      "feux",
      "landing",
      tl("Phares d'atterrissage", "Landing lights"),
      tl(`<p>Phares puissants orientés vers l'avant et légèrement vers le bas. Allumés au décollage et en dessous du FL100 (visibilité anticollision). Position simplifiée sur le modèle.</p>`, `<p>Powerful lights aimed forward and slightly down. On for takeoff and below FL100 (to be seen). Position simplified on the model.</p>`), land);
    item(
      "feux",
      "taxi",
      tl("Phares de roulage et de décollage", "Taxi and takeoff lights"),
      tl(`<p>Sur la jambe de train avant ; feux de virage (runway turn-off) latéraux pour éclairer les bretelles.</p>`, `<p>On the nose gear leg; side runway turn-off lights illuminate the taxiway exits.</p>`), [lamp(V(-5.6, -3.2, 0.25), 0xfff3c4, 0.13), lamp(V(-5.6, -3.2, -0.25), 0xfff3c4, 0.13)]);
    item(
      "feux",
      "logo",
      tl("Feux de logo", "Logo lights"),
      tl(`<p>Sur le plan horizontal, ils éclairent la dérive (identification de la compagnie au sol et en approche).</p>`, `<p>On the horizontal stabiliser, they light the fin (airline identification on the ground and on approach).</p>`), both((s) => lamp(V(-59.2, 1.3, 3.2 * s), 0xfff3c4, 0.12)));
    item(
      "feux",
      "wing-scan",
      tl("Feux d'inspection de voilure et moteurs", "Wing and engine scan lights"),
      tl(`<p>Sur le fuselage devant l'aile : ils éclairent le bord d'attaque et l'entrée d'air pour contrôler visuellement le givrage de nuit.</p>`, `<p>On the fuselage ahead of the wing: they light the leading edge and the engine intake to check for ice at night.</p>`), both((s) => lamp(fuselagePoint(19.5, s > 0 ? 0.05 : Math.PI - 0.05, 0.05), 0xfff3c4, 0.12)));
    let t = 0;
    viewer.tickers.push((dt) => {
      t += dt;
      const strobeOn = t % 1.2 < 0.06 || (t % 1.2 > 0.14 && t % 1.2 < 0.2);
      strobes.forEach((m) => (m.visible = strobeOn));
      const b = t % 1.0 < 0.15;
      beacons[0].visible = b;
      beacons[1].visible = (t + 0.5) % 1.0 < 0.15;
    });
  }


  // =========================================================== ÉQUIPEMENTS (catalogue ATA)
  const ring = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d");
    x.strokeStyle = "#ffffff";
    x.lineWidth = 9;
    x.beginPath();
    x.arc(64, 64, 52, 0, Math.PI * 2);
    x.stroke();
    return new THREE.CanvasTexture(c);
  })();
  for (const c of COMPONENTS) {
    const color = LAYERS[c.layer].color;
    const instances = c.positions.map((p) => {
      const built = buildComponent(c.kind, color, { pos: p, lens: c.lens, layer: c.layer, id: c.id });
      built.group.position.set(...p);
      if (c.rot) built.group.rotation.set(...c.rot);
      if (c.size) built.group.scale.setScalar(c.size);
      if (p[2] < 0 && Math.abs(p[2]) > 0.05 && !c.noMirror) {
        built.group.scale.z *= -1;
        // true mirror image of an oriented part (lights): rotations about x and y change sign
        if (c.mirrorRot && c.rot) built.group.rotation.set(-c.rot[0], -c.rot[1], c.rot[2]);
      }
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: ring, color: 0xffffff, depthTest: false, transparent: true, sizeAttenuation: false }));
      halo.scale.setScalar(0.026);
      halo.visible = false;
      halo.renderOrder = 10;
      built.group.add(halo);
      built.halo = halo;
      built.group.traverse((m) => (m.userData.sys = `comp:${c.id}`));
      halo.userData.sys = undefined;
      groups[c.layer].add(built.group);
      built.anim(c.kind === "butterfly" || c.kind === "ball" ? 1 : 0, 0);
      built.size0 = new THREE.Box3().setFromObject(built.group).getSize(new THREE.Vector3()).length() / Math.abs(built.group.scale.x);
      return built;
    });
    COMP_OBJECTS.set(c.id, { data: c, instances });
  }
  let focused = [];
  const idle = (f) => (f.data.kind === "butterfly" || f.data.kind === "ball" ? 1 : 0);
  const RUN = ["pump", "fan", "generator", "computer", "motor", "antenna", "igniter", "light", "navlight", "flash", "projector", "patch", "hx", "loop", "sensor", "vane", "probe"];
  // Tout le système affiché fonctionne en même temps : chaque équipement d'une couche visible est animé
  // (les machines tournent, les vannes et vérins font des cycles décalés). Les unités trop petites à
  // l'écran sont sautées ; l'équipement sélectionné est toujours animé.
  const phaseOf = (id) => [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 997, 7) / 997 * Math.PI * 2;
  for (const f of COMP_OBJECTS.values()) f.phase = phaseOf(f.data.id);
  const cam = viewer.camera;
  const wp = new THREE.Vector3();
  const ws = new THREE.Vector3();
  viewer.tickers.push((dt, t) => {
    for (const tex of FLOW_TEX) tex.offset.x = (tex.offset.x - dt * 1.4 * (tex.userData.swing ? Math.sin(performance.now() / 1300) : 1)) % 1;
    for (const f of COMP_OBJECTS.values()) {
      if (!groups[f.data.layer].visible) continue;
      const isF = focused.includes(f);
      const k = RUN.includes(f.data.kind) ? 1 : 0.5 - 0.5 * Math.cos(isF ? t * 1.3 : t * 0.55 + f.phase);
      for (const inst of f.instances) {
        inst.group.getWorldPosition(wp);
        inst.group.getWorldScale(ws);
        // apparent size (rad): the cut-away model is drawn once the unit is big enough on screen to be read
        const app = (inst.size0 * Math.abs(ws.x)) / Math.max(0.1, wp.distanceTo(cam.position));
        if (app > 0.018 && !inst.detailed) inst.detail(true);
        else if (app < 0.013 && inst.detailed) inst.detail(false);
        if (isF) inst.halo.material.opacity = 0.55 + 0.45 * Math.sin(t * 4);
        else if (app < 0.008) continue;
        inst.anim(k, t);
      }
    }
  });
  // Close-up of one unit: the other units and the lamps of the airframe are hidden, the pipes fade,
  // so that nothing crosses the cut-away. null puts everything back.
  isoApi.set = (group) => {
    for (const f of COMP_OBJECTS.values()) for (const inst of f.instances) inst.group.visible = !group || inst.group === group;
    for (const m of LAMPS) m.scale.setScalar(group ? 1e-4 : 1);
    for (const p of pipeCache.values()) {
      if (p.inner.transparent !== !!group) {
        p.inner.transparent = !!group;
        p.inner.needsUpdate = true;
      }
      p.inner.opacity = group ? 0.12 : 1;
      p.inner.depthWrite = !group;
      p.flow.opacity = group ? 0.1 : 1;
      p.skin.opacity = group ? 0.05 : 0.16;
    }
  };
  focusApi.set = (ids) => {
    for (const f of focused)
      for (const inst of f.instances) {
        inst.halo.visible = false;
        inst.anim(idle(f), 0);
      }
    focused = [ids ?? []].flat().map((id) => COMP_OBJECTS.get(id)).filter(Boolean);
    for (const f of focused) for (const inst of f.instances) inst.halo.visible = true;
    return focused;
  };
}

export const COMP_OBJECTS = new Map();
const focusApi = { set: () => null };
const isoApi = { set: () => null };
const LAMPS = [];
export const isolate = (group) => isoApi.set(group ?? null);
export const focusComponent = (id) => focusApi.set(id);

// Surimpressions pédagogiques (pas de puce de couche) : forces et tourbillons marginaux.
export function buildOverlays(viewer) {
  const forces = new THREE.Group();
  const arrow = (dir, origin, len, color, label) => {
    const a = new THREE.ArrowHelper(new THREE.Vector3(...dir).normalize(), new THREE.Vector3(...origin), len, color, len * 0.18, len * 0.09);
    a.line.material.linewidth = 2;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, len * 0.82, 10), new THREE.MeshBasicMaterial({ color }));
    shaft.position.y = (len * 0.82) / 2;
    a.add(shaft);
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 64;
    const x = c.getContext("2d");
    x.font = "600 34px system-ui, sans-serif";
    x.fillStyle = "#" + new THREE.Color(color).getHexString();
    x.textAlign = "center";
    x.fillText(label, 128, 44);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true }));
    sp.scale.set(8, 2, 1);
    sp.position.y = len + 1.6;
    sp.renderOrder = 11;
    a.add(sp);
    return a;
  };
  const cg = [-30.5, -0.4, 0];
  forces.add(arrow([0, 1, 0], [-30.0, 2.5, 0], 13, 0x4cc2ff, tl("Portance", "Lift")));
  const weight = arrow([0, -1, 0], [cg[0] - 1, -3.2, 0], 12, 0xff6b6b, tl("Poids", "Weight"));
  weight.userData.kind = "weight"; // kept vertical when the aircraft banks (flight demos)
  forces.add(weight);
  forces.add(arrow([1, 0, 0], [-24, -2.95, 12.5], 10, 0x5fd38d, tl("Poussée", "Thrust")));
  forces.add(arrow([-1, 0, 0], [-67.5, 0.9, 0], 9, 0xffb648, tl("Traînée", "Drag")));
  forces.add(arrow([0, -1, 0], [-62, 6.0, 0], 4, 0xc084fc, tl("Déportance", "Tail downforce")));
  forces.traverse((o) => {
    if (o.material) {
      o.material.depthTest = false;
      o.material.transparent = true;
    }
    o.renderOrder = 12;
  });
  viewer.addLayer("forces", forces);

  const vortex = new THREE.Group();
  const vortexTracers = [];
  const mat = new THREE.MeshBasicMaterial({ color: 0x8fd8ff, transparent: true, opacity: 0.85 });
  for (const s of [1, -1]) {
    const tip = wingPoint(31.5, 0.9, 0);
    const pts = [];
    for (let i = 0; i <= 260; i++) {
      const k = i / 260;
      const a = k * Math.PI * 2 * 9 * s;
      const r = 0.35 + 1.4 * Math.min(1, k * 3);
      pts.push(new THREE.Vector3(tip.x - k * 70, tip.y + 0.2 + r * Math.sin(a) - k * 4, s * tip.z - s * 0.8 * k + r * Math.cos(a)));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    vortex.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 600, 0.14, 6, false), mat));
    // tracer particles running down the vortex core, so the rotation and drift can be seen
    const n = 160;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const dots = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xe8f6ff, size: 0.45, transparent: true, opacity: 0.95, depthWrite: false }));
    dots.frustumCulled = false;
    vortex.add(dots);
    vortexTracers.push({ curve, geo, n });
  }
  // déflexion vers le bas derrière l'aile (downwash)
  for (let z = -24; z <= 24; z += 6) {
    if (Math.abs(z) < 4) continue;
    const p0 = new THREE.Vector3(-26 - Math.abs(z) * 0.62, 1.5, z);
    vortex.add(new THREE.ArrowHelper(new THREE.Vector3(-1, -0.35, 0).normalize(), p0, 9, 0x8fd8ff, 1.2, 0.6));
  }
  viewer.addLayer("vortex", vortex);
  let t = 0;
  viewer.tickers.push((dt) => {
    t += dt;
    mat.opacity = 0.35 + 0.15 * Math.sin(t * 3);
    if (!vortex.visible) return;
    const p = new THREE.Vector3();
    for (const { curve, geo, n } of vortexTracers) {
      const arr = geo.attributes.position.array;
      for (let i = 0; i < n; i++) {
        curve.getPointAt((i / n + t * 0.035) % 1, p);
        arr[i * 3] = p.x;
        arr[i * 3 + 1] = p.y;
        arr[i * 3 + 2] = p.z;
      }
      geo.attributes.position.needsUpdate = true;
    }
  });
}
