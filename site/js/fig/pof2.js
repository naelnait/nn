// 081 Principles of flight, second set: buffet onset chart, shock waves, moment curve, propeller modes
import { X, L, P, PL, PG, A, G, plot, foil, nf, rad, sin, cos, tan, sqrt, abs, min, max, PI, range, isaP, fs } from "./kit.js";

const g = 1.4;
// oblique shock: wave angle (weak solution) for a deflection, NaN when the wave detaches
const turnOf = (M, b) => Math.atan((2 / tan(b)) * ((M * sin(b)) ** 2 - 1) / (M * M * (g + cos(2 * b)) + 2));
const waveAngle = (M, th) => {
  const lo = Math.asin(1 / M);
  let best = lo, top = 0;
  for (let b = lo; b < PI / 2; b += 0.002) { const t = turnOf(M, b); if (t > top) { top = t; best = b; } }
  if (th > top) return NaN;
  let [a, c] = [lo, best];
  for (let i = 0; i < 40; i++) { const m = (a + c) / 2; if (turnOf(M, m) < th) a = m; else c = m; }
  return (a + c) / 2;
};
const normal = (M) => ({
  M2: sqrt((1 + ((g - 1) / 2) * M * M) / (g * M * M - (g - 1) / 2)),
  p: 1 + ((2 * g) / (g + 1)) * (M * M - 1),
  pt: (((g + 1) * M * M) / ((g - 1) * M * M + 2)) ** (g / (g - 1)) * ((g + 1) / (2 * g * M * M - (g - 1))) ** (1 / (g - 1)),
});
const pm = (M) => sqrt((g + 1) / (g - 1)) * Math.atan(sqrt(((g - 1) / (g + 1)) * (M * M - 1))) - Math.atan(sqrt(M * M - 1));
const pmInv = (v) => { let [a, c] = [1, 20]; for (let i = 0; i < 50; i++) { const m = (a + c) / 2; if (pm(m) < v) a = m; else c = m; } return (a + c) / 2; };
const iso = (M) => (1 + ((g - 1) / 2) * M * M) ** (-g / (g - 1)); // p / pt
const wave = (S) => {
  const th = S.d * rad;
  if (S.o === "n") return { ...normal(S.m), b: PI / 2, th: 0 };
  if (S.o === "e") { const M2 = pmInv(pm(S.m) + th); return { M2, p: iso(M2) / iso(S.m), pt: 1, th }; }
  const b = waveAngle(S.m, th);
  if (!Number.isFinite(b)) return null;
  const n = normal(S.m * sin(b));
  return { M2: n.M2 / sin(b - th), p: n.p, pt: n.pt, b, th };
};

// maximum lift available against Mach, simplified transport wing
const clmax = (M) => max(0, 1.35 - 1.15 * max(0, M - 0.3) - 24 * max(0, M - 0.8) ** 2);
const cap = (M) => clmax(M) * M * M;
const need = (S, n = S.n) => (n * S.w * 1000 * 9.81 * (1 + 0.0014 * (40 - S.cg))) / (0.7 * isaP(S.fl * 100) * 100 * 443);
const cross = (v) => {
  const ms = range(561, (i) => 0.4 + i / 1000);
  const ok = ms.filter((m) => cap(m) >= v);
  return ok.length ? [ok[0], ok[ok.length - 1]] : null;
};

const MODES = { // blade angle, inflow angle, angle of attack (deg)
  t: [24, 16, 8], z: [16.5, 16.4, 0.1], b: [13.6, 14, -0.4], w: [13, 20, -7], f: [86, 88, -2], r: [-12, 3, -15],
};
const blade = (k) => {
  const [be, ph, a] = MODES[k];
  const cl = max(-1.1, min(1.2, 0.1 * a)), cd = 0.03 + 0.05 * cl * cl;
  const p = ph * rad;
  return { be, ph, a, T: cl * cos(p) - cd * sin(p), Q: cl * sin(p) + cd * cos(p) };
};

