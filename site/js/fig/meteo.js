// 050 Meteorology
import { SP, AR, X, L, P, PL, PG, R, C, E, G, A, D, N, at, arc, pol, plot, bars, plane, planeTop, hit, cells, cloud, ground, sky, nf, rad, sin, cos, tan, atan2, sqrt, abs, min, max, PI, clamp, lerp, range, tab, two, hdg, isaT, isaP, isaRho, sigma, fs, isSmall, globe, lamp, tr } from "./kit.js";

const HI = ["A", "H"], LO = ["D", "L"]; // high / low letters: French A and D, English H and L
const ppH = (t) => 6.112 * Math.exp((17.62 * t) / (243.12 + t)); // saturation vapour pressure, hPa
const drops = (x, y, w, h, T, c = "s2", v = 90, n = 16) => range(n, (i) => { const px = x + ((i * 0.618) % 1) * w; const py = y + ((((i * 0.755) % 1) * h + T * v) % h); return L(px, py, px - 3, py + 9, c, 1.4); }).join("");
const flakes = (x, y, w, h, T, n = 16) => range(n, (i) => { const px = x + ((i * 0.618) % 1) * w + 5 * sin(T + i); const py = y + ((((i * 0.755) % 1) * h + T * 26) % h); return C(px, py, 2.2, "fs s2", 1.2); }).join("");
// wind barb: direction the wind comes from, speed in kt
const barb = (x, y, dir, kt, c = "s0", sc = 1) => {
  let q = Math.round(kt / 5) * 5, d = 44, s = L(0, 0, 0, -44, c, 2);
  while (q >= 50) { s += PG([[0, -d], [14, -d - 2], [0, -d + 9]], c.replace("s", "f")); d -= 11; q -= 50; }
  while (q >= 10) { s += L(0, -d, 14, -d - 5, c, 2); d -= 6; q -= 10; }
  if (q >= 5) s += L(0, -(d === 44 ? 38 : d), 7, -(d === 44 ? 38 : d) - 3, c, 2);
  return at(x, y, C(0, 0, 3.5, "fs s0", 1.6) + s, dir, sc);
};
const cb = (x, y, w, h) => P(`M${x - w * 0.42} ${y}C${x - w * 0.55} ${y - h * 0.18} ${x - w * 0.4} ${y - h * 0.3} ${x - w * 0.42} ${y - h * 0.42}C${x - w * 0.5} ${y - h * 0.6} ${x - w * 0.32} ${y - h * 0.7} ${x - w * 0.36} ${y - h * 0.86}C${x - w * 0.6} ${y - h * 0.9} ${x - w * 0.75} ${y - h * 0.96} ${x - w * 0.8} ${y - h}H${x + w * 0.95}C${x + w * 0.8} ${y - h * 0.94} ${x + w * 0.55} ${y - h * 0.9} ${x + w * 0.4} ${y - h * 0.84}C${x + w * 0.5} ${y - h * 0.66} ${x + w * 0.36} ${y - h * 0.56} ${x + w * 0.44} ${y - h * 0.4}C${x + w * 0.5} ${y - h * 0.24} ${x + w * 0.38} ${y - h * 0.16} ${x + w * 0.42} ${y}Z`, "cloud", 1.6);

