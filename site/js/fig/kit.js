// Figure kit: small interactive SVG figures shown on the stage beside the 3D view.
//
// A figure is a plain object:
//   t   [fr, en] title                    c  [fr, en] caption (HTML), what to look at
//   s   controls, in order: { key: { l:[fr,en], min, max, step, v, u:"kt", f:(v)=>text }      slider
//                                | { l, o:[[value,[fr,en]], …], v }                            choice
//                                | { l, b:true, v:false } }                                    switch
//   i   items: [[ [fr,en] title, [fr,en] text ], …] picked with S.k (chips), or steps when st:true
//   an  true → redrawn continuously, S.T = seconds
//   d   (S) => SVG string, drawn in a 640 × 440 box
//   r   (S) => [[label, value], …] readouts     n  (S) => HTML note under the drawing
// Text keeps a readable size on every screen: use X() and fs() instead of fixed font sizes.
import { LANG, t as T } from "../i18n.js";

export const W = 640;
export const H = 440;
// framed label: centre, size, text, highlighted, second line
export const bx = (x, y, w, h, t, on, sub) => R(x - w / 2, y - h / 2, w, h, on ? "t1 s1" : "fs s0", 6, on ? 2.4 : 1.6) + X(x, y + (sub ? -fs(0.42) : 0), t, `m v b ${on ? "c1" : ""}`) + (sub ? X(x, y + fs(0.85), sub, "m v u", 0.9) : "");
// radio exchange: one line per message, the active one marked
export const talk = (x, y, w, lines, k, gap = 8) => {
  let o = "", yy = y;
  lines.forEach(([who, t], i) => {
    const own = who === 1, st = stack(0, 0, [[t, i === k ? "b" : ""]], w - 40);
    const n = (st.match(/<tspan/g) ?? [1]).length || 1;
    const h = fs(0.9) + max(1, n) * fs(1.28);
    o += R(own ? x + 26 : x, yy, w - 26, h, i === k ? (own ? "t1 s1" : "t2 s2") : "fs sg", 7, i === k ? 2.2 : 1.2) + stack((own ? x + 26 : x) + 12, yy + fs(1.42), [[t, i === k ? "b" : i < k ? "" : "u"]], w - 50);
    yy += h + gap;
  });
  return o;
};
// French typography: no line break before a double punctuation mark or a unit sign
const nb = (v) => (typeof v === "string" ? v.replace(/ (?=[:;!?%»×°])/g, "\u00a0").replace(/« /g, "«\u00a0").replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0") : v);
export const tr = (v) => (LANG === "en" ? (Array.isArray(v) ? v[1] : v) : nb(Array.isArray(v) ? v[0] : v));
const loc = LANG === "en" ? "en-GB" : "fr-FR";
export const nf = (v, d = 0) => (Number.isFinite(v) ? v.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/ /g, " ") : "–");
export const rad = Math.PI / 180;
export const { sin, cos, tan, atan2, sqrt, abs, min, max, PI, round, floor, exp, log } = Math;
export const clamp = (v, a, b) => min(b, max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const tab = (t, x) => {
  if (x <= t[0][0]) return t[0][1];
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return lerp(t[i - 1][1], t[i][1], (x - t[i - 1][0]) / (t[i][0] - t[i - 1][0]));
  return t[t.length - 1][1];
};
export const two = (v) => String(round(v)).padStart(2, "0");
export const hdg = (v) => String(((round(v) % 360) + 360) % 360 || 360).padStart(3, "0");

let F = 12; // font size in box units
let U = 0; // id of the figure being drawn (unique clip paths)
let clock = 0; // time of the figure being drawn, for moving dashes
let UID = 0;
let PN = 0;
export const fs = (k = 1) => F * k;
export const isSmall = () => F > 15;
const n2 = (v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v);
const att = (cls, w) => `${cls ? ` class="${cls}"` : ""}${w ? ` stroke-width="${w}"` : ""}`;

// ------------------------------------------------------------ shapes. Classes: s0…s4 stroke, f0…f4 fill, t1…t4 tint fill
// (0 ink, 1 magenta, 2 blue, 3 amber, 4 green), sm/fm muted, sg grid, fs surface, d dashed, sky gnd sea cloud skin
export const L = (x1, y1, x2, y2, c = "s0", w) => `<line x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2)}" y2="${n2(y2)}"${att(c, w)}/>`;
export const P = (d, c = "s0", w, extra = "") => `<path d="${d}"${att(c, w)}${extra}/>`;
export const pts = (a) => a.map((p, i) => `${i ? "L" : "M"}${n2(p[0])} ${n2(p[1])}`).join("");
export const PL = (a, c, w, extra) => P(pts(a), c, w, extra);
export const PG = (a, c, w, extra) => P(pts(a) + "Z", c, w, extra);
export const R = (x, y, w, h, c = "s0", r = 0, sw) => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(max(0, w))}" height="${n2(max(0, h))}"${r ? ` rx="${r}"` : ""}${att(c, sw)}/>`;
export const C = (x, y, r, c = "s0", w) => `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(max(0, r))}"${att(c, w)}/>`;
export const E = (x, y, rx, ry, c = "s0", w) => `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(rx)}" ry="${n2(ry)}"${att(c, w)}/>`;
export const G = (inner, tf = "", c = "") => `<g${tf ? ` transform="${tf}"` : ""}${c ? ` class="${c}"` : ""}>${inner}</g>`;
export const at = (x, y, inner, rot = 0, sc = 1) => G(inner, `translate(${n2(x)} ${n2(y)})${rot ? ` rotate(${n2(rot)})` : ""}${sc !== 1 ? ` scale(${sc})` : ""}`);
export const arcPath = (cx, cy, r, a0, a1) => { // degrees, 0 = up, clockwise
  const p = (a) => `${n2(cx + r * sin(a * rad))} ${n2(cy - r * cos(a * rad))}`;
  return `M${p(a0)}A${r} ${r} 0 ${abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${p(a1)}`;
};
export const arc = (cx, cy, r, a0, a1, c, w) => P(arcPath(cx, cy, r, a0, a1), c, w);
export const pol = (cx, cy, r, a) => [cx + r * sin(a * rad), cy - r * cos(a * rad)];

