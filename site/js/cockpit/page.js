// Route #/poste[/display]: shows the 3D flight deck in the stage and its controls and explanations
// in the side panel. The aircraft viewer is paused while the flight deck is on screen.
import { t as T } from "../i18n.js";
import { icon } from "../icons.js";
import { createCockpit } from "./scene.js";
import { DISPLAYS } from "./notes.js";
import { SD_PAGES } from "./displays.js";
import { speeds } from "./sim.js";

const SCEN = [
  ["ground", T("Au sol", "On ground")],
  ["takeoff", T("Décollage", "Take-off")],
  ["climb", T("Montée", "Climb")],
  ["cruise", T("Croisière", "Cruise")],
  ["approach", T("Approche ILS", "ILS approach")],
];
const FAILS = [
  ["pitot1", T("Pitot commandant bouché", "Captain pitot blocked")],
  ["eng2", T("Panne moteur 2", "Engine 2 failure")],
  ["hydG", T("Perte hydraulique verte", "Green hydraulic loss")],
];
const VIEWS = [
  ["home", T("Ensemble", "Overview")],
  ["captain", T("Place gauche", "Left seat")],
  ["pfd", "PFD"],
  ["nd", "ND"],
  ["ewd", "EWD"],
  ["sd", "SD"],
  ["isis", T("Secours", "Standby")],
  ["fcu", "FCU"],
  ["pedestal", T("Piédestal", "Pedestal")],
  ["overhead", T("Plafonnier", "Overhead")],
];
const DU_OF = { pfd2: "pfd", nd2: "nd", efis1: "fcu", efis2: "fcu" };

