// 033 Flight planning and monitoring
import { stack, SP, AR, X, L, P, PL, PG, R, C, E, G, A, D, N, at, arc, pol, plot, bars, plane, planeTop, hit, runway, cells, ground, sky, compass, cloud, nf, rad, sin, cos, tan, atan2, sqrt, abs, min, max, PI, clamp, lerp, range, tab, two, hdg, isaT, isaP, sigma, sound, tas, fs, isSmall, tr } from "./kit.js";

const wca = (trk, v, wd, ws) => Math.asin(clamp((ws * sin((wd - trk) * rad)) / v, -1, 1)) / rad;
const gsOf = (trk, v, wd, ws) => v * cos(wca(trk, v, wd, ws) * rad) - ws * cos((wd - trk) * rad);
const hm = (min) => `${Math.floor(min / 60)} h ${two(Math.floor(min % 60))}`;
const star = (x, y, r = 8, c = "f0") => PG(range(8, (i) => pol(x, y, i % 2 ? r * 0.38 : r, i * 45)), c);
const tri = (x, y, r = 9, c = "fs s0") => PG(range(3, (i) => pol(x, y, r, i * 120)), c, 1.8);
// form with clickable cells: [key index, x, y, w, h, text, size]
const cell = (S, i, x, y, w, h, t, o = "", k = 1) => hit("k", i, R(x, y, w, h, S.k === i ? "t1 s1" : "fs sm", 0, S.k === i ? 2.4 : 1.2) + X(x + 8, y + h / 2, t, `n v ${S.k === i ? "b c1" : ""} ${o}`, k));

