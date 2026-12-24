// Additions written from the training manuals and summary sheets supplied by the reader. Everything is reworded:
// no page, picture or sentence of the books is copied. `ref` sends the reader to the pages of their own copy.
// key: { ref: [[volume, pages], …], more: [fr, en], exam: [[fr, en], …], quiz: [[question fr, answer fr, question en, answer en], …] }
const tw = (head, rows) => `<div class="tw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

export const VOLUMES = {
  "021v1": ["ENAC 021, cellule et systèmes", "ENAC 021, Airframe and Systems"],
  "081": ["ENAC 081, principes du vol", "ENAC 081, Principles of Flight"],
  "021v2": ["ENAC 021, moteurs", "ENAC 021, Powerplant"],
  "021v3": ["ENAC 021, électricité, feu, oxygène", "ENAC 021, Electrics, Fire, Oxygen"],
  "031": ["ENAC 031, masse et performances", "ENAC 031, Mass, Balance and Performance"],
  "050": ["ENAC 050, météorologie", "ENAC 050, Meteorology"],
  "061": ["ENAC 061, navigation générale", "ENAC 061, General Navigation"],
  "062": ["ENAC 062, radionavigation", "ENAC 062, Radio Navigation"],
  "070": ["ENAC 070, procédures opérationnelles", "ENAC 070, Operational Procedures"],
  "010": ["ENAC 010, droit aérien", "ENAC 010, Air Law"],
  "f-agk": ["Fiche AGK manuscrite", "Handwritten AGK summary"],
  "f-nav": ["Fiche navigation générale manuscrite", "Handwritten General Navigation summary"],
};

export const MANUALS = {
  // ------------------------------------------------------------ 081
  "pof/grande-vitesse/coffin": {
    ref: [["081", "151–159"]],
    more: [`<h2>Lire une carte de limite de buffet</h2>
<p>En palier ou en virage stabilisé, la portance demandée se met sous la forme :</p><div class="formula">CL · M² = n · m · g / (0,7 · p · S)</div>
<ul><li>Le membre de droite ne dépend que de la masse, du facteur de charge et de l'altitude : à conditions fixées, c'est une <strong>ligne horizontale</strong>.</li>
<li>La courbe limite est <strong>CLmax · M²</strong>. Elle monte avec le Mach, passe par un maximum, puis chute parce que CLmax s'effondre avec les ondes de choc.</li>
<li>Les deux intersections donnent le <strong>Mach de buffet basse vitesse</strong> et le <strong>Mach de buffet haute vitesse</strong>.</li>
<li>Au sommet de la courbe se trouve le <strong>Mach optimal</strong> : celui qui permet l'altitude, la masse ou le facteur de charge le plus élevé. La ligne qui touche ce sommet donne le plafond aérodynamique.</li></ul>
<p>Un centrage avant demande plus de portance à l'aile, donc rétrécit la plage. Ordre de grandeur sur une carte d'exercice (100 t, FL310, 60° d'inclinaison) : Mach 0,71 à 0,83 pour un centrage à 40 %, Mach 0,73 à 0,81 à 15 %.</p>`,
    `<h2>Reading a buffet onset chart</h2>
<p>In level flight or in a steady turn, the lift required can be written:</p><div class="formula">CL · M² = n · m · g / (0.7 · p · S)</div>
<ul><li>The right-hand side depends only on mass, load factor and altitude: for given conditions it is a <strong>horizontal line</strong>.</li>
<li>The limit curve is <strong>CLmax · M²</strong>. It rises with Mach number, peaks, then drops because CLmax collapses once shock waves form.</li>
<li>The two intersections give the <strong>low-speed buffet Mach</strong> and the <strong>high-speed buffet Mach</strong>.</li>
<li>The peak of the curve is the <strong>optimum Mach number</strong>: the one that allows the greatest altitude, mass or load factor. The line touching the peak gives the aerodynamic ceiling.</li></ul>
<p>A forward CG asks more lift from the wing, so it narrows the range. Order of magnitude on a practice chart (100 t, FL310, 60° bank): Mach 0.71 to 0.83 with the CG at 40 %, Mach 0.73 to 0.81 at 15 %.</p>`],
    exam: [["Masse, facteur de charge ou altitude ↑ : la ligne CL·M² monte, la plage de Mach se resserre.", "Mass, load factor or altitude ↑: the CL·M² line moves up, the Mach range narrows."]],
    quiz: [["À quoi correspond le Mach optimal d'une carte de buffet ?", "Au maximum de CLmax · M² : à ce Mach, l'avion peut voler le plus haut ou avec la masse la plus élevée avant le buffet.", "What is the optimum Mach number on a buffet onset chart?", "The peak of CLmax · M²: at that Mach the aircraft can fly highest, or heaviest, before buffet."]],
  },
  "pof/stabilite/longitudinale": {
    ref: [["081", "167–192"]],
    more: [`<h2>Limites de centrage</h2>
<ul><li>Limite <strong>avant</strong> : maniabilité. L'avion est très stable, il faut braquer davantage la profondeur, surtout à la rotation et à l'arrondi ; la traînée d'équilibrage et la vitesse de décrochage augmentent.</li>
<li>Limite <strong>arrière</strong> : stabilité. Le centre de gravité doit rester en avant du point neutre avec une marge.</li></ul>
<h2>Effort au manche</h2>
<ul><li>Sur un avion stable, voler plus vite que la vitesse compensée demande une action <strong>à piquer</strong>, voler moins vite une action à cabrer.</li>
<li>L'<strong>effort par g</strong> mesure la stabilité de manœuvre : il augmente quand le centrage avance et diminue avec l'altitude, car l'amortissement aérodynamique baisse.</li>
<li>Un ressort de rappel (down spring) augmente la stabilité d'effort sans changer l'effort par g ; une masselotte (bobweight) augmente les deux.</li></ul>`,
    `<h2>Centre of gravity limits</h2>
<ul><li><strong>Forward</strong> limit: controllability. The aircraft is very stable, so more elevator is needed, mainly for rotation and flare; trim drag and stall speed increase.</li>
<li><strong>Aft</strong> limit: stability. The CG must stay ahead of the neutral point with a margin.</li></ul>
<h2>Stick force</h2>
<ul><li>On a stable aircraft, flying faster than the trimmed speed needs a <strong>push</strong>, flying slower needs a pull.</li>
<li><strong>Stick force per g</strong> measures manoeuvring stability: it increases as the CG moves forward and decreases with altitude, because aerodynamic damping is weaker.</li>
<li>A down spring increases stick force stability without changing stick force per g; a bobweight increases both.</li></ul>`],
    exam: [["Centrage avant : effort par g ↑. Altitude ↑ : effort par g ↓.", "Forward CG: stick force per g ↑. Higher altitude: stick force per g ↓."]],
    quiz: [["Quelle exigence fixe la limite de centrage avant ? Et arrière ?", "Avant : la maniabilité (efficacité de la profondeur). Arrière : la stabilité statique.", "Which requirement sets the forward CG limit? And the aft limit?", "Forward: controllability (elevator authority). Aft: static stability."]],
  },
  "pof/stabilite/laterale": {
    ref: [["081", "193–205"]],
    more: [`<h2>Couplages roulis et lacet</h2>
${tw(["Origine", "Effet", "Nom"], [["Vitesse de roulis à droite", "L'aile qui descend gagne de l'incidence : roulis freiné et lacet à droite", "Amortissement en roulis, lacet induit"], ["Vitesse de lacet à droite", "L'aile gauche avance plus vite et porte plus : roulis à droite", "Roulis induit"], ["Ailerons à droite", "L'aile gauche, aileron baissé, traîne plus : lacet à gauche", "Lacet inverse"]])}
<h2>Virage engagé (spirale)</h2>
<p>L'inclinaison augmente, l'assiette baisse, la vitesse croît et l'altitude chute. Ordre des actions : <strong>réduire</strong>, <strong>ramener les ailes à plat</strong>, puis <strong>ressource progressive</strong>. Tirer avant d'avoir redressé resserre la spirale et peut provoquer un décrochage dynamique.</p>
<p>En altitude, à vitesse indiquée égale, la TAS est plus élevée : une même vitesse de lacet crée moins d'incidence sur la dérive, donc moins de force de rappel. L'amortissement du roulis hollandais diminue.</p>`,
    `<h2>Roll and yaw coupling</h2>
${tw(["Cause", "Effect", "Name"], [["Roll rate to the right", "The down-going wing gains angle of attack: roll is opposed and the nose yaws right", "Roll damping, induced yaw"], ["Yaw rate to the right", "The left wing moves faster and lifts more: roll to the right", "Induced roll"], ["Ailerons to the right", "The left wing, aileron down, has more drag: yaw to the left", "Adverse yaw"]])}
<h2>Spiral dive</h2>
<p>Bank increases, the nose drops, speed builds up and altitude is lost. Order of actions: <strong>reduce power</strong>, <strong>level the wings</strong>, then <strong>ease out of the dive</strong>. Pulling before levelling tightens the spiral and can cause an accelerated stall.</p>
<p>At altitude, for the same indicated speed, TAS is higher: a given yaw rate creates less angle of attack on the fin, so less restoring force. Dutch roll damping decreases.</p>`],
    exam: [["Virage engagé : réduire, ailes à plat, ressource.", "Spiral dive: power, wings level, pull out."]],
  },
  "pof/decrochage/decrochage": {
    ref: [["081", "133–149"]],
    more: [`<h2>Détecter l'approche du décrochage</h2>
<ul><li><strong>Palette de bord d'attaque</strong> : quand l'incidence augmente, le point d'arrêt passe sous la palette, l'écoulement la soulève et ferme le contact de l'avertisseur.</li>
<li><strong>Girouette d'incidence</strong> : elle s'aligne avec l'écoulement local, sur le côté du fuselage.</li>
<li><strong>Sonde à trous de pression</strong> : la répartition de pression mesurée donne l'incidence.</li></ul>
<p>En CS-25, l'alarme se déclenche au moins <strong>5 kt ou 5 %</strong> au-dessus de la vitesse de décrochage, la plus grande des deux valeurs étant retenue. Avec un pousseur de manche, la marge peut descendre à 3 kt ou 3 % au-dessus de VSR.</p>
<p>Près du décrochage, on évite de relever une aile basse aux ailerons : l'aileron baissé augmente encore l'incidence de l'aile déjà décrochée. On réduit d'abord l'incidence.</p>`,
    `<h2>Detecting the approach to the stall</h2>
<ul><li><strong>Leading-edge flapper</strong>: as angle of attack increases, the stagnation point moves below the vane, the flow lifts it and closes the warning contact.</li>
<li><strong>Angle-of-attack vane</strong>: aligns with the local flow on the side of the fuselage.</li>
<li><strong>Pressure-hole probe</strong>: the measured pressure distribution gives the angle of attack.</li></ul>
<p>Under CS-25, the warning starts at least <strong>5 kt or 5 %</strong> above the stall speed, whichever is greater. With a stick pusher, the margin may be 3 kt or 3 % above VSR.</p>
<p>Close to the stall, avoid lifting a low wing with aileron: the lowered aileron raises the angle of attack of the wing that is already stalled. Reduce the angle of attack first.</p>`],
    quiz: [["Pourquoi ne pas utiliser les ailerons pour relever une aile qui s'enfonce au décrochage ?", "L'aileron baissé augmente l'incidence locale de l'aile basse : elle décroche davantage et peut amorcer une vrille.", "Why not use aileron to pick up a dropping wing at the stall?", "The lowered aileron increases the local angle of attack of the low wing: it stalls further and may start a spin."]],
  },
  "pof/stabilite/commandes": {
    ref: [["081", "209–235"]],
    more: [`<h2>Tab d'allègement ou tab de compensation ?</h2>
${tw(["", "Allègement (balance, servo)", "Compensation (trim)"], [["But", "Réduire l'effort pendant l'évolution", "Annuler l'effort en vol stabilisé"], ["Montage", "En série avec la gouverne", "En parallèle"], ["Quand la gouverne bouge", "Le tab change d'angle par rapport à elle", "Le tab garde son réglage"], ["Efficacité de la gouverne", "Réduite", "Réduite"]])}
<h2>Stabilisateur réglable (THS)</h2>
<ul><li>Il est puissant, traîne moins qu'un tab et laisse à la profondeur tout son débattement des deux côtés.</li>
<li>Avant le décollage, un <strong>centrage avant</strong> demande un réglage <strong>plus à cabrer</strong> (bord d'attaque du plan plus bas).</li>
<li>Trim trop à piquer : rotation lourde, distance de décollage plus longue. Trim trop à cabrer : rotation trop rapide, risque de toucher la queue ou de décrocher.</li></ul>`,
    `<h2>Balance tab or trim tab?</h2>
${tw(["", "Balance or servo tab", "Trim tab"], [["Purpose", "Reduce the force during a manoeuvre", "Cancel the force in steady flight"], ["Installation", "In series with the control surface", "In parallel"], ["When the surface moves", "The tab changes its angle relative to it", "The tab keeps its setting"], ["Control surface effectiveness", "Reduced", "Reduced"]])}
<h2>Trimmable horizontal stabiliser (THS)</h2>
<ul><li>It is powerful, creates less drag than a tab and leaves the elevator its full travel both ways.</li>
<li>Before take-off, a <strong>forward CG</strong> needs a <strong>more nose-up</strong> setting (stabiliser leading edge lower).</li>
<li>Trim too far nose-down: heavy rotation, longer take-off distance. Trim too far nose-up: rotation too quick, risk of tail strike or stall.</li></ul>`],
    exam: [["Centrage avant au décollage : plus de trim à cabrer.", "Forward CG at take-off: more nose-up trim."]],
  },
  "pof/limitations/enveloppe": {
    ref: [["081", "239–250"]],
    more: [`<h2>Vitesses de calcul et rafales</h2>
${tw(["Vitesse", "Exigence", "Rafale du manuel, jusqu'à 20 000 ft", "À 50 000 ft"], [["VB", "Résister à la rafale la plus forte sans décrocher", "66 ft/s", "38 ft/s"], ["VC", "Croisière : n de −1 à +2,5 ; VC ≥ VB + 43 kt et VC ≤ 0,8 VD", "50 ft/s", "25 ft/s"], ["VD", "Piqué : n de 0 à +2,5", "25 ft/s", "12,5 ft/s"], ["VF", "Volets sortis : n de 0 à +2", "25 ft/s", ""]])}
<p>Ces rafales sont celles des questions d'examen classiques. Le texte actuel de la CS 25.341 utilise d'autres valeurs de référence : 56 ft/s au niveau de la mer et 44 ft/s à 15 000 ft jusqu'à VC, puis la moitié à VD.</p>
<p>La variation de n due à une rafale augmente avec la vitesse et la pente de portance. Elle diminue avec une forte charge alaire, une aile en flèche ou un faible allongement.</p>
<p><strong>VLO</strong> est souvent inférieure à <strong>VLE</strong> : pendant la manœuvre, les trappes ouvertes sont plus fragiles que le train verrouillé.</p>`,
    `<h2>Design speeds and gusts</h2>
${tw(["Speed", "Requirement", "Gust in the manual, up to 20,000 ft", "At 50,000 ft"], [["VB", "Withstand the strongest gust without stalling", "66 ft/s", "38 ft/s"], ["VC", "Cruise: n from −1 to +2.5; VC ≥ VB + 43 kt and VC ≤ 0.8 VD", "50 ft/s", "25 ft/s"], ["VD", "Dive: n from 0 to +2.5", "25 ft/s", "12.5 ft/s"], ["VF", "Flaps extended: n from 0 to +2", "25 ft/s", ""]])}
<p>These gusts are the ones used in classic exam questions. The current text of CS 25.341 uses other reference values: 56 ft/s at sea level and 44 ft/s at 15,000 ft up to VC, then half of that at VD.</p>
<p>The change in n caused by a gust increases with speed and lift-curve slope. It decreases with a high wing loading, a swept wing or a low aspect ratio.</p>
<p><strong>VLO</strong> is often lower than <strong>VLE</strong>: during operation, the open doors are weaker than the locked gear.</p>`],
    quiz: [["Deux avions traversent la même rafale à la même vitesse : lequel prend le plus de g ?", "Celui dont la charge alaire est la plus faible (et, à charge alaire égale, l'aile droite à grand allongement).", "Two aircraft meet the same gust at the same speed: which one takes more g?", "The one with the lower wing loading (and, at equal wing loading, the straight wing with a high aspect ratio)."]],
  },
  "pof/helices/helice": {
    ref: [["081", "253–272"]],
    more: [`<h2>Les six modes de fonctionnement</h2>
${tw(["Mode", "Traction", "Puissance", "Situation"], [["Propulsif", "Vers l'avant", "Absorbée", "Montée, croisière"], ["Transparent", "Nulle", "Absorbée", "Vitesse trop forte pour le calage"], ["Frein", "Vers l'arrière", "Encore absorbée", "Incidence légèrement négative"], ["Moulinet", "Vers l'arrière, forte", "Fournie : l'hélice entraîne le moteur", "Panne moteur, petit pas"], ["Drapeau", "Traînée minimale", "Nulle", "Calage proche de 90°, hélice arrêtée"], ["Inversion", "Vers l'arrière", "Absorbée", "Calage négatif, au sol"]])}
<h2>Moments de torsion sur la pale</h2>
<ul><li>Le moment <strong>centrifuge</strong> pousse vers le <strong>petit pas</strong> ; c'est le plus fort.</li>
<li>Le moment <strong>aérodynamique</strong> pousse vers le <strong>grand pas</strong> en traction. En moulinet il s'inverse et s'ajoute au moment centrifuge.</li></ul>
<h2>Absorber la puissance</h2>
<p>On augmente le diamètre (limité par le Mach en bout de pale et la garde au sol) ou la solidité : corde plus large ou pales plus nombreuses. Ajouter des pales réduit le bruit mais aussi un peu le rendement. Rendement maximal : environ 0,8 à 0,9.</p>`,
    `<h2>The six operating modes</h2>
${tw(["Mode", "Thrust", "Power", "Situation"], [["Tractive", "Forward", "Absorbed", "Climb, cruise"], ["Transparent", "Zero", "Absorbed", "Speed too high for the blade angle"], ["Brake", "Rearward", "Still absorbed", "Slightly negative angle of attack"], ["Windmilling", "Rearward, strong", "Supplied: the propeller drives the engine", "Engine failure, fine pitch"], ["Feathered", "Minimum drag", "None", "Blade angle near 90°, propeller stopped"], ["Reverse", "Rearward", "Absorbed", "Negative blade angle, on the ground"]])}
<h2>Twisting moments on the blade</h2>
<ul><li>The <strong>centrifugal</strong> moment turns the blade towards <strong>fine pitch</strong>; it is the stronger one.</li>
<li>The <strong>aerodynamic</strong> moment turns it towards <strong>coarse pitch</strong> under power. When windmilling it reverses and adds to the centrifugal moment.</li></ul>
<h2>Absorbing power</h2>
<p>Increase the diameter (limited by blade tip Mach number and ground clearance) or the solidity: wider chord or more blades. More blades reduce noise but also slightly reduce efficiency. Maximum efficiency: about 0.8 to 0.9.</p>`],
    exam: [["Moment centrifuge : petit pas. Moment aérodynamique : grand pas, sauf en moulinet.", "Centrifugal moment: fine pitch. Aerodynamic moment: coarse pitch, except when windmilling."]],
    quiz: [["Quelle différence entre le mode frein et le mode moulinet ?", "Dans les deux cas la traction est négative. En mode frein l'hélice absorbe encore la puissance du moteur ; en moulinet c'est l'air qui entraîne l'hélice et le moteur.", "What is the difference between the brake and windmilling modes?", "Thrust is negative in both. In brake mode the propeller still absorbs engine power; when windmilling, the airflow drives the propeller and the engine."]],
  },
  "pof/helices/effets-helice": {
    ref: [["081", "273–277"]],
    more: [`<h2>Précession : le tableau à connaître</h2>
<p>La réaction apparaît à 90° de l'action, dans le sens de rotation. Hélice tournant à droite vue du poste :</p>
${tw(["Mouvement de l'avion", "Réaction, hélice à droite", "Réaction, hélice à gauche"], [["Cabrer", "Lacet à droite", "Lacet à gauche"], ["Piquer", "Lacet à gauche", "Lacet à droite"], ["Lacet à gauche", "Cabrer", "Piquer"], ["Lacet à droite", "Piquer", "Cabrer"]])}
<p>Un mouvement de roulis ne change pas la direction de l'axe : il n'y a pas de précession.</p>`,
    `<h2>Precession: the table to know</h2>
<p>The reaction appears 90° from the action, in the direction of rotation. Propeller turning clockwise seen from the cockpit:</p>
${tw(["Aircraft movement", "Reaction, clockwise propeller", "Reaction, counterclockwise propeller"], [["Pitch up", "Yaw right", "Yaw left"], ["Pitch down", "Yaw left", "Yaw right"], ["Yaw left", "Pitch up", "Pitch down"], ["Yaw right", "Pitch down", "Pitch up"]])}
<p>A rolling movement does not change the direction of the axis: there is no precession.</p>`],
    quiz: [["Avion à train classique, hélice à droite : quel lacet quand la queue se lève au décollage ?", "L'avion pique : lacet à gauche.", "Tailwheel aircraft, clockwise propeller: which yaw when the tail comes up on take-off?", "The aircraft pitches down: yaw to the left."]],
  },
  "pof/mecanique/panne-moteur": {
    ref: [["081", "315–321"]],
    more: [`<h2>Deux façons d'équilibrer l'avion</h2>
${tw(["", "Ailes horizontales", "Légère inclinaison vers le moteur vif (≤ 5°)"], [["Palonnier", "Côté moteur vif", "Côté moteur vif, braquage plus faible"], ["Dérapage", "Vers le moteur en panne", "Nul"], ["Bille", "Centrée", "Décalée vers le moteur vif"], ["Traînée", "Plus forte", "Minimale"]])}
<p>L'inclinaison utilise une composante du poids pour compenser la force latérale de la dérive. Un avion <strong>léger</strong> a moins de poids à offrir : c'est le cas le plus défavorable. Un centrage <strong>arrière</strong> l'est aussi, car il raccourcit le bras de levier de la dérive.</p>
<p>Démonstration de VMCA en CS-25 : inclinaison de 5° au plus, écart de cap de 20° au plus, effort au palonnier de 150 lbf au plus, et VMCA ≤ 1,13 VSR. Quand la densité baisse, la poussée du moteur vif baisse, donc VMCA aussi.</p>`,
    `<h2>Two ways to balance the aircraft</h2>
${tw(["", "Wings level", "Slight bank towards the live engine (≤ 5°)"], [["Rudder", "Live engine side", "Live engine side, smaller deflection"], ["Sideslip", "Towards the failed engine", "Zero"], ["Ball", "Centred", "Displaced towards the live engine"], ["Drag", "Higher", "Minimum"]])}
<p>Banking uses a component of weight to balance the side force of the fin. A <strong>light</strong> aircraft has less weight to offer: this is the critical case. An <strong>aft</strong> CG is also critical, because it shortens the lever arm of the fin.</p>
<p>VMCA demonstration under CS-25: bank not more than 5°, heading change not more than 20°, rudder force not more than 150 lbf, and VMCA ≤ 1.13 VSR. When density falls, the live engine gives less thrust, so VMCA falls too.</p>`],
    quiz: [["Un moteur en panne, dérapage nul : où est la bille ?", "Légèrement décalée du côté du moteur vif, vers lequel l'avion est incliné.", "One engine inoperative, zero sideslip: where is the ball?", "Slightly displaced towards the live engine, the side the aircraft is banked to."]],
  },
  // ------------------------------------------------------------ 021 cellule et systèmes
  "agk/structure/charges": {
    ref: [["021v1", "9–24"], ["f-agk", "2"]],
    more: [`<h2>Trois philosophies de conception</h2>
${tw(["Principe", "Idée", "Conséquence en entretien"], [["Durée de vie sûre (safe life)", "La fatigue est très improbable avant une limite d'heures ou de cycles", "Pièce remplacée à la limite, même en bon état"], ["Sécurité après rupture (fail safe)", "Plusieurs chemins d'efforts en parallèle", "Contrôle facile de l'état général"], ["Tolérance aux dommages", "La structure supporte une fissure connue", "Inspections programmées, remplacement au seuil critique"]])}
<p>La cellule moderne suit la tolérance aux dommages. Les pièces difficiles à inspecter ou à fissuration rapide, comme le train et les attaches moteur, restent en durée de vie sûre.</p>
<h2>Cinq sollicitations</h2><p>Traction, compression, flexion, torsion et cisaillement. En vol, l'extrados est comprimé et l'intrados tendu ; au sol, c'est l'inverse.</p>`,
    `<h2>Three design philosophies</h2>
${tw(["Principle", "Idea", "Effect on maintenance"], [["Safe life", "Fatigue damage is very unlikely before a limit in hours or cycles", "Part replaced at the limit, even in good condition"], ["Fail safe", "Several load paths in parallel", "Overall condition easy to check"], ["Damage tolerance", "The structure carries a known crack", "Scheduled inspections, replacement at the critical threshold"]])}
<p>A modern airframe follows damage tolerance. Parts that are hard to inspect or crack quickly, such as landing gear and engine mounts, remain safe life.</p>
<h2>Five types of load</h2><p>Tension, compression, bending, torsion and shear. In flight the upper wing surface is in compression and the lower one in tension; on the ground it is the opposite.</p>`],
    quiz: [["Une pièce « durée de vie sûre » atteint sa limite en parfait état : que fait-on ?", "On la remplace.", "A safe-life part reaches its limit in perfect condition: what happens?", "It is replaced."]],
  },
  "agk/hydraulique/composants": {
    ref: [["021v1", "85–130"], ["f-agk", "2–3"]],
    more: [`<h2>Fluides</h2>
${tw(["", "Minéral", "Synthétique (ester phosphorique)"], [["Couleur", "Rouge", "Violet"], ["Emploi", "Avions légers, amortisseurs", "Avions de ligne"], ["Inflammabilité", "Plus élevée", "Faible, sauf pulvérisé"], ["Précautions", "Joints adaptés", "Irritant pour la peau et les yeux"]])}
<p>On ne mélange jamais les deux familles : les joints et le circuit seraient détériorés. Le réservoir est pressurisé pour éviter la <strong>cavitation</strong> à l'entrée des pompes.</p>
<h2>Débit constant ou débit variable</h2>
<ul><li><strong>Débit constant</strong> (engrenages) : il faut un régulateur ou conjoncteur-disjoncteur qui renvoie le débit au réservoir quand la pression est atteinte.</li>
<li><strong>Débit variable</strong> (pistons axiaux) : la pompe règle elle-même son débit et garde la pression constante.</li>
<li><strong>Centre ouvert</strong> : système basse pression d'avion léger, le fluide retourne au réservoir tant qu'aucun organe n'est commandé.</li></ul>
<h2>Autres organes à reconnaître</h2>
<ul><li><strong>Arbre fusible</strong> : il casse si la pompe se bloque et protège la boîte d'accessoires.</li>
<li><strong>Fusible hydraulique</strong> : il ferme une ligne dont le débit devient anormal, donc limite une fuite.</li>
<li><strong>Clapet navette</strong> : il bascule automatiquement un récepteur de la source normale vers la source de secours.</li>
<li><strong>Tube plongeur (standpipe)</strong> : il laisse au fond du réservoir une réserve pour la pompe de secours.</li></ul>`,
    `<h2>Fluids</h2>
${tw(["", "Mineral", "Synthetic (phosphate ester)"], [["Colour", "Red", "Purple"], ["Use", "Light aircraft, shock absorbers", "Airliners"], ["Flammability", "Higher", "Low, unless sprayed"], ["Precautions", "Suitable seals", "Irritates skin and eyes"]])}
<p>The two families are never mixed: seals and system would be damaged. The reservoir is pressurised to prevent <strong>cavitation</strong> at the pump inlet.</p>
<h2>Constant or variable delivery</h2>
<ul><li><strong>Constant delivery</strong> (gear pump): needs a regulator or cut-out valve that sends the flow back to the reservoir once pressure is reached.</li>
<li><strong>Variable delivery</strong> (axial pistons): the pump adjusts its own flow and keeps pressure constant.</li>
<li><strong>Open centre</strong>: low-pressure light aircraft system, fluid returns to the reservoir while nothing is selected.</li></ul>
<h2>Other components to recognise</h2>
<ul><li><strong>Shear (quill) shaft</strong>: breaks if the pump seizes and protects the accessory gearbox.</li>
<li><strong>Hydraulic fuse</strong>: closes a line whose flow becomes abnormal, so it limits a leak.</li>
<li><strong>Shuttle valve</strong>: automatically switches a user from the normal source to the back-up source.</li>
<li><strong>Standpipe</strong>: leaves a reserve at the bottom of the reservoir for the emergency pump.</li></ul>`],
    exam: [["Pompe à débit constant : régulateur séparé. Pompe à débit variable : autorégulée.", "Constant delivery pump: separate regulator. Variable delivery pump: self-regulating."]],
    quiz: [["À quoi sert le tube plongeur d'un réservoir hydraulique ?", "La pompe principale aspire par le tube, au-dessus du fond : en cas de fuite, le volume restant est réservé à la pompe de secours.", "What is the standpipe in a hydraulic reservoir for?", "The main pump draws through the standpipe, above the bottom: after a leak, the remaining volume is kept for the emergency pump."]],
  },
  "agk/train/architecture": {
    ref: [["021v1", "131–155"], ["f-agk", "3–4"]],
    more: [`<h2>Verrouillage et protections</h2>
<ul><li><strong>Compas</strong> (torque links) : empêchent la tige de l'amortisseur de tourner dans le cylindre.</li>
<li><strong>Contrefiche à dépassement d'axe</strong> (over-centre) : alignée au-delà du point mort, elle verrouille mécaniquement le train sorti.</li>
<li>Une logique <strong>sol/vol</strong> bloque le levier au sol. Des broches de sécurité à flamme rouge s'ajoutent au parking ou au remorquage ; oubliées, elles empêchent la rentrée du train.</li>
<li>La séquence est contrôlée : trappes ouvertes, mouvement du train, verrouillage, trappes fermées.</li></ul>
<h2>Pneus</h2>
<ul><li><strong>Glissement sur la jante</strong> (creep) : il se voit au décalage des repères peints. Il est plus dangereux avec chambre à air, car il peut cisailler la valve.</li>
<li>Sous-gonflage : usure des épaules et échauffement. Surgonflage : usure au centre.</li>
<li>Le <strong>ply rating</strong> indique la résistance de la carcasse, pas le nombre réel de nappes.</li></ul>`,
    `<h2>Locking and protection</h2>
<ul><li><strong>Torque links</strong> (scissors): stop the shock absorber piston from turning in the cylinder.</li>
<li><strong>Over-centre strut</strong>: moved past dead centre, it locks the gear down mechanically.</li>
<li><strong>Air/ground logic</strong> blocks the lever on the ground. Safety pins with red flags are added for parking or towing; if forgotten, they prevent retraction.</li>
<li>The sequence is controlled: doors open, gear moves, gear locks, doors close.</li></ul>
<h2>Tyres</h2>
<ul><li><strong>Creep</strong> on the rim: shown by painted marks that no longer line up. It is more dangerous with an inner tube, because it can shear the valve.</li>
<li>Under-inflation: shoulder wear and overheating. Over-inflation: wear in the centre.</li>
<li>The <strong>ply rating</strong> indicates the strength of the carcass, not the actual number of plies.</li></ul>`],
    quiz: [["Que montrent des repères peints décalés entre pneu et jante ?", "Un glissement du pneu sur la jante (creep).", "What do misaligned paint marks between tyre and rim show?", "Tyre creep on the rim."]],
  },
  "agk/train/freinage": {
    ref: [["021v1", "156–171"], ["f-agk", "4"]],
    more: [`<h2>Glissement</h2><div class="formula">G = (vitesse roue libre − vitesse roue freinée) / vitesse roue libre</div>
<p>G = 0 : roue libre. G = 1 : roue bloquée. L'antipatinage maintient G autour de sa valeur optimale. Il empêche aussi de freiner avant la mise en rotation des roues au toucher.</p>
<h2>Acier ou carbone</h2>
${tw(["", "Acier", "Carbone"], [["Masse", "Référence", "Environ moitié moindre"], ["Usure", "Selon l'énergie absorbée", "Selon le nombre d'applications"], ["Technique", "Plusieurs freinages courts", "Peu de freinages, longs et francs"], ["À chaud", "Efficacité en baisse", "Efficacité en hausse"]])}
<h2>Freinage automatique</h2>
<ul><li>Il exige le circuit de freinage normal et l'antipatinage.</li>
<li>À l'atterrissage, il vise une <strong>décélération</strong> : avec les inverseurs, les freins travaillent moins et la distance ne change pas.</li>
<li>Au décollage interrompu, il applique le freinage maximal. Le freinage maximal à l'atterrissage s'obtient aux pédales.</li></ul>`,
    `<h2>Slip</h2><div class="formula">G = (free wheel speed − braked wheel speed) / free wheel speed</div>
<p>G = 0: free wheel. G = 1: locked wheel. The anti-skid keeps G near its best value. It also prevents braking before the wheels have spun up at touchdown.</p>
<h2>Steel or carbon</h2>
${tw(["", "Steel", "Carbon"], [["Mass", "Reference", "About half"], ["Wear", "Depends on the energy absorbed", "Depends on the number of applications"], ["Technique", "Several short applications", "Few applications, long and firm"], ["When hot", "Less effective", "More effective"]])}
<h2>Autobrake</h2>
<ul><li>It needs the normal brake system and the anti-skid.</li>
<li>On landing it targets a <strong>deceleration</strong>: with reversers, the brakes work less and the distance does not change.</li>
<li>On a rejected take-off it applies maximum braking. On landing, maximum braking is obtained with the pedals.</li></ul>`],
    exam: [["Freins carbone : peu d'applications. Freins acier : applications courtes.", "Carbon brakes: few applications. Steel brakes: short applications."]],
  },
  "agk/carburant/reservoirs": {
    ref: [["021v1", "277–310"], ["f-agk", "5"]],
    more: [`<h2>Carburants</h2>
${tw(["Carburant", "Congélation", "Point éclair", "Remarque"], [["AVGAS 100LL", "≤ −58 °C", "Très bas", "Bleue, moteurs à pistons à allumage commandé"], ["Jet A", "≤ −40 °C", "≥ 38 °C", "États-Unis"], ["Jet A-1", "≤ −47 °C", "≥ 38 °C", "Usage mondial"], ["Jet B", "−50 à −58 °C", "≈ −20 °C", "Régions très froides, plus inflammable"]])}
<p>L'eau est plus dense que le carburant : elle descend aux points bas. Garder les réservoirs pleins pendant l'arrêt limite la condensation. Les <strong>cloisons percées</strong> amortissent les mouvements du carburant et des clapets l'empêchent de partir vers le bout de l'aile.</p>`,
    `<h2>Fuels</h2>
${tw(["Fuel", "Freezing point", "Flash point", "Note"], [["AVGAS 100LL", "≤ −58 °C", "Very low", "Blue, spark-ignition piston engines"], ["Jet A", "≤ −40 °C", "≥ 38 °C", "United States"], ["Jet A-1", "≤ −47 °C", "≥ 38 °C", "Worldwide"], ["Jet B", "−50 to −58 °C", "≈ −20 °C", "Very cold regions, more flammable"]])}
<p>Water is denser than fuel: it sinks to the low points. Keeping tanks full when parked limits condensation. <strong>Baffles</strong> damp the movement of the fuel and check valves stop it running towards the wing tip.</p>`],
    quiz: [["Jet A ou Jet A-1 pour une route polaire ?", "Jet A-1 : il gèle à −47 °C ou moins, contre −40 °C pour le Jet A.", "Jet A or Jet A-1 for a polar route?", "Jet A-1: it freezes at −47 °C or below, against −40 °C for Jet A."]],
  },
  // ------------------------------------------------------------ 061, fiche
  "navgen/terre/orthodromie": {
    ref: [["061", "87–94"], ["f-nav", "2"]],
    more: [`<h2>Sommet de l'orthodromie (vertex)</h2>
<p>C'est le point de latitude maximale du grand cercle ; il y en a un dans chaque hémisphère, aux antipodes l'un de l'autre. La route vraie y est <strong>090°</strong> ou <strong>270°</strong>. Le grand cercle coupe l'équateur à 90° de longitude du sommet, et l'angle de route à l'équateur donne sa latitude :</p>
<div class="formula">latitude du sommet = 90° − route vraie à l'équateur (route de 0 à 90°)</div>
<p>L'équateur et les méridiens sont à la fois orthodromies et loxodromies. Les autres parallèles sont seulement des loxodromies.</p>
<h2>Combien coûte la loxodromie ?</h2>
${tw(["Au départ de Paris", "Orthodromie", "Loxodromie", "Écart"], [["New York", "3 147 NM", "3 279 NM", "+ 4 %"], ["San Francisco", "4 920 NM", "5 553 NM", "+ 13 %"], ["Anchorage", "4 063 NM", "5 232 NM", "+ 29 %"]])}
<p>L'écart grandit avec la latitude moyenne et avec la différence de longitude. La formule de la convergence est une approximation, bonne jusqu'à environ 30° de différence de longitude ou de latitude.</p>`,
    `<h2>Vertex of a great circle</h2>
<p>It is the point of greatest latitude of the great circle; there is one in each hemisphere, antipodal to each other. The true track there is <strong>090°</strong> or <strong>270°</strong>. The great circle crosses the equator 90° of longitude away from the vertex, and the track at the equator gives its latitude:</p>
<div class="formula">vertex latitude = 90° − true track at the equator (track from 0 to 90°)</div>
<p>The equator and the meridians are both great circles and rhumb lines. The other parallels are rhumb lines only.</p>
<h2>What does the rhumb line cost?</h2>
${tw(["From Paris to", "Great circle", "Rhumb line", "Difference"], [["New York", "3,147 NM", "3,279 NM", "+ 4 %"], ["San Francisco", "4,920 NM", "5,553 NM", "+ 13 %"], ["Anchorage", "4,063 NM", "5,232 NM", "+ 29 %"]])}
<p>The difference grows with the mean latitude and with the change of longitude. The convergency formula is an approximation, good up to about 30° of difference in longitude or latitude.</p>`],
    quiz: [["Un grand cercle coupe l'équateur en route 035° : latitude du sommet nord ?", "90 − 35 = 55° N.", "A great circle crosses the equator on track 035°: latitude of the northern vertex?", "90 − 35 = 55° N."]],
  },
  "navgen/estime/triangle": {
    ref: [["061", "22–28, 46–53 et 59–61"], ["f-nav", "2"]],
    more: [`<h2>TAS effective</h2>
<p>Quand l'angle de correction de dérive dépasse environ <strong>10°</strong>, l'avion « crabe » assez pour que sa vitesse projetée sur la route soit nettement plus faible :</p><div class="formula">TAS effective = TAS · cos(dérive)   ·   GS = TAS effective ± composante de vent</div>
<p>Exemple : TAS 120 kt, vent traversier pur de 40 kt. Dérive : sin⁻¹(40/120) = 19,5°. GS = 120 · cos 19,5° ≈ 113 kt, et non 120.</p>
<h2>La règle de l'horloge</h2>
<p>Pour estimer un vent traversier de tête, lire l'angle du vent comme des minutes : 15° → ¼ de la force, 30° → ½, 45° → ¾, 60° et plus → toute la force. Exemple : piste 04, vent 085°/20 kt. Angle 45° → ¾ × 20 = 15 kt (valeur exacte 14 kt).</p>`,
    `<h2>Effective TAS</h2>
<p>When the wind correction angle exceeds about <strong>10°</strong>, the aircraft crabs enough for its speed along the track to be clearly lower:</p><div class="formula">effective TAS = TAS · cos(WCA)   ·   GS = effective TAS ± wind component</div>
<p>Example: TAS 120 kt, pure crosswind of 40 kt. WCA: sin⁻¹(40/120) = 19.5°. GS = 120 · cos 19.5° ≈ 113 kt, not 120.</p>
<h2>The clock rule</h2>
<p>To estimate a crosswind mentally, read the wind angle as minutes: 15° → ¼ of the strength, 30° → ½, 45° → ¾, 60° and more → the full strength. Example: runway 04, wind 085°/20 kt. Angle 45° → ¾ × 20 = 15 kt (exact value 14 kt).</p>`],
    quiz: [["Pourquoi un vent traversier pur réduit-il la vitesse sol ?", "Une partie de la TAS sert à compenser la dérive : seule TAS · cos(dérive) reste sur la route.", "Why does a pure crosswind reduce ground speed?", "Part of the TAS is used to correct drift: only TAS · cos(WCA) remains along the track."]],
  },
  "navgen/estime/montee-descente": {
    ref: [["061", "56–58 et 66–69"], ["f-nav", "2"]],
    more: [`<h2>Altitude de référence</h2>
<p>Pour estimer TAS et vent moyens sur toute une montée ou une descente, on prend une seule altitude :</p>
<div class="formula">montée : altitude de départ + 2/3 du dénivelé   ·   descente : altitude d'arrivée + 1/2 du dénivelé</div>
<p>L'avion passe plus de temps en haut de la montée, où le taux est plus faible. Exemple de 3 000 à 18 000 ft : référence 13 000 ft. De FL180 à 3 000 ft : 10 500 ft.</p>
<h2>Pentes</h2><div class="formula">pente (%) = dénivelé (ft) / (distance sol (NM) × 60)   ·   taux (ft/min) ≈ pente (%) × GS (kt)</div>
<p>Pour 3°, taux ≈ 5 × GS. Cette règle prend 1 NM ≈ 6 000 ft : l'erreur est d'environ 1 %.</p>
<h2>Où commencer la descente ?</h2>
<p>Quand le taux est imposé, passer par le temps. Du FL300 au FL060 à 2 000 ft/min et 280 kt : 24 000 / 2 000 = 12 min = 0,2 h, donc 280 × 0,2 = <strong>56 NM</strong> avant le point. À l'inverse, du FL350 au FL110 en 80 NM à 330 kt : 80 / 330 = 14,5 min, donc 24 000 / 14,5 ≈ <strong>1 650 ft/min</strong>.</p>`,
    `<h2>Reference altitude</h2>
<p>To estimate mean TAS and wind over a whole climb or descent, use a single altitude:</p>
<div class="formula">climb: initial altitude + 2/3 of the height change   ·   descent: final altitude + 1/2 of the height change</div>
<p>The aircraft spends more time near the top of the climb, where the rate is lower. Example from 3,000 to 18,000 ft: reference 13,000 ft. From FL180 to 3,000 ft: 10,500 ft.</p>
<h2>Gradients</h2><div class="formula">gradient (%) = height change (ft) / (ground distance (NM) × 60)   ·   rate (ft/min) ≈ gradient (%) × GS (kt)</div>
<p>For 3°, rate ≈ 5 × GS. This rule takes 1 NM ≈ 6,000 ft: the error is about 1 %.</p>
<h2>Where to start the descent?</h2>
<p>When the rate is given, go through the time. From FL300 to FL060 at 2,000 ft/min and 280 kt: 24,000 / 2,000 = 12 min = 0.2 h, so 280 × 0.2 = <strong>56 NM</strong> before the point. Conversely, from FL350 to FL110 in 80 NM at 330 kt: 80 / 330 = 14.5 min, so 24,000 / 14.5 ≈ <strong>1,650 ft/min</strong>.</p>`],
    quiz: [["Montée de 2 000 à 17 000 ft : altitude de référence pour la TAS moyenne ?", "2 000 + 2/3 × 15 000 = 12 000 ft.", "Climb from 2,000 to 17,000 ft: reference altitude for the mean TAS?", "2,000 + 2/3 × 15,000 = 12,000 ft."]],
  },
  // ------------------------------------------------------------ 021 volumes 1 to 3: electrics, engines, fire, oxygen, controls
  "agk/electricite/generation": {
    ref: [["021v3", "59–87, 102–118"], ["f-agk", "5"]],
    more: [`<h2>L'alternateur sans balais</h2>
<p>Trois machines tournent sur le même arbre, et aucun contact ne frotte :</p>
<ol><li>un <strong>aimant permanent</strong> (PMG) produit un premier courant alternatif dès que l'arbre tourne : le système n'a besoin d'aucune source extérieure ;</li>
<li>le régulateur (GCU) redresse et dose ce courant, puis l'envoie dans le champ <em>fixe</em> de l'<strong>excitatrice</strong> ;</li>
<li>l'excitatrice crée dans le rotor un courant que des <strong>diodes tournantes</strong> redressent : il aimante le rotor de l'<strong>alternateur principal</strong>, dont le stator délivre le triphasé.</li></ol>
<p>Le régulateur agit donc sur un petit courant fixe pour commander une grosse puissance.</p>
<h2>Garder 400 Hz constants</h2>
${tw(["Solution", "Principe", "Refroidissement et surveillance"], [["CSD + alternateur", "Entraînement hydromécanique : une pompe à plateau variable accélère ou ralentit un moteur hydraulique", "Radiateur d'air ; pression et températures d'huile d'entrée et de sortie"], ["IDG", "CSD et alternateur dans le même carter", "Échangeur huile/carburant ; température de sortie seule"], ["VSCF", "L'alternateur tourne à vitesse variable, un convertisseur électronique fabrique le 400 Hz", "Pas de CSD"], ["VFG", "Fréquence variable distribuée telle quelle", "Les équipements l'acceptent"]])}
<h2>Diagnostiquer un CSD par ses températures</h2>
<ul><li>Entrée et sortie chaudes : surcharge d'abord (délester), refroidissement insuffisant si cela persiste.</li>
<li>Entrée normale, sortie chaude : l'échauffement naît <strong>dans</strong> le CSD. Il se détériore, il faut le désaccoupler.</li>
<li>Pression d'huile basse : désaccoupler aussi. Le réaccouplement se fait au sol, moteur arrêté.</li></ul>
<h2>Deux alternateurs en parallèle : kW et kVAR</h2>
<div class="formula">S = U · I (kVA) &nbsp; P = S · cos φ (kW) &nbsp; Q = S · sin φ (kVAR)</div>
<ul><li>Conditions de couplage : même tension, même fréquence, même phase, même ordre des phases.</li>
<li>La puissance <strong>active</strong> (kW) vient du couple mécanique : on l'équilibre par le <strong>CSD</strong>.</li>
<li>La puissance <strong>réactive</strong> (kVAR) dépend du flux : on l'équilibre par l'<strong>excitation</strong>.</li></ul>`,
    `<h2>The brushless alternator</h2>
<p>Three machines turn on the same shaft, with no rubbing contact:</p>
<ol><li>a <strong>permanent magnet generator</strong> (PMG) gives a first alternating current as soon as the shaft turns: the system needs no outside source;</li>
<li>the regulator (GCU) rectifies and meters this current, then sends it to the <em>stationary</em> field of the <strong>exciter</strong>;</li>
<li>the exciter creates in the rotor a current that <strong>rotating diodes</strong> rectify: it magnetises the rotor of the <strong>main alternator</strong>, whose stator delivers three-phase power.</li></ol>
<p>So the regulator acts on a small stationary current to control a large power.</p>
<h2>Keeping a constant 400 Hz</h2>
${tw(["Solution", "Principle", "Cooling and monitoring"], [["CSD + alternator", "Hydromechanical drive: a variable swash-plate pump speeds up or slows down a hydraulic motor", "Air radiator; oil pressure, inlet and outlet temperatures"], ["IDG", "CSD and alternator in the same casing", "Oil/fuel heat exchanger; outlet temperature only"], ["VSCF", "The alternator turns at variable speed, an electronic converter makes the 400 Hz", "No CSD"], ["VFG", "Variable frequency distributed as it is", "The equipment accepts it"]])}
<h2>Diagnosing a CSD from its temperatures</h2>
<ul><li>Inlet and outlet both hot: overload first (shed loads), poor cooling if it persists.</li>
<li>Inlet normal, outlet hot: the heat is produced <strong>inside</strong> the CSD. It is deteriorating and must be disconnected.</li>
<li>Low oil pressure: disconnect as well. Reconnection is done on the ground, engine stopped.</li></ul>
<h2>Two alternators in parallel: kW and kVAR</h2>
<div class="formula">S = U · I (kVA) &nbsp; P = S · cos φ (kW) &nbsp; Q = S · sin φ (kVAR)</div>
<ul><li>Paralleling conditions: same voltage, same frequency, same phase, same phase sequence.</li>
<li><strong>Real</strong> power (kW) comes from mechanical torque: it is balanced through the <strong>CSD</strong>.</li>
<li><strong>Reactive</strong> power (kVAR) depends on the flux: it is balanced through <strong>excitation</strong>.</li></ul>`],
    exam: [["Partage de charge : actif ↔ couple (CSD) ; réactif ↔ excitation.", "Load sharing: real ↔ torque (CSD); reactive ↔ excitation."], ["Dans f = p · n / 60, p est le nombre de <strong>paires</strong> de pôles.", "In f = p · n / 60, p is the number of <strong>pairs</strong> of poles."], ["Surtension ou défaut différentiel : excitation et contacteur de ligne s'ouvrent. Sous-vitesse : seul le contacteur de ligne s'ouvre.", "Overvoltage or differential fault: excitation and line contactor open. Underspeed: only the line contactor opens."]],
    quiz: [["Température d'huile du CSD normale à l'entrée, élevée à la sortie. Que faire ?", "Désaccoupler : l'échauffement vient de l'intérieur du CSD. Il ne pourra être réaccouplé qu'au sol.", "CSD oil temperature normal at the inlet, high at the outlet. What do you do?", "Disconnect it: the heat comes from inside the CSD. It can only be reconnected on the ground."], ["Un alternateur à 8 pôles doit fournir 400 Hz. À quelle vitesse tourne-t-il ?", "8 pôles = 4 paires : n = 60 × 400 / 4 = 6 000 tr/min.", "An alternator with 8 poles must supply 400 Hz. How fast does it turn?", "8 poles = 4 pairs: n = 60 × 400 / 4 = 6,000 rpm."]],
  },
  "agk/electricite/distribution": {
    ref: [["021v3", "87–110"], ["f-agk", "4–5"]],
    more: [`<h2>Les barres, de la plus protégée à la moins prioritaire</h2>
${tw(["Barre", "Alimentation", "Exemples d'utilisateurs"], [["Hot battery", "Directement par la batterie, sans coupure possible", "Percuteurs d'extincteurs"], ["Batterie", "Batterie, par un contacteur", "Réseau continu quand rien d'autre n'est disponible"], ["Secours (emergency)", "Reste alimentée après la perte de tous les alternateurs", "Équipements vitaux"], ["Essentielle", "Commutée automatiquement d'une source à l'autre", "Systèmes exigés par la certification"], ["Principale (main)", "Alternateur de son côté", "Utilisateurs normaux"], ["Délestable (shed)", "Coupée en premier", "Offices, prises"]])}
<h2>Réseau séparé ou réseau couplé</h2>
<ul><li><strong>Séparé</strong> : chaque alternateur a sa barre. Les contacteurs de couplage (BTB) sont <strong>ouverts</strong> ; ils se ferment après une panne.</li>
<li><strong>Couplé</strong> : les alternateurs débitent ensemble. Les BTB sont <strong>fermés</strong> ; ils s'ouvrent pour isoler l'alternateur en défaut.</li>
<li>L'APU et le groupe de parc ne sont jamais mis en parallèle avec une autre source : brancher l'un ouvre le contacteur de l'autre.</li></ul>
<p>Sur la prise de parc, une broche plus courte que les autres commande le contacteur : la puissance n'arrive qu'une fois toutes les broches enfoncées, sans arc.</p>
<h2>Protéger le câble</h2>
<ul><li><strong>Fusible</strong> : fond, à remplacer. <strong>Limiteur de courant</strong> : fusible lent de forte intensité, il tolère une surcharge brève (démarrage d'un moteur).</li>
<li><strong>Disjoncteur</strong> : réarmable ; de type <em>trip-free</em>, il ne peut pas être maintenu enclenché tant que le défaut existe.</li></ul>
<h2>La structure comme fil de retour</h2>
<ul><li>Circuit unipolaire : moins de câble, moins de masse, pannes plus faciles à localiser. Sur une cellule en composite, il faut ajouter un réseau métallique de retour.</li>
<li><strong>Métallisation</strong> (bonding) : tresses entre toutes les pièces. Potentiel unique, chemin pour la foudre, charges statiques conduites vers les déperditeurs, moins de parasites radio.</li></ul>`,
    `<h2>Busbars, from the best protected to the lowest priority</h2>
${tw(["Busbar", "Supply", "Typical users"], [["Hot battery", "Straight from the battery, cannot be disconnected", "Fire extinguisher squibs"], ["Battery", "Battery, through a contactor", "DC network when nothing else is available"], ["Emergency", "Stays live after the loss of all generators", "Vital equipment"], ["Essential", "Switched automatically from one source to another", "Systems required by certification"], ["Main", "Generator on its own side", "Normal users"], ["Shed", "Cut off first", "Galleys, sockets"]])}
<h2>Split or parallel network</h2>
<ul><li><strong>Split</strong>: each generator has its own bus. The bus tie breakers (BTB) are <strong>open</strong>; they close after a failure.</li>
<li><strong>Parallel</strong>: the generators supply together. The BTBs are <strong>closed</strong>; they open to isolate the faulty generator.</li>
<li>The APU and ground power are never paralleled with another source: connecting one opens the contactor of the other.</li></ul>
<p>On the ground power receptacle, one pin shorter than the others controls the contactor: power only comes once every pin is fully home, without arcing.</p>
<h2>Protecting the cable</h2>
<ul><li><strong>Fuse</strong>: melts, must be replaced. <strong>Current limiter</strong>: a slow, high-rating fuse that tolerates a brief overload (motor start).</li>
<li><strong>Circuit breaker</strong>: resettable; a <em>trip-free</em> type cannot be held in while the fault exists.</li></ul>
<h2>The structure as the return wire</h2>
<ul><li>Single-pole circuit: less cable, less mass, faults easier to locate. A composite airframe needs an added metal return network.</li>
<li><strong>Bonding</strong>: braids between all the parts. Single potential, a path for lightning, static charge led to the discharge wicks, less radio interference.</li></ul>`],
    exam: [["Réseau séparé : BTB ouverts en normal. Réseau couplé : BTB fermés en normal.", "Split network: BTBs normally open. Parallel network: BTBs normally closed."], ["Fusibles et disjoncteurs sont calibrés en ampères et protègent d'abord le câblage.", "Fuses and circuit breakers are rated in amperes and primarily protect the wiring."]],
    quiz: [["Quelle barre reste alimentée quand l'interrupteur batterie est coupé ?", "La hot battery bus, reliée directement à la batterie.", "Which bus stays live when the battery switch is off?", "The hot battery bus, connected directly to the battery."]],
  },
  "agk/electricite/secours": {
    ref: [["021v3", "52–57, 91–94"], ["f-agk", "5"]],
    more: [`<h2>Trois familles de batteries</h2>
${tw(["", "Plomb", "Nickel-cadmium", "Lithium-ion"], [["Tension d'un élément", "2 V (2,2 V en fin de charge)", "1,2 V", "3,7 V (4,2 V chargé)"], ["Éléments pour ≈ 24 V", "12", "≈ 20", "≈ 7"], ["Électrolyte", "Acide sulfurique ; sa densité baisse à la décharge", "Potasse ; densité constante", "Sel de lithium dans un solvant organique"], ["Tension en décharge", "Baisse progressive", "Presque constante puis chute brutale", "Presque constante puis chute brutale"], ["Connaître l'état de charge", "Densité ou tension en charge", "Ni densité ni tension : contrôle de capacité en atelier", "Électronique de gestion"], ["Point faible", "Gèle si elle est déchargée ; dégage de l'hydrogène", "Emballement thermique", "Emballement thermique, feu difficile à éteindre"]])}
<h2>L'emballement thermique</h2>
<p>La résistance interne d'une batterie Ni-Cd est très faible et <strong>diminue quand la température monte</strong>. En charge, le courant augmente, l'échauffement aussi, et le phénomène s'entretient. Signes : température de batterie et courant de charge qui montent ensemble. Action : couper la charge en isolant la batterie.</p>
<p>Sur une batterie au lithium, la réaction produit sa propre chaleur : le halon éteint les flammes mais elles repartent. Il faut <strong>refroidir</strong>, avec de l'eau pour un appareil portable en cabine.</p>
<h2>Vérifier avant le vol</h2>
<ul><li>Lire la tension à vide, puis la tension <strong>en débit</strong> : c'est l'écart qui renseigne sur l'état de la batterie.</li>
<li>Capacité C en Ah ; charge de référence : C/10 pendant 10 h.</li>
<li>Le manuel retient une capacité suffisante pour alimenter le secours pendant 30 min au moins.</li></ul>`,
    `<h2>Three battery families</h2>
${tw(["", "Lead-acid", "Nickel-cadmium", "Lithium-ion"], [["Cell voltage", "2 V (2.2 V at end of charge)", "1.2 V", "3.7 V (4.2 V charged)"], ["Cells for ≈ 24 V", "12", "≈ 20", "≈ 7"], ["Electrolyte", "Sulphuric acid; its density falls on discharge", "Potassium hydroxide; constant density", "Lithium salt in an organic solvent"], ["Voltage on discharge", "Falls gradually", "Almost constant, then drops sharply", "Almost constant, then drops sharply"], ["Finding the state of charge", "Density, or voltage on load", "Neither density nor voltage: capacity check in the workshop", "Management electronics"], ["Weak point", "Freezes when discharged; gives off hydrogen", "Thermal runaway", "Thermal runaway, a fire that is hard to put out"]])}
<h2>Thermal runaway</h2>
<p>The internal resistance of a Ni-Cd battery is very low and <strong>falls as temperature rises</strong>. While charging, current increases, heating increases too, and the process feeds itself. Signs: battery temperature and charging current rising together. Action: stop the charge by isolating the battery.</p>
<p>In a lithium battery the reaction makes its own heat: halon puts out the flames but they start again. It must be <strong>cooled</strong>, with water for a portable device in the cabin.</p>
<h2>Checking before flight</h2>
<ul><li>Read the voltage off load, then the voltage <strong>on load</strong>: the gap between them tells you the condition of the battery.</li>
<li>Capacity C in Ah; reference charge: C/10 for 10 h.</li>
<li>The manual uses a capacity large enough to feed the emergency network for at least 30 min.</li></ul>`],
    exam: [["Ni-Cd : tension stable, donc le voltmètre n'indique pas l'état de charge.", "Ni-Cd: stable voltage, so the voltmeter does not show the state of charge."], ["Feu de batterie au lithium : halon pour les flammes, puis eau pour refroidir.", "Lithium battery fire: halon for the flames, then water to cool."]],
    quiz: [["Pourquoi une batterie Ni-Cd peut-elle s'emballer en charge ?", "Sa résistance interne baisse quand elle chauffe : le courant de charge augmente et l'échauffe encore plus.", "Why can a Ni-Cd battery run away while charging?", "Its internal resistance falls as it heats up: the charging current rises and heats it even more."]],
  },
  "agk/moteurs/turbofan": {
    ref: [["021v2", "99–125, 147–166, 184–234"], ["f-agk", "6"]],
    more: [`<h2>Poussée brute, traînée de captation, poussée nette</h2>
<div class="formula">F<sub>nette</sub> = Q<sub>air</sub> · (V<sub>éjection</sub> − V<sub>avion</sub>) + Q<sub>carburant</sub> · V<sub>éjection</sub></div>
<ul><li>La poussée <strong>brute</strong> est Q · V<sub>éjection</sub> ; la <strong>traînée de captation</strong> est Q · V<sub>avion</sub>. À l'arrêt, les deux poussées sont égales.</li>
<li>Exemple : 100 kg/s éjectés à 550 m/s donnent 55 kN à l'arrêt et 50 kN à 50 m/s (100 kt), hors débit de carburant.</li>
<li><strong>Consommation spécifique</strong> : débit horaire de carburant divisé par la poussée nette (kg/h par daN).</li>
<li>Rendement global = rendement thermique × rendement propulsif. Ordres de grandeur du manuel pour le rendement propulsif : 0,45 en simple flux, 0,70 pour les premiers double flux.</li></ul>
<h2>Ce que devient l'air</h2>
${tw(["", "Pression statique", "Température", "Vitesse axiale"], [["Entrée d'air (croisière)", "↑", "↑", "↓"], ["Compresseur", "↑↑", "↑", "≈ constante"], ["Chambre de combustion", "≈ constante, légère perte", "↑↑", "↑"], ["Turbine", "↓↓", "↓", "≈ constante"], ["Tuyère convergente", "↓", "↓", "↑"]])}
<ul><li>Compresseur axial : un étage ne multiplie la pression que par 1,1 à 1,5. Les étages se multiplient entre eux : dix étages à 1,2 donnent 1,2<sup>10</sup> ≈ 6,2.</li>
<li>La veine se <strong>resserre</strong> dans le compresseur (l'air devient plus dense) et s'<strong>élargit</strong> dans la turbine, pour garder la vitesse axiale constante.</li></ul>
<h2>La chambre : brûler puis diluer</h2>
<ul><li>Dosage idéal dans la zone de combustion : <strong>1/15</strong>. La flamme atteint 2 000 °C environ.</li>
<li>Quatre fois plus d'air passe autour du tube à flamme : il forme un film protecteur, puis dilue les gaz pour que la turbine reçoive 1 200 à 1 500 °C.</li>
<li>Au ralenti, le régime minimal augmente avec l'altitude pour conserver assez de pression et de température dans la chambre.</li></ul>
<h2>Turbine à action, turbine à réaction</h2>
${tw(["", "Action", "Réaction"], [["Degré de réaction", "0", "≈ 0,5"], ["Où les gaz se détendent", "Entièrement dans le stator", "Dans le stator et dans le rotor"], ["Canal entre les aubes du rotor", "Section constante", "Convergent"], ["Aubes réelles", "Au pied", "Au sommet"]])}
<p>Une aube réelle est vrillée : action au pied, réaction au bout, pour égaliser l'effort et le débit sur toute la hauteur.</p>
<h2>Tuyère amorcée</h2>
<p>Dans un convergent, la vitesse ne peut pas dépasser Mach 1 au col. La tuyère est <strong>amorcée</strong> (saturée) dès que la pression totale vaut environ 1,9 fois la pression ambiante ; au-delà, le surplus de pression en sortie ajoute une poussée de pression.</p>`,
    `<h2>Gross thrust, momentum drag, net thrust</h2>
<div class="formula">F<sub>net</sub> = Q<sub>air</sub> · (V<sub>jet</sub> − V<sub>aircraft</sub>) + Q<sub>fuel</sub> · V<sub>jet</sub></div>
<ul><li><strong>Gross</strong> thrust is Q · V<sub>jet</sub>; <strong>intake momentum drag</strong> is Q · V<sub>aircraft</sub>. At rest, the two thrusts are equal.</li>
<li>Example: 100 kg/s leaving at 550 m/s give 55 kN at rest and 50 kN at 50 m/s (100 kt), ignoring fuel flow.</li>
<li><strong>Specific fuel consumption</strong>: hourly fuel flow divided by net thrust (kg/h per daN).</li>
<li>Overall efficiency = thermal efficiency × propulsive efficiency. Orders of magnitude in the manual for propulsive efficiency: 0.45 for a pure jet, 0.70 for the first turbofans.</li></ul>
<h2>What happens to the air</h2>
${tw(["", "Static pressure", "Temperature", "Axial velocity"], [["Intake (cruise)", "↑", "↑", "↓"], ["Compressor", "↑↑", "↑", "≈ constant"], ["Combustion chamber", "≈ constant, slight loss", "↑↑", "↑"], ["Turbine", "↓↓", "↓", "≈ constant"], ["Convergent nozzle", "↓", "↓", "↑"]])}
<ul><li>Axial compressor: one stage only multiplies pressure by 1.1 to 1.5. Stages multiply together: ten stages at 1.2 give 1.2<sup>10</sup> ≈ 6.2.</li>
<li>The passage <strong>narrows</strong> through the compressor (air gets denser) and <strong>widens</strong> through the turbine, to keep axial velocity constant.</li></ul>
<h2>The chamber: burn, then dilute</h2>
<ul><li>Ideal ratio in the combustion zone: <strong>1/15</strong>. The flame reaches about 2,000 °C.</li>
<li>Four times as much air flows around the flame tube: it forms a protective film, then dilutes the gas so that the turbine receives 1,200 to 1,500 °C.</li>
<li>Minimum idle speed increases with altitude, to keep enough pressure and temperature in the chamber.</li></ul>
<h2>Impulse turbine, reaction turbine</h2>
${tw(["", "Impulse", "Reaction"], [["Degree of reaction", "0", "≈ 0.5"], ["Where the gas expands", "Entirely in the stator", "In the stator and in the rotor"], ["Passage between rotor blades", "Constant area", "Convergent"], ["Real blades", "At the root", "At the tip"]])}
<p>A real blade is twisted: impulse at the root, reaction at the tip, to even out load and flow over its height.</p>
<h2>Choked nozzle</h2>
<p>In a convergent duct, velocity cannot exceed Mach 1 at the throat. The nozzle is <strong>choked</strong> as soon as total pressure is about 1.9 times ambient pressure; beyond that, the excess exit pressure adds pressure thrust.</p>`],
    exam: [["Pression maximale : à la sortie du compresseur HP. Température maximale : dans la chambre.", "Highest pressure: at HP compressor exit. Highest temperature: in the combustion chamber."], ["Compresseur : veine convergente. Turbine : veine divergente.", "Compressor: convergent annulus. Turbine: divergent annulus."]],
    quiz: [["Pourquoi la poussée nette diminue-t-elle quand l'avion accélère sur la piste ?", "La traînée de captation Q · V augmente avec la vitesse, alors que la poussée brute change peu.", "Why does net thrust fall as the aircraft accelerates along the runway?", "Intake momentum drag Q · V grows with speed while gross thrust changes little."], ["Où se détendent les gaz dans une turbine à action ?", "Uniquement dans le stator : la pression statique ne varie pas dans le rotor.", "Where does the gas expand in an impulse turbine?", "Only in the stator: static pressure does not change across the rotor."]],
  },
  "agk/moteurs/fadec": {
    ref: [["021v2", "166–183, 223–224, 259–269, 328–335, 363–368"]],
    more: [`<h2>Décrochage tournant et pompage</h2>
<ul><li>L'incidence d'une ailette dépend de deux vitesses : la vitesse <strong>axiale</strong> de l'air et la vitesse de <strong>rotation</strong>. Si l'air ralentit alors que le rotor garde son régime, l'incidence augmente et l'ailette décroche.</li>
<li><strong>Décrochage tournant</strong> : quelques poches décrochées tournent à environ la moitié du régime. Vibrations, EGT en hausse, régime qui répond mal.</li>
<li><strong>Pompage</strong> : tout le compresseur décroche, l'écoulement s'inverse. Détonations, flammes en entrée ou en sortie, fluctuation de N1 et N2, EGT en forte hausse.</li></ul>
<h2>Pourquoi les bas régimes sont critiques</h2>
<p>La veine est dessinée pour la croisière. À bas régime, l'air est peu comprimé : il va trop lentement à l'avant (ailettes en forte incidence) et trop vite à l'arrière (incidence négative, blocage).</p>
${tw(["Remède", "Bas régime", "Régime élevé"], [["Vannes de décharge (VBV)", "Ouvertes : l'avant avale plus d'air", "Fermées"], ["Aubes de stator à calage variable (VSV, IGV)", "Fermées : elles redressent l'air vers le sens de rotation", "Ouvertes"], ["Deux ou trois corps", "Chaque corps trouve son régime", "Chaque corps trouve son régime"]])}
<h2>Causes et réaction de l'équipage</h2>
<ul><li>Accélération brutale, entrée d'air perturbée (vent de travers, forte incidence, givre), ingestion de gaz chauds (reverse à basse vitesse, sillage d'un autre avion), ailettes érodées.</li>
<li>Réduire la manette <strong>doucement</strong>, surveiller l'EGT, ouvrir des prélèvements d'air (antigivrage), puis réaccélérer lentement.</li></ul>
<h2>EPR ou N1 pour régler la poussée</h2>
<ul><li><strong>EPR</strong> (pression de sortie turbine / pression d'entrée) : proportionnel à la poussée et insensible au vieillissement, mais faux si une sonde givre.</li>
<li><strong>N1</strong> : toujours disponible et stable, mais non linéaire. Près de la poussée maximale, 1 % de N1 change beaucoup la poussée.</li></ul>
<h2>Poussée plate, détarée, réduite</h2>
${tw(["", "Détarée (derate)", "Réduite (flex, température fictive)"], [["Principe", "Autre poussée maximale certifiée, plus faible", "Poussée calculée pour une température supposée plus élevée"], ["Limite", "Celle du manuel de vol, avec ses propres VMC", "Réduction de 25 % au plus"], ["Reprise de la pleine poussée", "Selon la procédure du type", "Toujours possible"], ["Piste contaminée", "Possible", "Interdite"]])}`,
    `<h2>Rotating stall and surge</h2>
<ul><li>The angle of attack of a compressor blade depends on two velocities: the <strong>axial</strong> velocity of the air and the <strong>rotational</strong> speed. If the air slows down while the rotor keeps its speed, the angle increases and the blade stalls.</li>
<li><strong>Rotating stall</strong>: a few stalled cells turn at about half the rotor speed. Vibration, rising EGT, sluggish response.</li>
<li><strong>Surge</strong>: the whole compressor stalls and the flow reverses. Bangs, flames from the inlet or the exhaust, N1 and N2 fluctuating, EGT rising fast.</li></ul>
<h2>Why low rpm is critical</h2>
<p>The annulus is designed for cruise. At low rpm the air is hardly compressed: it moves too slowly at the front (blades at high incidence) and too fast at the rear (negative incidence, choking).</p>
${tw(["Remedy", "Low rpm", "High rpm"], [["Bleed valves (VBV)", "Open: the front takes in more air", "Closed"], ["Variable stator vanes (VSV, IGV)", "Closed: they turn the air towards the direction of rotation", "Open"], ["Two or three spools", "Each spool finds its own speed", "Each spool finds its own speed"]])}
<h2>Causes and crew action</h2>
<ul><li>Sudden acceleration, disturbed intake flow (crosswind, high angle of attack, ice), hot gas ingestion (reverse at low speed, wake of another aircraft), eroded blades.</li>
<li>Reduce the lever <strong>gently</strong>, watch EGT, open air bleeds (anti-ice), then accelerate slowly.</li></ul>
<h2>EPR or N1 to set thrust</h2>
<ul><li><strong>EPR</strong> (turbine exit pressure / intake pressure): proportional to thrust and insensitive to ageing, but wrong if a probe ices up.</li>
<li><strong>N1</strong>: always available and steady, but not linear. Near maximum thrust, 1 % N1 changes thrust a lot.</li></ul>
<h2>Flat-rated, derated, reduced thrust</h2>
${tw(["", "Derated", "Reduced (flex, assumed temperature)"], [["Principle", "Another certified, lower maximum thrust", "Thrust computed for a higher assumed temperature"], ["Limit", "That of the flight manual, with its own VMC", "25 % reduction at most"], ["Going back to full thrust", "According to the type procedure", "Always possible"], ["Contaminated runway", "Allowed", "Not allowed"]])}`],
    exam: [["Bas régime : vannes de décharge ouvertes, stators fermés.", "Low rpm: bleed valves open, stators closed."], ["EPR sonde d'entrée givrée : EPR indiqué trop élevé, poussée réelle trop faible.", "EPR with an iced intake probe: indicated EPR too high, actual thrust too low."]],
    quiz: [["La vitesse axiale baisse, le régime reste constant. Que devient l'incidence des ailettes ?", "Elle augmente : l'ailette se rapproche du décrochage.", "Axial velocity falls, rpm stays constant. What happens to blade angle of attack?", "It increases: the blade gets closer to the stall."]],
  },
  "agk/moteurs/demarrage": {
    ref: [["021v2", "296–312, 345–352"]],
    more: [`<h2>Trois phases</h2>
${tw(["Phase", "Qui entraîne le corps HP", "Repères"], [["1. Entraînement", "Le démarreur seul", "N2 et pression d'huile montent ; carburant et allumage vers 20 % N2"], ["2. Accélération assistée", "Démarreur + turbine", "L'EGT doit monter dans les 20 à 30 s après l'ouverture du carburant"], ["3. Autonomie", "La turbine seule", "Vers 50 % N2 : démarreur et allumage coupés, puis ralenti stable"]])}
<h2>Ventiler le moteur</h2>
<ul><li><strong>Ventilation sèche</strong> (dry motoring) : démarreur seul, carburant et allumage coupés. Elle évacue le carburant imbrûlé ou refroidit la turbine.</li>
<li><strong>Ventilation humide</strong> (wet motoring) : carburant ouvert, allumage isolé. Opération de maintenance, toujours suivie d'une ventilation sèche.</li>
<li>Le démarreur ne se réengage qu'en dessous d'une vitesse limite, de l'ordre de 20 % N2.</li></ul>
<h2>Rallumage en vol</h2>
<ul><li>L'air relatif fait tourner le moteur (moulinet). Plus la vitesse est grande et l'altitude basse, plus le rallumage est facile.</li>
<li>L'<strong>enveloppe de rallumage</strong> du manuel sépare deux zones : moulinet seul à vitesse élevée, démarreur nécessaire à vitesse plus faible. Exemple du manuel : moulinet au-dessus de 250 kt et au-dessous du FL300.</li>
<li>Les <strong>deux</strong> allumeurs sont utilisés. On vérifie d'abord que les corps tournent librement : un corps bloqué interdit la tentative.</li></ul>`,
    `<h2>Three phases</h2>
${tw(["Phase", "What drives the HP spool", "Markers"], [["1. Cranking", "The starter alone", "N2 and oil pressure rise; fuel and ignition at about 20 % N2"], ["2. Assisted acceleration", "Starter + turbine", "EGT must rise within 20 to 30 s of fuel on"], ["3. Self-sustaining", "The turbine alone", "At about 50 % N2: starter and ignition off, then steady idle"]])}
<h2>Motoring the engine</h2>
<ul><li><strong>Dry motoring</strong>: starter alone, fuel and ignition off. It clears unburnt fuel or cools the turbine.</li>
<li><strong>Wet motoring</strong>: fuel on, ignition isolated. A maintenance operation, always followed by dry motoring.</li>
<li>The starter is only re-engaged below a limiting speed, around 20 % N2.</li></ul>
<h2>In-flight relight</h2>
<ul><li>The airflow turns the engine (windmilling). The higher the speed and the lower the altitude, the easier the relight.</li>
<li>The <strong>relight envelope</strong> in the manual separates two areas: windmilling alone at high speed, starter needed at lower speed. Example in the manual: windmilling above 250 kt and below FL300.</li>
<li><strong>Both</strong> igniters are used. First check that the spools turn freely: a seized spool rules out the attempt.</li></ul>`],
    quiz: [["Pourquoi descendre avant de tenter un rallumage ?", "L'air est plus dense et plus chaud : la combustion s'établit mieux et le moulinet tourne plus vite à vitesse donnée.", "Why descend before attempting a relight?", "The air is denser and warmer: combustion establishes more easily and the engine windmills better."]],
  },
  "agk/incendie/detection": {
    ref: [["021v3", "130–134, 143–150"], ["f-agk", "7"]],
    more: [`<h2>Détecteurs de fumée</h2>
${tw(["Type", "Principe", "Quand la fumée arrive"], [["Optique, lumière directe", "Une cellule éclairée en permanence", "La lumière reçue diminue"], ["Optique, labyrinthe", "La cellule est à l'ombre", "Les particules lui renvoient de la lumière"], ["Ionisation", "Un élément radioactif rend l'air conducteur ; une chambre de référence sert de comparaison", "Le courant change dans la chambre exposée"]])}
<p>Deux détecteurs surveillent chaque zone et l'alarme demande l'accord des deux. L'alarme coupe aussi la ventilation de la zone : pas d'oxygène neuf, pas de fumée vers la cabine.</p>
<h2>Détecteurs ponctuels : le bilame</h2>
<ul><li>Deux métaux de dilatations différentes, collés : la lame se courbe en chauffant et actionne un contact.</li>
<li>Montés <strong>en parallèle</strong>, contacts ouverts au repos, ou <strong>en série</strong>, contacts fermés au repos. Un retard évite les alarmes dues aux vibrations.</li>
<li>Ils signalent une surchauffe locale plus qu'un feu : l'élément doit se trouver juste au bon endroit.</li></ul>
<h2>Pannes d'une boucle électrique</h2>
<ul><li><strong>Isolement</strong> : boucle écrasée ou humide. La résistance baisse, comme en cas de chaleur : risque de fausse alarme.</li>
<li><strong>Continuité</strong> : boucle coupée. Alimentée par ses deux bouts, elle détecte encore, mais le test échoue.</li></ul>
<h2>Boucle à gaz : trois états</h2>
<ul><li>Au repos, l'hélium maintient fermé un contact d'<strong>intégrité</strong>. S'il fuit, ce contact s'ouvre : panne signalée.</li>
<li>Surchauffe étendue : l'hélium se dilate. Feu très localisé : l'âme libère de l'hydrogène. Dans les deux cas la pression ferme le contact d'<strong>alarme</strong>.</li>
<li>Quand la zone refroidit, l'âme réabsorbe le gaz et l'alarme cesse.</li></ul>`,
    `<h2>Smoke detectors</h2>
${tw(["Type", "Principle", "When smoke arrives"], [["Optical, direct light", "A cell lit all the time", "The light received decreases"], ["Optical, labyrinth", "The cell is in the dark", "Particles reflect light onto it"], ["Ionisation", "A radioactive element makes the air conductive; a reference chamber is used for comparison", "The current changes in the exposed chamber"]])}
<p>Two detectors watch each zone and the warning needs both to agree. The warning also shuts off the zone's ventilation: no fresh oxygen, no smoke towards the cabin.</p>
<h2>Spot detectors: the bimetal</h2>
<ul><li>Two metals with different expansion bonded together: the strip bends as it heats and works a contact.</li>
<li>Wired <strong>in parallel</strong>, contacts open at rest, or <strong>in series</strong>, contacts closed at rest. A delay prevents warnings caused by vibration.</li>
<li>They show a local overheat more than a fire: the element must be in exactly the right place.</li></ul>
<h2>Faults of an electrical loop</h2>
<ul><li><strong>Insulation</strong>: loop crushed or damp. Resistance falls, as it does with heat: risk of a false warning.</li>
<li><strong>Continuity</strong>: loop cut. Fed from both ends, it still detects, but the test fails.</li></ul>
<h2>Gas loop: three states</h2>
<ul><li>At rest, helium keeps an <strong>integrity</strong> contact closed. If it leaks, this contact opens: fault shown.</li>
<li>Widespread overheat: the helium expands. Very local fire: the core releases hydrogen. In both cases pressure closes the <strong>alarm</strong> contact.</li>
<li>When the zone cools, the core absorbs the gas again and the warning stops.</li></ul>`],
    exam: [["Boucle résistive : coefficient de température <strong>négatif</strong>, la résistance baisse quand il fait chaud.", "Resistive loop: <strong>negative</strong> temperature coefficient, resistance falls when it gets hot."]],
    quiz: [["Le gaz d'une boucle pneumatique s'échappe. Qu'indique le système ?", "Une panne de boucle, et non un feu : le contact d'intégrité s'ouvre.", "The gas in a pneumatic loop leaks out. What does the system show?", "A loop fault, not a fire: the integrity contact opens."]],
  },
  "agk/incendie/extinction": {
    ref: [["021v3", "135–142, 150–151"], ["f-agk", "7"]],
    more: [`<h2>La bouteille et son percuteur</h2>
<ul><li>Une cartouche pyrotechnique rompt l'opercule. Elle possède <strong>deux filaments</strong> alimentés par deux sources différentes.</li>
<li>Le voyant DISCH vient d'un capteur de <strong>basse pression</strong> : il s'allume après un tir, mais aussi après une fuite.</li>
<li>Chaque moteur doit pouvoir recevoir <strong>deux décharges</strong> (CS 25.1195). Deux montages : deux bouteilles par moteur, ou une bouteille par moteur avec deux têtes et un tuyau vers l'autre moteur. Une seule décharge est exigée pour l'APU et les soutes.</li></ul>
<h2>Toilettes</h2>
<ul><li>Détecteur de fumée avec alarme au poste ou chez l'équipage de cabine.</li>
<li>Extincteur automatique au-dessus de la corbeille : un bouchon fond vers 70 à 80 °C et libère l'agent, sans aucune alimentation électrique. Une pastille thermosensible montre qu'il a fait chaud.</li></ul>`,
    `<h2>The bottle and its squib</h2>
<ul><li>A pyrotechnic cartridge breaks the seal. It has <strong>two filaments</strong> fed from two different sources.</li>
<li>The DISCH light comes from a <strong>low-pressure</strong> sensor: it lights after a discharge, but also after a leak.</li>
<li>Each engine must be able to receive <strong>two discharges</strong> (CS 25.1195). Two layouts: two bottles per engine, or one bottle per engine with two heads and a pipe to the other engine. Only one discharge is required for the APU and the holds.</li></ul>
<h2>Lavatories</h2>
<ul><li>Smoke detector with a warning on the flight deck or to the cabin crew.</li>
<li>Automatic extinguisher above the waste bin: a plug melts at about 70 to 80 °C and releases the agent, with no electrical supply. A heat-sensitive patch shows that it has been hot.</li></ul>`],
    exam: [["Moteur : deux décharges possibles. APU et soutes : une.", "Engine: two discharges available. APU and holds: one."]],
    quiz: [["DISCH allumé au cockpit alors que personne n'a percuté. Deux explications ?", "Une fuite, ou une vidange par surpression thermique : le disque rouge extérieur permet de trancher.", "DISCH lit on the flight deck although nobody fired the bottle. Two explanations?", "A leak, or a thermal overpressure discharge: the external red disc tells which."]],
  },
  "agk/secours/oxygene": {
    ref: [["021v3", "157–172"], ["f-agk", "8"]],
    more: [`<h2>Le circuit de l'équipage</h2>
<ul><li>Bouteille à <strong>1 850 psi</strong> à 21 °C, détendeur vers 50 à 75 psi, robinet électrique commandé depuis le poste, soupapes de surpression en amont et en aval. Un disque extérieur éjecté montre que la bouteille s'est vidée.</li>
<li>Masque-régulateur <strong>à la demande</strong> : l'oxygène ne coule qu'à l'inspiration.</li></ul>
${tw(["Position", "Ce que respire le pilote", "Usage"], [["N", "Air de la cabine + oxygène ; la part d'oxygène augmente avec l'altitude cabine", "Autonomie maximale, sans fumée"], ["100 %", "Oxygène pur, à la demande", "Position de rangement, fumée"], ["EMERGENCY", "Oxygène pur en légère surpression, en continu", "Altitude cabine très élevée (au-dessus du FL400), chasser la fumée du masque"]])}
<h2>Essai avant le vol</h2>
<ol><li>Appuyer sur le test : l'indicateur de débit clignote une fois, puis redevient noir. Pas de fuite.</li>
<li>Presser aussi la poignée rouge : le harnais se gonfle, l'indicateur redevient noir.</li>
<li>Presser la surpression : le débit reste visible et s'entend au haut-parleur, ce qui vérifie aussi le micro.</li>
<li>Remettre sur 100 %.</li></ol>
<h2>Les masques des passagers</h2>
<ul><li>Débit <strong>continu</strong> : un sac économiseur garde l'oxygène pendant l'expiration.</li>
<li>L'oxygène est mélangé à l'air de la cabine : ce masque protège de l'altitude, <strong>pas de la fumée</strong>.</li>
<li>Générateur chimique : du chlorate de sodium mêlé de fer, allumé en tirant le masque. Réaction très chaude, impossible à arrêter.</li>
<li>Au-dessus de 25 000 ft, il faut au moins 10 % de masques de plus que de sièges.</li></ul>
<h2>Équipements portables</h2>
<p>La cagoule (PBE) fournit de l'oxygène en circuit fermé pendant 15 min environ à celui qui combat le feu. Les bouteilles portables donnent 2 ou 4 L/min pour les premiers soins.</p>`,
    `<h2>The crew system</h2>
<ul><li>Bottle at <strong>1,850 psi</strong> at 21 °C, regulator down to 50 to 75 psi, electric valve controlled from the flight deck, relief valves upstream and downstream. An external disc blown out shows that the bottle has emptied.</li>
<li><strong>Demand</strong> mask-regulator: oxygen only flows when you breathe in.</li></ul>
${tw(["Position", "What the pilot breathes", "Use"], [["N", "Cabin air + oxygen; the share of oxygen grows with cabin altitude", "Longest endurance, no smoke"], ["100 %", "Pure oxygen, on demand", "Stowed position, smoke"], ["EMERGENCY", "Pure oxygen at slight overpressure, continuous", "Very high cabin altitude (above FL400), clearing smoke from the mask"]])}
<h2>Preflight test</h2>
<ol><li>Press the test button: the flow indicator blinks once, then turns black. No leak.</li>
<li>Also squeeze the red grip: the harness inflates, the indicator turns black again.</li>
<li>Press the overpressure knob: the flow stays visible and is heard on the loudspeaker, which also checks the microphone.</li>
<li>Set it back to 100 %.</li></ol>
<h2>Passenger masks</h2>
<ul><li><strong>Continuous</strong> flow: an economiser bag keeps the oxygen while you breathe out.</li>
<li>The oxygen is mixed with cabin air: this mask protects against altitude, <strong>not against smoke</strong>.</li>
<li>Chemical generator: sodium chlorate mixed with iron, ignited by pulling the mask. Very hot reaction that cannot be stopped.</li>
<li>Above 25,000 ft there must be at least 10 % more masks than seats.</li></ul>
<h2>Portable equipment</h2>
<p>The hood (PBE) supplies oxygen in a closed circuit for about 15 min to the person fighting the fire. Portable bottles give 2 or 4 L/min for first aid.</p>`],
    exam: [["Équipage : régulateur à la demande. Passagers : débit continu.", "Crew: demand regulator. Passengers: continuous flow."]],
    quiz: [["Fumée en cabine sans dépressurisation : fait-on tomber les masques passagers ?", "Non : ils mélangent l'oxygène à l'air de la cabine, donc à la fumée, et l'oxygène peut alimenter le feu.", "Smoke in the cabin, no depressurisation: do you drop the passenger masks?", "No: they mix oxygen with cabin air, hence with the smoke, and oxygen can feed the fire."]],
  },
  "agk/moteurs/inverseurs": {
    ref: [["021v2", "312–324"]],
    quiz: [["Pourquoi l'inverseur ne rend-il jamais toute la poussée de décollage ?", "Les gaz sont déviés en biais, à 45° environ, et non droit vers l'avant. Le manuel retient au mieux 70 % sur un simple flux.", "Why does a reverser never give back the full take-off thrust?", "The gas is turned at an angle, about 45°, not straight forward. The manual quotes 70 % at best on a pure jet."]],
  },
  "agk/moteurs/huile": { ref: [["021v2", "270–288, 337, 343–344"]] },
  "agk/apu/apu": {
    ref: [["021v2", "371–379"], ["f-agk", "7"]],
    exam: [["L'APU tourne à vitesse <strong>constante</strong> : quand la charge augmente, c'est l'EGT qui monte.", "The APU runs at <strong>constant</strong> speed: when the load increases, it is EGT that rises."]],
  },
  "agk/piston/cycle": { ref: [["021v2", "7–19"]] },
  "agk/piston/carburation": {
    ref: [["021v2", "20–39"], ["f-agk", "5"]],
    exam: [["Essai du réchauffage au sol : le régime baisse de 100 à 150 tr/min (hélice à calage fixe). Aucune baisse : le réchauffage ne fonctionne pas.", "Ground check of carburettor heat: rpm falls by 100 to 150 (fixed-pitch propeller). No drop: the heat is not working."]],
  },
  "agk/piston/refroidissement": {
    ref: [["021v2", "40–48"]],
    exam: [["Démarrage par temps froid : rester sous 1 200 tr/min tant que l'huile n'est pas chaude. Le thermostat la maintient ensuite vers 70 à 90 °C.", "Cold-weather start: stay below 1,200 rpm until the oil is warm. The thermostat then keeps it at about 70 to 90 °C."]],
  },
  "agk/piston/allumage": {
    ref: [["021v2", "49–56"], ["f-agk", "5"]],
    exam: [["Essai de coupure après la mise en route : passer un court instant sur OFF au ralenti. Le moteur doit commencer à s'arrêter.", "Cut-off test after start: select OFF for a brief moment at idle. The engine must start to die."]],
  },
  "agk/piston/melange": { ref: [["021v2", "57–60"], ["f-agk", "5–6"]] },
  "agk/piston/puissance": { ref: [["021v2", "80–93"]] },
  "agk/piston/helice": { ref: [["021v2", "61–79"]] },
  "agk/piston/turboprop": {
    ref: [["021v2", "126–135, 332, 352–362"]],
    more: [`<h2>Les butées de pas</h2>
${tw(["Butée", "Angle type", "Rôle"], [["Drapeau", "≈ 90°", "Traînée minimale, moteur arrêté"], ["Petit pas croisière", "≈ 30°", "Sur avion rapide, évite qu'un défaut de régulation provoque une survitesse"], ["Petit pas vol", "≈ 20°", "Limite en vol : au-dessous, l'hélice freinerait"], ["Petit pas sol", "≈ 0°", "Démarrage, roulage, freinage après le toucher"]])}
<ul><li>Oublier de déverrouiller la butée de vol au sol fait surchauffer une turbine liée : une alarme prévient à basse vitesse.</li>
<li>Pompe de mise en drapeau : électrique et alimentée par une réserve d'huile séparée, elle fonctionne même après une fuite.</li>
<li><strong>Mode hôtel</strong> : sur turbine libre, un frein bloque l'hélice pendant que le générateur de gaz remplace l'APU.</li></ul>`,
    `<h2>Pitch stops</h2>
${tw(["Stop", "Typical angle", "Purpose"], [["Feather", "≈ 90°", "Least drag, engine stopped"], ["Cruise fine pitch", "≈ 30°", "On fast aircraft, prevents an overspeed after a governor fault"], ["Flight fine pitch", "≈ 20°", "Limit in flight: below it the propeller would brake"], ["Ground fine pitch", "≈ 0°", "Start, taxi, braking after touchdown"]])}
<ul><li>Forgetting to release the flight stop on the ground overheats a fixed-shaft turbine: a warning sounds at low speed.</li>
<li>Feathering pump: electric and fed from a separate oil reserve, it works even after a leak.</li>
<li><strong>Hotel mode</strong>: on a free turbine, a brake holds the propeller while the gas generator replaces the APU.</li></ul>`],
  },
  "agk/commandes/fbw": {
    ref: [["021v1", "181–199, 216–222"], ["f-agk", "3"]],
    more: [`<h2>Commandes avant l'électrique</h2>
${tw(["Type", "Ce que ressent le pilote", "Compensation"], [["Mécanique directe", "Le moment aérodynamique réel", "Tab (volet compensateur)"], ["Servocommande réversible", "10 à 50 % de l'effort réel", "Tab"], ["Servocommande irréversible", "Rien : il faut un effort artificiel", "Déplacement du neutre du ressort, ou plan horizontal réglable"]])}
<ul><li>L'effort artificiel combine un ressort (proportionnel au braquage) et un vérin réglé par la pression dynamique (<strong>Q-feel</strong>) : le manche durcit quand la vitesse augmente.</li>
<li>Un tiroir de servocommande grippé bloquerait la gouverne : un dispositif met les deux chambres en communication et les autres servocommandes, alimentées par d'autres circuits, prennent le relais.</li>
<li>Régulateur de tension de câbles : l'aluminium de la cellule se dilate plus que l'acier des câbles.</li></ul>
<h2>Deux jeux de butées</h2>
<p>Les butées près du manche limitent les braquages en service normal. Celles près des gouvernes n'agissent qu'en cas de défaut de la chaîne de commande.</p>`,
    `<h2>Controls before fly-by-wire</h2>
${tw(["Type", "What the pilot feels", "Trim"], [["Direct mechanical", "The actual aerodynamic moment", "Trim tab"], ["Reversible power control", "10 to 50 % of the actual force", "Trim tab"], ["Irreversible power control", "Nothing: artificial feel is needed", "Shifting the neutral point of the spring, or a trimmable stabiliser"]])}
<ul><li>Artificial feel combines a spring (proportional to deflection) and an actuator scheduled by dynamic pressure (<strong>Q-feel</strong>): the control stiffens as speed increases.</li>
<li>A jammed control valve would lock the surface: a device connects the two chambers and the other actuators, fed by other circuits, take over.</li>
<li>Cable tension regulator: the aluminium airframe expands more than the steel cables.</li></ul>
<h2>Two sets of stops</h2>
<p>The stops near the control column limit deflection in normal use. Those near the surfaces only act if the control run has a fault.</p>`],
    exam: [["Effort artificiel : nécessaire seulement avec des servocommandes irréversibles.", "Artificial feel: only needed with irreversible power controls."]],
    quiz: [["Pourquoi un système Q-feel mesure-t-il la pression dynamique ?", "Pour reproduire l'effort qu'aurait la gouverne : plus la vitesse est grande, plus le manche doit être dur, ce qui évite de surcharger la structure.", "Why does a Q-feel system measure dynamic pressure?", "To reproduce the force the surface would give: the higher the speed, the stiffer the control must be, which prevents overloading the structure."]],
  },
  "agk/commandes/roulis": { ref: [["021v1", "196–197, 212–213"], ["f-agk", "3"]] },
  "agk/commandes/tangage": {
    ref: [["021v1", "183–185, 190–192"]],
    exam: [["La commande électrique de compensation a toujours <strong>deux</strong> interrupteurs : un seul contact collé ne peut pas provoquer d'emballement.", "The electric trim control always has <strong>two</strong> switches: one stuck contact cannot cause a runaway."]],
  },
  "agk/commandes/lacet": { ref: [["021v1", "192, 197–199"], ["f-agk", "3"]] },
  "agk/commandes/hypersustentateurs": { ref: [["021v1", "200–211"], ["f-agk", "3"]] },
  "agk/commandes/aerofreins": { ref: [["021v1", "211–215"], ["f-agk", "3"]] },
  "agk/structure/fuselage": { ref: [["021v1", "33–35, 57–80"], ["f-agk", "2"]] },
  "agk/structure/voilure": { ref: [["021v1", "36–49, 81–82"], ["f-agk", "2"]] },
  "agk/structure/empennages": { ref: [["021v1", "37–38, 49–51"]] },
  "agk/structure/portes": { ref: [["021v1", "68–75"]] },
  "agk/hydraulique/architecture": { ref: [["021v1", "97–104, 121–130"], ["f-agk", "2–3"]] },
  "agk/train/orientation": { ref: [["021v1", "151–155"], ["f-agk", "3"]] },
  "agk/carburant/alimentation": { ref: [["021v1", "294–298, 302–307"], ["f-agk", "4"]] },
  "agk/carburant/ravitaillement": { ref: [["021v1", "298–302"], ["f-agk", "4"]] },
  "agk/pneumatique/prelevement": {
    ref: [["021v1", "225–235"]],
    exam: [["Le prélèvement normal est l'étage intermédiaire ; l'étage HP ne sert qu'à bas régime. Un clapet anti-retour protège l'étage intermédiaire.", "The normal bleed is the intermediate stage; the HP stage is only used at low rpm. A non-return valve protects the intermediate stage."]],
  },
  "agk/pneumatique/conditionnement": {
    ref: [["021v1", "247–258"]],
    more: [`<h2>Qui refroidit, qui refroidit <em>beaucoup</em></h2>
<ul><li>Les <strong>échangeurs</strong> enlèvent le plus de degrés, mais ne peuvent pas descendre sous la température de l'air extérieur qui les traverse.</li>
<li>La <strong>turbine</strong> enlève moins de degrés, mais c'est elle qui fait passer l'air sous cette limite, parfois sous 0 °C.</li>
<li>Comprimer avant de détendre paraît inutile : c'est ce qui permet au second échangeur d'évacuer encore de la chaleur et à la turbine de détendre davantage.</li></ul>
<h2>L'eau et la glace</h2>
<ul><li>L'air humide qui se détend forme des gouttelettes. Un <strong>coalesceur</strong> les réunit, un séparateur les évacue.</li>
<li>Si la sortie de turbine approche 0 °C, une vanne ajoute de l'air chaud pour éviter le givrage du séparateur.</li></ul>`,
    `<h2>What cools, and what cools <em>a lot</em></h2>
<ul><li>The <strong>heat exchangers</strong> remove the most degrees, but cannot go below the temperature of the outside air passing through them.</li>
<li>The <strong>turbine</strong> removes fewer degrees, but it is what takes the air below that limit, sometimes below 0 °C.</li>
<li>Compressing before expanding seems pointless: it is what lets the second heat exchanger reject more heat and the turbine expand more.</li></ul>
<h2>Water and ice</h2>
<ul><li>Moist air forms droplets as it expands. A <strong>coalescer</strong> gathers them and a separator drains them.</li>
<li>If the turbine outlet gets close to 0 °C, a valve adds hot air to keep the separator from icing up.</li></ul>`],
  },
  "agk/pneumatique/pressurisation": {
    ref: [["021v1", "236–246"]],
    more: [`<h2>Trois grandeurs liées</h2>
<div class="formula">ΔP = p<sub>cabine</sub> − p<sub>extérieure</sub></div>
<p>Altitude de l'avion, altitude cabine et ΔP : deux fixent la troisième.</p>
<p><strong>Exemple.</strong> Après une panne, la structure est limitée à 5 psi et la cabine doit rester à 8 000 ft. Pression cabine : 10,9 psi. Pression extérieure minimale : 10,9 − 5 = 5,9 psi, soit 408 hPa. Altitude maximale : environ <strong>23 000 ft</strong>.</p>
<h2>Le profil d'un vol</h2>
<ul><li><strong>Décollage</strong> : légère prépressurisation, pour éviter un à-coup quand le nez se lève et que les vannes se trouvent soudain sous une autre pression.</li>
<li><strong>Montée</strong> : le débit sortant dépasse le débit entrant. <strong>Croisière</strong> : ils sont égaux. <strong>Descente</strong> : la sortie se referme.</li>
<li><strong>Atterrissage</strong> : la cabine arrive un peu sous l'altitude du terrain (environ 0,1 psi de surpression), puis les vannes s'ouvrent au sol.</li></ul>
<h2>Protections</h2>
<ul><li>Deux soupapes de surpression au moins, mécaniques et indépendantes des calculateurs.</li>
<li>Soupape de dépression : la structure supporte mal une pression extérieure plus forte que celle de la cabine.</li>
<li>Bouton DITCHING : ferme toutes les ouvertures situées sous la ligne de flottaison.</li></ul>`,
    `<h2>Three linked quantities</h2>
<div class="formula">ΔP = p<sub>cabin</sub> − p<sub>outside</sub></div>
<p>Aircraft altitude, cabin altitude and ΔP: any two set the third.</p>
<p><strong>Example.</strong> After a failure the structure is limited to 5 psi and the cabin must stay at 8,000 ft. Cabin pressure: 10.9 psi. Lowest outside pressure: 10.9 − 5 = 5.9 psi, or 408 hPa. Maximum altitude: about <strong>23,000 ft</strong>.</p>
<h2>The profile of a flight</h2>
<ul><li><strong>Take-off</strong>: slight pre-pressurisation, to avoid a bump when the nose rises and the valves suddenly see a different pressure.</li>
<li><strong>Climb</strong>: outflow exceeds inflow. <strong>Cruise</strong>: they are equal. <strong>Descent</strong>: the outlet closes again.</li>
<li><strong>Landing</strong>: the cabin arrives slightly below field elevation (about 0.1 psi overpressure), then the valves open on the ground.</li></ul>
<h2>Protections</h2>
<ul><li>At least two overpressure relief valves, mechanical and independent of the computers.</li>
<li>Negative pressure relief valve: the structure does not withstand an outside pressure higher than cabin pressure.</li>
<li>DITCHING button: closes every opening below the waterline.</li></ul>`],
    quiz: [["À altitude avion constante, la vanne de sortie se ferme un peu. Que font la pression cabine, l'altitude cabine et ΔP ?", "La pression cabine monte, l'altitude cabine descend, ΔP augmente.", "At constant aircraft altitude, the outflow valve closes slightly. What happens to cabin pressure, cabin altitude and ΔP?", "Cabin pressure rises, cabin altitude falls, ΔP increases."]],
  },
  "agk/givrage/antigivrage": {
    ref: [["021v1", "260–268, 273–274"], ["f-agk", "4"]],
    more: [`<h2>Quatre familles de systèmes</h2>
${tw(["Système", "Énergie", "Avions", "Emploi"], [["Air chaud", "Prélèvement compresseur", "Avions à réaction", "Entrées d'air en préventif, voilure selon la procédure"], ["Boudins pneumatiques", "Pression d'air, gonflage alterné", "Turbopropulseurs, bimoteurs légers", "Curatif : casse la glace formée"], ["Électrique", "Résistances", "Sondes, pare-brise, hélices, drains ; voilure du Boeing 787", "Préventif, parfois cyclique pour limiter l'intensité"], ["Fluide", "Antigel à base de glycol", "Avions légers", "Préventif : bord d'attaque poreux, pied des pales"]])}
<h2>Les boudins</h2>
<ul><li>Gonflés tour à tour, puis plaqués au profil par la <strong>dépression</strong>.</li>
<li>Le manuel demande d'attendre 8 à 12 mm de glace, pour éviter le « pontage » : une coque de glace au-delà du boudin gonflé. Beaucoup de manuels de vol récents demandent au contraire de les activer dès le givrage : c'est le manuel de vol qui fait foi.</li>
<li>Interdits au décollage et à l'atterrissage : gonflés, ils déforment le profil et la vitesse de décrochage augmente.</li></ul>
<h2>Effets de l'air chaud</h2>
<ul><li>Poussée disponible en baisse, ralenti plus élevé, allumage continu.</li>
<li>Vanne d'entrée d'air : elle s'<strong>ouvre</strong> si son alimentation électrique est perdue.</li>
<li>Dégivrage de voilure impossible au sol, sauf un essai de quelques secondes : sans vent relatif, le bec surchaufferait.</li></ul>
<h2>Détecter</h2>
<ul><li>Tige visible du poste, éclairée la nuit. Sonde <strong>vibrante</strong> : la masse de glace change sa fréquence propre (environ 40 kHz) ; elle se dégivre puis recommence, et la cadence donne la sévérité.</li></ul>`,
    `<h2>Four families of systems</h2>
${tw(["System", "Energy", "Aircraft", "Use"], [["Hot air", "Compressor bleed", "Jets", "Engine intakes as prevention, wing according to the procedure"], ["Pneumatic boots", "Air pressure, inflated in turn", "Turboprops, light twins", "Curative: breaks the ice that has formed"], ["Electrical", "Heating elements", "Probes, windshields, propellers, drains; Boeing 787 wing", "Preventive, sometimes cycled to limit current"], ["Fluid", "Glycol-based antifreeze", "Light aircraft", "Preventive: porous leading edge, blade roots"]])}
<h2>Boots</h2>
<ul><li>Inflated in turn, then held against the wing by <strong>suction</strong>.</li>
<li>The manual says to wait for 8 to 12 mm of ice, to avoid "bridging": a shell of ice beyond the inflated boot. Many recent flight manuals say the opposite, to switch them on at the first sign of icing: the flight manual prevails.</li>
<li>Not allowed for take-off and landing: once inflated they distort the wing section and stall speed increases.</li></ul>
<h2>Effects of hot air</h2>
<ul><li>Less thrust available, higher idle, continuous ignition.</li>
<li>Intake valve: it <strong>opens</strong> if its electrical supply is lost.</li>
<li>No wing de-icing on the ground, except for a test of a few seconds: with no airflow the slat would overheat.</li></ul>
<h2>Detecting ice</h2>
<ul><li>A rod visible from the flight deck, lit at night. A <strong>vibrating</strong> probe: the mass of ice changes its natural frequency (about 40 kHz); it de-ices itself and starts again, and the rate gives the severity.</li></ul>`],
    quiz: [["Pourquoi plaquer les boudins au profil par dépression quand ils ne servent pas ?", "En vol, la dépression d'extrados les décollerait : la forme du bord d'attaque changerait et la portance baisserait.", "Why hold the boots down by suction when they are not in use?", "In flight, the low pressure on the upper surface would lift them: the leading edge shape would change and lift would fall."]],
  },
  "agk/givrage/sondes-pare-brise": {
    ref: [["021v1", "269–272"]],
    exam: [["Pare-brise chauffé vers 35 °C : contre le givre, la buée et pour garder sa résistance aux oiseaux.", "Windshield heated to about 35 °C: against ice and misting, and to keep its bird-strike strength."]],
  },
  // ------------------------------------------------------------ 081, second set
  "pof/grande-vitesse/mach": {
    ref: [["081", "101–121"]],
    more: [`<h2>Avant Mach 1, l'air est prévenu</h2>
<p>Une perturbation voyage à la vitesse du son. Tant que l'avion est plus lent, elle le précède et l'air s'écarte progressivement. Au-delà, l'air découvre l'obstacle d'un coup : la pression saute à travers une onde de choc.</p>
<h2>Section et vitesse s'inversent</h2>
${tw(["", "Subsonique", "Supersonique"], [["Convergent (section ↓)", "Vitesse ↑, pression ↓", "Vitesse ↓, pression ↑"], ["Divergent (section ↑)", "Vitesse ↓, pression ↑", "Vitesse ↑, pression ↓"], ["Au col", "Mach 1 au maximum", "Mach 1 au minimum"]])}
<p>C'est pourquoi l'air continue d'accélérer sur l'extrados après avoir atteint Mach 1, jusqu'au choc.</p>
<h2>Reconnaître une onde</h2>
${tw(["Onde", "Direction", "Mach en aval", "Pression totale"], [["Choc droit", "Inchangée", "Toujours < 1", "Forte perte"], ["Choc oblique", "Change", "Plus faible, souvent encore > 1", "Perte moindre"], ["Détente", "Change, vers l'extérieur", "Plus élevé", "Conservée"]])}
<ul><li>La température <strong>totale</strong> ne change dans aucun des trois cas : aucun échange de chaleur avec l'extérieur.</li>
<li>Choc en <strong>lambda</strong> : près de la paroi, la couche limite est subsonique ; le pied du choc se divise en deux.</li>
<li>En vol supersonique, deux chocs principaux subsistent, à l'avant et à l'arrière : l'observateur au sol entend souvent un double bang.</li></ul>`,
    `<h2>Below Mach 1, the air is warned</h2>
<p>A disturbance travels at the speed of sound. As long as the aircraft is slower, the disturbance runs ahead of it and the air parts gradually. Beyond that, the air meets the obstacle all at once: pressure jumps across a shock wave.</p>
<h2>Area and velocity swap roles</h2>
${tw(["", "Subsonic", "Supersonic"], [["Convergent (area ↓)", "Velocity ↑, pressure ↓", "Velocity ↓, pressure ↑"], ["Divergent (area ↑)", "Velocity ↓, pressure ↑", "Velocity ↑, pressure ↓"], ["At the throat", "Mach 1 at most", "Mach 1 at least"]])}
<p>That is why the air keeps accelerating over the upper surface after reaching Mach 1, up to the shock.</p>
<h2>Recognising a wave</h2>
${tw(["Wave", "Direction", "Downstream Mach", "Total pressure"], [["Normal shock", "Unchanged", "Always < 1", "Large loss"], ["Oblique shock", "Changes", "Lower, often still > 1", "Smaller loss"], ["Expansion", "Changes, outwards", "Higher", "Conserved"]])}
<ul><li><strong>Total</strong> temperature changes in none of the three cases: no heat is exchanged with the outside.</li>
<li><strong>Lambda</strong> shock: near the wall the boundary layer is subsonic; the foot of the shock splits in two.</li>
<li>In supersonic flight two main shocks remain, front and rear: an observer on the ground often hears a double bang.</li></ul>`],
    exam: [["Détente : onde réversible, ce n'est pas un choc. Pression, température et masse volumique diminuent.", "Expansion: a reversible wave, not a shock. Pressure, temperature and density decrease."]],
    quiz: [["Quelle onde ne change pas la direction de l'écoulement ?", "Le choc droit. Le choc oblique et la détente la modifient.", "Which wave does not change the flow direction?", "The normal shock. The oblique shock and the expansion wave both change it."]],
  },
  "pof/grande-vitesse/fleche": { ref: [["081", "122–150"]] },
  // ------------------------------------------------------------ 031 Mass and balance, 032 Performance
  "masse/masses/definitions": {
    ref: [["031", "25–38"]],
    more: [`<h2>La méthode à quatre colonnes</h2>
<p>Pour trouver la masse maximale au décollage, on ramène chaque limite au lâcher des freins et on garde la plus petite.</p>
${tw(["Limite", "Pour la ramener au décollage"], [["Masse max. sans carburant (MZFM)", "+ carburant au décollage"], ["Masse réglementée au décollage", "inchangée : la plus petite entre MTOM et limites de performance"], ["Masse réglementée à l'atterrissage", "+ délestage"], ["Masse max. au roulage (MTM)", "− carburant de roulage"]])}
<div class="formula">Charge offerte = masse max. au décollage − (DOM + carburant au décollage)<br>Marge disponible (<em>underload</em>) = charge offerte − charge réelle</div>
<h3>Exemple complet</h3>
<p>MTM 64 000 kg, MTOM 63 500, MLM 55 000, MZFM 51 500. Performance : 61 000 au décollage. DOM 34 500. Carburant au décollage 11 500, délestage 7 800, roulage 300. Charge réelle : 13 200 kg.</p>
<ul><li>MZFM : 51 500 + 11 500 = 63 000 kg.</li><li>Décollage : <strong>61 000 kg</strong>.</li><li>Atterrissage : 55 000 + 7 800 = 62 800 kg.</li><li>Roulage : 64 000 − 300 = 63 700 kg.</li></ul>
<p>Masse maximale au décollage : 61 000 kg. Charge offerte : 61 000 − 34 500 − 11 500 = 15 000 kg. Marge : <strong>1 800 kg</strong>.</p>`,
    `<h2>The four-column method</h2>
<p>To find the maximum take-off mass, bring every limit back to brake release and keep the smallest.</p>
${tw(["Limit", "To bring it back to take-off"], [["Maximum zero fuel mass (MZFM)", "+ take-off fuel"], ["Regulated take-off mass", "unchanged: the smaller of MTOM and the performance limits"], ["Regulated landing mass", "+ trip fuel"], ["Maximum taxi mass (MTM)", "− taxi fuel"]])}
<div class="formula">Allowed traffic load = maximum take-off mass − (DOM + take-off fuel)<br>Underload = allowed traffic load − actual traffic load</div>
<h3>Full example</h3>
<p>MTM 64,000 kg, MTOM 63,500, MLM 55,000, MZFM 51,500. Performance: 61,000 at take-off. DOM 34,500. Take-off fuel 11,500, trip 7,800, taxi 300. Actual load: 13,200 kg.</p>
<ul><li>MZFM: 51,500 + 11,500 = 63,000 kg.</li><li>Take-off: <strong>61,000 kg</strong>.</li><li>Landing: 55,000 + 7,800 = 62,800 kg.</li><li>Taxi: 64,000 − 300 = 63,700 kg.</li></ul>
<p>Maximum take-off mass: 61,000 kg. Allowed load: 61,000 − 34,500 − 11,500 = 15,000 kg. Underload: <strong>1,800 kg</strong>.</p>`],
    quiz: [["Le délestage baisse de 1 000 kg et la limite était l'atterrissage. Que devient la masse maximale au décollage ?", "Elle baisse de 1 000 kg : on brûlera moins avant l'atterrissage.", "Trip fuel falls by 1,000 kg and landing was the limit. What happens to the maximum take-off mass?", "It falls by 1,000 kg: less fuel will be burnt before landing."]],
  },
  "masse/masses/standards": {
    ref: [["031", "38–40, 58–62"]],
    more: [`<h2>Masses forfaitaires selon la capacité</h2>
${tw(["Sièges", "Homme", "Femme", "Adulte moyen"], [["20 et plus", "88 kg", "70 kg", "–"], ["30 et plus", "–", "–", "84 kg"], ["30 et plus, vol de vacances affrété", "83 kg", "69 kg", "76 kg"]])}
<ul><li>Moins de 10 sièges : masse déclarée par le passager, plus un forfait pour les vêtements et le bagage à main.</li>
<li>Bébé de moins de 2 ans : 0 kg sur les genoux d'un adulte, 35 kg s'il occupe un siège.</li>
<li>Groupe manifestement plus lourd ou plus léger que la moyenne : pesée réelle ou correction adaptée.</li></ul>
<h2>Exploiter une pesée</h2>
<p>Avion sur trois balances, référence à la jambe principale. Roulette avant : 1 800 kg à −13,0 m. Jambes principales : 16 000 + 16 200 kg à 0 m.</p>
<div class="formula">Masse à vide = 34 000 kg &nbsp;·&nbsp; CG = 1 800 × (−13,0) / 34 000 = −0,69 m</div>
<p>Le signe moins place le centrage devant la référence.</p>`,
    `<h2>Standard masses by capacity</h2>
${tw(["Seats", "Male", "Female", "Average adult"], [["20 and more", "88 kg", "70 kg", "–"], ["30 and more", "–", "–", "84 kg"], ["30 and more, holiday charter", "83 kg", "69 kg", "76 kg"]])}
<ul><li>Fewer than 10 seats: mass stated by the passenger, plus an allowance for clothing and hand baggage.</li>
<li>Infant under 2: 0 kg on an adult's lap, 35 kg if occupying a seat.</li>
<li>Group clearly heavier or lighter than average: actual weighing or a suitable correction.</li></ul>
<h2>Using a weighing</h2>
<p>Aircraft on three scales, datum at the main gear. Nose wheel: 1,800 kg at −13.0 m. Main legs: 16,000 + 16,200 kg at 0 m.</p>
<div class="formula">Empty mass = 34,000 kg &nbsp;·&nbsp; CG = 1,800 × (−13.0) / 34,000 = −0.69 m</div>
<p>The minus sign puts the CG ahead of the datum.</p>`],
  },
  "masse/centrage/cg": {
    ref: [["031", "15–22, 44–54, 95–103"]],
    more: [`<h2>La règle des distances</h2>
<p>Même raisonnement pour un déplacement, un ajout ou un retrait :</p>
<div class="formula">Déplacement : m / M<sub>avion</sub> = variation du CG / distance déplacée<br>Ajout ou retrait : m / M<sub>initiale</sub> = variation du CG / distance entre la charge et le <em>nouveau</em> CG</div>
<p><strong>Exemple.</strong> Avion de 24 000 kg, CG à 0,10 m derrière la limite. Soute avant à 6,0 m devant la limite. Charge à ajouter : 24 000 × 0,10 / 6,0 = <strong>400 kg</strong>. La distance part de la limite, puisque c'est là que le CG doit arriver.</p>
<h2>D'où viennent les limites</h2>
${tw(["Phase", "Limite avant", "Limite arrière"], [["Au sol", "Résistance du train avant", "Résistance du train principal, risque de basculer sur la queue"], ["Décollage", "Capacité à lever le nez", "Adhérence de la roue avant pour se diriger"], ["Croisière", "Effort et traînée de compensation", "Stabilité"], ["Approche, remise des gaz", "Capacité à arrondir", "Couple à cabrer à la remise des gaz"]])}
<p>La compagnie réduit encore cette enveloppe : erreurs de pesée, passagers mal répartis, mouvements en cabine, carburant. Ce sont les limites <strong>opérationnelles</strong>.</p>`,
    `<h2>The distance rule</h2>
<p>The same reasoning works for moving, adding or removing a load:</p>
<div class="formula">Move: m / M<sub>aircraft</sub> = CG change / distance moved<br>Add or remove: m / M<sub>initial</sub> = CG change / distance between the load and the <em>new</em> CG</div>
<p><strong>Example.</strong> 24,000 kg aircraft, CG 0.10 m aft of the limit. Forward hold 6.0 m ahead of the limit. Load to add: 24,000 × 0.10 / 6.0 = <strong>400 kg</strong>. The distance starts at the limit, because that is where the CG has to end up.</p>
<h2>Where the limits come from</h2>
${tw(["Phase", "Forward limit", "Aft limit"], [["On the ground", "Nose gear strength", "Main gear strength, risk of tipping on the tail"], ["Take-off", "Ability to raise the nose", "Nose wheel grip for steering"], ["Cruise", "Trim force and drag", "Stability"], ["Approach, go-around", "Ability to flare", "Nose-up moment when power is applied"]])}
<p>The operator reduces this envelope further: weighing errors, uneven seating, movement in the cabin, fuel. These are the <strong>operational</strong> limits.</p>`],
    quiz: [["On retire une charge placée devant le CG. Où va le CG ?", "Vers l'arrière. La distance à utiliser est celle entre la charge et le nouveau CG.", "A load ahead of the CG is removed. Which way does the CG move?", "Aft. The distance to use is the one between the load and the new CG."]],
  },
  "masse/centrage/carburant": {
    ref: [["031", "55–57, 107–116"]],
    more: [`<h2>Deux limites de plancher à vérifier</h2>
<ul><li><strong>Linéaire</strong> (kg/m) : masse / longueur dans l'axe de l'avion. Tourner une caisse longue dans l'axe la rend acceptable.</li>
<li><strong>Surfacique</strong> (kg/m²) : masse / surface au sol. Changer l'orientation n'y change rien ; un plancher de répartition, oui.</li></ul>
<p><strong>Exemple.</strong> Caisse de 700 kg, limites 350 kg/m et 300 kg/m². Il faut au moins 2,0 m dans l'axe <em>et</em> 2,33 m² au sol. Une caisse de 1,8 × 1,4 m échoue : 1,8 × 350 = 630 kg.</p>
<h2>Le trajet du carburant</h2>
<ul><li>Aile en flèche : les réservoirs d'extrémité sont en arrière. Pleins et consommation décrivent une courbe, pas une droite.</li>
<li>L'ordre habituel vide d'abord le réservoir central : le carburant d'aile reste pour soulager l'emplanture.</li>
<li>Réservoir d'empennage : plus de carburant et un centrage arrière en croisière, donc moins de traînée. En contrepartie, une panne de transfert vers l'avant bloque le centrage en arrière.</li></ul>`,
    `<h2>Two floor limits to check</h2>
<ul><li><strong>Linear</strong> (kg/m): mass / length along the aircraft axis. Turning a long box to lie along the axis makes it acceptable.</li>
<li><strong>Area</strong> (kg/m²): mass / floor contact area. Turning the box changes nothing; a spreader floor does.</li></ul>
<p><strong>Example.</strong> 700 kg box, limits 350 kg/m and 300 kg/m². It needs at least 2.0 m along the axis <em>and</em> 2.33 m² on the floor. A 1.8 × 1.4 m box fails: 1.8 × 350 = 630 kg.</p>
<h2>The fuel path</h2>
<ul><li>Swept wing: the outer tanks are further aft. Refuelling and fuel burn draw a curve, not a straight line.</li>
<li>The usual order empties the centre tank first: wing fuel stays to relieve the wing root.</li>
<li>Tail tank: more fuel and an aft CG in cruise, hence less drag. In return, a failure of the forward transfer leaves the CG stuck aft.</li></ul>`],
  },
  "masse/centrage/devis": {
    ref: [["031", "67–94"]],
    more: [`<h2>Lire une feuille de charge reçue par ACARS</h2>
${tw(["Mention", "Sens"], [["LD", "Charge marchande"], ["DOW, ZFW, TOW, LAW", "Masses : en opérations, sans carburant, au décollage, à l'atterrissage"], ["TOF, TF", "Carburant au décollage, délestage"], ["UNDLD", "Marge avant la limite la plus contraignante"], ["DOI, LIZFW, LITOW", "Indices : en opérations, sans carburant, au décollage"], ["MACZFW, MACTOW", "Centrages en % de la corde moyenne"], ["LIMIT FWD / AFT", "Limites de centrage pour cette masse"]])}
<h3>Le contrôle croisé</h3>
<ol><li>DOW + LD = ZFW ; ZFW + TOF = TOW ; TOW − TF = LAW.</li>
<li>Chaque masse sous sa limite ; UNDLD égale à la plus petite marge.</li>
<li>Centrages dans leurs limites, réglage du stabilisateur cohérent avec le centrage au décollage.</li></ol>
<p>Changement de dernière minute : on corrige les masses, l'indice <strong>et</strong> la marge, puis on revérifie le centrage. Deux passagers à l'arrière peuvent respecter la masse et sortir de l'enveloppe.</p>`,
    `<h2>Reading a load sheet received by ACARS</h2>
${tw(["Entry", "Meaning"], [["LD", "Traffic load"], ["DOW, ZFW, TOW, LAW", "Masses: dry operating, zero fuel, take-off, landing"], ["TOF, TF", "Take-off fuel, trip fuel"], ["UNDLD", "Margin to the most limiting mass"], ["DOI, LIZFW, LITOW", "Indices: dry operating, zero fuel, take-off"], ["MACZFW, MACTOW", "CG as % of the mean chord"], ["LIMIT FWD / AFT", "CG limits for this mass"]])}
<h3>The cross-check</h3>
<ol><li>DOW + LD = ZFW; ZFW + TOF = TOW; TOW − TF = LAW.</li>
<li>Every mass below its limit; UNDLD equal to the smallest margin.</li>
<li>CG values within limits, stabiliser setting consistent with the take-off CG.</li></ol>
<p>Last-minute change: correct the masses, the index <strong>and</strong> the underload, then check the CG again. Two passengers at the back can be within the mass limits and still leave the envelope.</p>`],
  },
  "masse/centrage/exemple": { ref: [["031", "66–67, 78–90"]] },
  "perf/bases/generalites": { ref: [["031", "125–147"]] },
  "perf/bases/theorie": { ref: [["031", "148–182"]] },
  "perf/decollage/distances-declarees": {
    ref: [["031", "134–138, 249–266"]],
    more: [`<h2>Le diagramme masse – V1</h2>
<p>Pour une piste donnée, deux droites se croisent :</p>
<ul><li><strong>Limite d'arrêt (ASDA)</strong> : plus l'avion est lourd, plus V1 doit être <em>basse</em> pour s'arrêter à temps.</li>
<li><strong>Limite de poursuite (TODA)</strong> : plus il est lourd, plus V1 doit être <em>haute</em> pour franchir 35 ft avec un moteur en panne.</li>
<li>Au croisement : masse maximale, et une seule V1 possible.</li></ul>
${tw(["On ajoute", "Droite déplacée", "Masse", "V1"], [["Un prolongement d'arrêt", "ASDA", "↑", "↑"], ["Un prolongement dégagé", "TODA", "↑", "↓"]])}
<p>À une masse plus faible, toute V1 entre les deux droites convient. V1 basse : plus de marge pour s'arrêter et moins d'énergie dans les freins. V1 haute : plus de marge aux obstacles si l'on poursuit.</p>`,
    `<h2>The mass – V1 diagram</h2>
<p>For a given runway, two lines cross:</p>
<ul><li><strong>Stopping limit (ASDA)</strong>: the heavier the aircraft, the <em>lower</em> V1 has to be to stop in time.</li>
<li><strong>Continuing limit (TODA)</strong>: the heavier it is, the <em>higher</em> V1 has to be to clear 35 ft with an engine failed.</li>
<li>Where they cross: maximum mass, and only one possible V1.</li></ul>
${tw(["Added", "Line moved", "Mass", "V1"], [["A stopway", "ASDA", "↑", "↑"], ["A clearway", "TODA", "↑", "↓"]])}
<p>At a lower mass, any V1 between the two lines is acceptable. Low V1: more stopping margin and less energy in the brakes. High V1: more obstacle margin if you continue.</p>`],
  },
  "perf/decollage/vitesses": {
    ref: [["031", "242–261"]],
    more: [`<h2>Ce qui allonge l'accélération-arrêt</h2>
<ul><li>Antipatinage, destructeurs de portance ou freins dégradés : le décollage reste possible selon la liste minimale d'équipements, avec une masse et une V1 réduites.</li>
<li>Piste montante : accélération plus longue, freinage plus court ; bilan légèrement défavorable.</li>
<li>Deux secondes de trop avant de réagir à V1 coûtent environ 150 m à 145 kt : la décision est prise <em>avant</em> V1, l'action commence <em>à</em> V1.</li></ul>`,
    `<h2>What lengthens accelerate-stop</h2>
<ul><li>Degraded anti-skid, ground spoilers or brakes: take-off remains possible under the minimum equipment list, with a lower mass and V1.</li>
<li>Uphill runway: longer acceleration, shorter braking; slightly unfavourable overall.</li>
<li>Reacting two seconds late at V1 costs about 150 m at 145 kt: the decision is made <em>before</em> V1, the action starts <em>at</em> V1.</li></ul>`],
  },
  "perf/decollage/configuration": {
    ref: [["031", "277–297"]],
    more: [`<h2>La température de tarage</h2>
<ul><li>En dessous (souvent ISA + 15 °C) : la poussée est limitée par la <strong>pression</strong> interne ; elle reste constante quand la température varie.</li>
<li>Au-dessus : elle est limitée par la <strong>température</strong> turbine et baisse avec la chaleur.</li>
<li>La température fictive (FLEX) se choisit toujours au-dessus de la température réelle <em>et</em> de la température de tarage : en dessous, elle ne réduirait rien.</li></ul>
<h2>Échanger de la piste contre de la montée</h2>
<p>V2 minimale est plus lente que la vitesse de meilleure pente. Si la piste est longue et la montée limitante, on retarde la rotation : V2 plus élevée, meilleure pente, masse plus forte.</p>
<ul><li>Condition : la limite de montée est inférieure aux limites de piste, de pneus et de freins.</li>
<li>Prix à payer : distances plus longues, V1, VR et V2 plus élevées, donc plus d'énergie en cas d'arrêt.</li></ul>
<h2>Conditionnement d'air coupé</h2>
<p>Sans prélèvement, les moteurs donnent plus de poussée : toutes les limites de performance remontent. C'est l'inverse avec l'antigivrage.</p>`,
    `<h2>Flat-rating temperature</h2>
<ul><li>Below it (often ISA + 15 °C): thrust is limited by internal <strong>pressure</strong>; it stays constant as temperature changes.</li>
<li>Above it: thrust is limited by turbine <strong>temperature</strong> and falls as it gets hotter.</li>
<li>The assumed temperature (FLEX) is always above both the actual temperature <em>and</em> the flat-rating temperature: below that it would reduce nothing.</li></ul>
<h2>Trading runway for climb</h2>
<p>Minimum V2 is slower than the best gradient speed. If the runway is long and climb is limiting, rotation is delayed: higher V2, better gradient, higher mass.</p>
<ul><li>Condition: the climb limit is below the runway, tyre and brake limits.</li>
<li>Price to pay: longer distances, higher V1, VR and V2, hence more energy if you stop.</li></ul>
<h2>Air conditioning off</h2>
<p>With no bleed, the engines give more thrust: every performance limit goes up. Anti-ice does the opposite.</p>`],
    quiz: [["Température réelle 10 °C, température de tarage 30 °C. Une température fictive de 25 °C réduit-elle la poussée ?", "Non : sous 30 °C, la poussée est constante. Il faut plus de 30 °C.", "Actual temperature 10 °C, flat-rating temperature 30 °C. Does an assumed temperature of 25 °C reduce thrust?", "No: below 30 °C thrust is constant. It has to be above 30 °C."]],
  },
  "perf/decollage/obstacles": { ref: [["031", "279–283"]] },
  "perf/decollage/classe-b": {
    ref: [["031", "185–203"]],
    more: [`<h2>Pentes minimales démontrées</h2>
${tw(["Avion", "Situation", "Pente"], [["Monomoteur", "Décollage, pleine puissance", "8,3 %"], ["Bimoteur, tous moteurs", "Après le décollage", "4 %"], ["Bimoteur, un moteur en panne", "À 400 ft, volets décollage", "positive"], ["Bimoteur, un moteur en panne", "À 1 500 ft, lisse, 1,2 VS1", "0,75 %"], ["Bimoteur, atterrissage interrompu", "Tous moteurs, configuration atterrissage", "2,5 %"]])}
<h2>Franchir un obstacle en bimoteur</h2>
<ol><li>De 50 ft jusqu'à la perte des repères visuels : pente tous moteurs × <strong>0,77</strong>.</li>
<li>Ensuite, la panne est supposée : pente avec un moteur.</li></ol>
<p><strong>Exemple.</strong> Pente tous moteurs 10 %, un moteur 1,5 %, plafond à 435 ft, obstacle de 420 ft à 1 800 m de la fin de la distance de décollage.</p>
<ul><li>Segment 1 : (435 − 50) / 0,077 = 5 000 ft, soit 1 524 m.</li>
<li>Segment 2 : 276 m × 1,5 % = 4,1 m, soit 14 ft. Hauteur : 449 ft.</li>
<li>Marge : 29 ft, moins que les 50 ft exigés. <strong>Refusé</strong> : réduire la masse ou contourner.</li></ul>
<h2>Monomoteur en route</h2>
<p>Toujours à portée d'un terrain utilisable : calcul depuis une altitude où l'avion monte encore à 300 ft/min, avec une pente de plané augmentée de 0,5 %.</p>`,
    `<h2>Demonstrated minimum gradients</h2>
${tw(["Aeroplane", "Situation", "Gradient"], [["Single-engine", "Take-off, full power", "8.3 %"], ["Twin, all engines", "After take-off", "4 %"], ["Twin, one engine inoperative", "At 400 ft, take-off flaps", "positive"], ["Twin, one engine inoperative", "At 1,500 ft, clean, 1.2 VS1", "0.75 %"], ["Twin, balked landing", "All engines, landing configuration", "2.5 %"]])}
<h2>Clearing an obstacle in a twin</h2>
<ol><li>From 50 ft until visual reference is lost: all-engine gradient × <strong>0.77</strong>.</li>
<li>From there the failure is assumed: one-engine gradient.</li></ol>
<p><strong>Example.</strong> All-engine gradient 10 %, one engine 1.5 %, cloud base at 435 ft, a 420 ft obstacle 1,800 m from the end of the take-off distance.</p>
<ul><li>Segment 1: (435 − 50) / 0.077 = 5,000 ft, or 1,524 m.</li>
<li>Segment 2: 276 m × 1.5 % = 4.1 m, or 14 ft. Height: 449 ft.</li>
<li>Margin: 29 ft, less than the 50 ft required. <strong>Not accepted</strong>: reduce mass or fly around it.</li></ul>
<h2>Single-engine en route</h2>
<p>Always within reach of a usable field: calculated from an altitude where the aircraft still climbs at 300 ft/min, with the glide gradient increased by 0.5 %.</p>`],
  },
  "perf/montee/segments": { ref: [["031", "274–279"]] },
  "perf/montee/croisiere": {
    ref: [["031", "152–161, 300–312"]],
    more: [`<h2>L'indice de coût change tout le profil</h2>
${tw(["Indice de coût", "Montée", "Croisière", "Descente"], [["Élevé", "Rapide, pente faible, sommet plus loin", "Mach élevé", "Rapide, commencée plus tard"], ["Faible", "Lente, pente forte, sommet plus tôt", "Proche du rayon d'action maximal", "Lente, commencée plus tôt"]])}
<h2>Les deux tremblements</h2>
<ul><li><strong>Basse vitesse</strong> : incidence trop forte, décollement depuis le bord d'attaque. <strong>Haute vitesse</strong> : décollement derrière l'onde de choc.</li>
<li>La plage entre les deux se resserre si la masse, l'altitude ou le facteur de charge augmentent, ou si le centrage avance.</li>
<li>Marge de 1,3 g : l'avion supporte environ 40° d'inclinaison avant le tremblement (cos φ = 1 / 1,3).</li></ul>
<p>Rester sous l'altitude optimale se justifie sur un vol court, en turbulence, ou si le vent y est nettement meilleur.</p>`,
    `<h2>The cost index changes the whole profile</h2>
${tw(["Cost index", "Climb", "Cruise", "Descent"], [["High", "Fast, shallow, top of climb further away", "High Mach", "Fast, started later"], ["Low", "Slow, steep, top of climb sooner", "Close to maximum range", "Slow, started earlier"]])}
<h2>The two buffets</h2>
<ul><li><strong>Low speed</strong>: angle of attack too high, separation from the leading edge. <strong>High speed</strong>: separation behind the shock wave.</li>
<li>The range between them narrows if mass, altitude or load factor increase, or if the CG moves forward.</li>
<li>1.3 g margin: the aircraft can take about 40° of bank before buffet (cos φ = 1 / 1.3).</li></ul>
<p>Staying below optimum altitude makes sense on a short flight, in turbulence, or when the wind is clearly better there.</p>`],
  },
  "perf/montee/panne-route": { ref: [["031", "312–316, 350–354"]] },
  "perf/atterrissage/distances": {
    ref: [["031", "319–328, 355–359"]],
    more: [`<h2>Repartir vite après l'atterrissage</h2>
<ul><li>L'énergie du freinage reste dans les freins : leur température continue de monter plusieurs minutes <em>après</em> l’arrêt.</li>
<li>Au-delà d'une masse d'atterrissage donnée (selon volets, température, altitude et vent), une escale minimale est imposée. Elle vérifie que les fusibles thermiques des roues n'ont pas fondu.</li>
<li>Repartir avec des freins chauds réduit l'énergie encore disponible pour un arrêt à V1.</li></ul>`,
    `<h2>Turning around quickly after landing</h2>
<ul><li>Braking energy stays in the brakes: their temperature keeps rising for several minutes <em>after</em> stopping.</li>
<li>Above a given landing mass (depending on flaps, temperature, altitude and wind), a minimum turnaround time applies. It confirms that the wheel fuse plugs have not melted.</li>
<li>Leaving with hot brakes reduces the energy still available for a stop at V1.</li></ul>`],
  },
  "perf/atterrissage/contaminee": {
    ref: [["031", "266–273, 326"]],
    more: [`<h2>Épaisseur d'eau équivalente</h2>
<div class="formula">Épaisseur équivalente = épaisseur du contaminant × densité</div>
<p>10 mm de neige mouillée de densité 0,6 équivalent à 6 mm d'eau.</p>
${tw(["Contaminant", "Accélération", "Freinage"], [["Neige compactée, glace", "Presque inchangée", "Très dégradé"], ["Eau, neige fondante, neige", "Freinée par le déplacement et la projection", "Dégradé, risque d'aquaplanage"]])}
<p>Conséquence peu intuitive : à l'atterrissage, 13 mm de neige fondante peuvent donner une distance plus <em>courte</em> que 6 mm, car le contaminant freine l'avion.</p>`,
    `<h2>Water equivalent depth</h2>
<div class="formula">Equivalent depth = contaminant depth × specific gravity</div>
<p>10 mm of wet snow with a specific gravity of 0.6 is equivalent to 6 mm of water.</p>
${tw(["Contaminant", "Acceleration", "Braking"], [["Compacted snow, ice", "Almost unchanged", "Very poor"], ["Water, slush, snow", "Slowed by displacement and spray", "Poor, risk of hydroplaning"]])}
<p>A less obvious result: on landing, 13 mm of slush can give a <em>shorter</em> distance than 6 mm, because the contaminant slows the aircraft.</p>`],
  },
  // ------------------------------------------------------------ 050 Meteorology
  "meteo/atmosphere/isa": {
    ref: [["050", "9–26 et 38–39"]],
    more: [`<h2>Reconnaître une inversion</h2>
${tw(["Inversion", "Conditions", "Où"], [["Rayonnement", "Sol continental, nuit claire, vent faible ; disparaît en journée", "Au sol, quelques centaines de pieds"], ["Subsidence", "Anticyclone : l'air descend et se réchauffe par compression", "Moyenne troposphère, base souvent entre 1 500 et 3 000 m"], ["Frontale", "Air chaud au-dessus de l'air froid", "Le long de la surface frontale"], ["Turbulence", "Couche de frottement brassée, qui se refroidit à son sommet", "Au sommet de la couche brassée"]])}
<p>Trois facteurs réduisent l'écart de température entre le jour et la nuit : une couverture nuageuse, du vent, une surface d'eau. La mer change peu de température parce qu'elle diffuse la chaleur en profondeur et la restitue la nuit.</p>`,
    `<h2>Recognising an inversion</h2>
${tw(["Inversion", "Conditions", "Where"], [["Radiation", "Continental surface, clear night, light wind; disappears during the day", "At the surface, a few hundred feet deep"], ["Subsidence", "Anticyclone: air sinks and warms by compression", "Middle troposphere, base often between 1,500 and 3,000 m"], ["Frontal", "Warm air above cold air", "Along the frontal surface"], ["Turbulence", "Mixed friction layer, which cools at its top", "At the top of the mixed layer"]])}
<p>Three factors reduce the day-to-night temperature range: cloud cover, wind, a water surface. The sea changes little in temperature because it spreads heat downwards and gives it back at night.</p>`],
    exam: [["Le minimum de température se produit environ une demi-heure après le lever du soleil : c'est l'heure la plus exposée au brouillard de rayonnement.", "The minimum temperature occurs about half an hour after sunrise: the time most exposed to radiation fog."]],
  },
  "meteo/atmosphere/altimetrie": {
    ref: [["050", "27–47"]],
    more: [`<h2>Passer du QFE au QNH avec la table standard</h2>
<ol><li>Lire dans la table l'altitude-pression du terrain pour le QFE du jour.</li><li>Retrancher l'altitude topographique du terrain.</li><li>Lire dans la table la pression correspondant au résultat : c'est le QNH.</li></ol>
<p>QFE et QNH diffusés sont arrondis à l'hectopascal <strong>inférieur</strong> : l'altimètre lit alors un peu trop bas, ce qui va dans le sens de la sécurité.</p>
<h2>Altitude vraie : la formule et la règle des 4 %</h2>
<div class="formula">(Z vraie − Z station) = (Z QNH − Z station) × T réelle / T standard (moyennes de la couche, en kelvins)</div>
<p>Exemple : station à 1 000 ft, altitude indiquée au QNH 9 000 ft, air à ISA − 15. Au milieu de la couche (5 000 ft), T standard = 278 K et T réelle = 263 K : 8 000 × 263 / 278 ≈ 7 570 ft, soit une altitude vraie de <strong>8 570 ft</strong>. La règle des 4 % donne 8 000 × 6 % = 480 ft de correction, soit 8 520 ft : même ordre, un peu plus prudent.</p>
<h2>Deux pièges de terrain</h2>
<ul><li><strong>Dérive à droite dans l'hémisphère Nord</strong> : le vent vient de gauche, donc l'avion se dirige vers les basses pressions. À calage constant, il descend sans que l'altimètre le montre.</li>
<li><strong>Vallée ou col étroit par vent fort</strong> : l'air accélère, sa pression baisse (effet Venturi) et l'altimètre indique trop haut. La marge au-dessus du relief doit augmenter avec le vent.</li></ul>`,
    `<h2>From QFE to QNH with the standard table</h2>
<ol><li>Read in the table the pressure altitude of the aerodrome for today's QFE.</li><li>Subtract the elevation of the aerodrome.</li><li>Read in the table the pressure that matches the result: this is the QNH.</li></ol>
<p>Broadcast QFE and QNH are rounded <strong>down</strong> to the hectopascal: the altimeter then reads slightly low, which is on the safe side.</p>
<h2>True altitude: the formula and the 4 % rule</h2>
<div class="formula">(true alt − station elev.) = (QNH alt − station elev.) × actual T / standard T (layer means, in kelvins)</div>
<p>Example: station at 1,000 ft, indicated altitude on QNH 9,000 ft, air at ISA − 15. In the middle of the layer (5,000 ft), standard T = 278 K and actual T = 263 K: 8,000 × 263 / 278 ≈ 7,570 ft, so the true altitude is <strong>8,570 ft</strong>. The 4 % rule gives a correction of 8,000 × 6 % = 480 ft, that is 8,520 ft: same order, slightly more cautious.</p>
<h2>Two terrain traps</h2>
<ul><li><strong>Drift to the right in the northern hemisphere</strong>: the wind comes from the left, so the aircraft is heading for low pressure. On a constant setting it descends without the altimeter showing it.</li>
<li><strong>Narrow valley or pass in a strong wind</strong>: the air speeds up, its pressure falls (Venturi effect) and the altimeter reads too high. The margin above the terrain must grow with the wind.</li></ul>`],
    exam: [["Selon l'énoncé, 1 hPa vaut 27, 28 ou 30 ft : prendre la valeur donnée par la question.", "Depending on the question, 1 hPa is worth 27, 28 or 30 ft: use the value given."]],
    quiz: [["Un avion vole dans l'hémisphère Nord avec une dérive à droite, calage inchangé. Que fait son altitude vraie ?", "Elle diminue : le vent vient de gauche, les basses pressions sont devant.", "An aircraft flies in the northern hemisphere with drift to the right, setting unchanged. What happens to its true altitude?", "It decreases: the wind comes from the left, low pressure is ahead."]],
  },
  "meteo/atmosphere/humidite": {
    ref: [["050", "95–116"]],
    more: [`<h2>Les valeurs à retenir pour l'examen</h2>
${tw(["Gradient", "Par 100 m", "Par 1 000 ft"], [["Adiabatique sec", "1 °C", "3 °C"], ["Adiabatique saturé (basses couches)", "0,6 °C", "1,8 °C"], ["Atmosphère type", "0,65 °C", "2 °C"]])}
<h2>Ce qu'une advection fait à la stabilité</h2>
${tw(["", "Dans les basses couches", "En altitude"], [["Air plus chaud", "Moins stable : l'air de base devient léger", "Plus stable : une inversion peut se former"], ["Air plus froid", "Plus stable : inversion près du sol", "Moins stable : le sommet devient lourd"]])}
<p>La situation la plus instable associe donc de l'air chaud et humide près du sol et de l'air froid en altitude. C'est celle des orages les plus forts.</p>`,
    `<h2>Values to remember for the exam</h2>
${tw(["Lapse rate", "Per 100 m", "Per 1,000 ft"], [["Dry adiabatic", "1 °C", "3 °C"], ["Saturated adiabatic (lower layers)", "0.6 °C", "1.8 °C"], ["Standard atmosphere", "0.65 °C", "2 °C"]])}
<h2>What advection does to stability</h2>
${tw(["", "In the lower layers", "Aloft"], [["Warmer air", "Less stable: the air at the base becomes light", "More stable: an inversion may form"], ["Colder air", "More stable: inversion near the surface", "Less stable: the top becomes heavy"]])}
<p>The most unstable situation therefore combines warm moist air near the surface with cold air aloft. It is the one that gives the strongest thunderstorms.</p>`],
    quiz: [["De l'air froid arrive à 500 hPa au-dessus d'une masse d'air inchangée en surface. Effet ?", "L'instabilité augmente : le gradient réel devient plus fort.", "Cold air arrives at 500 hPa above an air mass unchanged at the surface. Effect?", "Instability increases: the environmental lapse rate becomes steeper."]],
  },
  "meteo/vent/vent-general": {
    ref: [["050", "51–64"]],
    more: [`<h2>Le vent change de direction pendant l'approche</h2>
<p>Dans l'hémisphère Nord, le vent tourne à droite quand on monte et à gauche quand on descend. Un vent annoncé de travers au sol peut donc cacher un <strong>vent arrière</strong> plus haut. Sur une approche sans guidage vertical, il augmente la vitesse sol et impose un taux de descente plus élevé ; l'oublier conduit à arriver trop haut près du seuil. La figure « Le vent caché de l'approche » le calcule.</p>
<h2>Convergence et divergence</h2>
${tw(["", "En surface", "Mouvement vertical", "Près de la tropopause"], [["Dépression", "Convergence", "Ascendance", "Divergence"], ["Anticyclone", "Divergence", "Subsidence", "Convergence"]])}
<p>Ces mouvements verticaux de grande échelle ne font que quelques centimètres par seconde, contre plusieurs mètres par seconde pour le vent. Ils suffisent pourtant à former ou à dissiper les nuages, parce qu'ils concernent toute la masse d'air pendant des jours.</p>`,
    `<h2>The wind changes direction during the approach</h2>
<p>In the northern hemisphere, the wind veers as you climb and backs as you descend. A reported crosswind at the surface can therefore hide a <strong>tailwind</strong> higher up. On an approach without vertical guidance it raises the ground speed and calls for a higher rate of descent; forgetting it leaves you too high near the threshold. The figure “The hidden wind of the approach” works it out.</p>
<h2>Convergence and divergence</h2>
${tw(["", "At the surface", "Vertical motion", "Near the tropopause"], [["Depression", "Convergence", "Ascent", "Divergence"], ["Anticyclone", "Divergence", "Subsidence", "Convergence"]])}
<p>These large-scale vertical motions are only a few centimetres per second, against several metres per second for the wind. They are still enough to form or clear cloud, because they affect the whole air mass for days.</p>`],
    exam: [["À l'examen : 10° et 70 % sur mer, 30° et 50 % sur terre.", "In the exam: 10° and 70 % over sea, 30° and 50 % over land."], ["À gradient égal, le vent du gradient est plus fort que le géostrophique autour d'un anticyclone, plus faible autour d'une dépression.", "For the same gradient, the gradient wind is stronger than geostrophic around a high, weaker around a low."]],
  },
  "meteo/vent/vents-locaux": {
    ref: [["050", "70–77, 227–228 et 271–274"]],
    more: [`<h2>Horaires et effets des brises</h2>
<ul><li><strong>Brise de vallée</strong> (jour, elle monte) : elle met 2 à 3 h à s'établir et culmine en milieu d'après-midi. Un vent est nommé d'après son origine : une brise d'aval vient de l'aval, donc elle monte.</li>
<li><strong>Brise de mer</strong> : elle peut ramener sur la côte le brouillard ou le stratus formés la nuit en mer. Un aérodrome côtier dégagé à midi peut donc se refermer.</li></ul>
<h2>Relief et passage d'un front</h2>
<ul><li>Côté au vent : nuages bloqués, précipitations renforcées et plus longues, plafond abaissé.</li><li>Côté sous le vent : précipitations plus faibles, éclaircies de foehn.</li><li>Pour un front froid, l'air froid franchit la crête avant de remplir la vallée sous le vent : l'instabilité y augmente en altitude.</li></ul>`,
    `<h2>Timing and effects of breezes</h2>
<ul><li><strong>Valley breeze</strong> (daytime, blowing up): it takes 2 to 3 h to set in and peaks in mid-afternoon. A wind is named after where it comes from.</li>
<li><strong>Sea breeze</strong>: it can bring fog or stratus formed at sea overnight back over the coast. A coastal aerodrome that is clear at noon can therefore close again.</li></ul>
<h2>High ground and the passage of a front</h2>
<ul><li>Windward side: cloud held back, heavier and longer precipitation, lower ceiling.</li><li>Lee side: lighter precipitation, föhn clearances.</li><li>With a cold front, the cold air crosses the ridge before it fills the lee valley: instability increases there aloft.</li></ul>`],
  },
  "meteo/vent/jet-cat": {
    ref: [["050", "84–93"]],
    more: [`<h2>Comparer les jets</h2>
${tw(["Jet", "Saison", "Cisaillement horizontal", "Cisaillement vertical"], [["Front polaire, côté cyclonique (froid)", "Toute l'année, plus fort en hiver", "20 à 50 kt / 100 NM", "7 à 10 kt / 1 000 ft au-dessus du cœur"], ["Front polaire, côté anticyclonique (chaud)", "—", "15 à 30 kt / 100 NM", "5 à 6 kt / 1 000 ft au-dessous du cœur"], ["Subtropical", "Hiver ; peut disparaître en été", "15 à 20 kt / 100 NM de chaque côté", "3 à 5 kt / 1 000 ft"], ["Est équatorial", "Été boréal seulement, 60 à 90 kt", "Faible", "Faible : peu de CAT"]])}
<p>Le jet subtropical souffle toujours entre le sud-ouest et le nord-ouest, près du FL400. Le jet polaire ondule avec les dépressions et peut prendre une forte composante nord-sud.</p>
<h2>Où est le jet par rapport au front en surface ?</h2>
<ul><li>500 à 900 km <strong>en avant</strong> d'un front chaud.</li><li>250 à 1 000 km <strong>en arrière</strong> d'un front froid, dont la surface est plus raide.</li></ul>
<h2>Deux indices de CAT sur une carte</h2>
<ul><li>Le vent varie d'au moins 20 kt sur 60 NM à niveau constant.</li><li>La température varie d'au moins 5 °C sur 120 NM à niveau constant : le cisaillement vertical dépasse alors environ 5 kt par 1 000 ft.</li></ul>`,
    `<h2>Comparing the jets</h2>
${tw(["Jet", "Season", "Horizontal shear", "Vertical shear"], [["Polar front, cyclonic (cold) side", "All year, stronger in winter", "20 to 50 kt / 100 NM", "7 to 10 kt / 1,000 ft above the core"], ["Polar front, anticyclonic (warm) side", "—", "15 to 30 kt / 100 NM", "5 to 6 kt / 1,000 ft below the core"], ["Subtropical", "Winter; may disappear in summer", "15 to 20 kt / 100 NM on each side", "3 to 5 kt / 1,000 ft"], ["Tropical easterly", "Northern summer only, 60 to 90 kt", "Low", "Low: little CAT"]])}
<p>The subtropical jet always blows from between south-west and north-west, near FL400. The polar jet meanders with the depressions and can take on a strong north-south component.</p>
<h2>Where is the jet relative to the surface front?</h2>
<ul><li>500 to 900 km <strong>ahead</strong> of a warm front.</li><li>250 to 1,000 km <strong>behind</strong> a cold front, whose surface is steeper.</li></ul>
<h2>Two signs of CAT on a chart</h2>
<ul><li>The wind changes by at least 20 kt over 60 NM at constant level.</li><li>The temperature changes by at least 5 °C over 120 NM at constant level: the vertical shear then exceeds about 5 kt per 1,000 ft.</li></ul>`],
    exam: [["Cisaillement et CAT : côté froid (cyclonique) du jet polaire, le plus marqué.", "Shear and CAT: strongest on the cold (cyclonic) side of the polar jet."]],
  },
  "meteo/nuages/nuages": {
    ref: [["050", "119–129 et 137–143"]],
    more: [`<h2>Conditions de vol dans chaque famille</h2>
${tw(["Nuages", "Visibilité interne", "Turbulence", "Givrage"], [["CI, CC, CS", "Plusieurs kilomètres", "Faible, sauf dans l'enclume d'un CB", "Nul ; cristaux dangereux près d'un CB"], ["AS, NS", "Quelques centaines de mètres", "Presque nulle", "Faible à modéré, étendu"], ["ST, SC", "Faible", "Faible, un peu plus dans SC", "Faible à modéré, plus fort au sommet des SC"], ["CU, TCU, CB", "Très faible", "Modérée à forte", "Modéré à fort"]])}
<h2>Quand un nuage peut-il précipiter ?</h2>
<p>Une gouttelette de nuage mesure environ 20 micromètres : elle ne tombe pas. Il faut une épaisseur suffisante pour la faire grossir, de l'ordre de <strong>500 m pour un stratus</strong> et de <strong>1 500 m pour un cumulus ou un altostratus</strong>. Dans l'immense majorité des cas, le sommet du nuage contient de la glace.</p>
${tw(["Précipitation", "Taille", "Nuages"], [["Bruine DZ, neige en grains SG", "&lt; 0,5 mm ; ≤ 1 mm", "ST"], ["Pluie RA, neige SN", "0,5 à 6 mm", "NS, AS"], ["Averses SHRA, SHSN", "Grosses gouttes, flocons", "CU, CB, parfois AC"], ["Granules de glace PL", "&lt; 5 mm", "AS, NS, CU"], ["Grésil GS", "&lt; 5 mm", "CU, CB"], ["Grêle GR", "≥ 5 mm", "CB uniquement"]])}`,
    `<h2>Flight conditions in each family</h2>
${tw(["Clouds", "Visibility inside", "Turbulence", "Icing"], [["CI, CC, CS", "Several kilometres", "Light, except in the anvil of a CB", "None; hazardous ice crystals near a CB"], ["AS, NS", "A few hundred metres", "Almost none", "Light to moderate, extensive"], ["ST, SC", "Poor", "Light, a little more in SC", "Light to moderate, stronger at the top of SC"], ["CU, TCU, CB", "Very poor", "Moderate to severe", "Moderate to severe"]])}
<h2>When can a cloud precipitate?</h2>
<p>A cloud droplet is about 20 micrometres across: it does not fall. It takes enough depth to make it grow, about <strong>500 m for stratus</strong> and <strong>1,500 m for cumulus or altostratus</strong>. In the vast majority of cases the top of the cloud contains ice.</p>
${tw(["Precipitation", "Size", "Clouds"], [["Drizzle DZ, snow grains SG", "&lt; 0.5 mm; ≤ 1 mm", "ST"], ["Rain RA, snow SN", "0.5 to 6 mm", "NS, AS"], ["Showers SHRA, SHSN", "Large drops, flakes", "CU, CB, sometimes AC"], ["Ice pellets PL", "&lt; 5 mm", "AS, NS, CU"], ["Small hail GS", "&lt; 5 mm", "CU, CB"], ["Hail GR", "≥ 5 mm", "CB only"]])}`],
  },
  "meteo/nuages/brouillard": {
    ref: [["050", "130–134 et 275–278"]],
    more: [`<h2>Trois façons d'atteindre la saturation</h2>
${tw(["Mécanisme", "Brouillard obtenu"], [["Refroidissement", "Rayonnement, advection, pente (détente de l'air qui monte)"], ["Apport de vapeur", "Évaporation : fumée de mer, brouillard frontal"], ["Mélange", "Deux masses d'air proches de la saturation, de températures différentes"]])}
<h2>Le brouillard côtier change de côté avec la saison</h2>
<p>Le brouillard d'advection se forme toujours sur la surface la plus froide : <strong>sur la terre en hiver, sur la mer en été</strong>. Le secteur chaud d'une perturbation peut aussi l'étendre à l'intérieur des terres.</p>
<h2>Trois visibilités différentes</h2>
<ul><li><strong>En vol</strong> : estimée par le pilote.</li><li><strong>Au sol</strong> : mesurée ou observée à l'aérodrome.</li><li><strong>Oblique</strong> : vers la piste, le long du plan de descente. Au-dessus d'une couche mince, on voit la piste à la verticale puis on la perd en approche.</li></ul>`,
    `<h2>Three ways to reach saturation</h2>
${tw(["Mechanism", "Resulting fog"], [["Cooling", "Radiation, advection, upslope (expansion of rising air)"], ["Added vapour", "Evaporation: sea smoke, frontal fog"], ["Mixing", "Two nearly saturated air masses at different temperatures"]])}
<h2>Coastal fog changes side with the season</h2>
<p>Advection fog always forms over the colder surface: <strong>over land in winter, over the sea in summer</strong>. The warm sector of a depression can also spread it inland.</p>
<h2>Three different visibilities</h2>
<ul><li><strong>Flight</strong>: estimated by the pilot.</li><li><strong>Ground</strong>: measured or observed at the aerodrome.</li><li><strong>Slant</strong>: towards the runway, along the glide path. Above a shallow layer, the runway is visible from overhead and then lost on approach.</li></ul>`],
  },
  "meteo/systemes/fronts": {
    ref: [["050", "153–181"]],
    more: [`<h2>Lire les instruments au passage d'une perturbation</h2>
<p>Hémisphère Nord, air chaud stable, perturbation venant de l'ouest :</p>
${tw(["Zone", "Pression", "Point de rosée", "Vent", "Visibilité"], [["Tête", "Baisse lente", "Bas", "Sud-est à sud, faible", "Bonne"], ["Corps du front chaud", "Baisse forte", "Monte", "Sud, se renforce", "Baisse à mauvaise"], ["Secteur chaud", "Stable ou légère baisse", "Élevé, stable", "Sud-ouest", "Médiocre, brouillard possible"], ["Front froid", "Hausse brutale", "Chute", "Rotation rapide au nord-ouest, rafales", "Mauvaise puis meilleure"], ["Traîne", "Hausse", "Bas", "Nord-ouest, irrégulier", "Très bonne hors averses"]])}
<p>Le <strong>point de rosée</strong> identifie mieux la masse d'air que la température, qui dépend aussi de l'heure et du soleil.</p>
<h2>Air chaud stable ou instable</h2>
<p>Le nom du front ne suffit pas : c'est la stabilité de l'air chaud soulevé qui décide des nuages. Si l'air chaud est instable, des CB se noient dans le NS du front chaud. Ils sont invisibles à l'œil et s'activent plutôt la nuit, quand la troposphère moyenne se refroidit. Le secteur chaud donne alors des averses et une ligne de grains peut précéder le front froid.</p>`,
    `<h2>Reading the instruments as a depression passes</h2>
<p>Northern hemisphere, stable warm air, depression coming from the west:</p>
${tw(["Zone", "Pressure", "Dew point", "Wind", "Visibility"], [["Head", "Slow fall", "Low", "South-east to south, light", "Good"], ["Warm front rain belt", "Marked fall", "Rises", "South, strengthening", "Falling to poor"], ["Warm sector", "Steady or slight fall", "High, steady", "South-west", "Poor, fog possible"], ["Cold front", "Sharp rise", "Drops", "Rapid veer to north-west, gusts", "Poor then better"], ["Rear", "Rise", "Low", "North-west, irregular", "Very good outside showers"]])}
<p>The <strong>dew point</strong> identifies the air mass better than the temperature, which also depends on the time of day and the sun.</p>
<h2>Stable or unstable warm air</h2>
<p>The name of the front is not enough: the stability of the lifted warm air decides the cloud. If the warm air is unstable, CBs are embedded in the NS of the warm front. They cannot be seen and tend to be more active at night, when the middle troposphere cools. The warm sector then gives showers, and a squall line may run ahead of the cold front.</p>`],
    quiz: [["Quel paramètre suivre pour dater le passage d'un front froid ?", "Le point de rosée et la pression : le premier chute, la seconde remonte brutalement, et le vent tourne au nord-ouest.", "Which parameter should you follow to time the passage of a cold front?", "Dew point and pressure: the first drops, the second rises sharply, and the wind veers to the north-west."]],
  },
  "meteo/systemes/pression": {
    ref: [["050", "31–35, 185–195 et 224–226"]],
    more: [`<h2>Resserrement des isobares : ordres de grandeur</h2>
${tw(["Situation", "Gradient horizontal"], [["Hors perturbation", "1 à 2 hPa / 100 km"], ["Dépression des latitudes moyennes", "3 à 5 hPa / 100 km"], ["Cyclone tropical", "30 à 50 hPa / 100 km"]])}
<h2>Thermique ou dynamique ?</h2>
<ul><li><strong>Thermique</strong> : créé par une surface froide (anticyclone d'hiver en Sibérie) ou chaude (dépression d'été au Sahara). Peu épais, il s'inverse en altitude.</li><li><strong>Dynamique</strong> : créé par la convergence ou la divergence près de la tropopause (Açores, Islande). Il s'étend sur toute la troposphère.</li></ul>
<h2>La goutte froide</h2>
<p>Une poche d'air froid isolée en altitude, parfois invisible sur la carte de surface. Elle se repère à 500 hPa par un minimum fermé de géopotentiel et de température. Elle reste de quelques jours à plus d'une semaine, surtout au printemps et en automne, et donne un temps très instable. Sur la Méditerranée encore chaude d'automne, elle produit les pluies les plus violentes.</p>
<h2>La dépression polaire</h2>
<p>De 100 à 400 km de diamètre, intense, avec une spirale nuageuse, un cœur chaud et parfois un œil comme un cyclone. Sa petite taille la rend difficile à prévoir.</p>`,
    `<h2>Isobar spacing: orders of magnitude</h2>
${tw(["Situation", "Horizontal gradient"], [["Undisturbed area", "1 to 2 hPa / 100 km"], ["Mid-latitude depression", "3 to 5 hPa / 100 km"], ["Tropical cyclone", "30 to 50 hPa / 100 km"]])}
<h2>Thermal or dynamic?</h2>
<ul><li><strong>Thermal</strong>: created by a cold surface (winter high over Siberia) or a hot one (summer low over the Sahara). Shallow, it reverses aloft.</li><li><strong>Dynamic</strong>: created by convergence or divergence near the tropopause (Azores, Iceland). It extends through the whole troposphere.</li></ul>
<h2>The cold pool (cut-off low)</h2>
<p>A pocket of cold air isolated aloft, sometimes invisible on the surface chart. It shows at 500 hPa as a closed minimum of geopotential and temperature. It lasts from a few days to more than a week, mostly in spring and autumn, and gives very unstable weather. Over the Mediterranean, still warm in autumn, it produces the most violent rain.</p>
<h2>The polar low</h2>
<p>100 to 400 km across, intense, with a cloud spiral, a warm core and sometimes an eye like a cyclone. Its small size makes it hard to forecast.</p>`],
    exam: [["Goutte froide : à chercher sur la carte 500 hPa, pas sur la carte de surface.", "Cold pool: look for it on the 500 hPa chart, not on the surface chart."]],
  },
  "meteo/systemes/climatologie": {
    ref: [["050", "63–69, 196–201 et 205–228"]],
    more: [`<h2>Un cyclone en chiffres</h2>
<ul><li>Mer à au moins <strong>26 °C sur 50 m</strong> d'épaisseur, formation surtout entre 5° et 15° de latitude, jamais entre 4° N et 4° S.</li>
<li>Convergence en surface, <strong>divergence en altitude</strong>, faible cisaillement vertical.</li>
<li>Œil : 10 à 15 km en général, de 8 à 200 km selon les cas. Air subsident, chaud et calme. Le vent maximal est dans le mur qui l'entoure.</li>
<li>Pression au centre souvent inférieure à 950 hPa ; onde de tempête de 6 à 7 m dans les cas graves.</li>
<li>Le cœur est <strong>chaud</strong> : une dépression frontale, elle, tire son énergie d'un contraste de masses d'air.</li></ul>
<h3>Où et quand</h3>
${tw(["Bassin", "Saison", "Cyclones par an (≈)"], [["Pacifique Nord-Ouest", "Avril à janvier", "17"], ["Océan Indien Sud", "Octobre à mai", "10"], ["Pacifique Nord-Est", "Mai à novembre", "9"], ["Atlantique Nord", "Juin à novembre", "6"], ["Pacifique Sud-Ouest, Australie", "Octobre à mai", "5"], ["Océan Indien Nord", "Avril à décembre", "2"]])}
<h2>Alizés et front intertropical</h2>
<p>Les cumulus d'alizé ont une base vers 500 à 700 m et un sommet rarement au-dessus de 3 000 m : l'inversion de subsidence les bloque. Vers l'ouest des océans, la couche humide s'épaissit et le plafond de l'inversion monte.</p>`,
    `<h2>A cyclone in figures</h2>
<ul><li>Sea at 26 °C or more <strong>through a depth of 50 m</strong>, formation mostly between 5° and 15° of latitude, never between 4° N and 4° S.</li>
<li>Convergence at the surface, <strong>divergence aloft</strong>, weak vertical shear.</li>
<li>Eye: usually 10 to 15 km across, from 8 to 200 km depending on the case. Sinking, warm, calm air. The strongest wind is in the wall around it.</li>
<li>Central pressure often below 950 hPa; storm surge of 6 to 7 m in severe cases.</li>
<li>The core is <strong>warm</strong>, whereas a frontal depression draws its energy from a contrast between air masses.</li></ul>
<h3>Where and when</h3>
${tw(["Basin", "Season", "Cyclones per year (≈)"], [["North-west Pacific", "April to January", "17"], ["South Indian Ocean", "October to May", "10"], ["North-east Pacific", "May to November", "9"], ["North Atlantic", "June to November", "6"], ["South-west Pacific, Australia", "October to May", "5"], ["North Indian Ocean", "April to December", "2"]])}
<h2>Trade winds and the intertropical front</h2>
<p>Trade wind cumulus has a base around 500 to 700 m and tops rarely above 3,000 m: the subsidence inversion holds it down. Towards the western side of the oceans the moist layer deepens and the inversion rises.</p>`],
    quiz: [["Pourquoi le centre d'un cyclone est-il dégagé ?", "L'air y descend et se réchauffe : c'est une subsidence au milieu des ascendances du mur.", "Why is the centre of a cyclone clear?", "Air sinks and warms there: it is subsidence in the middle of the ascending air of the wall."]],
  },
  "meteo/phenomenes/givrage": {
    ref: [["050", "231–244"]],
    more: [`<h2>Mesurer la sévérité</h2>
${tw(["", "Eau surfondue", "Pour le pilote (OACI)"], [["Faible", "&lt; 0,6 g/m³", "En dessous du givrage modéré"], ["Modéré", "0,6 à 1,2 g/m³", "Un changement de cap ou d'altitude est souhaitable"], ["Fort", "&gt; 1,2 g/m³", "Un changement immédiat est indispensable"]])}
<p>L'essentiel du givrage se rencontre entre 0 et −18 °C en air stable, entre 0 et −30 °C en air instable, où les ascendances transportent l'eau surfondue plus haut.</p>
<h2>Givrage par cristaux de glace</h2>
<ul><li>Vers 30° N – 30° S surtout, au-dessus de zones de pluie forte et dans des nuages denses d'apparence cirriforme, restes d'un amas orageux.</li>
<li>L'écho radar est faible au niveau de vol, fort en dessous : incliner l'antenne vers le bas pour le voir.</li>
<li>Risques : sondes Pitot bouchées, perte de poussée. Aucun dépôt sur la cellule n'avertit l'équipage.</li>
<li>Conduite : contourner à 30 NM au moins du cœur, ne pas survoler la cellule, sortir de la zone et le signaler.</li></ul>
<h2>Deux givrages qu'on oublie</h2>
<ul><li><strong>Carburant froid</strong> : après un long vol, les réservoirs restent sous 0 °C. Pluie ou air humide gèlent sur l'aile à l'escale, même par température positive.</li>
<li><strong>Carburateur</strong> : de −5 à +20 °C, parfois +30 °C, en air humide et à puissance réduite. En descente, l'hélice continue de tourner et masque l'arrêt du moteur.</li></ul>`,
    `<h2>Measuring severity</h2>
${tw(["", "Supercooled water", "For the pilot (ICAO)"], [["Light", "&lt; 0.6 g/m³", "Less than moderate icing"], ["Moderate", "0.6 to 1.2 g/m³", "A change of heading or altitude is desirable"], ["Severe", "&gt; 1.2 g/m³", "An immediate change is essential"]])}
<p>Most icing occurs between 0 and −18 °C in stable air, between 0 and −30 °C in unstable air, where updraughts carry supercooled water higher.</p>
<h2>Ice crystal icing</h2>
<ul><li>Mostly within 30° N – 30° S, above areas of heavy rain and in dense cirrus-like cloud left by a storm cluster.</li>
<li>The radar echo is weak at flight level and strong below: tilt the antenna down to see it.</li>
<li>Risks: blocked pitot probes, thrust loss. No deposit on the airframe warns the crew.</li>
<li>Action: pass at least 30 NM from the core, do not overfly the cell, leave the area and report it.</li></ul>
<h2>Two forgotten kinds of icing</h2>
<ul><li><strong>Cold-soaked fuel</strong>: after a long flight the tanks stay below 0 °C. Rain or moist air freezes on the wing during the turnaround, even with a positive outside temperature.</li>
<li><strong>Carburettor</strong>: from −5 to +20 °C, sometimes +30 °C, in moist air at reduced power. In descent the propeller keeps turning and hides the engine failure.</li></ul>`],
  },
  "meteo/phenomenes/orages": {
    ref: [["050", "248–267 et 292–296"]],
    more: [`<h2>D'où viennent les cisaillements de vent ?</h2>
${tw(["Phénomène", "Part des cas étudiés"], [["Orages, rafales descendantes, fronts de rafales", "50 %"], ["Averses de pluie ou de neige", "15 %"], ["Fronts", "15 %"], ["Vent fort en surface", "5 %"], ["Jet de basse altitude", "5 %"], ["Inversion, brise de mer, autres", "10 %"]])}
<h2>Ordres de grandeur</h2>
<ul><li><strong>Front de rafales</strong> : jusqu'à 20 km devant l'orage aux latitudes moyennes, 35 km sous les tropiques. Épaisseur jusqu'à 1 000 m, vent supérieur à 50 kt, rotation pouvant atteindre 180°.</li>
<li><strong>Rafale descendante</strong> : plus de 720 ft/min à 300 ft du sol. Moins de 5 min pour une microrafale, 5 à 30 min pour une macrorafale.</li>
<li><strong>Supercellule</strong> : cellule unique de 30 à 50 km, ascendance de plus de 40 m/s. Elle dévie à droite du vent moyen dans l'hémisphère Nord.</li></ul>
<h2>La foudre et l'avion</h2>
<p>Le sommet du CB, en cristaux, est chargé positivement ; la région voisine de 0 °C l'est négativement. L'avion se charge par frottement avec les particules et peut déclencher l'éclair. Conséquences : perforations ponctuelles, radôme endommagé, éblouissement, parasites en HF, compas perturbé. Le <strong>feu de Saint-Elme</strong> sur le pare-brise annonce un champ électrique fort.</p>
<h2>Les pièges du radar</h2>
<ul><li>La grêle sèche renvoie peu ; dès qu'elle fond en surface, son écho devient très fort.</li><li>À inclinaison fixe, une cellule semble s'affaiblir quand on s'en approche : le faisceau vise de plus en plus haut, dans la glace.</li><li>Une zone noire derrière un écho fort n'est pas une zone libre.</li></ul>`,
    `<h2>Where does wind shear come from?</h2>
${tw(["Phenomenon", "Share of the cases studied"], [["Thunderstorms, downbursts, gust fronts", "50 %"], ["Rain or snow showers", "15 %"], ["Fronts", "15 %"], ["Strong surface wind", "5 %"], ["Low-level jet", "5 %"], ["Inversion, sea breeze, other", "10 %"]])}
<h2>Orders of magnitude</h2>
<ul><li><strong>Gust front</strong>: up to 20 km ahead of the storm at mid-latitudes, 35 km in the tropics. Up to 1,000 m deep, wind above 50 kt, direction change of up to 180°.</li>
<li><strong>Downburst</strong>: more than 720 ft/min at 300 ft above the ground. Less than 5 min for a microburst, 5 to 30 min for a macroburst.</li>
<li><strong>Supercell</strong>: a single cell 30 to 50 km across, updraught above 40 m/s. It moves to the right of the mean wind in the northern hemisphere.</li></ul>
<h2>Lightning and the aircraft</h2>
<p>The top of the CB, made of crystals, is positively charged; the region near 0 °C is negatively charged. The aircraft charges up by friction with particles and can trigger the flash. Consequences: small punctures, damaged radome, dazzle, HF interference, disturbed compass. <strong>St Elmo's fire</strong> on the windshield shows a strong electric field.</p>
<h2>Radar traps</h2>
<ul><li>Dry hail reflects little; once its surface melts, its echo becomes very strong.</li><li>At constant tilt, a cell seems to weaken as you approach: the beam points higher and higher, into the ice.</li><li>A black area behind a strong echo is not a clear area.</li></ul>`],
    exam: [["Microrafale : moins de 4 km et moins de 5 min ; macrorafale : plus de 4 km, 5 à 30 min.", "Microburst: less than 4 km and less than 5 min; macroburst: more than 4 km, 5 to 30 min."]],
  },
  "meteo/phenomenes/turbulence": {
    ref: [["050", "78–84, 245–247 et 325–326"]],
    more: [`<h2>Turbulence convective : l'heure compte</h2>
<p>Elle apparaît en fin de matinée au-dessus des sols qui chauffent vite (sable, roche, zones bâties), culmine en milieu ou fin d'après-midi et cesse une à deux heures avant le coucher du soleil. Un lac ou une forêt donnent au contraire de l'air calme ou descendant. Au-dessus du sommet des cumulus, l'air est en général calme.</p>
<h2>Turbulence orographique : trois conditions</h2>
<ul><li>Un vent d'au moins 20 kt.</li><li>La stabilité : l'air instable renforce la turbulence, l'air stable crée des ondes.</li><li>La forme du relief : une pente raide sous le vent donne les tourbillons les plus forts.</li></ul>
<h2>Cendres volcaniques : qui informe ?</h2>
<p>Neuf centres VAAC couvrent le monde : Anchorage, Buenos Aires, Darwin, Londres, Montréal, Tokyo, Toulouse, Washington, Wellington. Leurs cartes distinguent les concentrations de 200 à 2 000, de 2 000 à 4 000 et de plus de 4 000 µg/m³. Le SIGMET VA est valable 6 h.</p>`,
    `<h2>Convective turbulence: the time of day matters</h2>
<p>It appears in late morning over surfaces that heat quickly (sand, rock, built-up areas), peaks in mid to late afternoon and ends one or two hours before sunset. A lake or a forest gives calm or sinking air instead. Above the cumulus tops the air is usually smooth.</p>
<h2>Orographic turbulence: three conditions</h2>
<ul><li>A wind of at least 20 kt.</li><li>Stability: unstable air strengthens the turbulence, stable air creates waves.</li><li>The shape of the terrain: a steep lee slope gives the strongest eddies.</li></ul>
<h2>Volcanic ash: who informs?</h2>
<p>Nine VAACs cover the world: Anchorage, Buenos Aires, Darwin, London, Montreal, Tokyo, Toulouse, Washington, Wellington. Their charts separate concentrations of 200 to 2,000, 2,000 to 4,000 and more than 4,000 µg/m³. The VA SIGMET is valid for 6 h.</p>`],
  },
  "meteo/information/metar-taf": {
    ref: [["050", "281–335"]],
    more: [`<h2>Quelles couches de nuages figurent dans un METAR ?</h2>
<ol><li>La plus basse, quelle que soit son étendue.</li><li>La suivante si elle couvre plus de 2 octas (SCT ou plus).</li><li>La suivante si elle couvre plus de 4 octas (BKN ou OVC).</li><li>Les CB et TCU, toujours.</li></ol>
<h2>METAR et message local (ATIS) : pas les mêmes mesures</h2>
${tw(["", "METAR, SPECI", "MET REPORT, ATIS"], [["Vent", "Moyenne 10 min, nord vrai", "Moyenne 2 min, nord magnétique"], ["RVR", "Moyenne 10 min", "Moyenne 1 min"], ["Visibilité", "Dominante sur l'aérodrome", "Représentative de la piste"], ["Nuages", "Sur l'aérodrome et ses abords", "Zone de toucher"]])}
<h2>SIGMET, AIRMET, GAMET</h2>
${tw(["Message", "Contenu", "Validité"], [["SIGMET", "Phénomènes dangereux pour tous", "4 h ; 6 h pour cendres et cyclones"], ["AIRMET", "Phénomènes modérés non prévus par le GAMET, sous le FL100 (FL150 en montagne)", "6 h au plus, 4 h de préférence"], ["GAMET", "Prévision de zone pour le vol à basse hauteur, en deux sections", "6 h"]])}
<p>Seuils d'un AIRMET : vent de surface moyen supérieur à 30 kt, visibilité inférieure à 5 000 m, nuages BKN ou OVC sous 1 000 ft, givrage, turbulence ou ondes modérés, orages isolés ou occasionnels.</p>
<h2>Groupes d'évolution</h2>
<p>PROB30 ou PROB40 peut précéder TEMPO, jamais BECMG ni FM. Une probabilité de 50 % ou plus n'est pas codée : on emploie directement BECMG, TEMPO ou FM.</p>`,
    `<h2>Which cloud layers appear in a METAR?</h2>
<ol><li>The lowest, whatever its extent.</li><li>The next one if it covers more than 2 oktas (SCT or more).</li><li>The next one if it covers more than 4 oktas (BKN or OVC).</li><li>CB and TCU, always.</li></ol>
<h2>METAR and local report (ATIS): different measurements</h2>
${tw(["", "METAR, SPECI", "MET REPORT, ATIS"], [["Wind", "10-min mean, true north", "2-min mean, magnetic north"], ["RVR", "10-min mean", "1-min mean"], ["Visibility", "Prevailing over the aerodrome", "Representative of the runway"], ["Cloud", "Over the aerodrome and its vicinity", "Touchdown zone"]])}
<h2>SIGMET, AIRMET, GAMET</h2>
${tw(["Message", "Content", "Validity"], [["SIGMET", "Phenomena hazardous to all aircraft", "4 h; 6 h for ash and cyclones"], ["AIRMET", "Moderate phenomena not in the GAMET, below FL100 (FL150 in mountains)", "6 h at most, 4 h preferred"], ["GAMET", "Area forecast for low-level flights, in two sections", "6 h"]])}
<p>AIRMET thresholds: mean surface wind above 30 kt, visibility below 5,000 m, BKN or OVC cloud below 1,000 ft, moderate icing, turbulence or mountain waves, isolated or occasional thunderstorms.</p>
<h2>Change groups</h2>
<p>PROB30 or PROB40 may precede TEMPO, never BECMG or FM. A probability of 50 % or more is not coded: BECMG, TEMPO or FM is used directly.</p>`],
    exam: [["VC : phénomène entre environ 8 et 16 km de l'aérodrome.", "VC: phenomenon between about 8 and 16 km from the aerodrome."]],
    quiz: [["METAR : 24015KT. Tour : 15 kt de même direction moyenne. Déclinaison 10° Ouest. Quelle direction la tour annonce-t-elle ?", "250° : le METAR est en nord vrai, la tour en nord magnétique (240 + 10).", "METAR: 24015KT. Tower: same wind, 15 kt. Variation 10° West. Which direction does the tower report?", "250°: the METAR uses true north, the tower magnetic north (240 + 10)."]],
  },
  "navgen/terre/forme-coordonnees": {
    ref: [["061", "7–15 et 29–32"]],
    more: [`<h2>Les ordres de grandeur du globe</h2>
<ul><li>Circonférence : 360 × 60 = <strong>21 600 NM</strong>, soit environ 40 000 km. Rayon moyen : 6 367 km ≈ 3 438 NM.</li>
<li>L'axe de rotation fait <strong>66,5°</strong> avec le plan de l'écliptique ; l'équateur fait donc 23,5° avec ce plan. Cette inclinaison crée les saisons, pas la distance au Soleil.</li></ul>
<h2>Saisons et parallèles remarquables</h2>
${tw(["Moment", "Déclinaison du Soleil", "Conséquence"], [["Équinoxes", "0°", "Jour et nuit de 12 h partout"], ["Solstice de juin", "23,5° N", "Soleil au zénith du tropique du Cancer ; jour continu au nord de 66,5° N"], ["Solstice de décembre", "23,5° S", "Zénith du tropique du Capricorne ; nuit continue au nord de 66,5° N"]])}`,
    `<h2>Orders of magnitude for the globe</h2>
<ul><li>Circumference: 360 × 60 = <strong>21,600 NM</strong>, about 40,000 km. Mean radius: 6,367 km ≈ 3,438 NM.</li>
<li>The spin axis makes <strong>66.5°</strong> with the plane of the ecliptic, so the equator makes 23.5° with it. This tilt creates the seasons, not the distance from the Sun.</li></ul>
<h2>Seasons and special parallels</h2>
${tw(["Time", "Declination of the Sun", "Consequence"], [["Equinoxes", "0°", "12 h of day and 12 h of night everywhere"], ["June solstice", "23.5° N", "Sun overhead the tropic of Cancer; continuous day north of 66.5° N"], ["December solstice", "23.5° S", "Overhead the tropic of Capricorn; continuous night north of 66.5° N"]])}`],
  },
  "navgen/terre/directions": {
    ref: [["061", "16–21"]],
    more: [`<h2>Une seule formule, avec des signes</h2>
<div class="formula">vrai = compas + déviation + déclinaison   (Est positif, Ouest négatif)</div>
<p>Exemple : cap compas 248°, déviation −3°, déclinaison +5° : 248 − 3 + 5 = <strong>250° vrai</strong>.</p>
<h2>Pourquoi la déviation change</h2>
<ul><li>Avec le <strong>cap</strong> : les masses de fer de l'avion tournent avec lui par rapport à l'aiguille.</li><li>Avec la <strong>latitude</strong> : plus la composante horizontale du champ terrestre est faible, plus le champ parasite de l'avion pèse.</li></ul>
<p>La régulation du compas consiste à placer l'avion sur plusieurs caps connus, à compenser, puis à inscrire les écarts restants sur la table de déviation. Elle se refait après un foudroiement, un changement d'équipement ou un long stationnement au même cap.</p>`,
    `<h2>One formula, with signs</h2>
<div class="formula">true = compass + deviation + variation   (East positive, West negative)</div>
<p>Example: compass heading 248°, deviation −3°, variation +5°: 248 − 3 + 5 = <strong>250° true</strong>.</p>
<h2>Why deviation changes</h2>
<ul><li>With <strong>heading</strong>: the iron in the aircraft turns with it relative to the needle.</li><li>With <strong>latitude</strong>: the weaker the horizontal component of the Earth's field, the more the stray field of the aircraft matters.</li></ul>
<p>A compass swing places the aircraft on several known headings, compensates, then records what is left on the deviation card. It is repeated after a lightning strike, an equipment change or a long stay on the same heading.</p>`],
  },
  "navgen/terre/temps": {
    ref: [["061", "135–156"]],
    more: [`<h2>Deux formules sans piège de signe</h2>
<div class="formula">UTC = heure locale + longitude Ouest / 15   ·   UTC = heure locale − longitude Est / 15</div>
<p>Si le résultat dépasse 24 h, retrancher 24 h et ajouter un jour ; s'il est négatif, ajouter 24 h et retrancher un jour. Exemple : 05 h locale le 12, par 120° E : 05 − 8 = −3, donc <strong>21 h UTC le 11</strong>.</p>
<h2>Lever du Soleil : pourquoi −0° 50′</h2>
<p>La réfraction relève l'image du Soleil de 34′ et son rayon apparent est de 16′. Au lever et au coucher, son centre est donc 50′ sous l'horizon. Le crépuscule civil dure le temps de passer de −0° 50′ à −6°.</p>
<h2>Ce qui change la durée</h2>
<ul><li><strong>Latitude</strong> : à l'équateur, le Soleil descend presque à la verticale et le crépuscule dure un peu plus de 20 min. Il s'allonge vers les pôles et peut durer toute la nuit en été.</li>
<li><strong>Altitude</strong> : l'horizon visible s'abaisse d'environ 3,5° au FL350. Au FL300, aux latitudes moyennes, le Soleil se lève une demi-heure plus tôt et se couche une demi-heure plus tard qu'au sol.</li></ul>
<p>Les tables sont calculées pour Greenwich : l'heure lue est l'heure locale moyenne de n'importe quel point à la même latitude. La figure « Durée du jour et crépuscule civil » refait le calcul.</p>`,
    `<h2>Two formulas without a sign trap</h2>
<div class="formula">UTC = local mean time + West longitude / 15   ·   UTC = local mean time − East longitude / 15</div>
<p>If the result is more than 24 h, subtract 24 h and add a day; if it is negative, add 24 h and subtract a day. Example: 0500 LMT on the 12th at 120° E: 05 − 8 = −3, so <strong>2100 UTC on the 11th</strong>.</p>
<h2>Sunrise: why −0° 50′</h2>
<p>Refraction raises the image of the Sun by 34′ and its apparent radius is 16′. At sunrise and sunset its centre is therefore 50′ below the horizon. Civil twilight lasts for the time it takes to go from −0° 50′ to −6°.</p>
<h2>What changes the duration</h2>
<ul><li><strong>Latitude</strong>: at the equator the Sun goes down almost vertically and twilight lasts a little over 20 min. It gets longer towards the poles and can last all night in summer.</li>
<li><strong>Altitude</strong>: the visible horizon drops by about 3.5° at FL350. At FL300, at mid-latitudes, the Sun rises half an hour earlier and sets half an hour later than on the ground.</li></ul>
<p>The tables are computed for Greenwich: the time read is the local mean time of any point at the same latitude. The figure “Day length and civil twilight” does the calculation.</p>`],
    quiz: [["Il est 23 h UTC le 3 mars. Heure locale moyenne et date par 150° E ?", "23 + 10 = 33 h, soit 09 h le 4 mars.", "It is 2300 UTC on 3 March. Local mean time and date at 150° E?", "23 + 10 = 33 h, that is 0900 on 4 March."]],
  },
  "navgen/cartes/projections": {
    ref: [["061", "97–116"]],
    more: [`<h2>Trois cartes, une seule famille</h2>
<p>Mercator et stéréographique polaire sont les deux cas limites de la projection conique : le parallèle d'origine est à 0° (n = 0) ou à 90° (n = 1). Entre les deux, on a une carte de Lambert.</p>
${tw(["À savoir calculer", "Relation"], [["Convergence de la carte", "Δg × n, avec n = sin(parallèle d'origine)"], ["Parallèle d'origine", "≈ moyenne des deux parallèles standards"], ["Route vraie le long d'une droite", "varie de n degrés par degré de longitude"], ["Droite et loxodromie", "écart de ½ convergence aux extrémités, nul au milieu"], ["Échelle de Mercator", "E₁ · cos L₁ = E₂ · cos L₂"]])}
<h3>Exemples</h3>
<ul><li>Lambert, parallèles standards 30° N et 60° N : origine ≈ 45° N, n = 0,71. Sur 40° de longitude, la route le long d'une droite change de 28°.</li>
<li>Mercator au 1/1 000 000 à l'équateur : à 60°, cos 60° = 0,5, donc 1/500 000. L'échelle a doublé.</li>
<li>Entre 20° N et 20° S, l'échelle de Mercator varie de 6 % au plus.</li></ul>`,
    `<h2>Three charts, one family</h2>
<p>Mercator and polar stereographic are the two limiting cases of the conical projection: the parallel of origin is at 0° (n = 0) or 90° (n = 1). In between you get a Lambert chart.</p>
${tw(["Know how to compute", "Relation"], [["Chart convergency", "ch.long × n, with n = sin(parallel of origin)"], ["Parallel of origin", "≈ mean of the two standard parallels"], ["True track along a straight line", "changes by n degrees per degree of longitude"], ["Straight line and rhumb line", "½ convergency apart at the ends, zero in the middle"], ["Mercator scale", "S₁ · cos L₁ = S₂ · cos L₂"]])}
<h3>Examples</h3>
<ul><li>Lambert, standard parallels 30° N and 60° N: origin ≈ 45° N, n = 0.71. Over 40° of longitude, the track along a straight line changes by 28°.</li>
<li>Mercator 1:1,000,000 at the equator: at 60°, cos 60° = 0.5, so 1:500,000. The scale has doubled.</li>
<li>Between 20° N and 20° S, the Mercator scale varies by 6 % at most.</li></ul>`],
    quiz: [["Lambert, n = 0,8. Une droite part de A en route 060° et arrive en B 25° plus à l'est (hémisphère Nord). Route en B ? Route loxodromique ?", "Convergence 25 × 0,8 = 20° : route 080° en B, loxodromie 070°.", "Lambert, n = 0.8. A straight line leaves A on track 060° and reaches B 25° further east (northern hemisphere). Track at B? Rhumb line track?", "Convergency 25 × 0.8 = 20°: track 080° at B, rhumb line 070°."]],
  },
  "navgen/cartes/echelle": {
    ref: [["061", "80–81, 99–100 et 117–131"]],
    more: [`<h2>Retrouver l'échelle à partir de deux points</h2>
<ol><li>Calculer la distance sur la Terre : Δ latitude en minutes, ou Δ longitude × cos L.</li><li>La convertir : 1 NM = 185 200 cm.</li><li>Diviser par la longueur mesurée.</li></ol>
<p>Exemple : deux points à 60° N, 20° de longitude d'écart, à 10 cm sur la carte. Distance : 1 200 × 0,5 = 600 NM = 111 120 000 cm. Échelle ≈ <strong>1/11 100 000</strong> à cette latitude.</p>
<h2>Lire le relief</h2>
<ul><li><strong>Courbes de niveau</strong> : précises sur la forme et la pente (serrées = raide), mais elles chargent la carte.</li><li><strong>Teintes hypsométriques</strong> : une couleur par tranche d'altitude ; lecture rapide, mais une même teinte cache plusieurs centaines de mètres d'écart.</li><li><strong>Cotes</strong> : altitude exacte d'un sommet.</li></ul>
<h2>Porter un relèvement</h2>
<p>Un radial VOR se trace à partir du nord magnétique <strong>de la station</strong>, déjà indiqué par sa rose. Un relèvement ADF est mesuré à bord : on ajoute le cap et on applique la déclinaison <strong>de l'avion</strong>.</p>`,
    `<h2>Finding the scale from two points</h2>
<ol><li>Compute the Earth distance: ch.lat in minutes, or ch.long × cos L.</li><li>Convert it: 1 NM = 185,200 cm.</li><li>Divide by the measured length.</li></ol>
<p>Example: two points at 60° N, 20° of longitude apart, 10 cm apart on the chart. Distance: 1,200 × 0.5 = 600 NM = 111,120,000 cm. Scale ≈ <strong>1:11,100,000</strong> at that latitude.</p>
<h2>Reading relief</h2>
<ul><li><strong>Contour lines</strong>: accurate for shape and slope (close together = steep), but they load the chart.</li><li><strong>Layer tints</strong>: one colour per altitude band; quick to read, but a single tint hides differences of several hundred metres.</li><li><strong>Spot heights</strong>: exact elevation of a summit.</li></ul>
<h2>Plotting a bearing</h2>
<p>A VOR radial is drawn from the magnetic north <strong>of the station</strong>, already shown by its rose. An ADF bearing is measured on board: add the heading and apply the variation <strong>at the aircraft</strong>.</p>`],
  },
  "navgen/cartes/grille": { ref: [["061", "103–107"]] },
  "navgen/magnetisme/champ": { ref: [["061", "16–21"]] },
  "navgen/estime/un-sur-soixante": {
    ref: [["061", "26–28, 63–64 et 77–79"]],
    more: [`<h2>La méthode du double de l'erreur</h2>
<ol><li>Au premier repère, mesurer l'écart et calculer l'erreur de route A.</li><li>Corriger de <strong>2 × A</strong> : on retrouve la route après la même distance que celle déjà parcourue.</li><li>Une fois sur la route, reprendre A dans l'autre sens et garder ce cap.</li></ol>
<p>Exemple : 4 NM à gauche après 60 NM, soit A = 4°. Corriger de 8° à droite pendant 60 NM, puis revenir de 4° à gauche. Avant le départ, tracer sur la carte deux lignes à 5° et 10° de part et d'autre de la route permet de lire A sans calcul.</p>
<h2>Estimer une distance à l'œil</h2>
<div class="formula">distance (NM) ≈ hauteur (ft) / (100 × angle sous l'horizon (°))</div>
<p>Un repère vu 3° sous l'horizon depuis 3 000 ft de hauteur est à environ 10 NM. L'erreur sur l'angle rend la méthode très approximative.</p>`,
    `<h2>The double track error method</h2>
<ol><li>At the first landmark, measure the offset and compute the track error A.</li><li>Correct by <strong>2 × A</strong>: you regain track after the same distance as already flown.</li><li>Once on track, take A back the other way and hold that heading.</li></ol>
<p>Example: 4 NM left after 60 NM, so A = 4°. Turn 8° right for 60 NM, then 4° back to the left. Before departure, drawing lines at 5° and 10° on either side of the track lets you read A without a calculation.</p>
<h2>Judging a distance by eye</h2>
<div class="formula">distance (NM) ≈ height (ft) / (100 × angle below the horizon (°))</div>
<p>A landmark seen 3° below the horizon from a height of 3,000 ft is about 10 NM away. The error on the angle makes the method very approximate.</p>`],
  },
  "navgen/estime/calculs": {
    ref: [["061", "30, 34–45 et 53–54"]],
    more: [`<h2>Arriver à une heure imposée</h2>
<p>À distance égale, vitesse et temps sont inversement proportionnels :</p><div class="formula">nouvelle GS = GS × temps prévu / nouveau temps</div>
<p>Exemple : 120 NM à 480 kt = 15 min. Le contrôle demande 2 min de plus : 480 × 15 / 17 ≈ <strong>424 kt</strong>. Réduire la vitesse du même pourcentage que l'allongement du temps (2/15 = 13 %, soit 416 kt) est une approximation : elle ferait arriver une vingtaine de secondes trop tard.</p>
<h2>Monter en gardant un paramètre constant</h2>
${tw(["Constant", "CAS", "TAS", "Mach"], [["CAS", "=", "augmente", "augmente"], ["Mach (sous la tropopause)", "diminue", "diminue", "="], ["TAS", "diminue", "=", "augmente"]])}
<p>En descente, tout s'inverse. Mach, CAS et niveau de vol sont liés <strong>sans la température</strong> : deux d'entre eux donnent le troisième. La température n'intervient que pour la TAS. Exemples : M 0,80 au FL370 correspond à une CAS d'environ 260 kt ; 289 kt au FL290, à M 0,75.</p>`,
    `<h2>Arriving at a required time</h2>
<p>Over the same distance, speed and time are inversely proportional:</p><div class="formula">new GS = GS × planned time / new time</div>
<p>Example: 120 NM at 480 kt = 15 min. ATC asks for 2 min more: 480 × 15 / 17 ≈ <strong>424 kt</strong>. Reducing the speed by the same percentage as the time increase (2/15 = 13 %, that is 416 kt) is an approximation: it would make you arrive about twenty seconds late.</p>
<h2>Climbing with one parameter constant</h2>
${tw(["Constant", "CAS", "TAS", "Mach"], [["CAS", "=", "increases", "increases"], ["Mach (below the tropopause)", "decreases", "decreases", "="], ["TAS", "decreases", "=", "increases"]])}
<p>In descent everything reverses. Mach, CAS and flight level are linked <strong>without temperature</strong>: two of them give the third. Temperature matters only for TAS. Examples: M 0.80 at FL370 is a CAS of about 260 kt; 289 kt at FL290 is M 0.75.</p>`],
  },
  "navgen/estime/position": {
    ref: [["061", "63–64, 73–84 et 127–131"]],
    more: [`<h2>Choisir sa ligne de position</h2>
<ul><li><strong>Perpendiculaire à la route</strong> : elle donne l'heure de passage, donc la vitesse sol et l'estimée. Elle ne dit rien de l'écart latéral.</li><li><strong>Parallèle à la route</strong> : elle confirme que l'on suit la route. Elle ne dit rien de l'avancement.</li></ul>
<p>L'incertitude d'une position estimée est un cercle dont le rayon grandit avec le temps depuis le dernier point sûr.</p>
<h2>Position incertaine : dans l'ordre</h2>
<ol><li>Noter l'heure, garder un cap et un niveau stables, tenir l'avion d'abord.</li><li>Contrôler le directionnel avec le compas de secours.</li><li>Appeler le contrôle et utiliser les aides radio.</li><li>Estimer la distance depuis le dernier point sûr et comparer <strong>du sol vers la carte</strong>.</li><li>Carburant bas et pas de contact : « PAN PAN » sur 121,5 MHz.</li></ol>
<h2>Décider d'un déroutement</h2>
<p>Quatre questions : l'aérodrome est-il ouvert ? la météo le permet-elle ? le carburant suffit-il ? l'avion est-il en état ? Ensuite seulement : route, distance, heure d'arrivée, altitude de sécurité, contrôle.</p>`,
    `<h2>Choosing a position line</h2>
<ul><li><strong>Perpendicular to the track</strong>: it gives the time of passage, so the ground speed and the estimate. It says nothing about the lateral error.</li><li><strong>Parallel to the track</strong>: it confirms you are following the track. It says nothing about progress.</li></ul>
<p>The uncertainty of an estimated position is a circle whose radius grows with the time since the last fix.</p>
<h2>Unsure of position: in this order</h2>
<ol><li>Note the time, hold a steady heading and level, fly the aircraft first.</li><li>Check the direction indicator against the standby compass.</li><li>Call ATC and use radio aids.</li><li>Estimate the distance from the last fix and compare <strong>from the ground to the chart</strong>.</li><li>Low fuel and no contact: “PAN PAN” on 121.5 MHz.</li></ol>
<h2>Deciding to divert</h2>
<p>Four questions: is the aerodrome open? does the weather allow it? is there enough fuel? is the aircraft fit? Only then: track, distance, ETA, safe altitude, ATC.</p>`],
  },
  "radionav/bases/propagation": {
    ref: [["062", "7–30"]],
    more: [`<h2>Distance de saut et zone de silence</h2>
<ul><li><strong>Distance de saut</strong> : de l'émetteur au premier point où l'onde de ciel revient au sol.</li><li><strong>Zone de silence</strong> : de la fin de l'onde de sol à ce premier retour. Rien n'y est reçu. Elle s'élargit quand la réflexion se fait plus haut.</li></ul>
<h2>Évanouissement (fading)</h2>
<p>Le récepteur capte à la fois l'onde de sol et l'onde de ciel, ou deux ondes de ciel. Les trajets n'ont pas la même longueur : les ondes s'ajoutent ou s'annulent. Le phénomène est maximal à l'aube et au crépuscule, quand l'ionosphère change le plus vite.</p>
<h2>Ce qui affaiblit l'onde de sol</h2>
<p>La fréquence, d'abord : plus elle est haute, plus la perte est forte. Ensuite la nature du terrain : un sol sec ou gelé conduit mal, la mer conduit bien.</p>
<h2>Antennes et polarisation</h2>
${tw(["Moyen", "Polarisation", "Antenne à bord"], [["NDB/ADF", "Verticale", "Cadre + antenne de lever de doute"], ["VHF COM, VDF, DME, SSR", "Verticale", "Lame ou ailette"], ["VOR, ILS", "Horizontale", "Dipôle horizontal"], ["GNSS", "Circulaire", "Plaque sur le dessus du fuselage"]])}
<p>Un dipôle mesure une demi-longueur d'onde. À 127 MHz, λ = 2,36 m : le dipôle fait 1,18 m, et un simple quart d'onde de 59 cm suffit quand le métal de l'avion sert de plan de masse. Une antenne masquée par une aile ou le train perd le signal en virage.</p>
<h2>Doppler : seule compte la vitesse radiale</h2>
<p>Un mobile qui passe perpendiculairement à la ligne de visée ne crée aucun décalage de fréquence, même s'il va vite.</p>`,
    `<h2>Skip distance and dead space</h2>
<ul><li><strong>Skip distance</strong>: from the transmitter to the first point where the sky wave comes back to the ground.</li><li><strong>Dead space</strong>: from the end of the ground wave to that first return. Nothing is received there. It widens when reflection takes place higher up.</li></ul>
<h2>Fading</h2>
<p>The receiver picks up the ground wave and the sky wave together, or two sky waves. The paths differ in length, so the waves add up or cancel. The effect is greatest at dawn and dusk, when the ionosphere changes fastest.</p>
<h2>What weakens the ground wave</h2>
<p>Frequency first: the higher it is, the greater the loss. Then the ground itself: dry or frozen soil conducts badly, the sea conducts well.</p>
<h2>Antennas and polarisation</h2>
${tw(["Aid", "Polarisation", "Airborne antenna"], [["NDB/ADF", "Vertical", "Loop + sense antenna"], ["VHF COM, VDF, DME, SSR", "Vertical", "Blade or fin"], ["VOR, ILS", "Horizontal", "Horizontal dipole"], ["GNSS", "Circular", "Patch on top of the fuselage"]])}
<p>A dipole is half a wavelength long. At 127 MHz, λ = 2.36 m: the dipole is 1.18 m, and a quarter wave of 59 cm is enough when the metal of the aircraft acts as a ground plane. An antenna masked by a wing or the gear loses the signal in a turn.</p>
<h2>Doppler: only the radial speed counts</h2>
<p>A target passing at right angles to the line of sight creates no frequency shift, however fast it goes.</p>`],
    quiz: [["Onde de sol jusqu'à 60 NM, premier retour de l'onde de ciel à 500 NM. Zone de silence ? Distance de saut ?", "Zone de silence : 440 NM. Distance de saut : 500 NM.", "Ground wave out to 60 NM, first sky wave return at 500 NM. Dead space? Skip distance?", "Dead space: 440 NM. Skip distance: 500 NM."]],
  },
  "radionav/moyens/ndb-adf": {
    ref: [["062", "39–59"]],
    more: [`<h2>Intercepter un QDM</h2>
<ol><li>Se placer sur l'aiguille : lire le QDM actuel.</li><li>Partir du QDM voulu, passer par le QDM actuel, et <strong>continuer</strong> de 30° : c'est le cap d'interception. Prendre 20° à moins de 2 min de la station, 10° à moins de 1 min.</li><li>Tourner vers la station juste avant que le QDM lu soit celui que l'on veut.</li></ol>
<p>Exemple : QDM voulu 090°, QDM lu 060°. On continue de 30° au-delà de 060° : cap <strong>030°</strong>. En éloignement, le même travail se fait avec la queue de l'aiguille.</p>
<h2>Boîtier de commande</h2>
<ul><li><strong>ADF</strong> : cadre et antenne de lever de doute ; l'aiguille indique.</li><li><strong>ANT</strong> : antenne de lever de doute seule ; meilleure écoute de l'indicatif, l'aiguille n'indique plus rien.</li><li><strong>TEST</strong> : l'aiguille tourne, puis revient. Si elle ne revient pas, le signal est absent.</li></ul>
<h2>Ordres de grandeur des erreurs</h2>
<p>La précision de ±5° n'est garantie que <strong>de jour</strong>, dans la couverture publiée. L'orage proche est la pire des erreurs : elle peut atteindre 90° et durer, si les décharges se suivent dans la même direction.</p>
<h2>VDF : ce que le pilote doit savoir</h2>
<ul><li>Le relèvement est mesuré pendant l'émission : garder l'alternat appuyé.</li><li>Deux avions qui émettent en même temps faussent la mesure.</li><li>Éviter de virer ou de cabrer pendant l'émission : la polarisation de l'antenne change.</li><li>Cône de silence au-dessus de la station.</li><li>Le contrôleur annonce la classe : « QDM 070, classe B » veut dire ±5°.</li></ul>`,
    `<h2>Intercepting a QDM</h2>
<ol><li>Read the present QDM on the needle.</li><li>Start from the wanted QDM, go through the present QDM and <strong>carry on</strong> 30° further: that is the intercept heading. Use 20° within 2 min of the station, 10° within 1 min.</li><li>Turn towards the station just before the QDM read is the one you want.</li></ol>
<p>Example: wanted QDM 090°, QDM read 060°. Carry on 30° beyond 060°: heading <strong>030°</strong>. Outbound, the same work is done with the tail of the needle.</p>
<h2>Control box</h2>
<ul><li><strong>ADF</strong>: loop and sense antenna; the needle points.</li><li><strong>ANT</strong>: sense antenna only; the ident is clearer, the needle shows nothing useful.</li><li><strong>TEST</strong>: the needle swings away, then comes back. If it does not come back, there is no signal.</li></ul>
<h2>Size of the errors</h2>
<p>The ±5° accuracy is guaranteed only <strong>by day</strong>, inside the published coverage. A nearby thunderstorm is the worst error: it can reach 90° and last, if discharges follow each other in the same direction.</p>
<h2>VDF: what the pilot must know</h2>
<ul><li>The bearing is measured during the transmission: keep the button pressed.</li><li>Two aircraft transmitting together spoil the measurement.</li><li>Avoid turning or pitching while transmitting: the polarisation of the antenna changes.</li><li>Cone of silence overhead the station.</li><li>The controller gives the class: “QDM 070, class B” means ±5°.</li></ul>`],
    quiz: [["QDM voulu 270°, QDM lu 285°, station à 5 min. Cap d'interception ?", "On va de 270 vers 285 et on continue de 30° : cap 315°.", "Wanted QDM 270°, QDM read 285°, station 5 min away. Intercept heading?", "Go from 270 to 285 and carry on 30°: heading 315°."]],
  },
  "radionav/moyens/vor-dme": {
    ref: [["062", "60–86"]],
    more: [`<h2>Portée : un piège de calcul</h2>
<div class="formula">D (NM) = 1,23 × (√h avion + √h station), et non 1,23 × √(h avion + h station)</div>
<p>Des cours britanniques utilisent 1,25. Une réponse d'examen peut donc varier de 1 à 2 %.</p>
<h2>Couverture opérationnelle publiée (DOC)</h2>
<p>Un VOR publié « 80/28 000 » est garanti sans interférence jusqu'à 80 NM et 28 000 ft. Au-delà, il peut être reçu, mais un autre VOR sur la même fréquence peut brouiller l'indication. Deux VOR de même fréquence sont séparés d'environ 500 NM.</p>
<h2>Surveillance de la station</h2>
<p>Un récepteur proche contrôle en permanence le niveau du signal et la justesse du relèvement. En cas d'écart, il retire l'indicatif ou coupe l'émission, puis bascule sur l'émetteur de secours. D'où la règle : <strong>pas d'indicatif, pas d'utilisation</strong>.</p>
<h2>DME : quatre détails d'examen</h2>
<ul><li>L'avion ne peut pas se verrouiller sur son propre écho : la station répond sur une fréquence différente de 63 MHz.</li><li>Un DME associé à un ILS peut avoir un retard interne réduit, pour afficher zéro au seuil et non à l'antenne.</li><li>Vitesse sol et temps affichés ne sont justes que droit vers la station ou droit depuis elle, et loin d'elle. Sur un arc, la vitesse affichée est nulle.</li><li>Une distance DME donne un cercle. Deux DME donnent un point, meilleur si les deux lignes se coupent à 90°.</li></ul>`,
    `<h2>Range: a calculation trap</h2>
<div class="formula">D (NM) = 1.23 × (√h aircraft + √h station), not 1.23 × √(h aircraft + h station)</div>
<p>British courses use 1.25. An exam answer can therefore differ by 1 to 2 %.</p>
<h2>Designated operational coverage (DOC)</h2>
<p>A VOR published as “80/28 000” is guaranteed free of interference out to 80 NM and up to 28,000 ft. Beyond that it may be received, but another VOR on the same frequency can disturb the indication. Two VORs on the same frequency are about 500 NM apart.</p>
<h2>Station monitoring</h2>
<p>A nearby receiver continuously checks the signal level and the bearing accuracy. If they drift, it removes the ident or stops the transmission, then switches to the standby transmitter. Hence the rule: <strong>no ident, no use</strong>.</p>
<h2>DME: four exam details</h2>
<ul><li>The aircraft cannot lock on to its own echo: the station replies on a frequency 63 MHz away.</li><li>A DME paired with an ILS may have a shorter internal delay, so that it reads zero at the threshold and not at the antenna.</li><li>Ground speed and time shown are right only straight to or from the station, and far from it. On an arc the speed shown is zero.</li><li>One DME distance gives a circle. Two DMEs give a point, better if the two lines cross at 90°.</li></ul>`],
    quiz: [["Avion au FL100, VOR au niveau de la mer. Portée théorique ?", "1,23 × √10 000 = 123 NM (125 NM avec le coefficient britannique).", "Aircraft at FL100, VOR at sea level. Theoretical range?", "1.23 × √10,000 = 123 NM (125 NM with the British coefficient)."]],
  },
  "radionav/moyens/ils": {
    ref: [["062", "87–114"]],
    more: [`<h2>Un signal lié au côté, pas au cap</h2>
<p>Le récepteur compare 90 et 150 Hz. Il ne connaît ni le cap ni la route affichée : tourner l'OBS ne change <strong>rien</strong> à l'aiguille du localizer. Conséquences :</p>
<ul><li>Sur un <strong>CDI</strong>, l'indication est juste vers la piste au cap publié, et inversée au cap opposé.</li><li>Sur un <strong>HSI</strong>, afficher la route d'approche publiée garde l'indication juste dans tous les cas, même au faisceau arrière.</li><li>Au décollage par mauvaise visibilité, on peut tenir l'axe avec le localizer de la piste en service.</li></ul>
<h2>Quand est-on « établi » ?</h2>
<p>À moins d'une <strong>demi-déviation</strong> pour un ILS ou un VOR, à ±5° pour un NDB. On ne descend pas sur le glide avant d'être établi sur le localizer. Plus d'une demi-déviation sous le glide : remise de gaz, la marge d'obstacle n'est plus assurée.</p>
<h2>Surveillance au sol</h2>
${tw(["Installation", "Écart d'axe toléré au point de référence", "Réaction"], [["CAT I", "10,5 m (35 ft)", "Arrêt ou déclassement"], ["CAT II", "7,5 m (25 ft)", "Arrêt ou déclassement"], ["CAT III", "6 m (20 ft)", "Arrêt ou déclassement"]])}
<p>L'alarme se déclenche aussi pour une baisse de puissance de moitié, ou un glide abaissé de 0,075 θ, soit 0,2° pour une pente de 3°.</p>
<h2>Zone critique et zone sensible</h2>
<ul><li><strong>Critique</strong> : proche des antennes ; aucun véhicule ni avion pendant une approche ILS.</li><li><strong>Sensible</strong> : plus étendue ; la circulation y est contrôlée. En LVP, l'espacement entre avions augmente pour la garder libre.</li></ul>
<h2>Pourquoi l'atterrissage automatique quitte le glide</h2>
<p>L'antenne est à côté de la piste. Près du sol, la trajectoire équisignal devient une hyperbole qui ne touche pas la piste. Le faisceau passe le seuil à environ 50 ft ; ensuite, l'arrondi suit la radiosonde.</p>`,
    `<h2>A signal tied to the side, not to the heading</h2>
<p>The receiver compares 90 and 150 Hz. It knows neither the heading nor the course selected: turning the OBS changes <strong>nothing</strong> on the localizer needle. Consequences:</p>
<ul><li>On a <strong>CDI</strong> the indication is right towards the runway on the published heading, and reversed on the opposite heading.</li><li>On an <strong>HSI</strong>, setting the published inbound course keeps the indication right in every case, even on the back beam.</li><li>On a low visibility take-off, the localizer of the runway in use can help hold the centreline.</li></ul>
<h2>When are you “established”?</h2>
<p>Within <strong>half scale</strong> for an ILS or a VOR, within ±5° for an NDB. Do not descend on the glide path before being established on the localizer. More than half scale below the glide path: go around, obstacle clearance is no longer assured.</p>
<h2>Ground monitoring</h2>
${tw(["Facility", "Course shift allowed at the reference datum", "Response"], [["CAT I", "10.5 m (35 ft)", "Shut down or downgrade"], ["CAT II", "7.5 m (25 ft)", "Shut down or downgrade"], ["CAT III", "6 m (20 ft)", "Shut down or downgrade"]])}
<p>The alarm is also triggered by a loss of half the power, or a glide path lowered by 0.075 θ, that is 0.2° for a 3° path.</p>
<h2>Critical and sensitive areas</h2>
<ul><li><strong>Critical</strong>: close to the antennas; no vehicle or aircraft during an ILS approach.</li><li><strong>Sensitive</strong>: larger; traffic in it is controlled. In LVP, spacing between aircraft increases to keep it clear.</li></ul>
<h2>Why autoland leaves the glide path</h2>
<p>The antenna is beside the runway. Near the ground the equal-signal path becomes a hyperbola that never touches the runway. The beam crosses the threshold at about 50 ft; after that, the flare follows the radio altimeter.</p>`],
    quiz: [["Éloignement au cap 090 sur le localizer de la piste 27, CDI : l'aiguille est à droite. Où est l'axe ?", "À gauche : au cap opposé, le CDI est inversé.", "Outbound heading 090 on the localizer of runway 27, CDI: the needle is right. Where is the centreline?", "To the left: on the opposite heading the CDI is reversed."]],
  },
  "radionav/radar/radar": {
    ref: [["062", "121–123 et 139–155"]],
    more: [`<h2>Deux limites de portée</h2>
<ul><li><strong>Maximale</strong> : l'écho doit revenir avant l'impulsion suivante. Sinon, la cible est affichée trop près.</li><li><strong>Minimale</strong> : pendant l'émission, le récepteur est coupé. Chaque microseconde d'impulsion crée 150 m de zone aveugle.</li></ul>
<h2>Ce que contient une réponse SSR</h2>
${tw(["Mode", "Interrogation", "Réponse"], [["A", "2 impulsions espacées de 8 µs", "Code de 4 chiffres, de 0 à 7 : 4 096 codes"], ["C", "2 impulsions espacées de 21 µs", "Altitude-pression, à ±50 ft près"], ["S", "Adresse de 24 bits, message de 56 ou 112 bits", "Identification, altitude à 25 ft, paramètres de vol"]])}
<ul><li>Le mode C est codé à partir de <strong>1 013,25 hPa</strong> : changer le calage altimétrique du pilote ne change pas l'altitude transmise.</li><li>Une impulsion de contrôle (P2) empêche le transpondeur de répondre à un lobe secondaire de l'antenne.</li><li>Mode S : l'appel général recense les adresses, puis chaque avion est interrogé seul.</li></ul>
<h2>Surveillance élémentaire et enrichie</h2>
<ul><li><strong>Élémentaire (ELS)</strong> : indicatif de vol, altitude, statut.</li><li><strong>Enrichie (EHS)</strong> : en plus, altitude sélectée, cap, vitesse indiquée ou Mach, vitesse sol, vitesse verticale, inclinaison et route. Le contrôleur voit une erreur d'affichage d'altitude avant que l'avion ne la vole.</li></ul>
<h2>Multilatération</h2>
<p>Plusieurs antennes au sol comparent l'heure d'arrivée de la même réponse du transpondeur et en déduisent la position. C'est pourquoi le transpondeur reste actif jusqu'au parking.</p>`,
    `<h2>Two range limits</h2>
<ul><li><strong>Maximum</strong>: the echo must return before the next pulse. Otherwise the target is shown too close.</li><li><strong>Minimum</strong>: while transmitting, the receiver is cut off. Each microsecond of pulse creates 150 m of blind range.</li></ul>
<h2>What an SSR reply contains</h2>
${tw(["Mode", "Interrogation", "Reply"], [["A", "2 pulses 8 µs apart", "4-digit code, digits 0 to 7: 4,096 codes"], ["C", "2 pulses 21 µs apart", "Pressure altitude, to within ±50 ft"], ["S", "24-bit address, 56- or 112-bit message", "Identification, altitude to 25 ft, flight parameters"]])}
<ul><li>Mode C is coded from <strong>1,013.25 hPa</strong>: changing the pilot's altimeter setting does not change the altitude sent.</li><li>A control pulse (P2) stops the transponder replying to a side lobe of the antenna.</li><li>Mode S: an all-call collects the addresses, then each aircraft is interrogated alone.</li></ul>
<h2>Elementary and enhanced surveillance</h2>
<ul><li><strong>Elementary (ELS)</strong>: flight identification, altitude, status.</li><li><strong>Enhanced (EHS)</strong>: also selected altitude, heading, indicated airspeed or Mach, ground speed, vertical speed, bank angle and track. The controller sees a wrong altitude selection before the aircraft flies it.</li></ul>
<h2>Multilateration</h2>
<p>Several ground antennas compare the arrival time of the same transponder reply and work out the position. This is why the transponder stays on until the parking stand.</p>`],
  },
  "radionav/radar/radar-bord": {
    ref: [["062", "124–138"]],
    more: [`<h2>Hauteur d'une cellule</h2>
<div class="formula">hauteur au-dessus de l'avion (ft) = distance (NM) × 100 × (tilt − ½ largeur du faisceau)</div>
<p>Exemple : faisceau de 5°, l'écho disparaît à 40 NM avec un tilt de +4°. Le bas du faisceau est à +1,5° : le sommet dépasse l'avion de 40 × 100 × 1,5 = <strong>6 000 ft</strong>.</p>
<h2>Épaisseur du faisceau</h2>
<p>Un faisceau de 4° couvre 16 000 ft d'épaisseur à 40 NM, et quatre fois plus à 160 NM. Au loin, deux cellules voisines se confondent en une seule. De près, elles se séparent.</p>
<h2>Régler le tilt en croisière</h2>
<ul><li>Garder un léger tilt négatif, juste assez pour voir quelques échos de sol en haut de l'écran.</li><li>Baisser davantage quand on réduit l'échelle : la zone utile, sous l'isotherme 0 °C, passe sous l'avion à mesure qu'elle approche.</li><li>Un écho qui disparaît à courte distance n'est pas un orage dissipé : le faisceau passe au-dessus de la pluie, dans la grêle sèche.</li><li>Un pilote affiche une grande échelle (160 NM), l'autre une petite (80 NM) : la petite montre le détail, la grande évite de s'engager dans un cul-de-sac.</li></ul>
<h2>Cisaillement prédictif</h2>
<p>En dessous d'environ 2 300 ft, au décollage et en approche, la fonction s'active seule, même radar coupé. Elle mesure par effet Doppler la vitesse des gouttes devant l'avion. Sans particules, elle ne voit rien.</p>
<h2>Au sol</h2>
<p>Ne pas émettre vers des personnes, un hangar proche ou un avion en ravitaillement. En mode carte, une mer calme ne renvoie rien ; la côte ressort nettement.</p>`,
    `<h2>Height of a cell</h2>
<div class="formula">height above the aircraft (ft) = distance (NM) × 100 × (tilt − ½ beam width)</div>
<p>Example: 5° beam, the echo disappears at 40 NM with +4° of tilt. The bottom of the beam is at +1.5°: the top is 40 × 100 × 1.5 = <strong>6,000 ft</strong> above the aircraft.</p>
<h2>Thickness of the beam</h2>
<p>A 4° beam covers 16,000 ft of height at 40 NM, and four times as much at 160 NM. Far away, two neighbouring cells merge into one. Close in, they separate.</p>
<h2>Setting the tilt in cruise</h2>
<ul><li>Keep a slight down tilt, just enough to see a few ground returns at the top of the screen.</li><li>Tilt further down as the range is reduced: the useful part, below the 0 °C level, passes under the aircraft as it gets closer.</li><li>An echo that vanishes at short range is not a dying storm: the beam is passing above the rain, in dry hail.</li><li>One pilot uses a long range (160 NM), the other a short one (80 NM): the short range shows detail, the long range avoids flying into a blind alley.</li></ul>
<h2>Predictive windshear</h2>
<p>Below about 2,300 ft, on take-off and approach, the function starts by itself, even with the radar off. It uses the Doppler effect to measure the speed of the drops ahead of the aircraft. With no particles, it sees nothing.</p>
<h2>On the ground</h2>
<p>Do not transmit towards people, a nearby hangar or an aircraft being refuelled. In map mode a calm sea returns nothing; the coast stands out clearly.</p>`],
    quiz: [["Faisceau de 4°, l'écho disparaît à 60 NM avec un tilt de +3°. Hauteur du sommet par rapport à l'avion ?", "Bas du faisceau à +1° : 60 × 100 × 1 = 6 000 ft au-dessus.", "4° beam, the echo disappears at 60 NM with +3° of tilt. Height of the top relative to the aircraft?", "Bottom of the beam at +1°: 60 × 100 × 1 = 6,000 ft above."]],
  },
  "radionav/gnss-pbn/gnss": {
    ref: [["062", "156–174"]],
    more: [`<h2>Le message de navigation</h2>
<ul><li><strong>Éphémérides</strong> : orbite précise du satellite qui émet, répétée toutes les 30 s.</li><li><strong>Almanach</strong> : position approchée de toute la constellation. Il faut 25 trames de 30 s, soit <strong>12,5 min</strong>, pour le recevoir en entier.</li><li>Corrections d'horloge, modèle ionosphérique, état de santé, écart entre temps GPS et UTC.</li></ul>
<p>Le temps GPS n'a pas de seconde intercalaire : il est en avance sur l'UTC d'un nombre entier de secondes, transmis dans le message.</p>
<h2>De l'erreur de mesure à l'erreur de position</h2>
<div class="formula">erreur de position estimée ≈ erreur de distance équivalente (UERE) × DOP</div>
<p>La meilleure géométrie avec quatre satellites : un au zénith, trois bas sur l'horizon, espacés de 120°. Le modèle ionosphérique du message ne corrige qu'environ la moitié du retard : c'est la plus grande erreur restante en simple fréquence.</p>
<h2>Altitude GPS</h2>
<p>Le récepteur calcule une hauteur au-dessus de l'ellipsoïde WGS 84. Il ajoute l'écart ellipsoïde-géoïde, lu dans une table, pour afficher une hauteur par rapport au niveau moyen de la mer. Ce n'est pas l'altitude-pression : on ne s'en sert pas pour l'espacement vertical.</p>
<h2>Perte de RAIM</h2>
<p>En route, continuer est possible si la position est recoupée avec VOR, DME ou inertie. En approche RNP, avant ou pendant la finale : remise de gaz si le guidage n'est plus garanti.</p>`,
    `<h2>The navigation message</h2>
<ul><li><strong>Ephemeris</strong>: precise orbit of the satellite transmitting, repeated every 30 s.</li><li><strong>Almanac</strong>: approximate position of the whole constellation. It takes 25 frames of 30 s, that is <strong>12.5 min</strong>, to receive all of it.</li><li>Clock corrections, ionospheric model, health status, difference between GPS time and UTC.</li></ul>
<p>GPS time has no leap seconds: it is ahead of UTC by a whole number of seconds, sent in the message.</p>
<h2>From measurement error to position error</h2>
<div class="formula">estimated position error ≈ user equivalent range error (UERE) × DOP</div>
<p>The best geometry with four satellites: one overhead, three low on the horizon, 120° apart. The ionospheric model in the message corrects only about half of the delay: it is the largest remaining error with a single frequency.</p>
<h2>GPS altitude</h2>
<p>The receiver computes a height above the WGS 84 ellipsoid. It adds the ellipsoid-to-geoid difference, read from a table, to show a height above mean sea level. It is not pressure altitude: it is not used for vertical separation.</p>
<h2>Loss of RAIM</h2>
<p>En route, you may continue if the position is cross-checked with VOR, DME or inertial data. On an RNP approach, before or during the final segment: go around if guidance is no longer assured.</p>`],
  },
  "radionav/gnss-pbn/augmentation": {
    ref: [["062", "175–180"]],
    more: [`<h2>Pourquoi augmenter ?</h2>
<p>Un récepteur seul, avec quatre satellites, ne peut pas savoir que l'un d'eux ment. L'augmentation apporte deux choses distinctes : l'<strong>intégrité</strong> (être prévenu) et la <strong>précision</strong> (corrections différentielles). L'ABAS n'apporte que la première.</p>
${tw(["", "SBAS", "GBAS"], [["Corrections calculées", "Par un réseau continental", "Par une station sur l'aérodrome"], ["Transmises par", "Satellite géostationnaire, sur L1", "VHF (VDB), 108 à 118 MHz"], ["Alerte", "En 6 s environ", "Plus rapide encore, compatible CAT I et plus"], ["Approche", "RNP APCH, minimums LPV", "GLS"], ["Équipement au sol de l'aérodrome", "Aucun", "Une station pour toutes les pistes"]])}
<h2>Voler une approche GLS</h2>
<p>L'équipage choisit un <strong>canal</strong> à cinq chiffres. La station envoie la géométrie de la finale (bloc FAS) et les limites d'alerte. L'affichage est celui d'un ILS, sans zone sensible, sans faux glide et sans faisceau arrière.</p>`,
    `<h2>Why augment?</h2>
<p>A receiver alone, with four satellites, cannot know that one of them is wrong. Augmentation brings two separate things: <strong>integrity</strong> (being warned) and <strong>accuracy</strong> (differential corrections). ABAS brings only the first.</p>
${tw(["", "SBAS", "GBAS"], [["Corrections computed", "By a continental network", "By a station on the aerodrome"], ["Sent by", "Geostationary satellite, on L1", "VHF (VDB), 108 to 118 MHz"], ["Alert", "Within about 6 s", "Faster still, suitable for CAT I and beyond"], ["Approach", "RNP APCH, LPV minima", "GLS"], ["Ground equipment at the aerodrome", "None", "One station for all runways"]])}
<h2>Flying a GLS approach</h2>
<p>The crew selects a five-digit <strong>channel</strong>. The station sends the geometry of the final segment (FAS data block) and the alert limits. The display is that of an ILS, with no sensitive area, no false glide path and no back beam.</p>`],
  },
  "radionav/gnss-pbn/pbn": {
    ref: [["062", "187–212"]],
    more: [`<h2>Ce qui n'est pas du PBN</h2>
<p>Le NDB est exclu des moyens utilisables. Les approches ILS, MLS et GLS ne sont pas des applications PBN : elles sont définies par leur équipement.</p>
<h2>Surveillance et alerte : ce que cela garantit</h2>
<ul><li>RNAV x et RNP x : erreur totale inférieure à x pendant 95 % du temps.</li><li>RNP x seulement : l'avion reste dans une limite de <strong>2 × x</strong> avec une probabilité de 99,999 %, ou l'équipage est averti.</li><li>Une alerte ne dit pas que la position est fausse. Elle dit que le système <strong>ne peut plus prouver</strong> qu'elle est bonne.</li></ul>
${tw(["Océanique", "Capteurs", "Espacement possible"], [["RNAV 10", "Deux systèmes indépendants ; inertie seule limitée à 6,2 h après le dernier recalage", "50 NM"], ["RNP 4", "GNSS obligatoire", "23 NM"]])}
<h2>Limites du Baro-VNAV</h2>
<ul><li><strong>Température</strong> : la carte publie une température minimale. En dessous, les minimums LNAV/VNAV sont interdits, sauf système qui compense. Au-dessus du standard, la pente réelle est plus forte.</li><li><strong>Calage altimétrique</strong> : une erreur de QNH décale toute la trajectoire, et rien à bord ne le montre. Contrôler l'altitude à une distance connue ne détecte pas l'erreur, car l'altimètre a la même. Il faut recouper le QNH, la radiosonde ou le PAPI.</li></ul>
<h2>Base de données périmée</h2>
<p>Elle n'est utilisable que si l'exploitant a vérifié que les parties nécessaires au vol n'ont pas changé, que les NOTAM sont pris en compte et que les cartes sont à jour.</p>`,
    `<h2>What is not PBN</h2>
<p>The NDB is excluded from the usable infrastructure. ILS, MLS and GLS approaches are not PBN applications: they are defined by their equipment.</p>
<h2>Monitoring and alerting: what it guarantees</h2>
<ul><li>RNAV x and RNP x: total error less than x for 95 % of the time.</li><li>RNP x only: the aircraft stays within a limit of <strong>2 × x</strong> with a probability of 99.999 %, or the crew is warned.</li><li>An alert does not say that the position is wrong. It says that the system <strong>can no longer prove</strong> it is right.</li></ul>
${tw(["Oceanic", "Sensors", "Possible spacing"], [["RNAV 10", "Two independent systems; inertial only limited to 6.2 h after the last update", "50 NM"], ["RNP 4", "GNSS required", "23 NM"]])}
<h2>Limits of Baro-VNAV</h2>
<ul><li><strong>Temperature</strong>: the chart publishes a minimum temperature. Below it, LNAV/VNAV minima are not allowed unless the system compensates. Above standard, the true path is steeper.</li><li><strong>Altimeter setting</strong>: a QNH error shifts the whole path, and nothing on board shows it. Checking the altitude at a known distance does not detect the error, because the altimeter has the same one. Cross-check the QNH, the radio altimeter or the PAPI.</li></ul>
<h2>Out-of-date database</h2>
<p>It may be used only if the operator has checked that the parts needed for the flight have not changed, that NOTAMs are taken into account and that the charts are up to date.</p>`],
    quiz: [["RNP 1 : dans quelle limite l'avion reste-t-il avec une probabilité de 99,999 %, sans alerte ?", "2 NM de part et d'autre, soit deux fois la valeur RNP.", "RNP 1: within what limit does the aircraft stay with a probability of 99.999 %, without an alert?", "2 NM either side, twice the RNP value."]],
  },
  "ops/exigences/cadre": {
    ref: [["070", "7–24, 80–86 et 139–143"]],
    more: [`<h2>Journal de bord et documents : combien de temps ?</h2>
${tw(["Document", "Conservation"], [["Dossier de vol : plan de vol exploitation, masse et centrage, NOTOC, marchandises dangereuses", "3 mois"], ["Compte rendu matériel (CRM)", "36 mois"], ["Rapport de dépassement du temps de service ou de repos réduit", "Selon le manuel d'exploitation"], ["Expérience récente", "15 mois"], ["Formation, contrôles, compétence de ligne", "3 ans"], ["Licence", "Tant que le navigant exerce chez l'exploitant"]])}
<p>Le navigant peut demander ses dossiers. S'il change d'employeur, ils sont transmis au nouvel exploitant.</p>
<h2>MEL : jusqu'à quel moment ?</h2>
<ul><li>La MMEL est établie par le constructeur et approuvée par l'autorité. La MEL est établie par l'exploitant et approuvée par son autorité.</li><li>Elle s'applique jusqu'au <strong>début du vol</strong>, quand l'avion se déplace par ses propres moyens pour décoller. Après, ce sont les procédures anormales et d'urgence.</li><li>Une panne admise par la MEL n'oblige pas à partir : le commandant de bord garde le droit de refuser l'avion.</li><li>La <strong>CDL</strong> traite des éléments de structure manquants (capots, joints), avec leurs pénalités de performances.</li></ul>`,
    `<h2>Journey log and documents: kept for how long?</h2>
${tw(["Document", "Kept for"], [["Flight file: operational flight plan, mass and balance, NOTOC, dangerous goods", "3 months"], ["Aircraft technical log", "36 months"], ["Report of exceeded duty or reduced rest", "As stated in the operations manual"], ["Recent experience", "15 months"], ["Training, checks, route competence", "3 years"], ["Licence", "As long as the crew member works for the operator"]])}
<p>Crew members may ask for their records. If they change employer, the records are passed to the new operator.</p>
<h2>MEL: until when?</h2>
<ul><li>The MMEL is drawn up by the manufacturer and approved by the authority. The MEL is drawn up by the operator and approved by its authority.</li><li>It applies until the <strong>commencement of the flight</strong>, when the aircraft moves under its own power to take off. After that, the abnormal and emergency procedures apply.</li><li>A defect allowed by the MEL does not oblige you to go: the commander keeps the right to refuse the aircraft.</li><li>The <strong>CDL</strong> covers missing airframe parts (fairings, seals), with their performance penalties.</li></ul>`],
  },
  "ops/exigences/equipage": {
    ref: [["070", "26–29, 72–80 et 86–92"]],
    more: [`<h2>Calculer un temps de service de vol (FDP)</h2>
<ol><li>Partir de <strong>13 h</strong>.</li><li>Retrancher 30 min par étape à partir de la troisième, 2 h au plus.</li><li>Début dans la phase basse (02 h 00–05 h 59) : retrancher 100 % de la partie touchée, 2 h au plus.</li><li>Fin dans la phase basse, ou phase basse entièrement couverte : retrancher 50 % de la partie touchée.</li></ol>
<p>Exemple : présentation à 04 h 00, quatre étapes. 13 h − 1 h (étapes 3 et 4) − 2 h (de 04 h à 06 h) = <strong>10 h</strong>. Ces règles sont celles du manuel ; la réglementation européenne actuelle les présente sous forme de tableau par heure de présentation, avec des résultats proches.</p>
<h2>Prolonger en vol : la décision du commandant de bord</h2>
<p>Un imprévu après la présentation permet d'aller jusqu'à 2 h de plus, 3 h avec un équipage renforcé. Si l'imprévu survient après le dernier décollage, le vol peut continuer jusqu'à destination ou au dégagement. Un compte rendu est transmis à l'exploitant ; au-delà d'une heure, à l'autorité aussi.</p>
<h2>Expérience récente</h2>
<p>Trois décollages et trois atterrissages en 90 jours. Le délai peut aller à 120 jours si le pilote vole en ligne avec un instructeur ou un examinateur. Au-delà : avion ou simulateur avec instruction.</p>
<h2>Passagers à besoins particuliers</h2>
<ul><li>Le commandant de bord en est informé avant le vol.</li><li>Aucun n'est assis là où il gêne une évacuation.</li><li>Leur nombre ne dépasse pas celui des passagers capables de les aider.</li><li>Enfants non accompagnés en groupe : un adulte par groupe de 12.</li></ul>`,
    `<h2>Working out a flight duty period (FDP)</h2>
<ol><li>Start from <strong>13 h</strong>.</li><li>Take off 30 min per sector from the third one, 2 h at most.</li><li>Starting in the circadian low (02:00–05:59): take off 100 % of the part encroached, 2 h at most.</li><li>Ending in the circadian low, or covering all of it: take off 50 % of the part encroached.</li></ol>
<p>Example: report at 04:00, four sectors. 13 h − 1 h (sectors 3 and 4) − 2 h (04:00 to 06:00) = <strong>10 h</strong>. These are the manual's rules; current European regulation gives them as a table by reporting time, with similar results.</p>
<h2>Extending in flight: the commander's decision</h2>
<p>An unforeseen event after reporting allows up to 2 h more, 3 h with an augmented crew. If it happens after the last take-off, the flight may continue to the destination or the alternate. A report goes to the operator; beyond one hour, to the authority too.</p>
<h2>Recent experience</h2>
<p>Three take-offs and three landings in 90 days. The period may go up to 120 days if the pilot flies the line with an instructor or examiner. Beyond that: aircraft or simulator with instruction.</p>
<h2>Special category passengers</h2>
<ul><li>The commander is told before the flight.</li><li>None is seated where they could hinder an evacuation.</li><li>There are no more of them than passengers able to help them.</li><li>Unaccompanied children in a group: one adult for every 12.</li></ul>`],
    quiz: [["Présentation à 10 h, six étapes, phase basse non touchée. FDP maximal selon la règle de base ?", "13 h − 4 × 30 min = 11 h.", "Report at 10:00, six sectors, circadian low not affected. Maximum FDP by the basic rule?", "13 h − 4 × 30 min = 11 h."]],
  },
  "ops/exigences/equipements": {
    ref: [["070", "52–70 et 158–159"]],
    more: [`<h2>Combien en faut-il ?</h2>
${tw(["Équipement", "Nombre selon les sièges"], [["Extincteurs de cabine", "7–30 : 1 · 31–60 : 2 · 61–200 : 3 · 201–300 : 4 · puis 1 de plus par centaine, 8 au-delà de 600"], ["dont au halon", "1 au moins entre 31 et 60, 2 au moins au-delà"], ["Trousses de premiers secours", "0–100 : 1 · 101–200 : 2 · 201–300 : 3 · 301–400 : 4 · 401–500 : 5 · au-delà : 6"], ["Mégaphones", "61–99 : 1 · 100 et plus : 2"], ["Hache ou pied-de-biche", "1 au poste (plus de 5,7 t ou plus de 9 sièges) ; 1 de plus en cabine au-delà de 200 sièges, hors de la vue des passagers"]])}
<p>Avec 325 sièges : 5 extincteurs, 4 trousses, 2 mégaphones, 2 haches.</p>
<h2>À retenir sur l'oxygène de premiers secours</h2>
<p>Obligatoire au-dessus de 25 000 ft avec PNC. Il couvre 2 % des passagers, et au moins une personne, pour le reste du vol après une dépressurisation, à 3 litres par minute en moyenne.</p>
<h2>Survol maritime</h2>
<ul><li>Gilets : au-delà de 50 NM de la côte, ou si le décollage ou l'approche passe au-dessus de l'eau.</li><li>Canots : au-delà de 120 min ou 400 NM (la plus faible) si l'avion peut continuer avec un moteur en panne, de 30 min ou 100 NM sinon.</li></ul>`,
    `<h2>How many are needed?</h2>
${tw(["Equipment", "Number by seats"], [["Cabin fire extinguishers", "7–30: 1 · 31–60: 2 · 61–200: 3 · 201–300: 4 · then 1 more per hundred, 8 above 600"], ["of which halon", "at least 1 from 31 to 60, at least 2 above"], ["First-aid kits", "0–100: 1 · 101–200: 2 · 201–300: 3 · 301–400: 4 · 401–500: 5 · above: 6"], ["Megaphones", "61–99: 1 · 100 and more: 2"], ["Crash axe or crowbar", "1 on the flight deck (over 5.7 t or more than 9 seats); 1 more in the cabin above 200 seats, out of passengers' sight"]])}
<p>With 325 seats: 5 extinguishers, 4 first-aid kits, 2 megaphones, 2 axes.</p>
<h2>First-aid oxygen</h2>
<p>Required above 25,000 ft when cabin crew are carried. It covers 2 % of the passengers, and at least one person, for the rest of the flight after a depressurisation, at 3 litres per minute on average.</p>
<h2>Flight over water</h2>
<ul><li>Life jackets: beyond 50 NM from shore, or if the take-off or approach path is over water.</li><li>Life rafts: beyond 120 min or 400 NM (whichever is less) if the aircraft can continue with an engine out, 30 min or 100 NM otherwise.</li></ul>`],
  },
  "ops/minima/minimums": {
    ref: [["070", "36, 39–52"]],
    more: [`<h2>Continuer sous la DA ou la MDA : que faut-il voir ?</h2>
<p>En CAT I et en approche classique, <strong>un seul</strong> de ces éléments suffit, s'il est nettement identifié : une partie de la rampe d'approche, le seuil (marques ou feux), les feux d'identification du seuil, l'indicateur visuel de pente, la zone de toucher (marques ou feux), les feux de bord de piste.</p>
<h2>Convertir une visibilité en RVR</h2>
${tw(["Balisage en service", "Jour", "Nuit"], [["Rampe et piste à haute intensité", "× 1,5", "× 2,0"], ["Autre balisage", "× 1,0", "× 1,5"], ["Aucun", "× 1,0", "Interdit"]])}
<p>La conversion est interdite pour le décollage, pour la CAT II ou III, et dès qu'une RVR mesurée est disponible.</p>
<h2>Quelle DH choisir en CAT I ?</h2>
<p>La plus <strong>haute</strong> de : la DH minimale du manuel de vol, la hauteur minimale d'utilisation de l'aide, l'OCH de la catégorie de l'avion, 200 ft.</p>`,
    `<h2>Going below DA or MDA: what must you see?</h2>
<p>For CAT I and non-precision approaches, <strong>one</strong> of these is enough, if clearly identified: part of the approach lights, the threshold (markings or lights), the threshold identification lights, the visual glide slope indicator, the touchdown zone (markings or lights), the runway edge lights.</p>
<h2>Converting visibility into RVR</h2>
${tw(["Lights in operation", "Day", "Night"], [["High intensity approach and runway lights", "× 1.5", "× 2.0"], ["Any other lighting", "× 1.0", "× 1.5"], ["None", "× 1.0", "Not allowed"]])}
<p>Conversion is not allowed for take-off, for CAT II or III, or when a measured RVR is available.</p>
<h2>Which DH for CAT I?</h2>
<p>The <strong>highest</strong> of: the minimum DH in the flight manual, the minimum use height of the aid, the OCH for the aircraft category, 200 ft.</p>`],
    quiz: [["Visibilité transmise 1 000 m, de nuit, rampe et piste à haute intensité. RVR équivalente ?", "1 000 × 2 = 2 000 m.", "Reported visibility 1,000 m, at night, high intensity approach and runway lights. Equivalent RVR?", "1,000 × 2 = 2,000 m."]],
  },
  "ops/minima/lvo": {
    ref: [["070", "40–52"]],
    more: [`<h2>Références visuelles à la DH</h2>
${tw(["Catégorie", "Ce qu'il faut acquérir et garder"], [["CAT II", "Au moins 3 feux consécutifs, et un élément <strong>latéral</strong> : barre d'approche, seuil ou barre de zone de toucher"], ["CAT IIIA", "Au moins 3 feux consécutifs"], ["CAT IIIB avec DH", "Au moins un feu d'axe"], ["CAT III sans DH", "Aucune"]])}
<p>L'élément latéral sert à voir l'inclinaison : des feux d'axe seuls ne la montrent pas.</p>
<h2>Décollage : la RVR dépend du balisage</h2>
${tw(["Balisage", "RVR (cat. A, B, C / D)"], [["Aucun, de jour seulement", "500 m"], ["Bords de piste ou marques d'axe", "250 / 300 m"], ["Bords et axe", "200 / 250 m"], ["Bords et axe, plusieurs RVR mesurées", "150 / 200 m"]])}
<h2>Obtenir et garder l'autorisation</h2>
<ul><li>Démonstration opérationnelle : 30 approches si la DH est d'au moins 50 ft, 100 en dessous.</li><li>Suivi permanent ensuite : approches réussies et ratées sont comptées et analysées.</li><li>Un commandant de bord nouveau sur le type ajoute 100 m à la RVR minimale tant qu'il n'a pas assez d'heures ou d'étapes.</li></ul>
<p>Les valeurs exactes changent avec les révisions du règlement : en ligne, c'est le manuel d'exploitation qui fait foi.</p>`,
    `<h2>Visual references at DH</h2>
${tw(["Category", "What must be acquired and kept"], [["CAT II", "At least 3 consecutive lights, and a <strong>lateral</strong> element: approach crossbar, threshold or touchdown zone barrette"], ["CAT IIIA", "At least 3 consecutive lights"], ["CAT IIIB with DH", "At least one centreline light"], ["CAT III with no DH", "None"]])}
<p>The lateral element is there to show bank: centreline lights alone do not.</p>
<h2>Take-off: RVR depends on the lighting</h2>
${tw(["Lighting", "RVR (cat. A, B, C / D)"], [["None, by day only", "500 m"], ["Runway edge lights or centreline markings", "250 / 300 m"], ["Edge and centreline lights", "200 / 250 m"], ["Edge and centreline lights, several measured RVRs", "150 / 200 m"]])}
<h2>Getting and keeping the approval</h2>
<ul><li>Operational demonstration: 30 approaches if the DH is 50 ft or more, 100 below that.</li><li>Continuous monitoring afterwards: successful and failed approaches are counted and analysed.</li><li>A commander new to the type adds 100 m to the minimum RVR until they have enough hours or sectors.</li></ul>
<p>Exact values change with revisions of the regulation: on the line, the operations manual is the reference.</p>`],
  },
  "ops/minima/planification": {
    ref: [["070", "29–35 et 104–106"]],
    more: [`<h2>Carburant en vol : les deux seuils à annoncer</h2>
<ul><li>L'estimée à l'arrivée passe sous dégagement + réserve finale : décider de poursuivre ou de se dérouter, pour se poser avec au moins la réserve finale.</li><li>Tout retard supplémentaire ferait entamer la réserve finale : annoncer <strong>« MINIMUM FUEL »</strong>. C'est une information, pas une urgence.</li><li>L'atterrissage se fera avec moins que la réserve finale : <strong>« MAYDAY MAYDAY MAYDAY FUEL »</strong>.</li></ul>
<h2>Aérodrome isolé</h2>
<p>On calcule le dernier point de déroutement possible. Avant ce point, l'équipage vérifie la quantité prévue à l'arrivée, la météo et le trafic, puis décide.</p>
<h2>Avitaillement avec passagers à bord</h2>
<ul><li>Interdit avec de l'essence avion ou un carburant à large coupe (Jet B), et pendant un mélange avec eux.</li><li>Une personne qualifiée reste à son poste, reliée au personnel au sol.</li><li>Passagers informés, ceintures <strong>détachées</strong>, consigne « défense de fumer » allumée.</li><li>Issues et zones de déploiement des toboggans dégagées. Vapeurs dans la cabine : arrêt immédiat.</li></ul>`,
    `<h2>Fuel in flight: two thresholds to announce</h2>
<ul><li>The estimate at arrival falls below alternate + final reserve: decide whether to continue or divert, so as to land with at least final reserve.</li><li>Any further delay would use part of the final reserve: declare <strong>“MINIMUM FUEL”</strong>. This is information, not an emergency.</li><li>The landing will be made with less than final reserve: <strong>“MAYDAY MAYDAY MAYDAY FUEL”</strong>.</li></ul>
<h2>Isolated aerodrome</h2>
<p>The last possible diversion point is calculated. Before that point, the crew checks the fuel expected at arrival, the weather and the traffic, then decides.</p>
<h2>Refuelling with passengers on board</h2>
<ul><li>Not allowed with aviation gasoline or wide-cut fuel (Jet B), or while mixing with them.</li><li>A qualified person stays at a set position, in contact with ground staff.</li><li>Passengers informed, seat belts <strong>unfastened</strong>, “no smoking” sign on.</li><li>Exits and slide deployment areas clear. Vapour in the cabin: stop at once.</li></ul>`],
  },
  "ops/longs-courriers/etops": {
    ref: [["070", "24–25, 104 et 131–137"]],
    more: [`<h2>Trois mots à ne pas confondre</h2>
<ul><li><strong>Aérodrome adéquat</strong> : performances d'atterrissage respectées, ouvert, avec contrôle, balisage, communications, météo, secours et au moins une approche aux instruments.</li><li><strong>Dégagement ETOPS en route</strong> : adéquat, et météo prévue au-dessus des minimums majorés pendant toute la fenêtre d'utilisation.</li><li><strong>Temps de déroutement</strong> : le plus petit de celui qui est approuvé et de celui que permet l'état de l'avion selon la MEL.</li></ul>
<h2>Vitesse de croisière un moteur en panne</h2>
<p>Elle est choisie par l'exploitant, puis approuvée. Elle sert à trois calculs : la distance du seuil de 60 min, la zone ETOPS et le carburant critique. Une vitesse plus élevée agrandit les cercles, mais baisse le plafond de croisière et augmente la consommation.</p>
<h2>Décoller avec un dégagement plus lointain</h2>
<p>Un biréacteur approuvé ETOPS peut choisir un dégagement au décollage jusqu'à son temps approuvé, <strong>2 h au plus</strong>, au lieu d'une heure.</p>`,
    `<h2>Three terms not to confuse</h2>
<ul><li><strong>Adequate aerodrome</strong>: landing performance met, open, with ATC, lighting, communications, weather, rescue services and at least one instrument approach.</li><li><strong>ETOPS en-route alternate</strong>: adequate, and forecast above the increased minima for the whole period of possible use.</li><li><strong>Diversion time</strong>: the smaller of the approved time and the time allowed by the aircraft status under the MEL.</li></ul>
<h2>One-engine-inoperative cruise speed</h2>
<p>It is chosen by the operator, then approved. It is used in three calculations: the distance for the 60 min threshold, the ETOPS area and the critical fuel. A higher speed enlarges the circles, but lowers the cruise ceiling and increases fuel consumption.</p>
<h2>Departing with a more distant alternate</h2>
<p>An ETOPS-approved twin may choose a take-off alternate as far as its approved time, <strong>2 h at most</strong>, instead of one hour.</p>`],
  },
  "ops/longs-courriers/nat": {
    ref: [["070", "99–131"]],
    more: [`<h2>Pourquoi les routes changent chaque jour</h2>
<p>La route de temps minimal n'est pas la plus courte au sol. Elle est la plus courte <strong>dans l'air</strong>. Exemple du manuel, de Chicago à Toulouse : orthodromie 3 726 NM, route choisie 4 135 NM, mais seulement 3 593 NM air grâce au vent.</p>
<h2>Erreurs humaines : la vraie cause des grands écarts</h2>
<ul><li>Suivre le plan de vol déposé au lieu de la <strong>clairance reçue</strong>. Comparer trois éléments : route, niveau, Mach.</li><li>Une personne entre les coordonnées, l'autre les relit depuis le système, sans se fier à l'écran de saisie.</li><li>Un seul document de référence à bord. Chaque point est numéroté, entouré après contrôle des coordonnées, coché après contrôle de la route et de la distance, barré une fois survolé.</li><li>Au passage d'un point : contrôler avant (cap et distance du segment suivant), puis environ 10 min après.</li><li>Heure de bord recalée sur l'UTC avant l'entrée : une erreur d'une minute vaut 8 NM d'espacement.</li></ul>
<h2>Panne d'un système de navigation à longue portée</h2>
${tw(["Moment", "Action"], [["Avant l'entrée, un système perdu", "Se poser, retarder, ou demander une autre route : la NAT HLA en exige deux"], ["Dans la zone, un sur deux perdu", "Continuer selon la clairance et informer le contrôle"], ["Les deux perdus", "Informer aussitôt, établir le contact visuel et radio avec les avions proches, allumer les feux ; sans réponse, monter ou descendre de 500 ft"]])}
<p>Deux systèmes en désaccord, sans savoir lequel croire : naviguer sur la moyenne. Au-delà de 25 NM d'écart, considérer une panne.</p>
<h2>Attention aux anciennes valeurs</h2>
${tw(["Procédure d'urgence", "Ancienne règle (manuels)", "Règle actuelle (Doc 4444)"], [["Virage initial", "au moins 45°", "au moins 30°"], ["Écart à prendre", "15 NM", "5 NM"], ["Changement de niveau pour la météo", "au-delà de 10 NM d'écart", "au-delà de 5 NM d'écart"]])}
<h2>Boussole près du pôle</h2>
<p>Quand la composante horizontale du champ passe sous 6 µT, le compas magnétique n'est plus fiable : on navigue en nord vrai ou en nord grille.</p>`,
    `<h2>Why the tracks change every day</h2>
<p>The minimum time route is not the shortest over the ground. It is the shortest <strong>through the air</strong>. The manual's example, Chicago to Toulouse: great circle 3,726 NM, route chosen 4,135 NM, but only 3,593 air miles thanks to the wind.</p>
<h2>Human error: the real cause of gross deviations</h2>
<ul><li>Following the filed flight plan instead of the <strong>clearance received</strong>. Compare three items: route, level, Mach.</li><li>One person enters the coordinates, the other reads them back from the system, without relying on the entry screen.</li><li>One master document on board. Each waypoint is numbered, circled after checking the coordinates, ticked after checking track and distance, crossed out once overflown.</li><li>At a waypoint: check before (track and distance of the next leg), then about 10 min after.</li><li>Aircraft clock set to UTC before entry: one minute of error is 8 NM of spacing.</li></ul>
<h2>Failure of a long-range navigation system</h2>
${tw(["When", "Action"], [["Before entry, one system lost", "Land, delay, or ask for another route: NAT HLA requires two"], ["Inside, one of two lost", "Continue as cleared and inform ATC"], ["Both lost", "Inform ATC at once, make visual and radio contact with nearby aircraft, turn the lights on; with no reply, climb or descend 500 ft"]])}
<p>Two systems disagree and you cannot tell which is right: navigate on the average. Beyond 25 NM of difference, consider one failed.</p>
<h2>Beware of older values</h2>
${tw(["Contingency procedure", "Former rule (manuals)", "Current rule (Doc 4444)"], [["Initial turn", "at least 45°", "at least 30°"], ["Offset", "15 NM", "5 NM"], ["Level change for weather", "beyond 10 NM of deviation", "beyond 5 NM of deviation"]])}
<h2>Compass near the pole</h2>
<p>When the horizontal component of the field falls below 6 µT, the magnetic compass is no longer reliable: navigate with true north or grid north.</p>`],
  },
  "ops/urgences/evacuation": {
    ref: [["070", "173–178"]],
    more: [`<h2>Trois mots précis</h2>
<ul><li><strong>Atterrissage de précaution</strong> : le vol pourrait continuer, mais il est plus sûr de se poser.</li><li><strong>Atterrissage d'urgence</strong> : immédiat et inévitable, sur un aérodrome ou non.</li><li><strong>Atterrissage forcé</strong> : hors aérodrome, sans autre choix.</li></ul>
<h2>Amerrir : houle ou vent ?</h2>
<ol><li>Près d'une côte ou d'un navire.</li><li>Parallèlement à la houle, sur une crête.</li><li>Face au vent seulement s'il dépasse 35 kt, ou si les creux font plus de 10 ft.</li><li>Train rentré, volets sortis, vitesse faible, assiette à cabrer.</li></ol>
<h2>Qui donne l'ordre d'évacuer ?</h2>
<p>Le commandant de bord. Si la situation est clairement catastrophique (feu, structure rompue, eau), un PNC peut lancer l'évacuation sans attendre. L'équipage sort en dernier avec le matériel de survie, soigne les blessés et cherche un contact radio.</p>
<h2>Vidange de carburant</h2>
<p>Ligne droite, de préférence au-dessus de l'eau, loin des villes et des orages, pas sous 6 000 ft. Le contrôle est informé de la route, du niveau et de la durée. Vérifier la position permise des volets et des becs.</p>`,
    `<h2>Three precise terms</h2>
<ul><li><strong>Precautionary landing</strong>: the flight could continue, but landing is safer.</li><li><strong>Emergency landing</strong>: immediate and unavoidable, on an aerodrome or not.</li><li><strong>Forced landing</strong>: off an aerodrome, with no other choice.</li></ul>
<h2>Ditching: swell or wind?</h2>
<ol><li>Near a coast or a ship.</li><li>Parallel to the swell, on a crest.</li><li>Into wind only if it exceeds 35 kt, or if the troughs are deeper than 10 ft.</li><li>Gear up, flaps down, low speed, nose up.</li></ol>
<h2>Who orders the evacuation?</h2>
<p>The commander. If the situation is clearly catastrophic (fire, broken structure, water), a cabin crew member may start the evacuation without waiting. The crew leaves last with the survival equipment, cares for the injured and tries to make radio contact.</p>
<h2>Fuel dumping</h2>
<p>In a straight line, preferably over water, away from towns and thunderstorms, not below 6,000 ft. ATC is told the route, the level and the duration. Check the flap and slat positions allowed.</p>`],
  },
  "ops/urgences/depressurisation": {
    ref: [["070", "161–163"]],
    more: [`<h2>Reconnaître une fuite lente</h2>
<p>L'altitude cabine monte et la pression différentielle baisse, alors que l'avion est en palier. Rien ne se sent d'abord, sinon une gêne dans les oreilles. L'équipage peut perdre ses capacités avant l'alarme : la surveillance du système de pressurisation fait partie du balayage normal.</p>
${tw(["", "Lente", "Rapide ou explosive"], [["Cause", "Joint, vanne, régulation", "Rupture de hublot, de porte, de structure"], ["Signes", "Altitude cabine qui monte", "Bruit, brouillard, froid, poussières"], ["Première action", "Masques, puis reprise manuelle", "Masques <strong>immédiatement</strong>, puis check-list"], ["Danger principal", "Hypoxie non perçue", "Hypoxie en quelques secondes, barotraumatisme"]])}
<h2>Régulateur d'oxygène</h2>
<p>En position normale, il mélange l'oxygène à l'air de la cabine et enrichit avec l'altitude. À partir d'environ 32 000 ft de cabine, il délivre 100 %. Avec de la fumée, il faut choisir 100 % soi-même, en surpression.</p>`,
    `<h2>Recognising a slow leak</h2>
<p>Cabin altitude rises and differential pressure falls while the aircraft is in level flight. At first nothing is felt, except perhaps the ears. The crew can become incapacitated before the warning: monitoring the pressurisation system is part of the normal scan.</p>
${tw(["", "Slow", "Rapid or explosive"], [["Cause", "Seal, valve, controller", "Failure of a window, a door or the structure"], ["Signs", "Cabin altitude rising", "Noise, fog, cold, dust"], ["First action", "Masks, then manual control", "Masks <strong>immediately</strong>, then checklist"], ["Main danger", "Unnoticed hypoxia", "Hypoxia within seconds, barotrauma"]])}
<h2>Oxygen regulator</h2>
<p>In the normal position it mixes oxygen with cabin air and enriches the mixture with altitude. From about 32,000 ft of cabin altitude it delivers 100 %. With smoke, you must select 100 % yourself, with overpressure.</p>`],
  },
  "ops/urgences/feu-moteur": {
    ref: [["070", "156–161"]],
    more: [`<h2>Feu de carburateur au démarrage (moteur à pistons)</h2>
<ol><li>Couper l'arrivée de carburant : robinet, pompe électrique, mélange étouffoir.</li><li>Continuer à faire tourner le démarreur : le feu est aspiré dans le moteur.</li><li>Pleins gaz, pour consommer vite ce qui reste.</li><li>Si le feu continue : contact et batterie coupés, évacuation, extincteur sur l'entrée d'air.</li></ol>
<h2>Fumée en cabine : ne pas sortir les masques passagers</h2>
<p>Ils mélangent l'oxygène à l'air de la cabine : le passager respirerait la fumée, et l'oxygène libéré alimenterait le feu. Consigne : se baisser et respirer à travers un tissu humide.</p>
<h2>Toilettes</h2>
<p>Lieu à risque : papier, serviettes, espace fermé. Elles ont un détecteur de fumée et un extincteur automatique au halon sur chaque poubelle.</p>
<h2>Feu de frein</h2>
<p>Poudre sèche en premier choix, mousse en dernier recours selon le manuel. Eau en jet et CO₂ refroidissent trop vite : choc thermique, éclatement.</p>`,
    `<h2>Carburettor fire on starting (piston engine)</h2>
<ol><li>Cut the fuel supply: selector, booster pump, mixture to cut-off.</li><li>Keep the starter turning: the fire is drawn into the engine.</li><li>Full throttle, to burn off quickly what is left.</li><li>If the fire goes on: ignition and battery off, evacuate, extinguisher on the air intake.</li></ol>
<h2>Smoke in the cabin: do not drop the passenger masks</h2>
<p>They mix oxygen with cabin air: the passenger would breathe the smoke, and the oxygen released would feed the fire. Instruction: stay low and breathe through a damp cloth.</p>
<h2>Toilets</h2>
<p>A risky place: paper, towels, enclosed space. They have a smoke detector and an automatic halon extinguisher on each waste bin.</p>
<h2>Brake fire</h2>
<p>Dry powder first, foam as a last resort according to the manual. A jet of water or CO₂ cools too fast: thermal shock, burst.</p>`],
  },
  "ops/urgences/cisaillement-sillage": {
    ref: [["070", "163–169"]],
    more: [`<h2>Raisonner en énergie</h2>
<p>Au premier instant, la vitesse <strong>sol</strong> ne change pas : l'avion est lourd. C'est la vitesse <strong>indiquée</strong> qui bouge.</p>
${tw(["Le vent change ainsi", "Vitesse indiquée", "Trajectoire", "Piège"], [["Plus de face, ou moins d'arrière", "augmente", "au-dessus du plan", "Réduire les gaz, puis traverser la zone inverse sans poussée"], ["Moins de face, ou plus d'arrière", "chute", "sous le plan", "Peu d'énergie, près du sol"]])}
<h2>Rafale descendante : les chiffres</h2>
<ul><li>Colonne de moins de 2 km de diamètre, étalée sur 4 km au sol.</li><li>Jusqu'à 6 000 ft/min vers le bas et 120 kt de différence de vent.</li><li>Ordre à la traversée : vent de face, puis courant descendant, puis vent arrière. L'embellie du début est l'avertissement.</li><li>La pression au sol augmente sous la colonne : l'altimètre peut indiquer moins que la hauteur réelle.</li></ul>
<h2>Tourbillons de sillage : où ne pas être</h2>
<ul><li>Ils naissent à la rotation et cessent au toucher de la roue avant.</li><li>Sans vent, ils s'écartent de l'axe à environ 5 kt chacun. Un vent traversier de <strong>5 kt</strong> en garde un sur la piste : c'est le cas le plus défavorable, avec un léger vent arrière.</li></ul>`,
    `<h2>Think in terms of energy</h2>
<p>At first the <strong>ground</strong> speed does not change: the aircraft is heavy. It is the <strong>indicated</strong> airspeed that moves.</p>
${tw(["The wind changes like this", "Indicated airspeed", "Path", "Trap"], [["More headwind, or less tailwind", "increases", "above the glide path", "Reducing thrust, then crossing the opposite zone without power"], ["Less headwind, or more tailwind", "falls", "below the glide path", "Little energy, close to the ground"]])}
<h2>Microburst: the figures</h2>
<ul><li>Column less than 2 km across, spreading over 4 km at the ground.</li><li>Up to 6,000 ft/min downwards and 120 kt of wind change.</li><li>Order when crossing: headwind, then downdraught, then tailwind. The improvement at the start is the warning.</li><li>Pressure at the surface rises under the column: the altimeter may read less than the true height.</li></ul>
<h2>Wake vortices: where not to be</h2>
<ul><li>They start at rotation and end when the nose wheel touches down.</li><li>With no wind they move away from the centreline at about 5 kt each. A <strong>5 kt</strong> crosswind keeps one on the runway: this is the worst case, with a light tailwind.</li></ul>`],
  },
  "ops/hiver/degivrage": {
    ref: [["070", "143–150"]],
    more: [`<h2>Ce que le commandant de bord doit recevoir</h2>
<ol><li>Le type de fluide.</li><li>La proportion fluide/eau (types II, III et IV).</li><li>L'heure de <strong>début</strong> de la dernière couche.</li><li>La confirmation que l'avion est propre.</li></ol>
<h2>Trois contrôles</h2>
<ul><li><strong>Avant</strong> le traitement : surfaces critiques, fuselage, train.</li><li><strong>Juste après</strong> : par une personne qualifiée.</li><li><strong>Avant le décollage</strong> : visuel, normalement depuis l'intérieur.</li></ul>
<h2>Givre transparent et carburant froid</h2>
<p>Après un vol en altitude, le carburant de l'aile est très froid. Pluie ou air humide peuvent former une glace claire sur l'extrados, même par température positive. Invisible, elle se cherche <strong>au toucher</strong>. Arrachée au décollage, elle peut entrer dans un moteur arrière.</p>
<h2>Pourquoi un fluide épais s'en va-t-il au décollage ?</h2>
<p>Sa viscosité chute sous l'effet du frottement de l'air. À l'arrêt, il forme un film épais ; à la course au décollage, il s'écoule. Appliqué sur un avion lent, il partirait trop tard : d'où le type III.</p>
<p>Le temps de protection des tables est une estimation. Pluie verglaçante forte, vent fort, souffle d'un autre avion ou peau d'aile plus froide que l'air le raccourcissent.</p>`,
    `<h2>What the commander must be told</h2>
<ol><li>The type of fluid.</li><li>The fluid/water ratio (types II, III and IV).</li><li>The time the last coat was <strong>started</strong>.</li><li>Confirmation that the aircraft is clean.</li></ol>
<h2>Three checks</h2>
<ul><li><strong>Before</strong> treatment: critical surfaces, fuselage, gear.</li><li><strong>Right after</strong>: by a qualified person.</li><li><strong>Before take-off</strong>: visual, normally from inside.</li></ul>
<h2>Clear ice and cold fuel</h2>
<p>After a flight at altitude, the fuel in the wing is very cold. Rain or moist air can form clear ice on the upper surface, even above 0 °C. It cannot be seen and is found <strong>by touch</strong>. If it breaks off on take-off, it can enter a rear engine.</p>
<h2>Why does a thick fluid leave on take-off?</h2>
<p>Its viscosity drops under the shear of the air. At rest it forms a thick film; during the take-off run it flows off. On a slow aircraft it would leave too late: hence type III.</p>
<p>The holdover time in the tables is an estimate. Heavy freezing rain, strong wind, jet blast or a wing skin colder than the air all shorten it.</p>`],
  },
  "ops/hiver/pistes": {
    ref: [["070", "188–192"]],
    more: [`<h2>Quatre aquaplanages</h2>
${tw(["Type", "Condition", "Vitesse"], [["Dynamique partiel", "La bande de roulement repose en partie sur l'eau", "Bien sous la vitesse calculée"], ["Dynamique total", "Eau plus profonde que les sillons du pneu", "9 √P ou 7,7 √P"], ["Visqueux", "Film fin mêlé de poussière, de gomme ou sur peinture", "Faible"], ["Dévulcanisation", "Roue bloquée, vapeur, gomme fondue", "Jusqu'à presque l'arrêt"]])}
<p>Avec P en <strong>bar</strong>, roue en rotation : V ≈ 34 √P. Pour 14 bar (203 psi) : 127 kt par cette formule, 128 kt avec 9 √203.</p>
<h2>Se poser sur piste mouillée</h2>
<ol><li>Toucher ferme, dans la zone de toucher.</li><li>Aérofreins sortis aussitôt : ils remettent le poids sur les roues.</li><li>Roue avant au sol sans attendre.</li><li>Inverseurs au maximum, tôt : ils sont le plus efficaces à grande vitesse.</li><li>Freinage régulier, antipatinage en service.</li></ol>
<h2>Lire un ancien SNOWTAM</h2>
<p>Les cours et questions anciens emploient des coefficients de frottement (0,40 et plus : bon ; 0,25 et moins : médiocre) et une validité de 24 h. Le format mondial en vigueur depuis novembre 2021 donne un code de 0 à 6 par tiers, valable 8 h.</p>`,
    `<h2>Four kinds of aquaplaning</h2>
${tw(["Type", "Condition", "Speed"], [["Partial dynamic", "Part of the tread rides on water", "Well below the calculated speed"], ["Total dynamic", "Water deeper than the tyre grooves", "9 √P or 7.7 √P"], ["Viscous", "Thin film mixed with dust or rubber, or on paint", "Low"], ["Reverted rubber", "Locked wheel, steam, melted rubber", "Down to almost a stop"]])}
<p>With P in <strong>bar</strong>, rotating wheel: V ≈ 34 √P. For 14 bar (203 psi): 127 kt with this formula, 128 kt with 9 √203.</p>
<h2>Landing on a wet runway</h2>
<ol><li>Firm touchdown, in the touchdown zone.</li><li>Spoilers out at once: they put the weight back on the wheels.</li><li>Nose wheel down without delay.</li><li>Maximum reverse, early: it works best at high speed.</li><li>Steady braking, anti-skid on.</li></ol>
<h2>Reading an old SNOWTAM</h2>
<p>Older courses and questions use friction coefficients (0.40 and above: good; 0.25 and below: poor) and a validity of 24 h. The global format in force since November 2021 gives a code from 0 to 6 per third, valid for 8 h.</p>`],
  },
  "ops/speciales/bruit-oiseaux": {
    ref: [["070", "150–156"]],
    more: [`<h2>Limites à la réduction de bruit</h2>
<ul><li>Pas de réduction de poussée sous <strong>800 ft</strong> au-dessus de l'aérodrome.</li><li>La poussée réduite garde une pente d'au moins <strong>4 %</strong>, tous moteurs en marche.</li><li>Les obstacles restent franchis avec marge, en tenant compte d'une panne moteur et du temps pour remettre la pleine poussée.</li><li>Les procédures d'un même type d'avion sont les mêmes sur tous les aérodromes : moins d'erreurs.</li></ul>
<h2>À l'approche</h2>
<p>L'avion est en configuration d'atterrissage au plus tard à 5 NM du seuil ou à l'Outer Marker. Pas de taux de descente excessif, pas de virage final trop court pour stabiliser l'approche.</p>
<h2>Oiseaux : le rôle de l'équipage</h2>
<p>Signaler toute observation au contrôle, même sans impact. La force du choc varie comme le carré de la vitesse : ralentir sous 10 000 ft dans une zone d'oiseaux est la meilleure protection. Un groupe d'oiseaux plonge quand il est surpris : passer au-dessus.</p>`,
    `<h2>Limits to noise abatement</h2>
<ul><li>No thrust reduction below <strong>800 ft</strong> above the aerodrome.</li><li>Reduced thrust keeps a gradient of at least <strong>4 %</strong> with all engines running.</li><li>Obstacles are still cleared with a margin, allowing for an engine failure and the time to restore full thrust.</li><li>The procedures for one aircraft type are the same at every aerodrome: fewer errors.</li></ul>
<h2>On approach</h2>
<p>The aircraft is in landing configuration no later than 5 NM from the threshold or the outer marker. No excessive rate of descent, no final turn too close to stabilise the approach.</p>
<h2>Birds: the crew's part</h2>
<p>Report every sighting to ATC, even with no strike. Impact force varies with the square of speed: slowing down below 10,000 ft in a bird area is the best protection. A startled flock dives: pass above it.</p>`],
  },
  "ops/speciales/surete-mp": {
    ref: [["070", "92–98 et 170–188"]],
    more: [`<h2>Détournement : ce que fait l'équipage</h2>
<ul><li>Garder la route et le niveau attribués tant que le contrôle n'est pas informé ou que l'avion n'est pas en couverture radar.</li><li>Afficher 7500. Si le contrôle demande de confirmer le code et que l'équipage ne répond pas, la réponse est prise comme un oui.</li><li>Obligé de quitter la route sans pouvoir le dire : tenter un message sur 121,5 et prendre un niveau décalé des niveaux IFR usuels.</li></ul>
<h2>Matières radioactives : lire l'étiquette</h2>
${tw(["Étiquette", "Indice de transport (TI)"], [["I blanche", "0"], ["II jaune", "de plus de 0 à 1"], ["III jaune", "de plus de 1 à 10"], ["III jaune, utilisation exclusive", "plus de 10"]])}
<p>Les TI de tous les colis s'additionnent ; le total par avion est limité par les Instructions techniques.</p>
<h2>Accepter un colis</h2>
<ul><li>Document de transport en deux exemplaires, en anglais au moins.</li><li>Liste d'acceptation remplie ; emballage sans fuite ni dommage.</li><li>Étiquette « avion cargo uniquement » : jamais sur un vol passagers.</li><li>Rien en cabine ni au poste, sauf exceptions prévues.</li><li>En vol, en cas d'urgence : donner au contrôle le numéro ONU, la classe, la quantité et l'emplacement.</li></ul>`,
    `<h2>Hijack: what the crew does</h2>
<ul><li>Keep the assigned route and level until ATC is informed or the aircraft is in radar coverage.</li><li>Set 7500. If ATC asks for confirmation of the code and the crew does not answer, this is taken as a yes.</li><li>Forced off route with no means of saying so: try a message on 121.5 and take a level offset from the usual IFR levels.</li></ul>
<h2>Radioactive material: reading the label</h2>
${tw(["Label", "Transport index (TI)"], [["I white", "0"], ["II yellow", "more than 0, up to 1"], ["III yellow", "more than 1, up to 10"], ["III yellow, exclusive use", "more than 10"]])}
<p>The TIs of all packages are added up; the total per aircraft is limited by the Technical Instructions.</p>
<h2>Accepting a package</h2>
<ul><li>Transport document in two copies, in English at least.</li><li>Acceptance checklist completed; packaging with no leak or damage.</li><li>“Cargo aircraft only” label: never on a passenger flight.</li><li>Nothing in the cabin or on the flight deck, apart from listed exceptions.</li><li>In flight, in an emergency: give ATC the UN number, class, quantity and location.</li></ul>`],
  },
  "droit/conventions/chicago": {
    ref: [["010", "7–20"]],
    more: [`<h2>D'autres articles à connaître</h2>
${tw(["Article", "Contenu"], [["3 bis", "Pas d'usage des armes contre un avion civil en vol. Un État peut exiger l'atterrissage d'un avion qui survole son territoire sans droit"], ["8", "Aucun survol par un aéronef sans pilote sans autorisation spéciale"], ["9", "Zones interdites permises, sans distinction entre les avions du pays et les avions étrangers en service régulier"], ["16", "Droit de visiter un avion étranger, sans retard excessif"], ["95", "Dénonciation possible ; elle prend effet un an après réception"]])}
<h2>Deux accords annexes</h2>
<p>Ils ont été signés en même temps que la convention, mais restent indépendants. L'accord de <strong>transit</strong> donne les libertés 1 et 2. L'accord de <strong>transport</strong> y ajoute les libertés 3 à 5 ; peu d'États l'ont adopté. D'où l'importance des accords bilatéraux.</p>
<h2>Cabotage : le piège</h2>
<p>Un État qui l'accorde à un autre État à titre exclusif doit s'attendre à la même demande des autres : l'article 7 interdit l'exclusivité. En pratique, on le refuse presque partout, sauf dans l'Union européenne.</p>`,
    `<h2>Other articles to know</h2>
${tw(["Article", "Content"], [["3 bis", "No use of weapons against a civil aircraft in flight. A State may require the landing of an aircraft flying over its territory without authority"], ["8", "No flight by a pilotless aircraft without special authorisation"], ["9", "Prohibited areas are allowed, with no distinction between national and foreign aircraft on scheduled services"], ["16", "Right to search a foreign aircraft, without unreasonable delay"], ["95", "Denunciation is possible; it takes effect one year after receipt"]])}
<h2>Two side agreements</h2>
<p>They were signed at the same time as the convention but stand on their own. The <strong>transit</strong> agreement gives freedoms 1 and 2. The <strong>transport</strong> agreement adds freedoms 3 to 5; few States adopted it. Hence the importance of bilateral agreements.</p>
<h2>Cabotage: the trap</h2>
<p>A State that grants it exclusively to another State must expect the same request from the others: Article 7 forbids exclusivity. In practice it is refused almost everywhere, except within the European Union.</p>`],
  },
  "droit/conventions/securite-conventions": {
    ref: [["010", "20–25"]],
    more: [`<h2>Tokyo : exiger ou demander ?</h2>
${tw(["À qui", "Le commandant de bord peut"], [["Équipage", "<strong>exiger</strong> son aide pour contraindre une personne"], ["Passagers", "la <strong>demander</strong> ou l'autoriser, jamais l'exiger"]])}
<p>Au-dessus de l'État d'immatriculation ou de la haute mer, ces pouvoirs ne valent que si le dernier décollage ou le prochain atterrissage prévu est dans un autre État.</p>
<h2>Deux conventions sur les biens</h2>
<ul><li><strong>Rome 1933</strong> : saisie conservatoire d'un avion par un créancier. Exemptés : les avions d'État, ceux d'une ligne régulière en service et ceux prêts à partir pour un vol commercial.</li><li><strong>Genève 1948</strong> : reconnaissance internationale des droits sur un avion (propriété, hypothèque, location).</li></ul>
<h2>Règlement européen 261/2004</h2>
${tw(["Distance du vol", "Indemnité"], [["Jusqu'à 1 500 km", "250 €"], ["Plus de 1 500 km dans l'UE, ou de 1 500 à 3 500 km ailleurs", "400 €"], ["Au-delà de 3 500 km, hors UE", "600 €"]])}
<p>Refus d'embarquement : on cherche d'abord des volontaires. Prise en charge : repas, hôtel, transport vers l'hôtel, communications. Une révision du règlement est discutée depuis plusieurs années : vérifier les montants en vigueur.</p>
<p>Responsabilité du transporteur : les manuels citent encore 113 100 DTS. Ce premier plafond est révisé tous les cinq ans.</p>`,
    `<h2>Tokyo: require or request?</h2>
${tw(["Whom", "The commander may"], [["Crew", "<strong>require</strong> their help to restrain a person"], ["Passengers", "<strong>request</strong> or authorise it, never require it"]])}
<p>Over the State of Registry or the high seas, these powers apply only if the last take-off or the next intended landing is in another State.</p>
<h2>Two conventions on property</h2>
<ul><li><strong>Rome 1933</strong>: precautionary arrest of an aircraft by a creditor. Exempt: State aircraft, aircraft in service on a scheduled line, and those ready to leave on a commercial flight.</li><li><strong>Geneva 1948</strong>: international recognition of rights in an aircraft (ownership, mortgage, lease).</li></ul>
<h2>European Regulation 261/2004</h2>
${tw(["Flight distance", "Compensation"], [["Up to 1,500 km", "€250"], ["Over 1,500 km within the EU, or 1,500 to 3,500 km elsewhere", "€400"], ["Over 3,500 km, outside the EU", "€600"]])}
<p>Denied boarding: volunteers are sought first. Care: meals, hotel, transport to the hotel, communications. A revision of the regulation has been under discussion for several years: check the amounts in force.</p>
<p>Carrier liability: manuals still quote 113,100 SDR. This first ceiling is reviewed every five years.</p>`],
  },
  "droit/conventions/europe": {
    ref: [["010", "26–32 et 480–482"]],
    more: [`<h2>Ne pas confondre les organisations</h2>
${tw(["Organisation", "Nature", "Rôle"], [["AESA", "Agence de l'Union européenne", "Prépare les règles, certifie les types, contrôle les autorités nationales"], ["CEAC", "Conférence d'États européens, plus large que l'UE", "Coordonne les politiques ; textes sans force obligatoire"], ["Eurocontrol", "Organisation d'États, plus large que l'UE", "Gestion du réseau et des créneaux, plans de vol, redevances de route, contrôle de l'espace supérieur à Maastricht"], ["JAA", "Ancienne association d'autorités", "Dissoute en 2009. Ses JAR ont donné les règlements actuels"]])}
<h2>Lire une référence</h2>
<p><strong>CAT.OP.MPA.150</strong> : règle, dans la partie transport commercial du règlement 965/2012. <strong>AMC1 CAT.OP.MPA.150</strong> : une façon acceptée de la respecter. <strong>GM1</strong> : une explication.</p>`,
    `<h2>Do not confuse the organisations</h2>
${tw(["Organisation", "Nature", "Role"], [["EASA", "Agency of the European Union", "Prepares rules, certifies types, oversees national authorities"], ["ECAC", "Conference of European States, wider than the EU", "Coordinates policies; texts are not binding"], ["Eurocontrol", "Organisation of States, wider than the EU", "Network and slot management, flight plans, route charges, upper airspace control at Maastricht"], ["JAA", "Former association of authorities", "Disbanded in 2009. Its JARs led to the current regulations"]])}
<h2>Reading a reference</h2>
<p><strong>CAT.OP.MPA.150</strong>: a rule, in the commercial air transport part of Regulation 965/2012. <strong>AMC1 CAT.OP.MPA.150</strong>: an accepted way to comply with it. <strong>GM1</strong>: an explanation.</p>`],
  },
  "droit/navigabilite/certificats": {
    ref: [["010", "36–43"]],
    more: [`<h2>Qui fait quoi ?</h2>
${tw(["Étape", "Responsable"], [["Concevoir le type et démontrer sa conformité", "Organisme de conception agréé (DOA)"], ["Délivrer le certificat de type", "État de conception"], ["Produire chaque avion conforme au type", "Organisme de production agréé (POA)"], ["Délivrer ou valider le CDN", "État d'immatriculation"], ["Juger un avion endommagé", "État d'immatriculation, même si le dommage a eu lieu ailleurs"], ["Entretenir et garder les dossiers", "Exploitant et organisme de gestion du maintien de la navigabilité"]])}
<h2>Un CDN européen reste valide tant que…</h2>
<ul><li>l'avion est entretenu selon les règles ;</li><li>il reste sur le même registre ;</li><li>le certificat de type n'est pas retiré ;</li><li>le CDN n'est ni suspendu ni retiré.</li></ul>
<p>Avion vendu dans un autre État : le nouvel État d'immatriculation peut s'appuyer sur l'ancien CDN pour délivrer le sien.</p>`,
    `<h2>Who does what?</h2>
${tw(["Step", "Responsible"], [["Design the type and show compliance", "Approved design organisation (DOA)"], ["Issue the type certificate", "State of Design"], ["Build each aircraft to the type", "Approved production organisation (POA)"], ["Issue or validate the CofA", "State of Registry"], ["Assess a damaged aircraft", "State of Registry, even if the damage happened elsewhere"], ["Maintain and keep the records", "Operator and continuing airworthiness organisation"]])}
<h2>A European CofA stays valid as long as…</h2>
<ul><li>the aircraft is maintained under the rules;</li><li>it stays on the same register;</li><li>the type certificate is not withdrawn;</li><li>the CofA is neither suspended nor withdrawn.</li></ul>
<p>Aircraft sold to another State: the new State of Registry may rely on the former CofA to issue its own.</p>`],
  },
  "droit/navigabilite/immatriculation": {
    ref: [["010", "47–50"]],
    more: [`<h2>Plus léger que l'air</h2>
${tw(["Aéronef", "Emplacement", "Hauteur"], [["Dirigeable", "Sur l'enveloppe ou sur les plans de queue", "≥ 50 cm"], ["Ballon sphérique", "Deux endroits opposés, près de l'équateur", "≥ 50 cm"], ["Ballon libre sans pilote", "Sur la plaque d'identification", "—"]])}
<h2>Forme des caractères</h2>
<ul><li>Lettres capitales romaines et chiffres arabes, sans ornement.</li><li>Largeur : deux tiers de la hauteur, sauf le I et le 1.</li><li>Épaisseur du trait : un sixième de la hauteur.</li></ul>
<h2>Exemples de marques de nationalité</h2>
<p>F France, D Allemagne, G Royaume-Uni, I Italie, EC Espagne, HB Suisse, OO Belgique, PH Pays-Bas, OH Finlande, N États-Unis, C Canada, B Chine. Elles viennent des séries d'indicatifs radio attribuées par l'UIT.</p>`,
    `<h2>Lighter than air</h2>
${tw(["Aircraft", "Position", "Height"], [["Airship", "On the hull or on the tail surfaces", "≥ 50 cm"], ["Spherical balloon", "Two opposite places, near the equator", "≥ 50 cm"], ["Unmanned free balloon", "On the identification plate", "—"]])}
<h2>Shape of the characters</h2>
<ul><li>Capital Roman letters and Arabic numerals, without ornament.</li><li>Width: two thirds of the height, except I and 1.</li><li>Line thickness: one sixth of the height.</li></ul>
<h2>Examples of nationality marks</h2>
<p>F France, D Germany, G United Kingdom, I Italy, EC Spain, HB Switzerland, OO Belgium, PH Netherlands, OH Finland, N United States, C Canada, B China. They come from the radio call sign series allocated by the ITU.</p>`],
  },
  "droit/navigabilite/licences": {
    ref: [["010", "53–74"]],
    more: [`<h2>Durée des qualifications</h2>
${tw(["Qualification", "Validité", "Pour proroger"], [["Monomoteur à pistons (SEP)", "24 mois", "Contrôle dans les 3 derniers mois, ou 12 h de vol dans la dernière année dont une heure avec instructeur"], ["Multimoteur à pistons (MEP)", "12 mois", "Contrôle dans les 3 derniers mois et 10 étapes comme commandant de bord (ou une avec examinateur)"], ["Type", "12 mois", "Contrôle dans les 3 derniers mois"], ["Vol aux instruments (IR)", "12 mois", "Contrôle dans les 3 derniers mois"], ["Instructeur", "3 ans", "Deux conditions parmi : expérience, stage, évaluation"]])}
<p>Après la date limite, on ne proroge plus, on <strong>renouvelle</strong> : remise à niveau si nécessaire, puis épreuve.</p>
<h2>MCC : ni licence ni qualification</h2>
<p>La formation au travail en équipage donne un certificat. Il est obligatoire avant une première qualification de type multipilote.</p>
<h2>Aptitude médicale : quand s'arrêter et demander conseil ?</h2>
<ul><li>Opération ou geste invasif, hospitalisation.</li><li>Prise régulière d'un médicament.</li><li>Première prescription de lunettes ou de lentilles.</li><li>Blessure ou maladie importante empêchant de voler, grossesse.</li></ul>
<p>Classe 1 : la première visite se fait dans un centre aéromédical (AeMC) ; les suivantes, chez un médecin agréé (AME). Visite passée dans les 45 jours avant la date limite : la date anniversaire est conservée.</p>`,
    `<h2>How long ratings last</h2>
${tw(["Rating", "Validity", "To revalidate"], [["Single-engine piston (SEP)", "24 months", "Check in the last 3 months, or 12 h of flight in the last year including one hour with an instructor"], ["Multi-engine piston (MEP)", "12 months", "Check in the last 3 months and 10 route sectors as PIC (or one with an examiner)"], ["Type", "12 months", "Check in the last 3 months"], ["Instrument rating (IR)", "12 months", "Check in the last 3 months"], ["Instructor", "3 years", "Two conditions out of: experience, seminar, assessment"]])}
<p>After the expiry date you no longer revalidate, you <strong>renew</strong>: refresher training if needed, then a test.</p>
<h2>MCC: neither a licence nor a rating</h2>
<p>Multi-crew cooperation training gives a certificate. It is required before a first multi-pilot type rating.</p>
<h2>Medical fitness: when to stop and ask for advice?</h2>
<ul><li>Surgery or invasive procedure, admission to hospital.</li><li>Regular use of a medicine.</li><li>First prescription of glasses or contact lenses.</li><li>Significant injury or illness preventing flight, pregnancy.</li></ul>
<p>Class 1: the first examination is at an aero-medical centre (AeMC); later ones with an approved examiner (AME). An examination in the 45 days before expiry keeps the anniversary date.</p>`],
  },
  "droit/regles/regles-air": {
    ref: [["010", "78–84, 103–116 et 125–130"]],
    more: [`<h2>Au sol, qui passe ?</h2>
${tw(["Situation", "Règle"], [["Face à face", "Chacun s'arrête, ou s'écarte vers la droite"], ["Convergence", "Priorité à celui qui vient de la droite"], ["Dépassement", "Priorité à celui qui est dépassé"], ["Barre d'arrêt allumée", "Arrêt obligatoire, même avec une clairance de traverser : attendre l'extinction"]])}
<h2>Vol en formation</h2>
<p>Accord préalable des commandants de bord. Pour le contrôle, la formation compte comme un seul avion. Chacun reste à moins de 0,5 NM (1 km) et 100 ft du chef de formation.</p>
<h2>VFR : limites hautes</h2>
<p>L'OACI interdit le VFR au-dessus du FL200 sauf autorisation. Les règles européennes sont plus strictes : pas de VFR au-dessus du FL195 sans espace réservé ou accord, et aucun accord au-dessus du FL285 là où la séparation verticale est de 1 000 ft (RVSM).</p>
<h2>Plan de vol déposé en vol</h2>
<p>Il doit arriver à l'organisme au moins 10 min avant l'entrée dans l'espace contrôlé. Déposer n'est pas recevoir : attendre la clairance avant d'entrer.</p>`,
    `<h2>On the ground, who goes first?</h2>
${tw(["Situation", "Rule"], [["Head-on", "Each stops, or moves to the right"], ["Converging", "Priority to the one coming from the right"], ["Overtaking", "Priority to the one being overtaken"], ["Lit stop bar", "Stop, even with a clearance to cross: wait until it goes out"]])}
<h2>Formation flight</h2>
<p>Agreed beforehand by the pilots-in-command. For ATC, the formation counts as one aircraft. Each stays within 0.5 NM (1 km) and 100 ft of the leader.</p>
<h2>VFR: upper limits</h2>
<p>ICAO forbids VFR above FL200 unless authorised. European rules are stricter: no VFR above FL195 without reserved airspace or agreement, and no agreement above FL285 where vertical separation is 1,000 ft (RVSM).</p>
<h2>Flight plan filed in flight</h2>
<p>It must reach the unit at least 10 min before entering controlled airspace. Filing is not receiving: wait for the clearance before entering.</p>`],
  },
  "droit/regles/feux": {
    ref: [["010", "83–84, 173–182 et 388"]],
    more: [`<h2>Signaux du pilote au placeur</h2>
${tw(["Geste", "Sens"], [["Main ouverte devant le visage, puis poing fermé", "Freins serrés"], ["Poing fermé, puis main ouverte", "Freins desserrés"], ["Bras tendus, paumes vers l'extérieur, mains ramenées pour se croiser devant le visage", "Mettre les cales"], ["Mains croisées devant le visage, puis bras écartés", "Enlever les cales"], ["Nombre de doigts d'une main", "Prêt à démarrer ce moteur (1 : extérieur gauche)"]])}
<h2>Signaux au sol dans l'aire à signaux</h2>
${tw(["Panneau", "Sens"], [["Carré rouge, croix jaune en diagonale", "Atterrissage interdit"], ["Carré rouge, une diagonale jaune", "Précautions spéciales : mauvais état de l'aire"], ["Haltère blanc", "Atterrir, décoller et rouler sur les pistes et voies seulement"], ["Haltère blanc à barres noires", "Atterrir et décoller sur piste ; rouler ailleurs est permis"], ["Croix blanche ou jaune", "Zone fermée, inutilisable"], ["T blanc ou orange", "Atterrir vers la barre du T, en suivant son pied"], ["C noir sur fond jaune", "Bureau de piste (comptes rendus)"], ["Double croix blanche", "Vols de planeurs"]])}`,
    `<h2>Signals from pilot to marshaller</h2>
${tw(["Gesture", "Meaning"], [["Open hand in front of the face, then clenched fist", "Brakes engaged"], ["Clenched fist, then open hand", "Brakes released"], ["Arms extended, palms outwards, hands moved in to cross in front of the face", "Insert chocks"], ["Hands crossed in front of the face, then arms moved apart", "Remove chocks"], ["Number of fingers on one hand", "Ready to start that engine (1: left outer)"]])}
<h2>Ground signals in the signal area</h2>
${tw(["Panel", "Meaning"], [["Red square, yellow diagonal cross", "Landing prohibited"], ["Red square, one yellow diagonal", "Special precautions: poor state of the area"], ["White dumb-bell", "Land, take off and taxi on runways and taxiways only"], ["White dumb-bell with black bars", "Land and take off on runways; taxiing elsewhere is allowed"], ["White or yellow cross", "Closed area, unfit for use"], ["White or orange T", "Land along the shaft, towards the cross arm"], ["Black C on yellow", "Air traffic services reporting office"], ["Double white cross", "Glider flights"]])}`],
  },
  "droit/regles/transpondeur": {
    ref: [["010", "319–326 et 339–345"]],
    more: [`<h2>Comment le contrôleur vous identifie</h2>
<ul><li><strong>Radar secondaire</strong> : lecture de l'indicatif dans l'étiquette, code particulier, passage de STANDBY à normal, ou IDENT.</li><li><strong>Radar primaire</strong> : position annoncée au-dessus d'un repère connu, cap constaté, ou virage demandé d'au moins 30°.</li></ul>
<h2>Contrôle de votre altitude transmise</h2>
<p>Au premier contact, annoncer le niveau : le contrôleur le compare à l'écran. L'écart admis est de <strong>± 200 ft</strong> en espace RVSM et de <strong>± 300 ft</strong> ailleurs. Au-delà : vérifier le calage, puis couper le mode C si l'écart reste.</p>
<h2>Interception : ce que fait l'intercepteur</h2>
<ol><li>Approche par l'arrière, lentement. Un seul avion se place à gauche, un peu au-dessus et devant.</li><li>Balancement des ailes : suivre.</li><li>Ordres radio contraires d'une autre source : demander des précisions, mais continuer à <strong>suivre l'intercepteur</strong>.</li></ol>`,
    `<h2>How the controller identifies you</h2>
<ul><li><strong>Secondary radar</strong>: call sign read in the label, discrete code, switching from STANDBY to normal, or IDENT.</li><li><strong>Primary radar</strong>: position reported over a known point, observed heading, or a requested turn of at least 30°.</li></ul>
<h2>Checking your transmitted altitude</h2>
<p>On first contact, state your level: the controller compares it with the display. The tolerance is <strong>± 200 ft</strong> in RVSM airspace and <strong>± 300 ft</strong> elsewhere. Beyond that: check the setting, then switch mode C off if the difference remains.</p>
<h2>Interception: what the interceptor does</h2>
<ol><li>Slow approach from behind. One aircraft only takes position on the left, slightly above and ahead.</li><li>Rocking wings: follow.</li><li>Conflicting radio orders from another source: ask for clarification but keep <strong>following the interceptor</strong>.</li></ol>`],
  },
  "droit/procedures/departs-approches": {
    ref: [["010", "218–225, 241–291"]],
    more: [`<h2>Pentes et angles à retenir</h2>
${tw(["Segment", "Pente optimale", "Pente maximale", "Angle"], [["Initial", "4 %", "8 %", "≤ 90° (précision) ou 120° (classique) avec l'axe suivant"], ["Intermédiaire", "presque nulle", "5,2 %", "dans l'axe de la finale ; ≤ 30° si le FAF est une balise"], ["Final, approche classique", "5,2 % (3°)", "6,5 % (A, B) ; 6,1 % (C, D, E)", "directe : ≤ 30° (A, B), ≤ 15° (C, D, E)"], ["Final, ILS", "3°", "3,5° (3° en CAT II/III)", "minimum 2,5°"]])}
<h2>Se retourner vers la finale</h2>
${tw(["Procédure", "Description"], [["45°/180°", "Éloignement guidé, virage de 45°, 1 min (A, B) ou 1 min 15 s (C, D, E) depuis le début du virage, puis 180° de l'autre côté"], ["80°/260°", "Virage de 80°, puis 260° de l'autre côté. Au choix du pilote, sauf interdiction publiée"], ["Virage de base", "Éloignement et rapprochement non réciproques, reliés par un virage"], ["Hippodrome", "Quand la ligne droite manque pour perdre l'altitude, ou que l'entrée directe est impossible"]])}
<p>L'entrée se fait dans un secteur de ± 30° autour de l'axe d'éloignement. Sinon, passer par l'attente ou l'hippodrome.</p>
<h2>Approche interrompue : trois phases</h2>
<ol><li><strong>Initiale</strong> : du MAPt au début de montée (SOC). Pas de virage : l'équipage change la configuration.</li><li><strong>Intermédiaire</strong> : montée jusqu'à 50 m (164 ft) de marge. Virage de 15° au plus.</li><li><strong>Finale</strong> : jusqu'à l'attente, une nouvelle approche ou le retour en route. Virages permis.</li></ol>
<h2>Manœuvres à vue (circling)</h2>
${tw(["Catégorie", "Marge d'obstacle", "OCH la plus basse", "Visibilité la plus basse"], [["A", "295 ft", "394 ft", "1,9 km"], ["B", "295 ft", "492 ft", "2,8 km"], ["C", "394 ft", "591 ft", "3,7 km"], ["D", "394 ft", "689 ft", "4,6 km"], ["E", "492 ft", "787 ft", "6,5 km"]])}
<h2>Départ avec virage : vitesse maximale</h2>
<p>A 120 kt, B 165 kt, C 265 kt, D 290 kt, E 300 kt, sauf limite publiée plus basse. Les procédures de départ supposent <strong>tous les moteurs en marche</strong> : la panne moteur est l'affaire de l'exploitant.</p>`,
    `<h2>Gradients and angles to remember</h2>
${tw(["Segment", "Optimum gradient", "Maximum gradient", "Angle"], [["Initial", "4 %", "8 %", "≤ 90° (precision) or 120° (non-precision) with the next track"], ["Intermediate", "almost flat", "5.2 %", "aligned with final; ≤ 30° if the FAF is a facility"], ["Final, non-precision", "5.2 % (3°)", "6.5 % (A, B); 6.1 % (C, D, E)", "straight-in: ≤ 30° (A, B), ≤ 15° (C, D, E)"], ["Final, ILS", "3°", "3.5° (3° for CAT II/III)", "minimum 2.5°"]])}
<h2>Turning back towards final</h2>
${tw(["Procedure", "Description"], [["45°/180°", "Outbound track, 45° turn, 1 min (A, B) or 1 min 15 s (C, D, E) from the start of the turn, then 180° the other way"], ["80°/260°", "80° turn, then 260° the other way. Pilot's choice, unless published otherwise"], ["Base turn", "Outbound and inbound tracks not reciprocal, joined by a turn"], ["Racetrack", "When there is not enough straight distance to lose altitude, or direct entry is not possible"]])}
<p>Entry is within a sector of ± 30° around the outbound track. Otherwise, go through the hold or the racetrack.</p>
<h2>Missed approach: three phases</h2>
<ol><li><strong>Initial</strong>: from the MAPt to the start of climb (SOC). No turn: the crew changes configuration.</li><li><strong>Intermediate</strong>: climb until 50 m (164 ft) of clearance. Turn of 15° at most.</li><li><strong>Final</strong>: to the hold, a new approach or back en route. Turns allowed.</li></ol>
<h2>Visual manoeuvring (circling)</h2>
${tw(["Category", "Obstacle clearance", "Lowest OCH", "Lowest visibility"], [["A", "295 ft", "394 ft", "1.9 km"], ["B", "295 ft", "492 ft", "2.8 km"], ["C", "394 ft", "591 ft", "3.7 km"], ["D", "394 ft", "689 ft", "4.6 km"], ["E", "492 ft", "787 ft", "6.5 km"]])}
<h2>Departure with a turn: maximum speed</h2>
<p>A 120 kt, B 165 kt, C 265 kt, D 290 kt, E 300 kt, unless a lower limit is published. Departure procedures assume <strong>all engines running</strong>: engine failure is for the operator to plan.</p>`],
    quiz: [["Un obstacle de 900 ft se trouve à 4 NM de l'extrémité de piste. Quelle pente sera publiée ?", "Surface à 2,5 % : 16 + 0,025 × 24 304 = 624 ft, l'obstacle la perce. Pente vers l'obstacle : 884 / 24 304 = 3,6 %. Plus 0,8 % : 4,4 %.", "An obstacle 900 ft high is 4 NM from the runway end. What gradient will be published?", "2.5 % surface: 16 + 0.025 × 24,304 = 624 ft, the obstacle breaks through. Gradient to the obstacle: 884 / 24,304 = 3.6 %. Plus 0.8 %: 4.4 %."]],
  },
  "droit/procedures/attente-altimetrie": {
    ref: [["010", "103–112 et 229–238"]],
    more: [`<h2>Attente en turbulence</h2>
${tw(["Niveau", "Vitesse normale", "En turbulence"], [["Jusqu'à 14 000 ft", "230 kt (A, B : 170 kt)", "280 kt (A, B : 170 kt)"], ["14 000 à 20 000 ft", "240 kt", "280 kt ou M 0,80, la plus faible"], ["20 000 à 34 000 ft", "265 kt", "280 kt ou M 0,80, la plus faible"], ["Au-dessus de 34 000 ft", "M 0,83", "M 0,83"]])}
<p>La vitesse de turbulence demande l'accord du contrôle, sauf si la carte indique que l'aire la prévoit.</p>
<h2>Corriger le vent</h2>
<ol><li>En rapprochement, mesurer la dérive : le guidage la donne.</li><li>En éloignement, appliquer environ <strong>trois fois</strong> cette dérive : les deux virages n'ont pas été corrigés.</li><li>Ajuster le chronomètre pour une minute en rapprochement. Vent arrière en éloignement : raccourcir.</li></ol>
<h2>EAT</h2>
<p>L'heure d'approche prévue est donnée quand le retard atteint 10 min. C'est l'heure de <strong>quitter</strong> l'attente. En panne radio, elle fixe le début de la descente.</p>
<h2>Calculer le niveau de transition</h2>
<p>TA 5 000 ft, QNH 1003. Le niveau dont l'altitude réelle est au moins 5 000 ft : 5 000 + (1013 − 1003) × 27 = 5 270 ft de pression. Premier niveau utilisable : <strong>FL 55</strong>, ou FL 60 là où l'on exige 1 000 ft de couche ou des dizaines entières. QNH bas : niveau de transition plus haut.</p>
<h2>Contrôle des altimètres avant le vol</h2>
<p>Au QNH, sur un point d'altitude connue : ± 60 ft si l'appareil est vérifié jusqu'à 30 000 ft, ± 80 ft s'il l'est jusqu'à 50 000 ft. L'exploitant peut être plus strict.</p>`,
    `<h2>Holding in turbulence</h2>
${tw(["Level", "Normal speed", "In turbulence"], [["Up to 14,000 ft", "230 kt (A, B: 170 kt)", "280 kt (A, B: 170 kt)"], ["14,000 to 20,000 ft", "240 kt", "280 kt or M 0.80, whichever is less"], ["20,000 to 34,000 ft", "265 kt", "280 kt or M 0.80, whichever is less"], ["Above 34,000 ft", "M 0.83", "M 0.83"]])}
<p>The turbulence speed needs ATC approval, unless the chart shows that the area allows for it.</p>
<h2>Correcting for wind</h2>
<ol><li>Inbound, measure the drift: the track guidance gives it.</li><li>Outbound, apply about <strong>three times</strong> that drift: the two turns were not corrected.</li><li>Adjust the timing for one minute inbound. Tailwind outbound: shorten.</li></ol>
<h2>EAT</h2>
<p>The expected approach time is given when the delay reaches 10 min. It is the time to <strong>leave</strong> the hold. With a radio failure, it sets the start of descent.</p>
<h2>Working out the transition level</h2>
<p>TA 5,000 ft, QNH 1003. The level whose true altitude is at least 5,000 ft: 5,000 + (1013 − 1003) × 27 = 5,270 ft of pressure altitude. First usable level: <strong>FL 55</strong>, or FL 60 where a 1,000 ft layer or whole tens are required. Low QNH: higher transition level.</p>
<h2>Altimeter check before flight</h2>
<p>On QNH, at a point of known elevation: ± 60 ft if the instrument is tested to 30,000 ft, ± 80 ft if tested to 50,000 ft. The operator may be stricter.</p>`],
  },
  "droit/ats/espaces": {
    ref: [["010", "91–100, 147–173"]],
    more: [`<h2>Service consultatif : une étape intermédiaire</h2>
<p>La classe F est temporaire : elle existe avant qu'un vrai service de contrôle soit en place. Un vol IFR qui ne veut pas du service dépose quand même un plan de vol et annonce ses changements.</p>
<h2>Ce que la tour doit dire, et quand</h2>
${tw(["Moment", "Information"], [["Avant la mise en route, sur demande", "Heure prévue de décollage"], ["Avant le roulage", "Piste, vent, QNH, température (turbine), visibilité ou RVR, heure"], ["Avant le décollage", "Changement de vent, de température, de visibilité ; météo significative au départ"], ["Avant l'entrée en circuit", "Piste, vent, QNH"], ["En finale", "Danger soudain, variation du vent, état de piste, panne d'une aide, RVR"]])}
<h2>Choix de la piste en service</h2>
<p>Face au vent en général. La tour tient aussi compte du trafic, de la longueur, des aides disponibles et du bruit. L'équipage peut demander une autre piste, quitte à attendre.</p>
<h2>Balisage</h2>
<p>La rampe d'approche s'allume aussi de jour à la demande d'un avion, et toujours quand les feux de piste sont allumés. Les feux d'une piste non utilisée restent éteints.</p>`,
    `<h2>Advisory service: an interim step</h2>
<p>Class F is temporary: it exists until a real control service is set up. An IFR flight that does not want the service still files a flight plan and reports its changes.</p>
<h2>What the tower must say, and when</h2>
${tw(["When", "Information"], [["Before start-up, on request", "Expected take-off time"], ["Before taxi", "Runway, wind, QNH, temperature (turbine), visibility or RVR, time"], ["Before take-off", "Change of wind, temperature or visibility; significant weather on departure"], ["Before entering the circuit", "Runway, wind, QNH"], ["On final", "Sudden hazard, wind variation, runway state, failure of an aid, RVR"]])}
<h2>Choosing the runway in use</h2>
<p>Usually into wind. The tower also considers traffic, length, available aids and noise. The crew may ask for another runway, even if it means waiting.</p>
<h2>Lighting</h2>
<p>Approach lights are also turned on by day at an aircraft's request, and always when the runway lights are on. The lights of a runway not in use stay off.</p>`],
  },
  "droit/ats/separation": {
    ref: [["010", "134–144, 186–213, 296–313 et 319–326"]],
    more: [`<h2>Séparation longitudinale sans radar</h2>
${tw(["Situation", "Minimum"], [["Même route, même niveau", "15 min"], ["Idem, aides permettant des positions fréquentes", "10 min"], ["Partis du même aérodrome ou passés au même point, le premier plus rapide d'au moins 20 kt", "5 min"], ["Idem, d'au moins 40 kt", "3 min"], ["Routes qui se croisent", "15 min, ou 10 min avec positions fréquentes"], ["Montée ou descente à travers le niveau de l'autre", "15 min ; 10 min avec positions fréquentes ; 5 min si le changement commence dans les 10 min après un point précis"], ["Routes opposées", "Séparation verticale de 10 min avant à 10 min après le croisement estimé"], ["Distance DME ou GNSS", "20 NM ; 10 NM si le premier est plus rapide de 20 kt, ou en montée et descente"]])}
<h2>Technique du nombre de Mach</h2>
${tw(["Premier avion plus rapide de", "Intervalle"], [["0 (même Mach)", "10 min"], ["M 0,02", "9 min"], ["M 0,03", "8 min"], ["M 0,04", "7 min"], ["M 0,05", "6 min"], ["M 0,06", "5 min"]])}
<h2>Au départ</h2>
<ul><li><strong>1 min</strong> si les routes divergent d'au moins 45° juste après le décollage.</li><li><strong>2 min</strong> sur la même route si le premier est plus rapide d'au moins 40 kt.</li><li><strong>5 min</strong> si le second doit traverser le niveau du premier.</li></ul>
<h2>Pistes parallèles : écart entre les axes</h2>
${tw(["Utilisation", "Écart minimal"], [["Approches indépendantes", "1 035 m, avec une zone interdite (NTZ) surveillée entre les axes"], ["Approches dépendantes (séparation en diagonale)", "915 m"], ["Départs indépendants", "760 m, routes divergentes d'au moins 15°"], ["Une piste pour l'arrivée, l'autre pour le départ", "760 m, corrigés de 30 m par 150 m de décalage des seuils"]])}
<h2>Sillage à l'atterrissage, sans radar</h2>
<p>Moyen derrière lourd : 2 min. Léger derrière lourd ou moyen : 3 min. Le contrôleur n'applique pas ces temps à un avion qui a accepté d'assurer lui-même sa séparation à vue : c'est alors au pilote de garder la distance.</p>
<h2>Réglage de vitesse</h2>
<p>Pas de réduction sous 250 kt en descente initiale sans accord de l'équipage. Pas d'ordre de vitesse à un avion en attente. Descendre vite et ralentir en même temps ne va pas ensemble : dire lequel des deux est possible.</p>`,
    `<h2>Longitudinal separation without radar</h2>
${tw(["Situation", "Minimum"], [["Same track, same level", "15 min"], ["Same, with aids giving frequent positions", "10 min"], ["Same departure aerodrome or same reporting point, the first at least 20 kt faster", "5 min"], ["Same, at least 40 kt faster", "3 min"], ["Crossing tracks", "15 min, or 10 min with frequent positions"], ["Climbing or descending through the other's level", "15 min; 10 min with frequent positions; 5 min if the change starts within 10 min of an exact reporting point"], ["Opposite tracks", "Vertical separation from 10 min before to 10 min after the estimated crossing"], ["DME or GNSS distance", "20 NM; 10 NM if the first is 20 kt faster, or in climb and descent"]])}
<h2>Mach number technique</h2>
${tw(["First aircraft faster by", "Interval"], [["0 (same Mach)", "10 min"], ["M 0.02", "9 min"], ["M 0.03", "8 min"], ["M 0.04", "7 min"], ["M 0.05", "6 min"], ["M 0.06", "5 min"]])}
<h2>On departure</h2>
<ul><li><strong>1 min</strong> if tracks diverge by at least 45° right after take-off.</li><li><strong>2 min</strong> on the same track if the first is at least 40 kt faster.</li><li><strong>5 min</strong> if the second has to cross the level of the first.</li></ul>
<h2>Parallel runways: spacing between centrelines</h2>
${tw(["Use", "Minimum spacing"], [["Independent approaches", "1,035 m, with a monitored no-transgression zone (NTZ) between them"], ["Dependent approaches (diagonal separation)", "915 m"], ["Independent departures", "760 m, tracks diverging by at least 15°"], ["One runway for arrivals, the other for departures", "760 m, adjusted by 30 m per 150 m of threshold stagger"]])}
<h2>Wake turbulence on landing, without radar</h2>
<p>Medium behind heavy: 2 min. Light behind heavy or medium: 3 min. ATC does not apply these times to an aircraft that has accepted to maintain its own visual separation: keeping the distance is then up to the pilot.</p>
<h2>Speed control</h2>
<p>No reduction below 250 kt in initial descent without the crew's agreement. No speed instruction to an aircraft in a hold. Descending fast and slowing down at the same time do not go together: say which one is possible.</p>`],
    quiz: [["Deux avions sur la même route au même niveau : M 0,84 puis M 0,80. Quel intervalle minimal au point commun ?", "Le premier est plus rapide de M 0,04 : 7 min.", "Two aircraft on the same track at the same level: M 0.84 then M 0.80. Minimum interval at the common point?", "The first is faster by M 0.04: 7 min."]],
  },
  "droit/aerodromes/ais": {
    ref: [["010", "363–372"]],
    more: [`<h2>Où chercher dans l'AIP ?</h2>
${tw(["Question", "Section"], [["Différences avec l'OACI, documents à bord, heures de lever du soleil", "GEN"], ["Redevances d'aérodrome et de route", "GEN 4"], ["Règles, espaces, FIR, TMA", "ENR 1 et 2"], ["Routes ATS", "ENR 3"], ["Aides à la navigation en route", "ENR 4"], ["Zones interdites, réglementées, dangereuses", "ENR 5"], ["Fiche d'un aérodrome : distances déclarées, balisage, cartes", "AD 2"]])}
<h2>Une zone, trois lettres</h2>
<ul><li><strong>P</strong> (interdite) : on n'entre pas.</li><li><strong>R</strong> (réglementée) : on entre sous conditions.</li><li><strong>D</strong> (dangereuse) : activités dangereuses à certaines heures ; l'entrée n'est pas interdite.</li></ul>
<h2>Code couleur des volcans (ASHTAM)</h2>
${tw(["Couleur", "Sens"], [["Vert", "Volcan calme"], ["Jaune", "Activité au-dessus de la normale"], ["Orange", "Éruption probable, ou en cours avec peu de cendres"], ["Rouge", "Éruption forte en cours ou imminente, cendres importantes"]])}
<h2>Après le vol</h2>
<p>L'équipage signale les défauts des installations et les oiseaux observés : l'AIS transmet et publie si besoin.</p>`,
    `<h2>Where to look in the AIP?</h2>
${tw(["Question", "Section"], [["Differences from ICAO, documents on board, sunrise times", "GEN"], ["Aerodrome and route charges", "GEN 4"], ["Rules, airspace, FIR, TMA", "ENR 1 and 2"], ["ATS routes", "ENR 3"], ["En-route navigation aids", "ENR 4"], ["Prohibited, restricted, danger areas", "ENR 5"], ["Data for one aerodrome: declared distances, lighting, charts", "AD 2"]])}
<h2>One area, three letters</h2>
<ul><li><strong>P</strong> (prohibited): no entry.</li><li><strong>R</strong> (restricted): entry under conditions.</li><li><strong>D</strong> (danger): dangerous activities at certain times; entry is not forbidden.</li></ul>
<h2>Volcano colour code (ASHTAM)</h2>
${tw(["Colour", "Meaning"], [["Green", "Quiet volcano"], ["Yellow", "Activity above normal"], ["Orange", "Eruption likely, or under way with little ash"], ["Red", "Strong eruption under way or imminent, significant ash"]])}
<h2>After the flight</h2>
<p>The crew reports faulty facilities and birds observed: the AIS passes it on and publishes if needed.</p>`],
  },
  "droit/aerodromes/aerodromes-infra": {
    ref: [["010", "375–425"]],
    more: [`<h2>Lire la piste depuis le poste</h2>
${tw(["Marque", "Règle"], [["Bandes de seuil", "Selon la largeur : 18 m → 4, 23 m → 6, 30 m → 8, 45 m → 12, 60 m → 16"], ["Numéro", "Dixième du cap magnétique d'approche, arrondi ; L, C, R pour les parallèles"], ["Zone de toucher", "Paires de marques selon la LDA : moins de 900 m → 1 ; 900 à 1 200 → 2 ; 1 200 à 1 500 → 3 ; 1 500 à 2 400 → 4 ; plus → 6"], ["Axe", "Trait et intervalle : 50 à 75 m au total"], ["Croix", "Piste ou voie fermée : blanche sur piste, jaune sur voie de circulation"]])}
<h2>Seuil décalé</h2>
<p>La partie avant le seuil sert au roulage et au décollage, pas au toucher. De nuit, ses feux de bord paraissent <strong>rouges</strong> à l'avion en approche. Seule la LDA de ce côté diminue ; l'autre sens garde ses distances.</p>
<h2>Feux : quand sont-ils obligatoires ?</h2>
<ul><li>Bord de piste : nuit ou approche de précision. Tous les 60 m au plus (100 m sans instruments).</li><li>Axe de piste : CAT II et III, et décollage avec une RVR sous 400 m.</li><li>Sortie de piste : axe vert et jaune alternés jusqu'à la limite de la zone sensible ILS. Tant que l'on voit du jaune, on est encore dans cette zone.</li></ul>
<h2>PCN d'hier, PCR d'aujourd'hui</h2>
<p>Exemple de lecture : <strong>PCR 850/F/B/W/T</strong>. Force portante 850, chaussée souple, sol de résistance moyenne, pression de pneus sans limite, évaluation technique. Le principe est le même que pour l'ancien PCN ; seule l'échelle des nombres change.</p>
<h2>Catégorie incendie (SSLIA)</h2>
${tw(["Longueur de l'avion", "Largeur du fuselage", "Catégorie"], [["28 à 39 m", "5 m", "6"], ["39 à 49 m", "5 m", "7"], ["49 à 61 m", "7 m", "8"], ["61 à 76 m", "7 m", "9"], ["76 à 90 m", "8 m", "10"]])}
<p>On part de la longueur. Si le fuselage est plus large que la limite, on monte d'une catégorie.</p>`,
    `<h2>Reading the runway from the flight deck</h2>
${tw(["Marking", "Rule"], [["Threshold stripes", "By width: 18 m → 4, 23 m → 6, 30 m → 8, 45 m → 12, 60 m → 16"], ["Number", "One tenth of the magnetic approach heading, rounded; L, C, R for parallels"], ["Touchdown zone", "Pairs of marks by LDA: under 900 m → 1; 900 to 1,200 → 2; 1,200 to 1,500 → 3; 1,500 to 2,400 → 4; more → 6"], ["Centreline", "Stripe and gap: 50 to 75 m together"], ["Cross", "Closed runway or taxiway: white on a runway, yellow on a taxiway"]])}
<h2>Displaced threshold</h2>
<p>The part before the threshold is used for taxi and take-off, not for touchdown. At night, its edge lights look <strong>red</strong> to an approaching aircraft. Only the LDA from that side is reduced; the other direction keeps its distances.</p>
<h2>Lights: when are they mandatory?</h2>
<ul><li>Runway edge: night or precision approach. Every 60 m at most (100 m for non-instrument runways).</li><li>Runway centreline: CAT II and III, and take-off with an RVR below 400 m.</li><li>Runway exit: alternating green and yellow centreline up to the edge of the ILS sensitive area. As long as you see yellow, you are still inside that area.</li></ul>
<h2>PCN yesterday, PCR today</h2>
<p>Example: <strong>PCR 850/F/B/W/T</strong>. Bearing strength 850, flexible pavement, medium subgrade, no tyre pressure limit, technical evaluation. The principle is the same as for the former PCN; only the scale of the numbers changes.</p>
<h2>Fire category (RFF)</h2>
${tw(["Aeroplane length", "Fuselage width", "Category"], [["28 to 39 m", "5 m", "6"], ["39 to 49 m", "5 m", "7"], ["49 to 61 m", "7 m", "8"], ["61 to 76 m", "7 m", "9"], ["76 to 90 m", "8 m", "10"]])}
<p>Start from the length. If the fuselage is wider than the limit, go up one category.</p>`],
    quiz: [["Un avion mesure 58 m de long et 7,2 m de large au fuselage. Catégorie SSLIA ?", "La longueur donne 8, mais la largeur dépasse 7 m : catégorie 9.", "An aeroplane is 58 m long with a fuselage 7.2 m wide. RFF category?", "The length gives 8, but the width is above 7 m: category 9."]],
  },
  "droit/autres/surete-facilitation": {
    ref: [["010", "429–455"]],
    more: [`<h2>Équipage : passer la frontière</h2>
<p>Le CMC permet l'entrée temporaire pendant l'escale, sans visa, si l'équipage reste près de l'aérodrome et repart sur le même avion ou sur son prochain vol prévu. Il ne remplace pas la licence.</p>
<h2>Trois mots de la sûreté</h2>
${tw(["Terme", "Question posée"], [["Menace", "Qui veut attaquer, et avec quels moyens ?"], ["Vulnérabilité", "Où nos défenses sont-elles faibles ?"], ["Risque", "Quelle probabilité et quelles conséquences, compte tenu des deux ?"]])}
<h2>Passagers mélangés</h2>
<p>Si des passagers contrôlés rencontrent des passagers non contrôlés après le point d'inspection : zone vidée et fouillée, puis tous repassent au contrôle avec leurs bagages de cabine.</p>
<h2>Avion en intervention illicite : que fait le contrôle ?</h2>
<ul><li>Il donne la priorité et sépare les autres avions.</li><li>Il envoie des informations sans attendre de réponse.</li><li>Il prévient les organismes sur la route et l'autorité de sûreté.</li></ul>`,
    `<h2>Crew: crossing the border</h2>
<p>The CMC allows temporary entry during a stopover, without a visa, if the crew stays near the aerodrome and leaves on the same aircraft or on their next scheduled flight. It does not replace the licence.</p>
<h2>Three security terms</h2>
${tw(["Term", "Question asked"], [["Threat", "Who wants to attack, and with what means?"], ["Vulnerability", "Where are our defences weak?"], ["Risk", "How likely and how serious, given the other two?"]])}
<h2>Passengers mixed</h2>
<p>If screened passengers meet unscreened ones after the screening point: the area is cleared and searched, then everyone is screened again with their cabin baggage.</p>
<h2>Aircraft under unlawful interference: what does ATC do?</h2>
<ul><li>It gives priority and separates other aircraft.</li><li>It sends information without expecting a reply.</li><li>It warns the units along the route and the security authority.</li></ul>`],
  },
  "droit/autres/sar-enquetes": {
    ref: [["010", "157–160 et 457–473"]],
    more: [`<h2>Vous voyez un avion ou un navire en détresse</h2>
<ol><li>Le garder en vue, tant que c'est raisonnable ou jusqu'à ce que le RCC vous libère.</li><li>Déterminer sa position.</li><li>Transmettre : type, identification, état, position, heure UTC, nombre de personnes vues, si elles ont quitté l'appareil, météo sur place, meilleur accès au sol.</li><li>Suivre les instructions du RCC.</li></ol>
<h2>Guider un navire vers les lieux</h2>
<ol><li>Tourner autour de lui au moins une fois.</li><li>Couper sa route devant lui, bas, en balançant les ailes ou en variant le régime moteur.</li><li>Prendre le cap à suivre.</li></ol>
<p>Pour annuler : couper son sillage <strong>derrière</strong> lui, avec les mêmes signaux.</p>
<h2>Signaux des équipes au sol vers l'avion</h2>
${tw(["Signal", "Sens"], [["LLL", "Opération terminée"], ["LL souligné", "Tout le personnel est retrouvé"], ["++", "Une partie seulement est retrouvée"], ["XX", "Impossible de continuer, retour à la base"], ["NN", "Rien trouvé, la recherche continue"], ["→ →", "Avion signalé dans cette direction"]])}
<h2>Accident : ce qui ne compte pas</h2>
<ul><li>Blessure naturelle, volontaire ou causée par un tiers ; passager clandestin caché hors des zones prévues.</li><li>Dommage limité au moteur, aux capots, aux hélices, aux bouts d'aile, aux antennes, aux pneus, aux freins, ou petites bosses.</li></ul>
<p>Un avion disparu ou inaccessible est un accident. Un décès dans les 30 jours compte comme mortel.</p>
<h2>Qui est prévenu ?</h2>
<p>L'État d'occurrence avertit les États d'immatriculation, de l'exploitant, de conception et de construction, et l'OACI au-delà de 2 250 kg ou pour un avion à turboréacteurs. L'enquête de sécurité est séparée de l'enquête judiciaire. L'enregistrement des voix du poste n'est pas rendu public.</p>`,
    `<h2>You see an aircraft or ship in distress</h2>
<ol><li>Keep it in sight, as long as is reasonable or until the RCC releases you.</li><li>Determine its position.</li><li>Report: type, identification, condition, position, UTC time, number of persons seen, whether they have left the craft, weather on the spot, best ground access.</li><li>Follow the RCC's instructions.</li></ol>
<h2>Directing a ship to the scene</h2>
<ol><li>Circle it at least once.</li><li>Cross its course ahead, low, rocking the wings or varying engine power.</li><li>Take up the heading to follow.</li></ol>
<p>To cancel: cross its wake <strong>behind</strong> it, with the same signals.</p>
<h2>Signals from ground teams to aircraft</h2>
${tw(["Signal", "Meaning"], [["LLL", "Operation completed"], ["LL underlined", "All personnel found"], ["++", "Only some personnel found"], ["XX", "Unable to continue, returning to base"], ["NN", "Nothing found, search continues"], ["→ →", "Aircraft reported in this direction"]])}
<h2>Accident: what does not count</h2>
<ul><li>Injury that is natural, self-inflicted or caused by others; stowaway hidden outside normal areas.</li><li>Damage limited to the engine, cowlings, propellers, wing tips, antennas, tyres, brakes, or small dents.</li></ul>
<p>A missing or inaccessible aircraft is an accident. A death within 30 days counts as fatal.</p>
<h2>Who is notified?</h2>
<p>The State of Occurrence informs the States of Registry, of the Operator, of Design and of Manufacture, and ICAO above 2,250 kg or for a turbojet aeroplane. The safety investigation is separate from the judicial one. The cockpit voice recording is not made public.</p>`],
  },
  "pof/portance/bernoulli": {
    ref: [["081", "17–34"]],
    more: [`<h2>Calculer avec Bernoulli</h2>
<p>Air au niveau de la mer, V = 60 m/s, puis 75 m/s dans un étranglement. La pression totale ne change pas, donc la pression statique baisse de ½ × 1,225 × (75² − 60²) = <strong>1 240 Pa</strong>, soit 12,4 hPa. Surface réduite d'un cinquième : la vitesse monte d'un quart.</p>
<h2>Les vitesses, dans l'ordre</h2>
${tw(["Vitesse", "Correction appliquée"], [["IAS", "lue sur l'instrument"], ["CAS", "IAS corrigée des erreurs d'instrument et de position"], ["EAS", "CAS corrigée de la compressibilité (toujours ≤ CAS)"], ["TAS", "EAS corrigée de la densité : EAS × √(ρ0/ρ)"]])}
<h2>En montée</h2>
<ul><li>À IAS constante : la TAS et le Mach augmentent.</li><li>À Mach constant sous la tropopause : la TAS diminue, car l'air se refroidit. Au-dessus : elle reste constante.</li><li>Altitude de conjonction : là où l'IAS et le Mach choisis donnent la même TAS. On passe de l'un à l'autre.</li></ul>
<p>Bernoulli suppose un fluide parfait : l'équation ne vaut pas <strong>dans</strong> la couche limite.</p>`,
    `<h2>Calculating with Bernoulli</h2>
<p>Air at sea level, V = 60 m/s, then 75 m/s in a constriction. Total pressure does not change, so static pressure falls by ½ × 1.225 × (75² − 60²) = <strong>1,240 Pa</strong>, or 12.4 hPa. Area reduced by a fifth: speed up by a quarter.</p>
<h2>The speeds, in order</h2>
${tw(["Speed", "Correction applied"], [["IAS", "read on the instrument"], ["CAS", "IAS corrected for instrument and position errors"], ["EAS", "CAS corrected for compressibility (always ≤ CAS)"], ["TAS", "EAS corrected for density: EAS × √(ρ0/ρ)"]])}
<h2>In the climb</h2>
<ul><li>At constant IAS: TAS and Mach increase.</li><li>At constant Mach below the tropopause: TAS falls, because the air gets colder. Above it: it stays constant.</li><li>Crossover altitude: where the chosen IAS and Mach give the same TAS. You change from one to the other.</li></ul>
<p>Bernoulli assumes an ideal fluid: the equation does not hold <strong>inside</strong> the boundary layer.</p>`],
  },
  "pof/portance/portance": {
    ref: [["081", "36–58 et 82–83"]],
    more: [`<h2>Raisonner par rapports, sans calculatrice</h2>
<p>En palier, le produit CL × V² est constant.</p>
${tw(["La vitesse est multipliée par", "CL est multiplié par"], [["1,1", "0,83"], ["1,3", "0,59"], ["2", "0,25"], ["0,8", "1,56"]])}
<p>À 1,3 VS, le CL vaut donc 59 % du CL maximal. Il reste une marge de manœuvre : n = 1,3² = 1,69 avant le décrochage, soit 54° d'inclinaison.</p>
<h2>Qu'est-ce qui déplace la courbe CL(α) ?</h2>
${tw(["Changement", "Effet"], [["Cambrure à l'arrière (volets)", "Courbe vers le haut, incidence critique un peu plus faible"], ["Cambrure ou fente à l'avant (becs)", "Courbe prolongée, incidence critique plus grande"], ["Allongement plus faible ou flèche", "Pente plus faible, incidence critique plus grande"], ["Givre", "CL maximal et incidence critique plus faibles"]])}`,
    `<h2>Reasoning with ratios, without a calculator</h2>
<p>In level flight, the product CL × V² is constant.</p>
${tw(["Speed is multiplied by", "CL is multiplied by"], [["1.1", "0.83"], ["1.3", "0.59"], ["2", "0.25"], ["0.8", "1.56"]])}
<p>At 1.3 VS, CL is therefore 59 % of the maximum CL. A manoeuvre margin remains: n = 1.3² = 1.69 before the stall, or 54° of bank.</p>
<h2>What moves the CL(α) curve?</h2>
${tw(["Change", "Effect"], [["Camber at the rear (flaps)", "Curve moves up, slightly lower critical angle"], ["Camber or slot at the front (slats)", "Curve extended, higher critical angle"], ["Lower aspect ratio or sweep", "Shallower slope, higher critical angle"], ["Ice", "Lower maximum CL and critical angle"]])}`],
    quiz: [["En palier, la vitesse augmente de 30 %. Que devient CL ?", "CL × V² est constant : CL est divisé par 1,69, il vaut 59 % de sa valeur.", "In level flight, speed increases by 30 %. What happens to CL?", "CL × V² is constant: CL is divided by 1.69, to 59 % of its value."]],
  },
  "pof/portance/profil": {
    ref: [["081", "37–56"]],
    more: [`<h2>Vocabulaire précis de l'aile</h2>
${tw(["Terme", "Définition", "Ordre de grandeur"], [["Épaisseur relative", "Épaisseur maximale ÷ corde", "10 à 15 % sur un avion de ligne"], ["Cambrure relative", "Cambrure maximale ÷ corde", "0 à 5 %"], ["Effilement", "Corde au bout ÷ corde à l'emplanture", "0,4 à 0,8 ; 1 = aile rectangulaire, 0 = delta"], ["Corde géométrique moyenne", "Surface ÷ envergure", "443 / 64,75 = 6,8 m sur l'A350-900"], ["Vrillage géométrique", "Le calage change le long de l'envergure", "quelques degrés"], ["Vrillage aérodynamique", "Le profil change le long de l'envergure", "—"]])}
<h2>La pression autour du profil</h2>
<ul><li>Au point d'arrêt : vitesse nulle, pression maximale (pression totale).</li><li>Quand l'incidence augmente, ce point recule sous l'intrados. Le pic de dépression devient plus fort et avance vers le bord d'attaque.</li><li>Profil symétrique à incidence nulle : les dépressions des deux faces se compensent, portance nulle.</li></ul>`,
    `<h2>Precise wing vocabulary</h2>
${tw(["Term", "Definition", "Typical value"], [["Thickness ratio", "Maximum thickness ÷ chord", "10 to 15 % on an airliner"], ["Camber ratio", "Maximum camber ÷ chord", "0 to 5 %"], ["Taper ratio", "Tip chord ÷ root chord", "0.4 to 0.8; 1 = rectangular wing, 0 = delta"], ["Mean geometric chord", "Area ÷ span", "443 / 64.75 = 6.8 m on the A350-900"], ["Geometric twist", "The incidence changes along the span", "a few degrees"], ["Aerodynamic twist", "The section changes along the span", "—"]])}
<h2>Pressure around the section</h2>
<ul><li>At the stagnation point: zero speed, maximum pressure (total pressure).</li><li>As angle of attack increases, this point moves back under the lower surface. The suction peak gets stronger and moves towards the leading edge.</li><li>Symmetrical section at zero angle of attack: suction on both faces balances out, no lift.</li></ul>`],
  },
  "pof/portance/couche-limite": {
    ref: [["081", "35–36, 91 et 133–140"]],
    more: [`<h2>Comparer les deux couches</h2>
${tw(["", "Laminaire", "Turbulente"], [["Épaisseur", "faible", "plus grande"], ["Vitesse près de la paroi", "augmente lentement", "augmente vite"], ["Frottement", "faible", "fort"], ["Décollement", "tôt", "tard"], ["Traînée de forme", "plus grande", "plus faible"]])}
<p>La limite est fixée là où la vitesse atteint <strong>99 %</strong> de celle de l'écoulement libre. L'épaisseur croît avec la distance parcourue sur l'aile et diminue quand la vitesse augmente. Sur un avion de ligne, seule une très petite part de l'aile est laminaire.</p>
<h2>Deux points à ne pas confondre</h2>
<ul><li><strong>Transition</strong> : la couche passe de laminaire à turbulente. L'air reste collé.</li><li><strong>Décollement</strong> : l'air quitte la paroi. Il avance quand l'incidence augmente.</li></ul>
<h2>Générateurs de tourbillons</h2>
<p>Petites lames placées avant les gouvernes ou sur l'extrados. Elles ramènent de l'air rapide vers la paroi. Le prix : un peu de traînée en permanence, même en croisière.</p>`,
    `<h2>Comparing the two layers</h2>
${tw(["", "Laminar", "Turbulent"], [["Thickness", "small", "larger"], ["Speed near the wall", "rises slowly", "rises quickly"], ["Friction", "low", "high"], ["Separation", "early", "late"], ["Form drag", "larger", "smaller"]])}
<p>The edge is set where the speed reaches <strong>99 %</strong> of the free flow. Thickness grows with the distance travelled along the wing and falls as speed increases. On an airliner, only a very small part of the wing is laminar.</p>
<h2>Two points not to confuse</h2>
<ul><li><strong>Transition</strong>: the layer changes from laminar to turbulent. The air stays attached.</li><li><strong>Separation</strong>: the air leaves the surface. The point moves forward as angle of attack increases.</li></ul>
<h2>Vortex generators</h2>
<p>Small blades ahead of the control surfaces or on the upper surface. They bring fast air down to the wall. The price: a little drag all the time, even in cruise.</p>`],
  },
  "pof/trainee/parasite": {
    ref: [["081", "59–60 et 76–81"]],
    more: [`<h2>Ce qui change la courbe de traînée</h2>
${tw(["Changement", "Parasite", "Induite", "Vitesse de traînée minimale"], [["Masse plus forte", "inchangée", "plus forte", "augmente"], ["Altitude, à IAS constante", "inchangée", "inchangée", "même IAS, TAS plus forte"], ["Train, volets ou aérofreins sortis", "plus forte", "presque inchangée", "diminue"], ["Facteur de charge", "inchangée", "× n²", "augmente"]])}
<h2>Exemple : l'effet de la masse</h2>
<p>La masse passe de 200 à 242 t (+ 21 %). La vitesse de traînée minimale augmente de √1,21 = <strong>+ 10 %</strong>. La traînée minimale, égale au poids divisé par la finesse maximale, augmente de <strong>21 %</strong>.</p>`,
    `<h2>What changes the drag curve</h2>
${tw(["Change", "Parasite", "Induced", "Minimum drag speed"], [["Higher mass", "unchanged", "higher", "increases"], ["Altitude, at constant IAS", "unchanged", "unchanged", "same IAS, higher TAS"], ["Gear, flaps or speed brakes out", "higher", "almost unchanged", "decreases"], ["Load factor", "unchanged", "× n²", "increases"]])}
<h2>Example: the effect of mass</h2>
<p>Mass goes from 200 to 242 t (+ 21 %). Minimum drag speed increases by √1.21 = <strong>+ 10 %</strong>. Minimum drag, equal to weight divided by the best lift/drag ratio, increases by <strong>21 %</strong>.</p>`],
    quiz: [["On sort les aérofreins. Que devient la vitesse de traînée minimale ?", "Elle diminue : la traînée parasite augmente, elle égale donc la traînée induite à une vitesse plus faible.", "The speed brakes are extended. What happens to minimum drag speed?", "It decreases: parasite drag increases, so it equals induced drag at a lower speed."]],
  },
  "pof/trainee/frottement": {
    ref: [["081", "54–55, 59, 98 et 133–139"]],
    more: [`<h2>Laminaire ou turbulent : quel bilan ?</h2>
${tw(["Corps", "Traînée dominante", "Couche limite préférée"], [["Profilé (aile, fuselage)", "frottement", "laminaire, tant qu'elle reste collée"], ["Non profilé (train, mât, bille)", "forme", "turbulente, car elle décolle plus tard"]])}
<h2>Avion ancien, pluie forte</h2>
<ul><li>Bosses, joints usés, peinture abîmée : la transition avance, la couche limite s'épaissit, la consommation augmente. Certaines compagnies appliquent un facteur de dégradation par avion au plan de vol.</li><li>Pluie très forte : traînée plus forte, CL maximal et incidence critique plus faibles. L'effet ressemble à celui du givre.</li></ul>`,
    `<h2>Laminar or turbulent: what is the balance?</h2>
${tw(["Body", "Main drag", "Preferred boundary layer"], [["Streamlined (wing, fuselage)", "friction", "laminar, as long as it stays attached"], ["Blunt (gear, mast, ball)", "form", "turbulent, because it separates later"]])}
<h2>Older aircraft, heavy rain</h2>
<ul><li>Dents, worn seals, damaged paint: transition moves forward, the boundary layer thickens, fuel burn rises. Some airlines apply a degradation factor per aircraft to the flight plan.</li><li>Very heavy rain: more drag, lower maximum CL and critical angle of attack. The effect resembles that of ice.</li></ul>`],
  },
  "pof/trainee/forme": {
    ref: [["081", "54–56 et 59–60"]],
    more: [`<h2>Le vocabulaire des questions</h2>
<ul><li>Traînée de <strong>profil</strong> = frottement + forme.</li><li>Traînée <strong>parasite</strong> = profil + interférence.</li><li>Traînée <strong>totale</strong> = parasite + induite (+ onde à grande vitesse).</li></ul>
<h2>Avec l'incidence</h2>
<p>À faible incidence, la traînée de forme change peu. Près du décrochage, le décollement remonte vers l'avant, le sillage s'élargit et la traînée augmente brusquement. La zone décollée ne participe plus à la portance.</p>`,
    `<h2>The vocabulary used in questions</h2>
<ul><li><strong>Profile</strong> drag = friction + form.</li><li><strong>Parasite</strong> drag = profile + interference.</li><li><strong>Total</strong> drag = parasite + induced (+ wave drag at high speed).</li></ul>
<h2>With angle of attack</h2>
<p>At low angle of attack, form drag changes little. Near the stall, separation moves forward, the wake widens and drag rises sharply. The separated area no longer contributes to lift.</p>`],
  },
  "pof/trainee/interference": { ref: [["081", "76"]] },
  "pof/trainee/onde": {
    ref: [["081", "101–126"]],
    more: [`<h2>Trois Mach à ne pas confondre</h2>
${tw(["Mach", "Définition"], [["Mach critique (Mcrit)", "Un premier point de l'aile atteint Mach 1. Aucun choc, presque pas de traînée en plus."], ["Mach de divergence de traînée", "La traînée a nettement augmenté (+ 10 % dans le manuel). Toujours supérieur à Mcrit."], ["MMO", "Limite réglementaire d'exploitation"]])}
<h2>Ce qui fait varier Mcrit</h2>
<ul><li>Incidence plus forte (masse, facteur de charge) : l'air accélère plus, Mcrit <strong>diminue</strong>.</li><li>Profil plus mince, flèche plus forte : Mcrit <strong>augmente</strong>.</li></ul>
<h2>Deux origines</h2>
<ol><li>La pression totale perdue dans le choc.</li><li>Le décollement que le choc provoque au pied de l'onde.</li></ol>
<p>Le vrai coût apparaît en croisière : au-delà du Mach de divergence, un petit gain de vitesse coûte beaucoup de carburant.</p>`,
    `<h2>Three Mach numbers not to confuse</h2>
${tw(["Mach", "Definition"], [["Critical Mach (Mcrit)", "A first point on the wing reaches Mach 1. No shock, almost no extra drag."], ["Drag divergence Mach", "Drag has clearly increased (+ 10 % in the manual). Always higher than Mcrit."], ["MMO", "Regulatory operating limit"]])}
<h2>What changes Mcrit</h2>
<ul><li>Higher angle of attack (mass, load factor): air accelerates more, Mcrit <strong>decreases</strong>.</li><li>Thinner section, more sweep: Mcrit <strong>increases</strong>.</li></ul>
<h2>Two causes</h2>
<ol><li>The total pressure lost through the shock.</li><li>The separation the shock causes at its foot.</li></ol>
<p>The real cost appears in cruise: beyond the drag divergence Mach, a small gain in speed costs a lot of fuel.</p>`],
  },
  "pof/trainee/induite": {
    ref: [["081", "61–73 et 81–82"]],
    more: [`<h2>Doubler la vitesse : la chaîne complète</h2>
<p>En palier : CL est divisé par 4, donc CDi (qui suit CL²) par 16. Comme V² est multiplié par 4, la <strong>force</strong> de traînée induite est divisée par 4 seulement. Les questions d'examen jouent sur cette différence entre coefficient et force.</p>
<h2>Forme de l'aile et répartition de portance</h2>
${tw(["Aile", "Où la portance locale est la plus forte", "Où commence le décrochage"], [["Elliptique", "partout pareil", "partout à la fois"], ["Rectangulaire", "à l'emplanture", "à l'emplanture : bien"], ["Très effilée", "vers le bout", "vers le bout : mauvais"], ["En flèche", "vers le bout", "au bout : cabré et perte des ailerons"]])}
<h2>Pourquoi ne pas allonger l'aile sans fin ?</h2>
<ul><li>Moment de flexion plus fort à l'emplanture : aile plus lourde.</li><li>Roulis plus lent, car l'aile s'y oppose davantage.</li><li>Garde au sol plus faible en inclinaison, places de parking plus larges.</li></ul>
<h2>Effet de sol à l'arrondi</h2>
<ul><li>Portance plus forte, traînée plus faible : distance d'atterrissage plus longue.</li><li>Moment à piquer, car la déflexion sur l'empennage diminue.</li><li>Incidence critique plus faible : attention à un arrondi très cabré.</li><li>Pression statique perturbée : vitesse et altitude indiquées un peu trop faibles.</li></ul>
<p>Au décollage, tout s'inverse en quittant le sol.</p>`,
    `<h2>Doubling speed: the whole chain</h2>
<p>In level flight: CL is divided by 4, so CDi (which follows CL²) by 16. As V² is multiplied by 4, the induced drag <strong>force</strong> is divided by 4 only. Exam questions play on this difference between coefficient and force.</p>
<h2>Wing shape and lift distribution</h2>
${tw(["Wing", "Where local lift is highest", "Where the stall starts"], [["Elliptical", "the same everywhere", "everywhere at once"], ["Rectangular", "at the root", "at the root: good"], ["Highly tapered", "towards the tip", "towards the tip: bad"], ["Swept", "towards the tip", "at the tip: pitch-up and loss of ailerons"]])}
<h2>Why not lengthen the wing endlessly?</h2>
<ul><li>Higher bending moment at the root: heavier wing.</li><li>Slower roll, because the wing resists it more.</li><li>Less ground clearance when banked, wider parking stands.</li></ul>
<h2>Ground effect in the flare</h2>
<ul><li>More lift, less drag: longer landing distance.</li><li>Nose-down moment, because the downwash on the tail decreases.</li><li>Lower critical angle of attack: beware of a very nose-high flare.</li><li>Disturbed static pressure: indicated speed and altitude slightly too low.</li></ul>
<p>On take-off, everything reverses as you leave the ground.</p>`],
    quiz: [["En palier, la vitesse double. Par combien sont divisés CDi et la traînée induite ?", "CDi par 16, la force de traînée induite par 4.", "In level flight, speed doubles. By how much are CDi and induced drag divided?", "CDi by 16, the induced drag force by 4."]],
  },
  "pof/trainee/polaire": {
    ref: [["081", "74–81 et 283–292"]],
    more: [`<h2>Les points remarquables, du plus lent au plus rapide</h2>
${tw(["Point", "Ce qu'il donne", "Repère"], [["CL maximal", "Vitesse de décrochage", "sommet de la polaire"], ["CL^1,5/CD maximal", "Puissance minimale : autonomie d'un avion à hélice, taux de chute minimal", "0,76 Vmd"], ["CL/CD maximal", "Traînée minimale : autonomie d'un réacteur, distance d'un avion à hélice, meilleur plané", "Vmd, tangente depuis l'origine"], ["CL^0,5/CD maximal", "Distance d'un réacteur", "1,32 Vmd"]])}
<h2>Second régime : quoi faire</h2>
<ol><li>Reconnaître : il faut <strong>plus</strong> de poussée pour voler moins vite.</li><li>Corriger la vitesse avec la poussée, tôt et franchement ; la trajectoire avec l'assiette.</li><li>Sans marge de poussée, la seule sortie est de descendre pour reprendre de la vitesse.</li></ol>
<p>En approche, train et volets sortis, Vmd diminue : la zone instable recule un peu. L'automanettes corrige en continu ce que l'avion ne corrige plus seul.</p>`,
    `<h2>The notable points, slowest to fastest</h2>
${tw(["Point", "What it gives", "Mark"], [["Maximum CL", "Stall speed", "top of the polar"], ["Maximum CL^1.5/CD", "Minimum power: endurance of a propeller aircraft, minimum sink rate", "0.76 Vmd"], ["Maximum CL/CD", "Minimum drag: endurance of a jet, range of a propeller aircraft, best glide", "Vmd, tangent from the origin"], ["Maximum CL^0.5/CD", "Range of a jet", "1.32 Vmd"]])}
<h2>Reversed command: what to do</h2>
<ol><li>Recognise it: <strong>more</strong> thrust is needed to fly slower.</li><li>Correct speed with thrust, early and firmly; the flight path with attitude.</li><li>With no thrust in reserve, the only way out is to descend to regain speed.</li></ol>
<p>On approach with gear and flaps down, Vmd decreases: the unstable zone moves back a little. The autothrust corrects continuously what the aircraft no longer corrects by itself.</p>`],
  },
  "pof/decrochage/hypersustentation": {
    ref: [["081", "85–94"]],
    more: [`<h2>Pourquoi par étapes ?</h2>
<p>Au début du braquage, la portance augmente vite et la traînée peu. À la fin, c'est l'inverse. Donc :</p>
<ul><li><strong>Décollage</strong> : braquage faible, bonne finesse pour monter, surtout avec un moteur en panne.</li><li><strong>Atterrissage</strong> : braquage fort, vitesse faible, traînée utile.</li><li><strong>Remise de gaz</strong> : rentrer d'un cran d'abord. On perd beaucoup de traînée et peu de portance.</li><li><strong>Ordre de sortie</strong> : becs avant volets. Rentrée : volets avant becs. L'incidence critique reste ainsi haute.</li></ul>
<h2>Comparer les dispositifs</h2>
${tw(["Dispositif", "Cambrure", "Surface", "Fente"], [["Volet simple", "oui", "non", "non"], ["Volet d'intrados", "oui", "non", "non, fort sillage"], ["Volet à fente", "oui", "peu", "oui"], ["Volet Fowler", "oui", "<strong>oui</strong>", "souvent"], ["Volet Krueger", "oui", "oui", "non"], ["Bec à fente", "oui", "peu", "oui"]])}
<h2>Aérofreins ou spoilers ?</h2>
<p>Un aérofrein de fuselage augmente la traînée sans toucher à la portance. Un spoiler d'aile fait les deux. Dans les deux cas, Vmd diminue. Au sol, le spoiler sert surtout à mettre le poids sur les roues.</p>`,
    `<h2>Why in steps?</h2>
<p>At the start of the deflection, lift rises quickly and drag little. At the end it is the reverse. So:</p>
<ul><li><strong>Take-off</strong>: small setting, good lift/drag ratio for the climb, above all with an engine out.</li><li><strong>Landing</strong>: large setting, low speed, useful drag.</li><li><strong>Go-around</strong>: retract one step first. You lose a lot of drag and little lift.</li><li><strong>Extension order</strong>: slats before flaps. Retraction: flaps before slats. The critical angle of attack stays high.</li></ul>
<h2>Comparing the devices</h2>
${tw(["Device", "Camber", "Area", "Slot"], [["Plain flap", "yes", "no", "no"], ["Split flap", "yes", "no", "no, large wake"], ["Slotted flap", "yes", "little", "yes"], ["Fowler flap", "yes", "<strong>yes</strong>", "often"], ["Krueger flap", "yes", "yes", "no"], ["Slotted slat", "yes", "little", "yes"]])}
<h2>Air brakes or spoilers?</h2>
<p>A fuselage air brake adds drag without touching lift. A wing spoiler does both. In both cases Vmd decreases. On the ground, the spoiler mainly puts the weight on the wheels.</p>`],
  },
  "pof/decrochage/decrochage-special": {
    ref: [["081", "95–98, 146–150, 160–163 et 203–204"]],
    more: [`<h2>Spirale ou vrille ?</h2>
${tw(["", "Virage engagé (spirale)", "Vrille"], [["Aile", "pas décrochée", "décrochée, de façon dissymétrique"], ["Vitesse", "augmente vite", "faible et presque stable"], ["Facteur de charge", "augmente", "proche de 1"], ["Sortie", "Réduire les gaz, ailes à plat, puis ressource douce", "Réduire les gaz, palonnier opposé, manche secteur avant, ailerons neutres"]])}
<h2>Le décrochage, reconnu à temps</h2>
<ul><li>Commandes molles, réponse lente.</li><li>Bruit de l'air plus faible, vibrations (buffet).</li><li>Alarme sonore, vibreur de manche.</li><li>Descente malgré le manche en arrière, roulis non commandé.</li></ul>
<p>L'incidence critique peut être dépassée à <strong>toute vitesse, toute assiette et toute puissance</strong>. La première action est toujours la même : réduire l'incidence.</p>
<h2>Givre : aile ou empennage ?</h2>
${tw(["", "Aile", "Plan horizontal"], [["Quand", "à basse vitesse", "à la sortie des volets"], ["Signe", "buffet dans la cellule, roulis", "manche qui part en avant, piqué brusque"], ["Action", "réduire l'incidence, ajouter de la poussée", "<strong>rentrer</strong> les volets d'un cran, tirer"]])}
<p>Une faible couche peut réduire le CL maximal de façon importante, jusqu'à la moitié dans les cas sévères. L'empennage, plus fin que l'aile, givre avant elle.</p>`,
    `<h2>Spiral dive or spin?</h2>
${tw(["", "Spiral dive", "Spin"], [["Wing", "not stalled", "stalled, asymmetrically"], ["Speed", "rises fast", "low and almost steady"], ["Load factor", "increases", "close to 1"], ["Recovery", "Reduce power, wings level, then gentle pull-out", "Reduce power, opposite rudder, stick forward, ailerons neutral"]])}
<h2>The stall, recognised in time</h2>
<ul><li>Soft controls, slow response.</li><li>Less wind noise, vibration (buffet).</li><li>Aural warning, stick shaker.</li><li>Descent despite back stick, uncommanded roll.</li></ul>
<p>The critical angle of attack can be exceeded at <strong>any speed, any attitude and any power</strong>. The first action is always the same: reduce angle of attack.</p>
<h2>Ice: wing or tail?</h2>
${tw(["", "Wing", "Tailplane"], [["When", "at low speed", "when flaps are extended"], ["Sign", "airframe buffet, roll", "stick moves forward, sudden nose-down"], ["Action", "reduce angle of attack, add thrust", "<strong>retract</strong> flaps one step, pull"]])}
<p>A thin layer can reduce maximum CL a great deal, by up to half in severe cases. The tail, thinner than the wing, ices up before it.</p>`],
    quiz: [["Une forte inclinaison, le nez bas, la vitesse augmente vite. Vrille ou spirale ? Première action ?", "Spirale : l'aile n'est pas décrochée. Réduire les gaz, remettre les ailes à plat, puis tirer doucement.", "Steep bank, nose low, speed rising fast. Spin or spiral dive? First action?", "Spiral dive: the wing is not stalled. Reduce power, level the wings, then pull gently."]],
  },
  "pof/limitations/flottement": {
    ref: [["081", "237–240"]],
    more: [`<h2>Pourquoi le flottement s'amplifie</h2>
<p>L'aile fléchit et se tord à des rythmes différents. Quand la vitesse augmente, ces rythmes se rapprochent. S'ils deviennent égaux, chaque flexion renforce la torsion suivante : l'énergie vient de l'écoulement.</p>
${tw(["Remède", "Effet"], [["Aile plus rigide en torsion", "Les deux rythmes se rejoignent à une vitesse plus haute"], ["Moteurs placés en avant, sous l'aile", "Centre de gravité de l'aile vers l'avant"], ["Masses devant la charnière des gouvernes", "Centre de gravité de la gouverne sur son axe : plus de couplage"], ["Jeu contrôlé en entretien, pas d'eau ni de givre dans les gouvernes", "L'équilibrage reste valable"]])}
<p>Si un flottement commence : réduire la vitesse tout de suite. En réalité, il est souvent trop rapide pour agir ; la vraie protection est de respecter VMO/MMO.</p>
<h2>Train et volets</h2>
<p><strong>VLO</strong> (manœuvre) est en général plus faible que <strong>VLE</strong> (sorti) : les portes ouvertes et les vérins sont moins solides que le train verrouillé. VFE diminue quand le braquage augmente ; avec volets sortis, le facteur de charge permis est limité à 2.</p>`,
    `<h2>Why flutter grows</h2>
<p>The wing bends and twists at different rates. As speed increases, these rates get closer. If they become equal, each bending reinforces the next twist: the energy comes from the airflow.</p>
${tw(["Remedy", "Effect"], [["Wing stiffer in torsion", "The two rates meet at a higher speed"], ["Engines ahead of and below the wing", "Wing centre of gravity moves forward"], ["Weights ahead of the control hinge", "Centre of gravity of the control on its axis: no more coupling"], ["Play checked in maintenance, no water or ice in the controls", "The balance stays valid"]])}
<p>If flutter starts: reduce speed at once. In reality it is often too fast to act; the true protection is to respect VMO/MMO.</p>
<h2>Gear and flaps</h2>
<p><strong>VLO</strong> (operating) is usually lower than <strong>VLE</strong> (extended): open doors and jacks are weaker than the locked gear. VFE decreases as the setting increases; with flaps out, the permitted load factor is limited to 2.</p>`],
  },
  "pof/mecanique/virage": {
    ref: [["081", "305–313"]],
    more: [`<h2>Exemple complet</h2>
<p>TAS 200 kt (102,9 m/s), inclinaison 45°.</p>
<ol><li>Rayon : 102,9² / (9,81 × 1) = 1 079 m, soit 0,58 NM.</li><li>Vitesse angulaire : 9,81 / 102,9 = 0,095 rad/s, soit 5,5°/s.</li><li>Tour complet : 360 / 5,5 = <strong>66 s</strong>.</li><li>Facteur de charge : 1,41. Vitesse de décrochage + 19 %.</li></ol>
<h2>Virage non symétrique</h2>
${tw(["", "Dérapé", "Glissé"], [["Cause", "trop de palonnier côté virage", "pas assez de palonnier"], ["Bille", "vers l'extérieur", "vers l'intérieur"], ["Force centrifuge", "trop forte pour l'inclinaison", "trop faible"], ["Correction", "relâcher le palonnier ou incliner plus", "pied du côté de la bille ou incliner moins"]])}
<p>Règle simple : <strong>le pied chasse la bille</strong>. À basse vitesse, le virage dérapé est le plus dangereux : il prépare une vrille.</p>
<h2>Virage en montée et en descente</h2>
<p>En montée, l'aile extérieure a la plus grande incidence : elle décroche la première. En descente, c'est l'aile intérieure.</p>`,
    `<h2>Complete example</h2>
<p>TAS 200 kt (102.9 m/s), bank 45°.</p>
<ol><li>Radius: 102.9² / (9.81 × 1) = 1,079 m, or 0.58 NM.</li><li>Rate of turn: 9.81 / 102.9 = 0.095 rad/s, or 5.5°/s.</li><li>Full turn: 360 / 5.5 = <strong>66 s</strong>.</li><li>Load factor: 1.41. Stall speed + 19 %.</li></ol>
<h2>Uncoordinated turn</h2>
${tw(["", "Skid", "Slip"], [["Cause", "too much rudder into the turn", "not enough rudder"], ["Ball", "to the outside", "to the inside"], ["Centrifugal force", "too great for the bank", "too small"], ["Correction", "release rudder or bank more", "foot on the ball's side or bank less"]])}
<p>Simple rule: <strong>step on the ball</strong>. At low speed, the skidding turn is the most dangerous: it sets up a spin.</p>
<h2>Turning in climb and descent</h2>
<p>In the climb, the outer wing has the higher angle of attack: it stalls first. In the descent, it is the inner wing.</p>`],
  },
  "pof/mecanique/montee-descente": {
    ref: [["081", "292–305"]],
    more: [`<h2>Pente et vario, en pratique</h2>
<p>Poussée 300 kN, traînée 180 kN, poids 2 400 kN, TAS 250 kt.</p>
<ol><li>Pente : (300 − 180) / 2 400 = <strong>5 %</strong>, soit 2,9°.</li><li>Vario : 250 × 101,3 × 0,05 ≈ <strong>1 270 ft/min</strong>. À retenir : vario ≈ vitesse (kt) × pente (%).</li></ol>
<h2>Vx et Vy avec l'altitude</h2>
${tw(["Avion à réaction", "Effet de l'altitude"], [["Vx (IAS)", "presque constante, proche de Vmd"], ["Vy (IAS)", "diminue"], ["Au plafond absolu", "Vx = Vy, pente et vario nuls"], ["Plafond pratique", "là où le vario maximal tombe à 500 ft/min (réacteur) ou 100 ft/min (hélice)"]])}
<h2>Monter à assiette constante : le piège</h2>
<p>La poussée baisse avec l'altitude, donc la pente aussi. Comme assiette = pente + incidence, l'incidence augmente et la vitesse diminue. Sans surveillance, on finit au décrochage. Le pilote automatique en mode vario conduit au même piège.</p>
<h2>Plané</h2>
${tw(["Facteur", "Distance", "Taux de chute"], [["Masse plus forte (au Vmd adapté)", "identique", "plus fort"], ["Volets ou train sortis", "plus courte", "plus fort"], ["Vent de face", "plus courte", "inchangé"], ["Plus lent ou plus rapide que Vmd", "plus courte dans les deux cas", "minimal un peu sous Vmd"]])}
<p>Finesse 18, 6 000 ft perdus : 18 × 6 000 / 6 076 = <strong>17,8 NM</strong> sans vent.</p>
<p>En montée comme en descente stabilisée, la portance est légèrement <strong>inférieure</strong> au poids : n = cos γ.</p>`,
    `<h2>Gradient and vertical speed in practice</h2>
<p>Thrust 300 kN, drag 180 kN, weight 2,400 kN, TAS 250 kt.</p>
<ol><li>Gradient: (300 − 180) / 2,400 = <strong>5 %</strong>, or 2.9°.</li><li>Vertical speed: 250 × 101.3 × 0.05 ≈ <strong>1,270 ft/min</strong>. To remember: vertical speed ≈ speed (kt) × gradient (%).</li></ol>
<h2>Vx and Vy with altitude</h2>
${tw(["Jet aircraft", "Effect of altitude"], [["Vx (IAS)", "almost constant, close to Vmd"], ["Vy (IAS)", "decreases"], ["At the absolute ceiling", "Vx = Vy, zero gradient and vertical speed"], ["Service ceiling", "where the best rate of climb falls to 500 ft/min (jet) or 100 ft/min (propeller)"]])}
<h2>Climbing at constant attitude: the trap</h2>
<p>Thrust falls with altitude, so the gradient does too. As attitude = path angle + angle of attack, angle of attack increases and speed falls. Left unwatched, it ends in a stall. The autopilot in vertical speed mode leads to the same trap.</p>
<h2>Glide</h2>
${tw(["Factor", "Distance", "Rate of descent"], [["Higher mass (at the matching Vmd)", "the same", "higher"], ["Flaps or gear out", "shorter", "higher"], ["Headwind", "shorter", "unchanged"], ["Slower or faster than Vmd", "shorter in both cases", "minimum a little below Vmd"]])}
<p>Lift/drag ratio 18, 6,000 ft lost: 18 × 6,000 / 6,076 = <strong>17.8 NM</strong> in still air.</p>
<p>In a steady climb or descent, lift is slightly <strong>less</strong> than weight: n = cos γ.</p>`],
    quiz: [["On monte à assiette et manette constantes. Que font l'incidence et l'IAS ?", "La poussée et la pente diminuent, donc l'incidence augmente et l'IAS diminue.", "You climb at constant attitude and thrust lever position. What happens to angle of attack and IAS?", "Thrust and gradient fall, so angle of attack increases and IAS decreases."]],
  },
};
