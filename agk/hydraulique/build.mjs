// Banc hydraulique AGK : construit la page hydraulique.html (figure isométrique + cours).
// Usage : ANATOMY=/chemin/vers/anatomy node build.mjs [--light] [--audit]
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const KIT = process.env.ANATOMY ?? "/tmp/claude-0/s/486240741228/scratchpad/anatomy";
const k = await import(pathToFileURL(join(KIT, "kit/iso-kit.mjs")).href);
const G = await import(pathToFileURL(join(KIT, "kit/lathe.mjs")).href);
const { tubePieces, tubeSvg, crossingsOf } = await import(pathToFileURL(join(KIT, "kit/tube.mjs")).href);
const A = await import(pathToFileURL(join(KIT, "kit/audit.mjs")).href);
const { kitScript } = await import(pathToFileURL(join(KIT, "scripts/inline-kit.mjs")).href);

const THEME = process.argv.includes("--light") ? "light" : "dark";
const DEG = Math.PI / 180;
const W = 900;
const H = 560;

// ---------------------------------------------------------------- monde
const PLATE = { x: -216, y: -92, w: 444, d: 174, r: 10 };
const PLATE_H = 12;
const FOOT_H = 6;

const RES = [-125, -45]; // réservoir
const RES_R = 24;
const RES_TOP = 74;
const PUMP_Y = 40; // axe groupe moto-pompe
const PUMP_Z = 22;
const FIL = [-72, 40]; // filtre HP
const FIL_HEAD = { x: -86, y: 26, w: 28, d: 28, r: 2 };
const FIL_TOP = 32;
const MAN = { x: -30, y: 14, w: 56, d: 44, r: 3 }; // bloc hydraulique
const MAN_TOP = 40;
const ACC = [-40, -55]; // accumulateur
const ACC_PED = { x: -60, y: -75, w: 40, d: 40, r: 3 };
const ACC_PED_H = 14;
const ACC_R = 15;
const ACT_Y = -40; // vérin
const ACT_Z = 16;
const GLAND = 124;
const ROD_TIP = 140;
const STROKE = 44;
const ROD_R = 4;
const CAR = { x: 144, y: -56, w: 22, d: 32, r: 2 };
const STOP_X = 212;
const GAUGE = [-10, 45];
const GAUGE_R = 11;
const GAUGE_Z = 49; // haut du boîtier
const SEL = { x: -6, y: 19, w: 28, d: 13, r: 2 };
const SEL_TOP = 50;
const PIVOT = [8, 25.5, SEL_TOP + 1.6 + 3];
const LEVER = 22;
const RELIEF = [-21, 24];

const P = k.fitProjection(
  [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [RES[0], RES[1], RES_TOP + 16], [ACC[0], ACC[1], 104], [PIVOT[0], PIVOT[1], PIVOT[2] + LEVER + 4]],
  W,
  H,
  { pad: 30, azimuth: 40, elevation: 30 },
);
const V = G.viewOf(P);
const KS = G.scaleOf(P);
const at = (point) => k.iso(point, P);
const S = (paths, style) => k.solidSvg(paths, style);
const Ln = (d, style) => k.lineSvg(d, style);
const Dots = (points, style) => k.dotsSvg(points, style);
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Z = [0, 0, 1];

// ---------------------------------------------------------------- enregistreur
const PIECES = { rig: [0, 0, 0], stroke: [STROKE, 0, 0] };
const STAGGER = ["stroke", "rig"];
const SPRING = { stagger: 0.035, stiffness: 64, damping: 14.2, substeps: 4 };
const R = A.recorder(P, { order: STAGGER, spring: SPRING });
const { nameFor } = R;
const record = R.solid;

function put(piece, ref, svg, { bias = 0, shapes = [], name, route, chunk } = {}) {
  return R.put({ piece, ride: piece, at: ref, bias, svg, move: PIECES[piece], shapes, name: name ?? nameFor(`${piece}.item`), route, chunk });
}
function tubeItems(piece, route, r, { name, tone = "hi", bias = 0, maxLength = 16, spacing, owner, touch, gaps = [], caps = true, rims, limp = false } = {}) {
  const id = nameFor(name ?? `${piece}.tube`);
  R.route(id, route, r, { owner: owner ?? id, touch, gaps, rims, piece, move: PIECES[piece], ride: piece, limp });
  tubePieces(route, r, P, { maxLength, spacing, gaps, caps }).forEach((part, index) =>
    put(piece, part.mid, tubeSvg(part, { tone }), { bias, name: `${id}:${index}`, route: id, chunk: index, shapes: [A.tube(part.points, part.radii)] }),
  );
  return id;
}
function cyl(piece, cx, cy, r, z, h, style = {}, { name, extra = "", inner = "", bias = 0, steps, bevel = 0, owner, ground = false, meta = {} } = {}) {
  const id = nameFor(name ?? `${piece}.cyl`);
  const paths = k.cylinder(cx, cy, r, z, h, P, steps ?? G.stepsFor(r, 20, 96, KS), bevel);
  return put(piece, [cx, cy, z + h / 2], S(paths, { tone: "hi", ...style, inner }) + extra, { bias, name: id, shapes: [record(A.cylinder(cx, cy, r, z, h, { name: id, owner, ground, ...meta }))] });
}
function box(piece, plan, z, h, style = {}, { name, extra = "", inner = "", bias = 0, steps = 3, bevel = 0.5, owner, ground = false } = {}) {
  const id = nameFor(name ?? `${piece}.box`);
  return put(piece, [plan.x + plan.w / 2, plan.y + plan.d / 2, z + h / 2], S(k.slabOf(plan, z, h, P, steps, bevel), { tone: "hi", ...style, inner }) + extra, {
    bias,
    name: id,
    shapes: [record(A.slab(plan, z, h, { name: id, owner, ground }, steps))],
  });
}
function turned(piece, F, profile, style = {}, { name, extra = "", inner = "", bias = 0, owner, smooth, steps, bevel = 0, at: ref } = {}) {
  const id = nameFor(name ?? `${piece}.turned`);
  const paths = G.solidOf(profile, F, P, { bevel, ...(smooth !== undefined ? { smooth } : {}), ...(steps ? { steps } : {}) });
  const mid = (profile[0][0] + profile[profile.length - 1][0]) / 2;
  const curve = profile.some((p) => p[2]) && !(smooth && smooth.slope) ? profile : undefined;
  return put(piece, ref ?? G.add3(F.o, G.mul3(F.a, mid)), S(paths, { tone: "hi", ...style, inner }) + extra, {
    bias,
    name: id,
    shapes: [record(A.solid(F, profile, { name: id, owner, curve, ...(smooth && smooth.radius ? { radius: smooth.radius } : {}) }))],
  });
}
function discAt(piece, F, s0, s1, r, style = {}, options = {}) {
  return turned(piece, F, [
    [s0, r],
    [s1, r],
  ], style, options);
}
function ballAt(piece, centre, r, style = {}, { name, owner, bias = 0 } = {}) {
  const id = nameFor(name ?? `${piece}.ball`);
  return put(piece, centre, S(G.sphereOf(centre, r, P, { steps: G.stepsFor(r, 24) }), { tone: "hi", ...style }), { bias, name: id, shapes: [record(A.ball(centre, r, { name: id, owner }))] });
}
// Bossage sur un corps courbe : embase en selle qui épouse la surface de l'hôte.
function bossOn(piece, centre, outward, hostR, r, length, { name, owner, face = true, host, also = [] } = {}) {
  const hosts = [host].flat();
  const inside = (p) => hosts.some((shape) => A.sdf(shape, p) < 0);
  const axis = G.unit3(outward);
  const base = G.add3(centre, G.mul3(axis, hostR - 2.5 * r));
  const F = G.frameAlong(base, axis);
  const h = 2.5 * r + length;
  const start = (angle) => {
    let lo = 0;
    let hi = h;
    if (!inside(G.pointOf(F, lo, r, angle))) return 0;
    for (let step = 0; step < 40; step++) {
      const mid = (lo + hi) / 2;
      if (inside(G.pointOf(F, mid, r, angle))) lo = mid;
      else hi = mid;
    }
    return hi;
  };
  const low = Math.min(...Array.from({ length: 48 }, (_, index) => start((index / 48) * Math.PI * 2)));
  const id = nameFor(name ?? `${piece}.boss`);
  const ring = face && G.dot3(axis, V) > 0.15 ? Ln(G.circleOf(F, h, r * 0.62, P, 20), { tone: "faint" }) : "";
  put(piece, G.add3(base, G.mul3(axis, (low + h) / 2)), S(G.saddleOf(F, r, start, h, P), { tone: "hi" }) + ring, {
    bias: 0.1,
    name: id,
    shapes: [record(A.disc(F, low - 0.05, h, r, { name: id, owner, seated: true, cut: [...hosts, ...also] }))],
  });
  return G.add3(base, G.mul3(axis, h));
}
function flangeAt(piece, centre, axis, r, thick, { bolts = 6, tone = "hi", name, owner, bias = 0 } = {}) {
  const F = G.frameAlong(centre, axis);
  const id = nameFor(name ?? `${piece}.flange`);
  const faces = [];
  const towards = G.dot3(F.a, V) > 0 ? thick / 2 : -thick / 2;
  if (Math.abs(G.dot3(F.a, V)) > 0.12 && bolts) faces.push(Dots(G.dotsOf(F, towards, r * 0.72, bolts, P, { all: true }), { size: 0.4, tone: "mid" }));
  put(piece, centre, S(G.disc(-thick / 2, thick / 2, r, F, P), { tone }) + faces.join(""), { bias, name: id, shapes: [record(A.disc(F, -thick / 2, thick / 2, r, { name: id, owner }))] });
}