export function mountCockpit({ stage, panel, viewer, crumbs, tip }) {
  let ck = null;
  let current = null;
  let zoom = null;
  let readoutTimer = 0;

  const ensure = () => {
    if (ck) return ck;
    ck = createCockpit(stage, {
      onPick: (du) => (location.hash = `#/poste/${DU_OF[du] ?? du}`),
      onHover: (du, e) => {
        if (!du || !e) {
          tip.hidden = true;
          return;
        }
        const key = DU_OF[du] ?? du;
        const r = stage.getBoundingClientRect();
        tip.textContent = `${DISPLAYS[key]?.name ?? du}${du.endsWith("2") ? T(" (copilote)", " (first officer)") : ""}`;
        tip.style.left = `${e.clientX - r.left}px`;
        tip.style.top = `${e.clientY - r.top}px`;
        tip.hidden = false;
      },
    });
    ck.sim.onChange(() => renderState());
    return ck;
  };

  // ---------------------------------------------------------------- enlarged 2D view
  function openZoom(id) {
    closeZoom();
    const wrap = document.createElement("div");
    wrap.className = "du-zoom";
    const [w, h] = DISPLAYS[id].size;
    wrap.innerHTML = `<div class="du-zoom-in"><canvas width="${w}" height="${h}"></canvas><button class="chip" type="button">${T("Fermer", "Close")} ✕</button></div>`;
    stage.appendChild(wrap);
    const c = wrap.querySelector("canvas");
    const ctx = c.getContext("2d");
    const off = ck.onRedraw(() => ck.drawInto(id, ctx, w, h, ck.markers === id));
    wrap.addEventListener("click", (e) => {
      if (e.target === wrap || e.target.closest("button")) closeZoom();
    });
    zoom = { wrap, off };
  }
  function closeZoom() {
    if (!zoom) return;
    zoom.off();
    zoom.wrap.remove();
    zoom = null;
  }

  // ---------------------------------------------------------------- panel
  const btn = (act, label, on = false, extra = "") => `<button type="button" class="chip" data-act="${act}" aria-pressed="${on}" ${extra}>${label}</button>`;
  function render() {
    const s = ck.sim.state;
    const d = current && DISPLAYS[current];
    panel.innerHTML = `${crumbs(["#/", T("Accueil", "Home")], ["#/instruments", T("022 Instrumentation", "022 Instrumentation")], [null, T("Poste de pilotage", "Flight deck")])}
    <h1>${T("Poste de pilotage en 3D", "3D flight deck")}</h1>
    ${d ? `` : `<p>${T(
      "Poste de pilotage simplifié d'un biréacteur long-courrier à écrans. Les écrans sont calculés en temps réel par un petit modèle de vol : changez de phase, déclenchez une panne ou agissez sur le FCU et observez ce que chaque écran affiche. Cliquez sur un écran pour l'étudier.",
      "Simplified flight deck of a long-haul twin with glass displays. The screens are computed in real time by a small flight model: change the phase of flight, trigger a failure or use the FCU and watch what each display shows. Click a display to study it.",
    )}</p>`}
    <div class="ck-sec"><b>${T("Vue", "View")}</b><div class="ck-row">${VIEWS.map(([id, l]) => btn(`view:${id}`, l, current === id)).join("")}</div></div>
    ${d ? displayHtml(current, d) : ""}
    <div class="ck-sec"><b>${T("Phase de vol", "Phase of flight")}</b><div class="ck-row">${SCEN.map(([id, l]) => btn(`scen:${id}`, l, ck.sim.scenario === id)).join("")}</div>
      <div class="ck-row">${btn("speed:1", "×1", speedNow === 1)}${btn("speed:4", "×4", speedNow === 4)}${btn("speed:0", T("Pause", "Pause"), speedNow === 0)}</div></div>
    <div class="ck-sec"><b>${T("Pannes", "Failures")}</b><div class="ck-row">${FAILS.map(([id, l]) => btn(`fail:${id}`, l, s.fail[id])).join("")}</div></div>
    <div class="ck-sec" id="ck-state"></div>
    <div class="ck-sec"><b>FCU</b>
      <div class="ck-grid">
        <span>${T("Vitesse", "Speed")}</span>${btn("fcu:spd:-10", "−")}${btn("fcu:spd:10", "+")}${btn("fcu:spdmach", "SPD/MACH")}
        <span>${T("Cap", "Heading")}</span>${btn("fcu:hdg:-10", "−10°")}${btn("fcu:hdg:10", "+10°")}${btn("fcu:nav", "NAV")}
        <span>Altitude</span>${btn("fcu:alt:-1000", "−1000")}${btn("fcu:alt:1000", "+1000")}${btn("fcu:altpull", T("Tirer (OP)", "Pull (OP)"))}
        <span>V/S</span>${btn("fcu:vs:-500", "−500")}${btn("fcu:vs:500", "+500")}<span></span>
        <span>${T("Engagement", "Engagement")}</span>${btn("fcu:ap", "AP1", s.ap)}${btn("fcu:athr", "A/THR", s.athr)}<span></span>
      </div></div>
    <div class="ck-sec"><b>EFIS / ECAM</b>
      <div class="ck-grid">
        <span>${T("Calage", "Baro")}</span>${btn("fcu:qnh:-1", "QNH −")}${btn("fcu:qnh:1", "QNH +")}${btn("fcu:std", "STD", s.std)}
        <span>ND</span>${btn("fcu:ndmode", T("Mode", "Mode"))}${btn("fcu:ndrange:-1", T("Échelle −", "Range −"))}${btn("fcu:ndrange:1", T("Échelle +", "Range +"))}
      </div>
      <div class="ck-row">${SD_PAGES.map((p) => btn(`fcu:sd:${p}`, p, s.sdPage === p)).join("")}</div></div>
    <div class="ck-sec"><b>${T("Configuration et pilotage manuel", "Configuration and manual flying")}</b>
      <div class="ck-grid">
        <span>${T("Becs/volets", "Slats/flaps")}</span>${btn("fcu:config:-1", T("Rentrer", "Up"))}${btn("fcu:config:1", T("Sortir", "Down"))}<span></span>
        <span>${T("Train, aérofreins", "Gear, speed brakes")}</span>${btn("fcu:gear", T("Train", "Gear"), !!s.gear)}${btn("fcu:speedbrake", T("Aérofreins", "Speed brakes"), !!s.speedbrake)}<span></span>
      </div>
      <label class="ck-sl">${T("Assiette (PA coupé)", "Pitch (AP off)")} <input type="range" min="-10" max="20" step="0.5" value="${s.stickPitch}" data-sl="pitch"></label>
      <label class="ck-sl">${T("Inclinaison (PA coupé)", "Bank (AP off)")} <input type="range" min="-40" max="40" step="1" value="${s.stickBank}" data-sl="bank"></label>
      <label class="ck-sl">${T("Manettes (A/THR coupée)", "Thrust levers (A/THR off)")} <input type="range" min="0" max="1" step="0.01" value="${s.lever}" data-sl="lever"></label>
    </div>
    <p style="color:var(--muted);font-size:12.5px">${T(
      "Modèle pédagogique : présentation inspirée des écrans d'un long-courrier moderne, simplifiée et sans valeur opérationnelle. Les vitesses caractéristiques, régimes et débits sont des ordres de grandeur calculés par le modèle (atmosphère type, relations exactes CAS, Mach et TAS).",
      "Teaching model: layout inspired by the displays of a modern long-haul aircraft, simplified and with no operational value. Characteristic speeds, engine speeds and flows are orders of magnitude computed by the model (standard atmosphere, exact CAS, Mach and TAS relations).",
    )}</p>`;
    renderState();
  }

  function displayHtml(id, d) {
    const on = ck.markers === id;
    return `<div class="ck-du">
      <h2>${d.name}</h2>
      <p>${d.intro}</p>
      <div class="ck-row">${btn(`marks:${id}`, T("Repères numérotés", "Numbered call-outs"), on)}${btn(`zoom:${id}`, T("Agrandir l'écran", "Enlarge display"))}</div>
      <ol class="ck-notes">${d.notes
        .map(([, , title, text, href]) => `<li><b>${title}</b> ${text}${href ? ` <a href="${href}">${T("→ cours", "→ course")}</a>` : ""}</li>`)
        .join("")}</ol></div>`;
  }

  // live values of the model, to compare with what the displays show
  function renderState() {
    const el = panel.querySelector("#ck-state");
    if (!el || !ck) return;
    const s = ck.sim.state;
    const ad = ck.sim.airData();
    const sp = speeds(s);
    const r = (v, n = 0) => (Number.isFinite(v) ? v.toFixed(n) : "—");
    el.innerHTML = `<b>${T("Valeurs du modèle", "Model values")}</b>
    <div class="ck-vals">
      <span>CAS</span><i>${r(s.cas)} kt</i><span>Mach</span><i>${r(ad.mach, 3)}</i><span>TAS</span><i>${r(ad.tas)} kt</i><span>GS</span><i>${r(ck.sim.groundSpeed())} kt</i>
      <span>${T("Altitude", "Altitude")}</span><i>${r(s.alt)} ft</i><span>V/S</span><i>${r(s.vs)} ft/min</i><span>${T("Assiette", "Pitch")}</span><i>${r(s.pitch, 1)}°</i><span>${T("Incidence", "AoA")}</span><i>${r(s.alpha, 1)}°</i>
      <span>${T("Pente", "FPA")}</span><i>${r(s.gamma, 1)}°</i><span>${T("Inclinaison", "Bank")}</span><i>${r(s.bank)}°</i><span>N1</span><i>${r(s.n1[0], 1)} / ${r(s.n1[1], 1)} %</i><span>FF</span><i>${r(s.ff[0] + s.ff[1])} kg/h</i>
      <span>SAT</span><i>${r(ad.sat)} °C</i><span>TAT</span><i>${r(ad.tat)} °C</i><span>VLS</span><i>${r(sp.vls)} kt</i><span>VMAX</span><i>${r(sp.vmax)} kt</i>
      ${s.fail.pitot1 ? `<span>CAS ADR 1</span><i style="color:var(--warn)">${r(ad.cas1)} kt</i>` : ""}
    </div>`;
  }

  let speedNow = 1;
  panel.addEventListener("click", (e) => {
    if (!current && !panel.querySelector(".ck-sec")) return;
    const b = e.target.closest("[data-act]");
    if (!b || !ck) return;
    const [kind, a, v] = b.dataset.act.split(":");
    if (kind === "view") {
      if (DISPLAYS[a]) location.hash = `#/poste/${a}`;
      else {
        if (current) location.hash = "#/poste";
        setTimeout(() => ck.focus(a), current ? 60 : 0);
      }
      return;
    }
    if (kind === "scen") ck.sim.load(a);
    if (kind === "fail") ck.sim.toggleFail(a);
    if (kind === "speed") {
      speedNow = Number(a);
      ck.setSpeed(speedNow);
    }
    if (kind === "fcu") ck.sim.fcu(a, v === undefined ? undefined : isNaN(Number(v)) ? v : Number(v));
    if (kind === "marks") ck.setMarkers(ck.markers === a ? null : a);
    if (kind === "zoom") return openZoom(a);
    const y = panel.parentElement.scrollTop;
    render();
    panel.parentElement.scrollTop = y;
  });
  panel.addEventListener("input", (e) => {
    const sl = e.target.closest("[data-sl]");
    if (!sl || !ck) return;
    ck.sim.fcu(sl.dataset.sl, Number(sl.value));
  });

  return {
    show(id) {
      ensure();
      const key = DU_OF[id] ?? id;
      current = DISPLAYS[key] ? key : null;
      stage.classList.add("cockpit-mode");
      if (!stage.querySelector(".ck-exit")) {
        const ex = document.createElement("a");
        ex.className = "chip ck-exit";
        ex.href = "#/";
        ex.innerHTML = `${icon("chevLeft")}${T("Retour à l'avion", "Back to the aircraft")}`;
        stage.appendChild(ex);
      }
      viewer.pause?.(true);
      ck.start();
      if (current) {
        ck.focus(id && id !== key ? id : key);
      } else if (!id) ck.focus("home");
      render();
      clearInterval(readoutTimer);
      readoutTimer = setInterval(renderState, 300);
      document.title = `${T("Poste de pilotage", "Flight deck")} · A350-900 ATPL 3D`;
    },
    hide() {
      if (!ck || !ck.running) return;
      closeZoom();
      clearInterval(readoutTimer);
      ck.stop();
      stage.classList.remove("cockpit-mode");
      viewer.pause?.(false);
      tip.hidden = true;
    },
  };
}
