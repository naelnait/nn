// Names of the parts laid over the 3D view, each tied to the model by a leader line that follows the camera.
// Wide stage: labels in two columns, left and right. Narrow stage: numbered dots, repeated in a legend.
import * as THREE from "three";

const PAD = 12;
const GAP = 6;

export function createCallouts(viewer, stage, legend) {
  const root = document.createElement("div");
  root.className = "callouts";
  root.innerHTML = "<svg></svg>";
  stage.appendChild(root);
  const svg = root.firstChild;
  let items = [];
  let on = true;
  let small = false;
  const p = new THREE.Vector3();

  const clear = () => {
    for (const it of items) it.el.remove();
    svg.replaceChildren();
    legend.replaceChildren();
    items = [];
  };
  // anchor: middle of the solid meshes of the part, kept in the frame of the part so that it moves with it
  const anchor = (objects) => {
    const box = new THREE.Box3();
    const b = new THREE.Box3();
    for (const o of objects)
      o.traverse((m) => {
        if (!m.isMesh || m.isInstancedMesh || m.userData.fx) return;
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        box.union(b.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld));
      });
    if (box.isEmpty()) return null;
    const host = objects[0];
    return { host, local: host.worldToLocal(box.getCenter(new THREE.Vector3())) };
  };
  const measure = () => {
    small = stage.clientWidth < 620;
    items.forEach((it, i) => {
      it.el.className = small ? "co num" : "co";
      it.el.textContent = small ? String(i + 1) : it.label;
      it.w = it.el.offsetWidth;
      it.h = it.el.offsetHeight;
    });
    legend.innerHTML = small ? items.map((it, i) => `<a href="${it.href}"><b>${i + 1}</b>${it.label}</a>`).join("") : "";
  };
  // list: [{ label, href, objects: [Object3D] }]
  const set = (list = []) => {
    clear();
    viewer.scene.updateMatrixWorld(true);
    for (const { label, href, objects } of list) {
      const a = anchor(objects);
      if (!a) continue;
      const el = document.createElement("a");
      el.href = href;
      el.title = label;
      root.appendChild(el);
      const line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("r", "4");
      svg.append(line, dot);
      items.push({ ...a, label, href, el, line, dot });
    }
    root.style.display = ""; // laid out, so that the labels can be measured
    if (items.length) measure();
  };
  // labels of a column spread so that they do not overlap, as close as possible to their anchor
  const spread = (col, h) => {
    col.sort((a, b) => a.y - b.y);
    let y = PAD;
    for (const it of col) {
      it.ly = Math.max(y, it.y - it.h / 2);
      y = it.ly + it.h + GAP;
    }
    let max = h - PAD;
    for (let i = col.length - 1; i >= 0; i--) {
      const it = col[i];
      it.ly = Math.min(it.ly, max - it.h);
      max = it.ly - GAP;
    }
  };
  const place = () => {
    const show = on && items.length > 0;
    root.style.display = show ? "" : "none";
    if (!show) return;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    if (small !== w < 620) measure();
    for (const it of items) {
      p.copy(it.local).applyMatrix4(it.host.matrixWorld).project(viewer.camera);
      it.x = ((p.x + 1) / 2) * w;
      it.y = ((1 - p.y) / 2) * h;
      it.seen = p.z < 1 && it.x > -40 && it.x < w + 40 && it.y > -40 && it.y < h + 40;
      it.el.style.visibility = it.seen ? "" : "hidden";
      it.line.style.display = it.dot.style.display = it.seen && !small ? "" : "none";
    }
    const seen = items.filter((it) => it.seen);
    if (small) {
      // discs pushed apart when they would overlap
      for (let k = 0; k < 6; k++)
        for (let i = 0; i < seen.length; i++)
          for (let j = i + 1; j < seen.length; j++) {
            const [a, b] = [seen[i], seen[j]];
            const dx = b.x - a.x || 0.1;
            const dy = b.y - a.y || 0.1;
            const d = Math.hypot(dx, dy);
            if (d >= 27) continue;
            const m = (27 - d) / 2 / d;
            a.x -= dx * m;
            a.y -= dy * m;
            b.x += dx * m;
            b.y += dy * m;
          }
      for (const it of seen) it.el.style.transform = `translate(${(it.x - 10).toFixed(1)}px,${(it.y - 10).toFixed(1)}px)`;
      return;
    }
    // side: the nearer edge, with some inertia so that a label does not hop across while the view turns
    const mid = w / 2;
    for (const it of seen) {
      const k = it.side ? (it.side > 0 ? -0.06 : 0.06) * w : 0;
      it.side = it.x > mid + k ? 1 : -1;
    }
    const cols = [seen.filter((i) => i.side < 0), seen.filter((i) => i.side > 0)];
    const need = (c) => c.reduce((n, i) => n + i.h + GAP, 0);
    for (const [a, b, s] of [[cols[0], cols[1], 1], [cols[1], cols[0], -1]])
      while (a.length > b.length + 2 || (need(a) > h - 2 * PAD && need(b) < need(a) - 60)) {
        const it = a.reduce((m, i) => (Math.abs(i.x - mid) < Math.abs(m.x - mid) ? i : m));
        a.splice(a.indexOf(it), 1);
        it.side = s;
        b.push(it);
      }
    for (const c of cols) {
      spread(c, h);
      for (const it of c) {
        const x = it.side < 0 ? PAD : w - PAD - it.w;
        const y = it.ly;
        it.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
        const ex = it.side < 0 ? x + it.w : x;
        const ey = y + it.h / 2;
        it.line.setAttribute("points", `${ex.toFixed(1)},${ey.toFixed(1)} ${(ex - it.side * 14).toFixed(1)},${ey.toFixed(1)} ${it.x.toFixed(1)},${it.y.toFixed(1)}`);
        it.dot.setAttribute("cx", it.x.toFixed(1));
        it.dot.setAttribute("cy", it.y.toFixed(1));
      }
    }
  };
  viewer.tickers.push(place);
  return {
    set,
    clear,
    dark(d) {
      root.style.setProperty("--co", d ? "#dfe5ea" : "#16191d");
    },
    get count() {
      return items.length;
    },
    show(v) {
      on = v;
      legend.hidden = !v;
    },
  };
}
