const DATA = __DATA__;
const P = DATA.P;

// ---------------------------------------------------------------- modèle
// Circuit à pression constante, chiffres d'un système avion de 3 000 psi.
const M = {
  pSys: 3000, // psi, réglage du compensateur de la pompe
  pCut: 2850, // psi, début de dé-cylindrage
  pPre: 1000, // psi, précharge azote
  vAcc: 1.0, // L, volume total de l'accumulateur
  vComp: 0.02, // L, élasticité des tuyauteries quand l'accu est vide
  qMax: 0.15, // L/s, débit max de la pompe
  vExt: 0.25, // L, volume côté fond pour une course complète
  vRet: 0.15, // L, volume côté tige (section annulaire)
  speed: 0.45, // course/s à pleine pression (limiteur de débit)
  loadExt: 800, // psi nécessaires pour pousser la charge
  loadRet: 300, // psi pour la ramener
  leak: 0.004 / 3000, // L/s par psi : fuites internes
  vTank: 3.0, // L, capacité du réservoir
  vFill: 2.75, // L, fluide dans le réservoir accu vide, tige rentrée
};
const S = { vf: -M.vComp, x: 0, sel: 0, pump: false, spin: 0, lever: 0 };
const pressureOf = (vf) => (vf > 0 ? M.pPre / (1 - vf / M.vAcc) : Math.max(0, M.pPre * (1 + vf / M.vComp)));
function step(dt) {
  S.spin += ((S.pump ? 1 : 0) - S.spin) * (1 - Math.exp(-dt / 0.35));
  const p = pressureOf(S.vf);
  const qPump = M.qMax * S.spin * Math.min(1, Math.max(0, (M.pSys - p) / (M.pSys - M.pCut)));
  let qAct = 0;
  const load = S.sel > 0 ? M.loadExt : M.loadRet;
  const free = (S.sel > 0 && S.x < 1) || (S.sel < 0 && S.x > 0);
  if (S.sel !== 0 && free && p > load) {
    const v = M.speed * Math.sqrt((p - load) / (M.pSys - load));
    S.x = Math.min(1, Math.max(0, S.x + S.sel * v * dt));
    qAct = v * (S.sel > 0 ? M.vExt : M.vRet);
  }
  S.vf = Math.max(-M.vComp, Math.min(M.vAcc * 0.8, S.vf + (qPump - qAct - M.leak * p) * dt));
}
const pressure = () => pressureOf(S.vf);
const stored = () => Math.max(0, S.vf);
const tankLevel = () => (M.vFill - stored() - S.x * (M.vExt - M.vRet)) / M.vTank;

// ---------------------------------------------------------------- dessin
const stage = document.querySelector(".hy-stage");
const svg = stage.querySelector(".hy-front");
const strokeItems = [...svg.querySelectorAll("[data-stroke]")];
const needle = svg.querySelector('[data-part="needle"]');
const gasNeedle = svg.querySelector('[data-part="gas-needle"]');
const fluid = svg.querySelector('[data-part="fluid"]');
const lever = svg.querySelector('[data-part="lever"]');
const lamp = svg.querySelector('[data-part="lamp"]');
const readout = document.querySelector("[data-readout]");
const live = document.querySelector("[data-live]");
const pumpBtn = document.querySelector("[data-pump]");
const selBtns = [...document.querySelectorAll("[data-sel]")];
const still = matchMedia("(prefers-reduced-motion: reduce)");

const needleD = (share, g) => {
  const a = DATA.from + DATA.sweep * Math.min(1, Math.max(0, share));
  const [cx, cy] = g.c;
  return lineOnTop([cx - Math.sin(a) * 2.4, cy + Math.cos(a) * 2.4], [cx + Math.sin(a) * g.r, cy - Math.cos(a) * g.r], g.z, P);
};
const shown = { needle: -1, gas: -1, level: -1, lever: -1, x: -1, lamp: null };
const fmt = (v, d) => v.toFixed(d).replace(".", ",");
function draw() {
  const p = pressure();
  const pShare = Math.round((p / 4000) * 400) / 400;
  if (pShare !== shown.needle) needle.setAttribute("d", needleD(pShare, DATA.gauge)), (shown.needle = pShare);
  const gas = Math.round((Math.max(p, M.pPre) / 4000) * 200) / 200;
  if (gas !== shown.gas) gasNeedle.setAttribute("d", needleD(gas, DATA.accGauge)), (shown.gas = gas);
  const level = Math.round(tankLevel() * 300) / 300;
  if (level !== shown.level) {
    const g = DATA.glass;
    fluid.innerHTML = solidSvg(cylinder(g.c[0], g.c[1], g.r, g.z0, Math.max(0.6, g.h * level), P, 20), { tone: "hi" });
    shown.level = level;
  }
  const index = Math.round((S.lever + 30) / 2);
  if (index !== shown.lever) lever.innerHTML = DATA.lever.frames[Math.max(0, Math.min(30, index))], (shown.lever = index);
  const x = Math.round(S.x * 2000) / 2000;
  if (x !== shown.x) {
    const d = [DATA.strokePx[0] * x, DATA.strokePx[1] * x];
    for (const el of strokeItems) {
      el.setAttribute("transform", `translate(${d[0].toFixed(2)} ${d[1].toFixed(2)})`);
      holdStill(el, d);
    }
    shown.x = x;
  }
  if (shown.lamp !== S.pump) lamp.style.opacity = S.pump ? "1" : "0.15", (shown.lamp = S.pump);
  const text = `${Math.round(p / 10) * 10} psi · ${Math.round(p * 0.0689476)} bar · accu ${fmt(stored(), 2)} L · vérin ${Math.round(S.x * 100)} %`;
  if (readout.textContent !== text) readout.textContent = text;
}

