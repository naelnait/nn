// Animated airflow figures for the drag topics (Principles of Flight).
// Each figure advects tracer particles through an analytic velocity field and draws their
// fading trails on a canvas: skin friction (boundary layer), form drag (bluff and streamlined
// bodies with a Kármán vortex street), interference drag (wing-root horseshoe vortex),
// induced drag (tip vortices and downwash, with ground effect) and wave drag (transonic
// airfoil, supersonic pocket and shock).
// Bodies use exact potential-flow solutions (Joukowski airfoils with the Kutta condition,
// circular cylinder, normal flat plate); wakes, vortex streets and turbulence are kinematic
// models chosen to look and scale right. Numbers in the read-outs come from textbook formulas.
import { t as T, LANG } from "./i18n.js";
import { icon } from "./icons.js";

const TAU = Math.PI * 2;
const G = 1.4;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, x) => {
  const k = clamp((x - a) / (b - a), 0, 1);
  return k * k * (3 - 2 * k);
};
const lerp = (a, b, k) => a + (b - a) * k;
const num = (v, d = 0) => {
  const s = v.toFixed(d);
  return LANG === "fr" ? s.replace(".", ",") : s;
};
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.15;

// ---- complex numbers as [re, im]
const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cdiv = (a, b) => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};
const csqrt = ([x, y]) => {
  const r = Math.hypot(x, y);
  const re = Math.sqrt(Math.max(0, (r + x) / 2));
  const im = Math.sqrt(Math.max(0, (r - x) / 2));
  return [re, y < 0 ? -im : im];
};
const rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

// ---- Joukowski airfoil in a uniform stream (unit speed), Kutta condition at the trailing edge.
// eps: thickness parameter, mu: camber parameter, alpha: angle of attack (rad).
// The section is scaled to `chord`, its leading edge placed at `lead`, and drawn nose-up by
// alpha so that the stream stays horizontal on screen.
function airfoil({ eps, mu = 0, alpha = 0, chord = 1, lead = [0, 0] }) {
  const z0 = [-eps, mu];
  const R = Math.hypot(1 + eps, mu);
  const beta = Math.atan2(mu, 1 + eps);
  const gam = 4 * Math.PI * R * Math.sin(alpha + beta);
  const ea = [Math.cos(alpha), -Math.sin(alpha)];
  const eaP = [Math.cos(alpha), Math.sin(alpha)];
  const N = 240;
  const frame = [];
  for (let i = 0; i <= N; i++) {
    const th = (TAU * i) / N - beta;
    const zeta = [z0[0] + R * Math.cos(th), z0[1] + R * Math.sin(th)];
    const z = [zeta[0], zeta[1]];
    const inv = cdiv([1, 0], zeta);
    frame.push([z[0] + inv[0], z[1] + inv[1]]);
  }
  const xLE = Math.min(...frame.map((p) => p[0]));
  const s = chord / (2 - xLE);
  const toWorld = ([x, y]) => {
    const [a, b] = rot((x - xLE) * s, y * s, -alpha);
    return [a + lead[0], b + lead[1]];
  };
  const outline = frame.map(toWorld);
  const toFrame = (x, y) => {
    const [a, b] = rot(x - lead[0], y - lead[1], alpha);
    return [a / s + xLE, b / s];
  };
  const zetaOf = (z) => {
    const r = csqrt([z[0] * z[0] - z[1] * z[1] - 4, 2 * z[0] * z[1]]);
    const a = [(z[0] + r[0]) / 2, (z[1] + r[1]) / 2];
    const b = [(z[0] - r[0]) / 2, (z[1] - r[1]) / 2];
    return Math.hypot(a[0], a[1]) >= Math.hypot(b[0], b[1]) ? a : b;
  };
  // rho: 0 on the surface, grows outwards (relative distance in the circle plane)
  const rhoAt = (x, y) => {
    const ze = zetaOf(toFrame(x, y));
    return Math.hypot(ze[0] - z0[0], ze[1] - z0[1]) / R - 1;
  };
  const velZeta = (ze) => {
    const d = [ze[0] - z0[0], ze[1] - z0[1]];
    const d2 = cmul(d, d);
    const t2 = cdiv([R * R * eaP[0], R * R * eaP[1]], d2);
    const t3 = cdiv([0, gam / TAU], d);
    const dW = [ea[0] - t2[0] + t3[0], ea[1] - t2[1] + t3[1]];
    const inv2 = cdiv([1, 0], cmul(ze, ze));
    return cdiv(dW, [1 - inv2[0], -inv2[1]]);
  };
  const vel = (x, y) => {
    const ze = zetaOf(toFrame(x, y));
    if (Math.hypot(ze[0] - z0[0], ze[1] - z0[1]) < R) return null;
    const w = velZeta(ze);
    return rot(w[0], -w[1], -alpha);
  };
  // surface speeds (for the minimum pressure coefficient)
  const surface = [];
  for (let i = 0; i < N; i++) {
    const th = (TAU * i) / N - beta;
    const ze = [z0[0] + R * 1.0005 * Math.cos(th), z0[1] + R * 1.0005 * Math.sin(th)];
    if (Math.hypot(ze[0] - 1, ze[1]) < 0.12) continue; // trailing-edge point: 0/0, skip
    const w = velZeta(ze);
    const zz = [ze[0] + cdiv([1, 0], ze)[0], ze[1] + cdiv([1, 0], ze)[1]];
    surface.push({ p: toWorld(zz), q: Math.hypot(w[0], w[1]) });
  }
  const te = toWorld([2, 0]);
  const le = toWorld([xLE, frame[frame.findIndex((p) => p[0] === xLE)][1]]);
  const ys = outline.map((p) => p[1]);
  return { outline, vel, rhoAt, surface, te, le, thick: (Math.max(...ys) - Math.min(...ys)) / chord };
}

// ---- isentropic relations and compressibility corrections
const cpKT = (cp0, M) => {
  const b = Math.sqrt(1 - M * M);
  return cp0 / (b + ((M * M) / (1 + b)) * (cp0 / 2));
};
const cpStar = (M) => (2 / (G * M * M)) * (((2 + (G - 1) * M * M) / (G + 1)) ** (G / (G - 1)) - 1);
// Supersonic values are softly limited: the linearised correction overshoots well above
// M = 1, whereas real pockets on transonic sections rarely exceed a local Mach of about 1.5.
const machFromCp = (cp, M) => {
  const pr = Math.max(0.05, 1 + ((G * M * M) / 2) * cp);
  const m2 = (2 / (G - 1)) * ((1 + ((G - 1) / 2) * M * M) * pr ** (-(G - 1) / G) - 1);
  const m = Math.sqrt(Math.max(0, m2));
  return m > 1 ? 1 + 0.5 * Math.tanh((m - 1) / 0.5) : m;
};

// ---- colours
const RGB = {
  slow: [255, 138, 76],
  mid: [76, 194, 255],
  fast: [232, 246, 255],
  amber: [255, 182, 72],
  red: [255, 107, 107],
  green: [95, 211, 141],
};
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const speedRGB = (r) => (r < 0.8 ? mix(RGB.slow, RGB.mid, clamp(r / 0.8, 0, 1)) : mix(RGB.mid, RGB.fast, clamp((r - 0.8) / 0.7, 0, 1)));
const css = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const BUCKETS = 12;

// ======================================================================================
// Figure definitions. Each returns { title, caption, view:[x0,x1,y0,y1], controls, state,
// n, life, spawn(), vel(p,t), inside(x,y), post(p,dt,t), bg(g,M), front(g,M,t), readout() }.
// ======================================================================================