// smooth curve through points (Catmull-Rom)
export const SP = (a, c = "s2", w = 2, extra = "") => {
  let d = `M${n2(a[0][0])} ${n2(a[0][1])}`;
  for (let i = 0; i < a.length - 1; i++) {
    const [p0, p1, p2, p3] = [a[max(0, i - 1)], a[i], a[i + 1], a[min(a.length - 1, i + 2)]];
    d += `C${n2(p1[0] + (p2[0] - p0[0]) / 6)} ${n2(p1[1] + (p2[1] - p0[1]) / 6)} ${n2(p2[0] - (p3[0] - p1[0]) / 6)} ${n2(p2[1] - (p3[1] - p1[1]) / 6)} ${n2(p2[0])} ${n2(p2[1])}`;
  }
  return P(d, c, w, extra);
};
// curved arrow, degrees, 0 = up, clockwise when a1 > a0
export const AR = (cx, cy, r, a0, a1, c = 0, w = 3) => {
  const s = a1 > a0 ? 1 : -1;
  const h = 6 + w * 2.4;
  const da = (h / r / rad) * s;
  if (abs(a1 - a0) <= abs(da)) return "";
  const [x, y] = pol(cx, cy, r, a1);
  const [p, q] = [pol(cx, cy, r - (3 + w * 1.2), a1 - da), pol(cx, cy, r + (3 + w * 1.2), a1 - da)];
  return arc(cx, cy, r, a0, a1 - da * 0.8, `s${c}`, w) + PG([[x, y], p, q], `f${c}`);
};

// a line too long for the drawing (phones, larger text) is wrapped on words
const wrap = (s, size, room) => {
  const most = max(9, floor((room + 14) / (size * 0.52)));
  return String(s).split("\n").flatMap((l) => {
    if (l.length <= most || l.includes("<")) return [l];
    const n = Math.ceil(l.length / most);
    const cut = (lim) => l.split(" ").reduce((o, w) => {
      const last = o[o.length - 1];
      if (last && last.length + 1 + w.length > lim) o.push(w);
      else o[o.length - 1] = last ? `${last} ${w}` : w;
      return o;
    }, [""]);
    for (let lim = Math.ceil(l.length / n); lim < most; lim++) { const o = cut(lim); if (o.length <= n) return o; } // balanced lines
    return cut(most);
  });
};
// column of texts, each placed under the previous one whatever its number of lines: [[text, options, size], …]
export const stack = (x, y, items, room = W - x) => {
  let q = y, s = "", first = true;
  for (const [t, o = "", k = 1, gap = 0.45] of items) {
    const lines = wrap(tr(t), F * k, room);
    if (!first) q += F * k * 0.92;
    first = false;
    s += X(x, q, lines.join("\n"), o, k);
    q += F * k * 1.22 * (lines.length - 1) + F * (0.3 * k + gap);
  }
  return s;
};

// text. o: m middle, e end, b bold, u muted, c1…c4 colour, w white, h halo, n mono; k size factor; \n breaks lines
export const X = (x, y, s, o = "", k = 1, rot = 0) => {
  const f = o.split(" ");
  const size = F * k;
  const room = f.includes("m") ? 2 * min(x, W - x) : f.includes("e") ? x : W - x;
  const lines = rot ? String(tr(s)).split("\n") : wrap(tr(s), size, room);
  const cls = ["x", ...f.filter((q) => /^(b|u|c\d|w|h|n)$/.test(q)).map((q) => `x-${q}`)].join(" ");
  const body = lines.length === 1 ? lines[0] : lines.map((l, i) => `<tspan x="${n2(x)}" dy="${i ? n2(size * 1.22) : 0}">${l}</tspan>`).join("");
  const y0 = f.includes("v") ? y + size * 0.35 - ((lines.length - 1) * size * 1.22) / 2 : y;
  return `<text x="${n2(x)}" y="${n2(y0)}" font-size="${n2(size)}" class="${cls}"${f.includes("m") ? ' text-anchor="middle"' : f.includes("e") ? ' text-anchor="end"' : ""}${rot ? ` transform="rotate(${rot} ${n2(x)} ${n2(y0)})"` : ""}>${body}</text>`;
};
// arrow with a solid head; c = "2" → colour index
export const A = (x1, y1, x2, y2, c = 0, w = 2.5, label, lo = "") => {
  const a = atan2(y2 - y1, x2 - x1);
  const l = Math.hypot(x2 - x1, y2 - y1);
  if (l < 0.5) return "";
  const h = min(l * 0.75, 5 + w * 2.6);
  const hw = 2 + w * 1.35;
  const [bx, by] = [x2 - h * cos(a), y2 - h * sin(a)];
  const head = PG([[x2, y2], [bx - hw * sin(a), by + hw * cos(a)], [bx + hw * sin(a), by - hw * cos(a)]], `f${c}`);
  let t = "";
  if (label) {
    const ox = cos(a) * (F * 0.7);
    const side = abs(cos(a)) < 0.4 ? "m" : cos(a) > 0 ? "" : "e";
    const more = (String(tr(label)).split("\n").length - 1) * F * 1.22; // extra lines: keep the text clear of the head
    t = X(x2 + ox, y2 + sin(a) * F * 0.9 + F * 0.35 - (sin(a) < -0.4 ? more : abs(sin(a)) <= 0.4 ? more / 2 : 0), label, `${lo || side} b c${c} h`);
  }
  return L(x1, y1, bx, by, `s${c}`, w) + head + t;
};
// dimension line
export const D = (x1, y1, x2, y2, label, c = "sm", o = "m h") => {
  const a = atan2(y2 - y1, x2 - x1);
  const t = 5;
  const tick = (x, y) => L(x - t * sin(a), y + t * cos(a), x + t * sin(a), y - t * cos(a), c, 1.2);
  const vert = abs(cos(a)) < 0.5;
  return L(x1, y1, x2, y2, c, 1.2) + tick(x1, y1) + tick(x2, y2) + (label ? X((x1 + x2) / 2 + (vert ? F * 0.6 : 0), (y1 + y2) / 2 + (vert ? F * 0.35 : -F * 0.45), label, vert ? "h" : o) : "");
};
// clickable group: sets S[key] = value
export const hit = (key, val, inner) => `<g class="hit" data-set="${key}" data-val="${val}" role="button" tabindex="0">${inner}</g>`;
// leader: dot, thin line, text
export const N = (x, y, tx, ty, label, o = "") => L(x, y, tx, ty, "sm", 1) + C(x, y, 2.6, "f0") + X(tx + (o.includes("e") ? -4 : o.includes("m") ? 0 : 4), ty + F * 0.35, label, `${o} h`);