function sync() {
  pumpBtn.setAttribute("aria-pressed", String(S.pump));
  for (const b of selBtns) b.setAttribute("aria-pressed", String(Number(b.dataset.sel) === S.sel));
}
const say = (text) => {
  if (live.textContent !== text) live.textContent = text;
};

// ---------------------------------------------------------------- visite guidée
const TOUR = [
  [6.5, true, 0, "Pompe en marche : la pression monte, l'accumulateur se charge."],
  [3.6, true, 1, "Levier sur SORTIR : le fluide pousse le piston côté fond."],
  [1.6, true, 0, "Neutre : le vérin est bloqué hydrauliquement."],
  [3.6, true, -1, "RENTRER : le fluide arrive côté tige, la section est plus petite."],
  [2.2, false, 0, "Pompe arrêtée : le clapet anti-retour garde la pression."],
  [4.5, false, 1, "Sortie sur l'accumulateur seul : la pression chute (Boyle-Mariotte)."],
  [4.5, false, -1, "Rentrée : l'accumulateur se vide jusqu'à la précharge."],
  [2.0, false, 0, "Accumulateur vide : le manomètre d'azote lit la précharge, 1 000 psi."],
];
let touring = !still.matches;
let tourT = 0;
let tourI = -1;
let idle = 0;
function tour(dt) {
  tourT += dt;
  let t = tourT;
  let i = 0;
  const total = TOUR.reduce((s, [d]) => s + d, 0);
  t %= total;
  while (t > TOUR[i][0]) t -= TOUR[i][0], i++;
  if (i !== tourI) {
    tourI = i;
    S.pump = TOUR[i][1];
    S.sel = TOUR[i][2];
    say(TOUR[i][3]);
    sync();
  }
}

let frame = 0;
let last = 0;
let visible = false;
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 20) : 1 / 60;
  last = now;
  if (touring) tour(dt);
  const sub = 10;
  for (let i = 0; i < sub; i++) step(dt / sub);
  const target = S.sel * 28;
  S.lever = still.matches ? target : S.lever + (target - S.lever) * (1 - Math.exp(-dt / 0.12));
  draw();
  frame = visible ? requestAnimationFrame(tick) : 0;
}
const run = () => {
  if (!frame && visible) (last = 0), (frame = requestAnimationFrame(tick));
};
function takeOver() {
  touring = false;
  clearTimeout(idle);
  idle = setTimeout(() => {
    touring = !still.matches;
    tourT = 0;
    tourI = -1;
  }, 12000);
  sync();
  run();
}
const setPump = (on) => {
  S.pump = on;
  say(on ? "Pompe en marche." : "Pompe arrêtée : l'accumulateur seul alimente le circuit.");
  takeOver();
};
const setSel = (v) => {
  S.sel = v;
  say(v > 0 ? "Distributeur sur SORTIR." : v < 0 ? "Distributeur sur RENTRER." : "Distributeur au neutre : vérin verrouillé hydrauliquement.");
  takeOver();
};
pumpBtn.addEventListener("click", () => setPump(!S.pump));
for (const b of selBtns) b.addEventListener("click", () => setSel(Number(b.dataset.sel)));
stage.addEventListener("keydown", (e) => {
  if (e.key === "p" || e.key === "P") setPump(!S.pump);
  else if (e.key === "ArrowRight") setSel(Math.min(1, S.sel + 1));
  else if (e.key === "ArrowLeft") setSel(Math.max(-1, S.sel - 1));
  else if (e.key === "ArrowDown" || e.key === "ArrowUp") setSel(0);
  else return;
  e.preventDefault();
});
new IntersectionObserver((entries) => {
  visible = entries[entries.length - 1].isIntersecting;
  run();
}, { rootMargin: "120px 0px" }).observe(stage);
if (still.matches) {
  // image fixe : accu chargé, vérin à mi-course
  S.pump = true;
  S.vf = M.vAcc * (1 - M.pPre / M.pSys);
  S.x = 0.5;
}
sync();
draw();
window.__hy = { S, M, pressure };
