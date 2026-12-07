// Small flight model that feeds the flight-deck displays. It is a teaching model, not a simulator:
// point mass, energy equation, ISA atmosphere, exact CAS ↔ Mach ↔ TAS relations, and a few
// autopilot / autothrust modes so that the PFD, ND and ECAM show values that are consistent
// with each other (speed trend, flight path, thrust, fuel flow, ILS deviations…).
//
// Units inside the model: kt, ft, ft/min, degrees, kg. Positions in NM in a flat local frame
// (x east, y north). Every display reads `sim.state` and nothing else.

const G = 9.80665;
const KT = 0.514444; // m/s per kt
const FT = 0.3048;
const D2R = Math.PI / 180;
const A0 = 661.4786; // speed of sound at ISA sea level, kt
const P0 = 101325;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap360 = (a) => ((a % 360) + 360) % 360;
const angDiff = (a, b) => ((a - b + 540) % 360) - 180; // a - b in [-180, 180)
const approach = (v, target, rate, dt) => v + clamp(target - v, -rate * dt, rate * dt);

// ------------------------------------------------------------ atmosphere (ISA + deviation)
export function atmosphere(altFt, isaDev = 0) {
  const h = altFt * FT;
  let T, p;
  if (h <= 11000) {
    T = 288.15 - 0.0065 * h;
    p = P0 * (T / 288.15) ** 5.25588;
  } else {
    T = 216.65;
    p = 22632.1 * Math.exp((-G * (h - 11000)) / (287.053 * T));
  }
  const Treal = T + isaDev;
  return { p, T: Treal, Tisa: T, rho: p / (287.053 * Treal), a: 38.967854 * Math.sqrt(Treal) };
}
// impact pressure from CAS (compressible, subsonic)
const qcFromCas = (cas) => P0 * ((1 + 0.2 * (cas / A0) ** 2) ** 3.5 - 1);
const casFromQc = (qc) => A0 * Math.sqrt(5 * ((qc / P0 + 1) ** (2 / 7) - 1));
const machFromQc = (qc, p) => Math.sqrt(5 * ((qc / p + 1) ** (2 / 7) - 1));
const qcFromMach = (m, p) => p * ((1 + 0.2 * m * m) ** 3.5 - 1);
export const casToMach = (cas, altFt, dev = 0) => machFromQc(qcFromCas(cas), atmosphere(altFt, dev).p);
export const machToCas = (m, altFt, dev = 0) => casFromQc(qcFromMach(m, atmosphere(altFt, dev).p));

// ------------------------------------------------------------ aircraft data (illustrative, A350-900 order of magnitude)
const S = 443; // wing area m²
const VMO = 340;
const MMO = 0.89;
export const CONFIGS = [
  // name, CLmax, alpha0 (deg), L/D, VFE (kt), slat, flap (deg, for the indicator)
  { id: "0", label: "0", clmax: 1.5, a0: -1, ld: 18.5, vfe: VMO, slat: 0, flap: 0 },
  { id: "1", label: "1", clmax: 1.95, a0: -4, ld: 14, vfe: 255, slat: 1, flap: 0 },
  { id: "1+F", label: "1+F", clmax: 2.1, a0: -5, ld: 12.5, vfe: 220, slat: 1, flap: 1 },
  { id: "2", label: "2", clmax: 2.3, a0: -6, ld: 11, vfe: 212, slat: 2, flap: 2 },
  { id: "3", label: "3", clmax: 2.5, a0: -7, ld: 11, vfe: 195, slat: 3, flap: 3 },
  { id: "FULL", label: "FULL", clmax: 2.65, a0: -8, ld: 9.5, vfe: 186, slat: 3, flap: 4 },
];
const ENGINE_TMAX = 374000; // N, static sea-level thrust per engine (order of magnitude)
const N1_IDLE_GROUND = 20;
const N1_IDLE_FLIGHT = 24;
const thrustFrac = (n1) => clamp((n1 - 19) / 81, 0, 1.1) ** 3.5;
const n1FromFrac = (f) => 19 + 81 * clamp(f, 0, 1.2) ** (1 / 3.5);

// thrust rating limits (N1 %), simplified functions of altitude
const N1_TOGA = (alt) => 92 + Math.min(alt, 20000) / 20000 * 4;
const N1_CLB = (alt) => 86 + Math.min(alt, 35000) / 35000 * 6;

// ------------------------------------------------------------ route and nav aids (fictitious names)
export const WAYPOINTS = [
  { id: "RW27", x: 0, y: 0 },
  { id: "OKTAV", x: -18, y: 4 },
  { id: "MERIL", x: -60, y: 22 },
  { id: "TALUS", x: -125, y: 40 },
  { id: "BIRKA", x: -200, y: 38 },
  { id: "SOREL", x: -290, y: 10 },
  { id: "VANDO", x: -380, y: -20 },
];
export const NAVAIDS = [
  { id: "BRN", kind: "VOR", freq: "114.30", x: -40, y: -8 },
  { id: "KLM", kind: "VOR", freq: "116.90", x: -170, y: 60 },
  { id: "OL", kind: "NDB", freq: "352", x: 6, y: 0 },
];
// destination runway for the ILS approach: threshold at origin, QFU 270 (landing westward)
export const RWY = { id: "27", qfu: 270, x: 0, y: 0, elev: 0, ils: "IBR", freq: "110.30", crs: 270, gs: 3 };

