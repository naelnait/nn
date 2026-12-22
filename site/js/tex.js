// Procedural skin textures: panel lines, doors, livery, walkways, concrete. Drawn once on canvases.
import * as THREE from "three";

export const small = () => Math.min(window.innerWidth, window.innerHeight) < 700;
export const rng = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
export const canvas = (w, h) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")];
};
export const texture = (c, { color = true, repeat, aniso = 8 } = {}) => {
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  t.anisotropy = aniso;
  return t;
};
export const LIVERY = { white: "#eef0f2", grey: "#c3c9cf", ink: "#14233f", accent: "#b3125f" };

// ------------------------------------------------------------ fuselage of an airliner
// x = distance from the nose (0 … length), y = angle (-90° bottom … 270°)
export function fuselageMaps({ length, doors = [], cargo = [], joints = [], splices = [], windows, title, reg }) {
  const W = small() ? 2048 : 4096;
  const H = W / 2;
  const [c, g] = canvas(W, H);
  const [cb, b] = canvas(W, H);
  const X = (u) => (u / length) * W;
  const Y = (th) => H - ((th + Math.PI / 2) / (2 * Math.PI)) * H;
  const mx = W / length;
  const my = H / 19; // px per metre around
  const px = W / 4096;
  g.fillStyle = LIVERY.white;
  g.fillRect(0, 0, W, H);
  b.fillStyle = "#808080";
  b.fillRect(0, 0, W, H);
  const R = rng(7);
  // tone of the individual skin panels
  for (let i = 0; i < joints.length - 1; i++)
    for (let k = 0; k < splices.length; k++) {
      const t1 = splices[(k + 1) % splices.length];
      const y0 = Y(splices[k]);
      const y1 = Y(t1 < splices[k] ? t1 + 2 * Math.PI : t1);
      g.fillStyle = `rgba(20,30,50,${0.006 + R() * 0.018})`;
      g.fillRect(X(joints[i]), Math.min(y0, y1), X(joints[i + 1]) - X(joints[i]), Math.abs(y1 - y0));
    }
  // livery, row by row: grey belly, ink tail sweeping up from the belly, accent line ahead of it
  for (let y = 0; y < H; y++) {
    const th = ((H - y) / H) * 2 * Math.PI - Math.PI / 2;
    const s = Math.sin(th);
    if (s < -0.66) {
      g.fillStyle = LIVERY.grey;
      g.fillRect(X(3.4), y, W, 1);
    }
    const k = (s + 1) / 2;
    const u = 45.5 + 10.5 * k ** 1.35;
    g.fillStyle = LIVERY.accent;
    g.fillRect(X(u - 1.5 - 0.5 * k), y, X(0.34 + 0.2 * (1 - k)), 1);
    g.fillStyle = LIVERY.ink;
    g.fillRect(X(u - 0.72 - 0.3 * k), y, W, 1);
  }
  // frames (faint), section joints and lengthwise splices
  const vline = (u, w, a, d) => {
    g.fillStyle = `rgba(30,38,52,${a})`;
    g.fillRect(X(u) - w / 2, 0, w, H);
    b.fillStyle = `rgba(0,0,0,${d})`;
    b.fillRect(X(u) - w / 2, 0, w, H);
  };
  for (let u = 3; u < length - 3; u += 0.635) vline(u, px, 0.035, 0.05);
  for (const u of joints) vline(u, 2.4 * px, 0.32, 0.55);
  const hline = (th, u0, u1, a, d) => {
    g.fillStyle = `rgba(30,38,52,${a})`;
    g.fillRect(X(u0), Y(th), X(u1 - u0), 2 * px);
    b.fillStyle = `rgba(0,0,0,${d})`;
    b.fillRect(X(u0), Y(th), X(u1 - u0), 2 * px);
  };
  for (const th of splices) hline(th, 3.2, length - 5, 0.24, 0.45);
  // fastener rows along the joints
  g.fillStyle = "rgba(30,38,52,.22)";
  for (const u of joints) for (const o of [-0.09, 0.09]) for (let y = 0; y < H; y += 5 * px) g.fillRect(X(u + o), y, 1.4 * px, 1.4 * px);
  // rounded outline, used for doors, hatches and panels
  const panel = (u, th, w, h, { r = 0.12, a = 0.55, lw = 2.6, fill } = {}) => {
    for (const [cx, col, al] of [[g, "30,38,52", a], [b, "0,0,0", 0.8]]) {
      cx.lineWidth = lw * px;
      cx.strokeStyle = `rgba(${col},${al})`;
      cx.beginPath();
      cx.roundRect(X(u), Y(th) - (h / 2) * my, w * mx, h * my, r * mx);
      if (fill && cx === g) {
        cx.fillStyle = fill;
        cx.fill();
      }
      cx.stroke();
    }
  };
  const both = (th) => [th, Math.PI - th];
  for (const u of doors)
    for (const t0 of both(0.085)) {
      panel(u, t0, 1.07, 1.95, { a: 0.75, lw: 3.2 });
      const up = t0 < Math.PI / 2 ? -1 : 1;
      g.fillStyle = "#1c222b";
      g.beginPath();
      g.roundRect(X(u + 0.42), Y(t0) + up * 0.45 * my - 0.17 * my, 0.22 * mx, 0.34 * my, 0.09 * mx);
      g.fill();
      g.fillStyle = "rgba(60,68,80,.9)"; // handle recess, sill plate
      g.fillRect(X(u + 0.36), Y(t0) - up * 0.12 * my, 0.34 * mx, 0.09 * my);
      g.fillStyle = "#9aa1a9";
      g.fillRect(X(u), Y(t0) - up * 1.02 * my - 0.035 * my, 1.07 * mx, 0.07 * my);
    }
  for (const [u, w, th, h] of cargo) {
    panel(u, th, w, h, { a: 0.8, lw: 3.2 });
    panel(u + w * 0.42, th - 0.2, 0.34, 0.22, { a: 0.5, lw: 1.6 });
  }
  // access panels, drains, vents under the belly and near the nose
  const PAN = [[4.3, -1.2, 0.5, 0.5], [6.6, -1.9, 1.2, 0.8], [8.9, -1.35, 0.7, 0.5], [12.2, -1.57, 0.6, 0.6], [16.5, -1.8, 0.5, 0.4], [19.2, -1.3, 0.8, 0.5], [46.2, -1.57, 0.9, 0.6], [49.5, -1.25, 0.6, 0.4], [54.6, -1.7, 1.1, 0.7], [58.5, -1.57, 1.8, 0.9], [61.6, -1.57, 2.1, 1.1], [5.2, -0.62, 0.4, 0.3], [23, -1.1, 0.5, 0.35]];
  for (const [u, th, w, h] of PAN) panel(u, th, w, h, { r: 0.05, a: 0.4, lw: 1.8 });
  // window belt: faint outline of the reinforced band
  if (windows) for (const t0 of both(windows.th)) {
    hline(t0 + 0.085, windows.u0, windows.u1, 0.07, 0.1);
    hline(t0 - 0.085, windows.u0, windows.u1, 0.07, 0.1);
  }
  // text: right side read from the right (nose to the right), left side from the left
  const text = (s, u, th, size, col, { weight = 700, ls = 0.02 } = {}) => {
    for (const side of [1, -1]) {
      g.save();
      g.translate(X(u), Y(side > 0 ? th : Math.PI - th));
      g.scale(side > 0 ? -(mx / my) : mx / my, side > 0 ? 1 : -1);
      g.fillStyle = col;
      g.font = `${weight} ${size * my}px "B612", "Helvetica Neue", Arial, sans-serif`;
      if ("letterSpacing" in g) g.letterSpacing = `${ls * size * my}px`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(s, 0, 0);
      g.restore();
    }
  };
  if (title) text(title, 15.6, 0.62, 1.55, LIVERY.ink, { ls: 0.08 });
  if (reg) text(reg, 43.6, -0.32, 0.5, LIVERY.ink);
  // radome: joint, lightning diverter strips
  vline(1.95, 2.2 * px, 0.4, 0.5);
  g.fillStyle = "rgba(90,98,108,.55)";
  for (let k = 0; k < 10; k++) g.fillRect(X(0.55), Y(-Math.PI / 2 + ((k + 0.5) / 10) * 2 * Math.PI), X(1.35), 1.4 * px);
  // slight dirt trailing aft of the drains and doors
  for (const [u, th, w] of [[13.5, -1.35, 5], [30, -1.2, 9], [47, -1.5, 8], [59, -1.6, 4], [6, -1.55, 6]]) {
    const gr = g.createLinearGradient(X(u), 0, X(u + w), 0);
    gr.addColorStop(0, "rgba(60,58,52,.16)");
    gr.addColorStop(1, "rgba(60,58,52,0)");
    g.fillStyle = gr;
    for (const t of [th, -Math.PI - th]) g.fillRect(X(u), Y(t < -Math.PI / 2 ? t + 2 * Math.PI : t), X(w), 0.35 * my);
  }
  return { map: texture(c), bumpMap: texture(cb, { color: false }) };
}