export default {
  "prep/carburant/politique": [{
    t: ["Construire l'emport de carburant", "Building the fuel load"],
    s: { d: { l: ["Distance", "Distance"], min: 300, max: 6000, step: 100, v: 3000, u: "NM" }, w: { l: ["Vent moyen (+ arrière)", "Mean wind (+ tail)"], min: -80, max: 80, step: 5, v: -20, u: "kt" }, a: { l: ["Dégagement", "Alternate"], min: 0, max: 300, step: 10, v: 120, u: "NM" }, c: { l: ["Réserve de route", "Contingency"], o: [[5, "5 %"], [3, "3 % (ERA)"]], v: 5 }, x: { l: ["Supplément du commandant", "Commander's extra"], min: 0, max: 6, step: 0.5, v: 1, u: "t" } },
    d: (S) => {
      const q = fuel(S);
      const rows = [[["roulage", "taxi"], q.taxi, 0], [["étape", "trip"], q.trip, 2], [["réserve de route", "contingency"], q.cont, 1], [["dégagement", "alternate"], q.alt, 3], [["réserve finale 30 min", "final reserve 30 min"], q.fin, 1], [["supplément", "extra"], S.x, 4]];
      const tot = rows.reduce((a, r) => a + r[1], 0);
      const cls = ["f0", "f2", "f3", "t3 s3", "f1", "f4"];
      let y = 400; const k = 330 / Math.max(tot, 20);
      let s = "", ly = 400;
      rows.forEach(([l, v], i) => { const h = v * k; y -= h; s += R(70, y, 110, Math.max(1, h - 1.5), cls[i], 2, 1.2); });
      s += R(70, 60, 110, 340, "s0", 4, 1.8);
      rows.forEach(([l, v], i) => { const yy = 384 - i * 52; s += R(230, yy - 12, 16, 16, cls[i], 3, 1.2) + X(256, yy + 2, l, "", 1.05) + X(600, yy + 2, `${nf(v, 1)} t`, "e b", 1.1) + L(256, yy + 14, 600, yy + 14, "sg", 1); });
      void ly;
      return s + X(125, 46, `${nf(tot, 1)} t`, "m b", 1.35) + X(256, 66, ["carburant au bloc", "block fuel"], "b", 1.1) + X(600, 66, `${nf(tot, 1)} t`, "e b c1", 1.25);
    },
    r: (S) => { const q = fuel(S); return [[["Temps de vol", "Trip time"], hm(q.t * 60)], [["Consommation moyenne", "Mean fuel flow"], `${nf(q.trip / q.t, 1)} t/h`], [["Minimum réglementaire", "Regulatory minimum"], `${nf(q.taxi + q.trip + q.cont + q.alt + q.fin, 1)} t`]]; },
    c: ["Réserve de route : 5 % de l'étape (3 % avec un aérodrome de dégagement en route), jamais moins de 5 min d'attente à 1 500 ft. Réserve finale : 30 min à 1 500 ft en ISA pour un moteur à turbine, 45 min pour un moteur à pistons. Consommation simplifiée.", "Contingency: 5% of trip fuel (3% with an en-route alternate), never less than 5 min holding at 1,500 ft. Final reserve: 30 min at 1,500 ft in ISA for turbine engines, 45 min for pistons. Simplified fuel burn."],
  }],
  "prep/carburant/conversions": [{
    t: ["Volume, masse, densité", "Volume, mass, density"],
    s: { v: { l: ["Volume", "Volume"], min: 0, max: 212, step: 1, v: 100, u: "L" }, f: { l: ["Carburant", "Fuel"], o: [[0.72, "AVGAS 100LL"], [0.8, "JET A-1"]], v: 0.72 } },
    d: (S) => {
      const kg = S.v * S.f;
      const rows = [[["litres", "litres"], S.v, 1], [["US gallons (÷ 3,785)", "US gallons (÷ 3.785)"], S.v / 3.785, 1], [["gallons impériaux (÷ 4,546)", "imperial gallons (÷ 4.546)"], S.v / 4.546, 1], [["kilogrammes (× densité)", "kilograms (× density)"], kg, 0], [["livres (× 2,2046)", "pounds (× 2.2046)"], kg * 2.2046, 0]];
      const c = S.f < 0.75 ? 2 : 3;
      return R(50, 60, 130, 330, "fs s0", 10, 2.2) + R(52, 388 - (S.v / 212) * 326, 126, (S.v / 212) * 326, `t${c}`) + L(52, 388 - (S.v / 212) * 326, 178, 388 - (S.v / 212) * 326, `s${c}`, 2.4) + X(115, 412 + 6, S.f < 0.75 ? ["bleu", "blue"] : ["incolore à paille", "clear to straw"], "m u") + rows.map(([l, v, vol], i) => { const y = 92 + i * 66; return X(230, y, l, "u") + X(600, y + 2, nf(v, 1), `e b ${vol ? "" : "c1"}`, 1.7) + L(230, y + 16, 600, y + 16, "sg", 1); }).join("");
    },
    r: (S) => [[["Autonomie à 34 L/h (172S)", "Endurance at 34 L/h (172S)"], S.f < 0.75 ? hm((S.v / 34) * 60) : "–"], [["Densité", "Density"], nf(S.f, 2)]],
    c: ["Densité : AVGAS 0,72, JET A-1 0,80 à 15 °C ; elle varie avec la température. Le litre et le gallon mesurent un volume, le kilogramme et la livre une masse : l'énergie dépend de la masse.", "Density: AVGAS 0.72, JET A-1 0.80 at 15 °C; it varies with temperature. Litres and gallons measure volume, kilograms and pounds mass: energy depends on mass."],
  }],

  "prep/edto/edto": [{
    t: ["Zone EDTO sur l'Atlantique", "EDTO area over the Atlantic"],
    s: { t: { l: ["Temps de déroutement approuvé", "Approved diversion time"], min: 60, max: 370, step: 10, v: 120, u: "min" }, v: { l: ["Vitesse un moteur en panne", "One-engine speed"], min: 350, max: 440, step: 5, v: 400, u: "kt" } },
    d: (S) => {
      const px = (lo, la) => [40 + ((lo + 75) / 75) * 570, 400 - ((la - 35) / 32) * 350];
      const nm = (350 / 32) / 60; // px per NM (latitude)
      const ap = [["CYQX", -54.6, 48.9], ["BIKF", -22.6, 64], ["LPLA", -27.1, 38.8], ["EINN", -8.9, 52.7]];
      const r = (S.t / 60) * S.v * nm, r60 = S.v * nm;
      const cid = "edz";
      let s = R(0, 0, 640, 440, "sea") + `<clipPath id="${cid}"><rect width="640" height="440"/></clipPath><g clip-path="url(#${cid})">` + P("M0 60L60 40L110 90L160 130L198 210L190 250L150 262L120 300L70 330L0 360Z", "gnd s0", 1.4) + P("M405 58Q440 38 470 62Q470 86 430 88Q405 82 405 58Z", "gnd s0", 1.4) + P("M526 190Q545 176 556 200Q556 226 536 228Q522 216 526 190Z", "gnd s0", 1.4) + P("M570 120Q596 110 600 160L630 220L600 240L574 226L590 190Z", "gnd s0", 1.4) + P("M590 320L640 300V440H580Z", "gnd s0", 1.4) + P("M250 0L300 60L352 0Z", "gnd s0", 1.4);
      s += `<g opacity=".85">${ap.map((a) => C(...px(a[1], a[2]), r, "t4")).join("")}</g>` + ap.map((a) => C(...px(a[1], a[2]), r, "s4", 1.6) + C(...px(a[1], a[2]), r60, "s0 d", 1.2)).join("") + "</g>";
      const q = range(41, (i) => { const t = i / 40; return px(-52 + 40 * t, 48 + 5.5 * t + 3.2 * sin(t * PI)); });
      const free = q.map((p) => ap.some((a) => Math.hypot(p[0] - px(a[1], a[2])[0], p[1] - px(a[1], a[2])[1]) <= r));
      for (let i = 0; i < 40; i++) s += L(...q[i], ...q[i + 1], free[i] && free[i + 1] ? "s0" : "s1", 4);
      return s + ap.map((a) => { const p = px(a[1], a[2]); return C(...p, 5, "f0") + X(p[0], p[1] - 10, a[0], "m b h"); }).join("") + planeTop(...q[22], 34, 78);
    },
    r: (S) => [[["Rayon un moteur", "One-engine radius"], `${nf((S.t / 60) * S.v)} NM`], [["Seuil (biréacteur)", "Threshold (twin)"], `60 min, ${nf(S.v)} NM`]],
    n: (S) => (S.t < 90 ? ["Route magenta : hors des cercles, vol non autorisé sur cette route directe.", "Magenta track: outside the circles, not permitted on this direct route."] : ["Au-delà des cercles pointillés (60 min) : vol EDTO, avec aérodromes de dégagement et carburant critique.", "Beyond the dashed circles (60 min): EDTO flight, with alternates and critical fuel."]),
    c: ["Carburant critique : au point le plus défavorable, on compare dépressurisation, panne moteur et les deux à la fois ; le plus fort besoin est embarqué. L'A350-900 est certifié jusqu'à 370 min. Carte schématique.", "Critical fuel: at the most adverse point, compare depressurisation, engine failure and both together; the highest requirement is carried. The A350-900 is certified up to 370 min. Schematic chart."],
  }],
  "prep/edto/pet-psr": [{
    t: ["Point équitemps et point de non-retour", "Point of equal time and point of safe return"],
    s: { d: { l: ["Distance", "Distance"], min: 500, max: 4000, step: 50, v: 2000, u: "NM" }, v: { l: ["Vitesse vraie", "True airspeed"], min: 100, max: 490, step: 5, v: 450, u: "kt" }, w: { l: ["Vent (+ arrière à l'aller)", "Wind (+ tail outbound)"], min: -80, max: 80, step: 5, v: 50, u: "kt" }, e: { l: ["Autonomie (hors réserves)", "Safe endurance"], min: 2, max: 14, step: 0.25, v: 6, u: "h" } },
    d: (S) => {
      const O = S.v + S.w, H = S.v - S.w; const pet = (S.d * H) / (O + H), psr = min(S.d, (S.e * O * H) / (O + H));
      const x = (n) => 60 + (n / S.d) * 520, y = 170;
      let s = L(60, y, 580, y, "s0 d", 2) + C(60, y, 8, "f0") + C(580, y, 8, "f0") + X(60, y + 34, "A", "m b", 1.4) + X(580, y + 34, "B", "m b", 1.4);
      s += L(60, y - 14, x(pet), y - 14, "s2", 4) + L(x(pet), y - 14, 580, y - 14, "s4", 4) + L(x(pet), 60, x(pet), y + 20, "s2", 2.4) + X(x(pet), 50, `PET ${nf(pet)} NM`, "m b c2 h", 1.15) + L(x(psr), y - 20, x(psr), 268, "s1", 2.4) + X(clamp(x(psr), 90, 550), 292, `${tr(["PNR", "PSR"])} ${nf(psr)} NM`, "m b c1 h", 1.15) + planeTop(x(pet), y, 40, 90);
      s += X((60 + x(pet)) / 2, y - 26, [`retour : ${hm((pet / H) * 60)}`, `return: ${hm((pet / H) * 60)}`], "m c2 h") + X((580 + x(pet)) / 2, y - 26, [`poursuite : ${hm(((S.d - pet) / O) * 60)}`, `continue: ${hm(((S.d - pet) / O) * 60)}`], "m c4 h") + A(320 - S.w * 0.9, 340, 320 + S.w * 0.9, 340, 0, S.w ? 4 : 0.01) + X(320, 372, [`vent ${nf(abs(S.w))} kt`, `wind ${nf(abs(S.w))} kt`], "m b");
      return s;
    },
    r: (S) => { const O = S.v + S.w, H = S.v - S.w; const p = (S.e * O * H) / (O + H); return [["O", `${O} kt`], ["H", `${H} kt`], [["PET", "PET"], `${hm(((S.d * H) / (O + H) / O) * 60)}`], [["PNR", "PSR"], `${hm((p / O) * 60)}`, p >= S.d ? "ok" : ""]]; },
    c: ["PET = D × H / (O + H) ; PNR = E × O × H / (O + H). Le PET ne dépend pas du carburant et se déplace vers le vent. Tout vent, de face ou arrière, rapproche le PNR du départ.", "PET = D × H / (O + H); PSR = E × O × H / (O + H). The PET does not depend on fuel and moves into wind. Any wind, head or tail, brings the PSR closer to departure."],
  }],

  "prep/navigation/nav-vfr": [{
    t: ["Préparer une navigation en Cessna 172", "Planning a Cessna 172 cross-country"],
    s: { l: { l: ["Branche", "Leg"], o: [[0, "A → B"], [1, "B → C"], [2, "C → D"]], v: 0 }, d: { l: ["Vent du", "Wind from"], min: 0, max: 350, step: 10, v: 240, f: (v) => `${hdg(v)}°` }, w: { l: ["Force", "Speed"], min: 0, max: 40, step: 1, v: 18, u: "kt" } },
    d: (S) => {
      const W0 = [[80, 330], [230, 150], [430, 110], [560, 300]], nm = 0.2;
      const legs = [0, 1, 2].map((i) => { const [a, b] = [W0[i], W0[i + 1]]; const t = (atan2(b[0] - a[0], -(b[1] - a[1])) / rad + 360) % 360; const d = Math.hypot(b[0] - a[0], b[1] - a[1]) * nm; const x = wca(t, 115, S.d, S.w), g = gsOf(t, 115, S.d, S.w); return { t, d, x, g, m: (d / g) * 60 }; });
      let s = R(0, 0, 640, 345, "t0") + P("M0 210Q120 250 260 236T640 200", "s2", 3) + P("M300 0Q330 120 390 200T520 345", "sm", 5) + P("M300 0Q330 120 390 200T520 345", "sp", 2.4) + P("M330 230q50 -30 90 6q20 50 -50 50q-60 -10 -40 -56Z", "t4") + P("M40 90q30 -24 70 -4q26 26 -10 40q-56 8 -60 -36Z", "t4") + C(505, 190, 66, "s2 d", 2) + X(505, 142, ["zone D", "class D"], "m c2 b h") + X(505, 142 + fs(1.3), "SFC – 2 500".replace(" 5", tr([" 5", ",5"])), "m c2 h", 0.9);
      s += legs.map((g, i) => L(...W0[i], ...W0[i + 1], i === S.l ? "s1" : "s0", i === S.l ? 5 : 2.4)).join("") + W0.map((p, i) => C(...p, 9, "fs s0", 2.4) + X(p[0] + (i > 1 ? 14 : -14), p[1] - 12, "ABCD"[i], `b h ${i > 1 ? "" : "e"}`, 1.3)).join("");
      const a = W0[S.l], b = W0[S.l + 1], g = legs[S.l]; s += planeTop(lerp(a[0], b[0], 0.45), lerp(a[1], b[1], 0.45), 46, g.t + g.x, { kind: "ga" }) + A(40 + 28 * sin(S.d * rad), 46 - 28 * cos(S.d * rad), 40 - 28 * sin(S.d * rad), 46 + 28 * cos(S.d * rad), 0, 4) + X(78, 40, `${hdg(S.d)}/${S.w}`, "b h");
      const c = ["", ["Rv", "TT"], ["d", "WCA"], ["Cv", "TH"], ["NM", "NM"], ["Vs", "GS"], ["min", "min"], "L"]; const cw = 640 / 8;
      s += c.map((t, i) => X(cw * i + cw / 2, 366, t, "m u")).join("") + legs.map((g, i) => (i === S.l ? R(0, 374 + i * 22, 640, 21, "t1") : "") + [`${"ABC"[i]}→${"BCD"[i]}`, hdg(g.t), `${g.x > 0 ? "+" : "−"}${nf(abs(g.x))}`, hdg(g.t + g.x), nf(g.d), nf(g.g), nf(g.m), nf((g.m / 60) * 34)].map((t, j) => X(cw * j + cw / 2, 390 + i * 22, t, `m n ${i === S.l ? "b" : ""}`, isSmall() ? 0.9 : 1)).join("")).join("");
      return s;
    },
    c: ["115 kt, 34 L/h (croisière normale indicative du 172S). Au-dessus de 3 000 ft sol ou eau, niveaux semi-circulaires VFR : route magnétique 000 à 179° impair + 500, 180 à 359° pair + 500. Réserve de jour : 30 min, de nuit 45 min, au moins 10 min pour un vol local.", "115 kt, 34 L/h (indicative 172S normal cruise). Above 3,000 ft above ground or water, VFR semi-circular levels: magnetic track 000 to 179° odd + 500, 180 to 359° even + 500. Reserve: 30 min by day, 45 min at night, at least 10 min for a local flight."],
  }],
  "prep/navigation/toc-tod": [{
    t: ["Profil : T/C, croisière, T/D", "Profile: T/C, cruise, T/D"],
    s: { h: { l: ["Niveau de croisière", "Cruise level"], min: 100, max: 410, step: 10, v: 350, f: (v) => `FL${v}` }, w: { l: ["Vent (+ arrière)", "Wind (+ tail)"], min: -80, max: 80, step: 5, v: 30, u: "kt" }, d: { l: ["Distance", "Distance"], min: 300, max: 2000, step: 50, v: 700, u: "NM" } },
    d: (S) => {
      const q = prof(S); const p = plot({ x: [0, S.d], y: [0, 450], xt: S.d > 1000 ? 500 : 100, yt: 100, xl: "NM", yl: "FL" });
      return p.ax + p.p([[0, 0], [q.toc, S.h], [S.d - q.tod, S.h], [S.d, 0]], "s1", 4) + p.dot(q.toc, S.h, 1, "T/C") + p.dot(S.d - q.tod, S.h, 1, "T/D", "e") + plane(p.X(S.d / 2), p.Y(S.h) - 14, 64) + p.v(q.toc, "sm d") + p.v(S.d - q.tod, "sm d") + X(p.X(q.toc / 2), p.Y(20), hm(q.tc), "m b h") + X(p.X((q.toc + S.d - q.tod) / 2), p.Y(20), hm(q.cr), "m b h") + X(p.X(S.d - q.tod / 2), p.Y(20), hm(q.td), "m b h");
    },
    r: (S) => { const q = prof(S); return [[["Montée", "Climb"], `${nf(q.toc)} NM`], [["Descente", "Descent"], `${nf(q.tod)} NM`], [["Temps total", "Total time"], hm(q.tc + q.cr + q.td)]]; },
    c: ["Distance de montée = temps × (TAS moyenne ± vent). La TAS moyenne de montée se prend aux 2/3 de l'altitude, celle de descente à la moitié. Le vent arrière allonge la montée et avance le début de descente.", "Climb distance = time × (mean TAS ± wind). Take the mean climb TAS at 2/3 of the altitude, descent TAS at 1/2. A tailwind lengthens the climb and brings the top of descent earlier."],
  }],
  "prep/navigation/cartes-ifr": [{
    t: ["Lire une carte d'approche", "Reading an approach chart"],
    i: [[["Bandeau", "Briefing strip"], ["Procédure, fréquence, axe final, altitude de contrôle, DA, altitude d'aérodrome, approche interrompue : à lire dans cet ordre avant l'approche.", "Procedure, frequency, final course, check altitude, DA, aerodrome elevation, missed approach: read in this order before the approach."]], [["Vue en plan", "Plan view"], ["Trajectoires, points, attente, obstacles et MSA (rayon de 25 NM, marge de 1 000 ft).", "Tracks, fixes, holding, obstacles and MSA (25 NM radius, 1,000 ft clearance)."]], [["Coupe verticale", "Profile view"], ["Altitudes minimales par segment, FAP, plan de 3°, point d'approche interrompue.", "Minimum altitudes by segment, FAP, 3° path, missed approach point."]], [["Minimums", "Minima"], ["DA(H) et RVR selon la catégorie de l'avion (A à D) et l'équipement en service. A350 : catégorie C ou D selon la masse ; Cessna 172 : A.", "DA(H) and RVR by aircraft category (A to D) and serviceable equipment. A350: category C or D depending on mass; Cessna 172: A."]]],
    d: (S) => {
      const on = (i) => (S.k === i ? "t1 s1" : "fs s0"), w = (i) => (S.k === i ? 2.6 : 1.4);
      const bx = [["ILS Z 27", "110.30"], [tr(["axe", "course"]), "267°"], ["GP 5 NM", "1 990"], ["DA(H)", "590 (200)"], [tr(["alt. ad", "elev."]), "390"]];
      let s = hit("k", 0, R(20, 10, 600, 62, on(0), 0, w(0)) + bx.map(([a, b], i) => (i ? L(20 + i * 120, 10, 20 + i * 120, 72, "s0", 1) : "") + X(80 + i * 120, 34, a, "m u", 0.9) + X(80 + i * 120, 58, b, "m b", 1.02)).join(""));
      s += hit("k", 1, R(20, 80, 600, 180, on(1), 0, w(1)) + R(70, 178, 60, 6, "f0") + PG([[130, 181], [400, 170], [400, 192]], "t0 s0", 1.4) + L(130, 181, 560, 181, "s0", 2.2) + star(340, 181) + X(340, 206, "FAP D5.0", "m b h", 0.92) + star(500, 181) + X(500, 206, "IF D10", "m b h", 0.92) + P("M560 181h30a14 14 0 0 0 0-28h-50a14 14 0 0 0 0 28", "s0", 1.8) + PL([[70, 181], [48, 181], [36, 150], [60, 120], [170, 104]], "s1 d", 2) + X(250, 160, "267°", "m b h") + C(250, 118, 22, "sm", 1.2) + X(250, 119, "2 300", "m v b", 0.82) + PG([[300, 246], [306, 230], [312, 246]], "f0") + X(318, 246, "1 120", "h", 0.85));
      s += hit("k", 2, R(20, 268, 600, 98, on(2), 0, w(2)) + L(20, 352, 620, 352, "s0", 1.6) + R(70, 349, 50, 5, "f0") + PL([[600, 292], [500, 292], [340, 292], [122, 349]], "s0", 2.6) + PL([[136, 345], [100, 330], [50, 290]], "s1 d", 2) + X(420, 288, "2 000", "m b h") + X(250, 312, "3.0°", "b h") + X(136, 340, "", "") + L(340, 292, 340, 352, "sm d", 1) + L(500, 292, 500, 352, "sm d", 1));
      const c = [["CAT", "A · B", "C", "D"], ["ILS", "590 (200)", "590 (200)", "590 (200)"], ["RVR", "550 m", "550 m", "550 m"]];
      s += hit("k", 3, R(20, 374, 600, 60, on(3), 0, w(3)) + c.map((r, j) => r.map((t, i) => X(95 + i * 150, 390 + j * 18, t, `m ${j && i ? "" : "u"} ${S.k === 3 && j && i ? "b" : ""}`, 0.92)).join("")).join(""));
      return s;
    },
    c: ["Carte fictive. Touchez une zone. Les niveaux de vol en route IFR : route magnétique 000 à 179° impairs, 180 à 359° pairs (France : axe 090/270).", "Fictitious chart. Touch an area. IFR en-route levels: magnetic track 000 to 179° odd, 180 to 359° even (France: 090/270 axis)."],
  }],
  "prep/plan/fpl": [{
    t: ["Le formulaire de plan de vol", "The flight plan form"],
    i: [["7", ["Identification : indicatif radio de l'avion ou immatriculation, sans tiret, 7 caractères au plus.", "Aircraft identification: radio call sign or registration, no hyphen, 7 characters at most."]], ["8", ["Règles de vol (I, V, Y : IFR puis VFR, Z : VFR puis IFR) et type de vol (S régulier, N non régulier, G général, M militaire, X autre).", "Flight rules (I, V, Y: IFR then VFR, Z: VFR then IFR) and type (S scheduled, N non-scheduled, G general, M military, X other)."]], ["9", ["Nombre (si plusieurs), type OACI, catégorie de sillage : L, M, H ou J.", "Number (if more than one), ICAO type, wake category: L, M, H or J."]], ["10", ["Équipement de communication, navigation, approche / surveillance. S : équipement standard (VHF, VOR, ILS).", "Communication, navigation, approach equipment / surveillance. S: standard equipment (VHF, VOR, ILS)."]], ["13", ["Aérodrome de départ et heure estimée de départ du bloc (EOBT), UTC.", "Departure aerodrome and estimated off-block time (EOBT), UTC."]], ["15", ["Vitesse (N : nœuds, M : Mach, K : km/h), niveau (F, A, VFR) et route, avec changements en route.", "Speed (N: knots, M: Mach, K: km/h), level (F, A, VFR) and route, with en-route changes."]], ["16", ["Destination, durée totale estimée (EET), dégagements.", "Destination, total estimated elapsed time (EET), alternates."]], ["18", ["Renseignements divers : PBN/, DOF/, REG/, EET/, SEL/, RMK/. 0 si rien.", "Other information: PBN/, DOF/, REG/, EET/, SEL/, RMK/. 0 if none."]], ["19", ["Autonomie, personnes à bord, équipement de survie. N'est pas transmis avec le message mais conservé.", "Endurance, persons on board, survival equipment. Not transmitted with the message but kept available."]]],
    d: (S) => {
      const q = isSmall() ? 0.9 : 1.1;
      const c = (i, x, y, w, h, n, t) => cell(S, i, x, y, w, h, t, "", q) + X(x + w - 6, y + 14, n, "e u", 0.85);
      return X(20, 26, "FPL", "b n", 1.3) + c(0, 20, 40, 200, 46, "7", "ABC256") + c(1, 220, 40, 130, 46, "8", "I S") + c(2, 350, 40, 270, 46, "9", "A359 / H") + c(3, 20, 90, 600, 46, "10", "SDE2E3FGHIJ1RWXYZ / LB1D1") + c(4, 20, 140, 600, 46, "13", "LFPG 1130") + c(5, 20, 190, 600, 72, "15", ["M085F350 OKASI UT225 VEDUS\nDCT BUBLI/M085F370 UM728 DOPEN", "M085F350 OKASI UT225 VEDUS\nDCT BUBLI/M085F370 UM728 DOPEN"]).replace(/dy="[^"]*"/, (m) => m) + c(6, 20, 266, 600, 46, "16", "FAOR 1035 FALA FABL") + c(7, 20, 316, 600, 46, "18", "PBN/A1B1C1D1L1S2 DOF/261222") + c(8, 20, 366, 600, 46, "19", "E/1215 P/310 R/UVE");
    },
    c: ["Touchez une case. Dépôt au plus tard 60 min avant l'EOBT (3 h si le vol est soumis à une régulation de débit), au plus tôt 120 h avant. Tout retard de plus de 30 min se signale (15 min pour l'ATFM IFR). Indicatif et route fictifs.", "Touch an item. File at the latest 60 min before EOBT (3 h if subject to flow management), at the earliest 120 h before. Notify delays over 30 min (15 min for IFR under ATFM). Fictitious call sign and route."],
  }],
  "prep/plan/briefing": [{
    t: ["Décoder un NOTAM", "Decoding a NOTAM"],
    i: [["A1234/26", ["Série, numéro et année. NOTAMN : nouveau, R : remplace, C : annule.", "Series, number and year. NOTAMN: new, R: replaces, C: cancels."]], ["Q)", ["Ligne de qualification : FIR, code (MRLC : piste fermée), type de vol, portée, niveaux, coordonnées et rayon.", "Qualifier line: FIR, code (MRLC: runway closed), traffic, scope, levels, coordinates and radius."]], ["A)", ["Lieu : indicateur OACI de l'aérodrome ou de la FIR.", "Location: ICAO indicator of the aerodrome or FIR."]], ["B)", ["Début de validité : année, mois, jour, heure UTC.", "Start of validity: year, month, day, UTC time."]], ["C)", ["Fin de validité. EST : estimée, PERM : permanent.", "End of validity. EST: estimated, PERM: permanent."]], ["D)", ["Horaires d'activité à l'intérieur de la période.", "Schedule within the period."]], ["E)", ["Texte en langage clair abrégé.", "Text in abbreviated plain language."]], ["F) G)", ["Limites inférieure et supérieure de la zone concernée.", "Lower and upper limits of the affected area."]]],
    d: (S) => {
      const t = ["(A1234/26 NOTAMN", "Q) LFFF/QMRLC/IV/NBO/A/000/999/4901N00233E005", "A) LFXX", "B) 2612230600", "C) 2612231600 EST", "D) DAILY 0600-1600", "E) RWY 08L/26R CLSD DUE TO MAINT", "F) SFC   G) UNL)"];
      const k = isSmall() ? 0.86 : 1.2;
      return t.map((v, i) => hit("k", i, R(20, 14 + i * 34, 600, 30, S.k === i ? "t1 s1" : "fs sg", 3, S.k === i ? 2 : 1) + X(30, 30 + i * 34, v, `n v ${S.k === i ? "b c1" : ""}`, k))).join("") + (() => { const y = 362; const a = S.k; return R(40, y - 30, 380, 14, "asphalt") + R(90, y + 26, 380, 14, "asphalt") + X(40, y - 38, "08L", "u h") + X(420, y - 38, "26R", "e u h") + X(90, y + 58, "08R", "u h") + X(470, y + 58, "26L", "e u h") + (a === 6 || a === 1 ? range(3, (i) => L(120 + i * 100, y - 40, 146 + i * 100, y - 6, "s1", 5) + L(146 + i * 100, y - 40, 120 + i * 100, y - 6, "s1", 5)).join("") : "") + (a >= 3 && a <= 5 ? R(500, y - 40, 120, 80, "t3 s3", 4, 1.6) + X(560, y - 14, ["23 déc.", "23 Dec"], "m b") + X(560, y + 12, "06:00", "m b") + X(560, y + 30, "→ 16:00", "m b") : ""); })();
    },
    c: ["NOTAM fictif. Touchez une ligne. Le dossier de vol réunit aussi les suppléments AIP, SNOWTAM (validité 8 h), ASHTAM, météo, plan de vol exploitation et devis de masse.", "Fictitious NOTAM. Touch a line. The flight folder also holds AIP supplements, SNOWTAM (valid 8 h), ASHTAM, weather, operational flight plan and load sheet."],
  }],
  "prep/plan/altitudes": [{
    t: ["MEA, MOCA, MORA, MSA", "MEA, MOCA, MORA, MSA"],
    i: [["MOCA", ["Altitude minimale de franchissement d'obstacles sur la route : marge de 1 000 ft (2 000 ft en montagne). Réception radio garantie seulement à 22 NM du VOR (convention américaine).", "Minimum obstacle clearance altitude on the route: 1,000 ft margin (2,000 ft in mountains). Signal reception only within 22 NM of the VOR (US convention)."]], ["MEA", ["Altitude minimale en route : MOCA + couverture des moyens radio et communications.", "Minimum en-route altitude: MOCA + navigation and communication coverage."]], [["MORA route", "Route MORA"], ["10 NM de part et d'autre de la route : + 1 000 ft si le relief est ≤ 5 000 ft, + 2 000 ft au-dessus.", "10 NM either side of the route: + 1,000 ft if terrain ≤ 5,000 ft, + 2,000 ft above."]], [["MORA grille", "Grid MORA"], ["Même marge pour un carré de 1° de latitude et de longitude.", "Same margin for a square of 1° of latitude and longitude."]], ["MSA", ["25 NM autour d'un moyen radio, marge de 1 000 ft. Utilisable en urgence, ne garantit pas la réception radio.", "25 NM around a radio aid, 1,000 ft margin. For emergency use, does not guarantee radio reception."]]],
    d: (S) => {
      const gy = 390, Y = (h) => gy - h * 0.036; const peak = [[0, 900], [70, 1600], [130, 2600], [190, 5200], [225, 6100], [260, 4700], [330, 2400], [400, 3300], [450, 3900], [500, 2800], [560, 1700], [640, 1200]];
      const lv = [6100 + 2000, 9200, 8100, 8100, 5200][S.k], span = [[40, 560], [40, 560], [40, 560], [100, 370], [400, 600]][S.k];
      let s = sky() + P(`M0 ${gy}${peak.map(([x, h]) => `L${x} ${Y(h)}`).join("")}V440H0Z`, "gnd s0", 1.8);
      const vor = (x, h, n) => PG(range(6, (i) => pol(x, Y(h) - 14, 11, i * 60 + 30)), "fs s0", 2) + X(x, Y(h) - 32, n, "m b h");
      s += vor(40, 1200, "") + vor(560, 1700, "");
      if (S.k === 1) s += PG([[40, Y(1200) - 14], [330, 10], [640, 10], [640, 40]], "t2") + PG([[560, Y(1700) - 14], [270, 10], [0, 10], [0, 40]], "t2");
      if (S.k === 3) s += R(100, 40, 270, gy - 40, "t3 s3 d", 0, 1.6);
      if (S.k === 4) s += R(400, 40, 240, gy - 40, "t4 s4 d", 0, 1.6);
      const pk = S.k === 4 ? [450, 3900] : [225, 6100];
      s += L(span[0], Y(lv), span[1], Y(lv), "s1", 4) + D(pk[0], Y(lv), pk[0], Y(pk[1]), S.k === 4 ? "1 000 ft" : S.k === 1 ? "≥ 2 000 ft" : "2 000 ft", "s1", "m h b") + X(span[1] - 4, Y(lv) - 10, `${["MOCA", "MEA", "MORA", "MORA", "MSA"][S.k]} ${nf(S.k === 4 ? 4900 : lv)} ft`, "e b c1 h", 1.2);
      return s + plane(S.k === 4 ? 560 : 330, Y(S.k === 4 ? 4900 : lv) - 12 - (S.k === 4 ? 0 : 0), 60);
    },
    on: () => {},
  }],
  "prep/plan/suivi": [{
    t: ["Suivi du carburant en vol", "In-flight fuel monitoring"],
    s: { x: { l: ["Position", "Position"], min: 0, max: 100, step: 1, v: 45, u: "%" }, e: { l: ["Écart de consommation", "Fuel burn deviation"], min: -5, max: 15, step: 0.5, v: 5, u: "%" } },
    d: (S) => {
      const T = 42, R0 = 5.4, bl = 49.5; // trip, alternate + final reserve, at take-off
      const plan = (x) => bl - T * x, act = (x) => bl - T * x * (1 + S.e / 100), need = (x) => R0 + T * (1 - x);
      const p = plot({ x: [0, 100], y: [0, 55], xt: 20, yt: 10, xl: ["distance parcourue (%)", "distance flown (%)"], yl: ["carburant (t)", "fuel (t)"] });
      const eta = act(S.x / 100) - T * (1 - S.x / 100) * (1 + S.e / 100);
      return p.ax + p.area((x) => 2.4, "t1") + p.hl(2.4, "s1 d", ["réserve finale", "final reserve"], "") + p.hl(R0, "s3 d", ["réserve finale + dégagement", "final reserve + alternate"], "") + p.f((x) => plan(x / 100), "sm d", { w: 2 }) + p.f((x) => act(x / 100), "s2", { b: S.x, w: 4 }) + p.p([[S.x, act(S.x / 100)], [100, eta]], "s1 d", 3) + p.dot(S.x, act(S.x / 100), 2, `${nf(act(S.x / 100), 1)} t`) + p.dot(100, eta, 1, `${nf(eta, 1)} t`, "e");
    },
    r: (S) => { const e = 49.5 - 42 * (1 + S.e / 100); return [[["À l'arrivée", "On arrival"], `${nf(e, 1)} t`, e < 2.4 ? "no" : e < 5.4 ? "wa" : "ok"], [["Décision", "Decision"], e >= 5.4 ? ["poursuivre", "continue"] : e >= 2.4 ? ["dérouter ou s'engager à destination", "divert or commit to destination"] : "MAYDAY FUEL", e >= 5.4 ? "ok" : e >= 2.4 ? "wa" : "no"]]; },
    c: ["Relever carburant et heure à chaque point, au moins toutes les 60 min. « MINIMUM FUEL » : tout changement de clairance entamerait la réserve finale. « MAYDAY FUEL » : l'atterrissage se fera sous la réserve finale.", "Check fuel and time at each waypoint, at least every 60 min. \"MINIMUM FUEL\": any change of clearance would use final reserve. \"MAYDAY FUEL\": landing will be below final reserve."],
  }],
};
function fuel(S) {
  const gs = 485 + S.w, t = S.d / gs + 0.25, trip = t * 5.9 + 1.4, cont = max(trip * S.c / 100, 0.4), alt = S.a ? S.a * 0.0155 + 0.8 : 0;
  return { t, taxi: 0.4, trip, cont, alt, fin: 2.4 };
}
function prof(S) {
  const tc = S.h / 100 * 6.2 * (S.h / 350) ** 0.3, toc = (tc / 60) * (370 + S.w * 0.67), td = S.h / 100 * 5.4 + 3, tod = (td / 60) * (330 + S.w * 0.5);
  const cr = max(0, S.d - toc - tod) / (485 + S.w) * 60;
  return { tc, toc, td, tod, cr };
}
