// 081 Principles of flight
import { SP, AR, X, L, P, PL, PG, R, C, E, G, A, D, N, at, arc, pol, plot, bars, foil, foilPt, plane, planeTop, planeBack, hit, dial, cells, nf, rad, sin, cos, tan, atan2, sqrt, abs, min, max, PI, clamp, lerp, range, tab, sigma, isaRho, sound, tas, fs, isSmall, ground, tr } from "./kit.js";
import { clOf, JET, GA, G0, KT, drag, vmd, vs, joukowski } from "./aero.js";

const kt = (v) => `${nf(v)} kt`;
const J = {};
const jk = (a) => (J[round2(a)] ??= joukowski(a));
const round2 = (v) => Math.round(v * 2) / 2;
// flow around a real section: frame leading edge (x, y), chord c, turned so that the free stream is horizontal
const turnA = (x, y, c, a) => ([u, v]) => [x + (u * cos(a * rad) + v * sin(a * rad)) * c, y + (u * sin(a * rad) - v * cos(a * rad)) * c];

// velocity / force triangle helper
const angleMark = (cx, cy, r, a0, a1, lab, c = "sm") => arc(cx, cy, r, a0, a1, c, 1.3) + (lab ? X(...pol(cx, cy, r + 12, (a0 + a1) / 2), lab, "m v h", 0.95) : "");

