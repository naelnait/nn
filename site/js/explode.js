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

export function createExplode(viewer, { LAYERS, COMP_OBJECTS, stage }) {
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
  // box of the solid parts only: light beams, glows, radio waves and particles are left out
  const bodyBox = (root) => {
    root.updateWorldMatrix(true, true);
    const out = new THREE.Box3();
    const b = new THREE.Box3();
    root.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || o.userData.fx) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      out.union(b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld));
    });
    return out.isEmpty() ? new THREE.Box3().setFromObject(root) : out;
  };
  let board = null; // { layer, items: [...], group, top, front, back }
  // Names of the units: HTML labels laid over the canvas (crisp at any size, full text, clickable).
  const tags = document.createElement("div");
  tags.className = "board-tags";
  tags.hidden = true;
  stage.querySelector("canvas").after(tags);
  // Part of the stage left free by the view toolbar (top) and the edges, in CSS pixels.
  const free = () => {
    const s = stage.getBoundingClientRect();
    const bar = stage.querySelector(".toolbar")?.getBoundingClientRect();
    const top = bar && bar.height ? bar.bottom - s.top + 8 : 8;
    return { w: s.width || 1, h: s.height || 1, top: Math.min(top, s.height * 0.4), bottom: 8 };
  };
  const AIR = 15.5; // height kept for the aircraft under the board (m)
  const W = 64; // board width, about the aircraft length (m)
  const beams = (inst, s) => inst.hiGroup?.traverse((o) => o.userData.beam && o.scale.setScalar(s));
  const sizeTag = (el, cell) => {
    el.style.maxWidth = `${Math.min(220, cell - 4).toFixed(0)}px`;
    el.style.hyphens = "manual";
    el.style.fontSize = el.classList.contains("num") ? "12px" : `${Math.min(11.5, Math.max(9.5, cell / 9)).toFixed(1)}px`;
    if (el.scrollWidth > el.clientWidth) el.style.hyphens = "auto"; // only when a word does not fit
  };
  const buildBoard = (layer) => {
    const color = LAYERS[layer]?.color ?? "#ffffff";
    const comps = [...COMP_OBJECTS.values()].filter((c) => c.data.layer === layer);
    const picked = comps.map((c) => {
      const inst = c.instances.find((i) => i.group.position.z >= 0) ?? c.instances[0];
      return { c, inst, base: inst.group.position.clone() };
    });
    picked.sort((a, b) => b.base.x - a.base.x);
    const n = picked.length;
    const els = picked.map((p) => {
      const name = p.c.data.name;
      const el = document.createElement("a");
      el.className = "board-tag";
      el.href = `#/composant/${p.c.data.id}`;
      el.textContent = (name.length > 34 ? name.replace(/\s*\([^)]*\)/g, "") : name).replace(/\//g, "/\u200b");
      el.title = name;
      el.style.setProperty("--c", color);
      return el;
    });
    tags.replaceChildren(...els);
    tags.style.opacity = "0";
    tags.hidden = false; // laid out, so that the labels can be measured
    // Grid fitted to the free part of the stage: every number of columns is tried, with the height the
    // labels really take at that width, and the one giving the largest units is kept.
    const fr = free();
    const s = fr.w / (W + 4); // pixels per metre when the board fills the width
    const Hmax = Math.min(110, Math.max(20, (fr.h - fr.top - fr.bottom) / s - AIR));
    const tagAt = (w) => {
      for (const el of els) sizeTag(el, w * s);
      return (Math.max(...els.map((el) => el.offsetHeight)) + 7) / s;
    };
    const fit = () => {
      let b = null;
      for (let cols = 1; cols <= n; cols++) {
        const rows = Math.ceil(n / cols);
        const w = W / cols;
        if (w * s < 52) break;
        const tag = tagAt(w);
        const h = Math.min(Hmax / rows - tag, w * 1.05);
        const u = Math.min(w, h * 1.25);
        if (h > 0 && (!b || u > b.u + 1e-6)) b = { cols, rows, u, w, h, tag };
      }
      return b;
    };
    let best = fit();
    // Small screen and many units: names would be larger than the units. Numbers in reading order take
    // their place, repeated on the list of units of the lesson (legend()).
    const numbered = !best || (best.w * s < 84 && n > 12);
    if (numbered) {
      for (const el of els) {
        el.classList.add("num");
        el.setAttribute("aria-label", el.title);
        el.textContent = "00";
      }
      best = fit() ?? { cols: 6, rows: Math.ceil(n / 6), w: W / 6, h: 4, tag: 3 };
      els
        .map((el, i) => ({ el, col: Math.floor(i / best.rows), row: i % best.rows }))
        .sort((a, b) => b.row - a.row || b.col - a.col)
        .forEach((o, i) => (o.el.textContent = String(i + 1)));
    }
    const { rows, w: cw, h: ch, tag } = best;
    const py = ch + tag;
    const xFront = -33 + W / 2;
    const yBase = 9;
    const group = new THREE.Group();
    const inv = new THREE.Matrix4();
    const items = picked.map((p, i) => {
      const col = Math.floor(i / rows);
      const row = i % rows;
      // every unit is enlarged to fill its cell, whatever its real size, so the inside of the cut-away can be read
      p.inst.detail?.(true); // the board shows the cut-away model: size it on that one
      beams(p.inst, 0.4); // so that a light does not shine over its neighbours
      viewer.scene.updateMatrixWorld(true);
      inv.copy(viewer.model.root.matrixWorld).invert();
      const bb = new THREE.Box3(); // over the whole stroke: rods and gates move
      for (const [a, at] of [[0, 0], [0.5, 1], [1, 2]]) {
        p.inst.anim(a, at);
        bb.union(bodyBox(p.inst.hiGroup ?? p.inst.group));
      }
      bb.applyMatrix4(inv);
      const size = bb.getSize(V(0, 0, 0));
      const grow = Math.min(60, Math.max(1, Math.min((cw * 0.86) / Math.max(size.x, 0.02), (ch * 0.86) / Math.max(size.y, 0.02))));
      const off = bb.getCenter(V(0, 0, 0)).sub(p.base).multiplyScalar(grow);
      const cell = V(xFront - (col + 0.5) * cw, yBase + row * py + tag + ch / 2, 7);
      const target = cell.clone().sub(off);
      const end = cell.clone().add(V(0, 0, (-size.z * grow) / 2 - 0.4)); // the leader line stops behind the unit
      const lineMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0 });
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([p.base, p.base.clone()]), lineMat);
      line.renderOrder = 20;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthTest: false }));
      dot.position.copy(p.base);
      dot.renderOrder = 21;
      group.add(line, dot);
      const el = els[i];
      const it = { ...p, baseScale: p.inst.group.scale.clone(), grow, target, end, line, dot, el, at: cell.clone().add(V(0, -ch / 2, 0)), hot: false, delay: (i / Math.max(1, n - 1)) * 0.35 };
      const hot = (on) => () => {
        it.hot = on;
        applyBoard(k);
      };
      el.addEventListener("pointerenter", hot(true));
      el.addEventListener("pointerleave", hot(false));
      el.addEventListener("focus", hot(true));
      el.addEventListener("blur", hot(false));
      return it;
    });
    labelRoot.add(group);
    return { layer, items, group, numbered, cw, top: yBase + rows * py, front: xFront, back: xFront - W };
  };
  const dropBoard = () => {
    if (!board) return;
    for (const it of board.items) {
      beams(it.inst, 1);
      it.inst.group.position.copy(it.base);
      it.inst.group.scale.copy(it.baseScale);
      it.line.geometry.dispose();
      it.line.material.dispose();
      it.dot.geometry.dispose();
      it.dot.material.dispose();
    }
    labelRoot.remove(board.group);
    tags.replaceChildren();
    tags.hidden = true;
    board = null;
    for (const el of document.querySelectorAll(".board-legend")) el.remove();
    for (const el of document.querySelectorAll(".tag.comp[data-n]")) {
      delete el.dataset.n;
      el.style.order = "";
    }
  };
  // Labels follow the camera; in a close-up of one unit (cells much wider than the screen) they are hidden.
  const p0 = V(0, 0, 0);
  const p1 = V(0, 0, 0);
  const placeTags = () => {
    const on = !!board && k > 0.75 && !viewer.isClose();
    if (tags.hidden === on) tags.hidden = !on;
    if (!on) return;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    tags.style.opacity = clamp01((k - 0.75) / 0.25).toFixed(2);
    const m = viewer.model.root.matrixWorld;
    for (const it of board.items) {
      p0.copy(it.at).applyMatrix4(m).project(viewer.camera);
      p1.copy(it.at).add(V(board.cw, 0, 0)).applyMatrix4(m).project(viewer.camera);
      const cell = (Math.abs(p1.x - p0.x) * w) / 2;
      const show = p0.z < 1 && cell > 46;
      it.el.style.visibility = show ? "" : "hidden";
      if (!show) continue;
      if (Math.abs((it.cell ?? 0) - cell) > 1.5) sizeTag(it.el, (it.cell = cell));
      it.el.style.transform = `translate(${(((p0.x + 1) * w) / 2).toFixed(1)}px,${(((1 - p0.y) * h) / 2).toFixed(1)}px) translate(-50%,2px)`;
    }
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
    const vis = clamp01(kk * 3);
    const anyHot = board.items.some((it) => it.hot);
    for (const it of board.items) {
      const e = ease(clamp01((kk - it.delay) / (1 - it.delay)));
      const g = it.inst.group;
      g.position.lerpVectors(it.base, it.target, e);
      g.scale.copy(it.baseScale).multiplyScalar(1 + (it.grow - 1) * e);
      const pos = it.line.geometry.attributes.position;
      p0.lerpVectors(it.base, it.end, e);
      pos.setXYZ(1, p0.x, p0.y, p0.z);
      pos.needsUpdate = true;
      it.line.material.opacity = vis * (it.hot ? 1 : anyHot ? 0.12 : 0.42);
      it.dot.material.opacity = vis;
      it.dot.scale.setScalar(it.hot ? 2.2 : 1);
    }
  };
  const apply = () => (mode === "aircraft" ? applyAircraft(k) : applyBoard(k));
  viewer.tickers.push((dt) => {
    if (!dir) return void placeTags();
    k = clamp01(k + (dir * dt) / DUR);
    apply();
    placeTags();
    if (k === 0 && dir < 0) {
      dir = 0;
      if (mode !== "aircraft") dropBoard();
      mode = null;
      setStage(false);
      onEnd?.();
    } else if (k === 1 && dir > 0) dir = 0;
  });
  let onEnd = null;
  // On a system board the system chips fold into their menu and, on a phone, the 3D view gets taller.
  const setStage = (on) => {
    stage.classList.toggle("board", on);
    document.body.classList.toggle("board-open", on);
    if (!on) return;
    stage.querySelector(".layers")?.classList.remove("open");
    stage.querySelector(".layers-toggle")?.setAttribute("aria-expanded", "false");
  };

  const framing = (which) => {
    // model-frame box of the exploded scene, framed from a fixed direction
    viewer.scene.updateMatrixWorld(true);
    if (which === "aircraft") {
      const box = new THREE.Box3(V(-80, -12, -40), V(22, 12, 40)).applyMatrix4(viewer.model.root.matrixWorld);
      viewer.frameBox(box, { dir: V(0.62, 0.62, 0.78), dist: box.getSize(V(0, 0, 0)).length() * 0.95 });
      return;
    }
    // board and aircraft fitted to the free part of the stage, seen almost square-on from +z
    const x0 = Math.min(board?.back ?? -64, -67) - 1;
    const x1 = Math.max(board?.front ?? 0, 0) + 1;
    const y0 = -6.5;
    const y1 = board?.top ?? 25;
    const fr = free();
    const box = new THREE.Box3(V(x0, y0, -6), V(x1, y1, 8)).applyMatrix4(viewer.model.root.matrixWorld);
    const vt = Math.tan(THREE.MathUtils.degToRad(viewer.camera.fov / 2));
    const usable = fr.h - fr.top - fr.bottom;
    // metres per pixel at the board's depth, by the tighter of the two directions
    const mpp = Math.max((x1 - x0) / (fr.w * 0.98), (y1 - y0) / usable);
    const d = (mpp * fr.h) / 2 / vt + 7;
    box.translate(V(0, ((fr.top - fr.bottom) / 2) * mpp, 0)); // centred under the toolbar
    viewer.frameBox(box, { dir: V(0.03, 0.06, 1), dist: d, exact: true });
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
        setStage(true);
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
        setStage(false);
        return;
      }
      dir = -1;
    },
    toggle(which) {
      if (mode === which && dir >= 0 && k > 0) api.stop();
      else api.start(which);
    },
    // numbered board: the same numbers on the list of units of the lesson, sorted in that order
    legend(root) {
      if (!board?.numbered) return;
      let extra = null; // units the lesson does not list
      for (const it of board.items) {
        const { id, name } = it.c.data;
        let a = root.querySelector(`.tag.comp[href="#/composant/${id}"]`);
        if (!a) {
          if (!extra) {
            extra = document.createElement("div");
            extra.className = "tags board-legend";
            root.querySelector("h1")?.after(extra);
          }
          a = document.createElement("a");
          a.className = "tag comp";
          a.href = `#/composant/${id}`;
          a.textContent = name;
          extra.append(a);
        }
        a.dataset.n = it.el.textContent;
        a.style.order = it.el.textContent;
      }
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
