// 061 General navigation, set from the training manual: day length and civil twilight, true track along a straight line of a conical chart
import { X, L, P, PL, PG, R, C, plot, nf, abs, min, max, sin, cos, sqrt, rad, range, clamp, fs, tr, two, isSmall } from "./kit.js";

const acosd = (v) => Math.acos(clamp(v, -1, 1)) / rad;
const sun = (S) => {
  const D = 23.44 * sin((360 / 365) * (284 + S.j) * rad), dip = (1.063 * sqrt(S.h)) / 60;
  const el = (t) => Math.asin(clamp(sin(S.l * rad) * sin(D * rad) + cos(S.l * rad) * cos(D * rad) * cos((t - 12) * 15 * rad), -1, 1)) / rad;
  const half = (a) => { const q = (sin(a * rad) - sin(S.l * rad) * sin(D * rad)) / (cos(S.l * rad) * cos(D * rad)); return q > 1 ? 0 : q < -1 ? 12 : acosd(q) / 15; }; // h from noon to that elevation
  const e0 = -0.833 - dip;
  return { D, el, e0, day: half(e0), civ: half(-6) };
};
const hm = (t) => { const m = Math.round((((t % 24) + 24) % 24) * 60) % 1440; return `${two(Math.floor(m / 60))}:${two(m % 60)}`; };
const dur = (h) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)} h ${two(m % 60)}`; };
const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const MO = [["janv.", "févr.", "mars", "avril", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."], ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]];
const date = (j) => { let m = 0; while (j > DAYS[m]) j -= DAYS[m++]; return `${j} ${tr([MO[0][m], MO[1][m]])}`; };

export default {
  "navgen/terre/temps": [{
    t: ["Durée du jour et crépuscule civil", "Day length and civil twilight"],
    s: {
      l: { l: ["Latitude", "Latitude"], min: -80, max: 80, step: 1, v: 49, f: (v) => `${abs(v)}° ${v < 0 ? "S" : "N"}` },
      j: { l: ["Date", "Date"], min: 1, max: 365, step: 1, v: 171, f: date },
      h: { l: ["Altitude de l'observateur", "Observer altitude"], min: 0, max: 40000, step: 1000, v: 0, u: "ft" },
    },
    d: (S) => {
      const q = sun(S), p = plot({ x: [0, 24], y: [-60, 90], xt: 3, yt: 30, xl: ["heure locale moyenne", "local mean time"], yl: ["hauteur du Soleil (°)", "Sun elevation (°)"], xf: (v) => two(v), yf: (v) => `${nf(v)}` });
      const b = (a, z, c) => (z > a ? p.band(a, z, c) : "");
      const n = max(q.civ, q.day);
      let o = b(0, 12 - n, "t0") + b(12 + n, 24, "t0") + b(12 - n, 12 - q.day, "t3") + b(12 + q.day, 12 + n, "t3") + b(12 - q.day, 12 + q.day, "t2");
      o += p.ax + p.f(q.el, "s3", { w: 3.4 }) + p.hl(0, "s0");
      o += p.hl(-6, "s3 d", ["crépuscule civil : −6°", "civil twilight: −6°"], "e c3").replace(/y="([\d.]+)"/, (_, y) => `y="${+y + 5 + fs(1.05)}"`);
      if (q.day > 0 && q.day < 12) for (const [t, k] of [[12 - q.day, -1], [12 + q.day, 1]]) o += p.dot(t, q.el(t), 1, hm(t), k < 0 ? "e" : "");
      const lab = (t, w, s, c) => (w > (isSmall() ? 5 : 3.4) ? X(p.X(t), p.t + p.h - 10, s, `m b ${c} h`) : "");
      o += lab(12, q.day * 2, ["jour", "day"], "c2") + lab((12 - n) / 2, 12 - n, ["nuit", "night"], "") + lab(24 - (12 - n) / 2, 12 - n, ["nuit", "night"], "");
      return o;
    },
    r: (S) => { const q = sun(S), full = q.day >= 12, none = q.day <= 0; return [[["Déclinaison du Soleil", "Sun's declination"], `${nf(abs(q.D), 1)}° ${q.D < 0 ? "S" : "N"}`], [["Lever – coucher", "Sunrise – sunset"], full ? ["jour continu", "continuous day"] : none ? ["pas de lever", "no sunrise"] : `${hm(12 - q.day)} – ${hm(12 + q.day)}`], [["Durée du jour", "Day length"], dur(q.day * 2)], [["Crépuscule civil du soir", "Evening civil twilight"], full ? "–" : q.civ >= 12 ? ["toute la nuit", "all night"] : q.civ > q.day ? dur(q.civ - q.day) : ["masqué par l'altitude", "hidden by altitude"]]]; },
    c: ["Lever et coucher : centre du Soleil à 0° 50′ sous l'horizon visible, qui s'abaisse avec l'altitude. L'équation du temps (± 16 min dans l'année) est négligée.", "Sunrise and sunset: centre of the Sun 0° 50′ below the visible horizon, which drops with altitude. The equation of time (± 16 min over the year) is neglected."],
  }],

  "navgen/cartes/projections": [{
    t: ["Route vraie le long d'une droite de carte", "True track along a straight chart line"],
    s: {
      o: { l: ["Parallèle d'origine", "Parallel of origin"], min: 0, max: 90, step: 1, v: 45, f: (v) => `${v}° N` },
      g: { l: ["Différence de longitude", "Change of longitude"], min: 20, max: 80, step: 10, v: 60, u: "°" },
      e: { l: ["Aller vers l'ouest", "Fly westbound"], b: true, v: false },
    },
    d: (S) => {
      const n = sin(S.o * rad), y0 = 300, hw = 250, tot = n * S.g * rad / 2, m = S.g / 10;
      const pt = (a, up) => { // chart point on the meridian at angle a (rad) from the middle, `up` px towards the pole from the A–B parallel
        if (n < 0.02) return [320 + (tot ? a / tot : 0) * hw, y0 - up];
        const rho = hw / sin(tot); return [320 + (rho - up) * sin(a), y0 + rho * cos(tot) * -1 + (rho - up) * cos(a)];
      };
      const an = (i) => (n < 0.02 ? ((i / m) * 2 - 1) * (tot || 1) : ((i / m) * 2 - 1) * tot);
      const Q = (i, up) => (n < 0.02 ? [320 + ((i / m) * 2 - 1) * hw, y0 - up] : pt(an(i), up));
      let o = "";
      const rho = n < 0.02 ? 1e9 : hw / sin(tot), top = min(190, rho * 0.92);
      for (const up of [-60, 60, 120, 180]) if (up < top) o += PL(range(41, (j) => Q((j / 40) * m, up)), "sg", 1.2);
      for (let i = 0; i <= m; i++) { const [a, b] = [Q(i, -80), Q(i, top)]; o += L(a[0], a[1], b[0], b[1], "sm", 1.2); }
      const A0 = Q(0, 0), B0 = Q(m, 0);
      o += PL(range(61, (j) => Q((j / 60) * m, 0)), "s3 d", 2.4) + L(A0[0], A0[1], B0[0], B0[1], "s1", 3.4);
      const every = m > 6 ? 2 : 1;
      for (let i = 0; i <= m; i++) {
        const a = an(i), x = n < 0.02 ? Q(i, 0)[0] : 320 + rho * cos(tot) * Math.tan(a), t = 90 + n * (i * 10 - S.g / 2) + (S.e ? 180 : 0);
        o += C(x, y0, 4, "f1") + (i % every ? "" : X(x + (i === 0 ? -2 : i === m ? 2 : 0), y0 - 12, `${String(Math.round(t)).padStart(3, "0")}°`, "m b c1 h"));
      }
      const [end, sta] = S.e ? [A0, B0] : [B0, A0];
      o += X(sta[0], sta[1] + fs(1.9), "A", "m b h", 1.1) + X(end[0], end[1] + fs(1.9), "B", "m b h", 1.1);
      const md = Q(m / 2, 0); o += X(md[0], md[1] + (md[1] - y0 < 4 ? fs(1.6) : fs(1.5)), [`loxodromie : ${S.e ? 270 : "090"}°`, `rhumb line: ${S.e ? 270 : "090"}°`], "m b c3 h");
      return o + X(320, 24, n < 0.02 ? "Mercator" : n > 0.999 ? ["stéréographique polaire", "polar stereographic"] : ["conique (Lambert)", "conical (Lambert)"], "m b");
    },
    r: (S) => { const n = sin(S.o * rad), c = n * S.g, k0 = S.e ? 270 : 90, s = S.e ? 1 : -1; const f = (v) => `${String(Math.round(v)).padStart(3, "0")}°`; return [[["Constante du cône n", "Constant of the cone n"], nf(n, 2)], [["Convergence de la carte", "Chart convergency"], `${nf(c, 1)}°`], [["Route au départ A", "Track at departure A"], f(k0 + s * c / 2)], [["Route à l'arrivée B", "Track at arrival B"], f(k0 - s * c / 2)]]; },
    c: ["A et B sont à la même latitude, dans l'hémisphère Nord ; un méridien tous les 10°. La droite passe du côté du pôle. Son angle avec chaque méridien donne la route vraie locale.", "A and B are at the same latitude in the northern hemisphere; one meridian every 10°. The straight line passes on the pole side. Its angle with each meridian gives the local true track."],
  }],
};
