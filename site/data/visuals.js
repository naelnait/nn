// Which 3D scenes a lesson shows, and which view it opens on. Language-independent except for the notes.
// A lesson without an entry shows the A350 scene described in its own data and opens on it or on its
// first figure (see defaultTab in js/main.js).
// scene: "a350" (the lesson's own scene) or { ac: "c172" | "piston" | "csu" | "turboprop", view, parts, sys, fx,
//        set (state), ctl (controls), air (in flight), loop, ghost, note, name }
import { t as T } from "../js/i18n.js";

const FX = {
  slipstream: T("<b>Souffle hélicoïdal.</b> L'air mis en rotation par l'hélice s'enroule autour du fuselage et frappe la dérive par la gauche : le nez part à gauche.", "<b>Helical slipstream.</b> The air set spinning by the propeller winds around the fuselage and strikes the fin from the left: the nose yaws left."),
  torque: T("<b>Couple de renversement.</b> Le moteur entraîne l'hélice à droite ; par réaction, la cellule tend à rouler à gauche. Au sol, la roue gauche est plus chargée et freine davantage.", "<b>Torque reaction.</b> The engine turns the propeller clockwise; by reaction the airframe tends to roll left. On the ground the left wheel carries more load and drags more."),
  pfactor: T("<b>Dissymétrie de traction.</b> À forte incidence, la pale descendante (à droite) attaque l'air avec plus d'incidence et tire davantage : lacet à gauche.", "<b>Asymmetric blade effect.</b> At high angle of attack the down-going blade (on the right) meets the air at a larger angle and pulls more: yaw to the left."),
  gyro: T("<b>Précession gyroscopique.</b> Un effort appliqué sur le disque de l'hélice agit 90° plus loin dans le sens de rotation : baisser le nez fait partir l'avion à gauche.", "<b>Gyroscopic precession.</b> A force applied to the propeller disc acts 90° further on in the direction of rotation: pushing the nose down yaws the aircraft left."),
};

const c172 = (o = {}) => ({ ac: "c172", view: "overview", ...o });
const flying = (o = {}) => c172({ air: true, ...o, set: { rpm: 0.85, ...(o.set ?? {}) } });