// ---------- 1. Skin friction: laminar and turbulent boundary layer on a flat plate
function friction() {
  const st = { surf: "smooth" };
  const L = 3;
  const xt = () => (st.surf === "smooth" ? 1.45 : 0.35);
  const dl = (x) => 0.2 * Math.sqrt(Math.max(x, 0));
  const delta = (x) => {
    if (x <= 0) return 0;
    const t = xt();
    if (x < t) return dl(x);
    return dl(t) + 0.3 * (x - t) ** 0.8;
  };
  const turb = (x) => x > xt();
  // mean skin-friction coefficient over the plate, Re_L = 2e7 (5 m chord at 120 kt)
  const cfMean = (xtr) => {
    const Re = 2e7;
    let sum = 0;
    const n = 400;
    for (let i = 1; i <= n; i++) {
      const x = (i - 0.5) / n;
      const rx = Re * x;
      sum += x < xtr / L ? 0.664 / Math.sqrt(rx) : 0.0592 / rx ** 0.2;
    }
    return sum / n;
  };
  const cfSmooth = cfMean(1.45);
  const u = (x, y) => {
    const d = delta(x);
    if (x < 0 || x > L || y >= d) return 1;
    const e = clamp(y / d, 0, 1);
    return turb(x) ? e ** (1 / 7) : 2 * e - e * e;
  };
  return {
    st,
    title: T("Traînée de frottement : couche limite", "Skin-friction drag: the boundary layer"),
    caption: T(
      "Plaque plane vue de côté, hauteurs très exagérées. Près de la paroi, l'air est freiné jusqu'à une vitesse nulle (condition d'adhérence). Laminaire, la couche limite est mince et ordonnée ; après la transition, elle devient turbulente, plus épaisse, avec un profil plus « plein » : le gradient de vitesse à la paroi, donc le frottement, est bien plus fort. Une surface rugueuse (givre, salissures, peinture abîmée) avance la transition.",
      "Flat plate seen from the side, heights greatly exaggerated. Next to the wall the air is slowed down to zero speed (no-slip condition). While laminar, the boundary layer is thin and orderly; after transition it becomes turbulent, thicker, with a 'fuller' profile: the velocity gradient at the wall, and so the friction, is much higher. A rough surface (ice, dirt, damaged paint) moves transition forward.",
    ),
    view: [-0.35, 3.25, -0.12, 1.35],
    n: 480,
    life: [4, 9],
    controls: [{ key: "surf", options: [["smooth", T("Surface lisse", "Smooth surface")], ["rough", T("Surface rugueuse", "Rough surface")]] }],
    spawn: () => [-0.35 + Math.random() * 0.2, 1.3 * Math.random() ** 2.4],
    vel: (p) => {
      let uu = u(p.x, p.y);
      let vv = 0;
      if (p.x > 0 && p.x < L && turb(p.x) && p.y < delta(p.x)) {
        const e = p.y / delta(p.x);
        p.f = (p.f ?? 0) * 0.92 + gauss() * 0.08;
        vv = p.f * 0.9 * Math.sin(Math.PI * e) * (0.5 + 0.5 * e);
        uu *= 1 + 0.25 * p.f;
      }
      return [uu, vv];
    },
    inside: (x, y) => y < 0.004 && x > 0 && x < L,
    post: (p) => {
      if (p.y < 0.006) p.y = 0.006;
    },
    color: (p) => speedRGB(u(p.x, p.y) * 1.25),
    bg(g, M) {
      // boundary-layer edge
      g.strokeStyle = "rgba(201,209,220,.45)";
      g.setLineDash([4, 4]);
      g.beginPath();
      for (let x = 0; x <= L; x += 0.02) g[x ? "lineTo" : "moveTo"](M.X(x), M.Y(delta(x)));
      g.stroke();
      g.setLineDash([]);
      // plate
      g.fillStyle = "#3a4455";
      g.fillRect(M.X(0), M.Y(0), M.X(L) - M.X(0), M.Y(-0.1) - M.Y(0));
      g.fillStyle = "#566175";
      g.fillRect(M.X(0), M.Y(0), M.X(L) - M.X(0), 2);
      g.beginPath();
      g.moveTo(M.X(0), M.Y(0));
      g.lineTo(M.X(-0.06), M.Y(-0.05));
      g.lineTo(M.X(0), M.Y(-0.1));
      g.fill();
      if (st.surf === "rough") {
        g.fillStyle = "#8691a1";
        for (let x = 0.05; x < L; x += 0.045) g.fillRect(M.X(x), M.Y(0) - 2, 2, 2 + ((x * 97) % 3));
      }
      // transition marker
      const t = xt();
      g.strokeStyle = "rgba(255,182,72,.8)";
      g.beginPath();
      g.moveTo(M.X(t), M.Y(-0.1));
      g.lineTo(M.X(t), M.Y(delta(t) + 0.12));
      g.stroke();
      g.fillStyle = "rgba(255,182,72,.95)";
      g.font = M.font(10);
      g.fillText(T("transition", "transition"), M.X(t) + 4, M.Y(delta(t) + 0.06));
      g.fillStyle = "rgba(201,209,220,.85)";
      g.textAlign = "center";
      g.fillText(T("laminaire", "laminar"), M.X(t / 2), M.h - 3);
      g.fillText(T("turbulente", "turbulent"), M.X((t + L) / 2), M.h - 3);
      g.textAlign = "left";
      // velocity profiles
      for (const x0 of [t * 0.6, Math.min(L - 0.25, t + (L - t) * 0.75)]) {
        const d = delta(x0);
        const k = 0.42;
        g.strokeStyle = "rgba(143,216,255,.95)";
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(M.X(x0), M.Y(0));
        for (let i = 0; i <= 40; i++) {
          const y = (d * 1.25 * i) / 40;
          g.lineTo(M.X(x0 + k * u(x0, y)), M.Y(y));
        }
        g.stroke();
        g.lineWidth = 1;
        g.strokeStyle = "rgba(143,216,255,.55)";
        g.beginPath();
        g.moveTo(M.X(x0), M.Y(0));
        g.lineTo(M.X(x0), M.Y(d * 1.25));
        for (let i = 1; i <= 5; i++) {
          const y = (d * 1.2 * i) / 5;
          const xe = M.X(x0 + k * u(x0, y));
          g.moveTo(M.X(x0), M.Y(y));
          g.lineTo(xe, M.Y(y));
          g.moveTo(xe - 3, M.Y(y) - 2);
          g.lineTo(xe, M.Y(y));
          g.lineTo(xe - 3, M.Y(y) + 2);
        }
        g.stroke();
      }
    },
    readout: () => {
      const r = cfMean(xt()) / cfSmooth;
      return `${T("Transition à", "Transition at")} ${num((xt() / L) * 100)} % · C<sub>f</sub> ${T("turbulent ≈ 5,6 × laminaire", "turbulent ≈ 5.6 × laminar")} (Re<sub>x</sub> = 10⁶) · ${T("frottement total", "total friction")} ${st.surf === "smooth" ? "100" : `<b>${num(r * 100)}</b>`}`;
    },
  };
}

