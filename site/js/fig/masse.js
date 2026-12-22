// 031 Mass and balance
import { stack, SP, AR, X, L, P, PL, PG, R, C, E, G, A, D, N, at, arc, pol, plot, bars, plane, planeTop, hit, person, cells, ground, nf, rad, sin, cos, tan, atan2, sqrt, abs, min, max, PI, clamp, lerp, range, two, fs, isSmall, tr } from "./kit.js";

// Cessna 172S worked example. Arms in inches aft of the datum (front face of the firewall), weights in lb.
const ARM = { e: 40.5, f: 37, r: 73, b: 95, u: 48 };
const EW = 1663;
const fwdLim = (w) => (w <= 1950 ? 35 : 35 + ((w - 1950) / 600) * 6);
const c172 = (S) => {
  const it = [[["Masse à vide", "Empty weight"], EW, ARM.e], [["Pilote et passager avant", "Pilot and front passenger"], S.p * 2.2046, ARM.f], [["Passagers arrière", "Rear passengers"], S.a * 2.2046, ARM.r], [["Bagages", "Baggage"], S.b * 2.2046, ARM.b], [["Carburant", "Fuel"], S.u * 6 / 3.785, ARM.u]];
  const w = it.reduce((q, r) => q + r[1], 0), m = it.reduce((q, r) => q + r[1] * r[2], 0);
  return { it, w, m, cg: m / w, ok: w <= 2550 && m / w >= fwdLim(w) && m / w <= 47.3 };
};
const ENV = [[35, 1500], [35, 1950], [41, 2550], [47.3, 2550], [47.3, 1500]];
const env = (p) => PG(ENV.map(([a, b]) => [p.X(a), p.Y(b)]), "t4 s4", 2);

