// Flight-deck display formats drawn on 2D canvases from the flight model. The layouts follow the
// usual conventions of a modern glass cockpit (colours, tapes, scales, mode annunciators) so that
// a student recognises what a real screen shows; they are simplified and carry no brand.
//
// Colour code: green = active / measured, cyan = armed / selected by the crew, magenta = managed
// target or flight-plan, white = labels and status, amber = caution, red = warning, yellow = fixed
// aircraft references.
import { speeds, CONFIGS, WAYPOINTS, NAVAIDS, RWY, atmosphere } from "./sim.js";

export const C = {
  bg: "#05070b",
  green: "#21e26a",
  cyan: "#2fd8ff",
  magenta: "#ff4ce0",
  white: "#f2f4f7",
  amber: "#ffa31a",
  red: "#ff2a2a",
  yellow: "#ffe11a",
  grey: "#4e5662",
  sky: "#1d72d6",
  ground: "#8a5a2b",
  tape: "#4a4f58",
};
const D2R = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap360 = (a) => ((a % 360) + 360) % 360;
const angDiff = (a, b) => ((a - b + 540) % 360) - 180;
const pad = (n, w) => String(Math.round(n)).padStart(w, "0");
const FONT = (px, w = 600) => `${w} ${px}px "B612 Mono", "DejaVu Sans Mono", ui-monospace, Menlo, Consolas, monospace`;

function text(ctx, s, x, y, col, px = 22, align = "center", base = "middle") {
  ctx.fillStyle = col;
  ctx.font = FONT(px);
  ctx.textAlign = align;
  ctx.textBaseline = base;
  ctx.fillText(s, x, y);
}
function line(ctx, pts, col, w = 2) {
  ctx.strokeStyle = col;
  ctx.lineWidth = w;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
}
function poly(ctx, pts, fill, stroke, w = 2) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = w;
    ctx.stroke();
  }
}
function box(ctx, x, y, w, h, col, lw = 2) {
  ctx.strokeStyle = col;
  ctx.lineWidth = lw;
  ctx.strokeRect(x, y, w, h);
}
function clear(ctx, W, H) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
}
// thin numbered marker used by the annotation mode
export function marker(ctx, n, x, y) {
  ctx.save();
  ctx.fillStyle = "#ffd400";
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  text(ctx, String(n), x, y + 1, "#000", 20);
  ctx.restore();
}

