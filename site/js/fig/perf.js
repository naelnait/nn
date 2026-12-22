// 032 Performance
import { stack, SP, AR, X, L, P, PL, PG, R, C, E, G, A, D, N, at, arc, pol, plot, bars, plane, planeTop, hit, runway, cells, ground, sky, cloud, nf, rad, sin, cos, tan, atan2, sqrt, abs, min, max, PI, clamp, lerp, range, tab, two, isaT, isaP, sigma, sound, tas, fs, isSmall, tr } from "./kit.js";
import { drag, vmd, vs, JET, GA, G0, KT } from "./aero.js";

// simplified take-off model of a large twin (SI units inside, kt outside)
const TO = (m, V1, { oat = 15, h = 0, w = 0, sl = 0, wet = 0 } = {}) => {
  const s = sigma(h, oat - isaT(h));
  const a = 2.05 * (250 / m) * s ** 1.3 - 0.098 * sl; // all engines, m/s²
  const a1 = max(0.12, a * 0.42);
  const d = (wet ? 2.0 : 2.9) + 0.098 * sl;
  const vs1 = 125 * sqrt(m / 250) / sqrt(s); // TAS kt
  const vr = 1.12 * vs1, v2 = 1.2 * vs1 + 4;
  const g = (v) => max(0, (v - w) * 0.5144);
  const acc = (v0, v1, q) => (g(v1) ** 2 - g(v0) ** 2) / (2 * q);
  const v1 = min(V1, vr);
  const air = 330;
  return { vr, v2, asd: acc(w, v1, a) + 2 * g(v1) + g(v1) ** 2 / (2 * d), tod1: acc(w, v1, a) + acc(v1, vr, a1) + air * 1.35, todn: (acc(w, vr, a) + air) * 1.15, run: acc(w, vr, a) };
};
const balanced = (m, o) => { let b = 100, e = 1e9; for (let v = 80; v < 180; v += 0.5) { const q = TO(m, v, o); if (v > q.vr) break; if (abs(q.asd - q.tod1) < e) { e = abs(q.asd - q.tod1); b = v; } } return b; };
const rwyNum = (n) => nf(Math.round(n / 10) * 10);