// ------------------------------------------------------------ wing skins: upper left half, lower right half
export function wingMaps({ span = 34, base = "#c3c5c6", ribs = 0.8, box = [0.13, 0.58], walkway = [3.2, 9.5], text = true } = {}) {
  const H = small() ? 1024 : 2048;
  const W = H / 2;
  const [c, g] = canvas(W, H);
  const [cb, b] = canvas(W, H);
  const px = H / 2048;
  g.fillStyle = base;
  g.fillRect(0, 0, W, H);
  b.fillStyle = "#808080";
  b.fillRect(0, 0, W, H);
  const Y = (s) => H - (s / span) * H;
  const X = (f, lower) => (f * 0.5 + (lower ? 0.5 : 0)) * W;
  const R = rng(21);
  for (let s = 0; s < span; s += ribs * 3)
    for (const lo of [0, 1]) {
      g.fillStyle = `rgba(${R() < 0.5 ? "255,255,255" : "20,28,40"},${0.02 + R() * 0.05})`;
      g.fillRect(X(box[0], lo), Y(s + ribs * 3), X(box[1] - box[0], 0), (ribs * 3 * H) / span);
    }
  const line = (x0, y0, x1, y1, a, d, w = 1.5) => {
    for (const [cx, col, al] of [[g, "28,36,48", a], [b, "0,0,0", d]]) {
      cx.strokeStyle = `rgba(${col},${al})`;
      cx.lineWidth = w * px;
      cx.beginPath();
      cx.moveTo(x0, y0);
      cx.lineTo(x1, y1);
      cx.stroke();
    }
  };
  for (const lo of [0, 1]) {
    for (let s = ribs; s < span; s += ribs) line(X(box[0], lo), Y(s), X(box[1], lo), Y(s), 0.09, 0.14, 1);
    for (let s = ribs * 3; s < span; s += ribs * 6) line(X(0.02, lo), Y(s), X(0.98, lo), Y(s), 0.3, 0.5, 1.6);
    for (const f of [...box, (box[0] + box[1]) / 2]) line(X(f, lo), 0, X(f, lo), H, 0.28, 0.45, 1.6);
    // chordwise streaks
    for (let i = 0; i < 90; i++) {
      const y = R() * H;
      const x = X(0.15 + R() * 0.4, lo);
      const gr = g.createLinearGradient(x, 0, x + W * 0.16, 0);
      gr.addColorStop(0, `rgba(50,52,56,${0.03 + R() * 0.05})`);
      gr.addColorStop(1, "rgba(50,52,56,0)");
      g.fillStyle = gr;
      g.fillRect(x, y, W * 0.16, (1 + R() * 3) * px);
    }
  }
  // tank access panels (lower skin)
  for (let s = ribs * 1.5; s < span * 0.85; s += ribs * 1.5)
    for (const [cx, col, al] of [[g, "28,36,48", 0.4], [b, "0,0,0", 0.6]]) {
      cx.strokeStyle = `rgba(${col},${al})`;
      cx.lineWidth = 1.4 * px;
      cx.beginPath();
      cx.ellipse(X((box[0] + box[1]) / 2 + 0.05, 1), Y(s), W * 0.03, 9 * px, 0, 0, Math.PI * 2);
      cx.stroke();
    }
  // walkway outline (upper skin)
  if (walkway && text) {
    g.strokeStyle = "rgba(24,28,34,.75)";
    g.lineWidth = 2.4 * px;
    g.strokeRect(X(0.2, 0), Y(walkway[1]), X(0.3, 0), Y(walkway[0]) - Y(walkway[1]));
    g.fillStyle = "rgba(24,28,34,.7)";
    g.font = `700 ${11 * px}px Arial`;
    for (const s of [walkway[1] + 0.4, walkway[1] + 5, walkway[1] + 10]) g.fillText("NO STEP", X(0.24, 0), Y(s));
  }
  return { map: texture(c), bumpMap: texture(cb, { color: false }) };
}