// ------------------------------------------------------------ plots
// plot({ x:[a,b], y:[a,b], xl, yl, xt:[…]|step, yt, box:[l,t,w,h], xf, yf }) → { ax, X, Y, f(fn,cls,opt), l(points), dot, v, h, area }
export function plot({ x, y, xl, yl, xt, yt, box, xf = (v) => nf(v, v % 1 ? 1 : 0), yf = (v) => nf(v, v % 1 ? 1 : 0), grid = true }) {
  const small = isSmall();
  const [l, t, w, h] = box ?? [small ? 62 : 58, 28, 640 - (small ? 62 : 58) - 24, 440 - 28 - (small ? 62 : 48)];
  const px = (v) => l + ((v - x[0]) / (x[1] - x[0])) * w;
  const py = (v) => t + h - ((v - y[0]) / (y[1] - y[0])) * h;
  const ticks = (a, b, st) => { // multiples of the step inside the range
    if (Array.isArray(st)) return st;
    const s0 = Math.ceil(a / st - 1e-6) * st;
    return range(floor((b - s0) / st + 1.0001), (i) => Math.round((s0 + i * st) * 1e6) / 1e6);
  };
  const xs = xt ? ticks(x[0], x[1], xt) : [];
  const ys = yt ? ticks(y[0], y[1], yt) : [];
  let ax = "";
  if (grid) for (const v of ys) ax += L(l, py(v), l + w, py(v), "sg", 1);
  const wide = max(...xs.map((v) => String(tr(xf(v))).length), 1) * F * 0.56 + F * 0.5;
  const skip = xs.length > 1 ? max(1, Math.ceil(wide / abs(px(xs[1]) - px(xs[0])))) : 1; // drop labels that would collide
  ax += xs.map((v, i) => L(px(v), t + h, px(v), t + h + 4, "sm", 1) + (i % skip ? "" : X(px(v), t + h + 6 + F * 0.85, xf(v), "m u", 0.92))).join("");
  ax += ys.map((v) => X(l - 7, py(v) + F * 0.33, yf(v), "e u", 0.92)).join("");
  ax += L(l, t + h, l + w, t + h, "sm", 1.4) + (yt || yl ? L(l, t, l, t + h, "sm", 1.4) : "");
  if (xl) ax += X(l + w, t + h + 8 + F * (xs.length ? 2.05 : 1), xl, "e u");
  if (yl) ax += X(l - (small ? 40 : 44), t - 10, yl, "u");
  const sample = (fn, a, b, n) => {
    const out = [];
    for (let i = 0; i <= n; i++) {
      const v = a + ((b - a) * i) / n;
      const q = fn(v);
      if (Number.isFinite(q)) out.push([px(v), py(q)]);
    }
    return out;
  };
  const id = `pc${U}_${PN++}`; // several plots may share a figure
  const cl = ` clip-path="url(#${id})"`;
  return {
    ax: `<clipPath id="${id}"><rect x="${l}" y="${t - 2}" width="${w}" height="${h + 4}"/></clipPath>` + ax,
    l, t, w, h, X: px, Y: py,
    f: (fn, c = "s2", { a = x[0], b = x[1], n = 90, w: sw = 2.4, lab, lo = "", at: la } = {}) => {
      const p = sample(fn, a, b, n);
      const e = la === undefined ? p[p.length - 1] : [px(la), py(fn(la))];
      return PL(p, c, sw, cl) + (lab && e ? X(e[0] + (lo.includes("e") ? -5 : 5), clamp(e[1], t + F, t + h) - 5, lab, `${lo} h b c${(c.match(/s(\d)/) ?? [0, 0])[1]}`) : "");
    },
    area: (fn, c = "t2", a = x[0], b = x[1], base = y[0]) => PG([[px(a), py(base)], ...sample(fn, a, b, 80), [px(b), py(base)]], c, 0, cl),
    band: (a, b, c = "t3") => R(px(a), t, px(b) - px(a), h, c),
    hband: (a, b, c = "t3") => R(l, py(b), w, py(a) - py(b), c),
    p: (a, c = "s2", sw = 2.4) => PL(a.map(([u, v]) => [px(u), py(v)]), c, sw, cl),
    dot: (u, v, c = 1, lab, o = "", r = 5) => C(px(u), py(v), r + 2, "fs") + C(px(u), py(v), r, `f${c}`) + (lab ? X(px(u) + (o.includes("e") ? -9 : o.includes("m") ? 0 : 9), py(v) - (o.includes("lo") ? -F * 1.2 : F * 0.5), lab, `${o} b h`) : ""),
    v: (u, c = "sm d", lab, o = "m") => L(px(u), t, px(u), t + h, c, 1.4) + (lab ? X(px(u) + (o.includes("e") ? -4 : o.includes("m") ? 0 : 4), t + F * (o.includes("lo") ? 2.2 : 0.9), lab, `${o} h`) : ""),
    hl: (v, c = "sm d", lab, o = "") => L(l, py(v), l + w, py(v), c, 1.4) + (lab ? X(o.includes("e") ? l + w - 4 : l + 6, py(v) - 5, lab, `${o} h`) : ""),
  };
}
// horizontal bars: rows [[label, value, class?, text?], …]
export function bars(rows, { x = 170, y = 40, w = 430, h, gap = 0.42, max: mx, fmt = (v) => nf(v), base = 0 } = {}) {
  const rh = (h ?? 360) / rows.length;
  const m = mx ?? max(...rows.map((r) => r[1]));
  return L(x, y - 4, x, y + rh * rows.length, "sm", 1.2) + rows.map(([lab, v, c = "f2", tx], i) => {
    const bw = ((v - base) / (m - base)) * w;
    const yy = y + i * rh + (rh * gap) / 2;
    const bh = min(34, rh * (1 - gap));
    return X(x - 8, yy + bh / 2, lab, "e v") + P(`M${x} ${n2(yy)}h${n2(max(0, bw - 4))}q4 0 4 4v${n2(bh - 8)}q0 4 -4 4h${n2(-max(0, bw - 4))}z`, c) + X(x + bw + 6, yy + bh / 2, tx ?? fmt(v), "v b h");
  }).join("");
}

