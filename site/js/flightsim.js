// Rigid-body flight dynamics of a large twin-jet airliner, for the Principles of Flight topics.
// Small-perturbation stability derivatives (body axes, around a trimmed level flight at 250 kt)
// combined with the full nonlinear kinematics and gravity terms, so that steep banks, turns and
// engine failures stay physically consistent. The derivatives are representative values for an
// aircraft of this size, chosen to give realistic modes:
//   short period ≈ 1.2 rad/s, ζ ≈ 0.5   ·   phugoid ≈ 60 s, ζ ≈ 0.04
//   roll subsidence τ ≈ 1 s   ·   Dutch roll ≈ 0.9 rad/s, lightly damped without yaw damper
// Conventions: de > 0 = elevator trailing edge up (nose-up), da > 0 = roll right,
// dr > 0 = yaw right; angles in radians, speeds in m/s.
export const G0 = 9.81;
export const U0 = 128.6; // 250 kt TAS
const TH0 = (3 * Math.PI) / 180; // trim pitch = trim angle of attack (level flight)
const D = (d) => (d * Math.PI) / 180;

export const P = {
  // longitudinal
  Xu: -0.02,
  Xw: 0.02,
  Zu: -2 * G0 / U0,
  Zw: -0.7,
  Zde: 4,
  Mu: 0,
  Mw: -1.125 / U0,
  Mwd: -0.15 / U0,
  Mq: -0.45,
  Mde: 1.6,
  // lateral-directional
  Yb: -0.1,
  Ydr: -0.03,
  Lb: -1.2,
  Lp: -1.0,
  Lr: 0.2,
  Lda: 0.7,
  Ldr: -0.05,
  Nb: 0.75,
  Np: -0.04,
  Nr: -0.12,
  Nda: -0.04,
  Ndr: 0.45,
  // one engine out at 250 kt: yaw acceleration from the asymmetric thrust (rad/s²)
  Neng: -0.058,
};

// Actuator limits (deflection, rate) for the visible surfaces
const ACT = {
  de: { min: D(-15), max: D(30), rate: D(40) },
  da: { min: D(-25), max: D(25), rate: D(45) },
  dr: { min: D(-30), max: D(30), rate: D(40) },
};

export function createSim() {
  const s = { u: 0, w: 0, q: 0, th: 0, h: 0, b: 0, p: 0, r: 0, ph: 0, ps: 0 };
  const act = { de: 0, da: 0, dr: 0 }; // actual surface positions
  const cmd = { de: 0, da: 0, dr: 0, thrust: 0, engOut: 0, yawDamper: false };
  const deriv = (x, c) => {
    const thA = TH0 + x.th;
    const wd = P.Zu * x.u + P.Zw * x.w + U0 * x.q + G0 * (Math.cos(thA) * Math.cos(x.ph) - Math.cos(TH0)) + P.Zde * c.de;
    const ud = P.Xu * x.u + P.Xw * x.w - G0 * (Math.sin(thA) - Math.sin(TH0)) + c.thrust;
    const qd = P.Mu * x.u + P.Mw * x.w + P.Mwd * wd + P.Mq * x.q + P.Mde * c.de;
    const bd = P.Yb * x.b - x.r + (G0 / U0) * Math.cos(thA) * Math.sin(x.ph) + P.Ydr * c.dr;
    const pd = P.Lb * x.b + P.Lp * x.p + P.Lr * x.r + P.Lda * c.da + P.Ldr * c.dr;
    const rd = P.Nb * x.b + P.Np * x.p + P.Nr * x.r + P.Nda * c.da + P.Ndr * c.dr + P.Neng * c.engOut;
    const sp = Math.sin(x.ph);
    const cp = Math.cos(x.ph);
    const phd = x.p + (x.q * sp + x.r * cp) * Math.tan(thA);
    const thd = x.q * cp - x.r * sp;
    const psd = (x.q * sp + x.r * cp) / Math.cos(thA);
    // vertical speed from the body velocities (u, v, w) and the attitude
    const ub = U0 + x.u;
    const vb = U0 * x.b;
    const wb = U0 * Math.tan(TH0) + x.w;
    const hd = ub * Math.sin(thA) - vb * sp * Math.cos(thA) - wb * cp * Math.cos(thA);
    return { u: ud, w: wd, q: qd, th: thd, h: hd, b: bd, p: pd, r: rd, ph: phd, ps: psd };
  };
  const add = (a, k, h) => {
    const o = {};
    for (const key in a) o[key] = a[key] + k[key] * h;
    return o;
  };
  const rate = (cur, target, a, dt) => {
    const t = Math.min(a.max, Math.max(a.min, target));
    const m = a.rate * dt;
    return cur + Math.max(-m, Math.min(m, t - cur));
  };
  let ydWash = 0;
  const step = (dt) => {
    // yaw damper: washed-out yaw rate fed to the rudder, on top of the pilot's input
    ydWash += (s.r - ydWash) * Math.min(1, dt / 3);
    const yd = cmd.yawDamper ? -2.2 * (s.r - ydWash) : 0;
    act.de = rate(act.de, cmd.de, ACT.de, dt);
    act.da = rate(act.da, cmd.da, ACT.da, dt);
    act.dr = rate(act.dr, cmd.dr + yd, ACT.dr, dt);
    const c = { de: act.de, da: act.da, dr: act.dr, thrust: cmd.thrust, engOut: cmd.engOut };
    const k1 = deriv(s, c);
    const k2 = deriv(add(s, k1, dt / 2), c);
    const k3 = deriv(add(s, k2, dt / 2), c);
    const k4 = deriv(add(s, k3, dt), c);
    for (const key in s) s[key] += ((k1[key] + 2 * k2[key] + 2 * k3[key] + k4[key]) * dt) / 6;
    out.hd = k1.h;
  };
  const out = { hd: 0 };
  const reset = () => {
    for (const k in s) s[k] = 0;
    for (const k in act) act[k] = 0;
    Object.assign(cmd, { de: 0, da: 0, dr: 0, thrust: 0, engOut: 0, yawDamper: false });
    ydWash = 0;
  };
  // derived quantities for the read-outs
  const info = () => {
    const thA = TH0 + s.th;
    const n = Math.cos(TH0) - (P.Zu * s.u + P.Zw * s.w + P.Zde * act.de) / G0;
    const V = U0 + s.u;
    return {
      pitch: thA,
      bank: s.ph,
      heading: s.ps,
      beta: s.b,
      alpha: TH0 + s.w / U0,
      n,
      V,
      kt: V / 0.5144,
      h: s.h,
      vs: out.hd,
      turnRate: (s.q * Math.sin(s.ph) + s.r * Math.cos(s.ph)) / Math.cos(thA),
      p: s.p,
      q: s.q,
      r: s.r,
    };
  };
  return { s, act, cmd, step, reset, info, TH0 };
}