// Raccord coudé moulé (té bouché) : un bloc où le coude se fait, posé sur un poteau.
function elbowBlock(piece, centre, half, { name, post = true } = {}) {
  const plan = { x: centre[0] - half, y: centre[1] - half, w: half * 2, d: half * 2, r: 1 };
  const z0 = post ? centre[2] - half : 0;
  box(piece, plan, z0, centre[2] + half - z0, { tone: "mid" }, {
    name,
    steps: 2,
    bevel: 0.4,
    extra: Dots([at([plan.x + 1.6, plan.y + 1.6, centre[2] + half]), at([plan.x + plan.w - 1.6, plan.y + plan.d - 1.6, centre[2] + half])], { size: 0.4 }),
  });
  if (post && centre[2] - half > 4) {
    cyl(piece, centre[0], centre[1], 1.5, 3, centre[2] - half - 3, { tone: "mid" }, { name: `${name}-post` });
    cyl(piece, centre[0], centre[1], 3.4, 0, 3, { tone: "mid" }, { name: `${name}-foot`, bevel: 0.3 });
  }
}
const LINES = [];
function pipe(piece, control, r, { tone = "hi", name, valve = null, clamps = [], flangeR = 1.5, bend = 2.6 } = {}) {
  const line = control.length > 2 ? G.fillet(control, Math.max(r * bend, 4), 12, { P, tube: r }) : control.map((p) => [...p]);
  const total = G.pathLength(line);
  const thick = Math.max(1.2, r * 0.55);
  const collars = [];
  [
    [0, -1],
    [total, 1],
  ].forEach(([along, sign]) => {
    const tangent = G.tangentAlong(line, along);
    collars.push({ kind: "flange", centre: G.add3(G.pointAlong(line, along), G.mul3(tangent, (-sign * thick) / 2)), tangent, radius: r * flangeR, thick, gap: sign < 0 ? [0, thick] : [total - thick, total] });
  });
  for (const clamp of clamps) {
    const along = clamp.at;
    collars.push({ kind: "band", centre: G.pointAlong(line, along), tangent: G.tangentAlong(line, along), radius: r * 1.32, thick: 1.8, gap: [along - 0.9, along + 0.9], post: clamp.post });
  }
  const gaps = collars.map(({ gap }) => gap);
  let valveAt = null;
  if (valve) {
    valveAt = valve * total;
    gaps.push([valveAt - r * 2.4, valveAt + r * 2.4]);
  }
  const id = tubeItems(piece, line, r, { name: name ?? `${piece}.pipe`, tone, gaps, rims: [r * flangeR, r * flangeR] });
  for (const { kind, centre, tangent, radius, thick: t, post } of collars) {
    flangeAt(piece, centre, tangent, radius, t, { bolts: kind === "flange" ? 6 : 0, tone: kind === "flange" ? tone : "mid", name: `${id}.${kind}`, owner: id });
    if (post) {
      // poteau de bride : du plateau jusqu'au collier, bord posé sur la surface du collier
      const top = centre[2] - Math.sqrt(radius * radius - 1.3 * 1.3);
      cyl(piece, centre[0], centre[1], 1.3, 3, top - 3, { tone: "mid" }, { name: `${id}.post`, owner: id });
      cyl(piece, centre[0], centre[1], 3.2, 0, 3, { tone: "mid" }, { name: `${id}.post-foot`, owner: id, bevel: 0.3, extra: Dots([at([centre[0], centre[1], 3])], { size: 0.4 }) });
    }
  }
  line.owner = id;
  line.valveAt = valveAt;
  LINES.push({ id, line, r });
  return line;
}
// Clapet anti-retour en ligne : corps bombé avec écrous des deux côtés.
function checkValve(piece, line, r) {
  const along = line.valveAt;
  const centre = G.pointAlong(line, along);
  const F = G.frameAlong(centre, G.tangentAlong(line, along));
  const crown = r * 2.0;
  const base = r * 1.45;
  const half = r * 1.7;
  const bulge = (x) => base + (crown - base) * Math.sqrt(Math.max(0, 1 - (x / half) ** 2));
  const slope = (x) => {
    if (Math.abs(x) >= half - 1e-9) return 0;
    const t = Math.max(-0.995, Math.min(0.995, x / half));
    return (-(crown - base) * t) / (half * Math.sqrt(1 - t * t));
  };
  const meridian = [
    [-r * 2.4, 0],
    [-r * 2.4, base],
    ...Array.from({ length: 17 }, (_, index) => {
      const x = half * Math.sin(((index - 8) / 8) * (Math.PI / 2));
      return [x, bulge(x), index && index < 16 ? 1 : 0];
    }),
    [r * 2.4, base],
    [r * 2.4, 0],
  ];
  const id = nameFor(`${line.owner}.valve`);
  const bolts = Dots([...G.dotsOf(F, -r * 2.4, r * 1.15, 6, P, { all: true }), ...G.dotsOf(F, r * 2.4, r * 1.15, 6, P, { all: true })].filter((_, index) => index % 2 === 0), { size: 0.4, tone: "mid" });
  put(piece, centre, S(G.lathe(meridian, F, P, { steps: 40, smooth: { slope, rows: 3 } }), { tone: "hi" }) + bolts, {
    bias: 0.1,
    name: id,
    shapes: [record(A.body(F, meridian, { name: id, owner: line.owner }))],
  });
}

