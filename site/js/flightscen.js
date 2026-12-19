// Scripted demonstrations flown on the flight-dynamics model (js/flightsim.js): a "pilot"
// applies inputs (with simple closed-loop laws where a pilot would fly precisely) and the
// aircraft responds according to its stability derivatives.
import { t as T } from "./i18n.js";
import { G0, U0 } from "./flightsim.js";

const D = (d) => (d * Math.PI) / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Pilot laws
// bank hold with ailerons
const bankLaw = (sim, target) => clamp(1.4 * (target - sim.s.ph) - 1.1 * sim.s.p, D(-25), D(25));
// turn coordination with the rudder (cancel sideslip)
const coordLaw = (sim) => clamp(2.6 * sim.s.b, D(-30), D(30));
// altitude hold with the elevator, with the feed-forward needed in a banked turn
function pitchLaw(sim, st) {
  const ph = sim.s.ph;
  const n = 1 / Math.max(0.3, Math.cos(ph));
  const qTurn = (G0 * Math.sin(ph) * Math.tan(ph)) / U0;
  const ff = 0.0766 * (n - 1) + 0.28 * qTurn;
  const e = (st.h0 ?? 0) - sim.s.h;
  st.i = clamp((st.i ?? 0) + e * 0.0004 * st.dt, -0.05, 0.05);
  return clamp(ff + 0.0009 * e + 0.012 * -sim.info().vs + 0.9 * (qTurn - sim.s.q) + st.i, D(-15), D(30));
}

