// Exploded views for the General Aircraft Knowledge course.
//  - aircraft: the airframe comes apart into its major assemblies (fuselage sections, wings
//    with their moving surfaces, engines split along their axis, empennage, landing gear),
//    each one labelled;
//  - system: the aircraft turns to X-ray, the system network stays in place and every item
//    of equipment of that system is pulled out onto a board above the aircraft, with its
//    name and a leader line back to where it is installed.
import * as THREE from "three";
import { t as T } from "./i18n.js";
import { label } from "./runway.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const clamp01 = (k) => Math.min(1, Math.max(0, k));

export function createExplode(viewer, { LAYERS, COMP_OBJECTS }) {
  const A = viewer.model.assemblies;
  const S = viewer.model.state;
  const labelRoot = new THREE.Group();
  viewer.model.root.add(labelRoot);

  // ------------------------------------------------------------ assemblies of the aircraft
  // Each move: object, offset in its parent's frame, start delay (fraction of the animation).
  const moves = [];
  const mv = (obj, off, delay = 0) => moves.push({ obj, base: obj.position.clone(), off: V(...off), delay });
  for (const sec of A.sections) mv(sec.group, [sec.dx, 0, 0], 0);
  mv(A.cockpit, [9, 0, 0], 0);
  mv(A.belly, [0, -4.2, 0], 0.15);
  A.wings.forEach((w, i) => {
    const m = i === 0 ? 1 : -1; // the left wing group is mirrored: its own position is not
    mv(w.group, [0, 0, 10 * m], 0.1);
    // surfaces: positions in the (mirrored) wing frame, so right-wing values serve both sides
    const sf = w.surfaces;
    for (const sl of [sf.droop, ...sf.slats]) mv(sl.pivot, [2.4, 0.3, 0], 0.45);
    for (const f of [sf.flapIn, sf.flapOut]) mv(f.pivot, [-3, -0.6, 0], 0.45);
    for (const a of [sf.ailIn, sf.ailOut]) mv(a.pivot, [-3, 0, 0], 0.5);
    for (const sp of sf.spoilers) mv(sp.pivot, [0, 2, 0], 0.5);
  });
  A.engines.forEach((e, i) => {
    const m = i === 0 ? 1 : -1;
    mv(e.group, [4, -4.5, 10 * m], 0.2);
    const p = e.pieces; // along the engine axis (x forward), front to back
    mv(p.lip, [5.2, 0, 0], 0.55);
    mv(p.inlet, [4, 0, 0], 0.55);
    mv(p.fan, [2.7, 0, 0], 0.55);
    mv(p.reverser, [-1.6, 0, 0], 0.55);
    mv(p.core, [-3.2, 0, 0], 0.55);
    mv(p.nozzle, [-4.8, 0, 0], 0.55);
    mv(p.pylon, [0, 2.4, 0], 0.55);
  });
  mv(A.ths, [-13, 1.5, 0], 0.2);
  A.htp.forEach((h, i) => {
    mv(h.group, [0, 0, i === 0 ? 4 : -4], 0.4);
    mv(h.elevator.pivot, [-2.2, 0, 0], 0.55);
  });
  mv(A.vtp.group, [-12, 5.5, 0], 0.2);
  mv(A.vtp.rudder.pivot, [-2.6, 0, 0], 0.55);
  mv(A.apu, [-14, 0, 0], 0.2);
  A.gears.forEach((g, i) => mv(g, [0, -6, i === 0 ? 2 : -2], 0.3));
  mv(A.noseGear, [9, -5, 0], 0.3);

  // labels of the aircraft view, placed at the exploded position of their assembly
  const assemblyLabels = [];
  const centreOf = (objs) => {
    viewer.scene.updateMatrixWorld(true);
    const b = new THREE.Box3();
    for (const o of objs) b.expandByObject(o);
    b.applyMatrix4(viewer.model.root.matrixWorld.clone().invert()); // world → model frame
    const c = b.getCenter(V(0, 0, 0));
    return { c, top: b.max.y, bottom: b.min.y };
  };
  // lift > 0: above the assembly; lift < 0: below it
  const addAssemblyLabel = (text, color, objs, extra, lift = 1.2) => {
    // computed in the model frame at rest, shifted by the assembly's exploded offset
    const { c, top, bottom } = centreOf(objs);
    const sp = label(text, { color, h: 1.25 });
    sp.position.set(c.x + extra[0], (lift > 0 ? top : bottom) + extra[1] + lift, c.z + extra[2]);
    sp.center.set(0.5, lift > 0 ? 0 : 1);
    sp.material.opacity = 0;
    sp.material.transparent = true;
    sp.visible = false;
    labelRoot.add(sp);
    assemblyLabels.push(sp);
  };
  let labelsBuilt = false;
  const buildAssemblyLabels = () => {
    if (labelsBuilt) return;
    labelsBuilt = true;
    const C = "#4cc2ff";
    for (const sec of A.sections) addAssemblyLabel(sec.label, C, [sec.group], [sec.dx, 0, 0], sec.dx === 0 ? 3.2 : 1.2);
    addAssemblyLabel(T("Aile droite : caisson, becs, volets, ailerons, spoilers", "Right wing: box, slats, flaps, ailerons, spoilers"), "#38bdf8", [A.wings[0].group], [0, 0, 10]);
    addAssemblyLabel(T("Moteur n°2 : entrée d'air, soufflante, capots, inverseur, générateur de gaz, tuyère", "Engine 2: intake, fan, cowls, reverser, core, nozzle"), "#fb923c", [A.engines[0].group], [4, -4.5, 10], -1);
    addAssemblyLabel(T("Plan horizontal réglable (THS) et gouvernes de profondeur", "Trimmable horizontal stabiliser and elevators"), "#38bdf8", [A.ths], [-13, 1.5, 0], -1);
    addAssemblyLabel(T("Dérive et gouverne de direction", "Fin and rudder"), "#38bdf8", [A.vtp.group], [-12, 5.5, 0]);
    addAssemblyLabel(T("Trains principaux (bogies 4 roues)", "Main landing gear (4-wheel bogies)"), "#a3e635", A.gears, [0, -6, 0], -1);
    addAssemblyLabel(T("Train avant", "Nose gear"), "#a3e635", [A.noseGear], [9, -5, 0], -1);
    addAssemblyLabel(T("Carénage ventral", "Belly fairing"), "#9aa6b5", [A.belly], [0, -4.2, 0], -1);
    addAssemblyLabel(T("APU", "APU"), "#9aa6b5", [A.apu], [-14, 0, 0], -0.6);
  };

  // ------------------------------------------------------------ system board
  let board = null; // { layer, items: [{inst, base, baseScale, target, line, dot, label}], group }
  const buildBoard = (layer) => {
    const color = LAYERS[layer]?.color ?? "#ffffff";
    const comps = [...COMP_OBJECTS.values()].filter((c) => c.data.layer === layer);
    const picked = comps.map((c) => {
      const inst = c.instances.find((i) => i.group.position.z >= 0) ?? c.instances[0];
      return { c, inst, base: inst.group.position.clone() };
    });
    picked.sort((a, b) => b.base.x - a.base.x);
    const n = picked.length;
    const rows = n > 16 ? 4 : n > 9 ? 3 : n > 3 ? 2 : 1;
    const cols = Math.ceil(n / rows);
    const x0 = 4;
    const span = 58;
    const dx = cols > 1 ? Math.min(11, span / (cols - 1)) : 0;
    const xStart = cols > 1 ? -27 + (dx * (cols - 1)) / 2 : -27;
    void x0;
    const group = new THREE.Group();
    const lineMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0, depthTest: false });
    const dotMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthTest: false });
    const items = picked.map((p, i) => {
      const col = Math.floor(i / rows);
      const row = i % rows;
      const target = V(xStart - col * dx, 10 + row * 4.4 + (col % 2) * 1.3, 7);
      const geo = new THREE.BufferGeometry().setFromPoints([p.base, p.base.clone()]);
      const line = new THREE.Line(geo, lineMat);
      line.renderOrder = 20;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), dotMat);
      dot.position.copy(p.base);
      dot.renderOrder = 21;
      let name = p.c.data.name;
      if (name.length > 30) name = name.replace(/\s*\([^)]*\)/g, "");
      if (name.length > 28) name = name.slice(0, 26).trimEnd() + "…";
      const lb = label(name, { color, h: 1.0 });
      lb.center.set(0.5, 1);
      lb.material.transparent = true;
      lb.material.opacity = 0;
      lb.position.copy(target).add(V(0, -1.3, 0));
      group.add(line, dot, lb);
      return { ...p, baseScale: p.inst.group.scale.clone(), target, line, dot, label: lb, delay: (i / Math.max(1, n - 1)) * 0.35 };
    });
    labelRoot.add(group);
    return { layer, items, group, lineMat, dotMat };
  };
  const dropBoard = () => {
    if (!board) return;
    for (const it of board.items) {
      it.inst.group.position.copy(it.base);
      it.inst.group.scale.copy(it.baseScale);
      it.line.geometry.dispose();
      it.dot.geometry.dispose();
      it.label.material.map?.dispose();
      it.label.material.dispose();
    }
    labelRoot.remove(board.group);
    board.lineMat.dispose();
    board.dotMat.dispose();
    board = null;
  };

  // ------------------------------------------------------------ state and animation
  let mode = null; // "aircraft" | layer id
  let k = 0; // 0 assembled → 1 exploded
  let dir = 0;
  const DUR = 2.2;
  const setWhole = (exploded) => {
    for (const o of A.whole) o.visible = !exploded;
    A.sectionsGroup.visible = exploded;
  };
  const applyAircraft = (kk) => {
    for (const m of moves) {
      const e = ease(clamp01((kk - m.delay) / (1 - m.delay)));
      m.obj.position.copy(m.base).addScaledVector(m.off, e);
    }
    const lk = clamp01((kk - 0.8) / 0.2);
    for (const sp of assemblyLabels) {
      sp.visible = lk > 0;
      sp.material.opacity = lk;
    }
    setWhole(kk > 0);
  };
  const applyBoard = (kk) => {
    if (!board) return;
    const lk = clamp01((kk - 0.75) / 0.25);
    board.lineMat.opacity = 0.55 * clamp01(kk * 3);
    board.dotMat.opacity = clamp01(kk * 3);
    for (const it of board.items) {
      const e = ease(clamp01((kk - it.delay) / (1 - it.delay)));
      const g = it.inst.group;
      g.position.lerpVectors(it.base, it.target, e);
      g.scale.copy(it.baseScale).multiplyScalar(1 + 2.4 * e);
      const pos = it.line.geometry.attributes.position;
      pos.setXYZ(1, g.position.x, g.position.y, g.position.z);
      pos.needsUpdate = true;
      it.label.material.opacity = lk;
      it.label.visible = lk > 0;
    }
  };
  const apply = () => (mode === "aircraft" ? applyAircraft(k) : applyBoard(k));
  viewer.tickers.push((dt) => {
    if (!dir) return;
    k = clamp01(k + (dir * dt) / DUR);
    apply();
    if (k === 0 && dir < 0) {
      dir = 0;
      if (mode !== "aircraft") dropBoard();
      mode = null;
      onEnd?.();
    } else if (k === 1 && dir > 0) dir = 0;
  });
  let onEnd = null;

  const framing = (which) => {
    // model-frame box of the exploded scene, framed from a fixed direction
    const box = which === "aircraft" ? new THREE.Box3(V(-80, -12, -40), V(22, 12, 40)) : new THREE.Box3(V(-64, -1, -6), V(18, 25, 8));
    viewer.scene.updateMatrixWorld(true);
    box.applyMatrix4(viewer.model.root.matrixWorld);
    const dirv = which === "aircraft" ? V(0.62, 0.62, 0.78) : V(0.05, 0.1, 1);
    const size = box.getSize(V(0, 0, 0)).length();
    viewer.frameBox(box, { dir: dirv, dist: size * (which === "aircraft" ? 0.95 : 1.12) });
  };

  const api = {
    get mode() {
      return mode;
    },
    get active() {
      return mode !== null && (dir > 0 || k > 0);
    },
    // which: "aircraft" or a layer id
    start(which) {
      if (mode && mode !== which) api.stop(true);
      if (which === "aircraft") {
        buildAssemblyLabels();
        // flight controls neutral, gear down, reverser stowed: the pieces leave from rest
        Object.assign(S, { slats: 0, flaps: 0, spoilers: 0, speedbrake: 0, aileron: 0, elevator: 0, rudder: 0, ths: 0, gear: 1, reverser: 0 });
        viewer.cancelTween();
        viewer.setLoop(null);
        viewer.model.apply();
      } else if (!board || board.layer !== which) {
        dropBoard();
        board = buildBoard(which);
      }
      mode = which;
      dir = 1;
      framing(which);
    },
    // animate back to the assembled aircraft; instant = jump without animation
    stop(instant = false) {
      if (!mode) return;
      if (instant) {
        k = 0;
        apply();
        if (mode !== "aircraft") dropBoard();
        mode = null;
        dir = 0;
        return;
      }
      dir = -1;
    },
    toggle(which) {
      if (mode === which && dir >= 0 && k > 0) api.stop();
      else api.start(which);
    },
    // the board instance of a component, when that component is out on the board
    boardObject(id) {
      return board?.items.find((it) => it.c.data.id === id)?.inst.group ?? null;
    },
    set onEnd(fn) {
      onEnd = fn;
    },
  };
  return api;
}
