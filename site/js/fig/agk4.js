// 021 Airframe and systems, set from the training manuals: compressor blade, turbine stage, load sharing, batteries, gas fire loop
import { X, L, P, PL, PG, R, C, A, G, W, plot, nf, rad, sin, cos, tan, sqrt, abs, min, max, PI, range, clamp, lerp, tab, fs, foil, bx, exp, atan2 } from "./kit.js";

// compressor rotor blade: axial speed and rim speed give the relative wind (m/s)
const blade = (S) => {
  const U = 3 * S.n, V = 1.8 * S.v;
  const be = S.vsv * rad, sw = V * tan(be); // swirl given by the guide vanes, in the direction of rotation
  const a = atan2(U - sw, V) / rad; // relative wind angle from the axis
  return { U, V, sw, a, i: a - 51 };
};
const COM = [
  [[-99, -6], ["blocage, incidence négative", "choked, negative incidence"], "bad"],
  [[-6, 9], ["écoulement attaché", "attached flow"], "good"],
  [[9, 14], ["proche du décrochage", "close to the stall"], "warn"],
  [[14, 99], ["aube décrochée", "blade stalled"], "bad"],
];
const com = (i) => COM.find(([[a, b]]) => i >= a && i < b);

// alternators in parallel: the drive torque shares kW, the excitation shares kVAR
const share = (S) => {
  const Pt = S.p, Qt = Pt * tan(Math.acos(S.c / 100));
  const k = clamp(0.5 + S.t / 100, 0, 1), q = clamp(0.5 + S.x / 100, 0, 1);
  const m = (p, r) => ({ p, q: r, s: Math.hypot(p, r) });
  return [m(Pt * k, Qt * q), m(Pt * (1 - k), Qt * (1 - q))];
};

// batteries: open-circuit voltage of a 24 V class battery against depth of discharge
const BAT = {
  l: { n: ["Plomb", "Lead-acid"], c: 12, v: [[0, 2.12], [0.1, 2.07], [0.5, 1.99], [0.8, 1.9], [0.93, 1.8], [1, 1.6]], r: 1.0, t: [[-20, 0.55], [0, 0.82], [20, 1], [50, 1.03]] },
  n: { n: ["Nickel-cadmium", "Nickel-cadmium"], c: 20, v: [[0, 1.33], [0.06, 1.26], [0.5, 1.22], [0.85, 1.18], [0.94, 1.08], [1, 0.8]], r: 0.35, t: [[-20, 0.75], [0, 0.92], [20, 1], [50, 0.98]] },
  i: { n: ["Lithium-ion", "Lithium-ion"], c: 7, v: [[0, 4.15], [0.1, 3.95], [0.5, 3.7], [0.85, 3.5], [0.94, 3.25], [1, 2.7]], r: 0.5, t: [[-20, 0.5], [0, 0.85], [20, 1], [50, 1]] },
};
const cap = (S, k) => 40 * tab(BAT[k].t, S.t) * (S.i / 40) ** -0.12;
const volt = (S, k, x) => BAT[k].c * range(5, (i) => tab(BAT[k].v, clamp(x + (i - 2) * 0.025, 0, 1))).reduce((a, b) => a + b) / 5 - BAT[k].r * 0.012 * S.i;

// gas loop: helium pressure grows with the mean temperature, the core gives off hydrogen above its threshold
const loop = (S) => {
  const len = S.l / 100;
  const he = (273 + 60 + len * (S.h - 60)) / 333;
  const hy = S.h > 450 ? min(1.6, (S.h - 450) / 180) * (0.35 + 0.65 * min(1, len * 6)) : 0;
  const p = S.k2 ? 0.15 : he + hy;
  return { he, hy, p, integ: p > 0.6, alarm: p > 1.45 };
};