// ------------------------------------------------------------ schematics
export const node = (x, y, w, h, label, { on = true, c = 0, sub, k = 1 } = {}) =>
  R(x - w / 2, y - h / 2, w, h, on ? (c ? `t${c} s${c}` : "fs s0") : "fs sm", 6, on ? 1.8 : 1.2) + X(x, y - (sub ? F * 0.55 : 0), label, `m v ${on ? "b" : "u"}`, k) + (sub ? X(x, y + F * 0.75, sub, "m v u", 0.88) : "");
// pipe: moving dashes when fed. c colour index, on fed, rev reversed, w width
export const pipe = (a, { on = true, c = 2, w = 5, rev = false } = {}) => PL(a, on ? `s${c} pipe` : "sg pipe", w) + (on ? PL(a, `flowing${rev ? " rev" : ""}`, max(1.6, w * 0.42), ` stroke-dashoffset="${n2((rev ? 1 : -1) * ((clock * 34) % 16))}"`) : "");
export const valve = (x, y, open, { c = 2, vert = false, label, lo = "m", dy } = {}) => {
  const r = 9;
  return C(x, y, r, `fs ${open ? `s${c}` : "s0"}`, 2) + (open !== vert ? L(x - r, y, x + r, y, open ? `s${c}` : "s0", 3) : L(x, y - r, x, y + r, open ? `s${c}` : "s0", 3)) + (label ? X(x, y + (dy ?? r + F * 1.05), label, `${lo} h`, 0.92) : "");
};
export const pump = (x, y, on, { c = 2, label, r = 12, lo = "m", dy } = {}) => C(x, y, r, on ? `t${c} s${c}` : "fs sm", 2) + P(`M${x - r * 0.5} ${y + r * 0.5}L${x} ${y - r * 0.62}L${x + r * 0.5} ${y + r * 0.5}Z`, on ? `f${c}` : "fm") + (label ? X(x, y + (dy ?? r + F * 1.05), label, `${lo} h`, 0.92) : "");
export const tank = (x, y, w, h, k, { c = 3, label, sub } = {}) => R(x, y, w, h, "fs", 8) + `<clipPath id="tk${U}_${n2(x)}_${n2(y)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath>` + `<g clip-path="url(#tk${U}_${n2(x)}_${n2(y)})">${R(x, y + h * (1 - k), w, h * k, `t${c}`)}${L(x, y + h * (1 - k), x + w, y + h * (1 - k), `s${c}`, 2)}</g>` + R(x, y, w, h, "s0", 8, 1.8) + (label ? X(x + w / 2, y + h / 2 - (sub ? F * 0.6 : 0), label, "m v b h") : "") + (sub ? X(x + w / 2, y + h / 2 + F * 0.7, sub, "m v h") : "");
export const lamp = (x, y, on, c = 1, label, o = "") => C(x, y, 6, on ? `f${c}` : "fs sm", 1.5) + (on ? C(x, y, 10, `t${c}`) : "") + (label ? X(x + (o.includes("e") ? -13 : 13), y, label, `v ${o}`) : "");

