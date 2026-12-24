// 031 / 032 Mass, balance and performance, set from the training manual: trim sheet, floor limits, mass-V1 diagram, class B obstacle
import { X, L, P, PL, PG, R, C, A, D, plot, nf, abs, min, max, range, clamp, tab, fs, tr } from "./kit.js";

// fictitious airliner of the lesson: index = mass (kg) × (arm − 25 m) / 2000 + 50, LEMAC 24 m, MAC 7 m
const idx = (m, arm) => (m * (arm - 25)) / 2;
const pcOf = (M, I) => ((25 + ((I - 50) * 2) / M - 24) / 7) * 100;
const iOf = (M, pc) => 50 + (M * (24 + 0.07 * pc - 25)) / 2;
const trim = (S) => {
  const rows = [
    [["Cabine A", "Cabin A"], S.a * 0.084, 15], [["Cabine B", "Cabin B"], 12.6, 30], [["Cabine C", "Cabin C"], S.c * 0.084, 40],
    [["Soute avant", "Fwd hold"], S.h, 18], [["Soute arrière", "Aft hold"], S.g, 36],
  ].map(([l, m, arm]) => ({ l, m, d: idx(m, arm) }));
  const zfm = 130 + rows.reduce((s, r) => s + r.m, 0), zi = 60 + rows.reduce((s, r) => s + r.d, 0);
  const tom = zfm + S.f, ti = zi + tab([[0, 0], [30, -9], [60, -8], [90, 4]], S.f);
  return { rows, zfm, zi, tom, ti, zp: pcOf(zfm, zi), tp: pcOf(tom, ti) };
};
const LO = 15, HI = 34;

// floor limits: 350 kg/m and 300 kg/m²
const box = (S) => { const [l, w] = S.o ? [S.w, S.l] : [S.l, S.w]; return { l, w, lin: S.m / l, sur: S.m / (l * w) }; };

// mass-V1 diagram: two straight limits around a 3,000 m runway (illustrative)
const v1 = (S) => {
  const asda = (v) => 270 + 0.05 * S.s - 1.1 * (v - 140), toda = (v) => 270 + 0.04 * S.c + (v - 140);
  const x = 140 + (0.05 * S.s - 0.04 * S.c) / 2.1, top = toda(x);
  return { asda, toda, x, top, lo: max(120, 140 + (S.m - 270 - 0.04 * S.c)), hi: 140 + (270 + 0.05 * S.s - S.m) / 1.1 };
};

// class B twin: all-engine gradient × 0.77 up to the cloud base, then one-engine gradient (ft, m)
const climb = (S) => {
  const g1 = S.g / 100 * 0.77, g2 = S.e / 100, x1 = ((S.b - 50) / g1) * 0.3048;
  const h = (x) => (x < x1 ? 50 + (x / 0.3048) * g1 : S.b + ((x - x1) / 0.3048) * g2);
  return { x1, h, over: h(S.x) - S.z };
};

