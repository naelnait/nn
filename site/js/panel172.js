// Cessna 172 instrument panel (classic round dials). Every dial is drawn from the flight state and only
// redrawn when a value it shows has changed.
import * as THREE from "three";
import { canvas, texture } from "./tex.js";

const TAU = Math.PI * 2;
const RAD = Math.PI / 180;
const W = 0.98; // panel width and height, m
const H = 0.42;
const TOP = 1.67;
const FONT = '"Helvetica Neue",Arial,sans-serif';
const WHITE = "#f3f4f5";
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// ------------------------------------------------------------ flight relations shown by the dials
export const turnRate = (bank, kt) => (kt > 1 ? (1091 * Math.tan(bank * RAD)) / kt : 0); // °/s
export const climb = (pitch, kt) => clamp(kt * 101.27 * Math.sin(pitch * RAD), -2000, 2000); // ft/min, incidence neglected
export const indicated = (alt, qnh) => alt + (qnh - 1013) * 28; // 28 ft per hPa
export const tas = (ias, alt) => ias / Math.sqrt((1 - 6.8756e-6 * alt) ** 4.2559); // ISA, no compressibility
const revs = (k) => (k < 0.2 ? k * 3500 : k < 0.85 ? 700 + ((k - 0.2) / 0.65) * 1700 : 2400 + ((k - 0.85) / 0.15) * 300);

// ------------------------------------------------------------ dial drawing, 320 px, centre (0, 0), angles clockwise from the top
const N = 320;
const at = (a, r) => [Math.sin(a * RAD) * r, -Math.cos(a * RAD) * r];
const line = (g, a, r0, r1, w, c = WHITE) => {
  g.strokeStyle = c;
  g.lineWidth = w;
  g.beginPath();
  g.moveTo(...at(a, r0));
  g.lineTo(...at(a, r1));
  g.stroke();
};
const arc = (g, a0, a1, r, w, c) => {
  g.strokeStyle = c;
  g.lineWidth = w;
  g.beginPath();
  g.arc(0, 0, r, (a0 - 90) * RAD, (a1 - 90) * RAD);
  g.stroke();
};
const word = (g, s, x, y, px, c = WHITE, bold = true) => {
  g.fillStyle = c;
  g.font = `${bold ? 700 : 400} ${px}px ${FONT}`;
  g.fillText(s, x, y);
};
const needle = (g, a, len, w, tail = 28, c = WHITE) => {
  g.save();
  g.rotate(a * RAD);
  g.shadowColor = "rgba(0,0,0,.6)";
  g.shadowBlur = 5;
  g.shadowOffsetY = 3;
  g.fillStyle = c;
  g.beginPath();
  g.moveTo(-w / 2, tail);
  g.lineTo(-w / 2, -len + w * 1.6);
  g.lineTo(0, -len);
  g.lineTo(w / 2, -len + w * 1.6);
  g.lineTo(w / 2, tail);
  g.fill();
  g.restore();
};
const hub = (g, r = 13) => {
  g.fillStyle = "#1b1e22";
  g.beginPath();
  g.arc(0, 0, r, 0, TAU);
  g.fill();
};