// ------------------------------------------------------------ scenarios
const base = () => ({
  t: 0,
  phase: "cruise",
  x: -120, y: 38, // NM
  alt: 35000, vs: 0, cas: 270, hdg: 270, bank: 0, pitch: 2.5, gamma: 0, alpha: 2.5, beta: 0,
  onGround: false,
  gw: 230000, cg: 29.5, fuel: 72000,
  fuelL: 28000, fuelR: 28000, fuelC: 16000,
  config: 0, gear: 0, speedbrake: 0,
  n1: [84, 84], n1cmd: [84, 84], n2: [93, 93], egt: [640, 640], ff: [3100, 3100], oilP: [55, 55], oilT: [110, 110],
  engRunning: [true, true],
  isaDev: 5, wind: { dir: 300, spd: 60 }, qnh: 1013, std: true, transAlt: 5000,
  // autoflight
  ap: true, athr: true, fd: true,
  lat: "NAV", vert: "ALT CRZ", latArm: "", vertArm: "", athrMode: "MACH",
  spdMgd: true, spdTgt: 270, machTgt: 0.85, useMach: true,
  hdgTgt: 270, altTgt: 35000, vsTgt: 0, wptIdx: 4,
  // manual inputs (used when AP off / A/THR off)
  stickPitch: 2.5, stickBank: 0, lever: 0.7,
  // ILS
  ilsTuned: false, loc: null, gsDev: null, dme: null,
  // failures
  fail: { eng2: false, pitot1: false, hydG: false },
  pitot1Frozen: null,
  // systems
  hyd: { G: 5000, Y: 5000 },
  ecam: [],
  sdPage: "CRUISE",
  ndMode: "ARC", ndRange: 80,
  traffic: [
    { x: -100, y: 47, alt: 36000, trk: 90, gs: 460 },
    { x: -150, y: 20, alt: 33000, trk: 60, gs: 430 },
  ],
  minimum: 200,
  v1: null, vr: null, v2: null, flex: null,
  ldgMemo: false, toMemo: false,
  utc0: 14 * 3600 + 32 * 60,
});

export const SCENARIOS = {
  ground: () => ({
    ...base(), phase: "ground", x: 12, y: 0, alt: 0, cas: 0, hdg: 270, pitch: 0, alpha: 0, gamma: 0,
    onGround: true, gw: 255000, fuel: 85000, fuelL: 32000, fuelR: 32000, fuelC: 21000, config: 2, gear: 1,
    n1: [20, 20], n1cmd: [20, 20], egt: [420, 420], ff: [380, 380], n2: [62, 62],
    std: false, qnh: 1008, altTgt: 5000, ap: false, athr: false, lat: "", vert: "", athrMode: "", lever: 0,
    spdMgd: true, spdTgt: 150, useMach: false, hdgTgt: 270, wptIdx: 1, isaDev: 0, wind: { dir: 250, spd: 12 },
    v1: 148, vr: 152, v2: 157, flex: 52, toMemo: true, sdPage: "WHEEL", ndRange: 10, traffic: [],
  }),
  takeoff: () => ({ ...SCENARIOS.ground(), phase: "takeoff", sdPage: "ENG" }),
  climb: () => ({
    ...base(), phase: "climb", x: -45, y: 16, alt: 14000, vs: 1900, cas: 300, hdg: 290, pitch: 4.8, gamma: 3,
    gw: 250000, fuel: 80000, fuelL: 30000, fuelR: 30000, fuelC: 20000, std: true, altTgt: 35000, vert: "CLB", athrMode: "THR CLB",
    vertArm: "ALT", spdTgt: 300, useMach: false, machTgt: 0.85, wptIdx: 2, isaDev: 0, wind: { dir: 280, spd: 35 }, ndRange: 40,
    n1: [90, 90], n1cmd: [90, 90], egt: [790, 790], ff: [5200, 5200], sdPage: "ENG",
    traffic: [{ x: -30, y: 10, alt: 15000, trk: 120, gs: 280 }, { x: -70, y: 30, alt: 13000, trk: 250, gs: 300 }],
  }),
  cruise: () => { const b = base(); b.cas = machToCas(0.85, 35000, 5); return b; },
  approach: () => ({
    ...base(), phase: "approach", x: 14, y: 0.5, alt: 4420, vs: 0, cas: 170, hdg: 270, pitch: 3, gamma: 0,
    gw: 190000, fuel: 9500, fuelL: 4750, fuelR: 4750, fuelC: 0, config: 2, gear: 0, std: false, qnh: 1008,
    altTgt: 3000, lat: "LOC", vert: "G/S", latArm: "", vertArm: "", athrMode: "SPEED", spdMgd: true, spdTgt: 140,
    useMach: false, hdgTgt: 270, ilsTuned: true, isaDev: 0, wind: { dir: 240, spd: 18 }, ndMode: "ROSE ILS", ndRange: 20,
    n1: [55, 55], n1cmd: [55, 55], egt: [560, 560], ff: [1400, 1400], sdPage: "WHEEL", ldgMemo: true, traffic: [],
    wptIdx: 0,
  }),
};

