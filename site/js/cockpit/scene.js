// 3D flight deck: a simplified two-crew glass cockpit (main instrument panel with five displays,
// pedestal display, standby instrument, glareshield with FCU and EFIS panels, pedestal with thrust
// levers, side sticks, seats, overhead panel) and an outside view whose horizon follows the
// aircraft attitude. Every display is a canvas redrawn from the flight model.
import * as THREE from "three";
import { OrbitControls } from "../../vendor/addons/OrbitControls.js";
import { createSim } from "./sim.js";
import { drawPFD, drawND, drawEWD, drawSD, drawISIS, drawFCU, marker, C } from "./displays.js";
import { DISPLAYS } from "./notes.js";
import { makeRenderer } from "../gl.js";

const D2R = Math.PI / 180;

export function createCockpit(stage, { onPick, onHover } = {}) {
  const canvas = document.createElement("canvas");
  canvas.className = "cockpit-canvas";
  stage.appendChild(canvas);
  const renderer = makeRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1526);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.02, 200);
  const HOME = { pos: new THREE.Vector3(0, 1.28, 0.95), target: new THREE.Vector3(0, 0.86, -0.95) };
  camera.position.copy(HOME.pos);
  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(HOME.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.minDistance = 0.25;
  controls.maxDistance = 2.4;
  controls.screenSpacePanning = true;
  controls.rotateSpeed = 0.55;
  controls.update();

  const sim = createSim("cruise");

  // ------------------------------------------------------------ materials
  const mat = (color, rough = 0.8, metal = 0.05) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  const M = {
    panel: mat(0x4a5663, 0.75),
    panelDark: mat(0x2e353f, 0.7),
    trim: mat(0x1f242b, 0.6),
    bezel: mat(0x15181c, 0.5, 0.2),
    floor: mat(0x23272d, 0.95),
    wall: mat(0x5d6976, 0.9),
    seat: mat(0x2b2f36, 0.95),
    seatCloth: mat(0x39404b, 1),
    metal: mat(0x9aa3ad, 0.35, 0.8),
    black: mat(0x0c0d0f, 0.6),
    knob: mat(0x1a1c20, 0.45, 0.3),
    handle: mat(0xd8dbe0, 0.5, 0.2),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xb8d8ff, transparent: true, opacity: 0.08, roughness: 0.05, metalness: 0, depthWrite: false }),
  };
  const add = (geo, material, x, y, z, parent = scene) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  const boxG = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  // rounded slab (for bezels, panels)
  const slab = (w, h, d, r = 0.012) => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -h / 2);
    s.lineTo(w / 2 - r, -h / 2);
    s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    s.lineTo(-w / 2 + r, h / 2);
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r);
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2, curveSegments: 4 });
    g.translate(0, 0, -d);
    return g;
  };

  // ------------------------------------------------------------ lights
  scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x2a2622, 0.9));
  const sun = new THREE.DirectionalLight(0xfff2dd, 1.6);
  sun.position.set(-2, 4, -3);
  scene.add(sun);
  const fill = new THREE.PointLight(0xffffff, 0.6, 4);
  fill.position.set(0, 1.7, 0.4);
  scene.add(fill);

  // ------------------------------------------------------------ outside world (horizon follows attitude)
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: { t: { value: 0 } },
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `varying vec3 vP; uniform float t;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
      void main(){
        vec3 d = normalize(vP);
        float h = d.y;
        vec3 sky = mix(vec3(0.62,0.76,0.92), vec3(0.11,0.33,0.70), pow(clamp(h,0.0,1.0),0.5));
        // a few cumulus below the horizon line seen from altitude
        vec3 gr = mix(vec3(0.36,0.42,0.30), vec3(0.55,0.62,0.70), exp(h*18.0));
        vec2 uv = d.xz / max(-h, 0.02);
        float fields = noise(uv*1.5) * 0.5 + noise(uv*6.0) * 0.25;
        gr *= 0.85 + 0.3 * fields;
        float cl = smoothstep(0.62, 0.8, noise(uv*0.6 + 3.0) * 0.7 + noise(uv*2.3) * 0.3);
        gr = mix(gr, vec3(0.93), cl * 0.85 * smoothstep(0.0, -0.05, h));
        vec3 c = h > 0.0 ? sky : gr;
        c = mix(c, vec3(0.78,0.84,0.9), exp(-abs(h)*40.0) * 0.6);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(80, 48, 32), skyMat);
  dome.rotation.order = "ZXY";
  scene.add(dome);

  // ------------------------------------------------------------ flight deck shell
  add(boxG(2.6, 0.04, 2.6), M.floor, 0, -0.02, -0.1);
  // side walls with window openings (side windows from y 1.02 to 1.42, z -1.05 to -0.25)
  for (const sx of [-1, 1]) {
    add(boxG(0.06, 1.02, 2.4), M.wall, sx * 1.22, 0.51, -0.05);
    add(boxG(0.06, 0.6, 2.4), M.wall, sx * 1.16, 1.72, -0.05);
    add(boxG(0.06, 0.42, 1.55), M.wall, sx * 1.2, 1.22, 0.38);
    add(boxG(0.06, 0.42, 0.18), M.wall, sx * 1.2, 1.22, -1.14);
    const win = add(new THREE.PlaneGeometry(0.8, 0.4), M.glass, sx * 1.2, 1.22, -0.65);
    win.rotation.y = (sx * -Math.PI) / 2;
    // side window frame
    const fr = add(boxG(0.05, 0.03, 0.82), M.trim, sx * 1.19, 1.43, -0.65);
    fr.clone();
    add(boxG(0.05, 0.03, 0.82), M.trim, sx * 1.19, 1.01, -0.65);
  }
  // ceiling and windshield header
  add(boxG(2.4, 0.05, 2.4), M.wall, 0, 2.02, 0.05);
  const header = add(boxG(2.3, 0.3, 0.12), M.wall, 0, 1.78, -1.28);
  header.rotation.x = -0.5;
  // windshields: two front panes leaning back, centre post, side posts
  for (const sx of [-1, 1]) {
    const pane = add(new THREE.PlaneGeometry(0.95, 0.55), M.glass, sx * 0.5, 1.33, -1.33);
    pane.rotation.x = -0.45;
    pane.rotation.y = sx * -0.18;
    const post = add(boxG(0.06, 0.62, 0.06), M.trim, sx * 1.0, 1.33, -1.27);
    post.rotation.x = -0.45;
    post.rotation.z = sx * 0.12;
  }
  const cpost = add(boxG(0.05, 0.62, 0.05), M.trim, 0, 1.33, -1.42);
  cpost.rotation.x = -0.45;
  // wipers at rest
  for (const sx of [-1, 1]) {
    const w = add(boxG(0.5, 0.012, 0.012), M.black, sx * 0.48, 1.09, -1.22);
    w.rotation.z = sx * 0.15;
  }

  // ------------------------------------------------------------ main instrument panel
  const panel = new THREE.Group();
  panel.position.set(0, 0.78, -0.98);
  panel.rotation.x = -0.2;
  scene.add(panel);
  add(boxG(2.34, 0.5, 0.1), M.panel, 0, 0, -0.05, panel);
  add(boxG(2.34, 0.04, 0.12), M.trim, 0, -0.27, -0.04, panel);
  // knee panel under the main panel
  const knee = add(boxG(2.2, 0.42, 0.08), M.panelDark, 0, 0.33, -0.9);
  knee.rotation.x = 0.25;

  // displays
  const screens = new Map(); // id → { canvas, ctx, tex, mesh, w, h, draw }
  const makeScreen = (id, parent, w, h, x, y, z, px, py, draw, frame = true) => {
    const c = document.createElement("canvas");
    c.width = px;
    c.height = py;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const mesh = add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), x, y, z + 0.008, parent);
    mesh.userData.du = id;
    if (frame) {
      const bez = add(slab(w + 0.05, h + 0.05, 0.02, 0.014), M.bezel, x, y, z + 0.003, parent);
      bez.userData.bezelOf = id;
      // mounting screws and brightness knob
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(new THREE.CylinderGeometry(0.0035, 0.0035, 0.004, 8).rotateX(Math.PI / 2), M.metal, x + sx * (w / 2 + 0.016), y + sy * (h / 2 + 0.016), z + 0.02, parent);
      add(new THREE.CylinderGeometry(0.007, 0.007, 0.01, 12).rotateX(Math.PI / 2), M.knob, x + w / 2 + 0.006, y - h / 2 - 0.006, z + 0.022, parent);
    }
    screens.set(id, { canvas: c, ctx, tex, mesh, w: px, h: py, draw, group: parent });
    return mesh;
  };
  const S = 0.3; // display size (m)
  makeScreen("pfd", panel, S, S, -0.88, 0.02, 0.0, 800, 800, (ctx, w, h) => drawPFD(ctx, w, h, sim, 1));
  makeScreen("nd", panel, S, S, -0.44, 0.02, 0.0, 800, 800, (ctx, w, h) => drawND(ctx, w, h, sim, 1));
  makeScreen("ewd", panel, S, S, 0, 0.02, 0.0, 800, 800, (ctx, w, h) => drawEWD(ctx, w, h, sim));
  makeScreen("nd2", panel, S, S, 0.44, 0.02, 0.0, 800, 800, (ctx, w, h) => drawND(ctx, w, h, sim, 2));
  makeScreen("pfd2", panel, S, S, 0.88, 0.02, 0.0, 800, 800, (ctx, w, h) => drawPFD(ctx, w, h, sim, 2));
  makeScreen("isis", panel, 0.1, 0.1, -0.22, -0.11, 0.0, 400, 400, (ctx, w, h) => drawISIS(ctx, w, h, sim));
  // clock and small indicators on the right of the EWD
  add(new THREE.CylinderGeometry(0.035, 0.035, 0.012, 24).rotateX(Math.PI / 2), M.bezel, 0.22, -0.11, 0.006, panel);
  // landing gear lever and indicator (centre panel, right of the clock)
  const gearPanel = add(boxG(0.09, 0.12, 0.012), M.panelDark, 0.22, 0.1, 0.006, panel);
  void gearPanel;
  const gearLever = new THREE.Group();
  gearLever.position.set(0.22, 0.1, 0.02);
  panel.add(gearLever);
  add(boxG(0.012, 0.07, 0.012), M.metal, 0, 0.02, 0.01, gearLever);
  add(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 16).rotateZ(Math.PI / 2), M.handle, 0, 0.055, 0.02, gearLever);
  // master warning / caution lights in front of each pilot (glareshield)
  const lights = [];

  // ------------------------------------------------------------ glareshield, FCU, EFIS panels
  const glare = new THREE.Group();
  glare.position.set(0, 1.07, -1.05);
  scene.add(glare);
  const gs = add(boxG(2.36, 0.07, 0.34), M.trim, 0, 0, -0.05, glare);
  void gs;
  add(boxG(2.36, 0.11, 0.04), M.panelDark, 0, -0.04, 0.12, glare);
  makeScreen("fcu", glare, 0.8, 0.1, 0, -0.04, 0.142, 1600, 200, (ctx, w, h) => drawFCU(ctx, w, h, sim), false);
  // FCU knobs (speed, heading, altitude, V/S)
  const knobs = [];
  for (const kx of [-0.3, -0.135, 0.12, 0.27]) {
    const k = add(new THREE.CylinderGeometry(0.018, 0.02, 0.022, 20).rotateX(Math.PI / 2), M.knob, kx, -0.075, 0.16, glare);
    knobs.push(k);
  }
  // EFIS control panels (baro + ND mode/range)
  for (const [sx, id] of [[-1, "efis1"], [1, "efis2"]]) {
    makeScreen(id, glare, 0.24, 0.08, sx * 0.62, -0.035, 0.142, 600, 200, (ctx, w, h) => drawEFIS(ctx, w, h), false);
    for (const dx of [-0.08, 0.08]) add(new THREE.CylinderGeometry(0.016, 0.018, 0.02, 20).rotateX(Math.PI / 2), M.knob, sx * 0.62 + dx, -0.075, 0.16, glare);
    // master warning (red) / master caution (amber)
    const mw = add(boxG(0.05, 0.03, 0.02), new THREE.MeshBasicMaterial({ color: 0x3a0808 }), sx * 0.95, -0.03, 0.15, glare);
    const mc = add(boxG(0.05, 0.03, 0.02), new THREE.MeshBasicMaterial({ color: 0x3a2808 }), sx * 0.95, -0.07, 0.15, glare);
    lights.push({ mw, mc });
  }

  function drawEFIS(ctx, W, H) {
    const s = sim.state;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#2a3038";
    ctx.fillRect(0, 0, W, H);
    ctx.font = '600 30px "DejaVu Sans Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillStyle = "#f2f4f7";
    ctx.fillText("BARO", 150, 40);
    ctx.fillText("ND", 450, 40);
    ctx.fillStyle = "#0a0b0d";
    ctx.fillRect(40, 60, 220, 70);
    ctx.fillStyle = "#ffb347";
    ctx.font = '600 44px "DejaVu Sans Mono", monospace';
    ctx.fillText(s.std ? "Std" : String(Math.round(s.qnh)), 150, 112);
    ctx.font = '600 26px "DejaVu Sans Mono", monospace';
    ctx.fillStyle = "#f2f4f7";
    ctx.fillText(s.ndMode, 450, 95);
    ctx.fillText(`${s.ndRange} NM`, 450, 135);
  }

  // ------------------------------------------------------------ pedestal
  const ped = new THREE.Group();
  ped.position.y = -0.1; // the lever quadrant sits a little lower than the side consoles
  scene.add(ped);
  const pedFront = add(boxG(0.56, 0.6, 0.42), M.panelDark, 0, 0.3, -0.7, ped);
  pedFront.rotation.x = 0.0;
  // sloped front face with the system display
  const pedSlope = new THREE.Group();
  pedSlope.position.set(0, 0.7, -0.74);
  pedSlope.rotation.x = -0.9;
  ped.add(pedSlope);
  add(boxG(0.56, 0.42, 0.05), M.panel, 0, 0, -0.03, pedSlope);
  makeScreen("sd", pedSlope, 0.28, 0.28, 0, 0.02, 0.0, 800, 800, (ctx, w, h) => drawSD(ctx, w, h, sim));
  // flat rear part with the levers
  add(boxG(0.56, 0.62, 0.72), M.panelDark, 0, 0.31, -0.08, ped);
  add(boxG(0.58, 0.02, 0.74), M.trim, 0, 0.625, -0.08, ped);
  // thrust lever quadrant
  add(boxG(0.22, 0.04, 0.26), M.panel, 0, 0.65, -0.2, ped);
  for (const dx of [-0.05, 0.05]) add(boxG(0.012, 0.02, 0.24), M.black, dx, 0.672, -0.2, ped);
  // detent marks (TOGA, FLX/MCT, CL, IDLE, REV)
  for (const [k, lab] of [[0, "TOGA"], [1, "FLX"], [2, "CL"], [3, "IDLE"]]) {
    void lab;
    add(boxG(0.2, 0.002, 0.004), M.handle, 0, 0.671, -0.3 + k * 0.06, ped);
  }
  const levers = [-0.05, 0.05].map((dx) => {
    const g = new THREE.Group();
    g.position.set(dx, 0.66, -0.16);
    ped.add(g);
    add(boxG(0.014, 0.17, 0.014), M.metal, 0, 0.085, 0, g);
    const h = add(boxG(0.05, 0.03, 0.03), M.black, 0, 0.17, 0, g);
    h.userData.lever = true;
    return g;
  });
  // engine master switches
  for (const dx of [-0.05, 0.05]) {
    add(new THREE.CylinderGeometry(0.01, 0.01, 0.03, 12), M.handle, dx, 0.66, 0.0, ped);
    add(boxG(0.07, 0.012, 0.07), M.black, dx, 0.635, 0.0, ped);
  }
  // speed brake (left) and flap (right) levers
  const sbLever = new THREE.Group();
  sbLever.position.set(-0.19, 0.64, -0.25);
  ped.add(sbLever);
  add(boxG(0.01, 0.1, 0.01), M.metal, 0, 0.05, 0, sbLever);
  add(boxG(0.03, 0.02, 0.05), M.handle, 0, 0.1, 0, sbLever);
  const flapLever = new THREE.Group();
  flapLever.position.set(0.19, 0.64, -0.25);
  ped.add(flapLever);
  add(boxG(0.01, 0.1, 0.01), M.metal, 0, 0.05, 0, flapLever);
  add(boxG(0.05, 0.03, 0.025), M.handle, 0, 0.1, 0, flapLever);
  add(boxG(0.03, 0.004, 0.2), M.black, -0.19, 0.637, -0.22, ped);
  add(boxG(0.03, 0.004, 0.2), M.black, 0.19, 0.637, -0.22, ped);
  // keyboard and cursor control units, radio panels (procedural key texture)
  const keyTex = keyboardTexture();
  for (const sx of [-1, 1]) {
    const kb = add(boxG(0.2, 0.025, 0.24), new THREE.MeshStandardMaterial({ map: keyTex, roughness: 0.7 }), sx * 0.15, 0.645, 0.15, ped);
    void kb;
    add(new THREE.SphereGeometry(0.015, 16, 12), M.knob, sx * 0.15, 0.665, 0.25, ped);
  }
  add(boxG(0.5, 0.01, 0.1), new THREE.MeshStandardMaterial({ map: radioTexture(), roughness: 0.7 }), 0, 0.635, 0.33, ped);

  // ------------------------------------------------------------ side consoles and side sticks
  const sticks = [];
  for (const sx of [-1, 1]) {
    add(boxG(0.3, 0.62, 0.9), M.panelDark, sx * 1.05, 0.31, -0.25);
    add(boxG(0.3, 0.02, 0.9), M.trim, sx * 1.05, 0.625, -0.25);
    add(boxG(0.2, 0.03, 0.26), M.panel, sx * 1.05, 0.645, -0.2);
    const st = new THREE.Group();
    st.position.set(sx * 1.05, 0.66, -0.18);
    scene.add(st);
    add(new THREE.CylinderGeometry(0.03, 0.04, 0.03, 20), M.black, 0, 0, 0, st);
    const grip = add(new THREE.CylinderGeometry(0.018, 0.022, 0.13, 16), M.black, 0, 0.08, 0, st);
    grip.rotation.x = 0.15;
    add(new THREE.SphereGeometry(0.024, 16, 12), M.black, 0, 0.15, -0.01, st);
    add(new THREE.CylinderGeometry(0.006, 0.006, 0.01, 10), new THREE.MeshBasicMaterial({ color: 0xc81e1e }), sx * -0.012, 0.165, -0.012, st);
    sticks.push(st);
    // tiller (left side only on many types; both drawn)
    const til = add(new THREE.CylinderGeometry(0.04, 0.04, 0.01, 24), M.black, sx * 1.07, 0.645, -0.52);
    void til;
    // armrest
    add(boxG(0.1, 0.05, 0.32), M.seatCloth, sx * 0.9, 0.72, 0.12);
  }

  // ------------------------------------------------------------ seats and pedals
  for (const sx of [-1, 1]) {
    const seat = new THREE.Group();
    seat.position.set(sx * 0.58, 0, 0.42);
    scene.add(seat);
    add(new THREE.CylinderGeometry(0.06, 0.12, 0.3, 16), M.metal, 0, 0.15, 0, seat);
    add(slab(0.48, 0.48, 0.1, 0.05).rotateX(-Math.PI / 2), M.seatCloth, 0, 0.42, 0.24, seat);
    const back = add(slab(0.46, 0.7, 0.1, 0.06), M.seatCloth, 0, 0.82, 0.3, seat);
    back.rotation.x = -0.18;
    const head = add(slab(0.26, 0.18, 0.08, 0.04), M.seat, 0, 1.25, 0.38, seat);
    head.rotation.x = -0.18;
    for (const ax of [-1, 1]) add(boxG(0.05, 0.04, 0.32), M.seat, ax * 0.27, 0.6, 0.15, seat);
    // rudder pedals
    for (const px of [-0.12, 0.12]) {
      const p = add(boxG(0.09, 0.16, 0.02), M.black, sx * 0.58 + px, 0.18, -0.75);
      p.rotation.x = -0.4;
    }
  }

  // ------------------------------------------------------------ overhead panel
  const over = add(boxG(1.3, 0.04, 1.05), new THREE.MeshStandardMaterial({ map: overheadTexture(), roughness: 0.75 }), 0, 1.93, -0.55);
  over.rotation.x = 0.32;

  // ------------------------------------------------------------ picking
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pickables = [...screens.values()].map((s) => s.mesh);
  let hovered = null;
  let down = null;
  const pick = (e) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, false)[0];
    return hit?.object.userData.du ?? null;
  };
  canvas.addEventListener("pointerdown", (e) => (down = { x: e.clientX, y: e.clientY }));
  canvas.addEventListener("pointerup", (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return;
    const du = pick(e);
    if (du) onPick?.(du);
  });
  canvas.addEventListener("pointermove", (e) => {
    const du = pick(e);
    if (du !== hovered) {
      hovered = du;
      canvas.style.cursor = du ? "pointer" : "";
      onHover?.(du, e);
    } else if (du) onHover?.(du, e);
  });
  canvas.addEventListener("pointerleave", () => {
    hovered = null;
    onHover?.(null);
  });

  // ------------------------------------------------------------ camera moves
  let fly = null;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
  function flyTo(pos, target, ms = 900) {
    fly = { t0: performance.now(), ms, fromP: camera.position.clone(), fromT: controls.target.clone(), toP: pos, toT: target };
  }
  const VIEWS = {
    home: () => [HOME.pos.clone(), HOME.target.clone()],
    captain: () => [new THREE.Vector3(-0.58, 1.18, 0.35), new THREE.Vector3(-0.6, 0.95, -0.9)],
    pedestal: () => [new THREE.Vector3(0, 1.35, 0.55), new THREE.Vector3(0, 0.6, -0.2)],
    overhead: () => [new THREE.Vector3(0, 1.25, 0.6), new THREE.Vector3(0, 1.9, -0.6)],
  };
  function focus(id) {
    if (VIEWS[id]) {
      const [p, t] = VIEWS[id]();
      return flyTo(p, t);
    }
    const sc = screens.get(id);
    if (!sc) return;
    scene.updateMatrixWorld(true);
    const c = new THREE.Vector3();
    sc.mesh.getWorldPosition(c);
    const n = new THREE.Vector3(0, 0, 1).applyQuaternion(sc.mesh.getWorldQuaternion(new THREE.Quaternion()));
    const span = Math.max(sc.mesh.geometry.parameters.width, sc.mesh.geometry.parameters.height);
    const dist = (span / 2 / Math.tan((camera.fov * D2R) / 2)) * (camera.aspect < 1 ? 1.25 / camera.aspect : 1.25);
    flyTo(c.clone().addScaledVector(n, dist), c);
  }

  // ------------------------------------------------------------ loop
  let running = false;
  let last = performance.now();
  let acc = 0;
  let markersFor = null;
  const extraDraw = new Set();
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.floor(w * renderer.getPixelRatio()) || canvas.height !== Math.floor(h * renderer.getPixelRatio())) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  };
  function drawScreen(id) {
    const sc = screens.get(id);
    sc.draw(sc.ctx, sc.w, sc.h);
    const key = id.replace(/2$/, "");
    if (markersFor === key && DISPLAYS[key]) {
      const [dw, dh] = DISPLAYS[key].size;
      DISPLAYS[key].notes.forEach(([x, y], i) => marker(sc.ctx, i + 1, (x * sc.w) / dw, (y * sc.h) / dh));
    }
    sc.tex.needsUpdate = true;
  }
  function frame() {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    resize();
    // physics in small steps
    let t = dt * speedFactor;
    while (t > 1e-4) {
      const h = Math.min(t, 0.05);
      sim.step(h);
      t -= h;
    }
    const s = sim.state;
    // outside view and moving parts
    dome.position.copy(camera.position);
    dome.rotation.set(-s.pitch * D2R, 0, s.bank * D2R);
    levers.forEach((g, i) => {
      const pos = s.athr && !String(s.athrMode).startsWith("MAN") && !s.onGround ? 0.6 : s.lever; // A/THR: levers stay in CL
      g.rotation.x = -(pos - 0.5) * 0.9;
      void i;
    });
    flapLever.position.z = -0.32 + s.config * 0.03;
    sbLever.position.z = -0.32 + (s.speedbrake ? 0.12 : 0);
    gearLever.rotation.x = s.gear ? 0.5 : -0.5;
    for (const st of sticks) {
      st.rotation.x = s.ap ? 0 : (s.stickPitch - s.pitch) * -0.02;
      st.rotation.z = s.ap ? 0 : -s.stickBank * 0.006;
    }
    const warn = s.ecam.some((m) => m.c === "red");
    const caut = s.ecam.some((m) => m.c === "amber");
    const blink = Math.floor(now / 500) % 2 === 0;
    for (const { mw, mc } of lights) {
      mw.material.color.setHex(warn && blink ? 0xff2a2a : 0x3a0808);
      mc.material.color.setHex(caut ? 0xffa31a : 0x3a2808);
    }
    // displays at ~20 Hz, round robin
    acc += dt;
    if (acc > 0.05) {
      acc = 0;
      for (const id of screens.keys()) drawScreen(id);
      for (const f of extraDraw) f();
    }
    if (fly) {
      const k = Math.min(1, (now - fly.t0) / fly.ms);
      const e = ease(k);
      controls.target.lerpVectors(fly.fromT, fly.toT, e);
      camera.position.lerpVectors(fly.fromP, fly.toP, e);
      if (k >= 1) fly = null;
    }
    controls.update();
    renderer.render(scene, camera);
  }
  let speedFactor = 1;

  return {
    sim,
    canvas,
    screens,
    focus,
    VIEWS,
    start() {
      if (running) return;
      running = true;
      canvas.style.display = "";
      last = performance.now();
      renderer.setAnimationLoop(frame);
    },
    stop() {
      running = false;
      canvas.style.display = "none";
      renderer.setAnimationLoop(null);
    },
    get running() {
      return running;
    },
    setMarkers(id) {
      markersFor = id;
    },
    get markers() {
      return markersFor;
    },
    setSpeed(f) {
      speedFactor = f;
    },
    onRedraw(f) {
      extraDraw.add(f);
      return () => extraDraw.delete(f);
    },
    // draws a display (with call-outs if asked) on any 2D canvas, used by the enlarged view
    drawInto(id, ctx, w, h, withMarkers) {
      const sc = screens.get(id);
      if (!sc) return;
      sc.draw(ctx, w, h);
      const key = id.replace(/2$/, "");
      if (withMarkers && DISPLAYS[key]) {
        const [dw, dh] = DISPLAYS[key].size;
        DISPLAYS[key].notes.forEach(([x, y], i) => marker(ctx, i + 1, (x * w) / dw, (y * h) / dh));
      }
    },
  };
}

// ------------------------------------------------------------ procedural textures
function keyboardTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 320;
  const g = c.getContext("2d");
  g.fillStyle = "#2b3038";
  g.fillRect(0, 0, 256, 320);
  g.font = "600 13px monospace";
  g.textAlign = "center";
  g.textBaseline = "middle";
  const keys = "ABCDEFGHIJKLMNOPQRSTUVWXYZ/-+.0123456789";
  let k = 0;
  for (let r = 0; r < 7; r++)
    for (let col = 0; col < 7; col++) {
      const x = 18 + col * 32, y = 40 + r * 34;
      g.fillStyle = "#15181c";
      g.fillRect(x, y, 26, 26);
      g.fillStyle = "#e9edf2";
      g.fillText(keys[k++ % keys.length], x + 13, y + 14);
    }
  g.fillStyle = "#15181c";
  g.fillRect(18, 10, 220, 20);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function radioTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 100;
  const g = c.getContext("2d");
  g.fillStyle = "#2b3038";
  g.fillRect(0, 0, 512, 100);
  for (let i = 0; i < 2; i++) {
    const x = 20 + i * 250;
    g.fillStyle = "#0a0b0d";
    g.fillRect(x, 20, 210, 40);
    g.fillStyle = "#ffb347";
    g.font = "600 26px monospace";
    g.fillText(i ? "121.500" : "118.705", x + 20, 50);
    g.fillStyle = "#e9edf2";
    g.font = "600 13px monospace";
    g.fillText(i ? "STBY" : "ACTIVE", x + 70, 80);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function overheadTexture() {
  // generic overhead layout: system blocks with push-buttons and labels (not a copy of any real panel)
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 830;
  const g = c.getContext("2d");
  g.fillStyle = "#4a5663";
  g.fillRect(0, 0, 1024, 830);
  const blocks = [
    ["ADIRS", 20, 20, 300, 150, 6],
    ["FLT CTL", 340, 20, 330, 150, 5],
    ["FIRE", 690, 20, 314, 150, 4],
    ["HYD", 20, 190, 300, 140, 6],
    ["FUEL", 340, 190, 330, 140, 8],
    ["ELEC", 690, 190, 314, 140, 6],
    ["AIR COND", 20, 350, 300, 140, 6],
    ["ANTI ICE", 340, 350, 330, 140, 5],
    ["BLEED", 690, 350, 314, 140, 6],
    ["CABIN PRESS", 20, 510, 300, 130, 4],
    ["EXT LT", 340, 510, 330, 130, 7],
    ["SIGNS", 690, 510, 314, 130, 3],
    ["APU", 20, 660, 300, 150, 3],
    ["ENG", 340, 660, 330, 150, 4],
    ["OXY · CALLS · WIPER", 690, 660, 314, 150, 5],
  ];
  g.font = "600 18px monospace";
  for (const [name, x, y, w, h, n] of blocks) {
    g.strokeStyle = "#e9edf2";
    g.lineWidth = 2;
    g.strokeRect(x, y, w, h);
    g.fillStyle = "#4a5663";
    g.fillRect(x + 10, y - 10, g.measureText(name).width + 12, 20);
    g.fillStyle = "#e9edf2";
    g.fillText(name, x + 16, y + 6);
    for (let i = 0; i < n; i++) {
      const bx = x + 18 + (i % 4) * ((w - 30) / 4);
      const by = y + 36 + Math.floor(i / 4) * 52;
      g.fillStyle = "#1a1d22";
      g.fillRect(bx, by, 48, 40);
      g.strokeStyle = "#7d8794";
      g.strokeRect(bx, by, 48, 40);
      // push-button legends: dark (normal), white ON or amber FAULT for a few
      if ((i + n) % 5 === 0) {
        g.fillStyle = "#ffa31a55";
        g.fillRect(bx + 6, by + 6, 36, 10);
      }
      g.fillStyle = "#cfd5dd";
      g.fillRect(bx + 10, by + 26, 28, 3);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
void C;
