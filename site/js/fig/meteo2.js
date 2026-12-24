// 050 Meteorology, set from the training manual: the wind hidden above an approach, a tropical cyclone in section
import { X, L, P, PL, PG, R, C, A, plot, nf, abs, min, max, exp, sqrt, sin, cos, rad, range, clamp, lerp, fs, cloud, planeTop, at, tr } from "./kit.js";

// wind relative to the landing direction: 0 = headwind, + = from the right. h in ft, free wind from 2,000 ft up
const wind = (S, h) => {
  const [a0, q0] = S.m === "sea" ? [10, 0.7] : [30, 0.5], u = clamp(h / 2000, 0, 1), e = 1 - (1 - u) ** 2;
  return { a: S.d + (S.n ? 1 : -1) * a0 * e, v: (S.v / q0) * lerp(q0, 1, e) };
};
const head = (S, h) => { const w = wind(S, h); return w.v * cos(w.a * rad); };
const side = (S, h) => { const w = wind(S, h); return w.v * sin(w.a * rad); };

// cyclone: wind maximum in the wall, Holland pressure profile (B = 1.3)
const cyc = (S, r) => {
  const rm = S.o / 2 + 8, x = max(0.5, abs(r)), v = x < rm ? S.v * (x / rm) ** 1.6 : S.v * (rm / x) ** 0.6;
  const dp = ((S.v * 0.5144) ** 2 * 1.15 * 2.718) / 1.3 / 100;
  return { rm, v, p: 1010 - dp * (1 - exp(-((rm / x) ** 1.3))) };
};

