// Scène 3D : rendu, décor, caméra, sélection des pièces, surbrillance, couches de systèmes, animations.
// Two aircraft share the scene: the A350 (built at start) and the light aircraft (built on first use).
import * as THREE from "three";
import { OrbitControls } from "../vendor/addons/OrbitControls.js";
import { buildA350, DIM } from "./a350.js";
import { makeRenderer } from "./gl.js";
import { apronMaps, canvas as makeCanvas, countryMap, rng, texture } from "./tex.js";

const HL = new THREE.Color(0xe0408f); // chart magenta: the active item
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const HAZE = new THREE.Color(0xcfd8de);
const STUDIO = new THREE.Color(0x12161b); // backdrop of the see-through mode

const SKY_FRAG = `uniform vec3 sun; uniform vec3 zen; uniform vec3 mid; uniform vec3 hor; uniform vec3 low; uniform float clouds; varying vec3 vDir;
  float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 6; i++) { s += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; } return s; }
  void main(){
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 c = mix(mix(hor, mid, smoothstep(0.0, 0.22, h)), zen, smoothstep(0.12, 0.95, h));
    float s = max(dot(d, normalize(sun)), 0.0);
    c += vec3(1.0, 0.93, 0.8) * (0.22 * pow(s, 8.0) + 0.5 * pow(s, 180.0));
    if (h > 0.01 && clouds > 0.0) {
      vec2 p = d.xz / (h + 0.09) * 0.95;
      float w = fbm(p * 0.7 + 4.0);
      float cu = smoothstep(0.53, 0.82, fbm(p * 1.4 + w * 1.7)) * smoothstep(0.02, 0.2, h);
      float lit = fbm(p * 1.4 + w * 1.7 + sun.xz * 0.12);
      vec3 cl = mix(vec3(0.72, 0.78, 0.86), vec3(1.0), clamp(1.25 - lit * 0.75, 0.0, 1.0));
      float ci = 0.28 * smoothstep(0.45, 0.8, fbm(vec2(p.x * 0.5 + p.y * 0.3, p.y * 2.4) + 9.0)) * smoothstep(0.12, 0.5, h);
      c = mix(c, vec3(0.97, 0.985, 1.0), ci * clouds);
      c = mix(c, cl, cu * 0.85 * clouds);
    }
    c = mix(c, low, smoothstep(0.004, -0.03, h));
    gl_FragColor = vec4(c, 1.0);
  }`;

