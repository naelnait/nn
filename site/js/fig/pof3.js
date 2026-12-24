// 081 Principles of flight, third set: speed stability, flap deflection
import { X, L, PL, PG, plot, foil, nf, abs, max, exp, range, tr } from "./kit.js";

// landing configuration, level flight: 190 t, best lift/drag ratio 9.5 at 150 kt, stall at 112 kt (example values)
const M = 190000, VM = 150, VS = 112, DM = (M * 9.81) / 9.5 / 1000; // kg, kt, kN
const drag = (v) => (DM / 2) * ((v / VM) ** 2 + (VM / v) ** 2);
const trace = (S, end = 120) => { // speed after a gust, thrust unchanged
  const T = drag(S.v), out = [[0, S.v + S.g]]; let v = S.v + S.g;
  for (let t = 1; t <= end; t++) { v += (((T - drag(v)) * 1000) / M) * 1.94384; v = max(VS, v); out.push([t, v]); }
  return out;
};
const cl = (d) => (1 - exp(-d / 13)) / (1 - exp(-40 / 13)), cd = (d) => (d / 40) ** 2.1;

export default {
  "pof/trainee/polaire": [{
    t: ["Premier et second régime : la vitesse revient-elle seule ?", "Normal and reversed command: does speed come back?"],
    s: {
      v: { l: ["Vitesse de départ", "Initial speed"], min: 125, max: 200, step: 5, v: 130, u: "kt" },
      g: { l: ["Écart causé par une rafale", "Change caused by a gust"], min: -10, max: 10, step: 1, v: -5, u: "kt" },
      t: { l: ["Temps écoulé, poussée inchangée", "Time elapsed, thrust unchanged"], min: 0, max: 120, step: 5, v: 60, u: "s" },
    },
    d: (S) => {
      const T = drag(S.v), tr0 = trace(S), now = tr0[S.t][1];
      const p = plot({ x: [100, 220], y: [160, 280], xt: 20, yt: 40, xl: ["vitesse (kt)", "speed (kt)"], yl: ["traînée et poussée (kN)", "drag and thrust (kN)"], box: [56, 34, 552, 196] });
      const q = plot({ x: [0, 120], y: [100, 220], xt: 20, yt: 40, xl: ["temps (s)", "time (s)"], yl: ["vitesse (kt)", "speed (kt)"], box: [56, 300, 552, 96] });
      let s = PG([[p.X(VS), p.t], [p.X(VM), p.t], [p.X(VM), p.t + p.h], [p.X(VS), p.t + p.h]], "t3", 0) + p.ax;
      s += X(p.X(VS) + 6, p.t + 17, ["second régime", "reversed command"], "b h c3") + X(p.X(218), p.t + 17, ["premier régime", "normal command"], "e b h c4");
      s += PL(range(55, (i) => VS + i * 2).map((v) => [p.X(v), p.Y(drag(v))]), "s0", 2.6) + L(p.X(100), p.Y(T), p.X(220), p.Y(T), "s2 d", 2) + X(p.X(VM) + 8, p.Y(T) - 9, ["poussée affichée", "thrust set"], "h c2") + p.v(VS, "s1 d", "")  + X(p.X(VS) - 5, p.t + p.h - 10, "VS", "e b h c1");
      s += p.dot(S.v, T, 2, "") + p.dot(now, drag(now), 1, "");
      s += q.ax + L(q.X(0), q.Y(S.v), q.X(120), q.Y(S.v), "s2 d", 1.4) + PL(tr0.map(([t, v]) => [q.X(t), q.Y(v)]), "s1", 2.8) + q.dot(S.t, now, 1, "");
      return s;
    },
    r: (S) => { const T = drag(S.v), v = trace(S)[S.t][1], d = T - drag(v), back = abs(v - S.v) < abs(S.g) - 0.05, off = S.g === 0; return [
      [["Régime", "Region"], S.v < VM ? tr(["second", "reversed"]) : S.v > VM ? tr(["premier", "normal"]) : tr(["limite", "boundary"]), S.v < VM ? "wa" : "ok"],
      [["Vitesse à cet instant", "Speed at this time"], v <= VS ? `${VS} kt · ${tr(["décrochage", "stall"])}` : `${nf(v)} kt`, v <= VS ? "no" : ""],
      [["Poussée − traînée", "Thrust − drag"], `${d < -0.5 ? "−" : d > 0.5 ? "+" : ""}${nf(abs(d))} kN`],
      [["Tendance", "Trend"], off ? tr(["équilibre", "balanced"]) : S.t === 0 ? "…" : back ? tr(["revient", "comes back"]) : tr(["s'éloigne", "moves away"]), off || S.t === 0 ? "" : back ? "ok" : "no"]]; },
    n: (S) => (S.v < VM ? ["Sous la vitesse de traînée minimale (150 kt ici), ralentir augmente la traînée : l'avion ralentit encore. Il faut ajouter de la poussée pour tenir une vitesse plus faible.", "Below the minimum drag speed (150 kt here), slowing down increases drag: the aircraft slows down further. More thrust is needed to hold a lower speed."] : ["Au-dessus de la vitesse de traînée minimale (150 kt ici), ralentir réduit la traînée : la poussée devient trop forte et l'avion reprend sa vitesse.", "Above the minimum drag speed (150 kt here), slowing down reduces drag: thrust becomes too high and the aircraft regains its speed."]),
  }],

  "pof/decrochage/hypersustentation": [{
    t: ["Volets : ce que rapporte et coûte chaque degré", "Flaps: what each degree gives and costs"],
    s: { d: { l: ["Braquage des volets", "Flap deflection"], min: 0, max: 40, step: 1, v: 15, u: "°" } },
    d: (S) => {
      const p = plot({ x: [0, 40], y: [0, 100], xt: 10, yt: 25, xl: ["braquage des volets (°)", "flap deflection (°)"], yl: ["part du maximum (%)", "share of the maximum (%)"], box: [58, 168, 552, 212] });
      const c = (f) => PL(range(41, (i) => [p.X(i), p.Y(f(i) * 100)]), f === cl ? "s2" : "s3", 3);
      let s = foil(150, 70, 340, 0, { flap: S.d, t: 0.13 });
      s += PG([[p.X(5), p.t], [p.X(20), p.t], [p.X(20), p.t + p.h], [p.X(5), p.t + p.h]], "t4", 0) + PG([[p.X(30), p.t], [p.X(40), p.t], [p.X(40), p.t + p.h], [p.X(30), p.t + p.h]], "t1", 0);
      s += p.ax + c(cl) + c(cd) + X(p.X(12.5), p.Y(38), ["décollage", "take-off"], "m h") + X(p.X(35), p.Y(38), ["atterrissage", "landing"], "m h");
      s += X(p.X(6), p.Y(cl(9) * 100) - 12, ["portance", "lift"], "m b h c2") + X(p.X(25.5), p.Y(cd(27) * 100) + 26, ["traînée", "drag"], "b h c3");
      return s + p.dot(S.d, cl(S.d) * 100, 2, "") + p.dot(S.d, cd(S.d) * 100, 3, "");
    },
    r: (S) => { const a = cl(S.d) * 100, b = cd(S.d) * 100, n = Math.min(40, S.d + 5); return [
      [["Gain de portance obtenu", "Lift gain obtained"], `${nf(a)} %`], [["Traînée ajoutée", "Drag added"], `${nf(b)} %`],
      [["Les 5° suivants : portance", "Next 5°: lift"], S.d < 40 ? `+${nf(cl(n) * 100 - a)} ${tr(["points", "points"])}` : "—"], [["Les 5° suivants : traînée", "Next 5°: drag"], S.d < 40 ? `+${nf(cd(n) * 100 - b)} ${tr(["points", "points"])}` : "—"]]; },
    c: ["Courbes de principe. Les premiers degrés donnent surtout de la portance, les derniers surtout de la traînée. D'où un braquage faible au décollage et fort à l'atterrissage, et une rentrée par étapes à la remise de gaz.", "Curves of principle. The first degrees give mostly lift, the last ones mostly drag. Hence a small setting for take-off and a large one for landing, and step-by-step retraction on a go-around."],
  }],
};