export default {
  "masse/centrage/exemple": [{
    t: ["La feuille de centrage, ligne par ligne", "The trim sheet, row by row"],
    s: {
      a: { l: ["Passagers cabine A", "Cabin A passengers"], min: 0, max: 80, step: 1, v: 60 },
      c: { l: ["Passagers cabine C", "Cabin C passengers"], min: 0, max: 110, step: 1, v: 80 },
      h: { l: ["Soute avant", "Forward hold"], min: 0, max: 15, step: 0.5, v: 6, u: "t" },
      g: { l: ["Soute arrière", "Aft hold"], min: 0, max: 15, step: 0.5, v: 4, u: "t" },
      f: { l: ["Carburant au décollage", "Take-off fuel"], min: 10, max: 70, step: 1, v: 60, u: "t" },
    },
    d: (S) => {
      const q = trim(S), x0 = 112, x1 = 620, px = (i) => x0 + ((clamp(i, -12, 252) + 15) / 270) * (x1 - x0), rh = 33;
      let o = "", i = 60, y = 14;
      o += X(x0 - 8, y + 9, ["indice", "index"], "e u") + range(6, (n) => X(px(n * 50), y + 9, String(n * 50), "m u")).join("");
      y += 16;
      const path = [[px(60), y]];
      q.rows.forEach((r, n) => {
        const yy = y + n * rh;
        o += R(x0, yy, x1 - x0, rh, n % 2 ? "fs sg" : "sg", 0, 1) + X(x0 - 8, yy + rh / 2 + fs(0.35), r.l, "e");
        path.push([px(i), yy + rh / 2]); i += r.d; path.push([px(i), yy + rh / 2]);
      });
      const top = y + 5 * rh, y1 = 436, py = (m) => y1 - ((m - 130) / 130) * (y1 - top - 8);
      o += PG([[px(iOf(140, LO)), py(140)], [px(iOf(235, LO)), py(235)], [px(iOf(235, HI)), py(235)], [px(iOf(140, HI)), py(140)]], "t4 s4", 1.8);
      for (const pc of [20, 25, 30]) o += L(px(iOf(140, pc)), py(140), px(iOf(235, pc)), py(235), "sm d", 1.2) + X(px(iOf(235, pc)), py(235) + fs(1.1), `${pc} %`, "m u h", 0.9);
      const lim = q.zfm > 170;
      o += L(x0, py(170), x1, py(170), lim ? "s1 d" : "sm d", 1.6) + X(x1, py(170) - 5, "MZFM 170 t", `e h ${lim ? "c1 b" : "u"}`);
      path.push([px(q.zi), py(q.zfm)]);
      o += PL(path, "s2", 3) + A(px(q.zi), py(q.zfm), px(q.ti), py(q.tom), 3, 3);
      const good = (p) => p >= LO && p <= HI;
      o += C(px(q.zi), py(q.zfm), 6, good(q.zp) && !lim ? "f4" : "f1") + X(px(q.zi) + (q.zi > 200 ? -11 : 11), py(q.zfm) + fs(1), "ZFM", q.zi > 200 ? "e b h" : "b h");
      o += C(px(q.ti), py(q.tom), 6, good(q.tp) && q.tom <= 235 ? "f4" : "f1") + X(px(q.ti) + (q.ti > 200 ? -11 : 11), py(q.tom) + fs(0.4), "TOM", q.ti > 200 ? "e b h" : "b h");
      return o;
    },
    r: (S) => { const q = trim(S), g = (p) => (p >= LO && p <= HI ? "good" : "bad"); return [["ZFM", `${nf(q.zfm, 1)} t`, q.zfm > 170 ? "bad" : "good"], [["Centrage ZFM", "ZFM CG"], `${nf(q.zp, 1)} %`, g(q.zp)], ["TOM", `${nf(q.tom, 1)} t`, q.tom > 235 ? "bad" : "good"], [["Centrage décollage", "Take-off CG"], `${nf(q.tp, 1)} %`, g(q.tp)]]; },
    c: ["Chaque ligne décale l'indice vers la gauche (charge en avant) ou vers la droite (charge en arrière). La cabine B reste à 150 passagers. Avion fictif de l'exemple, enveloppe de 15 à 34 % choisie pour l'exercice.", "Each row moves the index left (load ahead) or right (load behind). Cabin B stays at 150 passengers. Fictitious aircraft of the example, 15 to 34 % envelope chosen for the exercise."],
  }],

  "masse/centrage/carburant": [{
    t: ["La caisse passe-t-elle sur le plancher ?", "Will the floor take this box?"],
    s: {
      m: { l: ["Masse de la caisse", "Box mass"], min: 100, max: 1200, step: 10, v: 700, u: "kg" },
      l: { l: ["Longueur", "Length"], min: 0.6, max: 3, step: 0.1, v: 1.8, u: "m", f: (v) => nf(v, 1) + " m" },
      w: { l: ["Largeur", "Width"], min: 0.6, max: 2, step: 0.1, v: 1.4, u: "m", f: (v) => nf(v, 1) + " m" },
      o: { l: ["Tourner d'un quart de tour", "Turn by 90°"], b: true, v: false },
    },
    d: (S) => {
      const q = box(S), k = 92, cx = 200, cy = 215, w = q.l * k, h = q.w * k, a = q.lin > 350, b = q.sur > 300;
      let o = R(30, 50, 340, 330, "fs sm", 4, 1.6);
      o += range(6, (i) => L(30, 50 + (i + 1) * 47, 370, 50 + (i + 1) * 47, "sg", 1.2)).join("") + range(6, (i) => L(30 + (i + 1) * 48.5, 50, 30 + (i + 1) * 48.5, 380, "sg", 1.2)).join("");
      o += R(cx - w / 2, cy - h / 2, w, h, a || b ? "t1 s1" : "t4 s4", 4, 2.6) + X(cx, cy + fs(0.4), `${nf(S.m)} kg`, "m b", 1.15);
      o += D(cx - w / 2, cy + h / 2 + 16, cx + w / 2, cy + h / 2 + 16, `${nf(q.l, 1)} m`) + (w > 190 ? X(cx + w / 2 - 8, cy + fs(0.4), `${nf(q.w, 1)} m`, "e") : X(cx + w / 2 + 8, cy + fs(0.4), `${nf(q.w, 1)} m`, "h"));
      o += A(60, 408, 340, 408, 0, 2.4) + X(200, 408 + fs(1.4), ["axe de l'avion", "aircraft axis"], "m u");
      const bar = (y, lab, v, lim, u) => { const r = v / lim, bad = r > 1, W1 = 190; return X(410, y - 12, lab, "b") + R(410, y, W1, 20, "fs sm", 3, 1.4) + R(410, y, min(1, r / 1.6) * W1, 20, bad ? "f1" : "f4", 3) + L(410 + W1 / 1.6, y - 5, 410 + W1 / 1.6, y + 25, "s0", 2.4) + X(410, y + 24 + fs(1.1), `${nf(v)} ${u}`, bad ? "c1 b" : "c4 b") + X(600, y + 24 + fs(1.1), [`max. ${nf(lim)}`, `max. ${nf(lim)}`], "e u"); };
      o += bar(120, ["Charge linéaire", "Linear load"], q.lin, 350, "kg/m") + bar(240, ["Charge surfacique", "Area load"], q.sur, 300, "kg/m²");
      return o;
    },
    r: (S) => { const q = box(S), a = q.lin > 350, b = q.sur > 300; return [[["Charge linéaire", "Linear load"], `${nf(q.lin)} kg/m`, a ? "bad" : "good"], [["Charge surfacique", "Area load"], `${nf(q.sur)} kg/m²`, b ? "bad" : "good"], [["Verdict", "Verdict"], a && b ? ["refusée deux fois", "fails both"] : a ? ["trop courte dans l'axe", "too short along the axis"] : b ? ["répartir sur un plancher", "use a spreader floor"] : ["acceptée", "accepted"], a || b ? "bad" : "good"]]; },
    c: ["Vue de dessus. Tourner la caisse change la charge linéaire, jamais la charge surfacique. Limites de l'exemple : 350 kg/m et 300 kg/m².", "Seen from above. Turning the box changes the linear load, never the area load. Limits of the example: 350 kg/m and 300 kg/m²."],
  }],

  "perf/decollage/distances-declarees": [{
    t: ["Le diagramme masse – V1", "The mass – V1 diagram"],
    s: {
      s: { l: ["Prolongement d'arrêt", "Stopway"], min: 0, max: 400, step: 10, v: 0, u: "m" },
      c: { l: ["Prolongement dégagé", "Clearway"], min: 0, max: 400, step: 10, v: 0, u: "m" },
      m: { l: ["Masse au décollage", "Take-off mass"], min: 225, max: 290, step: 1, v: 255, u: "t" },
    },
    d: (S) => {
      const q = v1(S), p = plot({ x: [110, 170], y: [220, 300], xt: 10, yt: 10, xl: "V1 (kt)", yl: ["masse (t)", "mass (t)"] });
      const ok = S.m <= q.top + 1e-6 && q.hi >= q.lo;
      const zone = [[120, 220], [120, max(220, q.toda(120))], [q.x, q.top], [min(170, 140 + (270 + 0.05 * S.s - 220) / 1.1), 220]];
      let o = p.ax + PG(zone.map(([a, b]) => [p.X(a), p.Y(b)]), "t4");
      o += p.f(q.toda, "s2", { w: 3 }) + p.f(q.asda, "s3", { w: 3 }) + p.v(120, "sm d", ["V1 ≥ VMCG", "V1 ≥ VMCG"], "e lo");
      const vt = 160 - 0.04 * S.c, va = min(157, 140 + (15 + 0.05 * S.s) / 1.1);
      o += X(p.X(vt) - 12, p.Y(290) - 2, ["poursuivre : TODA", "continue: TODA"], "e b c2 h") + X(p.X(va) + 8, p.Y(q.asda(va)) - 2, ["s'arrêter : ASDA", "stop: ASDA"], "b c3 h");
      o += p.dot(q.x, q.top, 0, `${nf(q.top)} t`, "m");
      if (ok) o += L(p.X(q.lo), p.Y(S.m), p.X(q.hi), p.Y(S.m), "s4", 6) + X(p.X((q.lo + q.hi) / 2), p.Y(S.m) + fs(1.6), ["V1 possibles", "possible V1"], "m b c4 h");
      else o += L(p.X(110), p.Y(S.m), p.X(170), p.Y(S.m), "s1 d", 2.4) + X(p.X(140), p.Y(226), ["aucune V1 possible à cette masse", "no possible V1 at this mass"], "m b c1 h");
      return o;
    },
    r: (S) => { const q = v1(S), ok = S.m <= q.top + 1e-6 && q.hi >= q.lo; return [[["Masse limitée par la piste", "Field length limited mass"], `${nf(q.top)} t`], [["V1 à cette masse", "V1 at that mass"], `${nf(q.x)} kt`], [["Plage pour la masse choisie", "Range for the chosen mass"], ok ? `${nf(q.lo)} – ${nf(q.hi)} kt` : ["aucune", "none"], ok ? "good" : "bad"], [["Piste", "Runway"], abs(S.s - S.c) < 5 ? ["équilibrée", "balanced"] : ["non équilibrée", "unbalanced"]]]; },
    c: ["Un prolongement d'arrêt déplace la limite ASDA : masse et V1 augmentent. Un prolongement dégagé déplace la limite TODA : la masse augmente, V1 diminue. Droites simplifiées pour une piste de 3 000 m.", "A stopway moves the ASDA limit: mass and V1 increase. A clearway moves the TODA limit: mass increases, V1 decreases. Simplified lines for a 3,000 m runway."],
  }],

  "perf/decollage/classe-b": [{
    t: ["Bimoteur léger : franchir l'obstacle", "Light twin: clearing the obstacle"],
    s: {
      b: { l: ["Perte des repères visuels", "Visual reference lost at"], min: 150, max: 1000, step: 5, v: 435, u: "ft" },
      g: { l: ["Pente, deux moteurs", "Gradient, two engines"], min: 4, max: 14, step: 0.5, v: 10, f: (v) => nf(v, 1) + " %" },
      e: { l: ["Pente, un moteur", "Gradient, one engine"], min: 0, max: 4, step: 0.1, v: 1.5, f: (v) => nf(v, 1) + " %" },
      x: { l: ["Distance de l'obstacle", "Obstacle distance"], min: 300, max: 4000, step: 50, v: 1800, u: "m" },
      z: { l: ["Hauteur de l'obstacle", "Obstacle height"], min: 50, max: 900, step: 10, v: 420, u: "ft" },
    },
    d: (S) => {
      const q = climb(S), p = plot({ x: [0, 4200], y: [0, 1200], xt: 1000, yt: 200, xl: ["distance (m)", "distance (m)"], yl: ["hauteur (ft)", "height (ft)"] });
      const bad = q.over < 50, xe = 4200, seen = min(q.x1, xe);
      let o = p.ax + `<g opacity=".5">${R(p.l, p.t, p.w, p.Y(S.b) - p.t, "t0")}</g>` + L(p.l, p.Y(S.b), p.l + p.w, p.Y(S.b), "sm d", 1.6) + X(p.l + p.w - 6, p.Y(S.b) - 8, ["sans repères visuels", "no visual reference"], "e u h");
      const ox = p.X(S.x), oy = p.Y(S.z);
      o += PG([[ox - 26, p.Y(0)], [ox - 5, oy], [ox + 5, oy], [ox + 26, p.Y(0)]], "t0 s0", 2) + L(ox - 34, p.Y(S.z + 50), ox + 34, p.Y(S.z + 50), bad ? "s1" : "s4", 2.6) + X(ox + 40, p.Y(S.z + 50) + fs(1.3), ["+ 50 ft", "+ 50 ft"], `h ${bad ? "c1" : "c4"}`);
      o += PL([[p.X(0), p.Y(50)], [p.X(seen), p.Y(min(1200, q.h(seen)))]], "s2", 3.4);
      if (q.x1 < xe) o += PL([[p.X(q.x1), p.Y(S.b)], [p.X(xe), p.Y(q.h(xe))]], "s3", 3.4) + C(p.X(q.x1), p.Y(S.b), 5, "f1") + X(p.X(q.x1) - (q.x1 > 1100 ? 9 : 0), p.Y(S.b) - fs(q.x1 > 1100 ? 0.7 : 1.4), ["panne supposée", "assumed failure"], `${q.x1 > 1100 ? "e " : ""}b c1 h`);
      o += X(p.X(seen * 0.45), p.Y(q.h(seen * 0.45)) + fs(1.9), "× 0,77".replace(",", tr([",", "."])), "b c2 h");
      return o;
    },
    r: (S) => { const q = climb(S); return [[["Hauteur au-dessus de l'obstacle", "Height above the obstacle"], `${nf(q.over)} ft`, q.over < 50 ? "bad" : "good"], [["Marge exigée", "Required margin"], "50 ft"], [["Distance de la panne", "Failure distance"], `${nf(q.x1)} m`], [["Pente retenue, deux moteurs", "Gradient used, two engines"], `${nf(S.g * 0.77, 1)} %`]]; },
    c: ["Trajectoire comptée depuis 50 ft, à la fin de la distance de décollage exigée. Plus le plafond est haut, plus on profite longtemps des deux moteurs dans le calcul.", "Flight path starting at 50 ft, at the end of the required take-off distance. The higher the cloud base, the longer the calculation benefits from two engines."],
  }],
};