export default {
  "pof/grande-vitesse/coffin": [{
    t: ["Carte de limite de buffet", "Buffet onset chart"],
    s: { w: { l: ["Masse", "Mass"], min: 160, max: 280, step: 5, v: 250, u: "t" }, fl: { l: ["Niveau de vol", "Flight level"], min: 290, max: 430, step: 10, v: 370, f: (v) => `FL${v}` }, n: { l: ["Facteur de charge", "Load factor"], min: 1, max: 2, step: 0.05, v: 1.15, u: "g" }, cg: { l: ["Centrage", "CG"], min: 15, max: 40, step: 1, v: 30, u: "%" } },
    d: (S) => {
      const p = plot({ x: [0.4, 0.96], y: [0, 0.6], xt: 0.1, yt: 0.1, xl: ["nombre de Mach", "Mach number"], yl: "CL · M²", xf: (v) => nf(v, 1), yf: (v) => nf(v, 1) });
      const v = need(S), c = cross(v);
      let s = p.ax + p.f(cap, "s2", { w: 3 }) + X(p.X(0.6) - 8, p.Y(cap(0.6)) - 8, "CLmax · M²", "e c2 b h") + p.hl(v, `${c ? "s1" : "s1 d"}`);
      s += X(p.l + 8, p.Y(v) - 6, [`portance demandée à ${nf(S.n, 2)} g`, `lift required at ${nf(S.n, 2)} g`], "c1 b h");
      const mo = range(300, (i) => 0.6 + i / 1000).reduce((a, m) => (cap(m) > cap(a) ? m : a), 0.6);
      s += p.dot(mo, cap(mo), 4, ["Mach optimal", "optimum Mach"], "m");
      if (c) s += L(p.X(c[0]), p.Y(v), p.X(c[0]), p.Y(0), "s1 d", 1.4) + L(p.X(c[1]), p.Y(v), p.X(c[1]), p.Y(0), "s1 d", 1.4) + p.dot(c[0], v, 1) + p.dot(c[1], v, 1) + X(p.X(c[0]) - 6, p.Y(0.03), nf(c[0], 2), "e b h") + X(p.X(c[1]) + 6, p.Y(0.03), nf(c[1], 2), "b h");
      else s += X(p.X(0.68), p.Y(0.2), ["aucun Mach ne convient :\nl'avion ne tient pas ce vol", "no Mach number works:\nthe aircraft cannot hold this"], "m c1 b h");
      return s;
    },
    r: (S) => {
      const c = cross(need(S)), m = cross(need(S, 1.3));
      return [[["Buffet basse vitesse", "Low-speed buffet"], c ? `M ${nf(c[0], 2)}` : "–"], [["Buffet haute vitesse", "High-speed buffet"], c ? `M ${nf(c[1], 2)}` : "–"], [["Marge 1,3 g", "1.3 g margin"], m ? ["respectée", "met"] : ["non respectée", "not met"], m ? "ok" : "no"]];
    },
    c: ["Augmente la masse, le facteur de charge ou le niveau : la ligne monte et les deux Mach se rapprochent. Quand elle touche le sommet, c'est le plafond aérodynamique. Modèle simplifié : pour un vol réel, seule la carte du manuel de vol compte.", "Increase mass, load factor or level: the line rises and the two Mach numbers move closer. When it touches the peak, that is the aerodynamic ceiling. Simplified model: for a real flight, only the flight manual chart counts."],
  }],

  "pof/grande-vitesse/mach": [{
    t: ["Choc droit, choc oblique, détente", "Normal shock, oblique shock, expansion"],
    s: { o: { l: ["Onde", "Wave"], o: [["n", ["Choc droit", "Normal shock"]], ["o", ["Choc oblique", "Oblique shock"]], ["e", ["Détente", "Expansion"]]], v: "o" }, m: { l: ["Mach amont", "Upstream Mach"], min: 1.1, max: 3, step: 0.05, v: 2, f: (v) => nf(v, 2) }, d: { l: ["Angle de la paroi", "Wall angle"], min: 2, max: 30, step: 1, v: 12, u: "°" } },
    d: (S) => {
      const w = wave(S), [x, y] = [300, S.o === "e" ? 210 : 340];
      const th = S.o === "n" ? 0 : (S.o === "e" ? 1 : -1) * S.d * rad;
      const end = [x + 340, y + 340 * tan(th)];
      let s = PG([[0, y], [x, y], end, [end[0], 440], [0, 440]], "gnd") + PL([[0, y], [x, y], end], "s0", 2);
      if (!w) {
        s += P(`M${x - 26} ${y}Q${x - 30} ${y - 120} ${x + 90} ${y - 320}`, "s1", 4) + range(4, (i) => A(40, y - 50 - i * 70, 200, y - 50 - i * 70, 2, 2.4)).join("");
        return s + X(20, 32, ["angle trop grand pour ce Mach : l'onde se détache et devient une onde d'étrave", "wall angle too large for this Mach: the wave detaches and becomes a bow wave"], "b h c1");
      }
      const rays = S.o === "e" ? [Math.asin(1 / S.m), Math.asin(1 / w.M2) - w.th] : [w.b];
      const far = (a, l = min(420, (y - 46) / max(0.05, sin(a)))) => [x + l * cos(a), y - l * sin(a)];
      if (S.o === "e") s += PG([[x, y], far(rays[0]), far((rays[0] + rays[1]) / 2), far(rays[1])], "t4") + range(6, (i) => { const f = far(rays[0] + ((rays[1] - rays[0]) * i) / 5); return L(x, y, f[0], f[1], "s4", 1.4); }).join("");
      else { const f = far(rays[0]); s += L(x, y, f[0], f[1], "s1", 4); }
      for (const h of [40, 95, 150, 205]) { // streamlines: bend where they meet the wave
        const a = rays[0], xh = x + h / tan(a), yy = y - h;
        if (yy < 50 || xh > 600) continue;
        const k = min(3.6, w.M2 / S.m * 3);
        s += A(20, yy, xh, yy, 2, 3) + A(xh, yy, min(630, xh + 170), yy + (min(630, xh + 170) - xh) * tan(th), 3, max(1.4, k));
      }
      return s + X(24, 32, `M1 = ${nf(S.m, 2)}`, "b h c2") + X(620, 32, `M2 = ${nf(w.M2, 2)}`, `e b h ${w.M2 < 1 ? "c1" : "c3"}`);
    },
    r: (S) => {
      const w = wave(S);
      if (!w) return [[["Onde détachée", "Detached wave"], ["subsonique devant l'obstacle", "subsonic ahead of the body"], "no"]];
      return [[["Mach aval", "Downstream Mach"], `${nf(w.M2, 2)}`, w.M2 < 1 ? "no" : "ok"], [["Pression statique p2/p1", "Static pressure p2/p1"], nf(w.p, 2)], [["Pression totale pt2/pt1", "Total pressure pt2/pt1"], nf(w.pt, 3)], [["Température totale", "Total temperature"], ["inchangée", "unchanged"]]];
    },
    n: (S) => ({
      n: ["Choc droit : perpendiculaire à l'écoulement. La direction ne change pas, l'aval est toujours subsonique, la perte de pression totale est la plus forte. L'angle de paroi n'intervient pas.", "Normal shock: perpendicular to the flow. Direction does not change, the flow behind is always subsonic, and total pressure loss is greatest. The wall angle plays no part."],
      o: ["Choc oblique : l'écoulement tourne brusquement et ralentit, mais reste en général supersonique. La perte est plus faible que pour un choc droit au même Mach.", "Oblique shock: the flow turns suddenly and slows down, but usually stays supersonic. The loss is smaller than for a normal shock at the same Mach."],
      e: ["Détente : ce n'est pas un choc. La paroi s'écarte, l'écoulement accélère progressivement dans un éventail d'ondes, sans perte de pression totale.", "Expansion: this is not a shock. The wall turns away and the flow accelerates gradually through a fan of waves, with no loss of total pressure."],
    })[S.o],
  }],

  "pof/stabilite/longitudinale": [{
    t: ["Courbe Cm en fonction de CL", "Cm against CL"],
    s: { cg: { l: ["Centrage", "CG"], min: 15, max: 55, step: 1, v: 28, u: "%" }, i: { l: ["Calage du stabilisateur, à cabrer", "Stabiliser setting, nose up"], min: 0, max: 10, step: 0.5, v: 4, u: "°" } },
    d: (S) => {
      const NP = 42, m0 = 0.02 * S.i, k = (S.cg - NP) / 100;
      const p = plot({ x: [0, 1.6], y: [-0.25, 0.25], xt: 0.4, yt: 0.1, box: [58, 28, 558, 270], xl: "CL", yl: "Cm", xf: (v) => nf(v, 1), yf: (v) => nf(v, 1) });
      const c = abs(k) < 0.005 ? "s3" : k < 0 ? "s4" : "s1";
      let s = p.ax + p.hl(0, "s0") + p.f((x) => m0 + (15 - NP) / 100 * x, "sm d", { w: 1.4 }) + p.f((x) => m0 + (55 - NP) / 100 * x, "sm d", { w: 1.4 }) + p.f((x) => m0 + k * x, c, { w: 3.4 });
      const e = k < 0 ? -m0 / k : NaN;
      s += p.dot(0, m0, 2) + X(p.X(0) + 12, p.Y(m0) - 8, "Cm0", "c2 b h");
      if (e > 0 && e <= 1.6) s += p.dot(e, 0, 4, ["équilibre", "trimmed"], "");
      s += X(p.X(1.58), p.Y(0.21), ["à cabrer", "nose up"], "e h") + X(p.X(1.58), p.Y(-0.23), ["à piquer", "nose down"], "e h");
      const x = (v) => 90 + ((v - 10) / 50) * 480; // chord ruler
      s += L(x(10), 385, x(60), 385, "s0", 2) + range(6, (i) => L(x(10 + i * 10), 381, x(10 + i * 10), 389, "s0", 1.2) + X(x(10 + i * 10), 389 + fs(1.1), `${10 + i * 10} %`, "m u", 0.85)).join("");
      s += PG([[x(S.cg), 382], [x(S.cg) - 9, 364], [x(S.cg) + 9, 364]], c.replace("s", "f")) + X(x(S.cg), 358, "CG", "m b h") + L(x(NP), 366, x(NP), 392, "s2", 3) + (abs(S.cg - NP) > 5 ? X(x(NP), 360, ["point neutre", "neutral point"], "m b h c2") : "");
      return s;
    },
    r: (S) => { const d = 42 - S.cg; return [[["Marge statique", "Static margin"], `${nf(d)} %`, d > 5 ? "ok" : "no"], [["Stabilité statique", "Static stability"], d > 0 ? ["stable", "stable"] : d === 0 ? ["neutre", "neutral"] : ["instable", "unstable"], d > 0 ? "ok" : "no"], [["CL d'équilibre", "Trimmed CL"], d > 0 && S.i > 0 ? nf((2 * S.i) / d, 2) : "–"]]; },
    c: ["Pente négative : l'avion est stable. Reculer le centrage fait pivoter la droite autour de Cm0 ; elle devient horizontale quand le centre de gravité atteint le point neutre. Le calage du stabilisateur déplace la droite sans changer sa pente : il choisit la vitesse d'équilibre, pas la stabilité. Point neutre fixé ici à 42 % pour l'exemple.", "Negative slope: the aircraft is stable. Moving the CG aft rotates the line about Cm0; it becomes horizontal when the CG reaches the neutral point. The stabiliser setting shifts the line without changing its slope: it selects the trimmed speed, not the stability. Neutral point set at 42 % for this example."],
  }],

  "pof/helices/helice": [{
    t: ["Les six modes de l'hélice", "The six propeller modes"],
    s: { o: { l: ["Mode", "Mode"], o: [["t", ["Propulsif", "Tractive"]], ["z", ["Transparent", "Transparent"]], ["b", ["Frein", "Brake"]], ["w", ["Moulinet", "Windmilling"]], ["f", ["Drapeau", "Feathered"]], ["r", ["Inversion", "Reverse"]]], v: "t" } },
    d: (S) => {
      const m = blade(S.o), [x, y] = [330, 230];
      const stop = S.o === "f";
      let s = L(40, y, 610, y, "sm d", 1.2) + X(610, y + fs(1.3), ["plan de rotation", "plane of rotation"], "e h") + L(x, 40, x, 410, "sm d", 1.2) + X(x + 8, 52, ["avant de l'avion", "aircraft forward"], "h");
      s += G(foil(-60, 0, 240, 0, { t: 0.1 }), `translate(${x} ${y}) rotate(${-m.be})`);
      const w = m.ph * rad, dir = [cos(w), sin(w)];
      s += A(x - 60 * cos(m.be * rad) - 190 * dir[0], y + 60 * sin(m.be * rad) - 190 * dir[1], x - 60 * cos(m.be * rad) - 18 * dir[0], y + 60 * sin(m.be * rad) - 18 * dir[1], 3, 3.4);
      if (stop) return s + A(x, y, x, y + 34, 1, 5, ["traînée minimale", "minimum drag"]) + X(24, 34, ["hélice arrêtée, pale dans le lit du vent", "propeller stopped, blade edge-on to the airflow"], "b h");
      const k = 118 / Math.hypot(m.T, m.Q); // resultant drawn at constant length
      const tx = abs(m.T * k) < 8 ? 0 : m.T * k;
      if (tx) s += A(x, y, x, y - tx, tx > 0 ? 4 : 1, 5, tx > 0 ? ["traction", "thrust"] : ["freinage", "braking"], "");
      s += A(x, y, x + m.Q * k, y, m.Q > 0 ? 2 : 1, 5) + (m.Q > 0 ? X(x + max(14, m.Q * k * 0.5), y + fs(3.2), ["couple résistant", "resisting torque"], "b h c2") : X(x + m.Q * k - 24, y + fs(3.2), ["couple moteur", "driving torque"], "e b h c1")) + A(x, y, x + m.Q * k, y - m.T * k, 0, 2.4);
      return s + A(120, 400, 40, 400, 2, 3) + X(128, 400 + fs(0.35), ["sens de rotation de la pale", "blade rotation"], "h") + X(24, 34, ["vent relatif en jaune, résultante en noir", "relative airflow in yellow, resultant in black"], "h u");
    },
    r: (S) => {
      const m = blade(S.o);
      if (S.o === "f") return [[["Calage", "Blade angle"], `${nf(m.be)}°`], [["Traction", "Thrust"], ["traînée minimale", "minimum drag"], "ok"], [["Puissance", "Power"], ["nulle", "none"]]];
      const z = abs(m.T) < 0.01;
      return [[["Calage", "Blade angle"], `${nf(m.be)}°`], [["Incidence", "Angle of attack"], `${nf(m.a, 1)}°`], [["Traction", "Thrust"], z ? ["nulle", "zero"] : m.T > 0 ? ["vers l'avant", "forward"] : ["vers l'arrière", "rearward"], m.T > 0.01 ? "ok" : z ? "" : "no"], [["Puissance", "Power"], m.Q > 0 ? ["absorbée par l'hélice", "absorbed by the propeller"] : ["fournie au moteur", "supplied to the engine"], m.Q > 0 ? "" : "no"]];
    },
    c: ["Section de pale vue du bout, la pale se déplaçant vers la gauche. La résultante bascule de l'avant vers l'arrière quand l'incidence diminue. En moulinet, la composante dans le plan de rotation change de sens : l'air entraîne l'hélice. Angles choisis pour l'exemple, longueurs non comparables d'un mode à l'autre.", "Blade section seen from the tip, the blade moving to the left. The resultant tilts from forward to rearward as angle of attack decreases. When windmilling, the component in the plane of rotation reverses: the airflow drives the propeller. Angles chosen for the example, lengths not comparable between modes."],
  }],
};
