// 061 General navigation
import { stack, SP, AR, X, L, P, PL, PG, R, C, E, G, A, D, N, at, arc, pol, plot, plane, planeTop, hit, dial, compass, cells, globe, gcDist, gcTrack, ground, nf, rad, sin, cos, tan, atan2, sqrt, abs, min, max, PI, clamp, lerp, range, two, hdg, isaT, isaP, sound, tas, sigma, fs, isSmall, tr } from "./kit.js";

const deg = (v, d = 1) => `${nf(v, d)}°`;
const EW = (v) => `${nf(abs(v))}° ${v < 0 ? tr(["O", "W"]) : "E"}`;
const NS = (v) => `${nf(abs(v))}° ${v < 0 ? "S" : "N"}`;
// Direction triangle solution: track, TAS, wind from / speed → heading, GS
const wca = (trk, v, wd, ws) => Math.asin(clamp((ws * sin((wd - trk) * rad)) / v, -1, 1)) / rad;
const gsOf = (trk, v, wd, ws) => v * cos(wca(trk, v, wd, ws) * rad) - ws * cos((wd - trk) * rad);
const vec = (x, y, dir, len) => [x + len * sin(dir * rad), y - len * cos(dir * rad)];
// deviation of a compass, a typical card
const dev = (h) => 2.4 * sin(h * rad) - 1.6 * cos(2 * h * rad);