// ---------- 2. Form (pressure) drag: flat plate, cylinder, streamlined body
function form() {
  const st = { shape: "cyl" };
  const foil = airfoil({ eps: 0.42, chord: 3.1, lead: [-1.05, 0] });
  const SH = {
    plate: { hw: 0.55, gr: 0.2, gam: 1.9, st: 0.15, cpb: -1.1, cd: "2,0", cdEn: "2.0", xs: 0.03, sh: 0.95 },
    cyl: { hw: 0.42, gr: 0.16, gam: 1.4, st: 0.2, cpb: -1.0, cd: "1,2", cdEn: "1.2", xs: 0.15, sh: 0.8 },
    foil: { hw: 0.05, gr: 0.02, gam: 0, st: 0, cpb: 0, cd: "≈ 0,1", cdEn: "≈ 0.1", xs: foil.te[0], sh: 0 },
  };
  const R = 0.5;
  const pot = (x, y) => {
    if (st.shape === "foil") return foil.vel(x, y);
    if (st.shape === "cyl") {
      if (x * x + y * y < R * R) return null;
      const w = cdiv([R * R, 0], cmul([x, y], [x, y]));
      return [1 - w[0], w[1]];
    }
    if (Math.abs(x) < 0.035 && Math.abs(y) < R) return null;
    const inv = cdiv([R * R, 0], cmul([x, y], [x, y]));
    const w = cdiv([1, 0], csqrt([1 + inv[0], inv[1]]));
    const s = Math.hypot(w[0], w[1]);
    const k = s > 2.6 ? 2.6 / s : 1;
    return [w[0] * k, -w[1] * k];
  };
  const wakeMask = (x, y) => {
    const s = SH[st.shape];
    if (x < s.xs - 0.1) return 0;
    const h = s.hw + s.gr * Math.max(0, x - s.xs);
    return smooth(s.xs - 0.1, s.xs + 0.35, x) * Math.exp(-((y / h) ** 4));
  };
  let vort = [];
  let tShed = 0;
  let sign = 1;
  const vel = (p) => {
    const v0 = pot(p.x, p.y);
    if (!v0) return [0, 0];
    const s = SH[st.shape];
    const m = wakeMask(p.x, p.y);
    let u = v0[0];
    let v = v0[1];
    if (m > 0) {
      const uw = st.shape === "foil" ? 0.75 : lerp(-0.22, 0.55, smooth(s.xs, s.xs + 2.8, p.x));
      u = lerp(u, uw, m * (st.shape === "foil" ? 0.5 : 0.85));
      v = lerp(v, 0, m * 0.6);
    }
    const fade = smooth(s.xs, s.xs + 0.6, p.x);
    for (const k of vort) {
      const dx = p.x - k.x;
      const dy = p.y - k.y;
      const d = dx * dx + dy * dy + k.rc * k.rc;
      u += (fade * -k.g * dy) / (TAU * d);
      v += (fade * k.g * dx) / (TAU * d);
    }
    return [u, v];
  };
  const cpGrid = (x, y) => {
    const v = pot(x, y);
    if (!v) return null;
    const cp = 1 - (v[0] * v[0] + v[1] * v[1]);
    const m = st.shape === "foil" ? 0 : wakeMask(x, y);
    return lerp(cp, SH[st.shape].cpb, m);
  };
  return {
    st,
    title: T("Traînée de forme : pression devant, dépression derrière", "Form drag: high pressure ahead, low pressure behind"),
    caption: T(
      "Trois corps de même maître-couple (même hauteur face au vent). Rouge : surpression, bleu : dépression. Sur un corps non profilé, l'écoulement décolle et laisse un large sillage tourbillonnaire (allée de Kármán) où la pression reste basse : la différence de pression entre l'avant et l'arrière pousse le corps vers l'arrière. Un corps profilé laisse l'écoulement se refermer derrière lui, la pression se rétablit et le sillage devient très mince.",
      "Three bodies with the same frontal area (same height facing the stream). Red: high pressure, blue: low pressure. On a bluff body the flow separates and leaves a wide vortex wake (Kármán street) where pressure stays low: the pressure difference between front and back pushes the body rearwards. A streamlined body lets the flow close up behind it, pressure recovers and the wake becomes very thin.",
    ),
    view: [-2.1, 4.9, -1.6, 1.6],
    n: 900,
    life: [5, 9],
    controls: [
      {
        key: "shape",
        options: [
          ["plate", T("Plaque", "Flat plate")],
          ["cyl", T("Cylindre", "Cylinder")],
          ["foil", T("Corps profilé", "Streamlined body")],
        ],
        change: () => {
          vort = [];
          tShed = 0;
        },
      },
    ],
    spawn: () => [-2.1 + Math.random() * 0.15, (Math.random() * 2 - 1) * 1.6],
    vel,
    inside: (x, y) => !pot(x, y),
    tick(dt) {
      const s = SH[st.shape];
      if (!s.gam) return;
      tShed += dt;
      const half = 1 / s.st / 2 / 1.0;
      if (tShed > half) {
        tShed -= half;
        sign = -sign;
        vort.push({ x: s.xs + 0.7, y: sign * s.hw * 0.55, g: -sign * s.gam, rc: 0.18 });
      }
      for (const k of vort) {
        k.x += 0.72 * dt;
        k.rc = Math.min(0.45, k.rc + 0.03 * dt);
      }
      vort = vort.filter((k) => k.x < 6);
    },
    post: (p, dt) => {
      const m = wakeMask(p.x, p.y);
      if (m > 0.2 && st.shape !== "foil") {
        p.x += gauss() * 0.06 * m * Math.sqrt(dt * 60) * 0.25;
        p.y += gauss() * 0.06 * m * Math.sqrt(dt * 60) * 0.25;
      }
    },
    color: (p, v) => speedRGB(Math.hypot(v[0], v[1])),
    bg(g, M) {
      M.field(g, (x, y) => {
        const cp = cpGrid(x, y);
        if (cp === null) return null;
        return cp > 0 ? [...RGB.red, clamp(cp, 0, 1) * 0.42] : [...RGB.mid, clamp(-cp, 0, 1.4) * 0.22];
      });
      g.fillStyle = "#4a5568";
      g.strokeStyle = "#a9b4c4";
      g.lineWidth = 1.2;
      g.beginPath();
      if (st.shape === "cyl") g.arc(M.X(0), M.Y(0), M.k * R, 0, TAU);
      else if (st.shape === "plate") g.rect(M.X(-0.035), M.Y(R), M.k * 0.07, M.k * 2 * R);
      else foil.outline.forEach((p, i) => g[i ? "lineTo" : "moveTo"](M.X(p[0]), M.Y(p[1])));
      g.closePath();
      g.fill();
      g.stroke();
      // equal frontal height marks
      g.strokeStyle = "rgba(201,209,220,.35)";
      g.setLineDash([3, 4]);
      g.beginPath();
      g.moveTo(M.X(-2.1), M.Y(0.5));
      g.lineTo(M.X(-0.6), M.Y(0.5));
      g.moveTo(M.X(-2.1), M.Y(-0.5));
      g.lineTo(M.X(-0.6), M.Y(-0.5));
      g.stroke();
      g.setLineDash([]);
    },
    front(g, M) {
      const s = SH[st.shape];
      const len = st.shape === "plate" ? 1.6 : st.shape === "cyl" ? 1.0 : 0.12;
      M.arrow(g, 3.1, -1.25, 3.1 + len, -1.25, RGB.amber, 2.5);
      g.fillStyle = css(RGB.amber);
      g.font = M.font(11);
      g.fillText(`${T("traînée", "drag")} · C${"D"} ${LANG === "fr" ? s.cd : s.cdEn}`, M.X(3.1), M.Y(-1.25) - 8);
    },
    readout: () => {
      const s = SH[st.shape];
      const cd = LANG === "fr" ? s.cd : s.cdEn;
      return `C<sub>D</sub> ${T("(référence : maître-couple)", "(frontal area)")} : <b>${cd}</b> · ${
        st.shape === "foil"
          ? T("écoulement attaché jusqu'au bord de fuite", "flow attached up to the trailing edge")
          : `${T("décollement et allée de Kármán, fréquence f = St·V/D, St ≈", "separation and Kármán street, frequency f = St·V/D, St ≈")} ${num(s.st, 2)}`
      }`;
    },
  };
}