// round instrument: value on a scale from a0 to a1 (degrees, 0 = up). marks: [[value, label]], arcs: [[v0, v1, class]]
export function dial(cx, cy, r, { v, lo, hi, a0 = -140, a1 = 140, marks = [], minor = 0, arcs = [], label, unit, face = true, c = 0, needle = true, map }) {
  const f = map ?? ((q) => a0 + ((q - lo) / (hi - lo)) * (a1 - a0));
  let s = face ? C(cx, cy, r, "fs s0", 2) : "";
  for (const [p, q, cl] of arcs) s += arc(cx, cy, r * 0.93, f(p), f(q), cl, r * 0.07);
  if (minor) for (let q = lo; q <= hi + 1e-9; q += minor) s += L(...pol(cx, cy, r * 0.96, f(q)), ...pol(cx, cy, r * 0.88, f(q)), "sm", 1);
  for (const [q, lab] of marks) s += L(...pol(cx, cy, r * 0.96, f(q)), ...pol(cx, cy, r * 0.82, f(q)), "s0", 1.8) + X(...pol(cx, cy, r * 0.66, f(q)), lab ?? nf(q), "m v", min(1, r / (F * 6.2)));
  if (label) s += X(cx, cy + r * 0.32, label, "m v u", min(0.92, r / (F * 6.5)));
  if (unit) s += X(cx, cy + r * 0.52, unit, "m v u", min(0.85, r / (F * 7)));
  if (needle) {
    const a = f(clamp(v, min(lo, hi), max(lo, hi)));
    const [x, y] = pol(cx, cy, r * 0.8, a);
    const [bx, by] = pol(cx, cy, r * 0.16, a + 180);
    s += L(bx, by, x, y, `s${c}`, max(2.5, r * 0.04)) + C(cx, cy, r * 0.07, `f${c}`);
  }
  return s;
}
export function compass(cx, cy, r, { up = 0, card = true, step = 30, label = true } = {}) {
  let s = card ? C(cx, cy, r, "fs s0", 1.8) : "";
  for (let a = 0; a < 360; a += 10) s += L(...pol(cx, cy, r, a - up), ...pol(cx, cy, r - (a % 30 ? 5 : 9), a - up), "s0", a % 30 ? 1 : 1.8);
  if (label) for (let a = 0; a < 360; a += step) s += X(...pol(cx, cy, r - 9 - F * 0.8, a - up), { 0: "N", 90: "E", 180: "S", 270: tr(["O", "W"]) }[a] ?? a / 10, `m v ${a % 90 ? "u" : "b"}`, 0.95);
  return s;
}

// ------------------------------------------------------------ silhouettes (length 100 units, nose to the right / up)
const SIDE = {
  jet: "M50 .4C48.5-3 44-4.7 38-4.7H-31C-40-4.6-47-3.4-50.5-1.6L-50 .1C-42 2-34 4.5-25 4.5H40C46 4.3 50 2.6 50 .4Z M-31-4.6L-43-17.6H-49.4L-45.6-2.8Z",
  ga: "M50 1C49-1 47-1.8 45-2L30-3.6L20-11.5H2L-10-6L-44-2.6L-50-1L-44 2L-4 8H28C40 8 48 5 50 1Z M-33-3L-42-15.5H-50.5L-49-1.5Z",
};
export const plane = (x, y, s, rot = 0, { kind = "jet", c = "skin", gear = false, flip = false } = {}) => {
  let b = P(SIDE[kind], c, 1.2);
  if (kind === "jet") b += P("M12 1.6L-16 3.6L-13 1.2L4-1Z", "f0") + P("M14 3.2h9q2.5 2 0 4.6h-9q-3-2.3 0-4.6Z", "fm") + P("M-39-1.5L-49-.4L-47-2.4Z", "f0") + P("M44.5-2.2L41-3.4L40-1.6L45-1Z", "f0") + (gear ? L(38, 4, 38, 8, "s0", 1) + C(38, 9, 2, "f0") + L(-3, 4, -3, 8, "s0", 1) + C(-5, 9, 2.2, "f0") + C(-1, 9, 2.2, "f0") : "");
  else b += P("M22-12.6H-1L-3-10.8L21-10.4Z", "f0") + P("M19-10L28-3.6L18-3.4L14-10Z", "fm") + P("M-36-3L-49-2L-47-4Z", "f0") + L(50, -8, 50, 10, "s0", 1.4) + (gear !== null ? L(34, 7, 36, 13, "s0", 1.2) + C(36, 15, 3, "f0") + L(2, 7, 4, 13, "s0", 1.2) + C(4, 15, 3.4, "f0") : "");
  return G(b, `translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)}) scale(${(flip ? -1 : 1) * (s / 100)} ${s / 100})`, "pl");
};
const TOP = {
  jet: "M0-50C2.6-49 4.6-44 4.6-38V-20L6-18L48 8V13L20 6.6L5-1 4.6 8V32L16 41V45.4L2.4 43L0 50L-2.4 43L-16 45.4V41L-4.6 32V8L-5-1L-20 6.6L-48 13V8L-6-18L-4.6-20V-38C-4.6-44-2.6-49 0-50Z",
  ga: "M0-50C3-49 5-46 5.6-38L6.4-24H66V-7L30-4H6L3 32H21V44H2L0 50L-2 44H-21V32H-3L-6-4H-30L-66-7V-24H-6.4L-5.6-38C-5-46-3-49 0-50Z",
};
export const planeTop = (x, y, s, rot = 0, { kind = "jet", c = "skin" } = {}) => G(P(TOP[kind], c, 1.6) + (kind === "jet" ? P("M13-21h5v11h-5zM-18-21h5v11h-5z", "fm") : L(-10, -51, 10, -51, "s0", 2)), `translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)}) scale(${s / 100})`, "pl");
export const planeBack = (x, y, s, bank = 0, { kind = "jet", c = "skin" } = {}) => G(kind === "jet"
  ? P("M-5 2L-50-6L-50-7.6L-5-1.6ZM5 2L50-6L50-7.6L5-1.6Z", "f0") + C(0, 0, 5.6, c, 1.2) + P("M-1-5L-.6-19H.6L1-5Z", "f0") + P("M-3-2L-16-4.4M3-2L16-4.4", "s0", 1.2) + C(-16, 4, 3.4, c, 1.2) + C(16, 4, 3.4, c, 1.2)
  : P("M-60-9.6L0-8L60-9.6V-7.6L0-5.6L-60-7.6Z", "f0") + R(-5, -6, 10, 13, c, 3.4, 1.2) + P("M-1-9L-.6-19H.6L1-9Z", "f0") + L(-5, 4, -30, -7, "s0", 1) + L(5, 4, 30, -7, "s0", 1) + L(-4, 6, -13, 13, "s0", 1.2) + L(4, 6, 13, 13, "s0", 1.2) + R(-15, 11, 3, 6, "f0", 1) + R(12, 11, 3, 6, "f0", 1), `translate(${n2(x)} ${n2(y)}) rotate(${n2(bank)}) scale(${s / 100})`, "pl");