export default {
  "navgen/terre/forme-coordonnees": [{
    t: ["Coordonnées sur le globe", "Coordinates on the globe"],
    s: { a: { l: ["Latitude", "Latitude"], min: -80, max: 80, step: 1, v: 49, f: NS }, o: { l: ["Longitude", "Longitude"], min: -80, max: 80, step: 1, v: 40, f: EW } },
    d: (S) => {
      const g = globe(230, 220, 190, 18, 15);
      const [x, y] = g.pr(S.a, S.o), [ex, ey] = g.pr(0, S.o), [gx, gy] = g.pr(0, 0);
      let s = g.grat(30) + g.run(range(61, (i) => [-90 + i * 3, 0]), "s0", 2.2) + g.run(range(61, (i) => [-90 + i * 3, S.o]), "s1", 1.4) + g.run(range(121, (i) => [S.a, -180 + i * 3]), "s2", 1.4);
      s += g.run(range(41, (i) => [(S.a * i) / 40, S.o]), "s2", 5) + g.run(range(41, (i) => [0, (S.o * i) / 40]), "s1", 5) + L(230, 220, x, y, "sm d", 1.2) + L(230, 220, ex, ey, "sm d", 1.2) + L(230, 220, gx, gy, "sm d", 1.2) + C(x, y, 7, "f0");
      return s + X(gx - 8, gy + fs(1.5), "Greenwich", "e h") + stack(442, 90, [[["latitude : angle au centre entre l'équateur et le point", "latitude: angle at the centre between equator and point"], "c2 b"], [`${nf(abs(S.a) * 60)} NM ${S.a < 0 ? "S" : "N"}`, "b", 1.2, 2.2], [["longitude : angle à l'équateur depuis Greenwich", "longitude: angle at the equator from Greenwich"], "c1 b"], [[`1° ici = ${nf(60 * cos(S.a * rad), 1)} NM`, `1° here = ${nf(60 * cos(S.a * rad), 1)} NM`], "b", 1.2]]);
    },
    r: (S) => [[["Distance à l'équateur", "Distance from equator"], `${nf(abs(S.a) * 60)} NM`], [["Écart en longitude", "Departure"], `${nf(abs(S.o) * 60 * cos(S.a * rad))} NM`], [["Vitesse de rotation", "Rotation speed"], `${nf(902 * cos(S.a * rad))} kt`]],
    c: ["1 minute de latitude = 1 NM. Écart est-ouest (NM) = différence de longitude (minutes) × cos latitude. Cercle terrestre : 21 600 NM, rayon 3 440 NM.", "1 minute of latitude = 1 NM. Departure (NM) = change of longitude (minutes) × cos latitude. Earth circumference: 21,600 NM, radius 3,440 NM."],
  }],
  "navgen/terre/orthodromie": [{
    t: ["Grand cercle et ligne de cap constant", "Great circle and rhumb line"],
    s: { a: { l: ["Latitude des deux points", "Latitude of both points"], min: 0, max: 75, step: 1, v: 50, f: NS }, d: { l: ["Différence de longitude", "Change of longitude"], min: 10, max: 150, step: 5, v: 90, u: "°" } },
    d: (S) => {
      const g = globe(210, 220, 185, 45, 0);
      const A0 = [S.a, -S.d / 2], B0 = [S.a, S.d / 2];
      const q = g.gc(A0, B0);
      const [x1, y1, v1] = g.pr(...A0), [x2, y2, v2] = g.pr(...B0);
      let s = g.grat(15) + g.run(range(61, (i) => [S.a, -S.d / 2 + (S.d * i) / 60]), "s3", 4) + g.run(q, "s1", 4) + (v1 ? C(x1, y1, 6, "f0") + X(x1 - 10, y1 + 4, "A", "e b h", 1.2) : "") + (v2 ? C(x2, y2, 6, "f0") + X(x2 + 10, y2 + 4, "B", "b h", 1.2) : "");
      // Mercator inset
      const my = (la) => 320 - Math.log(tan((45 + min(82, la) / 2) * rad)) * 74;
      const mx = (lo) => 530 + lo * 1.1;
      s += R(430, 60, 200, 262, "fs sm", 0, 1.2) + [0, 30, 60, 75].map((l) => L(430, my(l), 630, my(l), "sg", 1)).join("") + range(7, (i) => L(mx(-90 + i * 30), 60, mx(-90 + i * 30), 322, "sg", 1)).join("") + X(530, 50, "Mercator", "m b") + PL(q.map(([la, lo]) => [mx(lo), max(62, my(la))]), "s1", 3) + L(mx(-S.d / 2), my(S.a), mx(S.d / 2), my(S.a), "s3", 3);
      return s + stack(424, 348, [[["— orthodromie : la plus courte", "— great circle: the shortest"], "c1 b"], [["— loxodromie : route constante 090°", "— rhumb line: constant track 090°"], "c3 b"]]);
    },
    r: (S) => { const a = [S.a, -S.d / 2], b = [S.a, S.d / 2]; const gd = gcDist(a, b), rl = S.d * 60 * cos(S.a * rad); return [[["Orthodromie", "Great circle"], `${nf(gd)} NM`, "ok"], [["Loxodromie", "Rhumb line"], `${nf(rl)} NM`], [["Convergence", "Convergency"], deg(S.d * sin(S.a * rad))], [["Angle de conversion", "Conversion angle"], deg((S.d * sin(S.a * rad)) / 2)], [["Route initiale", "Initial track"], `${hdg(gcTrack(a, b))}°`]]; },
    c: ["Convergence = Δlongitude × sin latitude moyenne ; angle de conversion = la moitié. L'orthodromie passe toujours du côté du pôle ; sa route change en permanence, sauf le long de l'équateur ou d'un méridien.", "Convergency = change of longitude × sin mean latitude; conversion angle = half of it. The great circle always lies on the polar side; its track changes continuously except along the equator or a meridian."],
  }],
  "navgen/terre/directions": [{
    t: ["Du cap vrai au cap compas", "From true to compass heading"],
    s: { h: { l: ["Cap vrai", "True heading"], min: 0, max: 359, step: 1, v: 60, f: (v) => `${hdg(v)}°` }, v: { l: ["Déclinaison", "Variation"], min: -25, max: 25, step: 1, v: -12, f: EW } },
    d: (S) => {
      const [x, y] = [215, 240];
      const mh = S.h - S.v, dv = Math.round(dev(mh)), ch = mh - dv;
      const north = (d, len, c, lab) => { const p = vec(x, y, d, len); return A(x, y, ...p, c, 3) + X(...vec(x, y, d, len + 18), lab, `m v b c${c} h`, 1.15); };
      let s = compass(x, y, 122, { up: 0, step: 30 }) + north(0, 160, 0, "Nv") .replace(">Nv<", `>${tr(["Nv", "TN"])}<`) + north(S.v, 160, 1, tr(["Nm", "MN"])) + north(S.v + dv * 3, 182, 2, tr(["Nc", "CN"])) + planeTop(x, y, 120, S.h, { kind: "ga" }) + A(...vec(x, y, S.h, 62), ...vec(x, y, S.h, 190), 0, 3);
      s += arc(x, y, 80, min(0, S.v), max(0, S.v), "s1", 4);
      const row = (yy, a, b, c) => X(420, yy, a, `b c${c}`, 0.94) + X(626, yy, b, `e b c${c}`, 1.3) + L(430, yy + 12, 626, yy + 12, "sg", 1);
      return s + row(90, ["cap vrai", "true heading"], `${hdg(S.h)}°`, 0) + row(140, ["− déclinaison", "− variation"], EW(S.v), 1) + row(190, isSmall() ? ["cap magn.", "mag. heading"] : ["cap magnétique", "magnetic heading"], `${hdg(mh)}°`, 1) + row(240, ["− déviation", "− deviation"], EW(dv), 2) + row(290, isSmall() ? ["cap compas", "comp. heading"] : ["cap compas", "compass heading"], `${hdg(ch)}°`, 2) + X(430, 340, ["déviation dessinée ×3", "deviation drawn ×3"], "u");
    },
    c: ["Est : le nord magnétique est à droite du nord vrai, l'angle se retranche ; ouest : il s'ajoute (« variation east, magnetic least »). La déviation dépend du cap et se lit sur la carte de compensation. Convention française Nv, Nm, Nc ; anglaise TN, MN, CN.", "East: magnetic north lies to the right of true north, the angle is subtracted; west: it is added (\"variation east, magnetic least\"). Deviation depends on the heading and is read from the deviation card."],
  }],
  "navgen/terre/temps": [{
    t: ["Heure locale moyenne, UTC et fuseaux", "Local mean time, UTC and zones"],
    s: { u: { l: ["Heure UTC", "UTC time"], min: 0, max: 23.5, step: 0.5, v: 12, f: (v) => `${two(Math.floor(v))}:${two((v % 1) * 60)}` }, o: { l: ["Longitude", "Longitude"], min: -180, max: 180, step: 5, v: 75, f: EW }, d: { l: ["Déclinaison du soleil", "Sun declination"], min: -23, max: 23, step: 1, v: 23, f: NS } },
    d: (S) => {
      // equirectangular world grid with day and night
      const [x0, y0, w, h] = [20, 40, 600, 270];
      const px = (lo) => x0 + ((lo + 180) / 360) * w, py = (la) => y0 + ((90 - la) / 180) * h;
      const sun = ((12 - S.u) * 15 + 540) % 360 - 180;
      const term = (lo) => Math.atan(-cos((lo - sun) * rad) / tan((S.d || 0.5) * rad)) / rad;
      const pts = range(73, (i) => [px(-180 + i * 5), py(term(-180 + i * 5))]);
      const pole = S.d >= 0 ? y0 + h : y0;
      let s = R(x0, y0, w, h, "sky") + `<g opacity=".32">${PG([[x0, pole], ...pts, [x0 + w, pole]], "f0")}</g>` + range(25, (i) => L(x0 + (i * w) / 24, y0, x0 + (i * w) / 24, y0 + h, "sg", 1)).join("") + L(x0, py(0), x0 + w, py(0), "sm", 1.2) + R(x0, y0, w, h, "sm", 0, 1.2);
      s += range(13, (i) => X(px(-180 + i * 30), y0 + h + fs(1.2), i === 6 ? "0" : `${abs(-180 + i * 30)}`, "m u", 0.9)).join("") + C(px(sun), py(S.d), 13, "t3 s3", 2) + L(px(S.o), y0, px(S.o), y0 + h, "s1", 2.6) + L(px(0), y0, px(0), y0 + h, "s0", 1.8) + X(px(0) + 4, y0 + 14, "Greenwich", "h");
      const lmt = (S.u + S.o / 15 + 48) % 24, day = S.u + S.o / 15;
      return s + X(clamp(px(S.o), 70, 570), y0 - 12, [`heure moyenne locale ${two(Math.floor(lmt))}:${two((lmt % 1) * 60)}`, `local mean time ${two(Math.floor(lmt))}:${two((lmt % 1) * 60)}`], "m b c1 h") + X(20, 400, [`${day >= 24 ? "jour suivant" : day < 0 ? "jour précédent" : "même date qu'à Greenwich"}`, `${day >= 24 ? "next day" : day < 0 ? "previous day" : "same date as Greenwich"}`], "b");
    },
    r: (S) => { const z = Math.round(S.o / 15); const st = (S.u + z + 48) % 24; return [[["Décalage LMT", "LMT difference"], `${S.o < 0 ? "−" : "+"}${two(Math.floor(abs(S.o) / 15))} h ${two((abs(S.o) % 15) * 4)}`], [["Fuseau", "Time zone"], `UTC${z < 0 ? "−" : "+"}${abs(z)}`], [["Heure de zone", "Zone time"], `${two(Math.floor(st))}:${two((st % 1) * 60)}`]]; },
    c: ["15° de longitude = 1 h, 1° = 4 min, 15′ = 1 min. À l'est l'heure locale est en avance. En traversant la ligne de changement de date vers l'ouest, on ajoute un jour. Partie grisée : nuit.", "15° of longitude = 1 h, 1° = 4 min, 15′ = 1 min. East: local time is ahead. Crossing the date line westbound, add one day. Shaded area: night."],
  }],
  "navgen/magnetisme/champ": [{
    t: ["Composantes du champ et inclinaison", "Field components and dip"],
    s: { a: { l: ["Latitude magnétique", "Magnetic latitude"], min: -85, max: 85, step: 1, v: 48, f: NS } },
    d: (S) => {
      const dip = Math.atan(2 * tan(S.a * rad)) / rad;
      const [cx, cy, r] = [170, 220, 92];
      let s = [1.35, 1.8, 2.5, 3.6].map((k) => [1, -1].map((sg) => PL(range(81, (i) => { const la = -88 + i * 2.2; const rr = r * k * cos(la * rad) ** 2; return [cx + sg * rr * cos(la * rad), cy - rr * sin(la * rad)]; }).filter((p) => Math.hypot(p[0] - cx, p[1] - cy) > r && p[0] < 340 && p[0] > 0 && p[1] > 0 && p[1] < 440), "s2 o5", 1.4)).join("")).join("");
      s += C(cx, cy, r, "sea s0", 2) + L(cx, cy - r - 24, cx, cy + r + 24, "sm d", 1.2) + X(cx, cy - r - 30, ["pôle nord magnétique", "north magnetic pole"], "m h") + L(cx - r, cy, cx + r, cy, "sm", 1.2);
      const [px, py] = [cx + r * cos(S.a * rad), cy - r * sin(S.a * rad)];
      const field = [-(-sin(S.a * rad)) * 0, 0];
      void field;
      // local horizontal pointing north = (-sin a, -cos a) on screen; vertical down = towards the centre
      const H = cos(dip * rad), Z = sin(dip * rad);
      const nx = -sin(S.a * rad), ny = -cos(S.a * rad), dx = -cos(S.a * rad), dy = sin(S.a * rad);
      s += C(px, py, 5, "f1") + A(px, py, px + 60 * (H * nx + Z * dx), py + 60 * (H * ny + Z * dy), 1, 3);
      const [ox, oy, k] = [400, 150, 170];
      s += L(370, oy, 620, oy, "sm", 1.4) + X(620, oy - 8, ["horizontale, vers le nord", "horizontal, to the north"], "e u") + A(ox, oy, ox + k * H, oy, 4, 4, "H") + A(ox + k * H, oy, ox + k * H, oy + k * Z, 3, 4, "Z") + A(ox, oy, ox + k * H, oy + k * Z, 1, 4.5) + arc(ox, oy, 46, 90, 90 + dip, "s1", 2) + X(ox + 56 * cos((dip / 2) * rad) + 4, oy + 56 * sin((dip / 2) * rad) + 5, `${nf(dip)}°`, "b c1 h");
      return s;
    },
    r: (S) => { const d = Math.atan(2 * tan(S.a * rad)) / rad; const T0 = 30 * sqrt(1 + 3 * sin(S.a * rad) ** 2); return [[["Inclinaison", "Dip"], deg(d, 0)], [["Composante H", "H component"], `${nf(T0 * cos(d * rad))} µT`], [["Compas", "Compass"], T0 * cos(d * rad) < 6 ? ["inutilisable (H < 6 µT)", "unusable (H < 6 µT)"] : T0 * cos(d * rad) < 14 ? ["lent", "sluggish"] : ["normal", "normal"], T0 * cos(d * rad) < 6 ? "no" : "ok"]]; },
    c: ["Seule la composante horizontale H oriente le compas. L'inclinaison est nulle à l'équateur magnétique et vaut 90° aux pôles, où H disparaît. Modèle du dipôle.", "Only the horizontal component H aligns the compass. Dip is zero at the magnetic equator and 90° at the poles, where H vanishes. Dipole model."],
  }, {
    t: ["Erreurs du compas : virage et accélération", "Compass errors: turning and acceleration"],
    s: { h: { l: ["Hémisphère", "Hemisphere"], o: [["n", ["Nord", "North"]], ["s", ["Sud", "South"]]], v: "n" }, m: { l: ["Manœuvre", "Manoeuvre"], o: [["an", ["Virage par le nord", "Turn through north"]], ["as", ["Virage par le sud", "Turn through south"]], ["ac", ["Accélération vers l'est", "Accelerating east"]], ["de", ["Décélération vers l'est", "Decelerating east"]]], v: "an" } },
    an: true,
    d: (S) => {
      const sg = S.h === "n" ? 1 : -1;
      const u = 0.5 - 0.5 * cos((S.T * 0.7) % (2 * PI));
      let tru, ind;
      if (S.m === "an") { tru = 330 + u * 60; ind = tru - sg * 25 * sin(u * PI); }
      if (S.m === "as") { tru = 150 + u * 60; ind = tru + sg * 25 * sin(u * PI); }
      if (S.m === "ac") { tru = 90; ind = 90 - sg * 22 * sin(u * PI); }
      if (S.m === "de") { tru = 90; ind = 90 + sg * 22 * sin(u * PI); }
      return X(160, 34, ["cap réel", "actual heading"], "m b") + compass(160, 210, 130, { up: tru }) + planeTop(160, 210, 110, 0, { kind: "ga" }) + PG([[160, 74], [152, 60], [168, 60]], "f0") + X(160, 380, `${hdg(tru)}°`, "m b", 1.8) + X(480, 34, ["compas magnétique", "magnetic compass"], "m b") + compass(480, 210, 130, { up: ind }) + PG([[480, 74], [472, 60], [488, 60]], "f1") + X(480, 380, `${hdg(ind)}°`, "m b c1", 1.8);
    },
    n: (S) => { const n = S.h === "n"; return { an: n ? ["En passant par le nord le compas est en retard : sortir du virage avant le cap affiché (undershoot).", "Turning through north the compass lags: roll out before the indicated heading (undershoot)."] : ["Hémisphère sud : en passant par le nord le compas est en avance (overshoot).", "Southern hemisphere: turning through north the compass leads (overshoot)."], as: n ? ["En passant par le sud le compas est en avance : sortir après le cap affiché (overshoot).", "Turning through south the compass leads: roll out after the indicated heading (overshoot)."] : ["Hémisphère sud : en passant par le sud le compas est en retard.", "Southern hemisphere: turning through south the compass lags."], ac: n ? ["Accélération vers l'est ou l'ouest : indication d'un virage vers le nord.", "Accelerating east or west: apparent turn towards north."] : ["Hémisphère sud : accélération = virage apparent vers le sud.", "Southern hemisphere: acceleration = apparent turn towards south."], de: n ? ["Décélération : indication d'un virage vers le sud. ANDS : Accelerate North, Decelerate South.", "Deceleration: apparent turn towards south. ANDS: Accelerate North, Decelerate South."] : ["Hémisphère sud : décélération = virage apparent vers le nord.", "Southern hemisphere: deceleration = apparent turn towards north."] }[S.m]; },
  }],

  "navgen/cartes/projections": [{
    t: ["Trois projections, trois canevas", "Three projections, three graticules"],
    i: [["Mercator", ["Cylindre tangent à l'équateur. Méridiens parallèles, loxodromie = droite, orthodromie courbée vers l'équateur (concavité). Échelle ∝ 1/cos latitude. Convergence de carte nulle.", "Cylinder tangent at the equator. Parallel meridians, rhumb line = straight line, great circle curved (concave to the equator). Scale ∝ 1/cos latitude. Chart convergence zero."]], ["Lambert", ["Cône sécant à deux parallèles standard. Méridiens convergents, orthodromie presque droite. Échelle presque constante, minimale au parallèle d'origine. Convergence de carte = Δlong × sin(parallèle d'origine).", "Cone cutting two standard parallels. Converging meridians, great circle nearly straight. Scale almost constant, minimum at the parallel of origin. Chart convergence = Δlong × sin(parallel of origin)."]], [["Stéréographique polaire", "Polar stereographic"], ["Plan tangent au pôle. Méridiens droits issus du pôle, orthodromie presque droite près du pôle. Convergence de carte = Δlong.", "Plane tangent at the pole. Straight meridians from the pole, great circle almost straight near the pole. Chart convergence = Δlong."]]],
    d: (S) => {
      const g = globe(0, 0, 1, 0, 0);
      const A0 = S.k === 2 ? [70, -60] : [48, -50], B0 = S.k === 2 ? [66, 70] : [48, 50];
      const pr = [
        (la, lo) => [320 + lo * 4.4, 390 - Math.log(tan((45 + la / 2) * rad)) * 215],
        (la, lo) => { const n = sin(46 * rad), rho = 330 * (tan((45 - la / 2) * rad) / tan((45 - 46 / 2) * rad)) ** n; return [320 + rho * sin(n * lo * rad), -90 + rho * cos(n * lo * rad)]; },
        (la, lo) => { const r = 420 * tan((45 - la / 2) * rad); return [320 + r * sin(lo * rad), 205 + r * cos(lo * rad)]; },
      ][S.k];
      const box = [30, 20, 580, 385];
      const lines = [];
      const lats = S.k === 2 ? [50, 60, 70, 80] : S.k === 1 ? [30, 40, 50, 60] : [0, 15, 30, 45, 60];
      const lons = S.k === 2 ? range(12, (i) => -180 + i * 30) : range(7, (i) => -60 + i * 20);
      const la0 = lats[0], la1 = S.k === 2 ? 90 : lats[lats.length - 1];
      for (const la of lats) lines.push(PL(range(121, (i) => { const lo = S.k === 2 ? -180 + i * 3 : -60 + i; return pr(la, lo); }), "sm", 1.1));
      for (const lo of lons) lines.push(PL([pr(la0, lo), pr(la1, lo)], lo === 0 ? "s0" : "sm", lo === 0 ? 1.8 : 1.1));
      const gc = g.gc(A0, B0);
      const rl = range(41, (i) => pr(lerp(A0[0], B0[0], i / 40), lerp(A0[1], B0[1], i / 40)));
      const [a, b] = [pr(...A0), pr(...B0)];
      void box;
      return lines.join("") + PL(gc.map((p) => pr(...p)), "s1", 3.6) + PL(rl, "s3", 3.6) + C(...a, 6, "f0") + C(...b, 6, "f0") + X(a[0] - 10, a[1] + 5, "A", "e b h", 1.2) + X(b[0] + 10, b[1] + 5, "B", "b h", 1.2) + lats.map((la) => { const p = pr(la, S.k === 2 ? 0 : 60); return S.k === 2 ? X(p[0] + 4, p[1] - 4, `${la}°`, "u h", 0.9) : X(min(p[0] + 6, 604), p[1] + 4, `${la}°`, "u h", 0.9); }).join("") + X(20, 428, ["— orthodromie", "— great circle"], "c1 b") + X(200, 428, ["— loxodromie", "— rhumb line"], "c3 b");
    },
  }],
  "navgen/cartes/echelle": [{
    t: ["Échelle et mesure sur la carte", "Scale and measurement"],
    s: { e: { l: ["Échelle", "Scale"], o: [[250000, "1/250 000"], [500000, "1/500 000"], [1000000, "1/1 000 000"]], v: 500000 }, d: { l: ["Longueur mesurée", "Measured length"], min: 1, max: 20, step: 0.1, v: 8.4, u: "cm" } },
    d: (S) => {
      const nm = (S.d * S.e) / 185200;
      const px = 27;
      const x0 = 50, x1 = 50 + S.d * px;
      let s = R(30, 60, 580, 190, "t0 sm", 4, 1.2) + P("M30 180Q160 130 260 176T610 120", "s2", 3) + P("M30 96Q200 130 330 92T610 200", "sm", 5) + P("M30 96Q200 130 330 92T610 200", "sp", 2.5) + `<g opacity=".7">${P("M420 190q40 -30 90 -8q40 24 10 46q-70 20 -100 -38Z", "t4")}</g>`;
      s += L(x0, 150, x1, 150, "s1", 4) + C(x0, 150, 6, "f0") + C(x1, 150, 6, "f0");
      s += R(x0 - 10, 270, 560, 40, "fs s0", 3, 1.6) + range(21, (i) => L(x0 + i * px, 270, x0 + i * px, 270 + (i % 5 ? 10 : 17), "s0", 1.3) + (i % 5 ? "" : X(x0 + i * px, 302, i, "m"))).join("") + X(x0 + 566, 302, "cm", "u") + L(x0, 160, x0, 268, "s1 d", 1.2) + L(x1, 160, x1, 268, "s1 d", 1.2);
      const u = [5, 10, 20][[250000, 500000, 1000000].indexOf(S.e)];
      const un = (u * 185200) / S.e * px;
      return s + X(x0, 345, ["échelle graphique (NM)", "scale bar (NM)"], "u") + range(floorN(540 / un), (i) => R(x0 + i * un, 356, un, 10, i % 2 ? "fs s0" : "f0", 0, 1.2) + X(x0 + i * un, 384, i * u, "m")).join("") + X(x0 + floorN(540 / un) * un, 384, floorN(540 / un) * u, "m");
    },
    r: (S) => { const nm = (S.d * S.e) / 185200; return [[["Distance", "Distance"], `${nf(nm, 1)} NM`], ["", `${nf(nm * 1.852, 1)} km`], [["1 cm représente", "1 cm represents"], `${nf(S.e / 185200, 2)} NM`], [["Temps à 100 kt", "Time at 100 kt"], `${nf((nm / 100) * 60)} min`]]; },
    c: ["Échelle = longueur carte / longueur terrestre. Mesurer les distances sur l'échelle des latitudes du méridien proche (1′ = 1 NM), jamais sur celle des longitudes.", "Scale = chart length / earth length. Measure distances on the latitude scale of a nearby meridian (1′ = 1 NM), never on the longitude scale."],
  }],
  "navgen/cartes/grille": [{
    t: ["Route grille près du pôle", "Grid track near the pole"],
    s: { o: { l: ["Longitude", "Longitude"], min: -170, max: 170, step: 5, v: -50, f: EW }, t: { l: ["Route vraie", "True track"], min: 0, max: 355, step: 5, v: 40, f: (v) => `${hdg(v)}°` } },
    d: (S) => {
      const [cx, cy] = [230, 215];
      const at0 = (la, lo) => [cx + (90 - la) * 9 * sin(lo * rad), cy + (90 - la) * 9 * cos(lo * rad)];
      let s = [80, 75, 70].map((la) => C(cx, cy, (90 - la) * 9, "sm", 1.1)).join("") + range(12, (i) => { const p = at0(68, i * 30); return L(cx, cy, ...p, i ? "sm" : "s0", i ? 1 : 2.4) + X(...at0(66, i * 30), i * 30 > 180 ? `${360 - i * 30}` + tr(["O", "W"]) : i * 30 ? `${i * 30}E` : "0", "m v u", 0.9); }).join("");
      const [x, y] = at0(77, S.o);
      // grid north: parallel to the Greenwich meridian, up the page; true north: towards the pole
      const tn = atan2(cx - x, -(cy - y)) / rad;
      const gt = (S.t - S.o + 720) % 360;
      s += A(x, y, x, y - 82, 1, 3, ["Ng", "GN"]) + A(x, y, ...vec(x, y, tn, 60), 0, 3, ["Nv", "TN"]) + A(x, y, ...vec(x, y, tn + S.t, 96), 2, 4) + C(x, y, 5, "f0");
      s += X(470, 130, ["route vraie", "true track"], "b", isSmall() ? 0.8 : 1) + X(630, 130, `${hdg(S.t)}°`, "e b", 1.2) + X(470, 175, ["convergence", "convergence"], "b", isSmall() ? 0.8 : 1) + X(630, 175, EW(S.o), "e b", isSmall() ? 1 : 1.2) + L(470, 190, 630, 190, "sm", 1.2) + X(470, 220, ["route grille", "grid track"], "b c2", isSmall() ? 0.8 : 1) + X(630, 220, `${hdg(gt)}°`, "e b c2", isSmall() ? 1.2 : 1.4);
      return s;
    },
    c: ["Grille alignée sur le méridien de Greenwich, projection stéréographique polaire nord : route grille = route vraie − longitude est (ou + longitude ouest). La route grille reste constante là où la route vraie change à chaque méridien.", "Grid aligned with the Greenwich meridian, north polar stereographic chart: grid track = true track − east longitude (or + west longitude). The grid track stays constant where the true track changes at every meridian."],
  }],

  "navgen/estime/triangle": [{
    t: ["Le triangle des vitesses", "The triangle of velocities"],
    s: { t: { l: ["Route", "Track"], min: 0, max: 359, step: 1, v: 80, f: (v) => `${hdg(v)}°` }, v: { l: ["Vitesse vraie", "True airspeed"], min: 60, max: 180, step: 5, v: 115, u: "kt" }, d: { l: ["Vent du", "Wind from"], min: 0, max: 359, step: 5, v: 20, f: (v) => `${hdg(v)}°` }, w: { l: ["Force du vent", "Wind speed"], min: 0, max: 50, step: 1, v: 30, u: "kt" } },
    d: (S) => {
      const x = wca(S.t, S.v, S.d, S.w), gs = gsOf(S.t, S.v, S.d, S.w), h = S.t + x;
      const ends = [[0, 0], vec(0, 0, h, S.v), vec(0, 0, S.t, gs)];
      const ext = (i) => max(...ends.map((p) => p[i])) - min(...ends.map((p) => p[i]));
      const k = min(470 / ext(0), 270 / ext(1), 3.4);
      const o = [320, 225];
      const mid = vec(0, 0, S.t, (gs * k) / 2);
      const p0 = [o[0] - mid[0], o[1] - mid[1]];
      const p1 = vec(...p0, h, S.v * k), p2 = vec(...p0, S.t, gs * k);
      let s = L(p0[0], p0[1], p0[0], p0[1] - 60, "sm d", 1.2) + X(p0[0], p0[1] - 66, "N", "m u") + A(...p0, ...p2, 4, 4.5) + A(...p0, ...p1, 2, 4.5) + A(...p1, ...p2, 1, 4.5);
      const lab = (a, b, txt, c, off) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const an = atan2(b[1] - a[1], b[0] - a[0]); return X(min(585, max(55, m[0] - off * sin(an))), m[1] + off * cos(an), txt, `m v b h c${c}`); };
      const side = x > 0 ? 1 : -1;
      s += lab(p0, p2, [`route ${hdg(S.t)}° · GS ${nf(gs)} kt`, `track ${hdg(S.t)}° · GS ${nf(gs)} kt`], 4, -26 * side) + lab(p0, p1, [`cap ${hdg(h)}° · TAS ${S.v} kt`, `heading ${hdg(h)}° · TAS ${S.v} kt`], 2, 26 * side) + (S.w > 3 ? lab(p1, p2, `${tr(["vent", "wind"])} ${hdg(S.d)}/${S.w}`, 1, 46 * side) : "");
      return s + planeTop(...p0, 40, h, { kind: "ga" });
    },
    r: (S) => { const x = wca(S.t, S.v, S.d, S.w); return [[["Dérive corrigée", "Wind correction"], `${nf(abs(x), 1)}° ${x > 0 ? tr(["droite", "right"]) : tr(["gauche", "left"])}`], [["Cap vrai", "True heading"], `${hdg(S.t + x)}°`], ["GS", `${nf(gsOf(S.t, S.v, S.d, S.w))} kt`], [["Vent effectif", "Wind component"], `${nf(-S.w * cos((S.d - S.t) * rad))} kt`], [["Vent traversier", "Crosswind"], `${nf(abs(S.w * sin((S.d - S.t) * rad)))} kt`]]; },
    c: ["Vecteur air (cap, TAS) + vecteur vent = vecteur sol (route, GS). Le vent est donné par sa provenance. Règle rapide : dérive maximale = 60 × vent / TAS.", "Air vector (heading, TAS) + wind vector = ground vector (track, GS). Wind is given by where it comes from. Quick rule: maximum drift = 60 × wind / TAS."],
  }, {
    t: ["Composantes de vent sur la piste", "Runway wind components"],
    s: { r: { l: ["Piste", "Runway"], min: 1, max: 36, step: 1, v: 27, f: two }, d: { l: ["Vent du (magnétique)", "Wind from (magnetic)"], min: 0, max: 359, step: 5, v: 310, f: (v) => `${hdg(v)}°` }, w: { l: ["Force", "Speed"], min: 0, max: 50, step: 1, v: 25, u: "kt" } },
    d: (S) => {
      const [x, y] = [220, 220];
      const rel = S.d - S.r * 10;
      const w = S.w * 3;
      const end = [x, y];
      const st = vec(x, y, rel, w);
      const hw = w * cos(rel * rad), xw = w * sin(rel * rad);
      let s = C(x, y, 190, "sg", 1) + R(x - 22, y - 180, 44, 360, "asphalt") + range(9, (i) => R(x - 1.5, y - 166 + i * 38, 3, 20, "fw")).join("") + X(x, y + 172, two(S.r), "m b w");
      s += L(x, y, x, y - hw, "s4", 1).replace("/>", ' style="display:none"/>') + A(x, y - hw, x, y, hw > 0 ? 4 : 1, 4.5) + A(st[0], st[1], x, st[1], 3, 4) + A(st[0], st[1], ...end, 0, 4) + X(...vec(x, y, rel, w + 20), `${hdg(S.d)}/${S.w}`, "m v b h");
      const m = [["30°", 0.5], ["45°", 0.7], ["60°", 0.9]];
      return s + X(450, 110, ["travers à retenir", "crosswind rule"], "b") + m.map(([a, b], i) => X(450, 140 + i * fs(1.7), `${a} → ${nf(b, 1)} × ${tr(["vent", "wind"])}`, "")).join("");
    },
    r: (S) => { const a = (S.d - S.r * 10) * rad; const hw = S.w * cos(a), xw = S.w * sin(a); return [[hw >= 0 ? ["Vent de face", "Headwind"] : ["Vent arrière", "Tailwind"], `${nf(abs(hw))} kt`, hw < 0 ? "no" : "ok"], [["Vent de travers", "Crosswind"], `${nf(abs(xw))} kt`, abs(xw) > 15 ? "wa" : ""], [["Côté", "Side"], abs(xw) < 0.5 ? "–" : xw > 0 ? ["droite", "right"] : ["gauche", "left"]]]; },
    c: ["Face = V × cos(écart), travers = V × sin(écart). Vent de travers démontré sur le Cessna 172S : 15 kt.", "Headwind = V × cos(angle), crosswind = V × sin(angle). Demonstrated crosswind of the Cessna 172S: 15 kt."],
  }],
  "navgen/estime/un-sur-soixante": [{
    t: ["La règle du 1 sur 60", "The 1 in 60 rule"],
    s: { d: { l: ["Distance parcourue", "Distance flown"], min: 10, max: 90, step: 5, v: 40, u: "NM" }, e: { l: ["Écart latéral", "Distance off track"], min: 0, max: 12, step: 0.5, v: 4, u: "NM" }, r: { l: ["Distance restante", "Distance to go"], min: 10, max: 90, step: 5, v: 60, u: "NM" } },
    d: (S) => {
      const te = (S.e * 60) / S.d, ca = (S.e * 60) / S.r;
      const k = 560 / (S.d + S.r), x0 = 40, y0 = 270, sy = 13;
      const xm = x0 + S.d * k, ym = y0 - S.e * sy, x1 = x0 + (S.d + S.r) * k;
      return L(x0, y0, x1, y0, "s0 d", 2) + L(x0, y0, xm, ym, "s1", 3.5) + L(xm, ym, x1, y0, "s4", 3.5) + L(xm, ym, xm + 90, ym - (90 / (xm - x0)) * (y0 - ym), "s1 d", 1.6) + D(xm, ym + 6, xm, y0, `${nf(S.e, 1)} NM`) + C(x0, y0, 7, "f0") + C(x1, y0, 7, "f0") + X(x0, y0 + 28, "A", "m b", 1.2) + X(x1, y0 + 28, "B", "m b", 1.2) + D(x0, y0 + 60, xm, y0 + 60, `${S.d} NM`) + D(xm, y0 + 60, x1, y0 + 60, `${S.r} NM`) + X(x0 + (xm - x0) * 0.45, y0 - (y0 - ym) * 0.45 - 16, [`écart de route ${nf(te, 1)}°`, `track error ${nf(te, 1)}°`], "m b c1 h") + X((xm + x1) / 2 + 20, (ym + y0) / 2 - 20, [`angle de fermeture ${nf(ca, 1)}°`, `closing angle ${nf(ca, 1)}°`], "b c4 h m") + planeTop(xm, ym, 44, 90 - atan2(y0 - ym, xm - x0) / rad, { kind: "ga" }) + X(320, 60, [`correction totale : ${nf(te + ca, 1)}° pour rejoindre B`, `total correction: ${nf(te + ca, 1)}° to reach B`], "m b", 1.3);
    },
    r: (S) => { const a = (S.e * 60) / S.d, b = (S.e * 60) / S.r; return [[["Pour voler parallèle", "To fly parallel"], `${nf(a, 1)}°`], [["Pour rejoindre B", "To reach B"], `${nf(a + b, 1)}°`], [["Angle exact", "Exact angle"], `${nf(Math.asin(min(1, S.e / S.d)) / rad, 1)}°`]]; },
    c: ["1° d'écart correspond à 1 NM à 60 NM. Angle ≈ écart latéral × 60 / distance, valable jusqu'à environ 20°.", "1° of error is 1 NM at 60 NM. Angle ≈ distance off × 60 / distance, valid up to about 20°."],
  }],
  "navgen/estime/montee-descente": [{
    t: ["Pente, taux et distance de descente", "Gradient, rate and descent distance"],
    s: { h: { l: ["Hauteur à perdre", "Height to lose"], min: 1000, max: 38000, step: 500, v: 30000, u: "ft" }, a: { l: ["Pente", "Angle"], min: 1, max: 6, step: 0.1, v: 3, u: "°" }, g: { l: ["Vitesse sol", "Ground speed"], min: 80, max: 480, step: 10, v: 420, u: "kt" } },
    d: (S) => {
      const d = S.h / (6076 * tan(S.a * rad));
      const x0 = 70, x1 = 590, y1 = 350;
      const yt = y1 - clamp(S.h / 38000 * 230, 30, 230) * 1;
      const a = atan2(y1 - yt, x1 - x0) / rad;
      return ground(y1) + L(x0, yt, x1, y1, "s1", 3) + L(x0, yt, x1, yt, "sm d", 1.2) + D(x0, yt, x0, y1, `${nf(S.h)} ft`) + D(x0, y1 + 34, x1, y1 + 34, `${nf(d, 1)} NM`) + plane(lerp(x0, x1, 0.32), lerp(yt, y1, 0.32) - 9, 80, a) + arc(x0, yt, 130, 90, 90 + a, "s1", 2) + X(x0 + 142, yt + 22, `${nf(S.a, 1)}°`, "b c1 h") + X(x1, yt - 10, "TOD → 0", "e u") + X(330, 34, ["3 × 30 (milliers de ft) ≈ 90 NM à 3°", "3 × 30 (thousands of ft) ≈ 90 NM at 3°"], "m u");
    },
    r: (S) => { const t = tan(S.a * rad); return [[["Distance", "Distance"], `${nf(S.h / (6076 * t), 1)} NM`], [["Pente", "Gradient"], `${nf(t * 100, 1)} %`], [["Taux", "Rate"], `${nf(S.g * 101.27 * t)} ft/min`], [["GS × 5 (3°)", "GS × 5 (3°)"], `${nf(S.g * 5)} ft/min`], [["Durée", "Time"], `${nf(S.h / (S.g * 101.27 * t), 1)} min`]]; },
    c: ["Taux (ft/min) = GS × pente (%) environ. À 3° : 5,2 %, 318 ft/NM, taux ≈ 5 × GS. Vent arrière en descente : commencer plus tôt.", "Rate (ft/min) ≈ GS × gradient (%). At 3°: 5.2%, 318 ft/NM, rate ≈ 5 × GS. Tailwind in descent: start down earlier."],
  }],
  "navgen/estime/calculs": [{
    t: ["CAS, TAS et Mach en montée", "CAS, TAS and Mach in the climb"],
    s: { c: { l: ["CAS", "CAS"], min: 80, max: 340, step: 5, v: 280, u: "kt" }, h: { l: ["Niveau de vol", "Flight level"], min: 0, max: 430, step: 5, v: 250, f: (v) => `FL${String(v).padStart(3, "0")}` }, d: { l: ["Écart ISA", "ISA deviation"], min: -20, max: 30, step: 1, v: 0, u: "°C" } },
    d: (S) => {
      const p = plot({ x: [60, 560], y: [0, 430], xt: 100, yt: 100, xl: ["vitesse (kt)", "speed (kt)"], yl: "FL" });
      const T = (h) => { const q = tas(S.c, h * 100); return q.mach * sound(h * 100, S.d); };
      const q = tas(S.c, S.h * 100);
      const fl = range(87, (i) => i * 5);
      return p.ax + p.p(fl.map((h) => [S.c, h]), "s0", 2.4) + p.p(fl.map((h) => [T(h), h]), "s1", 3) + p.p(fl.map((h) => [0.85 * sound(h * 100, S.d), h]), "s3 d", 2) + X(p.X(S.c) - 6, p.Y(405), "CAS", "e b h") + X(p.X(min(545, 0.85 * sound(8000))) , p.Y(30), "M 0,85".replace(",", tr([",", "."])), "e b c3 h") + p.hl(S.h, "sm") + p.dot(S.c, S.h, 0) + p.dot(min(560, T(S.h)), S.h, 1, `TAS ${nf(T(S.h))} kt`, "e") + void0(q);
    },
    r: (S) => { const q = tas(S.c, S.h * 100); const t = q.mach * sound(S.h * 100, S.d); return [["TAS", `${nf(t)} kt`], ["Mach", nf(q.mach, 3), q.mach > 0.86 ? "no" : ""], ["SAT", `${nf(isaT(S.h * 100) + S.d)} °C`], [["Vitesse du son", "Speed of sound"], `${nf(sound(S.h * 100, S.d))} kt`], ["CAS + 2 %/1 000 ft", `${nf(S.c * (1 + 0.02 * S.h / 10))} kt`]]; },
    c: ["À CAS constante en montée, la TAS et le Mach augmentent. Au point de conjonction, on passe à Mach constant : la CAS et la TAS diminuent ensuite. Règle : TAS ≈ CAS + 2 % par 1 000 ft (basse altitude).", "Climbing at constant CAS, TAS and Mach increase. At the changeover level the climb continues at constant Mach: CAS and TAS then decrease. Rule: TAS ≈ CAS + 2% per 1,000 ft (low level)."],
  }],
  "navgen/estime/position": [{
    t: ["Point par deux relèvements", "Fix from two bearings"],
    s: { a: { l: ["Radial du VOR A", "Radial of VOR A"], min: 20, max: 85, step: 1, v: 50, u: "°" }, b: { l: ["Radial du VOR B", "Radial of VOR B"], min: 275, max: 345, step: 1, v: 310, u: "°" }, e: { l: ["Erreur de chaque relèvement", "Error of each bearing"], min: 0, max: 8, step: 1, v: 4, u: "°" } },
    d: (S) => {
      const Ao = [110, 360], Bo = [530, 360];
      const inter = (a, b) => { const [ux, uy] = [sin(a * rad), -cos(a * rad)], [vx, vy] = [sin(b * rad), -cos(b * rad)]; const dt = ux * vy - uy * vx; const t = ((Bo[0] - Ao[0]) * vy - (Bo[1] - Ao[1]) * vx) / dt; return [Ao[0] + ux * t, Ao[1] + uy * t]; };
      const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => inter(S.a + i * S.e, S.b + j * S.e));
      const p = inter(S.a, S.b);
      const cl = `<clipPath id="ps"><rect x="0" y="0" width="640" height="420"/></clipPath>`;
      const vor = (o, n) => PG(range(6, (i) => pol(...o, 13, i * 60 + 30)), "fs s0", 2) + C(...o, 3, "f0") + X(o[0], o[1] + 32, n, "m b", 1.1);
      const ray = (o, a, c, w) => L(...o, ...vec(...o, a, 640), c, w);
      return cl + `<g clip-path="url(#ps)">${S.e ? PG([Ao, vec(...Ao, S.a - S.e, 640), vec(...Ao, S.a + S.e, 640)], "t2") + PG([Bo, vec(...Bo, S.b - S.e, 640), vec(...Bo, S.b + S.e, 640)], "t3") + PG(q, "f1 o5") : ""}${ray(Ao, S.a, "s2", 2.6)}${ray(Bo, S.b, "s3", 2.6)}</g>` + vor(Ao, "VOR A") + vor(Bo, "VOR B") + (p[1] > 10 ? planeTop(...p, 34, 20, { kind: "ga" }) : "");
    },
    r: (S) => { const cut = (S.a - S.b + 360) % 180; const c = min(cut, 180 - cut); return [[["Angle de recoupement", "Angle of cut"], `${nf(c)}°`, c > 60 ? "ok" : c > 35 ? "wa" : "no"], [["Qualité", "Quality"], c > 60 ? ["bonne", "good"] : c > 35 ? ["moyenne", "fair"] : ["mauvaise", "poor"]]]; },
    c: ["Le losange magenta contient toutes les positions possibles. Meilleur recoupement à 90° pour deux lignes, 60° pour trois. Une ligne ancienne se transporte de la distance parcourue avant de la croiser avec la nouvelle.", "The magenta quadrilateral holds every possible position. Best cut is 90° for two lines, 60° for three. An older line is transferred by the distance flown before crossing it with the new one."],
  }],
};
function floorN(v) { return Math.floor(v); }
function void0() { return ""; }