export default {
  "pof/portance/bernoulli": [{
    t: ["Le tube de Venturi", "The Venturi tube"],
    s: { v: { l: ["Vitesse à l'entrée", "Inlet speed"], min: 20, max: 80, step: 1, v: 50, u: "m/s" }, k2: { l: ["Section au col / entrée", "Throat / inlet area"], min: 40, max: 100, step: 1, v: 55, u: "%" } },
    an: true,
    d: (S) => {
      const k = S.k2 / 100;
      const h = (x) => 92 * (x < 150 || x > 490 ? 1 : 1 - (1 - k) * (0.5 - 0.5 * cos((2 * PI * (x - 150)) / 340)) ** 1.4);
      const xs = range(65, (i) => i * 10);
      const top = xs.map((x) => [x, 150 - h(x)]);
      const bot = xs.map((x) => [x, 150 + h(x)]);
      let s = PG([...top, ...bot.reverse()], "t2") + PL(top, "s0", 2.4) + PL(bot, "s0", 2.4);
      for (const f of [-0.8, -0.4, 0, 0.4, 0.8]) s += PL(xs.map((x) => [x, 150 + f * h(x)]), "s2 o5", 1);
      // particles move at the local speed
      for (const f of [-0.6, -0.2, 0.2, 0.6]) for (let i = 0; i < 9; i++) {
        let x = ((i * 71 + f * 40 + 700) % 640);
        let t = (S.T * S.v * 1.6) % 5000;
        x = adv(x, t, h);
        s += C(x, 150 + f * h(x), 3, "f2");
      }
      const q1 = 0.5 * 1.225 * S.v ** 2;
      const v2 = S.v / k;
      const q2 = 0.5 * 1.225 * v2 ** 2;
      const bar = (x, v, q, lab) => {
        const tot = 0.5 * 1.225 * 200 ** 2;
        const H0 = 118;
        const hq = clamp(q / tot, 0, 1) * H0;
        return R(x - 26, 292, 52, H0, "s0", 0, 1.4) + R(x - 26, 292, 52, H0 - hq, "t2") + R(x - 26, 292 + H0 - hq, 52, hq, "f1") + X(x, 292 + H0 + fs(1.3), lab, "m b") + A(x - 30, 150, x - 30 + v * 0.42, 150, 1, 3) + L(x, 150 + h(x), x, 286, "sm d", 1);
      };
      return s + bar(70, S.v, q1, ["Entrée", "Inlet"]) + bar(320, v2, q2, ["Col", "Throat"]) + X(110, 330, ["pression\nstatique", "static\npressure"], "c2") + X(110, 398, ["pression dynamique", "dynamic pressure"], "c1") + X(360, 312, ["La hauteur totale ne change pas :\nla pression totale est conservée.", "The total height does not change:\ntotal pressure is conserved."], "u");
    },
    r: (S) => { const k = S.k2 / 100; const v2 = S.v / k; const q = (v) => 0.5 * 1.225 * v * v / 100; return [[["Vitesse au col", "Throat speed"], `${nf(v2)} m/s`], [["q entrée", "Inlet q"], `${nf(q(S.v), 1)} hPa`], [["q au col", "Throat q"], `${nf(q(v2), 1)} hPa`], [["Chute de pression statique", "Static pressure drop"], `${nf(q(v2) - q(S.v), 1)} hPa`, "no"]]; },
    c: ["Le débit est le même partout : quand la section diminue, l'air accélère et sa pression statique baisse d'autant que sa pression dynamique augmente. Valable en écoulement subsonique lent, air supposé incompressible.", "The mass flow is the same everywhere: when the area shrinks, the air accelerates and its static pressure falls by as much as its dynamic pressure rises. Valid for slow subsonic flow, air taken as incompressible."],
  }],

  "pof/portance/portance": [{
    t: ["Ce qui fait la portance", "What makes lift"],
    s: { a: { l: ["Incidence", "Angle of attack"], min: -4, max: 22, step: 0.5, v: 5, u: "°" }, v: { l: ["Vitesse vraie", "True airspeed"], min: 60, max: 300, step: 5, v: 150, u: "kt" }, h: { l: ["Altitude", "Altitude"], min: 0, max: 40000, step: 1000, v: 0, u: "ft" } },
    d: (S) => {
      const cl = clOf(S.a);
      const lift = (0.5 * isaRho(S.h) * (S.v * KT) ** 2 * JET.S * cl) / G0 / 1000;
      const p = plot({ x: [-5, 22], y: [-0.3, 1.8], xt: 5, yt: 0.5, box: [400, 60, 220, 290], xl: ["incidence (°)", "angle of attack (°)"], yl: "CL", yf: (v) => nf(v, 1) });
      const c = 210;
      const [x, y] = [70, 250];
      const q = foilPt(x, y, c, S.a, 0.25, 0.02);
      const len = clamp(lift * 0.42, -60, 190);
      const st = S.a > 15;
      let fl = "";
      for (let i = -3; i <= 3; i++) if (i) fl += P(`M8 ${y + i * 34}C80 ${y + i * 34} 90 ${y + i * 34 - cl * 14} 160 ${y + i * 36 - cl * 14}S330 ${y + i * 34 + cl * 10} 366 ${y + i * 34 + cl * 16}`, "s2 o5", 1.3);
      return fl + foil(x, y, c, S.a) + (st ? range(4, (i) => { const e = foilPt(x, y, c, S.a, 0.35 + i * 0.2, 0.12); return C(e[0], e[1], 8 + i * 2, "s1", 1.4); }).join("") : "") + A(q[0], q[1], q[0], q[1] - len, 1, 4, [`${nf(lift)} t`, `${nf(lift)} t`], "") + A(10, y + 128, 10 + S.v * 0.35, y + 128, 2, 2.5, "V") + p.ax + p.f((a) => clOf(a), "s2") + p.v(S.a) + p.dot(S.a, cl, 1, nf(cl, 2), S.a > 8 ? "e" : "");
    },
    r: (S) => { const cl = clOf(S.a); const q = 0.5 * isaRho(S.h) * (S.v * KT) ** 2; return [["CL", nf(cl, 2)], [["Densité", "Density"], `${nf(isaRho(S.h), 3)} kg/m³`], ["q", `${nf(q / 100, 1)} hPa`], [["Surface", "Area"], "442 m²"], [["Portance", "Lift"], `${nf((q * 442 * cl) / G0 / 1000)} t`, S.a > 15 ? "no" : ""]]; },
    c: ["L = ½ ρ V² S CL. Doublez la vitesse : la portance est multipliée par quatre. Montez : la densité baisse, il faut plus de vitesse vraie ou plus d'incidence pour la même portance. Au-delà de l'incidence critique, CL chute.", "L = ½ ρ V² S CL. Double the speed and lift is multiplied by four. Climb and density falls: more true airspeed or more angle of attack is needed for the same lift. Beyond the critical angle, CL drops."],
  }],

  "pof/portance/profil": [{
    t: ["Pression autour du profil", "Pressure around the section"],
    s: { a: { l: ["Incidence", "Angle of attack"], min: -4, max: 12, step: 0.5, v: 4, u: "°" }, w: { l: ["Affichage", "Display"], o: [["p", ["Pressions", "Pressures"]], ["l", ["Filets d'air", "Streamlines"]]], v: "p" } },
    d: (S) => {
      const q = jk(S.a);
      const [x, y, c] = [150, 215, 330];
      const T = turnA(x, y, c, S.a);
      let s = "";
      if (S.w === "l") for (let i = -9; i <= 9; i++) s += PL(q.stream(i * 0.075 + 0.012).map(T).filter((p) => p[0] > -20 && p[0] < 660), "s2", abs(i) < 2 ? 1.6 : 1.1);
      s += PG(q.surface.map((p) => T([p.x, p.y])), "skin", 1.8);
      let cl = 0, cm = 0;
      const n = q.surface.length;
      q.surface.forEach((p, i) => {
        const b = q.surface[(i + 1) % n];
        const dx = b.x - p.x;
        cl += p.cp * dx * 1;
        cm += p.cp * dx * p.x;
        if (S.w === "p" && i % 4 === 0 && p.x < 0.985) {
          const a = q.surface[(i + n - 1) % n];
          let [nx, ny] = [b.y - a.y, -(b.x - a.x)];
          const m = Math.hypot(nx, ny) || 1;
          [nx, ny] = [nx / m, ny / m];
          const len = clamp(abs(p.cp), 0, 3.4) * 0.1;
          const [p0, p1] = [T([p.x, p.y]), T([p.x + nx * len, p.y + ny * len])];
          if (len > 0.006) s += p.cp < 0 ? A(...p0, ...p1, 2, 1.5) : A(...p1, ...p0, 1, 1.5);
        }
      });
      const cp = cm / cl;
      const cpc = Number.isFinite(cp) ? clamp(cp, 0.2, 0.9) : 0.25;
      const e = T([cpc, 0]);
      const f = T([0.25, 0]);
      s += A(e[0], e[1], e[0], e[1] - clamp(q.cl * 70, -60, 160), 4, 4, ["portance au centre\nde pression", "lift at the centre\nof pressure"]) + C(e[0], e[1], 5, "f4") + C(f[0], f[1], 4, "fs s0", 1.6) + X(f[0], f[1] + 90, ["foyer 25 %", "aerodynamic centre 25%"], "m h") + L(f[0], f[1] + 6, f[0], f[1] + 78, "sm", 1);
      return s + X(20, 28, S.w === "p" ? ["dépression : flèche vers l'extérieur", "suction: arrow pointing out"] : ["filets serrés = air rapide, pression basse", "close streamlines = fast air, low pressure"], "c2") + (S.w === "p" ? X(20, 28 + fs(1.4), ["surpression : flèche vers le profil", "positive pressure: arrow pointing in"], "c1") : "");
    },
    r: (S) => { const q = jk(S.a); let l = 0, m = 0, mn = 9; q.surface.forEach((p, i) => { const b = q.surface[(i + 1) % q.surface.length]; l += p.cp * (b.x - p.x); m += p.cp * (b.x - p.x) * p.x; mn = min(mn, p.cp); }); return [["CL", nf(q.cl, 2)], [["Centre de pression", "Centre of pressure"], m / l > 0 && m / l < 1.5 ? `${nf((m / l) * 100)} %` : "–"], [["Cp minimal", "Lowest Cp"], nf(mn, 1)]]; },
    c: ["Calcul exact d'un profil théorique en fluide parfait (sans décrochage). L'extrados fournit la plus grande part de la portance. Quand l'incidence augmente, le pic de dépression grandit au bord d'attaque et le centre de pression avance ; le foyer, lui, ne bouge pas.", "Exact calculation for a theoretical section in a perfect fluid (no stall). The upper surface provides most of the lift. As the angle of attack increases, the suction peak grows at the leading edge and the centre of pressure moves forward; the aerodynamic centre does not move."],
  }, {
    t: ["Géométrie de l'aile", "Wing geometry"],
    i: [[["Envergure et surface", "Span and area"], ["Envergure b d'un bout à l'autre, surface S vue de dessus, partie noyée dans le fuselage comprise.", "Span b from tip to tip, area S seen from above, including the part inside the fuselage."]], [["Allongement", "Aspect ratio"], ["A = b² / S, soit b divisée par la corde moyenne. Grand allongement : peu de traînée induite, aile souple.", "A = b² / S, i.e. b divided by the mean chord. High aspect ratio: little induced drag, flexible wing."]], [["Effilement", "Taper ratio"], ["Corde d'extrémité divisée par corde d'emplanture.", "Tip chord divided by root chord."]], [["Flèche", "Sweep"], ["Angle entre la ligne des 25 % de corde et la perpendiculaire à l'axe de l'avion.", "Angle between the 25% chord line and the perpendicular to the aircraft centreline."]], [["Corde moyenne (MAC)", "Mean aerodynamic chord"], ["Corde de l'aile rectangulaire équivalente. Le centrage s'exprime en % de cette corde.", "Chord of the equivalent rectangular wing. The centre of gravity is given in % of this chord."]]],
    d: (S) => {
      const a = [[320, 90], [600, 262], [600, 292], [470, 270], [320, 250]];
      const m = (p) => [640 - p[0], p[1]];
      const w = [...a, ...a.slice(1, 4).reverse().map(m)];
      let s = PG(w, S.k === 0 ? "t2 s2" : "skin", 1.8) + P("M300 40Q320-10 340 40V430H300Z", "fs s0", 1.6);
      const ch = (f) => { const le = [lerp(320, 600, f), lerp(90, 262, f)]; const te = f < 0.536 ? lerp(250, 270, f / 0.536) : lerp(270, 292, (f - 0.536) / 0.464); return [le[0], le[1], te]; };
      const k = S.k;
      if (k === 0) s += D(40, 330, 600, 330, "b") + X(200, 235, "S", "m b c2", 1.6);
      if (k === 1) s += D(40, 330, 600, 330, "b") + D(320, 90, 320, 250, "") + X(130, 130, ["A = b² / S", "A = b² / S"], "b", 1.5) + X(130, 158, `${nf(64.75, 2)}² / 442 ≈ ${nf(9.5, 1)}`, "u");
      if (k === 2) { const [r, t] = [ch(0), ch(1)]; s += L(r[0], r[1], r[0], r[2], "s1", 4) + L(t[0], t[1], t[0], t[2], "s1", 4) + X(330, 180, ["corde\nd'emplanture", "root\nchord"], "h c1 b") + X(606, 250, ["corde d'extrémité", "tip chord"], "e h c1 b"); }
      if (k === 3) { const q = (f) => { const c = ch(f); return [c[0], c[1] + (c[2] - c[1]) * 0.25]; }; const [a0, b0] = [q(0), q(1)]; s += L(...a0, ...b0, "s1", 3) + L(a0[0], a0[1], 610, a0[1], "sm d", 1.4) + arc(a0[0], a0[1], 130, 90, 90 + atan2(b0[1] - a0[1], b0[0] - a0[0]) / rad, "s1", 2) + X(a0[0] + 142, a0[1] + 34, "Λ", "b c1 h", 1.5); }
      if (k === 4) { const c = ch(0.38); s += L(c[0], c[1], c[0], c[2], "s1", 5) + X(c[0] + 10, (c[1] + c[2]) / 2, "MAC", "b c1 h", 1.2) + L(c[0] - 8, c[1] + (c[2] - c[1]) * 0.25, c[0] + 8, c[1] + (c[2] - c[1]) * 0.25, "s0", 2) + X(c[0] - 12, c[1] + (c[2] - c[1]) * 0.25 + 4, "25 %", "e h") + PG([[320, c[1]], [c[0], c[1]], [c[0], c[2]], [320, c[2]]], "s1 d", 1.2); }
      return s;
    },
  }],

  "pof/portance/couche-limite": [{
    t: ["La couche limite le long de la corde", "The boundary layer along the chord"],
    s: { v: { l: ["Vitesse", "Speed"], min: 40, max: 250, step: 5, v: 60, u: "kt" }, r: { l: ["État de surface", "Surface condition"], o: [["s", ["Lisse", "Smooth"]], ["r", ["Rugueux (givre, insectes)", "Rough (ice, insects)"]]], v: "s" } },
    an: true,
    d: (S) => {
      const V = S.v * KT, nu = 1.46e-5;
      const xt = clamp(((S.r === "r" ? 1.2e5 : 1.5e6) * nu) / V, 0.03, 1.9);
      const x0 = 40, W0 = 560, y0 = 300, len = 2;
      const sx = (x) => x0 + (x / len) * W0;
      const dl = (x) => (5 * x) / sqrt((V * max(x, 1e-4)) / nu);
      const d0 = dl(xt);
      const dt = (x) => (x < xt ? dl(x) : d0 + 0.37 * (((x - xt) + 1e-6) ** 0.8) * (nu / V) ** 0.2);
      const sc = 4600;
      const h = (x) => min(210, dt(x) * sc);
      const xs = range(81, (i) => (i / 80) * len);
      let s = PG([[x0, y0], ...xs.map((x) => [sx(x), y0 - h(x)]), [x0 + W0, y0]], "t2");
      s += PG([[sx(xt), y0], ...xs.filter((x) => x >= xt).map((x) => [sx(x), y0 - h(x)]), [x0 + W0, y0]], "t3");
      s += PL(xs.map((x) => [sx(x), y0 - h(x)]), "s0 d", 1.6) + R(x0, y0, W0, 16, "f0", 2);
      // turbulent eddies
      for (let i = 0; i < 12; i++) { const x = xt + ((i / 12 + S.T * 0.13) % 1) * (len - xt); if (x > xt + 0.05) { const r = h(x) * 0.24; s += arc(sx(x), y0 - h(x) * (0.35 + 0.3 * ((i * 7) % 3) / 2), r, (S.T * 200 + i * 60) % 360, (S.T * 200 + i * 60) % 360 + 270, "s3", 1.4); } }
      const prof = (x, f, c) => { const H = h(x); const X0 = sx(x); return range(7, (i) => { const u = (i + 0.5) / 7; const v = f(u); return A(X0, y0 - u * H, X0 + v * 44, y0 - u * H, c, 1.6); }).join("") + L(X0, y0, X0, y0 - H * 1.12, "s0", 1.2); };
      if (xt > 0.35) s += prof(xt * 0.62, (u) => 2 * u - u * u, 2);
      if (xt < 1.62) s += prof(max(xt + 0.25, 1.62), (u) => u ** (1 / 7), 3);
      s += L(sx(xt), y0 + 24, sx(xt), y0 - h(xt) - 34, "s1 d", 1.6) + X(clamp(sx(xt), 90, 540), y0 - h(xt) - 42, ["transition", "transition"], "m b c1 h");
      s += X(x0, y0 + 16 + fs(1.6), xt > 0.35 ? ["laminaire : mince, peu de frottement", "laminar: thin, little friction"] : "", "c2 b") + X(x0 + W0, y0 + 16 + fs(3.1), ["turbulente : épaisse, plus de frottement,\nmais elle colle mieux à la paroi", "turbulent: thicker, more friction,\nbut it clings better to the surface"], "e c3 b");
      return s + A(20, 40, 110, 40, 0, 2.5, "V") + X(630, 30, ["hauteurs très agrandies", "heights greatly enlarged"], "e u");
    },
    r: (S) => { const V = S.v * KT, nu = 1.46e-5; const xt = clamp(((S.r === "r" ? 1.2e5 : 1.5e6) * nu) / V, 0.03, 1.9); return [[["Reynolds à 2 m", "Reynolds at 2 m"], `${nf((V * 2) / nu / 1e6, 1)} ×10⁶`], [["Transition à", "Transition at"], `${nf(xt, 2)} m`], [["Épaisseur à 2 m", "Thickness at 2 m"], `${nf(((5 * xt) / sqrt((V * xt) / nu) + 0.37 * (2 - xt) ** 0.8 * (nu / V) ** 0.2) * 1000)} mm`]]; },
    c: ["Dans la couche limite, l'air passe de la vitesse nulle à la paroi à 99 % de la vitesse extérieure. Plaque plane de 2 m, air au niveau de la mer. Une surface rugueuse avance la transition : plus de frottement. À forte incidence, l'air de la couche limite n'a plus assez d'énergie pour remonter vers la pression plus élevée du bord de fuite : il se décolle.", "In the boundary layer the air goes from zero speed at the surface to 99% of the outer speed. Flat plate of 2 m, air at sea level. A rough surface moves transition forward: more friction. At high angle of attack the boundary-layer air no longer has the energy to move towards the higher pressure near the trailing edge: it separates."],
  }],

  "pof/trainee/parasite": [{
    t: ["Traînée totale : ce qui domine selon la vitesse", "Total drag: what dominates at each speed"],
    s: { v: { l: ["Vitesse équivalente", "Equivalent airspeed"], min: 150, max: 360, step: 5, v: 250, u: "kt" }, w: { l: ["Masse", "Mass"], min: 150, max: 280, step: 5, v: 220, u: "t" } },
    d: (S) => {
      const W = S.w * 1000;
      const p = plot({ x: [140, 360], y: [0, 260], xt: 40, yt: 50, xl: ["vitesse équivalente (kt)", "equivalent airspeed (kt)"], yl: ["traînée (kN)", "drag (kN)"] });
      const g = (v) => drag(JET, v, { W });
      const m = vmd(JET, { W });
      const now = g(S.v);
      return p.ax + p.f((v) => g(v).para / 1000, "s2", { lab: ["parasite", "parasite"], at: 338, lo: "e" }) + p.f((v) => g(v).ind / 1000, "s3", { lab: ["induite", "induced"], at: 165 }) + p.f((v) => g(v).tot / 1000, "s0", { w: 3, lab: ["totale", "total"], at: 180 }) + p.v(m, "s4 d", ["Vmd", "Vmd"]) + p.dot(m, g(m).tot / 1000, 4) + p.v(S.v, "s1") + p.dot(S.v, now.para / 1000, 2) + p.dot(S.v, now.ind / 1000, 3) + p.dot(S.v, now.tot / 1000, 1);
    },
    r: (S) => { const g = drag(JET, S.v, { W: S.w * 1000 }); return [[["Parasite", "Parasite"], `${nf(g.para / 1000)} kN`], [["Induite", "Induced"], `${nf(g.ind / 1000)} kN`], [["Totale", "Total"], `${nf(g.tot / 1000)} kN`], [["Finesse", "L/D"], nf(g.ld, 1)], ["Vmd", kt(vmd(JET, { W: S.w * 1000 }))]]; },
    c: ["Biréacteur long-courrier, configuration lisse, polaire simplifiée. La traînée parasite (frottement, forme, interférence) croît avec V² ; la traînée induite décroît en 1/V². Elles sont égales à Vmd, où la traînée totale est minimale.", "Long-haul twin, clean configuration, simplified polar. Parasite drag (friction, form, interference) grows with V²; induced drag falls with 1/V². They are equal at Vmd, where total drag is lowest."],
  }],
  "pof/trainee/frottement": [{
    t: ["Coefficient de frottement et nombre de Reynolds", "Skin friction and Reynolds number"],
    s: { r: { l: ["Reynolds (×10⁶)", "Reynolds (×10⁶)"], min: 0.2, max: 60, step: 0.2, v: 10 }, x: { l: ["Part de la surface en laminaire", "Share of the surface kept laminar"], min: 0, max: 60, step: 5, v: 10, u: "%" } },
    d: (S) => {
      const lam = (r) => 1.328 / sqrt(r * 1e6) * 1000, tur = (r) => (0.455 / (Math.log10(r * 1e6)) ** 2.58) * 1000;
      const mix = (r, x) => tur(r) - (x / 100) * (tur(r * max(x, 0.1) / 100) - lam(r * max(x, 0.1) / 100));
      const p = plot({ x: [-0.7, 1.8], y: [0, 6], xt: [-0.699, 0, 0.699, 1, 1.699], yt: 1, xf: (v) => nf(10 ** v, v < 0 ? 1 : 0), xl: ["Reynolds en millions (échelle logarithmique)", "Reynolds in millions (logarithmic scale)"], yl: "Cf × 1000" });
      const u = Math.log10(S.r);
      return p.ax + p.f((v) => tur(10 ** v), "s3", { lab: ["toute turbulente", "fully turbulent"], at: 0.2 }) + p.f((v) => lam(10 ** v), "s2", { lab: ["toute laminaire", "fully laminar"], at: 0.45 }) + p.f((v) => mix(10 ** v, S.x), "s0 d", { w: 2 }) + p.v(u) + p.dot(u, mix(S.r, S.x), 1, ["votre surface", "your surface"]);
    },
    r: (S) => { const r = S.r * 1e6; const lam = 1.328 / sqrt(r), tur = 0.455 / Math.log10(r) ** 2.58; const f = max(S.x, 0.1) / 100; const m = tur - f * (0.455 / Math.log10(r * f) ** 2.58 - 1.328 / sqrt(r * f)); return [["Cf", nf(m * 1000, 2) + " ×10⁻³"], [["Gain sur turbulent", "Gain on turbulent"], `${nf((1 - m / tur) * 100)} %`, "ok"], [["Rapport turbulent / laminaire", "Turbulent / laminar ratio"], `× ${nf(tur / lam, 1)}`]]; },
    c: ["Aux Reynolds d'un avion de ligne, un écoulement turbulent frotte 5 à 10 fois plus qu'un laminaire. D'où l'intérêt des surfaces lisses et propres, et des profils laminaires.", "At airliner Reynolds numbers, turbulent flow rubs 5 to 10 times more than laminar flow. Hence the value of smooth, clean surfaces and laminar-flow sections."],
  }],
  "pof/trainee/forme": [{
    t: ["Même surface frontale, traînées très différentes", "Same frontal area, very different drag"],
    i: [[["Plaque", "Flat plate"], ["Cx ≈ 1,2. Le sillage est aussi large que l'obstacle : dépression sur toute la face arrière.", "Cd ≈ 1.2. The wake is as wide as the obstacle: suction over the whole rear face."]], [["Cylindre", "Cylinder"], ["Cx ≈ 1,0 à Reynolds modéré. Un hauban rond ou un câble traîne presque autant qu'une plaque.", "Cd ≈ 1.0 at moderate Reynolds number. A round strut or cable drags almost as much as a plate."]], [["Sphère", "Sphere"], ["Cx ≈ 0,47, et 0,2 environ quand la couche limite devient turbulente et décolle plus loin.", "Cd ≈ 0.47, and about 0.2 when the boundary layer turns turbulent and separates further back."]], [["Corps profilé", "Streamlined body"], ["Cx ≈ 0,05. L'arrière effilé laisse la pression remonter sans décollement : il ne reste presque que le frottement.", "Cd ≈ 0.05. The tapered rear lets pressure recover without separation: little more than friction remains."]]],
    an: true,
    d: (S) => {
      const k = S.k, cd = [1.17, 1.0, 0.47, 0.05][k];
      const y = 170, h = 100;
      const wk = [1.25, 0.95, 0.72, 0.06][k];
      let s = "";
      for (let i = -5; i <= 5; i++) if (i) { const y1 = y + i * 28; const push = Math.sign(i) * h * (0.42 + abs(i) * 0.12) * (k === 3 ? 0.55 : 1); const yo = y + max(abs(i) * 28, abs(push) + 10) * Math.sign(i); s += P(`M0 ${y1}C110 ${y1} 130 ${yo} 220 ${yo}S${360} ${lerp(y1, yo, wk)} 640 ${lerp(y1, yo, wk * 0.8)}`, "s2 o5", 1.3); }
      const wx = [226, 250, 262, 420][k];
      s += P(`M${wx} ${y - h * wk * 0.5}Q${wx + 160} ${y - h * wk * 0.62} ${wx + 330} ${y - h * wk * 0.42}V${y + h * wk * 0.42}Q${wx + 160} ${y + h * wk * 0.62} ${wx} ${y + h * wk * 0.5}Z`, "t1");
      if (k < 3) for (let i = 0; i < 7; i++) { const q = ((i / 7 + S.T * 0.16) % 1); s += arc(wx + 20 + q * 270, y + (i % 2 ? -1 : 1) * h * wk * 0.26, h * wk * 0.18 * (0.6 + q * 0.6), S.T * 220 * (i % 2 ? 1 : -1), S.T * 220 * (i % 2 ? 1 : -1) + 280, "s1", 1.4); }
      s += [R(214, y - h / 2, 12, h, "skin", 0, 1.8), C(220, y, h / 2, "skin", 1.8), C(220, y, h / 2, "skin", 1.8) + E(220, y, 18, h / 2, "sm", 1), P(`M170 ${y}C170 ${y - 64} 260 ${y - 58} 430 ${y}C260 ${y + 58} 170 ${y + 64} 170 ${y}Z`, "skin", 1.8)][k];
      s += A(220, y, 220 + max(18, cd * 170), y, 1, 4.5);
      return s + bars([[["Plaque", "Plate"], 1.17], [["Cylindre", "Cylinder"], 1.0], [["Sphère", "Sphere"], 0.47], [["Profilé", "Streamlined"], 0.05]].map((r, i) => [r[0], r[1], i === k ? "f1" : "f2", nf(r[1], 2)]), { x: 130, y: 318, w: 420, h: 116, max: 1.25, gap: 0.34 });
    },
    c: ["La traînée de forme vient de la différence de pression entre l'avant et l'arrière : plus le sillage est étroit, plus elle est faible.", "Form drag comes from the pressure difference between front and rear: the narrower the wake, the lower the drag."],
  }],
  "pof/trainee/interference": [{
    t: ["Raccord aile-fuselage", "Wing-fuselage junction"],
    s: { f: { l: ["Raccordement (karman)", "Fairing (fillet)"], b: true, v: false } },
    an: true,
    d: (S) => {
      const y = 200;
      let s = P(`M0 70H640V${y - 60}H0Z`, "t0") + L(0, y - 60, 640, y - 60, "s0", 2) + X(12, 92, ["fuselage", "fuselage"], "u");
      const w = `M180 ${y - 60}V${y + 150}H470V${y - 60}`;
      s += P(w + "Z", "skin", 1.8) + X(200, y + 140, ["aile (vue de dessus)", "wing (from above)"], "u");
      if (S.f) s += P(`M130 ${y - 60}Q178 ${y - 58} 180 ${y - 14}V${y - 60}Z M470 ${y + 6}Q476 ${y - 56} 600 ${y - 60}H470Z`, "t4 s4", 1.8);
      const amp = S.f ? 6 : 34;
      for (let i = 0; i < 5; i++) { const yy = y - 52 + i * 15; s += PL(range(60, (j) => { const x = j * 11; const z = clamp((x - 300) / 300, 0, 1); return [x, yy + z * (S.f ? 4 : 18) + sin(x * 0.05 - S.T * 5 + i) * z * amp * 0.28]; }), i < 3 && !S.f ? "s1" : "s2", 1.6); }
      if (!S.f) { for (let i = 0; i < 5; i++) { const q = (i / 5 + S.T * 0.12) % 1; s += arc(400 + q * 230, y - 28 + q * 16, 9 + q * 14, S.T * 260, S.T * 260 + 290, "s1", 1.6); } s += X(410, y + 48, ["les deux couches limites se\nmélangent et décollent", "the two boundary layers\nmix and separate"], "c1 b h"); } else s += X(486, y + 40, ["l'écoulement\nreste collé", "the flow\nstays attached"], "c4 b h");
      return s + bars([[["Aile seule", "Wing alone"], 40, "f2"], [["Fuselage seul", "Fuselage alone"], 45, "f2"], [["Ensemble", "Together"], S.f ? 88 : 97, S.f ? "f4" : "f1"]], { x: 170, y: 368, w: 400, h: 70, max: 110, gap: 0.24, fmt: () => "" }) + X(630, 432, ["valeurs relatives indicatives", "indicative relative values"], "e u");
    },
    c: ["La traînée de l'ensemble dépasse la somme des traînées des éléments pris séparément. Un raccordement progressif supprime l'angle vif où les couches limites se rencontrent.", "The drag of the assembly exceeds the sum of the drags of its parts taken alone. A progressive fillet removes the sharp corner where the boundary layers meet."],
  }],
  "pof/trainee/induite": [{
    t: ["Traînée induite : portance, allongement, effet de sol", "Induced drag: lift, aspect ratio, ground effect"],
    s: { cl: { l: ["CL", "CL"], min: 0.1, max: 1.6, step: 0.05, v: 0.8 }, a: { l: ["Allongement", "Aspect ratio"], min: 5, max: 16, step: 0.5, v: 9.5 }, h: { l: ["Hauteur / envergure", "Height / span"], min: 0.1, max: 1.5, step: 0.05, v: 1.5, f: (v) => (v >= 1.5 ? ["hors effet de sol", "out of ground effect"] : nf(v, 2)) } },
    d: (S) => {
      const ge = S.h >= 1.5 ? 1 : (16 * S.h) ** 2 / (1 + (16 * S.h) ** 2);
      const cdi = (cl) => (ge * cl * cl) / (PI * S.a * 0.85);
      const p = plot({ x: [0, 1.7], y: [0, 0.1], xt: 0.4, yt: 0.02, box: [380, 50, 240, 280], xl: "CL", yl: ["CD induit", "Induced CD"], xf: (v) => nf(v, 1), yf: (v) => nf(v, 2) });
      const gy = 380;
      const half = 9 + S.a * 9.5;
      const y = S.h >= 1.5 ? 170 : gy - 30 - S.h * 190;
      const r = 14 + S.cl * 24 * sqrt(ge);
      const sp = (x, d) => range(3, (i) => arc(x + d * 6, y + 6, r * (0.4 + i * 0.32), d > 0 ? -150 : 150, d > 0 ? 110 : -110, "s1", 2 - i * 0.4)).join("");
      let s = S.h < 1.5 ? P(`M0 ${gy}H350V440H0Z`, "gnd") + L(0, gy, 350, gy, "s0", 1.6) + D(175, y + 14, 175, gy, "h") : "";
      s += planeBack(175, y, half * 2) + sp(175 - half, -1) + sp(175 + half, 1) + A(175, y + 6, 175, y + 6 + S.cl * 44 * ge, 2, 3, ["déflexion", "downwash"]);
      return s + p.ax + p.f(cdi, "s2") + p.f((cl) => (cl * cl) / (PI * S.a * 0.85), "sm d", { w: 1.6 }) + p.v(S.cl) + p.dot(S.cl, cdi(S.cl), 1);
    },
    r: (S) => { const ge = S.h >= 1.5 ? 1 : (16 * S.h) ** 2 / (1 + (16 * S.h) ** 2); const c = (ge * S.cl ** 2) / (PI * S.a * 0.85); return [[["CD induit", "Induced CD"], nf(c, 4)], [["Réduction par le sol", "Ground effect reduction"], `${nf((1 - ge) * 100)} %`, ge < 1 ? "ok" : ""], [["Incidence induite", "Induced angle"], `${nf((S.cl * sqrt(ge)) / (PI * S.a) / rad, 1)}°`]]; },
    c: ["CDi = CL² / (π A e). Elle croît avec le carré de la portance et diminue quand l'aile s'allonge. Près du sol, les tourbillons marginaux ne se développent plus complètement : la traînée baisse, l'avion « flotte » à l'atterrissage et peut décoller trop tôt.", "CDi = CL² / (π A e). It grows with the square of lift and falls as the wing gets longer. Near the ground the wing-tip vortices cannot develop fully: drag falls, the aircraft floats on landing and may lift off too early."],
  }],
  "pof/trainee/onde": [{
    t: ["Hausse de traînée en transsonique", "Transonic drag rise"],
    s: { m: { l: ["Mach", "Mach"], min: 0.5, max: 0.95, step: 0.005, v: 0.82 }, a: { l: ["Flèche", "Sweep"], min: 0, max: 40, step: 1, v: 32, u: "°" }, p: { l: ["Profil", "Section"], o: [["c", ["Classique", "Conventional"]], ["s", ["Supercritique", "Supercritical"]]], v: "s" } },
    d: (S) => {
      const mdd = (a, sc) => { const c = cos(a * rad); return (sc ? 0.95 : 0.87) / c - 0.11 / c ** 2 - 0.5 / (10 * c ** 3); };
      const M = mdd(S.a, S.p === "s");
      const mcr = M - (0.1 / 80) ** (1 / 3);
      const cd = (m) => 0.02 + (m > mcr ? 20 * (m - mcr) ** 4 : 0);
      const p = plot({ x: [0.5, 0.95], y: [0.015, 0.045], xt: 0.1, yt: 0.01, xl: "Mach", yl: "CD", xf: (v) => nf(v, 1), yf: (v) => nf(v, 3) });
      const mc0 = mdd(0, false), m0 = mc0 - (0.1 / 80) ** (1 / 3);
      return p.ax + p.f((m) => 0.02 + (m > m0 ? 20 * (m - m0) ** 4 : 0), "sm d", { w: 1.8, lab: ["aile droite classique", "straight conventional wing"], at: 0.5 }) + p.f(cd, "s2", { w: 3, n: 160 }) + p.v(mcr, "s4 d", "Mcrit", "e") + p.v(M, "s1 d", "Mdd") + p.v(S.m, "s0") + p.dot(S.m, min(cd(S.m), 0.045), 1);
    },
    r: (S) => { const c = cos(S.a * rad); const M = (S.p === "s" ? 0.95 : 0.87) / c - 0.11 / c ** 2 - 0.05 / c ** 3; const mcr = M - (0.1 / 80) ** (1 / 3); const w = S.m > mcr ? 20 * (S.m - mcr) ** 4 : 0; return [["Mcrit", nf(mcr, 3)], ["Mdd", nf(M, 3)], [["Traînée d'onde", "Wave drag"], `${nf(w * 1e4)} ×10⁻⁴`, w > 0.002 ? "no" : "ok"], [["État", "State"], S.m < mcr ? ["subsonique partout", "subsonic everywhere"] : w < 0.002 ? ["chocs faibles", "weak shocks"] : ["divergence", "divergence"]]]; },
    c: ["Relation de Korn, épaisseur 11 %, CL 0,5 : ordre de grandeur. Au-delà de Mcrit une poche supersonique se forme sur l'aile et se termine par une onde de choc. La flèche et le profil supercritique repoussent la divergence de traînée (Mdd).", "Korn relation, 11% thickness, CL 0.5: order of magnitude. Beyond Mcrit a supersonic pocket forms on the wing and ends in a shock wave. Sweep and supercritical sections push the drag divergence (Mdd) higher."],
  }],
  "pof/trainee/polaire": [{
    t: ["Lire la polaire", "Reading the polar"],
    s: { a: { l: ["Incidence", "Angle of attack"], min: -2, max: 15, step: 0.25, v: 5, u: "°" } },
    d: (S) => {
      const cl = (a) => clOf(a, { slope: 0.088, a0: -2.2 });
      const cd = (a) => 0.022 + 0.045 * cl(a) ** 2 + (a > 11 ? 0.0035 * (a - 11) ** 2 : 0);
      const p = plot({ x: [0, 0.16], y: [0, 1.5], xt: 0.04, yt: 0.5, box: [60, 34, 300, 340], xl: "CD", yl: "CL", xf: (v) => nf(v, 2), yf: (v) => nf(v, 1) });
      const as = range(120, (i) => -2.2 + i * 0.145);
      const best = as.reduce((b, a) => (cl(a) / cd(a) > cl(b) / cd(b) ? a : b), 0);
      const [c, d] = [cl(S.a), cd(S.a)];
      const ld = c / d;
      const k = cl(best) / cd(best);
      let s = p.ax + p.p([[0, 0], [min(0.16, 1.5 / k), min(1.5, 0.16 * k)]], "s4 d", 1.6) + p.p([[0, 0], [min(0.16, 1.6 / max(ld, 0.1)), min(1.6, 0.16 * max(ld, 0))]], "s1", 1.4) + p.p(as.map((a) => [cd(a), cl(a)]), "s2", 3) + p.dot(cd(best), cl(best), 4, ["finesse max", "best L/D"], "") + p.dot(d, c, 1);
      const q = plot({ x: [-2, 15], y: [0, 18], xt: 5, yt: 6, box: [430, 70, 190, 180], xl: ["incidence (°)", "angle of attack (°)"], yl: ["finesse CL/CD", "L/D"] });
      s += q.ax + q.f((a) => cl(a) / cd(a), "s0") + q.dot(S.a, max(0, ld), 1);
      return s + foil(450, 330, 150, S.a) + A(488, 326, 488, 326 - c * 52, 1, 2.5) + A(488, 326, 488 + d * 400, 326, 3, 2.5);
    },
    r: (S) => { const c = clOf(S.a, { slope: 0.088, a0: -2.2 }); const d = 0.022 + 0.045 * c * c + (S.a > 11 ? 0.0035 * (S.a - 11) ** 2 : 0); return [["CL", nf(c, 2)], ["CD", nf(d, 3)], [["Finesse", "L/D"], nf(c / d, 1)], [["Plané depuis 1 000 ft", "Glide from 1,000 ft"], `${nf((c / d) * 0.1646, 1)} NM`]]; },
    c: ["Chaque point de la courbe correspond à une incidence. La droite issue de l'origine a pour pente la finesse CL/CD ; tangente à la courbe, elle donne la finesse maximale, donc Vmd. Polaire type d'un avion à train sorti ou d'un avion léger.", "Each point of the curve is one angle of attack. The slope of the line from the origin is the lift/drag ratio; where it is tangent to the curve, L/D is highest: that is Vmd. Typical polar of a light aircraft or of an aircraft with the gear down."],
  }, {
    t: ["Vitesses caractéristiques sur la courbe de traînée et de puissance", "Characteristic speeds on the drag and power curves"],
    s: { m: { l: ["Grandeur", "Quantity"], o: [["d", ["Traînée (poussée requise)", "Drag (thrust required)"]], ["p", ["Puissance requise", "Power required"]]], v: "d" }, w: { l: ["Masse", "Mass"], min: 800, max: 1157, step: 10, v: 1100, u: "kg" } },
    d: (S) => {
      const g = (v) => drag(GA, v, { W: S.w });
      const y = (v) => (S.m === "d" ? g(v).tot : (g(v).tot * v * KT) / 1000);
      const p = plot({ x: [40, 130], y: S.m === "d" ? [0, 2400] : [0, 100], xt: 10, yt: S.m === "d" ? 400 : 20, xl: ["vitesse équivalente (kt)", "equivalent airspeed (kt)"], yl: S.m === "d" ? ["traînée (N)", "drag (N)"] : ["puissance (kW)", "power (kW)"] });
      const v1 = vmd(GA, { W: S.w });
      const v0 = v1 / 3 ** 0.25;
      const k = y(v1) / v1;
      return p.ax + p.band(vs(GA, { W: S.w }), v1, "t3") + p.f(y, "s2", { a: vs(GA, { W: S.w }), w: 3 }) + p.v(vs(GA, { W: S.w }), "s0 d", "VS") + p.v(v0, "s3 d", "Vmp") + p.v(v1, "s4 d", "Vmd") + (S.m === "p" ? p.p([[40, k * 40], [130, k * 130]], "s4 d", 1.5) : "") + p.dot(v0, y(v0), 3) + p.dot(v1, y(v1), 4) + X(p.X((v0 + v1) / 2) + 50, p.t + p.h - 14, ["◂ second régime", "◂ back of the curve"], "u h");
    },
    r: (S) => { const v = vmd(GA, { W: S.w }); return [["Vmp", kt(v / 3 ** 0.25)], ["Vmd", kt(v)], ["Vmd / Vmp", nf(1.316, 2)], [["Finesse max", "Best L/D"], nf(drag(GA, v, { W: S.w }).ld, 1)]]; },
    c: ["Avion léger type Cessna 172, polaire simplifiée. Vmp : puissance minimale (autonomie d'un avion à hélice). Vmd = 1,32 Vmp : traînée minimale (finesse max, meilleur plané). En dessous de Vmd, ralentir demande davantage de poussée : le second régime.", "Light aircraft of the Cessna 172 class, simplified polar. Vmp: minimum power (endurance of a propeller aircraft). Vmd = 1.32 Vmp: minimum drag (best L/D, best glide). Below Vmd, flying slower needs more thrust: the back of the curve."],
  }],

  "pof/decrochage/decrochage": [{
    t: ["De l'écoulement collé au décrochage", "From attached flow to the stall"],
    s: { a: { l: ["Incidence", "Angle of attack"], min: 0, max: 24, step: 0.5, v: 8, u: "°" }, g: { l: ["Aile contaminée (givre)", "Contaminated wing (ice)"], b: true, v: false } },
    an: true,
    d: (S) => {
      const mx = S.g ? 11 : 15;
      const o = { amax: mx, soft: 4 };
      const sep = clamp((S.a - (mx - 5)) / 9, 0, 1); // separated share of the upper surface
      const [x, y, c] = [40, 235, 300];
      let s = foil(x, y, c, S.a, { t: 0.13 });
      const xs = 1 - sep * 0.92;
      for (let j = 0; j < 4; j++) { const up = 0.1 + j * 0.065; s += SP([[-8, y - 22 - j * 24], ...range(12, (i) => { const f = i / 11 - 0.08; const lift = f > xs ? (f - xs) * sep * 0.34 : 0; return foilPt(x, y, c, S.a, f, up + lift + 0.05 * sin(PI * clamp(f, 0, 1))); }), [396, y + S.a * 3.2 - j * 22 - sep * 78]], "s2", 1.4); }
      for (let j = 0; j < 2; j++) s += SP([[-8, y + 20 + j * 26], ...range(8, (i) => foilPt(x, y, c, S.a, i / 7, -0.09 - j * 0.09)), [396, y + 28 + S.a * 3.6 + j * 24]], "s2", 1.4);
      if (sep > 0.05) for (let i = 0; i < 6; i++) { const f = xs + ((i / 6 + S.T * 0.16) % 1) * (1.12 - xs); const p = foilPt(x, y, c, S.a, f, 0.075 + (f - xs) * 0.14 * sep); s += arc(p[0], p[1], 6 + sep * 12, S.T * 260 + i * 70, S.T * 260 + i * 70 + 280, "s1", 1.6); }
      if (S.g) s += range(7, (i) => { const p = foilPt(x, y, c, S.a, i * 0.022 - 0.01, 0.028 + i * 0.009); return C(p[0], p[1], 3.4, "t2 s2", 1); }).join("");
      const cl = clOf(S.a, o);
      const q = foilPt(x, y, c, S.a, 0.27);
      s += A(q[0], q[1], q[0], q[1] - cl * 78, 4, 4);
      const p = plot({ x: [0, 24], y: [0, 1.8], xt: 6, yt: 0.6, box: [440, 60, 180, 250], xl: ["incidence (°)", "AoA (°)"], yl: "CL", yf: (v) => nf(v, 1) });
      return s + p.ax + (S.g ? p.f((a) => clOf(a), "sm d", { w: 1.6 }) : "") + p.f((a) => clOf(a, o), "s2") + p.v(mx, "s1 d") + p.dot(S.a, cl, 1) + X(20, 30, S.a < mx - 5 ? ["écoulement collé", "attached flow"] : S.a <= mx ? ["décollement par le bord de fuite", "separation from the trailing edge"] : ["décrochage", "stall"], `b ${S.a > mx ? "c1" : S.a < mx - 5 ? "c4" : "c3"}`, 1.15);
    },
    r: (S) => { const o = { amax: S.g ? 11 : 15 }; const cl = clOf(S.a, o); return [["CL", nf(cl, 2)], ["CL max", nf(clOf(o.amax, o), 2)], [["Incidence critique", "Critical angle"], `${o.amax}°`], [["Marge", "Margin"], `${nf(o.amax - S.a, 1)}°`, S.a > o.amax ? "no" : S.a > o.amax - 3 ? "wa" : "ok"], [["VS augmente de", "VS increases by"], S.g ? `${nf((sqrt(clOf(15) / clOf(11, o)) - 1) * 100)} %` : "0 %"]]; },
    c: ["L'aile décroche à une incidence, pas à une vitesse. Une contamination de l'extrados réduit CL max et l'incidence critique : l'alerte de décrochage, réglée pour une aile propre, peut arriver trop tard.", "A wing stalls at an angle of attack, not at a speed. Contamination of the upper surface reduces CL max and the critical angle: a stall warning set for a clean wing may come too late."],
  }, {
    t: ["Vitesse de décrochage", "Stall speed"],
    s: { m: { l: ["Masse", "Mass"], min: 750, max: 1157, step: 10, v: 1157, u: "kg" }, b: { l: ["Inclinaison en palier", "Bank in level flight"], min: 0, max: 70, step: 1, v: 0, u: "°" }, f: { l: ["Volets", "Flaps"], o: [[0, ["Rentrés", "Up"]], [1, ["30°", "30°"]]], v: 0 } },
    d: (S) => {
      const base = S.f ? 40 : 48;
      const v = (b) => base * sqrt(S.m / 1157 / cos(b * rad));
      const p = plot({ x: [0, 70], y: [30, 90], xt: 10, yt: 10, xl: ["inclinaison (°)", "bank angle (°)"], yl: "VS (kt)" });
      const n = 1 / cos(S.b * rad);
      return p.ax + p.f(v, "s2", { w: 3 }) + p.hl(base, "sm d", ["1 g, masse maximale", "1 g, maximum mass"], "e") + p.v(S.b) + p.dot(S.b, v(S.b), 1, kt(v(S.b)), S.b > 45 ? "e" : "") + planeBack(190, 110, 150, S.b, { kind: "ga" }) + A(190, 110, 190 + sin(S.b * rad) * n * 34, 110 - cos(S.b * rad) * n * 34, 4, 3) + X(190, 196, `n = ${nf(n, 2)}`, "m b h");
    },
    r: (S) => { const n = 1 / cos(S.b * rad); const b = S.f ? 40 : 48; return [["n", nf(n, 2)], ["VS", kt(b * sqrt((S.m / 1157) * n)), "no"], [["Hausse due au virage", "Increase due to the turn"], `+${nf((sqrt(n) - 1) * 100)} %`], [["Effet de la masse", "Effect of mass"], `${nf((sqrt(S.m / 1157) - 1) * 100)} %`]]; },
    c: ["Cessna 172S : VS0 40 kt et VS1 48 kt indiqués à la masse maximale de 1 157 kg. VS varie comme la racine de la masse et du facteur de charge : +19 % à 45°, +41 % à 60°.", "Cessna 172S: VS0 40 kt and VS1 48 kt indicated at the maximum mass of 1,157 kg. VS varies with the square root of mass and load factor: +19% at 45°, +41% at 60°."],
  }],
  "pof/decrochage/hypersustentation": [{
    t: ["Effet des becs et des volets sur CL", "Effect of slats and flaps on CL"],
    s: { c: { l: ["Configuration", "Configuration"], o: [["l", ["Lisse", "Clean"]], ["s", ["Becs", "Slats"]], ["f", ["Volets", "Flaps"]], ["b", ["Becs + volets", "Slats + flaps"]], ["sp", ["Spoilers", "Spoilers"]]], v: "b" }, a: { l: ["Incidence", "Angle of attack"], min: -4, max: 26, step: 0.5, v: 8, u: "°" } },
    d: (S) => {
      const K = { l: { a0: -2.5, amax: 15 }, s: { a0: -2.5, amax: 23 }, f: { a0: -10, amax: 12 }, b: { a0: -10, amax: 20 }, sp: { a0: 1.5, amax: 15 } };
      const p = plot({ x: [-6, 28], y: [0, 3.2], xt: 6, yt: 1, box: [360, 40, 262, 320], xl: ["incidence (°)", "angle of attack (°)"], yl: "CL", yf: (v) => nf(v, 0) });
      const cl = clOf(S.a, K[S.c]);
      const names = { l: ["lisse", "clean"], s: ["becs", "slats"], f: ["volets", "flaps"], b: ["becs + volets", "slats + flaps"], sp: ["spoilers", "spoilers"] };
      const [x, y, c] = [40, 240, 250];
      const sl = S.c === "s" || S.c === "b", fl = S.c === "f" || S.c === "b" ? 35 : 0;
      let s = foil(x, y, c, S.a, { slat: sl, flap: fl, t: 0.13 });
      if (S.c === "sp") { const [a, b] = [foilPt(x, y, c, S.a, 0.62, 0.075), foilPt(x, y, c, S.a, 0.76, 0.22)]; s += L(...a, ...b, "s1", 4); }
      const stalled = S.a > K[S.c].amax;
      const q = foilPt(x, y, c, S.a, 0.3);
      s += A(q[0], q[1], q[0], q[1] - max(0, cl) * 60, stalled ? 1 : 4, 4, `CL ${nf(max(0, cl), 2)}`);
      for (const k of ["l", "s", "f", "b", "sp"]) if (k !== S.c) s += p.f((a) => (a < K[k].amax + 5 ? max(0, clOf(a, K[k])) : NaN), "sg", { w: 1.8 });
      return s + p.ax + p.f((a) => (a < K[S.c].amax + 6 ? max(0, clOf(a, K[S.c])) : NaN), "s2", { w: 3 }) + p.v(K[S.c].amax, "s1 d", names[S.c], K[S.c].amax > 14 ? "e" : "") + p.dot(S.a, max(0, cl), 1);
    },
    n: (S) => ({ l: ["Référence : aile lisse.", "Reference: clean wing."], s: ["Les becs prolongent la même droite vers une incidence plus forte : CL max augmente, l'assiette aussi.", "Slats extend the same line to a higher angle: CL max increases, and so does the pitch attitude."], f: ["Les volets décalent la courbe vers le haut et la gauche : plus de CL à la même incidence, décrochage à une incidence plus faible.", "Flaps shift the curve up and to the left: more CL at the same angle, stall at a lower angle."], b: ["Les deux effets s'ajoutent : CL max presque doublé.", "Both effects add up: CL max is almost doubled."], sp: ["Les spoilers cassent la portance et ajoutent de la traînée à la même incidence.", "Spoilers dump lift and add drag at the same angle."] })[S.c],
  }],
  "pof/decrochage/decrochage-special": [{
    t: ["L'autorotation, moteur de la vrille", "Autorotation, the engine of the spin"],
    i: [[["Décrochage dissymétrique", "Asymmetric stall"], ["Avion décroché avec du dérapage : l'aile basse (descendante) voit son incidence augmenter, l'aile haute la voit diminuer.", "Aircraft stalled with sideslip: the dropping wing sees its angle of attack increase, the rising wing sees it decrease."]], [["Autorotation", "Autorotation"], ["Au-delà de l'incidence critique, plus d'incidence donne moins de portance et plus de traînée : l'aile basse descend et recule encore plus. Le mouvement s'entretient seul.", "Beyond the critical angle, more angle means less lift and more drag: the lower wing drops and retreats even more. The motion sustains itself."]], [["Sortie de vrille", "Spin recovery"], ["Gaz réduits, ailerons au neutre, palonnier à fond contre la rotation, manche vers l'avant ; rotation arrêtée : palonnier au neutre, ressource douce. La procédure du manuel de l'avion prime.", "Power idle, ailerons neutral, full rudder against the rotation, stick forward; once rotation stops: rudder neutral, gentle pull-out. The procedure in the aircraft manual takes precedence."]], [["Décrochage profond", "Deep stall"], ["Avions à empennage en T : l'empennage passe dans le sillage de l'aile décrochée et perd son efficacité à piquer.", "T-tail aircraft: the tail falls in the wake of the stalled wing and loses its nose-down authority."]]],
    st: true, an: true,
    d: (S) => {
      const p = plot({ x: [0, 40], y: [0, 1.8], xt: 10, yt: 0.6, box: [400, 60, 220, 250], xl: ["incidence (°)", "angle of attack (°)"], yl: "CL, CD", yf: (v) => nf(v, 1) });
      const cl = (a) => (a > 20 ? max(0.5, clOf(a)) : clOf(a)), cd = (a) => 0.02 + (a > 12 ? 0.0011 * (a - 12) ** 2 : 0) + 0.0004 * a;
      const k = S.k;
      const lo = k === 1 ? 32 : 24, hi = k === 1 ? 17 : 16.5;
      if (k === 3) {
        const a = 28;
        return [["", 150]].map(() => P("M150 190L560 40V130L240 235Z", "t1") + X(470, 62, ["sillage décroché", "separated wake"], "m c1 b h")).join("") + G(plane(230, 230, 320, -a) + P("M-52-20L-60-24L-40-26L-34-22Z", "f0"), "") + X(60, 130, ["empennage en T\ndans le sillage", "T-tail in\nthe wake"], "b h") + A(60, 360, 180, 360, 0, 3, "V") + X(320, 415, ["incidence 25 à 35°, assiette presque plate, forte descente", "angle of attack 25 to 35°, almost level attitude, high sink rate"], "m u");
      }
      const rot = k === 2 ? max(0, 1 - (S.T % 7) / 4.5) : 1;
      const ang = k === 0 ? 0 : k === 2 ? -(S.T % 7 < 4.5 ? 700 * ((S.T % 7) / 4.5 - ((S.T % 7) / 4.5) ** 2 / 2) : 350) : -S.T * 130;
      let s = arc(190, 200, 140, 0, -300, "sg", 1.5) + planeTop(190, 200, 170, ang + 20, { kind: "ga" });
      const t1 = pol(190, 200, 118, ang + 20 - 81), t2 = pol(190, 200, 118, ang + 20 + 81);
      s += C(...t1, 9, "f1") + C(...t2, 9, "f4") + X(20, 380, ["● aile basse, intérieure", "● lower, inner wing"], "c1 b") + X(20, 380 + fs(1.4), ["● aile haute, extérieure", "● upper, outer wing"], "c4 b");
      if (k === 2) s += X(400, 370, rot > 0.05 ? ["palonnier à fond contre la\nrotation, manche avant", "full rudder against the\nrotation, stick forward"] : ["rotation arrêtée :\npalonnier au neutre", "rotation stopped:\nrudder neutral"], "b c2");
      return s + p.ax + p.f(cl, "s2", { lab: "CL", at: 37 }) + p.f((a) => cd(a) * 1.3, "s3", { lab: "CD", at: 36, lo: "e" }) + (k < 2 ? p.dot(lo, cl(lo), 1) + p.dot(hi, cl(hi), 4) + p.dot(lo, cd(lo) * 1.3, 1) + p.dot(hi, cd(hi) * 1.3, 4) : p.dot(24 - 14 * (1 - rot), cl(24 - 14 * (1 - rot)), 1) + p.dot(24 - 14 * (1 - rot), cd(24 - 14 * (1 - rot)) * 1.3, 1));
    },
  }],

  "pof/stabilite/longitudinale": [{
    t: ["Centrage et stabilité en tangage", "Centre of gravity and pitch stability"],
    s: { g: { l: ["Centrage", "Centre of gravity"], min: 10, max: 50, step: 1, v: 28, u: "% MAC" } },
    d: (S) => {
      const np = 42;
      const sl = -(np - S.g) / 100;
      const cm = (a) => sl * 0.09 * (a - 5) * 10 / 10;
      const p = plot({ x: [0, 12], y: [-0.25, 0.25], xt: 3, yt: 0.1, box: [420, 40, 200, 230], xl: ["incidence (°)", "AoA (°)"], yl: "Cm", yf: (v) => nf(v, 1) });
      const y = 190, s0 = 330, x0 = 205;
      const mac = (f) => x0 + 34 - f * 0.9; // nose to the right
      const down = clamp((np - S.g) * 0.9 + 6, -8, 34);
      let s = plane(x0, y, s0) + L(mac(0), y + 44, mac(100), y + 44, "s0", 3) + X(mac(50), y + 44 + fs(1.4), "MAC", "m u");
      s += A(mac(25), y, mac(25), y - 96, 4, 4, ["portance", "lift"], "") + A(mac(S.g), y, mac(S.g), y + 104, 0, 4, ["poids", "weight"], "e") + C(mac(S.g), y, 7, "fs s0", 2) + P(`M${mac(S.g)} ${y - 7}a7 7 0 0 1 7 7h-14a7 7 0 0 1 7 7z`, "f0") + A(x0 - 150, y - (down < 0 ? -2 : 8) - 4, x0 - 150, y - 8 + down * 2.2, 2, 3.4, ["déportance", "tail force"], "m") + L(mac(np), y - 30, mac(np), y + 36, "s1 d", 2) + X(mac(np) - 4, y - 36, ["point neutre", "neutral point"], "e c1 h");
      const st = np - S.g;
      return s + p.ax + p.hl(0, "sm") + p.f(cm, st > 0.5 ? "s4" : st < -0.5 ? "s1" : "s3", { w: 3 }) + p.dot(5, 0, 0) + X(520, 340, st > 0.5 ? ["stable", "stable"] : st < -0.5 ? ["instable", "unstable"] : ["neutre", "neutral"], `m b ${st > 0.5 ? "c4" : st < -0.5 ? "c1" : "c3"}`, 1.3) + X(520, 340 + fs(1.5), st > 0.5 ? ["une rafale qui cabre crée\nun moment à piquer", "a nose-up gust creates\na nose-down moment"] : st < -0.5 ? ["une rafale qui cabre crée\nun moment à cabrer", "a nose-up gust creates\na nose-up moment"] : ["aucun moment de rappel", "no restoring moment"], "m u");
    },
    r: (S) => [[["Marge statique", "Static margin"], `${nf(42 - S.g)} %`, S.g < 42 ? "ok" : "no"], [["Effort au manche", "Stick force"], S.g < 20 ? ["élevé", "high"] : S.g < 35 ? ["moyen", "medium"] : ["très faible", "very low"]], [["Déportance d'empennage", "Tail downforce"], S.g < 20 ? ["forte", "large"] : S.g < 35 ? ["moyenne", "medium"] : ["faible", "small"]], [["Vitesse de décrochage", "Stall speed"], S.g < 25 ? ["plus élevée", "higher"] : ["plus basse", "lower"]]],
    c: ["La pente de la courbe Cm–incidence doit être négative. Centrage avant : stable mais lourd, plus de déportance donc plus de traînée. Centrage arrière : économique, mais la marge statique diminue ; au-delà du point neutre l'avion est instable. Valeurs illustratives.", "The slope of the Cm–angle curve must be negative. Forward CG: stable but heavy, more tail downforce and so more drag. Aft CG: economical, but the static margin shrinks; behind the neutral point the aircraft is unstable. Illustrative values."],
  }],
  "pof/stabilite/laterale": [{
    t: ["Dérapage : effet dièdre et effet de girouette", "Sideslip: dihedral and weathercock effects"],
    s: { b: { l: ["Dérapage (vent de la droite)", "Sideslip (wind from the right)"], min: 0, max: 15, step: 0.5, v: 8, u: "°" }, d: { l: ["Dièdre", "Dihedral"], min: -5, max: 8, step: 0.5, v: 5, u: "°" }, k: { l: ["Vue", "View"], o: [["r", ["Arrière : roulis", "Rear: roll"]], ["y", ["Dessus : lacet", "Top: yaw"]]], v: "r" } },
    d: (S) => {
      if (S.k === "y") {
        const [x, y] = [320, 210];
        const F = S.b * 7;
        return planeTop(x, y, 300, 0, { kind: "ga" }) + range(5, (i) => A(x - 120 + i * 60 + sin(S.b * rad) * 190, 14, x - 120 + i * 60 + sin(S.b * rad) * 130, 14 + 58 * cos(S.b * rad), 2, 2)).join("") + (F > 1 ? A(x, y + 138, x - F, y + 138, 1, 4, ["force sur la dérive", "force on the fin"], "e") + AR(x, y - 20, 176, -14, -14 + min(60, S.b * 5), 4, 3.5) : "") + C(x, y - 20, 6, "f0") + X(x + 14, y - 22, "CG", "b h") + (F > 1 ? X(420, 330, ["la dérive, loin derrière le CG,\nramène le nez dans le vent", "the fin, far behind the CG,\nbrings the nose into wind"], "c4 b h") : "");
      }
      const [x, y] = [320, 200];
      const di = S.d;
      const half = 190;
      const da = S.b * di * rad * 1; // Δα ≈ β·Γ (deg·rad)
      const wing = (sg) => { const x1 = x + sg * half * cos(di * rad), y1 = y - 8 - half * sin(di * rad); const xm = x + sg * half * 0.62, ym = y - 8 - half * 0.62 * sin(di * rad); const lf = 60 + sg * da * 46; return L(x + sg * 18, y - 8, x1, y1, "s0", 7) + A(xm, ym, xm - sg * sin(di * rad) * lf, ym - lf, sg > 0 ? 4 : 1, 4); };
      const net = da;
      return wing(-1) + wing(1) + C(x, y, 30, "skin", 2) + L(x, y - 28, x, y - 88, "s0", 5) + range(4, (i) => A(630, 120 + i * 48, 630 - 24 - S.b * 5, 120 + i * 48, 2, 2)).join("") + X(630, 100, ["vent latéral", "sideways flow"], "e c2 b") + (abs(net) > 0.03 ? AR(x, y, 130, net > 0 ? 40 : -40, net > 0 ? 40 - min(80, 24 + net * 60) : -40 + min(80, 24 - net * 60), net > 0 ? 4 : 1, 4) : "") + X(x, 392, abs(net) < 0.03 ? ["pas de moment de roulis", "no rolling moment"] : net > 0 ? ["l'aile au vent gagne de l'incidence : l'avion s'incline à gauche, hors du dérapage", "the wing into the wind gains angle: the aircraft rolls left, out of the sideslip"] : ["dièdre négatif : l'avion s'incline vers le dérapage (instable)", "anhedral: the aircraft rolls into the sideslip (unstable)"], `m b ${net > 0.03 ? "c4" : net < -0.03 ? "c1" : ""}`);
    },
    r: (S) => [[["Δ incidence aile au vent", "Δ angle, windward wing"], `${nf(S.b * S.d * rad, 2)}°`], [["Moment de roulis", "Rolling moment"], S.d > 0 ? ["de rappel", "restoring"] : S.d < 0 ? ["aggravant", "adverse"] : ["nul", "none"], S.d > 0 ? "ok" : "no"]],
    c: ["La flèche et l'aile haute agissent comme un dièdre positif. Trop d'effet dièdre par rapport à la stabilité de route : roulis hollandais. L'inverse : instabilité spirale. L'amortisseur de lacet corrige le premier cas.", "Sweep and a high wing act like positive dihedral. Too much dihedral effect compared with directional stability: Dutch roll. The reverse: spiral instability. The yaw damper corrects the first case."],
  }],
  "pof/stabilite/commandes": [{
    t: ["Tabs et compensation aérodynamique", "Tabs and aerodynamic balance"],
    i: [[["Tab de compensation (trim)", "Trim tab"], ["Réglé par le pilote, il reste fixe quand la gouverne bouge. Il annule l'effort au manche à une vitesse donnée.", "Set by the pilot, it stays fixed when the control moves. It cancels the stick force at a given speed."]], [["Tab d'équilibrage (balance)", "Balance tab"], ["Lié à la structure fixe : il se braque en sens inverse de la gouverne et réduit l'effort.", "Linked to the fixed structure: it moves opposite to the control and reduces the force."]], [["Anti-tab", "Anti-balance tab"], ["Se braque dans le même sens que la gouverne : effort et efficacité augmentent. Utilisé sur les empennages monoblocs.", "Moves in the same direction as the control: force and effectiveness increase. Used on all-moving tailplanes."]], [["Servo-tab", "Servo tab"], ["Le manche ne commande que le tab ; la force du tab braque la gouverne. Peu efficace à basse vitesse.", "The stick moves only the tab; the tab force moves the control. Not very effective at low speed."]], [["Compensation par corne ou axe reculé", "Horn or inset hinge"], ["Une partie de la gouverne est en avant de la charnière : la pression y aide le pilote.", "Part of the control lies ahead of the hinge: the pressure there helps the pilot."]]],
    s: { d: { l: ["Braquage de la gouverne", "Control deflection"], min: -20, max: 20, step: 1, v: 12, u: "°" } },
    d: (S) => {
      const k = S.k;
      const y = 170, hx = 330;
      const horn = k === 4 ? 46 : 0;
      const tabA = [-14, -S.d * 0.9, S.d * 0.8, -S.d * 1.3, 0][k];
      const d = S.d;
      const lc = 190;
      let s = P(`M60 ${y}C60 ${y - 46} 180 ${y - 40} ${hx - horn} ${y - 26}V${y + 26}C180 ${y + 40} 60 ${y + 46} 60 ${y}Z`, "t0 s0", 1.8);
      const end = [hx + cos(d * rad) * lc, y + sin(d * rad) * lc];
      s += G(P(k === 4 ? `M${-horn + 4} 0Q${-horn + 4} -20 0 -22L${lc} -5V5L0 22Q${-horn + 4} 20 ${-horn + 4} 0Z` : `M0 -24L${lc} -5V5L0 24Q-14 0 0 -24Z`, "t2 s2", 1.8), `translate(${hx} ${y}) rotate(${d})`);
      if (k < 4) s += G(P("M0 -5L62 -1.5V1.5L0 5Z", "f1"), `translate(${end[0]} ${end[1]}) rotate(${d + tabA})`);
      s += C(hx, y, 5, "fs s0", 2) + X(hx, y + 52, ["charnière", "hinge"], "m u h");
      const Fg = -d * 3.4;
      const mx = hx + cos(d * rad) * lc * 0.55, my = y + sin(d * rad) * lc * 0.55;
      if (abs(d) > 1) s += A(mx, my - Math.sign(Fg) * 14, mx, my - Math.sign(Fg) * 14 + Fg * 1.3, 2, 3.5, ["pression sur la gouverne", "pressure on the control"], "");
      if (k < 4) { const f = -(d + tabA) * 1.4; const ex = end[0] + 40 * cos((d + tabA) * rad), ey = end[1] + 40 * sin((d + tabA) * rad); if (abs(f) > 2) s += A(ex, ey, ex, ey + f * 1.4, 1, 3, ["tab", "tab"], ""); }
      const raw = d * 1.0;
      const red = [d - 9, d * 0.45, d * 1.5, d * 0.18, d * 0.5][k];
      return s + bars([[["Sans dispositif", "Without device"], abs(raw), "f2"], [["Avec", "With"], abs(red), "f1"]], { x: 170, y: 320, w: 380, h: 90, max: 32, gap: 0.3, fmt: (v) => nf(v / 20 * 100) + " %" }) + X(20, 304, ["effort au manche", "stick force"], "u");
    },
    c: ["Vue en coupe de l'empennage et de sa gouverne. L'effort affiché est relatif, pour comparer les dispositifs.", "Section through the tail surface and its control. The force shown is relative, to compare the devices."],
  }],

  "pof/grande-vitesse/mach": [{
    t: ["Ondes de pression et cône de Mach", "Pressure waves and the Mach cone"],
    s: { m: { l: ["Mach", "Mach"], min: 0, max: 2.4, step: 0.05, v: 0.8, f: (v) => nf(v, 2) } },
    an: true,
    d: (S) => {
      const x0 = 420, y0 = 210, c = 52;
      let s = "";
      for (let i = 0; i < 14; i++) { const t = ((S.T * 0.8) % 1) + i; const r = t * c; const x = x0 - S.m * c * t; if (r < 420) s += C(x, y0, r, "s2", max(0.6, 2 - i * 0.12)); }
      if (S.m > 1) { const mu = Math.asin(1 / S.m); const len = 430; s += L(x0, y0, x0 - len * cos(mu), y0 - len * sin(mu), "s1", 3) + L(x0, y0, x0 - len * cos(mu), y0 + len * sin(mu), "s1", 3) + arc(x0, y0, 86, -90, -90 + mu / rad, "s1", 2) + X(x0 - 96, y0 - 14, `μ = ${nf(mu / rad)}°`, "e b c1 h"); }
      return `<clipPath id="mc"><rect width="640" height="420"/></clipPath><g clip-path="url(#mc)">${s}</g>` + plane(x0 - 24, y0, 52) + X(20, 32, S.m === 0 ? ["avion immobile", "aircraft at rest"] : S.m < 0.75 ? ["subsonique : les ondes précèdent l'avion", "subsonic: the waves travel ahead of the aircraft"] : S.m < 1 ? ["transsonique : les ondes s'accumulent devant", "transonic: the waves pile up ahead"] : S.m < 1.2 ? ["transsonique : onde de choc normale", "transonic: normal shock wave"] : ["supersonique : tout le son reste dans le cône", "supersonic: all the sound stays inside the cone"], `b h ${S.m >= 1 ? "c1" : ""}`, 1.1);
    },
    r: (S) => [[["TAS au niveau de la mer", "TAS at sea level"], kt(S.m * sound(0))], [["TAS au FL360", "TAS at FL360"], kt(S.m * sound(36000))], [["Demi-angle de Mach", "Mach angle"], S.m > 1 ? `${nf(Math.asin(1 / S.m) / rad, 1)}°` : "–"]],
    c: ["Vitesse du son : a = 38,95 √T (kt, T en kelvins), 661 kt à 15 °C et 574 kt à −56,5 °C. Elle ne dépend que de la température. sin μ = 1/M.", "Speed of sound: a = 38.95 √T (kt, T in kelvins), 661 kt at 15 °C and 574 kt at −56.5 °C. It depends on temperature only. sin μ = 1/M."],
  }, {
    t: ["Naissance des ondes de choc sur l'aile", "How shock waves form on the wing"],
    s: { m: { l: ["Mach de vol", "Flight Mach"], min: 0.6, max: 1.15, step: 0.01, v: 0.8, f: (v) => nf(v, 2) } },
    d: (S) => {
      const m = S.m, [x, y, c] = [130, 230, 380];
      const mc = 0.72, ml = 0.79;
      const up = m <= mc ? 0 : clamp(0.42 + (m - mc) * 2.1, 0.42, 1);
      const lo = m <= ml ? 0 : clamp(0.45 + (m - ml) * 3.2, 0.45, 1);
      const pocket = (f, sg, col) => { const a = 0.16, h = clamp((f - 0.3) * 0.62, 0.08, 0.42); return P(`M${x + a * c} ${y - sg * 22}Q${x + (a + 0.05) * c} ${y - sg * (22 + h * c)} ${x + f * c} ${y - sg * (18 + h * c)}L${x + f * c} ${y - sg * (sg > 0 ? 22 : 10) * (1.1 - f)}Z`, col); };
      let s = "";
      if (up) s += pocket(up, 1, "t1");
      if (lo) s += pocket(lo, -1, "t1");
      for (let i = -4; i <= 4; i++) if (i) s += P(`M0 ${y + i * 34}C100 ${y + i * 34} 160 ${y + i * 34 + Math.sign(i) * 14} 320 ${y + i * 34 + Math.sign(i) * 13}S560 ${y + i * 34} 640 ${y + i * 34}`, "s2 o5", 1.1);
      s += foil(x, y, c, 0, { t: 0.11, m: 0.015 });
      const shock = (f, sg) => { const h = clamp((f - 0.3) * 0.62, 0.08, 0.42) * c + 14; const xx = x + f * c; return L(xx, y - sg * 8, xx, y - sg * (18 + h), "s1", 4); };
      if (up) s += shock(up, 1);
      if (lo) s += shock(lo, -1);
      if (up > 0.5 && up < 1) s += range(4, (i) => arc(x + up * c + 18 + i * 22, y - 26 - i * 2, 8 + i, i * 60, i * 60 + 280, "s3", 1.5)).join("");
      if (m > 1) s += P(`M${x - 34 / (m - 0.9) * 0.2} ${y}Q${x + 6} ${y - 90} ${x + 90} ${y - 200}M${x - 34 / (m - 0.9) * 0.2} ${y}Q${x + 6} ${y + 90} ${x + 90} ${y + 190}`, "s1", 4) + X(x - 30, y - 120, ["onde d'étrave", "bow wave"], "e c1 b h");
      const msg = m < mc ? ["entièrement subsonique : M < Mcrit", "fully subsonic: M < Mcrit"] : m < 0.84 ? ["poche supersonique sur l'extrados, fermée par un choc", "supersonic pocket on the upper surface, closed by a shock"] : m < 1 ? ["chocs sur les deux faces, décollement derrière le choc", "shocks on both faces, separation behind the shock"] : ["écoulement presque partout supersonique", "supersonic flow almost everywhere"];
      return s + X(20, 32, msg, `b h ${m < mc ? "c4" : "c1"}`, 1.1) + (up ? X(x + 0.3 * c, y - 62, "M > 1", "m c1 b h") : "");
    },
    r: (S) => [["Mcrit", nf(0.72, 2)], [["Position du choc extrados", "Upper shock position"], S.m > 0.72 ? `${nf(clamp(0.42 + (S.m - 0.72) * 2.1, 0.42, 1) * 100)} %` : "–"], [["Centre de pression", "Centre of pressure"], S.m < 0.75 ? "25 %" : S.m < 1 ? `${nf(25 + (S.m - 0.75) * 80)} %` : "≈ 50 %"]],
    c: ["Le choc recule avec le Mach et le centre de pression recule de 25 % vers 50 % de la corde : l'avion pique (tuck under), d'où le Mach trim. Représentation qualitative d'un profil classique.", "The shock moves aft with Mach and the centre of pressure moves from 25% towards 50% of the chord: the aircraft pitches down (tuck under), hence the Mach trim. Qualitative picture of a conventional section."],
  }],
  "pof/grande-vitesse/fleche": [{
    t: ["Pourquoi la flèche retarde les chocs", "Why sweep delays shock waves"],
    s: { a: { l: ["Flèche", "Sweep"], min: 0, max: 50, step: 1, v: 32, u: "°" }, m: { l: ["Mach de vol", "Flight Mach"], min: 0.5, max: 0.95, step: 0.01, v: 0.85, f: (v) => nf(v, 2) } },
    d: (S) => {
      const a = S.a * rad, [x, y] = [120, 100];
      const w = 430, ch = 110;
      const pt = (u, v) => [x + u * cos(a), y + u * sin(a) + v];
      const mid = pt(210, 40);
      const V = 150 * S.m / 0.85;
      const n = [mid[0] + V * cos(a) * sin(a), mid[1] + V * cos(a) * cos(a)];
      // free stream points down the page
      let s = PG([pt(0, 0), pt(w, 0), pt(w, ch * 0.7), pt(0, ch)], "skin", 1.8) + R(20, 20, 90, 400, "t0") + L(110, 20, 110, 420, "s0", 1.6) + X(64, 220, ["fuselage", "fuselage"], "m u", 1, -90);
      s += A(mid[0], mid[1], mid[0], mid[1] + V, 0, 4, `M ${nf(S.m, 2)}`, "") + A(mid[0], mid[1], mid[0] - V * cos(a) * sin(a), mid[1] + V * cos(a) * cos(a), 1, 4, `M⊥ ${nf(S.m * cos(a), 2)}`, "e") + (S.a > 3 ? A(mid[0], mid[1], mid[0] + V * sin(a) * cos(a), mid[1] + V * sin(a) * sin(a), 2, 3, ["le long de l'aile", "along the wing"], "") : "");
      void n;
      return s;
    },
    r: (S) => { const mn = S.m * cos(S.a * rad); return [[["Mach perpendiculaire", "Normal Mach"], nf(mn, 3), mn < 0.72 ? "ok" : "no"], [["Mcrit du profil", "Section Mcrit"], nf(0.72, 2)], [["Mcrit de l'aile ≈", "Wing Mcrit ≈"], nf(0.72 / cos(S.a * rad), 2)], [["Pente de CL", "CL slope"], `${nf(cos(S.a * rad) * 100)} %`]]; },
    c: ["Seule la composante perpendiculaire au bord d'attaque crée la portance et les surpressions. En théorie Mcrit est divisé par cos Λ ; en pratique le gain est d'environ la moitié. Contreparties : CL max réduit, écoulement vers les extrémités qui décrochent en premier (cabrage), besoin de becs.", "Only the component perpendicular to the leading edge creates lift and local acceleration. In theory Mcrit is divided by cos Λ; in practice the gain is about half. Drawbacks: lower CL max, flow towards the tips which stall first (pitch-up), slats required."],
  }, {
    t: ["Profil classique et profil supercritique", "Conventional and supercritical sections"],
    s: { p: { l: ["Profil", "Section"], o: [["c", ["Classique", "Conventional"]], ["s", ["Supercritique", "Supercritical"]]], v: "s" } },
    d: (S) => {
      const sc = S.p === "s";
      const p = plot({ x: [0, 1], y: [-1.4, 1], xt: 0.25, box: [90, 30, 500, 220], xl: ["corde", "chord"], yl: "", xf: (v) => `${nf(v * 100)} %` });
      const flip = (pts) => pts.map(([a, b]) => [a, -b]);
      const up = sc ? [[0, 1], [0.03, -0.75], [0.1, -0.85], [0.3, -0.84], [0.6, -0.8], [0.63, -0.38], [0.8, -0.1], [1, 0.2]] : [[0, 1], [0.05, -0.6], [0.2, -1.0], [0.4, -1.28], [0.43, -0.3], [0.7, -0.05], [1, 0.2]];
      const low = sc ? [[0, 1], [0.05, 0.1], [0.3, -0.22], [0.55, -0.1], [0.75, 0.34], [0.92, 0.42], [1, 0.2]] : [[0, 1], [0.05, 0.1], [0.3, -0.22], [0.6, -0.1], [1, 0.2]];
      const y0 = 340;
      const shape = sc ? `M90 ${y0}C92 ${y0 - 40} 160 ${y0 - 42} 300 ${y0 - 41}S540 ${y0 - 22} 590 ${y0 + 12}C560 ${y0 + 2} 520 ${y0 + 2} 460 ${y0 + 20}S300 ${y0 + 46} 220 ${y0 + 40}S92 ${y0 + 30} 90 ${y0}Z` : `M90 ${y0}C100 ${y0 - 34} 220 ${y0 - 54} 320 ${y0 - 48}S520 ${y0 - 18} 590 ${y0 + 2}C480 ${y0 + 14} 330 ${y0 + 26} 240 ${y0 + 24}S96 ${y0 + 20} 90 ${y0}Z`;
      const xs = sc ? 0.615 : 0.415;
      return p.ax + p.hl(0, "sm") + p.hl(0.52, "s1 d", ["vitesse locale M = 1", "local speed M = 1"], "e") + SP(flip(up).map(([a, b]) => [p.X(a), p.Y(b)]), "s2", 3) + SP(flip(low).map(([a, b]) => [p.X(a), p.Y(b)]), "s3", 2.4) + X(p.X(0.15), p.Y(1) + (sc ? 26 : 34), ["extrados", "upper"], "c2 b h") + X(p.X(0.82), p.Y(-0.52), ["intrados", "lower"], "c3 b h") + P(shape, "skin", 1.8) + L(p.X(xs), y0 - 44, p.X(xs), y0 - (sc ? 74 : 108), "s1", sc ? 3 : 6) + X(p.X(xs) + 8, y0 - 54, sc ? ["choc faible, reculé", "weak shock, far aft"] : ["choc fort", "strong shock"], "c1 b h") + X(20, 30, ["dépression ↑", "suction ↑"], "u");
    },
    n: (S) => (S.p === "s" ? ["Extrados aplati : la dépression reste en plateau et le choc est faible et reculé. L'arrière cambré de l'intrados fournit une partie de la portance (chargement arrière).", "Flattened upper surface: suction stays on a plateau and the shock is weak and far aft. The cambered rear lower surface provides part of the lift (aft loading)."] : ["L'air accélère jusqu'au maître-couple : pic de dépression, choc fort, décollement et forte traînée d'onde.", "The air accelerates up to the thickest point: suction peak, strong shock, separation and high wave drag."]),
  }],
  "pof/grande-vitesse/coffin": [{
    t: ["Domaine de vol à haute altitude", "Flight envelope at high altitude"],
    s: { w: { l: ["Masse", "Mass"], min: 160, max: 280, step: 5, v: 250, u: "t" }, n: { l: ["Facteur de charge", "Load factor"], min: 1, max: 1.8, step: 0.05, v: 1.3, u: "g" } },
    d: (S) => {
      const p = plot({ x: [100, 560], y: [0, 480], xt: 100, yt: 100, xl: ["vitesse vraie (kt)", "true airspeed (kt)"], yl: ["niveau de vol", "flight level"] });
      const lowM = (fl, n) => { // low-speed buffet, CL falling with Mach
        let v = vs(JET, { W: S.w * 1000, ft: fl * 100, n, clmax: 1.35 });
        for (let i = 0; i < 12; i++) { const m = v / sound(fl * 100); v = lerp(v, vs(JET, { W: S.w * 1000, ft: fl * 100, n, clmax: max(0.35, 1.35 - max(0, m - 0.3) * 1.15) }), 0.5); }
        return v;
      };
      const hi = (fl) => min(tas(340, fl * 100).tas, 0.89 * sound(fl * 100));
      const fls = range(91, (i) => i * 5);
      const top = (n) => fls.reduce((t, f) => (lowM(f, n) < hi(f) ? f : t), 0);
      const c1 = top(1), c2 = top(S.n);
      const lo1 = fls.filter((f) => f <= c1), lo2 = fls.filter((f) => f <= c2);
      return p.ax + PG([...lo2.map((f) => [p.X(lowM(f, S.n)), p.Y(f)]), ...lo2.slice().reverse().map((f) => [p.X(hi(f)), p.Y(f)])], "t4") + p.p(lo1.map((f) => [lowM(f, 1), f]), "s2", 2.6) + p.p(lo2.map((f) => [lowM(f, S.n), f]), "s1 d", 2.4) + p.p(fls.filter((f) => f <= c1 + 5).map((f) => [hi(f), f]), "s3", 2.6) + p.hl(c1, "sm d") + p.hl(c2, "s1 d") + X(p.X(lowM(120, 1)) - 6, p.Y(120), ["buffet basse\nvitesse 1 g", "low-speed\nbuffet 1 g"], "e c2 b h") + X(p.X(hi(80)) + 6, p.Y(60), "VMO", "c3 b h") + X(p.X(hi(330)) + 6, p.Y(330), "MMO", "c3 b h") + X(p.l + 8, p.Y(c1) - 5, [`plafond aérodynamique 1 g : FL${nf(c1)}`, `1 g aerodynamic ceiling: FL${nf(c1)}`], "h") + X(p.l + 8, p.Y(c2) + fs(1.2), [`plafond à ${nf(S.n, 2)} g : FL${nf(c2)}`, `ceiling at ${nf(S.n, 2)} g: FL${nf(c2)}`], "c1 b h");
    },
    r: (S) => [[["Inclinaison équivalente", "Equivalent bank"], S.n > 1 ? `${nf(Math.acos(1 / S.n) / rad)}°` : "0°"], [["Marge utilisée à 1,3 g", "Margin used at 1.3 g"], ["virage à 40° d'inclinaison", "40° banked turn"]]],
    c: ["Plus on monte, plus la vitesse de décrochage (en TAS) augmente et plus la vitesse limite en Mach diminue : les deux courbes se rejoignent au « coffin corner ». Le plafond opérationnel garde une marge de 1,3 g avant buffet. Modèle simplifié, valeurs indicatives.", "The higher you climb, the higher the stall speed (as TAS) and the lower the Mach-limited speed: both curves meet at the coffin corner. The operational ceiling keeps a 1.3 g margin before buffet. Simplified model, indicative values."],
  }],

  "pof/limitations/enveloppe": [{
    t: ["Diagramme de manœuvre et de rafales", "Manoeuvring and gust envelope"],
    s: { w: { l: ["Masse", "Mass"], min: 800, max: 1157, step: 10, v: 1157, u: "kg" }, u: { l: ["Rafale", "Gust"], min: 0, max: 50, step: 5, v: 25, u: "ft/s" }, v: { l: ["Vitesse", "Speed"], min: 40, max: 163, step: 1, v: 110, u: "kt" } },
    d: (S) => {
      const s1 = 53 * sqrt(S.w / 1157); // 1 g stall, CAS
      const NM = 3.8, va = s1 * sqrt(NM);
      const p = plot({ x: [0, 180], y: [-2.5, 5], xt: 20, yt: 1, xl: ["vitesse (kt)", "speed (kt)"], yl: "n (g)" });
      const pos = (v) => min(NM, (v / s1) ** 2), neg = (v) => max(-1.52, -0.7 * (v / s1) ** 2);
      const g = (v, u) => 1 + (0.7 * 1.225 * (v * KT) * (u * 0.3048) * 4.8) / (2 * (S.w * G0) / 16.2);
      const n = g(S.v, S.u);
      const nl = pos(S.v) < NM ? pos(S.v) : 99;
      const res = min(n, nl);
      return p.ax + PG([...range(41, (i) => [p.X((i / 40) * 163), p.Y(pos((i / 40) * 163))]), ...range(41, (i) => [p.X(163 - (i / 40) * 163), p.Y(neg(163 - (i / 40) * 163))])], "t4 s0", 2) + p.hl(1, "sm d") + p.v(va, "s4 d", "VA") + p.v(129, "s3 d", "VNO", "m lo") + p.v(163, "s1 d", "VNE") + p.v(s1, "sm d", "VS1", "m lo") + (S.u ? p.f((v) => g(v, S.u), "s1", { w: 2, b: 163 }) + p.f((v) => 2 - g(v, S.u), "s1", { w: 2, b: 163 }) : "") + p.dot(S.v, min(res, 5), res > NM ? 1 : 2, `${nf(res, 1)} g`, S.v > 130 ? "e" : "") + X(p.X(20), p.Y(-1.9), ["décroche avant\nde casser", "stalls before\nit breaks"], "c4 b h");
    },
    r: (S) => { const s1 = 53 * sqrt(S.w / 1157); return [["VS1", kt(s1)], [`VA = VS1 √${nf(3.8, 1)}`, kt(s1 * sqrt(3.8)), "ok"], [["Limite positive", "Positive limit"], `+${nf(3.8, 1)} g`], [["Limite négative", "Negative limit"], `−${nf(1.52, 2)} g`]]; },
    c: ["Catégorie normale : +3,8 / −1,52 g (charge limite), rupture à 1,5 fois la charge limite. Sous VA, l'aile décroche avant de dépasser la charge limite. VA diminue avec la masse : un avion léger prend plus de g dans la même rafale. Cas d'un avion léger, calcul simplifié en CAS.", "Normal category: +3.8 / −1.52 g (limit load), failure at 1.5 times the limit load. Below VA, the wing stalls before exceeding the limit load. VA falls with mass: a light aircraft takes more g in the same gust. Light aircraft case, simplified calculation in CAS."],
  }],
  "pof/limitations/flottement": [{
    t: ["Inversion d'ailerons et flottement", "Aileron reversal and flutter"],
    s: { v: { l: ["Vitesse / vitesse d'inversion", "Speed / reversal speed"], min: 20, max: 115, step: 1, v: 60, u: "%" }, m: { l: ["Phénomène", "Phenomenon"], o: [["i", ["Inversion d'ailerons", "Aileron reversal"]], ["f", ["Flottement", "Flutter"]]], v: "i" } },
    an: true,
    d: (S) => {
      const q = (S.v / 100) ** 2;
      if (S.m === "f") {
        const g = S.v > 85 ? min(1, (S.v - 85) / 18) : 0;
        const amp = S.v > 85 ? 0.25 + g : 0.3 * exp1(-((S.T % 4) * (1.2 - S.v / 100)));
        const w = S.T * 9;
        const bend = sin(w) * amp * 46, tw = sin(w - PI / 2) * amp * 11;
        const p = plot({ x: [0, 4], y: [-1, 1], box: [60, 300, 520, 100], xl: ["temps", "time"], grid: false });
        return foil(150, 170 - bend, 320, tw, { t: 0.12 }) + L(60, 170, 600, 170, "sm d", 1) + A(310, 170 - bend, 310, 170 - bend - cos(w) * 40 * amp, 1, 3) + p.ax + p.f((t) => (S.v > 85 ? min(1, 0.12 * Math.exp(t * g)) : 0.9 * Math.exp(-t * (1.2 - S.v / 100) * 1.4)) * sin(t * 14), S.v > 85 ? "s1" : "s4", { n: 220, w: 2 }) + X(20, 34, S.v > 85 ? ["amortissement négatif : l'oscillation s'amplifie jusqu'à la rupture", "negative damping: the oscillation grows until failure"] : ["l'oscillation s'amortit", "the oscillation dies out"], `b ${S.v > 85 ? "c1" : "c4"}`);
      }
      const tw = -q * 9;
      const [x, y, c] = [60, 190, 330];
      const eff = 1 - q;
      const p = plot({ x: [20, 115], y: [-0.4, 1], xt: 20, yt: 0.5, box: [440, 60, 180, 240], xl: ["vitesse (%)", "speed (%)"], yl: ["efficacité", "effectiveness"], yf: (v) => nf(v, 1) });
      return foil(x, y, c, 0, { cls: "sg", t: 0.12 }) + foil(x + 6, y, c, tw, { flap: 15, t: 0.12 }) + A(x + 280, y + 30, x + 280, y - 44, 2, 3, ["aileron baissé", "aileron down"], "e") + A(x + 90, y, x + 90, y - eff * 90, eff > 0 ? 4 : 1, 4, ["portance résultante", "resulting lift"], "") + X(60, 340, [`torsion de l'aile : ${nf(-tw, 1)}° à piquer`, `wing twist: ${nf(-tw, 1)}° nose down`], "b") + p.ax + p.f((v) => 1 - (v / 100) ** 2, "s2") + p.hl(0, "sm") + p.dot(S.v, eff, 1);
    },
    n: (S) => (S.m === "i" ? ["L'aileron baissé pousse l'arrière de l'aile vers le haut et la tord à piquer. À la vitesse d'inversion la perte de portance due à la torsion annule l'effet de l'aileron ; au-delà il agit à l'envers. Remèdes : aile rigide, ailerons intérieurs, spoilers.", "The lowered aileron pushes the rear of the wing up and twists it nose down. At the reversal speed the lift lost by twisting cancels the aileron's effect; beyond it acts the wrong way. Remedies: stiff wing, inboard ailerons, spoilers."] : ["Couplage entre flexion et torsion entretenu par l'air. Remèdes : masses d'équilibrage en avant de la charnière, rigidité, respect de VNE, VMO et MMO.", "Coupling of bending and twisting fed by the airflow. Remedies: mass balance ahead of the hinge, stiffness, respecting VNE, VMO and MMO."]),
  }],

  "pof/helices/helice": [{
    t: ["Incidence de la pale", "Blade angle of attack"],
    s: { b: { l: ["Calage de la pale", "Blade angle"], min: 10, max: 50, step: 0.5, v: 20, u: "°" }, v: { l: ["Vitesse vraie", "True airspeed"], min: 0, max: 250, step: 5, v: 90, u: "kt" }, n: { l: ["Régime", "RPM"], min: 1000, max: 2700, step: 50, v: 2400, u: ["tr/min", "rpm"] } },
    d: (S) => {
      const r = 0.75 * 0.965;
      const U = (S.n / 60) * 2 * PI * r, V = S.v * KT;
      const phi = atan2(V, U) / rad, a = S.b - phi;
      const k = 1.85;
      const [x, y] = [90, 350];
      let s = A(x + U * k, y, x, y, 2, 3) + X(x + (U * k) / 2, y + fs(1.6), [`rotation ${nf(U)} m/s`, `rotation ${nf(U)} m/s`], "m c2 b") + (V > 1 ? A(x + U * k, y - V * k, x + U * k, y, 3, 3) + X(x + U * k + 8, y - (V * k) / 2, [`avancement\n${nf(V)} m/s`, `forward\n${nf(V)} m/s`], "c3 b") : "") + A(x + U * k, y - V * k, x, y, 1, 3.5) + X(x + U * k * 0.6, y - V * k * 0.6 - 26, ["vent relatif", "relative airflow"], "m c1 b h");
      const st = a > 15 || a < -4;
      // blade section at the tail of the triangle, moving left
      s += G(foil(0, 0, 130, 0, { t: 0.11 }), `translate(${x} ${y}) rotate(${-S.b})`) + L(x, y, x + 290 * cos(S.b * rad), y - 290 * sin(S.b * rad), "sm d", 1.2);
      s += angleMark(x, y, 270, 90, 90 - S.b, `β ${nf(S.b)}°`) + (abs(a) > 1.5 ? angleMark(x, y, 190, 90 - phi, 90 - S.b, `α ${nf(a, 1)}°`, a > 0 ? "s4" : "s1") : "");
      s += X(20, 30, st ? (a > 0 ? ["pale décrochée : pas trop grand pour cette vitesse", "blade stalled: pitch too coarse for this speed"] : ["incidence négative : l'hélice freine (moulinet)", "negative angle: the propeller brakes (windmilling)"]) : a < 2 ? ["incidence faible : peu de traction", "small angle: little thrust"] : ["bonne incidence", "good angle of attack"], `b h ${st ? "c1" : a < 2 ? "c3" : "c4"}`);
      const eta = (v, b) => { const f = atan2(v * KT, U) / rad; const al = b - f; if (al < 0.2) return 0; const cl = clOf(al, { a0: -1 }), cd = 0.012 + 0.012 * cl * cl + (al > 12 ? 0.004 * (al - 12) ** 1.6 : 0); const g = Math.atan(cd / cl); return max(0, tan(f * rad) / tan(f * rad + g)) * 0.92; };
      const p = plot({ x: [0, 250], y: [0, 1], xt: 100, yt: 0.5, box: [470, 60, 150, 120], xl: ["vitesse (kt)", "speed (kt)"], yl: ["rendement", "efficiency"], yf: (v) => nf(v, 1) });
      return s + p.ax + p.f((v) => eta(v, S.b), "s0", { n: 120 }) + p.dot(S.v, eta(S.v, S.b), 1);
    },
    r: (S) => { const U = (S.n / 60) * 2 * PI * 0.724, V = S.v * KT; const a = S.b - atan2(V, U) / rad; return [[["Angle d'avance", "Helix angle"], `${nf(S.b - a, 1)}°`], [["Incidence de pale", "Blade angle of attack"], `${nf(a, 1)}°`, a > 15 || a < 0 ? "no" : a < 2 ? "wa" : "ok"], [["Pas géométrique", "Geometric pitch"], `${nf(2 * PI * 0.724 * tan(S.b * rad), 2)} m`], [["Vitesse en bout de pale", "Tip speed"], `Mach ${nf(sqrt(((S.n / 60) * PI * 1.93) ** 2 + V * V) / 340, 2)}`]]; },
    c: ["Section aux trois quarts du rayon, hélice de 1,93 m. L'incidence de la pale est le calage moins l'angle d'avance. À calage fixe, une seule vitesse donne le meilleur rendement ; l'hélice à calage variable garde l'incidence optimale : petit pas au décollage, grand pas en croisière.", "Section at three-quarter radius, 1.93 m propeller. Blade angle of attack is the blade angle minus the helix angle. With fixed pitch only one speed gives best efficiency; a variable-pitch propeller keeps the best angle: fine pitch for take-off, coarse pitch in cruise."],
  }],
  "pof/helices/effets-helice": [{
    t: ["Pourquoi l'avion tire à gauche", "Why the aircraft pulls to the left"],
    i: [[["Souffle hélicoïdal", "Slipstream"], ["Le souffle tourne autour du fuselage et frappe la dérive par la gauche : lacet à gauche. Fort à basse vitesse et pleine puissance.", "The slipstream spirals around the fuselage and strikes the fin from the left: yaw to the left. Strong at low speed and full power."]], [["Couple de renversement", "Torque reaction"], ["Le moteur entraîne l'hélice à droite, la réaction incline l'avion à gauche ; au sol la roue gauche est plus chargée et freine davantage.", "The engine turns the propeller to the right, the reaction rolls the aircraft left; on the ground the left wheel carries more load and drags more."]], [["Traction dissymétrique (facteur P)", "Asymmetric blade effect (P-factor)"], ["Aux fortes incidences, la pale descendante (à droite) avance plus vite et avec plus d'incidence que la pale montante : le point d'application de la traction se décale à droite.", "At high angle of attack the down-going blade (right) moves faster and at a higher angle than the up-going blade: the thrust line shifts to the right."]], [["Précession gyroscopique", "Gyroscopic precession"], ["Une force appliquée au disque agit 90° plus loin dans le sens de rotation. Lever la queue (avion à train classique) : lacet à gauche.", "A force applied to the disc acts 90° later in the direction of rotation. Raising the tail (tailwheel aircraft): yaw to the left."]]],
    an: true,
    d: (S) => {
      const k = S.k, w = S.T * 260;
      const prop = (x, y, r) => C(x, y, r, "t0 sm", 1) + [0, 180].map((q) => G(P(`M-5 0C-9 ${-r * 0.4} -7 ${-r * 0.8} -3 ${-r}H4C8 ${-r * 0.7} 7 ${-r * 0.3} 5 0Z`, "f0"), `translate(${x} ${y}) rotate(${w + q})`)).join("") + C(x, y, 11, "skin", 2) + AR(x, y, r + 14, 20, 75, 0, 2.4);
      if (k === 0) { let s = planeTop(320, 225, 330, 0, { kind: "ga" }); for (let i = 0; i < 3; i++) s += PL(range(60, (j) => { const t = j / 59; const q = t * 9 + (i * 2 * PI) / 3 + S.T * 4; return [320 + sin(q) * (24 + 26 * (1 - t)), 66 + t * 320]; }), "s2", 2); return s + A(282, 380, 314, 372, 1, 4) + A(334, 372, 410, 372, 1, 4, ["force sur la dérive", "force on the fin"]) + AR(320, 210, 176, 20, -26, 1, 3.5) + X(150, 40, ["lacet à gauche", "yaw to the left"], "m b c1"); }
      if (k === 1) return X(20, 30, ["avion vu de l'arrière", "aircraft seen from behind"], "u") + G(planeBack(0, 0, 420, 0, { kind: "ga" }), "translate(320 220) rotate(-7)") + AR(320, 200, 74, -60, 70, 2, 4) + X(410, 150, ["hélice à droite", "propeller to the right"], "c2 b h") + AR(320, 200, 170, 50, -58, 1, 4) + X(150, 84, ["réaction : roulis à gauche", "reaction: roll to the left"], "m c1 b h") + ground(330) + A(226, 372, 226, 338, 1, 4, ["charge +", "load +"], "") + A(414, 356, 414, 340, 4, 3, ["charge −", "load −"], "");
      if (k === 2) { const y = 210; return prop(320, y, 120) + X(320, 30, ["vue du poste de pilotage, avion cabré", "seen from the cockpit, nose high"], "m u") + A(440, y, 560, y, 1, 6, "") + X(500, y - 18, ["pale descendante\nplus de traction", "down-going blade\nmore thrust"], "m c1 b h") + A(200, y, 150, y, 2, 4, "") + X(130, y - 18, ["pale montante\nmoins de traction", "up-going blade\nless thrust"], "m c2 b h") + C(362, y, 7, "f3") + X(320, 390, ["● traction résultante décalée à droite : lacet à gauche", "● resulting thrust shifted right: yaw to the left"], "m b c3"); }
      const y = 215; return prop(320, y, 120) + A(320, 40, 320, 92, 2, 5) + X(334, 56, ["1. force appliquée : la queue se lève,\nle haut du disque est poussé vers l'avant", "1. applied force: the tail rises,\nthe top of the disc is pushed forward"], "c2 b h") + AR(320, y, 96, 5, 85, 3, 3) + A(500, y, 446, y, 1, 5) + X(506, y - 12, ["2. effet\n90° plus loin", "2. effect\n90° later"], "c1 b h") + X(320, 400, ["le côté droit du disque est poussé vers l'avant : lacet à gauche", "the right side of the disc is pushed forward: yaw to the left"], "m b c1");
    },
    c: ["Hélice tournant à droite vue du pilote (cas du Lycoming du Cessna 172). Les quatre effets s'ajoutent au décollage : il faut du pied à droite.", "Propeller turning clockwise as seen by the pilot (as on the Cessna 172's Lycoming). The four effects add up on take-off: right rudder is needed."],
  }, {
    t: ["Moteur critique d'un bimoteur à hélices", "Critical engine of a twin propeller aircraft"],
    s: { r: { l: ["Rotation des hélices", "Propeller rotation"], o: [["d", ["Toutes deux à droite", "Both clockwise"]], ["c", ["Contrarotatives", "Counter-rotating"]]], v: "d" }, e: { l: ["Moteur en panne", "Failed engine"], o: [["l", ["Gauche", "Left"]], ["r", ["Droit", "Right"]]], v: "l" } },
    d: (S) => {
      const [x, y] = [320, 215];
      const off = 14;
      const eL = x - 92, eR = x + 92;
      // thrust line is on the down-going blade side: right for clockwise; counter-rotating: both towards the fuselage
      const tL = eL + off, tR = S.r === "d" ? eR + off : eR - off;
      const live = S.e === "l" ? tR : tL;
      const arm = abs(live - x);
      const eng = (ex, dead) => R(ex - 13, y - 82, 26, 76, dead ? "t1 s1" : "skin", 8, 1.8) + L(ex - 40, y - 86, ex + 40, y - 86, dead ? "s1" : "s0", 4);
      return planeTop(x, y + 20, 330, 0, { kind: "ga" }) + eng(eL, S.e === "l") + eng(eR, S.e === "r") + A(live, y - 90, live, y - 180, 4, 5, ["traction", "thrust"]) + L(x, 20, x, 420, "sm d", 1.2) + D(x, y - 60, live, y - 60, `${nf(arm / 40, 1)} m`) + (S.e === "l" ? X(eL, y - 96, ["en panne", "failed"], "m c1 b h") : X(eR, y - 96, ["en panne", "failed"], "m c1 b h")) + AR(x, y, 190, S.e === "l" ? 14 : -14, S.e === "l" ? -30 : 30, 1, 4);
    },
    n: (S) => (S.r === "c" ? ["Hélices contrarotatives tournant vers le fuselage en haut : les deux bras de levier sont égaux, il n'y a pas de moteur critique.", "Counter-rotating propellers: both lever arms are equal, there is no critical engine."] : S.e === "l" ? ["La traction du moteur droit restant est appliquée plus loin de l'axe : lacet maximal. Le moteur gauche est donc le moteur critique.", "The thrust of the remaining right engine acts further from the centreline: maximum yaw. The left engine is therefore the critical engine."] : ["La traction du moteur gauche restant est appliquée plus près de l'axe : lacet plus faible.", "The thrust of the remaining left engine acts closer to the centreline: less yaw."]),
    c: ["À forte incidence, la traction se décale vers la pale descendante. Décalages exagérés sur le dessin.", "At high angle of attack, thrust shifts towards the down-going blade. Offsets exaggerated in the drawing."],
  }],

  "pof/mecanique/virage": [{
    t: ["Virage en palier coordonné", "Coordinated level turn"],
    s: { b: { l: ["Inclinaison", "Bank angle"], min: 0, max: 70, step: 1, v: 30, u: "°" }, v: { l: ["Vitesse vraie", "True airspeed"], min: 60, max: 480, step: 5, v: 120, u: "kt" } },
    d: (S) => {
      const n = 1 / cos(S.b * rad), W0 = 86, [x, y] = [180, 215];
      const lx = x + sin(S.b * rad) * n * W0, ly = y - cos(S.b * rad) * n * W0;
      let s = planeBack(x, y, 230, S.b, { kind: S.v > 200 ? "jet" : "ga" }) + A(x, y, x, y + W0, 0, 4, ["poids", "weight"], "") + A(x, y, lx, ly, 4, 4.5, ["portance", "lift"]) + (S.b > 2 ? A(x, y, lx, y, 1, 3.5, ["force centripète", "centripetal force"], "") + L(lx, y, lx, ly, "sm d", 1.2) + L(x, ly, lx, ly, "sm d", 1.2) : "");
      const r = S.b ? (S.v * KT) ** 2 / (G0 * tan(S.b * rad)) : 1e9;
      const p = plot({ x: [0, 70], y: [1, 3], xt: 20, yt: 1, box: [450, 46, 170, 150], xl: ["inclinaison (°)", "bank (°)"], yl: "n (g)" });
      s += p.ax + p.f((b) => 1 / cos(b * rad), "s2") + p.dot(S.b, min(3, n), 1);
      const R0 = clamp(18 + 26 * Math.log10(r / 200), 18, 80);
      s += S.b ? C(535, 338, R0, "s2 d", 1.6) + planeTop(535 + R0, 338, 26, 0, { kind: S.v > 200 ? "jet" : "ga" }) + L(535, 338, 535 + R0, 338, "sm", 1) + X(535, 338 - 6, r > 5100 ? "" : `${nf(r)} m`, "m h") : "";
      return s;
    },
    r: (S) => { const t = tan(S.b * rad); const r = (S.v * KT) ** 2 / (G0 * t); const w = (G0 * t) / (S.v * KT) / rad; return [["n", `${nf(1 / cos(S.b * rad), 2)} g`], ["VS", `+${nf((1 / sqrt(cos(S.b * rad)) - 1) * 100)} %`, S.b > 45 ? "no" : ""], [["Rayon", "Radius"], S.b ? (r > 1852 ? `${nf(r / 1852, 1)} NM` : `${nf(r)} m`) : "∞"], [["Taux", "Rate"], `${nf(w, 1)}°/s`, abs(w - 3) < 0.2 ? "ok" : ""], [["Inclinaison taux 1", "Rate 1 bank"], `${nf(Math.atan((3 * rad * S.v * KT) / G0) / rad)}°`]]; },
    c: ["n = 1 / cos φ ; rayon = V² / (g tan φ). Règle du taux 1 (3°/s) : inclinaison ≈ TAS / 10 + 7. Le facteur de charge ne dépend que de l'inclinaison, le rayon ne dépend pas de la masse.", "n = 1 / cos φ; radius = V² / (g tan φ). Rate 1 rule (3°/s): bank ≈ TAS / 10 + 7. Load factor depends on bank only; radius does not depend on mass."],
  }],
  "pof/mecanique/montee-descente": [{
    t: ["Équilibre des forces en montée et en plané", "Balance of forces in climb and glide"],
    s: { m: { l: ["Phase", "Phase"], o: [["c", ["Montée", "Climb"]], ["g", ["Plané, moteur coupé", "Glide, power off"]]], v: "c" }, t: { l: ["Poussée ou finesse", "Thrust or L/D"], min: 0, max: 100, step: 1, v: 60, f: () => "" } },
    d: (S) => {
      const c = S.m === "c";
      const gam = c ? S.t * 0.14 : -(3 + (100 - S.t) * 0.07);
      const [x, y] = [310, 215], W0 = 130, g = gam * rad;
      const dir = [cos(g), -sin(g)], up = [-sin(g) * -1, 0];
      void up;
      const D0 = c ? 34 : W0 * sin(-g);
      const T0 = c ? D0 + W0 * sin(g) : 0;
      const L0 = W0 * cos(g);
      const nx = -sin(g) , ny = -cos(g);
      return L(x - 260 * dir[0], y - 260 * dir[1], x + 260 * dir[0], y + 260 * dir[1], "sm d", 1.2) + L(x, y, x + 290, y, "sg", 1.4) + plane(x, y, 230, -gam, { kind: "ga", flip: false, gear: null }) + A(x, y, x + nx * L0, y + ny * L0, 4, 4.5, ["portance = P cos γ", "lift = W cos γ"]) + A(x, y, x, y + W0, 0, 4.5, ["poids P", "weight W"]) + A(x - 118 * dir[0], y - 118 * dir[1], x - (118 + D0 * 2) * dir[0], y - (118 + D0 * 2) * dir[1], 1, 4, ["traînée", "drag"], "m") + (T0 > 1 ? A(x + 124 * dir[0], y + 124 * dir[1], x + (124 + T0 * 2) * dir[0], y + (124 + T0 * 2) * dir[1], 2, 4, ["traction", "thrust"], "m") : "") + arc(x, y, 215, 90, 90 - gam, "s3", 2.4) + X(x + 224, y - sin(g) * 105, `γ ${nf(gam, 1)}°`, "b c3 h");
    },
    r: (S) => { if (S.m === "c") { const g = S.t * 0.14; return [[["Pente", "Gradient"], `${nf(tan(g * rad) * 100, 1)} %`], [["(T − D) / P", "(T − D) / W"], nf(sin(g * rad), 3)], [["Vz à 74 kt", "ROC at 74 kt"], `${nf(74 * 101.27 * sin(g * rad))} ft/min`]]; } const g = 3 + (100 - S.t) * 0.07; return [[["Finesse", "L/D"], nf(1 / tan(g * rad), 1)], [["Pente de descente", "Descent gradient"], `${nf(tan(g * rad) * 100, 1)} %`], [["Distance depuis 3 000 ft", "Distance from 3,000 ft"], `${nf((3000 / tan(g * rad)) / 6076, 1)} NM`]]; },
    c: ["En montée stabilisée la portance est inférieure au poids : c'est l'excédent de poussée qui fait monter (sin γ = (T − D) / P). En plané, l'angle ne dépend que de la finesse : la masse change la vitesse, pas la distance (sans vent).", "In a steady climb lift is less than weight: it is excess thrust that makes the aircraft climb (sin γ = (T − D) / W). In a glide the angle depends on L/D only: mass changes the speed, not the distance (in still air)."],
  }, {
    t: ["Meilleure pente et meilleur taux de montée", "Best angle and best rate of climb"],
    s: { h: { l: ["Altitude densité", "Density altitude"], min: 0, max: 14000, step: 500, v: 0, u: "ft" } },
    d: (S) => {
      const sg = sigma(S.h);
      const roc = (v) => { const P0 = 134000 * (1.132 * sg - 0.132); const eta = 0.68 * (1 - Math.exp(-v / 32)); const d = drag(GA, v, { ft: S.h }); return ((P0 * eta - d.tot * v * KT) / (GA.W * G0)) * 196.85; };
      const p = plot({ x: [0, 140], y: [0, 900], xt: 20, yt: 200, xl: ["vitesse vraie (kt)", "true airspeed (kt)"], yl: ["taux de montée (ft/min)", "rate of climb (ft/min)"] });
      const vsx = range(95, (i) => 45 + i);
      const vy = vsx.reduce((b, v) => (roc(v) > roc(b) ? v : b), 60), vx = vsx.reduce((b, v) => (roc(v) / v > roc(b) / b ? v : b), 60);
      const ok = roc(vy) > 10;
      return p.ax + (ok ? p.p([[0, 0], [140, (roc(vx) / vx) * 140]], "s3 d", 1.6) : "") + p.f((v) => (v > 44 ? roc(v) : NaN), "s2", { w: 3 }) + (ok ? p.dot(vx, roc(vx), 3, "Vx", "e") + p.dot(vy, roc(vy), 4, "Vy") : X(320, 200, ["au-dessus du plafond", "above the ceiling"], "m b c1"));
    },
    r: (S) => { const sg = sigma(S.h); const roc = (v) => { const P0 = 134000 * (1.132 * sg - 0.132); return ((P0 * 0.68 * (1 - Math.exp(-v / 32)) - drag(GA, v, { ft: S.h }).tot * v * KT) / (GA.W * G0)) * 196.85; }; const a = range(95, (i) => 45 + i); const vy = a.reduce((b, v) => (roc(v) > roc(b) ? v : b), 60), vx = a.reduce((b, v) => (roc(v) / v > roc(b) / b ? v : b), 60); return [["Vx (TAS)", kt(vx)], ["Vy (TAS)", kt(vy)], [["Taux max", "Max rate"], `${nf(max(0, roc(vy)))} ft/min`], [["Pente max", "Max gradient"], `${nf(max(0, (roc(vx) / (vx * 101.27)) * 100), 1)} %`]]; },
    c: ["Vy est au sommet de la courbe, Vx au point de tangence de la droite issue de l'origine. Avec l'altitude les deux vitesses se rapprochent et se rejoignent au plafond absolu. Avion léger de 180 ch, modèle simplifié.", "Vy is at the top of the curve, Vx where the line from the origin is tangent. With altitude the two speeds converge and meet at the absolute ceiling. 180 hp light aircraft, simplified model."],
  }],
  "pof/mecanique/panne-moteur": [{
    t: ["Équilibre avec un moteur en panne", "Balance with one engine failed"],
    s: { v: { l: ["Vitesse", "Speed"], min: 100, max: 200, step: 1, v: 140, u: "kt" }, b: { l: ["Inclinaison vers le moteur vif", "Bank towards the live engine"], min: 0, max: 5, step: 0.5, v: 0, u: "°" }, t: { l: ["Poussée du moteur vif", "Live engine thrust"], min: 40, max: 100, step: 5, v: 100, u: "%" } },
    d: (S) => {
      const vm = 128 * sqrt(S.t / 100) * (1 - S.b * 0.024);
      const need = (vm / S.v) ** 2 * 30; // rudder deflection needed
      const lost = need > 30;
      const [x, y] = [235, 215];
      const yaw = lost ? -min(16, (need - 30) * 1.1) : 0;
      const de = min(30, need);
      const p = plot({ x: [100, 200], y: [0, 45], xt: 20, yt: 15, box: [470, 60, 150, 230], xl: ["vitesse (kt)", "speed (kt)"], yl: ["braquage (°)", "rudder (°)"] });
      const inner = planeTop(0, 0, 320, 0) + R(-59, -69, 18, 37, "t1 s1", 4, 2) + X(-50, -78, ["en panne", "failed"], "m c1 b h") + A(50, -68, 50, -68 - S.t * 0.8, 4, 5) + A(-50, -32, -50, 6, 1, 3) + G(L(0, 0, 0, 34, "s2", 6), `translate(0 132) rotate(${-de})`) + A(0, 146, -de * 2.4, 146, 2, 4);
      return G(inner, `translate(${x} ${y}) rotate(${yaw})`) + X(x + 60, y - 140, ["poussée", "thrust"], "c4 b h") + X(x - 20 - de * 2.4, y + 176, ["force de la gouverne", "rudder force"], "m c2 b h") + p.ax + p.f((v) => (vm / v) ** 2 * 30, "s2") + p.hl(30, "s1 d", ["butée", "stop"]) + p.dot(S.v, min(45, need), lost ? 1 : 4) + X(470, 370, lost ? ["en dessous de VMC :\nle nez part, contrôle perdu", "below VMC:\nthe nose swings, control lost"] : ["trajectoire tenue", "heading maintained"], `b ${lost ? "c1" : "c4"}`);
    },
    r: (S) => { const vm = 128 * sqrt(S.t / 100) * (1 - S.b * 0.024); return [["VMC", kt(vm)], [["Palonnier", "Rudder"], `${nf(min(99, (vm / S.v) ** 2 * 100))} %`, S.v < vm ? "no" : "ok"], [["Marge", "Margin"], `${nf(S.v - vm)} kt`, S.v < vm ? "no" : "ok"]]; },
    c: ["Le moment de la poussée dissymétrique est constant, l'efficacité de la gouverne varie avec V² : sous VMC la butée est atteinte. VMC augmente avec la poussée, avec un centrage arrière et sans inclinaison ; 5° au plus vers le moteur vif sont admis pour la certification. Valeurs illustratives.", "The yawing moment of asymmetric thrust is constant while rudder effectiveness varies with V²: below VMC the rudder is on its stop. VMC rises with thrust, with an aft CG and without bank; up to 5° of bank towards the live engine is allowed in certification. Illustrative values."],
  }],
};
function exp1(v) { return Math.exp(v); }
// particle position after time t in the Venturi (speed inversely proportional to the area)
let ADV = null, AK = "";
function adv(x, t, h) {
  const key = h(320).toFixed(3);
  if (AK !== key) {
    AK = key;
    const c = [0];
    for (let i = 1; i <= 640; i++) c.push(c[i - 1] + (h(i) / 92) );
    ADV = c;
  }
  const T0 = ADV[Math.floor(x)] + t;
  const u = T0 % ADV[640];
  let [a, b] = [0, 640];
  while (b - a > 1) { const m = (a + b) >> 1; if (ADV[m] <= u) a = m; else b = m; }
  return a + (u - ADV[a]) / (ADV[b] - ADV[a]);
}
