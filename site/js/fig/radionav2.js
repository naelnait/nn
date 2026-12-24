// 062 Radio navigation, set from the training manual: CDI and HSI around a localizer, DME arc, echo timing, Baro-VNAV in the cold
import { X, L, P, PL, PG, R, C, A, plot, nf, hdg, abs, min, max, sin, cos, tan, sqrt, floor, rad, range, clamp, fs, tr, pol, arc, compass, planeTop, plane, isSmall, lerp } from "./kit.js";

const wrap = (a) => ((a % 360) + 540) % 360 - 180;
const CASES = { // sector: +1 front (east of runway 27), −1 back (west); heading
  app: { x: 1, h: 270, l: ["Approche piste 27", "Approach, runway 27"] },
  out: { x: 1, h: 90, l: ["Éloignement, cap 090", "Outbound, heading 090"] },
  dep: { x: -1, h: 270, l: ["Décollage piste 27", "Take-off, runway 27"] },
  bck: { x: -1, h: 90, l: ["Faisceau arrière, cap 090", "Back beam, heading 090"] },
};
const vorSym = (x, y, r = 11) => PG(range(6, (i) => pol(x, y, r, 30 + i * 60)), "fs s0", 2) + C(x, y, 2.4, "f0");

const legMid = (S) => { const i = clamp(floor((S.x - 260) / S.w), 0, Math.ceil(85 / S.w) - 1), c0 = 260 + i * S.w; return (c0 + min(345, c0 + S.w)) / 2; }; // middle radial of the current straight leg
const legHalf = (S) => { const i = clamp(floor((S.x - 260) / S.w), 0, Math.ceil(85 / S.w) - 1), c0 = 260 + i * S.w; return (min(345, c0 + S.w) - c0) / 2; };
const dist = (S) => (S.r * cos(legHalf(S) * rad)) / cos((S.x - legMid(S)) * rad);
const H0 = 424;
const D2 = (a, b, y, label, c) => { // horizontal span with its label under it
  const w = b - a, k = c === "c4" ? "s4" : "s1", x = clamp((a + b) / 2, 90, 550);
  return L(a, y, b, y, k, 2) + L(a, y - 6, a, y + 6, k, 2) + L(b, y - 6, b, y + 6, k, 2) + (w > 0 ? X(x, y + 6 + fs(1), label, `m b ${c} h`) : "");
};
const atanD = (v) => Math.atan(v) / rad;
const trueH = (S, x) => 50 + x * 6076 * tan(3 * rad) * ((273.15 + S.t) / 288.15) - S.q * 28; // true height above the threshold on a centred Baro-VNAV path
const angle = (S) => atanD(max(0, trueH(S, S.d)) / ((S.d + 0.16) * 6076)); // PAPI about 300 m past the threshold

