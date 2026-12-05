// Scène 3D : rendu, caméra, sélection des pièces, surbrillance, couches de systèmes, animations.
import * as THREE from "three";
import { OrbitControls } from "../vendor/addons/OrbitControls.js";
import { buildA350, DIM } from "./a350.js";

const HL = new THREE.Color(0x4cc2ff);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function createViewer(canvas, { onPick, onHover } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0e1116);
  scene.fog = new THREE.Fog(0x0e1116, 140, 320);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.3, 900);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 4;
  controls.maxDistance = 220;
  controls.maxPolarAngle = Math.PI * 0.94;

  // lumières
  scene.add(new THREE.HemisphereLight(0xdfe8f5, 0x20242b, 1.25));
  const sun = new THREE.DirectionalLight(0xffffff, 2.3);
  sun.position.set(30, 60, 40);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -50, right: 50, top: 50, bottom: -50, near: 1, far: 200 });
  sun.shadow.bias = -0.0004;
  scene.add(sun);
  scene.add(sun.target);
  const rim = new THREE.DirectionalLight(0x9fc4ff, 0.7);
  rim.position.set(-50, 20, -40);
  scene.add(rim);

  // modèle (recentré sur le milieu du fuselage)
  const model = buildA350();
  const world = new THREE.Group();
  world.position.x = DIM.length / 2;
  world.add(model.root);
  scene.add(world);
  sun.target.position.set(0, 0, 0);

  // sol
  const ground = new THREE.Mesh(new THREE.CircleGeometry(600, 64), new THREE.MeshStandardMaterial({ color: 0x151920, roughness: 0.95 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = DIM.ground;
  ground.receiveShadow = true;
  scene.add(ground);
  const grid = new THREE.GridHelper(200, 100, 0x2a313c, 0x1d232c);
  grid.position.y = DIM.ground + 0.01;
  scene.add(grid);

  // couches de systèmes (remplies par systems.js)
  const layers = new Map();
  const layerRoot = new THREE.Group();
  model.root.add(layerRoot);
  const addLayer = (id, object) => {
    object.visible = false;
    layerRoot.add(object);
    layers.set(id, object);
  };

  // ------------------------------------------------------------ matériaux de surbrillance et fantôme
  const meshesOf = (ids) => {
    const out = [];
    for (const id of ids) {
      const p = model.registry.parts.get(id);
      if (p) for (const o of p.objects) o.traverse((m) => m.isMesh && out.push(m));
    }
    return out;
  };
  const allMeshes = [];
  for (const p of model.registry.parts.values()) for (const o of p.objects) o.traverse((m) => m.isMesh && allMeshes.push(m));
  for (const m of allMeshes) m.userData.base = m.material;
  const tinted = new Map();
  const tint = (mat, mode) => {
    const key = mat.uuid + mode;
    if (!tinted.has(key)) {
      const c = mat.clone();
      if (mode === "hl") {
        c.color = mat.color.clone().lerp(HL, 0.55);
        c.emissive = HL.clone().multiplyScalar(0.28);
      } else if (mode === "hover") {
        c.emissive = HL.clone().multiplyScalar(0.12);
      } else {
        c.transparent = true;
        c.opacity = 0.13;
        c.depthWrite = false;
      }
      tinted.set(key, c);
    }
    return tinted.get(key);
  };
  let selected = new Set();
  let hovered = null;
  let ghost = false;
  const repaint = () => {
    for (const m of allMeshes) {
      const id = m.userData.part;
      const base = m.userData.base;
      if (selected.has(id)) m.material = tint(base, "hl");
      else if (hovered === id) m.material = tint(base, ghost ? "ghost" : "hover");
      else m.material = ghost ? tint(base, "ghost") : base;
      m.castShadow = !ghost || selected.has(id);
    }
  };

  // ------------------------------------------------------------ caméra
  let fly = null;
  const frameBox = (box, { dir, dist: wanted } = {}) => {
    const centre = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3()).length();
    const d = (wanted ?? Math.max(6, size * 1.25)) * Math.max(1, 1.45 / camera.aspect);
    const from = dir ? dir.clone().normalize() : camera.position.clone().sub(controls.target).normalize();
    flyTo(centre, centre.clone().add(from.multiplyScalar(d)));
  };
  const flyTo = (target, position, ms = 1100) => {
    fly = { t0: performance.now(), ms, fromT: controls.target.clone(), toT: target, fromP: camera.position.clone(), toP: position };
  };
  const VIEWS = {
    overview: { target: [0, 0, 0], dir: [0.72, 0.42, 0.85], dist: 95 },
    front: { target: [28, -0.5, 0], dir: [1, 0.12, 0.25], dist: 38 },
    cockpit: { target: [30.5, 0.6, 0], dir: [1, 0.35, 0.6], dist: 14 },
    wing: { target: [4, -1, 14], dir: [0.15, 1.2, 0.55], dist: 42 },
    wingRear: { target: [0, -0.5, 13], dir: [-0.9, 0.55, 0.55], dist: 34 },
    engine: { target: [5.5, -3.9, 9.9], dir: [0.95, 0.3, 0.8], dist: 19 },
    tail: { target: [-25, 3, 0], dir: [-0.8, 0.45, 0.75], dist: 36 },
    gear: { target: [-1.2, -4.0, 0], dir: [-0.6, -0.05, 1], dist: 24 },
    below: { target: [0, -3, 0], dir: [0.3, -0.9, 0.5], dist: 80 },
    side: { target: [0, 1.5, 0], dir: [0, 0.08, 1], dist: 92 },
    top: { target: [0, 0, 0], dir: [0.02, 1, 0.01], dist: 105 },
    wake: { target: [-20, -1, 0], dir: [-0.9, 0.75, 0.55], dist: 115 },
  };
  const setView = (name, instant = false) => {
    const v = VIEWS[name] ?? VIEWS.overview;
    const t = new THREE.Vector3(...v.target);
    const k = Math.max(1, 1.45 / camera.aspect);
    const p = t.clone().add(new THREE.Vector3(...v.dir).normalize().multiplyScalar(v.dist * k));
    if (instant) {
      controls.target.copy(t);
      camera.position.copy(p);
    } else flyTo(t, p);
  };
  setView("overview", true);

  // ------------------------------------------------------------ animation de l'état
  let tween = null;
  const animateTo = (target, ms = 1600) => {
    const from = { ...model.state };
    const to = { ...model.state, ...target };
    tween = { t0: performance.now(), ms, from, to };
  };
  let loop = null; // séquences cycliques (ex. gauchissement)
  const setLoop = (fn) => (loop = fn);

  // ------------------------------------------------------------ sélection
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pickAt = (x, y) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const targets = [world];
    const hits = ray.intersectObjects(targets, true).filter((h) => {
      let o = h.object;
      while (o) {
        if (!o.visible) return false;
        o = o.parent;
      }
      return h.object.userData.part || h.object.userData.sys;
    });
    if (!hits.length) return null;
    if (ghost) {
      const sys = hits.find((h) => h.object.userData.sys);
      if (sys) return { sys: sys.object.userData.sys, point: sys.point };
    }
    const h = hits[0];
    return h.object.userData.part ? { part: h.object.userData.part, point: h.point } : { sys: h.object.userData.sys, point: h.point };
  };
  let down = null;
  canvas.addEventListener("pointerdown", (e) => (down = { x: e.clientX, y: e.clientY }));
  canvas.addEventListener("pointerup", (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return;
    onPick?.(pickAt(e.clientX, e.clientY));
  });
  let hoverQueued = null;
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    hoverQueued = { x: e.clientX, y: e.clientY };
  });
  canvas.addEventListener("pointerleave", () => {
    hoverQueued = null;
    if (hovered) {
      hovered = null;
      repaint();
    }
    onHover?.(null);
  });

  // ------------------------------------------------------------ boucle
  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.floor(w * renderer.getPixelRatio()) || canvas.height !== Math.floor(h * renderer.getPixelRatio())) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  };
  let last = performance.now();
  const tickers = [];
  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    resize();
    if (fly) {
      const k = Math.min(1, (now - fly.t0) / fly.ms);
      const e = ease(k);
      controls.target.lerpVectors(fly.fromT, fly.toT, e);
      camera.position.lerpVectors(fly.fromP, fly.toP, e);
      if (k >= 1) fly = null;
    }
    if (tween) {
      const k = Math.min(1, (now - tween.t0) / tween.ms);
      const e = ease(k);
      for (const key of Object.keys(tween.to)) model.state[key] = tween.from[key] + (tween.to[key] - tween.from[key]) * e;
      if (k >= 1) tween = null;
      model.apply();
    } else if (loop) {
      loop(now / 1000, model.state);
      model.apply();
    }
    model.spin(dt);
    for (const t of tickers) t(dt, now / 1000);
    if (hoverQueued) {
      const hit = pickAt(hoverQueued.x, hoverQueued.y);
      const id = hit?.part ?? null;
      if (id !== hovered) {
        hovered = id;
        repaint();
      }
      onHover?.(hit, hoverQueued);
      hoverQueued = null;
    }
    controls.update();
    renderer.render(scene, camera);
  });

  return {
    model,
    camera,
    controls,
    scene,
    addLayer,
    layers,
    tickers,
    setView,
    VIEWS,
    animateTo,
    setLoop,
    select(ids = []) {
      selected = new Set(ids);
      repaint();
    },
    setGhost(on) {
      ghost = on;
      repaint();
    },
    setLayers(ids = []) {
      for (const [id, o] of layers) o.visible = ids.includes(id);
    },
    frameParts(ids, opts) {
      scene.updateMatrixWorld(true);
      const box = new THREE.Box3();
      for (const m of meshesOf(ids)) box.expandByObject(m);
      if (!box.isEmpty()) frameBox(box, opts);
    },
    frameObjects(objects, { min = 6 } = {}) {
      scene.updateMatrixWorld(true);
      const box = new THREE.Box3();
      for (const o of objects) box.expandByObject(o);
      if (box.isEmpty()) return;
      const size = box.getSize(new THREE.Vector3()).length();
      frameBox(box, { dist: Math.max(min, size * 1.3) });
    },
    partIds: () => [...model.registry.parts.keys()],
    partLabel: (id) => model.registry.parts.get(id)?.label ?? id,
  };
}
