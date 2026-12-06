// Short descriptions of structural parts and control surfaces (exact key or prefix followed by *).
import { t as T } from "../js/i18n.js";
const p = (t) => `<p>${t}</p>`;
export const PART_INFO = {
  "fuselage": p(T("Structure semi-monocoque pressurisée, en grande partie en composite carbone : cadres, lisses et revêtement travaillant. Longueur 66,8 m, largeur ≈ 5,96 m.", "Pressurised semi-monocoque structure, largely carbon composite: frames, stringers and stressed skin. Length 66.8 m, width ≈ 5.96 m.")),
  "belly-fairing": p(T("Carénage aile-fuselage (karman) : réduit la traînée d'interférence ; il abrite les groupes de conditionnement d'air et une partie des équipements hydrauliques.", "Wing-to-body fairing: reduces interference drag; it houses the air conditioning packs and part of the hydraulic equipment.")),
  "cockpit": p(T("Poste de pilotage à deux pilotes, mini-manches latéraux et six écrans ; pare-brise chauffés électriquement.", "Two-pilot flight deck with side-sticks and six displays; electrically heated windshields.")),
  "cabin-windows": p(T("Hublots arrondis (pas d'angles vifs, qui concentreraient les contraintes de pressurisation).", "Rounded windows (no sharp corners, which would concentrate pressurisation stresses).")),
  "doors": p(T("Portes bouchon de type A : la pression cabine les plaque sur leur cadre. Toboggans armés en vol.", "Type A plug doors: cabin pressure presses them against their frame. Slides armed in flight.")),
  "cargo-doors": p(T("Portes de soute avant et arrière, à ouverture vers l'extérieur, verrouillées par crochets surveillés.", "Forward and aft cargo doors, opening outwards, locked by monitored hooks.")),
  "wing-*": p(T("Caisson de voilure en composite (longerons avant et arrière, nervures, panneaux raidis) servant de réservoir intégral ; envergure 64,75 m avec extrémités recourbées.", "Composite wing box (front and rear spars, ribs, stiffened panels) used as an integral tank; span 64.75 m with curved wingtips.")),
  "droop-nose-*": p(T("Bord d'attaque basculant intérieur, sans fente : augmente la courbure près du fuselage en configuration hypersustentée.", "Inboard drooping leading edge with no slot: increases camber near the fuselage in high-lift configuration.")),
  "slat-*": p(T("Bec de bord d'attaque : il avance et s'abaisse en ouvrant une fente, ce qui retarde le décollement et augmente l'incidence de décrochage.", "Leading-edge slat: it moves forward and down, opening a slot that delays separation and raises the stalling angle of attack.")),
  "flap-*": p(T("Volet à charnière abaissée (ADHF) : il recule et s'abaisse en tournant autour d'une charnière située sous l'intrados ; augmente CL max.", "Advanced dropped hinge flap (ADHF): it moves aft and down by rotating about a hinge below the lower surface; increases CL max.")),
  "flap-track-*": p(T("Carénages des mécanismes de volets (« canoës ») : ils logent charnières et actionneurs.", "Flap mechanism fairings (“canoes”): they house hinges and actuators.")),
  "aileron-*": p(T("Gouverne de gauchissement (2 par aile). Les ailerons s'abaissent aussi avec les volets et participent à la cambrure variable en croisière.", "Roll control surface (2 per wing). The ailerons also droop with the flaps and contribute to variable camber in cruise.")),
  "spoiler-*": p(T("Spoiler (7 par aile) : roulis (n° 3 à 7), aérofreins en vol, déporteurs sol à l'atterrissage.", "Spoiler (7 per wing): roll (nos. 3 to 7), speed brakes in flight, ground spoilers on landing.")),
  "ths-*": p(T("Plan horizontal réglable : compensation en tangage par vérin à vis.", "Trimmable horizontal stabiliser: pitch trim by a screw jack.")),
  "elevator-*": p(T("Gouverne de profondeur : commande en tangage.", "Elevator: pitch control.")),
  "fin": p(T("Dérive : stabilité de route ; dimensionnée par le contrôle en panne moteur à basse vitesse.", "Fin: directional stability; sized by control after an engine failure at low speed.")),
  "rudder": p(T("Gouverne de direction : lacet, coordination, panne moteur, vent de travers. Débattement limité avec la vitesse.", "Rudder: yaw, turn coordination, engine failure, crosswind. Travel limited as speed increases.")),
  "engine-*": p(T("Rolls-Royce Trent XWB-84 : turbofan triple corps, 84 000 lbf, taux de dilution ≈ 9,3.", "Rolls-Royce Trent XWB-84: three-spool turbofan, 84,000 lbf, bypass ratio ≈ 9.3.")),
  "fan-*": p(T("Soufflante de ≈ 3 m de diamètre, 22 aubes : elle produit l'essentiel de la poussée (flux secondaire).", "Fan ≈ 3 m in diameter, 22 blades: it produces most of the thrust (bypass flow).")),
  "reverser-*": p(T("Inverseur à capot coulissant et grilles : renvoie le flux secondaire vers l'avant au sol.", "Translating-cowl cascade reverser: turns the bypass flow forward on the ground.")),
  "pylon-*": p(T("Mât réacteur : fixe le moteur à l'aile ; il contient prérefroidisseur, gaines d'air, carburant, hydraulique, câblage et extincteurs.", "Engine pylon: attaches the engine to the wing; it carries the precooler, air ducts, fuel, hydraulics, wiring and fire extinguishing lines.")),
  "main-gear-*": p(T("Train principal à bogie de 4 roues, freins carbone, amortisseur oléopneumatique.", "Main landing gear with a 4-wheel bogie, carbon brakes, oleo-pneumatic shock absorber.")),
  "nose-gear": p(T("Train avant à 2 roues, orientable par actionneur hydraulique.", "Nose landing gear with 2 wheels, steered by a hydraulic actuator.")),
  "apu": p(T("Groupe auxiliaire de puissance en cône arrière : air et électricité au sol et en secours.", "Auxiliary power unit in the tail cone: air and electricity on the ground and as a backup.")),
};