export default {
  "radionav/moyens/ils": [{
    t: ["CDI et HSI sur un localizer", "CDI and HSI on a localizer"],
    s: {
      c: { l: ["Situation", "Situation"], o: Object.entries(CASES).map(([k, v]) => [k, v.l]), v: "out" },
      y: { l: ["Écart de l'axe", "Offset from centreline"], min: -2.5, max: 2.5, step: 0.1, v: -1.2, f: (v) => (abs(v) < 0.05 ? tr(["sur l'axe", "on centreline"]) : `${nf(abs(v), 1)}° ${v > 0 ? "N" : "S"}`) },
      o: { l: ["Route affichée", "Course selected"], o: [["270", "270°"], ["090", "090°"]], v: "270" },
    },
    d: (S) => {
      const q = CASES[S.c], ym = 98, rx = q.x > 0 ? 88 : 392, rw = 150, ant = rx - 16; // runway 27: threshold at the right end, antenna at the left
      const px = q.x > 0 ? 470 : 150, py = ym - S.y * 24;
      const reach = 640;
      let s = "";
      const cone = (dir, up, c) => PG([[ant, ym], [ant + dir * reach, ym - up * 118], [ant + dir * reach, ym]], c);
      s += `<g opacity=".8">` + cone(1, 1, "t2") + cone(1, -1, "t3") + cone(-1, 1, "t2") + cone(-1, -1, "t3") + "</g>";
      s += L(0, ym, 640, ym, "s0 d", 1.3) + R(rx, ym - 7, rw, 14, "asphalt") + L(rx + 24, ym, rx + rw - 24, ym, "d", 1.4) + X(rx + rw - 13, ym, "27", "m v w b", 0.8) + L(ant, ym - 13, ant, ym + 13, "s1", 5);
      s += X(q.x > 0 ? 630 : 10, ym - (isSmall() ? 46 : 58), "150 Hz", `b c2 h ${q.x > 0 ? "e" : ""}`) + X(q.x > 0 ? 630 : 10, ym + (isSmall() ? 62 : 70), "90 Hz", `b c3 h ${q.x > 0 ? "e" : ""}`);
      s += X(ant - 6, ym - 22, "LOC", "m b c1 h") + planeTop(px, py, 46, q.h) + (abs(S.y) > 0.3 ? A(px, py + (S.y > 0 ? 26 : -26), px, ym + (S.y > 0 ? 6 : -6), 1, 2.4) : "") + X(630, 18, ["N ↑", "N ↑"], "e b");
      const r = 92, cy = 314, dots = clamp(-S.y / 0.5, -5.3, 5.3); // needle right when 90 Hz (south) dominates
      const cx = 176; // CDI
      s += X(cx, cy - r - 12, "CDI", "m b") + C(cx, cy, r, "fs s0", 2.4) + range(11, (i) => (i === 5 ? C(cx, cy, 8, "s0", 1.6) : C(cx + (i - 5) * 13, cy, 2.4, "f0"))).join("") + L(cx + dots * 13, cy - 62, cx + dots * 13, cy + 62, "s1", 4) + PG([[cx, cy - r + 3], [cx - 6, cy - r + 14], [cx + 6, cy - r + 14]], "f2") + X(cx, cy + r - 16, `${S.o}°`, "m b c2");
      const hx = 464, a = +S.o - q.h; // HSI
      s += X(hx, cy - r - 12, "HSI", "m b") + compass(hx, cy, r, { up: q.h, step: 90 });
      const f = (u, v) => { const t = a * rad; return [hx + u * cos(t) + v * sin(t), cy + u * sin(t) - v * cos(t)]; }; // u right of course, v along course
      s += L(...f(0, -r + 34), ...f(0, -34), "s2", 4) + L(...f(0, 34), ...f(0, r - 46), "s2", 4) + PG([f(0, r - 34), f(-8, r - 48), f(8, r - 48)], "f2");
      s += range(5, (i) => (i === 2 ? "" : C(...f((i - 2) * 24, 0), 2.6, "f0"))).join("") + L(...f(dots * 9.6, -32), ...f(dots * 9.6, 32), "s1", 4.5) + planeTop(hx, cy, 30, 0) + PG([[hx, cy - r - 1], [hx - 6, cy - r - 10], [hx + 6, cy - r - 10]], "f0");
      return s;
    },
    r: (S) => {
      const q = CASES[S.c], ctr = abs(S.y) < 0.05, right = (S.y < 0) === (q.h === 270), ok = q.h === 270, hok = S.o === "270";
      const sen = (v) => (ctr ? ["centrée", "centred"] : v ? ["sens correct", "correct sensing"] : ["sens inversé", "reverse sensing"]);
      return [[["Signal dominant", "Stronger signal"], ctr ? ["égalité", "equal"] : S.y < 0 ? "90 Hz" : "150 Hz"], [["Pour rejoindre l'axe", "To regain centreline"], ctr ? "–" : right ? ["aller à droite", "go right"] : ["aller à gauche", "go left"]], ["CDI", sen(ok), ctr ? "" : ok ? "ok" : "no"], ["HSI", sen(hok), ctr ? "" : hok ? "ok" : "no"]];
    },
    c: ["Le signal dépend du côté de l'axe où se trouve l'avion, pas de son cap ni de la route affichée. Le CDI n'est juste qu'au cap de la piste. Le HSI est juste dans tous les cas si l'on affiche la route d'approche publiée, ici 270°. Écart latéral très agrandi.", "The signal depends on which side of the centreline the aircraft is, not on its heading or on the course selected. The CDI is only right on the runway heading. The HSI is right in every case if the published inbound course is set, here 270°. Lateral offset greatly enlarged."],
  }],

  "radionav/moyens/vor-dme": [{
    t: ["Suivre un arc DME", "Flying a DME arc"],
    s: {
      x: { l: ["Radial", "Radial"], min: 260, max: 345, step: 1, v: 292, f: (v) => `R-${hdg(v)}` },
      r: { l: ["Arc DME", "DME arc"], min: 8, max: 20, step: 1, v: 12, u: "NM" },
      w: { l: ["Changer de cap tous les", "Change heading every"], min: 5, max: 40, step: 5, v: 10, u: "°" },
    },
    d: (S) => { // clockwise from R-260 to the final course on R-345
      const vx = 330, vy = 352, k = 15, R0 = S.r * k, a0 = 260, a1 = 345;
      const B = (a, q = 1) => pol(vx, vy, R0 * q, a);
      let s = P(`M${B(a0)}A${R0} ${R0} 0 0 1 ${B(a1)}`, "s2 d", 2);
      const n = Math.ceil((a1 - a0) / S.w), segs = [];
      for (let i = 0; i < n; i++) { const c0 = a0 + i * S.w, c1 = min(a1, c0 + S.w); segs.push([B(c0), B(c1)]); }
      for (const [p, q] of segs) s += L(...p, ...q, "s1", 3);
      const done = B(S.x);
      s += L(vx, vy, ...pol(vx, vy, R0 + 30, a1), "s0", 1.6) + X(...pol(vx, vy, R0 + 34, a1), [`finale R-${a1}`, `final R-${a1}`], "m b h") + L(vx, vy, ...done, "s4", 2) + vorSym(vx, vy, 13) + X(vx, vy + 14 + fs(1.1), "VOR-DME", "m b h");
      s += X(B(a0)[0], B(a0)[1] + 8 + fs(1.1), "R-260", "m h") ;
      const seg = clamp(floor((S.x - a0) / S.w), 0, n - 1), mid = a0 + seg * S.w + (min(a1, a0 + (seg + 1) * S.w) - a0 - seg * S.w) / 2, h = mid + 90;
      const [p, q] = segs[seg], c0 = a0 + seg * S.w, c1 = min(a1, c0 + S.w), t = clamp(tan((S.x - mid) * rad) / tan(((c1 - c0) / 2) * rad) / 2 + 0.5, 0, 1);
      const ac = [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
      s += planeTop(...ac, 44, h);
      const cx = 524, cy = 300, r = 88, brg = S.x + 180 - h;
      s += X(cx, cy - r - 14, "RMI", "m b") + compass(cx, cy, r, { up: h, step: 90 });
      const T = pol(cx, cy, r - 26, brg), Q = pol(cx, cy, r - 26, brg + 180);
      s += L(...Q, ...T, "s4", 4) + PG([pol(cx, cy, r - 14, brg), pol(cx, cy, r - 32, brg - 9), pol(cx, cy, r - 32, brg + 9)], "f4") + planeTop(cx, cy, 30, 0) + PG([[cx, cy - r - 1], [cx - 6, cy - r - 10], [cx + 6, cy - r - 10]], "f0") + X(cx, cy + r + 8 + fs(0.9), `DME ${nf(dist(S), 1)}`, "m b c4");
      return s;
    },
    r: (S) => [[["Cap sans vent", "Heading, no wind"], `${hdg(legMid(S) + 90)}°`], [["Gisement du VOR", "Relative bearing"], `${hdg(S.x + 180 - legMid(S) - 90)}°`], [["Écart maximal à l'arc", "Largest offset from the arc"], `${nf(S.r * (1 - cos((S.w / 2) * rad)), 2)} NM`, S.r * (1 - cos((S.w / 2) * rad)) > 0.5 ? "wa" : "ok"], [["Longueur de 10° d'arc", "Length of 10° of arc"], `${nf(S.r * 10 * rad, 1)} NM`]],
    c: ["Sans vent, le VOR reste sur l'aile : gisement 090° dans ce sens, 270° dans l'autre. Des lignes droites suffisent à suivre l'arc. La distance ne change presque pas : la vitesse sol affichée par le DME tombe à zéro.", "With no wind the VOR stays off the wing tip: relative bearing 090° in this direction, 270° in the other. Straight lines are enough to follow the arc. The distance hardly changes, so the ground speed shown by the DME falls to zero."],
  }],

  "radionav/radar/radar": [{
    t: ["Écho en retard : une fausse distance", "A late echo: a false range"],
    s: {
      f: { l: ["PRF", "PRF"], min: 300, max: 1200, step: 50, v: 600, u: "Hz" },
      d: { l: ["Distance réelle de l'avion", "True aircraft range"], min: 2, max: 250, step: 2, v: 180, u: "NM" },
      w: { l: ["Durée d'impulsion", "Pulse length"], min: 1, max: 60, step: 1, v: 20, u: "µs" },
    },
    d: (S) => {
      const x0 = 46, x1 = 616, Tm = 5200, k = (x1 - x0) / Tm, T = 1e6 / S.f, y0 = 170, y1 = 330, te = S.d * 12.36;
      const n = floor(Tm / T) + 1;
      let s = X(x0, 26, ["impulsions émises", "pulses transmitted"], "b c2") + L(x0, y0, x1, y0, "s0", 1.6) + X(x0, y0 + 46 + fs(1.1), ["échos reçus", "echoes received"], "b c1") + L(x0, y1, x1, y1, "s0", 1.6);
      const wpx = max(3, S.w * k);
      for (let i = 0; i < n; i++) {
        const x = x0 + i * T * k; if (x > x1 - 2) break;
        s += R(x, y0 - 104, wpx, 104, "f2") + X(x + wpx / 2, y0 - 110, `P${i + 1}`, "m b c2 h") + R(x, y1 - 74, wpx, 74, "t0") + L(x, y0, x, y1, "sg d", 1);
        const e = x + te * k; if (e < x1 - 2) s += R(e, y1 - 58, wpx, 58, "f1") + X(e + wpx / 2, y1 - 64, `E${i + 1}`, "m b c1 h");
      }
      const xe = x0 + te * k, last = floor(te / T), xl = x0 + last * T * k;
      if (xe < x1 - 4) s += D2(x0, xe, y0 + 14, [`vrai : ${S.d} NM`, `true: ${S.d} NM`], "c4") + (last > 0 ? D2(xl, xe, y1 + 18, [`affiché : ${nf((te - last * T) / 12.36)} NM`, `shown: ${nf((te - last * T) / 12.36)} NM`], "c1") : "");
      return s + X(x1, H0, ["temps →", "time →"], "e u");
    },
    r: (S) => {
      const mx = 1e6 / S.f / 12.36, ap = S.d % mx, blind = (S.w * 150) / 1852;
      return [[["Portée sans ambiguïté", "Unambiguous range"], `${nf(mx)} NM`], [["Distance affichée", "Range shown"], ap < blind ? ["masquée", "hidden"] : `${nf(ap)} NM`, S.d > mx || ap < blind ? "no" : "ok"], [["Portée minimale (aveugle)", "Minimum (blind) range"], `${nf(S.w * 150)} m`]];
    },
    c: ["Le chronomètre repart de zéro à chaque impulsion. Un écho qui revient après l'impulsion suivante est attribué à celle-ci : la cible paraît trop proche. Pendant l'émission, le récepteur est coupé : 150 m aveugles par microseconde.", "The timer restarts from zero at each pulse. An echo that returns after the next pulse is credited to that pulse, so the target looks too close. While transmitting, the receiver is cut off: 150 m of blind range per microsecond."],
  }],

  "radionav/gnss-pbn/pbn": [{
    t: ["Baro-VNAV : froid et mauvais calage", "Baro-VNAV: cold air and a wrong setting"],
    s: {
      t: { l: ["Température au sol", "Temperature on the ground"], min: -40, max: 45, step: 1, v: -20, u: "°C" },
      q: { l: ["Erreur de calage (affiché − QNH réel)", "Setting error (set − true QNH)"], min: -15, max: 15, step: 1, v: 0, u: "hPa" },
      d: { l: ["Distance au seuil", "Distance to threshold"], min: 0.5, max: 6, step: 0.5, v: 4, u: "NM" },
    },
    d: (S) => {
      const p = plot({ x: [6.4, 0], y: [0, 2200], xt: 1, yt: 500, xl: ["distance au seuil (NM)", "distance to threshold (NM)"], yl: ["hauteur (ft)", "height (ft)"] });
      const nom = (x) => 50 + x * 6076 * tan(3 * rad), act = (x) => trueH(S, x);
      const y = act(S.d), hN = nom(S.d), tx = act(1.9) > 350 ? 1.9 : 4.4;
      let s = p.ax + p.f(nom, "s2 d", { w: 2.4 }) + p.f((x) => max(0, act(x)), "s1", { w: 3.4 });
      s += L(p.X(S.d), p.Y(max(0, y)), p.X(S.d), p.Y(hN), "s3", 3) + plane(p.X(S.d), p.Y(max(0, y)), 58, 3, { gear: true });
      s += X(p.X(5.6) + 8, p.Y(nom(5.6)) - 16, ["pente publiée 3°", "published path 3°"], "b c2 h") + X(p.X(tx), p.Y(act(tx)) + (y > hN ? -16 - fs(1) : 22 + fs(1.4)), ["trajectoire réelle", "true path"], `b c1 h ${y > hN ? "" : "e"}`);
      const a = angle(S), n = [3.5, 3.2, 2.8, 2.5].filter((v) => a > v).length; // whites
      const lx = 508, ly = 60;
      s += X(lx + 36, ly - 18, "PAPI", "m b") + range(4, (i) => C(lx + i * 24, ly, 9, i < n ? "fs s0" : "f1", 1.8)).join("");
      return s;
    },
    r: (S) => { const a = angle(S), e = trueH(S, S.d) - (50 + S.d * 6076 * tan(3 * rad)); return [[["Pente réelle", "True path angle"], `${nf(atanD((trueH({ ...S, q: 0 }, 1) - 50) / 6076), 2)}°`], [["Écart de hauteur", "Height error"], `${e > 0 ? "+" : e < 0 ? "−" : ""}${nf(abs(e))} ft`, e < -100 ? "no" : e < -30 ? "wa" : "ok"], [["Angle vu du PAPI", "Angle seen from the PAPI"], a > 0 ? `${nf(a, 1)}°` : ["sol touché avant la piste", "ground hit before the runway"], a > 0 ? "" : "no"], [["Aiguille verticale à bord", "Vertical deviation shown"], ["centrée", "centred"]]]; },
    c: ["Aérodrome au niveau de la mer. En air froid, une hauteur indiquée correspond à une hauteur réelle plus faible : la pente est plus plate. Un calage trop fort de 1 hPa abaisse toute la trajectoire d'environ 28 ft. À bord, rien ne le montre : l'aiguille reste centrée. Un ILS ou une LPV n'ont pas ce défaut.", "Aerodrome at sea level. In cold air an indicated height is a lower true height, so the path is flatter. A setting 1 hPa too high lowers the whole path by about 28 ft. Nothing on board shows it: the needle stays centred. An ILS or an LPV does not have this defect."],
  }],
};