// ------------------------------------------------------------ helpers exposed to displays
export function speeds(s) {
  const cfg = CONFIGS[s.config];
  const W = s.gw * G;
  // stall speed (1 g, CAS ≈ EAS at low altitude), α-prot and α-max, VLS, VMAX
  const vs1g = Math.sqrt((2 * W) / (1.225 * S * cfg.clmax)) / KT;
  const nz = 1 / Math.cos(s.bank * D2R);
  const vsNow = vs1g * Math.sqrt(nz);
  const vmoMmo = Math.min(VMO, machToCas(MMO, s.alt, s.isaDev));
  let vmax = Math.min(vmoMmo, cfg.vfe);
  if (s.gear) vmax = Math.min(vmax, 280);
  const clean = CONFIGS[0];
  const vsClean = Math.sqrt((2 * W) / (1.225 * S * clean.clmax)) / KT;
  return {
    vs1g, vsNow,
    vaprot: vsNow * 1.11,
    vamax: vsNow * 1.04,
    vls: vs1g * (s.config === 0 ? 1.28 : 1.23),
    vmax, vmoMmo,
    greenDot: vsClean * 1.55,
    sSpeed: Math.sqrt((2 * W) / (1.225 * S * CONFIGS[1].clmax)) / KT * 1.23,
    fSpeed: Math.sqrt((2 * W) / (1.225 * S * CONFIGS[3].clmax)) / KT * 1.23,
    vfeNext: CONFIGS[Math.min(s.config + 1, CONFIGS.length - 1)].vfe,
  };
}