const asiAngle = (v) => (v < 40 ? v * 0.75 : 30 + (v - 40) * 1.875);
const DIALS = {
  asi: (g, s) => {
    arc(g, asiAngle(40), asiAngle(85), 122, 8, WHITE); // flap range
    arc(g, asiAngle(48), asiAngle(129), 134, 11, "#2fa35c");
    arc(g, asiAngle(129), asiAngle(163), 134, 11, "#e2b523");
    line(g, asiAngle(163), 116, 148, 7, "#d8392f");
    for (let v = 40; v <= 200; v += 5) line(g, asiAngle(v), v % 10 ? 132 : 122, 146, v % 10 ? 2 : 3.5);
    for (let v = 40; v <= 200; v += 20) word(g, v, ...at(asiAngle(v), 95), 27);
    word(g, "AIRSPEED", 0, -46, 17);
    word(g, "KNOTS", 0, 50, 17);
    needle(g, asiAngle(clamp(s.ias, 0, 200)), 126, 10);
    hub(g);
  },
  att: (g, s) => {
    g.save();
    g.beginPath();
    g.arc(0, 0, 150, 0, TAU);
    g.clip();
    g.rotate(-s.pb * RAD);
    const dy = clamp(s.pp, -25, 25) * 3.3;
    g.fillStyle = "#2a78bd";
    g.fillRect(-220, -300 + dy, 440, 300);
    g.fillStyle = "#6d4a2b";
    g.fillRect(-220, dy, 440, 300);
    g.fillStyle = WHITE;
    g.fillRect(-220, dy - 2, 440, 4);
    for (let p = -20; p <= 20; p += 5) if (p) g.fillRect(p % 10 ? -18 : -34, dy - p * 3.3 - 1.5, p % 10 ? 36 : 68, 3);
    for (const p of [-20, -10, 10, 20]) word(g, Math.abs(p), 50, dy - p * 3.3 + 1, 15);
    g.fillStyle = "#14161a"; // pointer of the bank scale moves with the horizon
    g.fillStyle = WHITE;
    g.beginPath();
    g.moveTo(0, -122);
    g.lineTo(-10, -102);
    g.lineTo(10, -102);
    g.fill();
    g.restore();
    arc(g, 0, 360, 141, 22, "#15181b");
    for (const a of [-90, -60, -30, -20, -10, 10, 20, 30, 60, 90]) line(g, a, 126, a % 30 ? 140 : 148, a % 30 ? 3 : 5);
    g.fillStyle = "#e8871e";
    g.beginPath();
    g.moveTo(0, -124);
    g.lineTo(-11, -146);
    g.lineTo(11, -146);
    g.fill();
    g.strokeStyle = "#e8871e";
    g.lineWidth = 7;
    g.lineJoin = "round";
    g.beginPath();
    g.moveTo(-88, 0);
    g.lineTo(-34, 0);
    g.lineTo(-17, 16);
    g.moveTo(88, 0);
    g.lineTo(34, 0);
    g.lineTo(17, 16);
    g.stroke();
    g.fillStyle = "#e8871e";
    g.beginPath();
    g.arc(0, 0, 6, 0, TAU);
    g.fill();
    g.fillStyle = "#15181b";
    g.fillRect(-40, 112, 80, 40);
  },
  alt: (g, s) => {
    const h = indicated(s.alt, s.qnh);
    for (let i = 0; i < 50; i++) line(g, i * 7.2, i % 5 ? 132 : 122, 146, i % 5 ? 2 : 4);
    for (let i = 0; i < 10; i++) word(g, i, ...at(i * 36, 100), 34);
    word(g, "ALT", 0, -48, 17);
    word(g, "100 FEET", 0, -30, 11);
    g.fillStyle = "#050607";
    g.fillRect(38, -15, 62, 30);
    g.strokeStyle = "#8b9096";
    g.lineWidth = 2;
    g.strokeRect(38, -15, 62, 30);
    word(g, Math.round(s.qnh), 69, 1, 21);
    word(g, "hPa", 69, 25, 12);
    // hatched flag seen below 10,000 ft
    if (h < 10000) {
      g.save();
      g.beginPath();
      g.rect(-26, 44, 52, 18);
      g.clip();
      for (let i = -3; i < 8; i++) {
        g.fillStyle = i % 2 ? WHITE : "#101215";
        g.beginPath();
        g.moveTo(-40 + i * 10, 66);
        g.lineTo(-30 + i * 10, 66);
        g.lineTo(-18 + i * 10, 40);
        g.lineTo(-28 + i * 10, 40);
        g.fill();
      }
      g.restore();
    }
    const k = Math.max(0, h);
    // 10,000 ft: thin hand ending in a triangle at the edge
    const a = k * 0.0036;
    line(g, a, 0, 124, 3);
    g.save();
    g.rotate(a * RAD);
    g.fillStyle = WHITE;
    g.beginPath();
    g.moveTo(0, -116);
    g.lineTo(-10, -142);
    g.lineTo(10, -142);
    g.fill();
    g.restore();
    needle(g, k * 0.036, 76, 17, 22);
    needle(g, k * 0.36, 124, 9, 34);
    hub(g);
  },
  tc: (g, s) => {
    const r = turnRate(s.pb, s.ias);
    for (const q of [-1, 1]) {
      g.save();
      g.scale(q, 1);
      g.fillStyle = WHITE;
      g.fillRect(112, -5, 34, 9); // wings level
      g.rotate(20 * RAD);
      g.fillRect(112, -5, 34, 9); // standard rate, 3° per second
      g.restore();
      word(g, q < 0 ? "L" : "R", q * 112, 74, 24);
    }
    word(g, "TURN COORDINATOR", 0, -84, 15);
    word(g, "2 MIN", 0, 100, 17);
    word(g, "NO PITCH INFORMATION", 0, 122, 10, "#c5c9cd", false);
    g.save();
    g.rotate(clamp((r / 3) * 20, -48, 48) * RAD);
    g.fillStyle = WHITE;
    g.beginPath();
    g.ellipse(0, 0, 106, 5, 0, 0, TAU);
    g.fill();
    g.beginPath();
    g.arc(0, 0, 13, 0, TAU);
    g.fill();
    g.fillRect(-32, -27, 64, 6);
    g.fillRect(-3, -40, 6, 34);
    g.restore();
    // ball in its curved glass tube: centred, the turn is coordinated
    g.lineCap = "round";
    g.strokeStyle = "#d9dcd2";
    g.lineWidth = 27;
    g.beginPath();
    g.arc(0, -150, 208, 72 * RAD, 108 * RAD);
    g.stroke();
    g.lineCap = "butt";
    g.fillStyle = "#101215";
    g.fillRect(-16, 42, 3, 30);
    g.fillRect(13, 42, 3, 30);
    g.beginPath();
    g.arc(0, 57, 11, 0, TAU);
    g.fill();
  },
  hi: (g, s) => {
    g.save();
    g.rotate(-s.hdg * RAD);
    for (let a = 0; a < 360; a += 5) line(g, a, a % 10 ? 128 : 118, 140, a % 10 ? 2 : 3.5);
    for (let i = 0; i < 12; i++) {
      g.save();
      g.rotate(i * 30 * RAD);
      word(g, ["N", 3, 6, "E", 12, 15, "S", 21, 24, "W", 30, 33][i], 0, -99, i % 3 ? 27 : 33);
      g.restore();
    }
    g.restore();
    g.fillStyle = "#e8871e";
    g.beginPath();
    g.moveTo(0, -122);
    g.lineTo(-10, -150);
    g.lineTo(10, -150);
    g.fill();
    // fixed aircraft, seen from above
    g.beginPath();
    g.moveTo(0, -62);
    g.lineTo(7, -46);
    g.lineTo(7, -20);
    g.lineTo(58, 6);
    g.lineTo(58, 16);
    g.lineTo(7, 6);
    g.lineTo(5, 40);
    g.lineTo(22, 52);
    g.lineTo(22, 60);
    g.lineTo(0, 54);
    g.lineTo(-22, 60);
    g.lineTo(-22, 52);
    g.lineTo(-5, 40);
    g.lineTo(-7, 6);
    g.lineTo(-58, 16);
    g.lineTo(-58, 6);
    g.lineTo(-7, -20);
    g.lineTo(-7, -46);
    g.fill();
  },
  vsi: (g, s) => {
    const a = (v) => 270 + (v / 2000) * 172;
    for (let v = -2000; v <= 2000; v += 100) line(g, a(v), v % 500 ? 132 : 120, 146, v % 500 ? 2 : 4);
    for (const v of [-1500, -1000, -500, 0, 500, 1000, 1500]) word(g, Math.abs(v / 100), ...at(a(v), 97), 28);
    word(g, "20", 94, 0, 28);
    word(g, "VERTICAL SPEED", 6, -40, 15);
    word(g, "UP", -48, -22, 14);
    word(g, "DN", -48, 24, 14);
    word(g, "100 FT PER MIN", 6, 46, 14);
    needle(g, a(s.vs), 122, 10);
    hub(g);
  },
  tach: (g, s) => {
    const a = (r) => 230 + (r / 3500) * 260;
    arc(g, a(2100), a(2700), 134, 11, "#2fa35c");
    line(g, a(2700), 114, 148, 7, "#d8392f");
    for (let r = 0; r <= 3500; r += 100) line(g, a(r), r % 500 ? 132 : 120, 146, r % 500 ? 2 : 4);
    for (let r = 0; r <= 3500; r += 500) word(g, r / 100, ...at(a(r), 97), 27);
    word(g, "RPM", 0, -36, 19);
    word(g, "HUNDREDS", 0, 44, 13);
    g.fillStyle = "#050607";
    g.fillRect(-42, 74, 84, 26);
    word(g, "1 4 0 7 6", 0, 88, 18);
    needle(g, a(revs(s.rpm)), 122, 10);
    hub(g);
  },
};
const cdi = (g, gs) => {
  g.save();
  g.rotate(-90 * RAD);
  for (let a = 0; a < 360; a += 5) line(g, a, a % 10 ? 130 : 122, 140, a % 10 ? 2 : 3);
  for (let i = 0; i < 12; i++) {
    g.save();
    g.rotate(i * 30 * RAD);
    word(g, ["N", 3, 6, "E", 12, 15, "S", 21, 24, "W", 30, 33][i], 0, -107, 21);
    g.restore();
  }
  g.restore();
  g.fillStyle = "#24282d";
  g.beginPath();
  g.arc(0, 0, 88, 0, TAU);
  g.fill();
  for (const d of [-60, -45, -30, -15, 15, 30, 45, 60]) {
    g.fillStyle = WHITE;
    g.beginPath();
    g.arc(d, 0, 3, 0, TAU);
    g.fill();
    if (gs) {
      g.beginPath();
      g.arc(0, d, 3, 0, TAU);
      g.fill();
    }
  }
  g.fillStyle = WHITE;
  g.fillRect(-2.5, -80, 5, 160);
  if (gs) g.fillRect(-80, -2.5, 160, 5);
  word(g, "NAV", -44, -46, 14);
  word(g, "TO", 46, 40, 15);
};
// twin engine gauge: two scales facing each other
const twin = (g, [l, r], [tl, tr], [gl, gr]) => {
  for (const [side, name, v, green] of [[-1, l, tl, gl], [1, r, tr, gr]]) {
    const a = (k) => side * (150 - k * 120);
    const [a0, a1] = [a(green[0]), a(green[1])].sort((x, y) => x - y);
    arc(g, a0, a1, 128, 13, "#2fa35c");
    for (let i = 0; i <= 4; i++) line(g, a(i / 4), 112, 142, 5);
    word(g, name, side * 50, 6, 30);
    g.save();
    g.translate(side * 26, 0);
    needle(g, a(v), 104, 13, 0);
    g.restore();
  }
};