export default {
  "agk/moteurs/fadec": [{
    t: ["L'aube de compresseur : pourquoi elle décroche", "The compressor blade: why it stalls"],
    s: {
      n: { l: ["Régime", "Rotor speed"], min: 40, max: 100, step: 1, v: 85, u: "%" },
      v: { l: ["Vitesse axiale de l'air", "Axial air velocity"], min: 20, max: 120, step: 1, v: 100, u: "%" },
      vsv: { l: ["Fermeture des aubes de stator", "Stator vane closure"], min: 0, max: 45, step: 1, v: 0, u: "°" },
    },
    d: (S) => {
      const b = blade(S), st = com(b.i), k = 0.6;
      const x = 320, y = 235; // blade leading edge
      const c = st[2] === "good" ? 4 : st[2] === "warn" ? 3 : 1;
      const wx = b.V * k, ox = x - wx, oy = y - (b.U - b.sw) * k, ty = y - b.U * k;
      let o = "";
      for (const j of [0, 1]) o += `<g opacity="${j ? 0.3 : 1}">${G(foil(0, 0, 190, 0, { t: 0.1, m: 0.06 }), `translate(${x} ${y + j * 120}) rotate(51) scale(1 -1)`)}</g>`;
      // separated flow: suction side (below) at high incidence, pressure side at negative incidence
      if (st[2] !== "good") {
        const u1 = b.i > 0 ? 1 : -1;
        o += range(st[2] === "warn" ? 2 : 4, (q) => { const u = (st[2] === "warn" ? 100 : 34) + q * 36, h = (b.i > 0 ? 34 : 22) + q * 2; return C(x + u * cos(51 * rad) - u1 * h * sin(51 * rad), y + u * sin(51 * rad) + u1 * h * cos(51 * rad), 9 + q * 2, `s${c}`, 1.8); }).join("");
      }
      o += A(ox, oy, x, ty, 2, 3) + A(x, ty, x, y - 3, 0, 2.6) + A(ox, oy, x - 1, y - 1, c, 4);
      o += X(ox + wx / 2, min(oy, ty) - 10, ["air entrant", "incoming air"], "m c2 b h");
      o += X(x + 10, (ty + y) / 2, ["effet de la rotation", "effect of rotation"], "v h");
      o += X(ox + wx * 0.4, oy + (y - oy) * 0.4 + fs(2.2), ["vent relatif", "relative wind"], `e b h c${c}`);
      o += A(560, 260, 560, 170, 0, 3) + X(560, 278, ["rotation", "rotation"], "m u");
      o += X(20, 26, st[1], `b c${c}`, 1.15);
      return o;
    },
    r: (S) => { const b = blade(S), st = com(b.i); return [[["Incidence de l'aube", "Blade incidence"], `${nf(b.i, 0)}°`, st[2]], [["Vitesse axiale", "Axial velocity"], `${nf(b.V)} m/s`], [["Vitesse périphérique", "Blade speed"], `${nf(b.U)} m/s`], [["État", "State"], st[1], st[2]]]; },
    c: ["Baisse la vitesse axiale seule : l'incidence monte et l'aube décroche, comme à l'accélération brutale. Ferme les aubes de stator : la prérotation réduit l'incidence. Augmente la vitesse axiale : l'incidence devient négative, comme sur les derniers étages à bas régime.", "Lower the axial velocity alone: incidence rises and the blade stalls, as in a sudden acceleration. Close the stator vanes: the pre-swirl reduces incidence. Increase the axial velocity: incidence turns negative, as on the last stages at low speed."],
  }],

  "agk/moteurs/turbofan": [{
    t: ["Turbine à action, turbine à réaction", "Impulse turbine, reaction turbine"],
    s: { d: { l: ["Degré de réaction", "Degree of reaction"], min: 0, max: 50, step: 1, v: 0, u: "%" } },
    d: (S) => {
      const k = S.d / 100, xs = [70, 230, 270, 430];
      // blade rows seen from above: camber line turning from a1 to a2, thickness added on both sides
      const vane = (x0, y0, w, a1, a2, t, cls) => {
        const N = 24, an = (i) => lerp(a1, a2, i / N) * rad, c = [[0, 0]];
        for (let i = 0; i < N; i++) c.push([c[i][0] + cos(an(i + 0.5)), c[i][1] + sin(an(i + 0.5))]);
        const f = w / c[N][0], th = (i) => { const u = i / N; return t * w * (1.5 * sqrt(u) - 1.2 * u - 0.3 * u ** 3 + 0.06 * u); };
        const side = (q) => c.map(([a, b], i) => [x0 + a * f - q * th(i) * sin(an(i)), y0 + b * f + q * th(i) * cos(an(i))]);
        return PG([...side(-1), ...side(1).reverse()], cls, 1.8);
      };
      const m = k * 2;
      let o = range(4, (i) => vane(xs[0] + 14, 42 + i * 42, xs[1] - xs[0] - 26, 0, 64, 0.1, "t2 s2")).join("");
      o += range(5, (i) => vane(xs[2] + 10, lerp(48, 82, m) + i * 38, xs[3] - xs[2] - 26, lerp(46, 12, m), lerp(-46, -58, m), lerp(0.22, 0.13, m), "t1 s1")).join("");
      o += X((xs[0] + xs[1]) / 2, 22, ["stator", "stator"], "m b c2") + X((xs[2] + xs[3]) / 2, 22, ["rotor", "rotor"], "m b c1");
      o += A(470, 60, 470, 150, 1, 3) + X(482, 108, ["rotation", "rotation"], "v c1 b");
      // pressure and velocity curves
      const y0 = 415, ph = 90, vh = 84, top = 250;
      for (const x of xs) o += L(x, top - 6, x, y0, "sg", 1.2);
      o += L(xs[0], y0, 470, y0, "sm", 1.4);
      const p1 = 1, p3 = 0.35, p2 = p3 + (p1 - p3) * k;
      const py = (p) => y0 - 14 - p * (y0 - top - 30);
      const v1 = 0.15, v2 = v1 + 0.8 * sqrt((p1 - p2) / (p1 - p3)), v3 = 0.2;
      const cu = (a, b, x0, x1) => range(13, (i) => { const t = i / 12, e = t * t * (3 - 2 * t); return [lerp(x0, x1, t), py(lerp(a, b, e))]; });
      const cv = (...z) => cu(...z);
      o += PL([[40, py(p1)], ...cu(p1, p2, xs[0], xs[1]), ...cu(p2, p3, xs[2], xs[3]), [470, py(p3)]], "s2", 3);
      o += PL([[40, py(v1)], ...cv(v1, v2, xs[0], xs[1]), ...cv(v2, v3, xs[2], xs[3]), [470, py(v3)]], "s3", 3);
      o += X(478, py(p3) - 2, ["pression", "pressure"], "v c2 b") + X(478, py(v3) + fs(0.6), ["vitesse", "velocity"], "v c3 b");
      return o;
    },
    r: (S) => { const k = S.d / 100; return [[["Détente dans le stator", "Expansion in the stator"], `${nf(100 - S.d)} %`], [["Détente dans le rotor", "Expansion in the rotor"], `${nf(S.d)} %`, S.d < 1 ? "" : "good"], [["Canal du rotor", "Rotor passage"], k < 0.05 ? ["section constante", "constant area"] : ["convergent", "convergent"]], [["Se trouve", "Found"], k < 0.15 ? ["au pied de l'aube", "at the blade root"] : k > 0.35 ? ["au sommet de l'aube", "at the blade tip"] : ["à mi-hauteur", "at mid-height"]]]; },
    c: ["Vitesse absolue des gaz, tracé de principe. À 0 %, toute la chute de pression a lieu dans le stator : les gaz frappent l'aube à grande vitesse. À 50 %, le rotor détend aussi les gaz et l'aube est poussée par réaction.", "Absolute gas velocity, schematic plot. At 0 %, the whole pressure drop takes place in the stator: the gas hits the blade at high speed. At 50 %, the rotor also expands the gas and the blade is pushed by reaction."],
  }],

  "agk/electricite/generation": [{
    t: ["Partager la charge entre deux alternateurs", "Sharing the load between two alternators"],
    s: {
      p: { l: ["Puissance demandée", "Power demand"], min: 40, max: 160, step: 5, v: 120, u: "kW" },
      c: { l: ["cos φ du réseau", "Network cos φ"], min: 70, max: 100, step: 1, v: 85, f: (v) => nf(v / 100, 2) },
      t: { l: ["Couple du CSD 1", "CSD 1 torque"], min: -40, max: 40, step: 1, v: 15, f: (v) => (v > 0 ? "+" : "") + nf(v) + " %" },
      x: { l: ["Excitation 1", "Excitation 1"], min: -40, max: 40, step: 1, v: 0, f: (v) => (v > 0 ? "+" : "") + nf(v) + " %" },
    },
    d: (S) => {
      const g = share(S), k = 1.45;
      let o = "";
      g.forEach((m, i) => {
        const x = 50 + i * 310, y = 330, w = m.p * k, h = m.q * k, bad = m.s > 90;
        o += X(x, 34, [`Alternateur ${i + 1}`, `Alternator ${i + 1}`], "b", 1.1);
        o += PG([[x, y], [x + w, y], [x + w, y - h]], "t2");
        o += L(x, y, x + 250, y, "sg", 1.2);
        if (w > 6) o += A(x, y, x + w, y, 2, 4) + X(x + w / 2, y + fs(1.7), `${nf(m.p)} kW`, "m b c2");
        if (h > 6) o += A(x + w, y, x + w, y - h, 3, 4) + X(x + w + 8, y - h / 2, `${nf(m.q)} kVAR`, "v b c3 h");
        if (m.s > 6) o += L(x, y, x + w, y - h, bad ? "s1" : "s0", 3) + X(x + w / 2 - 6, y - h / 2 - 10, `${nf(m.s)} kVA`, `e b h ${bad ? "c1" : ""}`);
        o += P(`M${x + 90 * k} ${y}A${90 * k} ${90 * k} 0 0 0 ${x + 90 * k * cos(65 * rad)} ${y - 90 * k * sin(65 * rad)}`, "sm d", 1.6);
        o += L(x, 34 + fs(1.5), x + 26, 34 + fs(1.5), "sm d", 1.6) + X(x + 34, 34 + fs(1.85), ["limite 90 kVA", "90 kVA limit"], "u");
      });
      o += X(320, 400, ["kW : le couple mécanique  ·  kVAR : l'excitation", "kW: mechanical torque  ·  kVAR: excitation"], "m u");
      return o;
    },
    r: (S) => { const [a, b] = share(S); const f = (m) => [`${nf(m.s)} kVA`, m.s > 90 ? "bad" : "good"]; return [[["Alternateur 1", "Alternator 1"], ...f(a)], [["Alternateur 2", "Alternator 2"], ...f(b)], [["Partage actif", "Real sharing"], abs(S.t) < 3 ? ["équilibré", "balanced"] : ["agir sur le CSD", "adjust the CSD"], abs(S.t) < 3 ? "good" : "warn"], [["Partage réactif", "Reactive sharing"], abs(S.x) < 3 ? ["équilibré", "balanced"] : ["agir sur l'excitation", "adjust excitation"], abs(S.x) < 3 ? "good" : "warn"]]; },
    c: ["Deux alternateurs couplés sur la même barre. Le couple ne déplace que les kW, l'excitation que les kVAR. Avec cos φ = 1, il n'y a plus de réactif à partager.", "Two alternators paralleled on the same bus. Torque only moves the kW, excitation only the kVAR. With cos φ = 1 there is no reactive power left to share."],
  }],

  "agk/electricite/secours": [{
    t: ["La tension pendant la décharge", "Voltage during discharge"],
    s: {
      b: { l: ["Batterie", "Battery"], o: [["l", ["Plomb", "Lead-acid"]], ["n", ["Ni-Cd", "Ni-Cd"]], ["i", ["Li-ion", "Li-ion"]]], v: "l" },
      i: { l: ["Courant débité", "Current drawn"], min: 10, max: 120, step: 5, v: 40, u: "A" },
      t: { l: ["Température", "Temperature"], min: -20, max: 50, step: 5, v: 20, u: "°C" },
    },
    d: (S) => {
      const p = plot({ x: [0, 100], y: [14, 30], xt: 20, yt: 2, xl: ["capacité consommée (% de 40 Ah)", "capacity used (% of 40 Ah)"], yl: ["tension (V)", "voltage (V)"] });
      let o = p.ax;
      for (const k of ["l", "n", "i"]) {
        const e = min(1, cap(S, k) / 40), on = k === S.b;
        const c = range(61, (i) => [p.X((i / 60) * e * 100), p.Y(clamp(volt(S, k, i / 60), 14, 30))]);
        o += PL(c, on ? "s1" : "sm", on ? 3.2 : 1.6);
        o += X(p.X(50 * e), p.Y(volt(S, k, 0.5)) + (k === "l" ? fs(1.5) : -9), BAT[k].n, `m h ${on ? "b c1" : "u"}`);
        if (on) o += C(...c[60], 5, "f1") + L(c[60][0], c[60][1], c[60][0], p.Y(14), "s1 d", 1.6);
      }
      return o;
    },
    r: (S) => { const c = cap(S, S.b), v = volt(S, S.b, 0.15), w = volt(S, S.b, 0.75); return [[["Autonomie", "Endurance"], `${nf((c / S.i) * 60)} min`, (c / S.i) * 60 < 30 ? "bad" : "good"], [["Capacité utile", "Usable capacity"], `${nf(c)} Ah`], [["Tension à 15 %", "Voltage at 15 %"], `${nf(v, 1)} V`], [["Tension à 75 %", "Voltage at 75 %"], `${nf(w, 1)} V`]]; },
    n: (S) => (S.b === "i" ? ["Tension plus élevée et masse plus faible, mais chaque élément doit être surveillé : un emballement thermique est possible. Modèle simplifié d'une batterie de 40 Ah.", "Higher voltage and lower mass, but every cell has to be monitored: thermal runaway is possible. Simplified model of a 40 Ah battery."] : S.b === "l" ? ["La tension baisse régulièrement : elle renseigne sur l'état de charge. Modèle simplifié d'une batterie de 40 Ah.", "Voltage falls steadily: it tells you the state of charge. Simplified model of a 40 Ah battery."] : ["Palier presque plat, puis chute rapide : le voltmètre prévient trop tard. Modèle simplifié d'une batterie de 40 Ah.", "Almost flat, then a rapid drop: the voltmeter warns too late. Simplified model of a 40 Ah battery."]),
  }],

  "agk/incendie/detection": [{
    t: ["La boucle à gaz : surchauffe, feu ou fuite", "The gas loop: overheat, fire or leak"],
    s: {
      h: { l: ["Température de la zone chaude", "Hot zone temperature"], min: 60, max: 800, step: 10, v: 60, u: "°C" },
      l: { l: ["Longueur chauffée", "Heated length"], min: 5, max: 100, step: 5, v: 20, u: "%" },
      k2: { l: ["Boucle percée", "Punctured loop"], b: true, v: false },
    },
    d: (S) => {
      const q = loop(S), x0 = 40, x1 = 470, y = 120, h = 46, w = ((x1 - x0) * S.l) / 100, xh = (x0 + x1) / 2 - w / 2;
      const heat = clamp((S.h - 60) / 700, 0, 1);
      let o = X(x0, 40, ["tube scellé : hélium et âme chargée d'hydrogène", "sealed tube: helium and a hydrogen-charged core"], "u");
      o += R(x0, y, x1 - x0, h, "fs s0", 8, 2.2);
      if (heat > 0.02) o += `<g opacity="${nf(0.2 + 0.8 * heat, 2).replace(",", ".")}">${R(xh, y - 14, w, 9, "f1", 4) + R(xh, y + h + 5, w, 9, "f1", 4)}</g>`;
      o += R(x0 + 14, y + h / 2 - 5, x1 - x0 - 28, 10, "t3 s3", 5, 1.4);
      const n = S.k2 ? 3 : 16;
      o += range(n, (i) => C(x0 + 24 + ((i * 97) % 400), y + (i % 2 ? 10 : h - 10), 3, "f2")).join("");
      if (q.hy > 0 && !S.k2) o += range(min(Math.round(4 + q.hy * 9), Math.round(w / 6)), (i) => C(xh + 5 + ((i * 53) % max(12, w - 10)), y + (i % 2 ? 14 : h - 14), 3, "f1")).join("");
      if (S.k2) o += P(`M200 ${y - 3}l8 14l8 -14`, "s1", 2.6) + A(208, y - 6, 208, y - 40, 1, 2.4) + X(220, y - 30, ["fuite", "leak"], "c1 b");
      // pressure capsule and two contacts
      o += R(x1, y - 10, 70, h + 20, "fs s0", 6, 2.2) + X(x1 + 35, y + h / 2, `${nf(q.p, 2)}`, "m v b") + X(x1 + 35, y + h + 10 + fs(1.4), ["pression", "pressure"], "m u");
      const sw = (x, on, lab, c) => L(x, 300, x + 40, 300, "s0", 2.4) + (on ? L(x + 40, 300, x + 90, 300, `s${c}`, 4) : L(x + 40, 300, x + 84, 276, "sm", 3)) + L(x + 90, 300, x + 130, 300, "s0", 2.4) + C(x + 40, 300, 4, "f0") + C(x + 90, 300, 4, "f0") + X(x + 65, 256, lab, `m b ${on ? `c${c}` : ""}`) + X(x + 65, 300 + fs(2), on ? ["fermé", "closed"] : ["ouvert", "open"], "m u");
      o += sw(110, q.integ, ["contact d'intégrité", "integrity contact"], 4) + sw(370, q.alarm, ["contact d'alarme", "alarm contact"], 1);
      const st = q.alarm ? [["FEU", "FIRE"], 1] : !q.integ ? [["PANNE DE BOUCLE", "LOOP FAULT"], 3] : [["NORMAL", "NORMAL"], 4];
      o += bx(320, 385, 220, 40, st[0], st[1] === 1);
      return o;
    },
    r: (S) => { const q = loop(S); return [[["Part de l'hélium", "Helium share"], S.k2 ? "–" : nf(q.he, 2)], [["Part de l'hydrogène", "Hydrogen share"], S.k2 ? "–" : nf(q.hy, 2)], [["Seuil d'alarme", "Alarm threshold"], nf(1.45, 2)], [["État", "State"], q.alarm ? ["alarme feu", "fire warning"] : q.integ ? ["normal", "normal"] : ["panne, pas d'alarme", "fault, no warning"], q.alarm ? "bad" : q.integ ? "good" : "warn"]]; },
    c: ["Pression rapportée à celle du repos. Chauffe peu mais sur toute la longueur : l'hélium suffit. Chauffe très fort sur 5 % : c'est l'hydrogène de l'âme qui déclenche. Perce la boucle : elle signale sa propre panne. Seuils choisis pour l'exemple.", "Pressure relative to the rest value. Heat gently over the full length: helium is enough. Heat strongly over 5 %: the hydrogen in the core triggers the warning. Puncture the loop: it reports its own fault. Thresholds chosen for the example."],
  }],
};
