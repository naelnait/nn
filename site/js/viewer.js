// Scène 3D : rendu, caméra, sélection des pièces, surbrillance, couches de systèmes, animations.
import * as THREE from "three";
import { OrbitControls } from "../vendor/addons/OrbitControls.js";
import { buildA350, DIM } from "./a350.js";
import { makeRenderer } from "./gl.js";

const HL = new THREE.Color(0x4cc2ff);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function createViewer(canvas, { onPick, onHover } = {}) {
  const renderer = makeRenderer({ canvas, antialias: true, alpha: false, logarithmicDepthBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const HORIZON = new THREE.Color(0x3b4a5e);
  scene.background = HORIZON.clone();
  scene.fog = new THREE.Fog(HORIZON, 160, 520);

  // ciel : dôme en dégradé (zénith bleu nuit → horizon clair, lueur côté soleil)
  const SUN_DIR = new THREE.Vector3(30, 60, 40).normalize();
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    uniforms: { sun: { value: SUN_DIR }, zen: { value: new THREE.Color(0x0b1526) }, hor: { value: HORIZON }, glow: { value: new THREE.Color(0xc9a27a) } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 sun; uniform vec3 zen; uniform vec3 hor; uniform vec3 glow; varying vec3 vDir;
      void main(){
        float h = clamp(vDir.y, -0.2, 1.0);
        vec3 c = mix(hor, zen, pow(clamp(h, 0.0, 1.0), 0.55));
        float s = max(dot(normalize(vDir), normalize(sun)), 0.0);
        c += glow * (0.35 * pow(s, 6.0) + 0.6 * pow(s, 64.0)) * (1.0 - 0.6 * clamp(h, 0.0, 1.0));
        c = mix(c, hor * 0.9, smoothstep(0.02, -0.2, h));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 24), skyMat); // suit la caméra (voir boucle)
  sky.renderOrder = -10;
  scene.add(sky);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.3, 900);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 4;
  controls.maxDistance = 220;
  controls.maxPolarAngle = Math.PI * 0.94;

  // éclairage d'environnement : le même ciel, plus deux « softbox », filtré en PMREM pour les reflets
  {
    const envScene = new THREE.Scene();
    envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), skyMat));
    const box = (w, h, pos, intensity, color = 0xffffff) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide }));
      m.position.copy(pos);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    };
    box(30, 12, SUN_DIR.clone().multiplyScalar(40), 6, 0xfff1dc);
    box(60, 8, new THREE.Vector3(-30, 25, -25), 1.4, 0xbcd4ff);
    box(80, 30, new THREE.Vector3(0, -38, 0), 0.25, 0x6b6f76); // sol réfléchi
    if (!renderer.noGL) {
      const pm = new THREE.PMREMGenerator(renderer);
      scene.environment = pm.fromScene(envScene, 0.03).texture;
      scene.environmentIntensity = 0.85;
      pm.dispose();
    }
  }

  // lumières
  scene.add(new THREE.HemisphereLight(0xcfdcf0, 0x2a2d33, 0.45));
  const sun = new THREE.DirectionalLight(0xfff4e6, 2.6);
  sun.position.copy(SUN_DIR).multiplyScalar(80);
  sun.castShadow = true;
  const bigShadow = Math.min(window.innerWidth, window.innerHeight) > 700;
  sun.shadow.mapSize.set(bigShadow ? 4096 : 2048, bigShadow ? 4096 : 2048);
  Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 1, far: 220 });
  sun.shadow.bias = -0.0002;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 3;
  scene.add(sun);
  scene.add(sun.target);
  const rim = new THREE.DirectionalLight(0x9fc4ff, 0.7);
  rim.position.set(-50, 20, -40);
  scene.add(rim);

  // modèle (recentré sur le milieu du fuselage)
  const model = buildA350();
  // rig : pivot au contact de l'essieu arrière du train principal (rotation au décollage, arrondi)
  const PIVOT = new THREE.Vector3(-2.2, DIM.ground, 0);
  const rig = new THREE.Group();
  rig.position.copy(PIVOT);
  const world = new THREE.Group();
  world.position.set(DIM.length / 2 - PIVOT.x, -PIVOT.y, 0);
  world.add(model.root);
  rig.add(world);
  scene.add(rig);
  sun.target.position.set(0, 0, 0);

  // sol : aire de stationnement en dalles de béton, ligne axiale jaune, ombre de contact
  const apron = (() => {
    const S = 1024;
    const c = document.createElement("canvas");
    c.width = c.height = S;
    const g = c.getContext("2d");
    g.fillStyle = "#4a4f57";
    g.fillRect(0, 0, S, S);
    // grain du béton
    for (let i = 0; i < 26000; i++) {
      const v = 60 + Math.random() * 30;
      g.fillStyle = `rgba(${v},${v + 3},${v + 8},${0.05 + Math.random() * 0.08})`;
      g.fillRect(Math.random() * S, Math.random() * S, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
    // dalles 4 × 4 (une dalle = 5 m) avec teinte légèrement variable et joints
    const n = 4;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        g.fillStyle = `rgba(${Math.random() < 0.5 ? "255,255,255" : "0,0,0"},${Math.random() * 0.018})`;
        g.fillRect((i * S) / n, (j * S) / n, S / n, S / n);
      }
    g.strokeStyle = "rgba(24,26,30,0.4)";
    g.lineWidth = 2;
    for (let i = 0; i <= n; i++) {
      g.beginPath();
      g.moveTo((i * S) / n, 0);
      g.lineTo((i * S) / n, S);
      g.moveTo(0, (i * S) / n);
      g.lineTo(S, (i * S) / n);
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1200 / 20, 1200 / 20);
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  })();
  const ground = new THREE.Mesh(new THREE.CircleGeometry(600, 96), new THREE.MeshStandardMaterial({ map: apron, roughness: 0.92, metalness: 0, envMapIntensity: 0.4 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = DIM.ground;
  ground.receiveShadow = true;
  const apronGroup = new THREE.Group();
  scene.add(apronGroup);
  apronGroup.add(ground);
  // marquages : axe de roulage jaune (sous le train avant) et barre d'arrêt
  const paint = new THREE.MeshStandardMaterial({ color: 0xd8a422, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 });
  const line = new THREE.Mesh(new THREE.PlaneGeometry(240, 0.3), paint);
  line.rotation.x = -Math.PI / 2;
  line.position.set(-20, DIM.ground + 0.005, 0);
  line.receiveShadow = true;
  apronGroup.add(line);
  const stop = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 6), paint);
  stop.rotation.x = -Math.PI / 2;
  stop.position.set(DIM.length / 2 - 4.2, DIM.ground + 0.006, 0);
  stop.receiveShadow = true;
  apronGroup.add(stop);
  // ombre de contact douce sous le fuselage
  const ao = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(0,0,0,0.55)");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(78, 22), new THREE.MeshBasicMaterial({ map: ao, transparent: true, depthWrite: false, fog: false }));
  blob.rotation.x = -Math.PI / 2;
  blob.position.set(0, DIM.ground + 0.01, 0);
  blob.renderOrder = 1;
  apronGroup.add(blob);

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
  // aspect of the canvas as laid out now (camera.aspect only follows at the next frame: a route shown
  // straight after page load would otherwise be framed for the wrong shape)
  const aspectNow = () => (canvas.clientWidth > 0 && canvas.clientHeight > 0 ? canvas.clientWidth / canvas.clientHeight : camera.aspect);
  // exact: dist is already fitted to the stage shape (no allowance for a narrow stage added)
  const frameBox = (box, { dir, dist: wanted, exact = false } = {}) => {
    const centre = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3()).length();
    const d = exact ? wanted : (wanted ?? Math.max(6, size * 1.25)) * Math.max(1, 1.45 / aspectNow());
    if (d > controls.maxDistance) controls.maxDistance = d * 1.15;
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
    skin: { target: [2, 0.5, 4], dir: [0.3, 0.5, 1], dist: 52 },
    root: { target: [4.5, -1, 4.5], dir: [0.6, 1.0, 0.9], dist: 27 },
  };
  const setView = (name, instant = false) => {
    const v = VIEWS[name] ?? VIEWS.overview;
    const t = new THREE.Vector3(...v.target);
    const k = Math.max(1, 1.45 / aspectNow());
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
  let paused = false;
  renderer.setAnimationLoop(() => {
    if (paused) return;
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
    sky.position.copy(camera.position);
    // ombres : la caméra d'ombre suit l'avion
    sun.target.position.copy(rig.position);
    sun.position.copy(rig.position).addScaledVector(SUN_DIR, 80);
    renderer.render(scene, camera);
  });

  // environnements : aire de stationnement (défaut) ou grand décor de piste
  const ENV = {
    apron: { fogFar: 520, far: 900, sky: 1 },
    runway: { fogFar: 16000, far: 20000, sky: 36 },
    air: { fogFar: 9000, far: 20000, sky: 36 },
  };
  let envName = "apron";
  const setEnvironment = (name) => {
    const e = ENV[name] ?? ENV.apron;
    envName = name;
    apronGroup.visible = name === "apron";
    scene.fog.far = e.fogFar;
    scene.fog.near = name === "apron" ? 160 : name === "air" ? 1200 : 3000;
    camera.far = e.far;
    camera.updateProjectionMatrix();
    sky.scale.setScalar(e.sky);
    controls.maxDistance = name === "apron" ? 220 : 12000;
  };
  const resetRig = () => {
    rig.position.copy(PIVOT);
    rig.rotation.set(0, 0, 0);
  };

  return {
    pause(on) {
      paused = !!on;
      canvas.style.visibility = on ? "hidden" : "";
      if (!on) last = performance.now();
    },
    rig,
    PIVOT,
    resetRig,
    setEnvironment,
    get environment() {
      return envName;
    },
    flyTo,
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
    cancelTween: () => (tween = null),
    frameBox: (box, opts) => frameBox(box, opts),
    aspectNow: () => aspectNow(),
    // close-up inspection of a small object (cut-away equipment): shorter near plane and orbit limit
    isClose: () => camera.near < 0.1,
    setClose(on) {
      camera.near = on ? 0.03 : 0.3;
      camera.updateProjectionMatrix();
      controls.minDistance = on ? 0.4 : 4;
    },
    // frames an object from the side its local +z axis points to (the open side of a cut-away model)
    // inset: height of the stage covered by the toolbar (px); the object is centred in what is left
    inspect(object, { scale = 2.6, up = 0.45, min = 1.1, inset = 0 } = {}) {
      scene.updateMatrixWorld(true);
      // solid parts only: light beams, glows and particles would throw the framing off
      const box = new THREE.Box3();
      const b = new THREE.Box3();
      object.traverseVisible((o) => {
        if (!o.isMesh || o.isInstancedMesh || o.userData.fx) return;
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        box.union(b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld));
      });
      if (box.isEmpty()) return;
      const e = object.matrixWorld.elements;
      const z = new THREE.Vector3(e[8], e[9], e[10]).normalize();
      const x = new THREE.Vector3(e[0], e[1], e[2]).normalize();
      const dir = z.add(x.multiplyScalar(0.25)).add(new THREE.Vector3(0, up, 0)).normalize();
      const dist = Math.max(min, box.getSize(new THREE.Vector3()).length() * scale);
      const shown = 2 * dist * Math.max(1, 1.45 / aspectNow()) * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); // height seen at the object
      box.translate(new THREE.Vector3(0, (inset / 2 / (canvas.clientHeight || 1)) * shown, 0));
      frameBox(box, { dir, dist });
    },
    select(ids = []) {
      selected = new Set(ids);
      repaint();
    },
    setGhost(on) {
      ghost = on;
      line.visible = stop.visible = !on; // marquages au sol masqués en transparence (lisibilité des circuits)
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