// ================================================================ PFD
// side: 1 = captain (air data 1), 2 = first officer (air data 2)
export function drawPFD(ctx, W, H, sim, side = 1) {
  const s = sim.state;
  const ad = sim.airData();
  const sp = speeds(s);
  const cas = side === 1 ? ad.cas1 : s.cas;
  const mach = side === 1 ? ad.mach1 : ad.mach;
  clear(ctx, W, H);
  ctx.save();
  ctx.scale(W / 800, H / 800);

  // ---------- attitude
  const cx = 400, cy = 365, PX = 8; // 8 px per degree of pitch
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(250, 190);
  ctx.quadraticCurveTo(400, 160, 550, 190);
  ctx.lineTo(560, 540);
  ctx.quadraticCurveTo(400, 572, 240, 540);
  ctx.closePath();
  ctx.clip();
  ctx.translate(cx, cy);
  ctx.rotate(-s.bank * D2R);
  ctx.translate(0, s.pitch * PX);
  ctx.fillStyle = C.sky;
  ctx.fillRect(-600, -1200, 1200, 1200);
  ctx.fillStyle = C.ground;
  ctx.fillRect(-600, 0, 1200, 1200);
  line(ctx, [[-600, 0], [600, 0]], C.white, 3);
  // pitch ladder
  for (let p = -30; p <= 30; p += 2.5) {
    if (p === 0) continue;
    const y = -p * PX;
    const major = p % 10 === 0;
    const mid = p % 5 === 0;
    const half = major ? 70 : mid ? 40 : 18;
    if (Math.abs(p - s.pitch) > 22) continue;
    line(ctx, [[-half, y], [half, y]], C.white, 2.5);
    if (major) {
      text(ctx, String(Math.abs(p)), -half - 24, y, C.white, 20);
      text(ctx, String(Math.abs(p)), half + 24, y, C.white, 20);
    }
  }
  // heading marks on the horizon line (every 10°)
  for (let h = -40; h <= 40; h += 10) {
    const hh = Math.round(s.hdg / 10) * 10 + h;
    const x = angDiff(hh, s.hdg) * PX;
    line(ctx, [[x, 0], [x, 10]], C.white, 2);
  }
  ctx.restore();

  // bank scale (fixed) and roll index (moves with the aircraft)
  ctx.save();
  ctx.translate(cx, cy);
  const R = 165;
  for (const a of [-45, -30, -20, -10, 10, 20, 30, 45]) {
    const r1 = R, r2 = R + (Math.abs(a) === 30 || Math.abs(a) === 45 ? 18 : 11);
    const t = (a - 90) * D2R;
    line(ctx, [[Math.cos(t) * r1, Math.sin(t) * r1], [Math.cos(t) * r2, Math.sin(t) * r2]], C.white, 3);
  }
  ctx.beginPath();
  ctx.arc(0, 0, R, (-90 - 45) * D2R, (-90 + 45) * D2R);
  ctx.strokeStyle = C.white;
  ctx.lineWidth = 2;
  ctx.stroke();
  poly(ctx, [[0, -R], [-11, -R - 16], [11, -R - 16]], C.yellow); // fixed zero index
  ctx.rotate(-s.bank * D2R);
  poly(ctx, [[0, -R + 2], [-11, -R + 18], [11, -R + 18]], null, C.yellow, 3); // roll index
  // sideslip index under it
  const beta = clamp(s.beta * 4 + (s.fail.eng2 && !s.onGround ? 0 : 0), -30, 30);
  poly(ctx, [[-14 + beta, -R + 22], [14 + beta, -R + 22], [18 + beta, -R + 30], [-18 + beta, -R + 30]], null, C.yellow, 3);
  ctx.restore();

  // flight director bars
  if (s.fd && (s.ap || s.pilotFD || s.vert)) {
    const dp = clamp(((s.pitchCmd ?? s.pitch) - s.pitch) * PX, -120, 120);
    const db = clamp(((s.bankCmd ?? s.bank) - s.bank) * 4, -120, 120);
    line(ctx, [[cx - 110, cy - dp], [cx + 110, cy - dp]], C.green, 4);
    line(ctx, [[cx + db, cy - 110], [cx + db, cy + 110]], C.green, 4);
  }
  // aircraft symbol
  const wing = (dir) => {
    const x0 = cx + dir * 150, x1 = cx + dir * 55;
    poly(ctx, [[x0, cy - 5], [x1, cy - 5], [x1, cy + 22], [x1 - dir * 12, cy + 22], [x1 - dir * 12, cy + 7], [x0, cy + 7]], "#000", C.yellow, 4);
  };
  wing(-1);
  wing(1);
  poly(ctx, [[cx - 7, cy - 7], [cx + 7, cy - 7], [cx + 7, cy + 7], [cx - 7, cy + 7]], "#000", C.yellow, 4);

  // radio altitude
  const ra = s.alt - RWY.elev;
  if (ra < 2500 && (s.phase === "approach" || s.phase === "takeoff" || s.phase === "ground")) {
    const col = s.phase === "approach" && ra < s.minimum ? C.amber : C.green;
    text(ctx, String(ra < 50 ? Math.round(ra) : ra < 500 ? Math.round(ra / 5) * 5 : Math.round(ra / 10) * 10), cx, 520, col, 32);
  }
  // ILS deviations
  if (s.ilsTuned && s.loc != null) {
    for (const k of [-2, -1, 1, 2]) {
      ctx.beginPath();
      ctx.arc(cx + k * 55, 565, 6, 0, Math.PI * 2);
      ctx.strokeStyle = C.white;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(578, cy - k * 55, 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    line(ctx, [[cx, 553], [cx, 577]], C.yellow, 3);
    line(ctx, [[566, cy], [590, cy]], C.yellow, 3);
    const lx = cx - clamp(s.loc, -2.3, 2.3) * 55;
    poly(ctx, [[lx - 14, 565], [lx, 555], [lx + 14, 565], [lx, 575]], Math.abs(s.loc) < 2.3 ? C.magenta : null, C.magenta, 2);
    const gy = cy - clamp(-s.gsDev, -2.3, 2.3) * 55;
    poly(ctx, [[578, gy - 14], [588, gy], [578, gy + 14], [568, gy]], Math.abs(s.gsDev) < 2.3 ? C.magenta : null, C.magenta, 2);
    text(ctx, RWY.ils, 30, 690, C.magenta, 22, "left");
    text(ctx, RWY.freq, 30, 716, C.magenta, 22, "left");
    if (s.dme != null) text(ctx, `${s.dme.toFixed(1)} NM`, 30, 742, C.magenta, 22, "left");
  }

  // ---------- speed tape
  drawSpeedTape(ctx, s, sp, cas, mach);
  // ---------- altitude tape and V/S
  drawAltTape(ctx, s, sim.indicatedAlt(s.alt));
  drawVs(ctx, s);
  // ---------- heading tape
  drawHdgTape(ctx, s, sim.track());
  // ---------- FMA
  drawFMA(ctx, s);
  // ---------- baro reference
  if (s.std) {
    box(ctx, 640, 690, 84, 34, C.yellow, 2);
    text(ctx, "STD", 682, 707, C.cyan, 26);
  } else {
    text(ctx, "QNH", 625, 707, C.white, 22, "right");
    text(ctx, String(Math.round(s.qnh)), 635, 707, C.cyan, 26, "left");
  }
  if (s.phase === "approach") {
    text(ctx, "BARO", 640, 760, C.white, 18, "left");
    text(ctx, String(s.minimum), 700, 760, C.cyan, 20, "left");
  }
  // FD / ATT / SPD flags in case of loss of air data are not modelled; side label for the student
  text(ctx, side === 1 ? "ADR 1" : "ADR 2", 770, 790, C.grey, 14, "right");
  ctx.restore();
}

function drawSpeedTape(ctx, s, sp, cas, mach) {
  const x0 = 90, x1 = 200, yc = 365, PX = 4.2; // px per kt
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 185, x1 - x0, 360);
  ctx.clip();
  ctx.fillStyle = C.tape;
  ctx.fillRect(x0, 185, x1 - x0, 360);
  const y = (v) => yc - (v - cas) * PX;
  const vmin = Math.max(30, cas - 50);
  for (let v = Math.floor(vmin / 10) * 10; v <= cas + 50; v += 10) {
    if (v < 30) continue;
    line(ctx, [[x1 - 18, y(v)], [x1, y(v)]], C.white, 2.5);
    if (v % 20 === 0) text(ctx, pad(v, 3), x1 - 26, y(v), C.white, 24, "right");
  }
  // characteristic speeds (in flight)
  if (!s.onGround) {
    // VMAX barber pole
    const yv = y(sp.vmax);
    for (let k = 0; k < 40; k++) {
      const ya = yv - k * 16;
      ctx.fillStyle = k % 2 ? C.red : "#000";
      ctx.fillRect(x1 - 10, ya - 16, 10, 16);
    }
    // VLS amber strip, alpha prot black-amber, alpha max red
    ctx.fillStyle = C.amber;
    ctx.fillRect(x1 - 6, y(sp.vls), 4, Math.max(0, y(sp.vaprot) - y(sp.vls)));
    for (let k = 0; y(sp.vaprot) + k * 12 < y(sp.vamax); k++) {
      ctx.fillStyle = k % 2 ? C.amber : "#000";
      ctx.fillRect(x1 - 10, y(sp.vaprot) + k * 12, 10, Math.min(12, y(sp.vamax) - y(sp.vaprot) - k * 12));
    }
    ctx.fillStyle = C.red;
    ctx.fillRect(x1 - 10, y(sp.vamax), 10, 400);
    // green dot / S / F
    if (s.config === 0) {
      ctx.beginPath();
      ctx.arc(x1 + 2, y(sp.greenDot), 7, 0, Math.PI * 2);
      ctx.strokeStyle = C.green;
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (s.config === 1 || s.config === 2) {
      line(ctx, [[x1 - 14, y(sp.sSpeed)], [x1, y(sp.sSpeed)]], C.green, 3);
      text(ctx, "S", x1 + 10, y(sp.sSpeed), C.green, 20);
    } else if (s.config === 3) {
      line(ctx, [[x1 - 14, y(sp.fSpeed)], [x1, y(sp.fSpeed)]], C.green, 3);
      text(ctx, "F", x1 + 10, y(sp.fSpeed), C.green, 20);
    }
    // next flap VFE (amber "=")
    if (s.config < 5) {
      line(ctx, [[x1 - 14, y(sp.vfeNext) - 3], [x1, y(sp.vfeNext) - 3]], C.amber, 2);
      line(ctx, [[x1 - 14, y(sp.vfeNext) + 3], [x1, y(sp.vfeNext) + 3]], C.amber, 2);
    }
  } else if (s.v1) {
    text(ctx, "1", x1 + 4, y(s.v1), C.cyan, 22, "left");
    ctx.beginPath();
    ctx.arc(x1 + 4, y(s.vr), 6, 0, Math.PI * 2);
    ctx.strokeStyle = C.cyan;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  ctx.restore();
  // frame lines
  line(ctx, [[x0, 185], [x1, 185]], C.white, 2);
  line(ctx, [[x0, 545], [x1, 545]], C.white, 2);
  line(ctx, [[x1, 185], [x1, 545]], C.white, 2);
  // speed target: magenta (managed) or cyan (selected)
  let vt = s.useMach ? null : s.spdTgt;
  if (s.useMach) vt = sp.vmoMmo && s.machTgt ? casFromMachTgt(s) : null;
  if (s.phase === "takeoff" && s.onGround) vt = s.v2;
  if (vt) {
    const col = s.spdMgd ? C.magenta : C.cyan;
    const yy = yc - (vt - cas) * PX;
    if (yy < 185) text(ctx, s.useMach ? `.${pad(s.machTgt * 100, 2)}` : String(Math.round(vt)), x1 - 40, 168, col, 22);
    else if (yy > 545) text(ctx, s.useMach ? `.${pad(s.machTgt * 100, 2)}` : String(Math.round(vt)), x1 - 40, 565, col, 22);
    else poly(ctx, [[x1 + 2, yy], [x1 + 20, yy - 11], [x1 + 20, yy + 11]], null, col, 3);
  }
  // fixed yellow reference line and speed trend arrow (speed in 10 s)
  line(ctx, [[x0 - 8, yc], [x1 + 18, yc]], C.yellow, 4);
  const trend = (s.casDot ?? 0) * 10 * PX;
  if (Math.abs(s.casDot ?? 0) * 10 > 2 && !s.onGround) {
    const ty = yc - clamp(trend, -170, 170);
    line(ctx, [[x1 - 34, yc], [x1 - 34, ty]], C.yellow, 3);
    const d = Math.sign(trend);
    line(ctx, [[x1 - 44, ty + d * 12], [x1 - 34, ty], [x1 - 24, ty + d * 12]], C.yellow, 3);
  }
  // Mach number
  if (mach >= 0.5) text(ctx, `.${pad(mach * 1000, 3).slice(0, 3)}`, 145, 580, C.green, 26);
  // overspeed / underspeed digits in colour
  if (s.cas > sp.vmax + 2 && !s.onGround) text(ctx, String(Math.round(cas)), 60, yc, C.red, 22);
}
function casFromMachTgt(s) {
  // value of the Mach target expressed as CAS at the current altitude (for the bug on the tape)
  const p = atmosphere(s.alt, s.isaDev).p;
  const qc = p * ((1 + 0.2 * s.machTgt ** 2) ** 3.5 - 1);
  return 661.4786 * Math.sqrt(5 * ((qc / 101325 + 1) ** (2 / 7) - 1));
}

function drawAltTape(ctx, s, alt) {
  const x0 = 610, x1 = 700, yc = 365, PX = 0.4; // px per ft
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, 185, x1 - x0, 360);
  ctx.clip();
  ctx.fillStyle = C.tape;
  ctx.fillRect(x0, 185, x1 - x0, 360);
  const y = (a) => yc - (a - alt) * PX;
  for (let a = Math.floor((alt - 500) / 100) * 100; a <= alt + 500; a += 100) {
    line(ctx, [[x0, y(a)], [x0 + 14, y(a)]], C.white, 2.5);
    if (a % 500 === 0 && a >= 0) text(ctx, pad(a / 100, 3), x0 + 22, y(a), C.white, 24, "left");
  }
  // ground reference (radio altitude) : amber/red ribbon below the ground
  const ra = s.alt - RWY.elev;
  if (ra < 500) {
    const yg = y(alt - ra);
    ctx.fillStyle = "#a0141488";
    ctx.fillRect(x0, yg, 30, 400);
  }
  ctx.restore();
  line(ctx, [[x0, 185], [x1, 185]], C.white, 2);
  line(ctx, [[x0, 545], [x1, 545]], C.white, 2);
  line(ctx, [[x0, 185], [x0, 545]], C.white, 2);
  // target altitude (cyan selected, magenta when constrained)
  const at = s.std ? s.altTgt : s.altTgt;
  const yy = yc - (at - alt) * PX;
  const tgtTxt = s.std ? `FL${pad(at / 100, 3)}` : String(at);
  if (yy < 185) text(ctx, tgtTxt, 655, 168, C.cyan, 24);
  else if (yy > 545) text(ctx, tgtTxt, 655, 565, C.cyan, 24);
  else {
    box(ctx, x0 + 2, yy - 14, 40, 28, C.cyan, 3);
  }
  // readout window: hundreds in large digits, last two digits on a drum (20 ft steps)
  const a = Math.max(0, alt);
  const hundreds = Math.floor(a / 100);
  const rest = a - hundreds * 100;
  ctx.fillStyle = "#000";
  ctx.fillRect(x0 - 8, yc - 22, 72, 44);
  ctx.fillRect(x0 + 62, yc - 40, 46, 80);
  box(ctx, x0 - 8, yc - 22, 72, 44, C.yellow, 3);
  box(ctx, x0 + 62, yc - 40, 46, 80, C.yellow, 3);
  text(ctx, String(hundreds).padStart(3, " "), x0 + 28, yc + 1, C.green, 32);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0 + 62, yc - 40, 46, 80);
  ctx.clip();
  const drum = rest / 20;
  for (let k = -2; k <= 2; k++) {
    const v = (Math.floor(drum) + k) * 20;
    const vv = ((v % 100) + 100) % 100;
    text(ctx, pad(vv, 2), x0 + 85, yc - (v - rest) * 1.5, C.green, 24);
  }
  ctx.restore();
}

function drawVs(ctx, s) {
  const x = 715, yc = 365;
  ctx.fillStyle = "#3b4049";
  poly(ctx, [[x, 200], [x + 30, 200], [x + 50, 300], [x + 50, 430], [x + 30, 530], [x, 530]], "#3b4049");
  // non-linear scale: 1, 2 and 6 (thousands of ft/min)
  const yOf = (v) => {
    const a = Math.abs(v) / 1000;
    const d = a <= 1 ? a * 70 : a <= 2 ? 70 + (a - 1) * 50 : 120 + (Math.min(a, 6) - 2) * 10;
    return yc - Math.sign(v) * d;
  };
  for (const [v, lab] of [[1000, "1"], [2000, "2"], [6000, "6"], [-1000, "1"], [-2000, "2"], [-6000, "6"], [500, ""], [-500, ""], [1500, ""], [-1500, ""]]) {
    line(ctx, [[x + 2, yOf(v)], [x + 14, yOf(v)]], C.white, 2.5);
    if (lab) text(ctx, lab, x + 22, yOf(v), C.white, 18, "left");
  }
  line(ctx, [[x, yc], [x + 16, yc]], C.yellow, 4);
  const yv = yOf(s.vs);
  const col = Math.abs(s.vs) > 6000 ? C.amber : C.green;
  line(ctx, [[x + 70, yc], [x + 4, yv]], col, 4);
  if (Math.abs(s.vs) >= 200) {
    ctx.fillStyle = "#000";
    ctx.fillRect(x + 14, yv - (s.vs > 0 ? 30 : -8), 34, 22);
    text(ctx, pad(Math.abs(s.vs) / 100, 2), x + 31, yv - (s.vs > 0 ? 19 : -19), col, 20);
  }
}

function drawHdgTape(ctx, s, trk) {
  const x0 = 240, x1 = 560, yb = 615, PX = 8;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, yb, x1 - x0, 50);
  ctx.clip();
  ctx.fillStyle = C.tape;
  ctx.fillRect(x0, yb, x1 - x0, 50);
  for (let h = Math.floor((s.hdg - 25) / 5) * 5; h <= s.hdg + 25; h += 5) {
    const x = 400 + angDiff(wrap360(h), s.hdg) * PX;
    line(ctx, [[x, yb], [x, yb + (h % 10 === 0 ? 14 : 8)]], C.white, 2.5);
    if (h % 10 === 0) text(ctx, String(wrap360(h) / 10), x, yb + 32, C.white, h % 30 === 0 ? 24 : 20);
  }
  // selected heading (cyan) and track (green diamond)
  if (s.lat === "HDG") {
    const x = 400 + clamp(angDiff(s.hdgTgt, s.hdg), -20, 20) * PX;
    poly(ctx, [[x, yb + 2], [x - 10, yb - 14], [x + 10, yb - 14]], C.cyan);
  }
  const xt = 400 + clamp(angDiff(trk, s.hdg), -20, 20) * PX;
  poly(ctx, [[xt, yb + 2], [xt + 8, yb + 12], [xt, yb + 22], [xt - 8, yb + 12]], null, C.green, 3);
  ctx.restore();
  line(ctx, [[400, yb - 16], [400, yb + 26]], C.yellow, 4);
  if (s.ilsTuned) {
    const x = 400 + clamp(angDiff(RWY.crs, s.hdg), -20, 20) * PX;
    line(ctx, [[x, yb], [x, yb + 40]], C.magenta, 3);
  }
}

