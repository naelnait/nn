// 022 Instrumentation
import { stack, SP, AR, X, L, P, PL, PG, R, C, E, G, A, D, N, at, arc, pol, plot, bars, node, pipe, valve, plane, planeTop, planeBack, hit, dial, compass, cells, ground, sky, lamp, foil, nf, rad, sin, cos, tan, atan2, sqrt, abs, min, max, PI, clamp, lerp, range, two, hdg, isaT, isaP, sigma, sound, tas, fs, isSmall, tr } from "./kit.js";

// impact pressure (hPa) for a CAS in kt
const qc = (cas) => 1013.25 * ((1 + 0.2 * (cas / 661.47) ** 2) ** 3.5 - 1);
const casOf = (q) => (q <= 0 ? 0 : 661.47 * sqrt(5 * ((q / 1013.25 + 1) ** (2 / 7) - 1)));
const altOf = (p) => (1 - (p / 1013.25) ** 0.190263) * 145442;
const asi = (x, y, r, v, max0 = 200) => dial(x, y, r, { v, lo: 0, hi: max0, a0: 0, a1: 330, minor: max0 / 20, marks: range(max0 > 250 ? 7 : 5, (i) => [i * (max0 > 250 ? 60 : 40)]), label: "kt" });
const altim = (x, y, r, ft) => {
  let s = C(x, y, r, "fs s0", 2) + range(50, (i) => L(...pol(x, y, r * 0.97, i * 7.2), ...pol(x, y, r * (i % 5 ? 0.91 : 0.85), i * 7.2), "s0", i % 5 ? 1 : 1.8)).join("") + range(10, (i) => X(...pol(x, y, r * 0.7, i * 36), i, "m v", min(1, r / 62))).join("");
  const a = ((ft % 1000) / 1000) * 360, b = ((ft % 10000) / 10000) * 360;
  s += PG([pol(x, y, r * 0.5, b), pol(x, y, r * 0.12, b + 70), pol(x, y, r * 0.12, b - 70)], "f0") + L(x, y, ...pol(x, y, r * 0.86, a), "s0", max(2.4, r * 0.04)) + C(x, y, r * 0.08, "f0");
  return s;
};
const horizon = (x, y, r, bank, pitch, id = "ah") => {
  const dy = clamp(pitch, -25, 25) * (r / 30);
  return `<clipPath id="${id}${Math.round(x)}"><circle cx="${x}" cy="${y}" r="${r * 0.9}"/></clipPath><g clip-path="url(#${id}${Math.round(x)})"><g transform="rotate(${(-bank).toFixed(2)} ${x} ${y})">${R(x - r * 2, y - r * 3 + dy, r * 4, r * 3, "t2")}${R(x - r * 2, y + dy, r * 4, r * 3, "gnd")}${L(x - r * 2, y + dy, x + r * 2, y + dy, "s0", 2)}${[-20, -10, 10, 20].map((p) => L(x - r * 0.2, y + dy - (p * r) / 30, x + r * 0.2, y + dy - (p * r) / 30, "s0", 1.4)).join("")}</g></g>` + C(x, y, r * 0.9, "s0", 2) + C(x, y, r, "s0", 2) + PL([[x - r * 0.62, y], [x - r * 0.24, y], [x - r * 0.12, y + r * 0.1], [x, y], [x + r * 0.12, y + r * 0.1], [x + r * 0.24, y], [x + r * 0.62, y]], "s1", max(3, r * 0.05)) + PG([pol(x, y, r * 0.88, 0), pol(x, y, r * 0.76, -4), pol(x, y, r * 0.76, 4)], "f1");
};