// ---------- 3. Interference drag: wing-root junction seen on the fuselage side
function interference() {
  const st = { fair: "no" };
  const foil = airfoil({ eps: 0.11, mu: 0.06, alpha: (2 * Math.PI) / 180, chord: 2.9, lead: [-1.25, 0.12] });
  const TE = foil.te;
  const A = () => (st.fair === "no" ? 0.14 : 0.02);
  const sepMask = (x, y) => {
    if (x < TE[0] - 0.55) return 0;
    const w = st.fair === "no" ? 0.08 + 0.12 * Math.max(0, x - TE[0] + 0.55) : 0.03 + 0.04 * Math.max(0, x - TE[0]);
    return smooth(TE[0] - 0.55, TE[0] - 0.2, x) * Math.exp(-(((y - TE[1] + 0.03) / w) ** 4));
  };
  const normalAt = (x, y) => {
    const e = 0.01;
    const gx = foil.rhoAt(x + e, y) - foil.rhoAt(x - e, y);
    const gy = foil.rhoAt(x, y + e) - foil.rhoAt(x, y - e);
    const l = Math.hypot(gx, gy) || 1;
    return [gx / l, gy / l];
  };
  // fairing outline: the root section grown outwards
  const fairing = foil.outline.map(([x, y], i, a) => {
    const c = foil.outline.reduce((s, q) => [s[0] + q[0] / a.length, s[1] + q[1] / a.length], [0, 0]);
    const [nx, ny] = i === 0 ? [1, 0] : normalAt(x + (x - c[0]) * 0.02, y + (y - c[1]) * 0.02);
    const k = 0.09 + 0.08 * Math.exp(-(((x - foil.le[0]) / 0.25) ** 2)) + 0.12 * smooth(TE[0] - 0.8, TE[0], x);
    return [x + nx * k, y + ny * k];
  });
  return {
    st,
    title: T("Traînée d'interférence : la jonction aile-fuselage", "Interference drag: the wing-fuselage junction"),
    caption: T(
      "Vue sur le flanc du fuselage, à l'emplanture : le profil est la section d'aile qui sort de la paroi. La couche limite du fuselage, freinée par le bord d'attaque, s'enroule en un tourbillon « en fer à cheval » qui contourne la racine et file le long de l'extrados et de l'intrados ; vers le bord de fuite, les deux couches limites se rejoignent dans le coin et décollent. L'ensemble aile + fuselage traîne plus que la somme des deux pris séparément. Un carénage de raccordement (karman) adoucit le coin et supprime l'essentiel de ces pertes.",
      "View of the fuselage side at the wing root: the section is the wing coming out of the wall. The fuselage boundary layer, slowed by the leading edge, rolls up into a 'horseshoe' vortex that wraps around the root and trails along the upper and lower surfaces; towards the trailing edge the two boundary layers meet in the corner and separate. Wing + fuselage together have more drag than the sum of the two alone. A wing-root fairing (karman) smooths the corner and removes most of these losses.",
    ),
    view: [-2.2, 3.7, -1.15, 1.35],
    n: 700,
    life: [5, 9],
    controls: [{ key: "fair", options: [["no", T("Sans carénage", "No fairing")], ["yes", T("Avec carénage karman", "With karman fairing")]] }],
    spawn: () => [-2.2 + Math.random() * 0.15, -1.15 + Math.random() * 2.5],
    vel: (p) => {
      const v = foil.vel(p.x, p.y);
      if (!v) return [0, 0];
      const m = sepMask(p.x, p.y);
      return [lerp(v[0], st.fair === "no" ? 0.2 : 0.75, m * 0.85), v[1] * (1 - m * 0.5)];
    },
    inside: (x, y) => !foil.vel(x, y),
    post: (p, dt) => {
      const m = sepMask(p.x, p.y);
      if (m > 0.15) {
        const k = (st.fair === "no" ? 0.025 : 0.006) * m * Math.sqrt(dt * 60);
        p.x += gauss() * k * 0.4;
        p.y += gauss() * k;
      }
      // horseshoe-vortex legs: helical motion seen in projection, across the local normal
      const rho = foil.rhoAt(p.x, p.y);
      p.ph = (p.ph ?? Math.random() * TAU) + dt * 9;
      const w = Math.exp(-((rho / 0.22) ** 2)) * (p.x > foil.le[0] - 0.45 ? 1 : 0);
      if (w > 0.02) {
        const [nx, ny] = normalAt(p.x, p.y);
        const a = A() * w * Math.sin(p.ph);
        p.dx = nx * a;
        p.dy = ny * a;
      } else {
        p.dx = 0;
        p.dy = 0;
      }
    },
    color: (p, v) => {
      const m = sepMask(p.x, p.y);
      const w = Math.exp(-((foil.rhoAt(p.x, p.y) / 0.22) ** 2));
      if (st.fair === "no" && (m > 0.55 || w > 0.5)) return mix(speedRGB(Math.hypot(v[0], v[1])), RGB.amber, 0.7);
      return speedRGB(Math.hypot(v[0], v[1]));
    },
    bg(g, M) {
      // fuselage skin: frames and stringers
      g.strokeStyle = "rgba(255,255,255,.04)";
      g.lineWidth = 1;
      g.beginPath();
      for (let x = -2.2; x < 3.7; x += 0.5) {
        g.moveTo(M.X(x), 0);
        g.lineTo(M.X(x), M.h);
      }
      for (let y = -1.1; y < 1.35; y += 0.25) {
        g.moveTo(0, M.Y(y));
        g.lineTo(M.w, M.Y(y));
      }
      g.stroke();
      g.fillStyle = "rgba(255,255,255,.08)";
      for (let x = -2.2; x < 3.7; x += 0.5) for (let y = -1.1; y < 1.35; y += 0.125) g.fillRect(M.X(x) - 0.5, M.Y(y) - 0.5, 1, 1);
      if (st.fair === "yes") {
        g.fillStyle = "rgba(95,211,141,.18)";
        g.strokeStyle = "rgba(95,211,141,.8)";
        g.beginPath();
        fairing.forEach((p, i) => g[i ? "lineTo" : "moveTo"](M.X(p[0]), M.Y(p[1])));
        g.closePath();
        g.fill();
        g.stroke();
      } else {
        g.fillStyle = "rgba(255,182,72,.12)";
        g.beginPath();
        g.ellipse(M.X(TE[0] + 0.55), M.Y(TE[1] - 0.03), M.k * 0.85, M.k * 0.22, 0, 0, TAU);
        g.fill();
      }
      g.fillStyle = "#4a5568";
      g.strokeStyle = "#a9b4c4";
      g.lineWidth = 1.2;
      g.beginPath();
      foil.outline.forEach((p, i) => g[i ? "lineTo" : "moveTo"](M.X(p[0]), M.Y(p[1])));
      g.closePath();
      g.fill();
      g.stroke();
      g.fillStyle = "rgba(201,209,220,.8)";
      g.font = M.font(10);
      g.fillText(T("section d'emplanture", "root section"), M.X(-0.35), M.Y(0.2));
      g.fillText(T("flanc du fuselage", "fuselage side"), 6, 14);
      if (st.fair === "yes") {
        g.fillStyle = "rgba(95,211,141,.95)";
        g.fillText("karman", M.X(TE[0] - 0.25), M.Y(TE[1] - 0.38));
      } else {
        g.fillStyle = "rgba(255,182,72,.95)";
        g.fillText(T("tourbillon en fer à cheval", "horseshoe vortex"), M.X(-2.1), M.Y(foil.le[1] + 0.5));
        g.fillText(T("décollement de coin", "corner separation"), M.X(TE[0] + 0.1), M.Y(TE[1] - 0.42));
      }
    },
    readout: () =>
      st.fair === "no"
        ? `D<sub>${T("ensemble", "combined")}</sub> &gt; D<sub>${T("aile", "wing")}</sub> + D<sub>${T("fuselage", "fuselage")}</sub> · ${T("tourbillon d'emplanture et décollement de coin", "root vortex and corner separation")}`
        : `${T("Carénage : raccordement progressif, tourbillon affaibli, coin sans décollement", "Fairing: gradual blend, weak vortex, no corner separation")}`,
  };
}