function drawFMA(ctx, s) {
  const cols = [10, 170, 330, 490, 640, 790];
  for (const x of cols.slice(1, -1)) line(ctx, [[x, 8], [x, 110]], C.white, 2);
  // column 1: autothrust mode
  const athrCol = s.athrMode.startsWith("MAN") || s.athrMode === "A.FLOOR" || s.athrMode === "TOGA LK" ? C.white : C.green;
  if (s.athrMode) {
    if (s.athrMode.startsWith("MAN")) {
      text(ctx, "MAN", 90, 30, C.white, 24);
      text(ctx, s.athrMode.slice(4), 90, 58, C.white, 24);
      box(ctx, 30, 12, 120, 62, C.white, 2);
    } else text(ctx, s.athrMode, 90, 30, athrCol, 24);
    if (s.athrMode === "A.FLOOR") box(ctx, 20, 12, 140, 36, C.amber, 2);
  }
  if (s.phase === "takeoff" && !s.onGround && s.vert === "SRS" && s.alt > 1300) text(ctx, "LVR CLB", 90, 90, C.white, 22);
  // column 2: vertical mode, column 3: lateral mode
  if (s.vert) text(ctx, s.vert === "V/S" ? `V/S ${s.vsTgt > 0 ? "+" : ""}${s.vsTgt}` : s.vert, 250, 30, C.green, 24);
  if (s.vertArm) text(ctx, s.vertArm, 250, 70, s.vertArm === "ALT" ? C.cyan : C.cyan, 22);
  if (s.lat) text(ctx, s.lat, 410, 30, C.green, 24);
  if (s.latArm) text(ctx, s.latArm, 410, 70, C.cyan, 22);
  // column 4: approach capability
  if (s.phase === "approach") {
    text(ctx, "CAT 3", 565, 30, C.white, 22);
    text(ctx, s.ap ? "DUAL" : "SINGLE", 565, 58, C.white, 22);
  }
  // column 5: engagement status
  if (s.ap) text(ctx, "AP1", 715, 30, C.white, 24);
  if (s.fd) text(ctx, "1 FD 2", 715, 62, C.white, 22);
  if (s.athr) text(ctx, "A/THR", 715, 92, s.athrMode && !s.athrMode.startsWith("MAN") ? C.white : C.cyan, 22);
}

