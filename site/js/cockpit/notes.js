// Numbered call-outs for each flight-deck display: position in the display's own drawing space
// (800 × 800 for the large screens, 400 × 400 for the standby instrument, 1600 × 200 for the FCU),
// a short title and an explanation, in French and English. `topic` links to the course.
import { t as T } from "../i18n.js";

const I = "#/instruments";
export const DISPLAYS = {
  pfd: {
    name: T("PFD · écran de vol principal", "PFD · primary flight display"),
    size: [800, 800],
    intro: T(
      "L'écran de vol principal regroupe tout ce qu'il faut pour piloter : assiette, vitesse, altitude, vitesse verticale, cap et modes des automatismes. Le PFD commandant est alimenté par la centrale anémobarométrique 1 (ADR 1), celui du copilote par l'ADR 2 : en cas de panne d'une sonde, les deux PFD peuvent afficher des vitesses différentes.",
      "The primary flight display gathers everything needed to fly: attitude, speed, altitude, vertical speed, heading and the automatic flight modes. The captain's PFD is fed by air data reference 1 (ADR 1), the first officer's by ADR 2: if a probe fails, the two PFDs can show different speeds.",
    ),
    notes: [
      [90, 100, T("Mode de poussée automatique", "Autothrust mode"), T("Première colonne du tableau des modes (FMA). SPEED ou MACH : l'automanette tient la vitesse. THR CLB / THR IDLE : poussée fixe, la vitesse est tenue par la profondeur. MAN FLX / MAN TOGA (encadré blanc) : manettes dans un cran de décollage.", "First column of the flight mode annunciator (FMA). SPEED or MACH: autothrust holds the speed. THR CLB / THR IDLE: fixed thrust, speed held by pitch. MAN FLX / MAN TOGA (white box): levers in a take-off detent."), `${I}/automatismes/autoland`],
      [250, 100, T("Mode vertical", "Vertical mode"), T("En vert le mode actif (CLB, ALT, ALT*, V/S, G/S, SRS…), en cyan le mode armé qui prendra la suite (par exemple ALT pendant une montée : capture de l'altitude affichée au FCU).", "Green: active mode (CLB, ALT, ALT*, V/S, G/S, SRS…); cyan: armed mode that will follow (for example ALT during a climb: capture of the altitude set on the FCU)."), `${I}/automatismes/pilote-auto`],
      [410, 100, T("Mode latéral", "Lateral mode"), T("NAV : suivi de la route du FMS ; HDG : cap sélectionné ; LOC : alignement sur le localizer ; RWY : maintien de l'axe au décollage.", "NAV: follows the FMS route; HDG: selected heading; LOC: localiser tracking; RWY: runway centreline at take-off."), `${I}/automatismes/pilote-auto`],
      [565, 100, T("Capacité d'approche", "Approach capability"), T("Catégorie d'approche que les systèmes en service permettent (CAT 1, 2, 3) et SINGLE / DUAL selon le nombre de chaînes d'atterrissage automatique disponibles.", "Approach category allowed by the serviceable systems (CAT 1, 2, 3) and SINGLE / DUAL according to the number of autoland channels available."), `${I}/automatismes/autoland`],
      [770, 125, T("Engagement des automatismes", "Engagement status"), T("AP1 : pilote automatique engagé ; 1 FD 2 : directeurs de vol affichés ; A/THR en blanc : automanette active, en cyan : armée.", "AP1: autopilot engaged; 1 FD 2: flight directors on; A/THR white: autothrust active, cyan: armed."), `${I}/automatismes/pilote-auto`],
      [60, 230, T("Bande de vitesse (CAS)", "Speed tape (CAS)"), T("Vitesse conventionnelle en nœuds, graduée tous les 10 kt. La ligne jaune fixe repère la vitesse actuelle ; la flèche jaune de tendance indique la vitesse atteinte dans 10 s si l'accélération reste la même.", "Calibrated airspeed in knots, marked every 10 kt. The fixed yellow line marks the present speed; the yellow trend arrow shows the speed reached in 10 s if the acceleration stays the same."), `${I}/anemobaro/vitesses`],
      [207, 470, T("Vitesses caractéristiques", "Characteristic speeds"), T("En haut, damier rouge et noir : VMAX (la plus faible de VMO/MMO, VFE, VLE). En bas : bande ambre VLS (vitesse minimale sélectionnable), damier ambre et noir jusqu'à Vα prot, puis rouge à partir de Vα max. Rond vert (green dot), S et F : vitesses de rentrée des hypersustentateurs ; « = » ambre : VFE de la configuration suivante.", "At the top, red and black barber pole: VMAX (lowest of VMO/MMO, VFE, VLE). At the bottom: amber VLS strip (lowest selectable speed), amber and black strip down to Vα prot, then red from Vα max. Green dot, S and F: high-lift retraction speeds; amber \"=\": VFE of the next configuration."), `${I}/anemobaro/vitesses`],
      [225, 368, T("Consigne de vitesse", "Speed target"), T("Triangle magenta : vitesse gérée par le FMS ; triangle cyan : vitesse sélectionnée au FCU. Hors de l'échelle, la valeur est écrite au-dessus ou au-dessous de la bande.", "Magenta triangle: speed managed by the FMS; cyan triangle: speed selected on the FCU. Off scale, the value is written above or below the tape."), `${I}/automatismes/pilote-auto`],
      [80, 582, T("Nombre de Mach", "Mach number"), T("Affiché au-dessus de M 0,50. À CAS constante, le Mach augmente avec l'altitude parce que la vitesse du son diminue avec la température.", "Shown above M 0.50. At constant CAS, Mach increases with altitude because the speed of sound falls with temperature."), `${I}/anemobaro/vario-mach`],
      [330, 270, T("Horizon artificiel", "Attitude indicator"), T("La maquette jaune est fixe ; la sphère bleu/marron représente l'horizon. Échelle d'assiette tous les 2,5°, chiffrée tous les 10°. Données des centrales inertielles (IR).", "The yellow aircraft symbol is fixed; the blue/brown sphere is the horizon. Pitch scale every 2.5°, numbered every 10°. Data from the inertial reference units (IR)."), `${I}/gyro/irs`],
      [470, 205, T("Inclinaison et dérapage", "Bank and sideslip"), T("Échelle fixe à 10, 20, 30 et 45° ; l'index jaune tourne avec l'avion. Le trapèze sous l'index est l'indicateur de dérapage (équivalent de la bille) : centré en vol symétrique.", "Fixed scale at 10, 20, 30 and 45°; the yellow index turns with the aircraft. The trapezoid under the index is the sideslip indicator (equivalent of the ball): centred in balanced flight."), `${I}/gyro/gyroscopes`],
      [490, 330, T("Directeur de vol", "Flight director"), T("Barres vertes : la barre horizontale donne l'ordre de tangage, la verticale l'ordre de roulis. Le pilote (ou le PA) les ramène au centre de la maquette pour suivre les modes affichés.", "Green bars: the horizontal bar is the pitch order, the vertical bar the roll order. The pilot (or the AP) keeps them centred on the aircraft symbol to follow the displayed modes."), `${I}/automatismes/pilote-auto`],
      [595, 175, T("Bande d'altitude", "Altitude tape"), T("Altitude barométrique en pieds, chiffrée tous les 500 ft (en centaines). Fenêtre jaune : centaines en grands chiffres, tambour des dizaines par pas de 20 ft. Consigne cyan : altitude sélectionnée au FCU.", "Barometric altitude in feet, numbered every 500 ft (in hundreds). Yellow window: hundreds in large digits, drum for the tens in 20 ft steps. Cyan target: altitude selected on the FCU."), `${I}/anemobaro/altimetre`],
      [782, 470, T("Variomètre", "Vertical speed"), T("Échelle non linéaire 1, 2, 6 (milliers de ft/min). Le chiffre près de l'aiguille donne la vitesse verticale en centaines de ft/min. Source : centrales inertielles et anémobarométriques.", "Non-linear scale 1, 2, 6 (thousands of ft/min). The figure next to the needle gives vertical speed in hundreds of ft/min. Source: inertial and air data references."), `${I}/anemobaro/vario-mach`],
      [585, 640, T("Cap et route", "Heading and track"), T("La ligne jaune lit le cap ; le losange vert est la route sol : l'écart entre les deux est la dérive due au vent. Le triangle cyan est le cap sélectionné en mode HDG ; le trait magenta est l'axe ILS.", "The yellow line reads the heading; the green diamond is the ground track: the gap between them is the wind drift. The cyan triangle is the selected heading in HDG mode; the magenta line is the ILS course."), `${I}/magnetisme/vanne-flux`],
      [685, 670, T("Calage altimétrique", "Altimeter setting"), T("STD (1013,25 hPa) : niveaux de vol au-dessus de l'altitude de transition. QNH : altitude au-dessus du niveau de la mer pour la montée initiale et l'approche. Un écart de 1 hPa vaut environ 27 ft.", "STD (1013.25 hPa): flight levels above the transition altitude. QNH: altitude above sea level for the initial climb and the approach. 1 hPa is about 27 ft."), `${I}/anemobaro/altimetre`],
      [400, 500, T("Hauteur radioaltimétrique", "Radio altitude"), T("Affichée sous 2 500 ft : hauteur au-dessus du sol mesurée par le radioaltimètre. Elle passe en ambre sous la hauteur de décision.", "Shown below 2,500 ft: height above the ground measured by the radio altimeter. It turns amber below the decision height."), "#/radionav/radar/radar-bord"],
      [578, 310, T("Écarts ILS", "ILS deviations"), T("Losange magenta à droite : écart par rapport au plan de descente (glide) ; en bas : écart par rapport à l'axe (localizer). Le losange montre où se trouve le faisceau : « suivre le losange ». Indicatif, fréquence et distance DME en bas à gauche.", "Magenta diamond on the right: deviation from the glide path; at the bottom: deviation from the localiser. The diamond shows where the beam is: \"fly towards the diamond\". Ident, frequency and DME distance at the bottom left."), "#/radionav/moyens/ils"],
    ],
  },
  nd: {
    name: T("ND · écran de navigation", "ND · navigation display"),
    size: [800, 800],
    intro: T(
      "L'écran de navigation montre la position de l'avion par rapport à la route, aux moyens radio, au trafic et à la météo. Modes ARC (secteur avant), ROSE NAV (rose complète) et ROSE ILS (écarts ILS), avec une échelle de 10 à 320 NM.",
      "The navigation display shows the aircraft position relative to the route, radio aids, traffic and weather. Modes ARC (forward sector), ROSE NAV (full rose) and ROSE ILS (ILS deviations), with a range from 10 to 320 NM.",
    ),
    notes: [
      [100, 40, T("Vitesse sol, vitesse propre, vent", "Ground speed, true airspeed, wind"), T("GS (vitesse sol) et TAS (vitesse vraie) en nœuds. Vent : direction d'où il vient et force ; la flèche est orientée par rapport à l'avion. GS − TAS ≈ composante de vent de face ou arrière.", "GS (ground speed) and TAS (true airspeed) in knots. Wind: direction it blows from and speed; the arrow is drawn relative to the aircraft. GS − TAS ≈ head or tailwind component."), "#/navgen/estime/triangle"],
      [690, 40, T("Point actif", "Active waypoint"), T("Prochain point du plan de vol (TO waypoint) : relèvement, distance et heure estimée de passage (UTC). En ROSE ILS : fréquence, route et indicatif de l'ILS.", "Next flight-plan point (TO waypoint): bearing, distance and estimated time over (UTC). In ROSE ILS: ILS frequency, course and ident."), `${I}/systemes/fms`],
      [400, 150, T("Rose des caps et ligne de foi", "Compass rose and lubber line"), T("La ligne jaune fixe repère le cap ; la rose est orientée cap en haut. Le losange vert sur l'arc est la route ; le triangle cyan le cap sélectionné.", "The fixed yellow line marks the heading; the rose is heading-up. The green diamond on the arc is the track; the cyan triangle the selected heading."), `${I}/magnetisme/vanne-flux`],
      [470, 640, T("Maquette avion", "Aircraft symbol"), T("Position actuelle calculée par le FMS (centrales inertielles + GNSS + DME/DME).", "Present position computed by the FMS (inertial references + GNSS + DME/DME)."), `${I}/gyro/irs`],
      [330, 420, T("Plan de vol", "Flight plan"), T("Route du FMS en vert, point actif en blanc. Les moyens radio du plan de vol sont en magenta.", "FMS route in green, active waypoint in white. Radio aids of the flight plan are magenta."), `${I}/systemes/fms`],
      [205, 470, T("Cercles de distance", "Range rings"), T("Distances en NM (cyan) à 1/4, 1/2 et 3/4 de l'échelle choisie.", "Distances in NM (cyan) at 1/4, 1/2 and 3/4 of the selected range."), null],
      [600, 560, T("Aiguilles VOR et ADF", "VOR and ADF needles"), T("Aiguille simple blanche : VOR 1 ; double verte : ADF 2. Elles pointent vers la station : la tête lue sur la rose donne le QDM, la queue le QDR.", "Single white needle: VOR 1; double green needle: ADF 2. They point to the station: the head read on the rose gives the QDM, the tail the QDR."), "#/radionav/moyens/vor-dme"],
      [520, 300, T("Trafic TCAS", "TCAS traffic"), T("Losange blanc : autre trafic ; chiffre : altitude relative en centaines de pieds (+ au-dessus, − au-dessous). Les intrus menaçants deviennent ambre (TA) puis rouges (RA).", "White diamond: other traffic; figure: relative altitude in hundreds of feet (+ above, − below). Threatening intruders turn amber (TA) then red (RA)."), "#/instruments/systemes/tcas"],
      [230, 260, T("Radar météo", "Weather radar"), T("Échos de précipitations : vert faible, jaune modéré, rouge fort (magenta : turbulence ou très forte intensité). Contourner les échos rouges avec une marge.", "Precipitation returns: green light, yellow moderate, red heavy (magenta: turbulence or very heavy). Avoid red returns with a margin."), "#/radionav/radar/radar-bord"],
      [60, 745, T("Moyens radio sélectionnés", "Tuned radio aids"), T("Indicatif et distance DME du VOR 1, indicatif de la balise ADF 2.", "Ident and DME distance of VOR 1, ident of the ADF 2 beacon."), "#/radionav/moyens/ndb-adf"],
    ],
  },
  ewd: {
    name: T("EWD · moteurs et alarmes", "EWD · engines and warnings"),
    size: [800, 800],
    intro: T(
      "L'écran moteurs-alarmes (ECAM supérieur) affiche les paramètres primaires des moteurs, le carburant, les becs et volets, puis les alarmes et les mémos. Une panne fait apparaître son titre et les actions à effectuer.",
      "The engine and warning display (upper ECAM) shows the primary engine parameters, fuel, slats and flaps, then warnings and memos. A failure shows its title and the actions to take.",
    ),
    notes: [
      [180, 120, T("N1", "N1"), T("Régime du fan en % : paramètre de poussée. Aiguille et chiffres verts ; cercle cyan : régime commandé par les manettes ou l'automanette ; arc rouge : limite.", "Fan speed in %: thrust parameter. Green needle and figures; cyan circle: speed commanded by the levers or autothrust; red arc: limit."), `${I}/capteurs/moteur`],
      [180, 330, T("EGT", "EGT"), T("Température des gaz d'échappement (°C) mesurée par thermocouples ; surveillée au démarrage et au décollage. Arc rouge : limite.", "Exhaust gas temperature (°C) measured by thermocouples; watched during start and take-off. Red arc: limit."), `${I}/capteurs/pression-temperature`],
      [350, 480, T("N2 et débit carburant", "N2 and fuel flow"), T("N2 : régime du corps haute pression (%). FF : débit carburant de chaque moteur (kg/h), mesuré par débitmètre.", "N2: high-pressure spool speed (%). FF: fuel flow of each engine (kg/h), measured by a flowmeter."), `${I}/capteurs/moteur`],
      [720, 70, T("Limite de poussée", "Thrust limit"), T("Mode de limite (TOGA, FLX + température fictive, CLB, MCT) et N1 limite calculé par les calculateurs moteur.", "Limit mode (TOGA, FLX + assumed temperature, CLB, MCT) and limit N1 computed by the engine computers."), "#/perf/decollage/vitesses"],
      [700, 225, T("Carburant à bord", "Fuel on board"), T("FOB : masse totale de carburant (jaugeage capacitif, corrigé de la densité).", "FOB: total fuel mass (capacitance gauging, corrected for density)."), `${I}/capteurs/moteur`],
      [680, 330, T("Becs et volets", "Slats and flaps"), T("Position des becs (S) et des volets (F) et configuration sélectionnée (1, 1+F, 2, 3, FULL). Cyan pendant le mouvement, vert une fois en place.", "Slat (S) and flap (F) position and selected configuration (1, 1+F, 2, 3, FULL). Cyan while moving, green once set."), "#/agk/commandes/hypersustentateurs"],
      [200, 600, T("Alarmes", "Warnings"), T("Titre de la panne : rouge pour une alarme (action immédiate), ambre pour une précaution. Lignes cyan : actions à faire, effacées une fois réalisées.", "Failure title: red for a warning (immediate action), amber for a caution. Cyan lines: actions to do, cleared once done."), `${I}/systemes/efis`],
      [620, 600, T("Mémos", "Memos"), T("Rappels en vert : T.O MEMO avant le décollage, LDG MEMO en approche ; LAND ASAP en cas de panne grave.", "Green reminders: T.O MEMO before take-off, LDG MEMO on approach; LAND ASAP after a serious failure."), `${I}/systemes/efis`],
    ],
  },
  sd: {
    name: T("SD · écran systèmes", "SD · system display"),
    size: [800, 800],
    intro: T(
      "L'écran systèmes (ECAM inférieur) montre le synoptique d'un système : moteur, hydraulique, électricité, carburant, train et freins, croisière. La page concernée s'affiche d'elle-même en cas de panne.",
      "The system display (lower ECAM) shows the synoptic of one system: engine, hydraulics, electrical, fuel, gear and brakes, cruise. The relevant page appears by itself after a failure.",
    ),
    notes: [
      [60, 30, T("Page affichée", "Displayed page"), T("ENG, HYD, ELEC, FUEL, WHEEL, CRUISE… sélectionnée par l'équipage ou appelée automatiquement selon la phase de vol et les pannes.", "ENG, HYD, ELEC, FUEL, WHEEL, CRUISE… selected by the crew or called automatically by flight phase and failures."), `${I}/systemes/efis`],
      [400, 360, T("Synoptique", "Synoptic"), T("Vert : fonctionnement normal ; ambre : anomalie ; blanc : libellés. Les lignes représentent les circuits (hydraulique, carburant, barres électriques).", "Green: normal; amber: abnormal; white: labels. Lines show the circuits (hydraulics, fuel, electrical buses)."), "#/agk/hydraulique/architecture"],
      [70, 760, T("Températures", "Temperatures"), T("TAT : température totale mesurée par la sonde (air freiné) ; SAT : température statique calculée ; ISA : écart à l'atmosphère type.", "TAT: total air temperature measured by the probe (air brought to rest); SAT: computed static temperature; ISA: deviation from the standard atmosphere."), `${I}/capteurs/pression-temperature`],
      [400, 760, T("Heure", "Time"), T("Heure UTC de l'horloge de bord.", "UTC time from the aircraft clock."), null],
      [650, 760, T("Masse et centrage", "Weight and CG"), T("GW : masse brute calculée (masse sans carburant saisie + carburant) ; GWCG : centrage en % de corde moyenne.", "GW: gross weight computed (entered zero-fuel weight + fuel); GWCG: centre of gravity in % MAC."), "#/masse/centrage/cg"],
    ],
  },
  isis: {
    name: T("Instrument de secours", "Standby instrument"),
    size: [400, 400],
    intro: T(
      "L'instrument de secours intégré affiche assiette, vitesse et altitude à partir de ses propres capteurs (prises pitot et statique de secours, gyromètres et accéléromètres internes). Il reste alimenté par batterie si tous les écrans sont perdus.",
      "The integrated standby instrument shows attitude, speed and altitude from its own sensors (standby pitot and static ports, internal rate gyros and accelerometers). It stays powered by battery if all displays are lost.",
    ),
    notes: [
      [200, 140, T("Assiette", "Attitude"), T("Horizon de secours, indépendant des centrales inertielles.", "Standby horizon, independent of the inertial reference units."), `${I}/gyro/gyroscopes`],
      [48, 140, T("Vitesse", "Speed"), T("Vitesse conventionnelle mesurée sur la prise pitot de secours.", "Calibrated airspeed from the standby pitot probe."), `${I}/anemobaro/pitot-statique`],
      [357, 140, T("Altitude", "Altitude"), T("Altitude barométrique sur les prises statiques de secours.", "Barometric altitude from the standby static ports."), `${I}/anemobaro/altimetre`],
      [357, 330, T("Calage", "Setting"), T("Calage altimétrique propre à l'instrument de secours.", "Altimeter setting of the standby instrument."), `${I}/anemobaro/altimetre`],
    ],
  },
  fcu: {
    name: T("FCU · panneau des automatismes", "FCU · flight control unit"),
    size: [1600, 200],
    intro: T(
      "Sur l'auvent, le FCU sert à sélectionner les consignes du pilote automatique et de l'automanette. Pointillés et point allumé : la consigne est gérée par le FMS. Bouton tiré : mode sélectionné ; bouton poussé : mode géré.",
      "On the glareshield, the FCU sets the autopilot and autothrust targets. Dashes and a lit dot: the target is managed by the FMS. Knob pulled: selected mode; knob pushed: managed mode.",
    ),
    notes: [
      [140, 160, T("Vitesse / Mach", "Speed / Mach"), T("Consigne de vitesse (kt) ou de Mach ; le bouton SPD/MACH bascule entre les deux.", "Speed (kt) or Mach target; the SPD/MACH button switches between them."), `${I}/automatismes/pilote-auto`],
      [400, 160, T("Cap", "Heading"), T("Cap sélectionné (mode HDG). Pointillés : navigation gérée (NAV).", "Selected heading (HDG mode). Dashes: managed navigation (NAV)."), `${I}/automatismes/pilote-auto`],
      [930, 160, T("Altitude", "Altitude"), T("Altitude visée, jamais dépassée par le pilote automatique : elle arme la capture ALT.", "Target altitude, never overshot by the autopilot: it arms ALT capture."), `${I}/automatismes/pilote-auto`],
      [1210, 160, T("Vitesse verticale", "Vertical speed"), T("Consigne de vitesse verticale en centaines de ft/min (mode V/S).", "Vertical speed target in hundreds of ft/min (V/S mode)."), `${I}/automatismes/pilote-auto`],
      [660, 125, T("AP et A/THR", "AP and A/THR"), T("Boutons d'engagement du pilote automatique et de l'automanette ; trait vert allumé quand engagé.", "Autopilot and autothrust engagement buttons; green bar lit when engaged."), `${I}/automatismes/pilote-auto`],
      [1470, 125, T("LOC et APPR", "LOC and APPR"), T("Armement de la capture du localizer seul (LOC) ou du localizer et du glide (APPR).", "Arms localiser capture alone (LOC) or localiser and glide slope (APPR)."), `${I}/automatismes/autoland`],
    ],
  },
};

// Map from instrument course topics to the display that illustrates them
export const TOPIC_DISPLAY = {
  vitesses: "pfd",
  altimetre: "pfd",
  "vario-mach": "pfd",
  "pitot-statique": "pfd",
  gyroscopes: "pfd",
  irs: "nd",
  "vanne-flux": "nd",
  compas: "isis",
  "pilote-auto": "fcu",
  autoland: "pfd",
  compensateurs: "pfd",
  efis: "pfd",
  fms: "nd",
  moteur: "ewd",
  "pression-temperature": "sd",
};