// ---------- 4. Induced drag: tip vortices and downwash, seen from behind
function induced() {
  const st = { v: 160, m: "230", ground: "off" };
  const S = 442;
  const A = 9.49;
  const e = 0.85;
  const b = 3.2; // world span
  const semi = b / 2;
  const dih = Math.tan((5.5 * Math.PI) / 180);
  const wingY = (x) => -0.04 + dih * Math.abs(x);
  const vx = semi * 0.9;
  const vy = wingY(vx) - 0.02;
  const hg = 0.1 * b; // h/b = 0.1 in ground effect
  const groundY = vy - hg - 0.05;
  const aero = () => {
    const V = st.v * 0.5144;
    const q = 0.5 * 1.225 * V * V;
    const W = Number(st.m) * 1000 * 9.81;
    const CL = W / (q * S);
    const g16 = ((16 * 0.1) ** 2) / (1 + (16 * 0.1) ** 2);
    const phi = st.ground === "on" ? g16 : 1;
    const CDi = (phi * CL * CL) / (Math.PI * A * e);
    const eps = (phi * CL) / (Math.PI * A);
    return { CL, CDi, Di: (q * S * CDi) / 1000, eps, phi };
  };
  const strength = () => 1.25 * aero().CL;
  const vortices = () => {
    const g = strength();
    const list = [
      { x: vx, y: vy, g },
      { x: -vx, y: vy, g: -g },
    ];
    if (st.ground === "on") for (const k of [...list]) list.push({ x: k.x, y: 2 * groundY - k.y, g: -k.g });
    return list;
  };
  const vel = (p) => {
    let u = 0;
    let v = 0;
    for (const k of vortices()) {
      const dx = p.x - k.x;
      const dy = p.y - k.y;
      const d = dx * dx + dy * dy + 0.012;
      u += (-k.g * dy) / (TAU * d);
      v += (k.g * dx) / (TAU * d);
    }
    return [u, v];
  };
  const inBody = (x, y) => Math.hypot(x, y + 0.05) < 0.15 || (st.ground === "on" && y < groundY);
  return {
    st,
    title: T("Traînée induite : tourbillons marginaux et déflexion vers le bas", "Induced drag: wingtip vortices and downwash"),
    caption: T(
      "Avion vu de l'arrière. Sous l'aile la pression est plus forte qu'au-dessus : en bout d'aile, l'air contourne l'extrémité de l'intrados vers l'extrados et s'enroule en deux tourbillons de sens opposés. Entre eux, l'air est dévié vers le bas (downwash) : le vent relatif local s'incline, la portance s'incline vers l'arrière, et sa composante arrière est la traînée induite. Elle croît quand la vitesse baisse (CL ↑) ou que la masse augmente ; près du sol, les tourbillons sont gênés et la traînée induite diminue. Calcul : aile de 442 m², allongement 9,5, e = 0,85.",
      "Aircraft seen from behind. Pressure is higher below the wing than above: at the tip, air flows round the end from the lower to the upper surface and rolls up into two counter-rotating vortices. Between them the air is deflected downwards (downwash): the local relative wind tilts, lift tilts rearwards, and its rearward component is induced drag. It grows as speed drops (CL ↑) or mass rises; near the ground the vortices are hindered and induced drag decreases. Computed for a 442 m² wing, aspect ratio 9.5, e = 0.85.",
    ),
    view: [-2.4, 2.4, -1.2, 1.2],
    n: 750,
    life: [3, 6],
    controls: [
      { key: "v", range: [140, 320, 5], label: T("Vitesse (EAS)", "Speed (EAS)"), fmt: (v) => `${v} kt` },
      { key: "m", options: [["200", "200 t"], ["230", "230 t"], ["280", "280 t"]] },
      { key: "ground", options: [["off", T("En vol", "In flight")], ["on", T("Effet de sol", "Ground effect")]] },
    ],
    spawn: () => {
      for (;;) {
        const x = (Math.random() * 2 - 1) * 2.4;
        const y = (Math.random() * 2 - 1) * 1.2;
        if (!inBody(x, y)) return [x, y];
      }
    },
    vel,
    speed: 0.55,
    inside: inBody,
    color: (p, v) => speedRGB(Math.hypot(v[0], v[1]) * 0.9),
    bg(g, M) {
      if (st.ground === "on") {
        g.fillStyle = "#252b35";
        g.fillRect(0, M.Y(groundY), M.w, M.h - M.Y(groundY));
        g.strokeStyle = "#5c6676";
        g.beginPath();
        g.moveTo(0, M.Y(groundY));
        g.lineTo(M.w, M.Y(groundY));
        g.stroke();
        g.fillStyle = "rgba(201,209,220,.7)";
        g.font = M.font(10);
        g.textAlign = "right";
        g.fillText(T("sol (h ≈ 0,1 × envergure)", "ground (h ≈ 0.1 × span)"), M.w - 6, M.Y(groundY) + 13);
        g.textAlign = "left";
      }
      g.fillStyle = "#4a5568";
      g.strokeStyle = "#a9b4c4";
      g.lineWidth = 1.2;
      // wing with dihedral, tapered thickness
      g.beginPath();
      g.moveTo(M.X(-semi), M.Y(wingY(semi) + 0.008));
      g.lineTo(M.X(0), M.Y(wingY(0) + 0.035));
      g.lineTo(M.X(semi), M.Y(wingY(semi) + 0.008));
      g.lineTo(M.X(semi), M.Y(wingY(semi) - 0.008));
      g.lineTo(M.X(0), M.Y(wingY(0) - 0.035));
      g.lineTo(M.X(-semi), M.Y(wingY(semi) - 0.008));
      g.closePath();
      g.fill();
      g.stroke();
      // winglets
      for (const s of [1, -1]) {
        g.beginPath();
        g.moveTo(M.X(s * semi), M.Y(wingY(semi)));
        g.quadraticCurveTo(M.X(s * (semi + 0.03)), M.Y(wingY(semi) + 0.05), M.X(s * (semi + 0.05)), M.Y(wingY(semi) + 0.13));
        g.stroke();
      }
      // horizontal tail, fin, fuselage, engines
      g.beginPath();
      g.moveTo(M.X(-0.48), M.Y(0.12));
      g.lineTo(M.X(0.48), M.Y(0.12));
      g.stroke();
      g.beginPath();
      g.moveTo(M.X(-0.02), M.Y(0.1));
      g.lineTo(M.X(0), M.Y(0.55));
      g.lineTo(M.X(0.02), M.Y(0.1));
      g.fill();
      g.stroke();
      g.beginPath();
      g.arc(M.X(0), M.Y(-0.05), M.k * 0.15, 0, TAU);
      g.fill();
      g.stroke();
      for (const s of [1, -1]) {
        g.beginPath();
        g.arc(M.X(s * 0.77), M.Y(wingY(0.77) - 0.12), M.k * 0.09, 0, TAU);
        g.fill();
        g.stroke();
        g.fillStyle = "#1a1f29";
        g.beginPath();
        g.arc(M.X(s * 0.77), M.Y(wingY(0.77) - 0.12), M.k * 0.055, 0, TAU);
        g.fill();
        g.fillStyle = "#4a5568";
      }
      g.fillStyle = "rgba(201,209,220,.75)";
      g.font = M.font(10);
      g.fillText(T("vu de l'arrière", "seen from behind"), M.w - 92, 14);
    },
    front(g, M) {
      // downwash arrows behind the wing, upwash outboard
      for (let x = -2.1; x <= 2.11; x += 0.3) {
        if (Math.abs(x) < 0.25) continue;
        const y = wingY(Math.min(Math.abs(x), semi)) - 0.33;
        const [, v] = vel({ x, y: wingY(Math.min(Math.abs(x), semi)) - 0.02 });
        const len = clamp(v * 0.18, -0.4, 0.4);
        if (Math.abs(len) < 0.02) continue;
        M.arrow(g, x, y, x, y + len, len < 0 ? RGB.mid : RGB.green, 1.6);
      }
      // section inset: local relative wind and lift tilted back
      const a = aero();
      const W0 = 150;
      const H0 = 88;
      const ox = 8;
      const oy = M.h - H0 - 8;
      g.fillStyle = "rgba(14,17,22,.85)";
      g.strokeStyle = "#323b4a";
      g.fillRect(ox, oy, W0, H0);
      g.strokeRect(ox + 0.5, oy + 0.5, W0, H0);
      const k = 5;
      const ang = a.eps * k;
      const cx = ox + 62;
      const cy = oy + 56;
      g.save();
      g.translate(cx, cy);
      g.strokeStyle = "rgba(201,209,220,.5)";
      g.beginPath();
      g.moveTo(-52, 0);
      g.lineTo(-18, 0);
      g.stroke();
      g.strokeStyle = css(RGB.mid);
      g.beginPath();
      g.moveTo(-52, -Math.tan(ang) * 34);
      g.lineTo(-18, 0);
      g.stroke();
      g.fillStyle = "#a9b4c4";
      g.beginPath();
      g.ellipse(0, 0, 16, 3.2, 0.08, 0, TAU);
      g.fill();
      const L = 44;
      const lx = Math.sin(ang) * L;
      const ly = -Math.cos(ang) * L;
      M.arrowPx(g, 0, 0, 0, -L, [120, 130, 145], 1);
      M.arrowPx(g, 0, 0, lx, ly, RGB.green, 1.6);
      M.arrowPx(g, 0, 0, Math.max(lx, 8), 0, RGB.amber, 2.2);
      g.restore();
      g.font = M.font(9);
      g.fillStyle = css(RGB.green);
      g.fillText(T("portance", "lift"), cx + 2, oy + 12);
      g.fillStyle = css(RGB.amber);
      g.fillText("Di", cx + Math.max(Math.sin(ang) * 44, 8) + 3, cy + 3);
      g.fillStyle = css(RGB.mid);
      g.fillText(T("vent local", "local wind"), ox + 4, oy + H0 - 4);
      g.fillStyle = "rgba(201,209,220,.6)";
      g.fillText(`ε ×${k}`, ox + W0 - 30, oy + H0 - 4);
    },
    readout: () => {
      const a = aero();
      return `C<sub>L</sub> ${num(a.CL, 2)} · ε ${num((a.eps * 180) / Math.PI, 1)}° · C<sub>Di</sub> ${num(a.CDi, 4)} · D<sub>i</sub> ≈ <b>${num(a.Di)} kN</b>${
        st.ground === "on" ? ` · ${T("effet de sol", "ground effect")} −${num((1 - a.phi) * 100)} %` : ""
      }`;
    },
  };
}

