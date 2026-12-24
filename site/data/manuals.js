// Additions written from the training manuals and summary sheets supplied by the reader. Everything is reworded:
// no page, picture or sentence of the books is copied. `ref` sends the reader to the pages of their own copy.
// key: { ref: [[volume, pages], …], more: [fr, en], exam: [[fr, en], …], quiz: [[question fr, answer fr, question en, answer en], …] }
const tw = (head, rows) => `<div class="tw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

export const VOLUMES = {
  "021v1": ["ENAC 021, cellule et systèmes", "ENAC 021, Airframe and Systems"],
  "081": ["ENAC 081, principes du vol", "ENAC 081, Principles of Flight"],
  "021v2": ["ENAC 021, moteurs", "ENAC 021, Powerplant"],
  "021v3": ["ENAC 021, électricité, feu, oxygène", "ENAC 021, Electrics, Fire, Oxygen"],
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
    ref: [["f-nav", "2"]],
    more: [`<h2>Sommet de l'orthodromie (vertex)</h2>
<p>C'est le point de latitude maximale du grand cercle ; il y en a un dans chaque hémisphère, aux antipodes l'un de l'autre. La route vraie y est <strong>090°</strong> ou <strong>270°</strong>. Le grand cercle coupe l'équateur à 90° de longitude du sommet, et l'angle de route à l'équateur donne sa latitude :</p>
<div class="formula">latitude du sommet = 90° − route vraie à l'équateur (route de 0 à 90°)</div>
<p>L'équateur et les méridiens sont à la fois orthodromies et loxodromies. Les autres parallèles sont seulement des loxodromies.</p>`,
    `<h2>Vertex of a great circle</h2>
<p>It is the point of greatest latitude of the great circle; there is one in each hemisphere, antipodal to each other. The true track there is <strong>090°</strong> or <strong>270°</strong>. The great circle crosses the equator 90° of longitude away from the vertex, and the track at the equator gives its latitude:</p>
<div class="formula">vertex latitude = 90° − true track at the equator (track from 0 to 90°)</div>
<p>The equator and the meridians are both great circles and rhumb lines. The other parallels are rhumb lines only.</p>`],
    quiz: [["Un grand cercle coupe l'équateur en route 035° : latitude du sommet nord ?", "90 − 35 = 55° N.", "A great circle crosses the equator on track 035°: latitude of the northern vertex?", "90 − 35 = 55° N."]],
  },
  "navgen/estime/triangle": {
    ref: [["f-nav", "2"]],
    more: [`<h2>TAS effective</h2>
<p>Quand l'angle de correction de dérive dépasse environ <strong>10°</strong>, l'avion « crabe » assez pour que sa vitesse projetée sur la route soit nettement plus faible :</p><div class="formula">TAS effective = TAS · cos(dérive)   ·   GS = TAS effective ± composante de vent</div>
<p>Exemple : TAS 120 kt, vent traversier pur de 40 kt. Dérive : sin⁻¹(40/120) = 19,5°. GS = 120 · cos 19,5° ≈ 113 kt, et non 120.</p>`,
    `<h2>Effective TAS</h2>
<p>When the wind correction angle exceeds about <strong>10°</strong>, the aircraft crabs enough for its speed along the track to be clearly lower:</p><div class="formula">effective TAS = TAS · cos(WCA)   ·   GS = effective TAS ± wind component</div>
<p>Example: TAS 120 kt, pure crosswind of 40 kt. WCA: sin⁻¹(40/120) = 19.5°. GS = 120 · cos 19.5° ≈ 113 kt, not 120.</p>`],
    quiz: [["Pourquoi un vent traversier pur réduit-il la vitesse sol ?", "Une partie de la TAS sert à compenser la dérive : seule TAS · cos(dérive) reste sur la route.", "Why does a pure crosswind reduce ground speed?", "Part of the TAS is used to correct drift: only TAS · cos(WCA) remains along the track."]],
  },
  "navgen/estime/montee-descente": {
    ref: [["f-nav", "2"]],
    more: [`<h2>Altitude de référence</h2>
<p>Pour estimer TAS et vent moyens sur toute une montée ou une descente, on prend une seule altitude :</p>
<div class="formula">montée : altitude de départ + 2/3 du dénivelé   ·   descente : altitude d'arrivée + 1/2 du dénivelé</div>
<p>L'avion passe plus de temps en haut de la montée, où le taux est plus faible. Exemple de 3 000 à 18 000 ft : référence 13 000 ft. De FL180 à 3 000 ft : 10 500 ft.</p>
<h2>Pentes</h2><div class="formula">pente (%) = dénivelé (ft) / (distance sol (NM) × 60)   ·   taux (ft/min) ≈ pente (%) × GS (kt)</div>
<p>Pour 3°, taux ≈ 5 × GS. Cette règle prend 1 NM ≈ 6 000 ft : l'erreur est d'environ 1 %.</p>`,
    `<h2>Reference altitude</h2>
<p>To estimate mean TAS and wind over a whole climb or descent, use a single altitude:</p>
<div class="formula">climb: initial altitude + 2/3 of the height change   ·   descent: final altitude + 1/2 of the height change</div>
<p>The aircraft spends more time near the top of the climb, where the rate is lower. Example from 3,000 to 18,000 ft: reference 13,000 ft. From FL180 to 3,000 ft: 10,500 ft.</p>
<h2>Gradients</h2><div class="formula">gradient (%) = height change (ft) / (ground distance (NM) × 60)   ·   rate (ft/min) ≈ gradient (%) × GS (kt)</div>
<p>For 3°, rate ≈ 5 × GS. This rule takes 1 NM ≈ 6,000 ft: the error is about 1 %.</p>`],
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
};
