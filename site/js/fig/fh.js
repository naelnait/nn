// 040 Human performance and limitations
import { stack, SP, AR, X, L, P, PL, PG, R, C, E, G, A, D, N, at, arc, pol, plot, bars, node, plane, planeTop, planeBack, hit, person, cells, ground, sky, dial, nf, rad, sin, cos, tan, atan2, sqrt, abs, min, max, PI, clamp, lerp, range, tab, two, isaP, fs, isSmall, tr } from "./kit.js";

const SaO2 = (po2) => 100 / (1 + (27 / Math.max(1, po2)) ** 2.7); // Hill curve, P50 = 27 mmHg
const mm = (ft) => isaP(ft) * 0.75006;
const PAO2 = (ft, f = 0.21) => max(5, (mm(ft) - 47) * f - 40 / 0.85 * (ft > 10000 ? max(0.72, 1 - (ft - 10000) / 60000) : 1)); // alveolar
const headSide = (x, y, s, c = "skin") => at(x, y, P("M-34 60V28C-48 14-52-10-44-30C-34-54-8-64 16-58C38-53 50-36 50-16L60 4L50 8V22Q50 34 38 34H26V60Z", c, 2), 0, s);
const box = (x, y, w, h, t, on, sub) => R(x - w / 2, y - h / 2, w, h, on ? "t1 s1" : "fs s0", 6, on ? 2.4 : 1.6) + X(x, y + (sub ? -fs(0.35) : 0), t, `m v b ${on ? "c1" : ""}`) + (sub ? X(x, y + fs(0.85), sub, "m v u", 0.9) : "");