// ---------- 5. Wave drag: transonic airfoil, supersonic pocket and shock
function wave() {
  const st = { M: 0.78, a: "1.5" };
  const make = () => airfoil({ eps: 0.08, mu: 0.02, alpha: (Number(st.a) * Math.PI) / 180, chord: 1, lead: [0, 0] });
  let foil = make();
  const cp0min = () => Math.min(...foil.surface.map((s) => 1 - s.q * s.q));
  const mcrit = () => {
    const c = cp0min();
    let lo = 0.3;
    let hi = 0.99;
    for (let i = 0; i < 50; i++) {
      const m = (lo + hi) / 2;
      if (cpKT(c, m) < cpStar(m)) hi = m;
      else lo = m;
    }
    return (lo + hi) / 2;
  };
  let Mc = mcrit();
  const machAt = (x, y) => {
    const v = foil.vel(x, y);
    if (!v) return null;
    const cp0 = 1 - (v[0] * v[0] + v[1] * v[1]);
    return { ml: machFromCp(cpKT(Math.max(cp0, -6), st.M), st.M), v };
  };
  // shocks: aft end of each supersonic pocket on the surface, and its height
  let shocks = [];
  const findShocks = () => {
    shocks = [];
    for (const upper of [true, false]) {
      let best = null;
      for (const s of foil.surface) {
        const chordY = foil.le[1] + ((foil.te[1] - foil.le[1]) * (s.p[0] - foil.le[0])) / (foil.te[0] - foil.le[0]);
        if (upper !== s.p[1] > chordY) continue;
        const cp = cpKT(1 - s.q * s.q, st.M);
        const ml = machFromCp(cp, st.M);
        if (ml > 1 && (!best || s.p[0] > best.p[0])) best = { p: s.p, ml };
      }
      if (!best) continue;
      let peak = 1;
      for (const s of foil.surface) {
        const cp = cpKT(1 - s.q * s.q, st.M);
        const ml = machFromCp(cp, st.M);
        if (ml > peak && (upper ? s.p[1] > 0 : s.p[1] < 0)) peak = ml;
      }
      const dir = upper ? 1 : -1;
      let h = 0.01;
      for (let d = 0.01; d < 0.6; d += 0.005) {
        const r = machAt(best.p[0] - 0.03, best.p[1] + dir * d);
        if (!r || r.ml < 1) break;
        h = d;
      }
      shocks.push({ x: best.p[0], y: best.p[1], h: h * dir, m1: peak, sep: peak > 1.3 });
    }
  };
  findShocks();
  const nsRatio = (m) => ((G - 1) * m * m + 2) / ((G + 1) * m * m);
  const dCD = () => (st.M > Mc ? 20 * (st.M - Mc) ** 4 : 0);
  const shockAffect = (x, y) => {
    for (const s of shocks) {
      const k = (y - s.y) / s.h;
      if (k < 0 || k > 1.05) continue;
      if (x >= s.x && x < s.x + 0.25) return { s, d: (x - s.x) / 0.25 };
    }
    return null;
  };
  // shock-induced separation bubble: from the shock foot towards the trailing edge
  const sepMask = (x, y) => {
    for (const s of shocks) {
      if (!s.sep || x < s.x || x > foil.te[0] + 0.3) continue;
      const k = clamp((x - s.x) / (foil.te[0] - s.x + 1e-6), 0, 1);
      const yb = lerp(s.y, foil.te[1], k);
      const th = 0.015 + 0.1 * (x - s.x);
      const d = (y - yb) * Math.sign(s.h);
      if (d > -0.005 && d < th) return 1 - Math.max(0, d) / th;
    }
    return 0;
  };
  let jitter = 0;
  return {
    st,
    title: T("Traînée d'onde : poche supersonique et onde de choc", "Wave drag: supersonic pocket and shock wave"),
    caption: T(
      "Profil d'environ 10 % d'épaisseur relative, écoulement potentiel corrigé de la compressibilité (Kármán-Tsien). Couleur des traceurs : bleu subsonique, ambre supersonique. Au-delà du Mach critique, une poche supersonique apparaît sur l'extrados ; elle se termine par une onde de choc normale où l'air ralentit brutalement : la perte d'énergie est la traînée d'onde. En augmentant le Mach, le choc recule et se renforce ; au-delà d'environ M local 1,3, la couche limite décolle au pied du choc (buffet). Augmenter l'incidence abaisse le Mach critique.",
      "Section about 10 % thick, potential flow corrected for compressibility (Kármán-Tsien). Tracer colour: blue subsonic, amber supersonic. Above the critical Mach number a supersonic pocket appears on the upper surface; it ends in a normal shock where the air slows abruptly: that energy loss is wave drag. As Mach increases the shock moves aft and strengthens; beyond a local Mach of about 1.3 the boundary layer separates at the foot of the shock (buffet). Raising the angle of attack lowers the critical Mach number.",
    ),
    view: [-0.42, 1.38, -0.5, 0.5],
    n: 700,
    life: [3, 6],
    controls: [
      { key: "M", range: [0.6, 0.84, 0.01], label: T("Mach de vol", "Flight Mach"), fmt: (v) => num(Number(v), 2), change: () => findShocks() },
      {
        key: "a",
        options: [["0", "α 0°"], ["1.5", T("α 1,5°", "α 1.5°")], ["3", "α 3°"]],
        change: () => {
          foil = make();
          Mc = mcrit();
          findShocks();
        },
      },
    ],
    spawn: () => [-0.42 + Math.random() * 0.05, -0.5 + Math.random()],
    vel: (p) => {
      const r = machAt(p.x, p.y);
      if (!r) return [0, 0];
      const T1 = (1 + 0.2 * st.M * st.M) / (1 + 0.2 * r.ml * r.ml);
      let sp = (r.ml / st.M) * Math.sqrt(T1);
      const q = Math.hypot(r.v[0], r.v[1]) || 1;
      const a = shockAffect(p.x, p.y);
      if (a) sp *= lerp(nsRatio(a.s.m1) * 1.15, 1, smooth(0, 1, a.d));
      const m = sepMask(p.x, p.y);
      if (m > 0) sp *= 1 - 0.75 * m;
      p.ml = a ? Math.min(r.ml, 0.95) : r.ml;
      return [(r.v[0] / q) * sp * 0.35, (r.v[1] / q) * sp * 0.35];
    },
    inside: (x, y) => !foil.vel(x, y),
    tick(dt) {
      jitter += dt;
    },
    post: (p, dt) => {
      const m = sepMask(p.x, p.y);
      if (m > 0) {
        p.x += gauss() * 0.004 * m * Math.sqrt(dt * 60);
        p.y += gauss() * 0.006 * m * Math.sqrt(dt * 60);
      }
    },
    color: (p) => (p.ml > 1 ? mix(RGB.amber, [255, 236, 200], clamp((p.ml - 1) / 0.4, 0, 1)) : mix([60, 120, 190], RGB.mid, clamp((p.ml - st.M + 0.15) / 0.3, 0, 1))),
    bg(g, M) {
      M.field(
        g,
        (x, y) => {
          const r = machAt(x, y);
          if (!r) return null;
          if (r.ml >= 1) return [...RGB.amber, 0.22 + 0.4 * clamp((r.ml - 1) / 0.4, 0, 1)];
          return [...RGB.mid, clamp((r.ml - st.M) * 1.2, 0, 0.18)];
        },
        3,
      );
      g.fillStyle = "#4a5568";
      g.strokeStyle = "#a9b4c4";
      g.lineWidth = 1.2;
      g.beginPath();
      foil.outline.forEach((p, i) => g[i ? "lineTo" : "moveTo"](M.X(p[0]), M.Y(p[1])));
      g.closePath();
      g.fill();
      g.stroke();
    },
    front(g, M) {
      for (const s of shocks) {
        const w = s.sep ? 0.006 * Math.sin(jitter * 23) : 0;
        g.strokeStyle = "rgba(255,240,210,.95)";
        g.lineWidth = 2.2;
        g.beginPath();
        g.moveTo(M.X(s.x + w), M.Y(s.y));
        g.quadraticCurveTo(M.X(s.x + w + 0.005), M.Y(s.y + s.h * 0.6), M.X(s.x + w - 0.03), M.Y(s.y + s.h * 1.05));
        g.stroke();
        g.lineWidth = 1;
        g.fillStyle = "rgba(255,240,210,.95)";
        g.font = M.font(10);
        g.fillText(T("choc", "shock"), M.X(s.x + 0.015), M.Y(s.y + s.h * 1.05) + (s.h > 0 ? -4 : 12));
        if (s.sep) {
          g.fillStyle = "rgba(255,107,107,.95)";
          g.fillText(T("décollement · buffet", "separation · buffet"), M.X(s.x + 0.06), M.Y(s.y) + (s.h > 0 ? -10 : 18));
        }
      }
      // inset: drag coefficient against Mach (Lock's fourth-power law)
      const W0 = 140;
      const H0 = 78;
      const ox = M.w - W0 - 8;
      const oy = M.h - H0 - 8;
      g.fillStyle = "rgba(14,17,22,.85)";
      g.strokeStyle = "#323b4a";
      g.fillRect(ox, oy, W0, H0);
      g.strokeRect(ox + 0.5, oy + 0.5, W0, H0);
      const mx = (m) => ox + 8 + ((m - 0.6) / 0.33) * (W0 - 16);
      const cd = (m) => 0.008 + (m > Mc ? 20 * (m - Mc) ** 4 : 0);
      const my = (c) => oy + H0 - 14 - clamp((c - 0.006) / 0.05, 0, 1.08) * (H0 - 26);
      g.strokeStyle = "rgba(201,209,220,.6)";
      g.beginPath();
      for (let m = 0.6; m <= 0.93; m += 0.005) g[m === 0.6 ? "moveTo" : "lineTo"](mx(m), my(cd(m)));
      g.stroke();
      const mdd = Mc + 0.108;
      g.setLineDash([2, 3]);
      g.strokeStyle = "rgba(255,182,72,.6)";
      g.beginPath();
      g.moveTo(mx(Mc), oy + 12);
      g.lineTo(mx(Mc), oy + H0 - 14);
      g.moveTo(mx(mdd), oy + 12);
      g.lineTo(mx(mdd), oy + H0 - 14);
      g.stroke();
      g.setLineDash([]);
      g.fillStyle = css(RGB.amber);
      g.beginPath();
      g.arc(mx(st.M), my(cd(st.M)), 3.2, 0, TAU);
      g.fill();
      g.font = M.font(9);
      g.fillStyle = "rgba(201,209,220,.8)";
      g.fillText("CD", ox + 4, oy + 10);
      g.fillText("M", ox + W0 - 12, oy + H0 - 4);
      g.fillStyle = css(RGB.amber);
      g.fillText("Mcrit", mx(Mc) - 26, oy + H0 - 4);
      g.fillText("MDD", mx(mdd) + 2, oy + 20);
    },
    readout: () => {
      const s = shocks.find((k) => k.h > 0);
      return `M<sub>crit</sub> ${num(Mc, 3)} · M<sub>DD</sub> ≈ ${num(Mc + 0.108, 2)} · ${
        s ? `${T("M local max", "peak local M")} ${num(s.m1, 2)} · ` : T("écoulement partout subsonique · ", "subsonic everywhere · ")
      }ΔC<sub>D onde</sub> ≈ 20(M − M<sub>crit</sub>)⁴ = <b>${num(dCD() * 1e4)}</b> ${T("points", "counts")}`;
    },
  };
}

