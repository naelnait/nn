// 010 Air law, set from the training manual: departure gradient over an obstacle, Mach number technique
import { X, L, PL, PG, C, D, plot, planeTop, plane, nf, abs, max, min, range, tr } from "./kit.js";

const NM = 6076.12, A0 = 573.6; // ft per NM, speed of sound at FL370 in kt
const pdg = (S) => { // obstacle identification surface: 2.5 % from 16 ft above the DER
  const d = S.d * NM, ois = 16 + 0.025 * d, hit = S.h > ois, g = hit ? (S.h - 16) / d + 0.008 : 0.033;
  return { d, ois, hit, g, top: 16 + g * d };
};
const need = (dm) => (dm < 0 ? null : dm >= 6 ? 5 : dm >= 2 ? 11 - dm : 10); // minutes, by whole hundredths of Mach

export default {
  "droit/procedures/departs-approches": [{
    t: ["Pourquoi une pente de départ supérieure à 3,3 % ?", "Why a departure gradient above 3.3 %?"],
    s: {
      d: { l: ["Obstacle : distance de l'extrémité de piste", "Obstacle: distance from the runway end"], min: 1, max: 10, step: 0.5, v: 4, u: "NM" },
      h: { l: ["Obstacle : hauteur au-dessus de l'extrémité", "Obstacle: height above the runway end"], min: 0, max: 2400, step: 50, v: 900, u: "ft" },
      g: { l: ["Pente de montée de l'avion", "Aircraft climb gradient"], min: 2, max: 10, step: 0.1, v: 5.6, u: "%" },
      v: { l: ["Vitesse sol", "Ground speed"], min: 100, max: 260, step: 10, v: 180, u: "kt" },
    },
    d: (S) => {
      const q = pdg(S), ym = max(2500, S.h + 700), p = plot({ x: [0, 11], y: [0, ym], xt: 1, yt: ym > 2800 ? 1000 : 500, xl: ["distance depuis l'extrémité de piste (NM)", "distance from the runway end (NM)"], yl: ["hauteur (ft)", "height (ft)"], box: [58, 40, 556, 330] });
      const ln = (g, c, w) => { const xe = min(11, (ym - 16) / (g * NM)); return PL([[p.X(0), p.Y(16)], [p.X(xe), p.Y(16 + g * NM * xe)]], c, w); };
      const xo = p.X(S.d), end = min(11, (ym - 16) / (0.025 * NM)), ga = S.g / 100, xp = min(S.d * 0.62, (ym * 0.8 - 16) / (ga * NM));
      let s = p.ax + PG([[p.X(0), p.Y(16)], [p.X(end), p.Y(16 + 0.025 * NM * end)], [p.X(end), p.Y(0)], [p.X(0), p.Y(0)]], "t0", 0);
      if (S.h) s += PG([[xo - 26, p.Y(0)], [xo - 7, p.Y(S.h * 0.8)], [xo, p.Y(S.h)], [xo + 9, p.Y(S.h * 0.75)], [xo + 28, p.Y(0)]], "t3 s3", 1.8);
      s += ln(0.025, "s0 d", 1.6) + ln(q.g, "s2", 2.4) + ln(ga, "s1", 3) + C(xo, p.Y(q.top), 4, "f2");
      s += L(p.X(0), p.Y(394), p.X(11), p.Y(394), "sg d", 1.2) + X(p.X(10.95), p.Y(394) + 15, ["394 ft : premier virage possible", "394 ft: earliest turn"], "e sm h");
      s += plane(p.X(xp), p.Y(16 + ga * NM * xp) - 11, 46, -(Math.atan((ga * NM * (p.h / ym)) / (p.w / 11)) * 180) / Math.PI);
      return s;
    },
    r: (S) => { const q = pdg(S), c = 16 + (S.g / 100) * q.d - S.h, ok = S.g / 100 >= q.g - 1e-6; return [
      [["Surface d'identification (2,5 %) à cet endroit", "Identification surface (2.5 %) there"], `${nf(q.ois)} ft`, q.hit ? "wa" : "ok"],
      [["Pente publiée", "Published gradient"], q.hit ? `${nf(q.g * 100, 1)} % ${tr(["jusqu'à", "to"])} ${nf(Math.ceil(q.top / 50) * 50)} ft` : `${nf(3.3, 1)} %`],
      [["Vitesse verticale nécessaire", "Vertical speed needed"], `${nf(Math.ceil((q.g * S.v * NM) / 60 / 10) * 10)} ft/min`],
      [["Marge de l'avion sur l'obstacle", "Aircraft margin over the obstacle"], `${c < 0 ? "−" : ""}${nf(abs(c))} ft`, ok ? "ok" : "no"]]; },
    n: (S) => (pdg(S).hit ? ["L'obstacle perce la surface à 2,5 % (tirets noirs). La pente publiée (bleu) passe au-dessus de lui avec une marge de 0,8 % de la distance parcourue. L'avion (rouge) doit monter au moins aussi raide, tous moteurs en marche.", "The obstacle breaks through the 2.5 % surface (black dashes). The published gradient (blue) passes above it with a margin of 0.8 % of the distance flown. The aircraft (red) must climb at least as steeply, all engines running."] : ["L'obstacle reste sous la surface à 2,5 % (tirets noirs) : la pente normale de 3,3 % (bleu) suffit et rien de particulier n'est publié.", "The obstacle stays below the 2.5 % surface (black dashes): the standard 3.3 % gradient (blue) is enough and nothing special is published."]),
  }],

  "droit/ats/separation": [{
    t: ["Technique du nombre de Mach : l'intervalle en route", "Mach number technique: the interval en route"],
    s: {
      a: { l: ["Mach du premier avion", "Mach of the first aircraft"], min: 0.76, max: 0.88, step: 0.01, v: 0.85, f: (v) => `M ${nf(v, 2)}` },
      b: { l: ["Mach du second", "Mach of the second"], min: 0.76, max: 0.88, step: 0.01, v: 0.82, f: (v) => `M ${nf(v, 2)}` },
      i: { l: ["Intervalle au point commun", "Interval at the common point"], min: 3, max: 15, step: 1, v: 8, u: "min" },
      x: { l: ["Distance parcourue par le premier", "Distance flown by the first"], min: 200, max: 2000, step: 50, v: 1000, u: "NM" },
    },
    d: (S) => {
      const va = S.a * A0, vb = S.b * A0, X0 = 52, y = 92, db = max(0, (S.x / va - S.i / 60) * vb), sep = S.x - db; // NM between the two
      const span = max(160, sep + 40), hi = max(S.x, db) + 18, MX = (nm) => 614 - ((hi - nm) / span) * 562, xa = MX(S.x), xb = MX(db); // the strip follows the two aircraft
      const gap = (x) => S.i + (x / vb - x / va) * 60, nd = need(Math.round((S.a - S.b) * 100));
      const p = plot({ x: [0, 2000], y: [0, 30], xt: 500, yt: 5, xl: ["distance depuis le point commun (NM)", "distance from the common point (NM)"], yl: ["intervalle (min)", "interval (min)"], box: [X0, 196, 536, 186] });
      let s = L(X0, y, 614, y, "s0 d", 1.4);
      if (MX(0) >= X0) s += PG([[MX(0), y - 9], [MX(0) + 8, y + 6], [MX(0) - 8, y + 6]], "f0", 1) + X(MX(0), y + 24, ["point commun", "common point"], "m sm h");
      s += planeTop(xb, y, 44, 90) + planeTop(xa, y, 44, 90) + X(xa, y - 34, "1", "m b h c1") + X(xb, y - 34, "2", "m b h c2");
      if (xa - xb > 90) s += D(xb, y + 38, xa, y + 38, `${nf(sep)} NM`);
      s += p.ax; if (nd) s += p.hband(0, nd, "t3") + L(p.X(0), p.Y(nd), p.X(2000), p.Y(nd), "s3", 1.8) + X(p.X(1990), p.Y(nd) + 16, [`minimum ${nd} min`, `minimum ${nd} min`], "e b h c3");
      const pts = range(41, (n) => [n * 50, gap(n * 50)]).filter(([, g]) => g >= 0 && g <= 30);
      return s + PL(pts.map(([a, b]) => [p.X(a), p.Y(b)]), "s2", 3) + (gap(S.x) >= 0 && gap(S.x) <= 30 ? p.dot(S.x, gap(S.x), 1, "") : "");
    },
    r: (S) => { const n = Math.round((S.a - S.b) * 100), nd = need(n), g = S.i + (S.x / (S.b * A0) - S.x / (S.a * A0)) * 60, sg = n > 0 ? "+" : n < 0 ? "−" : ""; return [
      [["Écart de Mach du premier", "Mach difference of the first"], `${sg}${nf(abs(n) / 100, 2)}`, n < 0 ? "no" : ""],
      [["Minimum exigé", "Minimum required"], nd ? `${nd} min` : tr(["technique refusée", "technique not allowed"]), nd ? "" : "no"],
      [["Intervalle au point commun", "Interval at the common point"], `${S.i} min`, nd && S.i >= nd ? "ok" : "no"],
      [["Intervalle à cette distance", "Interval at this distance"], g > 0 ? `${nf(g, 1)} min` : tr(["rattrapé", "caught up"]), g > 0 ? "" : "no"]]; },
    n: (S) => (S.a < S.b - 0.001 ? ["Le second est plus rapide : l'intervalle fond avec la distance. La technique du Mach exige que le premier vole au moins aussi vite que le second.", "The second aircraft is faster: the interval shrinks with distance. The Mach number technique requires the first aircraft to fly at least as fast as the second."] : S.a > S.b + 0.001 ? ["Le premier est plus rapide : l'intervalle s'agrandit seul. C'est pourquoi le minimum de départ peut descendre de 10 à 5 min. Sans vent, au FL370.", "The first aircraft is faster: the interval grows by itself. This is why the starting minimum can come down from 10 to 5 min. No wind, at FL370."] : ["Même Mach, même niveau, même vent : l'intervalle reste constant. Minimum : 10 min. Changer de Mach sans accord le ferait varier.", "Same Mach, same level, same wind: the interval stays constant. Minimum: 10 min. Changing Mach without approval would alter it."]),
  }],
};