export default {
  "meteo/atmosphere/isa": [{
    t: ["L'atmosphère type, niveau par niveau", "The standard atmosphere, level by level"],
    s: { h: { l: ["Altitude", "Altitude"], min: 0, max: 60000, step: 500, v: 39000, u: "ft" }, d: { l: ["Écart à l'ISA", "ISA deviation"], min: -20, max: 30, step: 1, v: 0, u: "°C" } },
    d: (S) => {
      const p = plot({ x: [-80, 45], y: [0, 60], xt: 20, yt: 10, box: [60, 24, 270, 360], xl: ["température (°C)", "temperature (°C)"], yl: ["× 1 000 ft", "× 1,000 ft"] });
      const t = (h) => isaT(h * 1000);
      const inv = (h) => h;
      void inv;
      const line = (dT, c, w) => p.p(range(61, (i) => [t(i) + dT, i]), c, w);
      const col = 420;
      const Y = (h) => p.Y(h);
      let s = R(p.l, p.t, p.w, Y(36.089) - p.t, "t2") + p.ax + p.hl(36.089, "s1 d", ["tropopause ISA 36 090 ft", "ISA tropopause 36,090 ft"]) + X(p.l + 8, p.t + 16, ["stratosphère", "stratosphere"], "c2") + X(p.l + 8, Y(1.6), ["troposphère : −1,98 °C / 1 000 ft", "troposphere: −1.98 °C / 1,000 ft"], "u");
      s += line(0, "s0", 2.6) + (S.d ? line(S.d, "s1 d", 2) : "") + p.hl(S.h / 1000, "sm") + p.dot(isaT(S.h) + S.d, S.h / 1000, 1);
      // column: pressure levels
      s += X(col, 14, ["pression", "pressure"], "u m") + X(col + 120, 14, ["densité", "density"], "u m");
      s += range(31, (i) => { const h = i * 2; const k = isaP(h * 1000) / 1013.25, k2 = sigma(h * 1000); return L(col - 46 * k, Y(h), col + 46 * k, Y(h), "s2", 3) + L(col + 120 - 46 * k2, Y(h), col + 120 + 46 * k2, Y(h), "s3", 3); }).join("");
      return s + plane(col - 4, Y(S.h / 1000) - 4, 70) + L(col - 60, Y(S.h / 1000) + 4, col + 180, Y(S.h / 1000) + 4, "s1", 1.6);
    },
    r: (S) => [[["Température", "Temperature"], `${nf(isaT(S.h) + S.d, 1)} °C`], [["Pression", "Pressure"], `${nf(isaP(S.h))} hPa`], [["Densité relative", "Relative density"], nf(sigma(S.h, S.d), 3)], [["Vitesse du son", "Speed of sound"], `${nf(38.95 * sqrt(isaT(S.h) + S.d + 273.15))} kt`]],
    c: ["ISA au niveau de la mer : 15 °C, 1013,25 hPa, 1,225 kg/m³. Repères : 500 hPa vers FL180, 300 hPa vers FL300, 200 hPa vers FL390. La pression baisse de moitié environ tous les 18 000 ft.", "ISA at sea level: 15 °C, 1013.25 hPa, 1.225 kg/m³. Landmarks: 500 hPa near FL180, 300 hPa near FL300, 200 hPa near FL390. Pressure roughly halves every 18,000 ft."],
  }],
  "meteo/atmosphere/altimetrie": [{
    t: ["Voler d'une haute vers une basse pression", "Flying from high to low pressure"],
    s: { q: { l: ["QNH à l'arrivée", "QNH at destination"], min: 970, max: 1040, step: 1, v: 985, u: "hPa" }, t: { l: ["Écart de température à l'ISA", "Temperature deviation from ISA"], min: -40, max: 20, step: 1, v: 0, u: "°C" }, i: { l: ["Altitude indiquée (calage 1013)", "Indicated altitude (set 1013)"], min: 2000, max: 8000, step: 500, v: 5000, u: "ft" } },
    d: (S) => {
      const gy = 380, sc = 0.036;
      const tru = (x) => { const q = lerp(1013, S.q, x), dT = lerp(0, S.t, x); return S.i * (1 + dT * 0.004) + (q - 1013) * 27; };
      const Y = (h) => gy - h * sc;
      const surf = (h0, c, lab) => { const f = (x) => { const q = lerp(1013, S.q, x), dT = lerp(0, S.t, x); return h0 * (1 + dT * 0.004) + (q - 1013) * 27; }; return SP(range(21, (i) => [40 + i * 28, Y(max(-300, f(i / 20)))]), c, 1.4) + X(44, Y(f(0)) - 5, lab, "u h"); };
      let s = sky() + ground(gy);
      s += surf(0, "sm d", "1013 hPa") + surf(3000, "sm d", "3 000 ft") + surf(6000, "sm d", "6 000 ft") + SP(range(21, (i) => [40 + i * 28, Y(tru(i / 20))]), "s1", 2.6);
      const a = atan2(Y(tru(1)) - Y(tru(0)), 560) / rad;
      s += plane(130, Y(tru(0.16)) - 8, 86, a) + plane(520, Y(tru(0.857)) - 8, 86, a);
      s += D(590, Y(tru(1)), 590, gy, `${nf(tru(1))} ft`) + D(76, Y(tru(0)), 76, gy, "");
      s += X(60, gy + 24, "QNH 1013", "b") + X(620, gy + 24, `QNH ${S.q}`, "e b") + P(`M470 ${gy}L520 ${gy - 88}L560 ${gy}Z`, "gnd s0", 1.6) + X(470, gy + 44, ["relief 2 400 ft", "terrain 2,400 ft"], "m u");
      return s;
    },
    r: (S) => { const q = (S.q - 1013) * 27, t = S.i * S.t * 0.004; return [[["Indiquée", "Indicated"], `${nf(S.i)} ft`], [["Erreur de pression", "Pressure error"], `${nf(q)} ft`, q < 0 ? "no" : ""], [["Erreur de température", "Temperature error"], `${nf(t)} ft`, t < 0 ? "no" : ""], [["Altitude vraie", "True altitude"], `${nf(S.i + q + t)} ft`, q + t < -500 ? "no" : "ok"]]; },
    c: ["27 ft par hPa, 4 % de l'altitude par tranche de 10 °C d'écart à l'ISA. « De la haute vers la basse, prends garde à la casse » : sans recaler l'altimètre, l'avion descend réellement ; l'air froid produit le même effet.", "27 ft per hPa, 4% of altitude per 10 °C deviation from ISA. \"High to low, look out below\": without resetting the altimeter the aircraft really descends; cold air has the same effect."],
  }],
  "meteo/atmosphere/humidite": [{
    t: ["Gradients et stabilité : une parcelle qui monte", "Lapse rates and stability: a rising parcel"],
    s: { e: { l: ["Gradient de l'environnement", "Environmental lapse rate"], min: 0, max: 4, step: 0.1, v: 2, u: ["°C/1 000 ft", "°C/1,000 ft"] }, t: { l: ["Température au sol", "Surface temperature"], min: 5, max: 35, step: 1, v: 24, u: "°C" }, d: { l: ["Point de rosée au sol", "Surface dew point"], min: -5, max: 30, step: 1, v: 14, u: "°C" } },
    on: (S) => { if (S.d > S.t) S.d = S.t; },
    d: (S) => {
      const td = min(S.d, S.t);
      const base = ((S.t - td) / 2.5); // thousands of ft, spread / (3 - 0.5)
      const env = (h) => S.t - S.e * h, par = (h) => (h <= base ? S.t - 3 * h : S.t - 3 * base - 1.5 * (h - base));
      const p = plot({ x: [-30, 40], y: [0, 14], xt: 10, yt: 2, box: [58, 26, 320, 350], xl: ["température (°C)", "temperature (°C)"], yl: ["× 1 000 ft", "× 1,000 ft"] });
      let top = base;
      for (let h = base; h <= 14; h += 0.1) if (par(h) >= env(h) - 0.01) top = h; else if (h > base + 0.2) break;
      const free = S.e > 3 || (S.e > 1.5 && par(base + 4) > env(base + 4));
      const Y = (h) => p.Y(h);
      const st = S.e < 1.5 ? 0 : S.e > 3 ? 2 : 1;
      let s = p.ax + p.p(range(15, (h) => [env(h), h]), "s0", 2.6) + p.p([[S.t, 0], [par(min(14, base)), min(14, base)]], "s1", 3) + (base < 14 ? p.p([[par(base), base], [par(14), 14]], "s2", 3) + p.hl(base, "sm d", ["base des nuages", "cloud base"], "e") : "") + p.p([[td, 0], [td - 0.5 * min(14, base), min(14, base)]], "s4 d", 1.6);
      s += X(p.X(env(11)) + (S.e < 2 ? 8 : -6), Y(11), ["environnement", "environment"], `${S.e < 2 ? "" : "e"} b h`) + X(66, 398 + fs(0.8), "", "u");
      const cx = 510;
      s += ground(Y(0)).replace('x="0"', 'x="400"').replace('width="640"', 'width="240"').replace('x1="0"', 'x1="400"');
      if (base < 13) { const H = st === 0 ? 16 : st === 1 ? 60 + (free ? 60 : 0) : (min(13.5, 14) - base) * 25; s += st === 0 ? range(3, (i) => cloud(cx - 50 + i * 50, Y(base), 100)).join("") : H > 130 ? cb(cx, Y(base), 130, min(H, Y(base) - 20)) : cloud(cx, Y(base), 150) + cloud(cx + 6, Y(base) - 34, 110); }
      return s + L(p.l + p.w, Y(base), 600, Y(base), "sm d", 1) + A(cx, Y(0) - 6, cx, Y(min(base, 13)) + 10, 1, 2.5) + X(cx, 22, [["stable absolu", "conditionnellement instable", "instable absolu"][st], ["absolutely stable", "conditionally unstable", "absolutely unstable"][st]], `m b ${["c4", "c3", "c1"][st]}`);
    },
    r: (S) => { const td = min(S.d, S.t), b = (S.t - td) / 2.5; return [[["Humidité relative au sol", "Surface relative humidity"], `${nf((ppH(td) / ppH(S.t)) * 100)} %`], [["Base des cumulus", "Cumulus base"], `${nf(b * 1000)} ft`], [["Adiabatique sec", "Dry adiabatic"], "3 °C"], [["Adiabatique saturé", "Saturated adiabatic"], `≈ ${nf(1.5, 1)} °C`]]; },
    c: ["Trait magenta : parcelle non saturée (3 °C/1 000 ft). Trait bleu : parcelle saturée (environ 1,5 °C). Si la parcelle reste plus chaude que l'environnement, elle continue de monter. Base ≈ (T − Td) × 400 ft.", "Magenta: unsaturated parcel (3 °C/1,000 ft). Blue: saturated parcel (about 1.5 °C). If the parcel stays warmer than its environment, it keeps rising. Base ≈ (T − Td) × 400 ft."],
  }],

  "meteo/vent/vent-general": [{
    t: ["Vent géostrophique et vent de surface", "Geostrophic and surface wind"],
    s: { g: { l: ["Écart entre isobares (4 hPa)", "Isobar spacing (4 hPa)"], min: 80, max: 400, step: 10, v: 200, u: "km" }, l: { l: ["Latitude nord", "North latitude"], min: 20, max: 70, step: 1, v: 48, u: "°" }, f: { l: ["Niveau", "Level"], o: [["h", ["Au-dessus de 2 000 ft", "Above 2,000 ft"]], ["s", ["Surface, terre", "Surface, land"]], ["m", ["Surface, mer", "Surface, sea"]]], v: "h" } },
    d: (S) => {
      const f = 2 * 7.292e-5 * sin(S.l * rad);
      const Vg = (400 / (S.g * 1000) / 1.2 / f) * 1.94384;
      const k = { h: [1, 0], s: [0.5, 30], m: [0.7, 10] }[S.f];
      const v = Vg * k[0], a = k[1];
      const sp = clamp(S.g * 0.36, 36, 120);
      const y0 = 215;
      let s = "";
      for (let i = -4; i <= 4; i++) { const y = y0 + i * sp; if (y > 34 && y < 420) s += L(20, y, 620, y, "sm", 1.4) + X(30, y - 5, `${1012 + i * 4}`, "u h"); }
      s += X(600, 36, LO, "e b c1", 2) + X(600, 425, HI, "e b c2", 2);
      const [x, y] = [270, y0];
      const len = clamp(v * 3.2, 30, 260);
      s += A(x, y, x, y - 86, 3, 4, ["force de pression", "pressure force"]) + A(x, y, x + 86 * sin(a * rad) * 0.6, y + 86 * cos(a * rad) * (S.f === "h" ? 1 : 0.85), 2, 4, ["Coriolis", "Coriolis"], "") + A(x, y, x + len * cos(a * rad), y - len * sin(a * rad), 1, 5, `${nf(v)} kt`) + (a ? A(x, y, x - 60 * cos(a * rad), y + 60 * sin(a * rad), 0, 3, ["frottement", "friction"], "e") : "") + C(x, y, 6, "f0");
      return s;
    },
    r: (S) => { const f = 2 * 7.292e-5 * sin(S.l * rad); const Vg = (400 / (S.g * 1000) / 1.2 / f) * 1.94384; const k = { h: [1, 0], s: [0.5, 30], m: [0.7, 10] }[S.f]; return [[["Vent géostrophique", "Geostrophic wind"], `${nf(Vg)} kt`], [["Vent au niveau choisi", "Wind at this level"], `${nf(Vg * k[0])} kt`], [["Angle vers la dépression", "Angle towards the low"], `${k[1]}°`]]; },
    c: ["Hémisphère nord : dos au vent, les basses pressions sont à gauche (Buys-Ballot). Près du sol le frottement réduit le vent, donc la force de Coriolis : il coupe les isobares vers la dépression, d'environ 30° sur terre et 10° en mer.", "Northern hemisphere: with your back to the wind, low pressure is on your left (Buys Ballot). Near the ground friction slows the wind, hence the Coriolis force: it crosses the isobars towards the low, by about 30° over land and 10° over sea."],
  }],
  "meteo/vent/vents-locaux": [{
    t: ["Vents locaux", "Local winds"],
    i: [[["Brise de mer", "Sea breeze"], ["Le jour, la terre se réchauffe plus vite : l'air monte sur terre et l'air marin vient le remplacer. 10 à 15 kt, jusqu'à 1 000 ft environ.", "By day the land warms faster: air rises over land and sea air replaces it. 10 to 15 kt, up to about 1,000 ft."]], [["Brise de terre", "Land breeze"], ["La nuit, la terre se refroidit : l'air s'écoule vers la mer. Plus faible, environ 5 kt.", "At night the land cools: air flows towards the sea. Weaker, about 5 kt."]], [["Anabatique et catabatique", "Anabatic and katabatic"], ["Le jour l'air remonte les pentes ensoleillées ; la nuit l'air froid, plus dense, descend dans la vallée (plus fort).", "By day air flows up sunny slopes; at night cold, denser air drains into the valley (stronger)."]], [["Foehn", "Foehn"], ["L'air monte en se saturant (−1,5 °C/1 000 ft), perd son eau, puis redescend sec (+3 °C/1 000 ft) : plus chaud et plus sec sous le vent.", "Air rises and saturates (−1.5 °C/1,000 ft), loses its water, then descends dry (+3 °C/1,000 ft): warmer and drier on the lee side."]], [["Onde de relief", "Mountain wave"], ["Vent d'au moins 20 kt perpendiculaire à la crête, couche stable au sommet. Ondes jusqu'à la tropopause, rotors turbulents sous les crêtes, nuages lenticulaires.", "Wind of at least 20 kt across the ridge, stable layer at the top. Waves up to the tropopause, turbulent rotors under the crests, lenticular clouds."]]],
    an: true,
    d: (S) => {
      const k = S.k, y = 340;
      const loop = (dir, c) => range(4, (i) => { const pth = [[170, 300], [470, 300], [470, 130], [170, 130]]; const q = ((S.T * 0.09 + i / 4) % 1) * 4; const a = pth[floorI(q) % 4], b = pth[(floorI(q) + 1) % 4]; const u = q % 1; const p = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; return C(dir > 0 ? p[0] : 640 - p[0], p[1], 5, c); }).join("");
      if (k < 2) {
        const day = k === 0;
        let s = sky() + P(`M0 ${y}H330V440H0Z`, "sea") + P(`M330 ${y}Q420 ${y - 14} 640 ${y - 20}V440H330Z`, "gnd") + L(0, y, 330, y, "s2", 2) + P(`M330 ${y}Q420 ${y - 14} 640 ${y - 20}`, "s0", 2);
        s += day ? A(170, 300, 460, 300, 2, 5) + A(480, 290, 480, 150, 1, 4) + A(460, 130, 180, 130, 0, 2.5) + A(160, 140, 160, 290, 0, 2.5) + C(560, 60, 24, "t3 s3", 2) + cloud(480, 124, 130) : A(460, 300, 170, 300, 2, 4) + A(160, 290, 160, 170, 1, 3) + A(180, 150, 460, 150, 0, 2.2) + A(480, 160, 480, 290, 0, 2.2) + P("M556 40a26 26 0 1 0 22 40a22 22 0 1 1-22-40z", "t3 s3", 1.6);
        return s + loop(day ? 1 : -1, "f2") + X(120, 380, day ? ["mer fraîche", "cool sea"] : ["mer plus chaude", "warmer sea"], "m b") + X(500, 380, day ? ["terre chaude", "warm land"] : ["terre froide", "cold land"], "m b") + X(330, 324, ["12 kt", "5 kt"][k], "m b c2 h") + X(480, day ? 250 : 400, "", "");
      }
      if (k === 2) return R(0, 0, 320, 440, "sky") + R(320, 0, 320, 440, "t0") + P("M0 400L150 380L300 120L320 100V440H0Z", "gnd s0", 1.6) + P("M640 400L490 380L340 120L320 100V440H640Z", "gnd s0", 1.6) + C(60, 60, 24, "t3 s3", 2) + P("M590 34a26 26 0 1 0 22 40a22 22 0 1 1-22-40z", "t3 s3", 1.6) + range(3, (i) => { const u = (S.T * 0.25 + i / 3) % 1; return A(150 + u * 100, 360 - u * 172, 172 + u * 100, 322 - u * 172, 1, 4) + A(390 + u * 96, 188 + u * 166, 412 + u * 96, 226 + u * 166, 2, 5); }).join("") + X(70, 230, ["anabatique\n(jour)", "anabatic\n(day)"], "b c1") + X(570, 230, ["catabatique\n(nuit)", "katabatic\n(night)"], "m b c2");
      if (k === 3) { const T0 = 20, up = 8, base = 2; const t1 = T0 - 3 * base, t2 = t1 - 1.5 * (up - base), t3 = t2 + 3 * up; return sky() + P("M0 380H130L310 110L330 110L520 380H640V440H0Z", "gnd s0", 1.6) + P("M226 236C200 180 250 90 330 80C380 78 380 100 332 108L312 108Z", "cloud", 1.5) + drops(200, 200, 90, 90, S.T) + A(50, 350, 130, 350, 2, 4) + A(170, 310, 290, 130, 2, 4) + A(350, 130, 480, 316, 1, 4) + A(520, 350, 610, 350, 1, 4) + X(60, 405, `${T0} °C`, "b") + X(134, 236, `${t1} °C\n2 000 ft`, "e b h") + X(320, 66, `${t2} °C · 8 000 ft`, "m b h") + X(590, 405, `${t3} °C`, "m b c1") + X(430, 180, ["descente sèche\n+3 °C / 1 000 ft", "dry descent\n+3 °C / 1,000 ft"], "c1 h"); }
      const wv = (x, a, y0) => y0 - a * sin(((x - 210) / 150) * 2 * PI - PI / 2) * (x > 180 ? Math.exp(-(x - 200) / 520) : 0) - (x <= 300 ? a * Math.exp(-(((x - 180) / 60) ** 2)) : 0);
      return sky() + P(`M0 390H70L180 220L280 390H640V440H0Z`, "gnd s0", 1.6) + [70, 120, 170, 220].map((h, i) => SP(range(33, (j) => [j * 20, wv(j * 20, 24 + i * 3, h)]), "s2", 1.8)).join("") + range(3, (i) => E(345 + i * 150 - 60, 56 + i * 3, 52, 9, "cloud", 1.5)).join("") + range(2, (i) => AR(290 + i * 150, 318, 26, S.T * 200, S.T * 200 + 290, 1, 3) + X(290 + i * 150, 372, "rotor", "m c1 b h")).join("") + A(12, 150, 60, 150, 0, 4) + X(12, 134, ["> 20 kt", "> 20 kt"], "b h") + X(320, 34, ["lenticulaires", "lenticular clouds"], "m b h");
    },
  }],
  "meteo/vent/jet-cat": [{
    t: ["Coupe du courant-jet, face à l'est", "Jet stream cross-section, looking east"],
    s: { v: { l: ["Vitesse au cœur", "Core speed"], min: 60, max: 200, step: 5, v: 140, u: "kt" }, x: { l: ["Position de l'avion", "Aircraft position"], min: 0, max: 100, step: 1, v: 30, u: "%" }, h: { l: ["Niveau", "Level"], min: 240, max: 430, step: 5, v: 350, f: (v) => `FL${v}` } },
    d: (S) => {
      const [cx, cy] = [330, 170];
      const Y = (fl) => 390 - ((fl - 180) / 280) * 340;
      let s = R(0, 0, 640, 440, "sky");
      const f = (x, y) => { const dx = (x - cx) / (x < cx ? 95 : 160), dy = (y - cy) / 62; return S.v * Math.exp(-(dx * dx + dy * dy)); };
      for (const v of [40, 60, 80, 100, 120, 140, 160, 180]) if (v < S.v) { const r = sqrt(Math.log(S.v / v)); s += P(`M${cx - 95 * r} ${cy}A${95 * r} ${62 * r} 0 0 1 ${cx} ${cy - 62 * r}A${160 * r} ${62 * r} 0 0 1 ${cx + 160 * r} ${cy}A${160 * r} ${62 * r} 0 0 1 ${cx} ${cy + 62 * r}A${95 * r} ${62 * r} 0 0 1 ${cx - 95 * r} ${cy}Z`, "s2", 1.4) + X(cx + 160 * r - 2, cy + 4, v, "e c2 h", 0.9); }
      s += E(cx - 66, cy + 6, 26, 62, "t1 s1 d", 1.6) + X(16, 40, ["CAT la plus forte :\ncôté froid du jet", "strongest CAT:\ncold side of the jet"], "c1 b h") + L(130, 62, cx - 76, cy - 30, "s1", 1);
      s += PL([[0, Y(300)], [220, Y(300)]], "s0", 3) + PL([[260, Y(420)], [640, Y(440)]], "s0", 3) + X(10, Y(300) - 8, ["tropopause polaire", "polar tropopause"], "b h") + X(630, Y(430) - 14, ["tropopause tropicale", "tropical tropopause"], "e b h") + PL([[300, 410], [250, 300], [200, 230]], "s1", 3) + X(262, 398, ["front polaire", "polar front"], "e c1 b h") + X(70, 330, ["air froid", "cold air"], "b c2", 1.2) + X(470, 350, ["air chaud", "warm air"], "b c1", 1.2) + C(cx, cy, 5, "f2");
      const [x, y] = [40 + S.x * 5.6, Y(S.h)];
      return s + X(14, 425, ["nord (basses pressions)", "north (low pressure)"], "u") + X(626, 425, ["sud", "south"], "e u") + [240, 300, 360, 420].map((fl) => X(634, Y(fl) + 4, `FL${fl}`, "e u h", 0.85)).join("") + G(plane(0, 0, 60), `translate(${x} ${y})`) + X(x, y - 16, `${nf(f(x, y))} kt`, "m b h");
    },
    r: (S) => { const x = 40 + S.x * 5.6, y = 390 - ((S.h - 180) / 280) * 340; const f = (x, y) => S.v * Math.exp(-((((x - 330) / (x < 330 ? 95 : 160)) ** 2) + ((y - 170) / 62) ** 2)); const shv = abs(f(x, y - 6) - f(x, y + 6)) / (12 * 280 / 340 / 10), shh = (abs(f(x + 11, y) - f(x - 11, y)) / 22) * 11; return [[["Vent", "Wind"], `270/${nf(f(x, y))}`], [["Cisaillement vertical", "Vertical shear"], `${nf(shv, 1)} kt/1 000 ft`, shv > 6 ? "no" : shv > 4 ? "wa" : "ok"], [["Risque de CAT", "CAT risk"], shv > 6 || (shh > 12 && x < 330) ? ["fort", "high"] : shv > 4 || shh > 8 ? ["modéré", "moderate"] : ["faible", "low"], shv > 6 || (shh > 12 && x < 330) ? "no" : "ok"]]; },
    c: ["Le cœur est dans l'air chaud, dans la cassure de tropopause, au-dessus de la position à 500 hPa du front. Jet : au moins 60 kt. Turbulence en air clair probable au-delà de 4 kt/1 000 ft (vertical) ou 20 kt/100 NM (horizontal). Pour en sortir, changer de niveau.", "The core lies in the warm air, in the tropopause break, above the 500 hPa position of the front. Jet: at least 60 kt. Clear air turbulence is likely beyond 4 kt/1,000 ft (vertical) or 20 kt/100 NM (horizontal). To escape, change level."],
  }],

  "meteo/nuages/nuages": [{
    t: ["Les dix genres de nuages", "The ten cloud types"],
    i: [["Ci", ["Cirrus : cristaux de glace, filaments. Aucune précipitation au sol, pas de givrage notable.", "Cirrus: ice crystals, filaments. No precipitation reaching the ground, no significant icing."]], ["Cc", ["Cirrocumulus : petits éléments en rides, « ciel moutonné » d'altitude.", "Cirrocumulus: small rippled elements, mackerel sky."]], ["Cs", ["Cirrostratus : voile donnant un halo. Annonce souvent un front chaud.", "Cirrostratus: veil producing a halo. Often announces a warm front."]], ["Ac", ["Altocumulus : galets. Castellanus : instabilité d'altitude, orages possibles.", "Altocumulus: rounded elements. Castellanus: instability aloft, thunderstorms possible."]], ["As", ["Altostratus : voile gris, soleil comme derrière un verre dépoli. Pluie ou neige faible, givrage modéré.", "Altostratus: grey sheet, sun seen as through frosted glass. Light rain or snow, moderate icing."]], ["Ns", ["Nimbostratus : couche épaisse et sombre, pluie continue, givrage modéré à fort.", "Nimbostratus: thick dark layer, continuous rain, moderate to severe icing."]], ["Sc", ["Stratocumulus : rouleaux, le plus fréquent. Turbulence faible à modérée.", "Stratocumulus: rolls, the most common. Light to moderate turbulence."]], ["St", ["Stratus : couche basse uniforme, bruine. Plafond bas, visibilité réduite.", "Stratus: uniform low layer, drizzle. Low ceiling, reduced visibility."]], ["Cu", ["Cumulus : convection. TCU : averses, givrage clair, turbulence modérée à forte.", "Cumulus: convection. TCU: showers, clear ice, moderate to severe turbulence."]], ["Cb", ["Cumulonimbus : tous les dangers. Averses, grêle, foudre, givrage fort, cisaillement.", "Cumulonimbus: every hazard. Showers, hail, lightning, severe icing, wind shear."]]],
    an: true,
    d: (S) => {
      const on = (i) => (S.k === i ? "t1 s1" : "cloud");
      const lab = (i, x, y) => hit("k", i, R(x - 15, y - 12, 30, 22, S.k === i ? "f1" : "fs sm", 4, 1.2) + X(x, y - 1, ["Ci", "Cc", "Cs", "Ac", "As", "Ns", "Sc", "St", "Cu", "Cb"][i], `m v b ${S.k === i ? "w" : ""}`, 0.95));
      let s = sky() + ground(400);
      s += L(0, 150, 640, 150, "sg", 1.4) + L(0, 285, 640, 285, "sg", 1.4) + X(634, 146, "FL200", "e u") + X(634, 281, "6 500 ft", "e u") + X(6, 20, ["étage supérieur", "high"], "u") + X(6, 168, ["étage moyen", "medium"], "u") + X(6, 303, ["étage inférieur", "low"], "u");
      s += range(4, (i) => P(`M${70 + i * 22} ${60 + i * 7}q30 -26 62 -18q-10 4 -14 12`, on(0) === "cloud" ? "s0" : "s1", 2)).join("") + range(10, (i) => E(215 + (i % 5) * 18, 62 + (i > 4 ? 16 : 0), 7, 4.5, on(1), 1.2)).join("") + R(320, 58, 130, 12, on(2), 6, 1.3);
      s += range(6, (i) => E(100 + (i % 3) * 40, 200 + (i > 2 ? 20 : 0), 17, 9, on(3), 1.4)).join("") + R(240, 196, 120, 22, on(4), 8, 1.4) + P("M380 180H480Q492 260 478 330H382Q368 260 380 180Z", on(5), 1.4) + drops(384, 332, 90, 64, S.T);
      s += range(4, (i) => E(80 + i * 34, 336, 21, 11, on(6), 1.4)).join("") + R(225, 366, 130, 14, on(7), 6, 1.4) + G(cloud(60, 392, 62, S.k === 8 ? "t1 s1" : "cloud")) + G(cb(560, 380, 78, 330).replace('class="cloud"', `class="${on(9)}"`)) + drops(532, 380, 60, 20, S.T);
      return s + lab(0, 100, 100) + lab(1, 252, 106) + lab(2, 385, 92) + lab(3, 140, 246) + lab(4, 300, 238) + lab(5, 430, 250) + lab(6, 190, 312) + lab(7, 290, 350) + lab(8, 116, 384) + lab(9, 560, 220);
    },
    c: ["Touchez un nuage. Étages aux latitudes tempérées : supérieur 16 500 à 45 000 ft, moyen 6 500 à 23 000 ft, inférieur sous 6 500 ft.", "Touch a cloud. Levels in temperate latitudes: high 16,500 to 45,000 ft, medium 6,500 to 23,000 ft, low below 6,500 ft."],
  }],
  "meteo/nuages/brouillard": [{
    t: ["Formation des brouillards", "How fog forms"],
    i: [[["Rayonnement", "Radiation"], ["Nuit claire, humidité élevée, vent de 2 à 8 kt : le sol refroidit l'air à son contact. Se forme surtout à l'aube, se dissipe avec le soleil ou le vent.", "Clear night, high humidity, wind 2 to 8 kt: the ground cools the air in contact with it. Forms mostly around dawn, clears with sun or wind."]], [["Advection", "Advection"], ["Air doux et humide poussé sur une surface froide (mer ou sol). Jusqu'à 15 kt de vent, jour et nuit, peut durer des jours.", "Mild moist air blown over a cold surface (sea or land). Up to 15 kt of wind, day and night, may last for days."]], [["Pente", "Upslope"], ["Air humide et stable forcé de monter une pente : il se refroidit par détente.", "Moist stable air forced up a slope: it cools by expansion."]], [["Évaporation", "Steam"], ["Air très froid sur une eau nettement plus chaude : l'eau s'évapore et se recondense aussitôt.", "Very cold air over much warmer water: the water evaporates and condenses at once."]], [["Frontal", "Frontal"], ["La pluie de l'air chaud s'évapore dans l'air froid et le sature, à l'avant d'un front chaud.", "Rain from the warm air evaporates in the cold air and saturates it, ahead of a warm front."]]],
    s: { t: { l: ["Température", "Temperature"], min: -2, max: 16, step: 0.5, v: 9, u: "°C" }, d: { l: ["Point de rosée", "Dew point"], min: -2, max: 12, step: 0.5, v: 7, u: "°C" } },
    an: true,
    d: (S) => {
      const k = S.k, sp = max(0, S.t - S.d);
      const op = clamp(1.15 - sp * 0.42, 0, 1);
      const fog = (y, h) => `<g opacity="${op}">${range(5, (i) => R(0, y + (i * h) / 5, 640, h / 5 + 3, "cloud", 10, 0)).join("")}</g>`;
      let s = sky();
      const gy = 340;
      if (k === 2) s += P(`M0 400L640 170V440H0Z`, "gnd s0", 1.6) + `<g opacity="${op}">${P("M300 292L640 170V110L360 214Z", "cloud", 1.2)}</g>` + A(60, 350, 180, 306, 2, 4) + A(240, 282, 360, 238, 2, 4) + X(110, 300, ["air humide stable", "moist stable air"], "m b c2 h");
      else if (k === 4) s += ground(gy) + PL([[80, gy], [620, 90]], "s1", 3) + P("M200 230L560 70H640V80L620 90L330 224Z", "cloud", 1.4) + drops(230, 226, 260, 110, S.T) + fog(gy - 60, 60) + X(420, 60, ["air chaud", "warm air"], "b c1 h") + X(60, 200, ["air froid", "cold air"], "b c2 h");
      else { const sea = k === 1 || k === 3; s += sea ? R(0, gy, 640, 100, "sea") + L(0, gy, 640, gy, "s2", 2) : ground(gy); s += fog(gy - (k === 0 ? 74 : 110), k === 0 ? 74 : 110); if (k === 0) s += range(5, (i) => A(90 + i * 115, gy - 6, 90 + i * 115, gy - 60 - 20 * sin(S.T * 2 + i), 1, 2.4)).join("") + P("M556 40a26 26 0 1 0 22 40a22 22 0 1 1-22-40z", "t3 s3", 1.6) + X(20, 60, ["le sol perd sa chaleur vers un ciel clair", "the ground loses heat to a clear sky"], "b h"); if (k === 1) s += A(40, 190, 210, 190, 1, 5) + X(40, 170, ["air doux et humide", "mild moist air"], "b c1 h") + X(320, gy + 50, ["surface froide", "cold surface"], "m b c2"); if (k === 3) s += range(7, (i) => A(60 + i * 88, gy - 4, 60 + i * 88 + 8 * sin(S.T * 3 + i), gy - 50, 1, 2.4)).join("") + A(40, 160, 190, 160, 2, 5) + X(40, 140, ["air très froid", "very cold air"], "b c2 h") + X(320, gy + 50, ["eau chaude", "warm water"], "m b c1"); s += plane(500, gy - 30, 120, 0, { gear: true, kind: "ga" }); }
      return s;
    },
    r: (S) => { const sp = max(0, S.t - S.d); return [["T − Td", `${nf(sp, 1)} °C`, sp < 1 ? "no" : sp < 2.5 ? "wa" : "ok"], [["Humidité relative", "Relative humidity"], `${nf(min(100, (ppH(min(S.d, S.t)) / ppH(S.t)) * 100))} %`], [["État", "State"], sp < 1 ? ["brouillard FG (< 1 000 m)", "fog FG (< 1,000 m)"] : sp < 2.5 ? ["brume BR (1 à 5 km)", "mist BR (1 to 5 km)"] : ["visibilité bonne", "good visibility"]]]; },
  }],

  "meteo/systemes/fronts": [{
    t: ["Traversée d'une perturbation", "Crossing a frontal system"],
    s: { x: { l: ["Position de l'observateur (la perturbation passe d'ouest en est)", "Observer position (the system moves west to east)"], min: 0, max: 100, step: 1, v: 72, u: "%" } },
    an: true,
    d: (S) => {
      const gy = 340, xc = 190, xw = 400;
      let s = R(0, 0, 640, gy, "sky");
      s += P(`M0 ${gy}V40Q90 60 130 160Q165 240 ${xc} ${gy}Z`, "t2") + P(`M${xw} ${gy}L640 120V${gy}Z`, "t2") + P(`M${xc} ${gy}Q165 240 130 160Q90 60 60 40H640V120L${xw} ${gy}Z`, "t1");
      s += P(`M${xw - 40} ${gy - 30}L${xw + 10} ${gy - 30}L600 150L640 130V104L520 150L420 190Q360 220 ${xw - 60} ${gy - 60}Z`, "cloud", 1.4) + P("M560 120L640 84V74L540 110Z", "cloud", 1.2) + cb(150, 292, 84, 250) + drops(118, 292, 76, 46, S.T, "s2", 160) + drops(xw - 10, 300, 170, 38, S.T, "s2", 70, 22);
      s += P(`M${xc} ${gy}Q165 240 130 160Q90 60 60 40`, "s2", 4) + L(xw, gy, 640, 120, "s1", 4) + R(0, gy, 640, 100, "gnd") + L(0, gy, 640, gy, "s0", 1.6);
      s += range(3, (i) => PG([[xc - 34 + i * 16, gy + 8], [xc - 20 + i * 16, gy + 8], [xc - 27 + i * 16 + 7, gy + 20]], "f2")).join("") + range(3, (i) => P(`M${xw + i * 20} ${gy + 8}a8 8 0 0 0 16 0z`, "f1")).join("") + X(xc - 10, gy + 20 + fs(1.3), ["front froid", "cold front"], "m b c2") + X(xw + 30, gy + 20 + fs(1.3), ["front chaud", "warm front"], "m b c1");
      s += X(40, 210, ["air froid", "cold air"], "b c2 h") + X(290, 130, ["secteur chaud", "warm sector"], "m b c1 h") + X(560, 300, ["air frais", "cool air"], "m b c2 h") + A(16, 24, 80, 24, 0, 2.6);
      const x = S.x * 6.4;
      return s + L(x, 30, x, gy, "s0 d", 1.6) + at(x, gy, C(0, -22, 5, "f0") + P("M-6 0V-10Q0 -17 6 -10V0Z", "f0"));
    },
    r: (S) => { const x = S.x; const z = x > 88 ? 0 : x > 63 ? 1 : x > 31 ? 2 : x > 18 ? 3 : 4; return [[["Zone", "Zone"], [["loin devant", "well ahead"], ["devant le front chaud", "ahead of the warm front"], ["secteur chaud", "warm sector"], ["front froid", "cold front"], ["traîne", "behind"]][z]], ["QNH", [["baisse lente", "slow fall"], ["baisse régulière", "steady fall"], ["stable", "steady"], ["remontée brusque", "sudden rise"], ["hausse", "rising"]][z]], [["Vent", "Wind"], [["S", "S"], ["S à SE, fraîchit", "S to SE, freshening"], ["SO à O", "SW to W"], ["vire NO, rafales", "veers NW, gusts"], ["NO", "NW"]][z]], [["Temps", "Weather"], [["cirrus", "cirrus"], ["Ns, pluie continue", "Ns, continuous rain"], ["St, bruine", "St, drizzle"], ["Cb, averses", "Cb, showers"], ["éclaircies, averses", "bright spells, showers"]][z]]]; },
    c: ["Coupe d'ouest en est, hémisphère nord. Pente du front chaud environ 1/150, du front froid 1/50 à 1/100 (pentes très exagérées ici). Le front froid, plus rapide, finit par rattraper le front chaud : occlusion.", "West to east section, northern hemisphere. Warm front slope about 1/150, cold front 1/50 to 1/100 (slopes greatly exaggerated here). The faster cold front eventually catches the warm front: occlusion."],
  }],
  "meteo/systemes/pression": [{
    t: ["Circulation autour des centres d'action", "Circulation around pressure systems"],
    s: { h: { l: ["Hémisphère", "Hemisphere"], o: [["n", ["Nord", "North"]], ["s", ["Sud", "South"]]], v: "n" }, z: { l: ["Niveau", "Level"], o: [["s", ["Surface", "Surface"]], ["a", ["Altitude (vent parallèle aux isobares)", "Aloft (wind along the isobars)"]]], v: "s" } },
    an: true,
    d: (S) => {
      const sg = S.h === "n" ? 1 : -1;
      const sys = (cx, low) => {
        let s = [40, 72, 104, 134].map((r, i) => E(cx, 205, r * 1.02, r, "sm", 1.3) + X(cx, 205 - r + 4, low ? 988 + i * 4 : 1032 - i * 4, "m u h", 0.85)).join("");
        const rot = (low ? -1 : 1) * sg; // anticlockwise around a low in the north
        for (let i = 0; i < 8; i++) { const a = i * 45 + ((S.T * 12 * rot) % 360); const p = pol(cx, 205, 88, a); const cr = S.z === "s" ? 28 : 0; const dir = a + 90 * rot + (low ? 1 : -1) * cr * rot; const q = [p[0] + 40 * sin(dir * rad), p[1] - 40 * cos(dir * rad)]; s += A(...p, ...q, low ? 1 : 2, 3); }
        return s + X(cx, 205, low ? LO : HI, `m v b ${low ? "c1" : "c2"}`, 2.6);
      };
      return sys(165, false) + sys(480, true) + X(165, 372, ["anticyclone : air descendant, ciel dégagé\nou brume et stratus, vent faible", "high: sinking air, clear sky\nor haze and stratus, light wind"], "m") + X(480, 372, ["dépression : air ascendant,\nnuages, pluie, vent fort", "low: rising air,\ncloud, rain, strong wind"], "m");
    },
    r: (S) => [[["Autour de l'anticyclone", "Around the high"], S.h === "n" ? ["horaire", "clockwise"] : ["antihoraire", "anticlockwise"]], [["Autour de la dépression", "Around the low"], S.h === "n" ? ["antihoraire", "anticlockwise"] : ["horaire", "clockwise"]]],
    c: ["À gradient égal, le vent est plus fort autour d'un anticyclone que d'une dépression ; mais les gradients sont plus serrés dans les dépressions. Le dorsal prolonge un anticyclone, le thalweg une dépression, le col est entre les deux.", "For the same gradient, wind is stronger around a high than around a low; but gradients are tighter in lows. A ridge extends a high, a trough extends a low, a col lies between them."],
  }],
  "meteo/systemes/climatologie": [{
    t: ["Circulation générale et zones de pression", "General circulation and pressure belts"],
    i: [[["ZCIT", "ITCZ"], ["Zone de convergence intertropicale : basses pressions, Cb jusqu'à FL550, calmes équatoriaux. Suit le soleil : nord en juillet, sud en janvier.", "Intertropical convergence zone: low pressure, Cb up to FL550, doldrums. Follows the sun: north in July, south in January."]], [["Alizés", "Trade winds"], ["Du nord-est dans l'hémisphère nord, du sud-est dans l'hémisphère sud.", "North-easterly in the northern hemisphere, south-easterly in the southern hemisphere."]], [["Hautes pressions subtropicales", "Subtropical highs"], ["Vers 30° : air descendant, déserts, anticyclone des Açores.", "Near 30°: sinking air, deserts, the Azores high."]], [["Vents d'ouest", "Westerlies"], ["Entre 40 et 60° : perturbations du front polaire qui se déplacent vers l'est.", "Between 40 and 60°: polar front depressions moving east."]], [["Vents d'est polaires", "Polar easterlies"], ["Air froid et sec qui s'écoule des hautes pressions polaires.", "Cold dry air flowing out of the polar highs."]], [["Cyclones tropicaux", "Tropical cyclones"], ["Mer à plus de 26,5 °C, entre 5 et 20° de latitude. Vent ≥ 64 kt. Pire zone : le mur de l'œil ; l'œil est calme.", "Sea above 26.5 °C, between 5 and 20° latitude. Wind ≥ 64 kt. Worst area: the eye wall; the eye itself is calm."]]],
    an: true,
    d: (S) => {
      const k = S.k;
      if (k === 5) { const [cx, cy] = [320, 215]; let s = R(0, 0, 640, 440, "sea"); for (let b = 0; b < 3; b++) s += SP(range(40, (i) => { const a = i * 14 + b * 120 - S.T * 30; const r = 34 + i * 4.2; return pol(cx, cy, r, -a); }), "cloud", 1).replace('stroke-width="1"', 'stroke-width="26" stroke-linecap="round" opacity=".9" style="stroke:var(--fcloud);fill:none"'); return s + C(cx, cy, 58, "cloud", 1.5) + C(cx, cy, 24, "sea s0", 1.8) + X(cx, cy, ["œil", "eye"], "m v b") + N(cx + 42, cy - 30, 500, 80, ["mur de l'œil : vent maximal", "eye wall: strongest wind"], "b") + AR(cx, cy, 170, 60, -10, 1, 4) + X(20, 420, ["hémisphère nord : rotation antihoraire", "northern hemisphere: anticlockwise rotation"], "b"); }
      const g = globe(240, 215, 185, 6, 0);
      const band = (a, b, c) => `<path d="${[...range(61, (i) => g.pr(a, -90 + i * 3)), ...range(61, (i) => g.pr(b, 90 - i * 3))].map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("")}Z" class="${c}"/>`;
      let s = g.grat(30);
      s += band(-3, 8, k === 0 ? "f1" : "t1") + band(26, 34, k === 2 ? "f3" : "t3") + band(-34, -26, k === 2 ? "f3" : "t3") + band(56, 62, "t2") + band(-62, -56, "t2");
      const wind = (lat, dir, on) => range(5, (i) => { const lo = -56 + i * 28 + ((S.T * 5) % 10); const [x, y] = g.pr(lat, lo); return A(x, y, x + 26 * sin(dir * rad), y - 26 * cos(dir * rad), on ? 1 : 0, on ? 4 : 2); }).join("");
      s += wind(20, 225, k === 1) + wind(-16, 315, k === 1) + wind(43, 70, k === 3) + wind(-42, 110, k === 3) + wind(74, 235, k === 4) + wind(-70, 300, k === 4);
      const lab = [["pôle : hautes pr.", "pole: high pr.", 84], ["60° : front polaire, basses pressions", "60°: polar front, low pressure", 59], ["30° : hautes pressions", "30°: high pressure", 30], ["équateur : basses pressions", "equator: low pressure", 2], ["30° : hautes pressions", "30°: high pressure", -30], ["60° : basses pressions", "60°: low pressure", -59]];
      return s + lab.map(([f, e, la]) => { const [x, y] = g.pr(la, 80); return L(x + 6, y, 438, y, "sg", 1) + X(442, y + 4, [f, e], "h"); }).join("");
    },
  }],

  "meteo/phenomenes/givrage": [{
    t: ["Type et intensité du givrage", "Type and severity of icing"],
    s: { t: { l: ["Température", "Temperature"], min: -45, max: 2, step: 1, v: -8, u: "°C" }, w: { l: ["Taille des gouttes", "Droplet size"], o: [["s", ["Petites (St, As)", "Small (St, As)"]], ["l", ["Grosses (Cu, Cb, Ns)", "Large (Cu, Cb, Ns)"]], ["f", ["Pluie verglaçante", "Freezing rain"]]], v: "l" } },
    an: true,
    d: (S) => {
      const t = S.t, no = t > 0 || t < -40 || (S.w === "f" && t < -15);
      const clear = S.w === "f" || (S.w === "l" && t > -15);
      const mixed = S.w === "l" && t <= -12 && t > -22;
      const grow = no ? 0 : 0.35 + 0.65 * ((S.T * 0.12) % 1);
      const [x, y] = [170, 215];
      let s = R(0, 0, 640, 440, "sky");
      const n = 26, r = S.w === "s" ? 2.2 : S.w === "l" ? 4 : 5.4;
      for (let i = 0; i < n; i++) { const px = ((((i * 0.618) % 1) * 190 + S.T * 150) % 190) - 20; const py = 60 + ((i * 0.755) % 1) * 300; s += C(px, py, r, t < -40 ? "fs s0" : "f2"); }
      if (grow) s += clear || mixed ? P(`M${x + 70} ${y - 62}C${x + 20} ${y - 66 - grow * 6} ${x - 10 - grow * 10} ${y - 44} ${x - 6 - grow * 16} ${y}C${x - 10 - grow * 10} ${y + 44} ${x + 20} ${y + 54 + grow * 5} ${x + 90} ${y + 52}Z`, "t2 s2", 1.8) : P(`M${x + 14} ${y - 34}C${x - 20 - grow * 26} ${y - 26} ${x - 26 - grow * 34} ${y - 8} ${x - 26 - grow * 34} ${y}C${x - 26 - grow * 34} ${y + 8} ${x - 20 - grow * 26} ${y + 22} ${x + 14} ${y + 30}Z`, "cloud", 1.8) + range(8, (i) => C(x - 6 - i * 4 * grow, y - 16 + i * 4.4, 1.6, "fm")).join("");
      if (S.w === "f" && grow) s += range(6, (i) => P(`M${x + 90 + i * 40} ${y + 50 - i * 5}q4 ${10 + grow * 14} 8 0z`, "t2 s2", 1.2)).join("");
      s += P(`M${x} ${y}C${x} ${y - 40} ${x + 60} ${y - 60} ${x + 160} ${y - 58}C${x + 290} ${y - 54} ${x + 380} ${y - 24} ${x + 440} ${y + 12}C${x + 330} ${y + 30} ${x + 200} ${y + 50} ${x + 110} ${y + 50}C${x + 40} ${y + 48} ${x} ${y + 30} ${x} ${y}Z`, "skin", 2);
      return s + X(330, 44, no ? (t > 0 ? ["pas de givrage : température positive", "no icing: above freezing"] : ["pas de givrage : tout est déjà en glace", "no icing: everything is already ice"]) : clear ? ["givre transparent (verglas)", "clear ice (glaze)"] : mixed ? ["givre mixte", "mixed ice"] : ["givre blanc (opaque)", "rime ice"], `b h ${no ? "c4" : "c1"}`, 1.1) + X(isSmall() ? 40 : 330, isSmall() ? 330 : 60 + fs(1.7), no ? "" : clear || mixed ? ["les grosses gouttes s'étalent avant de geler : couche lisse,\nlourde, collante, qui déborde derrière les parties protégées", "large drops spread before freezing: smooth, heavy, sticky layer\nthat runs back behind the protected areas"] : ["les petites gouttes gèlent à l'impact en emprisonnant\nde l'air : dépôt rugueux, cassant, au bord d'attaque", "small droplets freeze on impact, trapping air:\nrough, brittle deposit on the leading edge"], "h");
    },
    r: (S) => { const no = S.t > 0 || S.t < -40; const sv = no ? 0 : S.w === "f" ? 3 : S.t > -12 ? (S.w === "l" ? 3 : 2) : S.t > -22 ? 2 : 1; return [[["Intensité probable", "Likely severity"], [["aucune", "none"], ["faible", "light"], ["modérée", "moderate"], ["forte", "severe"]][sv], ["ok", "ok", "wa", "no"][sv]], [["Eau surfondue", "Supercooled water"], S.t > 0 ? ["liquide", "liquid"] : S.t < -40 ? ["aucune", "none"] : S.t > -15 ? ["abondante", "plentiful"] : ["rare", "scarce"]]]; },
    c: ["Le givrage demande de l'eau surfondue : nuage ou pluie entre 0 et −40 °C, le plus dangereux entre 0 et −15 °C. Pluie verglaçante : air chaud au-dessus, air négatif dessous, à l'avant d'un front chaud ; monter vers l'air chaud ou faire demi-tour.", "Icing needs supercooled water: cloud or rain between 0 and −40 °C, worst between 0 and −15 °C. Freezing rain: warm air above, sub-zero air below, ahead of a warm front; climb into the warm air or turn back."],
  }, {
    t: ["Givrage carburateur", "Carburettor icing"],
    s: { t: { l: ["Température extérieure", "Outside temperature"], min: -15, max: 35, step: 1, v: 12, u: "°C" }, d: { l: ["Point de rosée", "Dew point"], min: -15, max: 30, step: 1, v: 8, u: "°C" } },
    d: (S) => {
      const p = plot({ x: [-15, 35], y: [-15, 30], xt: 10, yt: 10, xl: ["température (°C)", "temperature (°C)"], yl: ["point de rosée (°C)", "dew point (°C)"] });
      const dp = (rh, t) => { const g = Math.log(rh) + (17.62 * t) / (243.12 + t); return (243.12 * g) / (17.62 - g); };
      const zone = (rh, a, b, c) => PG([...range(31, (i) => { const t = a + ((b - a) * i) / 30; return [p.X(t), p.Y(max(-15, dp(rh, t)))]; }), ...range(31, (i) => { const t = b - ((b - a) * i) / 30; return [p.X(t), p.Y(min(30, t))]; })], c);
      return p.ax + zone(0.35, -10, 32, "t3") + zone(0.6, -5, 22, "t1") + p.p([[-15, -15], [30, 30]], "s0", 2) + X(p.X(5), p.Y(20), ["saturation 100 %", "100% saturation"], "e h") + X(p.X(9), p.Y(6), ["fort, toute puissance", "serious, any power"], "m c1 b h") + X(p.X(25), p.Y(11), ["modéré,\npuissance réduite", "moderate,\nreduced power"], "m c3 b h") + p.dot(S.t, min(S.d, S.t), 0, ["vous", "you"]);
    },
    r: (S) => { const d = min(S.d, S.t); const rh = ppH(d) / ppH(S.t); const z = rh > 0.6 && S.t > -5 && S.t < 22 ? 2 : rh > 0.35 && S.t > -10 && S.t < 32 ? 1 : 0; return [[["Humidité relative", "Relative humidity"], `${nf(rh * 100)} %`], [["Risque", "Risk"], [["faible", "low"], ["modéré", "moderate"], ["fort", "serious"]][z], ["ok", "wa", "no"][z]], [["Température au venturi", "Venturi temperature"], `≈ ${nf(S.t - 20)} °C`]]; },
    c: ["La vaporisation de l'essence et la détente au venturi refroidissent l'air de 20 à 30 °C : le carburateur givre même à +25 °C dans l'air humide, surtout à puissance réduite. Zones simplifiées. Le Cessna 172S est à injection et ne connaît pas ce risque ; les 172 plus anciens à carburateur, si.", "Fuel vaporisation and expansion in the venturi cool the air by 20 to 30 °C: the carburettor ices even at +25 °C in humid air, especially at reduced power. Simplified zones. The Cessna 172S is fuel injected and is not affected; older carburetted 172s are."],
  }],
  "meteo/phenomenes/orages": [{
    t: ["Vie d'une cellule orageuse", "Life of a thunderstorm cell"],
    i: [[["Développement (15 à 20 min)", "Cumulus stage (15 to 20 min)"], ["Courants ascendants seuls, jusqu'à 3 000 ft/min. Pas encore de pluie au sol.", "Updraughts only, up to 3,000 ft/min. No rain at the ground yet."]], [["Maturité (15 à 30 min)", "Mature stage (15 to 30 min)"], ["Ascendances et descendances côte à côte, pluie, grêle, foudre, rafale descendante : le stade le plus dangereux.", "Up- and downdraughts side by side, rain, hail, lightning, downburst: the most dangerous stage."]], [["Dissipation", "Dissipating stage"], ["Descendances généralisées, l'enclume s'étale, la pluie faiblit.", "Downdraughts throughout, the anvil spreads, rain weakens."]]],
    st: true, an: true,
    d: (S) => {
      const k = S.k, gy = 380;
      const h = [190, 330, 300][k];
      let s = R(0, 0, 640, gy, "sky") + ground(gy);
      const Y0 = gy - 190;
      s += L(40, Y0, 600, Y0, "s2 d", 1.4) + X(600, Y0 - 6, ["0 °C", "0 °C"], "e c2 h");
      s += k === 0 ? cloud(320, 320, 230) + cloud(318, 264, 200) + cloud(326, 210, 150) : cb(320, 322, k === 1 ? 210 : 230, h - 40);
      const up = (x, y0, y1, c) => { const u = (S.T * 0.5) % 1; return range(3, (i) => { const q = (u + i / 3) % 1; const y = lerp(y0, y1, q); return A(x, y, x, y + (y1 > y0 ? 34 : -34), c, 4.5); }).join(""); };
      if (k === 0) s += up(290, 300, 190, 1) + up(345, 300, 180, 1);
      if (k === 1) { s += up(270, 300, 110, 1) + up(365, 150, 330, 2) + drops(330, 322, 80, 56, S.T, "s2", 260, 26) + A(360, 372, 470, 372, 2, 4) + A(340, 372, 250, 372, 2, 4) + (S.T % 2.4 < 0.16 ? PL([[300, 300], [286, 332], [300, 336], [282, 378]], "s3", 4) : ""); s += X(480, 362, ["front de rafales", "gust front"], "c2 b h") + X(70, 150, ["ascendance", "updraught"], "b c1") + X(500, 210, ["descendance", "downdraught"], "b c2 h"); }
      if (k === 2) s += up(280, 150, 320, 2) + up(350, 150, 330, 2) + drops(270, 322, 100, 56, S.T, "s2", 120, 10);
      return s + X(20, 28, [`sommet ${["20 000", "40 000", "35 000"][k]} ft`, `top ${["20,000", "40,000", "35,000"][k]} ft`], "b");
    },
    c: ["Conditions : air instable sur une grande épaisseur, humidité, déclencheur. À éviter d'au moins 20 NM en haute altitude, jamais par-dessous.", "Conditions: deep unstable layer, moisture, a trigger. Avoid by at least 20 NM at high level, never pass underneath."],
  }, {
    t: ["Rafale descendante à l'approche", "Downburst on approach"],
    s: { x: { l: ["Position sur l'axe d'approche", "Position on the approach path"], min: 0, max: 100, step: 1, v: 20, u: "%" }, v: { l: ["Force de la rafale", "Burst strength"], min: 10, max: 50, step: 5, v: 30, u: "kt" } },
    d: (S) => {
      const gy = 370, cx = 340;
      const wx = (x) => { const q = (x - cx) / 90; return S.v * q * Math.exp(0.5 - q * q / 2); }; // tail wind positive
      const wz = (x) => Math.exp(-(((x - cx) / 60) ** 2)) * S.v * 60;
      let s = R(0, 0, 640, gy, "sky") + ground(gy) + cb(cx, 70, 190, 60) + drops(cx - 40, 72, 80, 296, 1, "s2", 0, 40);
      s += range(3, (i) => A(cx - 30 + i * 30, 150, cx - 30 + i * 30, 290, 2, 4)).join("") + P(`M${cx - 40} 300Q${cx - 60} ${gy - 20} ${cx - 190} ${gy - 18}`, "s2", 4) + P(`M${cx + 40} 300Q${cx + 60} ${gy - 20} ${cx + 190} ${gy - 18}`, "s2", 4) + A(cx - 180, gy - 18, cx - 200, gy - 18, 2, 4) + A(cx + 180, gy - 18, cx + 200, gy - 18, 2, 4);
      const px = 20 + S.x * 5.7;
      const Yp = (x) => 210 + (x - 20) * 0.27;
      let dev = 0;
      for (let x = 20; x < px; x += 6) dev += (wz(x) / 60) * 0.05 + wx(x) * 0.045;
      s += L(20, Yp(20), 600, Yp(600), "s4 d", 1.6) + X(26, Yp(20) - 10, ["plan de 3°", "3° glide path"], "c4 h");
      s += plane(px, min(gy - 8, Yp(px) + dev), 84, 4, { gear: true });
      return s + R(560, gy - 3, 80, 6, "f0");
    },
    r: (S) => { const x = 20 + S.x * 5.7, q = (x - 340) / 90; const w = S.v * q * Math.exp(0.5 - (q * q) / 2); const z = Math.exp(-(((x - 340) / 60) ** 2)) * S.v * 60; return [[w < 0 ? ["Vent de face", "Headwind"] : ["Vent arrière", "Tailwind"], `${nf(abs(w))} kt`, w > 8 ? "no" : ""], [["Descendance", "Downdraught"], `${nf(z)} ft/min`, z > 500 ? "no" : ""], [["Badin", "Airspeed"], w < -4 ? ["augmente", "increases"] : w > 4 ? ["chute", "drops"] : ["stable", "steady"], w > 4 ? "no" : ""]]; },
    c: ["Ordre des événements : vent de face qui fait monter l'avion au-dessus du plan, descendance, puis vent arrière et perte de vitesse. Réduire la puissance pendant la première phase est le piège. Microrafale : moins de 4 km de diamètre, 1 à 5 min.", "Sequence: headwind that lifts the aircraft above the path, downdraught, then tailwind and loss of airspeed. Reducing power in the first phase is the trap. Microburst: less than 4 km across, 1 to 5 min."],
  }],
  "meteo/phenomenes/turbulence": [{
    t: ["Échelle de turbulence", "Turbulence scale"],
    s: { g: { l: ["Variation d'accélération", "Acceleration change"], min: 0, max: 2, step: 0.05, v: 0.6, u: "g" } },
    an: true,
    d: (S) => {
      const z = S.g < 0.05 ? 0 : S.g < 0.5 ? 1 : S.g < 1 ? 2 : S.g < 1.8 ? 3 : 4;
      const f = (t) => S.g * (0.55 * sin(t * 5.1) + 0.3 * sin(t * 8.7 + 1) + 0.25 * sin(t * 13.3 + 2));
      const p = plot({ x: [-6, 0], y: [-1.2, 3.2], xt: 2, yt: 1, box: [58, 230, 540, 150], xl: ["secondes", "seconds"], yl: "n (g)" });
      return R(0, 0, 640, 205, "sky") + G(plane(0, 0, 280, f(S.T) * 5), `translate(320 ${105 - f(S.T) * 26})`) + p.ax + p.hband(0.5, 1.5, "t4") + p.hl(1, "sm") + p.f((t) => 1 + f(S.T + t), ["s4", "s4", "s3", "s1", "s1"][z], { n: 260, w: 2 }) + X(20, 30, [["air calme", "faible", "modérée", "forte", "extrême"][z], ["smooth", "light", "moderate", "severe", "extreme"][z]], `b ${["c4", "c4", "c3", "c1", "c1"][z]}`, 1.4);
    },
    n: (S) => (S.g < 0.05 ? ["", ""] : S.g < 0.5 ? ["Faible (moins de 0,5 g) : légers à-coups, le service peut continuer.", "Light (less than 0.5 g): slight jolts, service can continue."] : S.g < 1 ? ["Modérée (0,5 à 1 g) : variations d'assiette et de vitesse, avion toujours contrôlé, marche difficile.", "Moderate (0.5 to 1 g): changes in attitude and speed, aircraft remains under control, walking is difficult."] : ["Forte (plus de 1 g) : écarts brusques, perte de contrôle momentanée possible, objets projetés. Vitesse de pénétration, compte rendu AIREP spécial.", "Severe (more than 1 g): abrupt deviations, possible momentary loss of control, objects thrown about. Penetration speed, special AIREP."]),
    c: ["L'intensité est rapportée d'après l'accélération ressentie : l'indication d'un avion lourd peut correspondre à une turbulence plus forte pour un avion léger.", "Intensity is reported from the acceleration felt: what a heavy aircraft reports may be stronger turbulence for a light aircraft."],
  }, {
    t: ["Cendres volcaniques", "Volcanic ash"],
    i: [[["Effets", "Effects"], ["Verre et silice fondent dans la chambre (1 100 °C et plus) et se resolidifient sur la turbine : pompage, extinction. Pare-brise dépolis, sondes bouchées.", "Glass and silica melt in the combustor (1,100 °C and above) and solidify on the turbine: surge, flame-out. Sandblasted windshields, blocked probes."]], [["Reconnaître", "Recognise"], ["Odeur de soufre, poussière en cabine, feux de Saint-Elme, halo aux entrées d'air, EGT en hausse. Le radar météo ne voit pas les cendres.", "Sulphur smell, dust in the cabin, St Elmo's fire, glow at the intakes, rising EGT. Weather radar does not see ash."]], [["Sortir", "Escape"], ["Demi-tour, poussée au ralenti si possible, masques à oxygène, antigivrage et prélèvements en marche, rallumage hors du nuage.", "Turn back 180°, idle thrust if possible, oxygen masks, anti-ice and bleeds on, relight outside the cloud."]]],
    st: true, an: true,
    d: (S) => {
      const k = S.k;
      let s = R(0, 0, 640, 370, "sky") + ground(370) + P("M60 370L190 210L222 224L252 206L380 370Z", "gnd s0", 1.8) + P("M200 214Q180 150 230 120Q190 60 280 60Q330 20 420 50Q520 40 640 70V170Q520 190 420 160Q330 170 260 190Q250 200 248 208L222 222Z", "t0 sm", 1.6) + range(40, (i) => C(240 + ((((i * 0.618) % 1) * 400 + S.T * 14) % 400), 74 + ((i * 0.755) % 1) * 90, 1.6, "fm")).join("");
      const u = (S.T * 0.12) % 1;
      if (k === 2) { const a = u * 180; const c = [470, 210]; s += AR(c[0], c[1], 90, 90, 250, 1, 3) + planeTop(...pol(c[0], c[1], 90, 90 + a), 66, 180 + a); } else s += plane(430, 118, 130) + (k === 1 ? range(6, (i) => C(490 + i * 2, 112 + i * 3, 3 + 2 * sin(S.T * 9 + i), "f3")).join("") : range(4, (i) => A(560, 100 + i * 14, 510, 104 + i * 12, 1, 2)).join(""));
      return s + X(430, 32, ["nuage de cendres", "ash cloud"], "m b h");
    },
  }],
  "meteo/information/metar-taf": [{
    t: ["Décoder un METAR", "Decoding a METAR"],
    i: [["LFPG", ["Indicateur d'emplacement OACI : Paris-Charles-de-Gaulle.", "ICAO location indicator: Paris Charles de Gaulle."]], ["151230Z", ["Jour 15, observation à 12 h 30 UTC. Un METAR est émis toutes les 30 min ou toutes les heures.", "Day 15, observed at 12:30 UTC. A METAR is issued every 30 min or every hour."]], ["24018G32KT", ["Vent du 240° vrai, moyenne sur 10 min 18 kt, rafales 32 kt (supérieures d'au moins 10 kt à la moyenne).", "Wind from 240° true, 10 min mean 18 kt, gusts 32 kt (at least 10 kt above the mean)."]], ["3000", ["Visibilité dominante 3 000 m. 9999 : 10 km ou plus.", "Prevailing visibility 3,000 m. 9999: 10 km or more."]], ["R27L/1200U", ["RVR piste 27L : 1 200 m, tendance à l'amélioration (U), D : baisse, N : pas de changement. Donnée quand la visibilité ou la RVR est sous 1 500 m.", "RVR runway 27L: 1,200 m, improving (U), D: decreasing, N: no change. Given when visibility or RVR is below 1,500 m."]], ["+TSRA", ["Orage avec pluie forte. − : faible, + : forte, VC : au voisinage.", "Thunderstorm with heavy rain. −: light, +: heavy, VC: in the vicinity."]], ["BKN012CB", ["5 à 7 octas à 1 200 ft au-dessus de l'aérodrome, cumulonimbus. FEW 1-2, SCT 3-4, OVC 8. Plafond : couche la plus basse BKN ou OVC.", "5 to 7 oktas at 1,200 ft above the aerodrome, cumulonimbus. FEW 1-2, SCT 3-4, OVC 8. Ceiling: lowest BKN or OVC layer."]], ["14/12", ["Température 14 °C, point de rosée 12 °C. M devant : négatif.", "Temperature 14 °C, dew point 12 °C. M prefix: negative."]], ["Q0998", ["QNH 998 hPa, arrondi à l'hectopascal inférieur.", "QNH 998 hPa, rounded down to the whole hectopascal."]], ["TEMPO 1200", ["Tendance pour 2 h : fluctuations de moins d'une heure à 1 200 m de visibilité. BECMG : changement durable. NOSIG : rien de significatif.", "Trend for 2 h: fluctuations of less than one hour to 1,200 m visibility. BECMG: lasting change. NOSIG: nothing significant."]]],
    an: true,
    d: (S) => {
      const tok = ["LFPG", "151230Z", "24018G32KT", "3000", "R27L/1200U", "+TSRA", "BKN012CB", "14/12", "Q0998", "TEMPO 1200"];
      const k = S.k;
      let s = "";
      let x = 14, y = 30;
      const kk = isSmall() ? 1 : 1.15;
      const cw = fs(kk) * 0.64;
      tok.forEach((t, i) => { const w = t.length * cw + 14; if (x + w > 632) { x = 14; y += fs(2.4); } s += hit("k", i, R(x, y - fs(1.35), w, fs(2.05), i === k ? "f1" : "fs sm", 4, 1.2) + X(x + w / 2, y, t, `m n ${i === k ? "w b" : ""}`, kk)); x += w + 6; });
      const gy = 390, t0 = y + 18;
      s += R(0, t0, 640, gy - t0, "sky") + ground(gy);
      const hi = (i) => i === k;
      s += cb(430, 236, 130, 236 - t0 - 8) + cloud(250, 236, 170, hi(6) ? "t1 s1" : "cloud") + drops(380, 240, 110, gy - 246, S.T, hi(5) ? "s1" : "s2", 240, 30) + (S.T % 3 < 0.15 || hi(5) ? PL([[420, 240], [404, 290], [424, 296], [400, 360]], "s3", 3) : "");
      s += D(250, 240, 250, gy, hi(6) ? "1 200 ft" : "", hi(6) ? "s1" : "sg") + R(60, gy - 5, 300, 8, hi(4) ? "f1" : "f0") + X(70, gy + 26, "27L", hi(4) ? "b c1" : "u");
      s += at(90, gy - 6, L(0, 0, 0, -86, "s0", 3) + PG([[0, -86], [58, -80 + 5 * sin(S.T * 9)], [58, -70 + 5 * sin(S.T * 9)], [0, -62]], hi(2) ? "f1" : "t3 s3", 1.4)) + (hi(2) ? barb(190, 330, 240, 18, "s1") + X(206, 340, "240° / 18 G 32", "b c1 h") : "");
      s += (hi(3) ? D(100, gy + 42, 600, gy + 42, "3 000 m", "s1") : "") + (hi(7) ? R(566, 280, 12, 90, "fs s0", 6, 1.6) + R(569, 320, 6, 48, "f1") + X(586, 322, "14 °C\nTd 12 °C", "b c1 h") : "") + (hi(8) ? C(580, 320, 40, "fs s0", 2) + X(580, 320, "998\nhPa", "m v b c1") : "");
      return s;
    },
    c: ["Touchez un groupe du message pour voir ce qu'il décrit.", "Touch a group of the message to see what it describes."],
  }, {
    t: ["Lire un TAF sur l'axe du temps", "Reading a TAF along the time axis"],
    s: { h: { l: ["Heure d'arrivée (UTC)", "Arrival time (UTC)"], min: 0, max: 30, step: 1, v: 20, f: (v) => `${two((6 + v) % 24)}:00${v >= 18 ? " +1" : ""}` } },
    d: (S) => {
      const X0 = 96, w = 524, sx = (h) => X0 + (h / 30) * w;
      const row = (y, a, b, c, lab, txt) => X(X0 - 8, y + 15, lab, "e v b", 0.95) + R(sx(a), y, sx(b) - sx(a), 30, c, 4, 1.4) + X((sx(a) + sx(b)) / 2, y + 15, txt, "m v h", 0.9);
      const y0 = 118;
      let s = X(10, 26, "TAF LFBD 150500Z 1506/1612 24010KT 9999 SCT030", "n b", isSmall() ? 0.86 : 1) + X(10, 26 + fs(1.5), "BECMG 1514/1516 3000 BR BKN006 TEMPO 1518/1524 0800 FG", "n b", isSmall() ? 0.8 : 1) + X(10, 26 + fs(3), "PROB30 TEMPO 1518/1522 TSRA FM160800 31012KT 9999 FEW040", "n b", isSmall() ? 0.8 : 1);
      s += range(11, (i) => L(sx(i * 3), y0 - 8, sx(i * 3), 400, "sg", 1) + X(sx(i * 3), 418, two((6 + i * 3) % 24), "m u")).join("");
      s += row(y0, 0, 8, "t4 s4", ["base", "base"], "9999 SCT030") + row(y0, 10, 26, "t3 s3", ["base", "base"], "3000 BR BKN006") + R(sx(8), y0, sx(10) - sx(8), 30, "t0 sm", 0, 1.2) + X(sx(9), y0 + 46, "BECMG", "m u h", 0.85) + row(y0, 26, 30, "t4 s4", ["base", "base"], "9999");
      s += row(y0 + 80, 12, 18, "t1 s1", "TEMPO", "0800 FG") + row(y0 + 130, 12, 16, "t1 s1", "PROB30", "TSRA") + L(sx(26), y0 - 6, sx(26), y0 + 170, "s0", 2) + X(sx(26) - 5, y0 + 176, "FM160800", "e b h");
      return s + L(sx(S.h), y0 - 14, sx(S.h), 400, "s1", 2.4) + C(sx(S.h), y0 - 14, 5, "f1");
    },
    n: (S) => { const h = S.h; const b = h < 8 ? ["9999, SCT à 3 000 ft", "9999, SCT at 3,000 ft"] : h < 10 ? ["transition : retenir déjà le plus mauvais des deux états", "transition: already use the worse of the two states"] : h < 26 ? ["3 000 m, brume, plafond 600 ft", "3,000 m, mist, ceiling 600 ft"] : ["FM : nouvelles conditions complètes, 9999, FEW à 4 000 ft", "FM: complete new conditions, 9999, FEW at 4,000 ft"]; const t = h >= 12 && h < 18 ? [" ; temporairement 800 m dans le brouillard", "; temporarily 800 m in fog"] : ["", ""]; const p = h >= 12 && h < 16 ? [" ; 30 % de probabilité d'orage", "; 30% probability of thunderstorm"] : ["", ""]; return [`À l'arrivée : ${b[0]}${t[0]}${p[0]}.`, `On arrival: ${b[1]}${t[1]}${p[1]}.`]; },
  }],
};
function floorI(v) { return Math.floor(v); }