const disc = (draw, lit) => {
  const [c, g] = canvas(N, N);
  const paint = (s) => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = "#101215";
    g.fillRect(0, 0, N, N);
    g.translate(N / 2, N / 2);
    g.textAlign = "center";
    g.textBaseline = "middle";
    draw(g, s);
  };
  const map = texture(c, { aniso: 8 });
  return { paint, map, material: new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: lit, roughness: 0.35, metalness: 0 }) };
};

// ------------------------------------------------------------ the panel, facing the crew; x = plane of the panel
export function buildPanel({ x, dark, metal, knobs }) {
  const group = new THREE.Group();
  const K = Math.min(innerWidth, innerHeight) < 700 ? 1500 : 2800; // px per metre
  const facing = (geo, mat, y, z, out) => {
    const m = new THREE.Mesh(geo, mat);
    m.rotation.y = -Math.PI / 2;
    m.position.set(x - out, y, z);
    m.receiveShadow = true;
    group.add(m);
    return m;
  };
  const sheet = (w, h, paint, lit) => {
    const [c, g] = canvas(Math.round(w * K), Math.round(h * K));
    g.scale(K / 1000, K / 1000); // drawn in millimetres
    g.textAlign = "center";
    g.textBaseline = "middle";
    paint(g);
    const map = texture(c, { aniso: 8 });
    return new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: lit, roughness: 0.75, metalness: 0 });
  };
  const mm = (y, z) => [(z + W / 2) * 1000, (TOP - y) * 1000];
  const small = [
    [["FUEL", "FUEL"], [0.7, 0.68], [[0.1, 1], [0.1, 1]]],
    [["EGT", "FF"], [0.6, 0.45], [[0, 0], [0, 0.6]]],
    [["OIL", "PSI"], [0.55, 0.6], [[0.25, 0.9], [0.4, 0.75]]],
    [["VAC", "AMP"], [0.5, 0.55], [[0.38, 0.62], [0, 0]]],
  ];

  // painted board: placards, screws, switches, breakers, glove box
  const board = sheet(W, H, (g) => {
    g.fillStyle = "#4a5058";
    g.fillRect(0, 0, W * 1000, H * 1000);
    const txt = (s, x0, y0, h = 5, c = "#e8eaec") => word(g, s, x0, y0, h, c);
    const frame = (x0, y0, w, h, r = 4) => {
      g.strokeStyle = "#2c3036";
      g.lineWidth = 0.9;
      g.beginPath();
      g.roundRect(x0, y0, w, h, r);
      g.stroke();
    };
    const screw = (x0, y0) => {
      g.fillStyle = "#23262a";
      g.beginPath();
      g.arc(x0, y0, 2.3, 0, TAU);
      g.fill();
      g.strokeStyle = "#8d949b";
      g.lineWidth = 0.6;
      g.beginPath();
      g.moveTo(x0 - 1.4, y0 - 1.4);
      g.lineTo(x0 + 1.4, y0 + 1.4);
      g.moveTo(x0 + 1.4, y0 - 1.4);
      g.lineTo(x0 - 1.4, y0 + 1.4);
      g.stroke();
    };
    frame(6, 8, 504, 262);
    frame(722, 8, 250, 262);
    for (const [a, b] of [[12, 14], [504, 14], [12, 264], [504, 264], [728, 14], [966, 14], [728, 264], [966, 264]]) screw(a, b);
    // glove box and right-hand side
    g.fillStyle = "#3d434a";
    g.beginPath();
    g.roundRect(738, 128, 218, 118, 6);
    g.fill();
    frame(738, 128, 218, 118, 6);
    g.fillStyle = "#1d2024";
    g.fillRect(836, 134, 22, 7);
    txt("F-GPLX", 847, 30, 13);
    txt("ELT", 762, 62, 5);
    txt("ARM", 762, 90, 4);
    txt("HOURS", 838, 62, 5);
    g.fillStyle = "#0b0c0e";
    g.fillRect(815, 68, 46, 14);
    txt("2 4 1 8 . 6", 838, 75.5, 8);
    txt("VA 105 KIAS · VFE 85 KIAS · VNE 163 KIAS", 847, 108, 5);
    // lower row: key, master, avionics, exterior lights
    txt("OFF", 24, 352, 3.6);
    txt("R", 27, 343, 3.6);
    txt("L", 35, 338.5, 3.6);
    txt("BOTH", 45, 343, 3.6);
    txt("START", 49, 352, 3.6);
    txt("MASTER", 85, 340, 4.4);
    txt("ALT  BAT", 85, 372, 4);
    txt("AVIONICS", 124, 340, 4.4);
    ["PUMP", "BCN", "LAND", "TAXI", "NAV", "STROBE", "PITOT"].forEach((s, i) => txt(s, 160 + i * 20, 340, 3.7));
    for (let i = 0; i < 15; i++) {
      g.fillStyle = "#15171a";
      g.beginPath();
      g.arc(18 + i * 19.6, 401, 4.6, 0, TAU);
      g.fill();
      txt(["5", "5", "10", "10", "5", "5", "15", "5", "5", "10", "5", "5", "5", "15", "5"][i], 18 + i * 19.6, 401.4, 4.4);
    }
    txt("ALT STATIC", 462, 381, 3.6);
    txt("THROTTLE", 518, 381, 3.8);
    txt("MIXTURE", 572, 381, 3.8);
    txt("FLAPS", 668, 372, 4.4);
    ["UP", "10°", "20°", "30°"].forEach((s, i) => txt(s, 652, 380 + i * 9.5, 3.8));
  }, 0.16);
  facing(new THREE.PlaneGeometry(W, H), board, TOP - H / 2, 0, 0.0006);

  // dials
  const bezelGeo = new Map();
  const bezel = (r) => bezelGeo.get(r) ?? bezelGeo.set(r, new THREE.TorusGeometry(r, r * 0.085, 10, 44)).get(r);
  const dial = (d, y, z, r) => {
    facing(new THREE.CircleGeometry(r * 0.98, 44), d.material, y, z, 0.0035);
    const b = facing(bezel(r), dark, y, z, 0.004);
    b.castShadow = true;
  };
  const knob = (y, z, r = 0.0055, h = 0.012, m = dark) => {
    const o = facing(new THREE.CylinderGeometry(r * 0.88, r, h, 18), m, y, z, 0.004 + h / 2);
    o.rotation.set(0, 0, Math.PI / 2);
    return o;
  };
  const live = {};
  const put = { asi: [1.592, -0.372], att: [1.592, -0.255], alt: [1.592, -0.138], tc: [1.468, -0.372], hi: [1.468, -0.255], vsi: [1.468, -0.138], tach: [1.34, -0.03] };
  for (const [k, [y, z]] of Object.entries(put)) {
    live[k] = disc(DIALS[k], 0.42);
    dial(live[k], y, z, k === "tach" ? 0.045 : 0.05);
  }
  knob(1.592 - 0.047, -0.138 - 0.043); // altimeter setting
  knob(1.468 - 0.047, -0.255 - 0.043); // gyro reset
  knob(1.468 - 0.047, -0.255 + 0.043); // heading bug
  knob(1.592 - 0.047, -0.255 + 0.043);
  [[1.592, true], [1.468, false]].forEach(([y, gs]) => {
    const d = disc((g) => cdi(g, gs), 0.42);
    d.paint();
    dial(d, y, -0.022, 0.05);
    knob(y - 0.047, -0.022 - 0.043); // OBS
  });
  small.forEach((q, i) => {
    const d = disc((g) => twin(g, ...q), 0.42);
    d.paint();
    dial(d, 1.62 - i * 0.056, -0.458, 0.0235);
  });

  // radio stack
  const RW = 0.158;
  const rows = [["AUDIO", 0.034], ["GPS", 0.054], ["COM 1", 0.044], ["COM 2", 0.044], ["XPDR", 0.042], ["AP", 0.042]];
  let y = 1.652;
  for (const [name, h] of rows) {
    const mat = sheet(RW, h, (g) => {
      const [w, k] = [RW * 1000, h * 1000];
      g.fillStyle = "#16181b";
      g.fillRect(0, 0, w, k);
      const glass = (x0, y0, a, b, c = "#07090a") => {
        g.fillStyle = c;
        g.fillRect(x0, y0, a, b);
      };
      const lcd = (s, x0, y0, px, c = "#ff8b2b") => word(g, s, x0, y0, px, c);
      const keys = (n, x0, y0, step, a = 9, b = 5, names = []) => {
        for (let i = 0; i < n; i++) {
          g.fillStyle = "#33383e";
          g.fillRect(x0 + i * step, y0, a, b);
          if (names[i]) word(g, names[i], x0 + i * step + a / 2, y0 + b / 2 + 0.3, 3);
        }
      };
      if (name === "AUDIO") {
        ["#3f7fd6", "#e2a52a", "#f0f2f4"].forEach((c, i) => glass(8 + i * 8, 9, 6, 6, c));
        ["O", "M", "A"].forEach((c, i) => word(g, c, 11 + i * 8, 12.3, 4.5, "#101215"));
        keys(8, 42, 8, 12.5, 10, 7, ["COM1", "COM2", "BOTH", "NAV1", "NAV2", "MKR", "DME", "SPKR"]);
        keys(8, 42, 19, 12.5, 10, 7, ["COM1", "COM2", "", "TEL", "HI", "LO", "TST", "ICS"]);
      } else if (name === "GPS") {
        glass(24, 6, 100, 36, "#0d2417");
        const c = "#7fe08a";
        lcd("LFPN", 44, 13, 7, c);
        lcd("DTK 098", 96, 13, 6, c);
        lcd("GS 112 kt", 48, 24, 6, c);
        lcd("ETE 00:27", 96, 24, 6, c);
        lcd("DIS 50.4 nm", 50, 34, 6, c);
        keys(5, 26, 45, 21, 14, 5, ["CDI", "OBS", "MSG", "FPL", "PROC"]);
      } else if (name.startsWith("COM")) {
        const two = name === "COM 2";
        glass(8, 7, 68, 20);
        glass(84, 7, 58, 20);
        lcd(two ? "121.50" : "118.10", 25, 17, 9.5);
        lcd(two ? "122.80" : "119.70", 59, 17, 9.5);
        lcd(two ? "113.60" : "110.70", 98.5, 17, 7.6);
        lcd(two ? "114.30" : "109.10", 127.5, 17, 7.6);
        word(g, name, 16, 33.5, 4.5);
        word(g, "NAV", 92, 33.5, 4.5);
        keys(1, 36, 31, 0, 12, 5, ["↔"]);
        keys(1, 106, 31, 0, 12, 5, ["↔"]);
      } else if (name === "XPDR") {
        glass(26, 7, 90, 16);
        lcd("7000", 74, 15.5, 13);
        lcd("ALT", 40, 15.5, 7);
        keys(8, 24, 28, 12.6, 10, 7, ["0", "1", "2", "3", "4", "5", "6", "7"]);
        keys(1, 6, 28, 0, 13, 7, ["IDENT"]);
      } else {
        glass(20, 7, 116, 14);
        lcd("HDG", 38, 14.5, 9);
        lcd("ALT", 68, 14.5, 9);
        lcd("3500", 112, 14.5, 9);
        keys(7, 16, 27, 18, 14, 8, ["AP", "HDG", "NAV", "APR", "REV", "ALT", "UP"]);
      }
    }, 0.5);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.018, h - 0.002, RW), dark);
    box.position.set(x - 0.009, y - h / 2, 0.126);
    box.castShadow = true;
    group.add(box);
    facing(new THREE.PlaneGeometry(RW, h - 0.002), mat, y - h / 2, 0.126, 0.0186);
    if (name !== "XPDR" && name !== "AP" && name !== "AUDIO")
      for (const z of name === "GPS" ? [-0.067, 0.066] : [-0.0045 + 0.079, -0.07 + 0.056 - 0.0]) if (name === "GPS") knob(y - h + 0.013, 0.126 + z, 0.0065, 0.034, metal);
    if (name.startsWith("COM")) for (const z of [0.0005, 0.068]) knob(y - h + 0.011, 0.126 + z, 0.0055, 0.032, metal);
    y -= h;
  }

  // rocker switches, key, flap lever
  const rocker = (z, c, w = 0.011) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.019, w), c);
    b.position.set(x - 0.004, TOP - 0.356, z - W / 2);
    b.rotation.z = 0.22;
    b.castShadow = true;
    group.add(b);
  };
  const red = new THREE.MeshStandardMaterial({ color: 0xb3322a, roughness: 0.5 });
  const pale = new THREE.MeshStandardMaterial({ color: 0xd9dcdf, roughness: 0.55 });
  rocker(0.079, red);
  rocker(0.091, red);
  rocker(0.124, pale, 0.016);
  for (let i = 0; i < 7; i++) rocker(0.16 + i * 0.02, i === 0 ? red : pale, 0.013);
  const key = knob(TOP - 0.355, 0.0365 - W / 2, 0.009, 0.01, metal);
  key.castShadow = true;
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.02, 0.003), metal);
  blade.position.set(x - 0.026, TOP - 0.355, 0.0365 - W / 2);
  group.add(blade);
  const flap = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.007, 0.022), pale);
  flap.position.set(x - 0.018, TOP - 0.38, 0.672 - W / 2);
  group.add(flap);
  knob(TOP - 0.078, 0.762 - W / 2, 0.004, 0.018, red);
  knobs?.forEach?.((k) => group.add(k));

  // redraw what has changed
  const last = {};
  const uses = { asi: ["ias"], att: ["pb", "pp"], alt: ["alt", "qnh"], tc: ["pb", "ias"], hi: ["hdg"], vsi: ["vs"], tach: ["rpm"] };
  const step = { ias: 0.25, alt: 2, qnh: 0.5, pb: 0.2, pp: 0.1, vs: 8, hdg: 0.2, rpm: 0.004 };
  const update = (S) => {
    flap.position.y = TOP - 0.38 - S.flaps * 0.0285;
    const s = { ...S, vs: climb(S.pp, S.ias) };
    for (const [k, vars] of Object.entries(uses)) {
      const sig = vars.map((v) => Math.round(s[v] / step[v])).join();
      if (last[k] === sig) continue;
      last[k] = sig;
      live[k].paint(s);
      live[k].map.needsUpdate = true;
    }
  };
  return {
    group,
    update,
    // the heading and the altitude follow the attitude, as in flight
    tick(dt, S) {
      if (!S.live || (!S.pb && !S.pp)) return;
      S.hdg = (S.hdg + turnRate(S.pb, S.ias) * dt + 360) % 360;
      S.alt = clamp(S.alt + (climb(S.pp, S.ias) / 60) * dt, 0, 14000);
      update(S);
    },
  };
}