// aerofoil section, leading edge at (x, y), chord c to the right, nose-up angle a. flap: deflection of the last 28 %
export function foil(x, y, c, a = 0, { t = 0.12, m = 0.025, flap = 0, cls = "skin", slat = 0, sym = false } = {}) {
  const cam = sym ? 0 : m;
  const pt = (f, s) => {
    const yt = 5 * t * (0.2969 * sqrt(f) - 0.126 * f - 0.3516 * f * f + 0.2843 * f ** 3 - 0.1036 * f ** 4);
    const yc = f < 0.4 ? (cam / 0.16) * (0.8 * f - f * f) : (cam / 0.36) * (0.2 + 0.8 * f - f * f);
    let [px, py] = [f, yc + s * yt];
    if (flap && f > 0.72) {
      const d = -flap * rad;
      const [dx, dy] = [px - 0.72, py];
      [px, py] = [0.72 + dx * cos(d) - dy * sin(d), dx * sin(d) + dy * cos(d)];
    }
    return [px * c, -py * c];
  };
  const fsn = range(41, (i) => 0.5 - 0.5 * cos((PI * i) / 40));
  const ring = [...fsn.map((f) => pt(f, 1)), ...fsn.slice().reverse().map((f) => pt(f, -1))];
  return at(x, y, PG(ring, cls, 1.6) + (slat ? P(`M${-0.035 * c} ${0.05 * c}Q${-0.05 * c} ${-0.02 * c} ${0.09 * c} ${-0.075 * c}Q${0} ${-0.01 * c} ${-0.035 * c} ${0.05 * c}Z`, cls, 1.4) : ""), a);
}
// point of the same frame: f chord fraction, h height in chords (positive up)
export const foilPt = (x, y, c, a, f, h = 0) => [x + (f * cos(a * rad) + h * sin(a * rad)) * c, y + (f * sin(a * rad) - h * cos(a * rad)) * c];

export const cloud = (x, y, w, c = "cloud") => P(`M${n2(x - w * 0.42)} ${n2(y)}a${n2(w * 0.13)} ${n2(w * 0.13)} 0 0 1 ${n2(w * 0.06)} ${n2(-w * 0.2)}a${n2(w * 0.17)} ${n2(w * 0.17)} 0 0 1 ${n2(w * 0.3)} ${n2(-w * 0.11)}a${n2(w * 0.15)} ${n2(w * 0.15)} 0 0 1 ${n2(w * 0.29)} ${n2(w * 0.09)}a${n2(w * 0.12)} ${n2(w * 0.12)} 0 0 1 ${n2(w * 0.17)} ${n2(w * 0.22)}z`, c, 1.4);
export const ground = (y, c = "gnd") => R(0, y, W, H - y, c) + L(0, y, W, y, "s0", 1.4);
export const sky = () => R(0, 0, W, H, "sky");
export const person = (x, y, s = 1, c = "f0") => at(x, y, C(0, -34, 7.5, c) + P("M-11 0V-14Q-11-24 0-24Q11-24 11-14V0Z", c), 0, s);
// runway seen from above, threshold at (x, y), pointing up when rot = 0
export const runway = (x, y, len, w, rot = 0, num = "") => at(x, y, R(-w / 2, -len, w, len, "asphalt") + range(max(2, floor(len / 34)), (i) => R(-1.3, -len + 16 + i * 34, 2.6, 18, "fw")).join("") + range(6, (i) => R(-w / 2 + (w / 6.6) * (i + 0.4), -14, w / 13, 11, "fw")).join("") + (num ? X(0, -19, num, "m w b", 0.9) : ""), rot);

