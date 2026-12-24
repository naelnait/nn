// 070 Operational procedures, set from the training manual: minimum time route around a low
import { X, L, PL, C, A, plot, nf, abs, max, sin, cos, sqrt, exp, PI, range, tr, two, planeTop } from "./kit.js";

const LEN = 3000, R0 = 450; // NM between A and B, radius of the strongest wind
const wind = (S, x, y) => { // low in the northern hemisphere: anticlockwise. x east, y north, NM from the centre of the low
  const dx = x - LEN / 2, dy = y - S.y, r = max(1, Math.hypot(dx, dy)), v = S.v * (r / R0) * exp(0.5 * (1 - (r / R0) ** 2));
  return [(-dy / r) * v, (dx / r) * v];
};
const fly = (S, off) => { // time, ground and air distance along a half-sine track, TAS 480 kt
  const n = 48, sg = S.d === "e" ? 1 : -1; let t = 0, gd = 0;
  for (let i = 0; i < n; i++) {
    const x0 = (i / n) * LEN, x1 = ((i + 1) / n) * LEN, y0 = off * sin((PI * x0) / LEN), y1 = off * sin((PI * x1) / LEN);
    const ds = Math.hypot(x1 - x0, y1 - y0), ux = ((x1 - x0) / ds) * sg, uy = ((y1 - y0) / ds) * sg;
    const [wx, wy] = wind(S, (x0 + x1) / 2, (y0 + y1) / 2), al = wx * ux + wy * uy, cr = -wx * uy + wy * ux;
    t += ds / (sqrt(max(1, 480 ** 2 - cr * cr)) + al); gd += ds;
  }
  return { t, gd, ad: t * 480 };
};
const best = (S) => range(57, (i) => -700 + i * 25).reduce((b, o) => { const { t } = fly(S, o); return t < b.t ? { o, t } : b; }, { o: 0, t: 99 });
const hm = (t) => { const m = Math.round(t * 60); return `${Math.floor(m / 60)} h ${two(m % 60)}`; };
const side = (v) => (abs(v) < 13 ? tr(["directe", "direct"]) : `${nf(abs(v))} NM ${v > 0 ? "N" : "S"}`);

export default {
  "ops/longs-courriers/nat": [{
    t: ["Route de temps minimal", "Minimum time route"],
    s: {
      o: { l: ["Écart de la route au milieu du trajet", "Track offset at mid-route"], min: -700, max: 700, step: 25, v: 0, f: side },
      d: { l: ["Sens du vol", "Direction"], o: [["e", ["Vers l'est", "Eastbound"]], ["w", ["Vers l'ouest", "Westbound"]]], v: "e" },
      v: { l: ["Vent maximal autour de la dépression", "Strongest wind around the low"], min: 0, max: 140, step: 10, v: 100, u: "kt" },
      y: { l: ["Centre de la dépression", "Centre of the low"], min: -400, max: 400, step: 50, v: 0, f: side },
    },
    d: (S) => {
      const x0 = 50, k = 540 / LEN, ym = 138, MX = (x) => x0 + x * k, MY = (y) => ym - y * 0.155, b = best(S);
      const path = (o) => PL(range(49, (i) => [MX((i / 48) * LEN), MY(o * sin((PI * i) / 48))]), o === S.o ? "s1" : "s4 d", o === S.o ? 3.4 : 2.4);
      let s = "";
      if (S.v) for (let i = 0; i < 13; i++) for (let j = 0; j < 7; j++) { const x = 90 + i * 235, y = -690 + j * 230, [u, v] = wind(S, x, y), w = Math.hypot(u, v); if (w < 8) continue; const l = 8 + w * 0.16, c = u / w, q = v / w; s += A(MX(x) - (c * l) / 2, MY(y) + (q * l) / 2, MX(x) + (c * l) / 2, MY(y) - (q * l) / 2, 2, 1.3); }
      s += X(MX(LEN / 2), MY(S.y), ["D", "L"], "m v b h c2", 1.5);
      s += L(MX(0), MY(0), MX(LEN), MY(0), "s0 d", 1.3) + path(b.o) + path(S.o);
      const [a, z] = S.d === "e" ? [MX(0), MX(LEN)] : [MX(LEN), MX(0)];
      s += C(a, MY(0), 5, "f0") + C(z, MY(0), 5, "f0") + X(a, MY(0) - 12, "A", "m b h") + X(z, MY(0) - 12, "B", "m b h") + planeTop(MX(LEN * (S.d === "e" ? 0.27 : 0.73)), MY(S.o * sin(PI * 0.27)), 40, S.d === "e" ? 90 + S.o * 0.026 * -1 : 270 + S.o * 0.026);
      const f = (o) => fly(S, o).t * 60 - fly(S, 0).t * 60, vals = range(29, (i) => f(-700 + i * 50)), lo = Math.floor(Math.min(...vals, -5) / 10) * 10, hi = Math.ceil(max(...vals, 5) / 10) * 10, st = hi - lo > 120 ? 40 : hi - lo > 50 ? 20 : 10;
      const p = plot({ x: [-700, 700], y: [Math.floor(lo / st) * st, Math.ceil(hi / st) * st], xt: 350, yt: st, xl: ["écart au milieu (NM) : sud ← → nord", "mid-route offset (NM): south ← → north"], yl: ["temps gagné (−) ou perdu (+), min", "time saved (−) or lost (+), min"], box: [54, 292, 562, 96] });
      return s + p.ax + PL(range(29, (i) => [p.X(-700 + i * 50), p.Y(vals[i])]), "s0", 2.6) + p.dot(b.o, f(b.o), 4, "") + p.dot(S.o, f(S.o), 1, "");
    },
    r: (S) => { const a = fly(S, S.o), z = fly(S, 0), b = best(S), g = (a.t - z.t) * 60; return [[["Temps de vol", "Flight time"], hm(a.t)], [["Par rapport à la route directe", "Compared with the direct track"], `${g > 0.5 ? "+" : g < -0.5 ? "−" : ""}${nf(abs(g))} min`, g < -0.5 ? "ok" : g > 0.5 ? "no" : ""], [["Distance sol / air", "Ground / air distance"], `${nf(a.gd)} / ${nf(a.ad)} NM`], [["Meilleure route", "Best track"], side(b.o)]]; },
    c: ["TAS 480 kt, 3 000 NM, hémisphère Nord. Autour d'une dépression, l'air tourne dans le sens inverse des aiguilles d'une montre : vers l'est on passe au sud, vers l'ouest au nord. En vert, la route la plus rapide : plus longue au sol, plus courte dans l'air. Écart vertical agrandi.", "TAS 480 kt, 3,000 NM, northern hemisphere. Around a low, air turns anticlockwise: eastbound you pass south, westbound you pass north. In green, the fastest track: longer over the ground, shorter through the air. Vertical offset enlarged."],
  }],
};