export default {
  "perf/bases/generalites": [{
    t: ["Ce qui allonge le décollage", "What lengthens the take-off"],
    s: { h: { l: ["Altitude-pression", "Pressure altitude"], min: 0, max: 8000, step: 250, v: 0, u: "ft" }, t: { l: ["Température", "Temperature"], min: -10, max: 45, step: 1, v: 15, u: "°C" }, m: { l: ["Masse", "Mass"], min: 900, max: 1157, step: 10, v: 1157, u: "kg" }, w: { l: ["Vent (+ face)", "Wind (+ headwind)"], min: -10, max: 20, step: 1, v: 0, u: "kt" }, s: { l: ["Pente", "Slope"], min: -2, max: 2, step: 0.5, v: 0, u: "%" } },
    d: (S) => {
      const base = 497; // Cessna 172S, 50 ft, ISA sea level, max weight, about 1,630 ft
      const dT = S.t - isaT(S.h);
      const da = S.h + 118.8 * dT;
      const f = [["altitude-densité", "density altitude", (sigma(S.h, dT)) ** -2.3], ["masse", "mass", (S.m / 1157) ** 2.1], ["vent", "wind", S.w >= 0 ? 1 - S.w / 9 * 0.1 : 1 - S.w / 2 * 0.1], ["pente", "slope", 1 + S.s * 0.05]];
      const tot = f.reduce((a, q) => a * q[2], base);
      const x0 = 60, k = 520 / 1500;
      let s = X(60, 40, [`altitude-densité : ${nf(Math.round(da / 10) * 10)} ft`, `density altitude: ${nf(Math.round(da / 10) * 10)} ft`], "b", 1.25);
      s += f.map(([a, b, q], i) => { const y = 74 + i * 46; const w = (q - 1) * 260; return X(190, y + 14, [a, b], "e") + L(330, y - 6, 330, y + 34, "sm", 1.2) + R(w >= 0 ? 330 : 330 + w, y, min(300, abs(w)), 26, w > 1 ? "f1" : "f4", 3) + X(w >= 0 ? 338 + min(230, w) : 322 + w, y + 19, `${q >= 1 ? "+" : "−"}${nf(abs(q - 1) * 100)} %`, `b h ${w >= 0 ? "" : "e"}`); }).join("");
      const X1 = x0 + min(1550, tot) * k;
      s += ground(330) + R(x0, 326, 540, 9, "asphalt") + plane(x0 + 14, 312, 60, 0, { kind: "ga", gear: true }) + plane(X1, 262, 60, -7, { kind: "ga", gear: true }) + L(X1, 330, X1, 276, "sm d", 1.2) + X(X1 + 5, 300, "50 ft", "u h") + D(x0, 370, X1, 370, `${rwyNum(tot)} m`, "s1", "m h b c1");
      return s;
    },
    r: (S) => { const dT = S.t - isaT(S.h); return [[["Écart ISA", "ISA deviation"], `${nf(dT)} °C`], [["Densité relative", "Relative density"], nf(sigma(S.h, dT), 3)]]; },
    c: ["Cessna 172S, ordre de grandeur : 1 630 ft (497 m) jusqu'à 50 ft au niveau de la mer, ISA, masse maximale. Facteurs simplifiés ; seul le manuel de vol fait foi. Performance brute : moyenne de la flotte ; nette : brute diminuée d'une marge réglementaire.", "Cessna 172S, order of magnitude: 1,630 ft (497 m) to 50 ft at sea level, ISA, maximum weight. Simplified factors; only the flight manual applies. Gross performance: fleet average; net: gross reduced by a regulatory margin."],
  }],
  "perf/bases/theorie": [{
    t: ["Poussée et puissance : VX, VY, V plané", "Thrust and power: VX, VY, best glide"],
    s: { t: { l: ["Type", "Type"], o: [["j", ["Réaction", "Jet"]], ["p", ["Hélice", "Propeller"]]], v: "j" }, h: { l: ["Poussée ou puissance disponible", "Available thrust or power"], min: 50, max: 110, step: 1, v: 100, u: "%" } },
    d: (S) => {
      const jet = S.t === "j";
      const CD = jet ? { a: 0.55e-3, b: 0.55 * 170 ** 4 * 1e-3, vmd: 170, v0: 105, v1: 420 } : null;
      const [Vm, x0, x1] = jet ? [200, 120, 420] : [70, 42, 150];
      const Dg = (v) => 0.5 * ((v / Vm) ** 2 + (Vm / v) ** 2); // drag, 1 = minimum
      const Th = (v) => (jet ? 2.1 : (1.95 * Vm) / v * (1 - 0.32 * abs(v / Vm - 1.15) ** 1.4)) * (S.h / 100);
      const p = plot({ x: [x0, x1], y: [0, 3.2], xt: jet ? 50 : 20, box: [40, 30, 270, 340], xl: ["vitesse (kt)", "speed (kt)"], yl: ["poussée, traînée", "thrust, drag"] });
      const p2 = plot({ x: [x0, x1], y: [0, jet ? 5.4 : 3.6], xt: jet ? 50 : 20, box: [355, 30, 270, 340], xl: ["vitesse (kt)", "speed (kt)"], yl: ["puissance", "power"] });
      let vx = 0, vy = 0, bx = -9, by = -9; for (let v = x0; v <= x1; v += 0.5) { const a = Th(v) - Dg(v), b = a * v / Vm; if (a > bx) { bx = a; vx = v; } if (b > by) { by = b; vy = v; } }
      void CD;
      const seg = (q, v, lo, hi, c) => L(q.X(v), q.Y(lo), q.X(v), q.Y(hi), c, 3);
      return p.ax + p.f(Dg, "s2", { w: 3 }) + p.f(Th, "s1", { w: 3 }) + (bx > 0 ? seg(p, vx, Dg(vx), Th(vx), "s4") + X(p.X(vx) + 6, p.Y((Dg(vx) + Th(vx)) / 2), `VX ${nf(vx)}`, "b c4 h") : "") + p.dot(Vm, 1, 0, "Vmd", "lo") + X(p.X(x1) - 4, p.Y(Dg(x1)) + (jet ? 26 : 20), ["traînée", "drag"], "e c2 b h") + X(p.X(x0) + 8, p.Y(min(3, Th(x0))) - 8, ["poussée", "thrust"], "c1 b h") + p2.ax + p2.f((v) => (Dg(v) * v) / Vm, "s2", { w: 3 }) + p2.f((v) => (Th(v) * v) / Vm, "s1", { w: 3 }) + (by > 0 ? seg(p2, vy, (Dg(vy) * vy) / Vm, (Th(vy) * vy) / Vm, "s4") + X(p2.X(vy) + 6, p2.Y(((Dg(vy) + Th(vy)) * vy) / 2 / Vm), `VY ${nf(vy)}`, "b c4 h") : "") + p2.dot(Vm * 0.76, Dg(Vm * 0.76) * 0.76, 0, "Vmp", "lo");
    },
    n: (S) => (S.h < 60 ? ["L'excédent se referme : on approche du plafond, où VX et VY se rejoignent.", "The excess shrinks: near the ceiling VX and VY come together."] : S.t === "j" ? ["Réaction : la poussée varie peu avec la vitesse, VX est proche de Vmd, VY nettement plus élevée.", "Jet: thrust changes little with speed, VX is close to Vmd, VY clearly higher."] : ["Hélice : la poussée diminue avec la vitesse, VX est au-dessous de Vmd, VY proche de Vmd.", "Propeller: thrust falls with speed, VX is below Vmd, VY close to Vmd."]),
    c: ["Pente de montée ∝ poussée − traînée : VX au plus grand écart de gauche. Taux de montée ∝ puissance disponible − puissance nécessaire : VY au plus grand écart de droite.", "Climb gradient ∝ thrust − drag: VX at the widest gap on the left. Rate of climb ∝ power available − power required: VY at the widest gap on the right."],
  }],
  "perf/decollage/distances-declarees": [{
    t: ["TORA, TODA, ASDA, LDA", "TORA, TODA, ASDA, LDA"],
    s: { r: { l: ["Piste", "Runway"], min: 1800, max: 4000, step: 50, v: 3000, u: "m" }, s: { l: ["Prolongement d'arrêt", "Stopway"], min: 0, max: 400, step: 20, v: 200, u: "m" }, c: { l: ["Prolongement dégagé", "Clearway"], min: 0, max: 1500, step: 50, v: 600, u: "m" }, d: { l: ["Seuil décalé", "Displaced threshold"], min: 0, max: 600, step: 50, v: 300, u: "m" } },
    d: (S) => {
      const k = 580 / max(S.r + S.c, S.r + S.s, 1), x = (m) => 30 + m * k, y = 96;
      const cw = min(S.c, S.r / 2);
      let s = R(x(S.r), y - 44, cw * k, 88, "t4 s4 d", 0, 1.4) + R(x(0), y - 20, S.r * k, 40, "asphalt") + R(x(S.r), y - 20, S.s * k, 40, "t3 s3", 0, 1.4) + range(Math.floor(S.r / 150), (i) => R(x(i * 150 + 40), y - 1.5, 70 * k, 3, "fw")).join("") + range(6, (i) => R(x(S.d) + 4, y - 17 + i * 6, 16, 3, "fw")).join("");
      if (S.d) s += range(Math.floor(S.d / 100), (i) => { const q = x(i * 100 + 50); return PL([[q - 5, y - 6], [q + 5, y], [q - 5, y + 6]], "sw", 2); }).join("");
      const row = (i, a, b, n, v, c) => { const yy = 180 + i * 58; return L(x(a), yy, x(b), yy, `s${c}`, 9) + L(x(a), y + 24, x(a), yy, "sg", 1) + L(x(b), y + 24, x(b), yy, "sg", 1) + X(x(a) + 4, yy + 22, `${n}  ${nf(v)} m`, `b c${c} h`, 1.1); };
      s += row(0, 0, S.r, "TORA", S.r, 0) + row(1, 0, S.r + cw, "TODA", S.r + cw, 4) + row(2, 0, S.r + S.s, "ASDA", S.r + S.s, 3) + row(3, S.d, S.r, "LDA", S.r - S.d, 2);
      return s + (S.c > 60 ? X(x(S.r + cw) - 4, y - 30, ["prolongement dégagé", "clearway"], "e c4 h", 0.92) : "");
    },
    r: (S) => [["TODA max", `1,5 × TORA = ${nf(S.r * 1.5)} m`.replace("1,5", tr(["1,5", "1.5"]))], [["Piste équilibrée", "Balanced field"], S.s === min(S.c, S.r / 2) ? ["oui, TODA = ASDA", "yes, TODA = ASDA"] : ["non", "no"]]],
    c: ["Le prolongement d'arrêt porte l'avion en cas d'arrêt ; le prolongement dégagé est libre d'obstacles, il n'est pas forcément roulable. Les avions prennent TORA depuis le début de piste, même avant un seuil décalé.", "The stopway can support the aircraft during a rejected take-off; the clearway is only free of obstacles, not necessarily load-bearing. TORA starts at the runway beginning, even before a displaced threshold."],
  }],
  "perf/decollage/vitesses": [{
    t: ["Choisir V1 : accélérer-arrêter ou continuer", "Choosing V1: stop or go"],
    s: { v: { l: ["V1", "V1"], min: 100, max: 170, step: 1, v: 135, u: "kt" }, m: { l: ["Masse", "Mass"], min: 200, max: 280, step: 5, v: 250, u: "t" }, r: { l: ["Piste disponible", "Runway available"], min: 1800, max: 4000, step: 50, v: 3000, u: "m" }, w: { l: ["Piste mouillée", "Wet runway"], b: true, v: false } },
    on: (S) => { const q = TO(S.m, 100); if (S.v > q.vr) S.v = Math.floor(q.vr); },
    d: (S) => {
      const o = { wet: S.w }; const q = TO(S.m, S.v, o); const vb = balanced(S.m, o);
      const p = plot({ x: [100, 170], y: [1000, 4500], xt: 10, yt: 500, box: [66, 26, 550, 250], xl: ["V1 (kt)", "V1 (kt)"], yl: ["distance (m)", "distance (m)"] });
      let s = p.ax + p.hl(S.r, "s0 d", ["piste disponible", "runway available"]) + p.f((v) => TO(S.m, v, o).asd, "s1", { b: q.vr, w: 3 }) + p.f((v) => TO(S.m, v, o).tod1, "s2", { b: q.vr, w: 3 }) + p.v(q.vr, "sm d", "VR", "e") + p.dot(vb, TO(S.m, vb, o).asd, 0, ["équilibrée", "balanced"], "m") + p.dot(S.v, clamp(q.asd, 1000, 4500), 1) + p.dot(S.v, clamp(q.tod1, 1000, 4500), 2);
      s += X(p.X(104), p.Y(clamp(TO(S.m, 104, o).asd, 1000, 4400)) + 22, ["accélération-arrêt", "accelerate-stop"], "c1 b h") + X(p.X(104), p.Y(min(4300, TO(S.m, 104, o).tod1)) - 10, ["décollage, un moteur en panne", "take-off, one engine out"], "c2 b h");
      const k = 540 / 4500, y1 = 350, y2 = 400, x = (m) => 50 + min(4500, m) * k;
      s += R(50, y1 - 4, S.r * k, 8, "asphalt") + R(50, y2 - 4, S.r * k, 8, "asphalt") + L(50, y1 - 12, x(q.asd), y1 - 12, "s1", 4) + L(50, y2 - 12, x(q.tod1), y2 - 12, "s2", 4) + X(x(q.asd) + 6, y1 - 7, `${rwyNum(q.asd)} m`, `b h ${q.asd > S.r ? "c1" : ""}`) + X(x(q.tod1) + 6, y2 - 7, `${rwyNum(q.tod1)} m`, `b h ${q.tod1 > S.r ? "c1" : ""}`);
      return s;
    },
    r: (S) => { const q = TO(S.m, S.v, { wet: S.w }); return [["VR", `${nf(q.vr)} kt`], ["V2", `${nf(q.v2)} kt`], [["Arrêt possible", "Stop possible"], q.asd <= S.r ? ["oui", "yes"] : ["non", "no"], q.asd <= S.r ? "ok" : "no"], [["Décollage possible", "Go possible"], q.tod1 <= S.r ? ["oui", "yes"] : ["non", "no"], q.tod1 <= S.r ? "ok" : "no"], [["TOD tous moteurs × 1,15", "All-engine TOD × 1.15"], `${rwyNum(q.todn)} m`]]; },
    c: ["Sous V1 : arrêt ; à partir de V1 : on continue. V1 plus élevée allonge l'arrêt et raccourcit le décollage continué. VMCG ≤ V1 ≤ VR et V1 ≤ VMBE ; VR ≥ 1,05 VMC ; V2 ≥ 1,13 VSR (biréacteur) et ≥ 1,1 VMC. Modèle simplifié.", "Below V1: stop; from V1 on: go. A higher V1 lengthens the stop and shortens the continued take-off. VMCG ≤ V1 ≤ VR and V1 ≤ VMBE; VR ≥ 1.05 VMC; V2 ≥ 1.13 VSR (twin jet) and ≥ 1.1 VMC. Simplified model."],
  }],
  "perf/decollage/configuration": [{
    t: ["Masse maximale : la plus contraignante l'emporte", "Maximum mass: the most restrictive wins"],
    s: { f: { l: ["Configuration", "Configuration"], o: [[1, "1+F"], [2, "2"], [3, "3"]], v: 2 }, t: { l: ["Température", "Temperature"], min: 0, max: 50, step: 1, v: 32, u: "°C" }, r: { l: ["Piste", "Runway"], min: 2000, max: 4000, step: 50, v: 2700, u: "m" }, o: { l: ["Obstacle", "Obstacle"], min: 0, max: 4, step: 0.2, v: 2, u: "%" } },
    d: (S) => {
      const hot = S.t > 30 ? 1 - (S.t - 30) * 0.007 : 1;
      const fld = 285 * hot * (S.r / 3000) ** 0.55 * [0.95, 1, 1.05][S.f - 1];
      const clb = 305 * hot * [1.04, 1, 0.95][S.f - 1];
      const obs = 330 * hot * [1.03, 1, 0.96][S.f - 1] * (1 - S.o * 0.055);
      const tyre = 300, st = 280;
      const l = [[["piste", "field"], fld], [["2e segment", "2nd segment"], clb], [["obstacles", "obstacles"], obs], [["pneus, freins", "tyres, brakes"], tyre], [["structure", "structural"], st]];
      const m = min(...l.map((q) => q[1]));
      return bars(l.map(([a, v]) => [a, v, v === m ? "f1" : "f2", `${nf(v)} t`]), { x: 150, y: 30, w: 410, h: 320, max: 340, base: 180 }) + L(150 + ((m - 180) / 160) * 410, 20, 150 + ((m - 180) / 160) * 410, 356, "s1 d", 2) + X(150 + ((m - 180) / 160) * 410, 384, [`RTOM ${nf(m)} t`, `RTOM ${nf(m)} t`], "m b c1", 1.3);
    },
    n: (S) => [["Peu de volets : meilleure pente, mais course plus longue. Utile si la montée ou un obstacle limite.", "Little flap: better gradient but longer run. Useful when climb or an obstacle is limiting."], ["Réglage intermédiaire : compromis entre longueur de piste et pente.", "Intermediate setting: compromise between runway length and gradient."], ["Volets plus sortis : décollage plus court, mais plus de traînée en montée. Utile sur piste courte.", "More flap: shorter take-off, but more drag in the climb. Useful on a short runway."]][S.f - 1],
    c: ["Si la masse réelle est inférieure à la masse maximale, on peut réduire la poussée : température fictive (FLEX, au plus 25 % de réduction) ou détarage. FLEX interdite sur piste contaminée. Chiffres illustratifs.", "If the actual mass is below the maximum, thrust can be reduced: assumed temperature (FLEX, at most 25% reduction) or derate. FLEX is not permitted on a contaminated runway. Illustrative figures."],
  }],
  "perf/decollage/obstacles": [{
    t: ["Trajectoire nette et obstacles", "Net flight path and obstacles"],
    s: { g: { l: ["Pente brute au 2e segment", "Gross 2nd segment gradient"], min: 2.4, max: 6, step: 0.1, v: 3.4, u: "%" }, d: { l: ["Distance de l'obstacle", "Obstacle distance"], min: 1000, max: 12000, step: 250, v: 6000, u: "m" }, h: { l: ["Hauteur de l'obstacle", "Obstacle height"], min: 50, max: 900, step: 10, v: 380, u: "ft" } },
    d: (S) => {
      const p = plot({ x: [0, 12], y: [0, 1600], xt: 2, yt: 400, box: [66, 24, 550, 220], xl: ["distance depuis la hauteur de 35 ft (km)", "distance from 35 ft height (km)"], yl: "ft" });
      const net = S.g - 0.8; const G1 = (x) => 35 + x * 1000 * 3.2808 * (S.g / 100), N1 = (x) => 35 + x * 1000 * 3.2808 * (net / 100);
      const ok = N1(S.d / 1000) - S.h >= 35;
      let s = p.ax + p.f(G1, "s2", { w: 2.6, lab: "", }) + p.f(N1, "s1", { w: 3 }) + X(p.X(11.8), p.Y(min(1500, G1(11.8))) - 10, ["brute", "gross"], "e c2 b h") + X(p.X(11.8), p.Y(N1(11.8)) + 22, ["nette (− 0,8 %)", "net (− 0.8%)"], "e c1 b h") + PG([[p.X(S.d / 1000) - 12, p.Y(0)], [p.X(S.d / 1000) - 4, p.Y(S.h)], [p.X(S.d / 1000) + 4, p.Y(S.h)], [p.X(S.d / 1000) + 12, p.Y(0)]], ok ? "gnd s0" : "t1 s1", 1.8);
      // plan view of the accountability area
      const y = 350, k = 550 / 12000;
      s += PG([[66, y - 90 * 0.09], [66 + 1680 * k, y - 300 * 0.09], [616, y - 300 * 0.09], [616, y + 300 * 0.09], [66 + 1680 * k, y + 300 * 0.09], [66, y + 90 * 0.09]], "t3 s3", 1.4) + L(40, y, 616, y, "s0 d", 1.2) + R(20, y - 4, 46, 8, "asphalt") + C(66 + S.d * k, y, 5, ok ? "f0" : "f1") + X(616, y + 48, ["domaine : 90 m + 0,125 × D, au plus 300 à 900 m de demi-largeur", "area: 90 m + 0.125 × D, at most 300 to 900 m half-width"], "e u");
      return s;
    },
    r: (S) => { const n = 35 + S.d * 3.2808 * ((S.g - 0.8) / 100) - S.h; return [[["Pente nette", "Net gradient"], `${nf(S.g - 0.8, 1)} %`], [["Marge sur l'obstacle", "Obstacle clearance"], `${nf(n)} ft`, n >= 35 ? "ok" : "no"], [["Exigée", "Required"], "35 ft"]]; },
    c: ["Biréacteur : la trajectoire nette, un moteur en panne, doit passer 35 ft au-dessus de chaque obstacle du domaine (50 ft en virage à plus de 15°). Sinon : réduire la masse, virer, changer de configuration.", "Twin jet: the one-engine-inoperative net path must clear every obstacle in the area by 35 ft (50 ft in turns above 15° bank). Otherwise: reduce mass, turn, change configuration."],
  }],
  "perf/decollage/classe-b": [{
    t: ["Classe B : le Cessna 172 et ses coefficients", "Class B: the Cessna 172 and its factors"],
    s: { m: { l: ["Manœuvre", "Manoeuvre"], o: [["t", ["Décollage", "Take-off"]], ["l", ["Atterrissage", "Landing"]]], v: "t" }, d: { l: ["Distance du manuel (50 ft)", "Handbook distance (50 ft)"], min: 350, max: 900, step: 10, v: 500, u: "m" }, g: { l: ["Surface", "Surface"], o: [["p", ["revêtue sèche", "paved, dry"]], ["g", ["herbe sèche", "dry grass"]], ["w", ["herbe mouillée", "wet grass"]]], v: "g" }, s: { l: ["Pente défavorable", "Adverse slope"], min: 0, max: 2, step: 0.5, v: 1, u: "%" }, r: { l: ["Piste disponible", "Runway available"], min: 500, max: 1500, step: 20, v: 900, u: "m" } },
    d: (S) => {
      const t = S.m === "t"; const f = [[["distance du manuel", "handbook distance"], 1], [["surface", "surface"], { p: 1, g: t ? 1.2 : 1.15, w: t ? 1.3 : 1.15 * 1.15 }[S.g]], [["pente (5 % par 1 %)", "slope (5% per 1%)"], 1 + S.s * 0.05], [["coefficient réglementaire", "regulatory factor"], t ? 1.25 : 1.43]];
      let q = S.d; const k = 560 / 1600; let s = "";
      f.forEach(([l, v], i) => { q *= v; const y = 40 + i * 58; s += R(40, y, min(1600, q) * k, 26, i === 3 ? (q > S.r ? "f1" : "f4") : "f2", 3) + X(44, y - 8, [`${l[0]}${i ? ` × ${nf(v, 2)}` : ""}`, `${l[1]}${i ? ` × ${nf(v, 2)}` : ""}`], "h") + X(48 + min(1450, q) * k, y + 19, `${nf(q)} m`, "b h", 1.1); });
      s += R(40, 300, S.r * k, 34, "asphalt") + X(40 + S.r * k + 8, 323, `${nf(S.r)} m`, "b") + L(40 + S.r * k, 24, 40 + S.r * k, 334, "s0 d", 1.6) + (t ? plane(120, 288, 60, -4, { kind: "ga", gear: true }) : plane(110, 270, 60, 4, { kind: "ga", gear: true })) + X(40, 372, q <= S.r ? ["la piste suffit", "the runway is long enough"] : ["la piste est trop courte", "the runway is too short"], `b ${q <= S.r ? "c4" : "c1"}`, 1.3);
      return s;
    },
    c: ["Décollage sans prolongement : distance × 1,25 ≤ TORA (sinon × 1,15 ≤ TODA et × 1,3 ≤ ASDA). Atterrissage : distance ≤ 70 % de la LDA, soit × 1,43 ; mouillé × 1,15 de plus. Vent pris en compte : 50 % du vent de face, 150 % du vent arrière. Coefficients applicables en transport commercial, recommandés en vol privé.", "Take-off without stopway or clearway: distance × 1.25 ≤ TORA (otherwise × 1.15 ≤ TODA and × 1.3 ≤ ASDA). Landing: distance ≤ 70% of LDA, i.e. × 1.43; wet another × 1.15. Wind credit: 50% of headwind, 150% of tailwind. Mandatory in commercial operations, recommended for private flights."],
  }],

  "perf/montee/segments": [{
    t: ["Les quatre segments, un moteur en panne", "The four segments, one engine inoperative"],
    i: [[["1er segment", "1st segment"], ["De 35 ft à train rentré. V2, poussée de décollage. Pente brute positive (biréacteur).", "From 35 ft to gear up. V2, take-off thrust. Positive gross gradient (twin)."]], [["2e segment", "2nd segment"], ["Train rentré, volets de décollage, V2, jusqu'à au moins 400 ft. Pente brute minimale 2,4 % (2 moteurs), 2,7 % (3), 3,0 % (4). Souvent le plus limitant.", "Gear up, take-off flap, V2, to at least 400 ft. Minimum gross gradient 2.4% (2 engines), 2.7% (3), 3.0% (4). Often the most limiting."]], [["3e segment", "3rd segment"], ["Palier d'accélération, rentrée des volets, à 400 ft au moins. La poussée de décollage est limitée à 5 ou 10 min.", "Level acceleration, flap retraction, at 400 ft or above. Take-off thrust is limited to 5 or 10 min."]], [["Segment final", "Final segment"], ["Lisse, vitesse de montée finale, poussée maximale continue, jusqu'à 1 500 ft. Pente brute minimale 1,2 % (biréacteur).", "Clean, final climb speed, maximum continuous thrust, up to 1,500 ft. Minimum gross gradient 1.2% (twin)."]]],
    d: (S) => {
      const gy = 380; const q = [[60, gy], [150, gy], [190, gy - 14], [250, gy - 44], [390, gy - 180], [510, gy - 180], [630, gy - 260]];
      const xs = [190, 250, 390, 510, 630];
      let s = sky() + ground(gy) + R(20, gy - 3, 150, 7, "asphalt");
      s += range(4, (i) => hit("k", i, R(xs[i], 20, xs[i + 1] - xs[i], gy - 20, S.k === i ? "t1" : "ghost", 0, 0.01) + X((xs[i] + xs[i + 1]) / 2, 48, i === 0 ? "1" : i === 3 ? ["final", "final"] : i + 1, `m b ${S.k === i ? "c1" : "u"}`, 1.5))).join("") + xs.slice(0, 4).map((x) => L(x, 60, x, gy, "sm d", 1)).join("");
      s += PL(q, "s2", 4) + PL([q[S.k + 2], q[S.k + 3]], "s1", 6);
      const m = [(q[S.k + 2][0] + q[S.k + 3][0]) / 2, (q[S.k + 2][1] + q[S.k + 3][1]) / 2];
      const rot = -atan2(q[S.k + 2][1] - q[S.k + 3][1], q[S.k + 3][0] - q[S.k + 2][0]) / rad;
      s += plane(m[0], m[1] - 14, 78, rot, { gear: S.k === 0 }) + X(196, gy + 22, "35 ft", "u") + X(400, gy - 190, "≥ 400 ft", "h b") + X(630, gy - 270, "1 500 ft".replace(" ", tr([" ", ","])), "e h b");
      return s + X(320, 424, [["train", "volets de décollage · V2 · poussée TOGA", "accélération · rentrée des volets", "lisse · MCT"][S.k], ["gear", "take-off flap · V2 · TOGA thrust", "acceleration · flap retraction", "clean · MCT"][S.k]].map((v, i) => (S.k === 0 ? ["rentrée du train · V2 · poussée TOGA", "gear retraction · V2 · TOGA thrust"][i] : v)), "m b");
    },
  }],
  "perf/montee/croisiere": [{
    t: ["Rayon d'action spécifique et cost index", "Specific range and cost index"],
    s: { ci: { l: ["Cost index", "Cost index"], min: 0, max: 200, step: 5, v: 40 }, w: { l: ["Vent (+ arrière)", "Wind (+ tail)"], min: -100, max: 100, step: 10, v: 0, u: "kt" } },
    d: (S) => {
      const a0 = 573;
      const sr = (m) => { const q = m / 0.83; const d = 0.5 * (q ** 2 + q ** -2) + (m > 0.825 ? ((m - 0.825) * 8) ** 2 * 0.6 : 0); return q / d; };
      const g = (m) => sr(m) * (1 + S.w / (m * a0));
      const cost = (m) => 1 / g(m) + (S.ci * 0.006) / (m + S.w / a0);
      const p = plot({ x: [0.74, 0.9], y: [0.7, 1.3], xt: 0.02, yt: 0.1, xl: "Mach", yl: ["distance par kg de carburant (relative)", "distance per kg of fuel (relative)"], xf: (v) => nf(v, 2) });
      let mr = 0, e = 0; for (let m = 0.76; m < 0.89; m += 0.001) if (g(m) > e) { e = g(m); mr = m; }
      let lr = mr; while (g(lr) > e * 0.99) lr += 0.0005;
      let ec = mr, c = 1e9; for (let m = 0.76; m < 0.885; m += 0.001) if (cost(m) < c) { c = cost(m); ec = m; }
      return p.ax + p.f(sr, "sm d", { w: 1.6 }) + p.f(g, "s2", { w: 3 }) + p.v(0.89, "s1 d", "MMO", "e") + p.dot(mr, e, 4, "MRC", "e") + p.dot(lr, g(lr), 3, "LRC") + p.dot(ec, g(ec), 1, ["ECON", "ECON"], "m lo", 7) + X(p.X(0.745), p.Y(0.76), [`MRC ${nf(mr, 3)} · LRC ${nf(lr, 3)} · ECON ${nf(ec, 3)}`, `MRC ${nf(mr, 3)} · LRC ${nf(lr, 3)} · ECON ${nf(ec, 3)}`], "b");
    },
    c: ["MRC : distance maximale par kg. LRC : 99 % de cette valeur, un peu plus vite. Vent de face : voler plus vite ; vent arrière : moins vite. Plafonds : opérationnel 100 ft/min (hélice) ou 300 à 500 ft/min (réaction), absolu 0. Forme illustrative.", "MRC: maximum distance per kg. LRC: 99% of that value, a little faster. Headwind: fly faster; tailwind: slower. Ceilings: service 100 ft/min (propeller) or 300 to 500 ft/min (jet), absolute 0. Illustrative shape."],
  }],
  "perf/montee/panne-route": [{
    t: ["Dérive progressive après panne moteur", "Drift-down after engine failure"],
    s: { m: { l: ["Masse", "Mass"], min: 180, max: 280, step: 5, v: 240, u: "t" }, h: { l: ["Relief", "Terrain"], min: 5000, max: 22000, step: 500, v: 15000, u: "ft" }, x: { l: ["Panne avant le relief", "Failure before the terrain"], min: 20, max: 300, step: 10, v: 120, u: "NM" } },
    d: (S) => {
      const ceil = 33500 - (S.m - 180) * 95, gross = (x) => ceil + (39000 - ceil) * Math.exp(-x / 110), net = (x) => ceil - 4200 + (39000 - ceil + 4200) * Math.exp(-x / 105);
      const p = plot({ x: [0, 500], y: [0, 42], xt: 100, yt: 10, xl: ["distance depuis la panne (NM)", "distance from failure (NM)"], yl: ["× 1 000 ft", "× 1,000 ft"] });
      const mt = PG([[p.X(S.x - 45), p.Y(0)], [p.X(S.x - 22), p.Y(S.h / 1600)], [p.X(S.x), p.Y(S.h / 1000)], [p.X(S.x + 20), p.Y(S.h / 1300)], [p.X(S.x + 60), p.Y(0)]].map(([a, b]) => [clamp(a, p.l, p.l + p.w), b]), "gnd s0", 1.8);
      return p.ax + mt + p.p([[S.x - 14, S.h / 1000 + 2], [S.x + 14, S.h / 1000 + 2]], "s1", 2.4) + X(p.X(S.x), p.Y(S.h / 1000 + 2) - 8, "+ 2 000 ft".replace("2 ", tr(["2 ", "2,"])), "m c1 b h") + p.f((x) => gross(x) / 1000, "s2", { w: 3 }) + p.f((x) => net(x) / 1000, "s1", { w: 3 }) + X(p.X(495), p.Y(gross(490) / 1000) - 8, ["trajectoire brute", "gross path"], "e c2 b h") + X(p.X(495), p.Y(net(490) / 1000) + 20, ["trajectoire nette (− 1,1 %)", "net path (− 1.1%)"], "e c1 b h") + plane(p.X(6) + 20, p.Y(39) - 12, 60);
    },
    r: (S) => { const c = 33500 - (S.m - 180) * 95; const n = c - 4200 + (39000 - c + 4200) * Math.exp(-S.x / 105) - S.h; return [[["Plafond un moteur (brut)", "One-engine ceiling (gross)"], `${nf(c)} ft`], [["Marge nette au relief", "Net terrain margin"], `${nf(n)} ft`, n >= 2000 ? "ok" : "no"]]; },
    c: ["Classe A : trajectoire nette avec pente positive à 1 000 ft au-dessus des obstacles, ou dérive progressive avec 2 000 ft de marge. Procédure : poussée MCT, vitesse de dérive (finesse max), mise en descente lente. Valeurs indicatives.", "Class A: net path with positive gradient 1,000 ft above obstacles, or drift-down with a 2,000 ft margin. Procedure: MCT, drift-down speed (best L/D), slow descent. Indicative values."],
  }],
  "perf/atterrissage/distances": [{
    t: ["De la distance démontrée à la LDA exigée", "From demonstrated to required landing distance"],
    s: { m: { l: ["Masse", "Mass"], min: 150, max: 207, step: 1, v: 190, u: "t" }, h: { l: ["Altitude-pression", "Pressure altitude"], min: 0, max: 8000, step: 500, v: 0, u: "ft" }, w: { l: ["Vent (+ face)", "Wind (+ headwind)"], min: -10, max: 30, step: 1, v: 0, u: "kt" }, e: { l: ["Piste mouillée", "Wet runway"], b: true, v: false }, l: { l: ["LDA", "LDA"], min: 1500, max: 4000, step: 50, v: 2700, u: "m" } },
    d: (S) => {
      const vr = 1.23 * 113 * sqrt(S.m / 190); const vt = vr / sqrt(sigma(S.h)) - (S.w > 0 ? S.w * 0.5 : S.w * 1.5);
      const ld = 300 + (vt * 0.5144) ** 2 / (2 * 2.2), rq = ld * 1.667 * (S.e ? 1.15 : 1);
      const gy = 200, k = 560 / 4000, x = (m) => 40 + m * k;
      let s = R(0, 0, 640, gy, "sky") + R(0, gy, 640, 34, "gnd") + R(x(0), gy - 3, S.l * k, 8, "asphalt") + PL([[8, gy - 100], [x(0), gy - 54], [x(300), gy - 4], [x(ld), gy - 4]], "s2", 2.6) + plane(x(0) - 4, gy - 66, 86, 3, { gear: true, flip: false }) + D(x(0), gy - 54, x(0), gy, "50 ft") + plane(x(ld), gy - 16, 70, 0, { gear: true });
      const row = (y, a, c, l) => L(x(0), y, x(min(4200, a)), y, `s${c}`, 9) + X(x(0), y + 22, l, `b c${c} h`, 1.05);
      s += row(262, ld, 2, [`démontrée : ${nf(ld)} m`, `demonstrated: ${nf(ld)} m`]) + row(316, rq, rq > S.l ? 1 : 4, [`exigée : ${nf(rq)} m (÷ 0,60${S.e ? " × 1,15" : ""})`, `required: ${nf(rq)} m (÷ 0.60${S.e ? " × 1.15" : ""})`]) + row(370, S.l, 0, [`LDA : ${nf(S.l)} m`, `LDA: ${nf(S.l)} m`]);
      return s;
    },
    r: (S) => { const vr = 1.23 * 113 * sqrt(S.m / 190); return [["VREF", `${nf(vr)} kt`], [["Sol au toucher", "Ground speed"], `${nf(vr / sqrt(sigma(S.h)) - (S.w > 0 ? S.w * 0.5 : S.w * 1.5))} kt`]]; },
    c: ["Réaction : distance démontrée ≤ 60 % de la LDA (70 % pour les turbopropulseurs), et × 1,15 si mouillée. VREF = 1,23 VSR. Remise des gaz : 3,2 % tous moteurs en configuration d'atterrissage, 2,1 % un moteur en panne en configuration d'approche (biréacteur). Modèle simplifié.", "Jet: demonstrated distance ≤ 60% of LDA (70% for turboprops), × 1.15 when wet. VREF = 1.23 VSR. Go-around: 3.2% all engines in landing configuration, 2.1% one engine out in approach configuration (twin). Simplified model."],
  }],
  "perf/atterrissage/contaminee": [{
    t: ["Aquaplanage et distance d'arrêt", "Aquaplaning and stopping distance"],
    s: { p: { l: ["Pression des pneus", "Tyre pressure"], min: 25, max: 240, step: 5, v: 210, u: "psi" }, v: { l: ["Vitesse", "Speed"], min: 0, max: 180, step: 1, v: 140, u: "kt" }, h: { l: ["Épaisseur d'eau", "Water depth"], min: 0, max: 10, step: 0.5, v: 5, u: "mm" } }, an: true,
    d: (S) => {
      const vp = 9 * sqrt(S.p), k = S.h < 3 ? 0 : clamp((S.v / vp - 0.7) / 0.3, 0, 1);
      const cx = 190, gy = 330, r = 110, lift = k * 14;
      let s = R(20, gy, 340, 50, "asphalt") + R(20, gy - S.h * 2.4, 340, S.h * 2.4, "t2") + P(`M${cx + r * 0.5} ${gy}L${cx + 170} ${gy}L${cx + 170} ${gy - S.h * 2.4 - k * 26}Q${cx + r} ${gy - S.h * 2.4 - k * 40} ${cx + r * 0.62} ${gy - S.h * 3}Z`, "t2 s2", 1.6);
      if (k > 0.1) s += P(`M${cx - 70} ${gy}L${cx + 90} ${gy}L${cx + 90} ${gy - lift - 4}Q${cx} ${gy - lift} ${cx - 70} ${gy - 2}Z`, "t2 s2", 1.4);
      const cy = gy - r - lift;
      s += C(cx, cy, r, "f0") + C(cx, cy, r * 0.62, "skin", 2) + range(6, (i) => { const a = i * 60 + S.T * S.v * (1 - k * 0.9) * 3; return L(cx, cy, ...pol(cx, cy, r * 0.56, a), "sm", 2.4); }).join("") + C(cx, cy, 13, "f0") + range(S.v > 10 ? 9 : 0, (i) => C(cx + 80 + ((i * 23 + S.T * 160) % 110), gy - 14 - k * 40 * ((i * 0.37) % 1) - 10 * ((i * 0.71) % 1), 3, "f2")).join("");
      const mu = 0.8 * (1 - k * 0.9) * (S.h > 0 ? 0.62 : 1);
      s += X(490, 60, ["vitesse d'aquaplanage dynamique", "dynamic aquaplaning speed"], "m u") + X(490, 104, `9 × √${S.p} = ${nf(vp)} kt`, "m b", 1.6) + X(490, 160, ["adhérence", "friction"], "m u") + R(390, 174, 200, 20, "fs s0", 4, 1.6) + R(390, 174, 200 * mu, 20, mu < 0.2 ? "f1" : "f4", 4) + stack(396, 236, [[k > 0.9 ? ["le pneu ne touche plus le sol : ni freinage ni direction", "the tyre no longer touches the ground: no braking, no steering"] : k > 0.1 ? ["aquaplanage partiel", "partial aquaplaning"] : ["contact au sol", "tyre in contact"], `b ${k > 0.1 ? "c1" : "c4"}`, 1.05]], 230);
      return s;
    },
    c: ["VP = 9 √p (kt, psi) roue en rotation, 7,7 √p roue bloquée ou qui ne tourne pas encore au toucher. Dynamique : plus de 3 mm d'eau ; visqueux : film mince sur surface lisse ; caoutchouc réversible : roue bloquée, vapeur. Contaminée : plus de 25 % de la surface couverte de plus de 3 mm d'eau, neige fondante, neige ou glace.", "VP = 9 √p (kt, psi) for a rotating tyre, 7.7 √p for a non-rotating one, as at touchdown. Dynamic: more than 3 mm of water; viscous: thin film on a smooth surface; reverted rubber: locked wheel, steam. Contaminated: more than 25% of the surface covered by over 3 mm of water, slush, snow or ice."],
  }],
};
