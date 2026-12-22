// 062 Radio navigation
import { stack, SP, AR, X, L, P, PL, PG, R, C, E, G, A, D, N, at, arc, pol, plot, plane, planeTop, hit, dial, compass, cells, ground, sky, runway, lamp, nf, rad, sin, cos, tan, atan2, sqrt, abs, min, max, PI, clamp, lerp, range, two, hdg, fs, isSmall, tr } from "./kit.js";

const vorSym = (x, y, r = 14) => PG(range(6, (i) => pol(x, y, r, i * 60 + 30)), "fs s0", 2) + C(x, y, 3, "f0");
const brg = (x, y, sx, sy) => (atan2(x - sx, -(y - sy)) / rad + 360) % 360; // bearing from (sx, sy) to (x, y)
const wrap180 = (a) => ((a + 540) % 360) - 180;
const waves = (x, y, T, n, r1, a0, a1, c = "s2") => range(n, (i) => { const q = ((T * 0.35 + i / n) % 1); return arc(x, y, 12 + q * r1, a0, a1, c, 2.4 * (1 - q) + 0.5); }).join("");

export default {
  "radionav/bases/propagation": [{
    t: ["Ondes de sol, de ciel et directes", "Ground, sky and space waves"],
    s: { f: { l: ["Gamme", "Band"], o: [["lf", "LF/MF"], ["hf", "HF"], ["v", "VHF / UHF"]], v: "v" }, h: { l: ["Altitude de l'avion", "Aircraft altitude"], min: 1000, max: 41000, step: 1000, v: 20000, u: "ft" } },
    an: true,
    d: (S) => {
      const cx = 320, cy = 1500, Re = 1180;
      const p = (deg, h) => [cx + (Re + h) * sin(deg * rad), cy - (Re + h) * cos(deg * rad)];
      const earth = P(`M0 440L${range(41, (i) => p(-15.6 + i * 0.78, 0).map((v) => v.toFixed(1)).join(" ")).join("L")}L640 440Z`, "gnd s0", 1.8);
      const tx = p(-13, 0);
      const hz = Math.sqrt(S.h) * 1.23; // NM
      let s = R(0, 0, 640, 440, "sky") + PL(range(41, (i) => p(-12.8 + i * 0.64, 255)), "s3 d", 2) + X(630, 104, ["ionosphère", "ionosphere"], "e c3 h") + earth;
      s += L(tx[0], tx[1], tx[0] - 4, tx[1] - 40, "s0", 4) + waves(tx[0] - 4, tx[1] - 40, S.T, 3, 60, 20, 110);
      const run = (pts, c, lab) => PL(pts, `${c}`, 3) + (() => { const i = Math.floor(((S.T * 0.3) % 1) * (pts.length - 1)); return C(...pts[i], 5, c.replace("s", "f")); })() + lab;
      if (S.f === "lf") { s += run(range(40, (i) => p(-13 + i * 0.55, 10 + 4 * sin(i))), "s2", X(330, 280, ["onde de sol : suit la courbure", "ground wave: follows the curvature"], "m b c2 h")); s += run([p(-13, 40), p(-4, 250), p(5, 0)], "s1 d", X(236, 74, ["onde de ciel la nuit : « night effect »", "sky wave at night: night effect"], "m b c1 h")); }
      if (S.f === "hf") { s += run([p(-13, 40), p(-5, 250), p(3, 0), p(11, 250), p(16, 60)], "s1", X(300, 60, ["réfraction ionosphérique, bonds de 1 000 NM et plus", "ionospheric refraction, hops of 1,000 NM and more"], "m b c1 h")); s += run(range(12, (i) => p(-13 + i * 0.4, 8)), "s2", ""); s += D(...p(-8, -26), ...p(2.4, -26), ["zone de silence", "skip zone"]); }
      if (S.f === "v") { const hh = 8 + S.h / 41000 * 44; const dg = -13 + Math.acos(Re / (Re + hh)) / rad + Math.acos(Re / (Re + 12)) / rad; const e = p(dg, hh); s += run([p(-13, 12), e], "s4", "") + G(plane(0, 0, 80, 0, { flip: true }), `translate(${e[0]} ${e[1]}) rotate(${dg})`) + X(e[0], e[1] - 24, ["horizon radio", "radio horizon"], "m b c4 h") + PL([e, [e[0] + (e[0] - p(-13, 12)[0]) * 0.3, e[1] + (e[1] - p(-13, 12)[1]) * 0.3]], "s4 d", 1.6) + X(590, 340, ["zone d'ombre", "shadow zone"], "m u"); }
      return s;
    },
    r: (S) => [[["Portée optique", "Line of sight range"], `${nf(1.23 * sqrt(S.h))} NM`, S.f === "v" ? "ok" : ""], [["Longueur d'onde", "Wavelength"], { lf: ["10 km à 100 m", "10 km to 100 m"], hf: ["100 à 10 m", "100 to 10 m"], v: ["10 m à 10 cm", "10 m to 10 cm"] }[S.f]], [["Moyens", "Aids"], { lf: "NDB", hf: ["communications océaniques", "oceanic comms"], v: "VOR, ILS, VHF, DME, GNSS" }[S.f]]],
    c: ["Portée théorique VHF (NM) = 1,23 × (√h avion + √h antenne), hauteurs en pieds. λ (m) = 300 / f (MHz).", "Theoretical VHF range (NM) = 1.23 × (√aircraft height + √antenna height), heights in feet. λ (m) = 300 / f (MHz)."],
  }],

  "radionav/moyens/ndb-adf": [{
    t: ["Du gisement au relèvement", "From relative bearing to QDM"],
    s: { h: { l: ["Cap magnétique", "Magnetic heading"], min: 0, max: 359, step: 1, v: 40, f: (v) => `${hdg(v)}°` }, x: { l: ["Position est-ouest", "East-west position"], min: 40, max: 360, step: 5, v: 90, f: () => "" }, y: { l: ["Position nord-sud", "North-south position"], min: 40, max: 400, step: 5, v: 330, f: () => "" } },
    d: (S) => {
      const [bx, by] = [230, 130];
      const qdm = brg(bx, by, S.x, S.y), rb = (qdm - S.h + 360) % 360;
      let s = range(4, (i) => C(bx, by, 9 + i * 8, i ? "sm" : "f0", 1).replace("/>", ' stroke-dasharray="2 4"/>')).join("") + C(bx, by, 5, "f0") + X(bx + 40, by - 24, "NDB", "b h");
      s += L(S.x, S.y, bx, by, "s1", 3) + L(S.x, S.y, S.x, S.y - 90, "sm d", 1.2) + X(S.x, S.y - 96, ["N mag", "Mag N"], "m u h") + L(S.x, S.y, S.x + 110 * sin(S.h * rad), S.y - 110 * cos(S.h * rad), "s2 d", 1.6) + arc(S.x, S.y, 62, 0, S.h, "s2", 2) + arc(S.x, S.y, 78, S.h, S.h + rb, "s1", 2) + planeTop(S.x, S.y, 56, S.h, { kind: "ga" });
      // RMI
      const [cx, cy, r] = [510, 200, 104];
      const a = rb * rad;
      s += compass(cx, cy, r, { up: S.h }) + PG([[cx, cy - r - 4], [cx - 7, cy - r - 18], [cx + 7, cy - r - 18]], "f2") + A(cx - 84 * sin(a), cy + 84 * cos(a), cx + 84 * sin(a), cy - 84 * cos(a), 1, 4) + X(cx, 60, "RMI", "m b") + X(cx, cy + r + 30, [`cap ${hdg(S.h)}° + gisement ${hdg(rb)}°`, `hdg ${hdg(S.h)}° + RB ${hdg(rb)}°`], "m") + X(cx, cy + r + 30 + fs(1.7), `QDM ${hdg(qdm)}° · QDR ${hdg(qdm + 180)}°`, "m b c1", 1.1);
      return s;
    },
    c: ["QDM = cap magnétique + gisement (retrancher 360 si besoin). QDR = QDM ± 180. Erreurs : effet de nuit, orages (l'aiguille va vers le Cb), relief, côte, quadrantale. Précision en approche ±5°.", "QDM = magnetic heading + relative bearing (subtract 360 if needed). QDR = QDM ± 180. Errors: night effect, thunderstorms (the needle points to the Cb), terrain, coast, quadrantal. Approach accuracy ±5°."],
  }],
  "radionav/moyens/vor-dme": [{
    t: ["VOR : radial, TO/FROM et écart", "VOR: radial, TO/FROM and deviation"],
    s: { x: { l: ["Position autour du VOR", "Position around the VOR"], min: 0, max: 359, step: 1, v: 215, f: (v) => `R-${hdg(v)}` }, o: { l: ["OBS", "OBS"], min: 0, max: 359, step: 1, v: 40, f: (v) => `${hdg(v)}°` }, d: { l: ["Distance", "Distance"], min: 5, max: 60, step: 1, v: 30, u: "NM" } },
    d: (S) => {
      const [bx, by] = [212, 215];
      const p = pol(bx, by, 30 + S.d * 2.4, S.x);
      const q = wrap180(S.o - S.x);
      const from = abs(q) < 90;
      const flag = abs(abs(q) - 90) < 4;
      const dev = from ? q : -wrap180(q - 180); // + needle right
      const dots = clamp(dev / 2, -5.4, 5.4);
      let s = vorSym(bx, by, 16) + C(bx, by, 186, "sg", 1) + range(12, (i) => X(...pol(bx, by, 172, i * 30 + 0.01), hdg(i * 30), "m v u h", 0.85)).join("");
      s += L(...pol(bx, by, 186, S.o + 180), ...pol(bx, by, 186, S.o), "s2 d", 2) + X(...pol(bx, by, 160, S.o + 6), ["OBS", "OBS"], "m c2 b h") + L(...pol(bx, by, 186, S.o - 90), ...pol(bx, by, 186, S.o + 90), "sg", 1.4) + L(bx, by, ...p, "s1", 3) + planeTop(...p, 40, S.o, { kind: "ga" });
      const [cx, cy, r] = [510, 200, 100];
      s += C(cx, cy, r, "fs s0", 2.4) + range(11, (i) => (i === 5 ? C(cx, cy, 9, "s0", 1.6) : C(cx + (i - 5) * 14, cy, 2.6, "f0"))).join("") + (flag ? "" : L(cx + dots * 14, cy - 66, cx + dots * 14, cy + 66, "s1", 4)) + PG([[cx, cy - r + 4], [cx - 6, cy - r + 16], [cx + 6, cy - r + 16]], "f2") + X(cx, cy - r - 12, `${hdg(S.o)}°`, "m b c2", 1.2);
      s += flag ? R(cx + 32, cy + 20, 40, 22, "f1", 2) + X(cx + 52, cy + 31, "OFF", "m v w b", 0.9) : from ? PG([[cx + 52, cy + 44], [cx + 42, cy + 28], [cx + 62, cy + 28]], "f0") + X(cx + 52, cy + 62, "FR", "m b") : PG([[cx + 52, cy + 24], [cx + 42, cy + 40], [cx + 62, cy + 40]], "f0") + X(cx + 52, cy + 62, "TO", "m b");
      return s;
    },
    r: (S) => { const q = wrap180(S.o - S.x); const f = abs(q) < 90; const dv = f ? q : -wrap180(q - 180); return [["Radial", `${hdg(S.x)}°`], ["QDM", `${hdg(S.x + 180)}°`], [["Écart", "Deviation"], abs(dv) > 10 ? ["> 10° (butée)", "> 10° (full scale)"] : `${nf(abs(dv))}°`], [["Écart latéral", "Off track"], `${nf((S.d * min(60, abs(dv))) / 60, 1)} NM`]]; },
    c: ["L'indication ne dépend que de la position et de l'OBS, jamais du cap de l'avion. 1 point = 2°, pleine déviation 10°. Fréquences 108 à 117,95 MHz. Au-dessus de la station : cône de silence, drapeau.", "The indication depends only on position and OBS, never on the aircraft heading. 1 dot = 2°, full scale 10°. Frequencies 108 to 117.95 MHz. Overhead: cone of confusion, flag."],
  }, {
    t: ["DME : distance oblique", "DME: slant range"],
    s: { h: { l: ["Niveau", "Altitude"], min: 0, max: 40000, step: 1000, v: 36000, u: "ft" }, d: { l: ["Distance au sol", "Ground distance"], min: 0, max: 60, step: 0.5, v: 8, u: "NM" } },
    an: true,
    d: (S) => {
      const gy = 370, k = 9, x0 = 70;
      const hn = S.h / 6076;
      const x = x0 + S.d * k, y = gy - max(14, hn * 32);
      const q = (S.T * 0.7) % 2;
      const pt = q < 1 ? [lerp(x, x0, q), lerp(y, gy - 24, q)] : [lerp(x0, x, q - 1), lerp(gy - 24, y, q - 1)];
      return sky() + ground(gy) + vorSym(x0, gy - 14, 13) + X(x0 - 22, gy - 34, "DME", "m b h") + L(x0, gy - 20, x, y, "s1", 3) + C(...pt, 6, q < 1 ? "f2" : "f3") + L(x, y, x, gy, "sm d", 1.2) + plane(x, y - 8, 70, 0, { flip: true }) + D(x0, gy + 48, x, gy + 48, `${nf(S.d, 1)} NM`) + X(400, 60, [q < 1 ? "interrogation (paires d'impulsions)" : "réponse, 50 µs plus tard, décalée de 63 MHz", q < 1 ? "interrogation (pulse pairs)" : "reply, 50 µs later, shifted by 63 MHz"], `m b h ${q < 1 ? "c2" : "c3"}`) + X(x + 12, (y + gy) / 2, `${nf(hn, 1)} NM`, "h");
    },
    r: (S) => { const h = S.h / 6076; const sl = sqrt(S.d ** 2 + h * h); return [[["Indication DME", "DME reading"], `${nf(sl, 1)} NM`, "no"], [["Distance sol", "Ground distance"], `${nf(S.d, 1)} NM`], [["Erreur oblique", "Slant error"], `${nf(sl - S.d, 1)} NM`], [["Temps mesuré", "Measured time"], `${nf(sl * 12.36 + 50)} µs`]]; },
    c: ["UHF, 960 à 1 215 MHz. L'erreur oblique compte quand la distance est inférieure à la hauteur en milliers de pieds. À la verticale à FL360 le DME indique 6 NM.", "UHF, 960 to 1,215 MHz. Slant error matters when the distance is less than the height in thousands of feet. Overhead at FL360 the DME reads 6 NM."],
  }],
  "radionav/moyens/ils": [{
    t: ["Localizer et glide : lobes 90 et 150 Hz", "Localizer and glide path: 90 and 150 Hz lobes"],
    s: { y: { l: ["Écart latéral", "Lateral offset"], min: -3, max: 3, step: 0.1, v: 0.8, u: "°" }, g: { l: ["Écart vertical", "Vertical offset"], min: -0.9, max: 0.9, step: 0.05, v: -0.3, u: "°" } },
    d: (S) => {
      const x0 = 380, yl = 110;
      const lobe = (sg, c) => `<g transform="rotate(${sg * 5} ${x0} ${yl})">${P(`M${x0} ${yl}C${x0 - 100} ${yl - 46} ${x0 - 280} ${yl - 46} ${x0 - 350} ${yl}C${x0 - 280} ${yl + 46} ${x0 - 100} ${yl + 46} ${x0} ${yl}Z`, `${c}`, 1.4)}</g>`;
      let s = X(16, 24, ["vue de dessus", "from above"], "u") + `<g opacity=".8">${lobe(1, "t3 s3")}${lobe(-1, "t2 s2")}</g>` + X(60, yl - 52, "150 Hz".replace("150", "90"), "") .replace(/<text.*<\/text>/, "") + X(40, yl - 40, "90 Hz", "b c3 h") + X(40, yl + 50, "150 Hz", "b c2 h") + R(x0 + 6 - 90, yl - 5, 90, 10, "asphalt") + L(20, yl, x0, yl, "s0 d", 1.4) + C(x0 + 14, yl, 4, "f0") + planeTop(150, yl - S.y * 14, 44, 90);
      const gx = 380, gy = 390;
      s += X(16, 228, ["vue de côté", "from the side"], "u") + ground(gy).replace('width="640"', 'width="410"').replace('x2="640"', 'x2="410"') + `<g opacity=".85">${PG([[gx - 60, gy], [20, gy - 92], [20, gy - 156]], "t3 s3", 1.2)}${PG([[gx - 60, gy], [20, gy - 28], [20, gy - 92]], "t2 s2", 1.2)}</g>` + L(gx - 60, gy, 20, gy - 92, "s0 d", 1.6) + X(26, gy - 122, "90 Hz", "b c3 h") + X(26, gy - 44, "150 Hz", "b c2 h") + X(300, gy - 44, "3°", "b h") + plane(150, gy - 50 - S.g * 38, 54, 3, { gear: true, c: "skin" });
      const [cx, cy, r] = [520, 215, 98];
      const lo = clamp((S.y / 2.5) * 5, -5.3, 5.3), gl = clamp((S.g / 0.7) * 5, -5.3, 5.3);
      s += C(cx, cy, r, "fs s0", 2.4) + range(5, (i) => (i === 2 ? "" : C(cx + (i - 2) * 32, cy, 3, "f0") + C(cx, cy + (i - 2) * 32, 3, "f0"))).join("") + C(cx, cy, 7, "s0", 1.6) + L(cx + lo * 12.8, cy - 72, cx + lo * 12.8, cy + 72, "s1", 4) + L(cx - 72, cy + gl * 12.8, cx + 72, cy + gl * 12.8, "s4", 4);
      return s + X(cx, cy + r + 24, [S.y > 0.1 ? "trop à gauche : voler à droite" : S.y < -0.1 ? "trop à droite : voler à gauche" : "sur l'axe", S.y > 0.1 ? "left of centreline: fly right" : S.y < -0.1 ? "right of centreline: fly left" : "on centreline"], "m b c1") + X(cx, cy + r + 24 + fs(1.5), [S.g > 0.05 ? "au-dessus du plan : descendre" : S.g < -0.05 ? "sous le plan : monter" : "sur le plan", S.g > 0.05 ? "above the path: fly down" : S.g < -0.05 ? "below the path: fly up" : "on the glide path"], "m b c4");
    },
    r: (S) => [["DDM", `${nf((abs(S.y) / 2.5) * 0.155, 3)}`], [["Écart LOC", "LOC deviation"], `${nf(abs(S.y / 2.5) * 2, 1)} ${tr(["points", "dots"])}`], [["Écart glide", "Glide deviation"], `${nf(abs(S.g / 0.7) * 2, 1)} ${tr(["points", "dots"])}`, abs(S.g) > 0.35 ? "wa" : ""]],
    c: ["LOC 108,1 à 111,95 MHz (décimale impaire), glide UHF 329 à 335 MHz. À droite de l'axe (vu du pilote) le 150 Hz domine, sous le plan aussi. Pleine déviation : environ 2,5° en LOC, 0,7° en glide. Lobes très élargis sur le dessin.", "LOC 108.1 to 111.95 MHz (odd decimals), glide UHF 329 to 335 MHz. Right of the centreline (pilot's view) 150 Hz dominates, below the path too. Full scale: about 2.5° LOC, 0.7° glide. Lobes greatly widened in the drawing."],
  }, {
    t: ["Catégories d'approche de précision", "Precision approach categories"],
    i: [["CAT I", ["DH d'au moins 200 ft, RVR d'au moins 550 m.", "DH not below 200 ft, RVR not less than 550 m."]], ["CAT II", ["DH de 100 à moins de 200 ft, RVR d'au moins 300 m. Radioaltimètre obligatoire.", "DH from 100 to below 200 ft, RVR not less than 300 m. Radio altimeter required."]], ["CAT IIIA", ["DH inférieure à 100 ft ou pas de DH, RVR d'au moins 175 m.", "DH below 100 ft or no DH, RVR not less than 175 m."]], ["CAT IIIB", ["DH inférieure à 50 ft ou pas de DH, RVR de 175 à 75 m.", "DH below 50 ft or no DH, RVR from 175 to 75 m."]]],
    d: (S) => {
      const gy = 350, dh = [200, 100, 50, 15][S.k], rvr = [550, 300, 175, 75][S.k];
      const Y = (h) => gy - h * 1.05, x1 = 520;
      const xh = (h) => x1 - (h / 200) * 330;
      let s = sky() + R(0, 0, 640, Y(dh), "cloud", 0, 0.01) + ground(gy) + R(x1 - 60, gy - 3, 180, 7, "f0");
      s += L(xh(260), Y(260), x1, gy, "s4", 2.6) + [200, 100, 50].map((h) => L(60, Y(h), xh(h), Y(h), "sm d", 1) + X(8, Y(h) - 5, `${h} ft`, "u h")).join("") + plane(xh(dh) - 10, Y(dh) - 12, 110, 3, { gear: true }) + L(20, Y(dh), 620, Y(dh), "s1", 2) + X(620, Y(dh) - 8, S.k > 1 ? ["DH < 100 ft ou aucune", "DH < 100 ft or none"] : `DH ${dh} ft`, "e c1 b h", 1.1);
      return s + R(x1 - 60, gy + 24, (rvr / 550) * 170, 12, "f1", 2) + X(x1 - 70, gy + 35, `RVR ${rvr} m`, "e b");
    },
    c: ["Anciennes catégories OACI ; la réglementation parle aujourd'hui de type d'approche et de minimums. CAT IIIB et au-delà : atterrissage et roulage automatiques.", "Traditional ICAO categories; regulations now refer to approach type and minima. CAT IIIB and beyond: automatic landing and roll-out."],
  }],

  "radionav/radar/radar": [{
    t: ["Radar primaire et radar secondaire", "Primary and secondary radar"],
    s: { m: { l: ["Type", "Type"], o: [["p", ["Primaire", "Primary"]], ["s", ["Secondaire", "Secondary"]]], v: "p" }, r: { l: ["PRF", "PRF"], min: 300, max: 1500, step: 50, v: 500, u: "Hz" }, d: { l: ["Distance de l'avion", "Aircraft range"], min: 10, max: 200, step: 5, v: 90, u: "NM" } },
    an: true,
    d: (S) => {
      const [cx, cy, r] = [470, 210, 150];
      const a = (S.T * 60) % 360, brgT = 50;
      const rg = 200;
      let s = C(cx, cy, r, "t0 s0", 2) + range(4, (i) => C(cx, cy, (r * (i + 1)) / 4, "sg", 1)).join("") + PG([[cx, cy], ...range(9, (i) => pol(cx, cy, r, a - 24 + i * 3))], "t4") + L(cx, cy, ...pol(cx, cy, r, a), "s4", 2.4);
      const tp = pol(cx, cy, (S.d / rg) * r, brgT);
      const age = ((a - brgT + 360) % 360) / 360;
      s += `<g opacity="${(1 - age * 0.75).toFixed(2)}">${arc(cx, cy, (S.d / rg) * r, brgT - 4, brgT + 4, "s1", 6)}</g>` + (S.m === "s" ? L(...tp, tp[0] + 20, tp[1] - 30, "sm", 1) + X(tp[0] + 22, tp[1] - 34, "4521\nFL350 ↗", "b n h", 0.95) : "");
      const gx = 60, px = 250, py = 110;
      const q = (S.T * 0.6) % 2;
      s += P("M30 330Q60 366 92 330Z", "skin", 2) + L(60, 348, 60, 390, "s0", 5) + ground(390).replace('width="640"', 'width="290"').replace('x2="640"', 'x2="290"') + plane(px, py, 90, 0, { flip: true });
      const f = q < 1 ? q : q - 1;
      const pt = q < 1 ? [lerp(gx, px, f), lerp(320, py, f)] : [lerp(px, gx, f), lerp(py, 320, f)];
      s += L(gx, 320, px, py, "sg", 1.4) + (q < 1 ? range(3, (i) => C(pt[0] - i * 7, pt[1] + i * 8, 5, "f2")).join("") : range(3, (i) => C(pt[0] + i * 7, pt[1] - i * 8, S.m === "p" ? 2.6 : 5, S.m === "p" ? "f1" : "f3")).join(""));
      return s + X(16, 30, q < 1 ? (S.m === "p" ? ["impulsion émise", "pulse transmitted"] : ["interrogation 1 030 MHz", "interrogation 1,030 MHz"]) : S.m === "p" ? ["écho : très faible (1/d⁴)", "echo: very weak (1/d⁴)"] : ["réponse du transpondeur 1 090 MHz", "transponder reply 1,090 MHz"], `b ${q < 1 ? "c2" : S.m === "p" ? "c1" : "c3"}`);
    },
    r: (S) => { const mx = 81000 / S.r; return [[["Portée maximale non ambiguë", "Max unambiguous range"], `${nf(mx)} NM`, mx < S.d ? "no" : "ok"], [["Aller-retour", "Round trip"], `${nf(S.d * 12.36)} µs`], [["Puissance reçue", "Received power"], S.m === "p" ? "∝ 1/d⁴" : "∝ 1/d²"]]; },
    c: ["Portée = c / (2 × PRF), soit environ 81 000 / PRF en NM. Distance : 12,36 µs par NM aller-retour. Mode A : code, mode C : altitude-pression, mode S : adresse 24 bits, interrogation sélective, liaison de données.", "Range = c / (2 × PRF), about 81,000 / PRF in NM. Distance: 12.36 µs per NM, both ways. Mode A: code, mode C: pressure altitude, mode S: 24-bit address, selective interrogation, data link."],
  }],
  "radionav/radar/radar-bord": [{
    t: ["Radar météo : l'inclinaison de l'antenne", "Weather radar: antenna tilt"],
    s: { t: { l: ["Tilt", "Tilt"], min: -6, max: 6, step: 0.5, v: -1, u: "°" }, b: { l: ["Largeur du faisceau", "Beam width"], min: 2, max: 6, step: 0.5, v: 3.5, u: "°" }, g: { l: ["Gain / intensité de la cellule", "Cell intensity"], min: 1, max: 4, step: 1, v: 4, f: (v) => [["faible", "weak"], ["modérée", "moderate"], ["forte", "strong"], ["très forte + grêle", "very strong + hail"]][v - 1] } },
    d: (S) => {
      const gy = 380, x0 = 40, Y = (ft) => gy - ft / 145, kx = 5.4;
      const yA = Y(36000);
      const edge = (a, d) => [x0 + d * kx, Y(36000 + d * 6076 * tan(a * rad))];
      const top = S.t + S.b / 2, bot = S.t - S.b / 2;
      let s = `<clipPath id="wr"><rect x="0" y="20" width="430" height="360"/></clipPath>` + R(0, 20, 430, 360, "sky") + `<g clip-path="url(#wr)">` + P(`M250 ${Y(2500)}C230 ${Y(12000)} 256 ${Y(20000)} 246 ${Y(28000)}C252 ${Y(33000)} 230 ${Y(35000)} 214 ${Y(38000)}H400C376 ${Y(34000)} 356 ${Y(31000)} 362 ${Y(26000)}C376 ${Y(17000)} 356 ${Y(9000)} 368 ${Y(2500)}Z`, "cloud", 1.6) + E(306, Y(13000), 34, 60, "t1") + PG([[x0, yA], edge(top, 80), edge(bot, 80)], "t4 s4", 1.2) + `</g>` + R(0, gy, 430, 60, "gnd") + L(0, gy, 430, gy, "s0", 1.6) + plane(x0 - 4, yA, 54);
      const [cx, cy, r] = [540, 330, 150];
      s += PG([[cx, cy], ...range(19, (i) => pol(cx, cy, r, -45 + i * 5))], "t0 s0", 1.8) + [0.33, 0.66].map((k) => arc(cx, cy, r * k, -45, 45, "sm", 1)).join("");
      const dc = 50; // NM to the cell core
      const hb = 36000 + dc * 6076 * tan(bot * rad), ht = 36000 + dc * 6076 * tan(top * rad);
      const seesCore = hb < 20000 && ht > 4000, seesTop = hb < 36000 && ht > 20000;
      const lev = (seesCore ? 4 : seesTop ? 1 : 0) * 1;
      const L0 = min(lev, S.g);
      const blob = (k, c) => E(cx + 14, cy - r * 0.63, 40 * k, 27 * k, c);
      s += (L0 >= 1 ? blob(1, "f4") : "") + (L0 >= 2 ? blob(0.74, "f3") : "") + (L0 >= 3 ? blob(0.5, "f1") : "") + (L0 >= 4 ? blob(0.24, "f2") : "");
      const gr = 36000 / (6076 * tan(-bot * rad));
      if (bot < 0 && gr < 80) s += range(14, (i) => { const q = pol(cx, cy, min(r, (gr / 80) * r) + 4 + (i % 3) * 7, -40 + i * 6.1); return C(q[0], q[1], 3.4, "f4"); }).join("");
      return s + X(cx, cy + 24, ["écran, 80 NM", "display, 80 NM"], "m u") + X(cx, cy + 24 + fs(1.4), L0 >= 3 ? ["noyau visible", "core visible"] : L0 ? ["seul le sommet, sec, est vu", "only the dry top is seen"] : ["cellule non vue", "cell not seen"], `m b ${L0 >= 3 ? "c4" : "c1"}`);
    },
    r: (S) => { const e = (a) => nf((36000 + 50 * 6076 * tan(a * rad)) / 1000, 0) + tr([" 000 ft", ",000 ft"]); const g = S.t - S.b / 2; return [[["Haut du faisceau à 50 NM", "Beam top at 50 NM"], e(S.t + S.b / 2)], [["Bas du faisceau à 50 NM", "Beam bottom at 50 NM"], e(g)], [["Échos de sol dès", "Ground returns from"], g < 0 ? `${nf(36000 / (6076 * tan(-g * rad)))} NM` : "–"]]; },
    c: ["Bande X, 9 GHz. Le radar voit l'eau liquide, pas la glace sèche des sommets, ni la CAT. 1° ≈ 100 ft par NM : la hauteur du faisceau à 50 NM change de 5 000 ft par degré. Avion au FL360, cellule à 50 NM.", "X band, 9 GHz. Radar sees liquid water, not the dry ice of the tops, nor CAT. 1° ≈ 100 ft per NM: beam height at 50 NM changes by 5,000 ft per degree. Aircraft at FL360, cell at 50 NM."],
  }],

  "radionav/gnss-pbn/gnss": [{
    t: ["Du satellite à la position", "From satellites to a position"],
    s: { n: { l: ["Satellites utilisés", "Satellites used"], min: 1, max: 6, step: 1, v: 3 }, b: { l: ["Erreur d'horloge du récepteur", "Receiver clock error"], min: 0, max: 60, step: 5, v: 40, f: (v) => `${nf(v / 300, 2)} ms` }, g: { l: ["Géométrie", "Geometry"], o: [["g", ["Étalée", "Spread"]], ["b", ["Groupée", "Clustered"]]], v: "g" } },
    d: (S) => {
      const u = [320, 285];
      const pos = S.g === "g" ? [[110, 110], [540, 120], [330, 50], [210, 70], [440, 62], [600, 210]] : [[250, 60], [330, 46], [400, 62], [290, 52], [360, 50], [430, 74]];
      const sat = (p, i) => at(p[0], p[1], R(-7, -7, 14, 14, "skin", 2, 1.6) + R(-26, -5, 16, 10, "t2 s2", 0, 1.4) + R(10, -5, 16, 10, "t2 s2", 0, 1.4)) + X(p[0], p[1] - 14, i + 1, "m b h");
      const er = S.n >= 4 ? 0 : S.b;
      let s = R(0, 0, 640, 440, "sky") + P("M0 400Q320 250 640 400V440H0Z", "gnd s0", 1.8);
      for (let i = 0; i < S.n; i++) { const p = pos[i]; const d = Math.hypot(u[0] - p[0], u[1] - p[1]) + er; const a0 = atan2(u[0] - p[0], -(u[1] - p[1])) / rad; s += arc(p[0], p[1], d, a0 - 22, a0 + 22, `s${(i % 4) + 1}`, 2.2) + L(...p, ...u, "sg", 1); }
      s += pos.slice(0, S.n).map(sat).join("");
      const un = S.n < 4 ? 22 + er * 0.6 : S.g === "g" ? 8 : 26;
      return s + E(u[0], u[1] + (S.n < 4 ? er * 0.5 : 0), S.g === "b" ? un * 0.7 : un, S.g === "b" ? un * 1.9 : un, "t1 s1", 1.6) + plane(u[0], u[1], 60);
    },
    r: (S) => [[["Résultat", "Result"], S.n < 3 ? ["pas de position", "no position"] : S.n === 3 ? ["2D si altitude connue", "2D if altitude known"] : S.n === 4 ? ["position 3D + temps", "3D position + time"] : S.n === 5 ? ["RAIM : détection", "RAIM: detection"] : ["RAIM : exclusion (FDE)", "RAIM: exclusion (FDE)"], S.n < 3 ? "no" : S.n < 4 ? "wa" : "ok"], ["DOP", S.g === "g" ? ["faible (bon)", "low (good)"] : ["élevé (mauvais)", "high (poor)"], S.g === "g" ? "ok" : "no"], [["1 µs d'erreur d'horloge", "1 µs clock error"], "300 m"]],
    c: ["Distance = temps de parcours × vitesse de la lumière. Le 4e satellite résout l'erreur d'horloge du récepteur. GPS : 24 satellites et plus, 6 plans à 55°, 20 200 km, 12 h, L1 1 575,42 MHz. Masque de 5° au-dessus de l'horizon.", "Range = travel time × speed of light. The 4th satellite solves the receiver clock error. GPS: 24 satellites or more, 6 planes at 55°, 20,200 km, 12 h, L1 1,575.42 MHz. Mask angle 5° above the horizon."],
  }],
  "radionav/gnss-pbn/augmentation": [{
    t: ["ABAS, SBAS et GBAS", "ABAS, SBAS and GBAS"],
    i: [["ABAS", ["Augmentation par les moyens de bord : RAIM (satellites redondants) ou AAIM (centrales inertielles). Intégrité seulement, pas de correction.", "Aircraft based: RAIM (redundant satellites) or AAIM (inertial data). Integrity only, no correction."]], ["SBAS", ["Stations au sol → centre de calcul → satellite géostationnaire → avion, sur L1. Couvre une région : EGNOS, WAAS, MSAS, GAGAN. Permet l'approche LPV jusqu'à 200 ft.", "Ground stations → processing centre → geostationary satellite → aircraft, on L1. Covers a region: EGNOS, WAAS, MSAS, GAGAN. Allows LPV approaches down to 200 ft."]], ["GBAS", ["Récepteurs sur l'aéroport, corrections diffusées en VHF (108 à 117,975 MHz) dans un rayon d'environ 23 NM. Approches GLS, CAT I et au-delà.", "Receivers at the airport, corrections broadcast on VHF (108 to 117.975 MHz) within about 23 NM. GLS approaches, CAT I and beyond."]]],
    an: true,
    d: (S) => {
      const k = S.k;
      const sat = (x, y, c = 2, t = "") => at(x, y, R(-7, -7, 14, 14, "skin", 2, 1.6) + R(-26, -5, 16, 10, `t${c} s${c}`, 0, 1.4) + R(10, -5, 16, 10, `t${c} s${c}`, 0, 1.4)) + X(x, y - 14, t, "m b h");
      const mv = (a, b, c, o = 0) => L(...a, ...b, "sg", 1.4) + (() => { const q = (S.T * 0.5 + o) % 1; return C(lerp(a[0], b[0], q), lerp(a[1], b[1], q), 5, `f${c}`); })();
      const sats = [[90, 60], [210, 40], [340, 50], [450, 90]], pl = [470, 230], gy = 370;
      let s = sky() + ground(gy);
      s += sats.map((q, i) => mv(q, pl, 2, i * 0.2)).join("");
      const ant = (x, t) => L(x, gy, x, gy - 30, "s0", 3) + P(`M${x - 13} ${gy - 34}Q${x} ${gy - 16} ${x + 13} ${gy - 34}Z`, "skin", 1.8) + X(x, gy + 20, t, "m");
      if (k === 1) { const geo = [585, 46]; s += [90, 180, 270].map((x, i) => sats.slice(0, 2).map((q) => mv(q, [x, gy - 34], 2, i * 0.3)).join("") + mv([x, gy - 20], [370, gy - 16], 3, i * 0.2) + ant(x, i === 1 ? ["stations de contrôle", "reference stations"] : "")).join("") + R(350, gy - 34, 60, 34, "skin", 3, 1.8) + X(380, gy + 20, ["centre", "centre"], "m") + mv([400, gy - 34], geo, 3) + mv(geo, pl, 1) + sat(...geo, 1, ["géostationnaire", "geostationary"]); }
      if (k === 2) s += [500, 550].map((x, i) => sats.slice(1, 4).map((q) => mv(q, [x, gy - 34], 2, i * 0.4)).join("") + ant(x, "")).join("") + ant(590, "") + range(3, (i) => { const q = (S.T * 0.5 + i / 3) % 1; return arc(590, gy - 34, 20 + q * 120, -80, 10, "s1", 2.6 * (1 - q) + 0.4); }).join("") + X(560, gy + 20, ["station GBAS, VHF", "GBAS station, VHF"], "m") + R(300, gy - 3, 170, 7, "f0");
      if (k === 0) s += X(pl[0], pl[1] + 44, ["comparaison à bord", "on-board comparison"], "m b c1 h") + C(pl[0], pl[1], 40, "s1 d", 2);
      return s + sats.map((q, i) => sat(...q, 2, i === 0 ? "GNSS" : "")).join("") + plane(...pl, 90, 0, { flip: true });
    },
  }],
  "radionav/gnss-pbn/pbn": [{
    t: ["RNAV, RNP et largeur de couloir", "RNAV, RNP and corridor width"],
    s: { n: { l: ["Spécification", "Specification"], o: [[10, "RNAV 10"], [5, "RNAV 5"], [2, "RNP 2"], [1, "RNP 1"], [0.3, "RNP APCH"], [0.1, "RNP AR"]], v: 1 }, e: { l: ["Écart latéral", "Cross-track error"], min: -3, max: 3, step: 0.1, v: 0.4, u: "NM" } },
    d: (S) => {
      const n = S.n, k = n >= 5 ? 130 / n / 1 : 90 / n;
      const y0 = 200;
      const W1 = min(180, n * k), W2 = min(190, 2 * n * k);
      const ye = y0 - S.e * k;
      let s = R(0, y0 - W2, 640, 2 * W2, "t0") + R(0, y0 - W1, 640, 2 * W1, "t4") + L(0, y0, 640, y0, "s0 d", 1.8) + L(0, y0 - W1, 640, y0 - W1, "s4", 1.8) + L(0, y0 + W1, 640, y0 + W1, "s4", 1.8);
      if (n < 5) s += L(0, y0 - W2, 640, y0 - W2, "s1 d", 1.6) + L(0, y0 + W2, 640, y0 + W2, "s1 d", 1.6) + X(630, y0 - W2 + fs(1.3), ["2 × RNP : limite d'alerte (confinement)", "2 × RNP: containment, alert limit"], "e c1 h");
      const f = (y) => Math.exp(-(((y - y0) / (W1 / 1.96)) ** 2) / 2);
      s += PL(range(81, (i) => { const y = y0 - W2 + (i / 40) * W2; return [70 + 130 * f(y), y]; }), "s2", 2.4) + X(78, y0 - 6, "95 %", "b c2 h") + X(630, y0 - W1 + fs(1.3), `± ${nf(n, n < 1 ? 1 : 0)} NM`, "e b c4 h") + planeTop(380, clamp(ye, 10, 390), 70, 90) + D(380, y0, 380, clamp(ye, 10, 390), `${nf(abs(S.e), 1)} NM`);
      return s;
    },
    r: (S) => [[["Dans la spécification", "Within specification"], abs(S.e) <= S.n ? ["oui", "yes"] : ["non", "no"], abs(S.e) <= S.n ? "ok" : "no"], [["Surveillance et alerte à bord", "On-board monitoring and alerting"], S.n >= 5 ? ["non exigée (RNAV)", "not required (RNAV)"] : ["exigée (RNP)", "required (RNP)"]], [["Emploi", "Use"], { 10: ["océanique", "oceanic"], 5: ["en route", "en route"], 2: ["en route, océanique", "en route, oceanic"], 1: ["SID, STAR", "SID, STAR"], 0.3: ["approche finale", "final approach"], 0.1: ["approche avec autorisation", "authorisation required"] }[S.n]]],
    c: ["Le nombre est la précision latérale tenue 95 % du temps de vol. RNP = RNAV + surveillance et alerte à bord. RNAV 1 existe aussi, sans surveillance de bord. Minimums RNP APCH : LNAV, LNAV/VNAV, LP, LPV.", "The number is the lateral accuracy kept 95% of the flight time. RNP = RNAV + on-board monitoring and alerting. RNAV 1 also exists, without on-board monitoring. RNP APCH minima: LNAV, LNAV/VNAV, LP, LPV."],
  }, {
    t: ["Virages et types de segments", "Turns and leg types"],
    i: [["Fly-by", ["Le virage commence avant le point pour rejoindre tangentiellement le segment suivant : cas normal.", "The turn starts before the waypoint to join the next leg tangentially: the normal case."]], ["Fly-over", ["Le point doit être survolé avant de virer : l'avion déborde puis revient. Symbole entouré d'un cercle.", "The waypoint must be overflown before turning: the aircraft overshoots, then comes back. Symbol inside a circle."]], [["RF", "RF"], ["Arc de rayon constant autour d'un centre publié : trajectoire sol répétable, utilisée en RNP AR.", "Constant-radius arc around a published centre: repeatable ground path, used in RNP AR."]]],
    an: true,
    d: (S) => {
      const Ps = [[70, 330], [330, 330], [520, 90]];
      const star = (x, y, c) => PG([[x, y - 13], [x + 4, y - 4], [x + 13, y], [x + 4, y + 4], [x, y + 13], [x - 4, y + 4], [x - 13, y], [x - 4, y - 4]], "f0") + (c ? C(x, y, 18, "s0", 2) : "");
      const u = [190 / 306, -240 / 306];
      const pathA = [[70, 330], [230, 330], ...range(12, (i) => { const t = (i + 1) / 13; const [a, b, c] = [[230, 330], [330, 330], [330 + u[0] * 100, 330 + u[1] * 100]]; return [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1]]; }), [330 + u[0] * 100, 330 + u[1] * 100], [520, 90]];
      const pathB = [[70, 330], [330, 330], [390, 322], [428, 292], [440, 250], [436, 215], [440, 191], [460, 165], [520, 90]];
      const pathC = [[70, 330], [200, 330], ...range(24, (i) => pol(200, 130, 200, 180 - ((i + 1) / 25) * 100)), [397, 96], [397, 60]];
      const q = [pathA, pathB, pathC][S.k];
      const tot = q.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - q[i][0], p[1] - q[i][1]), 0);
      let d = ((S.T * 60) % (tot + 60)), i = 0;
      while (i < q.length - 2 && d > Math.hypot(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1])) { d -= Math.hypot(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1]); i++; }
      const l = Math.hypot(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1]), f = min(1, d / l);
      const p = [lerp(q[i][0], q[i + 1][0], f), lerp(q[i][1], q[i + 1][1], f)];
      let s = S.k < 2 ? PL(Ps, "sm d", 1.6) + Ps.map((w, j) => star(...w, S.k === 1 && j === 1)).join("") : star(70, 330) + star(200, 330) + star(...pol(200, 130, 200, 80)) + C(200, 130, 4, "f0") + L(200, 130, ...pol(200, 130, 200, 130), "sm d", 1.4) + X(...pol(200, 130, 104, 126), "R", "b h", 1.2) + X(200, 116, ["centre publié", "published centre"], "m u");
      s += (S.k === 1 ? SP(pathB, "s1", 4) : PL(q, "s1", 4)) + planeTop(...p, 46, atan2(q[i + 1][0] - q[i][0], -(q[i + 1][1] - q[i][1])) / rad);
      return s;
    },
  }],
};
