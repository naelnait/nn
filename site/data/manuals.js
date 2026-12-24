// Additions written from the training manuals and summary sheets supplied by the reader. Everything is reworded:
// no page, picture or sentence of the books is copied. `ref` sends the reader to the pages of their own copy.
// key: { ref: [[volume, pages], …], more: [fr, en], exam: [[fr, en], …], quiz: [[question fr, answer fr, question en, answer en], …] }
const tw = (head, rows) => `<div class="tw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

export const VOLUMES = {
  "021v1": ["ENAC 021, cellule et systèmes", "ENAC 021, Airframe and Systems"],
  "081": ["ENAC 081, principes du vol", "ENAC 081, Principles of Flight"],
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
};