export default {
  "fh/bases/securite": [{
    t: ["Le modèle SHELL", "The SHELL model"],
    i: [["L – S", ["Individu et procédures : documents, check-lists, symboles, réglementation. Erreur type : check-list ambiguë.", "Liveware and software: documents, checklists, symbols, regulations. Typical error: ambiguous checklist."]], ["L – H", ["Individu et machine : sièges, commandes, affichages. Erreur type : altimètre à trois aiguilles mal lu.", "Liveware and hardware: seats, controls, displays. Typical error: misread three-pointer altimeter."]], ["L – E", ["Individu et environnement : bruit, température, turbulence, décalage horaire, pression commerciale.", "Liveware and environment: noise, temperature, turbulence, jet lag, commercial pressure."]], ["L – L", ["Individu et autres individus : équipage, contrôle, maintenance. C'est le domaine du CRM.", "Liveware and liveware: crew, ATC, maintenance. This is the domain of CRM."]]],
    d: (S) => {
      const [cx, cy] = [320, 218], w = 118;
      const zig = (x, y, h, hor) => { const n = 6; return range(n + 1, (i) => { const q = -w / 2 + (i * w) / n; const o = i % 2 ? 6 : -6; return hor ? [x + q, y + o] : [x + o, y + q]; }); };
      const blk = (dx, dy, l, sub, i) => { const x = cx + dx, y = cy + dy; return (i >= 0 ? hit("k", i, R(x - w / 2, y - w / 2, w, w, S.k === i ? "t1 s1" : "t0 s0", 8, S.k === i ? 3 : 1.8) + X(x, y - 10, l, `m v b ${S.k === i ? "c1" : ""}`, 2.6) + X(x, y + 32, sub, "m v", 0.92)) : R(x - w / 2, y - w / 2, w, w, "t2 s2", 8, 2.4) + X(x, y - 10, l, "m v b c2", 2.6) + X(x, y + 32, sub, "m v", 0.92)); };
      const g = w + 14;
      return blk(0, 0, "L", ["individu", "liveware"], -1) + blk(-g, 0, "H", ["matériel", "hardware"], 1) + blk(0, -g, "S", ["procédures", "software"], 0) + blk(g, 0, "E", ["environnement", "environment"], 2) + blk(0, g, "L", ["les autres", "other people"], 3) + PL([zig(cx, cy - g / 2, 0, true), zig(cx - g / 2, cy, 0, false), zig(cx + g / 2, cy, 0, false), zig(cx, cy + g / 2, 0, true)][S.k], "s1", 4);
    },
    c: ["L'individu est au centre ; les bords irréguliers rappellent que rien ne s'ajuste parfaitement. L'accident naît le plus souvent à une interface.", "The human is at the centre; the irregular edges recall that nothing fits perfectly. Accidents usually start at an interface."],
  }, {
    t: ["Les plaques de Reason", "Reason's Swiss cheese"],
    s: { a: { l: ["Organisation : failles", "Organisation: holes"], min: 0, max: 5, step: 1, v: 4 }, b: { l: ["Supervision : failles", "Supervision: holes"], min: 0, max: 5, step: 1, v: 3 }, c: { l: ["Conditions préalables : failles", "Preconditions: holes"], min: 0, max: 5, step: 1, v: 4 }, d: { l: ["Actes non sûrs : failles", "Unsafe acts: holes"], min: 0, max: 5, step: 1, v: 3 } },
    d: (S) => {
      const n = [S.a, S.b, S.c, S.d], hy = [[2, 0, 4, 1, 3], [2, 3, 1, 0, 4], [2, 1, 4, 3, 0], [2, 4, 0, 3, 1]];
      const lab = [["organisation", "organisation"], ["supervision", "supervision"], ["conditions", "preconditions"], ["actes", "acts"]];
      let stop = n.findIndex((v) => v === 0);
      let s = "";
      const yy = 210;
      const xs = range(4, (i) => 130 + i * 120);
      const xe = stop < 0 ? 620 : xs[stop] - 10;
      for (let i = 3; i >= 0; i--) { const x = xs[i]; const hol = hy[i].slice(0, n[i]); s = `<g>${P(`M${x - 34} 80L${x + 34} 50V340L${x - 34} 370Z`, "t3 s3", 2)}${hol.map((h) => E(x + ((h * 7) % 13) - 6, yy + (h - 2) * 54 + (h === 2 ? 0 : 6), 14, 17, "fp s3", 1.8)).join("")}${X(x, 396, lab[i], "m b", 0.95)}</g>` + s; }
      return X(16, 188, ["danger", "hazard"], "b c1") + s + A(16, yy, xe, yy, 1, 5) + X(xe + (stop < 0 ? -4 : 0), yy - 20, stop < 0 ? ["accident", "accident"] : ["arrêté", "stopped"], `${stop < 0 ? "e" : "e"} b h ${stop < 0 ? "c1" : "c4"}`, 1.2);
    },
    n: (S) => ([S.a, S.b, S.c, S.d].every((v) => v) ? ["Toutes les plaques sont percées dans l'alignement : la trajectoire d'accident traverse.", "Every slice has an aligned hole: the accident trajectory passes through."] : ["Une seule barrière intacte suffit à arrêter l'enchaînement.", "A single intact barrier is enough to break the chain."]),
    c: ["Failles actives : erreurs en première ligne. Failles latentes : décisions de l'organisation, présentes bien avant. Le SMS cherche les secondes avant qu'elles ne s'alignent.", "Active failures: front-line errors. Latent failures: organisational decisions made long before. An SMS looks for the latter before they line up."],
  }],
  "fh/bases/tem": [{
    t: ["Menace, erreur, état indésirable", "Threat, error, undesired state"],
    i: [[["Menace", "Threat"], ["Événement extérieur à l'équipage qui augmente la complexité : météo, relief, trafic, panne, retard. Se gère par l'anticipation (briefing).", "Event outside the crew that increases complexity: weather, terrain, traffic, malfunction, delay. Managed by anticipation (briefing)."]], [["Erreur", "Error"], ["Action ou inaction de l'équipage qui s'écarte de l'intention : pilotage, procédure, communication. Se gère par le contrôle croisé.", "Crew action or inaction that departs from intention: handling, procedure, communication. Managed by cross-checking."]], [["État indésirable (UAS)", "Undesired state (UAS)"], ["Avion dans une position, vitesse ou configuration qui réduit les marges : approche non stabilisée. On corrige l'état, pas l'erreur : remise des gaz.", "Aircraft in a position, speed or configuration that reduces margins: unstable approach. Fix the state, not the error: go around."]]],
    d: (S) => {
      const st = [["menace", "threat"], ["erreur", "error"], ["état indésirable", "undesired state"]], ex = [["vent arrière en finale, piste courte", "tailwind on final, short runway"], ["volets sortis trop tard, annonce oubliée", "flaps late, missed call-out"], ["500 ft, + 20 kt, 1 200 ft/min", "500 ft, + 20 kt, 1,200 ft/min"]], ct = [["anticiper", "anticipate"], ["reconnaître", "recognise"], ["rétablir", "recover"]];
      let s = sky() + ground(380) + R(500, 377, 140, 7, "f0");
      const p = [[60, 110], [240, 178], [420, 280]];
      s += PL([[20, 96], [620, 378]], "s4 d", 2) + plane(p[S.k][0] + 20, p[S.k][1] - (S.k === 2 ? 34 : 10), 100, S.k === 2 ? 14 : 6, { gear: true });
      return s + st.map((t, i) => hit("k", i, box(110 + i * 208, 34, 186, 40, t, S.k === i))).join("") + A(206, 34, 222, 34, 0, 2.4) + A(414, 34, 430, 34, 0, 2.4) + X(320, 412, ex[S.k], "m b", 1.1) + X(p[S.k][0] + 40, p[S.k][1] + 34, ct[S.k], "b c4 h", 1.4);
    },
  }],
  "fh/physiologie/respiration": [{
    t: ["Ventilation et transport de l'oxygène", "Ventilation and oxygen transport"],
    s: { a: { l: ["Altitude cabine", "Cabin altitude"], min: 0, max: 25000, step: 500, v: 0, u: "ft" }, f: { l: ["Fréquence respiratoire", "Breathing rate"], min: 6, max: 40, step: 1, v: 14, u: ["/min", "/min"] } }, an: true,
    d: (S) => {
      const sat = SaO2(PAO2(S.a) * 0.95), q = 0.5 - 0.5 * cos(S.T * S.f * 0.105);
      const lung = (sg) => at(200, 170, P(`M8 -10C40 -34 78 0 88 52C96 96 84 122 62 122C36 122 22 104 14 96C6 60 6 20 8 -10Z`, "t1 s1", 2).replace("<path", `<path transform="scale(${sg * (0.92 + q * 0.14)} ${0.94 + q * 0.1})"`));
      let s = P("M200 40V130M200 130L166 160M200 130L234 160", "s0", 9) + P("M200 40V130M200 130L166 160M200 130L234 160", "sp", 5) + lung(1) + lung(-1) + PL([[96, 316 + q * 12], [140, 300 + q * 22], [200, 296 + q * 26], [260, 300 + q * 22], [304, 316 + q * 12]], "s0", 4) + X(200, 372, ["diaphragme", "diaphragm"], "m u");
      s += (q > 0.5 ? A(236, 30, 236, 66, 2, 4) : A(236, 66, 236, 30, 3, 4)) + X(250, 54, q > 0.5 ? "O₂" : "CO₂", "b h");
      // capillary with haemoglobin
      const n = 9;
      s += C(476, 110, 66, "t2 s2", 2) + X(476, 104, ["alvéole", "alveolus"], "m v") + X(476, 104 + fs(1.4), `PO₂ ${nf(PAO2(S.a))} mmHg`, "m v b") + P("M360 240Q476 180 600 240V286Q476 226 360 286Z", "t1 s1", 1.6) + range(n, (i) => { const u = ((i / n + S.T * 0.05) % 1); const x = 372 + u * 216, y = 262 - 28 * sin(u * PI); return C(x, y, 11, u > 0.45 && i / n < 1 ? (((i * 37) % 100) < sat ? "f1" : "f2") : "f2"); }).join("") + X(476, 320, ["globules rouges : rouge, oxygénés ; bleu, désoxygénés", "red cells: red, oxygenated; blue, deoxygenated"], "m u") + X(476, 370, `SaO₂ ${nf(sat)} %`, `m b ${sat < 85 ? "c1" : sat < 92 ? "c3" : "c4"}`, 1.7);
      return s;
    },
    r: (S) => [[["Pression ambiante", "Ambient pressure"], `${nf(mm(S.a))} mmHg`], [["PO₂ de l'air", "Air PO₂"], `${nf(mm(S.a) * 0.21)} mmHg`], [["Ventilation", "Ventilation"], `${nf(S.f * 0.5, 1)} L/min`, S.f > 25 ? "wa" : ""]],
    n: (S) => (S.f > 25 ? ["Hyperventilation : trop de CO₂ éliminé, picotements, vertiges, spasmes. Ralentir la respiration ; en altitude, traiter d'abord comme une hypoxie : oxygène 100 %.", "Hyperventilation: too much CO₂ washed out, tingling, dizziness, spasms. Slow the breathing; at altitude, treat as hypoxia first: 100% oxygen."] : ["La fréquence respiratoire est réglée par le CO₂ du sang, pas par le manque d'oxygène.", "Breathing rate is driven by blood CO₂, not by lack of oxygen."]),
    c: ["L'air contient 21 % d'oxygène à toute altitude ; c'est sa pression partielle qui baisse. Au repos : 12 à 20 respirations/min, 0,5 L chacune. Le monoxyde de carbone se fixe à l'hémoglobine environ 210 à 250 fois mieux que l'oxygène.", "Air contains 21% oxygen at any altitude; its partial pressure is what falls. At rest: 12 to 20 breaths/min, 0.5 L each. Carbon monoxide binds to haemoglobin about 210 to 250 times better than oxygen."],
  }],
  "fh/physiologie/hypoxie": [{
    t: ["Temps de conscience utile", "Time of useful consciousness"],
    s: { a: { l: ["Altitude", "Altitude"], min: 15000, max: 43000, step: 1000, v: 35000, u: "ft" }, r: { l: ["Décompression rapide", "Rapid decompression"], b: true, v: true } },
    d: (S) => {
      const tuc = (a) => tab([[15000, 3000], [18000, 1500], [20000, 900], [22000, 450], [25000, 240], [28000, 150], [30000, 90], [35000, 45], [40000, 18], [43000, 12]], a) * (S.r ? 0.55 : 1);
      const p = plot({ x: [0, 1], y: [15, 43], yt: 5, box: [66, 24, 330, 370], yl: ["× 1 000 ft", "× 1,000 ft"], xt: 0 });
      const lx = (t) => (Math.log10(t) - 0.7) / 2.9;
      const tk = [[10, "10 s"], [45, "45 s"], [120, "2 min"], [300, "5 min"], [1800, "30 min"]];
      let s = p.ax + tk.map(([t, l], i) => L(p.X(lx(t)), 24, p.X(lx(t)), 394, "sg", 1) + X(p.X(lx(t)), 414 + (isSmall() && i % 2 ? fs(1.1) : 0), l, "m u")).join("");
      s += p.p(range(57, (i) => [lx(tuc(15000 + i * 500)), 15 + i * 0.5]), "s1", 3.4) + p.dot(lx(tuc(S.a)), S.a / 1000, 1);
      const t = tuc(S.a), m = t < 60 ? `${nf(Math.round(t / 5) * 5 || 5)} s` : `${nf(t / 60, t < 600 ? 1 : 0)} min`;
      const fr = clamp(lx(t), 0.02, 1);
      return s + C(515, 170, 78, "fs s0", 2.4) + PG([[515, 170], ...range(31, (i) => pol(515, 170, 72, (i / 30) * 360 * fr))], "t1 s1", 1.6) + X(515, 176, m, "m v b", 1.9) + stack(420, 292, [[S.a < 20000 ? ["euphorie, jugement altéré, vision de nuit réduite", "euphoria, impaired judgement, reduced night vision"] : S.a < 30000 ? ["confusion, cyanose, tremblements", "confusion, cyanosis, tremor"] : ["perte de conscience en quelques secondes", "loss of consciousness within seconds"], "b", 1.05], [["masque d'abord, 100 % en pression, puis descente", "mask first, 100% under pressure, then descend"], "c4 b", 1.05]], 210);
    },
    c: ["Valeurs indicatives pour une personne au repos ; une décompression rapide, l'effort, le tabac et le froid réduisent encore le délai. Seuils : 10 000 ft (oxygène en cabine non pressurisée), 5 000 ft pour la vision de nuit.", "Indicative values at rest; rapid decompression, exertion, smoking and cold shorten it further. Thresholds: 10,000 ft (oxygen in an unpressurised cabin), 5,000 ft for night vision."],
  }, {
    t: ["Saturation de l'hémoglobine", "Haemoglobin saturation"],
    s: { a: { l: ["Altitude", "Altitude"], min: 0, max: 40000, step: 500, v: 10000, u: "ft" }, f: { l: ["Oxygène respiré", "Oxygen breathed"], o: [[0.21, ["Air", "Air"]], [1, "100 %"]], v: 0.21 }, co: { l: ["Monoxyde de carbone (tabac, échappement)", "Carbon monoxide (smoking, exhaust)"], min: 0, max: 30, step: 1, v: 0, u: "%" } },
    d: (S) => {
      const p = plot({ x: [0, 120], y: [0, 100], xt: 20, yt: 20, xl: ["PO₂ artérielle (mmHg)", "arterial PO₂ (mmHg)"], yl: ["saturation (%)", "saturation (%)"] });
      const k = 1 - S.co / 100; const po = min(118, PAO2(S.a, S.f) * 0.95); const s0 = SaO2(po) * k;
      return p.ax + p.hband(0, 65, "t1") + p.hband(65, 85, "t3") + p.f((x) => SaO2(x), "sm d", { w: 1.8 }) + p.f((x) => SaO2(x) * k, "s1", { w: 3.4 }) + p.dot(po, s0, 1, `${nf(s0)} %`, po > 90 ? "e" : "") + X(p.X(118), p.Y(75), ["troubles", "impairment"], "e c3 b h") + X(p.X(118), p.Y(30), ["perte de conscience", "loss of consciousness"], "e c1 b h");
    },
    r: (S) => { const s0 = SaO2(min(118, PAO2(S.a, S.f) * 0.95)) * (1 - S.co / 100); return [["SaO₂", `${nf(s0)} %`, s0 < 80 ? "no" : s0 < 90 ? "wa" : "ok"], [["PO₂ alvéolaire", "Alveolar PO₂"], `${nf(PAO2(S.a, S.f))} mmHg`]]; },
    c: ["Le plateau protège jusqu'à 10 000 ft environ, puis la courbe plonge. Oxygène à 100 % : 34 000 ft équivaut au niveau de la mer dans l'air, 40 000 ft à 10 000 ft. Modèle simplifié.", "The plateau protects up to about 10,000 ft, then the curve drops steeply. With 100% oxygen, 34,000 ft is equivalent to sea level in air, 40,000 ft to 10,000 ft. Simplified model."],
  }],
  "fh/physiologie/pressions": [{
    t: ["Loi de Boyle : les gaz piégés", "Boyle's law: trapped gases"],
    s: { a: { l: ["Altitude cabine", "Cabin altitude"], min: 0, max: 35000, step: 500, v: 8000, u: "ft" } },
    d: (S) => {
      const v = isaP(0) / isaP(S.a), wet = (760 - 47) / (mm(S.a) - 47);
      const r = 44 * Math.cbrt(wet);
      return R(30, 60, 110, 300, "t0 s0", 14, 2) + C(85, 210, 44, "sm d", 1.6) + C(85, 210, min(r, 100), "t1 s1", 2.4) + X(85, 392, `× ${nf(wet, 2)}`, "m b c1", 1.7) + [[["oreille moyenne", "middle ear"], ["trompe d'Eustache bloquée à la descente : douleur, rupture du tympan. Valsalva.", "Eustachian tube blocked in descent: pain, eardrum rupture. Valsalva."]], [["sinus", "sinuses"], ["rhume : douleur vive montée et descente, ne pas voler", "cold: sharp pain in climb and descent, do not fly"]], [["dents", "teeth"], ["barodontalgie à la montée", "barodontalgia in the climb"]], [["intestin", "gut"], ["gaz dilatés à la montée", "expanded gas in the climb"]]].map(([a, b], i) => stack(180, 80 + i * 86, [[a, "b", 1.15], [b, "u"]], 440)).join("");
    },
    r: (S) => [[["Pression", "Pressure"], `${nf(isaP(S.a))} hPa`], [["Volume d'un gaz sec", "Dry gas volume"], `× ${nf(isaP(0) / isaP(S.a), 2)}`], [["Gaz humide (corps)", "Wet gas (body)"], `× ${nf((760 - 47) / (mm(S.a) - 47), 2)}`]],
    c: ["Maladie de décompression (Henry) : l'azote dissous forme des bulles, surtout au-dessus de 18 000 ft. Après plongée : 12 h sans vol, 24 h si paliers de décompression.", "Decompression sickness (Henry): dissolved nitrogen forms bubbles, mainly above 18,000 ft. After diving: 12 h without flying, 24 h if decompression stops were needed."],
  }, {
    t: ["Accélérations : effets du facteur de charge", "Acceleration: effects of load factor"],
    s: { g: { l: ["Facteur de charge", "Load factor"], min: -3, max: 9, step: 0.5, v: 4, u: "g" } },
    d: (S) => {
      const g = S.g; const eye = clamp((g - 3) / 1.8, 0, 1), red = clamp((-g - 1) / 2, 0, 1);
      return at(170, 240, P("M-20 130V20Q-26-40 20-48Q66-40 60 20V130Z", "skin", 2.2) + C(20, -88, 34, "skin", 2.2) + R(12, -56, 16, 14, "skin") + P("M20 -62V60", g >= 0 ? "s1" : "s2", 6) + C(22, -4, 13, "f1")) + A(290, 200, 290, 200 + clamp(g, -3, 9) * 18, 1, 6) + X(306, 210 + g * 9, `${nf(g, 1)} g`, "b c1 h", 1.4) + X(290, 170, ["le sang est poussé ici", "blood is pushed this way"], "m u h") + R(400, 90, 210, 150, "sky", 6) + P("M400 190Q470 150 610 180V240H400Z", "gnd") + `<g opacity="${eye}">${R(400, 90, 210, 150, "f0", 6)}</g><g opacity="${red * 0.8}">${R(400, 90, 210, 150, "f1", 6)}</g>` + (eye < 1 ? "" : "") + R(400, 90, 210, 150, "s0", 6, 2) + X(505, 74, ["vision du pilote", "pilot's vision"], "m b") + X(505, 276, g >= 5 ? ["perte de conscience (G-LOC)", "loss of consciousness (G-LOC)"] : g >= 4 ? ["voile noir", "blackout"] : g >= 3 ? ["voile gris, vision tunnel", "grey-out, tunnel vision"] : g <= -2.5 ? ["voile rouge", "red-out"] : ["normale", "normal"], `m b ${g >= 3 || g <= -2.5 ? "c1" : "c4"}`, 1.25);
    },
    c: ["Seuils pour une personne détendue, sans combinaison anti-g. Le corps supporte mieux les accélérations transversales que longitudinales, et de façon brève. Rayonnement cosmique : augmente avec l'altitude et la latitude, limite 20 mSv par an en moyenne pour un travailleur exposé.", "Thresholds for a relaxed person without anti-g suit. The body tolerates transverse acceleration better than longitudinal, and for short times. Cosmic radiation: increases with altitude and latitude, limit 20 mSv per year on average for an exposed worker."],
  }],
  "fh/physiologie/sens": [{
    t: ["L'œil : cônes, bâtonnets, point aveugle", "The eye: cones, rods, blind spot"],
    s: { l: { l: ["Lumière", "Light"], o: [["d", ["Jour", "Day"]], ["n", ["Nuit", "Night"]]], v: "n" }, a: { l: ["Direction du regard par rapport à l'objet", "Gaze direction relative to the object"], min: -30, max: 30, step: 1, v: 0, u: "°" } },
    d: (S) => {
      const n = S.l === "n"; const cx = 190, cy = 215, r = 120;
      const cone = (a) => 100 * Math.exp(-abs(a) / 3.2) + 4, rod = (a) => (a > 13 && a < 18 ? 0 : 92 * (1 - Math.exp(-abs(a) / 7)) * Math.exp(-max(0, abs(a) - 22) / 60));
      const img = 90 + S.a * 1.4;
      const v = a0(S.a);
      let s = C(cx, cy, r, "skin", 2.4) + P(`M${cx - r * 0.86} ${cy - 62}Q${cx - r - 34} ${cy} ${cx - r * 0.86} ${cy + 62}`, "t2 s2", 2) + E(cx - 82, cy, 17, 40, "t2 s0", 2) + L(cx - 100, cy - 58, cx - 100, cy - (n ? 26 : 10), "s0", 7) + L(cx - 100, cy + (n ? 26 : 10), cx - 100, cy + 58, "s0", 7) + arc(cx, cy, r - 7, 30, 150, "s3", 7) + arc(cx, cy, r - 7, 86, 94, "s1", 9) + P(`M${pol(cx, cy, r - 2, 110).join(" ")}L${pol(cx, cy, r + 60, 112).join(" ")}`, "s0", 13) + X(cx + r + 14, cy - 2, ["fovéa", "fovea"], "b c1 h") + X(cx + 20, cy + r + 34, ["nerf optique : point aveugle", "optic nerve: blind spot"], "m h");
      const q = pol(cx, cy, r - 8, img); s += L(8, cy + S.a * 2, cx - 82, cy, "s4", 2.4) + L(cx - 82, cy, ...q, "s4", 2.4) + C(...q, 6, "f4") + star4(8, cy + S.a * 2);
      const p = plot({ x: [-30, 30], y: [0, 105], xt: 15, box: [400, 60, 220, 200], xl: ["degrés", "degrees"], yl: ["sensibilité", "sensitivity"] });
      s += p.ax + p.f(cone, n ? "sm" : "s1", { n: 200, w: n ? 1.6 : 3 }) + p.f(rod, n ? "s3" : "sm", { n: 240, w: n ? 3 : 1.6 }) + p.v(S.a, "s4") + X(400, 344, n ? ["bâtonnets : vision de nuit", "rods: night vision"] : ["cônes : couleurs, détails", "cones: colour, detail"], `b ${n ? "c3" : "c1"}`);
      void v; return s;
    },
    n: (S) => (S.l === "n" ? (abs(S.a) < 5 ? ["La nuit, un point faible fixé de face disparaît : la fovéa n'a pas de bâtonnets.", "At night a faint light looked at directly vanishes: the fovea has no rods."] : ["Regard décalé de 10 à 15° : l'objet tombe sur les bâtonnets et devient visible.", "Looking 10 to 15° off centre: the object falls on the rods and becomes visible."]) : ["Le jour, regarder droit l'objet : 20/20 sur 2° seulement, l'acuité s'effondre à côté.", "By day look straight at the object: 20/20 only over 2°, acuity collapses either side."]),
    c: ["Adaptation à l'obscurité : 7 à 10 min pour les cônes, 30 min pour les bâtonnets, perdue en quelques secondes par une lumière vive. Veille : balayer par secteurs de 10°, 1 à 2 s chacun.", "Dark adaptation: 7 to 10 min for cones, 30 min for rods, lost in seconds with bright light. Lookout: scan in 10° sectors, 1 to 2 s each."],
  }, {
    t: ["Oreille interne : canaux et otolithes", "Inner ear: canals and otoliths"],
    s: { r: { l: ["Vitesse de rotation", "Rotation rate"], min: 0, max: 30, step: 1, v: 12, u: "°/s" }, m: { l: ["Phase", "Phase"], o: [["s", ["Début du virage", "Turn starts"]], ["c", ["Virage établi (> 20 s)", "Steady turn (> 20 s)"]], ["e", ["Arrêt du virage", "Turn stops"]]], v: "s" } }, an: true,
    d: (S) => {
      const [cx, cy, r] = [200, 215, 118]; const k = S.r / 30;
      const canal = S.m === "e" ? 0 : (S.T * S.r) % 360, fl = S.m === "s" ? 0 : (S.T * S.r) % 360;
      const bend = S.m === "s" ? -k * 38 : S.m === "e" ? k * 38 : 0;
      return C(cx, cy, r + 24, "skin", 2.2) + C(cx, cy, r - 24, "fs s0", 2.2) + C(cx, cy, r, "s2", 42).replace("/>", ' opacity=".18"/>') + range(12, (i) => C(...pol(cx, cy, r, i * 30 + fl), 4, "f2")).join("") + range(8, (i) => L(...pol(cx, cy, r + 24, i * 45 + canal), ...pol(cx, cy, r + 34, i * 45 + canal), "s0", 3)).join("") + at(...pol(cx, cy, r + 22, 180), P("M-15 0Q-9-22 0-38Q9-22 15 0Z", "t1 s1", 2.2), bend) + X(cx, cy, ["endolymphe", "endolymph"], "m v c2 b") + X(cx, 408, ["cupule", "cupula"], "m c1 b") + X(490, 90, ["sensation", "sensation"], "m u") + X(490, 130, S.m === "s" ? ["je tourne", "I am turning"] : S.m === "c" ? ["je vole droit", "I am flying straight"] : ["je tourne à l'opposé", "I am turning the other way"], `m b ${S.m === "s" ? "c4" : "c1"}`, 1.4) + X(490, 190, ["réalité", "reality"], "m u") + X(490, 230, S.m === "e" ? ["vol droit", "straight flight"] : [`virage à ${S.r} °/s`, `turning at ${S.r} °/s`], "m b", 1.4) + X(490, 290, S.r < 3 ? ["sous le seuil de perception", "below the threshold of perception"] : "", "m c3 b");
    },
    c: ["Les canaux semi-circulaires ne détectent que l'accélération angulaire ; en virage stable le liquide rattrape le canal et la sensation disparaît. Les otolithes détectent l'accélération linéaire et la gravité, sans pouvoir les distinguer.", "The semicircular canals sense angular acceleration only; in a steady turn the fluid catches up and the sensation fades. The otoliths sense linear acceleration and gravity, without telling them apart."],
  }],
  "fh/physiologie/desorientation": [{
    t: ["Illusions en approche", "Approach illusions"],
    i: [[["Piste étroite", "Narrow runway"], ["Paraît plus lointaine : on se croit trop haut, donc approche trop basse, arrondi tardif.", "Looks further away: you feel too high, hence a low approach and late flare."]], [["Piste large", "Wide runway"], ["Paraît plus proche : on se croit trop bas, donc approche trop haute, arrondi trop haut.", "Looks closer: you feel too low, hence a high approach and high flare."]], [["Piste montante", "Upsloping runway"], ["On se croit trop haut : approche trop basse.", "You feel too high: low approach."]], [["Piste descendante", "Downsloping runway"], ["On se croit trop bas : approche trop haute.", "You feel too low: high approach."]], [["Trou noir", "Black hole"], ["Nuit, aucun repère avant la piste : tendance à une approche trop basse. Suivre le PAPI ou l'ILS.", "Night, no lights before the runway: tendency to fly a low approach. Follow the PAPI or ILS."]]],
    d: (S) => {
      const k = S.k, nt = k === 4; const w = [0.55, 1.6, 1, 1, 1][k], sl = [0, 0, 1.35, 0.68, 1][k] || 1;
      const rw = (x, W, H, c) => PG([[x - W, 300], [x + W, 300], [x + W * 0.42, 300 - H], [x - W * 0.42, 300 - H]], c, 2) + range(5, (i) => { const q = i / 5, h = 300 - H * (q + 0.04) ** 0.8, v = 300 - H * (q + 0.13) ** 0.8; return PG([[x - 2.4 * (1 - q * 0.5), h], [x + 2.4 * (1 - q * 0.5), h], [x + 2 * (1 - q * 0.5), v], [x - 2 * (1 - q * 0.5), v]], "fw"); }).join("");
      const sc = (x, t, W, H, dark) => R(x - 145, 60, 290, 280, dark ? "f0" : "sky", 6) + (dark ? "" : P(`M${x - 145} 170H${x + 145}V334Q${x + 145} 340 ${x + 139} 340H${x - 139}Q${x - 145} 340 ${x - 145} 334Z`, "gnd")) + rw(x, W, H, dark ? "s3" : "asphalt") + (dark ? range(7, (i) => C(x - W + (W * 0.58 * i) / 6, 300 - (H * i) / 6, 2.4, "f3") + C(x + W - (W * 0.58 * i) / 6, 300 - (H * i) / 6, 2.4, "f3")).join("") : "") + X(x, 44, t, "m b");
      return sc(165, ["piste habituelle, plan de 3°", "usual runway, 3° path"], 46, 110, false) + sc(475, [tr(S.k === 4 ? ["de nuit, sans repère", "at night, no cues"] : ["ce que voit le pilote, plan de 3°", "what the pilot sees, 3° path"])], 46 * w, 110 * sl, nt) + X(320, 384, [`tendance : approche trop ${[0, 2, 4].includes(k) ? "basse" : "haute"}`, `tendency: approach too ${[0, 2, 4].includes(k) ? "low" : "high"}`], `m b c1`, 1.35);
    },
  }, {
    t: ["Illusions vestibulaires", "Vestibular illusions"],
    i: [[["Inclinaison (leans)", "The leans"], ["Mise en virage trop lente pour être sentie ; le retour à plat donne l'impression d'incliner à l'opposé.", "Roll-in too slow to be felt; levelling off feels like banking the other way."]], [["Somatogravique", "Somatogravic"], ["Accélération au décollage ou à la remise des gaz : sensation de cabrer, envie de pousser. Dangereux de nuit.", "Acceleration on take-off or go-around: sensation of pitching up, urge to push. Dangerous at night."]], [["Spirale mortelle", "Graveyard spiral"], ["Virage stabilisé non ressenti, l'avion descend : tirer sans remettre à plat resserre le virage.", "Steady turn no longer felt, the aircraft descends: pulling without levelling tightens the turn."]], [["Coriolis", "Coriolis"], ["Bouger la tête en virage stimule deux canaux à la fois : basculement violent.", "Moving the head in a turn stimulates two canals at once: violent tumbling."]]], an: true,
    d: (S) => {
      const k = S.k, w = 0.5 - 0.5 * cos(S.T * 0.8);
      const real = [["ailes à plat", "wings level"], ["montée normale", "normal climb"], ["virage engagé, en descente", "steep turn, descending"], ["virage stable", "steady turn"]][k], felt = [["inclinaison à gauche", "banked left"], ["cabré excessif", "excessive nose-up"], ["ligne droite", "straight and level"], ["culbute", "tumbling"]][k];
      const a = k === 1 ? plane(160, 200, 200, -8) : planeBack(160, 200, 240, k === 0 ? 0 : k === 2 ? 45 : 25);
      const b = k === 1 ? plane(480, 200, 200, -8 - 28 * w) : planeBack(480, 200, 240, k === 0 ? -25 * w : k === 2 ? 0 : 360 * w);
      return R(15, 50, 290, 290, "sky", 6) + R(335, 50, 290, 290, "t1", 6) + L(15, 230, 305, 230, "sm", 1.4) + `<g opacity=".95">${a}${b}</g>` + X(160, 34, ["réalité", "reality"], "m b") + X(480, 34, ["sensation", "sensation"], "m b c1") + X(160, 370, real, "m b", 1.2) + X(480, 370, felt, "m b c1", 1.2) + X(320, 416, ["croire les instruments, pas les sensations", "trust the instruments, not the sensations"], "m c4 b", 1.15);
    },
  }],
  "fh/physiologie/sante": [{
    t: ["Alcool : combien de temps attendre", "Alcohol: how long to wait"],
    s: { v: { l: ["Verres standards (10 g)", "Standard drinks (10 g)"], min: 0, max: 12, step: 1, v: 5 }, m: { l: ["Masse", "Body mass"], min: 45, max: 110, step: 1, v: 75, u: "kg" }, e: { l: ["Élimination", "Elimination"], min: 0.1, max: 0.18, step: 0.01, v: 0.15, u: "g/L/h" } },
    d: (S) => {
      const pk = (S.v * 10) / (S.m * 0.65); const f = (t) => max(0, pk * (1 - Math.exp(-t * 2.4)) / (1 - Math.exp(-2.4 * 1)) * (t < 1 ? 1 : 1) - S.e * max(0, t));
      const p = plot({ x: [0, 24], y: [0, 2.6], xt: 4, yt: 0.5, xl: ["heures après la consommation", "hours after drinking"], yl: ["alcoolémie (g/L)", "blood alcohol (g/L)"], yf: (v) => nf(v, 1) });
      const T0 = pk / S.e, T2 = max(0, (pk - 0.2) / S.e);
      return p.ax + p.hl(0.2, "s1 d", ["limite de vol 0,2 g/L", "flying limit 0.2 g/L"], "e") + p.band(0, 8, "t3") + X(p.X(0.3), p.Y(2.1), ["8 h : minimum", "8 h: minimum"], "c3 b h") + p.p(range(97, (i) => [i / 4, min(f(i / 4), 2.6)]), "s2", 3.4) + (T2 > 0 && T2 < 24 ? p.v(T2, "s1", hms(T2), T2 > 18 ? "e" : "") : "") + (T0 < 24 ? p.dot(T0, 0, 4, hms(T0), T0 > 18 ? "e" : "") : "");
    },
    r: (S) => { const pk = (S.v * 10) / (S.m * 0.65); return [[["Maximum théorique", "Theoretical peak"], `${nf(pk, 2)} g/L`], [["Sous 0,2 g/L", "Below 0.2 g/L"], pk > 0.2 ? hms((pk - 0.2) / S.e) : "–"], [["Zéro", "Zero"], hms(pk / S.e)]]; },
    c: ["Le café, la douche ou le sommeil n'accélèrent pas l'élimination. La règle des 8 h ne suffit pas toujours : ici les heures sont une estimation (formule de Widmark), pas une autorisation. Aucun vol sous médicament sans avis d'un médecin aéronautique.", "Coffee, showers or sleep do not speed up elimination. The 8 h rule is not always enough: these hours are an estimate (Widmark formula), not a clearance. No flying on medication without advice from an aeromedical examiner."],
  }],
  "fh/psychologie/information": [{
    t: ["De la perception à l'action", "From perception to action"],
    i: [[["Mémoire sensorielle", "Sensory memory"], ["Iconique 0,5 à 1 s, échoïque 2 à 8 s. Tout y entre, presque tout s'efface.", "Iconic 0.5 to 1 s, echoic 2 to 8 s. Everything enters, almost everything fades."]], [["Attention", "Attention"], ["Ressource unique et limitée. Sélective, partagée, soutenue ; effet cocktail : son propre indicatif perce le bruit.", "Single limited resource. Selective, divided, sustained; cocktail party effect: your own call sign cuts through noise."]], [["Mémoire de travail", "Working memory"], ["7 ± 2 éléments pendant 10 à 20 s sans répétition. Noter les clairances, regrouper les chiffres.", "7 ± 2 items for 10 to 20 s without rehearsal. Write clearances down, group digits."]], [["Mémoire à long terme", "Long-term memory"], ["Sémantique (savoir), épisodique (vécu), procédurale (gestes automatisés). Capacité illimitée, accès parfois difficile.", "Semantic (knowledge), episodic (events), procedural (motor skills). Unlimited capacity, sometimes hard to access."]], [["Décision et réponse", "Decision and response"], ["Un seul canal de décision : deux tâches se suivent, elles ne se font pas ensemble. Réaction simple environ 0,2 s, choix complexe plusieurs secondes.", "Single decision channel: two tasks are done one after the other, not together. Simple reaction about 0.2 s, complex choice several seconds."]]], an: true,
    d: (S) => {
      const B = [[95, 190, ["sens", "senses"], ["1 s", "1 s"]], [235, 190, ["attention", "attention"], ["filtre", "filter"]], [385, 190, ["mémoire de travail", "working memory"], "7 ± 2"], [385, 350, ["long terme", "long term"], ["illimitée", "unlimited"]], [550, 190, ["décision", "decision"], ["un canal", "one channel"]]];
      const run = (a, b, n, c, off = 0) => range(n, (i) => { const q = (S.T * 0.35 + i / n + off) % 1; return C(lerp(a[0], b[0], q), lerp(a[1], b[1], q) + ((i * 7) % 13 - 6) * (n > 4 ? 3 * (1 - q) : 0.6), 4, c); }).join("");
      return A(36, 190, 40, 190, 0, 0.01) + L(150, 190, 180, 190, "sg", 2) + run([10, 190], [40, 190], 9, "f2") + run([150, 190], [180, 190], 7, "f2") + run([288, 190], [312, 190], 3, "f2") + run([458, 190], [494, 190], 2, "f1") + A(365, 222, 365, 316, 0, 2.4) + A(405, 316, 405, 222, 0, 2.4) + X(350, 272, ["répéter", "rehearse"], "e u h") + X(420, 272, ["retrouver", "retrieve"], "u h") + B.map(([x, y, t, s], i) => hit("k", i, box(x, y, i === 2 || i === 3 ? 146 : 108, 62, t, S.k === i, s))).join("") + A(550, 158, 550, 90, 1, 4) + X(550, 74, ["action", "action"], "m b c1") + PL([[600, 100], [620, 100], [620, 30], [95, 30], [95, 150]], "sm d", 1.6) + X(330, 22, ["retour d'information", "feedback"], "m u h");
    },
  }, {
    t: ["Conscience de la situation", "Situation awareness"],
    i: [[["1 · Percevoir", "1 · Perceive"], ["Voir et entendre les éléments : vitesse, trafic, modes. 76 % des pertes de conscience de la situation commencent ici selon l'étude d'Endsley.", "See and hear the elements: speed, traffic, modes. According to Endsley's study, 76% of losses of situation awareness start here."]], [["2 · Comprendre", "2 · Understand"], ["Relier les éléments : « vitesse en baisse et modes changés, l'automanette n'est plus active ».", "Connect the elements: \"speed decreasing and modes changed, the autothrottle is no longer active\"."]], [["3 · Anticiper", "3 · Project"], ["« Dans 20 s nous serons sous VLS ». C'est le niveau qui permet d'agir à temps.", "\"In 20 s we will be below VLS\". This is the level that allows timely action."]]], st: true,
    d: (S) => { const k = S.k; const p = plot({ x: [-60, 40], y: [110, 170], xt: 20, yt: 20, xl: ["secondes", "seconds"], yl: "kt" }); const f = (t) => 150 - max(0, t + 45) * 0.42; return p.ax + p.hband(110, 125, "t1") + p.hl(125, "s1 d", "VLS") + p.v(0, "s0 d", ["maintenant", "now"]) + (k === 0 ? range(7, (i) => p.dot(-60 + i * 10, f(-60 + i * 10), 2)).join("") : p.f(f, "s2", { b: 0, w: 4 })) + (k >= 1 ? X(p.X(-44), p.Y(158), ["tendance : − 0,4 kt/s", "trend: − 0.4 kt/s"], "b c2 h", 1.1) : "") + (k === 2 ? p.p([[0, f(0)], [40, f(40)]], "s1 d", 4) + p.dot(14.5, 125, 1, "15 s") : ""); },
  }],
  "fh/psychologie/erreur-decision": [{
    t: ["Raté, oubli, faute, violation", "Slip, lapse, mistake, violation"],
    i: [[["Raté (slip)", "Slip"], ["Bonne intention, mauvais geste : rentrer le train au lieu des volets. Niveau habitude.", "Right intention, wrong action: raising the gear instead of the flaps. Skill level."]], [["Oubli (lapse)", "Lapse"], ["Étape sautée après une interruption. Reprendre la check-list au début.", "Step skipped after an interruption. Restart the checklist from the top."]], [["Faute de règle", "Rule-based mistake"], ["Bonne règle dans la mauvaise situation, ou règle fausse.", "Good rule in the wrong situation, or wrong rule."]], [["Faute de connaissance", "Knowledge-based mistake"], ["Situation nouvelle, raisonnement incomplet. Lent, coûteux, sujet aux biais.", "New situation, incomplete reasoning. Slow, demanding, prone to bias."]], [["Violation", "Violation"], ["Écart volontaire à une règle. Ne relève pas de l'erreur : c'est la culture juste qui trace la limite.", "Deliberate departure from a rule. Not an error: just culture draws the line."]]],
    d: (S) => {
      const q = [[320, 40, ["acte non sûr", "unsafe act"], -1, 0], [200, 130, ["non intentionnel", "unintended"], -1, 0], [470, 130, ["intentionnel", "intended"], -1, 0], [90, 250, ["raté", "slip"], 0, 1], [210, 250, ["oubli", "lapse"], 1, 1], [340, 250, ["règle", "rule"], 2, 2], [460, 250, ["connaissance", "knowledge"], 3, 2], [575, 250, ["violation", "violation"], 4, 2]];
      const link = (a, b) => { const on = q[b][3] === S.k; return PL([[q[a][0], q[a][1] + 20], [q[a][0], (q[a][1] + q[b][1]) / 2], [q[b][0], (q[a][1] + q[b][1]) / 2], [q[b][0], q[b][1] - 20]], on ? "s1" : "sm", on ? 3 : 1.4); };
      return link(0, 1) + link(0, 2) + link(1, 3) + link(1, 4) + link(2, 5) + link(2, 6) + link(2, 7) + q.map(([x, y, t, i, w]) => (i < 0 ? box(x, y, 150, 40, t, false) : hit("k", i, box(x, y, 112, 44, t, S.k === i)))).join("") + X(150, 300, ["niveau habitude", "skill level"], "m u") + X(400, 300, ["niveaux règle et connaissance", "rule and knowledge levels"], "m u") + L(40, 284, 262, 284, "sm", 1.4) + L(284, 284, 516, 284, "sm", 1.4) + X(320, 380, [["détection rapide : le résultat surprend", "détection difficile : rien ne se passe", "détection difficile : tout semble logique", "détection difficile : tout semble logique", "effet : crée des conditions imprévues"][S.k], ["fast detection: the result is a surprise", "hard to detect: nothing happens", "hard to detect: everything seems logical", "hard to detect: everything seems logical", "effect: creates unexpected conditions"][S.k]], "m b", 1.1);
    },
  }, {
    t: ["FORDEC : décider en équipage", "FORDEC: deciding as a crew"],
    i: [["F", ["Facts : quels sont les faits ? État de l'avion, carburant, météo, position.", "Facts: what is the situation? Aircraft state, fuel, weather, position."]], ["O", ["Options : au moins deux, même imparfaites.", "Options: at least two, even imperfect."]], ["R", ["Risks and benefits : avantages et risques de chaque option.", "Risks and benefits of each option."]], ["D", ["Decision : le commandant tranche, après avoir écouté.", "Decision: the commander decides, after listening."]], ["E", ["Execution : qui fait quoi, quand.", "Execution: who does what, when."]], ["C", ["Check : le résultat est-il celui attendu ? Sinon, recommencer.", "Check: is the result as expected? If not, start again."]]], st: true,
    d: (S) => { const [cx, cy, r] = [320, 215, 140]; return range(6, (i) => { const a = i * 60, on = i === S.k; return arc(cx, cy, r, a + 14, a + 46, i < S.k ? "s1" : "sm", 4) + hit("k", i, C(...pol(cx, cy, r, a), 34, on ? "f1" : i < S.k ? "t1 s1" : "fs s0", 2) + X(...pol(cx, cy, r, a), "FORDEC"[i], `m v b ${on ? "w" : ""}`, 1.9)); }).join("") + X(cx, cy, [["faits", "options", "risques et\nbénéfices", "décision", "exécution", "contrôle"][S.k], ["facts", "options", "risks and\nbenefits", "decision", "execution", "check"][S.k]], "m v b", 1.5); },
  }],
  "fh/psychologie/stress": [{
    t: ["Performance et niveau d'activation", "Performance and arousal"],
    s: { a: { l: ["Niveau d'activation", "Arousal level"], min: 0, max: 100, step: 1, v: 50, u: "%" }, d: { l: ["Difficulté de la tâche", "Task difficulty"], min: 0, max: 100, step: 5, v: 50, u: "%" } },
    d: (S) => {
      const op = 68 - S.d * 0.36, f = (x) => 92 * Math.exp(-(((x - op) / 27) ** 2));
      const p = plot({ x: [0, 100], y: [0, 100], xl: ["activation, stress", "arousal, stress"], yl: ["performance", "performance"] });
      return p.ax + p.band(0, op - 24, "t2") + p.band(op - 24, op + 24, "t4") + p.band(op + 24, 100, "t1") + p.f(f, "s0", { w: 3.4 }) + p.dot(S.a, f(S.a), 1, `${nf(f(S.a))} %`, S.a > 70 ? "e" : "") + X(p.X((op - 24) / 2), p.Y(6), ["ennui", "boredom"], "m c2 b h") + X(p.X(op), p.Y(6), ["zone optimale", "optimum"], "m c4 b h") + X(p.X((op + 124) / 2), p.Y(6), ["surcharge", "overload"], "m c1 b h");
    },
    n: (S) => { const op = 68 - S.d * 0.36; return S.a < op - 24 ? ["Sous-charge : vigilance en baisse, réactions lentes. Se redonner des tâches.", "Under-load: vigilance drops, slow reactions. Give yourself tasks."] : S.a > op + 24 ? ["Surcharge : attention en tunnel, oublis, agressivité. Répartir, reporter, simplifier.", "Overload: tunnel attention, omissions, aggression. Share, defer, simplify."] : ["Activation adaptée à la tâche.", "Arousal matched to the task."]; },
    c: ["Loi de Yerkes-Dodson : plus la tâche est complexe, plus l'optimum se trouve à un niveau bas. Syndrome général d'adaptation : alarme, résistance, épuisement.", "Yerkes-Dodson law: the more complex the task, the lower the optimum arousal. General adaptation syndrome: alarm, resistance, exhaustion."],
  }],
  "fh/psychologie/crm": [{
    t: ["Gradient d'autorité dans le poste", "Cockpit authority gradient"],
    s: { g: { l: ["Gradient", "Gradient"], min: 0, max: 100, step: 5, v: 45, u: "%" } },
    d: (S) => {
      const a = (S.g / 100) * 24; const [cx, cy] = [320, 250];
      const ok = S.g > 25 && S.g < 65;
      const e = (sg) => [cx + sg * 170 * cos(a * rad), cy + sg * 170 * sin(a * rad)];
      const [l, r] = [e(-1), e(1)];
      return PG([[cx, cy + 6], [cx - 34, cy + 80], [cx + 34, cy + 80]], "f0") + L(...l, ...r, "s0", 9) + person(l[0], l[1] - 5, 2.3, "f0") + person(r[0], r[1] - 5, 2.3, "f2") + X(l[0], l[1] - 112, ["commandant", "captain"], "m b") + X(r[0], r[1] - 112, ["copilote", "first officer"], "m b c2") + X(320, 380, S.g <= 25 ? ["trop plat", "too flat"] : ok ? ["synergie", "synergy"] : ["trop raide", "too steep"], `m b ${ok ? "c4" : "c1"}`, 1.7);
    },
    n: (S) => (S.g <= 25 ? ["Laisser-faire : personne ne décide, les tâches se perdent.", "Laissez-faire: nobody decides, tasks are dropped."] : S.g < 65 ? ["Autorité claire et parole libre : 1 + 1 > 2. Le copilote ose dire, le commandant écoute puis tranche.", "Clear authority and free speech: 1 + 1 > 2. The first officer speaks up, the captain listens, then decides."] : ["Autocratique : le copilote n'ose plus intervenir. Employer l'affirmation graduée : interroger, alerter, exiger, prendre les commandes.", "Autocratic: the first officer no longer dares to speak. Use graded assertiveness: probe, alert, challenge, take control."]),
    c: ["Communication en boucle fermée : l'émetteur dit, le récepteur répète, l'émetteur confirme. Le non-verbal porte une grande part du message.", "Closed-loop communication: the sender says, the receiver repeats, the sender confirms. Non-verbal signals carry much of the message."],
  }],
  "fh/psychologie/fatigue": [{
    t: ["Rythme circadien et pression de sommeil", "Circadian rhythm and sleep pressure"],
    s: { l: { l: ["Heure de lever", "Wake-up time"], min: 0, max: 14, step: 0.5, v: 5, f: (v) => hms(v) }, t: { l: ["Heure actuelle (heure du corps)", "Current body time"], min: 0, max: 30, step: 0.5, v: 21, f: (v) => hms(v % 24) }, z: { l: ["Décalage horaire", "Time zones crossed"], min: -10, max: 10, step: 1, v: 0, f: (v) => `${v > 0 ? "+" : ""}${v} h` } },
    d: (S) => {
      const circ = (h) => 62 + 26 * cos(((h - 17.5) / 24) * 2 * PI) + 7 * cos(((h - 9.5) / 12) * 2 * PI), pr = (h) => clamp((h - S.l) * 4.4, 0, 100);
      const p = plot({ x: [0, 30], y: [0, 100], xt: 6, yt: 0, xl: ["heure du corps", "body time"], yl: ["niveau", "level"], xf: (v) => `${two(v % 24)}h` });
      return p.ax + p.band(2, 6, "t1") + p.band(26, 30, "t1") + X(p.X(4), p.Y(94), "WOCL", "m c1 b h") + p.f(circ, "s2", { w: 3 }) + p.f(pr, "s3", { a: S.l, w: 3 }) + X(p.X(12.5), p.Y(circ(13)) - 14, ["éveil circadien", "circadian alertness"], "m c2 b h") + X(p.X(min(24, S.l + 9)), p.Y(pr(min(24, S.l + 9))) + 22, ["pression de sommeil", "sleep pressure"], "c3 b h") + p.v(S.t, "s1") + p.dot(S.t, circ(S.t), 2) + p.dot(S.t, pr(S.t), 3);
    },
    r: (S) => { const a = S.t - S.l; return [[["Éveillé depuis", "Awake for"], a > 0 ? hms(a) : "–", a > 17 ? "no" : a > 13 ? "wa" : "ok"], [["Équivalent alcool", "Alcohol equivalent"], a > 24 ? "≈ 1 g/L" : a > 17 ? "≈ 0,5 g/L".replace(",", tr([",", "."])) : "–", a > 17 ? "no" : ""], [["Resynchronisation", "Re-synchronisation"], S.z ? `≈ ${Math.ceil(abs(S.z) / (S.z > 0 ? 1 : 1.5))} ${tr(["jours", "days"])} (${S.z > 0 ? tr(["est", "east"]) : tr(["ouest", "west"])})` : "–"]]; },
    c: ["WOCL : 2 h à 6 h, minimum de température et de vigilance vers 5 h. Cycle de sommeil d'environ 90 min. Vers l'est, l'adaptation est plus lente que vers l'ouest. Sieste au repos contrôlé : 20 à 40 min, puis 20 min pour dissiper l'inertie.", "WOCL: 02:00 to 06:00, lowest temperature and vigilance around 05:00. Sleep cycle about 90 min. Adaptation is slower eastbound than westbound. Controlled rest: 20 to 40 min, then 20 min to clear sleep inertia."],
  }],
  "fh/psychologie/automatisation": [{
    t: ["Niveau d'automatisation et rôle du pilote", "Automation level and pilot role"],
    i: [[["Manuel, sans directeur", "Manual, no FD"], ["Charge de travail élevée, compétences entretenues, conscience de la trajectoire directe.", "High workload, skills maintained, direct awareness of the path."]], [["Manuel avec directeur", "Manual with FD"], ["Le pilote suit les barres : risque de ne plus regarder l'attitude.", "The pilot follows the bars: risk of no longer looking through to attitude."]], [["AP, modes sélectés", "AP, selected modes"], ["Cap, niveau, vitesse choisis au FCU : niveau adapté aux changements tactiques.", "Heading, level, speed chosen on the FCU: suited to tactical changes."]], [["AP, modes managés", "AP, managed modes"], ["Le FMS guide tout : charge faible, mais risque d'ennui, d'excès de confiance et de confusion de mode.", "The FMS guides everything: low workload, but risk of boredom, complacency and mode confusion."]]],
    d: (S) => { const v = [[90, 85, 95], [68, 70, 78], [45, 55, 50], [22, 30, 24]][S.k]; const l = [["charge de travail", "workload"], ["conscience de la trajectoire", "path awareness"], ["entretien du pilotage", "handling practice"]]; return bars(l.map((t, i) => [t, v[i], ["f1", "f2", "f4"][i], ""]), { x: 210, y: 40, w: 400, h: 200, max: 100 }) + range(4, (i) => R(60 + i * 136, 380 - i * 32, 124, 24 + i * 32, i <= S.k ? "t2 s2" : "fs sm", 4, 1.8) + X(122 + i * 136, 374 - i * 32, i + 1, `m b ${i === S.k ? "c2" : "u"}`, 1.3)).join("") + X(60, 280, ["niveau d'automatisation", "automation level"], "u"); },
    c: ["Annoncer chaque changement de mode lu au FMA. Si l'avion ne fait pas ce qui est attendu : descendre d'un niveau d'automatisation. Échelles indicatives.", "Call out each mode change read on the FMA. If the aircraft does not do what you expect: step down one automation level. Indicative scales."],
  }],
};
function hms(h) { return `${Math.floor(h)} h ${two(Math.round((h % 1) * 60))}`; }
function a0(a) { return a; }
function star4(x, y) { return PG(range(8, (i) => pol(x, y, i % 2 ? 3 : 8, i * 45)), "f4"); }
