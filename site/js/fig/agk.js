// 021 Aircraft general knowledge (1): airframe, flight controls, hydraulics, landing gear, fuel, electrics
import { bx, stack, SP, AR, X, L, P, PL, PG, R, C, E, G, A, D, N, at, arc, pol, plot, bars, node, pipe, valve, pump, tank, lamp, dial, plane, planeTop, planeBack, foil, hit, person, ground, sky, cloud, nf, rad, sin, cos, tan, atan2, sqrt, abs, min, max, PI, clamp, lerp, range, tab, two, isaP, fs, isSmall, tr } from "./kit.js";
import more from "./agk2.js";

const coil = (x, y, w, h, n, c = "s4") => PL(range(n * 2 + 1, (i) => [x + (i === 0 || i === n * 2 ? w / 2 : i % 2 ? 0 : w), y + (h * i) / (n * 2)]), c, 2.4);
// one wing seen from above: list of surfaces with their deflection (deg), positive = up
const wingTop = (sg, d) => {
  const Xs = (x) => 320 + sg * x, w = (q, c, k = 1.6) => PG(q.map(([x, y]) => [Xs(x), y]), c, k);
  const col = (v) => (abs(v) < 0.5 ? "t0 sm" : v > 0 ? "f1" : "f2"); const te = (x) => 232 + (x < 110 ? 0 : (x - 110) * 0.27), fr = (x) => 118 + x * 0.42;
  let s = w([[24, 130], [290, 236], [306, 262], [290, 272], [110, 236], [24, 236]], "skin", 2);
  const sp = [[34, 60], [64, 88], [92, 114], [118, 140], [144, 166], [170, 192], [196, 218]];
  sp.forEach(([a, b], i) => { const y0 = te(a) - 24, y1 = te(b) - 24; const h = d.sp[i] ?? 0; s += w([[a, y0], [b, y1], [b, y1 + 14], [a, y0 + 14]], col(h), 1.3); });
  s += w([[32, te(32) - 6], [106, te(106) - 6], [106, te(106) + 10 + d.fl * 0.5], [32, te(32) + 10 + d.fl * 0.5]], d.fl ? "t2 s2" : "t0 sm", 1.3) + w([[112, te(112) - 6], [218, te(218) - 6], [218, te(218) + 8 + d.fl * 0.45], [112, te(112) + 8 + d.fl * 0.45]], d.fl ? "t2 s2" : "t0 sm", 1.3);
  s += w([[224, te(224) - 10], [252, te(252) - 10], [252, te(252) + 5], [224, te(224) + 5]], col(d.ai), 1.3) + w([[256, te(256) - 10], [286, te(286) - 9], [286, te(286) + 2], [256, te(256) + 5]], col(d.ao), 1.3); void fr;
  return s;
};
const planTop = (l, r) => P("M296 60Q320 14 344 60V384L320 420L296 384Z", "skin", 2) + P("M300 372L232 402V416L306 404ZM340 372L408 402V416L334 404Z", "skin", 1.8) + wingTop(-1, l) + wingTop(1, r);
const g = (v) => (abs(v) < 0.5 ? "0°" : `${v > 0 ? "↑" : "↓"} ${nf(abs(v))}°`);
const TF = [1, 1, 1, 0, 0]; void TF;