export default {
  "masse/masses/definitions": [{
    t: ["De la masse à vide à la masse au roulage", "From empty to taxi mass"],
    s: { p: { l: ["Charge marchande", "Traffic load"], min: 0, max: 53, step: 1, v: 38, u: "t" }, f: { l: ["Carburant au décollage", "Take-off fuel"], min: 10, max: 110, step: 1, v: 82, u: "t" }, b: { l: ["Carburant de l'étape (consommé)", "Trip fuel (burned)"], min: 5, max: 100, step: 1, v: 72, u: "t" } },
    on: (S) => { if (S.b > S.f - 3) S.b = S.f - 3; },
    d: (S) => {
      const DOM = 142, L0 = [["MZFW", 195.7], ["MLW", 207], ["MTOW", 280]];
      const k = 1.14, y0 = 410, Y = (m) => y0 - m * k;
      const col = (x, parts, lab, lim) => { let m = 0; const tot = parts.reduce((a, b) => a + b[1], 0); return parts.map(([t, v, c]) => { const r = R(x, Y(m + v), 92, v * k - 2, c, 3) + (v * k > fs(1.3) ? X(x + 46, Y(m + v / 2), t, "m v h", 0.92) : ""); m += v; return r; }).join("") + X(x + 46, Y(max(tot, abs(lim[1] - tot) < 26 ? lim[1] : tot)) - 8, `${nf(tot)} t`, `m b h ${tot > lim[1] + 0.05 ? "c1" : ""}`, 1.15) + X(x + 46, y0 + fs(1.3), lab, "m b") + L(x - 10, Y(lim[1]), x + 130, Y(lim[1]), "s1", 2.4) + X(x + 132, Y(lim[1]) + 4, lim[0], "c1 b h"); };
      const dom = [["DOM", 142, "t0 s0"]], pay = [["TL", S.p, "t2 s2"]];
      return L(20, y0, 630, y0, "sm", 1.4) + col(40, [["DOM", DOM, "t0 s0"], ["TL", S.p, "t2 s2"]], ["sans carburant", "zero fuel"], L0[0]) + col(250, [...dom, ...pay, [["carb.", "fuel"], S.f, "t3 s3"]], ["décollage", "take-off"], L0[2]) + col(460, [...dom, ...pay, [["reste", "left"], S.f - S.b, "t3 s3"]], ["atterrissage", "landing"], L0[1]);
    },
    r: (S) => { const z = 142 + S.p, t = z + S.f, l = t - S.b; return [["ZFM", `${nf(z)} t`, z > 195.7 ? "no" : "ok"], ["TOM", `${nf(t)} t`, t > 280 ? "no" : "ok"], ["LM", `${nf(l)} t`, l > 207 ? "no" : "ok"], [["Masse maximale au décollage permise", "Allowed take-off mass"], `${nf(min(280, 195.7 + S.f, 207 + S.b))} t`]]; },
    c: ["Trois limites, on retient la plus contraignante : MTOW, MZFW + carburant au décollage, MLW + délestage. La MZFW protège l'emplanture : la charge marchande fléchit la voilure, le carburant dans les ailes la soulage. Valeurs représentatives d'un A350-900 (variante de 280 t).", "Three limits, take the most restrictive: MTOW, MZFW + take-off fuel, MLW + trip fuel. MZFW protects the wing root: traffic load bends the wing, fuel in the wings relieves it. Representative A350-900 values (280 t variant)."],
  }],
  "masse/masses/standards": [{
    t: ["Pesée et masse à vide", "Weighing and empty mass"],
    s: { n: { l: ["Balance avant", "Nose scale"], min: 8, max: 16, step: 0.1, v: 11.2, u: "t" }, l: { l: ["Balance principale gauche", "Left main scale"], min: 55, max: 72, step: 0.1, v: 64.1, u: "t" }, r: { l: ["Balance principale droite", "Right main scale"], min: 55, max: 72, step: 0.1, v: 64.4, u: "t" } },
    d: (S) => {
      const M = S.n + S.l + S.r, x = (S.n * 4.6 + (S.l + S.r) * 33.2) / M;
      const gy = 260, X0 = 80, k = 8.6; // px per metre from nose
      const xn = X0 + 4.6 * k, xm = X0 + 33.2 * k, xc = X0 + x * k;
      return plane(X0 + 33 * k, gy - 46, 66 * k, 0, { gear: false, flip: true }) + L(xn, gy - 26, xn, gy, "s0", 5) + L(xm, gy - 26, xm, gy, "s0", 7) + C(xn, gy, 7, "f0") + C(xm - 9, gy, 8, "f0") + C(xm + 9, gy, 8, "f0") + R(xn - 24, gy + 9, 48, 14, "t2 s2", 2) + R(xm - 32, gy + 9, 64, 14, "t2 s2", 2) + X(xn, gy + 48, `${nf(S.n, 1)} t`, "m b") + X(xm, gy + 48, `${nf(S.l + S.r, 1)} t`, "m b") + L(X0, 60, X0, 360, "s0 d", 1.6) + X(X0, 50, ["référence", "datum"], "m u") + D(X0, 334, xn, 334, "4,6 m".replace(",", tr([",", "."])), "sm", "h") + D(X0, 366, xm, 366, "33,2 m".replace(",", tr([",", "."]))) + L(xc, 110, xc, 300, "s1 d", 2) + C(xc, gy - 46, 9, "fs s1", 3) + X(xc - 8, 104, ["centre de gravité", "centre of gravity"], "e b c1 h") + D(X0, 402, xc, 402, `${nf(x, 2)} m`, "s1", "m h b c1");
    },
    r: (S) => { const M = S.n + S.l + S.r; return [[["Masse pesée", "Weighed mass"], `${nf(M, 1)} t`], [["Moment", "Moment"], `${nf(S.n * 4.6 + (S.l + S.r) * 33.2)} t·m`], [["Bras du CG", "CG arm"], `${nf((S.n * 4.6 + (S.l + S.r) * 33.2) / M, 2)} m`]]; },
    c: ["Pesée avant mise en service puis tous les 4 ans, tous les 9 ans avec masses de flotte. Masses forfaitaires (avion de 30 sièges et plus) : 84 kg par adulte, 35 kg par enfant de 2 à 12 ans, 13 à 15 kg par bagage de soute. Géométrie approchée.", "Weighed before entry into service, then every 4 years, every 9 years with fleet masses. Standard masses (30 seats or more): 84 kg per adult, 35 kg per child from 2 to 12, 13 to 15 kg per checked bag. Approximate geometry."],
  }],
  "masse/centrage/cg": [{
    t: ["Équilibre des moments", "Balance of moments"],
    s: { a: { l: ["Masse avant", "Forward mass"], min: 0, max: 200, step: 5, v: 120, u: "kg" }, xa: { l: ["Bras avant", "Forward arm"], min: 0.5, max: 2.5, step: 0.1, v: 1, u: "m" }, b: { l: ["Masse arrière", "Aft mass"], min: 0, max: 200, step: 5, v: 80, u: "kg" }, xb: { l: ["Bras arrière", "Aft arm"], min: 3, max: 6, step: 0.1, v: 5, u: "m" } },
    d: (S) => {
      const M = S.a + S.b || 1, cg = (S.a * S.xa + S.b * S.xb) / M;
      const x = (v) => 50 + v * 85, y = 250;
      const box = (v, m, c) => { const s = 24 + sqrt(m) * 6; return m ? R(x(v) - s / 2, y - s, s, s, `t${c} s${c}`, 4, 2) + X(x(v), y - s / 2, `${m} kg`, "m v b h") + A(x(v), y + 12, x(v), y + 12 + m * 0.42, c, 4) : ""; };
      return R(40, y, 560, 12, "f0", 2) + box(S.xa, S.a, 2) + box(S.xb, S.b, 3) + PG([[x(cg), y + 12], [x(cg) - 22, y + 56], [x(cg) + 22, y + 56]], "f1") + L(x(0), 60, x(0), 400, "s0 d", 1.6) + X(x(0) + 4, 54, ["référence", "datum"], "u h") + D(x(0), 356, x(cg), 356, `CG ${nf(cg, 2)} m`, "s1", "m h b c1") + range(7, (i) => X(x(i), y + 9 - 60 + 170, i, "m u")).join("") + range(7, (i) => L(x(i), y + 100, x(i), y + 106, "sm", 1)).join("");
    },
    r: (S) => { const m = S.a * S.xa + S.b * S.xb, M = S.a + S.b; return [[["Moment avant", "Forward moment"], `${nf(S.a * S.xa)} kg·m`], [["Moment arrière", "Aft moment"], `${nf(S.b * S.xb)} kg·m`], [["Moment total", "Total moment"], `${nf(m)} kg·m`], ["CG", M ? `${nf(m / M, 2)} m` : "–"]]; },
    c: ["CG = somme des moments / somme des masses. Déplacer une masse m d'une distance d : ΔCG = m × d / masse totale.", "CG = sum of moments / sum of masses. Moving a mass m by a distance d: ΔCG = m × d / total mass."],
  }, {
    t: ["Le CG en pourcentage de la corde moyenne", "CG as a percentage of the mean chord"],
    s: { x: { l: ["Position du CG", "CG position"], min: 30.5, max: 36, step: 0.05, v: 33.1, u: "m" } },
    d: (S) => {
      const LE = 30.8, MAC = 8.36, k = 40, X0 = 130 - LE * k;
      const pc = ((S.x - LE) / MAC) * 100;
      const px = (m) => X0 + m * k;
      const ok = pc > 13 && pc < 41;
      return P(`M${px(LE)} 220C${px(LE)} 180 ${px(LE) + 50} 160 ${px(LE) + 130} 162C${px(LE) + 230} 166 ${px(LE) + 300} 200 ${px(LE + MAC)} 226C${px(LE) + 220} 244 ${px(LE) + 90} 256 ${px(LE) + 40} 248Q${px(LE)} 242 ${px(LE)} 220Z`, "skin", 2.2) + R(px(LE) + MAC * k * 0.15, 130, MAC * k * 0.25, 160, "t4") + L(px(LE), 100, px(LE), 330, "sm d", 1.4) + L(px(LE + MAC), 100, px(LE + MAC), 330, "sm d", 1.4) + D(px(LE), 320, px(LE + MAC), 320, ["MAC", "MAC"]) + X(px(LE), 92, "LEMAC", "m b") + X(px(LE + MAC), 92, "TEMAC", "m b") + range(11, (i) => L(px(LE) + (i * MAC * k) / 10, 285, px(LE) + (i * MAC * k) / 10, 292, "s0", 1.2) + (i % 2 ? "" : X(px(LE) + (i * MAC * k) / 10, 308, `${i * 10}`, "m u"))).join("") + L(px(S.x), 116, px(S.x), 290, "s1", 3) + C(px(S.x), 212, 10, "fs s1", 3) + X(px(S.x) + 8, 128, `${nf(pc, 1)} %`, `b h ${ok ? "c1" : "c1"}`, 1.5) + X(320, 390, ["zone verte : domaine typique de centrage en vol", "green band: typical in-flight CG range"], "m u");
    },
    r: (S) => { const pc = ((S.x - 30.8) / 8.36) * 100; return [["% MAC", `${nf(pc, 1)} %`, pc > 15 && pc < 40 ? "ok" : "no"], [["Effet", "Effect"], pc < 24 ? ["stable, plus de traînée de compensation", "stable, more trim drag"] : ["moins stable, traînée plus faible", "less stable, less drag"]]]; },
    c: ["% MAC = (CG − LEMAC) / MAC × 100. Valeurs géométriques illustratives. CG avant : stabilité, efforts, vitesse de décrochage et consommation plus élevés ; CG arrière : l'inverse, jusqu'à la perte de stabilité.", "% MAC = (CG − LEMAC) / MAC × 100. Illustrative geometry. Forward CG: more stability, stick force, stall speed and fuel burn; aft CG: the reverse, down to loss of stability."],
  }],
  "masse/centrage/carburant": [{
    t: ["Effet du carburant sur le centrage", "Effect of fuel on the CG"],
    s: { b: { l: ["Carburant consommé", "Fuel burned"], min: 0, max: 100, step: 1, v: 30, u: "%" }, t: { l: ["Ordre de vidange", "Usage order"], o: [["n", ["Central puis ailes", "Centre, then wings"]], ["w", ["Ailes d'abord", "Wings first"]]], v: "n" } },
    d: (S) => {
      const tot = 110, c0 = 60, w0 = 50; const u = (S.b / 100) * tot;
      const c = S.t === "n" ? max(0, c0 - u) : max(0, c0 - max(0, u - w0)), w = S.t === "n" ? w0 - max(0, u - c0) : max(0, w0 - u);
      const zf = 185; const M = zf + c + w; const cg = (zf * 28 + c * 22 + w * 36) / M;
      const bend = (M * 1 - w * 1.6) / (zf + tot);
      const wing = (sg) => `<g transform="translate(200 210) scale(${sg} 1)">${P(`M24 -10L170 ${40 - bend * 6}L176 ${62 - bend * 6}L24 66Z`, "skin", 2)}${P(`M34 0L${34 + 126 * (w / w0)} ${44 * (w / w0) - bend * 5}L${34 + 126 * (w / w0)} ${56 * (w / w0) + 2 - bend * 4}L34 54Z`, "t3 s3", 1.4)}</g>`;
      return P("M178 40Q200 0 222 40V380L200 420L178 380Z", "skin", 2) + wing(1) + wing(-1) + R(180, 216, 40, 50, "fs s0", 4, 1.6) + R(180, 266 - 50 * (c / c0), 40, 50 * (c / c0), "f3", 4) + X(200, 240, `${nf(c)} t`, "m v b h", 0.9) + X(60, 330, `${nf(w / 2)} t`, "m b c3") + X(340, 330, `${nf(w / 2)} t`, "m b c3") + (() => { const p = plot({ x: [20, 36], y: [180, 300], xt: 4, yt: 20, box: [420, 50, 200, 310], xl: "% MAC", yl: "t" }); const tr0 = range(41, (i) => { const q = (i / 40) * tot; const cc = S.t === "n" ? max(0, c0 - q) : max(0, c0 - max(0, q - w0)), ww = S.t === "n" ? w0 - max(0, q - c0) : max(0, w0 - q); return [(zf * 28 + cc * 22 + ww * 36) / (zf + cc + ww), zf + cc + ww]; }); return p.ax + PG([[22, 180], [22, 260], [25, 300], [34, 300], [34, 180]].map(([a, b]) => [p.X(a), p.Y(b)]), "t4 s4", 1.8) + p.p(tr0, "s1", 2.6) + p.dot(cg, M, 1); })();
    },
    r: (S) => { const u = S.b * 1.1; const c = S.t === "n" ? max(0, 60 - u) : max(0, 60 - max(0, u - 50)), w = S.t === "n" ? 50 - max(0, u - 60) : max(0, 50 - u); const M = 185 + c + w; return [[["Masse", "Mass"], `${nf(M)} t`], ["CG", `${nf((185 * 28 + c * 22 + w * 36) / M, 1)} %`]]; },
    n: (S) => (S.t === "n" ? ["Le réservoir central se vide d'abord : le carburant des ailes reste le plus longtemps possible pour soulager l'emplanture.", "The centre tank empties first: wing fuel is kept as long as possible to relieve wing bending."] : ["Mauvais ordre : l'aile perd son allègement alors que le fuselage est encore lourd, le moment de flexion à l'emplanture augmente.", "Wrong order: the wing loses its relief while the fuselage is still heavy, bending moment at the root increases."]),
    c: ["Vecteur carburant : courbe suivie par le point (centrage, masse) pendant le vol. Il doit rester dans l'enveloppe du décollage à l'atterrissage. Chiffres illustratifs.", "Fuel vector: the curve followed by the (CG, mass) point during the flight. It must stay inside the envelope from take-off to landing. Illustrative figures."],
  }],
  "masse/centrage/devis": [{
    t: ["Cessna 172S : chargement et enveloppe", "Cessna 172S: loading and envelope"],
    s: { p: { l: ["Pilote et passager avant", "Pilot and front passenger"], min: 60, max: 220, step: 5, v: 160, u: "kg" }, a: { l: ["Passagers arrière", "Rear passengers"], min: 0, max: 200, step: 5, v: 70, u: "kg" }, b: { l: ["Bagages", "Baggage"], min: 0, max: 54, step: 2, v: 10, u: "kg" }, u: { l: ["Carburant utilisable", "Usable fuel"], min: 0, max: 200, step: 5, v: 150, u: "L" } },
    d: (S) => {
      const q = c172(S); const p = plot({ x: [34, 49], y: [1500, 2700], xt: 3, yt: 200, box: [66, 26, 330, 350], xl: ["centre de gravité (in)", "centre of gravity (in)"], yl: "lb" });
      const zf = c172({ ...S, u: 0 });
      let s = p.ax + env(p) + p.p([[zf.cg, zf.w], [q.cg, q.w]], "s0 d", 2) + p.dot(zf.cg, zf.w, 0, ["sans carburant", "zero fuel"], "e") + p.dot(q.cg, q.w, q.ok ? 4 : 1, "", "", 8);
      s += plane(520, 70, 190, 0, { kind: "ga", gear: true }) + stack(420, 150, q.it.map(([t, w, a]) => [tr(t) + ` : ${nf(w)} × ${nf(a, 1)}`, "", 0.9]).concat([[`${nf(q.w)} lb · ${nf(q.cg, 1)} in`, `b ${q.ok ? "c4" : "c1"}`, 1.15]]));
      return s;
    },
    r: (S) => { const q = c172(S); return [[["Masse au décollage", "Take-off weight"], `${nf(q.w / 2.2046)} kg`, q.w > 2550 ? "no" : "ok"], [["Moment / 1 000", "Moment / 1,000"], `${nf(q.m / 1000, 1)} lb·in`], ["CG", `${nf(q.cg, 1)} in`, q.ok ? "ok" : "no"], [["Limites", "Limits"], `${nf(fwdLim(min(2550, q.w)), 1)} – 47,3 in`.replace(",3", tr([",3", ".3"]))]]; },
    c: ["Masse maximale 2 550 lb (1 157 kg). Exemple d'instruction : la masse à vide et le moment réels se lisent sur la fiche de pesée de l'avion, les limites dans son manuel de vol.", "Maximum weight 2,550 lb (1,157 kg). Training example: the actual empty weight and moment come from the aircraft weighing record, the limits from its flight manual."],
  }],
  "masse/centrage/exemple": [{
    t: ["Calcul en indices, étape par étape", "Index calculation, step by step"],
    i: [["DOI", ["Point de départ : masse et indice de base (DOI) de l'avion équipé.", "Start: mass and index of the equipped aircraft (DOI)."]], [["Passagers", "Passengers"], ["Chaque cabine ajoute un indice : masse × (bras − référence) / constante. Cabine avant : négatif ; arrière : positif.", "Each cabin adds an index: mass × (arm − reference) / constant. Forward cabin: negative; aft: positive."]], [["Soutes", "Holds"], ["Même calcul pour les soutes avant, arrière et vrac. On obtient le point ZFM.", "Same calculation for forward, aft and bulk holds. This gives the ZFM point."]], [["Carburant", "Fuel"], ["L'indice du carburant se lit dans une table : point TOM.", "The fuel index is read from a table: TOM point."]], [["Atterrissage", "Landing"], ["On retire le délestage : point LM. Les trois points doivent être dans l'enveloppe.", "Trip fuel is removed: LM point. All three points must lie inside the envelope."]]],
    st: true,
    d: (S) => {
      const p = plot({ x: [60, 180], y: [130, 290], xt: 20, yt: 20, xl: ["indice", "index"], yl: "t" });
      const pt = [[[118, 142]], [[118, 142], [108, 154], [124, 168]], [[124, 168], [112, 174], [128, 181]], [[128, 181], [134, 258]], [[134, 258], [125, 191]]];
      const names = ["DOM", "", "ZFM", "TOM", "LM"], ends = [[118, 142], [124, 168], [128, 181], [134, 258], [125, 191]];
      let s = p.ax + PG([[84, 130], [80, 196], [90, 270], [96, 280], [152, 280], [164, 220], [160, 130]].map(([a, b]) => [p.X(a), p.Y(b)]), "t4 s4", 1.8) + p.hl(195.7, "s1 d", "MZFW", "e") + p.hl(207, "s3 d", "MLW", "e") + p.hl(280, "s0 d", "MTOW", "e");
      for (let i = 0; i <= S.k; i++) s += p.p(pt[i], i === S.k ? "s1" : "s0", i === S.k ? 4 : 2);
      for (let i = 0; i <= S.k; i++) if (names[i]) s += p.dot(...ends[i], i === S.k ? 1 : 0, names[i], i === 4 ? "e" : "");
      return s;
    },
    c: ["L'indice remplace des moments à sept chiffres par de petits nombres. Valeurs illustratives, la fiche de chargement de l'exploitant fait foi.", "The index replaces seven-digit moments by small numbers. Illustrative values; the operator's load sheet applies."],
  }],
};
