// 070 Operational procedures
import { bx, talk, stack, SP, AR, X, L, P, PL, PG, R, C, E, G, A, D, N, at, arc, pol, plot, bars, plane, planeTop, planeBack, hit, person, runway, cells, ground, sky, cloud, nf, rad, sin, cos, tan, atan2, sqrt, abs, min, max, PI, clamp, lerp, range, tab, two, fs, isSmall, tr } from "./kit.js";

const hms = (h) => `${Math.floor(h + 1e-6)} h ${two(Math.round((h % 1) * 60) % 60)}`;
const fdpMax = (st, n) => {
  // ORO.FTL.205 (b)(1), acclimatised crew, sectors 1-2 then -30 min each, never below 9 h
  const b = st >= 6 && st < 13.5 ? 13 : st >= 13.5 && st < 17 ? 12.75 - Math.floor((st - 13.5) * 2) * 0.25 : st >= 5 && st < 6 ? 12 + Math.floor((st - 5) * 4) * 0.25 : 11;
  return max(9, b - max(0, n - 2) * 0.5);
};
// Doc 9859 matrix: 0 intolerable, 1 tolerable, 2 acceptable (severity 5 = A catastrophic)
const risk = (p, g) => { const c = `${p}${"EDCBA"[g - 1]}`; return "5A 5B 5C 4A 4B 3A".includes(c) ? 0 : "5D 5E 4C 4D 4E 3B 3C 3D 2A 2B 2C 1A".includes(c) ? 1 : 2; };
const RWY = [["0", ["moins que mauvais", "less than poor"], 0], ["1", ["mauvais (glace)", "poor (ice)"], 3.2], ["2", ["moyen à mauvais (eau, neige fondante > 3 mm)", "medium to poor (water, slush > 3 mm)"], 2.4], ["3", ["moyen (neige)", "medium (snow)"], 2.0], ["4", ["bon à moyen (neige compactée froide)", "good to medium (cold compacted snow)"], 1.7], ["5", ["bon (mouillée)", "good (wet)"], 1.35], ["6", ["sèche", "dry"], 1]];