// fin and rudder: ink with the accent sweep of the fuselage carried up
export function finMaps() {
  const [c, g] = canvas(512, 1024);
  g.fillStyle = LIVERY.ink;
  g.fillRect(0, 0, 512, 1024);
  for (const x0 of [0, 256]) {
    g.save();
    g.beginPath();
    g.rect(x0, 0, 256, 1024);
    g.clip();
    g.strokeStyle = LIVERY.accent;
    g.lineWidth = 54;
    g.beginPath();
    g.moveTo(x0 - 40, 760);
    g.bezierCurveTo(x0 + 70, 560, x0 + 130, 380, x0 + 330, 210);
    g.stroke();
    g.strokeStyle = "rgba(255,255,255,.9)";
    g.lineWidth = 9;
    g.beginPath();
    g.moveTo(x0 - 40, 812);
    g.bezierCurveTo(x0 + 80, 610, x0 + 140, 425, x0 + 330, 258);
    g.stroke();
    g.restore();
  }
  g.strokeStyle = "rgba(255,255,255,.1)";
  g.lineWidth = 1.5;
  for (let y = 90; y < 1024; y += 118) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(512, y);
    g.stroke();
  }
  return { map: texture(c) };
}

// nacelle: x = angle, y = length; cowl splits, latches, access doors, accent ring
export function nacelleMaps() {
  const W = 1024;
  const H = 512;
  const [c, g] = canvas(W, H);
  const [cb, b] = canvas(W, H);
  g.fillStyle = LIVERY.white;
  g.fillRect(0, 0, W, H);
  b.fillStyle = "#808080";
  b.fillRect(0, 0, W, H);
  const seam = (x, y, w, h, a = 0.55) => {
    g.fillStyle = `rgba(28,36,48,${a})`;
    g.fillRect(x, y, w, h);
    b.fillStyle = "rgba(0,0,0,.8)";
    b.fillRect(x, y, w, h);
  };
  // lengths run downwards from the lip (uv y = l / 5.4, canvas flipped)
  const Y = (l) => H - (l / 5.4) * H;
  for (const l of [0.34, 2.72, 4.6]) seam(0, Y(l), W, 2);
  for (const a of [0.25, 0.75]) seam(a * W - 1, Y(5.2), 2, Y(0.34) - Y(5.2)); // top and bottom splits
  for (const a of [0.02, 0.48]) seam(a * W, Y(2.72), 2, Y(0.34) - Y(2.72), 0.2);
  for (let i = 0; i < 6; i++) {
    g.fillStyle = "rgba(70,78,90,.8)";
    g.fillRect(0.75 * W - 7, Y(0.7 + i * 0.62), 14, 6);
  }
  const door = (a, l, w, h) => {
    for (const [cx, s] of [[g, "rgba(28,36,48,.5)"], [b, "rgba(0,0,0,.7)"]]) {
      cx.strokeStyle = s;
      cx.lineWidth = 1.6;
      cx.strokeRect(a * W, Y(l), w, h);
    }
  };
  door(0.1, 1.5, 60, 46);
  door(0.36, 1.9, 44, 34);
  door(0.62, 1.4, 50, 60);
  door(0.86, 2.2, 38, 30);
  g.fillStyle = LIVERY.accent;
  g.fillRect(0, Y(0.62), W, 9);
  return { map: texture(c), bumpMap: texture(cb, { color: false }) };
}