// ================================================================ ND
export function drawND(ctx, W, H, sim, side = 1) {
  const s = sim.state;
  const ad = sim.airData();
  clear(ctx, W, H);
  ctx.save();
  ctx.scale(W / 800, H / 800);
  const gs = sim.groundSpeed();
  const trk = sim.track();
  const ils = s.ndMode === "ROSE ILS";
  const arc = s.ndMode === "ARC";
  const cx = 400, cy = arc ? 650 : 420, R = arc ? 470 : 300;
  const range = s.ndRange;
  const pxNm = R / range;
  // top-left: ground speed, true airspeed, wind
  text(ctx, "GS", 20, 26, C.white, 20, "left");
  text(ctx, String(Math.round(gs)), 60, 26, C.green, 24, "left");
  text(ctx, "TAS", 130, 26, C.white, 20, "left");
  text(ctx, String(Math.round(ad.tas)), 180, 26, C.green, 24, "left");
  if (ad.tas > 100) {
    text(ctx, `${pad(s.wind.dir, 3)}/${Math.round(s.wind.spd)}`, 20, 56, C.green, 24, "left");
    ctx.save();
    ctx.translate(40, 100);
    ctx.rotate((s.wind.dir + 180 - s.hdg) * D2R);
    line(ctx, [[0, -24], [0, 24]], C.green, 3);
    line(ctx, [[-8, -12], [0, -24], [8, -12]], C.green, 3);
    ctx.restore();
  }
  // top-right: active waypoint or ILS
  const wp = WAYPOINTS[s.wptIdx];
  if (ils) {
    text(ctx, "ILS1", 620, 26, C.white, 20, "left");
    text(ctx, RWY.freq, 690, 26, C.magenta, 22, "left");
    text(ctx, "CRS", 620, 54, C.white, 20, "left");
    text(ctx, `${RWY.crs}°`, 690, 54, C.magenta, 22, "left");
    text(ctx, RWY.ils, 690, 82, C.magenta, 22, "left");
  } else if (wp && !s.onGround) {
    const brg = wrap360(Math.atan2(wp.x - s.x, wp.y - s.y) / D2R);
    const dist = Math.hypot(wp.x - s.x, wp.y - s.y);
    const eta = s.utc0 + s.t + (dist / Math.max(gs, 1)) * 3600;
    text(ctx, wp.id, 620, 26, C.white, 22, "left");
    text(ctx, `${pad(brg, 3)}°`, 720, 26, C.green, 22, "left");
    text(ctx, `${dist.toFixed(dist < 20 ? 1 : 0)}`, 650, 54, C.green, 24, "right");
    text(ctx, "NM", 660, 54, C.cyan, 18, "left");
    text(ctx, `${pad(Math.floor(eta / 3600) % 24, 2)}${pad(Math.floor(eta / 60) % 60, 2)}`, 720, 54, C.green, 22, "left");
  }

  // world → screen (heading up)
  const toScreen = (x, y) => {
    const dx = x - s.x, dy = y - s.y;
    const h = s.hdg * D2R;
    const fwd = dx * Math.sin(h) + dy * Math.cos(h);
    const right = dx * Math.cos(h) - dy * Math.sin(h);
    return [cx + right * pxNm, cy - fwd * pxNm];
  };

  ctx.save();
  ctx.beginPath();
  if (arc) ctx.rect(0, 110, 800, 640);
  else ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();
  // weather radar returns (cruise / climb only), drawn first
  if (arc && (s.phase === "cruise" || s.phase === "climb")) {
    const cells = [[-150, 70, 14], [-170, 55, 9], [-240, 20, 16]];
    for (const [x, y, r] of cells) {
      const [sx, sy] = toScreen(x, y);
      const rp = r * pxNm;
      const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, rp);
      g.addColorStop(0, "#ff2020cc");
      g.addColorStop(0.35, "#ffe020bb");
      g.addColorStop(0.7, "#20c040aa");
      g.addColorStop(1, "#20c04000");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, rp, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // flight plan
  if (!ils) {
    const pts = WAYPOINTS.map((w) => toScreen(w.x, w.y));
    ctx.setLineDash([]);
    line(ctx, pts.slice(Math.max(s.wptIdx - 1, 0)), C.green, 3);
    // leg from the aircraft to the active waypoint in white? active leg is green on the display, the TO waypoint ident is white
    WAYPOINTS.forEach((w, i) => {
      if (i < s.wptIdx - 1 || w.id === "RW27") return;
      const [x, y] = pts[i];
      const col = i === s.wptIdx ? C.white : C.green;
      poly(ctx, [[x, y - 10], [x + 10, y], [x, y + 10], [x - 10, y]], null, col, 3);
      text(ctx, w.id, x + 16, y - 14, col, 20, "left");
    });
    for (const n of NAVAIDS) {
      const [x, y] = toScreen(n.x, n.y);
      if (n.kind === "VOR") {
        line(ctx, [[x - 10, y], [x + 10, y]], C.magenta, 3);
        line(ctx, [[x, y - 10], [x, y + 10]], C.magenta, 3);
      } else {
        poly(ctx, [[x, y - 10], [x + 9, y + 7], [x - 9, y + 7]], null, C.magenta, 3);
      }
      text(ctx, n.id, x + 14, y + 14, C.magenta, 18, "left");
    }
  }
  // destination runway
  {
    const [x, y] = toScreen(RWY.x, RWY.y);
    const a = (RWY.qfu - s.hdg) * D2R;
    const dx = Math.sin(a) * 1.7 * pxNm, dy = -Math.cos(a) * 1.7 * pxNm;
    line(ctx, [[x, y], [x + dx, y + dy]], C.white, 5);
    if (ils || s.phase === "approach") {
      const ext = 14 * pxNm;
      ctx.setLineDash([10, 10]);
      line(ctx, [[x, y], [x - Math.sin(a) * ext, y + Math.cos(a) * ext]], C.magenta, 2);
      ctx.setLineDash([]);
    }
  }
  // TCAS traffic
  for (const tr of s.traffic) {
    const [x, y] = toScreen(tr.x, tr.y);
    const rel = Math.round((tr.alt - s.alt) / 100);
    if (Math.abs(rel) > 27) continue;
    poly(ctx, [[x, y - 10], [x + 10, y], [x, y + 10], [x - 10, y]], null, C.white, 2.5);
    text(ctx, `${rel > 0 ? "+" : "-"}${pad(Math.abs(rel), 2)}`, x, rel > 0 ? y - 22 : y + 22, C.white, 18);
  }
  ctx.restore();

  // compass rose / arc
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = C.white;
  ctx.lineWidth = 3;
  ctx.beginPath();
  if (arc) ctx.arc(0, 0, R, (-90 - 50) * D2R, (-90 + 50) * D2R);
  else ctx.arc(0, 0, R, 0, Math.PI * 2);
  ctx.stroke();
  for (let h = 0; h < 360; h += 5) {
    const rel = angDiff(h, s.hdg);
    if (arc && Math.abs(rel) > 50) continue;
    const t = (rel - 90) * D2R;
    const len = h % 10 === 0 ? 18 : 10;
    line(ctx, [[Math.cos(t) * R, Math.sin(t) * R], [Math.cos(t) * (R - len), Math.sin(t) * (R - len)]], C.white, 2.5);
    if (h % 30 === 0) {
      ctx.save();
      ctx.rotate(rel * D2R);
      text(ctx, String(h / 10), 0, -R + 36, C.white, 26);
      ctx.restore();
    }
  }
  // range rings
  ctx.setLineDash([6, 10]);
  ctx.lineWidth = 2;
  for (const f of arc ? [0.25, 0.5, 0.75] : [0.5]) {
    ctx.beginPath();
    if (arc) ctx.arc(0, 0, R * f, (-90 - 50) * D2R, (-90 + 50) * D2R);
    else ctx.arc(0, 0, R * f, 0, Math.PI * 2);
    ctx.strokeStyle = C.white;
    ctx.stroke();
    if (arc) text(ctx, String(range * f), -R * f * Math.sin(42 * D2R) - 20, -R * f * Math.cos(42 * D2R), C.cyan, 20);
  }
  ctx.setLineDash([]);
  if (!arc) text(ctx, String(range / 2), -R * 0.5 * 0.7 - 14, -R * 0.5 * 0.7, C.cyan, 20);
  // track diamond (green) and selected heading (cyan)
  {
    const t = (angDiff(trk, s.hdg) - 90) * D2R;
    const x = Math.cos(t) * (R - 4), y = Math.sin(t) * (R - 4);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angDiff(trk, s.hdg) * D2R);
    poly(ctx, [[0, -12], [9, 0], [0, 12], [-9, 0]], null, C.green, 3);
    ctx.restore();
  }
  if (s.lat === "HDG" || s.lat === "") {
    ctx.save();
    ctx.rotate(angDiff(s.hdgTgt, s.hdg) * D2R);
    poly(ctx, [[0, -R + 2], [-11, -R - 18], [11, -R - 18]], C.cyan);
    ctx.restore();
  }
  // ILS course pointer and deviation bar (ROSE ILS)
  if (ils) {
    ctx.save();
    ctx.rotate(angDiff(RWY.crs, s.hdg) * D2R);
    line(ctx, [[0, -R + 20], [0, -R * 0.45]], C.magenta, 5);
    line(ctx, [[0, R * 0.45], [0, R - 20]], C.magenta, 5);
    poly(ctx, [[0, -R + 6], [-12, -R + 28], [12, -R + 28]], C.magenta);
    for (const k of [-2, -1, 1, 2]) {
      ctx.beginPath();
      ctx.arc(k * 50, 0, 7, 0, Math.PI * 2);
      ctx.strokeStyle = C.white;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    if (s.loc != null) line(ctx, [[-clamp(s.loc, -2.4, 2.4) * 50, -R * 0.42], [-clamp(s.loc, -2.4, 2.4) * 50, R * 0.42]], C.magenta, 5);
    ctx.restore();
    // glide slope scale on the right
    for (const k of [-2, -1, 1, 2]) {
      ctx.beginPath();
      ctx.arc(R + 50, k * 50, 7, 0, Math.PI * 2);
      ctx.strokeStyle = C.white;
      ctx.stroke();
    }
    line(ctx, [[R + 36, 0], [R + 64, 0]], C.yellow, 3);
    if (s.gsDev != null) {
      const gy = clamp(s.gsDev, -2.4, 2.4) * 50;
      poly(ctx, [[R + 50, gy - 14], [R + 60, gy], [R + 50, gy + 14], [R + 40, gy]], C.magenta);
    }
  }
  // aircraft symbol
  line(ctx, [[0, -22], [0, 34]], C.yellow, 5);
  line(ctx, [[-30, 0], [30, 0]], C.yellow, 5);
  line(ctx, [[-12, 28], [12, 28]], C.yellow, 4);
  ctx.restore();
  // lubber line
  line(ctx, [[cx, cy - R - 26], [cx, cy - R + 10]], C.yellow, 5);
  // bearing pointers info (VOR1 / ADF2)
  const vor = NAVAIDS[0];
  const ndb = NAVAIDS[2];
  const brgTo = (n) => wrap360(Math.atan2(n.x - s.x, n.y - s.y) / D2R);
  const ptr = (n, col, double) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angDiff(brgTo(n), s.hdg) * D2R);
    const r = arc ? R * 0.98 : R - 8;
    if (double) {
      line(ctx, [[-6, -r + 30], [-6, -r * 0.55]], col, 3);
      line(ctx, [[6, -r + 30], [6, -r * 0.55]], col, 3);
      line(ctx, [[-6, r * 0.55], [-6, r - 10]], col, 3);
      line(ctx, [[6, r * 0.55], [6, r - 10]], col, 3);
    } else {
      line(ctx, [[0, -r + 20], [0, -r * 0.55]], col, 3);
      line(ctx, [[0, r * 0.55], [0, r - 10]], col, 3);
    }
    line(ctx, [[-12, -r + 40], [0, -r + 20], [12, -r + 40]], col, 3);
    ctx.restore();
  };
  if (!ils) {
    ptr(vor, C.white, false);
    ptr(ndb, C.green, true);
  }
  text(ctx, "VOR1", 20, 730, C.white, 20, "left");
  text(ctx, vor.id, 20, 756, C.white, 22, "left");
  text(ctx, `${Math.hypot(vor.x - s.x, vor.y - s.y).toFixed(0)}`, 90, 756, C.green, 22, "left");
  text(ctx, "NM", 140, 756, C.cyan, 18, "left");
  text(ctx, "ADF2", 780, 730, C.green, 20, "right");
  text(ctx, ndb.id, 780, 756, C.green, 22, "right");
  text(ctx, ils ? "ILS" : s.ndMode === "ARC" ? "" : "", 400, 790, C.white, 18);
  if (s.fail.pitot1 && side === 1) void 0;
  // mode / range reminder (white, bottom centre)
  text(ctx, `${s.ndMode} · ${range} NM`, 400, 790, C.grey, 16);
  ctx.restore();
}