export const SCENARIOS = {
  // ---- level turn: bank, load factor, turn rate
  turn: {
    duration: 46,
    chart: [
      { key: "bankDeg", label: T("inclinaison", "bank"), unit: "°", min: -10, max: 50, color: "#4cc2ff" },
      { key: "n", label: "n", unit: "g", min: 0.8, max: 1.6, color: "#ffb648" },
    ],
    control(t, sim, st) {
      let target = 0;
      let phase;
      if (t < 3) phase = T("Vol rectiligne en palier : portance = poids, n = 1", "Straight and level: lift = weight, n = 1");
      else if (t < 18) {
        target = D(30);
        phase = t < 7 ? T("Mise en virage : ailerons (lacet inverse compensé au palonnier)", "Rolling in: ailerons (adverse yaw cancelled with rudder)") : T("Virage à 30° : la portance inclinée doit croître (n = 1/cos φ = 1,15) — on tire sur le manche", "30° turn: the tilted lift must grow (n = 1/cos φ = 1.15) — back pressure on the stick");
      } else if (t < 32) {
        target = D(45);
        phase = T("Virage à 45° : n = 1,41, taux de virage plus élevé, vitesse de décrochage × √n", "45° turn: n = 1.41, higher turn rate, stall speed × √n");
      } else {
        target = 0;
        phase = t < 37 ? T("Sortie de virage : ailerons opposés, on relâche la profondeur", "Rolling out: opposite aileron, release the back pressure") : T("Retour en palier rectiligne", "Back to straight and level");
      }
      sim.cmd.da = bankLaw(sim, target);
      sim.cmd.dr = coordLaw(sim);
      sim.cmd.de = pitchLaw(sim, st);
      return { phase };
    },
  },

  // ---- primary controls and the response about each axis
  controls: {
    duration: 40,
    chart: [
      { key: "bankDeg", label: T("roulis φ", "roll φ"), unit: "°", min: -30, max: 30, color: "#4cc2ff" },
      { key: "pitchDeg", label: T("tangage θ", "pitch θ"), unit: "°", min: -4, max: 12, color: "#5fd38d" },
      { key: "betaDeg", label: T("dérapage β", "sideslip β"), unit: "°", min: -8, max: 8, color: "#ffb648" },
    ],
    control(t, sim, st) {
      let phase;
      let bank = 0;
      let de = null;
      let dr = null;
      if (t < 2) phase = T("Vol stabilisé, gouvernes au neutre", "Steady flight, controls neutral");
      else if (t < 12) {
        bank = t < 7 ? D(25) : 0;
        phase = T("Ailerons (+ spoilers) → roulis autour de l'axe longitudinal", "Ailerons (+ spoilers) → roll about the longitudinal axis");
      } else if (t < 22) {
        de = t < 13 ? D(4) : 0;
        phase = t < 13 ? T("Profondeur vers le haut → tangage à cabrer autour de l'axe transversal", "Elevator up → nose-up pitch about the lateral axis") : T("Manche relâché : l'avion revient vers son incidence d'équilibre (stabilité longitudinale)", "Stick released: the aircraft returns to its trim angle of attack (longitudinal stability)");
      } else if (t < 34) {
        dr = t < 24.5 ? D(5) : 0;
        phase = t < 25 ? T("Direction à droite → lacet, puis roulis induit (effet secondaire du dérapage)", "Right rudder → yaw, then induced roll (secondary effect of sideslip)") : T("Palonnier relâché : la dérive ramène le nez dans le vent relatif (stabilité de route)", "Rudder released: the fin brings the nose back into the relative wind (directional stability)");
      } else phase = T("Retour au vol stabilisé", "Back to steady flight");
      // a new altitude reference is taken whenever the pilot resumes holding the aircraft
      if (de !== null || dr !== null) st.h0 = sim.s.h;
      sim.cmd.da = dr !== null ? 0 : bankLaw(sim, bank);
      sim.cmd.dr = dr !== null ? dr : coordLaw(sim);
      sim.cmd.de = de !== null ? de : pitchLaw(sim, st);
      return { phase };
    },
  },

  // ---- longitudinal dynamic stability: short period and phugoid
  pitch: {
    duration: 120,
    chart: [
      { key: "alphaDeg", label: T("incidence α", "AoA α"), unit: "°", min: 0, max: 7, color: "#5fd38d" },
      { key: "kt", label: T("vitesse", "speed"), unit: " kt", min: 225, max: 275, color: "#4cc2ff" },
      { key: "hft", label: T("altitude", "altitude"), unit: " ft", min: -600, max: 600, color: "#ffb648" },
    ],
    control(t, sim) {
      sim.cmd.da = bankLaw(sim, 0);
      sim.cmd.dr = coordLaw(sim);
      if (t < 2) {
        sim.cmd.de = 0;
        return { phase: T("Vol trimé, manche libre", "Trimmed flight, stick free") };
      }
      if (t < 10) {
        sim.cmd.de = t < 3 ? D(5) : t < 4 ? D(-5) : 0;
        return { phase: T("Impulsion à cabrer puis à piquer, manche relâché : oscillation d'incidence (courte période) amortie en quelques secondes", "Nose-up then nose-down pulse, stick released: angle-of-attack oscillation (short period) damped within a few seconds") };
      }
      if (t < 13) {
        sim.cmd.de = D(3);
        return { phase: T("Traction maintenue : l'avion monte et ralentit", "Back pressure held: the aircraft climbs and slows down"), timeScale: 1 };
      }
      sim.cmd.de = 0;
      return { phase: T("Manche relâché : phugoïde, échange lent vitesse ↔ altitude à incidence presque constante (période ≈ 60 s, accéléré ×6)", "Stick released: phugoid, slow exchange of speed ↔ altitude at nearly constant AoA (period ≈ 60 s, played ×6)"), timeScale: 6 };
    },
  },

  // ---- lateral-directional stability: Dutch roll, yaw damper
  dutch: {
    duration: 50,
    chart: [
      { key: "betaDeg", label: T("dérapage β", "sideslip β"), unit: "°", min: -6, max: 6, color: "#ffb648" },
      { key: "bankDeg", label: T("roulis φ", "roll φ"), unit: "°", min: -12, max: 12, color: "#4cc2ff" },
      { key: "drDeg", label: T("direction", "rudder"), unit: "°", min: -10, max: 10, color: "#c084fc" },
    ],
    control(t, sim, st) {
      sim.cmd.de = pitchLaw(sim, st);
      sim.cmd.da = 0;
      const pulse = (t0) => (t >= t0 && t < t0 + 1 ? D(8) : t >= t0 + 1 && t < t0 + 2 ? D(-8) : 0);
      if (t < 25) {
        sim.cmd.yawDamper = false;
        sim.cmd.dr = pulse(2);
        return { phase: t < 4 ? T("Impulsion au palonnier, amortisseur de lacet coupé", "Rudder pulse, yaw damper off") : T("Roulis hollandais : lacet et roulis couplés et déphasés (effet dièdre + stabilité de route), faiblement amorti", "Dutch roll: coupled, out-of-phase yaw and roll (dihedral effect + directional stability), lightly damped") };
      }
      sim.cmd.yawDamper = true;
      sim.cmd.dr = pulse(27);
      return { phase: t < 29 ? T("Même impulsion, amortisseur de lacet en service", "Same pulse, yaw damper on") : T("L'amortisseur de lacet braque la direction contre le taux de lacet : l'oscillation s'éteint en un cycle", "The yaw damper moves the rudder against the yaw rate: the oscillation dies out within a cycle") };
    },
    reset(sim) {
      sim.cmd.yawDamper = false;
    },
  },

  // ---- engine failure: asymmetric thrust, rudder to recover
  engine: {
    duration: 34,
    chart: [
      { key: "betaDeg", label: T("dérapage β", "sideslip β"), unit: "°", min: -6, max: 6, color: "#ffb648" },
      { key: "bankDeg", label: T("roulis φ", "roll φ"), unit: "°", min: -25, max: 10, color: "#4cc2ff" },
      { key: "drDeg", label: T("direction", "rudder"), unit: "°", min: -5, max: 15, color: "#c084fc" },
    ],
    control(t, sim, st) {
      sim.cmd.de = pitchLaw(sim, st);
      if (t < 3) {
        sim.cmd.engOut = 0;
        sim.cmd.da = bankLaw(sim, 0);
        sim.cmd.dr = coordLaw(sim);
        return { phase: T("Deux moteurs, vol symétrique", "Both engines, symmetric flight"), engine: 1 };
      }
      sim.cmd.engOut = 1;
      sim.cmd.thrust = -0.45;
      if (t < 7.5) {
        sim.cmd.da = 0;
        sim.cmd.dr = 0;
        return { phase: T("Panne du moteur gauche, commandes lâchées : lacet vers le moteur en panne, dérapage, puis roulis du même côté", "Left engine failure, hands off: yaw towards the dead engine, sideslip, then roll the same way"), engine: 0 };
      }
      // rudder towards the live engine to cancel the yaw, small bank towards the live engine
      st.ri = clamp((st.ri ?? 0) + 0.5 * sim.s.b * st.dt + 0.4 * sim.s.r * st.dt * -1, -0.3, 0.3);
      sim.cmd.dr = clamp(3.0 * sim.s.b - 1.5 * sim.s.r + st.ri + 0.13, D(-30), D(30));
      sim.cmd.da = bankLaw(sim, D(3));
      return { phase: T("Pied du côté du moteur vivant (direction ≈ 7°) et ~3° d'inclinaison vers lui : dérapage annulé, trajectoire tenue. Sous VMCA la direction ne suffirait plus.", "Rudder towards the live engine (≈ 7°) and ~3° of bank towards it: sideslip cancelled, track held. Below VMCA the rudder would no longer be enough."), engine: 0 };
    },
  },
};