export default {
  "agk/structure/fuselage": [{
    t: ["Un cylindre sous pression", "A pressurised cylinder"],
    s: { p: { l: ["Pression différentielle", "Differential pressure"], min: 0, max: 650, step: 10, v: 560, u: "hPa" }, t: { l: ["Épaisseur du revêtement", "Skin thickness"], min: 1, max: 5, step: 0.1, v: 2, u: "mm" } },
    d: (S) => {
      const k = S.p / 650; const [cx, cy, r] = [180, 215, 130 + k * 7];
      let s = C(cx, cy, r + 6, "fs s0", 2) + C(cx, cy, r, "t2 s0", 2) + range(24, (i) => { const [x, y] = pol(cx, cy, r - 5, i * 15); return at(x, y, P("M-5 5V-3H5V5", "s0", 1.8), i * 15); }).join("") + range(12, (i) => A(...pol(cx, cy, r - 30 - k * 42, i * 30 + 7), ...pol(cx, cy, r - 14, i * 30 + 7), 1, k > 0.05 ? 2.4 : 0.01)).join("") + L(cx - r, cy + 34, cx + r, cy + 34, "sm", 2) + X(cx, cy, `${nf(S.p)} hPa`, "m v b h c1", 1.2);
      const x0 = 370, yy = 215; s += P(`M${x0} ${yy - 96}H620M${x0} ${yy + 96}H620`, "s0", 2) + range(6, (i) => E(x0 + 12 + i * 46, yy, 16, 96, i === 5 ? "t0 s0" : "sm", i === 5 ? 2 : 1.6)).join("") + range(7, (i) => L(x0 + 4, yy - 84 + i * 28, 620, yy - 84 + i * 28, "sg", 1.6)).join("");
      s += R(462, yy - 24, 48, 48, "t1 s1", 2, 2) + A(486, yy - 28, 486, yy - 40 - k * 46, 1, 5) + A(486, yy + 28, 486, yy + 40 + k * 46, 1, 5) + A(458, yy, 446 - k * 23, yy, 2, 4) + A(514, yy, 526 + k * 23, yy, 2, 4) + X(496, yy - 74, ["circonférentielle", "hoop"], "c1 b h") + X(622, yy + 30, ["longitudinale", "longitudinal"], "e c2 b h", 0.92);
      return s + X(180, 402, ["cadres et lisses", "frames and stringers"], "m u") + X(495, 402, ["revêtement travaillant", "stressed skin"], "m u");
    },
    r: (S) => { const h = (S.p * 1e-4 * 2980) / S.t; return [[["Contrainte circonférentielle Δp·R/t", "Hoop stress Δp·R/t"], `${nf(h)} MPa`], [["Contrainte longitudinale (moitié)", "Longitudinal stress (half)"], `${nf(h / 2)} MPa`]]; },
    c: ["Rayon 2,98 m. Cadres : forme et efforts concentrés. Lisses : stabilité du revêtement et flexion. Chaque vol pressurisé est un cycle de fatigue. L'A350 emploie environ 53 % de composites en masse de structure.", "Radius 2.98 m. Frames: shape and concentrated loads. Stringers: skin stability and bending. Each pressurised flight is one fatigue cycle. The A350 uses about 53% composites by structural weight."],
  }],
  "agk/structure/voilure": [{
    t: ["Flexion de la voilure et MZFW", "Wing bending and MZFW"],
    s: { p: { l: ["Charge dans le fuselage", "Load in the fuselage"], min: 0, max: 60, step: 1, v: 40, u: "t" }, f: { l: ["Carburant dans les ailes", "Fuel in the wings"], min: 0, max: 50, step: 1, v: 30, u: "t" }, n: { l: ["Facteur de charge", "Load factor"], min: 0, max: 2.5, step: 0.1, v: 1 } },
    d: (S) => {
      const oew = 135, W = oew + S.p + S.f; const m = ((W * 0.42 - S.f * 0.42 - 22 * 0.3) * S.n) / 100; const b = m * 62; const [cx, cy] = [320, 230];
      const y = (u) => cy + 8 - b * u ** 1.9; const w = (sg) => { const up = range(17, (i) => [cx + sg * (34 + i * 16), y(i / 16) - 9 * (1 - i / 22)]), lo = range(17, (i) => [cx + sg * (34 + (16 - i) * 16), y((16 - i) / 16) + 9 * (1 - (16 - i) / 22)]); return PG([...up, ...lo], "skin", 1.8) + PL(up, "s2", 2 + abs(m) * 3.4) + PL(lo, "s1", 2 + abs(m) * 3.4) + (S.f ? PG([...range(11, (i) => [cx + sg * (44 + i * 18 * (S.f / 50)), y((0.03 + i * 0.07 * (S.f / 50))) - 3]), ...range(11, (i) => [cx + sg * (44 + (10 - i) * 18 * (S.f / 50)), y(0.03 + (10 - i) * 0.07 * (S.f / 50)) + 6])], "f3") : "") + range(5, (i) => { const q = 0.12 + i * 0.2, L0 = S.n * W * 0.15 * sqrt(1 - q * q); return A(cx + sg * (34 + q * 256), y(q) - 14, cx + sg * (34 + q * 256), y(q) - 14 - L0, 4, L0 > 4 ? 3 : 0.01); }).join("") + at(cx + sg * 122, y(0.34) + 24, C(0, 0, 17, "skin", 2) + C(0, 0, 5, "f0")); };
      return w(1) + w(-1) + C(cx, cy, 44, "skin", 2.4) + A(cx, cy + 48, cx, cy + 48 + S.n * (oew * 0.25 + S.p) * 0.9, 0, 5) + X(20, 40, ["extrados : compression", "upper surface: compression"], "b c2") + X(20, 40 + fs(1.5), ["intrados : traction", "lower surface: tension"], "b c1") + X(620, 40, [`moment à l'emplanture : ${nf(m * 100)} %`, `root bending moment: ${nf(m * 100)}%`], `e b ${m > 1 ? "c1" : ""}`, 1.1);
    },
    n: (S) => (S.f < 6 && S.p > 45 ? ["Ailes presque vides et fuselage chargé : le moment est maximal. C'est ce que limite la MZFW.", "Wings almost empty and fuselage loaded: bending is at its highest. This is what the MZFW limits."] : ["Le carburant et les moteurs, portés par l'aile, s'opposent à la flexion. C'est pourquoi on vide d'abord le réservoir central.", "Fuel and engines carried by the wing relieve the bending. That is why the centre tank is emptied first."]),
    c: ["Au sol, tout s'inverse : intrados en compression. Moment relatif, modèle simplifié.", "On the ground everything reverses: lower surface in compression. Relative moment, simplified model."],
  }],
  "agk/structure/empennages": [{
    t: ["Équilibre en tangage : centrage et déportance", "Pitch balance: CG and tail downforce"],
    s: { x: { l: ["Centrage", "CG position"], min: 15, max: 45, step: 1, v: 28, u: tr(["% CMA", "% MAC"]) } },
    d: (S) => {
      const ac = 44, xm = 280, k = 4.4; const xg = xm - (ac - S.x) * k, xt = 566; const T = (ac - S.x) * 1.7 + 6, lw = 100 + T * 0.7; const y = 190;
      return plane(318, y, 560, 0) + A(xg, y + 8, xg, y + 128, 0, 6) + X(xg - 10, y + 120, ["poids", "weight"], "e b h") + A(xm + 6, y - 6, xm + 6, y - 6 - lw, 4, 6) + X(xm + 18, y - lw + 8, ["portance", "lift"], "b c4 h") + A(100, y - 10, 100, y - 10 + max(8, T * 1.4), 1, 6) + X(74, y + 40 + T * 1.4, ["déportance", "downforce"], "b c1 h") + C(xg, y, 8, "fs s0", 2.4) + P(`M${xg} ${y - 8}A8 8 0 0 1 ${xg + 8} ${y}H${xg}ZM${xg} ${y + 8}A8 8 0 0 1 ${xg - 8} ${y}H${xg}Z`, "f0") + (void xt, "") + D(xg, 360, xm + 6, 360, ["bras", "arm"], "s0", "m h");
    },
    r: (S) => { const T = (44 - S.x) * 1.7 + 6; return [[["Déportance de l'empennage", "Tail downforce"], nf(T, 0)], [["Portance à fournir", "Lift required"], `${nf(100 + T * 0.35, 0)} %`], [["Stabilité", "Stability"], S.x < 25 ? ["forte", "strong"] : S.x < 38 ? ["normale", "normal"] : ["faible", "low"], S.x < 38 ? "ok" : "wa"]]; },
    c: ["Le nez est à droite. Centrage avant : plus de déportance, donc plus de portance, de traînée et une vitesse de décrochage plus élevée. Centrage arrière : moins de traînée, moins de stabilité.", "Nose to the right. Forward CG: more downforce, hence more lift, drag and a higher stall speed. Aft CG: less drag, less stability."],
  }, {
    t: ["Quatre dispositions d'empennage", "Four tail layouts"],
    i: [[["Classique", "Conventional"], ["Léger ; dans la déflexion de l'aile. A350, Cessna 172.", "Light; in the wing downwash. A350, Cessna 172."]], [["En T", "T-tail"], ["Hors du sillage en croisière, bras plus long ; dérive plus lourde, risque de décrochage profond.", "Clear of the wake in cruise, longer arm; heavier fin, risk of deep stall."]], [["Cruciforme", "Cruciform"], ["Compromis entre les deux.", "Compromise between the two."]], [["En V", "V-tail"], ["Deux surfaces pour tangage et lacet ; mélange des commandes.", "Two surfaces for pitch and yaw; mixed controls."]]],
    d: (S) => { const x = 320, y = 300; const w = (v, l = 170, t = 7) => PG([[x - l, v - t / 2], [x, v - t], [x + l, v - t / 2], [x + l, v + t / 2], [x, v + t], [x - l, v + t / 2]], "t1 s1", 2.2); const f = PG([[x - 8, y - 60], [x - 4, 70], [x + 4, 70], [x + 8, y - 60]], "t2 s2", 2.2); return [f + w(y - 14), f + w(66), f + w(170), PG([[x - 40, y - 46], [x - 176, 96], [x - 164, 88], [x - 22, y - 58]], "t1 s1", 2.2) + PG([[x + 40, y - 46], [x + 176, 96], [x + 164, 88], [x + 22, y - 58]], "t1 s1", 2.2)][S.k] + C(x, y, 62, "skin", 2.6) + C(x, y + 10, 16, "t0 s0", 2) + X(320, 408, ["vue arrière", "rear view"], "m u"); },
  }],
  "agk/structure/portes": [{
    t: ["La porte bouchon et la pression", "The plug door and pressure"],
    s: { p: { l: ["Pression différentielle", "Differential pressure"], min: 0, max: 600, step: 10, v: 400, u: "hPa" }, a: { l: ["Toboggan armé", "Slide armed"], b: true, v: true } },
    d: (S) => {
      const k = S.p / 600, op = S.p < 8; const [x, y] = [250, 220]; const F = S.p * 100 * 1.96;
      let s = R(20, 30, 230, 380, "t1") + X(135, 60, ["cabine", "cabin"], "m b") + X(450, 60, ["extérieur", "outside"], "m b") + P("M234 30V108L262 126V30ZM234 410V332L262 314V410Z", "f0");
      const dx = op ? 90 : 0, dy = op ? -36 : 0; s += G(P("M222 104L250 122H264V318H250L222 336Z", "skin", 2.4) + L(226, 200, 226, 246, "s0", 5) + (S.a ? R(196, 292, 28, 34, "t3 s3", 5, 2) : ""), `translate(${dx} ${dy})`) + range(6, (i) => A(150 - k * 46, 136 + i * 34, 214, 136 + i * 34, 1, S.p > 5 ? 2 + k * 3 : 0.01)).join("");
      s += R(178, 336, 40, 8, S.a ? "f3" : "fg", 2); if (op && S.a) s += P("M352 300L592 404L578 416L340 330Z", "t3 s3", 2.4);
      s += stack(420, 130, [[["force sur la porte", "force on the door"], "u"], [`${nf(F / 1000)} kN`, "b c1", 2], [["soit le poids de", "the weight of"], "u"], [`${nf(F / 9810, 1)} t`, "b", 1.5]], 200); return s;
    },
    n: (S) => (S.p < 8 ? (S.a ? ["Pressions égales : la porte se soulève et s'ouvre. Toboggan armé : la barre reste au plancher, il se gonfle.", "Pressures equal: the door lifts and opens. Slide armed: the girt bar stays on the floor, the slide inflates."] : ["Pressions égales, toboggan désarmé : ouverture normale.", "Pressures equal, slide disarmed: normal opening."]) : ["Impossible à ouvrir : la pression plaque la porte, plus grande que l'ouverture, contre son cadre.", "Cannot be opened: pressure holds the door, larger than its opening, against the frame."]),
    c: ["Ouverture de type A : 1,07 × 1,83 m. Les portes de soute s'ouvrent vers l'extérieur : crochets et verrous surveillés, clapet qui empêche la pressurisation si le verrouillage est incomplet.", "Type A opening: 1.07 × 1.83 m. Cargo doors open outwards: monitored hooks and locks, and a vent door that prevents pressurisation if locking is incomplete."],
  }],
  "agk/structure/charges": [{
    t: ["Charge limite, charge extrême", "Limit load, ultimate load"],
    s: { n: { l: ["Facteur de charge", "Load factor"], min: 0, max: 4.2, step: 0.05, v: 1, u: "g" } },
    d: (S) => {
      const n = S.n; const f = (e) => (e < 2.6 ? e : 2.6 + (3.9 - 2.6) * (1 - Math.exp(-(e - 2.6) / 1.4)) * 1.06); const inv = (q) => { let e = 0; while (e < 8 && f(e) < q) e += 0.02; return e; };
      const p = plot({ x: [0, 8], y: [0, 4.4], xt: 0, yt: 0.5, box: [56, 40, 300, 330], xl: ["déformation", "strain"], yl: ["facteur de charge (g)", "load factor (g)"], yf: (v) => nf(v, 1) }); const br = n > 3.78;
      let s = p.ax + p.hband(0, 2.5, "t4") + p.hband(2.5, 3.75, "t3") + p.f(f, "s0", { b: 6.4, w: 3 }) + p.hl(2.5, "s4", ["limite 2,5", "limit 2.5"], "e") + p.hl(3.75, "s1", ["extrême 3,75", "ultimate 3.75"], "e") + (br ? "" : p.dot(inv(n), n, 1));
      const bend = min(n, 3.78) * 26; const [cx, cy] = [500, 270]; const w = (sg) => { const q = range(13, (i) => [cx + sg * (18 + i * 8.6), cy - bend * (i / 12) ** 2]); return br && sg > 0 ? PL(q.slice(0, 5), "s0", 8) + PL(q.slice(5).map(([x, y]) => [x + 10, y + 46]), "s0", 7) : PL(q, "s0", 8); };
      s += w(1) + w(-1) + C(cx, cy, 24, "skin", 2.4); return s + X(cx, 356, br ? ["rupture", "failure"] : n > 2.6 ? ["déformation permanente", "permanent deformation"] : ["élastique", "elastic"], `m b ${br ? "c1" : n > 2.6 ? "c3" : "c4"}`, 1.3);
    },
    c: ["CS-25 : + 2,5 g et − 1 g en lisse, + 2 g et 0 g volets sortis. La charge extrême, 1,5 fois la limite, est tenue au moins 3 s. Cessna 172 en catégorie normale (CS-23) : + 3,8 g et − 1,52 g.", "CS-25: + 2.5 g and − 1 g clean, + 2 g and 0 g flaps down. Ultimate load, 1.5 × limit, is carried for at least 3 s. Cessna 172 in normal category (CS-23): + 3.8 g and − 1.52 g."],
  }],

  "agk/commandes/fbw": [{
    t: ["Du manche à la gouverne : trois lois", "From sidestick to surface: three laws"],
    s: { l: { l: ["Loi", "Law"], o: [["n", ["normale", "normal"]], ["a", ["alternate", "alternate"]], ["d", ["directe", "direct"]]], v: "n" }, x: { l: ["Manche en tangage", "Pitch stick"], min: -100, max: 100, step: 5, v: 60, u: "%" } }, an: true,
    d: (S) => {
      const st = S.x / 100, n = S.l === "n", d = S.l === "d"; const def = d ? st * 25 : st * 9 + sin(S.T * 3) * 1.4 * (st ? 1 : 0.3);
      let s = at(70, 260, R(-30, 0, 60, 44, "t0 s0", 6, 2.2) + `<g transform="rotate(${-st * 22})">${P("M-9 4V-52Q-12 -72 0 -78Q12 -72 9 -52V4Z", "f0")}</g>`) + X(70, 340, ["manche latéral", "sidestick"], "m b");
      s += pipe([[104, 250], [196, 250]], { c: 2 }) + node(262, 170, 130, 54, "PRIM ×3", { c: d ? 0 : 2, on: !d, sub: ["lois", "laws"] }) + node(262, 250, 130, 54, "SEC ×3", { c: d ? 2 : 0, sub: ["secours", "back-up"] }) + pipe([[328, d ? 250 : 170], [370, d ? 250 : 170], [370, 250], [420, 250]], { c: 2 }) + node(464, 250, 84, 48, ["vérin", "actuator"]) + pipe([[508, 250], [540, 250]], { c: 2 });
      s += C(552, 250, 6, "f0") + `<g transform="translate(552 250) rotate(${-def})">${P("M0 -9L68 -2V2L0 9Z", "t1 s1", 2.4)}</g>` + X(584, 316, ["gouverne", "elevator"], "m b") + (d ? "" : pipe([[584, 210], [584, 90], [262, 90], [262, 142]], { c: 4, w: 4 }) + X(420, 80, ["accéléromètres, gyromètres, ADIRS", "accelerometers, rate gyros, ADIRS"], "m c4 b h"));
      return s + X(320, 400, n || S.l === "a" ? [`facteur de charge demandé : ${nf(1 + st * 1.5, 1)} g`, `load factor demand: ${nf(1 + st * 1.5, 1)} g`] : [`braquage direct : ${nf(st * 25)}°`, `direct deflection: ${nf(st * 25)}°`], "m b c1", 1.2);
    },
    r: (S) => [[["Tangage", "Pitch"], S.l === "d" ? ["braquage ∝ manche", "deflection ∝ stick"] : ["facteur de charge", "load factor"]], [["Compensation", "Trim"], S.l === "d" ? ["manuelle", "manual"] : ["automatique", "automatic"], S.l === "d" ? "wa" : "ok"], [["Protections", "Protections"], S.l === "n" ? ["complètes", "full"] : S.l === "a" ? ["réduites", "reduced"] : ["aucune", "none"], S.l === "n" ? "ok" : S.l === "a" ? "wa" : "no"]],
    c: ["Loi normale : manche au neutre, l'avion tient 1 g et l'assiette ; en roulis, le manche commande un taux de roulis. PRIM et SEC diffèrent par le matériel et le logiciel, contre les pannes de mode commun.", "Normal law: with the stick neutral, the aircraft holds 1 g and its attitude; in roll the stick commands a roll rate. PRIM and SEC differ in hardware and software, against common-mode failures."],
  }],
  "agk/commandes/roulis": [{
    t: ["Ailerons et spoilers en roulis", "Ailerons and spoilers in roll"],
    s: { r: { l: ["Ordre de roulis (+ droite)", "Roll order (+ right)"], min: -100, max: 100, step: 5, v: 60, u: "%" }, v: { l: ["Vitesse", "Speed"], min: 130, max: 340, step: 5, v: 200, u: "kt" } },
    d: (S) => {
      const q = S.r / 100, hi = clamp((S.v - 230) / 40, 0, 1), ao = 25 * (1 - hi); const f = (sg) => { const d = q * sg; return { sp: range(7, (i) => (i >= 2 && d > 0.1 ? (d - 0.1) * 40 : 0)), ai: d * 25 * (d < 0 ? 0.8 : 1), ao: d * ao, fl: 0 }; }; const l = f(-1), r = f(1);
      return planTop(l, r) + X(26, 60, ["aile gauche", "left wing"], "b") + X(614, 60, ["aile droite", "right wing"], "e b") + X(26, 60 + fs(1.5), [`ailerons ${g(l.ai)}`, `ailerons ${g(l.ai)}`]) + X(614, 60 + fs(1.5), [`ailerons ${g(r.ai)}`, `ailerons ${g(r.ai)}`], "e") + X(26, 60 + fs(2.9), [`spoilers ${g(l.sp[3])}`, `spoilers ${g(l.sp[3])}`]) + X(614, 60 + fs(2.9), [`spoilers ${g(r.sp[3])}`, `spoilers ${g(r.sp[3])}`], "e") + (abs(q) > 0.05 ? AR(320, 60, 34, q > 0 ? -50 : 50, q > 0 ? 50 : -50, 1, 4) : "") + X(60, 400, ["rouge : vers le haut", "red: up"], "c1 b") + X(60, 400 + fs(1.4), ["bleu : vers le bas", "blue: down"], "c2 b");
    },
    n: (S) => (S.v > 250 ? ["Grande vitesse : aileron externe au neutre, il tordrait l'aile et inverserait l'effet. Le roulis vient de l'aileron interne et des spoilers.", "High speed: outboard aileron neutral, it would twist the wing and reverse its effect. Roll comes from the inboard aileron and spoilers."] : ["L'aile qui monte (aileron baissé) traîne davantage : lacet inverse. Les spoilers sortis côté aile basse le compensent.", "The rising wing (aileron down) has more drag: adverse yaw. Spoilers on the down-going wing compensate."]),
    c: ["A350-900 : 2 ailerons et 7 spoilers par aile ; le roulis emploie les ailerons et les spoilers 3 à 7. Amplitudes illustratives.", "A350-900: 2 ailerons and 7 spoilers per wing; roll uses the ailerons and spoilers 3 to 7. Illustrative travels."],
  }],
  "agk/commandes/tangage": [{
    t: ["Plan horizontal réglable et profondeur", "Trimmable stabiliser and elevator"],
    s: { h: { l: ["Calage du THS", "THS setting"], min: -13, max: 3, step: 0.5, v: -4, u: "°" }, e: { l: ["Profondeur (+ vers le haut)", "Elevator (+ up)"], min: -15, max: 25, step: 1, v: 0, u: "°" }, c: { l: ["Centrage", "CG"], min: 15, max: 42, step: 1, v: 28, u: tr(["% CMA", "% MAC"]) } },
    d: (S) => {
      const F = -S.h * 5.2 + S.e * 2.6, need = 58 - (S.c - 15) * 1.75, m = F - need; const [x, y] = [330, 200];
      const body = P("M150 190Q360 160 640 140V262Q380 250 150 232Z", "t0 sm", 1.6); void body;
      const hsv = `<g transform="translate(${x} ${y}) rotate(${S.h * 1.6})">${P("M-130 0Q-122 -22 -80 -24Q10 -24 78 -10V10Q10 22 -80 20Q-122 18 -130 0Z", "skin", 2.4)}<g transform="translate(78 0) rotate(${-S.e * 1.2})">${P("M0 -10L96 -1V2L0 10Z", "t1 s1", 2.4)}</g>${C(40, 0, 6, "f0")}</g>`;
      const sx = 214, sy = y + sin(S.h * 1.6 * rad) * -110; let s = L(sx, 60, sx, 350, "sm", 9) + range(22, (i) => L(sx - 6, 70 + i * 13, sx + 6, 64 + i * 13, "sp", 1.6)).join("") + hsv + R(sx - 17, sy - 12, 34, 24, "f3", 4) + X(sx - 26, 70, ["vis à billes", "ball screw"], "e b h") + X(sx - 26, 70 + fs(1.3), ["et frein no-back", "and no-back brake"], "e u h");
      s += (F > 0 ? A(430, 300, 430, 300 + min(120, F * 0.9), 1, 6) : A(430, 330, 430, 330 - min(90, -F * 0.9), 4, 6)) + X(446, 320, F > 0 ? ["déportance", "downforce"] : ["portance", "upforce"], `b h ${F > 0 ? "c1" : "c4"}`);
      return s + X(560, 60, ["moment", "moment"], "m u") + X(560, 60 + fs(1.8), abs(m) < 5 ? ["équilibré", "balanced"] : m > 0 ? ["à cabrer", "nose-up"] : ["à piquer", "nose-down"], `m b ${abs(m) < 5 ? "c4" : "c1"}`, 1.4) + (abs(m) < 5 ? "" : m > 0 ? AR(560, 150, 30, 200, 340, 1, 4) : AR(560, 150, 30, 340, 200, 1, 4));
    },
    n: (S) => (abs(S.e) > 3 ? ["La profondeur porte un effort permanent : le THS doit le reprendre pour qu'elle revienne au neutre.", "The elevator carries a steady load: the THS should take it over so that it returns to neutral."] : ["Profondeur au neutre : toute son amplitude reste disponible pour manœuvrer.", "Elevator neutral: its full travel remains available for manoeuvring."]),
    c: ["Bord d'attaque à gauche. Centrage avant : plus de calage à cabrer au décollage. Course du THS illustrative.", "Leading edge on the left. Forward CG: more nose-up setting for take-off. Illustrative THS travel."],
  }],
  "agk/commandes/lacet": [{
    t: ["Panne moteur, palonnier et VMCA", "Engine failure, rudder and VMCA"],
    s: { v: { l: ["Vitesse", "Speed"], min: 90, max: 250, step: 1, v: 150, u: "kt" }, t: { l: ["Poussée du moteur vif", "Live engine thrust"], min: 30, max: 100, step: 5, v: 100, u: "%" } },
    d: (S) => {
      const need = (S.t / 100) * 30 * (115 / S.v) ** 2, lim = S.v < 165 ? 30 : 30 * (165 / S.v) ** 2; const d = min(need, lim), ok = need <= lim, yaw = ok ? 0 : (need - lim) * 1.6;
      let s = planeTop(190, 200, 300, -yaw) + G(A(100, 178, 100, 178 - S.t * 1.1, 4, 6), "") + X(100, 60, ["moteur vif", "live engine"], "m b c4") + X(290, 120, ["en panne", "failed"], "b c1 h") + L(258, 150, 286, 178, "s1", 4) + L(286, 150, 258, 178, "s1", 4) + `<g transform="rotate(${-yaw} 190 200) translate(190 334) rotate(${d})">${P("M-5 0L-2 44H2L5 0Z", "f1")}</g>`;
      const p = plot({ x: [90, 250], y: [0, 45], xt: 40, yt: 10, box: [400, 40, 220, 280], xl: "kt", yl: ["braquage (°)", "rudder (°)"] }); const vm = 115 * sqrt(S.t / 100);
      return s + p.ax + p.f((v) => (v < 165 ? 30 : 30 * (165 / v) ** 2), "s0", { w: 3 }) + p.f((v) => (S.t / 100) * 30 * (115 / v) ** 2, "s1", { w: 3 }) + p.dot(S.v, min(44, need), 1) + p.v(vm, "s2 d", "VMCA", vm > 130 ? "e" : "") + X(p.X(248), p.Y(tab([[165, 30], [250, 13]], 200)) - 12, ["disponible", "available"], "e b h", 0.92) + X(p.X(248), p.Y(3), ["nécessaire", "required"], "e b c1 h", 0.92);
    },
    n: (S) => { const need = (S.t / 100) * 30 * (115 / S.v) ** 2, lim = S.v < 165 ? 30 : 30 * (165 / S.v) ** 2; return need <= lim ? ["Contrôlable : le braquage nécessaire décroît comme 1/V².", "Controllable: the rudder required falls as 1/V²."] : ["Sous la VMCA : palonnier en butée, l'avion part en lacet. Réduire la poussée du moteur vif ou piquer.", "Below VMCA: full rudder, the aircraft yaws. Reduce live engine thrust or lower the nose."]; },
    c: ["Au-dessus d'une vitesse donnée, le débattement est limité pour protéger la dérive. Le VMC augmente avec la poussée (air dense) et un centrage arrière. Valeurs illustratives.", "Above a given speed rudder travel is limited to protect the fin. VMC increases with thrust (dense air) and an aft CG. Illustrative values."],
  }],
  "agk/commandes/hypersustentateurs": [{
    t: ["Configurations et entraînement", "Configurations and drive"],
    s: { c: { l: ["Configuration", "Configuration"], o: [[0, "0"], [1, "1"], [2, "1+F"], [3, "2"], [4, "3"], [5, ["FULL", "FULL"]]], v: 3 }, b: { l: ["Arbre de transmission rompu", "Broken torque shaft"], b: true, v: false } },
    d: (S) => {
      const sl = [0, 16, 16, 20, 23, 27][S.c], fl = [0, 0, 10, 17, 26, 37][S.c]; const [x, y] = [150, 120];
      let s = `<g transform="translate(${x - sl * 1.1} ${y + sl * 0.7}) rotate(${-sl})">${P("M0 0Q4 -24 48 -34Q30 -18 28 6Q12 10 0 0Z", "t4 s4", 2.4)}</g>` + P(`M${x + 34} ${y + 8}Q${x + 34} ${y - 26} ${x + 66} ${y - 38}Q${x + 170} ${y - 60} ${x + 270} ${y - 30}V${y + 6}Q${x + 170} ${y + 22} ${x + 60} ${y + 18}Q${x + 40} ${y + 16} ${x + 34} ${y + 8}Z`, "skin", 2.4) + P(`M${x + 210} ${y - 47}L${x + 278} ${y - 28 + fl * 0.3}`, "s0", 4) + `<g transform="translate(${x + 274 + fl * 1.5} ${y - 14 + fl * 0.5}) rotate(${fl})">${P("M0 0Q6 -14 34 -12Q80 -6 112 6Q60 14 20 12Q4 10 0 0Z", "t1 s1", 2.4)}</g>` + X(x + 6, y - 60, [`becs ${sl}°`, `slats ${sl}°`], "m b c4") + X(x + 350, y - 40, [`volets ${fl}°`, `flaps ${fl}°`], "m b c1") + (S.c > 0 ? P(`M${x + 14} ${y + 44}Q${x + 22} ${y + 6} ${x + 40} ${y - 20}`, "s2", 2) : "");
      const yy = 300; const seg = (x0, x1, on) => L(x0, yy, x1, yy, on ? "s0" : "s1 d", 5); s += seg(60, 320, true) + seg(320, 450, true) + seg(450, 580, !S.b) + R(286, yy - 24, 68, 48, "t2 s2", 6, 2.2) + X(320, yy, "PCU", "m v b") + [110, 190, 250, 390, 450 + 60, 560].map((q) => R(q - 9, yy + 4, 18, 26, "t0 s0", 3, 1.8)).join("") + [60, 580].map((q) => R(q - 14, yy - 18, 28, 36, S.b ? "f1" : "fs s0", 4, 2) + X(q, yy - 28, "WTB", `m b ${S.b ? "c1" : "u"}`)).join("") + (S.b ? X(450, yy - 20, "✕", "m v c1 b", 1.6) : "") + X(320, yy + 60, ["transmission mécanique commune aux deux ailes", "mechanical transmission common to both wings"], "m u");
      return s;
    },
    r: (S) => [["CL max", nf([1.45, 2.0, 2.2, 2.35, 2.5, 2.65][S.c], 2)], [["Angle de décrochage", "Stall angle"], `${[14, 20, 18, 17.5, 17, 16][S.c]}°`.replace(".", tr([",", "."]))]],
    n: (S) => (S.b ? ["Asymétrie détectée : les freins de bout d'aile bloquent la transmission des deux côtés. Les volets restent où ils sont.", "Asymmetry detected: the wingtip brakes lock the transmission on both sides. The flaps stay where they are."] : null),
    c: ["Becs : l'angle de décrochage augmente. Volets : le CL max augmente, l'angle de décrochage diminue, la traînée augmente. Valeurs illustratives ; vitesses VFE affichées au PFD.", "Slats: the stall angle increases. Flaps: CL max increases, the stall angle decreases, drag rises. Illustrative values; VFE speeds shown on the PFD."],
  }],
  "agk/commandes/aerofreins": [{
    t: ["Une surface, trois fonctions", "One surface, three functions"],
    s: { b: { l: ["Aérofreins", "Speedbrakes"], min: 0, max: 100, step: 5, v: 50, u: "%" }, r: { l: ["Ordre de roulis (+ droite)", "Roll order (+ right)"], min: -100, max: 100, step: 5, v: 0, u: "%" }, g: { l: ["Au sol, spoilers armés", "On ground, spoilers armed"], b: true, v: false } },
    d: (S) => {
      const f = (sg) => { const d = (S.r / 100) * sg; return { sp: range(7, (i) => (S.g ? 50 : clamp((i >= 1 && i <= 5 ? S.b * 0.3 : 0) + (i >= 2 ? d * 30 : 0), 0, 50))), ai: S.g ? 25 : d * 25, ao: S.g ? 25 : d * 15, fl: S.g ? 37 : 0 }; }; const l = f(-1), r = f(1); const mean = (q) => q.sp.reduce((a, v) => a + v, 0) / 7;
      return planTop(l, r) + X(26, 60, ["gauche", "left"], "b") + X(26, 60 + fs(1.5), [`panneaux 3 à 6 : ${nf(l.sp[3])}°`, `panels 3 to 6: ${nf(l.sp[3])}°`]) + X(614, 60, ["droite", "right"], "e b") + X(614, 60 + fs(1.5), [`panneaux 3 à 6 : ${nf(r.sp[3])}°`, `panels 3 to 6: ${nf(r.sp[3])}°`], "e") + X(26, 400, ["portance perdue", "lift lost"], "u") + R(26, 408, 180, 14, "t0", 3) + R(26, 408, clamp((mean(l) + mean(r)) / 100, 0, 1) * 180, 14, "f1", 3);
    },
    n: (S) => (S.g ? ["Toucher détecté (amortisseurs, roues) : tous les panneaux s'ouvrent, la portance tombe, le poids passe sur les roues et les freins deviennent efficaces.", "Touchdown detected (struts, wheels): all panels extend, lift is dumped, weight goes onto the wheels and the brakes become effective."] : S.b && S.r ? ["Les ordres s'additionnent : le roulis est prioritaire, les panneaux de l'aile montante rentrent en partie.", "Orders add up: roll has priority, panels on the rising wing partly retract."] : ["En vol : sortie symétrique partielle pour freiner ou descendre. La vitesse de décrochage augmente.", "In flight: partial symmetrical extension to slow or descend. The stall speed increases."]),
    c: ["Panneaux 1 à 7 du fuselage vers le bout d'aile. Répartition et angles simplifiés.", "Panels 1 to 7 from fuselage to wingtip. Simplified allocation and angles."],
  }],

  "agk/hydraulique/architecture": [{
    t: ["Deux circuits, quatre pompes : essayer des pannes", "Two circuits, four pumps: try failures"],
    s: { a: { l: ["Moteur 1", "Engine 1"], b: true, v: true }, b: { l: ["Moteur 2", "Engine 2"], b: true, v: true }, y: { l: ["Fuite circuit jaune", "Yellow system leak"], b: true, v: false }, g: { l: ["Fuite circuit vert", "Green system leak"], b: true, v: false } }, an: true,
    d: (S) => {
      const gn = !S.g && (S.a || S.b), ye = !S.y && (S.a || S.b); const xs = [140, 260, 380, 500]; const col = (i) => (i % 2 ? 3 : 4), on = (i) => (i % 2 ? !S.y : !S.g) && (i < 2 ? S.a : S.b);
      let s = [[S.a, 200, 1], [S.b, 440, 2]].map(([o, x, n]) => R(x - 86, 16, 172, 34, o ? "t2 s2" : "fs sm", 8, 1.8) + X(x, 33, tr([`moteur ${n}`, `engine ${n}`]), `m v b ${o ? "" : "u"}`)).join("");
      s += xs.map((x, i) => L(x, 50, x, 78, on(i) ? "s0" : "sg", 3) + pump(x, 92, on(i), { c: col(i), label: "" }) + pipe([[x, 104], [x, i % 2 ? 190 : 154]], { on: on(i), c: col(i) })).join("") + pipe([[140, 154], [60, 154], [60, 262]], { on: gn, c: 4 }) + PL([[140, 154], [380, 154]], gn ? "s4" : "sg", 5) + PL([[260, 190], [500, 190]], ye ? "s3" : "sg", 5) + pipe([[500, 190], [590, 190], [590, 262]], { on: ye, c: 3 });
      s += X(26, 146, ["vert", "green"], `b ${gn ? "c4" : "u"} h`) + X(614, 182, ["jaune", "yellow"], `e b ${ye ? "c3" : "u"} h`);
      const u = [[["ailerons externes, spoilers 3 4 6", "outboard ailerons, spoilers 3 4 6"], gn], [["profondeur gauche", "left elevator"], gn], [["volets, train, freins", "flaps, gear, brakes"], gn], [["ailerons, spoilers 1 2 5 7", "ailerons, spoilers 1 2 5 7"], ye], [["profondeur droite", "right elevator"], ye], [["becs, orientation, freins", "slats, steering, brakes"], ye]];
      s += u.map(([t, o], i) => { const L0 = i < 3, x = L0 ? 24 : 330, y = 262 + (i % 3) * 38; return R(x, y, 286, 32, o ? `t${L0 ? 4 : 3} s${L0 ? 4 : 3}` : "fs sm", 5, 1.4) + X(x + 143, y + 16, t, `m v ${o ? "b" : "u"}`, 0.92); }).join("") + R(24, 386, 592, 32, "t2 s2", 5, 1.6) + X(320, 402, ["réseau électrique 2E : actionneurs EHA et EBHA", "2E electrical network: EHA and EBHA actuators"], "m v b");
      return s;
    },
    n: (S) => { const gn = !S.g && (S.a || S.b), ye = !S.y && (S.a || S.b); return gn && ye ? (S.a && S.b ? ["Chaque moteur entraîne une pompe verte et une pompe jaune.", "Each engine drives one green and one yellow pump."] : ["Un moteur arrêté : les deux circuits restent sous pression.", "One engine out: both systems stay pressurised."]) : gn || ye ? ["Un circuit perdu : l'autre circuit et les actionneurs électriques couvrent toutes les gouvernes essentielles.", "One system lost: the other and the electric actuators cover all essential surfaces."] : ["Aucune pression : les actionneurs EHA et EBHA, alimentés électriquement, gardent le contrôle de l'avion.", "No pressure: EHA and EBHA actuators, electrically powered, keep the aircraft under control."]; },
    c: ["5 000 psi (345 bar), sans échange de fluide entre circuits. Répartition simplifiée des consommateurs.", "5,000 psi (345 bar), with no fluid exchange between systems. Simplified user allocation."],
  }],
  "agk/hydraulique/composants": [{
    t: ["La pompe à plateau inclinable", "The swash-plate pump"],
    s: { q: { l: ["Demande de débit", "Flow demand"], min: 0, max: 100, step: 5, v: 60, u: "%" }, p: { l: ["Régulateur bloqué plein débit", "Compensator stuck at full flow"], b: true, v: false } }, an: true,
    d: (S) => {
      const dem = S.p ? 100 : S.q; const a = (dem / 100) * 17 + (dem ? 1 : 0.6); const w = S.T * 2.4; const [cx, cy] = [330, 210]; const yo = (i) => cos(w + (i * 2 * PI) / 7) * 78;
      let s = R(40, cy - 8, 180, 16, "fm") + R(60, cy - 40, 24, 80, "t0 s0", 4, 2) + `<g transform="translate(200 ${cy}) rotate(${a})">${R(-9, -112, 18, 224, "f3", 5)}</g>` + R(cx - 60, cy - 108, 180, 216, "t0 s0", 8, 2.4);
      s += range(7, (i) => i).sort((p, q) => sin(w + (p * 2 * PI) / 7) - sin(w + (q * 2 * PI) / 7)).map((i) => { const y = cy + yo(i), front = sin(w + (i * 2 * PI) / 7); if (front < -0.5) return ""; const xs = 200 + 9 - tan(a * rad) * yo(i) * -1 * -1, x = xs + 8; const pres = -sin(w + (i * 2 * PI) / 7 + PI / 2) * 0 + (sin(w + (i * 2 * PI) / 7) > 0 ? 1 : 0); void pres; return R(cx - 58, y - 11, 174, 22, "t2", 3) + R(x, y - 9, 126, 18, "skin", 4, 1.8) + C(x, y, 10, "f0"); }).join("");
      const on = dem > 2; s += pipe([[cx + 120, cy + 70], [560, cy + 70], [560, 400]], { c: 2, on, rev: true, w: 9 }) + pipe([[cx + 120, cy - 70], [560, cy - 70], [560, 40]], { c: 1, on, w: 9 }) + X(576, 60, ["pression", "pressure"], "e b c1 h").replace('x="576"', 'x="545"') + X(545, 392, ["aspiration", "suction"], "e b c2 h") + X(200, 70, ["plateau", "swash plate"], "m b c3 h") + X(130, 262, ["arbre", "drive shaft"], "m b") + X(330, 344, ["barillet et pistons", "cylinder block and pistons"], "m b h");
      return s;
    },
    r: (S) => { const d = S.p ? 100 : S.q; const p = S.p ? min(6100, 5000 + (100 - S.q) * 18) : 5000; return [[["Débit fourni", "Delivered flow"], `${d} %`], [["Pression", "Pressure"], `${nf(p)} psi`, p > 5400 ? "no" : "ok"], [["Clapet de décharge", "Relief valve"], p > 5800 ? ["ouvert", "open"] : ["fermé", "closed"], p > 5800 ? "wa" : ""]]; },
    c: ["La course des pistons suit l'inclinaison du plateau. À la pression nominale, le régulateur redresse le plateau : débit presque nul, pression maintenue. Le retour de carter révèle l'usure (température, limaille).", "Piston stroke follows the plate tilt. At nominal pressure the compensator straightens the plate: almost no flow, pressure maintained. Case drain reveals wear (temperature, debris)."],
  }, {
    t: ["Pascal : petite pression, grande force", "Pascal: small area, large force"],
    s: { p: { l: ["Pression", "Pressure"], min: 500, max: 5000, step: 100, v: 5000, u: "psi" }, d: { l: ["Diamètre du vérin", "Actuator bore"], min: 30, max: 150, step: 5, v: 80, u: "mm" } },
    d: (S) => { const F = S.p * 6894.76 * PI * (S.d / 2000) ** 2; const h = S.d * 1.2; const x = 300; return R(100, 220 - h / 2 - 10, 330, h + 20, "f0", 6) + R(110, 220 - h / 2, 310, h, "fs") + R(110, 220 - h / 2, x - 110, h, "t1") + R(x, 220 - h / 2, 22, h, "f0") + R(x + 22, 212, 220, 16, "fm") + range(5, (i) => A(200, 220 - h * 0.4 + i * h * 0.2, x - 4, 220 - h * 0.4 + i * h * 0.2, 1, 2.4)).join("") + pipe([[140, 60], [140, 220 - h / 2 - 8]], { c: 1, w: 9 }) + X(156, 80, `${nf(S.p)} psi = ${nf(S.p * 0.0689476)} bar`, "b c1") + X(560, 190, `${nf(F / 1000)} kN`, "m b c1", 1.7) + X(560, 262, [`${nf(F / 9810, 1)} t soulevées`, `lifts ${nf(F / 9810, 1)} t`], "m b") + X(265, 390, "F = p × S", "m b", 1.4); },
    c: ["Pour la même force, 5 000 psi au lieu de 3 000 réduisent la surface du vérin de 40 %.", "For the same force, 5,000 psi instead of 3,000 cuts the actuator area by 40%."],
  }],

  "agk/train/architecture": [{
    t: ["L'amortisseur oléopneumatique", "The oleo-pneumatic shock absorber"],
    s: { v: { l: ["Vitesse verticale au toucher", "Vertical speed at touchdown"], min: 60, max: 600, step: 20, v: 180, u: "ft/min" }, d: { l: ["Huile présente", "Oil present"], b: true, v: true } }, an: true,
    d: (S) => {
      const T = S.T % 6, t = T - 0.8; const v0 = S.v / 600; const w = 5.6, z = S.d ? 0.62 : 0.05; const st = 0.4; const wd = w * sqrt(1 - z * z);
      const x = t < 0 ? 0 : clamp(st * (1 - Math.exp(-z * w * t) * cos(wd * t)) + (v0 * 0.9 * Math.exp(-z * w * t) * sin(wd * t)), 0, 1); const wy = 366, r = 34; const h = t < 0 ? -t * 90 * v0 : max(0, 0);
      const top = wy - r - 250 + x * 96 - h * 1; const bot = wy - h; const [cx] = [190];
      let s = ground(400) + C(cx, bot, r, "f0") + C(cx, bot, 15, "skin") + R(cx - 13, top + 100 + (0), 26, bot - top - 106, "skin", 3, 2) + P(`M${cx - 32} ${top}V${top + 176}H${cx - 14}V${top + 160}H${cx - 22}V${top + 10}H${cx + 22}V${top + 160}H${cx + 14}V${top + 176}H${cx + 32}V${top}Z`, "f0") + R(cx - 22, top + 10, 44, 44 * (1 - x * 0.62) + 10, "t4") + X(cx + 44, top + 34, ["azote", "nitrogen"], "b c4 h") + R(cx - 22, top + 20 + 44 * (1 - x * 0.62), 44, 46 + 44 * x * 0.62, S.d ? "f3" : "t0") + R(cx - 22, top + 92, 16, 8, "f0") + R(cx + 6, top + 92, 16, 8, "f0") + X(cx + 44, top + 98, ["orifice", "orifice"], "b c3 h") + L(cx - 32, top + 150, cx - 78, top + 60, "s0", 5);
      s += lamp(cx + 60, bot - 30, x > 0.04, 1, x > 0.04 ? ["sol", "ground"] : ["vol", "air"]);
      const p = plot({ x: [0, 5], y: [0, 1.1], xt: 1, box: [360, 50, 260, 250], xl: ["temps (s)", "time (s)"], yl: ["enfoncement", "compression"] }); const f = (q) => { return q < 0 ? 0 : clamp(st * (1 - Math.exp(-z * w * q) * cos(wd * q)) + (v0 * 0.9 * Math.exp(-z * w * q) * sin(wd * q)), 0, 1); };
      return s + p.ax + p.f(f, "s2", { n: 200, w: 2.4 }) + (t > 0 && t < 5 ? p.dot(t, x, 1) : "") + X(490, 382, S.d ? ["amorti en une oscillation", "damped within one oscillation"] : ["l'avion rebondit", "the aircraft bounces"], `m b ${S.d ? "c4" : "c1"}`, 1.1);
    },
    c: ["L'azote fait ressort ; l'huile, laminée par l'orifice, dissipe l'énergie en chaleur. L'enfoncement donne le signal air/sol aux spoilers, aux inverseurs et à la pressurisation. Limite de certification : 10 ft/s (600 ft/min) à la masse maximale d'atterrissage.", "Nitrogen acts as the spring; oil forced through the orifice dissipates energy as heat. Compression gives the air/ground signal to spoilers, reversers and pressurisation. Certification limit: 10 ft/s (600 ft/min) at maximum landing mass."],
  }, {
    t: ["Sortie du train : normale et par gravité", "Gear extension: normal and by gravity"],
    i: [[["Portes ouvertes", "Doors open"], ["Voyant rouge : en transit. Pression sur les vérins de porte.", "Red light: in transit. Pressure to the door actuators."]], [["Déverrouillage", "Uplock released"], ["Le crochet de verrouillage haut libère le train.", "The uplock hook releases the gear."]], [["Descente", "Extension"], ["Vérin et poids ; un étranglement freine la chute.", "Actuator and weight; a restrictor slows the fall."]], [["Verrouillage bas", "Downlock"], ["Les contrefiches s'alignent, les ressorts bloquent. Trois vertes.", "The side stays go over-centre, springs lock them. Three greens."]], [["Portes fermées", "Doors closed"], ["Sauf après une sortie par gravité : elles restent ouvertes.", "Except after gravity extension: they stay open."]]], st: true,
    d: (S) => { const k = S.k; const a = [88, 86, 40, 0, 0][k], dr = [84, 84, 84, 84, 4][k]; const [x, y] = [250, 110]; return R(40, 60, 560, 50, "skin", 8, 2.4) + `<g transform="translate(180 110) rotate(${dr})">${R(0, -3, 116, 6, "f3", 2)}</g>`.replace("translate(180 110)", "translate(130 110)") + `<g transform="translate(${x + 130} ${y}) rotate(${a})">${R(-8, 0, 16, 176, "skin", 4, 2.4)}${C(0, 190, 34, "f0")}${C(0, 190, 14, "skin")}</g>` + (k >= 2 ? L(x + 40, y, x + 130 - sin(a * rad) * 90, y + cos(a * rad) * 90, "s4", 5) : "") + [0, 1, 2].map((i) => R(470 + i * 46, 330, 38, 38, k >= 3 ? "f4" : k === 0 || k < 3 ? "f1" : "fs", 6) + X(489 + i * 46, 349, k >= 3 ? "▼" : "–", "m v w b")).join("") + X(535, 396, k >= 3 ? ["bas et verrouillé", "down and locked"] : ["en transit", "in transit"], `m b ${k >= 3 ? "c4" : "c1"}`); },
    c: ["Secours : les verrous sont relâchés, le train tombe par son poids et le vent relatif. Aucune pression nécessaire, rentrée impossible ensuite. Limites : VLO pour manœuvrer, VLE train sorti.", "Alternate: the uplocks are released, the gear falls by its own weight and airflow. No pressure needed, it cannot be retracted afterwards. Limits: VLO to operate, VLE with gear extended."],
  }],
  "agk/train/freinage": [{
    t: ["Glissement, adhérence et antiskid", "Slip, grip and anti-skid"],
    s: { p: { l: ["Pression demandée", "Demanded pressure"], min: 0, max: 100, step: 5, v: 70, u: "%" }, a: { l: ["Antiskid", "Anti-skid"], b: true, v: true }, w: { l: ["Piste mouillée", "Wet runway"], b: true, v: false } }, an: true,
    step: (S, dt) => { const mx = S.w ? 0.45 : 0.85; const mu = (s) => mx * (s < 0.12 ? s / 0.12 : 1 - (s - 0.12) * 0.5); S.sl ??= 0; S.b ??= 0; let tg = S.p / 100; if (S.a && S.sl > 0.15) tg = min(tg, S.b * 0.4); S.b += (tg - S.b) * min(1, dt * (tg < S.b ? 16 : 3)); const need = S.b * 0.95; if (need > mu(S.sl)) S.sl = min(1, S.sl + dt * (need - mu(S.sl)) * 5); else S.sl = max(need < mx ? (need / mx) * 0.12 : 0, S.sl - dt * 1.6); },
    d: (S) => {
      const sl = S.sl ?? 0, mx = S.w ? 0.45 : 0.85; const mu = (s) => mx * (s < 0.12 ? s / 0.12 : 1 - (s - 0.12) * 0.5); const [cx, cy] = [160, 240]; S.an = (S.an ?? 0) + (1 - sl) * 9;
      const p = plot({ x: [0, 100], y: [0, 1], xt: 20, yt: 0.2, box: [370, 40, 250, 260], xl: ["glissement (%)", "slip (%)"], yl: ["adhérence", "friction"], yf: (v) => nf(v, 1) });
      return R(20, 340, 300, 30, "asphalt") + range(6, (i) => R(20 + ((i * 60 - S.T * 260) % 300 + 300) % 300, 352, 24, 4, "fw")).join("") + C(cx, cy, 100, "f0") + C(cx, cy, 62, "skin", 2) + range(6, (i) => L(cx, cy, ...pol(cx, cy, 56, i * 60 + S.an), "sm", 4)).join("") + C(cx, cy, 34, `f${(S.b ?? 0) > 0.6 ? 1 : 3}`) + C(cx, cy, 14, "skin") + (sl > 0.5 ? range(5, (i) => C(cx - 60 - ((S.T * 90 + i * 22) % 90), 330 - ((i * 13) % 20), 6 + i, "cloud", 1)).join("") : "") + p.ax + p.band(8, 16, "t4") + p.f((q) => mu(q / 100), "s0", { w: 3 }) + p.dot(sl * 100, mu(sl), 1, `${nf(sl * 100)} %`, sl > 0.6 ? "e" : "") + X(495, 372, ["pression au frein", "brake pressure"], "m u") + R(370, 382, 250, 18, "t0", 4) + R(370, 382, 250 * clamp(S.b ?? 0, 0, 1), 18, "f1", 4) + X(160, 400, sl > 0.9 ? ["roue bloquée : pneu en danger", "wheel locked: tyre at risk"] : S.a ? ["l'antiskid module", "anti-skid modulates"] : "", `m b ${sl > 0.9 ? "c1" : "c4"}`);
    },
    c: ["Le meilleur freinage se situe vers 10 à 15 % de glissement. Roue bloquée : adhérence réduite, plus de contrôle latéral, éclatement. Freins carbone : fusibles thermiques, ventilation avant de repartir.", "Best braking is around 10 to 15% slip. Locked wheel: less grip, no lateral control, tyre burst. Carbon brakes: fuse plugs, cooling before the next departure."],
  }],
  "agk/train/orientation": [{
    t: ["Tourner au sol", "Turning on the ground"],
    s: { a: { l: ["Volant d'orientation", "Steering tiller"], min: -75, max: 75, step: 1, v: 45, u: "°" }, v: { l: ["Vitesse", "Speed"], min: 0, max: 150, step: 2, v: 8, u: "kt" } },
    d: (S) => {
      const lim = S.v < 20 ? 75 : S.v > 100 ? 0 : 75 * (1 - (S.v - 20) / 80); const d = clamp(S.a, -lim, lim); const wb = 150, k = 28.7 / wb; const [mx, my] = [320, 300]; const R0 = abs(d) > 1.5 ? wb / tan(d * rad) : 0;
      const na = -atan2(R0, wb) / rad, sg = R0 > 0 ? 1 : -1; const q = R0 && abs(R0) < 1400;
      let s = `<clipPath id="steer"><rect width="640" height="440"/></clipPath>` + R(0, 0, 640, 440, "t0") + (q ? `<g clip-path="url(#steer)">` + arc(mx + R0, my, Math.hypot(R0, wb), sg > 0 ? na : na - 100, sg > 0 ? na + 100 : na, "s1 d", 2.2) + arc(mx + R0, my, abs(R0), sg > 0 ? -90 : -10, sg > 0 ? 10 : 90, "s3 d", 2.2) + L(mx, my, mx + R0, my, "sm d", 1.6) + L(mx, my - wb, mx + R0, my, "sm d", 1.6) + C(mx + R0, my, 5, "f0") + "</g>" : "") + planeTop(mx, my - 52, 330, 0) + R(mx - 32, my - 10, 9, 20, "f0", 2) + R(mx + 23, my - 10, 9, 20, "f0", 2) + `<g transform="translate(${mx} ${my - wb}) rotate(${d})">${R(-7, -10, 5, 20, "f1", 1)}${R(2, -10, 5, 20, "f1", 1)}</g>`;
      return s + X(18, 30, [`roue avant : ${nf(d)}°`, `nosewheel: ${nf(d)}°`], "b c1 h", 1.15) + (R0 ? X(18, 30 + fs(1.8), [`rayon de la roue avant : ${nf(Math.hypot(R0, wb) * k)} m`, `nosewheel radius: ${nf(Math.hypot(R0, wb) * k)} m`], "h") : "");
    },
    n: (S) => (S.v > 100 ? ["Grande vitesse : l'orientation par le volant est annulée, la gouverne de direction agit ; palonnier environ 6° en roulage.", "High speed: tiller steering is faded out, the rudder takes over; pedals about 6° at low speed."] : ["Le train principal coupe le virage : garder le nez au-delà de l'axe dans les virages serrés.", "The main gear cuts the corner: take the nose beyond the centreline in tight turns."]),
    c: ["Empattement 28,7 m. Une goupille de by-pass isole l'orientation pour le tractage ; un amortisseur évite le shimmy ; des cames recentrent la roue avant la rentrée.", "Wheelbase 28.7 m. A bypass pin isolates steering for towing; a damper prevents shimmy; cams recentre the wheel before retraction."],
  }],

  "agk/carburant/reservoirs": [{
    t: ["Dans quel ordre les réservoirs se vident", "In which order the tanks empty"],
    s: { f: { l: ["Carburant à bord", "Fuel on board"], min: 2, max: 110, step: 1, v: 80, u: "t" }, t: { l: ["Température du carburant", "Fuel temperature"], min: -50, max: 30, step: 1, v: -18, u: "°C" } },
    d: (S) => {
      const wg = min(48, S.f), ct = max(0, S.f - 48); const kw = wg / 48, kc = ct / 62;
      const w = (sg) => { const q = [[42, 170], [262, 262], [280, 290], [42, 262]], m = (x, y) => [320 + sg * x, y]; const id = `ft${sg}`; return `<clipPath id="${id}"><path d="M${q.map((p) => m(...p).join(" ")).join("L")}Z"/></clipPath><g clip-path="url(#${id})">${R(sg > 0 ? 362 : 320 - 42 - 240 * kw, 160, 240 * kw, 140, "f3")}</g>` + PG(q.map((p) => m(...p)), "s0", 2.4) + PG([m(266, 266), m(300, 282), m(300, 296), m(284, 292)], "t0 s0", 1.6); };
      return P("M286 60Q320 8 354 60V390L320 426L286 390Z", "skin", 2) + PG([[354, 150], [620, 268], [628, 300], [610, 304], [354, 274]], "skin", 1.6) + PG([[286, 150], [20, 268], [12, 300], [30, 304], [286, 274]], "skin", 1.6) + w(1) + w(-1) + R(282, 170, 76, 92, "fs") + R(282, 170 + 92 * (1 - kc), 76, 92 * kc, "f3") + R(282, 170, 76, 92, "s0", 0, 2.4) + X(320, 216, `${nf(ct)} t`, "m v b h", 1.1) + X(170, 250, `${nf(wg / 2)} t`, "m v b h", 1.1) + X(470, 250, `${nf(wg / 2)} t`, "m v b h", 1.1) + X(610, 340, ["mise à l'air libre", "vent surge tank"], "e u") + A(590, 324, 604, 300, 0, 1.8);
    },
    n: (S) => (S.t < -44 ? ["Proche du point de congélation (−47 °C) : accélérer, descendre ou changer de route pour réchauffer.", "Close to the freezing point (−47 °C): accelerate, descend or reroute to warm the fuel."] : S.f > 48 ? ["Le réservoir central se vide d'abord : les ailes restent lourdes et la flexion est réduite.", "The centre tank empties first: the wings stay heavy and bending is relieved."] : ["Réservoir central vide : chaque aile alimente son moteur.", "Centre tank empty: each wing feeds its own engine."]),
    c: ["Capacité A350-900 : environ 141 000 L, 110 t. Répartition entre réservoirs illustrative. Inertage : air appauvri en oxygène dans le volume libre.", "A350-900 capacity: about 141,000 L, 110 t. Illustrative split between tanks. Inerting: oxygen-depleted air in the ullage."],
  }],
  "agk/carburant/alimentation": [{
    t: ["Alimenter deux moteurs : pannes et intercommunication", "Feeding two engines: failures and crossfeed"],
    s: { p: { l: ["Pompes gauches", "Left pumps"], b: true, v: true }, q: { l: ["Pompes droites", "Right pumps"], b: true, v: true }, x: { l: ["Intercommunication", "Crossfeed"], b: true, v: false }, f: { l: ["Poussoir FEU moteur 1", "ENG 1 FIRE pushbutton"], b: true, v: false }, h: { l: ["Altitude", "Altitude"], min: 0, max: 40000, step: 1000, v: 35000, u: "ft" } }, an: true,
    d: (S) => {
      const suc = S.h < 25000; const pl = S.p || (S.x && S.q), pr = S.q || (S.x && S.p); const fl = !S.f && (pl || suc), fr = pr || suc; const cx = S.x && S.p !== S.q;
      let s = tank(40, 300, 220, 104, 0.62, { label: "" }) + tank(380, 300, 220, 104, 0.62, { label: "" }) + X(150, 386, ["réservoir gauche", "left tank"], "m b") + X(490, 386, ["réservoir droit", "right tank"], "m b") + [[120, S.p], [180, S.p], [460, S.q], [520, S.q]].map(([x, o]) => pump(x, 352, o, { c: 3 }) + pipe([[x, 340], [x, 270]], { on: o, c: 3 })).join("") + pipe([[120, 270], [150, 270]], { on: S.p, c: 3 }) + pipe([[180, 270], [150, 270], [150, 210]], { on: S.p || (cx && S.q) || (suc && !S.f), c: 3 }) + pipe([[460, 270], [490, 270]], { on: S.q, c: 3 }) + pipe([[520, 270], [490, 270], [490, 210]], { on: S.q || cx || suc, c: 3 }) + pipe(S.p ? [[150, 236], [490, 236]] : [[490, 236], [150, 236]], { on: cx, c: 3 }) + valve(320, 236, S.x, { c: 3, label: ["intercom", "crossfeed"] });
      s += pipe([[150, 210], [150, 96]], { on: fl, c: 3 }) + pipe([[490, 210], [490, 96]], { on: fr, c: 3 }) + valve(150, 176, !S.f, { c: 3, vert: true }) + valve(490, 176, true, { c: 3, vert: true }) + X(166, 176, ["robinet BP", "LP valve"], "v h") + X(506, 176, ["robinet BP", "LP valve"], "v h") + [[150, fl, 1], [490, fr, 2]].map(([x, o, n]) => R(x - 84, 34, 168, 62, o ? "t4 s4" : "t1 s1", 14, 2.4) + X(x, 58, tr([`moteur ${n}`, `engine ${n}`]), "m b") + X(x, 82, o ? ["alimenté", "running"] : ["arrêté", "out"], `m b ${o ? "c4" : "c1"}`)).join(""); return s;
    },
    n: (S) => { const suc = S.h < 25000; return S.f ? ["Poussoir FEU : le robinet BP se ferme au longeron. Le moteur 1 n'est plus alimenté.", "FIRE pushbutton: the LP valve closes at the spar. Engine 1 is no longer fed."] : (!S.p || !S.q) && !S.x ? (suc ? ["Pompes d'un côté perdues : l'aspiration par gravité suffit à cette altitude.", "Pumps lost on one side: suction feed is sufficient at this altitude."] : ["Pompes perdues à haute altitude : cavitation, extinction possible. Descendre ou ouvrir l'intercommunication.", "Pumps lost at high altitude: cavitation, possible flame-out. Descend or open the crossfeed."]) : S.x ? ["Intercommunication ouverte : une seule aile peut alimenter les deux moteurs. Jamais avant d'avoir écarté une fuite.", "Crossfeed open: one wing can feed both engines. Never before a leak has been ruled out."] : ["Chaque aile alimente son moteur avec deux pompes sur des sources électriques différentes.", "Each wing feeds its engine with two pumps on different electrical sources."]; },
    c: ["Plafond d'aspiration pris à 25 000 ft pour l'exemple.", "Suction feed ceiling taken as 25,000 ft for the example."],
  }],
  "agk/carburant/ravitaillement": [{
    t: ["Avitailler : masse commandée, volume livré", "Refuelling: mass ordered, volume delivered"],
    s: { m: { l: ["Quantité demandée", "Requested quantity"], min: 10, max: 110, step: 1, v: 60, u: "t" }, i: { l: ["Reste à bord", "Remaining on board"], min: 2, max: 20, step: 1, v: 8, u: "t" }, d: { l: ["Densité", "Density"], min: 0.77, max: 0.84, step: 0.005, v: 0.8 }, t: { l: ["Avancement", "Progress"], min: 0, max: 100, step: 1, v: 50, u: "%" } }, an: true,
    d: (S) => {
      const add = max(0, S.m - S.i), now = S.i + (add * S.t) / 100, on = S.t < 100 && add > 0; const wg = min(48, now), ct = max(0, now - 48);
      return ground(392) + P("M20 392V330H70L96 350V392Z", "t0 s0", 2.2) + R(96, 300, 150, 82, "t3 s3", 14, 2.4) + C(56, 388, 14, "f0") + C(130, 388, 14, "f0") + C(214, 388, 14, "f0") + pipe([[246, 350], [300, 350], [300, 262]], { on, c: 3, w: 9 }) + X(170, 341, "JET A-1", "m v b") + P("M200 366Q240 410 300 380L340 270", "s4 d", 2) + X(262, 414, ["liaison équipotentielle", "bonding cable"], "m c4 b h") + R(280, 236, 40, 26, "f0", 4) + PL([[300, 236], [300, 210], [440, 210]], on ? "s3" : "sg", 7) + tank(350, 60, 250, 60, wg / 48, { label: ["ailes", "wings"] }) + tank(420, 132, 180, 60, ct / 62, { label: ["central", "centre"] }) + valve(386, 210, on && wg < 48, { c: 3 }) + valve(424, 210, on && ct > 0, { c: 3 }) + PL([[386, 201], [386, 120]], on && wg < 48 ? "s3" : "sg", 5) + PL([[433, 210], [510, 210], [510, 192]], on && ct > 0 ? "s3" : "sg", 5) + stack(24, 60, [[["à livrer", "to deliver"], "u"], [`${nf(add)} t = ${nf((add * 1000) / S.d)} L`, "b c1", 1.4], [["à bord", "on board"], "u"], [`${nf(now, 1)} t`, "b", 1.4]], 300);
    },
    r: (S) => { const a = max(0, S.m - S.i); return [[["Contrôle", "Check"], `${S.i} + ${nf((a * 1000) / S.d)} × ${nf(S.d, 3)} = ${nf(S.i + a)} t`], [["Erreur si densité 0,80 supposée", "Error if 0.80 density assumed"], `${nf((a / S.d) * 0.8 - a, 1)} t`, abs((a / S.d) * 0.8 - a) > 1 ? "wa" : "ok"]]; },
    c: ["Pression de livraison : 50 psi au plus. Ailes d'abord, central ensuite. À éviter : orage proche, radar météo en marche. Passagers à bord : personnel prêt à évacuer.", "Delivery pressure: 50 psi at most. Wings first, then centre. Avoid: nearby thunderstorm, weather radar on. Passengers on board: staff ready to evacuate."],
  }],

  "agk/electricite/generation": [{
    t: ["Fréquence d'un alternateur", "Alternator frequency"],
    s: { n: { l: ["Régime de l'alternateur", "Generator speed"], min: 6000, max: 16000, step: 200, v: 12000, u: tr(["tr/min", "rpm"]) }, p: { l: ["Paires de pôles", "Pole pairs"], min: 1, max: 4, step: 1, v: 2 }, i: { l: ["Entraînement à vitesse constante (IDG)", "Constant speed drive (IDG)"], b: true, v: false } }, an: true,
    d: (S) => {
      const N0 = S.i ? 24000 / S.p : S.n; const f = (S.p * N0) / 60; const a = S.T * N0 * 0.012; const [cx, cy] = [150, 210];
      let s = C(cx, cy, 116, "t0 s0", 2.4) + C(cx, cy, 84, "fs s0", 1.8) + range(3, (i) => { const [x, y] = pol(cx, cy, 100, i * 120); return R(x - 16, y - 12, 32, 24, `f${[1, 2, 4][i]}`, 4) + X(x, y, i + 1, "m v w b"); }).join("") + `<g transform="rotate(${a} ${cx} ${cy})">${range(S.p * 2, (i) => at(...pol(cx, cy, 46, (i * 180) / S.p), P("M-15 28V-24Q0 -34 15 -24V28Z", i % 2 ? "t2 s2" : "t1 s1", 2) + X(0, 4, i % 2 ? "S" : "N", "m v b"), (i * 180) / S.p)).join("")}${C(cx, cy, 14, "f0")}</g>`;
      const p = plot({ x: [0, 5], y: [-1.3, 1.3], xt: 1, yt: 0, box: [320, 40, 300, 280], xl: ["temps (ms)", "time (ms)"], yl: ["tension", "voltage"] }); const w = (k) => (t) => sin(2 * PI * f * t * 1e-3 - (k * 2 * PI) / 3 + S.T * 2);
      return s + p.ax + p.hl(0, "sm") + p.f(w(0), "s1", { n: 260 }) + p.f(w(1), "s2", { n: 260 }) + p.f(w(2), "s4", { n: 260 }) + X(470, 416, `f = p × N / 60 = ${nf(f)} Hz`, "m b c1", 1.3);
    },
    n: (S) => (S.i ? ["IDG : un variateur hydromécanique tient la vitesse, donc 400 Hz quel que soit le régime du moteur.", "IDG: a hydromechanical drive holds the speed, hence 400 Hz whatever the engine speed."] : ["VFG (A350) : entraînement direct, fréquence variable de 360 à 800 Hz environ. Chaque alternateur alimente ses barres, jamais couplés.", "VFG (A350): direct drive, variable frequency about 360 to 800 Hz. Each generator feeds its own buses, never paralleled."]),
    c: ["Trois phases décalées de 120°. La GCU règle la tension par l'excitation. Couplage : même tension, même fréquence, mêmes phases. Déconnexion en vol définitive.", "Three phases 120° apart. The GCU regulates voltage through excitation. Paralleling: same voltage, frequency and phase. Disconnection in flight is permanent."],
  }],
  "agk/electricite/distribution": [{
    t: ["Reconfigurer le réseau", "Reconfiguring the network"],
    s: { a: { l: "GEN 1A", b: true, v: true }, b: { l: "GEN 1B", b: true, v: true }, c: { l: "GEN 2A", b: true, v: true }, d: { l: "GEN 2B", b: true, v: true }, p: { l: ["APU", "APU"], b: true, v: false } }, an: true,
    d: (S) => {
      const gn = [S.a, S.b, S.c, S.d], n = gn.filter(Boolean).length + (S.p ? 1 : 0), any = n > 0; const xs = [90, 230, 410, 550]; const fd = gn.map((o, i) => (o ? i : S.p ? 4 : any ? gn.indexOf(true) : -1));
      let s = xs.map((x, i) => C(x, 46, 24, gn[i] ? "t4 s4" : "fs sm", 2.4) + X(x, 46, ["1A", "1B", "2A", "2B"][i], `m v b ${gn[i] ? "" : "u"}`) + pipe([[x, 70], [x, 118]], { on: gn[i], c: 4 }) + R(x - 62, 118, 124, 28, fd[i] >= 0 ? "t4 s4" : "fs sm", 4, 2) + X(x, 132, `AC ${["1A", "1B", "2A", "2B"][i]}`, "m v b")).join("") + C(320, 46, 24, S.p ? "t3 s3" : "fs sm", 2.4) + X(320, 46, "APU", "m v b", 0.86) + PL([[90, 160], [550, 160]], any && n < 4 ? "s3" : "sg", 4) + xs.map((x, i) => L(x, 146, x, 160, !gn[i] && any ? "s3" : "sg", 4)).join("") + (S.p ? PL([[320, 70], [320, 160]], "s3", 4) : "");
      const dc = any; s += [[90, "TRU 1"], [230, "TRU E1"], [410, "TRU E2"], [550, "TRU 2"]].map(([x, l], i) => pipe([[x, 160], [x, 200]], { on: any, c: 4, w: 4 }) + node(x, 218, 96, 32, l, { on: any, c: 2 }) + pipe([[x, 234], [x, 272]], { on: any, c: 2, w: 4 }) + R(x - 62, 272, 124, 28, any ? "t2 s2" : i === 1 || i === 2 ? "t3 s3" : "fs sm", 4, 2) + X(x, 286, [["DC 1"], ["DC ESS 1"], ["DC ESS 2"], ["DC 2"]][i][0], "m v b")).join("");
      s += [[230, "BAT E1"], [410, "BAT E2"]].map(([x, l]) => pipe([[x, 356], [x, 300]], { on: !any, c: 3, w: 4 }) + node(x, 374, 100, 34, l, { c: 3 })).join("") + R(30, 398 - 4, 130, 32, any && n >= 3 ? "t4 s4" : "t1 s1", 5, 1.8) + X(95, 410, any && n >= 3 ? ["offices : oui", "galleys: on"] : ["offices : délestés", "galleys: shed"], "m v b", 0.9); void dc; return s;
    },
    n: (S) => { const n = [S.a, S.b, S.c, S.d, S.p].filter(Boolean).length; return n === 0 ? ["Plus de source alternative : les batteries tiennent les barres essentielles, la RAT se déploie.", "No AC source: batteries hold the essential buses, the RAT deploys."] : n < 3 ? ["Transfert automatique vers les sources restantes et délestage des charges non essentielles (offices).", "Automatic transfer to the remaining sources and shedding of non-essential loads (galleys)."] : ["Chaque alternateur alimente sa barre ; une barre sans source est reprise par une autre, jamais couplée.", "Each generator feeds its bus; a bus without a source is taken over by another, never paralleled."]; },
    c: ["Réseau 230 V à fréquence variable, 28 V continu par les TRU. Schéma simplifié. Disjoncteur sauté : un seul réarmement, si une procédure le permet ; jamais sur un circuit carburant.", "230 V variable-frequency network, 28 V DC through the TRUs. Simplified diagram. Tripped breaker: one reset only, if a procedure allows; never on a fuel circuit."],
  }],
  "agk/electricite/secours": [{
    t: ["Perte totale des alternateurs", "Total loss of generators"],
    s: { t: { l: ["Temps depuis la panne", "Time since the failure"], min: 0, max: 60, step: 1, v: 3, u: "s" }, v: { l: ["Vitesse", "Speed"], min: 100, max: 300, step: 5, v: 250, u: "kt" } }, an: true,
    d: (S) => {
      const dep = clamp((S.t - 2) / 4, 0, 1), spin = clamp((S.t - 5) / 4, 0, 1), rat = S.t >= 9 && S.v >= 140; const src = rat ? "RAT" : "BAT"; const [x, y] = [180, 128 + dep * 96];
      let s = P("M20 60H300V120Q160 140 20 120Z", "skin", 2.4) + L(180, 118, x, y, "s0", 7) + (dep > 0.05 ? C(x, y, 13, "f0") + (spin > 0 ? E(x + 14, y, 7, 62, "t2 s2", 1.6) + range(2, (i) => L(x + 14, y - 60 * cos(S.T * 26 * spin + i * PI), x + 14, y, "s2", 4)).join("") : L(x + 14, y - 58, x + 14, y + 58, "s0", 5)) : "") + range(3, (i) => A(300, 190 + i * 34, 300 - S.v * 0.28, 190 + i * 34, 2, 2.4)).join("") + X(160, 340, dep < 0.05 ? ["RAT rangée", "RAT stowed"] : spin < 1 ? ["déploiement", "deploying"] : S.v < 140 ? ["trop lent pour la RAT", "too slow for the RAT"] : ["RAT en charge", "RAT on line"], `m b ${rat ? "c4" : "c1"}`, 1.15);
      s += node(410, 80, 110, 44, "RAT GEN", { on: rat, c: 4 }) + node(550, 80, 110, 44, ["batteries", "batteries"], { on: true, c: rat ? 0 : 3 }) + pipe([[410, 102], [410, 180]], { on: rat, c: 4 }) + pipe(rat ? [[550, 180], [550, 102]] : [[550, 102], [550, 180]], { on: true, c: rat ? 4 : 3 }) + R(350, 180, 260, 36, "t4 s4", 5, 2.4) + X(480, 198, ["barres essentielles", "essential buses"], "m v b") + X(480, 246, [["commandes de vol", "flight controls"], ["instruments du commandant", "captain's instruments"], ["VHF 1, navigation 1", "VHF 1, navigation 1"]][0], "m") + X(480, 246 + fs(1.4), ["instruments du commandant", "captain's instruments"], "m") + X(480, 246 + fs(2.8), ["VHF 1, navigation 1", "VHF 1, navigation 1"], "m") + X(480, 364, [`source : ${src === "BAT" ? "batteries" : "RAT"}`, `source: ${src === "BAT" ? "batteries" : "RAT"}`], `m b ${rat ? "c4" : "c3"}`, 1.3); return s;
    },
    c: ["Les batteries prennent le relais sans coupure, la RAT en quelques secondes. En dessous d'une vitesse minimale (ici 140 kt pour l'exemple), retour aux batteries : pas d'attente en approche. Position de la RAT simplifiée.", "Batteries take over without a break, the RAT within seconds. Below a minimum speed (140 kt here as an example) supply returns to the batteries: no holding on approach. Simplified RAT position."],
  }],
  ...more,
};