// ================================================================ EWD (engine / warning display)
export function drawEWD(ctx, W, H, sim) {
  const s = sim.state;
  clear(ctx, W, H);
  ctx.save();
  ctx.scale(W / 800, H / 800);
  const sp = speeds(s);
  // engines
  for (let i = 0; i < 2; i++) {
    const x = i === 0 ? 180 : 520;
    const failed = !s.engRunning[i];
    dial(ctx, x, 150, 100, s.n1[i], 0, 110, [[0, ""], [50, "5"], [100, "10"]], 101, failed ? C.amber : C.green, s.n1[i].toFixed(1), s.n1cmd[i]);
    dial(ctx, x, 360, 70, s.egt[i], 0, 1100, [[0, ""], [500, ""], [1000, ""]], 1060, failed ? C.amber : C.green, String(Math.round(s.egt[i])), null);
    if (failed) text(ctx, "FAIL", x, 220, C.amber, 24);
  }
  text(ctx, "N1", 350, 120, C.white, 22);
  text(ctx, "%", 350, 146, C.cyan, 20);
  text(ctx, "EGT", 350, 340, C.white, 22);
  text(ctx, "°C", 350, 366, C.cyan, 20);
  // N2 and fuel flow in numbers
  const rows = [
    ["N2", "%", (i) => s.n2[i].toFixed(1), 460],
    ["FF", "KG/H", (i) => String(Math.round(s.ff[i] / 10) * 10), 500],
  ];
  for (const [lab, unit, f, y] of rows) {
    text(ctx, lab, 350, y - 10, C.white, 20);
    text(ctx, unit, 350, y + 12, C.cyan, 16);
    text(ctx, f(0), 200, y, s.engRunning[0] ? C.green : C.amber, 26);
    text(ctx, f(1), 500, y, s.engRunning[1] ? C.green : C.amber, 26);
  }
  // thrust limit (top right)
  const lim = s.onGround ? (s.flex ? "FLX" : "TOGA") : s.athrMode === "A.FLOOR" ? "TOGA" : "CLB";
  text(ctx, lim, 690, 40, C.cyan, 24, "left");
  text(ctx, s.onGround && s.flex ? `${s.flex}°C` : "", 690, 70, C.cyan, 22, "left");
  text(ctx, (s.onGround ? 90.5 : 86 + Math.min(s.alt, 35000) / 35000 * 6).toFixed(1), 740, 100, C.green, 24);
  text(ctx, "%", 785, 100, C.cyan, 18);
  // fuel on board
  text(ctx, "FOB :", 640, 210, C.white, 22, "left");
  text(ctx, String(Math.round(s.fuel / 10) * 10), 740, 240, C.green, 26, "right");
  text(ctx, "KG", 750, 240, C.cyan, 18, "left");
  // slats / flaps indicator
  drawSlatFlap(ctx, 680, 320, s);
  // separation line and messages
  line(ctx, [[10, 560], [790, 560]], C.white, 2);
  line(ctx, [[470, 575], [470, 790]], C.white, 2);
  let y = 590;
  for (const m of s.ecam.slice(0, 8)) {
    const col = m.c === "red" ? C.red : m.c === "amber" ? C.amber : m.c === "cyan" ? C.cyan : C.white;
    text(ctx, m.t, 20, y, col, 21, "left");
    if (m.c === "red" || m.c === "amber") {
      ctx.fillStyle = col;
      ctx.fillRect(20, y + 12, ctx.measureText(m.t).width, 2);
    }
    y += 27;
  }
  y = 590;
  for (const m of s.memo ?? []) {
    if (!m) continue;
    const col = m === "LAND ASAP" ? (s.fail.eng2 ? C.red : C.amber) : C.green;
    const parts = m.split(/\.{2,}/);
    text(ctx, m, 485, y, parts.length > 1 ? C.cyan : col, 20, "left");
    if (parts.length > 1) text(ctx, parts[0], 485, y, col, 20, "left");
    y += 27;
  }
  void sp;
  ctx.restore();
}
function dial(ctx, x, y, r, v, vmin, vmax, labels, red, col, txt, cmd) {
  // canvas angles run clockwise from 3 o'clock: the scale starts lower-left (150°) and ends just right of 3 o'clock (370°)
  const ang = (val) => (150 + ((val - vmin) / (vmax - vmin)) * 220) * D2R;
  const start = ang(vmin), end = ang(vmax);
  ctx.strokeStyle = C.white;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, r, start, ang(red));
  ctx.stroke();
  ctx.strokeStyle = C.red;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, r, ang(red), end);
  ctx.stroke();
  for (const [val, lab] of labels) {
    const t = ang(val);
    line(ctx, [[x + Math.cos(t) * r, y + Math.sin(t) * r], [x + Math.cos(t) * (r - 12), y + Math.sin(t) * (r - 12)]], C.white, 3);
    if (lab) text(ctx, lab, x + Math.cos(t) * (r - 28), y + Math.sin(t) * (r - 28), C.white, 20);
  }
  if (cmd != null) {
    const t = ang(cmd);
    ctx.beginPath();
    ctx.arc(x + Math.cos(t) * (r + 10), y + Math.sin(t) * (r + 10), 6, 0, Math.PI * 2);
    ctx.strokeStyle = C.cyan;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  const t = ang(clamp(v, vmin, vmax));
  line(ctx, [[x, y], [x + Math.cos(t) * (r - 4), y + Math.sin(t) * (r - 4)]], col, 5);
  ctx.fillStyle = "#000";
  ctx.fillRect(x + 4, y + 16, r * 0.95, 36);
  box(ctx, x + 4, y + 16, r * 0.95, 36, C.grey, 2);
  text(ctx, txt, x + 4 + r * 0.475, y + 35, col, 26);
}
function drawSlatFlap(ctx, x, y, s) {
  const cfg = CONFIGS[s.config];
  text(ctx, "S", x - 70, y, C.white, 20);
  text(ctx, "F", x + 70, y, C.white, 20);
  // wing chord symbol
  poly(ctx, [[x - 18, y - 6], [x + 18, y - 6], [x + 18, y + 6], [x - 18, y + 6]], C.white);
  // slat positions (left, down), flap positions (right, down)
  for (let k = 1; k <= 3; k++) {
    ctx.beginPath();
    ctx.arc(x - 18 - k * 16, y + k * 8, 3, 0, Math.PI * 2);
    ctx.fillStyle = C.white;
    ctx.fill();
  }
  for (let k = 1; k <= 4; k++) {
    ctx.beginPath();
    ctx.arc(x + 18 + k * 16, y + k * 9, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  if (cfg.slat) poly(ctx, [[x - 22, y - 4], [x - 18 - cfg.slat * 16, y + cfg.slat * 8 - 6], [x - 18 - cfg.slat * 16, y + cfg.slat * 8 + 6]], C.green);
  if (cfg.flap) poly(ctx, [[x + 22, y - 4], [x + 18 + cfg.flap * 16, y + cfg.flap * 9 - 6], [x + 18 + cfg.flap * 16, y + cfg.flap * 9 + 6]], C.green);
  if (s.config > 0) text(ctx, cfg.label, x, y + 52, C.green, 26);
}

// ================================================================ SD (system display)
export const SD_PAGES = ["ENG", "HYD", "ELEC", "FUEL", "WHEEL", "CRUISE"];
export function drawSD(ctx, W, H, sim) {
  const s = sim.state;
  const ad = sim.airData();
  clear(ctx, W, H);
  ctx.save();
  ctx.scale(W / 800, H / 800);
  const page = s.sdPage;
  text(ctx, page, 24, 30, C.white, 26, "left");
  ctx.fillStyle = C.white;
  ctx.fillRect(24, 46, ctx.measureText(page).width, 2);
  ({ ENG: sdEng, HYD: sdHyd, ELEC: sdElec, FUEL: sdFuel, WHEEL: sdWheel, CRUISE: sdCruise })[page]?.(ctx, s, ad);
  // permanent data band
  line(ctx, [[10, 720], [790, 720]], C.white, 2);
  text(ctx, "TAT", 24, 745, C.white, 18, "left");
  text(ctx, `${ad.tat > 0 ? "+" : ""}${Math.round(ad.tat)}`, 120, 745, C.green, 22, "right");
  text(ctx, "°C", 126, 745, C.cyan, 16, "left");
  text(ctx, "SAT", 24, 775, C.white, 18, "left");
  text(ctx, `${ad.sat > 0 ? "+" : ""}${Math.round(ad.sat)}`, 120, 775, C.green, 22, "right");
  text(ctx, "°C", 126, 775, C.cyan, 16, "left");
  text(ctx, "ISA", 190, 775, C.white, 18, "left");
  text(ctx, `${s.isaDev >= 0 ? "+" : ""}${s.isaDev}`, 250, 775, C.green, 22, "left");
  const t = s.utc0 + s.t;
  text(ctx, `${pad(Math.floor(t / 3600) % 24, 2)} H ${pad(Math.floor(t / 60) % 60, 2)}`, 400, 760, C.green, 26);
  text(ctx, "GW", 560, 745, C.white, 18, "left");
  text(ctx, String(Math.round(s.gw / 100) * 100), 720, 745, C.green, 22, "right");
  text(ctx, "KG", 730, 745, C.cyan, 16, "left");
  text(ctx, "GWCG", 560, 775, C.white, 18, "left");
  text(ctx, s.cg.toFixed(1), 720, 775, C.green, 22, "right");
  text(ctx, "%", 730, 775, C.cyan, 16, "left");
  ctx.restore();
}
function sdEng(ctx, s) {
  const rows = [
    ["OIL QT", "QT", () => "18.5"],
    ["OIL PRESS", "PSI", (i) => String(Math.round(s.oilP[i]))],
    ["OIL TEMP", "°C", (i) => String(Math.round(s.engRunning[i] ? 110 + s.n1[i] * 0.2 : 60))],
    ["VIB N1", "", (i) => (s.engRunning[i] ? 0.3 + s.n1[i] / 400 : 0).toFixed(1)],
    ["VIB N2", "", (i) => (s.engRunning[i] ? 0.5 + s.n1[i] / 300 : 0).toFixed(1)],
    ["F. USED", "KG", (i) => String(Math.round((s.t * s.ff[i]) / 3600 / 10) * 10)],
  ];
  rows.forEach(([lab, unit, f], k) => {
    const y = 120 + k * 80;
    text(ctx, lab, 400, y, C.white, 22);
    if (unit) text(ctx, unit, 400, y + 24, C.cyan, 16);
    for (let i = 0; i < 2; i++) {
      const v = f(i);
      const bad = lab === "OIL PRESS" && !s.engRunning[i];
      text(ctx, v, i ? 620 : 180, y, bad ? C.red : C.green, 28);
    }
  });
  text(ctx, "1", 180, 70, C.white, 26);
  text(ctx, "2", 620, 70, C.white, 26);
}
function sdHyd(ctx, s) {
  const sys = [
    ["GREEN", s.hyd.G, 200, 0],
    ["YELLOW", s.hyd.Y, 600, 1],
  ];
  for (const [name, p, x, eng] of sys) {
    const ok = p > 2900;
    const col = ok ? C.green : C.amber;
    text(ctx, name, x, 90, col, 28);
    text(ctx, String(Math.round(p / 50) * 50), x, 130, col, 30);
    text(ctx, "PSI", x + 80, 130, C.cyan, 18);
    line(ctx, [[x, 150], [x, 470]], col, 4);
    poly(ctx, [[x, 150], [x - 14, 172], [x + 14, 172]], col);
    // two engine-driven pumps
    for (const dx of [-60, 60]) {
      const running = s.engRunning[eng] && !(name === "GREEN" && s.fail.hydG);
      box(ctx, x + dx - 30, 240, 60, 60, running ? C.green : C.amber, 3);
      if (running) line(ctx, [[x + dx, 245], [x + dx, 295]], C.green, 4);
      else line(ctx, [[x + dx - 20, 270], [x + dx + 20, 270]], C.amber, 4);
      line(ctx, [[x + dx, 240], [x + dx, 210], [x, 210]], col, 3);
      line(ctx, [[x + dx, 300], [x + dx, 330], [x, 330]], col, 3);
    }
    text(ctx, `ENG ${eng + 1}`, x, 370, s.engRunning[eng] ? C.white : C.amber, 22);
    // electric pump
    text(ctx, "ELEC", x - 120, 430, C.white, 18);
    box(ctx, x - 150, 445, 60, 40, C.white, 2);
    text(ctx, "OFF", x - 120, 466, C.white, 16);
    // reservoir
    box(ctx, x - 20, 520, 40, 140, C.white, 2);
    const lvl = name === "GREEN" && s.fail.hydG ? 0.15 : 0.7;
    ctx.fillStyle = lvl < 0.3 ? C.amber : C.green;
    ctx.fillRect(x - 16, 656 - 132 * lvl, 32, 132 * lvl);
    line(ctx, [[x, 470], [x, 520]], col, 3);
  }
  text(ctx, "5000 PSI · 2 SYSTEMS + EBHA/EHA", 400, 700, C.grey, 16);
}
function sdElec(ctx, s) {
  const gen = (x, y, name, on, f) => {
    box(ctx, x - 55, y - 40, 110, 90, on ? C.white : C.amber, 2);
    text(ctx, name, x, y - 22, on ? C.white : C.amber, 20);
    text(ctx, on ? String(Math.round(30 + s.n1[0] / 4)) : "", x - 20, y + 8, C.green, 20, "right");
    text(ctx, on ? "%" : "", x - 16, y + 8, C.cyan, 16, "left");
    text(ctx, on ? "230" : "", x + 40, y + 8, C.green, 20, "right");
    text(ctx, on ? "V" : "", x + 44, y + 8, C.cyan, 16, "left");
    text(ctx, on ? String(f) : "", x + 20, y + 34, C.green, 20, "right");
    text(ctx, on ? "HZ" : "", x + 24, y + 34, C.cyan, 16, "left");
  };
  const f1 = Math.round(360 + (s.n2[0] - 60) * 10.8);
  const f2 = Math.round(360 + (s.n2[1] - 60) * 10.8);
  gen(90, 560, "GEN 1A", s.engRunning[0], f1);
  gen(230, 560, "GEN 1B", s.engRunning[0], f1);
  gen(570, 560, "GEN 2A", s.engRunning[1], f2);
  gen(710, 560, "GEN 2B", s.engRunning[1], f2);
  text(ctx, "APU GEN", 400, 640, C.white, 18);
  text(ctx, "EXT PWR", 400, 670, C.white, 18);
  const bus = (x, y, name, ok = true) => {
    ctx.fillStyle = "#1a1d22";
    ctx.fillRect(x - 70, y - 20, 140, 40);
    box(ctx, x - 70, y - 20, 140, 40, ok ? C.green : C.amber, 2);
    text(ctx, name, x, y, ok ? C.green : C.amber, 22);
  };
  bus(160, 420, "AC 1");
  bus(640, 420, "AC 2");
  bus(400, 420, "AC ESS");
  bus(160, 250, "DC 1");
  bus(640, 250, "DC 2");
  bus(400, 250, "DC ESS");
  line(ctx, [[160, 440], [160, 515]], C.green, 3);
  line(ctx, [[640, 440], [640, 515]], C.green, 3);
  line(ctx, [[160, 400], [160, 270]], C.green, 3);
  line(ctx, [[640, 400], [640, 270]], C.green, 3);
  text(ctx, "TR 1", 200, 335, C.white, 16, "left");
  text(ctx, "TR 2", 600, 335, C.white, 16, "right");
  for (const [x, name] of [[160, "BAT 1"], [400, "EMER BAT"], [640, "BAT 2"]]) {
    box(ctx, x - 55, 90, 110, 70, C.white, 2);
    text(ctx, name, x, 108, C.white, 18);
    text(ctx, "28", x - 12, 138, C.green, 20, "right");
    text(ctx, "V", x - 8, 138, C.cyan, 16, "left");
    text(ctx, "0", x + 36, 138, C.green, 20, "right");
    text(ctx, "A", x + 40, 138, C.cyan, 16, "left");
    line(ctx, [[x, 160], [x, 230]], C.green, 2);
  }
  text(ctx, "AC 230 V VARIABLE FREQUENCY · DC 28 V", 400, 700, C.grey, 16);
}
function sdFuel(ctx, s) {
  // wing outline
  poly(ctx, [[60, 300], [340, 230], [460, 230], [740, 300], [740, 360], [460, 330], [340, 330], [60, 360]], null, C.white, 2);
  line(ctx, [[340, 230], [340, 330]], C.white, 2);
  line(ctx, [[460, 230], [460, 330]], C.white, 2);
  const q = (v) => String(Math.round(v / 10) * 10);
  text(ctx, q(s.fuelL), 200, 300, C.green, 28);
  text(ctx, q(s.fuelC), 400, 285, C.green, 28);
  text(ctx, q(s.fuelR), 600, 300, C.green, 28);
  text(ctx, "KG", 400, 315, C.cyan, 18);
  // engine feed lines and pumps
  for (const [x, i] of [[200, 0], [600, 1]]) {
    line(ctx, [[x, 230], [x, 130]], s.engRunning[i] ? C.green : C.amber, 3);
    text(ctx, String(i + 1), x, 110, s.engRunning[i] ? C.white : C.amber, 26);
    text(ctx, "F.USED", x === 200 ? 120 : 680, 160, C.white, 16);
    text(ctx, q((s.t * s.ff[i]) / 3600), x === 200 ? 120 : 680, 185, C.green, 22);
    for (const dx of [-40, 40]) {
      box(ctx, x + dx - 18, 380, 36, 36, C.green, 2);
      line(ctx, [[x + dx, 384], [x + dx, 412]], C.green, 3);
    }
  }
  // crossfeed valve
  ctx.beginPath();
  ctx.arc(400, 170, 18, 0, Math.PI * 2);
  ctx.strokeStyle = C.green;
  ctx.lineWidth = 3;
  ctx.stroke();
  line(ctx, [[400, 152], [400, 188]], C.green, 3);
  line(ctx, [[200, 170], [382, 170]], C.green, 2);
  line(ctx, [[418, 170], [600, 170]], C.green, 2);
  text(ctx, "X FEED", 400, 135, C.white, 16);
  text(ctx, "FOB :", 250, 520, C.white, 24, "left");
  text(ctx, q(s.fuel), 520, 520, C.green, 32, "right");
  text(ctx, "KG", 530, 520, C.cyan, 20, "left");
  const temp = Math.round(atmosphere(s.alt, s.isaDev).T - 273.15 + 30);
  text(ctx, `FUEL TEMP ${temp > 0 ? "+" : ""}${Math.min(temp, 25)} °C`, 400, 580, C.green, 20);
}
function sdWheel(ctx, s) {
  // gear position triangles and brake temperatures (8 braked wheels on the two main gears)
  for (const [x, lab] of [[400, "NOSE"], [220, "L"], [580, "R"]]) {
    const down = s.gear || s.onGround;
    poly(ctx, [[x - 16, 120], [x + 16, 120], [x, 150]], down ? C.green : null, down ? C.green : C.white, 2);
    text(ctx, lab, x, 100, C.white, 16);
  }
  const brk = (s.phase === "approach" && s.onGround ? 260 : 85) + Math.round(s.t % 7);
  for (let k = 0; k < 8; k++) {
    const x = k < 4 ? 120 + k * 65 : 485 + (k - 4) * 65;
    box(ctx, x - 25, 260, 50, 90, C.white, 2);
    text(ctx, String(brk + k * 3), x, 380, C.green, 22);
    text(ctx, String(k + 1), x, 410, C.white, 16);
  }
  text(ctx, "BRAKES °C", 400, 450, C.white, 18);
  text(ctx, "AUTO BRK", 400, 510, C.white, 20);
  text(ctx, s.phase === "approach" ? "MED" : s.onGround ? "RTO" : "", 400, 540, C.green, 22);
  text(ctx, s.speedbrake ? "SPEED BRK" : "", 400, 600, C.green, 20);
}
function sdCruise(ctx, s) {
  text(ctx, "ENG", 40, 80, C.white, 22, "left");
  text(ctx, "F.USED", 400, 120, C.white, 18);
  text(ctx, "KG", 400, 142, C.cyan, 16);
  text(ctx, String(Math.round(s.t * s.ff[0] / 3600 / 10) * 10), 250, 130, C.green, 24);
  text(ctx, String(Math.round(s.t * s.ff[1] / 3600 / 10) * 10), 550, 130, C.green, 24);
  text(ctx, "OIL", 400, 190, C.white, 18);
  text(ctx, "18.5", 250, 190, C.green, 24);
  text(ctx, "18.5", 550, 190, C.green, 24);
  text(ctx, "VIB N1  N2", 400, 250, C.white, 18);
  text(ctx, `${(0.3 + s.n1[0] / 400).toFixed(1)}  ${(0.5 + s.n1[0] / 300).toFixed(1)}`, 250, 250, C.green, 22);
  text(ctx, `${(0.3 + s.n1[1] / 400).toFixed(1)}  ${(0.5 + s.n1[1] / 300).toFixed(1)}`, 550, 250, C.green, 22);
  line(ctx, [[30, 300], [770, 300]], C.white, 1);
  text(ctx, "AIR", 40, 330, C.white, 22, "left");
  const pOut = atmosphere(s.alt, s.isaDev).p;
  const pCab = atmosphere(s.cabAlt ?? 0, 0).p;
  const dp = (pCab - pOut) / 6894.76;
  text(ctx, "ΔP", 520, 380, C.white, 20, "left");
  text(ctx, Math.max(0, dp).toFixed(1), 660, 380, C.green, 24, "right");
  text(ctx, "PSI", 670, 380, C.cyan, 16, "left");
  text(ctx, "CAB V/S", 520, 430, C.white, 20, "left");
  text(ctx, String(Math.round((s.vs * 0.16) / 50) * 50), 660, 430, C.green, 24, "right");
  text(ctx, "FT/MN", 670, 430, C.cyan, 16, "left");
  text(ctx, "CAB ALT", 520, 480, C.white, 20, "left");
  text(ctx, String(Math.round((s.cabAlt ?? 0) / 50) * 50), 660, 480, C.green, 24, "right");
  text(ctx, "FT", 670, 480, C.cyan, 16, "left");
  // cabin zone temperatures
  const zones = ["CKPT", "FWD", "MID", "AFT"];
  zones.forEach((z, k) => {
    text(ctx, z, 80 + k * 100, 420, C.white, 16);
    text(ctx, String(22 + (k % 2)), 80 + k * 100, 450, C.green, 22);
  });
  text(ctx, "°C", 470, 450, C.cyan, 16);
}

// ================================================================ standby instrument (ISIS)
export function drawISIS(ctx, W, H, sim) {
  const s = sim.state;
  clear(ctx, W, H);
  ctx.save();
  ctx.scale(W / 400, H / 400);
  const cx = 200, cy = 200, PX = 5;
  ctx.save();
  ctx.beginPath();
  ctx.rect(90, 60, 220, 280);
  ctx.clip();
  ctx.translate(cx, cy);
  ctx.rotate(-s.bank * D2R);
  ctx.translate(0, s.pitch * PX);
  ctx.fillStyle = C.sky;
  ctx.fillRect(-400, -800, 800, 800);
  ctx.fillStyle = C.ground;
  ctx.fillRect(-400, 0, 800, 800);
  line(ctx, [[-400, 0], [400, 0]], C.white, 2);
  for (let p = -20; p <= 20; p += 5) {
    if (!p) continue;
    line(ctx, [[-(p % 10 ? 12 : 26), -p * PX], [p % 10 ? 12 : 26, -p * PX]], C.white, 2);
  }
  ctx.restore();
  line(ctx, [[cx - 60, cy], [cx - 20, cy], [cx - 20, cy + 10]], C.yellow, 4);
  line(ctx, [[cx + 60, cy], [cx + 20, cy], [cx + 20, cy + 10]], C.yellow, 4);
  // speed and altitude boxes (scales omitted)
  ctx.fillStyle = "#222";
  ctx.fillRect(10, 60, 75, 280);
  ctx.fillRect(315, 60, 80, 280);
  for (let v = Math.floor((s.cas - 30) / 10) * 10; v <= s.cas + 30; v += 10) {
    const y = cy - (v - s.cas) * 4.5;
    if (y < 64 || y > 336 || v < 30) continue;
    line(ctx, [[70, y], [85, y]], C.white, 2);
    if (v % 20 === 0) text(ctx, String(v), 62, y, C.white, 18, "right");
  }
  const alt = sim.indicatedAlt(s.alt);
  for (let a = Math.floor((alt - 300) / 100) * 100; a <= alt + 300; a += 100) {
    const y = cy - (a - alt) * 0.45;
    if (y < 64 || y > 336) continue;
    line(ctx, [[315, y], [328, y]], C.white, 2);
    if (a % 200 === 0) text(ctx, String(a), 392, y, C.white, 16, "right");
  }
  ctx.fillStyle = "#000";
  ctx.fillRect(14, cy - 18, 68, 36);
  box(ctx, 14, cy - 18, 68, 36, C.yellow, 2);
  text(ctx, String(Math.round(s.cas)), 48, cy, C.white, 24);
  ctx.fillRect(318, cy - 18, 78, 36);
  box(ctx, 318, cy - 18, 78, 36, C.yellow, 2);
  text(ctx, String(Math.round(alt / 10) * 10), 357, cy, C.green, 20);
  text(ctx, s.std ? "STD" : `${Math.round(s.qnh)} hPa`, 357, 365, C.cyan, 18);
  text(ctx, `M.${pad(sim.airData().mach * 100, 2)}`, 48, 365, C.green, 18);
  ctx.restore();
}

// ================================================================ FCU (flight control unit) windows
export function drawFCU(ctx, W, H, sim) {
  const s = sim.state;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#2a3038";
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.scale(W / 1600, H / 200);
  const win = (x, w, label, value, managed) => {
    text(ctx, label, x + w / 2, 30, C.white, 20);
    ctx.fillStyle = "#0a0b0d";
    ctx.fillRect(x, 50, w, 70);
    text(ctx, value, x + w / 2, 86, "#ffb347", 40);
    if (managed) {
      ctx.beginPath();
      ctx.arc(x + w - 18, 86, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#ffb347";
      ctx.fill();
    }
  };
  win(40, 200, s.useMach ? "MACH" : "SPD", s.spdMgd ? "---" : s.useMach ? `.${pad(s.machTgt * 100, 2)}` : pad(s.spdTgt, 3), s.spdMgd);
  win(300, 200, "HDG", s.lat === "HDG" ? pad(s.hdgTgt, 3) : "---", s.lat !== "HDG");
  win(800, 260, "ALT", pad(s.altTgt, 5), s.vert === "CLB" || s.vert === "DES");
  win(1100, 220, "V/S", s.vert === "V/S" ? `${s.vsTgt >= 0 ? "+" : "-"}${pad(Math.abs(s.vsTgt) / 100, 2)}oo` : "-----", false);
  const btn = (x, label, on) => {
    ctx.fillStyle = "#1b1f24";
    ctx.fillRect(x, 130, 110, 56);
    box(ctx, x, 130, 110, 56, "#5b6470", 2);
    text(ctx, label, x + 55, 166, C.white, 20);
    if (on) {
      ctx.fillStyle = C.green;
      ctx.fillRect(x + 30, 138, 50, 6);
    }
  };
  btn(540, "AP1", s.ap);
  btn(660, "A/THR", s.athr);
  btn(1350, "LOC", s.lat === "LOC" || s.latArm === "LOC");
  btn(1470, "APPR", s.vert === "G/S" || s.vertArm === "G/S");
  ctx.restore();
}