export const VISUALS = {
  // ------------------------------------------------------------ piston engine and propeller
  "agk/piston/avion": {
    scenes: [
      c172({ name: T("Cessna 172 éclaté", "Cessna 172 exploded"), set: { explode: 1 }, dist: 1.25, ctl: ["explode"], labels: ["c-cowl", "c-engine", "c-mount", "c-battery", "c-propeller", "c-fuselage", "c-wing-r", "c-strut-r", "c-flap-r", "c-aileron-r", "c-stab", "c-fin", "c-gear-r", "c-nose-gear"] }),
      c172({ name: T("Circuits par transparence", "Systems, see-through"), ghost: true, sys: ["fuel"], ctl: ["sys"] }),
    ],
    first: true,
  },
  "agk/piston/cycle": { scenes: [{ ac: "piston", view: "overview", ctl: ["rpm", "run", "deg"], read: "piston", labels: ["e-piston", "e-rod", "e-crank", "e-cam", "e-valves", "e-plugs", "e-cylinder", "e-head"] }], first: true },
  "agk/piston/carburation": { scenes: [{ ac: "piston", view: "rear", parts: ["e-servo", "e-intake"], ctl: ["rpm", "run"], labels: ["e-servo", "e-intake", "e-exhaust", "e-sump"] }] },
  "agk/piston/allumage": { scenes: [{ ac: "piston", view: "overview", parts: ["e-mag-r", "e-mag-l", "e-harness", "e-plugs"], ctl: ["rpm", "run"], labels: ["e-mag-r", "e-mag-l", "e-harness", "e-plugs", "e-starter"] }] },
  "agk/piston/refroidissement": {
    scenes: [
      c172({ name: T("Cessna 172, capot ouvert", "Cessna 172, cowling open"), view: "engine", set: { cowl: 1 }, ctl: ["cowl"], labels: ["c-cowl", "c-engine", "c-mount", "c-propeller"] }),
      { ac: "piston", view: "overview", parts: ["e-cylinder", "e-head", "e-sump", "e-filter"], ctl: ["rpm", "run"], labels: ["e-cylinder", "e-head", "e-sump", "e-filter", "e-case"] },
    ],
  },
  "agk/piston/melange": { scenes: [{ ac: "piston", view: "cylinder", ctl: ["rpm", "run", "deg"], read: "piston", labels: ["e-plugs", "e-valves", "e-piston", "e-head"] }] },
  "agk/piston/puissance": { scenes: [{ ac: "piston", view: "overview", parts: ["e-intake", "e-exhaust", "e-servo"], ctl: ["rpm", "run"], labels: ["e-intake", "e-exhaust", "e-servo", "e-crank", "e-cylinder"] }] },
  "agk/piston/helice": { scenes: [{ ac: "csu", view: "overview", ctl: ["lever", "throttle", "speed"], read: "csu", labels: ["p-piston", "p-spring", "p-cylinder", "p-blades", "p-shaft", "p-flyweights", "p-speeder", "p-valve", "p-pump"] }], first: true },
  "agk/piston/turboprop": { scenes: [{ ac: "turboprop", view: "overview", ctl: ["ng", "fuel", "slow"], read: "turboprop", labels: ["t-inlet", "t-compressor", "t-combustor", "t-gg-turbine", "t-power-turbine", "t-exhaust", "t-gearbox", "t-propeller", "t-accessory"] }], first: true },

  // ------------------------------------------------------------ AGK: the light-aircraft counterpart
  "agk/structure/fuselage": { scenes: ["a350", c172({ view: "side", parts: ["c-fuselage"], set: { explode: 0.6 }, dist: 1.25, ctl: ["explode"], labels: ["c-fuselage", "c-windows", "c-mount", "c-wing-r", "c-strut-r", "c-stab"] })] },
  "agk/structure/voilure": { scenes: ["a350", c172({ view: "front", parts: ["c-wing-*", "c-strut-*"], labels: ["c-wing-r", "c-strut-r", "c-flap-r", "c-aileron-r"], note: T("Aile haute semi-cantilever : le hauban reprend une partie de la flexion et allège l'emplanture, au prix de la traînée.", "Semi-cantilever high wing: the strut carries part of the bending and relieves the root, at the cost of drag.") })] },
  "agk/commandes/fbw": { scenes: ["a350", c172({ name: T("Cessna 172 : câbles", "Cessna 172: cables"), view: "rear", ghost: true, sys: ["controls"], ctl: ["aileron", "elevator", "rudder"], labels: ["c-aileron-r", "c-elevator-r", "c-rudder"], note: T("Commandes mécaniques : câbles et poulies relient directement le volant et les palonniers aux gouvernes. L'effort ressenti est l'effort aérodynamique réel.", "Mechanical controls: cables and pulleys link the yoke and pedals directly to the surfaces. The force felt is the real aerodynamic force.") })] },
  "agk/commandes/tangage": { scenes: ["a350", c172({ view: "tail", parts: ["c-elevator-*", "c-trim"], ctl: ["elevator", "trim"], labels: ["c-stab", "c-elevator-r", "c-trim"] })] },
  "agk/commandes/hypersustentateurs": { scenes: ["a350", c172({ view: "wingRear", parts: ["c-flap-*"], set: { flaps: 1 }, ctl: ["flaps"], labels: ["c-flap-r", "c-aileron-r", "c-wing-r"] })] },
  "agk/train/architecture": { scenes: ["a350", c172({ view: "gear", parts: ["c-gear-*", "c-nose-gear"], labels: ["c-gear-r", "c-gear-l", "c-nose-gear"], note: T("Train fixe tricycle : lames tubulaires en acier à l'arrière, jambe oléopneumatique orientable à l'avant.", "Fixed tricycle gear: tubular steel springs at the back, steerable air-oil strut at the front.") })] },

  // ------------------------------------------------------------ principles of flight
  "pof/portance/portance": { scenes: ["a350", flying({ name: T("Cessna 172 : quatre forces", "Cessna 172: four forces"), view: "side", fx: ["forces"] })] },
  "pof/decrochage/decrochage": { scenes: [c172({ view: "wingRear", parts: ["c-wing-*"], ctl: ["flaps", "aileron"], labels: ["c-wing-r", "c-aileron-r", "c-flap-r", "c-pitot"], note: T("Aile à calage décroissant vers le saumon (vrillage négatif) : l'emplanture décroche avant les ailerons. L'avertisseur est au bord d'attaque gauche.", "Wing with washout: the root stalls before the ailerons. The stall warning is on the left leading edge.") }), "a350"] },
  "pof/decrochage/hypersustentation": { scenes: ["a350", c172({ view: "wingRear", parts: ["c-flap-*"], set: { flaps: 1 }, ctl: ["flaps"], labels: ["c-flap-r", "c-aileron-r", "c-wing-r"], note: T("Volets à fente, 0 à 30° sur ce modèle : l'air de l'intrados réalimente la couche limite de l'extrados du volet.", "Slotted flaps, 0 to 30° on this model: air from the lower surface re-energises the boundary layer on top of the flap.") })] },
  "pof/decrochage/decrochage-special": { scenes: [flying({ name: T("Cessna 172 en vrille", "Cessna 172 spinning"), view: "front", dist: 1.6, loop: "spin", ctl: ["spin"], labels: ["c-rudder", "c-elevator-r", "c-aileron-r"] }), "a350"], first: true },
  "pof/stabilite/laterale": { scenes: ["a350", c172({ view: "front", parts: ["c-wing-*", "c-fin"], ctl: ["aileron", "rudder"], labels: ["c-wing-r", "c-fin", "c-rudder", "c-strut-r"], note: T("Aile haute et léger dièdre : en dérapage, l'aile basse reçoit plus d'incidence et l'avion revient à plat.", "High wing and slight dihedral: in a sideslip the lower wing meets a larger angle of attack and the aircraft rolls level.") })] },
  "pof/stabilite/commandes": { scenes: ["a350", c172({ view: "rear", ctl: ["aileron", "elevator", "rudder", "trim"], parts: ["c-aileron-*", "c-elevator-*", "c-rudder", "c-trim"], labels: ["c-aileron-r", "c-aileron-l", "c-elevator-r", "c-rudder", "c-trim"] })] },
  "pof/helices/helice": { scenes: [c172({ view: "prop", parts: ["c-propeller"], ctl: ["rpm"], labels: ["c-propeller", "c-spinner", "c-cowl"] }), { ac: "csu", view: "hub", ctl: ["lever", "throttle", "speed"], read: "csu", labels: ["p-piston", "p-spring", "p-blades", "p-shaft", "p-hub"] }], drop: true },
  "pof/helices/effets-helice": { scenes: [flying({ view: "effects", fx: ["slipstream"], ctl: ["fx"], fxNotes: FX })], first: true, drop: true },
  "pof/mecanique/montee-descente": { scenes: ["a350", flying({ view: "side", fx: ["forces"], ctl: ["rpm"] })] },

  // ------------------------------------------------------------ performance, loading, flight planning
  "perf/decollage/classe-b": { scenes: [c172({ ctl: ["flaps", "rpm"], parts: ["c-wing-*", "c-propeller"], labels: ["c-propeller", "c-flap-r", "c-gear-r", "c-wing-r"] })], drop: true },
  "masse/centrage/cg": { scenes: ["a350", c172({ view: "side", ghost: true, parts: ["c-engine", "c-cabin", "c-battery"], sys: ["fuel"], labels: ["c-engine", "c-battery", "c-cabin", "c-stab"], note: T("Bras de levier d'un avion léger : moteur et batterie loin en avant, occupants et carburant près du centre de gravité, bagages en arrière.", "Moment arms on a light aircraft: engine and battery well forward, occupants and fuel near the centre of gravity, baggage aft.") })] },
  "prep/navigation/nav-vfr": { scenes: [flying({ view: "overview" })], drop: true },
  "navgen/estime/triangle": { scenes: [flying({ view: "top", dist: 1.3 }), "a350"] },
  "com/procedures/vfr": { scenes: [flying({ view: "overview" }), "a350"] },
  "droit/regles/regles-air": { scenes: ["a350", flying({ view: "overview" })] },
  "meteo/phenomenes/givrage": { scenes: ["a350", { ac: "piston", name: T("Givrage du carburateur", "Carburettor icing"), view: "rear", parts: ["e-servo", "e-intake"], ctl: ["rpm"], labels: ["e-servo", "e-intake"], note: T("Au venturi, la détente et l'évaporation refroidissent l'air de 20 °C et plus : la glace se forme au papillon même par temps doux et humide.", "At the venturi, expansion and evaporation cool the air by 20 °C or more: ice forms at the throttle even in mild, damp weather.") }] },

  // ------------------------------------------------------------ instruments
  "instruments/anemobaro/pitot-statique": { scenes: ["a350", c172({ ghost: true, sys: ["pitot-static"], view: "wing", dist: 1.25, labels: ["c-pitot", "c-static", "c-cabin"], note: T("Circuit simple d'un avion léger : une sonde sous l'aile gauche, une prise statique sur le flanc, trois instruments.", "Simple light-aircraft circuit: one probe under the left wing, one static port on the side, three instruments.") })] },
  "instruments/anemobaro/vitesses": { scenes: [c172({ name: T("Tableau de bord du Cessna 172", "Cessna 172 instrument panel"), view: "panel", bare: true, read: "asi", set: { live: 1, ias: 105, alt: 5000, rpm: 0.85 }, ctl: ["ias", "alt"], note: T("L'écart entre la vitesse indiquée et la vitesse vraie grandit avec l'altitude, à indication égale.", "For the same reading, true airspeed moves further above indicated airspeed as altitude increases.") }), "a350"] },
  "instruments/anemobaro/altimetre": { scenes: [c172({ name: T("Tableau de bord du Cessna 172", "Cessna 172 instrument panel"), view: "panel", bare: true, read: "altimeter", set: { live: 1, ias: 105, alt: 4500, rpm: 0.85 }, ctl: ["alt", "qnh"], note: T("Afficher une pression plus forte fait monter les aiguilles : environ 28 ft par hPa.", "Setting a higher pressure moves the hands up: about 28 ft per hPa.") }), "a350"] },
  "instruments/gyro/gyroscopes": { scenes: [c172({ name: T("Tableau de bord du Cessna 172", "Cessna 172 instrument panel"), view: "panel", bare: true, read: "gyros", set: { live: 1, ias: 100, alt: 4000, pb: 15, rpm: 0.85 }, ctl: ["bank", "pitch", "ias"], note: T("Virage symétrique, bille au centre. L'horizon et le conservateur de cap suivent l'inclinaison ; l'incidence est négligée pour le vario.", "Coordinated turn, ball centred. The horizon and the heading indicator follow the bank; incidence is neglected for the vertical speed.") }), "a350"] },
};
