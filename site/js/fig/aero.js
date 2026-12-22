// Small aerodynamic models shared by the figures. Orders of magnitude, not certified data.
import { rad, sin, cos, sqrt, PI, clamp, lerp, range, sigma, exp, max } from "./kit.js";

// Lift coefficient of a wing section: linear, then a rounded stall
export const clOf = (a, { a0 = -2.5, slope = 0.1, amax = 15, soft = 4 } = {}) => {
  const lin = slope * (a - a0);
  const knee = amax - soft;
  if (a <= knee) return lin;
  const c0 = slope * (knee - a0);
  if (a <= amax) {
    const u = (a - knee) / soft;
    return c0 + slope * soft * (u - (u * u) / 2);
  }
  const top = c0 + (slope * soft) / 2;
  return max(0.55, top - 0.0016 * (a - amax) ** 2.35 - 0.03 * (a - amax));
};
// A350-900-like and C172-like polars: CD = cd0 + k CL²
export const JET = { S: 442, cd0: 0.0175, k: 1 / (PI * 9.5 * 0.82), clmax: 1.5, W: 230000, name: ["Biréacteur long-courrier", "Long-haul twin"] };
export const GA = { S: 16.2, cd0: 0.031, k: 1 / (PI * 7.5 * 0.75), clmax: 1.55, W: 1157 };
export const G0 = 9.80665;
export const KT = 0.514444;
export const drag = (ac, v, { W = ac.W, ft = 0, n = 1, cd0 = ac.cd0, k = ac.k } = {}) => { // v: TAS kt → N
  const q = 0.5 * 1.225 * sigma(ft) * (v * KT) ** 2;
  const cl = (n * W * G0) / (q * ac.S);
  const p = q * ac.S * cd0;
  const i = q * ac.S * k * cl * cl;
  return { q, cl, para: p, ind: i, tot: p + i, ld: cl / (cd0 + k * cl * cl) };
};
export const vmd = (ac, { W = ac.W, ft = 0, cd0 = ac.cd0, k = ac.k } = {}) => sqrt((2 * W * G0) / (1.225 * sigma(ft) * ac.S) * sqrt(k / cd0)) / KT;
export const vs = (ac, { W = ac.W, ft = 0, n = 1, clmax = ac.clmax } = {}) => sqrt((2 * n * W * G0) / (1.225 * sigma(ft) * ac.S * clmax)) / KT;

// Joukowski section: exact inviscid flow, used for streamlines and pressure
const cx = (r, i = 0) => ({ r, i });
const add = (a, b) => cx(a.r + b.r, a.i + b.i);
const sub = (a, b) => cx(a.r - b.r, a.i - b.i);
const mul = (a, b) => cx(a.r * b.r - a.i * b.i, a.r * b.i + a.i * b.r);
const div = (a, b) => {
  const d = b.r * b.r + b.i * b.i || 1e-12;
  return cx((a.r * b.r + a.i * b.i) / d, (a.i * b.r - a.r * b.i) / d);
};
export function joukowski(alpha, { mx = -0.09, my = 0.07 } = {}) {
  const c = cx(mx, my);
  const Rr = Math.hypot(1 - mx, my);
  const beta = Math.asin(my / Rr);
  const al = alpha * rad;
  const e = (t) => cx(cos(t), sin(t));
  const gam = 2 * Rr * sin(al + beta);
  const w = (z) => { // complex velocity in the circle plane
    const d = sub(z, c);
    const u = sub(e(-al), div(mul(cx(Rr * Rr), e(al)), mul(d, d)));
    return add(u, div(cx(0, gam), d));
  };
  const map = (z) => add(z, div(cx(1), z));
  const vel = (z) => div(w(z), sub(cx(1), div(cx(1), mul(z, z))));
  const xL = map(cx(mx - Rr * cos(beta), 0)).r;
  const chord = 2 - xL;
  // unit frame: leading edge (0,0), trailing edge (1,0), y up, chord horizontal
  const unit = (p) => [(p.r - xL) / chord, p.i / chord];
  const surface = range(121, (i) => {
    const th = -beta + 1e-3 + ((2 * PI - 2e-3) * i) / 120;
    const z = add(c, mul(cx(Rr), e(th)));
    const v = vel(z);
    const [x, y] = unit(map(z));
    return { x, y, cp: 1 - (v.r * v.r + v.i * v.i), up: i < 60 };
  });
  const stream = (y0, n = 150) => { // y0: height far upstream, in chords
    let z = cx(-3.6 * cos(al) + y0 * chord * sin(al), -3.6 * sin(al) + y0 * chord * cos(al));
    const out = [];
    const h = 0.05;
    for (let i = 0; i < n; i++) {
      out.push(unit(map(z)));
      const v1 = w(z);
      const n1 = Math.hypot(v1.r, v1.i) || 1;
      const zm = cx(z.r + (h / 2) * (v1.r / n1), z.i - (h / 2) * (v1.i / n1));
      const v2 = w(zm);
      const n2 = Math.hypot(v2.r, v2.i) || 1;
      z = cx(z.r + h * (v2.r / n2), z.i - h * (v2.i / n2));
      const d = sub(z, c);
      const m = Math.hypot(d.r, d.i);
      if (m < Rr * 1.003) z = add(c, cx((d.r / m) * Rr * 1.004, (d.i / m) * Rr * 1.004));
    }
    return out;
  };
  return { surface, stream, cl: (8 * PI * Rr * sin(al + beta)) / chord };
}
export { clamp, lerp, exp };