export default {
  "ops/exigences/cadre": [{
    t: ["Matrice de risque d'un SMS", "SMS risk matrix"],
    s: { p: { l: ["Probabilité", "Probability"], min: 1, max: 5, step: 1, v: 3, f: (v) => tr([["extrêmement improbable", "improbable", "rare", "occasionnelle", "fréquente"], ["extremely improbable", "improbable", "remote", "occasional", "frequent"]])[v - 1] }, g: { l: ["Gravité", "Severity"], min: 1, max: 5, step: 1, v: 4, f: (v) => tr([["négligeable", "mineure", "majeure", "dangereuse", "catastrophique"], ["negligible", "minor", "major", "hazardous", "catastrophic"]])[v - 1] } },
    d: (S) => {
      const w = 92, h = 62, x0 = 140, y0 = 40; const cl = (p, g) => 1 + 2 * risk(p, g) - (risk(p, g) === 2 ? 1 : 0);
      let s = "";
      for (let p = 1; p <= 5; p++) for (let g = 1; g <= 5; g++) { const c = cl(p, g), on = p === S.p && g === S.g; s += `<g class="hit" data-set="p" data-val="${p}">${R(x0 + (g - 1) * w, y0 + (5 - p) * h, w - 4, h - 4, on ? `f${c}` : `t${c}`, 4) + X(x0 + (g - 0.5) * w - 2, y0 + (5.5 - p) * h - 2, `${p}${"EDCBA"[g - 1]}`, `m v ${on ? "w b" : `c${c}`}`, on ? 1.6 : 1.1)}</g>`; }
      s += range(5, (i) => X(x0 - 12, y0 + (i + 0.5) * h, 5 - i, "e v b")).join("") + range(5, (i) => X(x0 + (i + 0.5) * w - 2, y0 + 5 * h + 20, "EDCBA"[i], "m b")).join("") + X(x0 + 2.5 * w, y0 + 5 * h + 46, ["gravité", "severity"], "m u") + X(x0 - 12, y0 - 14, ["probabilité", "probability"], "e u");
      return s;
    },
    n: (S) => { const q = risk(S.p, S.g); return q === 0 ? ["Inacceptable : l'activité s'arrête tant que le risque n'est pas réduit.", "Unacceptable: the activity stops until the risk is reduced."] : q === 1 ? ["Tolérable avec mesures d'atténuation et accord du responsable.", "Tolerable with mitigation and management approval."] : ["Acceptable : surveiller.", "Acceptable: monitor."]; },
    c: ["Un danger devient un risque par sa probabilité et la gravité de ses conséquences. Atténuer, c'est agir sur l'une ou l'autre, puis vérifier l'effet. Matrice type de l'OACI (Doc 9859), adaptée par chaque exploitant.", "A hazard becomes a risk through its probability and the severity of its consequences. Mitigation acts on either, then the effect is checked. Typical ICAO matrix (Doc 9859), adapted by each operator."],
  }, {
    t: ["L'exploitant et son manuel", "The operator and its manual"],
    i: [["A", ["Généralités : organisation, politique carburant, temps de vol, marchandises dangereuses, sûreté.", "General: organisation, fuel policy, flight time limitations, dangerous goods, security."]], ["B", ["Type d'avion : limitations, procédures normales, anormales et d'urgence, performances, masse et centrage, LME.", "Aeroplane type: limitations, normal, abnormal and emergency procedures, performance, mass and balance, MEL."]], ["C", ["Routes, aérodromes, zones : minimums, documentation.", "Routes, aerodromes, areas: minima, documentation."]], ["D", ["Formation : programmes et contrôles.", "Training: programmes and checking."]]],
    d: (S) => bx(320, 40, 260, 44, ["dirigeant responsable", "accountable manager"], false) + PL([[320, 62], [320, 84]], "sm", 1.6) + L(85, 84, 555, 84, "sm", 1.6) + [["opérations vol", "flight operations"], ["formation", "crew training"], ["opérations sol", "ground operations"], ["navigabilité", "airworthiness"]].map((t, i) => L(85 + i * 157, 84, 85 + i * 157, 100, "sm", 1.6) + bx(85 + i * 157, 124, 146, 46, t, false)).join("") + range(4, (i) => { const x = 110 + i * 140, on = S.k === i; return hit("k", i, R(x - 48, on ? 176 : 200, 96, 190, on ? "f1" : "t0 s0", 6, 1.8) + R(x - 34, on ? 196 : 220, 68, 52, on ? "fw" : "fs sm", 3, 1.2) + X(x, on ? 223 : 247, "ABCD"[i], `m v b ${on ? "c1" : ""}`, 2)); }).join("") + X(320, 420, ["manuel d'exploitation", "operations manual"], "m u"),
    c: ["La LME de l'exploitant, approuvée par l'autorité, est au moins aussi restrictive que la LMER du constructeur. Suivi des données de vol obligatoire au-dessus de 27 000 kg.", "The operator's MEL, approved by the authority, is at least as restrictive as the manufacturer's MMEL. Flight data monitoring is mandatory above 27,000 kg."],
  }],
  "ops/exigences/equipage": [{
    t: ["Temps de service de vol maximal", "Maximum flight duty period"],
    s: { h: { l: ["Heure de présentation (locale)", "Report time (local)"], min: 0, max: 23.75, step: 0.25, v: 5.5, f: hms }, n: { l: ["Étapes", "Sectors"], min: 1, max: 8, step: 1, v: 3 }, x: { l: ["Extension prévue (+ 1 h, 2 fois en 7 jours)", "Planned extension (+ 1 h, twice in 7 days)"], b: true, v: false } },
    on: (S) => { if (S.n > 5) S.x = false; },
    d: (S) => {
      const [cx, cy, r] = [210, 218, 160]; const f = fdpMax(S.h, S.n) + (S.x ? 1 : 0); const a = (h) => h * 15 + 180;
      const e = S.h + f;
      return C(cx, cy, r, "fs s0", 2) + arc(cx, cy, r - 20, a(2), a(6), "s1", 36).replace("/>", ' opacity=".22"/>') + X(...pol(cx, cy, r - 58, a(4)), "WOCL", "m v c1 b", 0.9) + range(24, (i) => L(...pol(cx, cy, r, a(i)), ...pol(cx, cy, r - (i % 6 ? 7 : 14), a(i)), "s0", i % 6 ? 1.2 : 2.4)).join("") + range(8, (i) => X(...pol(cx, cy, r + 16, a(i * 3)), i * 3, "m v u")).join("") + arc(cx, cy, r - 20, a(S.h), a(S.h + f), "s2", 15) + L(cx, cy, ...pol(cx, cy, r - 8, a(S.h)), "s4", 3) + L(cx, cy, ...pol(cx, cy, r - 8, a(e)), "s1", 3) + C(cx, cy, 5, "f0") + stack(430, 90, [[["TSV maximal", "maximum FDP"], "u"], [hms(f), "b c2", 2.2], [["début", "start"], "u"], [hms(S.h), "b c4", 1.3], [["fin au plus tard", "latest end"], "u"], [`${hms(e % 24)}${e >= 24 ? " (+1)" : ""}`, "b c1", 1.3]], 200);
    },
    c: ["ORO.FTL.205, équipage acclimaté, sans augmentation. Limites cumulées : service 60 h / 7 j, 110 h / 14 j, 190 h / 28 j ; vol 100 h / 28 j, 900 h / année civile, 1 000 h / 12 mois. Repos à la base : au moins la durée du service précédent, minimum 12 h ; hors base : minimum 10 h dont 8 h de sommeil.", "ORO.FTL.205, acclimatised, non-augmented crew. Cumulative limits: duty 60 h / 7 d, 110 h / 14 d, 190 h / 28 d; flight 100 h / 28 d, 900 h / calendar year, 1,000 h / 12 months. Rest at home base: at least the preceding duty, minimum 12 h; away: minimum 10 h with an 8 h sleep opportunity."],
  }],
  "ops/exigences/equipements": [{
    t: ["Oxygène selon l'altitude cabine", "Oxygen by cabin altitude"],
    s: { a: { l: ["Altitude cabine", "Cabin altitude"], min: 6000, max: 18000, step: 250, v: 12000, u: "ft" }, d: { l: ["Durée", "Duration"], min: 0, max: 60, step: 5, v: 40, u: "min" } },
    d: (S) => {
      const Y = (a) => 400 - ((a - 6000) / 12000) * 370, X9 = 84; const crew = S.a > 13000 || (S.a > 10000 && S.d > 30); const pax = S.a > 15000 ? 100 : S.a > 14000 ? 30 : S.a > 10000 && S.d > 30 ? 10 : 0;
      let s = R(X9, Y(18000), 60, Y(15000) - Y(18000), "t1") + R(X9, Y(15000), 60, Y(13000) - Y(15000), "t3") + R(X9, Y(13000), 60, Y(10000) - Y(13000), "t2") + R(X9, Y(10000), 60, Y(6000) - Y(10000), "t4") + [8000, 10000, 13000, 14000, 15000].map((a) => L(78, Y(a), 150, Y(a), "s0", 1.2) + X(72, Y(a), nf(a), "e v")).join("") + L(76, Y(S.a), 158, Y(S.a), "s1", 4) + PG([[158, Y(S.a)], [172, Y(S.a) - 8], [172, Y(S.a) + 8]], "f1");
      s += X(200, 50, ["équipage de conduite", "flight crew"], "b") + range(2, (i) => person(218 + i * 34, 122, 1.4, crew ? "f2" : "fm")).join("") + X(300, 104, crew ? ["oxygène en permanence", "oxygen at all times"] : ["pas d'obligation", "not required"], `v b ${crew ? "c2" : "u"}`, 1.1);
      const n = 30; s += X(200, 180, ["passagers alimentés", "passengers supplied"], "b") + range(n, (i) => person(214 + (i % 10) * 34, 244 + Math.floor(i / 10) * 58, 1.05, i < Math.ceil((n * pax) / 100) ? "f1" : "fm")).join("") + X(604, 404, `${pax} %`, "e b c1", 1.6);
      return s;
    },
    c: ["Entre 10 000 et 13 000 ft, l'obligation commence au-delà de 30 min. Au-dessus du FL250 : masques à pose rapide au poste. Réserve de l'équipage : au moins 2 h pour un avion certifié au-dessus de 25 000 ft. Passagers au-dessus de 15 000 ft : au moins 10 min.", "Between 10,000 and 13,000 ft the requirement starts beyond 30 min. Above FL250: quick-donning masks on the flight deck. Crew supply: at least 2 h for an aeroplane certified above 25,000 ft. Passengers above 15,000 ft: at least 10 min."],
  }],
  "ops/minima/minimums": [{
    t: ["Interdiction d'approche : le point de 1 000 ft", "Approach ban: the 1,000 ft point"],
    s: { h: { l: ["Hauteur de l'avion", "Aircraft height"], min: 0, max: 2200, step: 20, v: 1500, u: "ft" }, r: { l: ["RVR reçue", "Reported RVR"], min: 200, max: 1200, step: 50, v: 400, u: "m" }, d: { l: ["DH", "DH"], min: 200, max: 500, step: 10, v: 200, u: "ft" } },
    d: (S) => {
      const X0 = 600, k = 560 / 2300; const x = (h) => X0 - h * k, y = (h) => 370 - h * 0.145; const low = S.r < 550;
      return sky() + cloud(120, 120, 190) + cloud(300, 190, 170) + ground(370) + R(560, 367, 80, 7, "f0") + PL([[x(2300), y(2300)], [x(0), y(0)]], "sm d", 1.8) + L(x(1000), 40, x(1000), 370, "s3", 2.4) + X(x(1000) + 6, 60, ["1 000 ft", "1,000 ft"], "b c3 h") + L(x(S.d), y(S.d) - 40, x(S.d), 370, "s1", 2.4) + X(x(S.d) - 4, y(S.d) - 50, `DH ${S.d}`, "m b c1 h") + plane(x(S.h) - 10, y(S.h) - 12, 84, 8, { gear: true }) + X(26, 408, low ? ["RVR sous les minimums (550 m)", "RVR below minima (550 m)"] : ["RVR suffisante", "RVR sufficient"], `b ${low ? "c1" : "c4"}`, 1.15);
    },
    n: (S) => { const low = S.r < 550; return S.h > 1000 ? (low ? ["Au-dessus de 1 000 ft : l'approche peut commencer mais ne doit pas se poursuivre sous 1 000 ft.", "Above 1,000 ft: the approach may be started but not continued below 1,000 ft."] : ["Poursuivre.", "Continue."]) : S.h > S.d ? (low ? ["Sous 1 000 ft : la dégradation n'impose plus d'interrompre. Continuer jusqu'à la DH.", "Below 1,000 ft: the deterioration no longer requires discontinuing. Continue to DH."] : ["Poursuivre jusqu'à la DH.", "Continue to DH."]) : ["À la DH : références visuelles acquises, atterrir ; sinon remise des gaz.", "At DH: with visual references, land; otherwise go around."]; },
    c: ["CAT I : DH d'au moins 200 ft, RVR d'au moins 550 m. Le seul critère à la DA/DH est la référence visuelle, pas la météo annoncée.", "CAT I: DH at least 200 ft, RVR at least 550 m. At DA/DH the only criterion is the visual reference, not the reported weather."],
  }, {
    t: ["Catégorie de l'avion et manœuvre à vue", "Aircraft category and circling"],
    s: { v: { l: ["VAT (vitesse au seuil)", "VAT (threshold speed)"], min: 60, max: 180, step: 1, v: 140, u: "kt" } },
    d: (S) => {
      const c = S.v < 91 ? 0 : S.v <= 120 ? 1 : S.v <= 140 ? 2 : S.v <= 165 ? 3 : 4; const rr = [1.68, 2.66, 4.2, 5.28, 6.94][c]; const k = 200 / 7.4;
      const [cx, cy] = [230, 220]; const h = 50, r = rr * k;
      const area = (q, cl, w) => P(`M${cx - h} ${cy - q}H${cx + h}A${q} ${q} 0 0 1 ${cx + h} ${cy + q}H${cx - h}A${q} ${q} 0 0 1 ${cx - h} ${cy - q}Z`, cl, w);
      return [1.68, 2.66, 4.2, 5.28, 6.94].map((q, i) => (i === c ? "" : area(q * k, "sg", 1.2))).join("") + area(r, "t1 s1", 2.4) + R(cx - h, cy - 5, h * 2, 10, "asphalt") + (c < 2 ? planeTop(cx, cy - r + 14, 38, 270, { kind: "ga" }) : planeTop(cx, cy - r + 16, 40, 270)) + stack(470, 70, [[["catégorie", "category"], "u"], ["ABCDE"[c], "b c1", 3], [["rayon", "radius"], "u"], [`${nf(rr, 2)} NM`, "b", 1.3], [["MDH minimale", "lowest MDH"], "u"], [c < 4 ? `${[400, 500, 600, 700][c]} ft` : "–", "b", 1.3], [["visibilité", "visibility"], "u"], [c < 4 ? `${nf([1500, 1600, 2400, 3600][c])} m` : "–", "b", 1.3]], 170);
    },
    c: ["VAT = 1,3 VS0 ou 1,23 VS1g à la masse maximale à l'atterrissage. Cessna 172S : environ 62 kt, catégorie A. Rayons PANS-OPS au niveau de la mer, cotes arrondies.", "VAT = 1.3 VS0 or 1.23 VS1g at maximum landing mass. Cessna 172S: about 62 kt, category A. PANS-OPS radii at sea level, rounded."],
  }],
  "ops/minima/lvo": [{
    t: ["Ce que l'on voit à la hauteur de décision", "What you see at decision height"],
    s: { h: { l: ["Hauteur", "Height"], min: 30, max: 300, step: 10, v: 200, u: "ft" }, r: { l: ["RVR", "RVR"], min: 75, max: 1200, step: 25, v: 550, u: "m" }, n: { l: ["Nuit", "Night"], b: true, v: true } },
    d: (S) => {
      const hm = S.h * 0.3048, eye = hm + 5; const dt = hm / tan(3 * rad); // horizontal distance to the aiming point (300 m beyond threshold)
      const hor = 130, f = 560; const cut = eye / tan(15 * rad); // cockpit cut-off
      const prj = (x, z) => (z < 20 ? null : [320 + (x / z) * f, hor + (eye / z) * f]);
      const vis = (z) => clamp((1.12 - Math.hypot(z, eye) / S.r) * 2.2, 0, 1);
      const dk = S.n; let s = `<rect width="640" height="440" rx="6" style="fill:${dk ? "#20262d" : "#c9d2da"}"/>`;
      const thr = dt - 300; let seen = 0;
      const lt = (x, z, col, r = 2.6) => { if (z < cut) return; const v = vis(z); if (v <= 0.02) return; const p = prj(x, z); if (!p || p[1] > 410 || p[0] < 4 || p[0] > 636) return; seen++; s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${clamp((r * 420) / z, 1.5, 7).toFixed(1)}" style="fill:${col};opacity:${v.toFixed(2)}"/>`; };
      const W1 = dk ? "#fff" : "#fffbe0", RD = "#ff4d4d", GR = "#38d67a";
      for (const [a, b] of [[max(cut, thr), max(cut, thr) + 1500]]) { const z2 = min(b, S.r * 1.25); if (z2 > a + 5) { const q = [prj(-30, a), prj(30, a), prj(30, z2), prj(-30, z2)]; s += `<path d="M${q.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L")}Z" style="fill:${dk ? "#0d1013" : "#6a7178"};opacity:${(0.75 * vis(a)).toFixed(2)}"/>`; } }
      for (let i = 0; i < 30; i++) { const z = thr - 30 * (i + 1); for (const x of [-1.5, -0.5, 0.5, 1.5]) lt(x * 1.4, z, W1); if (i < 9) for (const x of [-9, -7.5, 7.5, 9]) lt(x, z, RD); }
      for (const x of range(13, (i) => -15 + i * 2.5)) { lt(x, thr - 150, W1); lt(x * 1.3, thr - 300, W1); }
      for (const x of range(21, (i) => -30 + i * 3)) lt(x, thr, GR, 3);
      for (let i = 0; i < 24; i++) { lt(-30, thr + i * 60, W1, 3); lt(30, thr + i * 60, W1, 3); } for (let i = 0; i < 60; i++) lt(0, thr + i * 15, W1, 2.2); for (let i = 0; i < 30; i++) for (const x of [-9, -10.5, -12, 9, 10.5, 12]) lt(x, thr + 30 * (i + 1), W1, 2.2);
      S._n = seen;
      return s + `<path d="M0 410Q320 392 640 410V434Q640 440 634 440H6Q0 440 0 434Z" style="fill:#0b0d10"/>` + X(16, 26, `${S.h} ft · RVR ${S.r} m`, "b w", 1.15);
    },
    n: (S) => { const z = Math.sqrt(max(0, (S.r * 1.02) ** 2 - (S.h * 0.3048 + 5) ** 2)) - (S.h * 0.3048 + 5) / tan(15 * rad); return z < 40 ? ["Segment visuel nul ou insuffisant : remise des gaz.", "No or insufficient visual segment: go around."] : [`Segment visuel d'environ ${nf(Math.round(z / 10) * 10)} m au-delà du masque du nez.`, `Visual segment of about ${nf(Math.round(z / 10) * 10)} m beyond the nose cut-off.`]; },
    c: ["CAT I : DH ≥ 200 ft, RVR ≥ 550 m. CAT II : DH 100 à 200 ft, RVR ≥ 300 m. CAT III : DH < 100 ft ou aucune, RVR < 300 m. Au décollage, LVTO sous 550 m ; approbation SPA.LVO sous 400 m. Rampe et lumières simplifiées.", "CAT I: DH ≥ 200 ft, RVR ≥ 550 m. CAT II: DH 100 to 200 ft, RVR ≥ 300 m. CAT III: DH < 100 ft or none, RVR < 300 m. Take-off: LVTO below 550 m; SPA.LVO approval below 400 m. Simplified lighting."],
  }],
  "ops/minima/planification": [{
    t: ["Le dégagement est-il utilisable ?", "Is the alternate usable?"],
    s: { a: { l: ["Approche", "Approach"], o: [["b", ["type B (ILS)", "type B (ILS)"]], ["a", ["type A (VOR, LNAV)", "type A (VOR, LNAV)"]]], v: "b" }, d: { l: ["DA/H ou MDA/H", "DA/H or MDA/H"], min: 200, max: 800, step: 10, v: 200, u: "ft" }, c: { l: ["Plafond prévu", "Forecast ceiling"], min: 100, max: 2000, step: 50, v: 600, u: "ft" }, v: { l: ["Visibilité prévue", "Forecast visibility"], min: 400, max: 5000, step: 100, v: 1500, u: "m" } },
    on: (S, k) => { if (S.a === "b" && S.d >= 250) { if (k === "a") S.d = 200; else S.a = "a"; } if (S.a === "a" && S.d < 250) { if (k === "a") S.d = 350; else S.a = "b"; } },
    d: (S) => {
      const b = S.a === "b"; const rc = S.d + (b ? 200 : 400), rv = (b ? 550 : 1000 + (S.d > 400 ? 500 : 0)) + (b ? 800 : 1500);
      const Y = (h) => 350 - h * 0.15; const ok = S.c >= rc, ov = S.v >= rv;
      let s = sky() + ground(350) + R(380, 347, 200, 7, "f0") + L(20, Y(S.d), 380, Y(S.d), "s2 d", 2) + X(26, Y(S.d) - 6, ["minimums", "minima"], "c2 b h") + L(20, Y(rc), 620, Y(rc), "s1", 2.4) + X(26, Y(rc) - 8, `${nf(rc)} ft ${tr(["exigés", "required"])}`, "c1 b h") + range(4, (i) => cloud(330 + i * 84, Y(S.c) + 2, 130)).join("") + X(612, Y(S.c) - 26, `${nf(S.c)} ft`, `e b h ${ok ? "c4" : "c1"}`, 1.2);
      const k = 560 / 5000; return s + L(40, 400, 600, 400, "sg", 9) + L(40, 400, 40 + S.v * k, 400, ov ? "s4" : "s1", 9) + L(40 + rv * k, 388, 40 + rv * k, 412, "s0", 3) + X(40 + rv * k + 6, 384, `${nf(rv)} m ${tr(["exigés", "required"])}`, "h");
    },
    r: (S) => { const b = S.a === "b"; const rc = S.d + (b ? 200 : 400), rv = (b ? 550 : 1000 + (S.d > 400 ? 500 : 0)) + (b ? 800 : 1500); const ok = S.c >= rc && S.v >= rv; return [[["Plafond exigé", "Required ceiling"], `${rc} ft`, S.c >= rc ? "ok" : "no"], [["Visibilité exigée", "Required visibility"], `${nf(rv)} m`, S.v >= rv ? "ok" : "no"], [["Dégagement", "Alternate"], ok ? ["utilisable", "usable"] : ["à écarter", "not usable"], ok ? "ok" : "no"]]; },
    c: ["Règle en vigueur (AMC6 CAT.OP.MPA.182) : type B, minimums + 200 ft et + 800 m ; type A, + 400 ft et + 1 500 m, de 1 h avant à 1 h après l'heure prévue. Minimums de visibilité de l'approche simplifiés.", "Current rule (AMC6 CAT.OP.MPA.182): type B, minima + 200 ft and + 800 m; type A, + 400 ft and + 1,500 m, from 1 h before to 1 h after the estimated time. Approach visibility minima simplified."],
  }],

  "ops/longs-courriers/etops": [{
    t: ["Carburant critique : trois scénarios", "Critical fuel: three scenarios"],
    i: [[["Dépressurisation", "Depressurisation"], ["Tous moteurs, descente à 10 000 ft (ou niveau permis par l'oxygène), déroutement à la vitesse long range.", "All engines, descent to 10,000 ft (or the level oxygen allows), diversion at long-range speed."]], [["Panne moteur", "Engine failure"], ["Descente au plafond un moteur, vitesse approuvée. Consommation plus faible, altitude plus élevée.", "Descent to the one-engine ceiling at the approved speed. Lower burn, higher altitude."]], [["Les deux", "Both"], ["Dépressurisation et panne moteur : 10 000 ft avec un seul moteur. Souvent le cas dimensionnant.", "Depressurisation and engine failure: 10,000 ft on one engine. Often the sizing case."]]],
    d: (S) => {
      const p = plot({ x: [0, 1000], y: [0, 42], xt: 200, yt: 10, box: [62, 24, 380, 340], xl: ["distance au dégagement (NM)", "distance to the alternate (NM)"], yl: ["× 1 000 ft", "× 1,000 ft"] });
      const pr = [[[0, 39], [40, 10], [930, 10], [960, 1.5], [1000, 0]], [[0, 39], [170, 27], [880, 27], [965, 1.5], [1000, 0]], [[0, 39], [44, 10], [930, 10], [960, 1.5], [1000, 0]]];
      const fu = [23.5, 17.8, 21.2];
      const q = pr[S.k]; return p.ax + pr.map((z, i) => (i === S.k ? "" : p.p(z, "sg", 3))).join("") + p.p(q, "s1", 4.5) + plane(p.X(470), p.Y(q[2][1]) - 14, 66) + p.dot(0, 39, 0, ["point critique", "critical point"]) + X(475, 60, ["carburant nécessaire", "fuel required"], "u") + fu.map((v, i) => hit("k", i, X(475, 104 + i * 88, [["dépressurisation", "depressurisation"], ["panne moteur", "engine failure"], ["les deux", "both"]][i], i === S.k ? "b" : "u") + R(475, 112 + i * 88, 145, 24, "t0", 3) + R(475, 112 + i * 88, (v / 26) * 145, 24, i === S.k ? "f1" : "fm", 3) + X(620, 156 + i * 88, `${nf(v, 1)} t`, `e b ${i === S.k ? "c1" : ""}`))).join("");
    },
    c: ["On retient la plus forte valeur, puis on ajoute : 5 % d'erreur de vent, givrage, 15 min d'attente à 1 500 ft, approche et remise des gaz. Si le carburant prévu au point critique est inférieur, on en rajoute. Chiffres illustratifs pour un biréacteur long-courrier.", "Take the highest value, then add: 5% wind error, icing, 15 min holding at 1,500 ft, approach and go-around. If planned fuel at the critical point is lower, more is loaded. Illustrative figures for a long-haul twin."],
  }],
  "ops/longs-courriers/nat": [{
    t: ["Routes organisées de l'Atlantique Nord", "North Atlantic organised tracks"],
    s: { h: { l: ["Heure UTC à 30° W", "UTC time at 30° W"], min: 0, max: 24, step: 0.5, v: 15, f: (v) => hms(v % 24) } }, an: true,
    d: (S) => {
      const h = S.h % 24; const w = h >= 11.5 && h <= 19, e = h >= 1 && h <= 8;
      const px = (lo, la) => [40 + ((lo + 62) / 62) * 570, 400 - ((la - 42) / 22) * 350];
      let s = R(0, 0, 640, 440, "sea") + P("M0 80L60 130L90 210L70 300L0 330Z", "gnd s0", 1.4) + P("M540 160Q560 140 575 170Q575 205 552 208Q534 196 540 160Z", "gnd s0", 1.4) + P("M590 90L640 80V260L600 250L606 180Z", "gnd s0", 1.4);
      s += range(6, (i) => { const [a] = px(-60 + i * 10, 42); return L(a, 0, a, 440, "sg", 1) + (i < 5 ? X(a, 430, `${60 - i * 10}W`, "m u", 0.85) : ""); }).join("");
      const tr6 = range(6, (i) => range(6, (j) => px(-54 + j * 8.6, 48.5 + i * 1.25 + (w ? 4.6 : 1.6) * sin(((j + 0.6) / 6) * PI) + (w ? 0.8 : 0))));
      if (w || e) s += tr6.map((q, i) => PL(q, w ? "s2" : "s1", 2) + X(q[w ? 5 : 0][0] + (w ? 8 : -8), q[w ? 5 : 0][1], w ? "ABCDEF"[5 - i] : "UVWXYZ"[5 - i], `b v h ${w ? "" : "e"}`)).join("") + tr6.map((q, i) => { const u = (S.T * 0.03 + i * 0.37) % 1, z = (w ? 1 - u : u) * 5, j = min(4, Math.floor(z)); const a = q[j], b = q[j + 1]; const ang = atan2(b[1] - a[1], b[0] - a[0]) / rad + 90; return planeTop(lerp(a[0], b[0], z - j), lerp(a[1], b[1], z - j), 22, w ? ang + 180 : ang); }).join("");
      return s + X(320, 40, w ? ["système de jour, vers l'ouest : 11 h 30 à 19 h", "daytime system, westbound: 1130 to 1900"] : e ? ["système de nuit, vers l'est : 01 h à 08 h", "night-time system, eastbound: 0100 to 0800"] : ["période de transition : routes aléatoires", "changeover period: random routes"], "m b h", 1.15);
    },
    c: ["Vers l'ouest, les routes évitent le courant-jet ; vers l'est, elles l'utilisent. NAT HLA du FL285 au FL420 : deux systèmes de navigation à longue distance, HF ou liaison de données. Tracés illustratifs.", "Westbound tracks avoid the jet stream, eastbound tracks use it. NAT HLA from FL285 to FL420: two long-range navigation systems, HF or data link. Illustrative tracks."],
  }, {
    t: ["SLOP et procédure de contingence", "SLOP and contingency procedure"],
    i: [["SLOP", ["Décalage volontaire de 0, 1 ou 2 NM, toujours à droite : réduit le risque de collision et de sillage.", "Voluntary offset of 0, 1 or 2 NM, always to the right: reduces collision and wake risk."]], [["1 · Quitter la route", "1 · Leave the track"], ["Virer d'au moins 30° à droite ou à gauche vers une parallèle à 5 NM. Annoncer sur 121,5 et 123,45, feux allumés, 7700 si nécessaire.", "Turn at least 30° right or left towards a 5 NM parallel offset. Broadcast on 121.5 and 123.45, lights on, 7700 as appropriate."]], [["2 · Décaler le niveau", "2 · Offset the level"], ["Établi à 5 NM : décalage vertical de 500 ft (1 000 ft au-dessus du FL410).", "Established at 5 NM: 500 ft vertical offset (1,000 ft above FL410)."]], [["3 · Dérouter", "3 · Divert"], ["Descendre sous le FL290 si possible avant de couper les autres routes vers le dégagement.", "Descend below FL290 if possible before crossing other tracks towards the alternate."]]], st: true,
    d: (S) => {
      const nm = 13, xs = 200; const k = S.k;
      let s = R(0, 0, 640, 440, "sea") + range(5, (i) => L(xs + i * nm * 5 - nm * 5, 0, xs + i * nm * 5 - nm * 5, 440, "sg", 1)).join("") + L(xs, 0, xs, 440, "s0", 2.4) + L(xs + 30 * nm, 0, xs + 30 * nm, 440, "s0", 2.4) + X(xs + 6, 20, ["route", "track"], "b h") + X(xs + 30 * nm - 6, 20, ["voisine", "adjacent"], "e h");
      if (k === 0) s += [0, 1, 2].map((d) => L(xs + d * nm, 40, xs + d * nm, 440, d ? "s4 d" : "s4", 2) + planeTop(xs + d * nm, 340 - d * 120, 30, 0) + X(xs + d * nm + 20, 344 - d * 120, d ? `${d} NM` : ["axe", "centreline"], "v b c4 h")).join("") + X(xs - 16, 220, ["jamais à gauche", "never left"], "e c1 b h");
      else { const q = [[xs, 430], [xs, 340], [xs + 5 * nm, 340 - 5 * nm / tan(35 * rad)], [xs + 5 * nm, 60]]; s += PL(q.slice(0, k === 1 ? 3 : 4), "s1", 4) + arc(xs, 340, 60, 0, 35, "s2", 2) + X(xs + 24, 268, "≥ 30°", "c2 b h") + D(xs, 372, xs + 5 * nm, 372, "5 NM", "s1", "m h b c1") + (k === 1 ? planeTop(xs + 2.5 * nm, 340 - 2.5 * nm / tan(35 * rad), 40, 35) : planeTop(xs + 5 * nm, k === 2 ? 170 : 110, 40, k === 3 ? 60 : 0)); if (k >= 2) s += X(xs + 5 * nm + 26, 175, "± 500 ft", "b c1 h", 1.3); if (k === 3) s += PL([[xs + 5 * nm, 110], [xs + 5 * nm + 60, 76], [560, 40]], "s1 d", 3) + X(420, 110, "< FL290", "b c1 h", 1.2); }
      return s;
    },
  }],

  "ops/urgences/evacuation": [{
    t: ["Évacuer 440 personnes en 90 s, moitié des issues", "Evacuating 440 people in 90 s, half the exits"],
    s: { t: { l: ["Temps écoulé", "Elapsed time"], min: 0, max: 90, step: 1, v: 30, u: "s" }, a: { l: ["Côté gauche utilisable", "Left side usable"], b: true, v: true }, b: { l: ["Côté droit utilisable", "Right side usable"], b: true, v: false } },
    d: (S) => {
      const ex = [96, 236, 404, 520]; const n = (S.a ? 4 : 0) + (S.b ? 4 : 0); const out = min(440, n * 1.35 * max(0, S.t - 8)); const left = 440 - out;
      let s = P("M26 220Q34 168 96 166H520Q582 176 620 214V226Q582 264 520 274H96Q34 272 26 220Z", "skin", 2.4) + P("M250 166L340 60H372L352 166ZM250 274L340 380H372L352 274Z", "t0 sm", 1.4);
      const keep = Math.ceil((left / 440) * 220); // those nearest to an exit leave first
      s += range(220, (i) => [80 + (i % 55) * 8.8, 184 + Math.floor(i / 55) * 24]).map((q) => [...q, min(...ex.map((e) => abs(q[0] - e))) + ((q[0] * 7 + q[1] * 3) % 17)]).sort((u, v) => v[2] - u[2]).slice(0, keep).map(([x, y]) => R(x, y - 3, 5, 6, "f2", 1)).join("");
      ex.forEach((e) => { [[S.a, -1], [S.b, 1]].forEach(([o, d]) => { const y = d < 0 ? 166 : 274; s += R(e - 9, y - 3, 18, 6, o ? "f4" : "f1") + (o ? P(`M${e - 11} ${y}L${e - 15} ${y + d * 54}H${e + 15}L${e + 11} ${y}Z`, "t4 s4", 1.6) + (S.t > 8 && left > 0 ? range(3, (i) => C(e, y + d * (12 + ((i * 18 + S.t * 9) % 54)), 4, "f2")).join("") : "") : L(e - 12, y + d * 10, e + 12, y + d * 26, "s1", 3) + L(e + 12, y + d * 10, e - 12, y + d * 26, "s1", 3)); }); });
      return s + X(320, 428, left > 0 ? [`${nf(left)} personnes à bord`, `${nf(left)} people on board`] : ["avion vide", "aircraft empty"], `m b ${left > 0 ? "c1" : "c4"}`, 1.5) + X(560, 40, `${S.t} s`, "e b", 1.6);
    },
    n: (S) => (!S.a && !S.b ? ["Aucune issue utilisable : chaque membre d'équipage évalue la sienne (feu, eau, obstacle) avant d'ouvrir.", "No usable exit: each crew member assesses theirs (fire, water, obstruction) before opening."] : ["Avion immobile, frein de parc, moteurs coupés (poussoirs FEU si nécessaire), annonce d'évacuation. Bagages abandonnés.", "Aircraft stopped, parking brake, engines off (FIRE pushbuttons if needed), evacuation order. Baggage left behind."]),
    c: ["Démonstration de certification : 90 s, de nuit, moitié des issues, configuration la plus dense (440 passagers au maximum pour l'A350-900). Débit supposé : 1,35 personne par seconde et par issue de type A, 8 s d'ouverture.", "Certification demonstration: 90 s, at night, half the exits, densest layout (at most 440 passengers for the A350-900). Assumed flow: 1.35 people per second per type A exit, 8 s to open."],
  }],
  "ops/urgences/depressurisation": [{
    t: ["Descente d'urgence et relief", "Emergency descent and terrain"],
    s: { x: { l: ["Temps depuis l'alarme", "Time since the warning"], min: 0, max: 20, step: 0.25, v: 3, u: "min" }, h: { l: ["Altitude de sécurité", "Minimum safe altitude"], min: 5000, max: 22000, step: 500, v: 10000, u: "ft" } },
    d: (S) => {
      const lv = max(10000, S.h); const f = (t) => (t < 0.7 ? 39000 : max(lv, 39000 - (t - 0.7) * 6000)); const g = (t) => (t > 13 && S.h > 10000 ? max(10000, lv - (t - 13) * 2500) : f(t));
      const p = plot({ x: [0, 20], y: [0, 42], xt: 5, yt: 10, xl: "min", yl: ["× 1 000 ft", "× 1,000 ft"] });
      return p.ax + PG([[p.X(0), p.Y(0)], [p.X(1), p.Y((S.h - 2000) / 2600)], [p.X(5), p.Y((S.h - 2000) / 1000)], [p.X(9), p.Y((S.h - 2000) / 1300)], [p.X(12.6), p.Y((S.h - 2000) / 1050)], [p.X(14), p.Y(3)], [p.X(20), p.Y(1.5)], [p.X(20), p.Y(0)]], "gnd s0", 1.6) + p.hl(10, "s4 d", ["10 000 ft", "10,000 ft"], "e") + p.f((t) => g(t) / 1000, "s1", { n: 240, w: 3.4 }) + plane(p.X(S.x), p.Y(g(S.x) / 1000) - 12, 64, S.x > 0.7 && g(S.x) > lv ? 14 : 0) + p.dot(S.x, g(S.x) / 1000, 1, `${nf(Math.round(g(S.x) / 100) * 100)} ft`);
    },
    n: (S) => (S.x < 0.5 ? ["Masques, 100 %, communication établie. Tout de suite : à cette altitude, quelques dizaines de secondes de conscience utile.", "Masks on, 100%, communication established. At once: at this altitude only tens of seconds of useful consciousness."] : S.x < 1 ? ["Virage si nécessaire, poussée ralenti, aérofreins sortis, MMO/VMO si la structure est intacte.", "Turn if needed, thrust idle, speed brakes out, MMO/VMO if the structure is intact."] : ["MAYDAY, 7700. Niveler à 10 000 ft ou à l'altitude de sécurité, puis vérifier la cabine.", "MAYDAY, 7700. Level off at 10,000 ft or the minimum safe altitude, then check the cabin."]),
    r: (S) => [[["Palier", "Level-off"], `${nf(max(10000, S.h))} ft`], [["Oxygène passagers", "Passenger oxygen"], S.h > 14000 ? ["durée à vérifier", "duration to be checked"] : ["suffisant", "sufficient"], S.h > 14000 ? "wa" : "ok"]],
    c: ["Les générateurs chimiques durent 12 à 22 min selon l'avion : au-dessus d'un relief élevé, la route de fuite est prévue avant le vol. Taux de descente illustratif : 6 000 ft/min.", "Chemical generators last 12 to 22 min depending on the aircraft: over high terrain the escape route is planned before the flight. Illustrative descent rate: 6,000 ft/min."],
  }],
  "ops/urgences/feu-moteur": [{
    t: ["Quel extincteur pour quel feu", "Which extinguisher for which fire"],
    i: [["A", ["Solides (papier, tissu, bois) : eau, halon.", "Solids (paper, fabric, wood): water, halon."]], ["B", ["Liquides (carburant, huile) : mousse, CO₂, poudre, halon. Jamais de jet d'eau.", "Liquids (fuel, oil): foam, CO₂, powder, halon. Never a water jet."]], ["C", ["Gaz : poudre, CO₂, halon, après coupure de l'arrivée.", "Gases: powder, CO₂, halon, after shutting off the supply."]], ["D", ["Métaux (magnésium, titane) : poudre spéciale ou sable. Ni eau, ni halon.", "Metals (magnesium, titanium): special powder or sand. Neither water nor halon."]], [["Électrique", "Electrical"], ["Matériel sous tension : couper l'alimentation, CO₂ ou halon. Jamais d'eau.", "Live equipment: cut the power, CO₂ or halon. Never water."]], [["Lithium", "Lithium"], ["Batterie portable : halon sur les flammes, puis beaucoup d'eau pour refroidir et arrêter l'emballement thermique.", "Portable battery: halon on the flames, then plenty of water to cool it and stop thermal runaway."]]], an: true,
    d: (S) => {
      const ok = [[1, 0, 0, 1, 1], [0, 1, 1, 1, 1], [0, 0, 1, 1, 1], [0, 0, 0, 2, 0], [0, 0, 1, 1, 1], [1, 0, 0, 0, 1]][S.k]; const nm = [["eau", "water"], ["mousse", "foam"], "CO₂", ["poudre", "powder"], ["halon", "halon"]];
      const fl = (x, y, s) => { const w = sin(S.T * 7 + x) * 5; return P(`M${x - 34 * s} ${y}Q${x - 44 * s} ${y - 50 * s} ${x - 10 * s + w} ${y - 96 * s}Q${x - 6 * s} ${y - 62 * s} ${x + 12 * s} ${y - 66 * s}Q${x + 6 * s} ${y - 104 * s} ${x + 22 * s - w} ${y - 128 * s}Q${x + 54 * s} ${y - 44 * s} ${x + 34 * s} ${y}Z`, "f3") + P(`M${x - 18 * s} ${y}Q${x - 22 * s} ${y - 30 * s} ${x - w * 0.4} ${y - 58 * s}Q${x + 26 * s} ${y - 28 * s} ${x + 18 * s} ${y}Z`, "f1"); };
      const ob = [range(5, (i) => L(60, 330 + i * 8, 190, 326 + i * 9, "s0", 3)).join(""), E(125, 344, 92, 18, "t2 s2", 2.4), P("M60 350H160V300H190", "s0", 11), R(60, 324, 130, 30, "fm s0", 3, 2), R(60, 290, 130, 66, "t0 s0", 5, 2.4) + X(125, 326, "28 V", "m v b"), R(78, 262, 94, 96, "t0 s0", 10, 2.4) + R(108, 252, 34, 12, "f0") + X(125, 312, "Li", "m v b", 1.6)][S.k];
      return ob + fl(125, S.k === 5 ? 254 : S.k === 4 ? 292 : 326, 1.2) + nm.map((t, i) => { const x = 276 + i * 78, v = ok[i]; const c = v ? "f4" : "fg"; return R(x - 19, 200, 38, 130, c, 12) + R(x - 8, 184, 16, 18, "f0", 2) + P(`M${x - 6} 186L${x - 26} 178M${x + 8} 190Q${x + 32} 200 ${x + 26} 250`, "s0", 3.4) + X(x, 362, t, `m b ${v ? "c4" : "u"}`, isSmall() ? 0.85 : 1) + (v ? P(`M${x - 11} 262L${x - 3} 272L${x + 12} 250`, "sw", 4) : L(x - 24, 312, x + 24, 216, "s1", 4)) + (v === 2 ? X(x, 386, ["spéciale", "special"], "m c4") : ""); }).join("");
    },
    c: ["Le halon interrompt la réaction chimique mais ne refroidit pas. Feu moteur en vol : manette au ralenti, moteur coupé, poussoir FEU, agent 1, puis agent 2 après 30 s si l'alarme persiste. Freins : température maximale 20 à 30 min après le freinage.", "Halon interrupts the chemical reaction but does not cool. Engine fire in flight: thrust lever idle, engine off, FIRE pushbutton, agent 1, then agent 2 after 30 s if the warning persists. Brakes: maximum temperature 20 to 30 min after braking."],
  }],
  "ops/urgences/cisaillement-sillage": [{
    t: ["Se poser derrière un avion lourd", "Landing behind a heavy aircraft"],
    s: { d: { l: ["Distance derrière lui", "Distance behind it"], min: 2, max: 8, step: 0.5, v: 4, u: "NM" }, h: { l: ["Hauteur au-dessus de sa trajectoire", "Height above its path"], min: -900, max: 600, step: 50, v: -200, u: "ft" }, c: { l: ["Suiveur", "Follower"], o: [["l", ["Léger (Cessna 172)", "Light (Cessna 172)"]], ["m", ["Moyen", "Medium"]], ["h", ["Lourd (A350)", "Heavy (A350)"]]], v: "l" } }, an: true,
    d: (S) => {
      const k = 62, X0 = 580, Y0 = 130; const x = (d) => X0 - d * k, sink = (d) => min(900, d * 24 * 4.2), y = (h) => Y0 - h * 0.2;
      const q = range(33, (i) => [x(i / 4), y(-sink(i / 4))]); const nd = S.c === "l" ? 6 : S.c === "m" ? 5 : 4;
      let s = sky() + ground(390) + L(20, Y0, X0, Y0, "sm d", 1.6) + PL([...q, ...range(33, (i) => [x(8 - i / 4), y(-sink(8 - i / 4)) + 46 * (0.3 + (8 - i / 4) / 10)])], "t1") + PL(q, "s1", 2) + range(9, (i) => { const d = i * 0.9 + 0.5, r = 9 + i * 1.7; return AR(x(d), y(-sink(d)) + 18, r, (S.T * 220) % 360, (S.T * 220) % 360 + 270, 1, 1.8); }).join("") + plane(X0 - 10, Y0 - 6, 108) + X(X0, Y0 - 42, ["lourd", "heavy"], "m b h");
      const fx = x(S.d), fy = y(S.h), inw = abs(S.h + sink(S.d) + 60) < 150; s += plane(fx, fy + (inw ? sin(S.T * 13) * 3 : 0), S.c === "l" ? 40 : S.c === "m" ? 62 : 100, inw ? sin(S.T * 9) * 9 : 0, { kind: S.c === "l" ? "ga" : "jet" }) + L(x(nd), 60, x(nd), 384, "s2 d", 2) + X(x(nd) - 5, 74, `${tr(["minimum", "minimum"])} ${nd} NM`, "e b c2 h");
      return s + X(22, 422, inw ? ["dans le sillage", "inside the wake"] : S.h >= 0 ? ["au-dessus : trajectoire sûre", "above: safe path"] : ["hors du sillage", "clear of the wake"], `b ${inw ? "c1" : "c4"}`, 1.2);
    },
    r: (S) => { const n = S.c === "l" ? 6 : S.c === "m" ? 5 : 4; return [[["Séparation radar", "Radar separation"], `${n} NM`, S.d >= n ? "ok" : "no"], [["Descente des tourbillons", "Vortex sink"], ["300 à 500 ft/min, jusqu'à 900 ft", "300 to 500 ft/min, down to 900 ft"]]]; },
    c: ["Rester au-dessus de sa trajectoire, toucher après son point de toucher, décoller avant son point de rotation. Tourbillons les plus forts : avion lourd, lent, en lisse. Un léger vent de travers peut maintenir un tourbillon sur la piste. Derrière un Super (J) : 5, 7 et 8 NM.", "Stay above its path, touch down beyond its touchdown point, lift off before its rotation point. Strongest vortices: heavy, slow, clean aircraft. A light crosswind can hold a vortex over the runway. Behind a Super (J): 5, 7 and 8 NM."],
  }, {
    t: ["Traverser une rafale descendante", "Flying through a microburst"],
    s: { x: { l: ["Position", "Position"], min: 0, max: 100, step: 1, v: 30, u: "%" }, w: { l: ["Intensité", "Intensity"], min: 10, max: 50, step: 5, v: 30, u: "kt" } }, an: true,
    d: (S) => {
      const u = (x) => S.w * sin(((x - 50) / 50) * PI) * -Math.exp(-(((x - 50) / 34) ** 2)) * 1.25, dn = (x) => Math.exp(-(((x - 50) / 16) ** 2));
      const px = 30 + S.x * 5.8; let alt = 150; for (let x = 0; x <= S.x; x++) alt += dn(x) * S.w * 0.09 - u(x) * 0.028; const yy = min(312, alt - 30);
      let s = sky() + ground(330) + cloud(320, 80, 260) + range(7, (i) => { const x0 = 260 + i * 20, q = (S.T * 0.7 + i * 0.13) % 1; return A(x0, 96 + q * 70, x0, 150 + q * 70, 2, 2.6); }).join("") + [-1, 1].map((d) => range(3, (i) => { const q = (S.T * 0.6 + i * 0.33) % 1; return P(`M${320 + d * 30} ${200 + i * 12}Q${320 + d * 60} ${300 - i * 14} ${320 + d * (150 + i * 30)} ${306 - i * 20}`, "s2", 2) + C(320 + d * (60 + q * 130), 300 - i * 18 - (1 - q) * 6, 3.5, "f2"); }).join("")).join("") + R(560, 327, 80, 7, "f0") + PL([[30, 120], [600, 327]], "sm d", 1.6) + plane(px, yy, 80, 6 + dn(S.x) * 6, { gear: true });
      const v = u(S.x); return s + X(24, 374, [v > 2 ? "vent de face" : v < -2 ? "vent arrière" : dn(S.x) > 0.5 ? "courant descendant" : "calme", v > 2 ? "headwind" : v < -2 ? "tailwind" : dn(S.x) > 0.5 ? "downdraught" : "calm"], "b c2", 1.2) + X(616, 374, `IAS ${nf(140 + v)} kt`, `e b ${v < -5 ? "c1" : ""}`, 1.3) + L(320, 398, 320, 420, "s0", 2) + R(v >= 0 ? 320 : 320 + v * 4, 402, abs(v) * 4, 14, v >= 0 ? "f4" : "f1", 2);
    },
    n: (S) => (S.x < 45 ? ["Vitesse et trajectoire montent : ne pas réduire la poussée, c'est le piège.", "Speed and path increase: do not reduce thrust, this is the trap."] : ["Poussée maximale (TOGA), assiette de sauvetage, aérofreins rentrés, configuration inchangée jusqu'à sortie du cisaillement.", "Maximum thrust (TOGA), escape attitude, speed brakes in, configuration unchanged until clear of the shear."]),
    c: ["Signes : ± 15 kt, ± 500 ft/min, ± 5° d'assiette, un point de glide, poussée anormale.", "Signs: ± 15 kt, ± 500 ft/min, ± 5° pitch, one dot of glide slope, unusual thrust."],
  }],
  "ops/hiver/degivrage": [{
    t: ["Durée de protection (holdover time)", "Holdover time"],
    s: { f: { l: ["Fluide", "Fluid"], o: [[1, "I"], [2, "II"], [4, "IV"]], v: 4 }, p: { l: ["Précipitation", "Precipitation"], o: [["l", ["neige faible", "light snow"]], ["m", ["neige modérée", "moderate snow"]], ["z", ["pluie verglaçante faible", "light freezing rain"]]], v: "m" }, t: { l: ["Température", "Temperature"], min: -25, max: 0, step: 1, v: -5, u: "°C" }, x: { l: ["Temps depuis le début de la dernière application", "Time since the start of the last application"], min: 0, max: 120, step: 1, v: 20, u: "min" } }, an: true,
    d: (S) => {
      const b = { 1: { l: [9, 16], m: [5, 9], z: [2, 5] }, 2: { l: [40, 70], m: [20, 40], z: [15, 25] }, 4: { l: [80, 115], m: [35, 75], z: [20, 35] } }[S.f][S.p]; const k = S.t < -14 ? 0.45 : S.t < -3 ? 0.75 : 1; const [lo, hi] = [b[0] * k, b[1] * k]; const st = S.x < lo ? 0 : S.x < hi ? 1 : 2;
      const q = 520 / 120; let s = P("M60 250Q90 196 220 196Q420 200 590 246Q420 262 220 262Q90 266 60 250Z", "skin", 2.4);
      const cl = clamp(1 - S.x / hi, 0, 1); s += P(`M76 ${226}Q130 196 230 194Q420 198 588 244L588 ${244 - 2}Q420 ${190 - cl * 16} 230 ${188 - cl * 20}Q120 ${192 - cl * 16} 76 226Z`, S.f === 1 ? "f3" : S.f === 2 ? "t0 sm" : "f4", 1.2).replace("/>", ` opacity="${(0.25 + cl * 0.65).toFixed(2)}"/>`);
      s += range(26, (i) => { const fx = 60 + ((i * 97 + S.T * 14) % 520), fy = ((i * 61 + S.T * 46) % 190); const top = 200 + abs(fx - 230) * 0.09; return C(fx, min(fy, top - 6), S.p === "z" ? 2 : 3.2, S.p === "z" ? "f2" : "fm"); }).join("");
      if (st > 0) s += range(st === 2 ? 34 : 12, (i) => { const fx = 100 + ((i * 41) % 440); return C(fx, 196 + abs(fx - 230) * 0.105, 4.5, "cloud", 1.2); }).join("");
      const y = 340; s += R(60, y, lo * q, 26, "f4") + R(60 + lo * q, y, (hi - lo) * q, 26, "f3") + R(60 + hi * q, y, max(0, 520 - hi * q), 26, "f1").replace("/>", ' opacity=".55"/>') + L(60 + S.x * q, y - 12, 60 + S.x * q, y + 36, "s0", 4) + range(7, (i) => X(60 + i * 20 * q, y + 56, `${i * 20}`, "m u")).join("") + X(60 + 520, y + 84, ["minutes", "minutes"], "e u");
      return s + X(60, 316, st === 0 ? ["protégé", "protected"] : st === 1 ? ["zone de prudence : contrôler", "caution range: check"] : ["protection perdue : nouveau traitement", "protection lost: treat again"], `b ${["c4", "c3", "c1"][st]}`, 1.2);
    },
    c: ["Type I orange, II incolore ou jaune, IV vert. En deux étapes : l'antigivrage suit le dégivrage dans les 3 min, et le temps se compte au début de la dernière application. Durées illustratives : seules les tables de la saison font foi.", "Type I orange, II clear or yellow, IV green. Two steps: anti-icing follows de-icing within 3 min, and time runs from the start of the last application. Illustrative times: only the current season's tables apply."],
  }],
  "ops/hiver/pistes": [{
    t: ["RWYCC : l'état de la piste par tiers", "RWYCC: runway condition by thirds"],
    s: { a: { l: ["1er tiers", "1st third"], min: 0, max: 6, step: 1, v: 5 }, b: { l: ["2e tiers", "2nd third"], min: 0, max: 6, step: 1, v: 3 }, e: { l: ["3e tiers", "3rd third"], min: 0, max: 6, step: 1, v: 2 } },
    d: (S) => {
      const v = [S.a, S.b, S.e], m = min(...v); const c = (n) => (n >= 5 ? 4 : n >= 3 ? 3 : 1);
      let s = R(30, 70, 580, 96, "asphalt") + range(14, (i) => R(66 + i * 38, 116, 20, 4, "fw")).join("") + range(6, (i) => R(36, 78 + i * 14, 18, 7, "fw")).join("");
      s += v.map((n, i) => `<g opacity="${n === 6 ? 0 : n === 5 ? 0.35 : 0.75}">${n <= 4 ? range(26, (j) => C(40 + i * 193 + ((j * 67) % 184), 78 + ((j * 41) % 80), n === 1 ? 9 : 7, n === 2 ? "f2" : "cloud", 1)).join("") : R(30 + i * 193.3, 70, 193, 96, "f2")}</g>`).join("") + [1, 2].map((i) => L(30 + i * 193.3, 58, 30 + i * 193.3, 178, "sw", 3)).join("") + v.map((n, i) => R(127 + i * 193 - 30, 24, 60, 38, `t${c(n)} s${c(n)}`, 6, 2) + X(127 + i * 193, 43, n, `m v b c${c(n)}`, 1.7) + X(127 + i * 193, 192, RWY[n][1], "m", 0.95)).join("");
      const f = RWY[m][2]; const k = 580 / 3.4; s += X(30, 268, ["distance d'atterrissage relative (tiers le plus défavorable)", "relative landing distance (worst third)"], "u") + (m === 0 ? X(30, 318, ["exploitation interdite", "no operations"], "b c1", 1.7) : R(30, 284, k, 26, "fm", 3) + X(38 + k, 303, ["sèche", "dry"], "") + R(30, 322, f * k, 26, `f${c(m)}`, 3) + X(38 + f * k, 341, `× ${nf(f, 2)}`, "b", 1.1));
      return s + X(30, 400, `RWYCC ${v.join("/")}`, "b n", 1.5);
    },
    c: ["Le code vient de la matrice RCAM et des comptes rendus des équipages ; il est publié dans le SNOWTAM (8 h au plus) et l'ATIS. Contaminée : plus de 25 % d'un tiers couvert. Facteurs de distance illustratifs.", "The code comes from the RCAM matrix and pilot reports; it is published in the SNOWTAM (8 h maximum) and ATIS. Contaminated: more than 25% of a third covered. Illustrative distance factors."],
  }],
  "ops/speciales/bruit-oiseaux": [{
    t: ["NADP 1 et NADP 2", "NADP 1 and NADP 2"],
    s: { n: { l: ["Procédure", "Procedure"], o: [[1, "NADP 1"], [2, "NADP 2"]], v: 1 } },
    d: (S) => {
      const p = plot({ x: [0, 12], y: [0, 4400], xt: 2, yt: 1000, box: [66, 24, 550, 240], xl: ["distance depuis le lâcher des freins (NM)", "distance from brake release (NM)"], yl: "ft" });
      const a = [[0, 0], [1.6, 0], [2.6, 800], [6.6, 3000], [9.4, 3350], [12, 4300]], b = [[0, 0], [1.6, 0], [2.6, 800], [5.4, 1500], [8.2, 3000], [12, 4300]]; const [on, of] = S.n === 1 ? [a, b] : [b, a];
      const al = (q, x) => tab(q, x), nz = (q, n) => (x) => { const h = al(q, x), g = (a, b) => clamp((x - a) / (b - a), 0, 1); return 100 - 21 * Math.log10(max(220, h) / 220) - (n === 1 ? 6 * g(2.6, 3) - 4 * g(6.6, 7) + 5 * g(9.2, 9.8) : 1 * g(2.6, 3) + 8 * g(5.4, 6)); };
      let s = p.ax + p.p(of, "sg", 3) + p.p(on, S.n === 1 ? "s1" : "s2", 4) + p.dot(2.6, 800, 0, ["800 ft : réduction de poussée", "800 ft: thrust reduction"]) + (S.n === 1 ? p.dot(6.6, 3000, 1, ["3 000 ft : accélération", "3,000 ft: acceleration"], "e") : p.dot(5.4, 1500, 2, ["volets rentrés", "flaps up"]));
      const q = plot({ x: [0, 12], y: [66, 102], xt: 0, yt: 0, box: [66, 306, 550, 110], yl: ["bruit au sol", "noise on the ground"] });
      return s + q.band(2.6, 5.4, S.n === 1 ? "t4" : "t0") + q.band(7.2, 12, S.n === 2 ? "t4" : "t0") + q.ax + q.f(nz(a, 1), S.n === 1 ? "s1" : "sg", { a: 1.7, w: S.n === 1 ? 3.6 : 2.4 }) + q.f(nz(b, 2), S.n === 2 ? "s2" : "sg", { a: 1.7, w: S.n === 2 ? 3.6 : 2.4 }) + X(q.X(4), 408, ["proche", "close-in"], "m b h") + X(q.X(10), 408, ["éloignée", "distant"], "m b h");
    },
    n: (S) => (S.n === 1 ? ["Volets gardés, V2 + 10 à 20 kt jusqu'à 3 000 ft : l'avion passe haut près de l'aérodrome.", "Flaps kept, V2 + 10 to 20 kt up to 3,000 ft: the aircraft is high close to the aerodrome."] : ["Accélération et rentrée des volets dès 800 ft, puis montée en lisse : moins de bruit au loin.", "Acceleration and flap retraction from 800 ft, then clean climb: less noise further away."]),
    c: ["Aucun virage en même temps que la réduction de poussée. La sécurité passe avant : le commandant peut s'écarter de la procédure. Collisions aviaires : surtout sous 1 500 ft, au lever et au coucher du soleil. Profils et niveaux illustratifs.", "No turn at the same time as the thrust reduction. Safety comes first: the commander may depart from the procedure. Bird strikes: mostly below 1,500 ft, at dawn and dusk. Illustrative profiles and levels."],
  }],
  "ops/speciales/surete-mp": [{
    t: ["Les neuf classes de marchandises dangereuses", "The nine classes of dangerous goods"],
    i: [["1", ["Explosifs : munitions, feux d'artifice.", "Explosives: ammunition, fireworks."]], ["2", ["Gaz : inflammables, non inflammables, toxiques.", "Gases: flammable, non-flammable, toxic."]], ["3", ["Liquides inflammables : essence, peinture, alcool.", "Flammable liquids: petrol, paint, alcohol."]], ["4", ["Solides inflammables, combustion spontanée, dangereux au contact de l'eau.", "Flammable solids, spontaneously combustible, dangerous when wet."]], ["5", ["Comburants et peroxydes organiques : générateurs d'oxygène.", "Oxidisers and organic peroxides: oxygen generators."]], ["6", ["Toxiques et infectieuses : échantillons biologiques.", "Toxic and infectious: biological samples."]], ["7", ["Radioactives : indice de transport, éloignement des personnes.", "Radioactive: transport index, distance from people."]], ["8", ["Corrosives : acide de batterie, mercure.", "Corrosives: battery acid, mercury."]], ["9", ["Divers : batteries au lithium, neige carbonique, aimants.", "Miscellaneous: lithium batteries, dry ice, magnets."]]],
    d: (S) => {
      const col = ["#ea7a1c", "#cf2f2f", "#cf2f2f", "#fff", "#f2c81e", "#fff", "#f2c81e", "#fff", "#fff"], ink = ["#111", "#fff", "#fff", "#111", "#111", "#111", "#111", "#111", "#111"];
      const dia = (x, y, r, i) => { const c = ["#111", "#fff"][ink[i] === "#fff" ? 1 : 0]; const sh = `<path d="M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z" style="fill:${col[i]};stroke:#111;stroke-width:1.6"/>` + (i === 3 ? range(6, (j) => { const q = -r * 0.75 + j * r * 0.3; const h = r - abs(q); return `<path d="M${x + q} ${y - h}V${y + h}" style="stroke:#cf2f2f;stroke-width:${r * 0.12};fill:none"/>`; }).join("") : i === 7 ? `<path d="M${x - r} ${y}H${x + r}L${x} ${y + r}Z" style="fill:#111"/>` : i === 8 ? range(5, (j) => { const q = (-0.5 + j * 0.25) * r; return `<path d="M${x + q} ${y - (r - abs(q))}V${y}" style="stroke:#111;stroke-width:${r * 0.09};fill:none"/>`; }).join("") : i === 6 ? `<path d="M${x - r} ${y}H${x + r}L${x} ${y + r}Z" style="fill:#fff;stroke:#111;stroke-width:1.2"/>` : "") + `<text x="${x}" y="${y + r * 0.72}" text-anchor="middle" font-family="var(--sans)" font-weight="700" font-size="${r * 0.42}" style="fill:${i === 7 ? "#fff" : c}${i === 3 ? ";paint-order:stroke;stroke:#fff;stroke-width:4px" : ""}">${i + 1}</text>`; return sh; };
      return range(9, (i) => hit("k", i, (S.k === i ? R(30 + (i % 3) * 112, 34 + Math.floor(i / 3) * 128, 108, 122, "t1 s1", 8, 2) : R(30 + (i % 3) * 112, 34 + Math.floor(i / 3) * 128, 108, 122, "ghost")) + dia(84 + (i % 3) * 112, 95 + Math.floor(i / 3) * 128, 50, i))).join("") + dia(508, 170, 108, S.k) + X(508, 322, ["n° ONU : 4 chiffres", "UN number: 4 digits"], "m b") + X(508, 350, ["NOTOC au commandant", "NOTOC to the commander"], "m") + X(508, 378, ["compte rendu sous 72 h", "report within 72 h"], "m");
    },
    c: ["Doc 9284 de l'OACI, annexe 18. Transport soumis à l'approbation de l'exploitant ; batteries de rechange en cabine seulement. Intervention illicite : 7500.", "ICAO Doc 9284, Annex 18. Carriage subject to operator approval; spare batteries in the cabin only. Unlawful interference: 7500."],
  }],
};