// ------------------------------------------------------------ globe: orthographic view centred on (lat0, lon0)
export function globe(cx, cy, r, lat0, lon0) {
  const f0 = lat0 * rad;
  const pr = (lat, lon) => {
    const [f, l] = [lat * rad, (lon - lon0) * rad];
    return [cx + r * cos(f) * sin(l), cy - r * (cos(f0) * sin(f) - sin(f0) * cos(f) * cos(l)), sin(f0) * sin(f) + cos(f0) * cos(f) * cos(l) > -0.001];
  };
  const run = (list, c, w) => {
    let d = "";
    let pen = false;
    for (const [la, lo] of list) {
      const [x, y, v] = pr(la, lo);
      if (v) d += `${pen ? "L" : "M"}${n2(x)} ${n2(y)}`;
      pen = v;
    }
    return P(d, c, w);
  };
  const grat = (step = 30) => {
    let s = C(cx, cy, r, "sea s0", 1.8);
    for (let lo = -180; lo < 180; lo += step) s += run(range(61, (i) => [-90 + i * 3, lo]), "sm", 0.8);
    for (let la = -60; la <= 60; la += step) s += run(range(121, (i) => [la, -180 + i * 3]), la ? "sm" : "s0", la ? 0.8 : 1.6);
    return s;
  };
  const gc = (a, b, n = 60) => {
    const v = ([la, lo]) => [cos(la * rad) * cos(lo * rad), cos(la * rad) * sin(lo * rad), sin(la * rad)];
    const [p, q] = [v(a), v(b)];
    const w = Math.acos(clamp(p[0] * q[0] + p[1] * q[1] + p[2] * q[2], -1, 1));
    return range(n + 1, (i) => {
      const [k1, k2] = [sin((1 - i / n) * w) / sin(w), sin((i / n) * w) / sin(w)];
      const u = p.map((c, j) => c * k1 + q[j] * k2);
      return [Math.asin(clamp(u[2], -1, 1)) / rad, atan2(u[1], u[0]) / rad];
    });
  };
  return { pr, run, grat, gc };
}
export const gcDist = (a, b) => Math.acos(clamp(sin(a[0] * rad) * sin(b[0] * rad) + cos(a[0] * rad) * cos(b[0] * rad) * cos((b[1] - a[1]) * rad), -1, 1)) / rad * 60;
export const gcTrack = (a, b) => (atan2(sin((b[1] - a[1]) * rad) * cos(b[0] * rad), cos(a[0] * rad) * sin(b[0] * rad) - sin(a[0] * rad) * cos(b[0] * rad) * cos((b[1] - a[1]) * rad)) / rad + 360) % 360;

// ------------------------------------------------------------ atmosphere (ISA)
export const isaT = (ft) => (ft < 36089 ? 15 - 0.0019812 * ft : -56.5);
export const isaP = (ft) => (ft < 36089 ? 1013.25 * (1 - 6.87559e-6 * ft) ** 5.25588 : 226.32 * exp(-(ft - 36089) / 20806));
export const isaRho = (ft, dT = 0) => (isaP(ft) * 100) / (287.05 * (isaT(ft) + dT + 273.15));
export const sigma = (ft, dT = 0) => isaRho(ft, dT) / 1.225;
export const sound = (ft, dT = 0) => 38.967854 * sqrt(isaT(ft) + dT + 273.15);
export const tas = (cas, ft) => { // calibrated → true airspeed, compressible (kt)
  const qc = 1013.25 * ((1 + 0.2 * (cas / 661.4786) ** 2) ** 3.5 - 1);
  const m = sqrt(5 * ((qc / isaP(ft) + 1) ** (2 / 7) - 1));
  return { mach: m, tas: m * sound(ft), eas: m * sound(ft) * sqrt(sigma(ft)) };
};
// split-flap style data row used on charts: cells [[label, value], …]
export const cells = (x, y, w, h, list) => list.map(([a, b], i) => R(x + (i * w) / list.length, y, w / list.length, h, "fs s0", 0, 1.2) + X(x + ((i + 0.5) * w) / list.length, y + h * 0.3, a, "m v u", 0.82) + X(x + ((i + 0.5) * w) / list.length, y + h * 0.68, b, "m v b")).join("");

// ------------------------------------------------------------ mounting
const ctlHtml = (key, c, v) => {
  if (c.b) return `<div class="fc fc-b"><button type="button" class="tog" role="switch" aria-checked="${!!v}" data-k="${key}"><i></i>${tr(c.l)}</button></div>`;
  if (c.o) return `<div class="fc fc-o"><span class="fl" id="fl-${key}">${tr(c.l)}</span><div class="seg" role="group" aria-labelledby="fl-${key}">${c.o.map(([val, lab], i) => `<button type="button" data-k="${key}" data-i="${i}" aria-pressed="${val === v}">${tr(lab)}</button>`).join("")}</div></div>`;
  return `<div class="fc fc-r"><label for="fr-${key}">${tr(c.l)}</label><output>${fmt(c, v)}</output><input id="fr-${key}" type="range" min="${c.min}" max="${c.max}" step="${c.step ?? 1}" value="${v}" data-k="${key}"></div>`;
};
const fmt = (c, v) => (c.f ? tr(c.f(v)) : `${nf(v, (String(c.step ?? 1).split(".")[1] ?? "").length)}${c.u ? (c.u === "°" || c.u === "%" && LANG === "en" ? c.u : ` ${tr(c.u)}`) : ""}`);