// ---------------------------------------------------------------- plateau (fond statique)
const back = [];
back.push(`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`);
const FEET = [...k.corners(PLATE, 24), [PLATE.x + PLATE.w / 2, PLATE.y + 24], [PLATE.x + PLATE.w / 2, PLATE.y + PLATE.d - 24]].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
for (const [x, y] of FEET) {
  back.push(S(k.cylinder(x, y, 8, -PLATE_H - FOOT_H, 1.8, P, 32), { tone: "lo" }));
  back.push(S(k.cylinder(x, y, 6, -PLATE_H - FOOT_H + 1.8, FOOT_H - 1.8, P, 32), { tone: "mid" }));
}
back.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid", inner: Ln(k.sideSeam(PLATE, -PLATE_H + 4, P, 8), { tone: "faint" }) }));
record(A.slab(PLATE, -PLATE_H, PLATE_H, { name: "stand.plate", ground: true }));
back.push(Ln(k.planOutline(k.insetPlan(PLATE, 6), 0, P), { tone: "lo" }));
const SCREWS = k.corners(PLATE, 12);
back.push(Ln(SCREWS.map(([x, y]) => k.ring(x, y, 2.6, 0, P, 18)).join(""), { tone: "lo" }));
back.push(Dots(SCREWS.map(([x, y]) => at([x, y, 0])), { size: 0.55 }));
// règle graduée en façade
const STRIP = { x: -150, y: PLATE.y + PLATE.d - 13, w: 300, d: 7, r: 1 };
back.push(S(k.slabOf(STRIP, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
const ticks = k.topTicks(STRIP.x + 4, STRIP.x + STRIP.w - 4, 4, 5, STRIP.y + 0.6, 0.6, [2, 3.8], P);
back.push(Ln(ticks.minor, { tone: "lo" }), Ln(ticks.major, { tone: "mid" }));
back.push(Dots([at([STRIP.x + 2, STRIP.y + 3.5, 0.6]), at([STRIP.x + STRIP.w - 2, STRIP.y + 3.5, 0.6])], { size: 0.45 }));
// plaque signalétique
const LABEL = { x: 170, y: PLATE.y + PLATE.d - 26, w: 40, d: 16, r: 1.2 };
back.push(S(k.slabOf(LABEL, 0, 0.8, P, 3), { tone: "lo", crease: "none" }));
back.push(Ln(k.planOutline(k.insetPlan(LABEL, 1.6), 0.8, P, 3), { tone: "faint" }));
[
  [6, 30],
  [9.5, 22],
  [13, 26],
].forEach(([y, len]) => back.push(Ln(k.lineOnTop([LABEL.x + 5, LABEL.y + y - 2], [LABEL.x + 5 + len, LABEL.y + y - 2], 0.8, P), { tone: "lo", free: true })));
back.push(Dots([at([LABEL.x + 2.4, LABEL.y + 2.4, 0.8]), at([LABEL.x + LABEL.w - 2.4, LABEL.y + LABEL.d - 2.4, 0.8])], { size: 0.4 }));
// rails de la charge (fixes)
for (const y of [CAR.y + 3, CAR.y + CAR.d - 7]) {
  const rail = { x: 128, y, w: STOP_X + 8 - 128, d: 4, r: 1 };
  back.push(S(k.slabOf(rail, 0, 3, P, 3, 0.4), { tone: "mid" }));
  record(A.slab(rail, 0, 3, { name: `stand.rail${y}` }, 3));
  back.push(Dots([rail.x + 4, rail.x + rail.w / 2, rail.x + rail.w - 4].map((x) => at([x, y + 2, 3])), { size: 0.4 }));
}

// ---------------------------------------------------------------- réservoir
const RES_F = G.frameOf([RES[0], RES[1], 0], Z, X, Y);
cyl("rig", RES[0], RES[1], RES_R + 3, 0, 4, { tone: "mid" }, { name: "res.foot", bevel: 0.5, extra: Dots(G.dotsOf(RES_F, 4, RES_R + 1.6, 12, P, { all: true }), { size: 0.4 }) });
const RES_BODY = cyl("rig", RES[0], RES[1], RES_R, 4, RES_TOP - 4, { tone: "hi" }, { name: "res.body", inner: Ln(k.sideArc(RES[0], RES[1], RES_R, 18, P, 48) + k.sideArc(RES[0], RES[1], RES_R, 60, P, 48), { tone: "faint" }) });
cyl("rig", RES[0], RES[1], RES_R + 2.2, RES_TOP, 4, { tone: "mid" }, { name: "res.lid", bevel: 0.6, extra: Dots(G.dotsOf(RES_F, RES_TOP + 4, RES_R + 0.6, 12, P, { all: true }), { size: 0.42 }) });
// bouchon de remplissage
cyl("rig", RES[0] - 4, RES[1] - 4, 6, RES_TOP + 4, 4, { tone: "mid" }, { name: "res.neck" });
cyl("rig", RES[0] - 4, RES[1] - 4, 8, RES_TOP + 8, 5, { tone: "hi" }, { name: "res.cap", bevel: 0.4, extra: Ln(k.knurl(RES[0] - 4, RES[1] - 4, 8, RES_TOP + 8, RES_TOP + 13, 30, P), { tone: "lo" }) + Ln(k.lineOnTop([RES[0] - 9, RES[1] - 4], [RES[0] + 1, RES[1] - 4], RES_TOP + 13, P), { tone: "mid" }) });
// clapet de pressurisation (air) et soupape
cyl("rig", RES[0] + 12, RES[1] + 6, 3.4, RES_TOP + 4, 6, { tone: "mid" }, { name: "res.vent" });
cyl("rig", RES[0] + 12, RES[1] + 6, 4.4, RES_TOP + 10, 3, { tone: "hi" }, { name: "res.vent-cap", extra: Ln(k.knurl(RES[0] + 12, RES[1] + 6, 4.4, RES_TOP + 10, RES_TOP + 13, 16, P), { tone: "lo" }) });
// voyant de niveau
const GLASS_ANG = 40 * DEG;
const radial = [Math.cos(GLASS_ANG), Math.sin(GLASS_ANG), 0];
const GLASS = [RES[0] + radial[0] * (RES_R + 7.5), RES[1] + radial[1] * (RES_R + 7.5)];
const GLASS_Z = [13, 66];
for (const [z0, name] of [
  [8, "res.glass-low"],
  [GLASS_Z[1], "res.glass-high"],
]) {
  const block = cyl("rig", GLASS[0], GLASS[1], 4.6, z0, 5, { tone: "mid" }, { name, bevel: 0.4 }).shapes[0];
  bossOn("rig", [RES[0], RES[1], z0 + 2.5], radial, RES_R, 2.2, 7.5 - Math.sqrt(4.6 ** 2 - 2.2 ** 2) + 0.3, { name: `${name}-boss`, face: false, host: RES_BODY.shapes[0], also: [block] });
}
cyl("rig", GLASS[0], GLASS[1], 3, GLASS_Z[0], GLASS_Z[1] - GLASS_Z[0], { tone: "lo" }, { name: "res.glass" });
const FLUID_R = 2.3;
const fluidSvg = (level) => S(k.cylinder(GLASS[0], GLASS[1], FLUID_R, GLASS_Z[0], Math.max(0.6, (GLASS_Z[1] - GLASS_Z[0]) * level), P, 20), { tone: "hi" });
put("rig", [GLASS[0], GLASS[1], 40], `<g data-part="fluid">${fluidSvg(0.87)}</g>` + Ln([20, 54].map((z) => k.sideArc(GLASS[0], GLASS[1], 3, z, P, 16)).join(""), { tone: "mid" }) + Ln(k.rise([GLASS[0] + 2.2 * V[0], GLASS[1] + 2.2 * V[1]], GLASS_Z[0], GLASS_Z[1], P), { tone: "faint" }), {
  bias: 0.2,
  name: "res.fluid",
  shapes: [A.cylinder(GLASS[0], GLASS[1], 3, GLASS_Z[0], 46)],
});

// ---------------------------------------------------------------- groupe moto-pompe
const SKID = { x: -206, y: 22, w: 108, d: 36, r: 2 };
box("rig", SKID, 0, 4, { tone: "mid" }, { name: "pump.skid", extra: Dots(k.corners(SKID, 4).map(([x, y]) => at([x, y, 4])), { size: 0.45 }) });
const PF = G.frameOf([0, PUMP_Y, PUMP_Z], X, Y, Z);
const motorS = [-196, -156];
// berceaux
for (const x of [-188, -166]) box("rig", { x: x - 4, y: PUMP_Y - 10, w: 8, d: 20, r: 1 }, 4, PUMP_Z - 16 - 4, { tone: "mid" }, { name: "pump.cradle" });
box("rig", { x: -132, y: PUMP_Y - 8, w: 14, d: 16, r: 1 }, 4, PUMP_Z - 13 - 4, { tone: "mid" }, { name: "pump.cradle" });
turned("rig", PF, [
  [-204, 10],
  [-202, 13.5],
  [-196, 13.5],
], { tone: "mid" }, { name: "motor.fan", extra: Ln(G.circleOf(PF, -204, 6, P, 24), { tone: "faint" }) });
const ribs = G.ribsOf(PF, motorS[0], motorS[1], 16, 34, P, { fade: [0.1, 0.55], seams: true });
turned("rig", PF, [
  [motorS[0], 16],
  [motorS[1], 16],
], { tone: "hi" }, { name: "motor.body", inner: k.fadedSvg(ribs, { tone: "lo" }) });
turned("rig", PF, [
  [-156, 17.4],
  [-152, 17.4],
], { tone: "mid" }, { name: "motor.flange", extra: Dots(G.dotsOf(PF, -152, 15.4, 8, P, { all: true, phase: Math.PI / 8 }), { size: 0.42 }) });
turned("rig", PF, [
  [-152, 11],
  [-141, 11],
], { tone: "mid" }, { name: "pump.lantern", inner: Ln(G.arcOf(PF, -146.5, 11, P), { tone: "faint" }) });
turned("rig", PF, [
  [-141, 14.6],
  [-138, 14.6],
], { tone: "hi" }, { name: "pump.flange", extra: Dots(G.dotsOf(PF, -138, 13, 6, P, { all: true }), { size: 0.4 }) });
const PUMP_BODY = turned("rig", PF, [
  [-138, 13],
  [-112, 13],
], { tone: "hi" }, { name: "pump.body", inner: Ln(G.arcOf(PF, -125, 13, P) + G.arcOf(PF, -118, 13, P), { tone: "faint" }) });
turned("rig", PF, [
  [-112, 11.4],
  [-109, 11.4],
], { tone: "mid" }, { name: "pump.cap", extra: Dots(G.dotsOf(PF, -109, 9.6, 6, P, { all: true, phase: 0.3 }), { size: 0.4 }) });
turned("rig", PF, [
  [-109.2, 5],
  [-104, 5],
], { tone: "hi" }, { name: "pump.outlet", extra: Ln(G.circleOf(PF, -104, 3.1, P, 20), { tone: "faint" }) });
// boîte à bornes + voyant marche
const TB = { x: -186, y: PUMP_Y - 8, w: 18, d: 16, r: 1.5 };
box("rig", TB, PUMP_Z + 16, 9, { tone: "mid" }, {
  name: "motor.terminal",
  extra: Ln(k.planOutline(k.insetPlan(TB, 1.4), PUMP_Z + 25, P, 2), { tone: "faint" }) + Dots([at([TB.x + 2.2, TB.y + 2.2, PUMP_Z + 25]), at([TB.x + TB.w - 2.2, TB.y + TB.d - 2.2, PUMP_Z + 25])], { size: 0.4 }),
});
cyl("rig", TB.x + TB.w - 5, TB.y + 5, 2.2, PUMP_Z + 25, 1.6, { tone: "hi" }, { name: "motor.lamp", extra: `<g data-part="lamp">${Dots([at([TB.x + TB.w - 5, TB.y + 5, PUMP_Z + 26.6])], { size: 1.1, tone: "lit" })}</g>` });
// bossage d'aspiration (côté -y)
const PUMP_IN = bossOn("rig", [-125, PUMP_Y, PUMP_Z], [0, -1, 0], 13, 5, 4, { name: "pump.inlet", host: PUMP_BODY.shapes[0] });
// sortie d'aspiration du réservoir (côté +y)
const RES_OUT = bossOn("rig", [RES[0], RES[1], PUMP_Z], [0, 1, 0], RES_R, 5, 4, { name: "res.outlet", host: RES_BODY.shapes[0] });
// retour au réservoir (côté +x)
const RES_RET = bossOn("rig", [RES[0], RES[1], 34], [1, 0, 0], RES_R, 4.6, 4, { name: "res.return", host: RES_BODY.shapes[0] });

// ---------------------------------------------------------------- filtre HP
box("rig", FIL_HEAD, 0, FIL_TOP, { tone: "mid" }, {
  name: "filter.head",
  bevel: 0.6,
  inner: Ln(k.sideSeam(FIL_HEAD, 6, P, 3), { tone: "faint" }),
  extra: Dots(k.corners(FIL_HEAD, 3.4).filter((_, i) => i !== 3).map(([x, y]) => at([x, y, FIL_TOP])), { size: 0.45 }),
});
cyl("rig", FIL[0], FIL[1], 11.2, FIL_TOP, 4, { tone: "mid" }, { name: "filter.collar", extra: Ln(k.knurl(FIL[0], FIL[1], 11.2, FIL_TOP, FIL_TOP + 4, 40, P), { tone: "lo" }) });
cyl("rig", FIL[0], FIL[1], 10, FIL_TOP + 4, 26, { tone: "hi" }, { name: "filter.bowl", inner: Ln(k.sideArc(FIL[0], FIL[1], 10, FIL_TOP + 22, P, 40), { tone: "faint" }) });
cyl("rig", FIL[0], FIL[1], 6, FIL_TOP + 30, 2.4, { tone: "mid" }, { name: "filter.plug", bevel: 0.3, extra: Ln(k.lineOnTop([FIL[0] - 6, FIL[1]], [FIL[0] + 6, FIL[1]], FIL_TOP + 32.4, P), { tone: "lo" }) });
// indicateur de colmatage (bouton rouge « pop-up »)
const DP = [FIL_HEAD.x + FIL_HEAD.w - 4.2, FIL_HEAD.y + FIL_HEAD.d - 4.2];
cyl("rig", DP[0], DP[1], 2.6, FIL_TOP, 1.4, { tone: "mid" }, { name: "filter.dp-base" });
cyl("rig", DP[0], DP[1], 1.8, FIL_TOP + 1.4, 2, { tone: "hi" }, { name: "filter.dp" });

// ---------------------------------------------------------------- bloc hydraulique
box("rig", MAN, 0, MAN_TOP, { tone: "mid" }, {
  name: "man.block",
  bevel: 0.7,
  steps: 3,
  inner: Ln(k.sideSeam(MAN, 8, P, 3), { tone: "faint" }),
  extra: Dots(k.corners(MAN, 3.6).map(([x, y]) => at([x, y, MAN_TOP])), { size: 0.5 }) + Ln(k.corners(MAN, 3.6).map(([x, y]) => k.ring(x, y, 1.6, MAN_TOP, P, 12)).join(""), { tone: "lo" }),
});
// manomètre principal
cyl("rig", GAUGE[0], GAUGE[1], 3.2, MAN_TOP, GAUGE_Z - 6 - MAN_TOP, { tone: "mid" }, { name: "gauge.neck" });
cyl("rig", GAUGE[0], GAUGE[1], GAUGE_R, GAUGE_Z - 6, 6, { tone: "hi" }, {
  name: "gauge.case",
  steps: 72,
  bevel: 0.6,
  inner: Ln(k.sideArc(GAUGE[0], GAUGE[1], GAUGE_R, GAUGE_Z - 2.4, P, 48), { tone: "faint" }),
});
const SWEEP = 270 * DEG;
const G_FROM = -135 * DEG;
const gTicks = k.radialTicks(GAUGE[0], GAUGE[1], GAUGE_R - 2.4, 40, 5, GAUGE_Z, [1.1, 2.4], P, G_FROM, SWEEP);
// zone rouge au-delà de 3 000 psi : arc de 3000 à 4000
const redArc = (r) => {
  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const a = G_FROM + SWEEP * (0.75 + 0.25 * (i / 16));
    pts.push([GAUGE[0] + Math.sin(a) * r, GAUGE[1] - Math.cos(a) * r]);
  }
  return k.onTop(pts, GAUGE_Z, P);
};
put("rig", [GAUGE[0], GAUGE[1], GAUGE_Z + 0.1], Ln(k.ring(GAUGE[0], GAUGE[1], GAUGE_R - 1.8, GAUGE_Z, P, 64), { tone: "lo" }) + Ln(gTicks.minor, { tone: "lo" }) + Ln(gTicks.major, { tone: "mid" }) + Ln(redArc(GAUGE_R - 2.4), { tone: "red" }) + k.faceTextSvg(k.topMatrix([GAUGE[0], GAUGE[1] + 5.2], GAUGE_Z, P, "x"), "PSI", { size: 1.9, tone: "lo", anchor: "middle" }), {
  bias: 0.2,
  name: "gauge.face",
  shapes: [A.cylinder(GAUGE[0], GAUGE[1], GAUGE_R - 1, GAUGE_Z - 0.1, 0.2)],
});
const needleOf = (share, c, r, z) => {
  const a = G_FROM + SWEEP * share;
  return k.lineOnTop([c[0] - Math.sin(a) * 2.4, c[1] + Math.cos(a) * 2.4], [c[0] + Math.sin(a) * r, c[1] - Math.cos(a) * r], z, P);
};
put("rig", [GAUGE[0], GAUGE[1], GAUGE_Z + 0.3], `<path data-part="needle" class="iso-line" data-tone="hi" data-free="start" d="${needleOf(0, GAUGE, GAUGE_R - 3.2, GAUGE_Z + 0.2)}" style="stroke-width:1.1"/>` + Ln(k.ring(GAUGE[0], GAUGE[1], 1.3, GAUGE_Z + 0.2, P, 14), { tone: "hi" }), {
  bias: 0.3,
  name: "gauge.needle",
  shapes: [A.cylinder(GAUGE[0], GAUGE[1], GAUGE_R - 3, GAUGE_Z, 0.3)],
});
// soupape de sécurité (tarée 3 400 psi)
cyl("rig", RELIEF[0], RELIEF[1], 5, MAN_TOP, 10, { tone: "hi" }, { name: "relief.body", inner: Ln(k.sideArc(RELIEF[0], RELIEF[1], 5, MAN_TOP + 4, P, 24), { tone: "faint" }) });
cyl("rig", RELIEF[0], RELIEF[1], 6, MAN_TOP + 10, 2.4, { tone: "mid" }, { name: "relief.nut", extra: Ln(k.knurl(RELIEF[0], RELIEF[1], 6, MAN_TOP + 10, MAN_TOP + 12.4, 12, P, 0.2), { tone: "lo" }) });
cyl("rig", RELIEF[0], RELIEF[1], 4.2, MAN_TOP + 12.4, 7, { tone: "hi" }, { name: "relief.cap", bevel: 0.3, extra: Ln(k.knurl(RELIEF[0], RELIEF[1], 4.2, MAN_TOP + 12.4, MAN_TOP + 19.4, 18, P), { tone: "lo" }) + Ln(k.lineOnTop([RELIEF[0] - 2.4, RELIEF[1]], [RELIEF[0] + 2.4, RELIEF[1]], MAN_TOP + 19.4, P), { tone: "mid" }) });
// distributeur (sélecteur) à levier
box("rig", SEL, MAN_TOP, SEL_TOP - MAN_TOP, { tone: "hi" }, {
  name: "sel.body",
  extra: Dots([at([SEL.x + 2.4, SEL.y + 2.4, SEL_TOP]), at([SEL.x + SEL.w - 2.4, SEL.y + 2.4, SEL_TOP]), at([SEL.x + 2.4, SEL.y + SEL.d - 2.4, SEL_TOP]), at([SEL.x + SEL.w - 2.4, SEL.y + SEL.d - 2.4, SEL_TOP])], { size: 0.42 }),
});
const GATE = { x: PIVOT[0] - 12, y: PIVOT[1] - 3, w: 24, d: 6, r: 1.5 };
box("rig", GATE, SEL_TOP, 1.6, { tone: "mid" }, {
  name: "sel.gate",
  steps: 3,
  bevel: 0,
  extra: Ln(k.planOutline({ x: PIVOT[0] - 10, y: PIVOT[1] - 1, w: 20, d: 2, r: 1 }, SEL_TOP + 1.6, P, 3), { tone: "lo" }) + Dots([-8, 0, 8].map((dx) => at([PIVOT[0] + dx, PIVOT[1] + 2.2, SEL_TOP + 1.6])), { size: 0.45, tone: "hi" }),
});
const LEVER_ANGLES = Array.from({ length: 31 }, (_, i) => -30 + i * 2);
const leverSvg = (deg) => {
  const dir = [Math.sin(deg * DEG), 0, Math.cos(deg * DEG)];
  const F = G.frameAlong(PIVOT, dir);
  const knob = G.add3(PIVOT, G.mul3(dir, LEVER));
  const s0 = Math.sqrt(3 * 3 - 1.3 * 1.3);
  const s1 = LEVER - Math.sqrt(3.4 * 3.4 - 1.3 * 1.3);
  return S(G.sphereOf(PIVOT, 3, P, { steps: 24 }), { tone: "mid" }) + S(G.disc(s0, s1, 1.3, F, P, { steps: 20 }), { tone: "hi" }) + S(G.sphereOf(knob, 3.4, P, { steps: 28 }), { tone: "hi" });
};
const LEVER_FRAMES = LEVER_ANGLES.map(leverSvg);
const leverF = G.frameAlong(PIVOT, Z);
put("rig", [PIVOT[0], PIVOT[1], PIVOT[2] + 10], `<g data-part="lever">${LEVER_FRAMES[15]}</g>`, {
  bias: 0.5,
  name: "sel.lever",
  shapes: [record(A.ball(PIVOT, 3, { name: "sel.pivot", seated: true })), record(A.disc(leverF, 2.7, LEVER - 3, 1.3, { name: "sel.stem", owner: "sel.pivot" })), record(A.ball(G.add3(PIVOT, [0, 0, LEVER]), 3.4, { name: "sel.knob", owner: "sel.pivot" }))],
});

// ---------------------------------------------------------------- accumulateur
box("rig", ACC_PED, 0, ACC_PED_H, { tone: "mid" }, {
  name: "acc.pedestal",
  bevel: 0.6,
  extra: Dots(k.corners(ACC_PED, 3.6).map(([x, y]) => at([x, y, ACC_PED_H])), { size: 0.5 }),
});
const ACC_LOW = ACC_PED_H + 6; // pôle bas
const ACC_A = ACC_LOW + ACC_R;
const ACC_B = ACC_A + 42;
const ACC_HIGH = ACC_B + ACC_R;
const accR = (s) => (s < ACC_A ? Math.sqrt(Math.max(0, ACC_R ** 2 - (ACC_A - s) ** 2)) : s > ACC_B ? Math.sqrt(Math.max(0, ACC_R ** 2 - (s - ACC_B) ** 2)) : ACC_R);
const accSlope = (s) => {
  const c = Math.max(ACC_LOW + 0.02, Math.min(ACC_HIGH - 0.02, s));
  if (c < ACC_A) return (ACC_A - c) / accR(c);
  if (c > ACC_B) return -(c - ACC_B) / accR(c);
  return 0;
};
const ACC_F = G.frameOf([ACC[0], ACC[1], 0], Z, X, Y);
const accProfile = [];
for (let i = 0; i <= 14; i++) {
  const s = ACC_LOW + ACC_R * (1 - Math.cos((i / 14) * (Math.PI / 2)));
  accProfile.push([s, accR(s), 1]);
}
for (let i = 1; i <= 14; i++) {
  const s = ACC_B + ACC_R * Math.sin((i / 14) * (Math.PI / 2));
  accProfile.push([s, accR(s), 1]);
}
accProfile[0][1] = 0;
accProfile[accProfile.length - 1][1] = 0;
// bossage de fluide sous le pôle bas
const ACC_BOSS_R = 5;
const bossTop = ACC_A - Math.sqrt(ACC_R ** 2 - ACC_BOSS_R ** 2);
const BAND_Z = (ACC_A + ACC_B) / 2;
const ACC_BODY = turned("rig", ACC_F, accProfile, { tone: "hi" }, {
  name: "acc.body",
  smooth: { slope: accSlope, radius: accR, rows: 6 },
  inner: Ln(G.arcOf(ACC_F, ACC_A, ACC_R, P) + G.arcOf(ACC_F, ACC_B, ACC_R, P) + G.arcOf(ACC_F, BAND_Z - 2.5, ACC_R, P) + G.arcOf(ACC_F, BAND_Z + 2.5, ACC_R, P), { tone: "faint" }),
});
cyl("rig", ACC[0], ACC[1], ACC_BOSS_R, ACC_PED_H, bossTop - ACC_PED_H, { tone: "mid" }, { name: "acc.port", meta: { seated: true, cut: [ACC_BODY.shapes[0]] } });

// valve de gonflage azote + manomètre de précharge
const gasTop = ACC_B + Math.sqrt(ACC_R ** 2 - 3 ** 2);
cyl("rig", ACC[0], ACC[1], 3, gasTop, 96 - gasTop, { tone: "mid" }, { name: "acc.gas-neck", meta: { seated: true, cut: [ACC_BODY.shapes[0]] } });
const AG_R = 7.5;
const AG_Z = 101;
cyl("rig", ACC[0], ACC[1], AG_R, 96, AG_Z - 96, { tone: "hi" }, { name: "acc.gauge", bevel: 0.4, steps: 56 });
const agTicks = k.radialTicks(ACC[0], ACC[1], AG_R - 1.6, 20, 5, AG_Z, [0.9, 1.8], P, G_FROM, SWEEP);
put("rig", [ACC[0], ACC[1], AG_Z + 0.1], Ln(k.ring(ACC[0], ACC[1], AG_R - 1.2, AG_Z, P, 48), { tone: "lo" }) + Ln(agTicks.minor, { tone: "lo" }) + Ln(agTicks.major, { tone: "mid" }), {
  bias: 0.2,
  name: "acc.face",
  shapes: [A.cylinder(ACC[0], ACC[1], AG_R - 0.8, AG_Z - 0.1, 0.2)],
});
put("rig", [ACC[0], ACC[1], AG_Z + 0.3], `<path data-part="gas-needle" class="iso-line" data-tone="hi" data-free="start" d="${needleOf(0.25, ACC, AG_R - 2.2, AG_Z + 0.2)}" style="stroke-width:0.9"/>` + Ln(k.ring(ACC[0], ACC[1], 0.9, AG_Z + 0.2, P, 12), { tone: "hi" }), {
  bias: 0.3,
  name: "acc.needle",
  shapes: [A.cylinder(ACC[0], ACC[1], AG_R - 2, AG_Z, 0.3)],
});
const valveF = G.frameAlong([ACC[0], ACC[1], 94], [-Math.cos(40 * DEG), -Math.sin(40 * DEG), 0]);
put("rig", G.pointOf(valveF, 5, 0, 0), S(G.disc(2.8, 7, 1.4, valveF, P), { tone: "mid" }), { bias: 0.1, name: "acc.charge-valve", shapes: [record(A.disc(valveF, 2.8, 7, 1.4, { name: "acc.charge-valve", seated: true }))] });

// ---------------------------------------------------------------- vérin
const AF = G.frameOf([0, ACT_Y, ACT_Z], X, Y, Z);
const CLEVIS = { x: 26, y: ACT_Y - 14, w: 16, d: 28, r: 1.5 };
box("rig", CLEVIS, 0, 3, { tone: "mid" }, { name: "act.clevis-base", extra: Dots(k.corners(CLEVIS, 2.4).map(([x, y]) => at([x, y, 3])), { size: 0.45 }) });
const EYE_X = 34;
const EYE_R = 6.5;
for (const [y0, name] of [
  [ACT_Y - 10, "act.cheek-back"],
  [ACT_Y + 7, "act.cheek-front"],
]) {
  box("rig", { x: EYE_X - 5, y: y0, w: 10, d: 3, r: 0.6 }, 3, ACT_Z + 6 - 3, { tone: "mid" }, { name, bevel: 0.3, steps: 2 });
}
const PIN_F = G.frameOf([EYE_X, 0, ACT_Z], Y, Z, X);
discAt("rig", PIN_F, ACT_Y - 7, ACT_Y + 7, EYE_R, { tone: "hi" }, { name: "act.eye", owner: "act.cap" });
discAt("rig", PIN_F, ACT_Y + 10, ACT_Y + 11.4, 3.2, { tone: "mid" }, { name: "act.pin-head", extra: Dots([at([EYE_X, ACT_Y + 11.4, ACT_Z])], { size: 0.5 }) });
turned("rig", AF, [
  [EYE_X + EYE_R - 1.2, 9],
  [48, 9],
  [48, 12.2],
  [52, 12.2],
], { tone: "mid" }, { name: "act.cap", owner: "act.cap", extra: Dots(G.dotsOf(AF, 52, 10.8, 8, P, { fade: [0.04, 0.42] }), { size: 0.4 }) });
const BARREL = turned("rig", AF, [
  [52, 11],
  [116, 11],
], { tone: "hi" }, { name: "act.barrel", inner: Ln(G.arcOf(AF, 84, 11, P), { tone: "faint" }) });
turned("rig", AF, [
  [116, 12.4],
  [120, 12.4],
  [120, 9],
  [GLAND, 9],
], { tone: "mid" }, { name: "act.gland", extra: Ln(G.circleOf(AF, GLAND, ROD_R + 0.5, P, 32), { tone: "faint" }) + Dots(G.dotsOf(AF, 116, 10.9, 8, P, { fade: [0.04, 0.42] }), { size: 0.4 }) });
box("rig", { x: 98, y: ACT_Y - 10, w: 10, d: 20, r: 1 }, 0, ACT_Z - 11, { tone: "mid" }, { name: "act.cradle", steps: 2, bevel: 0.3 });
const ACT_EXT = bossOn("rig", [58, ACT_Y, ACT_Z], Y, 11, 5, 4, { name: "act.port-ext", host: BARREL.shapes[0] });
const ACT_RET = bossOn("rig", [110, ACT_Y, ACT_Z], Y, 11, 5, 4, { name: "act.port-ret", host: BARREL.shapes[0] });
// tige (glisse hors du presse-étoupe)
const ROD = G.rodOut(AF, GLAND, ROD_TIP, ROD_R, P, { stroke: STROKE, steps: 28 });
put("stroke", [GLAND + 8, ACT_Y, ACT_Z], `<clipPath id="rod-clip"><path data-hold d="${ROD.clip}"/></clipPath><g clip-path="url(#rod-clip)">${S(ROD.paths, { tone: "hi", lit: true })}</g>`, {
  bias: 0.1,
  name: "act.rod",
  shapes: [record(A.slide(AF, GLAND, ROD_TIP, ROD_R, { name: "act.rod", owner: "act.cap" }))],
});
turned("stroke", AF, [
  [ROD_TIP, 6],
  [ROD_TIP + 4, 6],
  [ROD_TIP + 4, 7.6],
  [CAR.x, 7.6],
], { tone: "mid" }, { name: "act.rod-end", owner: "act.cap" });
// charge mobile sur rails
box("stroke", CAR, 3, 20, { tone: "hi" }, {
  name: "load.carriage",
  bevel: 0.6,
  inner: Ln(k.sideSeam(CAR, 9, P, 3), { tone: "faint" }),
  extra: Dots(k.corners(CAR, 3).map(([x, y]) => at([x, y, 23])), { size: 0.45 }),
});
const MASS = { x: CAR.x + 3, y: CAR.y + 5, w: CAR.w - 6, d: CAR.d - 10, r: 1.5 };
box("stroke", MASS, 23, 5, { tone: "mid" }, { name: "load.mass", bevel: 0.4 });
box("stroke", k.insetPlan(MASS, 1.5), 28, 5, { tone: "mid" }, { name: "load.mass", bevel: 0.4 });
cyl("stroke", CAR.x + CAR.w / 2, CAR.y + CAR.d / 2, 2.4, 33, 2.2, { tone: "mid" }, { name: "load.eye-base" });
const EYEF = G.frameOf([CAR.x + CAR.w / 2, CAR.y + CAR.d / 2, 38.4], Y, X, Z);
put("stroke", EYEF.o, S(G.ringBand(-1, 1, 1.4, 3.4, EYEF, P, { steps: 28 }), { tone: "hi" }), { bias: 0.1, name: "load.eye", shapes: [record(A.ring(EYEF, -1, 1, 1.4, 3.4, { name: "load.eye", owner: "load.carriage" }))] });
// butée de fin de course
const STOP = { x: STOP_X, y: CAR.y + 1, w: 6, d: CAR.d - 2, r: 1 };
box("rig", STOP, 3, 14, { tone: "mid" }, { name: "load.stop", extra: Dots([at([STOP.x + 3, STOP.y + 4, 17]), at([STOP.x + 3, STOP.y + STOP.d - 4, 17])], { size: 0.45 }) });
box("rig", { x: STOP_X - 2, y: CAR.y + 8, w: 2, d: CAR.d - 16, r: 0.6 }, 6, 9, { tone: "lo" }, { name: "load.buffer", steps: 2, bevel: 0 });

// ---------------------------------------------------------------- détails du bloc
// prise de parc (groupe de servitude au sol) : deux raccords rapides auto-obturants
const GP = { x: 150, y: 20, w: 16, d: 34, r: 2 };
const GP_Z = 32;
const GP_PORTS = [28, 46];
box("rig", GP, 0, GP_Z + 10, { tone: "mid" }, {
  name: "gnd.panel",
  bevel: 0.6,
  inner: Ln(k.sideSeam(GP, 8, P, 3), { tone: "faint" }),
  extra: Dots(k.corners(GP, 3).map(([x, y]) => at([x, y, GP_Z + 10])), { size: 0.45 }),
});
GP_PORTS.forEach((y, index) => {
  const F = G.frameAlong([GP.x + GP.w, y, GP_Z], X);
  const id = index ? "gnd.return" : "gnd.pressure";
  put("rig", G.pointOf(F, 1.5, 0, 0), S(G.disc(0, 3, 4.6, F, P, { steps: 6 }), { tone: "mid" }), { bias: 0.05, name: `${id}-hex`, shapes: [record(A.disc(F, 0, 3, 4.6, { name: `${id}-hex` }))] });
  const ribs = G.ribsOf(F, 3, 9, 3.6, 18, P, { fade: [0.1, 0.55], seams: true });
  put("rig", G.pointOf(F, 6, 0, 0), S(G.disc(3, 9, 3.6, F, P, { steps: 28 }), { tone: "hi", inner: k.fadedSvg(ribs, { tone: "lo" }) }), { bias: 0.1, name: `${id}-sleeve`, shapes: [record(A.disc(F, 3, 9, 3.6, { name: `${id}-sleeve`, owner: `${id}-hex` }))] });
  put("rig", G.pointOf(F, 10.5, 0, 0), S(G.disc(9, 12, 4.1, F, P, { steps: 28, bevel: 0.3 }), { tone: "mid" }) + Ln(G.circleOf(F, 12, 2, P, 16), { tone: "lo" }), { bias: 0.15, name: `${id}-cap`, shapes: [record(A.disc(F, 9, 12, 4.1, { name: `${id}-cap`, owner: `${id}-hex` }))] });
});
// transmetteur de pression sur la face avant (+y)
{
  const F = G.frameAlong([10, MAN.y + MAN.d, 20], Y);
  put("rig", [10, MAN.y + MAN.d + 1.5, 20], S(G.disc(0, 3, 4.2, F, P, { steps: 28 }), { tone: "mid" }), { bias: 0.05, name: "man.xmtr-nut", shapes: [record(A.disc(F, 0, 3, 4.2, { name: "man.xmtr-nut" }))] });
  put("rig", [10, MAN.y + MAN.d + 6, 20], S(G.disc(3, 9, 3.2, F, P, { steps: 24 }), { tone: "hi" }) + Ln(G.arcOf(F, 6, 3.2, P), { tone: "faint" }), { bias: 0.1, name: "man.xmtr", shapes: [record(A.disc(F, 3, 9, 3.2, { name: "man.xmtr", owner: "man.xmtr-nut" }))] });
  put("rig", [10, MAN.y + MAN.d + 10.5, 20], S(G.disc(9, 12, 2.4, F, P, { steps: 20 }), { tone: "mid" }) + Dots(G.dotsOf(F, 12, 1.2, 3, P, { all: true }), { size: 0.35, tone: "hi" }), { bias: 0.15, name: "man.xmtr-plug", shapes: [record(A.disc(F, 9, 12, 2.4, { name: "man.xmtr-plug", owner: "man.xmtr-nut" }))] });
}
// règle de course et index de la charge
const RULE = { x: ROD_TIP + 4 + 2, y: CAR.y + CAR.d + 3, w: STROKE + CAR.w - 4, d: 6, r: 1 };
back.push(S(k.slabOf(RULE, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
const ruleTicks = k.topTicks(CAR.x + CAR.w / 2, CAR.x + CAR.w / 2 + STROKE, STROKE / 20, 5, RULE.y + 0.6, 0.6, [1.8, 3.4], P);
back.push(Ln(ruleTicks.minor, { tone: "lo" }), Ln(ruleTicks.major, { tone: "mid" }));
back.push(Dots([at([RULE.x + 1.8, RULE.y + 3, 0.6]), at([RULE.x + RULE.w - 1.8, RULE.y + 3, 0.6])], { size: 0.4 }));
record(A.slab(RULE, 0, 0.6, { name: "stand.rule" }, 3));
box("stroke", { x: CAR.x + CAR.w / 2 - 1.2, y: CAR.y + CAR.d, w: 2.4, d: 6.5, r: 0.4 }, 4, 1.6, { tone: "hi" }, { name: "load.pointer", steps: 2, bevel: 0, extra: Ln(k.lineOnTop([CAR.x + CAR.w / 2, CAR.y + CAR.d + 1], [CAR.x + CAR.w / 2, CAR.y + CAR.d + 6.5], 5.6, P), { tone: "hi" }) });

// ---------------------------------------------------------------- tuyauteries
// aspiration réservoir → pompe (basse pression)
pipe("rig", [RES_OUT, PUMP_IN], 3.4, { tone: "mid", name: "line.suction", flangeR: 1.42 });
// drain carter pompe → réservoir (fuites internes, refroidissement)
const DRAIN_UP = bossOn("rig", [-125, PUMP_Y, PUMP_Z], Z, 13, 3.4, 3, { name: "pump.drain", host: PUMP_BODY.shapes[0] });
const RES_DRAIN = bossOn("rig", [RES[0], RES[1], 54], [0, 1, 0], RES_R, 3.4, 3, { name: "res.drain", host: RES_BODY.shapes[0] });
pipe("rig", [DRAIN_UP, [-125, PUMP_Y, 54], RES_DRAIN], 1.6, { tone: "mid", name: "line.case-drain", flangeR: 1.7, bend: 4 });
// refoulement pompe → filtre
pipe("rig", [
  [-104, PUMP_Y, PUMP_Z],
  [FIL_HEAD.x, PUMP_Y, PUMP_Z],
], 3, { name: "line.pressure-1", flangeR: 1.55 });
// filtre → clapet anti-retour → bloc
const L3 = pipe("rig", [
  [FIL_HEAD.x + FIL_HEAD.w, PUMP_Y, PUMP_Z],
  [MAN.x, PUMP_Y, PUMP_Z],
], 3, { name: "line.pressure-2", valve: 0.5 });
checkValve("rig", L3, 3);
// bloc ↔ accumulateur (coude moulé posé sur le plateau)
elbowBlock("rig", [-6, ACC[1], 7], 6, { name: "fit.acc", post: false });
pipe("rig", [
  [ACC_PED.x + ACC_PED.w, ACC[1], 7],
  [-12, ACC[1], 7],
], 2.5, { name: "line.accumulator" });
pipe("rig", [
  [-6, ACC[1] + 6, 7],
  [-6, MAN.y, 7],
], 2.5, { name: "line.accumulator" });
// bloc ↔ prise de parc (pression et retour)
GP_PORTS.forEach((y, index) =>
  pipe("rig", [
    [MAN.x + MAN.w, y, GP_Z],
    [GP.x, y, GP_Z],
  ], 2.4, { name: index ? "line.gnd-return" : "line.gnd-pressure", tone: index ? "mid" : "hi" }),
);
// bloc → vérin, côté fond (sortie)
pipe("rig", [
  [MAN.x + MAN.w, 24, ACT_Z],
  [58, 24, ACT_Z],
  ACT_EXT,
], 2.8, { name: "line.extend" });
// bloc → vérin, côté tige (rentrée)
const RET_LINE = [
  [MAN.x + MAN.w, 48, ACT_Z],
  [110, 48, ACT_Z],
  ACT_RET,
];
pipe("rig", RET_LINE, 2.8, { name: "line.retract", clamps: [{ at: 50, post: true }] });
// retour bloc → réservoir (deux coudes moulés)
elbowBlock("rig", [12, -6, 34], 6, { name: "fit.ret-a" });
elbowBlock("rig", [-80, RES[1], 34], 6, { name: "fit.ret-b" });
pipe("rig", [
  [12, MAN.y, 34],
  [12, 0, 34],
], 3, { name: "line.return", tone: "mid" });
pipe("rig", [
  [6, -6, 34],
  [-80, -6, 34],
  [-80, RES[1] + 6, 34],
], 3, { name: "line.return", tone: "mid", clamps: [{ at: 40, post: true }] });
pipe("rig", [
  [-86, RES[1], 34],
  RES_RET,
], 3, { name: "line.return", tone: "mid" });

// ---------------------------------------------------------------- tri et audit
A.settle(R, P);
R.items.sort((a, b) => a.key - b.key);
const groups = R.items.map((item) => {
  const moving = item.piece === "stroke";
  return `<g class="it"${moving ? ' data-stroke=""' : ""} data-n="${item.name}">${item.svg}</g>`;
});

const backSvg = k.figureSvg({ width: W, height: H, label: "", body: back, className: "hy-back" });
const LABEL_TEXT =
  "Banc hydraulique d'entraînement : un réservoir pressurisé avec voyant de niveau alimente une pompe électrique ; le fluide traverse un filtre haute pression et un clapet anti-retour jusqu'à un bloc qui porte le manomètre, la soupape de sécurité et le distributeur à levier. Un accumulateur à azote est relié au bloc ; deux lignes alimentent un vérin double effet qui pousse une charge sur rails ; une ligne de retour rejoint le réservoir.";
const frontSvg = `<svg xmlns="http://www.w3.org/2000/svg" class="iso-svg hy-front" viewBox="0 0 ${W} ${H}" role="img" aria-label="${LABEL_TEXT}">${groups.join("")}</svg>`;

const ax = (v) => {
  const o = at([0, 0, 0]);
  const p = at(v);
  return [p[0] - o[0], p[1] - o[1]];
};
const DATA = {
  P,
  strokePx: ax([STROKE, 0, 0]),
  gauge: { c: GAUGE, r: GAUGE_R - 3.2, z: GAUGE_Z + 0.2 },
  accGauge: { c: ACC, r: AG_R - 2.2, z: AG_Z + 0.2 },
  from: G_FROM,
  sweep: SWEEP,
  glass: { c: GLASS, r: FLUID_R, z0: GLASS_Z[0], h: GLASS_Z[1] - GLASS_Z[0] },
  lever: { angles: LEVER_ANGLES, frames: LEVER_FRAMES },
};

const CSS = readFileSync(join(HERE, "hydraulique.css"), "utf8");
const COURSE = readFileSync(join(HERE, "cours.html"), "utf8");
const LIVE = readFileSync(join(HERE, "live.js"), "utf8").replace("__DATA__", JSON.stringify(DATA));
const corners = `<div class="iso-plate-corners" aria-hidden="true"><span class="iso-plate-corner" data-corner="fig">Fig 1</span><span class="iso-plate-corner" data-corner="title">Circuit hydraulique · banc d'essai</span><span class="iso-plate-corner" data-corner="hint">Levier : ← → · Pompe : P</span><span class="iso-plate-corner" data-corner="readout" data-readout>0 psi · accu 0,00 L · vérin 0 %</span></div>`;
const controls = `<div class="hy-controls" role="group" aria-label="Commandes du banc"><button type="button" class="hy-btn" data-pump aria-pressed="false"><span class="hy-lamp" aria-hidden="true"></span>Pompe</button><span class="hy-sep" aria-hidden="true"></span><button type="button" class="hy-btn" data-sel="-1">Rentrer</button><button type="button" class="hy-btn" data-sel="0" aria-pressed="true">Neutre</button><button type="button" class="hy-btn" data-sel="1">Sortir</button><span class="hy-live" data-live aria-live="polite"></span></div>`;
const stage = `<div class="hy-stage" tabindex="0" role="group" aria-label="Banc hydraulique. P met la pompe en marche ou à l'arrêt ; flèches gauche et droite : levier du distributeur ; flèche bas : neutre.">${backSvg}${frontSvg}</div>`;
const KEYS = [
  ["lit", "Tige du vérin : la force F = P × S qui déplace la charge"],
  ["raised", "Haute pression : pompe → filtre → clapet → bloc → vérin / accumulateur"],
  ["flat", "Basse pression : aspiration et retour au réservoir"],
  ["red", "Zone rouge du manomètre : au-delà de 3 000 psi (soupape tarée à 3 400)"],
];
const keysHtml = `<span class="iso-keys">${KEYS.map(([mark, label]) => `<span class="iso-key"><svg class="iso-swatch" data-mark="${mark}" viewBox="0 0 16 10" aria-hidden="true">${mark === "raised" || mark === "lit" || mark === "flat" ? `<path d="${mark === "flat" ? "M2 6.5 8 3.5 14 6.5 8 9.5Z" : "M2 4.5 8 1.5 14 4.5 14 6 8 9 2 6Z"}"/>${mark === "flat" ? "" : '<path class="iso-swatch-crease" d="M2 4.5 8 7.5 14 4.5"/>'}` : '<path d="M1.5 5h13"/>'}</svg>${label}</span>`).join("")}</span>`;
const caption =
  "Circuit à pression constante de 3 000 psi (207 bar). La pompe à cylindrée variable remplit l'accumulateur jusqu'à 3 000 psi puis se met en débit nul ; le clapet anti-retour empêche le fluide de refluer quand elle s'arrête. Avec 1 000 psi d'azote de précharge dans 1 L, l'accumulateur stocke 0,67 L utile : pompe arrêtée, il fait encore manœuvrer le vérin, et la pression chute selon la loi de Boyle-Mariotte. Le voyant du réservoir baisse quand l'accumulateur se charge et quand la tige sort.";
const body = `<figure class="iso-figure hy"><div class="iso-plate">${corners}${stage}${controls}</div><figcaption class="iso-legend">${keysHtml}<span class="iso-caption">${caption}</span></figcaption></figure>${COURSE}`;
const page = k.pageHtml({ title: "AGK · Systèmes hydrauliques", theme: THEME, body: `<style>${CSS}</style>${body}`, script: kitScript() + LIVE, width: 960 }).replace('<html lang="en">', '<html lang="fr">');
const out = THEME === "light" ? "hydraulique-light.html" : "hydraulique.html";
writeFileSync(join(HERE, out), page);
console.log("wrote", out, `${(page.length / 1024).toFixed(0)} KB`, `${R.items.length} items`, `${R.solids.length} solids`);

A.auditOrExit(R, P, {});