export default {
  "meteo/vent/vent-general": [{
    t: ["Le vent caché de l'approche", "The hidden wind of the approach"],
    s: {
      d: { l: ["Vent au sol, par rapport à l'axe", "Surface wind, relative to the runway"], min: -120, max: 120, step: 5, v: 90, f: (v) => (v === 0 ? tr(["de face", "head-on"]) : `${abs(v)}° ${tr(v > 0 ? ["droite", "right"] : ["gauche", "left"])}`) },
      v: { l: ["Force au sol", "Surface speed"], min: 5, max: 30, step: 1, v: 15, u: "kt" },
      m: { l: ["Surface", "Surface"], o: [["land", ["Terre", "Land"]], ["sea", ["Mer", "Sea"]]], v: "land" },
      n: { l: ["Hémisphère Nord", "Northern hemisphere"], b: true, v: true },
      h: { l: ["Hauteur de l'avion", "Aircraft height"], min: 0, max: 3000, step: 50, v: 1500, u: "ft" },
    },
    d: (S) => {
      const p = plot({ x: [-60, 60], y: [0, 3000], xt: 20, yt: 500, xl: ["arrière  ←  kt  →  face", "tail  ←  kt  →  head"], yl: ["hauteur (ft)", "height (ft)"], box: [62, 28, 262, 350], xf: (v) => String(abs(v)) });
      const pt = (f) => range(61, (i) => [clamp(f(S, i * 50), -60, 60), i * 50]);
      let o = R(p.l, p.t, p.X(0) - p.l, p.h, "t1") + p.ax + p.v(0, "sm", "", "") + p.p(pt(head), "s1", 3.4);
      const h0 = clamp(head(S, S.h), -60, 60);
      o += p.hl(S.h, "sm d") + p.dot(h0, S.h, 1, `${nf(abs(head(S, S.h)))} kt`, h0 > 30 ? "e" : "");
      const cx = 482, cy = 196, r = 84, ar = (w, c, sw, t) => { const k = 26 + min(1, w.v / 60) * (r - 26), a = w.a * rad, [x, y] = [cx + r * sin(a), cy - r * cos(a)]; return A(x, y, cx + (r - k) * sin(a), cy - (r - k) * cos(a), c, sw) + X(cx + (r + 15) * sin(a), cy - (r + 15) * cos(a) + fs(0.35), t, `${sin(a) > 0.5 ? "" : sin(a) < -0.5 ? "e" : "m"} b c${c} h`); };
      o += C(cx, cy, r, "fs sg", 1.4) + R(cx - 10, cy - 62, 20, 124, "asphalt") + L(cx, cy - 52, cx, cy + 26, "s0 d", 1.2) + at(cx, cy + 58, planeTop(0, 0, 40));
      o += ar(wind(S, 0), 3, 4, ["sol", "surface"]) + ar(wind(S, 2000), 2, 4, `${nf(2000)} ft`);
      o += X(cx, 400, ["vue de dessus", "seen from above"], "m u");
      return o;
    },
    r: (S) => { const w = wind(S, S.h), hd = head(S, S.h), gs = 140 - hd; return [[["Vent à cette hauteur", "Wind at this height"], `${nf(abs(w.a))}° ${tr(w.a >= 0 ? ["droite", "right"] : ["gauche", "left"])} / ${nf(w.v)} kt`], [hd < 0 ? ["Vent arrière", "Tailwind"] : ["Vent de face", "Headwind"], `${nf(abs(hd))} kt`, hd < -10 ? "bad" : hd < 0 ? "warn" : "good"], [["Vent de travers", "Crosswind"], `${nf(abs(side(S, S.h)))} kt`], [["Taux de descente, 3°, Vp 140 kt", "Rate of descent, 3°, TAS 140 kt"], `${nf(Math.round((gs * 101.27 * Math.tan(3 * rad)) / 10) * 10)} ft/min`]]; },
    c: ["Vent au sol dévié de 30° et réduit de moitié sur terre, de 10° et de 30 % sur mer. La variation avec la hauteur est lissée jusqu'à 2 000 ft.", "Surface wind deflected by 30° and halved over land, by 10° and reduced by 30 % over the sea. The change with height is smoothed up to 2,000 ft."],
  }],

  "meteo/systemes/climatologie": [{
    t: ["Traverser un cyclone tropical", "Across a tropical cyclone"],
    s: {
      x: { l: ["Distance au centre", "Distance from the centre"], min: -200, max: 200, step: 5, v: -90, u: "km" },
      v: { l: ["Vent maximal", "Maximum wind"], min: 35, max: 140, step: 5, v: 100, u: "kt" },
      o: { l: ["Diamètre de l'œil", "Eye diameter"], min: 10, max: 80, step: 5, v: 30, u: "km" },
    },
    d: (S) => {
      const p = plot({ x: [-200, 200], y: [0, 150], xt: 50, yt: 50, xl: ["distance (km)", "distance (km)"], yl: ["vent (kt)", "wind (kt)"], box: [58, 262, 560, 126], xf: (v) => String(abs(v)) });
      const q = cyc(S, S.x), w = p.X(S.o / 2) - p.X(0), sea = 226, top = 36, cx = p.X(0);
      let o = R(p.l, 14, p.w, sea - 14, "sky") + R(p.l, sea, p.w, 12, "t2") + L(p.l, sea, p.l + p.w, sea, "s2", 2);
      o += L(p.l, top - 6, p.l + p.w, top - 6, "sm d", 1.2) + X(p.l + 6, top - 12, "tropopause", "u h");
      for (const s of [-1, 1]) {
        const X1 = (d) => cx + s * d;
        // wall, then spiral bands, under a cirrus shield
        o += PG([[X1(w + 2), sea - 14], [X1(w + 10), top + 34], [X1(w + 34), top + 6], [X1(250), top + 18], [X1(250), top + 34], [X1(w + 74), top + 42], [X1(w + 46), sea - 14]], "cloud", 1.4);
        for (const [d, hh] of [[w + 104, 84], [w + 156, 62]]) if (d < 236) o += cloud(X1(d), sea - 14, 44, "cloud") + PG([[X1(d - 13), sea - 24], [X1(d - 9), sea - 24 - hh], [X1(d + 11), sea - 24 - hh], [X1(d + 13), sea - 24]], "cloud", 1.2);
        o += A(X1(236), sea - 6, X1(w + 60), sea - 6, 2, 3.2) + A(X1(w + 26), sea - 34, X1(w + 26), top + 40, 1, 3.6) + A(X1(w + 70), top + 26, X1(w + 150), top + 27, 3, 3);
      }
      o += A(cx, top + 18, cx, sea - 30, 2, 2.6) + X(cx, top + 8, ["œil", "eye"], "m b h");
      o += L(p.X(S.x), 14, p.X(S.x), p.t + p.h, "s1 d", 1.8);
      o += p.ax + p.area((r) => cyc(S, r).v, "t2") + p.f((r) => cyc(S, r).v, "s2", { w: 3, n: 240 }) + p.hl(64, "sm d", "64 kt", "e") + p.dot(S.x, q.v, 1, `${nf(q.v)} kt`, S.x > 120 ? "e" : "");
      return o;
    },
    r: (S) => { const q = cyc(S, S.x), r = abs(S.x); return [[["Vent", "Wind"], `${nf(q.v)} kt`, q.v >= 64 ? "bad" : q.v >= 34 ? "warn" : "good"], [["Pression", "Pressure"], `${nf(q.p)} hPa`], [["Zone", "Zone"], r < S.o / 2 ? ["œil : calme, ciel dégagé", "eye: calm, clear sky"] : r < q.rm + 25 ? ["mur : vent et pluie maximaux", "wall: strongest wind and rain"] : ["bandes spiralées", "spiral bands"]], [["Classe", "Class"], S.v >= 64 ? ["cyclone", "cyclone"] : S.v >= 48 ? ["forte tempête tropicale", "severe tropical storm"] : S.v >= 34 ? ["tempête tropicale", "tropical storm"] : ["dépression tropicale", "tropical depression"]]]; },
    c: ["Bleu : air qui converge en surface et qui descend dans l'œil. Magenta : ascendance dans le mur. Ambre : divergence en altitude. Profil de vent calculé, hauteur des nuages très exagérée.", "Blue: air converging at the surface and sinking in the eye. Magenta: ascent in the wall. Amber: divergence aloft. Computed wind profile, cloud height greatly exaggerated."],
  }],
};