export const FIGS = { friction, form, interference, induced, wave };

// ======================================================================================
// Runtime: canvas, particles, trails, controls
// ======================================================================================
let live = [];
const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export function mountFlows(root) {
  for (const f of live) f.dispose();
  live = [];
  for (const el of root.querySelectorAll(".flow[data-flow]")) {
    const make = FIGS[el.dataset.flow];
    if (make) live.push(mountOne(el, make()));
  }
}

function mountOne(el, fig) {
  const [x0, x1, y0, y1] = fig.view;
  el.innerHTML = `<div class="flow-head"><b>${fig.title}</b><span><button type="button" class="flow-btn" data-a="play" title="${T("Pause / lecture", "Pause / play")}" aria-label="${T("Pause / lecture", "Pause / play")}"></button><button type="button" class="flow-btn" data-a="big" title="${T("Agrandir", "Enlarge")}" aria-label="${T("Agrandir", "Enlarge")}">${icon("expand")}</button></span></div>
<div class="flow-canvas" style="aspect-ratio:${((x1 - x0) / (y1 - y0)).toFixed(3)};--ar:${((x1 - x0) / (y1 - y0)).toFixed(3)}"><canvas></canvas></div>
<div class="flow-ctl">${fig.controls
    .map((c) =>
      c.range
        ? `<label class="flow-sl">${c.label} <input type="range" data-k="${c.key}" min="${c.range[0]}" max="${c.range[1]}" step="${c.range[2]}" value="${fig.st[c.key]}"><output>${c.fmt(fig.st[c.key])}</output></label>`
        : `<span class="flow-chips">${c.options.map(([v, l]) => `<button type="button" class="chip" data-k="${c.key}" data-v="${v}" aria-pressed="${fig.st[c.key] === v}">${l}</button>`).join("")}</span>`,
    )
    .join("")}</div>
<div class="flow-read"></div>
<p class="flow-cap">${fig.caption}</p>`;
  const wrap = el.querySelector(".flow-canvas");
  const cv = el.querySelector("canvas");
  const g = cv.getContext("2d");
  const bg = document.createElement("canvas");
  const tr = document.createElement("canvas");
  const read = el.querySelector(".flow-read");
  const M = { w: 0, h: 0, k: 1, dpr: 1 };
  M.X = (x) => (x - x0) * M.k;
  M.Y = (y) => (y1 - y) * M.k;
  M.font = (px) => `${px}px system-ui, -apple-system, Segoe UI, sans-serif`;
  M.arrowPx = (c, ax, ay, bx, by, col, w = 1.5) => {
    const a = Math.atan2(by - ay, bx - ax);
    const L = Math.hypot(bx - ax, by - ay);
    if (L < 1) return;
    c.strokeStyle = css(col);
    c.fillStyle = css(col);
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(ax, ay);
    c.lineTo(bx - Math.cos(a) * 4, by - Math.sin(a) * 4);
    c.stroke();
    c.beginPath();
    c.moveTo(bx, by);
    c.lineTo(bx - Math.cos(a - 0.45) * 7, by - Math.sin(a - 0.45) * 7);
    c.lineTo(bx - Math.cos(a + 0.45) * 7, by - Math.sin(a + 0.45) * 7);
    c.fill();
    c.lineWidth = 1;
  };
  M.arrow = (c, ax, ay, bx, by, col, w) => M.arrowPx(c, M.X(ax), M.Y(ay), M.X(bx), M.Y(by), col, w);
  // scalar field painted on a coarse grid, smoothed by the browser when scaled up
  M.field = (c, fn, cell = 4) => {
    const nx = Math.ceil(M.w / cell);
    const ny = Math.ceil(M.h / cell);
    const im = new ImageData(nx, ny);
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const x = x0 + ((i + 0.5) * cell) / M.k;
        const y = y1 - ((j + 0.5) * cell) / M.k;
        const r = fn(x, y);
        if (!r) continue;
        const o = (j * nx + i) * 4;
        im.data[o] = r[0];
        im.data[o + 1] = r[1];
        im.data[o + 2] = r[2];
        im.data[o + 3] = Math.round(clamp(r[3], 0, 1) * 255);
      }
    const tmp = document.createElement("canvas");
    tmp.width = nx;
    tmp.height = ny;
    tmp.getContext("2d").putImageData(im, 0, 0);
    c.imageSmoothingEnabled = true;
    c.drawImage(tmp, 0, 0, nx * cell, ny * cell);
  };

  const parts = [];
  // initial fill: anywhere in the view; afterwards: from the figure's inlet
  const newP = (p, initial) => {
    let x;
    let y;
    if (initial) {
      do {
        x = x0 + Math.random() * (x1 - x0);
        y = y0 + Math.random() * (y1 - y0);
      } while (fig.inside(x, y));
    } else [x, y] = fig.spawn();
    p.x = x;
    p.y = y;
    p.dx = 0;
    p.dy = 0;
    p.px = null;
    p.age = 0;
    p.life = fig.life[0] + Math.random() * (fig.life[1] - fig.life[0]);
    p.f = 0;
    return p;
  };
  for (let i = 0; i < fig.n; i++) parts.push(newP({}, true));

  const drawBg = () => {
    const c = bg.getContext("2d");
    c.setTransform(M.dpr, 0, 0, M.dpr, 0, 0);
    c.clearRect(0, 0, M.w, M.h);
    c.fillStyle = "#0b0f15";
    c.fillRect(0, 0, M.w, M.h);
    fig.bg(c, M);
  };
  const resize = () => {
    const w = wrap.clientWidth;
    if (!w) return;
    M.dpr = Math.min(2, window.devicePixelRatio || 1);
    M.w = w;
    M.h = w / ((x1 - x0) / (y1 - y0));
    M.k = w / (x1 - x0);
    for (const c of [cv, bg, tr]) {
      c.width = Math.round(M.w * M.dpr);
      c.height = Math.round(M.h * M.dpr);
    }
    for (const p of parts) p.px = null;
    drawBg();
  };

  const tc = tr.getContext("2d");
  let t = 0;
  const step = (dt) => {
    fig.tick?.(dt);
    const sp = fig.speed ?? 1;
    for (const p of parts) {
      p.age += dt;
      const h = dt * sp;
      const v1 = fig.vel(p, t);
      const mid = { ...p, x: p.x + v1[0] * h * 0.5, y: p.y + v1[1] * h * 0.5 };
      const v2 = fig.vel(mid, t);
      p.x += v2[0] * h;
      p.y += v2[1] * h;
      p.v = v2;
      fig.post?.(p, dt, t);
      if (p.age > p.life || p.x > x1 + 0.05 || p.x < x0 - 0.3 || p.y > y1 + 0.3 || p.y < y0 - 0.3 || fig.inside(p.x, p.y)) newP(p, false);
    }
    t += dt;
  };
  const drawTrails = () => {
    tc.setTransform(M.dpr, 0, 0, M.dpr, 0, 0);
    tc.globalCompositeOperation = "destination-out";
    tc.fillStyle = "rgba(0,0,0,0.075)";
    tc.fillRect(0, 0, M.w, M.h);
    tc.globalCompositeOperation = "source-over";
    tc.lineWidth = 1.3;
    tc.lineCap = "round";
    const groups = new Map();
    for (const p of parts) {
      const sx = M.X(p.x + (p.dx || 0));
      const sy = M.Y(p.y + (p.dy || 0));
      if (p.px && p.age > 0 && Math.hypot(sx - p.px[0], sy - p.px[1]) < 40) {
        const c = fig.color(p, p.v ?? [1, 0]);
        const key = c.map((v) => Math.round(v / (256 / BUCKETS))).join(",");
        let gr = groups.get(key);
        if (!gr) groups.set(key, (gr = { c, s: [] }));
        gr.s.push(p.px[0], p.px[1], sx, sy);
      }
      p.px = [sx, sy];
    }
    for (const { c, s } of groups.values()) {
      tc.strokeStyle = css(c, 0.9);
      tc.beginPath();
      for (let i = 0; i < s.length; i += 4) {
        tc.moveTo(s[i], s[i + 1]);
        tc.lineTo(s[i + 2], s[i + 3]);
      }
      tc.stroke();
    }
  };
  const compose = () => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(bg, 0, 0);
    g.drawImage(tr, 0, 0);
    g.setTransform(M.dpr, 0, 0, M.dpr, 0, 0);
    fig.front?.(g, M, t);
  };
  const updRead = () => (read.innerHTML = fig.readout());

  let playing = !reduced;
  let visible = false;
  let raf = 0;
  let last = 0;
  const frame = (now) => {
    raf = 0;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    step(dt);
    drawTrails();
    compose();
    loop();
  };
  const loop = () => {
    if (!raf && playing && visible && !document.hidden) raf = requestAnimationFrame(frame);
    if (!playing || !visible) last = 0;
  };
  const prewarm = (n) => {
    for (let i = 0; i < n; i++) {
      step(1 / 60);
      drawTrails();
    }
    compose();
  };

  resize();
  updRead();
  prewarm(reduced ? 240 : 40);
  const ro = new ResizeObserver(() => {
    const w = Math.round(wrap.clientWidth);
    if (w && Math.abs(w - M.w) > 1) {
      resize();
      prewarm(30);
    }
  });
  ro.observe(wrap);
  const io = new IntersectionObserver((es) => {
    visible = es[es.length - 1].isIntersecting;
    loop();
  });
  io.observe(el);
  const onVis = () => loop();
  document.addEventListener("visibilitychange", onVis);
  const playBtn = el.querySelector('[data-a="play"]');
  const setPlayLabel = () => {
    playBtn.innerHTML = icon(playing ? "pause" : "play");
    playBtn.setAttribute("aria-pressed", String(!playing));
  };
  setPlayLabel();

  const onKey = (e) => {
    if (e.key === "Escape" && el.classList.contains("flow-big")) toggleBig();
  };
  const toggleBig = () => {
    el.classList.toggle("flow-big");
    document.body.classList.toggle("flow-open", el.classList.contains("flow-big"));
  };
  el.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.a === "play") {
      playing = !playing;
      setPlayLabel();
      loop();
      return;
    }
    if (b.dataset.a === "big") return toggleBig();
    const k = b.dataset.k;
    if (!k) return;
    fig.st[k] = b.dataset.v;
    for (const o of el.querySelectorAll(`[data-k="${k}"]`)) o.setAttribute("aria-pressed", o.dataset.v === b.dataset.v);
    fig.controls.find((c) => c.key === k)?.change?.();
    for (const p of parts) newP(p, true);
    tc.clearRect(0, 0, tr.width, tr.height);
    drawBg();
    updRead();
    prewarm(40);
  });
  el.addEventListener("input", (e) => {
    const i = e.target.closest("input[data-k]");
    if (!i) return;
    const c = fig.controls.find((x) => x.key === i.dataset.k);
    fig.st[c.key] = c.range[2] < 1 ? Number(i.value) : Number(i.value);
    i.nextElementSibling.textContent = c.fmt(fig.st[c.key]);
    c.change?.();
    drawBg();
    updRead();
    if (!playing) prewarm(20);
  });
  document.addEventListener("keydown", onKey);
  return {
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("flow-open");
    },
  };
}