export function createViewer(canvas, { onPick, onHover } = {}) {
  const renderer = makeRenderer({ canvas, antialias: true, alpha: false, logarithmicDepthBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const wide = Math.min(window.innerWidth, window.innerHeight) > 700;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(HAZE.clone(), 190, 680);

  // ciel de jour, calculé une fois dans une carte cubique (fond) et une seconde, avec le sol clair, pour les reflets
  const SUN_DIR = new THREE.Vector3(34, 52, 40).normalize();
  let day = HAZE.clone();
  if (!renderer.noGL) {
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        sun: { value: SUN_DIR },
        zen: { value: new THREE.Color(0x2f6cab) },
        mid: { value: new THREE.Color(0x7fabd4) },
        hor: { value: HAZE },
        low: { value: HAZE },
        clouds: { value: 1 },
      },
      vertexShader: `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: SKY_FRAG,
    });
    const bake = new THREE.Scene();
    bake.add(new THREE.Mesh(new THREE.SphereGeometry(50, 64, 32), mat));
    const shoot = (size) => {
      const rt = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: false });
      new THREE.CubeCamera(0.1, 100, rt).update(renderer, bake);
      return rt;
    };
    day = shoot(wide ? 1024 : 512).texture;
    mat.uniforms.low.value = new THREE.Color(0xa29f98);
    mat.uniforms.zen.value = new THREE.Color(0x8fa5ba);
    mat.uniforms.mid.value = new THREE.Color(0xbccad5);
    mat.uniforms.hor.value = new THREE.Color(0xe2e4e2);
    mat.uniforms.clouds.value = 0.6;
    const src = shoot(128);
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromCubemap(src.texture).texture;
    scene.environmentIntensity = 0.8;
    src.dispose();
    pm.dispose();
    mat.dispose();
  }
  scene.background = day;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.3, 1400);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 4;
  controls.maxDistance = 220;
  controls.maxPolarAngle = Math.PI * 0.94;

  // lumières : soleil avec ombres, remplissage du ciel et du sol
  const hemi = new THREE.HemisphereLight(0xe4ebf2, 0x9a958c, 0.3);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffeedb, 3.4);
  sun.position.copy(SUN_DIR).multiplyScalar(80);
  sun.castShadow = true;
  sun.shadow.mapSize.set(wide ? 4096 : 2048, wide ? 4096 : 2048);
  sun.shadow.bias = -0.0002;
  sun.shadow.normalBias = 0.025;
  sun.shadow.radius = 2.5;
  scene.add(sun);
  scene.add(sun.target);
  const setShadow = (r) => {
    Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 220 });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.normalBias = r > 20 ? 0.025 : 0.006;
  };
  setShadow(48);
  const rimLight = new THREE.DirectionalLight(0xcfe2ff, 0.35);
  rimLight.position.set(-50, 20, -40);
  scene.add(rimLight);

  // modèle (recentré sur le milieu du fuselage)
  const a350 = buildA350();
  // rig : pivot au contact de l'essieu arrière du train principal (rotation au décollage, arrondi)
  const PIVOT = new THREE.Vector3(-2.2, DIM.ground, 0);
  const rig = new THREE.Group();
  rig.position.copy(PIVOT);
  const world = new THREE.Group();
  world.position.set(DIM.length / 2 - PIVOT.x, -PIVOT.y, 0);
  world.add(a350.root);
  rig.add(world);
  scene.add(rig);
  let model = a350;

  // ------------------------------------------------------------ sol et décor
  const apronGroup = new THREE.Group();
  scene.add(apronGroup);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(900, 96), new THREE.MeshStandardMaterial({ ...apronMaps([60, 60]), metalness: 0, envMapIntensity: 0.55 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = DIM.ground;
  ground.receiveShadow = true;
  apronGroup.add(ground);
  // lisière lointaine : arbres et hangars, à peine lisibles dans la brume
  {
    const [c, g] = makeCanvas(4096, 128);
    const R = rng(5);
    for (const [x, w, h] of [[360, 170, 40], [540, 110, 30], [1860, 260, 48], [3000, 130, 34], [3140, 30, 84]]) {
      g.fillStyle = "#b9c0c5";
      g.fillRect(x, 128 - h, w, h);
      g.fillStyle = "#a3acb3";
      g.fillRect(x, 128 - h, w, 5);
    }
    for (let k = 0; k < 2; k++)
      for (let x = -20; x < 4110; x += 5 + R() * 5) {
        const r = 7 + R() * 9;
        const h = 6 + 13 * Math.abs(Math.sin(x * 0.0047 + k) * Math.cos(x * 0.0121)) + R() * 6;
        g.fillStyle = `rgba(${132 + R() * 14 - k * 14},${146 + R() * 12 - k * 14},${142 + R() * 10 - k * 14},.9)`;
        g.beginPath();
        g.ellipse(x, 128 - h, r, r * 0.8, 0, 0, 7);
        g.rect(x - r, 128 - h, 2 * r, h + 2);
        g.fill();
      }
    const t = texture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.set(2, 1);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(640, 640, 34, 96, 1, true), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.BackSide, depthWrite: false, opacity: 0.55, fog: false }));
    ring.position.y = DIM.ground + 17;
    apronGroup.add(ring);
  }
  const paint = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const [yellow, white, red, black] = [0xe6ac1e, 0xe9ebec, 0xc4302b, 0x26282a].map(paint);
  const strip = (to, x0, z0, x1, z1, w, m, lift = 0.006) => {
    const o = new THREE.Mesh(new THREE.PlaneGeometry(Math.hypot(x1 - x0, z1 - z0), w), m);
    o.rotation.set(-Math.PI / 2, 0, -Math.atan2(z1 - z0, x1 - x0));
    o.position.set((x0 + x1) / 2, DIM.ground + lift, (z0 + z1) / 2);
    o.receiveShadow = true;
    to.add(o);
  };
  const decal = (to, text, x, z, size, color, turn = 0) => {
    const [c, g] = makeCanvas(512, 256);
    g.font = '700 200px "B612", Arial, sans-serif';
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = color;
    g.fillText(text, 256, 136);
    const o = new THREE.Mesh(new THREE.PlaneGeometry(size * 2, size), new THREE.MeshStandardMaterial({ map: texture(c), transparent: true, roughness: 0.75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
    o.rotation.set(-Math.PI / 2, 0, turn);
    o.position.set(x, DIM.ground + 0.008, z);
    o.receiveShadow = true;
    to.add(o);
  };
  // poste de stationnement de l'A350 : axe d'entrée, barre d'arrêt, enveloppe de sécurité, voie de service
  const NOSE_X = DIM.length / 2 - 5.8;
  const stand = new THREE.Group();
  strip(stand, -260, 0, NOSE_X + 1.2, 0, 0.5, black, 0.004);
  strip(stand, -260, 0, NOSE_X + 1.2, 0, 0.22, yellow);
  strip(stand, NOSE_X, -2.6, NOSE_X, 2.6, 0.32, yellow);
  decal(stand, "24", NOSE_X + 6.5, 0, 4.2, "#e6ac1e", -Math.PI / 2);
  const safety = new THREE.Group();
  stand.add(safety);
  for (const s of [1, -1]) {
    strip(safety, NOSE_X + 11, 6 * s, NOSE_X + 11, 26 * s, 0.22, red);
    strip(safety, NOSE_X + 11, 26 * s, -8, 40 * s, 0.22, red);
    strip(safety, -8, 40 * s, -52, 40 * s, 0.22, red);
  }
  strip(stand, NOSE_X + 14, -90, NOSE_X + 14, 90, 0.18, white);
  for (let z = -90; z < 90; z += 6) strip(stand, NOSE_X + 18.5, z, NOSE_X + 18.5, z + 3, 0.16, white);
  strip(stand, NOSE_X + 23, -90, NOSE_X + 23, 90, 0.18, white);
  strip(stand, -70, -200, -70, 200, 0.55, black, 0.003);
  strip(stand, -70, -200, -70, 200, 0.24, yellow, 0.005);
  apronGroup.add(stand);
  // poste d'aviation légère : axe et repères d'amarrage
  const lightStand = new THREE.Group();
  strip(lightStand, -90, 0, 4.4, 0, 0.16, yellow);
  strip(lightStand, 2.2, -1.1, 2.2, 1.1, 0.16, yellow);
  for (const z of [-3.4, 3.4]) {
    strip(lightStand, -0.9, z, 0.9, z, 0.1, white);
    strip(lightStand, 0, z - 0.45, 0, z + 0.45, 0.1, white);
  }
  lightStand.visible = false;
  apronGroup.add(lightStand);
  // ombre de contact douce sous le fuselage
  const ao = (() => {
    const [c, g] = makeCanvas(128, 128);
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(10,12,16,0.5)");
    gr.addColorStop(0.55, "rgba(10,12,16,0.2)");
    gr.addColorStop(1, "rgba(10,12,16,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(76, 20), new THREE.MeshBasicMaterial({ map: ao, transparent: true, depthWrite: false, fog: false }));
  blob.rotation.x = -Math.PI / 2;
  blob.position.set(0, DIM.ground + 0.01, 0);
  blob.renderOrder = 1;
  apronGroup.add(blob);

  // couches de systèmes (remplies par systems.js)
  const layers = new Map();
  const layerRoot = new THREE.Group();
  a350.root.add(layerRoot);
  const addLayer = (id, object) => {
    object.visible = false;
    layerRoot.add(object);
    layers.set(id, object);
  };

  // ------------------------------------------------------------ matériaux de surbrillance et fantôme
  const meshesOf = (ids) => {
    const out = [];
    for (const id of ids) {
      const p = model.registry.parts.get(id) ?? a350.registry.parts.get(id);
      if (p) for (const o of p.objects) o.traverse((m) => m.isMesh && out.push(m));
    }
    return out;
  };
  const allMeshes = [];
  const register = (mdl) => {
    for (const p of mdl.registry.parts.values())
      for (const o of p.objects)
        o.traverse((m) => {
          if (!m.isMesh || m.userData.base) return;
          m.userData.base = m.material;
          allMeshes.push(m);
        });
  };
  register(a350);
  const tinted = new Map();
  // see-through skin: one shared material, faint in the middle, brighter where the surface turns away
  const ghostMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xb4cce4, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  ghostMat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>", "float rimK = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));\ndiffuseColor.a = 0.035 + 0.5 * pow(rimK, 2.6);\noutgoingLight = totalEmissiveRadiance;\n#include <opaque_fragment>");
  };
  // a large selected area takes a lighter tint: the accent marks it without repainting the aircraft
  const broad = (m) => {
    if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
    return m.geometry.boundingSphere.radius > (model === a350 ? 6 : 1.7);
  };
  const tint = (mat, mode) => {
    if (mode === "ghost") return ghostMat;
    const key = mat.uuid + mode;
    if (!tinted.has(key)) {
      const c = mat.clone();
      const lit = !!mat.emissive; // unlit materials only take the tint
      if (mode === "hl" || mode === "hlw") {
        c.color = mat.color.clone().lerp(HL, mode === "hl" ? 0.4 : 0.16);
        if (lit) c.emissive = HL.clone().multiplyScalar(mode === "hl" ? 0.12 : 0.05);
      } else if (lit) c.emissive = HL.clone().multiplyScalar(0.14);
      tinted.set(key, c);
    }
    return tinted.get(key);
  };
  let selected = new Set();
  let hovered = null;
  let ghost = false;
  let studio = false;
  const repaint = () => {
    for (const m of allMeshes) {
      const id = m.userData.part;
      const base = m.userData.base;
      if (selected.has(id)) m.material = tint(base, broad(m) ? "hlw" : "hl");
      else if (m.userData.keep) m.material = base;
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
    const d = exact ? wanted : (wanted ?? Math.max(6, size * 1.25)) * Math.max(1, wideness() / aspectNow());
    if (d > controls.maxDistance) controls.maxDistance = d * 1.15;
    const from = dir ? dir.clone().normalize() : camera.position.clone().sub(controls.target).normalize();
    flyTo(centre, centre.clone().add(from.multiplyScalar(d)));
  };
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  // stage aspect under which the camera moves back: an airliner is long, a bench model is about as tall as wide
  const wideness = () => (model === a350 ? 1.45 : others.get(craft)?.bench ? 1.12 : 1.3);
  const flyTo = (target, position, ms = 1100) => {
    if (still.matches) ms = 1;
    fly = { t0: performance.now(), ms, fromT: controls.target.clone(), toT: target, fromP: camera.position.clone(), toP: position };
  };
  const VIEWS_A350 = {
    overview: { target: [0, 1, 0], dir: [0.78, 0.24, 0.8], dist: 92 },
    front: { target: [28, -0.5, 0], dir: [1, 0.12, 0.25], dist: 38 },
    cockpit: { target: [30.5, 0.6, 0], dir: [1, 0.35, 0.6], dist: 14 },
    wing: { target: [4, -1, 14], dir: [0.15, 1.2, 0.55], dist: 42 },
    wingRear: { target: [0, -0.5, 13], dir: [-0.9, 0.55, 0.55], dist: 34 },
    engine: { target: [5.5, -3.9, 9.9], dir: [0.95, 0.3, 0.8], dist: 19 },
    tail: { target: [-25, 3, 0], dir: [-0.8, 0.45, 0.75], dist: 36 },
    gear: { target: [-1.2, -4.0, 0], dir: [-0.6, 0.02, 1], dist: 24 },
    below: { target: [0, -3, 0], dir: [0.3, -0.9, 0.5], dist: 80 },
    side: { target: [0, 1.5, 0], dir: [0, 0.08, 1], dist: 92 },
    top: { target: [0, 0, 0], dir: [0.02, 1, 0.01], dist: 105 },
    home: { target: [9.5, 1.2, 9], dir: [0.9, 0.085, 0.6], dist: 67 },
    wake: { target: [-20, -1, 0], dir: [-0.9, 0.75, 0.55], dist: 115 },
    skin: { target: [2, 0.5, 4], dir: [0.3, 0.5, 1], dist: 52 },
    root: { target: [4.5, -1, 4.5], dir: [0.6, 1.0, 0.9], dist: 27 },
  };
  let VIEWS = VIEWS_A350;
  const setView = (name, instant = false, zoom = 1) => {
    const v = VIEWS[name] ?? VIEWS.overview;
    const t = new THREE.Vector3(...v.target);
    if (model !== a350) t.add(model.root.position);
    else if (!name.startsWith("rwy")) t.add(rig.position).sub(PIVOT); // the aircraft may be rolling or flying
    const k = Math.max(1, wideness() / aspectNow());
    const p = t.clone().add(new THREE.Vector3(...v.dir).normalize().multiplyScalar(v.dist * k * zoom));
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
    const targets = model === a350 ? (craft === "both" ? [world, others.get("c172").model.root] : [world]) : [model.root];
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
    if (craft === "both") others.get("c172").model.spin(dt);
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
    // ombres : la caméra d'ombre suit l'avion
    const centre = model === a350 ? rig.position : model.root.position;
    sun.target.position.copy(centre);
    sun.position.copy(centre).addScaledVector(SUN_DIR, 80);
    renderer.render(scene, camera);
  });

  // environnements : aire de stationnement (défaut) ou grand décor de piste
  const ENV = {
    apron: { fogFar: 680, far: 1400 },
    runway: { fogFar: 16000, far: 20000 },
    air: { fogFar: 9500, far: 20000 },
  };
  let envName = "apron";
  // in flight: farmland about 3,000 ft below, built the first time it is needed
  let land = null;
  const setEnvironment = (name) => {
    const e = ENV[name] ?? ENV.apron;
    envName = name;
    if (name === "air" && !land && !renderer.noGL) {
      const map = countryMap(wide ? 2048 : 1024);
      map.repeat.set(9, 9);
      land = new THREE.Mesh(new THREE.CircleGeometry(14000, 72), new THREE.MeshBasicMaterial({ map, fog: true }));
      land.rotation.x = -Math.PI / 2;
      land.position.y = -900;
      scene.add(land);
    }
    if (land) land.visible = name === "air";
    backdrop();
    scene.fog.far = e.fogFar;
    scene.fog.near = name === "apron" ? 190 : name === "air" ? 1200 : 3000;
    camera.far = e.far;
    camera.updateProjectionMatrix();
    controls.maxDistance = name === "apron" ? 220 : 12000;
  };
  // ------------------------------------------------------------ objet affiché
  // The A350 is always there; other models (light aircraft, engines on a stand) are built on first use.
  // spec: { build() → model, shadow: half width of the shadow map (m), min, max: orbit limits, bench: studio backdrop }
  let craft = "a350";
  const others = new Map();
  const addModel = (name, spec) => others.set(name, spec);
  const bench = new THREE.Group();
  bench.visible = false;
  {
    const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.ShadowMaterial({ opacity: 0.12 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    bench.add(floor);
    scene.add(bench);
  }
  const benchBg = new THREE.Color(0xe4e7ea);
  const ensure = (name) => {
    const o = others.get(name);
    if (o && !o.model) {
      o.model = o.build();
      register(o.model);
      scene.add(o.model.root);
    }
    return o;
  };
  const backdrop = () => {
    const b = !!others.get(craft)?.bench;
    scene.background = ghost || studio ? STUDIO : b ? benchBg : day;
    scene.fog.color.copy(ghost || studio ? STUDIO : HAZE);
    apronGroup.visible = !ghost && !studio && !b && envName === "apron";
    bench.visible = b && !ghost;
  };
  // name: "a350", "c172", "both" (home page: the two aircraft side by side, to scale) or a bench model
  const useModel = (name) => {
    if (name === craft) return;
    const o = name === "a350" ? null : ensure(name === "both" ? "c172" : name);
    craft = name;
    hovered = null;
    rig.visible = name === "a350" || name === "both";
    for (const [n, x] of others) if (x.model) x.model.root.visible = n === name || (name === "both" && n === "c172");
    if (o) {
      o.model.root.position.set(...(name === "both" ? [37, DIM.ground, 19] : [0, o.bench ? 0 : DIM.ground, 0]));
      o.model.root.rotation.y = name === "both" ? 0.35 : 0;
    }
    model = name === "a350" || name === "both" ? a350 : o.model;
    VIEWS = model.views ?? VIEWS_A350;
    const big = model === a350;
    stand.visible = big;
    safety.visible = name === "a350";
    lightStand.visible = name === "c172";
    blob.visible = big || name === "c172";
    blob.scale.set(big ? 1 : 0.11, big ? 1 : 0.2, 1);
    if (o?.bench) bench.position.y = o.floor ?? -0.45;
    setShadow(big ? 48 : (o.shadow ?? 9));
    controls.minDistance = big ? 4 : (o.min ?? 1.2);
    controls.maxDistance = big ? 220 : (o.max ?? 60);
    camera.near = big ? 0.3 : (o.near ?? 0.1);
    camera.updateProjectionMatrix();
    tween = null;
    loop = null;
    backdrop();
    repaint();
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
    get model() {
      return model;
    },
    a350,
    addModel,
    useModel,
    get craft() {
      return craft;
    },
    // dark studio for exploded views (nothing to sink into the ground)
    setStudio(on) {
      studio = !!on;
      backdrop();
    },
    setBenchColor(hex) {
      benchBg.set(hex);
    },
    camera,
    controls,
    scene,
    addLayer,
    layers,
    tickers,
    setView,
    get VIEWS() {
      return VIEWS;
    },
    animateTo,
    setLoop,
    cancelTween: () => (tween = null),
    frameBox: (box, opts) => frameBox(box, opts),
    aspectNow: () => aspectNow(),
    // close-up inspection of a small object (cut-away equipment): shorter near plane and orbit limit
    isClose: () => camera.near < 0.1,
    setClose(on) {
      camera.near = on ? 0.03 : model === a350 ? 0.3 : 0.05;
      camera.updateProjectionMatrix();
      controls.minDistance = on ? 0.4 : model === a350 ? 4 : (others.get(craft)?.min ?? 1.2);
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
      const shown = 2 * dist * Math.max(1, wideness() / aspectNow()) * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); // height seen at the object
      box.translate(new THREE.Vector3(0, (inset / 2 / (canvas.clientHeight || 1)) * shown, 0));
      frameBox(box, { dir, dist });
    },
    select(ids = []) {
      selected = new Set(ids);
      repaint();
    },
    // see-through mode: dark studio backdrop, so that coloured circuits read like an X-ray
    setGhost(on) {
      ghost = on;
      backdrop();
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
    partLabel: (id) => (model.registry.parts.get(id) ?? a350.registry.parts.get(id) ?? [...others.values()].map((o) => o.model?.registry.parts.get(id)).find(Boolean))?.label ?? id,
  };
}