// perforated acoustic liner of an air intake
export function linerMap() {
  const [c, g] = canvas(256, 256);
  g.fillStyle = "#7b828b";
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#565d66";
  for (let y = 0; y < 256; y += 8) for (let x = 0; x < 256; x += 8) {
    g.beginPath();
    g.arc(x + (y % 16 ? 4 : 0) + 2, y + 2, 1.5, 0, 7);
    g.fill();
  }
  return texture(c, { repeat: [36, 5] });
}

// ------------------------------------------------------------ concrete apron: albedo and roughness
export function apronMaps(repeat) {
  const S = small() ? 1024 : 2048;
  const [c, g] = canvas(S, S);
  const [cr, r] = canvas(S / 2, S / 2);
  const R = rng(3);
  g.fillStyle = "#979691";
  g.fillRect(0, 0, S, S);
  r.fillStyle = "#e0e0e0";
  r.fillRect(0, 0, S / 2, S / 2);
  const n = 4;
  const q = S / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    g.fillStyle = `rgba(${R() < 0.5 ? "255,250,240" : "30,32,36"},${R() * 0.035})`;
    g.fillRect(i * q, j * q, q, q);
  }
  for (let i = 0; i < S * 26; i++) {
    const v = R() < 0.5 ? 60 + R() * 40 : 170 + R() * 50;
    g.fillStyle = `rgba(${v},${v},${v - 4},${0.05 + R() * 0.1})`;
    g.fillRect(R() * S, R() * S, 1 + R() * 2, 1 + R() * 2);
  }
  // stains, tyre marks
  for (let i = 0; i < 11; i++) {
    const x = R() * S;
    const y = R() * S;
    const rad = (12 + R() * 70) * (S / 2048);
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, `rgba(36,34,32,${0.05 + R() * 0.14})`);
    gr.addColorStop(1, "rgba(36,34,32,0)");
    g.fillStyle = gr;
    g.fillRect(x - rad, y - rad, 2 * rad, 2 * rad);
    r.fillStyle = `rgba(80,80,80,${R() * 0.25})`;
    r.beginPath();
    r.arc(x / 2, y / 2, rad / 3, 0, 7);
    r.fill();
  }
  g.lineWidth = 5 * (S / 2048);
  for (let k = 0; k < 7; k++) {
    g.strokeStyle = `rgba(24,24,26,${0.05 + R() * 0.07})`;
    g.beginPath();
    const y = R() * S;
    g.moveTo(-10, y);
    g.bezierCurveTo(S * 0.3, y + (R() - 0.5) * 60, S * 0.7, y + (R() - 0.5) * 60, S + 10, y);
    g.stroke();
  }
  // sealed joints
  for (let i = 0; i <= n; i++) for (const [a, d, e, f] of [[i * q, 0, i * q, S], [0, i * q, S, i * q]]) {
    g.strokeStyle = "rgba(38,38,40,.75)";
    g.lineWidth = 4 * (S / 2048);
    g.beginPath();
    g.moveTo(a, d);
    g.lineTo(e, f);
    g.stroke();
    g.strokeStyle = "rgba(255,255,255,.12)";
    g.lineWidth = 2 * (S / 2048);
    g.beginPath();
    g.moveTo(a + 4, d + 4);
    g.lineTo(e + 4, f + 4);
    g.stroke();
  }
  return { map: texture(c, { repeat, aniso: 16 }), roughnessMap: texture(cr, { color: false, repeat, aniso: 4 }) };
}