export default {
  "instruments/capteurs/pression-temperature": [{
    t: ["Trois éléments sensibles à la pression", "Three pressure-sensing elements"],
    i: [[["Capsule anéroïde", "Aneroid capsule"], ["Vide d'air, elle mesure une pression absolue : elle s'écrase quand la pression augmente. Altimètre, pression d'admission.", "Evacuated, it measures absolute pressure: it is squeezed when pressure rises. Altimeter, manifold pressure."]], [["Capsule différentielle", "Differential capsule"], ["Une pression dedans, l'autre dehors : elle mesure la différence. Anémomètre, variomètre.", "One pressure inside, the other outside: it measures the difference. Airspeed and vertical speed indicators."]], [["Tube de Bourdon", "Bourdon tube"], ["Tube courbe qui tend à se redresser : pressions élevées (huile, hydraulique).", "Curved tube that tends to straighten: high pressures (oil, hydraulic)."]]],
    s: { p: { l: ["Pression appliquée", "Applied pressure"], min: 0, max: 100, step: 1, v: 40, u: "%" } },
    d: (S) => {
      const p = S.p / 100, k = S.k;
      const D0 = dial(510, 220, 88, { v: S.p, lo: 0, hi: 100, marks: [[0], [50], [100]], minor: 10, c: 1 });
      const caps = (h) => range(4, (i) => { const y = 260 - i * (h + 8); return P(`M130 ${y}Q150 ${y - h} 210 ${y - h}T290 ${y}Q270 ${y + h * 0.8} 210 ${y + h * 0.8}T130 ${y}Z`, "t3 s0", 1.8); }).join("");
      if (k < 2) { const h = k === 0 ? 22 - p * 14 : 8 + p * 14; const top = 260 - 3 * (h + 8) - h; return R(80, 70, 260, 240, "t0 s0", 12, 2.2) + caps(h) + L(210, top, 210, 50, "s0", 3) + PL([[210, 50], [430, 50], [430, 190]], "s0 d", 1.6) + (k === 0 ? A(20, 190, 92, 190, 2, 5) + X(20, 170, ["statique", "static"], "c2 b") + X(210, 340, ["vide dans les capsules", "vacuum inside"], "m") : A(210, 400, 210, 286, 1, 5) + X(222, 390, ["pression totale", "total pressure"], "c1 b") + A(20, 190, 92, 190, 2, 5) + X(20, 170, ["statique", "static"], "c2 b")) + D0; }
      const a1 = 250 - p * 60; // tip angle
      const pt = range(30, (i) => pol(200, 220, 110 + p * i * 0.5, 180 + (a1 * i) / 29));
      const tip = pt[29];
      return PL(pt, "s0", 24) + PL(pt, "sp", 19) + PL(pt, "s1", 13) + L(200, 330, 200, 420, "s0", 24) + L(200, 320, 200, 420, "sp", 19) + L(200, 320, 200, 420, "s1", 13) + C(...tip, 9, "fs s0", 2) + L(...tip, 422, 220, "s0 d", 1.6) + X(216, 410, ["huile sous pression", "oil pressure"], "c1 b") + D0;
    },
  }, {
    t: ["Température totale et température statique", "Total and static air temperature"],
    s: { m: { l: ["Mach", "Mach"], min: 0, max: 0.9, step: 0.01, v: 0.85 }, h: { l: ["Niveau", "Level"], min: 0, max: 430, step: 10, v: 370, f: (v) => `FL${v}` }, f: { l: ["Coefficient de récupération", "Recovery factor"], min: 0.7, max: 1, step: 0.01, v: 1 } },
    d: (S) => {
      const sat = isaT(S.h * 100), tat = (sat + 273.15) * (1 + 0.2 * S.m ** 2) - 273.15, rat = (sat + 273.15) * (1 + 0.2 * S.f * S.m ** 2) - 273.15;
      const Y = (t) => 370 - (t + 70) * 3.3;
      const th = (x, t, c, l) => R(x - 11, 40, 22, 330, "fs s0", 11, 1.8) + C(x, 382, 20, `f${c}`) + R(x - 5, Y(t), 10, 382 - Y(t), `f${c}`) + X(x, 424, l, `m b c${c}`) + X(x + 20, Y(t) + 5, `${nf(t)} °C`, `b c${c}`);
      return [-60, -40, -20, 0, 20].map((t) => L(110, Y(t), 560, Y(t), "sg", 1) + X(104, Y(t) + 4, t, "e u")).join("") + th(200, sat, 2, "SAT") + th(380, tat, 1, "TAT") + (S.f < 0.995 ? L(369, Y(rat), 391, Y(rat), "s3", 4) + X(362, Y(rat) + 5, `RAT ${nf(rat)}`, "e b c3 h") : "") + D(300, Y(sat), 300, Y(tat), `+${nf(tat - sat)} °C`, "s1");
    },
    r: (S) => { const T = isaT(S.h * 100) + 273.15; return [["SAT", `${nf(T - 273.15, 1)} °C`], ["TAT", `${nf(T * (1 + 0.2 * S.m ** 2) - 273.15, 1)} °C`], [["Échauffement (ram rise)", "Ram rise"], `${nf(T * 0.2 * S.m ** 2, 1)} °C`]]; },
    c: ["TAT = SAT × (1 + 0,2 M²), en kelvins. La sonde Rosemount mesure presque la TAT ; une sonde simple n'en récupère qu'une partie (facteur k).", "TAT = SAT × (1 + 0.2 M²), in kelvin. A Rosemount probe reads almost TAT; a simple probe recovers only part of the rise (factor k)."],
  }],
  "instruments/capteurs/moteur": [{
    t: ["Jauge capacitive et débitmètre", "Capacitance gauge and flowmeter"],
    s: { v: { l: ["Volume dans le réservoir", "Tank volume"], min: 0, max: 100, step: 1, v: 60, u: "%" }, t: { l: ["Température du carburant", "Fuel temperature"], min: -40, max: 50, step: 5, v: 15, u: "°C" } },
    d: (S) => {
      const rho = 0.8 - (S.t - 15) * 0.0007;
      const y = 330 - S.v * 2.3;
      let s = R(60, 90, 290, 250, "fs s0", 10, 2.2) + R(62, y, 286, 338 - y, "t3") + L(62, y, 348, y, "s3", 2);
      for (const x of [120, 205, 290]) s += R(x - 12, 80, 7, 250, "f0") + R(x + 5, 80, 7, 250, "f0") + range(9, (i) => L(x - 4, 100 + i * 27, x + 4, 100 + i * 27, 100 + i * 27 > y ? "s1" : "sm", 1.6)).join("");
      s += L(120, 80, 120, 50, "s1", 2) + L(205, 80, 205, 50, "s1", 2) + L(290, 80, 290, 50, "s1", 2) + L(120, 50, 430, 50, "s1", 2) + L(430, 50, 430, 90, "s1", 2);
      return s + node(430, 120, 160, 56, ["calculateur", "computer"], { c: 1, sub: ["C ∝ masse", "C ∝ mass"] }) + X(430, 210, `${nf(S.v * 10 * rho)} kg`, "m b", 2) + X(430, 240, [`${nf(S.v * 10)} L × ${nf(rho, 3)}`, `${nf(S.v * 10)} L × ${nf(rho, 3)}`], "m u") + X(205, 372, ["carburant : constante diélectrique ≈ 2, air ≈ 1", "fuel: dielectric constant ≈ 2, air ≈ 1"], "m");
    },
    c: ["Plus il y a de carburant entre les tubes, plus la capacité augmente. Le signal suit la masse : un carburant froid, plus dense, contient plus d'énergie par litre. L'eau, très conductrice, fausse la mesure. Exemple : réservoir de 1 000 L.", "The more fuel between the tubes, the higher the capacitance. The signal follows mass: cold, denser fuel holds more energy per litre. Water, highly conductive, corrupts the reading. Example: 1,000 L tank."],
  }, {
    t: ["EGT, N1 et TGT : capteurs du moteur", "EGT, N1 and TGT: engine sensors"],
    i: [[["Thermocouple", "Thermocouple"], ["Deux métaux (chromel, alumel) soudés : la soudure chaude produit une tension proportionnelle à l'écart de température. Montés en parallèle : la panne d'un seul change peu l'indication.", "Two metals (chromel, alumel) joined: the hot junction produces a voltage proportional to the temperature difference. Wired in parallel: one failure changes the reading little."]], [["Tachymètre à roue phonique", "Phonic wheel tachometer"], ["Une roue dentée passe devant une bobine aimantée : la fréquence des impulsions donne le régime.", "A toothed wheel passes a magnetic pick-up: pulse frequency gives the speed."]], [["Débitmètre massique", "Mass flowmeter"], ["Une turbine met le carburant en rotation ; le couple nécessaire sur le stator est proportionnel au débit masse.", "An impeller spins the fuel; the torque on the stator is proportional to mass flow."]]],
    s: { n: { l: ["Régime / température", "Speed / temperature"], min: 0, max: 100, step: 1, v: 70, u: "%" } }, an: true,
    d: (S) => {
      const v = S.n / 100;
      const g = dial(520, 210, 84, { v: S.n, lo: 0, hi: 110, marks: [[0], [50], [100]], minor: 10, arcs: [[100, 110, "s1"]], c: 0, label: ["EGT", "N1", "FF"][S.k] });
      if (S.k === 0) return R(40, 120, 330, 180, "t1") + R(40, 110, 330, 12, "f0") + R(40, 298, 330, 12, "f0") + range(5, (i) => A(60 + i * 60 + ((S.T * 60) % 60) - 30, 210, 90 + i * 60 + ((S.T * 60) % 60) - 30, 210, 1, 2 + v * 3)).join("") + range(3, (i) => { const x = 110 + i * 90; return L(x - 5, 60, x - 5, 176, "s2", 3) + L(x + 5, 60, x + 5, 176, "s4", 3) + C(x, 180, 7, "f1") + (i < 2 ? L(x - 5, 60, x + 85, 60, "s2", 2) + L(x + 5, 76, x + 95, 76, "s4", 2) : ""); }).join("") + PL([[285, 60], [430, 60], [470, 140]], "s2", 2) + PL([[295, 76], [420, 76], [456, 150]], "s4", 2) + X(60, 40, "chromel", "c2 b") + X(160, 40, "alumel", "c4 b") + X(205, 340, [`gaz à ${nf(300 + S.n * 6)} °C → ${nf((300 + S.n * 6) * 0.041, 1)} mV`, `gas at ${nf(300 + S.n * 6)} °C → ${nf((300 + S.n * 6) * 0.041, 1)} mV`], "m b") + g;
      if (S.k === 1) { const a = (S.T * S.n * 3) % 360; return at(180, 220, PG(range(48, (i) => pol(0, 0, i % 4 < 2 ? 100 : 82, i * 7.5)), "skin", 2) + C(0, 0, 20, "t0 s0", 2) + L(0, 0, 0, -70, "sm", 1.4), a) + R(296, 200, 70, 40, "t1 s1", 4, 2) + X(331, 220, "N S", "m v b") + range(4, (i) => L(304 + i * 14, 196, 310 + i * 14, 244, "s3", 3)).join("") + SP(range(60, (i) => [230 + i * 3.4, 370 - 26 * sin(i * 0.3 * (0.4 + v * 2) + S.T * S.n * 0.2)]), "s1", 2.4) + g; }
      const a = (S.T * S.n * 4) % 360;
      return pipe([[20, 210], [380, 210]], { c: 3, w: 90, on: false }) + pipe([[20, 210], [380, 210]], { c: 3, w: 6, on: S.n > 0 }) + at(130, 210, range(6, (i) => PG([[-4, 0], [4, 0], [9, -44], [-1, -44]].map(([x, y]) => [x, y * cos((i * 60 + a) * rad)]), "t3 s0", 1.4)).join("") + C(0, 0, 9, "fs s0", 2)) + at(250, 210, range(6, (i) => PG([[-3, 0], [3, 0], [3, -44], [-3, -44]].map(([x, y]) => [x, y * cos((i * 60 + v * 40) * rad)]), "t2 s0", 1.4)).join("") + C(0, 0, 9, "fs s0", 2)) + X(130, 300, ["turbine entraînée", "driven impeller"], "m b c3") + X(270, 320, ["stator retenu\npar un ressort", "stator held\nby a spring"], "m b c2") + g;
    },
  }],

  "instruments/anemobaro/pitot-statique": [{
    t: ["Pannes du circuit Pitot-statique", "Pitot-static failures"],
    s: { b: { l: ["Panne", "Failure"], o: [["n", ["Aucune", "None"]], ["p", ["Pitot bouché", "Pitot blocked"]], ["d", ["Pitot bouché, drain ouvert", "Pitot blocked, drain open"]], ["s", ["Statique bouchée", "Static blocked"]]], v: "n" }, h: { l: ["Altitude réelle", "Actual altitude"], min: 0, max: 10000, step: 100, v: 5000, u: "ft" }, v: { l: ["Vitesse réelle (CAS)", "Actual speed (CAS)"], min: 0, max: 160, step: 1, v: 110, u: "kt" } },
    d: (S) => {
      const h0 = 5000, v0 = 110; // where the blockage occurred
      const ps = isaP(S.h), pt = ps + qc(S.v);
      const psi = S.b === "s" ? isaP(h0) : ps;
      const pti = S.b === "p" ? isaP(h0) + qc(v0) : S.b === "d" ? ps : pt;
      const ias = casOf(pti - psi), alt = altOf(psi);
      const cl = (x) => (x ? "s1" : "s0");
      let s = P("M24 84H120Q140 84 140 100V104H24Q14 94 24 84Z", "skin", 2) + X(20, 68, "Pitot", "b h") + (S.b === "p" || S.b === "d" ? R(12, 84, 16, 20, "f1", 2) : A(0, 94, 20, 94, 1, 3.4)) + L(70, 104, 70, 116, S.b === "p" ? "s1" : "s0", 3) + X(76, 122, "drain", "u h");
      s += R(24, 340, 12, 56, "skin", 3, 2) + C(30, 368, 4, S.b === "s" ? "f1" : "f0") + X(20, 422, ["prises statiques", "static ports"], "b h");
      s += PL([[140, 94], [220, 94], [220, 150]], S.b === "p" || S.b === "d" ? "s1 d" : "s1", 4) + PL([[36, 368], [560, 368], [560, 330]], S.b === "s" ? "s2 d" : "s2", 4) + PL([[220, 368], [220, 330]], S.b === "s" ? "s2 d" : "s2", 4) + PL([[390, 368], [390, 330]], S.b === "s" ? "s2 d" : "s2", 4) + PL([[220, 150], [220, 160]], "s1", 4);
      s += asi(220, 242, 80, ias) + altim(390, 242, 80, alt) + dial(560, 242, 72, { v: 0, lo: -2, hi: 2, a0: -270 + 90 - 90, a1: 90, marks: [[-2, "2"], [-1, "1"], [0, "0"], [1, "1"], [2, "2"]], map: (q) => -90 + q * 80, label: "× 1000", unit: "ft/min" });
      return s + X(220, 146, "", "") + cl("") .slice(0, 0);
    },
    r: (S) => { const h0 = 5000, v0 = 110; const ps = isaP(S.h); const psi = S.b === "s" ? isaP(h0) : ps; const pti = S.b === "p" ? isaP(h0) + qc(v0) : S.b === "d" ? ps : ps + qc(S.v); const ias = casOf(pti - psi); return [[["Vitesse affichée", "Indicated speed"], `${nf(ias)} kt`, abs(ias - S.v) > 3 ? "no" : "ok"], [["Altitude affichée", "Indicated altitude"], `${nf(altOf(psi))} ft`, abs(altOf(psi) - S.h) > 60 ? "no" : "ok"], [["Vario", "VSI"], S.b === "s" ? ["bloqué à 0", "stuck at 0"] : ["correct", "correct"], S.b === "s" ? "no" : "ok"]]; },
    n: (S) => ({ n: ["Badin : totale − statique. Altimètre et vario : statique seule.", "ASI: total − static. Altimeter and VSI: static only."], p: ["Bouché à 5 000 ft et 110 kt. Le badin réagit comme un altimètre : il augmente en montée, diminue en descente, quelle que soit la vitesse.", "Blocked at 5,000 ft and 110 kt. The ASI behaves like an altimeter: it increases in the climb and decreases in the descent, whatever the speed."], d: ["La ligne totale se vide par le drain jusqu'à la statique : le badin tombe à zéro.", "The total line vents through the drain to static pressure: the ASI falls to zero."], s: ["Bouchée à 5 000 ft. Altimètre figé, vario à zéro. Le badin sous-indique au-dessus de 5 000 ft et surindique au-dessous.", "Blocked at 5,000 ft. Altimeter frozen, VSI at zero. The ASI under-reads above 5,000 ft and over-reads below."] }[S.b]),
  }],
  "instruments/anemobaro/vitesses": [{
    t: ["IAS, CAS, EAS, TAS, GS", "IAS, CAS, EAS, TAS, GS"],
    s: { c: { l: ["CAS", "CAS"], min: 60, max: 340, step: 5, v: 280, u: "kt" }, h: { l: ["Niveau", "Level"], min: 0, max: 430, step: 5, v: 300, f: (v) => `FL${String(v).padStart(3, "0")}` }, w: { l: ["Composante de vent", "Wind component"], min: -100, max: 100, step: 5, v: 40, f: (v) => `${v > 0 ? "+" : ""}${v} kt` } },
    d: (S) => {
      const q = tas(S.c, S.h * 100); const t = q.mach * sound(S.h * 100), e = t * sqrt(sigma(S.h * 100));
      const rows = [["CAS", S.c, 0], ["EAS", e, 3], ["TAS", t, 1], ["GS", t + S.w, 4]];
      const sc = 480 / 700;
      const notes = [["− erreur de position et d'instrument → depuis IAS", "− position and instrument error → from IAS"], ["− compressibilité (au-dessus de 200 kt ou FL100)", "− compressibility (above 200 kt or FL100)"], ["÷ √densité relative", "÷ √relative density"], ["± vent", "± wind"]];
      return range(8, (i) => L(100 + i * 100 * sc, 40, 100 + i * 100 * sc, 400, "sg", 1) + X(100 + i * 100 * sc, 420, i * 100, "m u")).join("") + rows.map(([n, v, c], i) => { const y = 66 + i * 86; return X(90, y + 21, n, "e b", 1.15) + R(100, y, v * sc, 32, `f${c || 0}`, 3) + X(108 + v * sc, y + 21, `${nf(v)} kt`, "b h", 1.1) + X(102, y - 8, notes[i], "u h", 0.92); }).join("");
    },
    r: (S) => { const q = tas(S.c, S.h * 100); return [["Mach", nf(q.mach, 3)], ["√σ", nf(sqrt(sigma(S.h * 100)), 3)], [["TAS / CAS", "TAS / CAS"], nf((q.mach * sound(S.h * 100)) / S.c, 2)]]; },
    c: ["« ICE-T » : IAS, CAS, EAS, TAS. Moyen mnémotechnique des corrections : position, compressibilité, densité.", "\"ICE-T\": IAS, CAS, EAS, TAS. The corrections in order: position, compressibility, density."],
  }, {
    t: ["Marquages de l'anémomètre", "Airspeed indicator markings"],
    i: [[["Arc blanc", "White arc"], ["VS0 à VFE : domaine d'utilisation des volets, 40 à 85 kt sur le Cessna 172S (pleins volets).", "VS0 to VFE: flap operating range, 40 to 85 kt on the Cessna 172S (full flap)."]], [["Arc vert", "Green arc"], ["VS1 à VNO : utilisation normale, 48 à 129 kt.", "VS1 to VNO: normal operating range, 48 to 129 kt."]], [["Arc jaune", "Yellow arc"], ["VNO à VNE : air calme seulement, 129 à 163 kt.", "VNO to VNE: smooth air only, 129 to 163 kt."]], [["Trait rouge", "Red line"], ["VNE : ne jamais dépasser, 163 kt.", "VNE: never exceed, 163 kt."]]],
    d: (S) => {
      const [x, y, r] = [320, 220, 188]; const f = (v) => (v - 30) * 2.2 + 20;
      const on = (i) => (S.k === i ? 1 : 0.35);
      return C(x, y, r, "fs s0", 2.6) + `<g opacity="${on(0)}">${arc(x, y, r - 34, f(40), f(85), "s0", 12) + arc(x, y, r - 34, f(40), f(85), "sp", 8)}</g><g opacity="${on(1)}">${arc(x, y, r - 14, f(48), f(129), "s4", 16)}</g><g opacity="${on(2)}">${arc(x, y, r - 14, f(129), f(163), "s3", 16)}</g><g opacity="${on(3)}">${L(...pol(x, y, r - 2, f(163)), ...pol(x, y, r - 42, f(163)), "s1", 7)}</g>` + range(15, (i) => { const v = 40 + i * 10; return L(...pol(x, y, r - 2, f(v)), ...pol(x, y, r - (i % 2 ? 22 : 30), f(v)), "s0", i % 2 ? 1.4 : 2.4) + (i % 2 ? "" : X(...pol(x, y, r - 62, f(v)), v, "m v", 1.15)); }).join("") + L(x, y, ...pol(x, y, r - 48, f([62, 105, 145, 163][S.k])), "s0", 6) + C(x, y, 13, "f0") + X(x, y + 60, ["nœuds", "knots"], "m u");
    },
    c: ["Vitesses indiquées. Valeurs du manuel du 172S : VA 105 kt à la masse maximale, elle diminue avec la masse.", "Indicated airspeeds. 172S handbook values: VA 105 kt at maximum weight, it decreases with weight."],
  }],
  "instruments/anemobaro/altimetre": [{
    t: ["Altimètre et calage", "Altimeter and pressure setting"],
    s: { h: { l: ["Altitude vraie", "True altitude"], min: 0, max: 9900, step: 20, v: 3400, u: "ft" }, q: { l: ["QNH du jour", "Actual QNH"], min: 980, max: 1040, step: 1, v: 998, u: "hPa" }, c: { l: ["Calage", "Setting"], min: 980, max: 1040, step: 1, v: 1013, u: "hPa" } },
    d: (S) => {
      const i = max(0, S.h + (S.c - S.q) * 27);
      const gy = 400;
      const Y = (h) => gy - h * 0.034;
      return altim(180, 210, 150, i) + R(250, 196, 54, 28, "f0", 3) + X(277, 211, S.c, "m v w b") + R(400, 20, 230, gy - 20, "sky") + ground(gy).replace('x="0"', 'x="400"').replace('width="640"', 'width="230"').replace('x1="0"', 'x1="400"').replace('x2="640"', 'x2="630"') + L(400, Y(S.h), 630, Y(S.h), "sm d", 1.2) + plane(520, Y(S.h) - 8, 92, 0, { kind: "ga" }) + D(420, Y(S.h), 420, gy, `${nf(S.h)} ft`) + L(400, clamp(gy + (1013.25 - S.q) * -27 * 0.034 * -1, 380, 430), 630, clamp(gy + (1013.25 - S.q) * 27 * 0.034, 380, 430), "s2 d", 1.6) + X(626, 432, "1013 hPa", "e c2 h");
    },
    r: (S) => { const i = S.h + (S.c - S.q) * 27; return [[["Indication", "Indication"], `${nf(i)} ft`, abs(i - S.h) > 60 ? "no" : "ok"], [["Erreur", "Error"], `${i - S.h > 0 ? "+" : ""}${nf(i - S.h)} ft`], [["Avec 1013", "With 1013"], `FL${String(Math.round((S.h + (1013 - S.q) * 27) / 100)).padStart(3, "0")}`]]; },
    c: ["Afficher plus d'hectopascals fait monter l'indication : 27 ft par hPa. QNH : altitude ; QFE : hauteur au-dessus de l'aérodrome ; 1013 : niveau de vol.", "Winding in more hectopascals increases the reading: 27 ft per hPa. QNH: altitude; QFE: height above the aerodrome; 1013: flight level."],
  }],
  "instruments/anemobaro/vario-mach": [{
    t: ["Le variomètre : une fuite calibrée", "The VSI: a calibrated leak"],
    s: { r: { l: ["Taux de montée réel", "Actual rate of climb"], min: -2000, max: 2000, step: 100, v: 800, u: "ft/min" } }, an: true,
    d: (S) => {
      const k = S.r / 2000;
      const w = 26 + k * -14;
      const flow = -k; // out of the case in climb
      return R(60, 80, 300, 240, "t0 s0", 14, 2.4) + P(`M${170} 200Q${174} ${200 - w * 2.6} 210 ${200 - w * 2.6}T250 200Q246 ${200 + w * 2.6} 210 ${200 + w * 2.6}T170 200Z`, "t2 s0", 2) + PL([[210, 200 + w * 2.6], [210, 360]], "s2", 6) + R(290, 306, 24, 28, "fs s0", 2, 2) + PG([[290, 306], [314, 306], [304, 320], [314, 334], [290, 334], [300, 320]], "f0") + PL([[302, 334], [302, 360], [100, 360], [100, 400]], "s2", 6) + (S.r ? range(3, (i) => { const q = (S.T * abs(k) * 1.5 + i / 3) % 1; const y = flow < 0 ? 250 + q * 50 : 300 - q * 50; return C(302, y, 4, "f1"); }).join("") : "") + X(330, 324, ["fuite calibrée", "metering unit"], "b h") + X(100, 420, ["statique", "static"], "m c2 b") + X(210, 60, [k > 0 ? "dans le boîtier : pression plus forte que dans la capsule" : k < 0 ? "dans le boîtier : pression plus faible que dans la capsule" : "pressions égales", k > 0 ? "case pressure higher than capsule pressure" : k < 0 ? "case pressure lower than capsule pressure" : "equal pressures"], "m") + dial(510, 200, 96, { v: k * 2, lo: -2, hi: 2, marks: [[-2, "2"], [-1, "1"], [0, "0"], [1, "1"], [2, "2"]], map: (q) => -90 + q * 80, label: "× 1 000 ft/min".replace(" ", tr([" ", ","])), c: 1 });
    },
    c: ["En montée la capsule suit aussitôt la statique, le boîtier avec retard : la différence de pression donne le taux. Retard de 6 à 9 s ; l'IVSI le supprime avec un accéléromètre.", "In the climb the capsule follows static at once, the case lags: the pressure difference gives the rate. Lag of 6 to 9 s; the IVSI removes it with an accelerometer."],
  }, {
    t: ["Le machmètre", "The Machmeter"],
    s: { c: { l: ["CAS", "CAS"], min: 200, max: 340, step: 5, v: 270, u: "kt" }, h: { l: ["Niveau", "Level"], min: 100, max: 430, step: 5, v: 370, f: (v) => `FL${v}` } },
    d: (S) => {
      const p = plot({ x: [0.3, 1], y: [100, 430], xt: 0.1, yt: 50, box: [58, 26, 330, 350], xl: "Mach", yl: "FL", xf: (v) => nf(v, 1) });
      const m = tas(S.c, S.h * 100).mach;
      return p.ax + [220, 260, 300, 340].map((c) => p.p(range(34, (i) => [tas(c, (100 + i * 10) * 100).mach, 100 + i * 10]), "sm", 1.2) + X(p.X(min(0.95, tas(c, 27000 + (c - 220) * -60).mach)), p.Y(270 - (c - 220) * 0.6), c, "m u h")).join("") + p.p(range(34, (i) => [tas(S.c, (100 + i * 10) * 100).mach, 100 + i * 10]), "s1", 3) + p.v(0.89, "s1 d", "MMO") + p.dot(min(1, m), S.h, 1) + dial(520, 200, 100, { v: m, lo: 0.3, hi: 1, marks: range(8, (i) => [0.3 + i * 0.1, nf(3 + i)]), minor: 0.05, arcs: [[0.89, 1, "s1"]], label: "Mach", c: 0 });
    },
    r: (S) => { const m = tas(S.c, S.h * 100).mach; return [["Mach", nf(m, 3), m > 0.89 ? "no" : "ok"], ["TAS", `${nf(m * sound(S.h * 100))} kt`]]; },
    c: ["Mach = f((totale − statique) / statique) : ni la température ni la densité n'interviennent. À CAS constante le Mach augmente avec l'altitude. MMO de l'A350 : 0,89.", "Mach = f((total − static) / static): neither temperature nor density is involved. At constant CAS, Mach increases with altitude. A350 MMO: 0.89."],
  }],

  "instruments/magnetisme/compas": [{
    t: ["Déviation et compensation", "Deviation and compass swing"],
    s: { h: { l: ["Cap magnétique", "Magnetic heading"], min: 0, max: 359, step: 1, v: 60, f: (v) => `${hdg(v)}°` }, a: { l: ["Coefficient A", "Coefficient A"], min: -5, max: 5, step: 0.5, v: 1, u: "°" }, b: { l: ["Coefficient B", "Coefficient B"], min: -8, max: 8, step: 0.5, v: 5, u: "°" }, c: { l: ["Coefficient C", "Coefficient C"], min: -8, max: 8, step: 0.5, v: -3, u: "°" } },
    d: (S) => {
      const f = (h) => S.a + S.b * sin(h * rad) + S.c * cos(h * rad);
      const p = plot({ x: [0, 360], y: [-15, 15], xt: 90, yt: 5, box: [330, 60, 290, 280], xl: ["cap magnétique", "magnetic heading"], yl: ["déviation (°)", "deviation (°)"], xf: (v) => hdg(v || 360) });
      return compass(150, 205, 128, { up: S.h }) + planeTop(150, 205, 110, 0, { kind: "ga" }) + PG([[150, 74], [142, 60], [158, 60]], "f0") + L(150, 205, ...pol(150, 205, 118, -S.h + f(S.h)), "s1", 3) + X(150, 366, [`compas ${hdg(S.h - f(S.h))}°`, `compass ${hdg(S.h - f(S.h))}°`], "m b c1", 1.2) + p.ax + p.hl(0, "s0") + p.p([[0, S.a], [360, S.a]], "sm d", 1.2) + p.f(f, "s1", { n: 120, w: 3 }) + p.dot(S.h, f(S.h), 1);
    },
    r: (S) => { const d = S.a + S.b * sin(S.h * rad) + S.c * cos(S.h * rad); return [[["Déviation", "Deviation"], `${nf(abs(d), 1)}° ${d < 0 ? tr(["O", "W"]) : "E"}`], [["Cap compas", "Compass heading"], `${hdg(S.h - d)}°`]]; },
    c: ["Déviation = A + B sin(cap) + C cos(cap). B se lit cap est moins ouest, C cap nord moins sud, A est la moyenne sur tous les caps. Après compensation, l'écart résiduel figure sur la carte de compensation.", "Deviation = A + B sin(hdg) + C cos(hdg). B is found from east minus west, C from north minus south, A is the average over all headings. After the swing the residual error goes on the deviation card."],
  }],
  "instruments/magnetisme/vanne-flux": [{
    t: ["Compas gyromagnétique télécommandé", "Remote indicating compass"],
    s: { m: { l: ["Mode", "Mode"], o: [["s", ["Asservi", "Slaved"]], ["f", ["Gyro libre", "Free gyro"]]], v: "s" }, e: { l: ["Écart initial du gyro", "Initial gyro error"], min: -40, max: 40, step: 5, v: 30, u: "°" } }, an: true,
    d: (S) => {
      const T = S.T % 14; const err = S.m === "s" ? S.e * Math.exp(-T / 3.4) : S.e + T * 0.8;
      const on = S.m === "s";
      const box = (x, y, w, h, l, c) => node(x, y, w, h, l, { c });
      return pipe([[100, 110], [240, 110]], { c: 2, w: 4, on }) + pipe([[240, 110], [400, 110]], { c: 2, w: 4, on }) + pipe([[400, 110], [400, 250], [365, 250]], { c: 1, w: 4, on }) + pipe([[215, 250], [190, 270]], { c: 4, w: 4 }) + pipe([[250, 230], [250, 140]], { c: 4, w: 4 }) + at(60, 110, range(3, (i) => at(0, 0, R(-5, -40, 10, 34, "t2 s2", 2, 1.6), i * 120)).join("") + C(0, 0, 7, "f0")) + X(60, 172, ["vanne de flux\n(bout d'aile)", "flux valve\n(wing tip)"], "m b") + box(240, 110, 116, 48, ["synchro", "synchro"], 0) + box(400, 110, 120, 48, ["amplificateur", "amplifier"], 0) + X(320, 92, ["écart", "error"], "m u h") + box(290, 250, 150, 50, ["gyro directionnel", "directional gyro"], 0) + X(420, 200, ["moteur de précession", "precession motor"], "c1 b h") + compass(110, 310, 92, { up: 60 + err }) + PG([[110, 214], [104, 204], [116, 204]], "f0") + X(110, 424, `${hdg(60 + err)}°`, "m b", 1.1) + R(440, 300, 150, 44, "fs s0", 4, 2) + X(478, 322, "+", "m v b", 1.3) + X(552, 322, "●", "m v b", 1.1) + L(515, 304, 515 + clamp(on ? err * 1.6 : 0, -46, 46), 340, "s1", 3) + X(515, 366, ["indicateur de synchronisation", "annunciator"], "m u");
    },
    r: (S) => { const T = S.T % 14; const e = S.m === "s" ? S.e * Math.exp(-T / 3.4) : S.e + T * 0.8; return [[["Cap magnétique réel", "Actual magnetic heading"], "060°"], [["Écart du gyro", "Gyro error"], `${nf(e, 1)}°`, abs(e) > 5 ? "no" : "ok"]]; },
    c: ["La vanne de flux donne la direction du champ, sans osciller car elle est éloignée des masses et suspendue ; le gyro donne la stabilité. En mode asservi l'écart se corrige lentement (2 à 5°/min en réalité, accéléré ici). En gyro libre, la dérive n'est plus corrigée.", "The flux valve gives the field direction away from interference; the gyro gives stability. In slaved mode the error is corrected slowly (2 to 5°/min in reality, faster here). In free gyro mode drift is no longer corrected."],
  }],

  "instruments/gyro/gyroscopes": [{
    t: ["Rigidité et précession", "Rigidity and precession"],
    s: { r: { l: ["Régime du rotor", "Rotor speed"], min: 10, max: 100, step: 5, v: 70, u: "%" }, f: { l: ["Force appliquée", "Applied force"], min: 0, max: 100, step: 5, v: 50, u: "%" } }, an: true,
    d: (S) => {
      const w = (S.f / S.r) * 26;
      const a = (S.T * w) % 360;
      const [cx, cy] = [240, 200];
      const tilt = 18 * sin(a * rad), nar = 0.25 + 0.2 * abs(cos(a * rad));
      const sp = S.T * S.r * 12;
      let s = E(cx, cy, 170, 60, "sm d", 1.6) + L(cx, 380, cx, cy, "s0", 6) + PG([[cx - 46, 400], [cx + 46, 400], [cx, 352]], "f0");
      s += `<g transform="rotate(${tilt.toFixed(2)} ${cx} ${cy})">${L(cx - 160, cy, cx + 160, cy, "s0", 5)}${E(cx, cy, 128 * nar, 128, "skin", 2.6)}${E(cx, cy, 104 * nar, 104, "sm", 1.4)}${range(6, (i) => { const q = (sp + i * 60) * rad; return L(cx, cy, cx + 104 * nar * cos(q), cy + 104 * sin(q), "s0", 2); }).join("")}${C(cx, cy, 11, "f0")}</g>`;
      s += A(cx, 28, cx, 66, 1, 5) + X(cx + 12, 40, ["force appliquée en haut", "force applied at the top"], "b c1 h");
      return s + stack(430, 110, [[["1 · on pousse ici", "1 · push here"], "c1 b", 1.05], [["2 · l'effet apparaît 90° plus loin, dans le sens de rotation", "2 · the effect appears 90° further on, in the direction of rotation"], "c2 b", 1.05], [["3 · l'axe tourne : précession", "3 · the axis turns: precession"], "b", 1.05]]) + A(cx + 60, cy + 4, cx + 150, cy + 40, 2, 5);
    },
    r: (S) => [[["Rigidité", "Rigidity"], `∝ ${nf(S.r / 100, 2)}`], [["Vitesse de précession", "Precession rate"], `${nf((S.f / S.r) * 10, 1)} °/s`]],
    c: ["Rigidité ∝ régime × masse × rayon. Taux de précession = force / rigidité : un gyro lent précesse plus, d'où l'horizon et le directionnel faux quand la pompe à vide faiblit.", "Rigidity ∝ speed × mass × radius. Precession rate = force / rigidity: a slow gyro precesses more, hence wrong attitude and heading indications when the vacuum pump weakens."],
  }, {
    t: ["Horizon, directionnel, indicateur de virage", "Attitude, heading and turn indicators"],
    s: { b: { l: ["Inclinaison", "Bank"], min: -45, max: 45, step: 1, v: 18, u: "°" }, p: { l: ["Assiette", "Pitch"], min: -15, max: 15, step: 1, v: 3, u: "°" }, v: { l: ["TAS", "TAS"], min: 70, max: 250, step: 5, v: 110, u: "kt" }, s: { l: ["Palonnier", "Rudder"], o: [["l", ["trop", "too much"]], ["c", ["conjugué", "coordinated"]], ["r", ["pas assez", "too little"]]], v: "c" } }, an: true,
    d: (S) => {
      const rate = (1091 * tan(S.b * rad)) / S.v; // deg/s
      const h = (S.T * rate) % 360;
      const ball = clamp((S.s === "c" ? 0 : S.s === "l" ? -1 : 1) * Math.sign(S.b || 0) * 20, -24, 24);
      const y = 190;
      let s = horizon(120, y, 106, S.b, S.p) + compass(330, y, 98, { up: h }) + planeTop(330, y, 82, 0, { kind: "ga" }) + PG([[330, y - 100], [324, y - 114], [336, y - 114]], "f1");
      s += C(533, y, 96, "fs s0", 2.2) + at(533, y - 10, G(L(-66, 0, 66, 0, "s0", 6) + L(0, 0, 0, -20, "s0", 5) + C(0, 0, 10, "f0")), clamp((rate / 3) * 20, -40, 40)) + [-20, 0, 20].map((a) => L(...pol(533, y - 10, 80, 90 + a), ...pol(533, y - 10, 68, 90 + a), "s0", 3) + L(...pol(533, y - 10, 80, 270 + a), ...pol(533, y - 10, 68, 270 + a), "s0", 3)).join("") + R(493, y + 46, 80, 22, "t0 s0", 11, 1.8) + L(521, y + 46, 521, y + 68, "s0", 1.6) + L(545, y + 46, 545, y + 68, "s0", 1.6) + C(533 + ball, y + 57, 9, "f0");
      return s + X(120, 326, ["horizon\n1 gyro vertical, 2 degrés", "attitude indicator\nvertical gyro"], "m") + X(330, 326, ["directionnel\naxe horizontal", "heading indicator\nhorizontal axis"], "m") + X(533, 326, ["indicateur de virage\n+ bille", "turn coordinator\n+ ball"], "m") + (S.s !== "c" && S.b ? X(320, 412, [S.s === "l" ? "dérapage extérieur : la bille est à l'extérieur du virage" : "glissade intérieure : la bille est à l'intérieur du virage", S.s === "l" ? "skid: the ball is on the outside of the turn" : "slip: the ball is on the inside of the turn"], "m b c1") : "");
    },
    r: (S) => { const r = (1091 * tan(S.b * rad)) / S.v; return [[["Taux de virage", "Rate of turn"], `${nf(abs(r), 1)} °/s`, abs(abs(r) - 3) < 0.25 ? "ok" : ""], [["Taux 1", "Rate one"], "3 °/s"], [["Inclinaison pour le taux 1", "Bank for rate one"], `${nf(Math.atan((3 * S.v) / 1091) / rad)}° (${tr(["règle", "rule"])} : ${nf(S.v / 10 + 7)}°)`]]; },
    c: ["Cessna 172 : horizon et directionnel entraînés par dépression (pompe à vide), indicateur de virage électrique, pour ne pas tout perdre sur une seule panne. Le directionnel se recale sur le compas toutes les 10 à 15 minutes.", "Cessna 172: attitude and heading indicators driven by vacuum, turn coordinator electric, so that no single failure removes everything. Reset the heading indicator to the compass every 10 to 15 minutes."],
  }],
  "instruments/gyro/irs": [{
    t: ["De l'accélération à la position", "From acceleration to position"],
    s: { a: { l: ["Accélération", "Acceleration"], min: -1.5, max: 1.5, step: 0.1, v: 0.6, u: "m/s²" }, b: { l: ["Biais de l'accéléromètre", "Accelerometer bias"], min: 0, max: 0.2, step: 0.01, v: 0.05, u: "m/s²" }, t: { l: ["Durée", "Time"], min: 5, max: 60, step: 1, v: 40, u: "s" } },
    d: (S) => {
      const nice = (v) => { const e = 10 ** Math.floor(Math.log10(v)); return [1, 2, 5, 10].find((q) => q * e >= v) * e; };
      const mk = (y, lab, f, g, hi, un, c) => { const p = plot({ x: [0, 60], y: [hi < 2 ? -hi : -hi, hi], xt: 15, yt: hi, box: [70, y, 360, 92], yf: (v) => nf(v, hi < 5 ? 1 : 0) }); return p.ax + p.hl(0, "sm") + p.p(range(41, (i) => [(i / 40) * S.t, clamp(g((i / 40) * S.t), -hi, hi)]), "s1 d", 2) + p.p(range(41, (i) => [(i / 40) * S.t, clamp(f((i / 40) * S.t), -hi, hi)]), `s${c}`, 3) + X(446, y + 40, lab, "b") + X(446, y + 40 + fs(1.5), un, "u"); };
      return mk(24, ["accélération mesurée", "measured acceleration"], () => S.a, () => S.a + S.b, 2, "m/s²", 0) + mk(160, ["∫ → vitesse", "∫ → speed"], (t) => S.a * t, (t) => (S.a + S.b) * t, nice(max(10, (abs(S.a) + S.b) * 60)), "m/s", 2) + mk(296, ["∫∫ → distance", "∫∫ → distance"], (t) => 0.5 * S.a * t * t, (t) => 0.5 * (S.a + S.b) * t * t, nice(max(100, (abs(S.a) + S.b) * 1800)), "m", 4);
    },
    r: (S) => [[["Vitesse", "Speed"], `${nf(S.a * S.t, 1)} m/s`], [["Distance", "Distance"], `${nf(0.5 * S.a * S.t ** 2)} m`], [["Erreur de position due au biais", "Position error from bias"], `${nf(0.5 * S.b * S.t ** 2)} m`, S.b ? "no" : "ok"]],
    c: ["Pointillé : avec biais. Sur Terre l'erreur est bornée par l'oscillation de Schuler (84,4 min), seule la dérive des gyros fait croître l'erreur, environ 1 NM/h. Alignement : recherche de la verticale puis du nord (gyrocompas), plus long aux hautes latitudes, avion immobile.", "Dashed: with bias. On Earth the error is bounded by the Schuler oscillation (84.4 min); only gyro drift makes it grow, about 1 NM/h. Alignment: levelling, then gyrocompassing to find north, longer at high latitudes, aircraft stationary."],
  }, {
    t: ["Gyrolaser : l'effet Sagnac", "Ring laser gyro: the Sagnac effect"],
    s: { w: { l: ["Vitesse de rotation", "Rotation rate"], min: -30, max: 30, step: 1, v: 12, u: "°/s" } }, an: true,
    d: (S) => {
      const [cx, cy, r] = [220, 215, 150];
      const V = [0, 120, 240].map((a) => pol(cx, cy, r, a));
      const on = (q) => { const u = ((q % 3) + 3) % 3; const i = Math.floor(u), f = u - i; const a = V[i], b = V[(i + 1) % 3]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; };
      const rot = S.T * S.w;
      return `<g transform="rotate(${rot.toFixed(1)} ${cx} ${cy})">${PG(V.map((v) => [cx + (v[0] - cx) * 1.22, cy + (v[1] - cy) * 1.22]), "t0 s0", 2)}${PG(V, "sm", 10)}${PG(V, "sp", 6)}${V.map((v) => C(...v, 13, "fs s0", 2)).join("")}${range(8, (i) => C(...on(S.T * 0.8 + (i * 3) / 8), 4, "f1")).join("")}${range(8, (i) => C(...on(-S.T * 0.8 + (i * 3) / 8), 4, "f2")).join("")}</g>` + AR(cx, cy, 206, -20, S.w >= 0 ? 20 : -60, 0, S.w ? 3 : 0.01) + R(450, 120, 160, 110, "fs s0", 4, 2) + range(9, (i) => { const x = 450 + ((((i * 20 + S.T * S.w * 2.4) % 180) + 180) % 180) - 10; return x > 450 && x < 600 ? R(x, 122, min(10, 610 - x), 106, "t1") : ""; }).join("") + R(450, 120, 160, 110, "s0", 4, 2) + X(530, 104, ["franges d'interférence", "interference fringes"], "m b") + X(530, 256, [S.w ? "les franges défilent" : "franges immobiles", S.w ? "fringes moving" : "fringes still"], "m") + X(530, 256 + fs(1.4), [S.w > 0 ? "→ rotation à droite" : S.w < 0 ? "← rotation à gauche" : "", S.w > 0 ? "→ rotating right" : S.w < 0 ? "← rotating left" : ""], "m b c1");
    },
    c: ["Deux faisceaux laser parcourent le même circuit en sens opposés. Si le bloc tourne, un trajet s'allonge et l'autre raccourcit : la différence de fréquence mesure la vitesse angulaire. Aucune pièce tournante ; une vibration (dither) évite le verrouillage à faible vitesse.", "Two laser beams travel the same path in opposite directions. If the block rotates, one path lengthens and the other shortens: the frequency difference measures the angular rate. No spinning part; dithering avoids lock-in at low rates."],
  }],

  "instruments/automatismes/pilote-auto": [{
    t: ["Boucle interne, boucle externe", "Inner loop, outer loop"],
    s: { g: { l: ["Gain de la loi d'altitude", "Altitude law gain"], min: 0.2, max: 3, step: 0.1, v: 1.6, f: (v) => `× ${nf(v, 1)}` }, d: { l: ["Amortissement (retour du vario)", "Damping (vertical speed feedback)"], min: 0, max: 2, step: 0.1, v: 1, f: (v) => `× ${nf(v, 1)}` } },
    d: (S) => {
      const p = plot({ x: [0, 60], y: [0, 1600], xt: 10, yt: 500, box: [58, 210, 560, 190], xl: ["secondes", "seconds"], yl: ["altitude (ft) après une consigne de + 1 000 ft", "altitude (ft) after a + 1,000 ft demand"] });
      let h = 0, v = 0, th = 0; const o = [[0, 0]];
      for (let i = 1; i <= 600; i++) { const cmd = clamp(0.012 * S.g * (1000 - h) - 0.05 * S.d * v, -10, 10); th += (cmd - th) * 0.1 / 1.4; v += (th * 5.2 - v) * 0.1 / 1.6; h += v * 0.1; if (i % 4 === 0) o.push([i / 10, clamp(h, 0, 1600)]); }
      const Y = 78;
      const nd = (x, w, t, c, s) => node(x, Y, w, 52, t, { c, sub: s });
      return pipe([[60, Y], [590, Y]], { w: 3, c: 0 }) + pipe([[590, Y], [590, 150], [330, 150], [330, Y + 26]], { w: 3, c: 2 }) + pipe([[590, 150], [590, 172], [150, 172], [150, Y + 26]], { w: 3, c: 1 }) + nd(150, 124, ["loi de guidage", "guidance law"], 1, ["boucle externe", "outer loop"]) + nd(330, 124, ["loi de pilotage", "control law"], 2, ["boucle interne", "inner loop"]) + nd(490, 96, ["gouverne", "control"], 0, ["servo", "servo"]) + X(20, Y - 34, ["consigne : ALT", "demand: ALT"], "b") + X(420, 144, ["assiette, taux", "attitude, rate"], "m c2 h") + X(560, 166, ["altitude", "altitude"], "e c1 h") + plane(600, Y - 4, 60) + p.ax + p.hl(1000, "s4 d") + p.p(o, "s1", 3);
    },
    n: (S) => (S.g / (S.d + 0.35) > 2 ? ["Trop de gain, pas assez d'amortissement : dépassement puis oscillation autour de l'altitude.", "Too much gain, too little damping: overshoot, then oscillation about the altitude."] : S.g < 0.5 ? ["Gain faible : la capture est lente.", "Low gain: slow capture."] : ["Capture franche, sans oscillation notable.", "Clean capture without significant oscillation."]),
    c: ["La boucle interne stabilise l'assiette, la boucle externe guide la trajectoire (cap, altitude, axe LOC). Le directeur de vol affiche la même commande au pilote. Modèle simplifié.", "The inner loop stabilises attitude, the outer loop guides the path (heading, altitude, LOC). The flight director shows the same command to the pilot. Simplified model."],
  }],
  "instruments/automatismes/autoland": [{
    t: ["Séquence d'atterrissage automatique", "Automatic landing sequence"],
    i: [["LOC / GS", ["Axe et plan capturés, deux ou trois canaux en service.", "Localizer and glide captured, two or three channels engaged."]], ["LAND · 400 ft", ["Le mode d'atterrissage se verrouille ; annonce LAND 2 ou LAND 3 selon la redondance.", "The landing mode locks; LAND 2 or LAND 3 is announced according to redundancy."]], ["ALIGN · 150 ft", ["Décrabage : le palonnier aligne le fuselage sur l'axe.", "De-crab: rudder aligns the fuselage with the runway."]], ["FLARE · 50 ft", ["L'arrondi suit la hauteur radioaltimètre ; l'automanette réduit (RETARD) vers 30 ft.", "The flare follows radio height; the autothrottle retards at about 30 ft."]], ["ROLL OUT", ["Guidage au sol sur le LOC, freinage automatique.", "Ground guidance on the LOC, automatic braking."]]],
    st: true,
    d: (S) => {
      const gy = 350; const xs = [90, 230, 350, 450, 570], hs = [230, 150, 82, 26, 0];
      const pathP = [[20, gy - 262], [90, gy - 230], [230, gy - 150], [350, gy - 82], [430, gy - 36], [470, gy - 14], [505, gy - 5], [530, gy]];
      return sky() + ground(gy) + R(440, gy - 3, 200, 7, "f0") + SP(pathP, "s4", 2.6) + L(530, gy, 640, gy, "s4", 3) + xs.map((x, i) => L(x, gy - hs[i], x, gy + 16, i === S.k ? "s1" : "sg", i === S.k ? 2 : 1) + X(x, gy + 34, ["", "400 ft", "150 ft", "50 ft", "0"][i], `m ${i === S.k ? "b c1" : "u"}`)).join("") + plane(xs[S.k], gy - hs[S.k] - 12, 104, [3, 3, 2, -3, 0][S.k], { gear: true }) + R(20, 20, 250, 44, "f0", 4) + X(145, 43, ["LOC · G/S", "LAND", "LAND · ALIGN", "FLARE", "ROLL OUT"][S.k], "m v w b", 1.2);
    },
    c: ["Fail-passive : une panne débranche sans déviation notable, le pilote reprend. Fail-operational : une panne sous la hauteur d'alerte n'interrompt pas l'atterrissage.", "Fail-passive: a failure disconnects without significant deviation, the pilot takes over. Fail-operational: a failure below alert height does not interrupt the landing."],
  }],
  "instruments/automatismes/compensateurs": [{
    t: ["Amortisseur de lacet : le roulis hollandais", "Yaw damper: Dutch roll"],
    s: { y: { l: ["Amortisseur de lacet", "Yaw damper"], b: true, v: false } }, an: true,
    d: (S) => {
      const T = S.T % 16; const z = S.y ? 0.55 : 0.045; const w = 1.5;
      const f = (t, ph = 0) => Math.exp(-z * t) * sin(w * t + ph);
      const p = plot({ x: [0, 16], y: [-1.1, 1.1], xt: 4, yt: 1, box: [58, 270, 560, 120], xl: ["secondes", "seconds"], yf: () => "" });
      return planeBack(180, 130, 230, 18 * f(T), {}) + planeTop(480, 130, 150, 14 * f(T, -1.6)) + L(480, 24, 480, 236, "sm d", 1.2) + X(180, 40, ["roulis", "roll"], "m b c1") + X(560, 40, ["lacet", "yaw"], "m b c2") + p.ax + p.hl(0, "sm") + p.p(range(120, (i) => (i * 16) / 119).filter((t) => t <= T).map((t) => [t, f(t)]), "s1", 2.8) + p.p(range(120, (i) => (i * 16) / 119).filter((t) => t <= T).map((t) => [t, f(t, -1.6)]), "s2", 2.8);
    },
    n: (S) => (S.y ? ["L'amortisseur braque la direction contre la vitesse de lacet : l'oscillation disparaît en un ou deux cycles.", "The yaw damper moves the rudder against the yaw rate: the oscillation dies out in one or two cycles."] : ["Sans amortisseur : roulis et lacet couplés, déphasés, lents à s'éteindre. Typique des ailes en flèche à haute altitude.", "Without the damper: coupled roll and yaw, out of phase, slow to die out. Typical of swept wings at high altitude."]),
  }, {
    t: ["Compensateur et effort au manche", "Trim and stick force"],
    s: { v: { l: ["Vitesse", "Speed"], min: 60, max: 130, step: 1, v: 110, u: "kt" }, t: { l: ["Vitesse compensée", "Trimmed speed"], min: 60, max: 130, step: 1, v: 90, u: "kt" } },
    d: (S) => {
      const F = (S.t ** 2 - S.v ** 2) / 700; // kg, + = pull
      const p = plot({ x: [60, 130], y: [-14, 14], xt: 10, yt: 5, box: [330, 60, 290, 290], xl: ["vitesse (kt)", "speed (kt)"], yl: ["effort (daN, + : tirer)", "force (daN, + : pull)"] });
      const a = clamp(F * 1.4, -14, 14), tb = (S.t - 95) * 0.5;
      const x = 60, y = 190;
      return foil(x, y, 150, 0, { sym: true, t: 0.11 }).replace(/$/, "") + at(x + 150, y, G(P("M0-8L78-2V2L0 8Z", "skin", 1.8) + at(78, 0, P("M0-3L26 0L0 3Z", "f1"), -tb)), -a) + X(60, 130, ["plan fixe", "stabiliser"], "b") + X(200, 260, ["gouverne", "elevator"], "b") + X(236, 130, ["tab", "tab"], "b c1") + p.ax + p.hl(0, "s0") + p.f((v) => clamp((S.t ** 2 - v ** 2) / 700, -14, 14), "s1", { w: 3 }) + p.dot(S.v, clamp(F, -14, 14), 1) + p.dot(S.t, 0, 4, ["compensé", "trimmed"]);
    },
    r: (S) => { const F = (S.t ** 2 - S.v ** 2) / 700; return [[["Effort", "Force"], `${nf(abs(F), 1)} daN ${F > 0.05 ? tr(["à tirer", "pull"]) : F < -0.05 ? tr(["à pousser", "push"]) : ""}`, abs(F) < 0.4 ? "ok" : ""]]; },
    c: ["Le tab, braqué à l'opposé, tient la gouverne à la place du pilote. Sur A350 le compensateur automatique déplace le plan fixe entier (THS) ; sur Cessna 172 le tab est commandé par une molette. Efforts indicatifs.", "The tab, deflected the opposite way, holds the elevator for the pilot. On the A350 auto-trim moves the whole stabiliser (THS); on the Cessna 172 a wheel moves the tab. Indicative forces."],
  }],

  "instruments/systemes/efis": [{
    t: ["Lire un PFD", "Reading a PFD"],
    i: [[["Attitude", "Attitude"], ["Horizon central : assiette et inclinaison, maquette fixe, échelle de roulis en haut.", "Centre horizon: pitch and bank, fixed aircraft symbol, roll scale at the top."]], [["Vitesse", "Speed"], ["Bande à gauche : vitesse actuelle au centre, tendance à 10 s, VLS et limites basses en bas, VMO en haut.", "Left tape: current speed in the centre, 10 s trend, VLS and low limits at the bottom, VMO at the top."]], [["Altitude et vario", "Altitude and vertical speed"], ["Bande à droite : altitude, consigne, calage dessous, vario à l'extrême droite.", "Right tape: altitude, target, setting below, vertical speed on the far right."]], [["Cap", "Heading"], ["Bande du bas : cap actuel, route sol (losange), cap sélecté.", "Bottom tape: heading, ground track (diamond), selected heading."]], [["FMA", "FMA"], ["En haut : modes engagés (poussée, vertical, latéral), capacité d'approche, état AP/FD/A-THR. Toute modification est encadrée et doit être annoncée.", "At the top: engaged modes (thrust, vertical, lateral), approach capability, AP/FD/A-THR status. Any change is boxed and must be called out."]]],
    s: { b: { l: ["Inclinaison", "Bank"], min: -30, max: 30, step: 1, v: 8, u: "°" }, p: { l: ["Assiette", "Pitch"], min: -10, max: 15, step: 1, v: 4, u: "°" }, v: { l: ["Vitesse", "Speed"], min: 140, max: 330, step: 1, v: 250, u: "kt" }, h: { l: ["Altitude", "Altitude"], min: 1000, max: 12000, step: 20, v: 6200, u: "ft" } },
    d: (S) => {
      const k = S.k, hi = (i, x, y, w, h) => (k === i ? R(x, y, w, h, "s1", 4, 3) : hit("k", i, R(x, y, w, h, "ghost", 4, 0.01)));
      const [cx, cy] = [320, 220], dy = S.p * 6;
      let s = R(60, 14, 520, 412, "f0", 10);
      s += `<clipPath id="pf"><rect x="205" y="90" width="230" height="256" rx="14"/></clipPath><g clip-path="url(#pf)"><g transform="rotate(${-S.b} ${cx} ${cy})">${R(0, cy - 500 + dy, 640, 500, "", 0).replace("/>", ' style="fill:#4f8fea"/>')}${R(0, cy + dy, 640, 500, "", 0).replace("/>", ' style="fill:#8a5a2b"/>')}${L(0, cy + dy, 640, cy + dy, "sw", 2)}${[-10, 10, 20].map((p) => L(cx - 34, cy + dy - p * 6, cx + 34, cy + dy - p * 6, "sw", 1.8) + X(cx - 50, cy + dy - p * 6, abs(p), "m v w", 0.85)).join("")}</g></g>` + L(cx - 88, cy, cx - 40, cy, "s0", 9) + L(cx - 86, cy, cx - 42, cy, "s3", 5) + L(cx + 40, cy, cx + 88, cy, "s0", 9) + L(cx + 42, cy, cx + 86, cy, "s3", 5) + R(cx - 4, cy - 4, 8, 8, "f3") + PG([pol(cx, cy, 120, 0), pol(cx, cy, 108, -4), pol(cx, cy, 108, 4)], "f3");
      const tape = (x, w, v, stp, px, lab) => `<clipPath id="tp${x}"><rect x="${x}" y="90" width="${w}" height="256"/></clipPath>` + R(x, 90, w, 256, "", 0).replace("/>", ' style="fill:#3a4149"/>') + `<g clip-path="url(#tp${x})">${range(13, (i) => { const q = (Math.floor(v / stp) - 6 + i) * stp; const y = cy - ((q - v) / stp) * px; return q < 0 ? "" : L(x + (lab ? 0 : w), y, x + (lab ? 8 : w - 8), y, "sw", 1.6) + (((q / stp) % 2) ? "" : X(x + w / 2, y, lab ? q / 100 : q, "m v w", 0.92)); }).join("")}</g>`;
      s += tape(100, 74, S.v, 10, 26, 0) + tape(462, 66, S.h, 100, 26, 1) + R(98, cy - 14, 78, 28, "f0 sw", 2, 1.6) + X(137, cy + 1, nf(S.v), "m v w b", 1.1) + R(460, cy - 14, 76, 28, "f0 sw", 2, 1.6) + X(498, cy + 1, `${S.h}`, "m v w b", 1.05) + R(544, 130, 16, 180, "", 0).replace("/>", ' style="fill:#3a4149"/>') + L(552, cy, 552 + 0, cy - S.p * 5, "s4", 5) + R(205, 366, 230, 36, "", 0).replace("/>", ' style="fill:#3a4149"/>') + range(7, (i) => L(220 + i * 33, 366, 220 + i * 33, 376, "sw", 1.6) + X(220 + i * 33, 390, 5 + i, "m v w", 0.9)).join("") + L(cx, 360, cx, 384, "s3", 4);
      s += ["THR CLB", "CLB", "NAV", "", "AP1"].map((t, i) => X(110 + i * 100, 46, t, "m v b", 0.95).replace("<text", '<text style="fill:#6fcb9f"')).join("") + X(498, 368, "QNH 1013", "m v", 0.82).replace("<text", '<text style="fill:#8ab6f5"');
      return s + hi(0, 201, 86, 238, 264) + hi(1, 94, 86, 86, 264) + hi(2, 456, 86, 110, 264) + hi(3, 201, 360, 238, 46) + hi(4, 70, 24, 500, 44);
    },
  }],
  "instruments/systemes/fms": [{
    t: ["Le profil vertical calculé par le FMS", "The vertical profile computed by the FMS"],
    s: { ci: { l: ["Cost index", "Cost index"], min: 0, max: 200, step: 5, v: 40 }, m: { l: ["Masse au décollage", "Take-off mass"], min: 180, max: 280, step: 5, v: 250, u: "t" }, w: { l: ["Vent en croisière", "Cruise wind"], min: -80, max: 80, step: 5, v: 20, f: (v) => `${v > 0 ? "+" : ""}${v} kt` } },
    d: (S) => {
      const mach = 0.82 + min(0.05, S.ci * 0.00035);
      const opt = 430 - (S.m - 180) * 0.75;
      const f1 = Math.floor((opt - 10) / 20) * 20 + 10;
      const lv = clamp(f1, 290, 410), l2 = min(410, lv + 20);
      const p = plot({ x: [0, 3000], y: [0, 450], xt: 500, yt: 100, xl: "NM", yl: "FL" });
      const toc = 90 + (S.m - 180) * 0.6, tod = 3000 - lv * 0.34 - S.ci * -0.02;
      return p.ax + p.p([[0, opt], [3000, min(430, opt + 45)]], "s3 d", 2) + X(p.X(2960), p.Y(min(430, opt + 45)) - 8, ["altitude optimale", "optimum altitude"], "e c3 b h") + p.p([[0, 0], [toc, lv], [1500, lv], [1560, l2], [tod, l2], [2985, 0]], "s1", 3.4) + p.dot(toc, lv, 1, "T/C") + p.dot(1500, lv, 1, "S/C", "e") + p.dot(tod, l2, 1, "T/D", "e") + plane(p.X(800), p.Y(lv) - 14, 60) + X(p.X(1500), p.Y(150), `ECON M ${nf(mach, 3)}`, "m b", 1.2) + X(p.X(1500), p.Y(150) + fs(1.6), S.ci < 10 ? ["CI 0 : consommation minimale (max range)", "CI 0: minimum fuel (max range)"] : S.ci > 150 ? ["CI élevé : temps minimal", "high CI: minimum time"] : ["compromis coût du temps / coût du carburant", "trade-off between time cost and fuel cost"], "m u");
    },
    r: (S) => { const m = 0.82 + min(0.05, S.ci * 0.00035); const gs = m * 573 + S.w; return [["Mach ECON", nf(m, 3)], [["Vitesse sol", "Ground speed"], `${nf(gs)} kt`], [["Temps pour 3 000 NM", "Time for 3,000 NM"], `${Math.floor(3000 / gs)} h ${two(((3000 / gs) % 1) * 60)}`]]; },
    c: ["Cost index = coût du temps / coût du carburant. Le FMS place T/C, montées par paliers et T/D à partir de la masse, du vent et du plan de vol. Valeurs indicatives.", "Cost index = cost of time / cost of fuel. The FMS places T/C, step climbs and T/D from mass, wind and flight plan. Indicative values."],
  }],
  "instruments/systemes/communications": [{
    t: ["Quel moyen, à quelle distance", "Which system, at what range"],
    s: { d: { l: ["Distance de la station", "Distance from the station"], min: 0, max: 3000, step: 50, v: 1200, u: "NM" }, h: { l: ["Niveau", "Level"], min: 50, max: 410, step: 10, v: 370, f: (v) => `FL${v}` }, l: { l: ["Latitude", "Latitude"], min: 0, max: 90, step: 5, v: 55, u: "°" } },
    d: (S) => {
      const v = 1.23 * sqrt(S.h * 100);
      const rows = [["VHF voix, VDL", "VHF voice, VDL", S.d <= v, `≤ ${nf(v)} NM`], ["HF voix, HFDL", "HF voice, HFDL", S.d > 100, ["ionosphère, qualité variable", "ionosphere, variable quality"]], ["SATCOM géostationnaire", "Geostationary SATCOM", S.l < 80, ["jusqu'à environ 80° de latitude", "up to about 80° latitude"]], ["SATCOM orbite basse", "Low-orbit SATCOM", true, ["couverture mondiale, pôles compris", "worldwide, poles included"]]];
      return rows.map(([f, e, ok, n], i) => { const y = 40 + i * 92; return R(20, y, 600, 70, ok ? "t4 s4" : "t0 sm", 6, 1.8) + lamp(50, y + 35, ok, 4) + X(76, y + 30, [f, e], "b", 1.15) + X(76, y + 30 + fs(1.35), n, "u") + X(604, y + 40, ok ? ["utilisable", "usable"] : ["indisponible", "unavailable"], `e b ${ok ? "c4" : "u"}`, 1.05); }).join("");
    },
    c: ["VHF : portée optique. HF : océans et pôles, SELCAL pour ne pas veiller en permanence. CPDLC et ADS-C passent par VDL, SATCOM ou HFDL ; ACARS sert aux messages de compagnie.", "VHF: line of sight. HF: oceans and poles, with SELCAL to avoid a continuous listening watch. CPDLC and ADS-C use VDL, SATCOM or HFDL; ACARS carries company messages."],
  }],
  "instruments/systemes/alertes": [{
    t: ["Avertisseur de décrochage et radioaltimètre", "Stall warning and radio altimeter"],
    s: { a: { l: ["Incidence", "Angle of attack"], min: 0, max: 20, step: 0.5, v: 10, u: "°" }, h: { l: ["Hauteur", "Height"], min: 0, max: 2500, step: 10, v: 400, u: "ft" } }, an: true,
    d: (S) => {
      const warn = S.a >= 14;
      const gy = 400, y = 380 - S.h * 0.06 - 8;
      const q = (S.T * 1.2) % 2;
      return stack(20, 30, [[["palette ou girouette d'incidence", "vane or angle-of-attack sensor"], "b"]], 290) + foil(70, 130, 220, S.a, { t: 0.13 }) + range(4, (i) => A(4, 100 + i * 18, 52, 102 + i * 18 - S.a * 0.3, 2, 2)).join("") + at(72, 134, L(0, 0, -20, warn ? -11 : 9, "s1", 5) + C(0, 0, 5, "f0")) + node(170, 270, 200, 54, warn ? ["alarme : vibreur, klaxon", "warning: shaker, horn"] : ["silencieux", "silent"], { c: warn ? 1 : 4 }) + X(170, 320, ["vers 5 à 10 kt au-dessus du décrochage", "about 5 to 10 kt above the stall"], "m u") + L(330, 20, 330, 420, "sg", 1.4) + ground(gy).replace('x="0"', 'x="340"').replace('width="640"', 'width="300"').replace('x1="0"', 'x1="340"') + plane(480, y, 120, 0, { gear: true }) + L(476, y + 14, 476, gy, "s2", 2) + C(476, q < 1 ? lerp(y + 14, gy, q) : lerp(gy, y + 14, q - 1), 5, "f2") + stack(350, 30, [[["radioaltimètre FMCW, 4,2 à 4,4 GHz", "FMCW radio altimeter, 4.2 to 4.4 GHz"], "b"]], 280) + X(560, 150, `${nf(S.h < 100 ? Math.round(S.h / 10) * 10 : S.h)}`, `m b ${S.h < 400 ? "c3" : "c4"}`, 2) + X(560, 176, "ft RA", "m u");
    },
    n: (S) => (S.h <= 50 ? ["Annonces automatiques : 50, 40, 30, 20, 10, puis RETARD.", "Automatic call-outs: 50, 40, 30, 20, 10, then RETARD."] : ["La hauteur affichée est celle des roues au-dessus du sol survolé, de 0 à 2 500 ft.", "The displayed height is that of the wheels above the terrain below, from 0 to 2,500 ft."]),
  }],
  "instruments/systemes/taws": [{
    t: ["Les modes du GPWS", "GPWS modes"],
    i: [["1", ["Taux de descente excessif : « SINK RATE », puis « PULL UP ».", "Excessive descent rate: \"SINK RATE\", then \"PULL UP\"."]], ["2", ["Rapprochement excessif du relief : « TERRAIN TERRAIN », « PULL UP ».", "Excessive terrain closure rate: \"TERRAIN TERRAIN\", \"PULL UP\"."]], ["3", ["Perte d'altitude après décollage ou remise des gaz : « DON'T SINK ».", "Altitude loss after take-off or go-around: \"DON'T SINK\"."]], ["4", ["Marge insuffisante hors configuration d'atterrissage : « TOO LOW GEAR », « TOO LOW FLAPS ».", "Insufficient clearance when not in landing configuration: \"TOO LOW GEAR\", \"TOO LOW FLAPS\"."]], ["5", ["Descente sous le plan de descente ILS : « GLIDE SLOPE ».", "Below the ILS glide slope: \"GLIDE SLOPE\"."]], [["FLTA", "FLTA"], ["TAWS : anticipation avec base de données de terrain et position GPS : « TERRAIN AHEAD », jusqu'à 60 s avant.", "TAWS: look-ahead using a terrain database and GPS position: \"TERRAIN AHEAD\", up to 60 s before."]]],
    an: true,
    d: (S) => {
      const k = S.k, gy = 380, u = (S.T * 0.12) % 1;
      const terr = { 0: "M0 380H640V440H0Z", 1: "M0 380L240 372L400 250L520 130L580 150L640 120V440H0Z", 2: "M0 380H640V440H0Z", 3: "M0 380L300 372L460 356L640 350V440H0Z", 4: "M0 380H640V440H0Z", 5: "M0 380L280 370L420 210L500 120L560 170L640 90V440H0Z" }[k];
      const pth = [[[40, 60], [560, 360]], [[30, 170], [420, 170]], [[40, 370], [220, 250], [380, 250], [560, 330]], [[40, 200], [520, 330]], [[40, 170], [560, 370]], [[30, 200], [330, 200]]][k];
      const n = pth.length - 1, q = u * n, i = min(n - 1, Math.floor(q)), f = q - i;
      const p = [lerp(pth[i][0], pth[i + 1][0], f), lerp(pth[i][1], pth[i + 1][1], f)];
      const rot = atan2(pth[i + 1][1] - pth[i][1], pth[i + 1][0] - pth[i][0]) / rad;
      const al = u > 0.55;
      let s = sky() + P(terr, "gnd s0", 1.8);
      if (k === 4) s += L(40, 110, 560, 372, "s4 d", 2) + X(60, 100, ["plan ILS", "ILS glide path"], "c4 h") + R(540, gy - 3, 100, 7, "f0");
      if (k === 5) s += PG([[p[0] + 20, p[1]], [p[0] + 260, p[1] - 50], [p[0] + 260, p[1] + 70]], al ? "t1 s1" : "t3 s3", 1.4);
      s += PL(pth, "sm d", 1.4) + plane(p[0], p[1] - 6, 92, rot, { gear: k === 4 });
      return s + (al ? R(20, 20, 300, 50, "f1", 4) + X(170, 46, [["SINK RATE", "PULL UP"], ["TERRAIN", "PULL UP"], ["DON'T SINK", "DON'T SINK"], ["TOO LOW GEAR", "TOO LOW GEAR"], ["GLIDE SLOPE", "GLIDE SLOPE"], ["TERRAIN AHEAD", "PULL UP"]][k][u > 0.78 ? 1 : 0], "m v w b", 1.4) : "");
    },
    c: ["GPWS : radioaltimètre, vario, train, volets, écart glide. Sur alarme « PULL UP » : manœuvre immédiate, montée maximale, sans attendre de voir le sol.", "GPWS inputs: radio altimeter, vertical speed, gear, flaps, glide deviation. On a \"PULL UP\" warning: immediate maximum-performance climb, without waiting to see the ground."],
  }],
  "instruments/systemes/tcas": [{
    t: ["TA, RA et temps au rapprochement", "TA, RA and time to closest approach"],
    s: { d: { l: ["Distance", "Range"], min: 1, max: 14, step: 0.2, v: 7, u: "NM" }, v: { l: ["Vitesse de rapprochement", "Closure rate"], min: 200, max: 1000, step: 20, v: 800, u: "kt" }, h: { l: ["Écart d'altitude", "Relative altitude"], min: -1200, max: 1200, step: 100, v: 300, u: "ft" } }, an: true,
    d: (S) => {
      const tau = (S.d / S.v) * 3600;
      const st = abs(S.h) < 850 && tau < 30 ? 2 : abs(S.h) < 1200 && tau < 45 ? 1 : 0;
      const [cx, cy] = [170, 300], k = 18;
      let s = R(20, 20, 300, 400, "f0", 10) + [5, 10, 15].map((r) => arc(cx, cy, r * k, -90, 90, "sw", 1).replace('opacity', 'x')).join("") + PG([[cx, cy - 12], [cx - 7, cy + 10], [cx + 7, cy + 10]], "f3");
      const ty = cy - S.d * k, col = ["#eceff2", "#e3b35a", "#f0503c"][st];
      s += `<g style="fill:${col};stroke:${col}">${st === 0 ? `<path d="M${cx} ${ty - 11}L${cx + 9} ${ty}L${cx} ${ty + 11}L${cx - 9} ${ty}Z" fill-opacity=".9"/>` : st === 1 ? `<circle cx="${cx}" cy="${ty}" r="10"/>` : `<rect x="${cx - 10}" y="${ty - 10}" width="20" height="20"/>`}</g>` + X(cx + 18, ty + (S.h >= 0 ? -2 : 14), `${S.h >= 0 ? "+" : "−"}${two(abs(S.h) / 100)}`, "b").replace("<text", `<text style="fill:${col}"`);
      // vertical situation
      const y0 = 220;
      s += plane(400, y0, 74) + plane(400 + S.d * 14, y0 - S.h * 0.11, 74, 0, { flip: true }) + L(340, y0 - 93, 630, y0 - 93, "s3 d", 1.2) + L(340, y0 + 93, 630, y0 + 93, "s3 d", 1.2) + X(630, y0 - 99, "± 850 ft", "e c3 h");
      if (st === 2) { const up = S.h <= 0; s += A(400, y0 + (up ? -16 : 16), 450, y0 + (up ? -80 : 80), 4, 6); }
      return s + X(484, 48, [["aucun conflit", "TRAFFIC TRAFFIC", S.h <= 0 ? "CLIMB CLIMB" : "DESCEND DESCEND"][st], ["no threat", "TRAFFIC TRAFFIC", S.h <= 0 ? "CLIMB CLIMB" : "DESCEND DESCEND"][st]], `m b ${["c4", "c3", "c1"][st]}`, 1.3);
    },
    r: (S) => { const tau = (S.d / S.v) * 3600; const st = abs(S.h) < 850 && tau < 30 ? 2 : abs(S.h) < 1200 && tau < 45 ? 1 : 0; return [["τ = d / v", `${nf(tau)} s`, tau < 30 ? "no" : tau < 45 ? "wa" : "ok"], [["Alerte", "Advisory"], [["aucune", "none"], "TA", "RA"][st], ["ok", "wa", "no"][st]]]; },
    c: ["TA : préparer, chercher visuellement, ne pas manœuvrer. RA : suivre immédiatement, même contre l'ATC, puis annoncer « TCAS RA ». RA coordonnées entre deux avions équipés en mode S. Seuils simplifiés, ils varient avec l'altitude ; pas de RA « descend » sous environ 1 100 ft.", "TA: prepare, look out, do not manoeuvre. RA: follow at once, even against ATC, then report \"TCAS RA\". RAs are coordinated between two Mode S equipped aircraft. Simplified thresholds, they vary with altitude; no \"descend\" RA below about 1,100 ft."],
  }],
  "instruments/systemes/enregistreurs": [{
    t: ["Conversion analogique-numérique", "Analogue-to-digital conversion"],
    s: { b: { l: ["Nombre de bits", "Number of bits"], min: 1, max: 8, step: 1, v: 3 }, f: { l: ["Échantillons par seconde", "Samples per second"], min: 4, max: 40, step: 1, v: 16 } },
    d: (S) => {
      const p = plot({ x: [0, 2], y: [0, 1], xt: 0.5, yt: 0.25, xl: ["secondes", "seconds"], yl: ["signal", "signal"], xf: (v) => nf(v, 1), yf: (v) => nf(v, 2) });
      const f = (t) => 0.5 + 0.32 * sin(t * 5) + 0.12 * sin(t * 13);
      const n = 2 ** S.b - 1; const o = [];
      for (let i = 0; i <= S.f * 2; i++) { const t = i / S.f, q = Math.round(f(t) * n) / n; o.push([t, q], [min(2, t + 1 / S.f), q]); }
      return p.ax + (S.b < 5 ? range(n + 1, (i) => p.p([[0, i / n], [2, i / n]], "sg", 1)).join("") : "") + p.f(f, "s2", { n: 160, w: 2.4 }) + p.p(o, "s1", 2.6);
    },
    r: (S) => [[["Niveaux", "Levels"], 2 ** S.b], [["Résolution", "Resolution"], `${nf(100 / (2 ** S.b - 1), 2)} %`], [["Débit", "Data rate"], `${S.b * S.f} bit/s`]],
    c: ["Le FDR enregistre au moins 25 h de paramètres, le CVR 2 h (25 h pour les avions récents de plus de 27 t). Boîtiers orange, balise ULB 37,5 kHz active 90 jours. Bleu : signal réel, magenta : signal numérisé.", "The FDR records at least 25 h of parameters, the CVR 2 h (25 h for recent aircraft above 27 t). Orange boxes, 37.5 kHz ULB active for 90 days. Blue: real signal, magenta: digitised signal."],
  }],
};