// ------------------------------------------------------------ simulation
export function createSim(initial = "cruise") {
  let s = SCENARIOS[initial]();
  let scenario = initial;
  let script = 0; // time inside the scripted phase
  const listeners = new Set();

  const set = (patch) => Object.assign(s, patch);
  const load = (name) => {
    const fail = s?.fail ?? { eng2: false, pitot1: false, hydG: false };
    const nd = s ? { ndMode: s.ndMode, ndRange: s.ndRange } : {};
    s = SCENARIOS[name]();
    scenario = name;
    script = 0;
    s.fail = { eng2: false, pitot1: false, hydG: false };
    void fail;
    void nd;
    listeners.forEach((f) => f("scenario"));
  };

  // ---- derived air data. ADR1 (captain) can have a blocked pitot; ADR2 (first officer) is sound.
  const airData = () => {
    const atm = atmosphere(s.alt, s.isaDev);
    const qc = qcFromCas(Math.max(s.cas, 0));
    const mach = machFromQc(qc, atm.p);
    const tas = mach * atm.a;
    let cas1 = s.cas;
    if (s.fail.pitot1 && s.pitot1Frozen != null) {
      const qc1 = Math.max(s.pitot1Frozen - atm.p, 0);
      cas1 = casFromQc(qc1);
    }
    const mach1 = machFromQc(qcFromCas(cas1), atm.p);
    const sat = atm.T - 273.15;
    const tat = sat * 1 + (atm.T * 0.2 * mach * mach); // recovery factor ≈ 1
    return { atm, mach, tas, cas1, mach1, sat, tat };
  };

  const indicatedAlt = (alt) => {
    if (s.std) return alt;
    // QNH correction: ≈ 27 ft per hPa
    return alt + (s.qnh - 1013.25) * 27.3;
  };

  function windComponents(trk) {
    const w = s.wind;
    const rel = (w.dir - trk) * D2R;
    return { head: w.spd * Math.cos(rel), cross: w.spd * Math.sin(rel) };
  }

  // ---------------------------------------------------------- per-step logic
  function step(dt) {
    const cas0 = s.cas;
    s.t += dt;
    script += dt;
    const cfg = CONFIGS[s.config];
    const ad = airData();
    const W = s.gw * G;

    // ---------------- failures
    if (s.fail.pitot1 && s.pitot1Frozen == null) s.pitot1Frozen = ad.atm.p + qcFromCas(s.cas);
    if (!s.fail.pitot1) s.pitot1Frozen = null;
    s.engRunning[1] = !s.fail.eng2;
    s.hyd.G = approach(s.hyd.G, s.fail.hydG ? 0 : s.engRunning[0] || s.engRunning[1] ? 5000 : 0, 2500, dt);
    s.hyd.Y = approach(s.hyd.Y, s.engRunning[1] || s.engRunning[0] ? 5000 : 0, 2500, dt);

    // ---------------- scripted phases (takeoff, approach)
    if (scenario === "takeoff") takeoffScript(dt, ad);
    if (scenario === "approach") approachScript(dt);

    // ---------------- lateral
    const sp = speeds(s);
    if (!s.onGround) {
      let bankCmd = s.stickBank;
      if (s.ap || s.pilotFD) {
        let hdgWanted = s.hdgTgt;
        if (s.lat === "NAV") {
          const wp = WAYPOINTS[s.wptIdx];
          if (wp) {
            const brg = wrap360(Math.atan2(wp.x - s.x, wp.y - s.y) / D2R);
            const dist = Math.hypot(wp.x - s.x, wp.y - s.y);
            hdgWanted = brg + driftAngle(brg, ad.tas);
            if (dist < 2.5 && s.wptIdx < WAYPOINTS.length - 1) s.wptIdx++;
          }
        } else if (s.lat === "LOC" || s.lat === "LOC*" || s.lat === "RWY TRK") {
          const dev = locDevDeg();
          const crs = RWY.crs;
          hdgWanted = crs - clamp(dev * 6, -30, 30) + driftAngle(crs, ad.tas);
        }
        const err = angDiff(hdgWanted, s.hdg);
        bankCmd = clamp(err * 1.4, -25, 25);
      }
      s.bankCmd = bankCmd;
      s.bank = approach(s.bank, bankCmd, 5, dt);
      const tasMs = Math.max(ad.tas, 60) * KT;
      const turnRate = ((G * Math.tan(s.bank * D2R)) / tasMs) / D2R; // deg/s
      s.hdg = wrap360(s.hdg + turnRate * dt);
    } else {
      s.bank = approach(s.bank, 0, 5, dt);
    }

    // ---------------- engines: target N1
    const tw = (n1, i) => (s.engRunning[i] ? thrustFrac(n1) * ENGINE_TMAX * Math.min(1, (ad.atm.rho / 1.225) ** 0.75) * (1 - 0.25 * Math.min(ad.mach, 0.9)) : 0);
    const idle = s.onGround ? N1_IDLE_GROUND : N1_IDLE_FLIGHT;
    const nz = 1 / Math.cos(s.bank * D2R);
    const ld = cfg.ld * (s.gear ? 0.88 : 1) * (s.speedbrake ? 0.75 : 1);
    const dragW = s.onGround ? 0.015 + (s.cas / 300) ** 2 * 0.02 : (1 / ld) * (0.75 + 0.25 * nz * nz) * dragShape(s.cas, sp);
    const thrustFor = (twRatio) => {
      // per-engine N1 that gives the total thrust/weight ratio wanted
      const engines = (s.engRunning[0] ? 1 : 0) + (s.engRunning[1] ? 1 : 0);
      if (!engines) return idle;
      const per = (twRatio * W) / engines;
      const avail = ENGINE_TMAX * Math.min(1, (ad.atm.rho / 1.225) ** 0.75) * (1 - 0.25 * Math.min(ad.mach, 0.9));
      return clamp(n1FromFrac(per / avail), idle, 100);
    };
    const climbLimit = N1_CLB(s.alt);
    const togaLimit = N1_TOGA(s.alt);

    // speed target
    let vTgt = s.spdTgt;
    if (s.useMach) vTgt = machToCas(s.machTgt, s.alt, s.isaDev);
    if (s.spdMgd && s.phase === "approach") vTgt = Math.max(s.spdTgt, sp.vls + 5);

    const g = 19.0626; // g in kt/s
    let n1c = s.n1cmd[0];
    let gamma = s.gamma;
    const speedOnPitch = ["CLB", "OP CLB", "DES", "OP DES", "SRS", "SRS GA"].includes(s.vert);

    if (!s.onGround) {
      if ((s.ap || s.pilotFD) && s.vert) {
        // vertical path modes
        if (speedOnPitch) {
          const climbing = s.vert.includes("CLB") || s.vert.startsWith("SRS");
          n1c = s.athr || s.vert.startsWith("SRS") ? (climbing ? (s.vert.startsWith("SRS") ? s.n1cmd[0] : climbLimit) : idle) : n1FromLever(s.lever);
          const thrustW = (tw(s.n1[0], 0) + tw(s.n1[1], 1)) / W;
          const sinG = thrustW - dragW - clamp((vTgt - s.cas) * 0.04, -0.04, 0.04);
          gamma = Math.asin(clamp(sinG, -0.2, 0.3)) / D2R;
          // altitude capture
          const dh = s.altTgt - s.alt;
          if (s.vertArm === "ALT" && Math.abs(dh) < Math.max(Math.abs(s.vs) * 0.12, 150)) {
            s.vert = "ALT*";
            s.vertArm = "";
            if (s.athr) s.athrMode = s.useMach ? "MACH" : "SPEED";
          }
        } else if (s.vert === "ALT*" || s.vert === "ALT" || s.vert === "ALT CRZ") {
          const dh = s.altTgt - s.alt;
          const vsWanted = clamp(dh * 2.2, -2500, 2500);
          gamma = Math.asin(clamp((vsWanted * FT / 60) / (ad.tas * KT || 1), -0.2, 0.2)) / D2R;
          if (s.vert === "ALT*" && Math.abs(dh) < 20) s.vert = s.altTgt >= 30000 && s.phase === "cruise" ? "ALT CRZ" : "ALT";
        } else if (s.vert.startsWith("V/S")) {
          gamma = Math.asin(clamp((s.vsTgt * FT / 60) / (ad.tas * KT || 1), -0.2, 0.2)) / D2R;
          const dh = s.altTgt - s.alt;
          if (Math.sign(dh) === Math.sign(s.vsTgt) && Math.abs(dh) < Math.max(Math.abs(s.vs) * 0.12, 150)) {
            s.vert = "ALT*";
            s.vertArm = "";
          }
        } else if (s.vert === "G/S" || s.vert === "G/S*" || s.vert === "LAND" || s.vert === "FLARE") {
          const gsErr = gsDevDeg();
          s.gsInt = clamp((s.gsInt ?? 0) - gsErr * dt * 0.15, -1, 1);
          gamma = -RWY.gs + clamp(-gsErr * 4 + s.gsInt, -1.5, 1.5);
          if (s.vert === "FLARE") gamma = clamp(-(s.alt - RWY.elev) / 60 * 3, -3, 0);
        }
        if (!speedOnPitch && s.athr) {
          const want = dragW + Math.sin(gamma * D2R) + clamp((vTgt - s.cas) * 0.01, -0.03, 0.06);
          n1c = clamp(thrustFor(want), idle, s.vert === "FLARE" ? idle : climbLimit);
        } else if (!speedOnPitch) n1c = n1FromLever(s.lever);
        s.pitchCmd = gamma + s.alpha;
        s.pitch = approach(s.pitch, s.pitchCmd, 3, dt);
      } else {
        // manual flight: the stick sets the pitch attitude, the flight path follows
        s.pitchCmd = s.stickPitch;
        s.pitch = approach(s.pitch, s.stickPitch, 3, dt);
        gamma = s.pitch - s.alpha;
        if (s.athr) {
          const want = dragW + Math.sin(gamma * D2R) + clamp((vTgt - s.cas) * 0.01, -0.03, 0.06);
          n1c = clamp(thrustFor(want), idle, climbLimit);
        } else n1c = n1FromLever(s.lever);
      }
    } else {
      n1c = s.athr && s.athrMode === "MAN TOGA" ? togaLimit : s.athrMode === "MAN FLX" ? climbLimit + 2 : n1FromLever(s.lever);
      if (scenario === "takeoff" && s.athrMode) n1c = s.athrMode === "MAN TOGA" ? togaLimit : 90.5;
    }
    // alpha floor: very low speed → TOGA
    if (!s.onGround && s.cas < sp.vaprot && s.cas > 40) {
      s.athrMode = "A.FLOOR";
      n1c = togaLimit;
    } else if (s.athrMode === "A.FLOOR" && s.cas > sp.vls) s.athrMode = "TOGA LK";

    // spool
    for (let i = 0; i < 2; i++) {
      const cmd = s.engRunning[i] ? n1c : 0;
      s.n1cmd[i] = cmd;
      const target = s.engRunning[i] ? cmd : Math.min(s.n1[i], ad.tas > 100 ? 18 : 0); // windmilling
      s.n1[i] = approach(s.n1[i], target, s.engRunning[i] ? 6 + Math.abs(target - s.n1[i]) * 0.4 : 4, dt);
      s.n2[i] = s.engRunning[i] ? 60 + s.n1[i] * 0.38 : approach(s.n2[i], ad.tas > 100 ? 25 : 0, 4, dt);
      s.egt[i] = s.engRunning[i] ? approach(s.egt[i], 380 + (s.n1[i] - 20) * 6.2 + s.isaDev * 3, 25, dt) : approach(s.egt[i], 120, 15, dt);
      const thrust = tw(s.n1[i], i);
      const tsfc = 0.033 + 0.023 * Math.min(s.alt, 39000) / 39000; // kg per N per hour
      s.ff[i] = s.engRunning[i] ? approach(s.ff[i], 250 + thrust * tsfc, 2000, dt) : 0;
      s.oilP[i] = s.engRunning[i] ? 30 + s.n2[i] * 0.4 : approach(s.oilP[i], 0, 10, dt);
    }

    // ---------------- energy equation
    const thrustW = (tw(s.n1[0], 0) + tw(s.n1[1], 1)) / W;
    if (s.onGround) {
      const brake = s.phase === "ground" ? 0.4 : 0;
      const acc = g * (thrustW - dragW - brake) - (s.cas <= 0.1 && thrustW < 0.05 ? 0 : 0);
      s.cas = Math.max(0, s.cas + acc * dt);
      gamma = 0;
    } else {
      const acc = g * (thrustW - dragW - Math.sin(gamma * D2R));
      s.cas = Math.max(0, s.cas + acc * dt * (s.cas / Math.max(ad.tas, 1)) ** 0); // dV in CAS ≈ dV in TAS × CAS/TAS, kept simple
    }
    s.gamma = gamma;
    // angle of attack from the lift equation (n·W = q S CL)
    const easMs = Math.max(s.cas, 60) * KT;
    const q = 0.5 * 1.225 * easMs * easMs;
    const cl = (W * nz) / (q * S);
    const alphaTarget = s.onGround && s.cas < (s.vr ?? 0) ? 0 : cfg.a0 + cl / 0.12;
    s.clRatio = cl / cfg.clmax;
    s.alpha = s.onGround ? 0 : approach(s.alpha, clamp(alphaTarget, -5, 18), 4, dt);
    if (s.onGround) {
      s.pitch = approach(s.pitch, s.pitchGround ?? 0, 3, dt);
      s.pitchCmd = s.phase === "takeoff" && s.athrMode ? (s.cas > (s.vr ?? 999) ? 15 : 0) : 0;
    }

    // ---------------- integrate position
    const tas = airData().tas;
    const vsFtMin = s.onGround ? 0 : Math.sin(gamma * D2R) * tas * KT / FT * 60;
    s.vs = approach(s.vs, vsFtMin, 4000, dt);
    s.alt = Math.max(RWY.elev, s.alt + (s.vs / 60) * dt);
    const trk = track(tas);
    const gs = groundSpeed(tas);
    s.x += Math.sin(trk * D2R) * gs * dt / 3600;
    s.y += Math.cos(trk * D2R) * gs * dt / 3600;
    for (const tr of s.traffic) {
      tr.x += Math.sin(tr.trk * D2R) * tr.gs * dt / 3600;
      tr.y += Math.cos(tr.trk * D2R) * tr.gs * dt / 3600;
    }

    // ---------------- fuel
    const burn = ((s.ff[0] + s.ff[1]) / 3600) * dt;
    s.fuel = Math.max(0, s.fuel - burn);
    if (s.fuelC > 0) s.fuelC = Math.max(0, s.fuelC - burn);
    else {
      s.fuelL = Math.max(0, s.fuelL - burn / 2);
      s.fuelR = Math.max(0, s.fuelR - burn / 2);
    }
    s.gw -= burn;

    // ---------------- ILS
    if (s.ilsTuned) {
      s.loc = locDevDeg() / 0.8; // dots (1 dot ≈ 0.8°)
      s.gsDev = gsDevDeg() / 0.35; // dots (1 dot ≈ 0.35°)
      s.dme = Math.hypot(s.x - RWY.x, s.y - RWY.y);
    } else s.loc = s.gsDev = s.dme = null;

    // speed trend (kt/s), filtered
    s.casDot = (s.casDot ?? 0) + (((s.cas - cas0) / dt) - (s.casDot ?? 0)) * Math.min(1, dt * 1.5);
    // cabin pressure (schedule: max 6000 ft cabin at cruise)
    s.cabAlt = approach(s.cabAlt ?? clamp(s.alt * 0.16, 0, 6000), s.onGround ? RWY.elev : clamp(s.alt * 0.16, 0, 6000), 8, dt);

    // ---------------- ECAM
    buildEcam(ad, sp);
  }

  function dragShape(cas, sp) {
    // drag rises below green dot (induced) and close to MMO (wave drag), minimum around green dot
    const x = cas / Math.max(sp.greenDot, 100);
    return 0.85 + 0.15 * (x < 1 ? (1 / x) ** 2 : x ** 2 * 0.6 + 0.4);
  }

  function n1FromLever(l) {
    // 0 = IDLE, 0.6 = CL detent, 0.8 = FLX/MCT, 1 = TOGA
    const idle = s.onGround ? N1_IDLE_GROUND : N1_IDLE_FLIGHT;
    if (l <= 0.6) return idle + (N1_CLB(s.alt) - idle) * (l / 0.6);
    if (l <= 0.8) return N1_CLB(s.alt) + (l - 0.6) / 0.2 * 3;
    return N1_CLB(s.alt) + 3 + (l - 0.8) / 0.2 * (N1_TOGA(s.alt) - N1_CLB(s.alt) - 3);
  }

  function driftAngle(trk, tas) {
    const { cross } = windComponents(trk);
    return Math.asin(clamp(cross / Math.max(tas, 60), -0.5, 0.5)) / D2R;
  }
  function track(tas) {
    // air vector + wind vector
    const vx = Math.sin(s.hdg * D2R) * tas - Math.sin(s.wind.dir * D2R) * s.wind.spd;
    const vy = Math.cos(s.hdg * D2R) * tas - Math.cos(s.wind.dir * D2R) * s.wind.spd;
    if (tas < 30) return s.hdg;
    return wrap360(Math.atan2(vx, vy) / D2R);
  }
  function groundSpeed(tas) {
    if (s.onGround) return s.cas;
    const vx = Math.sin(s.hdg * D2R) * tas - Math.sin(s.wind.dir * D2R) * s.wind.spd;
    const vy = Math.cos(s.hdg * D2R) * tas - Math.cos(s.wind.dir * D2R) * s.wind.spd;
    return Math.hypot(vx, vy);
  }
  function locDevDeg() {
    // angle between the localiser course and the bearing from the antenna (2.2 NM beyond the threshold) to the aircraft
    const ax = RWY.x + 2.2 * Math.sin(RWY.crs * D2R);
    const ay = RWY.y + 2.2 * Math.cos(RWY.crs * D2R);
    const brgFromAnt = Math.atan2(s.x - ax, s.y - ay) / D2R; // bearing antenna → aircraft
    const recip = wrap360(RWY.crs + 180);
    return angDiff(brgFromAnt, recip) * -1; // >0: aircraft right of course → fly left
  }
  function gsDevDeg() {
    // glide path origin ≈ 1000 ft past the threshold
    const d = Math.max(Math.hypot(s.x - RWY.x, s.y - RWY.y) + 0.16, 0.05) * 6076;
    const ang = Math.atan2(s.alt - RWY.elev, d) / D2R;
    return ang - RWY.gs; // >0: above the glide path
  }

  // ---------------- scripted take-off
  function takeoffScript(dt, ad) {
    const sp = speeds(s);
    if (script < 3) {
      s.toMemo = true;
      return;
    }
    if (s.onGround) {
      s.toMemo = false;
      if (!s.athrMode) {
        s.athrMode = "MAN FLX";
        s.athr = true;
        s.lat = "RWY";
        s.vert = "SRS";
        s.latArm = "NAV";
        s.vertArm = "CLB";
        s.fd = true;
        s.lever = 0.8;
      }
      if (s.cas >= s.vr) {
        s.pitchGround = Math.min((s.pitchGround ?? 0) + 3 * dt, 15);
        if (s.pitchGround > 8 && s.cas > s.vr + 6) {
          s.onGround = false;
          s.pitch = s.pitchGround;
          s.gamma = 1;
          s.pilotFD = true; // the pilot follows the flight director until the AP is engaged
        }
      }
      return;
    }
    // airborne: SRS until acceleration altitude, then CLB
    if (s.alt > 30 && s.gear && s.vs > 300) s.gear = 0;
    if (s.vert === "SRS") {
      s.spdTgt = s.v2 + 10;
      if (s.alt > 1500) {
        s.athrMode = "THR CLB";
        s.lever = 0.6;
        s.vert = "CLB";
        s.vertArm = "ALT";
        s.lat = "NAV";
        s.latArm = "";
        s.altTgt = 15000;
        s.ap = true;
        s.pilotFD = false;
        s.spdTgt = 250;
      }
    }
    if (s.vert === "CLB" && s.cas > sp.sSpeed - 5 && s.config > 0 && s.alt > 1800) s.config = s.cas > sp.sSpeed + 10 ? 0 : s.config > 1 ? 1 : s.config;
    if (s.vert === "CLB" && s.cas > sp.greenDot - 30 && s.config === 1) s.config = 0;
    if (s.alt > 4500 && !s.std) s.std = true;
    void ad;
  }

  // ---------------- scripted approach (LOC/GS tracking, configuration, flare)
  function approachScript() {
    const sp = speeds(s);
    const d = Math.hypot(s.x, s.y);
    if (d < 11 && s.config < 3) s.config = 3;
    if (d < 9 && !s.gear) s.gear = 1;
    if (d < 7 && s.config < 5) s.config = 5;
    s.spdTgt = Math.round(sp.vls + 5);
    const ra = s.alt - RWY.elev;
    if (ra < 400 && s.vert === "G/S") s.vert = "LAND";
    if (ra < 40 && s.vert === "LAND") {
      s.vert = "FLARE";
      s.athrMode = "IDLE";
    }
    if (ra <= 1 && !s.onGround) {
      s.onGround = true;
      s.spoilers = 1;
      s.athr = false;
      s.lever = 0;
      s.vert = "ROLL OUT";
      s.lat = "ROLL OUT";
    }
    if (s.onGround && (s.cas < 40 || s.t > 400)) Object.assign(s, SCENARIOS.approach(), { fail: s.fail });
  }

  // ---------------- ECAM (warnings, cautions, memos)
  function buildEcam(ad, sp) {
    const w = [];
    if (s.fail.eng2) {
      w.push({ c: "amber", t: "ENG 2 FAIL" }, { c: "cyan", t: "- ENG 2 THR LEVER........IDLE" }, { c: "cyan", t: "- ENG 2 MASTER............OFF" }, { c: "white", t: "  .IF DAMAGE:" }, { c: "cyan", t: "- ENG 2 FIRE P/B.......PUSH" });
    }
    if (s.fail.hydG) w.push({ c: "amber", t: "HYD G SYS LO PR" }, { c: "cyan", t: "- G ENG 1+2 PUMPS.......OFF" }, { c: "white", t: "  FOR LDG: USE FLAP 3" });
    if (s.fail.pitot1 && Math.abs(ad.cas1 - s.cas) > 10) w.push({ c: "amber", t: "NAV IAS DISCREPANCY" }, { c: "cyan", t: "- AIR DATA SWTG.....AS RQRD" });
    if (s.cas > sp.vmax + 4 && !s.onGround) w.unshift({ c: "red", t: "OVERSPEED" }, { c: "cyan", t: `- VMAX..................${Math.round(sp.vmax)}` });
    if (!s.onGround && s.clRatio > 0.97) w.unshift({ c: "red", t: "STALL" });
    s.ecam = w;
    const memo = [];
    if (s.toMemo) memo.push("T.O AUTO BRK..MAX", "SIGNS ON", "CABIN CHECK", "SPLRS ARM", `FLAPS T.O`, "T.O CONFIG..TEST");
    else if (s.ldgMemo && s.phase === "approach") memo.push(`LDG GEAR ${s.gear ? "DN" : "....DN"}`, "SIGNS ON", "CABIN READY", "SPLRS ARM", `FLAPS ${s.config === 5 ? "FULL" : ".....FULL"}`);
    else {
      if (s.onGround) memo.push("PARK BRK");
      if (s.alt < 10000 || s.phase === "takeoff") memo.push("SEAT BELTS");
      if (s.phase === "cruise") memo.push("");
    }
    if (s.fail.eng2 || s.fail.hydG) memo.push("LAND ASAP");
    s.memo = memo;
  }

  // ---------------------------------------------------------- public API
  const api = {
    get state() {
      return s;
    },
    get scenario() {
      return scenario;
    },
    load,
    set,
    step,
    airData,
    speeds: () => speeds(s),
    indicatedAlt,
    track: () => track(airData().tas),
    groundSpeed: () => groundSpeed(airData().tas),
    driftAngle,
    onChange(f) {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    toggleFail(id) {
      s.fail[id] = !s.fail[id];
      if (id === "hydG" && s.fail.hydG) s.sdPage = "HYD";
      if (id === "eng2" && s.fail.eng2) s.sdPage = "ENG";
      listeners.forEach((f) => f("fail"));
    },
    // FCU actions
    fcu(action, v) {
      if (action === "ap") {
        s.ap = !s.ap;
        if (s.ap && !s.vert) {
          s.vert = Math.abs(s.altTgt - s.alt) < 100 ? "ALT" : s.altTgt > s.alt ? "OP CLB" : "OP DES";
          if (s.vert !== "ALT") s.vertArm = "ALT";
          s.lat = "HDG";
          s.hdgTgt = Math.round(s.hdg);
        }
        if (s.ap && s.onGround) s.ap = false;
        s.stickPitch = s.pitch;
        s.stickBank = 0;
      }
      if (action === "athr") {
        s.athr = !s.athr;
        if (s.athr && !s.athrMode) s.athrMode = s.useMach ? "MACH" : "SPEED";
        if (!s.athr) s.lever = clamp((s.n1[0] - 20) / 72 * 0.6, 0, 1);
      }
      if (action === "spd") {
        s.spdMgd = false;
        if (s.useMach) s.machTgt = clamp(Math.round((s.machTgt + v * 0.01) * 100) / 100, 0.5, 0.89);
        else s.spdTgt = clamp(s.spdTgt + v, 100, 340);
      }
      if (action === "spdmach") {
        s.useMach = !s.useMach;
        if (s.useMach) s.machTgt = Math.round(casToMach(s.spdTgt, s.alt, s.isaDev) * 100) / 100;
        else s.spdTgt = Math.round(machToCas(s.machTgt, s.alt, s.isaDev));
        if (s.athr && ["SPEED", "MACH"].includes(s.athrMode)) s.athrMode = s.useMach ? "MACH" : "SPEED";
      }
      if (action === "hdg") {
        s.hdgTgt = wrap360(Math.round(s.hdgTgt + v));
        if (s.lat === "NAV" || s.lat === "LOC" || s.lat === "") s.lat = "HDG";
      }
      if (action === "alt") s.altTgt = clamp(s.altTgt + v, 0, 43000);
      if (action === "altpull") {
        const dh = s.altTgt - s.alt;
        if (Math.abs(dh) < 100) return;
        s.vert = dh > 0 ? "OP CLB" : "OP DES";
        s.vertArm = "ALT";
        if (s.athr) s.athrMode = dh > 0 ? "THR CLB" : "THR IDLE";
      }
      if (action === "vs") {
        s.vsTgt = clamp(s.vsTgt + v, -6000, 6000);
        s.vert = `V/S`;
        s.vertArm = "ALT";
        if (s.athr) s.athrMode = s.useMach ? "MACH" : "SPEED";
      }
      if (action === "nav") s.lat = "NAV";
      if (action === "std") s.std = !s.std;
      if (action === "qnh") {
        s.std = false;
        s.qnh = clamp(s.qnh + v, 950, 1050);
      }
      if (action === "ndmode") s.ndMode = s.ndMode === "ARC" ? "ROSE NAV" : s.ndMode === "ROSE NAV" ? "ROSE ILS" : "ARC";
      if (action === "ndrange") {
        const r = [10, 20, 40, 80, 160, 320];
        s.ndRange = r[clamp(r.indexOf(s.ndRange) + v, 0, r.length - 1)];
      }
      if (action === "sd") s.sdPage = v;
      if (action === "config") s.config = clamp(s.config + v, 0, CONFIGS.length - 1);
      if (action === "gear") s.gear = s.gear ? 0 : 1;
      if (action === "speedbrake") s.speedbrake = s.speedbrake ? 0 : 1;
      if (action === "pitch") s.stickPitch = clamp(v, -10, 25);
      if (action === "bank") s.stickBank = clamp(v, -45, 45);
      if (action === "lever") s.lever = clamp(v, 0, 1);
      listeners.forEach((f) => f("fcu"));
    },
  };
  return api;
}