export function mountFigure(host, def) {
  const S = { T: 0, k: 0 };
  const id = ++UID;
  for (const [k, c] of Object.entries(def.s ?? {})) S[k] = c.v ?? (c.o ? c.o[0][0] : c.b ? false : c.min);
  const many = def.i?.length > 7;
  host.innerHTML = `<div class="fig"><div class="fig-draw"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${tr(def.t).replace(/"/g, "'")}"></svg></div>
  <div class="fig-under">${def.i ? `<div class="fig-items${def.st ? " steps" : ""}" role="group">${def.st ? `<button type="button" class="stp" data-step="-1" aria-label="${T("Étape précédente", "Previous step")}">‹</button>` : ""}<div class="chips${many ? " many" : ""}">${def.i.map((q, i) => `<button type="button" data-k="k" data-i="${i}">${def.st ? `<b>${i + 1}</b>` : tr(q[0])}</button>`).join("")}</div>${def.st ? `<button type="button" class="stp" data-step="1" aria-label="${T("Étape suivante", "Next step")}">›</button>` : ""}</div>` : ""}
  ${def.s ? `<div class="fig-ctl">${Object.entries(def.s).map(([k, c]) => ctlHtml(k, c, S[k])).join("")}</div>` : ""}
  <div class="fig-read" aria-live="off"></div><div class="fig-note" aria-live="polite"></div>${def.c ? `<p class="fig-cap">${tr(def.c)}</p>` : ""}</div></div>`;
  const svg = host.querySelector("svg");
  const read = host.querySelector(".fig-read");
  const note = host.querySelector(".fig-note");
  const area = host.querySelector(".fig-draw");
  const measure = () => {
    const s = min((area.clientWidth - 24) / W, (area.clientHeight - 18) / H) || 1;
    F = clamp(12.6 * (0.45 + 0.55 * s), 11.4, 16.5) / s;
  };
  let lastRead = "";
  let lastNote = null;
  const draw = () => {
    measure();
    U = id;
    PN = 0;
    clock = S.T;
    svg.innerHTML = def.d(S);
    const rd = def.r ? def.r(S).filter(Boolean).map(([a, b, c]) => `<div><dt>${tr(a)}</dt><dd${c ? ` class="${c}"` : ""}>${tr(b)}</dd></div>`).join("") : "";
    if (rd !== lastRead) read.innerHTML = (lastRead = rd) ? `<dl>${rd}</dl>` : "";
    const nt = def.i ? `<b>${def.st ? `${S.k + 1}. ` : ""}${tr(def.i[S.k][0])}</b> ${tr(def.i[S.k][1] ?? "")}` : def.n ? tr(def.n(S)) ?? "" : "";
    if (nt !== lastNote) note.innerHTML = lastNote = nt;
    if (def.i) host.querySelectorAll('.chips [data-k="k"]').forEach((b, i) => b.setAttribute("aria-pressed", String(i === S.k)));
  };
  // a rule may have moved another value (fuel burned cannot exceed fuel on board): show it
  const sync = () => host.querySelectorAll('input[type="range"]').forEach((e) => {
    const v = S[e.dataset.k];
    if (+e.value !== v) e.value = v;
    e.closest(".fc").querySelector("output").textContent = fmt(def.s[e.dataset.k], v);
  });
  const set = (k, v) => {
    S[k] = v;
    def.on?.(S, k);
    sync();
    const c = def.s?.[k];
    if (c?.o) host.querySelectorAll(`.seg [data-k="${k}"]`).forEach((b, i) => b.setAttribute("aria-pressed", String(c.o[i][0] === v)));
    if (c?.b) host.querySelector(`.tog[data-k="${k}"]`)?.setAttribute("aria-checked", String(!!v));
    draw();
  };
  host.onclick = (e) => {
    const b = e.target.closest("[data-step],[data-k],[data-set]");
    if (!b || b.tagName === "INPUT") return;
    if (b.dataset.step) return set("k", clamp(S.k + +b.dataset.step, 0, def.i.length - 1));
    if (b.dataset.set) {
      const v = b.dataset.val;
      return set(b.dataset.set, v === "true" ? true : v === "false" ? false : Number.isFinite(+v) ? +v : v);
    }
    const k = b.dataset.k;
    if (k === "k") return set("k", +b.dataset.i);
    const c = def.s[k];
    set(k, c.b ? !S[k] : c.o[+b.dataset.i][0]);
  };
  host.onkeydown = (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-set]")) {
      e.preventDefault();
      const { set: k, val } = e.target.dataset;
      e.target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      host.querySelector(`[data-set="${k}"][data-val="${val}"]`)?.focus();
    }
  };
  host.oninput = (e) => {
    const k = e.target.dataset.k;
    if (!k) return;
    S[k] = +e.target.value;
    def.on?.(S, k);
    sync();
    draw();
  };
  const ro = new ResizeObserver(draw);
  ro.observe(area);
  draw();
  let raf = 0;
  let last = performance.now();
  let acc = 0;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  svg.classList.toggle("an", !!def.an);
  if (def.an && !still) {
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = clamp((now - last) / 1000, 0, 0.1);
      last = now;
      acc += dt;
      S.T += dt;
      if (acc < 0.03) return;
      def.step?.(S, acc);
      acc = 0;
      draw();
    };
    raf = requestAnimationFrame(loop);
  }
  return {
    S,
    set,
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.onclick = host.oninput = host.onkeydown = null;
      host.innerHTML = "";
    },
  };
}

// still drawing of a figure in its first state, without controls (index pages)
export function thumbnail(def) {
  const S = { T: 1.7, k: 0 };
  for (const [k, c] of Object.entries(def.s ?? {})) S[k] = c.v ?? (c.o ? c.o[0][0] : c.b ? false : c.min);
  U = ++UID;
  PN = 0;
  clock = S.T;
  F = 15;
  return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${def.d(S)}</svg>`;
}
